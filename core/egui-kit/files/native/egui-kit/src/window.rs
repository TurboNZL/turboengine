//! The window around a page: on the desktop a window with its screen reader and clipboard; in a browser a canvas that fills the page.

use crate::{Page, glass};
use std::sync::Arc;
use winit::{application::ApplicationHandler, event::WindowEvent, event_loop::{ActiveEventLoop, EventLoop, EventLoopProxy}, window::{Window, WindowId}};

enum Said {
    Draw(web_or_not::Instant),
    #[cfg(not(target_arch = "wasm32"))]
    Reader(egui_winit::accesskit_winit::Event),
}
#[cfg(not(target_arch = "wasm32"))]
impl From<egui_winit::accesskit_winit::Event> for Said { fn from(e: egui_winit::accesskit_winit::Event) -> Said { Said::Reader(e) } }

/// Instants that both have.
mod web_or_not {
    #[cfg(not(target_arch = "wasm32"))]
    pub use std::time::Instant;
    #[cfg(target_arch = "wasm32")]
    pub use web_time::Instant;
}
use web_or_not::Instant;

struct Live<P> { window: Arc<Window>, surface: wgpu::Surface<'static>, config: wgpu::SurfaceConfiguration, paint: glass::Painter, input: egui_winit::State, page: P }
type Slot<P> = std::rc::Rc<std::cell::RefCell<Option<Live<P>>>>;
struct Shell<P, F> { live: Slot<P>, make: Option<F>, title: String, #[cfg_attr(target_arch = "wasm32", allow(dead_code))] proxy: EventLoopProxy<Said>, next: Option<Instant> }

/// Opens a window with what `make` gives and stays until it is closed. In a browser it returns at once and the page lives on.
pub fn run<P: Page + 'static>(title: &str, make: impl FnOnce(&egui::Context) -> P + 'static) {
    #[cfg(target_arch = "wasm32")]
    console_error_panic_hook::set_once();
    let el = EventLoop::<Said>::with_user_event().build().unwrap_or_else(|e| panic!("There is no desktop to open a window on: {e}"));
    let shell = Shell { live: Default::default(), make: Some(make), title: title.into(), proxy: el.create_proxy(), next: None };
    #[cfg(target_arch = "wasm32")]
    winit::platform::web::EventLoopExtWebSys::spawn_app(el, shell);
    #[cfg(not(target_arch = "wasm32"))]
    { let mut shell = shell; el.run_app(&mut shell).expect("event loop"); }
}

fn open<P: Page>(window: Arc<Window>, surface: wgpu::Surface<'static>, adapter: wgpu::Adapter, device: wgpu::Device, queue: wgpu::Queue, proxy: EventLoopProxy<Said>, make: impl FnOnce(&egui::Context) -> P) -> Live<P> {
    let size = window.inner_size();
    let caps = surface.get_capabilities(&adapter);
    let mut config = surface.get_default_config(&adapter, size.width.max(1), size.height.max(1)).expect("surface config");
    // the kit mixes colours the way Android and the web do, so no sRGB conversion
    config.format = caps.formats.iter().copied().find(|f| matches!(f, wgpu::TextureFormat::Bgra8Unorm | wgpu::TextureFormat::Rgba8Unorm)).unwrap_or(config.format);
    // to be able to give the page a picture of itself
    #[cfg(not(target_arch = "wasm32"))]
    { config.usage |= caps.usages & wgpu::TextureUsages::COPY_SRC; }
    config.present_mode = wgpu::PresentMode::AutoVsync;
    config.desired_maximum_frame_latency = 2;
    surface.configure(&device, &config);
    let ctx = egui::Context::default();
    ctx.set_request_repaint_callback(move |i| { if let Some(t) = Instant::now().checked_add(i.delay) { let _ = proxy.send_event(Said::Draw(t)); } });
    let side = device.limits().max_texture_dimension_2d as usize;
    let mut input = egui_winit::State::new(ctx.clone(), egui::ViewportId::ROOT, &window, Some(window.scale_factor() as f32), window.theme(), Some(side));
    // a browser's canvas may have taken the focus before anything listened: without this egui draws no cursor
    let _ = input.on_window_event(&window, &WindowEvent::Focused(window.has_focus()));
    let page = make(&ctx);
    #[cfg(target_os = "linux")]
    { let c = ctx.clone(); crate::calm::follow(Arc::new(move || c.request_repaint())); }
    window.set_visible(true);
    window.request_redraw();
    Live { paint: glass::Painter::new(device, queue, config.format), window, surface, config, input, page }
}

impl<P: Page> Live<P> {
    fn draw(&mut self) {
        use wgpu::CurrentSurfaceTexture as Next;
        let frame = match self.surface.get_current_texture() {
            Next::Success(f) | Next::Suboptimal(f) => f,
            Next::Occluded => return,
            _ => { self.surface.configure(&self.paint.device, &self.config); self.window.request_redraw(); return; }
        };
        #[cfg(target_os = "linux")]
        crate::kit::CALM.store(crate::calm::STILL.load(std::sync::atomic::Ordering::Relaxed), std::sync::atomic::Ordering::Relaxed);
        let input = self.input.take_egui_input(&self.window);
        let ctx = self.input.egui_ctx().clone();
        let mut glass = Default::default();
        let page = &mut self.page;
        let mut out = ctx.run_ui(input, |ui| glass = page.draw(ui));
        // in a browser egui-winit keeps what is copied to itself: hand it to the browser
        #[cfg(target_arch = "wasm32")]
        for c in &out.platform_output.commands { if let egui::OutputCommand::CopyText(t) = c && let Some(w) = web_sys::window() { let _ = w.navigator().clipboard().write_text(t); } }
        self.input.handle_platform_output(&self.window, out.platform_output);
        self.paint.paint(&frame.texture.create_view(&Default::default()), [self.config.width, self.config.height], &ctx, out.shapes, &out.textures_delta, self.page.palette(), &glass);
        out.textures_delta.clear(); // the painter has taken them; egui stops a debug build that drops them as they are
        #[cfg(not(target_arch = "wasm32"))]
        if self.page.wants_shot() && self.config.usage.contains(wgpu::TextureUsages::COPY_SRC) {
            let size = [self.config.width, self.config.height];
            let mut rgba = crate::gpu::read(&self.paint.device, &self.paint.queue, &frame.texture, size);
            if matches!(self.config.format, wgpu::TextureFormat::Bgra8Unorm) { for p in rgba.chunks_exact_mut(4) { p.swap(0, 2); } }
            self.page.shot(rgba, size);
            self.window.request_redraw();
        }
        self.window.pre_present_notify();
        self.paint.queue.present(frame);
        // a browser hands nothing back from the card without waiting, so the canvas is read instead: it holds the picture until this task ends
        #[cfg(target_arch = "wasm32")]
        if self.page.wants_shot() && let Some((rgba, size)) = canvas_pixels(&self.window) {
            self.page.shot(rgba, size);
            self.window.request_redraw();
        }
    }
}

/// What the page's canvas shows: RGBA bytes and the size in pixels.
#[cfg(target_arch = "wasm32")]
fn canvas_pixels(window: &Window) -> Option<(Vec<u8>, [u32; 2])> {
    use wasm_bindgen::JsCast;
    use winit::platform::web::WindowExtWebSys;
    let shown = window.canvas()?;
    let size = [shown.width(), shown.height()];
    let copy: web_sys::HtmlCanvasElement = web_sys::window()?.document()?.create_element("canvas").ok()?.dyn_into().ok()?;
    copy.set_width(size[0]);
    copy.set_height(size[1]);
    let to: web_sys::CanvasRenderingContext2d = copy.get_context("2d").ok()??.dyn_into().ok()?;
    to.draw_image_with_html_canvas_element(&shown, 0.0, 0.0).ok()?;
    let pixels = to.get_image_data(0.0, 0.0, size[0] as f64, size[1] as f64).ok()?;
    Some((pixels.data().0, size))
}

impl<P: Page + 'static, F: FnOnce(&egui::Context) -> P + 'static> ApplicationHandler<Said> for Shell<P, F> {
    fn resumed(&mut self, el: &ActiveEventLoop) {
        let Some(make) = self.make.take() else { return };
        let attrs = Window::default_attributes().with_title(&self.title);
        #[cfg(not(target_arch = "wasm32"))]
        {
            let attrs = attrs.with_visible(false).with_inner_size(winit::dpi::LogicalSize::new(1180.0, 760.0)).with_min_inner_size(winit::dpi::LogicalSize::new(360.0, 460.0));
            let window = Arc::new(el.create_window(attrs).expect("window"));
            let instance = crate::gpu::instance();
            let surface = instance.create_surface(window.clone()).expect("surface");
            let (adapter, device, queue) = crate::gpu::device(&instance, Some(&surface));
            let mut live = open(window.clone(), surface, adapter, device, queue, self.proxy.clone(), make);
            // the screen reader has to be there before the window is seen
            window.set_visible(false);
            live.input.init_accesskit(el, &window, self.proxy.clone());
            window.set_visible(true);
            *self.live.borrow_mut() = Some(live);
        }
        #[cfg(target_arch = "wasm32")]
        {
            use winit::platform::web::{WindowAttributesExtWebSys, WindowExtWebSys};
            let window = Arc::new(el.create_window(attrs.with_append(true)).expect("window"));
            if let Some(c) = window.canvas() { let _ = c.set_attribute("style", "width:100%;height:100%;display:block"); }
            let (live, proxy) = (self.live.clone(), self.proxy.clone());
            wasm_bindgen_futures::spawn_local(async move {
                let mut d = wgpu::InstanceDescriptor::new_without_display_handle();
                d.backends = wgpu::Backends::GL;
                let instance = wgpu::Instance::new(d);
                let surface = instance.create_surface(window.clone()).expect("surface");
                let adapter = instance.request_adapter(&wgpu::RequestAdapterOptions { compatible_surface: Some(&surface), power_preference: wgpu::PowerPreference::HighPerformance, ..Default::default() }).await.expect("this browser gives no WebGL 2");
                let (device, queue) = adapter.request_device(&wgpu::DeviceDescriptor { required_limits: wgpu::Limits::downlevel_webgl2_defaults().using_resolution(adapter.limits()), ..Default::default() }).await.expect("device");
                let opened = open(window, surface, adapter, device, queue, proxy, make);
                *live.borrow_mut() = Some(opened);
            });
        }
    }

    fn window_event(&mut self, el: &ActiveEventLoop, _: WindowId, event: WindowEvent) {
        let mut slot = self.live.borrow_mut();
        let Some(live) = slot.as_mut() else { return };
        match &event {
            WindowEvent::CloseRequested => return el.exit(),
            WindowEvent::Resized(s) if s.width > 0 && s.height > 0 => { (live.config.width, live.config.height) = (s.width, s.height); live.surface.configure(&live.paint.device, &live.config); live.window.request_redraw(); }
            WindowEvent::RedrawRequested => { self.next = None; return live.draw(); }
            _ => {}
        }
        if live.input.on_window_event(&live.window, &event).repaint { live.window.request_redraw(); }
    }

    fn user_event(&mut self, _: &ActiveEventLoop, e: Said) {
        match e {
            Said::Draw(t) => self.next = Some(self.next.map_or(t, |n| n.min(t))),
            #[cfg(not(target_arch = "wasm32"))]
            Said::Reader(e) => {
                use egui_winit::accesskit_winit::WindowEvent as R;
                let mut slot = self.live.borrow_mut();
                let Some(live) = slot.as_mut() else { return };
                match e.window_event { R::InitialTreeRequested => live.input.egui_ctx().enable_accesskit(), R::ActionRequested(r) => live.input.on_accesskit_action_request(r), R::AccessibilityDeactivated => live.input.egui_ctx().disable_accesskit() }
                self.next = Some(Instant::now());
            }
        }
    }

    // a picture that is wanted later is asked for later: nothing is drawn while nothing moves
    fn about_to_wait(&mut self, el: &ActiveEventLoop) {
        use winit::event_loop::ControlFlow;
        match self.next {
            Some(t) if t <= Instant::now() => {
                self.next = None;
                if let Some(live) = self.live.borrow().as_ref() { live.window.request_redraw(); }
                el.set_control_flow(ControlFlow::Wait);
            }
            Some(t) => el.set_control_flow(ControlFlow::WaitUntil(t)),
            None => el.set_control_flow(ControlFlow::Wait),
        }
    }
}

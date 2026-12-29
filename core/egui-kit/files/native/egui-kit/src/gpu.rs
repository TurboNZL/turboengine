//! Finding the graphics card, and reading a picture back.
pub fn instance() -> wgpu::Instance { wgpu::Instance::new(wgpu::InstanceDescriptor::new_without_display_handle_from_env()) }

pub fn device(instance: &wgpu::Instance, surface: Option<&wgpu::Surface>) -> (wgpu::Adapter, wgpu::Device, wgpu::Queue) {
    let adapter = pollster::block_on(instance.request_adapter(&wgpu::RequestAdapterOptions { compatible_surface: surface, power_preference: wgpu::PowerPreference::from_env().unwrap_or(wgpu::PowerPreference::LowPower), ..Default::default() })).expect("no graphics: neither a Vulkan nor an OpenGL driver was found");
    let (device, queue) = pollster::block_on(adapter.request_device(&wgpu::DeviceDescriptor { required_limits: wgpu::Limits::downlevel_defaults().using_resolution(adapter.limits()), memory_hints: wgpu::MemoryHints::MemoryUsage, ..Default::default() })).expect("the graphics card could not be opened");
    (adapter, device, queue)
}

pub fn read(device: &wgpu::Device, queue: &wgpu::Queue, from: &wgpu::Texture, [w, h]: [u32; 2]) -> Vec<u8> {
    let row = (w * 4).next_multiple_of(256);
    let buffer = device.create_buffer(&wgpu::BufferDescriptor { label: None, size: (row * h) as u64, usage: wgpu::BufferUsages::COPY_DST | wgpu::BufferUsages::MAP_READ, mapped_at_creation: false });
    let mut enc = device.create_command_encoder(&Default::default());
    enc.copy_texture_to_buffer(from.as_image_copy(), wgpu::TexelCopyBufferInfo { buffer: &buffer, layout: wgpu::TexelCopyBufferLayout { offset: 0, bytes_per_row: Some(row), rows_per_image: None } }, wgpu::Extent3d { width: w, height: h, depth_or_array_layers: 1 });
    queue.submit([enc.finish()]);
    buffer.slice(..).map_async(wgpu::MapMode::Read, |r| r.expect("map"));
    device.poll(wgpu::PollType::wait_indefinitely()).expect("poll");
    let data = buffer.slice(..).get_mapped_range().expect("range");
    data.chunks(row as usize).flat_map(|line| line[..(w * 4) as usize].iter().copied()).collect()
}

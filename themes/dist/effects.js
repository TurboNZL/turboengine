var cr={getStyle:()=>{},options:()=>({lens:!0})},Qr=e=>{cr=e},Sn=e=>cr.getStyle(e),Zr=()=>cr.options();var fn="http://www.w3.org/2000/svg",$s=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",zs=".bt-menu, .bt-window",Ws=15e4,Us=1.5,ea=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function ta(e,t,n,a,i){let r=Math.abs(e)-(n-i),u=Math.abs(t)-(a-i),d=Math.max(r,0),b=Math.max(u,0),c=Math.hypot(d,b)+Math.min(Math.max(r,u),0)-i,h=e<0?-1:1,w=t<0?-1:1,x,g;if(r>0&&u>0){let R=Math.hypot(r,u)||1;x=r/R*h,g=u/R*w}else r>u?(x=h,g=0):(x=0,g=w);return{sd:c,nx:x,ny:g}}var _s=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,mr=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,Xs=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),a=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:a}};function sa(e,t){let n=t*.9,a=n*.5,{height:i,slope:r}=Xs(e),u=Math.min(Math.atan(r*(n/t)),Math.PI/180*86),d=Math.asin(Math.sin(u)/Us);return(a+n*i)*Math.tan(u-d)}function qs(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,sa(n/1024,e));return t}var na=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function oa(e,t,n,a){for(let i=0;i<t;i++){if(i<n||i>=t-n||n*2>=e){for(let r=0;r<e;r++)a(r,i);continue}for(let r=0;r<n;r++)a(r,i);for(let r=e-n;r<e;r++)a(r,i)}}function Vs({w:e,h:t,r:n},a=1){let i=_s(e,t,mr()),r=Math.max(0,Math.min(n,e/2,t/2)),d=(qs(i)||1)*2,b=e/2,c=t/2,h=Math.min(1,640/Math.max(e,t)),w=Math.max(2,Math.round(e*h)),x=Math.max(2,Math.round(t*h)),g=na(w,x),R=g.getContext("2d"),$=R.createImageData(w,x),k=128,A=Array.from({length:k+1},(_,z)=>sa(z/k,i));for(let _=0;_<$.data.length;_+=4)$.data[_]=128,$.data[_+1]=128,$.data[_+2]=128,$.data[_+3]=255;oa(w,x,Math.ceil((i+r*.3+2)*h),(_,z)=>{let B=(_+.5)/h-b,f=(z+.5)/h-c,{sd:v,nx:P,ny:N}=ta(B,f,b,c,r),X=-v;if(X>=i)return;let te=A[Math.max(0,Math.min(k,Math.round(Math.max(X,0)/i*k)))],Q=(z*w+_)*4;$.data[Q]=Math.round(255*(.5-P*te/d)),$.data[Q+1]=Math.round(255*(.5-N*te/d))}),R.putImageData($,0,0);let E=Math.min(Math.max(a,1),2,Math.sqrt(9e5/(e*t))||1),Y=Math.max(2,Math.round(e*E)),le=Math.max(2,Math.round(t*E)),L=na(Y,le),re=L.getContext("2d"),U=re.createImageData(Y,le);return oa(Y,le,Math.ceil((10+r*.3)*E),(_,z)=>{let B=(_+.5)/E-b,f=(z+.5)/E-c,{sd:v,nx:P,ny:N}=ta(B,f,b,c,r),X=-v;if(X<0||X>9)return;let te=P*ea[0]+N*ea[1],Q=.1+.9*Math.pow(Math.max(te,0),1.6)+.5*Math.pow(Math.max(-te,0),1.6),ge=Math.exp(-Math.pow(X/1.05,2))+.16*Math.exp(-Math.pow(X/5,2)),j=Math.min(1,ge*Q),V=(z*Y+_)*4;U.data[V]=U.data[V+1]=U.data[V+2]=255,U.data[V+3]=Math.round(255*j)}),re.putImageData(U,0,0),{map:g.toDataURL("image/png"),spec:L.toDataURL("image/png"),scale:d}}var Zt=null,hr=!1,Io=null,fo=null,fr=!1,Ys=0,mo=new Map,Un=new WeakMap,Wn=new Set,Ks=new WeakMap,ho=new WeakMap,js=()=>{let e=Zr().lens;return typeof e=="function"?e():e};function ia(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return js()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function la(e,t,n,a){let i=Vs(t,n),r=`lg-${a?"u":"k"}${++Ys}`,u=document.createElementNS(fn,"filter");u.setAttribute("id",r),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let d=document.createElementNS(fn,"feImage");d.setAttribute("href",i.map),d.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i.map),d.setAttribute("x","0"),d.setAttribute("y","0"),d.setAttribute("width",String(t.w)),d.setAttribute("height",String(t.h)),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("result","map"),u.appendChild(d);let b=[];if(t.w*t.h>Ws){let g=document.createElementNS(fn,"feDisplacementMap");g.setAttribute("in","SourceGraphic"),g.setAttribute("in2","map"),g.setAttribute("scale",String(i.scale)),g.setAttribute("xChannelSelector","R"),g.setAttribute("yChannelSelector","G"),g.setAttribute("result","out"),u.appendChild(g),b.push({el:g,base:i.scale}),Zt.appendChild(u);let R=new Image;R.src=i.map;let $={id:r,node:u,bases:b,spec:i.spec,ready:(R.decode?R.decode():Promise.resolve()).catch(()=>{})};return a||mo.set(e,$),$}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[g,R,$]of c){let k=document.createElementNS(fn,"feDisplacementMap");k.setAttribute("in","SourceGraphic"),k.setAttribute("in2","map"),k.setAttribute("scale",String(i.scale*R)),k.setAttribute("xChannelSelector","R"),k.setAttribute("yChannelSelector","G"),k.setAttribute("result",`d${g}`),u.appendChild(k),b.push({el:k,base:i.scale*R});let A=document.createElementNS(fn,"feColorMatrix");A.setAttribute("in",`d${g}`),A.setAttribute("type","matrix"),A.setAttribute("values",$),A.setAttribute("result",g),u.appendChild(A)}for(let[g,R,$]of[["r","g","rg"],["rg","b","out"]]){let k=document.createElementNS(fn,"feBlend");k.setAttribute("in",g),k.setAttribute("in2",R),k.setAttribute("mode","screen"),k.setAttribute("result",$),u.appendChild(k)}Zt.appendChild(u);let h=new Image;h.src=i.map;let w=(h.decode?h.decode():Promise.resolve()).catch(()=>{}),x={id:r,node:u,bases:b,spec:i.spec,ready:w};return a||mo.set(e,x),x}var Js={w:54,h:29,r:14.5};function ra(){if(!ia()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${mr()}`,t=mo.get(e)??la(e,Js,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var Qs=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function Zs(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,a=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(a)?a:parseFloat(t.borderTopLeftRadius)||0}var ei=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",ti=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],ni=28;function oi(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let a=document.createElementNS(fn,"animate");a.setAttribute("attributeName","scale"),a.setAttribute("calcMode","discrete"),a.setAttribute("dur",`${ni}s`),a.setAttribute("repeatCount","indefinite"),a.setAttribute("values",ti.map(i=>(n*i).toFixed(2)).join(";")),t.appendChild(a)}}}function ca(e,t=!1){let n=e.offsetWidth,a=e.offsetHeight;if(n<4||a<4||!Qs(e))return;let i=Math.min(Zs(e),n/2,a/2),r=window.devicePixelRatio||1,u=e.matches(zs),d=$=>Math.max(4,Math.round($/4)*4),b=(u?`${n}x${a}r${Math.round(i)}`:`${d(n)}x${d(a)}r${Math.round(i)}@${r}`)+`b${mr()}`,c=Un.get(e);if(c?.key===b){clearTimeout(ho.get(e)),ho.delete(e);return}if(c&&u&&!t){clearTimeout(ho.get(e)),ho.set(e,window.setTimeout(()=>{ho.delete(e),e.isConnected&&ca(e,!0)},140));return}let h={w:u?n:d(n),h:u?a:d(a),r:i},w=!u&&mo.get(b)||la(b,h,r,u);if(c&&u&&c.lens.node.remove(),Un.set(e,{key:b,lens:w}),e.style.setProperty("--lg-spec",`url("${w.spec}")`),!ia())return;let x=!c;x&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let R=x&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map($=>$.finished)):Promise.resolve();Promise.all([w.ready,R]).then(()=>{Un.get(e)?.lens!==w||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${w.id})`),e.removeAttribute("data-lens-pending"),x&&u&&e.matches(".bt-window")&&ri(e,w),e.matches(ei)&&oi(w))})}var aa=[.28,.58,.8,.93,1];function ri(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let a=i=>t.bases.forEach(({el:r,base:u})=>r.setAttribute("scale",String(u*i)));a(0),aa.forEach((i,r)=>Ks.set(e,window.setTimeout(()=>{t.node.isConnected&&a(i)},(r+1)/aa.length*n)))}function ai(){if(fr=!1,!hr)return;let e=new Set(document.querySelectorAll($s));for(let t of e)Wn.has(t)||(Wn.add(t),fo?.observe(t)),ca(t);for(let t of[...Wn])if(!t.isConnected){Wn.delete(t),fo?.unobserve(t);let n=Un.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Un.delete(t)}}var $o=()=>{fr||(fr=!0,requestAnimationFrame(ai))};function zo(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var ur=()=>document.documentElement.classList.add("lg-inactive"),dr=()=>document.documentElement.classList.remove("lg-inactive");function ua(e){if(!(typeof document>"u")){if(e===hr){e&&($o(),ra());return}if(hr=e,e)Zt=document.createElementNS(fn,"svg"),Zt.setAttribute("aria-hidden","true"),Zt.setAttribute("width","0"),Zt.setAttribute("height","0"),Zt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Zt.appendChild(document.createElementNS(fn,"defs")),document.body.appendChild(Zt),fo=new ResizeObserver($o),Io=new MutationObserver($o),Io.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",zo,{passive:!0}),document.addEventListener("pointerdown",zo,{passive:!0}),window.addEventListener("blur",ur),window.addEventListener("focus",dr),document.hasFocus()||ur(),$o(),ra();else{Io?.disconnect(),fo?.disconnect(),Io=fo=null,document.removeEventListener("pointermove",zo),document.removeEventListener("pointerdown",zo),window.removeEventListener("blur",ur),window.removeEventListener("focus",dr),dr();for(let t of Wn)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Un.delete(t);Wn.clear(),mo.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Zt?.remove(),Zt=null}}}var si=".btn, .bt-nav, .bt-tab, .bt-toplink",da="__turbothemesRipple";function ha(){if(typeof document>"u")return;let e=document;e[da]||(e[da]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(si);if(!n||n.disabled)return;let a=n.closest("[data-ui]")?.getAttribute("data-ui");if(!a||!Sn(a)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let i=n.getBoundingClientRect(),r=Math.max(i.width,i.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${r}px;height:${r}px;left:${t.clientX-i.left-r/2}px;top:${t.clientY-i.top-r/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function rn(e,t,{omega:n,zeta:a},i){let r=e.x-t;if(a>.9995){let b=e.v+n*r,c=Math.exp(-n*i);e.x=t+(r+b*i)*c,e.v=(e.v-n*b*i)*c}else{let b=n*Math.sqrt(1-a*a),c=(e.v+a*n*r)/b,h=Math.exp(-a*n*i),w=Math.cos(b*i),x=Math.sin(b*i),g=(r*w+c*x)*h;e.x=t+g,e.v=h*b*(c*w-r*x)-a*n*g}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var yt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},fa=new WeakSet;var ma={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function pa(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var ii=2.27;function li(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var ci=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),ui=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,di=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  sdfDir = normalize( vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) ) );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( ( local.y / 30.0 ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,ga=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function ba(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function xa(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function pr(e,t){let[n,a,i]=pa(t);e[0]=n,e[1]=a,e[2]=i}async function hi(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,a=0,i=0,r,u=new Float32Array(0),d=!1;function b(){let f=(Q,ge)=>{let j=n.createShader(Q);return n.shaderSource(j,ge),n.compileShader(j),j},v=f(n.VERTEX_SHADER,ui),P=f(n.FRAGMENT_SHADER,di),N=n.createProgram();if(n.attachShader(N,v),n.attachShader(N,P),n.bindAttribLocation(N,0,"aPos"),n.bindAttribLocation(N,1,"aUv"),n.linkProgram(N),!n.getProgramParameter(N,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let Q of[v,P])n.getShaderParameter(Q,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(Q));throw new Error("The glass shader did not link")}n.useProgram(N),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,ci,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let X=n.getUniformBlockIndex(N,"Lens");n.uniformBlockBinding(N,X,0);let te=n.getActiveUniforms(N,n.getUniformIndices(N,[...ga]),n.UNIFORM_OFFSET);return r=Object.fromEntries(ga.map((Q,ge)=>[Q,te[ge]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(N,X,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(N,"uBack"),0),n.uniform1i(n.getUniformLocation(N,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=b();function c(f,v,P,N){return n.activeTexture(n.TEXTURE0+v),f?n.bindTexture(n.TEXTURE_2D,f):(f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,N?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,P),N&&n.generateMipmap(n.TEXTURE_2D),f}let h=new Set,w=window.matchMedia("(prefers-reduced-motion: reduce)"),x=0,g=()=>{x||(x=requestAnimationFrame(B))};e.addEventListener("webglcontextlost",f=>{f.preventDefault(),d=!1}),e.addEventListener("webglcontextrestored",()=>{for(let f of h)f.bgTex=f.fgTex=null,f.dirty=!0;a=e.width,i=e.height,d=b(),g()});let R=new IntersectionObserver(f=>{for(let v of f)for(let P of h)P.canvas===v.target&&(P.visible=v.isIntersecting,P.visible&&(P.dirty=!0));g()}),$=()=>{h.forEach(f=>f.dirty=!0),g()};new MutationObserver($).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver($).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function k(f,v){let P=Math.min(window.devicePixelRatio||1,2),N=Math.max(2,Math.round(v.width*P)),X=Math.max(2,Math.round(v.height*P));if(!(N===f.devW&&X===f.devH&&P===f.dpr)){f.devW=N,f.devH=X,f.dpr=P,f.canvas.width=N,f.canvas.height=X;for(let te of[f.bgCanvas,f.fgCanvas])te.width=N,te.height=X}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",f=>{A.x=f.clientX,A.y=f.clientY,A.active=!0,A.moved=!0,g()},{passive:!0}),window.addEventListener("scroll",()=>{A.moved=!0,g()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,g()});for(let f of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(f,g,{passive:!0,capture:!0});let E={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",f=>{!yt.on||f.pointerId!==E.id||(E.x=f.clientX,E.y=f.clientY,E.over=f.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",f=>{!yt.on||f.button!==0||fa.has(f)||(E.x=f.clientX,E.y=f.clientY,E.over=f.target,E.id=f.pointerId)},{passive:!0,capture:!0});let Y=f=>{if(f.pointerId===E.id){E.id=-1;for(let v of h)v.light.press=!1}};window.addEventListener("pointerup",Y,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Y,{passive:!0,capture:!0});let le=f=>{if(f.key!==" "&&f.key!=="Enter")return;let v=f.type==="keydown";if(v&&(!yt.on||f.repeat))return;let P=document.activeElement;for(let N of h){let X=N.canvas.parentElement,te=v&&!!P&&!!X&&(X.contains(P)||P.contains(X));te&&!N.light.key&&!N.light.press&&(N.light.x=N.light.y=0),N.light.key=te}g()};window.addEventListener("keydown",le,!0),window.addEventListener("keyup",le,!0),window.addEventListener("focusout",()=>{for(let f of h)f.light.key=!1;g()},!0);function L(f,v,P,N){let X=f.light,te=f.u.light;if(!yt.on&&X.glow.x===0&&te[3]===0)return{changed:!1,moving:!1};if(yt.on&&f.lensHx>0&&E.id!==-1&&!X.press){let se=f.canvas.getBoundingClientRect(),we=se.left+f.lensX*v.unit,ve=se.top+f.lensY*v.unit,Le=f.canvas.parentElement;Math.abs(E.x-we)<=f.lensHx*v.unit&&Math.abs(E.y-ve)<=f.lensHy*v.unit&&!!Le&&E.over instanceof Node&&Le.contains(E.over)&&!Le.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(X.press=!0,X.x=E.x-we,X.y=E.y-ve)}let Q=X.press||X.key,ge=yt.on&&Q?yt.press:0,j=!1;N?(X.glow.x=ge,X.glow.v=0):j=rn(X.glow,ge,Q?{omega:2*Math.PI/Math.max(yt.rise,.01),zeta:Math.min(1,Math.max(.05,1-yt.riseBounce))}:{omega:2*Math.PI/Math.max(yt.fade,.01),zeta:1},P);let V=Math.min(1,Math.max(0,X.glow.x)),xe=xa(f.canvas)==="dark"?yt.strengthDark:yt.strength,Re=Math.min(Math.max(yt.sizeMin,yt.sizeMax),Math.max(yt.sizeMin,yt.size*2*Math.max(f.lensHx,f.lensHy)*v.unit)),Se=V>0?[X.x/v.unit,X.y/v.unit,Re/v.unit,V*Math.min(1,Math.max(0,xe))]:[0,0,1,0],Ee=Se[0]!==te[0]||Se[1]!==te[1]||Se[2]!==te[2]||Se[3]!==te[3];if(Ee)for(let se=0;se<4;se++)te[se]=Se[se];return{changed:Ee,moving:j}}function re(f,v){let P=f.canvas.getBoundingClientRect(),N=A.x-(P.left+f.lensX*v.unit),X=A.y-(P.top+f.lensY*v.unit),Q=Math.hypot(N,X)>.5?Math.round(Math.atan2(X,N)*(360/Math.PI)):f.aim,ge=v.cursorLight?A.mix:0,j=ge===f.u.lightMix&&(ge===0||Q===f.aim);return Q!==f.aim&&(f.aim=Q,f.u.lightDir[0]=Math.cos(Q*Math.PI/360),f.u.lightDir[1]=Math.sin(Q*Math.PI/360)),f.u.lightMix=ge,!j}function U(f){if(!d||!f.bgTex||!f.fgTex)return;(a<f.devW||i<f.devH)&&(a=e.width=Math.max(a,f.devW),i=e.height=Math.max(i,f.devH)),n.viewport(0,i-f.devH,f.devW,f.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,f.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f.fgTex);let v=f.u;u.set(v.size,r.uSize),u[r.uUnit]=v.unit,u[r.uDevicePx]=v.devicePx,u[r.uBlurShift]=v.blurShift,u.set(v.center,r.uCenter),u.set(v.half,r.uHalf),u[r.uRadius]=v.radius,u[r.uBevel]=v.bevel,u[r.uRefract]=v.refract,u[r.uMag]=v.mag,u[r.uDisp]=v.disp,u[r.uBlurC]=v.blurC,u[r.uBlurE]=v.blurE,u[r.uFrost]=v.frost,u[r.uRim]=v.rim,u[r.uCaustic]=v.caustic,u[r.uInner]=v.inner,u[r.uTopRefl]=v.topRefl,u[r.uShOp]=v.shOp,u[r.uShSoft]=v.shSoft,u[r.uShOff]=v.shOff,u.set(v.stretch,r.uStretch),u.set(v.shift,r.uShift),u.set(v.frostCenter,r.uFrostCenter),u.set(v.frostEdge,r.uFrostEdge),u.set(v.surface,r.uSurface),u[r.uLensOn]=v.lensOn,u.set(v.lightDir,r.uLightDir),u[r.uLightMix]=v.lightMix,u.set(v.light,r.uLight),u[r.uFgHide]=v.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),f.ctx.clearRect(0,0,f.devW,f.devH),f.ctx.drawImage(e,0,0,f.devW,f.devH,0,0,f.devW,f.devH)}function _(f,v){let P=performance.now(),N=f.spec();k(f,N);let X=xa(f.canvas),te=ma[X],Q=f.bgCanvas.getContext("2d"),ge=f.fgCanvas.getContext("2d");for(let xe of[Q,ge])xe.setTransform(1,0,0,1,0,0),xe.clearRect(0,0,f.devW,f.devH),xe.setTransform(f.dpr,0,0,f.dpr,0,0);let j=N.draw(Q,ge,te,X);d&&(f.bgTex=c(f.bgTex,0,f.bgCanvas,!0),f.fgTex=c(f.fgTex,1,f.fgCanvas,!1));let V=f.u;V.size[0]=f.devW,V.size[1]=f.devH,V.unit=N.unit*f.dpr,V.devicePx=1/(N.unit*f.dpr),V.blurShift=Math.log2(Math.max(N.unit*f.dpr/ii,.001)),V.center[0]=j.x,V.center[1]=j.y,V.half[0]=Math.max(j.hx,.5),V.half[1]=Math.max(j.hy,.5),V.radius=Math.max(0,Math.min(j.radius,Math.min(j.hx,j.hy)-.5)),V.bevel=Math.max(j.bevel,1),V.refract=j.refract,V.mag=j.mag,V.disp=j.disp,V.blurC=j.blurCenter,V.blurE=j.blurEdge,V.frost=j.frost,V.rim=j.rim,V.caustic=j.caustic,V.inner=j.inner,V.topRefl=j.topRefl,V.shOp=j.shadowOpacity,V.shSoft=j.shadowSoftness,V.shOff=j.shadowOffset,V.stretch[0]=j.stretchX,V.stretch[1]=j.stretchY,V.shift[0]=j.shiftX,V.shift[1]=0,pr(V.frostCenter,j.frostCenter??te.frostCenter),pr(V.frostEdge,j.frostEdge??te.frostEdge),(v||!f.surface)&&(f.surface=getComputedStyle(f.canvas).getPropertyValue("--glass-surface").trim()||te.surface),pr(V.surface,f.surface.startsWith("#")?f.surface:te.surface),V.lensOn=j.visible===!1?0:1,V.fgHide=N.fgUnderLens??0,f.lensX=j.x,f.lensY=j.y,f.lensHx=j.visible===!1?0:j.hx*j.stretchX,f.lensHy=j.visible===!1?0:j.hy*j.stretchY,re(f,N),U(f),f.renders++,f.renderMs+=performance.now()-P}let z=0;function B(f){x=0;let v=z?Math.min((f-z)/1e3,1/30):1/60;z=f;let P=A.active?1:0,N=A.mix;A.mix=w.matches?P:A.mix+(P-A.mix)*Math.min(1,v*6),Math.abs(A.mix-P)<.002&&(A.mix=P);let X=A.moved||A.mix!==N;A.moved=!1;let te=A.mix!==P;for(let Q of h){let ge=Q.spec(),j=ge.step?.(v,w.matches)??!1;if(j&&(te=!0),!Q.visible)continue;let V=L(Q,ge,v,w.matches);if(V.moving&&(te=!0),j||Q.dirty||ge.alwaysRender){let xe=Q.dirty;Q.dirty=!1,_(Q,xe),ge.alwaysRender&&(te=!0)}else if(X&&Q.devW>0){let xe=Q.spec();(xe.cursorLight&&re(Q,xe)||V.changed)&&U(Q)}else V.changed&&Q.devW>0&&U(Q)}te?x=requestAnimationFrame(B):z=0}return g(),{async createView(f,v){let P={canvas:f,ctx:f.getContext("2d",{willReadFrequently:!1}),spec:v,bgCanvas:ba(),fgCanvas:ba(),bgTex:null,fgTex:null,u:li(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(P),R.observe(f),k(P,v()),g(),{invalidate:()=>{P.dirty=!0,g()},stats:()=>({renders:P.renders,ms:P.renderMs}),dispose:()=>{h.delete(P),R.unobserve(f),n.deleteTexture(P.bgTex),n.deleteTexture(P.fgTex)}}}}}var wa=null;function Wo(){return wa??=hi(),wa}function mn(e,t,n,a,i){let r=e.x-t;if(a>.9995){let d=e.v+n*r,b=Math.exp(-n*i);e.x=t+(r+d*i)*b,e.v=(e.v-n*d*i)*b}else{let d=n*Math.sqrt(1-a*a),b=(e.v+a*n*r)/d,c=Math.exp(-a*n*i),h=Math.cos(d*i),w=Math.sin(d*i),x=(r*h+b*w)*c;e.x=t+x,e.v=c*d*(b*h-r*w)-a*n*x}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var Tn={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,an=e=>Math.max(0,Math.min(1,e)),Nt={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function po(e,t,n,a,i=Nt){let r=Math.max(-.12,Math.min(1.15,e)),u=an(e),d=qt(t.w/2,n.w/2,r),b=qt(t.h/2,n.h/2,r),c=a*(1-u),h=1-c;return{hx:d,hy:b,radius:Math.min(qt(t.h/2,i.cornerRadius,u),Math.min(d,b)-1),bevel:Math.max(qt(t.h*.42,i.bevelWidth,u),2),refract:qt(i.restRefraction,i.refraction,u)*qt(.06,1,h),mag:i.magnification*u,disp:i.dispersion*h,blurCenter:qt(i.blurCenter,i.frostBlur,c),blurEdge:qt(i.blurEdge,i.frostBlur,c),frost:c,rim:i.rimIntensity*qt(.04,1,h),caustic:i.causticStrength*h,inner:i.innerShading*h,topRefl:i.topReflection*h,shadowOpacity:i.shadowOpacity*qt(.55,1,u)*h,shadowSoftness:i.shadowSoftness*qt(.6,1,u),shadowOffset:i.shadowOffset*qt(.5,1,u)}}function go(e,t,n,a,i,r){let u=Math.max(0,Math.min(r,a/2,i/2));e.beginPath(),e.roundRect(t,n,Math.max(a,0),Math.max(i,0),u)}function Uo(e,t){let{x:n,y:a,length:i,height:r,fillEnd:u}=t;go(e,n,a-r/2,i,r,r/2),e.fillStyle=t.track,e.fill();let d=Math.max(n+r,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,go(e,n,a-r/2,d-n,r,r/2),e.fillStyle=t.accent,e.fill(),e.restore())}function gr(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var va=32,Vt=.6,fi=.5,mi={w:245*Vt,h:120*Vt},Ma={w:132*Vt,h:68*Vt},pi=22,gi={...Nt,refraction:Nt.refraction*Vt,restRefraction:Nt.restRefraction*Vt,bevelWidth:Nt.bevelWidth*Vt,cornerRadius:Nt.cornerRadius*Vt,blurEdge:Nt.blurEdge*Vt,frostBlur:Nt.frostBlur*Vt,shadowSoftness:Nt.shadowSoftness*Vt,shadowOffset:Nt.shadowOffset*Vt},bo=Ma.w/2,$t={x:80,top:80,bottom:220},ya={stretch:3,smoothing:30},bi="input.bt-range:not(.bt-range-v)",_n=new Map,_o=null,xo=!1,xi=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function br(e,t,n){let a=getComputedStyle(e).getPropertyValue(t).trim();if(!a)return n;let i=document.createElement("span");i.style.cssText=`display:none;color:${n}`,i.style.color=a,(e.parentElement??document.body).appendChild(i);let r=getComputedStyle(i).color;return i.remove(),r||n}function wi(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(a=>Math.round(Number(a)).toString(16).padStart(2,"0")).join("")}function vi(e){if(_n.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let a={areaW:0,unit:1},i=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,r=()=>{a.unit=i()/va,a.areaW=e.offsetWidth;let z=a.unit;n.style.left=`${e.offsetLeft-$t.x*z}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-$t.top*z}px`,n.style.width=`${a.areaW+$t.x*2*z}px`,n.style.height=`${($t.top+$t.bottom)*z}px`};r();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),d=()=>{let{min:z,max:B}=u();return B>z?an((Number(e.value)-z)/(B-z)):0},b={value:{x:d(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,h=null,w=!1,x=()=>Math.max(a.areaW/a.unit,1),g=()=>{let z=po(b.press.x,Ma,mi,1,gi),B=an(b.press.x),f=x();return{lens:z,x:bo+b.value.x*(f-2*bo)-pi*B*0}},R=(z,B)=>{if(z!==e.value){let f=xi();f?f.call(e,z):e.value=z,e.dispatchEvent(new Event("input",{bubbles:!0}))}B==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},$=z=>{let{min:B,max:f,step:v}=u(),P=B+an(z)*(f-B),N=Math.min(f,Math.max(B,Math.round((P-B)/v)*v+B));R(String(Number(N.toFixed(6))),"input")},k=z=>z.clientX-e.getBoundingClientRect().left,A=z=>{if(z.button!==0||c)return;e.setPointerCapture(z.pointerId),e.focus({preventScroll:!0}),b.pressed=!0;let B=k(z),{lens:f,x:v}=g(),P=d();Math.abs(B/a.unit-v)>f.hx+8&&(P=an((B/a.unit-bo)/Math.max(1,x()-2*bo)),$(P)),c={id:z.pointerId,startX:B,startFraction:P,before:e.value,moved:!1},h?.invalidate(),z.preventDefault()},E=z=>{if(!c||z.pointerId!==c.id)return;let B=k(z)-c.startX;Math.abs(B)>3&&(c.moved=!0),$(c.startFraction+B/Math.max(1,a.areaW-2*bo*a.unit))},Y=z=>{if(c&&z.pointerId!==c.id)return;c&&z.type==="pointercancel"&&!c.moved&&R(c.before,"input");let B=c;c=null,b.pressed=!1,B&&R(e.value,"change"),h?.invalidate()},le=()=>h?.invalidate();e.addEventListener("pointerdown",A),e.addEventListener("pointermove",E),e.addEventListener("pointerup",Y),e.addEventListener("pointercancel",Y),e.addEventListener("input",le);let L=()=>{r(),h?.invalidate()};document.addEventListener("visibilitychange",L),window.addEventListener("pageshow",L),window.addEventListener("pointerup",L,!0),window.addEventListener("pointercancel",L,!0),e.style.touchAction="pan-y";let re=new ResizeObserver(()=>{r(),h?.invalidate()});re.observe(e),re.observe(t);let U=new MutationObserver(()=>h?.invalidate());U.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]});let _=()=>{w=!0,h?.dispose(),h=null,re.disconnect(),U.disconnect(),document.removeEventListener("visibilitychange",L),window.removeEventListener("pageshow",L),window.removeEventListener("pointerup",L,!0),window.removeEventListener("pointercancel",L,!0),e.style.touchAction="",e.removeEventListener("pointerdown",A),e.removeEventListener("pointermove",E),e.removeEventListener("pointerup",Y),e.removeEventListener("pointercancel",Y),e.removeEventListener("input",le),e.removeAttribute("data-gs"),n.remove(),_n.delete(e)};_n.set(e,{dispose:_}),Promise.resolve(Wo()).then(z=>z.createView(n,()=>{let B=a.unit;return{width:a.areaW+$t.x*2*B,height:($t.top+$t.bottom)*B,unit:B,cursorLight:!0,step(f,v){let P=d(),N=b.pressed?1:0;if(v)return b.value={x:P,v:0},b.press={x:N,v:0},b.stretch=0,!1;let X=mn(b.value,P,ya.smoothing,1,f),te=b.value.v*x(),Q=Math.max(-.04,Math.min(.04,te*3e-5*ya.stretch));b.stretch+=(Q-b.stretch)*Math.min(1,f*18);let ge=mn(b.press,N,Tn.omega,Tn.zeta,f);return X||ge||Math.abs(b.stretch)>1e-4},draw(f,v,P){let N=br(e,"--rng-track",P.track),X=br(e,"--rng-fill",P.accent);n.style.setProperty("--glass-surface",wi(br(e,"--bg",P.surface),P.surface)),Uo(f,{x:$t.x*B,y:$t.top*B,length:a.areaW,height:va*fi*B,fillEnd:($t.x+g().x)*B,track:N,accent:X});let{lens:te,x:Q}=g();return{...te,x:$t.x+Q,y:$t.top,stretchX:1+Math.abs(b.stretch),stretchY:1-Math.abs(b.stretch)*.45,shiftX:b.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then(z=>{if(w){z.dispose();return}h=z,e.setAttribute("data-gs","")}).catch(()=>_())}var xr=()=>{for(let[e]of _n)e.isConnected||_n.get(e)?.dispose();xo&&document.querySelectorAll(bi).forEach(e=>{e.closest('[data-ui="liquid"]')&&vi(e)})};function Ea(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===xo){xo&&xr();return}xo=t,xo?(_o=new MutationObserver(()=>xr()),_o.observe(document.body,{childList:!0,subtree:!0}),xr()):(_o?.disconnect(),_o=null,[..._n.values()].forEach(n=>n.dispose()))}var yi='input[type="checkbox"]',qn=new Map,Xo=null,wo=!1,zt={w:137,h:60},Pn={w:81,h:51},Sa=(zt.h-Pn.h)/2,Mi={x:60,top:50,bottom:130},wr={speed:.11,window:80},vr=1.55,Ei=26,Si=.3,Tt=100,Ti={x:40,top:40,bottom:120},Xn=1.2,Li=.55,qo=1.18;function Ta(e,t,n){let a=document.createElement("span");a.style.cssText=`display:none;color:${n}`,a.style.color=t,(e.parentElement??document.body).appendChild(a);let i=getComputedStyle(a).color;return a.remove(),i||n}var Ri=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(a=>Math.round(Number(a)).toString(16).padStart(2,"0")).join("")};function ki(e){if(qn.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",a=document.createElement("canvas");a.setAttribute("aria-hidden","true"),a.className="bt-glass-canvas",a.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(a);let i={unit:1,w:0,h:0},r=n?Mi:Ti,u=()=>{let U=e.offsetHeight||(n?28:22);i.h=U,i.unit=n?U/zt.h:U/Tt,i.w=n?zt.w*i.unit:U;let _=i.unit,z=n?{w:zt.w,h:zt.h}:{w:Tt,h:Tt};a.style.left=`${e.offsetLeft-r.x*_}px`,a.style.top=`${e.offsetTop-r.top*_}px`,a.style.width=`${(z.w+r.x*2)*_}px`,a.style.height=`${(z.h+r.top+r.bottom)*_}px`};u();let d={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},b=null,c=null,h=!1,w=zt.w-Pn.w-Sa*2,x=U=>U.clientX-e.getBoundingClientRect().left,g=U=>{e.checked!==U&&e.click()},R=U=>{U.button!==0||e.disabled||(d.pressed=!0,c?.invalidate(),!(!n||b)&&(e.setPointerCapture(U.pointerId),b={id:U.pointerId,startX:x(U),startPos:e.checked?1:0,moved:!1,trail:[{x:x(U),t:U.timeStamp}]},U.preventDefault()))},$=U=>{let _=b;if(!_||U.pointerId!==_.id)return;for(_.trail.push({x:x(U),t:U.timeStamp});_.trail.length>2&&U.timeStamp-_.trail[0].t>wr.window;)_.trail.shift();let z=x(U)-_.startX;!_.moved&&Math.abs(z)<3||(_.moved=!0,d.dragPos=an(_.startPos+z/(w*i.unit)),c?.invalidate())},k=U=>{d.pressed=!1;let _=b;if(!(_&&U.pointerId!==_.id)){if(b=null,_){if(U.type==="pointercancel")d.dragPos=null;else{let z=_.trail[0],B=U.timeStamp-z.t,f=B>0&&B<=wr.window*2?(x(U)-z.x)/B:0,v=_.moved?Math.abs(f)>=wr.speed?f>0:(d.dragPos??0)>.5:!e.checked;d.dragPos=null,g(v)}U.preventDefault()}c?.invalidate()}},A=U=>{n&&U.isTrusted&&U.detail>0&&U.preventDefault()},E=()=>c?.invalidate(),Y=()=>{d.hover=!0,c?.invalidate()},le=()=>{d.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",Y),e.addEventListener("pointerleave",le),e.addEventListener("pointerdown",R),e.addEventListener("pointermove",$),e.addEventListener("pointerup",k),e.addEventListener("pointercancel",k),e.addEventListener("pointerleave",k),e.addEventListener("change",E),e.addEventListener("click",A);let L=new ResizeObserver(()=>{u(),c?.invalidate()});L.observe(e),L.observe(t);let re=()=>{h=!0,c?.dispose(),c=null,L.disconnect();for(let[U,_]of[["pointerdown",R],["pointermove",$],["pointerup",k],["pointercancel",k],["pointerleave",k],["change",E],["click",A]])e.removeEventListener(U,_);e.removeEventListener("pointerenter",Y),e.removeEventListener("pointerleave",le),e.removeAttribute("data-gc"),a.remove(),qn.delete(e)};qn.set(e,{dispose:re}),Promise.resolve(Wo()).then(U=>U.createView(a,()=>{let _=i.unit,z=n?{w:zt.w,h:zt.h}:{w:Tt,h:Tt};return{width:(z.w+r.x*2)*_,height:(z.h+r.top+r.bottom)*_,unit:_,cursorLight:!0,step(B,f){if(n){let X=d.dragPos??(e.checked?1:0);if(f)return d.pos={x:X,v:0},d.press={x:d.pressed?1:0,v:0},!1;let te=d.dragPos===null&&Math.abs(d.pos.x-X)>.08,Q=d.dragPos!==null?mn(d.pos,X,40,1,B):mn(d.pos,X,15,1-Si,B),ge=mn(d.press,d.pressed||te?1:d.hover?.32:0,Tn.omega,Tn.zeta,B);return Q||ge}let v=e.checked?1:0;if(f)return d.fill={x:v,v:0},d.press={x:d.pressed?1:0,v:0},!1;let P=mn(d.fill,v,18,1,B),N=mn(d.press,d.pressed?1:d.hover?.32:0,Tn.omega,Tn.zeta,B);return P||N},draw(B,f,v){let P=Ta(e,"hsl(var(--accent))",v.accent);if(a.style.setProperty("--glass-surface",Ri(Ta(e,"hsl(var(--bg))",v.surface),v.surface)),n){Uo(B,{x:r.x*_,y:(r.top+zt.h/2)*_,length:zt.w*_,height:zt.h*_,fillEnd:(r.x+zt.w)*_,track:v.track,accent:P,fillOpacity:an(d.pos.x)});let Se=Pn.h*vr/120,Ee={...gr(Nt,Se),refraction:Ei,cornerRadius:999};return{...po(d.press.x,Pn,{w:Pn.w*vr,h:Pn.h*vr},1,Ee),x:r.x+Sa+Pn.w/2+d.pos.x*w,y:r.top+zt.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let N=Tt*_,X=r.x*_,te=r.top*_,Q=e.closest('[data-shape="circle"]')?Tt/2:30,ge=Q/Tt*N;go(B,X,te,N,N,ge),B.fillStyle=v.well,B.fill();let j=an(d.fill.x);if(j>0){if(B.save(),B.globalAlpha=j,go(B,X,te,N,N,ge),B.fillStyle=P,B.fill(),j>.02){let Se=X+N/2,Ee=te+N/2,se=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Le,Te])=>[Se+Le*N,Ee+Te*N]),we=Math.hypot(se[1][0]-se[0][0],se[1][1]-se[0][1]),ve=Math.hypot(se[2][0]-se[1][0],se[2][1]-se[1][1]);B.strokeStyle="#ffffff",B.lineWidth=N*.13,B.lineCap="round",B.lineJoin="round",B.setLineDash([we+ve,we+ve]),B.lineDashOffset=(we+ve)*(1-j),B.beginPath(),B.moveTo(se[0][0],se[0][1]),B.lineTo(se[1][0],se[1][1]),B.lineTo(se[2][0],se[2][1]),B.stroke()}B.restore()}let V=gr(Nt,Tt*Xn*qo/120),xe={...V,restRefraction:V.refraction*Li,cornerRadius:Q*Xn*qo},Re=po(d.press.x,{w:Tt*Xn,h:Tt*Xn},{w:Tt*Xn*qo,h:Tt*Xn*qo},0,xe);return Re.radius=Q*(Re.hy/(Tt/2)),{...Re,x:r.x+Tt/2,y:r.top+Tt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then(U=>{if(h){U.dispose();return}c=U,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>re())}var yr=()=>{for(let[e]of qn)e.isConnected||qn.get(e)?.dispose();wo&&document.querySelectorAll(yi).forEach(e=>{e.closest('[data-ui="liquid"]')&&ki(e)})};function La(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===wo){wo&&yr();return}wo=t,wo?(Xo=new MutationObserver(()=>yr()),Xo.observe(document.body,{childList:!0,subtree:!0}),yr()):(Xo?.disconnect(),Xo=null,[...qn.values()].forEach(n=>n.dispose()))}var vo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},Ra=1.08,ka=1.04,Ca=6,rt={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},yo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function Mr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Ci=".btn",en=new Map,Yo=!1,Vn=0,Vo=0,Ai=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Pa=e=>{let t=en.get(e);return t||en.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},Ko=e=>e instanceof Element?e.closest(Ci):null,Fa=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),Er=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function Pi(e,t){let n=e.el,a=Math.max(n.offsetWidth,1),i=Math.max(n.offsetHeight,1),r=Math.max(a,i),u=1+2*Ca/a,d=e.down||!!e.by,b=d?Math.min(Ra,u):e.hover?Math.min(1+(ka-1)*.5,u):1,c=rn(e.press,d?1:0,vo.press,t);c=rn(e.gx,e.hover?1:0,vo.hoverX,t)||c,c=rn(e.gy,e.hover?1:0,vo.hoverY,t)||c,c=rn(e.scale,b,vo.press,t)||c;let h=r<=rt.smallUntil,w=e.hover&&!e.down?e.lean.x*.25:0,x=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let f=e.by,v=Er(e),P=h?f.nx-f.x-(v.x-f.cx):f.nx-yo(f.nx,v.x-a/2,v.x+a/2),N=h?f.ny-f.y-(v.y-f.cy):f.ny-yo(f.ny,v.y-i/2,v.y+i/2),X=h?rt.smallReach+rt.smallReachPerPx*r:Math.min(rt.reachMax,rt.reach+rt.reachPerPx*r);w=Mr(P,X,rt.resistance),x=Mr(N,X,rt.resistance),t>0&&(e.dx+=((v.x-f.lx)/t-e.dx)*Math.min(1,t*rt.driftIn),e.dy+=((v.y-f.ly)/t-e.dy)*Math.min(1,t*rt.driftIn)),f.lx=v.x,f.ly=v.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*rt.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*rt.driftOut);let g=e.by?{omega:2*Math.PI/(rt.follow+rt.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/rt.release,zeta:1-rt.releaseBounce};c=rn(e.px,w,g,t)||c,c=rn(e.py,x,g,t)||c;let R=h?rt.smallStretchMax:rt.stretchMax,$=Math.hypot(e.px.x,e.py.x),k=Math.hypot(e.px.v,e.py.v),A=Math.hypot(e.dx,e.dy),E=Math.min(R,rt.stretch*$/r+rt.stretchPerSpeed*k+rt.stretchPerDrift*A),Y=$>.2?Math.atan2(e.py.x,e.px.x):k>1?Math.atan2(e.py.v,e.px.v):A>1?Math.atan2(e.dy,e.dx):0,le=1+E,L=1/Math.sqrt(1+E),U=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",_=e.scale.x,z=Math.abs(_-1)<1e-4?"":_.toFixed(4),B=E<1e-4?"":`rotate(${Y.toFixed(4)}rad) scale(${le.toFixed(5)}, ${L.toFixed(5)}) rotate(${(-Y).toFixed(4)}rad)`;return B!==e.turned&&(n.style.transform=e.turned=B),U!==e.moved&&(n.style.translate=e.moved=U),z!==e.scaled&&(n.style.scale=e.scaled=z),c||!!e.by||e.dx!==0||e.dy!==0}function Ba(e){Vn=0;let t=Math.min(.05,Vo?(e-Vo)/1e3:1/60);Vo=e;let n=!1;for(let[a,i]of en){if(!a.isConnected){en.delete(a);continue}Pi(i,t)?n=!0:!i.hover&&!i.down&&en.delete(a)}n&&Yo?Vn=requestAnimationFrame(Ba):Vo=0}var Yn=()=>{!Vn&&Yo&&(Vn=requestAnimationFrame(Ba))},Fi=e=>{if(e.pointerType==="touch")return;let t=Ko(e.target);if(t&&!Fa(t)){let n=Pa(t);n.hover||(n.hover=!0,Yn())}},Bi=e=>{let t=Ko(e.target);if(t&&en.has(t)&&!t.contains(e.relatedTarget)){{let n=en.get(t);n.hover=!1,n.lean.x=n.lean.y=0}Yn()}},Oi=e=>{if(e.button!==0||Ai())return;let t=Ko(e.target);if(!t||Fa(t))return;let n=Pa(t);if(n.down=!0,!n.moved){let i=getComputedStyle(t).translate;n.own=!i||i==="none"?null:i.split(" ")}let a=Er(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:a.x,cy:a.y,lx:a.x,ly:a.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,Yn()},Di=e=>{for(let t of en.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,Yn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=Er(t),a=t.el.offsetWidth||1,i=t.el.offsetHeight||1,r=Math.min(7,Math.max(a,i)*.1+2);t.lean.x=yo((e.clientX-n.x)/(a/2)*r,-r,r),t.lean.y=yo((e.clientY-n.y)/(i/2)*r,-r,r),Yn()}},Aa=e=>{for(let t of en.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,Yn())},Ni=e=>{Ko(e.target)&&e.preventDefault()};function Oa(e){if(typeof window>"u"||e===Yo)return;Yo=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",Ni,!0),document[t]("pointerover",Fi,!0),document[t]("pointerout",Bi,!0),window[t]("pointerdown",Oi,{capture:!0,passive:!0}),window[t]("pointermove",Di,{capture:!0,passive:!0}),window[t]("pointerup",Aa,!0),window[t]("pointercancel",Aa,!0),!e){cancelAnimationFrame(Vn),Vn=0;for(let n of en.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";en.clear()}}var Hi=["TopLeft","TopRight","BottomRight","BottomLeft"];function Gi(e,t,n){let a=e.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===e.borderTopRightRadius&&a===e.borderBottomRightRadius&&a===e.borderBottomLeftRadius?Math.min(parseFloat(a)||0,t/2,n/2):Hi.map(i=>{let[r="0",u=r]=e[`border${i}Radius`].split(" ");return{x:Math.max(0,Fn(r,t)),y:Math.max(0,Fn(u,n))}})}var Ua=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),Ii=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),Mo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function gn(e,t){let n=[],a=0,i=0;for(let r=0;r<e.length;r++){let u=e[r];u==="("?a++:u===")"?a--:u===t&&a===0&&(n.push(e.slice(i,r)),i=r+1)}return n.push(e.slice(i)),n.map(r=>r.trim()).filter(Boolean)}var Fn=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Kn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Fn(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Rr(e,t,n){let[a,i,r,u]=gn(e," ");return u?[a==="right"?t-Kn(i,t):Kn(i,t),r==="bottom"?n-Kn(u,n):Kn(u,n)]:((a==="top"||a==="bottom"||i==="left"||i==="right")&&([a,i]=[i,a]),[Kn(a,t),Kn(i,n)])}var Da=new WeakMap;function Jn(e,t=""){let n=Da.get(e);if(n&&n.key===t)return n.ok;let a=!1;try{let i=document.createElement("canvas");i.width=i.height=1;let r=i.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(e,0,0,1,1),r.getImageData(0,0,1,1),a=!0)}catch{}return Da.set(e,{key:t,ok:a}),a}var Sr=new WeakMap;function kr(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Sr.get(e);if(!n){let a=n=new Set;Sr.set(e,a),e.addEventListener("load",()=>{Sr.delete(e),a.forEach(i=>i())},{once:!0})}return n.add(t),!1}var $i=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},jo=new Map;function _a(e){let t=jo.get(e);return t||(jo.size>200&&jo.clear(),t=new Image,$i(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,jo.set(e,t)),t}function Na(e,t,n,a,i,r,u){let d=u.objectFit,b=i.w,c=i.h;if(d!=="fill"){let g=Math.min(i.w/n,i.h/a),R=d==="cover"?Math.max(i.w/n,i.h/a):d==="none"?1:d==="scale-down"?Math.min(1,g):g;b=n*R,c=a*R}let[h,w]=Rr(u.objectPosition,i.w-b,i.h-c),x=Ua(r)||b>i.w+.5||c>i.h+.5;x&&(e.save(),e.beginPath(),e.roundRect(i.x,i.y,i.w,i.h,r),e.clip()),e.drawImage(t,i.x+h,i.y+w,b,c),x&&e.restore()}var Ha=new WeakMap,Ga=!1;function zi(e,t,n,a,i,r){if(Ga)return;let u=`${n}|${r}|${Math.round(a.w)}x${Math.round(a.h)}`,d=Ha.get(t);if(!d||d.key!==u){let b=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],h=[b,...b.querySelectorAll("*")];c.forEach((x,g)=>{let R=getComputedStyle(x),$=h[g];$.removeAttribute("class"),$.style.fill=R.fill,$.style.stroke=R.stroke,$.style.animation="none"}),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),b.setAttribute("width",String(a.w)),b.setAttribute("height",String(a.h)),b.style.color=n;let w=new Image;w.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(b))}`,d={key:u,image:w},Ha.set(t,d)}kr(d.image,i)&&(Jn(d.image)?e.drawImage(d.image,a.x,a.y,a.w,a.h):Ga=!0)}function Ia(e,t){let n=[];for(let a of e){let i=gn(a," "),r=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)r.unshift(i.pop());if(!i.length)continue;let u=i.join(" ").replace(/currentcolor/gi,t);r.length||n.push({color:u,at:null,px:!1});for(let d of r)n.push({color:u,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function Xa(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!a)return null;let i=!!a[1],r=gn(a[3],","),u=r[0]??"",d=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),b=d===""&&u!=="";if(a[2]==="linear"){let R=Math.PI,$="",k=b;if(/^to\s/.test(d)){let E=/top/.test(d)?"t":/bottom/.test(d)?"b":"",Y=/left/.test(d)?"l":/right/.test(d)?"r":"";E&&Y?$=E+Y:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[E||Y]??Math.PI,k=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let E=parseFloat(d);R=d.endsWith("turn")?E*Math.PI*2:d.endsWith("grad")?E*Math.PI/200:d.endsWith("rad")?E:E*Math.PI/180,k=!0}let A=Ia(k?r.slice(1):r,t);return A&&{kind:"linear",repeating:i,stops:A,angle:R,corner:$}}let c=b||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[h="",w="center"]=c?d.split(/\s*\bat\s+/):[],x=h.match(/-?[\d.]+(px|%)/g)??[],g=Ia(c?r.slice(1):r,t);return g&&{kind:"radial",repeating:i,stops:g,circle:/circle/.test(h)||x.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:x,at:w}}var Jo=new Map;function Wi(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,a=Jo.get(n);return a||(Jo.size>300&&Jo.clear(),a=gn(t,",").map(i=>Xa(i,e.color)),Jo.set(n,a)),a}function $a(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function za(e,t,n,a=1){let i=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let w=h;for(;i[w]===null;)w++;let x=i[h-1],g=Math.max(i[w],x);for(let R=h;R<w;R++)i[R]=x+(g-x)*(R-h+1)/(w-h+1)}i[h]=Math.max(i[h],i[h-1])}let r=[];e.forEach((h,w)=>{let x=i[w],g=e[w-1],R=e[w+1],$=!Mo(h.color),k=$&&!!g&&Mo(g.color),A=$&&!!R&&Mo(R.color);k&&r.push([x,$a(g.color)]),A&&r.push([x,$a(R.color)]),!k&&!A&&r.push([x,h.color])});let u=r[0][0],d=r[r.length-1][0],b=d-u;if(n&&b>1e-4){let h=Math.floor(-u/b),w=Math.ceil((a-u)/b)-h;if(w>200)return null;let x=r;r=[];for(let g=h;g<h+w;g++)for(let[R,$]of x)r.push([R+g*b,$]);u+=h*b,d=u+w*b}let c=Math.max(d-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:r.map(([h,w])=>[Math.min(1,Math.max(0,(h-u)/c)),w])}}function qa(e,t,n,a){if(t.kind==="linear"){let R=t.angle;if(t.corner){let re=Math.atan2(a,n);R={tr:re,br:Math.PI-re,bl:Math.PI+re,tl:-re}[t.corner]??re}let $=Math.sin(R),k=Math.cos(R),A=Math.abs(n*$)+Math.abs(a*k),E=za(t.stops,A,t.repeating);if(!E)return;let Y=re=>n/2+$*A*(re-.5),le=re=>a/2-k*A*(re-.5),L=e.createLinearGradient(Y(E.from),le(E.from),Y(E.to),le(E.to));for(let[re,U]of E.stops)L.addColorStop(re,U);e.fillStyle=L,e.fillRect(0,0,n,a);return}let[i,r]=Rr(t.at,n,a),u=[Math.abs(i),Math.abs(n-i)],d=[Math.abs(r),Math.abs(a-r)],b=t.extent.startsWith("closest")?Math.min:Math.max,c=b(...u),h=b(...d);if(t.size.length?(c=Fn(t.size[0],n),h=t.size[1]?Fn(t.size[1],a):c):t.circle?c=h=t.extent.endsWith("corner")?Math.hypot(c,h):b(c,h):t.extent.endsWith("corner")&&(c*=Math.SQRT2,h*=Math.SQRT2),c<.01||h<.01)return;let w=za(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...d)/h));if(!w)return;let x=Math.max(0,c*w.from),g=e.createRadialGradient(0,0,x,0,0,Math.max(c*w.to,x+.001));for(let[R,$]of w.stops)g.addColorStop(R,$);e.save(),e.translate(i,r),e.scale(1,h/c),e.fillStyle=g,e.fillRect(-i,-r*c/h,n,a*c/h),e.restore()}function Ui(e,t,n,a,i){let r=Wi(t),u=gn(t.backgroundSize,","),d=gn(t.backgroundPosition,","),b=gn(t.backgroundRepeat,",");for(let c=r.length-1;c>=0;c--){let h=r[c];if(!h)continue;let w=null,x=n.w,g=n.h;if(h.kind==="url"){if(w=_a(h.src),!kr(w,i)||!Jn(w))continue;x=w.naturalWidth,g=w.naturalHeight}let R=u[c%u.length]??"auto";if(R==="cover"||R==="contain"){let v=(R==="cover"?Math.max:Math.min)(n.w/x,n.h/g);x*=v,g*=v}else{let[v="auto",P="auto"]=gn(R," "),N=x/g;v!=="auto"&&(x=Fn(v,n.w)),P!=="auto"&&(g=Fn(P,n.h)),w&&v!=="auto"&&P==="auto"&&(g=x/N),w&&v==="auto"&&P!=="auto"&&(x=g*N)}if(!(x>=.5&&g>=.5))continue;let[$,k]=Rr(d[c%d.length]??"0% 0%",n.w-x,n.h-g),A=b[c%b.length]??"repeat",[E,Y=E]=A.split(" "),le=A!=="repeat-y"&&E!=="no-repeat",L=A!=="repeat-x"&&Y!=="no-repeat",re=n.x+$,U=n.y+k,_=le?Math.floor((a.x-re)/x):0,z=le?Math.floor((a.x+a.w-re-.01)/x):0,B=L?Math.floor((a.y-U)/g):0,f=L?Math.floor((a.y+a.h-U-.01)/g):0;if(!((z-_+1)*(f-B+1)>400))try{for(let v=B;v<=f;v++)for(let P=_;P<=z;P++)e.save(),e.translate(re+P*x,U+v*g),w?e.drawImage(w,0,0,x,g):qa(e,h,x,g),e.restore()}catch{e.restore()}}}function _i(e,t,n,a,i,r,u,d){let b=t.textContent??"",c=b.replace(/\s+/g," ").trim();if(!c)return;d.selectNodeContents(t);let h=[...d.getClientRects()].filter(Y=>Y.width>.5);if(!h.some(u))return;let w=n.textTransform;w==="uppercase"?c=c.toLocaleUpperCase(r):w==="lowercase"?c=c.toLocaleLowerCase(r):w==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(Y,le,L)=>le+L.toUpperCase()));let x=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=x?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let g=e.measureText("Hg\u0130\u015F"),R=g.fontBoundingBoxAscent,$=g.fontBoundingBoxDescent,k=e.measureText(" ").width,A=c.split(" "),E=0;h.forEach((Y,le)=>{let L="";if(le===h.length-1)L=A.slice(E).join(" ");else for(;E<A.length;){let _=L?`${L} ${A[E]}`:A[E];if(L&&e.measureText(_).width>Y.width+1)break;L=_,E++}if(!L||!u(Y))return;let re=le===0&&!x&&/^\s/.test(b)&&Y.width-e.measureText(L).width>k*.5?k:0,U=Y.top-i+(Y.height-(R+$))/2+R;e.fillText(L,Y.left-a+re,U)})}var pn;function Xi(e,t,n,a){let i=e.getTransform(),r=i.a,u=i.d,d=Math.max(0,Math.floor(t.x*r+i.e)),b=Math.max(0,Math.floor(t.y*u+i.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*r+i.e))-d,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+i.f))-b;if(c<1||h<1)return;let w=Math.ceil(a*r*3);pn??=document.createElement("canvas"),pn.width=c+2*w,pn.height=h+2*w;let x=pn.getContext("2d");x&&(x.imageSmoothingEnabled=!1,x.drawImage(e.canvas,d,b,c,h,w,w,c,h),x.drawImage(pn,w,w,1,h,0,w,w,h),x.drawImage(pn,w+c-1,w,1,h,w+c,w,w,h),x.drawImage(pn,0,w,c+2*w,1,0,0,c+2*w,w),x.drawImage(pn,0,w+h-1,c+2*w,1,0,w+h,c+2*w,w),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(d,b,c,h),e.filter=`blur(${a*r}px)`,e.drawImage(pn,d-w,b-w),e.restore())}function qi(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||gn(n,",").length!==1)return null;let a=e.maskSize||"auto",i=e.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,h,w,x)=>`${u*Number(h)/100+(w==="-"?-1:1)*Number(x)}px`);if(d.includes("calc("))return null;let b=Xa(d,e.color);return b&&b.kind!=="url"?b:null}var Vi=[],Tr=0;function Yi(e,t,n,a){let i=e.getTransform(),r=Math.max(0,Math.floor(t.x*i.a+i.e)),u=Math.max(0,Math.floor(t.y*i.d+i.f)),d=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*i.a+i.e))-r,b=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i.d+i.f))-u;if(d<1||b<1)return;let c=Vi[Tr]??=[document.createElement("canvas"),document.createElement("canvas")],h=c.map(g=>(g.width=d,g.height=b,g.getContext("2d"))),[w,x]=h;if(!w||!x)return void a();w.drawImage(e.canvas,r,u,d,b,0,0,d,b),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),Tr++;try{a()}finally{Tr--,e.restore()}x.drawImage(e.canvas,r,u,d,b,0,0,d,b);try{for(let[g,R]of[[w,"destination-out"],[x,"destination-in"]])g.globalCompositeOperation=R,g.setTransform(i.a,0,0,i.d,i.e-r+t.x*i.a,i.f-u+t.y*i.d),qa(g,n,t.w,t.h),g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(r,u,d,b),e.drawImage(c[0],r,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],r,u),e.restore()}function Ki(e,t){let n=e.position!=="static",a=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return a?[a<0?0:3,a]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function ji(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let $=new Path2D;return $.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),$}let a=/^inset\((.*)\)$/s.exec(e);if(!a)return null;let[i,r=""]=a[1].split(/\s+round\s+/),u=($,k)=>$.endsWith("%")?parseFloat($)/100*k:parseFloat($)||0,d=i.trim().split(/\s+/),b=u(d[0],t.h),c=u(d[1]??d[0],t.w),h=u(d[2]??d[0],t.h),w=u(d[3]??d[1]??d[0],t.w),x=Math.max(0,t.w-w-c),g=Math.max(0,t.h-b-h),R=new Path2D;return R.roundRect(t.x+w,t.y+b,x,g,Math.min(r?u(r.trim().split(/\s+/)[0],Math.min(x,g)):0,x/2,g/2)),R}var Ji=["Top","Right","Bottom","Left"],jn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Wa=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Lr;function Qi(e){if(Lr?.of===e)return Lr.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Lr={of:e,is:t},t}function Cr(e,t,n){let{origin:a,region:i,pinnedIn:r,skip:u,onStale:d,cacheKey:b=document.documentElement.className,found:c}=n,h=a.left,w=a.top,x=[],g=E=>!i||E.right>i.left&&E.left<i.right&&E.bottom>i.top&&E.top<i.bottom,R=Qi(document.documentElement.lang),$=document.createRange(),k=(E,Y,le=!1,L=getComputedStyle(E),re)=>{if(u?.(E)||L.display==="none"||L.visibility==="hidden")return;let U=Y*Number(L.opacity);if(U<.01)return;if(!le&&E!==t&&(L.position==="fixed"||L.position==="sticky")){x.push({element:E,opacity:Y}),c?.pinned.push(E);return}let _=()=>{let v=/flex|grid/.test(L.display),P=[];if(L.contentVisibility==="hidden")return;let N=E instanceof HTMLDetailsElement&&!E.open?E.querySelector(":scope > summary"):void 0;for(let X of E.childNodes){if(N!==void 0&&X!==N)continue;if(!(X instanceof Element)){P.push({node:X,childStyle:null,layer:1,z:0});continue}let te=getComputedStyle(X),Q;if(te.position!=="fixed"&&te.position!=="sticky"&&te.display!=="contents"&&(Q=X.getBoundingClientRect(),Wa(Q)||!g(Q)))continue;let[ge,j]=Ki(te,v);P.push({node:X,childStyle:te,layer:ge,z:j,rect:Q})}P.sort((X,te)=>X.layer-te.layer||X.z-te.z);for(let{node:X,childStyle:te,rect:Q}of P)te?k(X,U,!1,te,Q):X.nodeType===Node.TEXT_NODE&&(e.globalAlpha=U,_i(e,X,L,h,w,R,g,$))};if(L.display==="contents"){_();return}let z=re??E.getBoundingClientRect();if(Wa(z)||!g(z))return;if(c){if(le)c.touched=!0;else if(!c.loose){let v=E.style;c.loose=L.animationName!=="none"||L.backgroundImage!=="none"&&L.backgroundAttachment.includes("fixed")||!!v&&!!(v.transform||v.translate||v.rotate||v.scale)}}let B={x:z.left-h,y:z.top-w,w:z.width,h:z.height},f=ji(L.clipPath,B);f&&(e.save(),e.clip(f));try{let v=qi(L,B);v?Yi(e,B,v,()=>A(E,L,z,B,U,_)):A(E,L,z,B,U,_)}finally{f&&e.restore()}},A=(E,Y,le,L,re,U)=>{let _=Gi(Y,le.width,le.height),z=/blur\(([\d.]+)px\)/.exec(Y.backdropFilter);z&&Xi(e,L,_,Number(z[1])),e.globalAlpha=re;let B=Y.backgroundClip!=="text";if(B&&Mo(Y.backgroundColor)&&(e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,_),e.fillStyle=Y.backgroundColor,e.fill()),B&&Y.backgroundImage!=="none"){let v={...L};i&&(v.x=Math.max(L.x,i.left-h),v.y=Math.max(L.y,i.top-w),v.w=Math.min(L.x+L.w,i.right-h)-v.x,v.h=Math.min(L.y+L.h,i.bottom-w)-v.y);let P=Y.backgroundAttachment.includes("fixed")?{x:-h,y:-w,w:innerWidth,h:innerHeight}:L;e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,_),e.clip(),Ui(e,Y,P,v,d),e.restore()}if(Y.borderWidth!=="0px"){let v=Ji.map(V=>({width:parseFloat(Y[`border${V}Width`])||0,line:Y[`border${V}Style`],color:Y[`border${V}Color`]})),[P,N,X,te]=v.map(V=>V.width),Q=v.every(V=>V.width===P&&V.line===v[0].line&&V.color===v[0].color),ge=[[L.x,L.y],[L.x+L.w,L.y],[L.x+L.w,L.y+L.h],[L.x,L.y+L.h]],j=[[L.x+te,L.y+P],[L.x+L.w-N,L.y+P],[L.x+L.w-N,L.y+L.h-X],[L.x+te,L.y+L.h-X]];v.forEach(({width:V,line:xe,color:Re},Se)=>{if(!(!(V>0)||xe==="none"||!Mo(Re)||Q&&Se>0)){if(e.save(),e.beginPath(),Q)e.roundRect(L.x+V/2,L.y+V/2,L.w-V,L.h-V,Ii(_,V/2));else{let[Ee,se,we,ve]=[ge[Se],ge[(Se+1)%4],j[(Se+1)%4],j[Se]];Ua(_)&&(e.roundRect(L.x,L.y,L.w,L.h,_),e.clip(),e.beginPath());for(let[ct,ut]of[jn(Ee,ve),jn(se,we),jn(we,se),jn(ve,Ee)])e.lineTo(ct,ut);e.clip(),e.beginPath();let Le=[(Ee[0]+ve[0])/2,(Ee[1]+ve[1])/2],Te=[(se[0]+we[0])/2,(se[1]+we[1])/2];e.moveTo(...jn(Le,Te)),e.lineTo(...jn(Te,Le))}e.lineWidth=V,e.strokeStyle=Re,e.setLineDash(xe==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(E instanceof SVGSVGElement){zi(e,E,Y.color,L,d,b);return}if(E instanceof HTMLCanvasElement){E.width&&E.height&&Jn(E)&&e.drawImage(E,L.x,L.y,L.w,L.h);return}if(E instanceof HTMLImageElement){let v=E.currentSrc||E.src;if(!v)return;let P=E.complete&&E.naturalWidth&&Jn(E,v)?E:_a(v);kr(P,d)&&Jn(P,v)&&Na(e,P,P.naturalWidth,P.naturalHeight,L,_,Y);return}if(E instanceof HTMLVideoElement){E.readyState>=2&&E.videoWidth&&Jn(E,E.currentSrc)&&Na(e,E,E.videoWidth,E.videoHeight,L,_,Y);return}let f=E!==t&&Y.overflow!=="visible"&&E!==document.body&&E!==document.documentElement;f&&(e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,_),e.clip()),U(),f&&e.restore()};k(t,1);for(let E=0;E<x.length;E++){if(r){let Y=x[E].element.getBoundingClientRect();if(!(Y.right>r.left&&Y.left<r.right&&Y.bottom>r.top&&Y.top<r.bottom))continue}k(x[E].element,x[E].opacity,!0)}e.globalAlpha=1}function Va(e,t,n,a,i){Cr(e,t,{...i,origin:n,region:{left:n.left-a,top:n.top-a,right:n.left+n.width+a,bottom:n.top+n.height+a}})}function it(e,t,{omega:n,zeta:a},i){let r=e.x-t;if(a>.9995){let b=e.v+n*r,c=Math.exp(-n*i);e.x=t+(r+b*i)*c,e.v=(e.v-n*b*i)*c}else{let b=n*Math.sqrt(1-a*a),c=(e.v+a*n*r)/b,h=Math.exp(-a*n*i),w=Math.cos(b*i),x=Math.sin(b*i),g=(r*w+c*x)*h;e.x=t+g,e.v=h*b*(c*w-r*x)-a*n*g}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var Bn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Oe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Eo={...Bn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Zi={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Zo={...Bn,stack:3.5,hold:.5},ja={...Eo,stack:Zo.stack,hold:Zo.hold},Lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},So={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},et={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},sn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function el(e){return sn.on?Math.min(Math.max(sn.reach*e,sn.reachMin),Math.max(sn.reachMin,sn.reachMax)):0}var On=new WeakSet,To={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},tl="default";var Ja=e=>e??tl,er=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ya(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Qa={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},he={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},je={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},pe=(e,t,n)=>e+(t-e)*n,ne=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ie=(e,t,n)=>{let a=ne((n-e)/(t-e));return a*a*(3-2*a)},Za=(e,t,n)=>[pe(e[0],t[0],n),pe(e[1],t[1],n),pe(e[2],t[2],n)],es=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,nl=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),ol=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function ts(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(nl(n)&&ol(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var rl=120,Ka=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],al=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,sl=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,il=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function ll(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,s)=>{let m=t.createShader(o);return m?(t.shaderSource(m,s),t.compileShader(m),m):null},a=n(t.VERTEX_SHADER,al),i=n(t.FRAGMENT_SHADER,il),r=t.createProgram();if(!a||!i||!r)return null;if(t.attachShader(r,a),t.attachShader(r,i),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){for(let o of[a,i])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(r,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},b=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let s=t.createTexture();return t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),b(o),o&&t.generateMipmap(t.TEXTURE_2D),s},h=d(),w=(o,s,m,p)=>o.tex&&o.w===s&&o.h===m?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),b(p),t.texStorage2D(t.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(s,m)))+1:1,t.RGBA8,s,m),o.w=s,o.h=m,!0),x=(o,s,m,p)=>{let S=s.width,M=s.height;if(w(o,S,M,m)&&(p=null),p&&h.ctx){let l=Math.min(S,Math.max(h.canvas.width,p.w)),W=Math.min(M,Math.max(h.canvas.height,p.h));(h.canvas.width!==l||h.canvas.height!==W)&&(h.canvas.width=l,h.canvas.height=W),p={x:Math.min(p.x,S-l),y:Math.min(p.y,M-W),w:l,h:W};let q=h.ctx;q.globalCompositeOperation="copy",q.imageSmoothingEnabled=!1,q.drawImage(s,p.x,p.y,p.w,p.h,0,0,p.w,p.h),t.texSubImage2D(t.TEXTURE_2D,0,p.x,M-p.y-p.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else p=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,s);return m&&t.generateMipmap(t.TEXTURE_2D),p??null},g=d(),R=d();if(!g.ctx||!R.ctx)return null;let $=12,k=new Map,A=0,E=(o,s)=>{let m=d();return m.canvas.width=o,m.canvas.height=s,m},Y=(o,s,m,p)=>{let S=`${o}x${s}|${m}x${p}`,M=k.get(S);if(!M){if(k.size>=$){let l="",W=1/0;for(let[J,ce]of k)ce.used<W&&([l,W]=[J,ce.used]);let q=k.get(l);for(let J of q?[q.back,q.front]:[])J&&(J.canvas.width=J.canvas.height=0);k.delete(l)}k.set(S,M={back:E(o,s),front:null,used:0})}return m&&!M.front&&(M.front=E(m,p)),M.used=++A,M},le={most:2},L=(o,s)=>{let m=o.refraction;if(!m||o.blob?.material||ne(m.blurMix??1)<1)return 0;let p=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*s;return p>0?ne(Math.floor(Math.log2(p*.8)-.5),0,le.most):0},re=new Map,U=d();if(!U.ctx)return null;let _=[],z=new Map,B=.5,f=new Set,v=.25,P=2,N=document.createElement("canvas"),X=N.getContext("2d",{willReadFrequently:!0}),te=o=>{if(!X)return null;let s=Math.max(1,Math.round(o.width*v)),m=Math.max(1,Math.round(o.height*v));return(N.width<s||N.height<m)&&(N.width=Math.max(N.width,s),N.height=Math.max(N.height,m)),X.globalCompositeOperation="copy",X.imageSmoothingQuality="high",X.drawImage(o,0,0,o.width,o.height,0,0,s,m),X.getImageData(0,0,s,m).data},Q=(o,s)=>{if(o.length!==s.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-s[m])>P)return!0;return!1},ge,j=()=>{if(ge!==void 0)return ge;ge=null;let o=n(t.FRAGMENT_SHADER,sl),s=t.createProgram(),m=t.createFramebuffer();return!o||!s||!m||(t.attachShader(s,a),t.attachShader(s,o),t.bindAttribLocation(s,u,"a"),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))?null:(t.useProgram(s),t.uniform1i(t.getUniformLocation(s,"uWas"),4),t.uniform1i(t.getUniformLocation(s,"uNext"),5),t.useProgram(r),ge={program:s,at:t.getUniformLocation(s,"uMix"),fbo:m,sure:!1})},V=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},xe=(o,s,m,p)=>{let S=j();if(!S)return V(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),w(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,S.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!S.sure&&(S.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),ge=null,V(o);t.viewport(0,0,o.w,o.h),t.useProgram(S.program),t.uniform4f(S.at,o.dx,o.dy,s,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(r),t.viewport(0,0,m,p),t.generateMipmap(t.TEXTURE_2D)},Re=400,Se=2e3,Ee=!1,se=!1,we={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,we.front),t.activeTexture(t.TEXTURE0);let ve=120,Le={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(r,"uBack"),0),t.uniform1i(t.getUniformLocation(r,"uFront"),1),t.uniform1i(t.getUniformLocation(r,"uAround"),2);let Te={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(r,"uFrostPic"),3);let ct=t.getUniformLocation(r,"uFrostPass"),ut=0,ke={tex:null,fbo:null,w:0,h:0,broken:!1},Rt=(o,s)=>{if(ke.broken)return!1;if(ke.tex&&ke.w>=o&&ke.h>=s)return!0;let m=Math.max(ke.w,o),p=Math.max(ke.h,s);return ke.tex&&t.deleteTexture(ke.tex),ke.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ke.tex),b(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,m,p),ke.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ke.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ke.tex,0),ke.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),ke.w=m,ke.h=p,!ke.broken},Ve=new Map,tn=o=>(Ve.has(o)||Ve.set(o,t.getUniformLocation(r,o)),Ve.get(o)??null),_e=[],wt=[],Yt=[],I=(o,s,m,p,S)=>{wt.push(o),Yt.push(m===void 0?1:p===void 0?2:S===void 0?3:4),_e.push(s,m??0,p??0,S??0)},wn=new Map,Mt=()=>{for(let o=0;o<wt.length;o++){let s=o*4,m=_e[s],p=_e[s+1],S=_e[s+2],M=_e[s+3],l=wn.get(wt[o]);if(l&&l[0]===m&&l[1]===p&&l[2]===S&&l[3]===M)continue;l?[l[0],l[1],l[2],l[3]]=[m,p,S,M]:wn.set(wt[o],l=[m,p,S,M]);let W=tn(wt[o]);Yt[o]===1?t.uniform1f(W,m):Yt[o]===2?t.uniform2f(W,m,p):Yt[o]===3?t.uniform3f(W,m,p,S):t.uniform4f(W,m,p,S,M)}},Pt=new WeakMap,Je=new Set,Ht=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Gt=document.createElement("canvas");Gt.width=Gt.height=1;let ft=Gt.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,dt=new Map,Xe=o=>{if(!ft)return[1,1,1,1];let s=Kt.test(o)&&!/currentcolor/i.test(o),m=s?dt.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let p=document.createElement("span");p.style.color=o,document.body.appendChild(p);let S=getComputedStyle(p).color;p.remove(),ft.clearRect(0,0,1,1),ft.fillStyle=S,ft.fillRect(0,0,1,1);let[M,l,W,q]=ft.getImageData(0,0,1,1).data;return s&&(dt.size>400&&dt.clear(),dt.set(o,[M/255,l/255,W/255,q/255])),[M/255,l/255,W/255,q/255]},Pe={x:0,y:0,active:!1,moved:!1,mix:0},ze={x:0,y:0,over:null,id:-1},tt=new Map,ln=!1,Qe=o=>o.canvas.parentElement,cn=o=>!!o.blob&&Math.abs(ze.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(ze.y-(o.sy+o.blob.y))<=o.blob.hy,Nn=(o,s)=>{if((Math.abs(ze.x-s.sx)>s.hx||Math.abs(ze.y-s.sy)>s.hy)&&!cn(s))return!1;if(s.free)return!0;let m=Qe(o);return!!m&&ze.over instanceof Node&&m.contains(ze.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},no=o=>{let s=Qe(o);for(let[m,p]of tt){let S=Qe(m);if(m!==o&&!p.free&&m.visible&&s&&S&&S!==s&&s.contains(S)&&Nn(m,p))return!1}return!0},Wt=(o,s,m)=>{let p=tt.get(o);if(!p)return!1;let S=p.press||p.key,M=Lt.on&&S?Lt.press:0;if(m){let l=p.glow.x!==M;return p.glow.x=M,p.glow.v=0,l}return it(p.glow,M,S?{omega:2*Math.PI/Math.max(Lt.rise,.01),zeta:ne(1-Lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Lt.fade,.01),zeta:1},s)},oo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",De=new Map,nn=(o,s=!1)=>{if(s)return{...nn(o),...Zi};if(o<=0)return Bn;if(o>=1)return Eo;let m={...Bn};for(let p of Object.keys(m))m[p]=pe(Bn[p],Eo[p],o);return m},Rn=(o,s,m,p,S,M=!1,l=!1)=>{let W=Qe(o);if(!W)return null;let q=De.get(o);q||De.set(o,q={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=W.getBoundingClientRect();q.glow.x<.08&&(q.spread.x=q.spread.v=0),q.x=s===void 0?0:ne(s-(J.left+J.width/2),-J.width/2,J.width/2),q.y=m===void 0?0:ne(m-(J.top+J.height/2),-J.height/2,J.height/2),q.choice=!!p,q.halo=M,q.brief=l,q.height=(p??S??W).offsetHeight,q.small=p?0:1-Ie(2,2.4,(S??W).offsetWidth/Math.max(q.height,1));let ce=nn(q.small,q.brief);return q.level=Math.min(Math.max(q.glow.x,0)+(p?ce.select:1),ce.stack),q.hold=ce.hold,O(),q},ro=(o,s,m)=>{let p=De.get(o);if(!p)return!1;if(m){let J=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,J}let S=p.by!==-1||p.key||p.hold>0,M=p.hold>0;p.hold=Math.max(0,p.hold-s);let l=nn(p.small,p.brief),W=it(p.glow,S?p.level:0,{omega:S?l.riseSpeed:l.fadeSpeed,zeta:1},s),q=it(p.spread,S||p.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},s);return M||W||q&&p.glow.x>.004},Fo=o=>{let s=De.get(o);if(!s||s.glow.x<=.004)return;let m=nn(s.small,s.brief),p=Math.max(.5,o.grow??1),S=ne(s.spread.x),M=s.choice?m.selectReach+m.selectSpread*S:m.reach+m.spread*S;return{x:s.x/p,y:s.y/p,r:s.height*M,amount:Math.max(0,s.glow.x)*m.amount,blob:1,halo:s.halo?{around:"body",amount:m.halo}:void 0}},Ft=new Map,Bo=o=>{let s=Ft.get(o);return s||Ft.set(o,s={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),s},ao=(o,s)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-s.x.x,y:m.top+m.height/2-s.y.x}},Hn=(o,s)=>{s.by=null,o.held=!1},Oo=(o,s,m)=>{let p=Ft.get(o);if(!p&&o.grow===void 0)return!1;let S=Qe(o);if(!S)return!1;let M=p??Bo(o);M.by&&(o.pull!==!0||!et.on)&&Hn(o,M);let l=1,W=1,q=!1;if(m)M.x.x=M.x.v=M.y.x=M.y.v=M.driftX=M.driftY=0;else if(M.by||M.x.x!==0||M.y.x!==0||M.x.v!==0||M.y.v!==0||M.driftX!==0||M.driftY!==0){let at=Math.max(S.offsetWidth,1),Ge=Math.max(S.offsetHeight,1),Ye=Math.max(at,Ge),ht=Ye<=et.smallUntil,bt=0,ot=0,Ae=M.by;if(Ae){let gt=ao(S,M),In=ht?Ae.nowX-Ae.x-(gt.x-Ae.cx):Ae.nowX-ne(Ae.nowX,gt.x-at/2,gt.x+at/2),$n=ht?Ae.nowY-Ae.y-(gt.y-Ae.cy):Ae.nowY-ne(Ae.nowY,gt.y-Ge/2,gt.y+Ge/2),co=ht?et.smallReach+et.smallReachPerPx*Ye:Math.min(et.reachMax,et.reach+et.reachPerPx*Ye);bt=Ya(In,co,et.resistance),ot=Ya($n,co,et.resistance),s>0&&(M.driftX+=((gt.x-Ae.lastX)/s-M.driftX)*Math.min(1,s*et.driftIn),M.driftY+=((gt.y-Ae.lastY)/s-M.driftY)*Math.min(1,s*et.driftIn)),Ae.lastX=gt.x,Ae.lastY=gt.y}else M.driftX=Math.abs(M.driftX)<1?0:M.driftX*Math.exp(-s*et.driftOut),M.driftY=Math.abs(M.driftY)<1?0:M.driftY*Math.exp(-s*et.driftOut);let jt=Ae?{omega:2*Math.PI/(et.follow+et.followPerPx*Ae.size),zeta:1}:{omega:2*Math.PI/et.release,zeta:1-et.releaseBounce},Cn=it(M.x,bt,jt,s),io=it(M.y,ot,jt,s),Ho=ht?et.smallStretchMax:et.stretchMax,Ct=(gt,In,$n)=>Math.min(Ho,et.stretch*Math.abs(gt.x)/In+et.stretchPerSpeed*Math.abs(gt.v)+et.stretchPerDrift*Math.abs($n)),un=Ct(M.x,at,M.driftX),lo=Ct(M.y,Ge,M.driftY);l=(1+un)/Math.sqrt(1+lo),W=(1+lo)/Math.sqrt(1+un),q=!!Ae||Cn||io||M.driftX!==0||M.driftY!==0}let J=Math.abs(M.x.x)>.01||Math.abs(M.y.x)>.01,ce=`${M.x.x.toFixed(3)}px`,ue=`${M.y.x.toFixed(3)}px`,T=J?M.own?`calc(${M.own[0]} + ${ce}) calc(${M.own[1]??"0px"} + ${ue})`:`${ce} ${ue}`:"",ie=o.grow??1,Me=Math.abs(l-1)<1e-4&&Math.abs(W-1)<1e-4,oe=Me?ie===1?"":ie.toFixed(4):`${(ie*l).toFixed(5)} ${(ie*W).toFixed(5)}`;(T!==M.moved||oe!==M.scaled)&&(q=!0),T!==M.moved&&(S.style.translate=M.moved=T),oe!==M.scaled&&(S.style.scale=M.scaled=oe);let Ue=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return Ue.x=J?M.x.x:0,Ue.y=J?M.y.x:0,Ue.sx=Me?1:l,Ue.sy=Me?1:W,q},Do=o=>{let s=Pe.x-o.screenX,m=Pe.y-o.screenY,p=Math.hypot(s,m),S=o.cursorLight?Pe.mix:0;return{aim:S>0&&p>.5?Math.round(Math.atan2(m,s)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:S}},Gn=(o,s)=>{let m=Lt.on&&s.pointerLight!==!1?ne(o.glow.x):0;if(m<=0)return null;let p=.2126*s.surface[0]+.7152*s.surface[1]+.0722*s.surface[2],S=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(s.hx,s.hy),M=ne(Lt.size*2*S,Lt.sizeMin,Math.max(Lt.sizeMin,Lt.sizeMax));return[o.x,o.y,M,m*ne(pe(Lt.strengthDark,Lt.strength,Ie(.25,.6,p)))]},kn=4,so=Array.from({length:kn},(o,s)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${s}]`)),No=Array.from({length:kn},(o,s)=>`uNearPair[${s}]`),vn=so[0].length*4+2,yn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ne((1-o.refraction.frost)/.4):0,Wr=o=>{let s=o.reflection?ne(o.reflection.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)):0;return{deep:Math.max(.01,Oe.depth)*Math.max(1,Math.min(o.hx,o.hy,s||1/0)),reach:yn(o)>0&&o.reflection?s:0,soft:Math.max(0,Oe.soft)*s}},Ut=new Map,y=new Set,C=!1,F=(o,s)=>{let m=Qe(o);if(!m||!s||s.width<2||s.height<2)return null;let p=s.scale&&s.scale>0?s.scale:1,S=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)),M=s.refraction?(s.band??0)*s.unit:0;return{v:o,m:s,host:m,g:p,sx:s.screenX,sy:s.screenY,x:s.screenX+s.bodyX*p,y:s.screenY,hx:Math.max(s.hx,.5*s.unit)*p,hy:Math.max(s.hy,.5*s.unit)*p,r:S*p,fr:Math.min(Math.max(S,M),Math.max(0,Math.min(s.hx,s.hy)-.5))*p,rest:rl*s.unit*p,du:s.unit*p}},H=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,Z=(o,s,m,p,S)=>{let M=1/o.du,l=s.m,W=l.refraction,q=l.border?Math.max(0,l.borderWidth??1):0,J=l.border??l.color;S.push((s.x-o.sx)*M,(s.y-o.sy)*M,s.hx*M,s.hy*M),S.push(s.r*M,s.fr*M,Math.max(m*M,.001),Math.max(l.bevel,2)*s.du*M),S.push(l.color[0],l.color[1],l.color[2],W?ne(W.frost):0),S.push(J[0],J[1],J[2],q>0?ne(l.borderAlpha??1):0),S.push((W?.refract??0)*s.du*M,W?1:0,q*s.g*M,Do(l).aim),S.push(l.shadow*l.strength,l.shadowSoftness*s.du*M,l.shadowOffset*s.du*M,s.du*M);let ce=Wr(l),ue=yn(o.m);S.push(ce.deep*s.g*M,ce.reach*s.g*M,ce.soft*s.g*M,ue>0?yn(l)/ue:0);let T=l.glow??Fo(s.v);T?S.push((s.sx+T.x*s.g-o.sx)*M,(s.sy+T.y*s.g-o.sy)*M,T.r*s.g*M,Math.max(0,T.amount)):S.push(0,0,1,0);let ie=tt.get(s.v),Me=ie?Gn(ie,l):null;Me?S.push((s.sx+Me[0]*s.g-o.sx)*M,(s.sy+Me[1]*s.g-o.sy)*M,Me[2]*s.g*M,Me[3]):S.push(0,0,1,0);let[oe,Ue]=[H(o.host),H(s.host)];S.push((oe!==Ue?Ue>oe:o.host.compareDocumentPosition(s.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},fe=o=>{let s=[],m=new Set;for(let l of Je){if(l.button!==!0||!l.visible)continue;m.add(l);let W=o.get(l);W===void 0&&o.set(l,W=l.lens(!1));let q=F(l,W);q&&s.push(q)}y=m;let p=new Set,S=new Set,M=new Set;for(let l of s){let W=[];for(let T of s){if(T===l||l.host.contains(T.host)||T.host.contains(l.host))continue;let ie=el(Math.min(l.rest,T.rest));if(ie<=0)continue;let Me=Math.max(Math.abs(T.x-l.x)-l.hx-T.hx,Math.abs(T.y-l.y)-l.hy-T.hy),oe=ie*(1-Ie(.5,1,Me/ie));oe>.05&&W.push({b:T,gap:Me,k:oe,join:(1-Ie(ie/4,ie/2,Me))*ne(sn.light)})}W.sort((T,ie)=>T.gap-ie.gap);let q=[],J=[];for(let{b:T,k:ie,join:Me}of W.slice(0,kn))Z(l,T,ie,Me,q),J.push(T.host);let ce=Ut.get(l.v);((ce?.length??0)!==q.length||q.some((T,ie)=>T!==ce[ie]))&&p.add(l.v),q.length?(Ut.set(l.v,q),M.add(l.v)):Ut.delete(l.v);let ue=l.v.near??[];(ue.length!==J.length||J.some(T=>!ue.includes(T)))&&(l.v.near=J.length?J:void 0,S.add(l.v))}for(let l of[...Ut.keys()])M.has(l)||(Ut.delete(l),p.add(l));return{changed:p,regrouped:S}},K={grain:32,most:.85},Ce=(o,s,m,p,S,M)=>{let l=s.refraction;if(!l?.part||M||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||s.blob||s.droplet&&s.droplet.r>0||s.droplets?.length||o.button===!0&&sn.on&&Ut.get(o)?.length)return null;let W=s.unit,q=l.magnify>=0?1:1/(1+l.magnify),J=Math.max(s.hx,W/2)+2,ce=Math.max(s.hy,W/2)+2,ue=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*W,T=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(W*m/2.27,.001)),ie=2**(Math.ceil(Math.max(T,0))+2)+4,Me=(Ye,ht,bt)=>{let ot=Math.max(0,Math.floor(ne(Ye*m,0,bt)-ie)),Ae=Math.min(bt,Math.ceil(ne(ht*m,0,bt)+ie)),jt=Math.min(bt,Math.ceil((Ae-ot)/K.grain)*K.grain);return[Math.max(0,Math.min(ot,bt-jt)),jt]},[oe,Ue]=Me(s.cx+Math.min(0,q*(s.bodyX-J))-ue,s.cx+Math.max(0,q*(s.bodyX+J))+ue,p),[at,Ge]=Me(s.cy-q*ce-ue,s.cy+q*ce+ue,S);return Ue*Ge<K.most*p*S?{x:oe,y:at,w:Ue,h:Ge}:null},Ze=(o,s)=>!o||!!s&&o.x<=s.x&&o.y<=s.y&&o.x+o.w>=s.x+s.w&&o.y+o.h>=s.y+s.h,ye={pad:3,most:.85},Fe=(o,s,m,p,S,M)=>{if(S||M||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,W=Math.max(o.hx/l,.5),q=Math.max(o.hy/l,.5),J=W,ce=q,ue=q;if(o.shadow*o.strength>0){let Ye=o.shadowSoftness,ht=o.shadowOffset;if(!(Ye>0)||!Number.isFinite(ht))return null;J=W+1.5*Ye,ce=q+Math.max(0,Ye-ht,1.5*Ye-1.6*ht),ue=q+Math.max(0,Ye+ht,1.5*Ye+1.6*ht)}let T=l*s,ie=(o.cx+o.bodyX)/l,Me=o.cy/l,oe=Math.max(0,Math.floor((ie-J)*T)-ye.pad),Ue=Math.min(m,Math.ceil((ie+J)*T)+ye.pad),at=Math.max(0,Math.floor((Me-ce)*T)-ye.pad),Ge=Math.min(p,Math.ceil((Me+ue)*T)+ye.pad);return Ue>oe&&Ge>at&&(Ue-oe)*(Ge-at)<ye.most*m*p?{x:oe,y:at,w:Ue-oe,h:Ge-at}:null},me=(o,s,m,p,S=!1,M=!1)=>{let l=p!==void 0?p:o.lens(s),W=Pt.get(o);if(W||Pt.set(o,W={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),W.sent.length=0;return}let q=`${l.left}|${l.top}|${l.width}|${l.height}`;if(q!==W.box){W.box=q;let G=o.canvas.style;G.left=`${l.left}px`,G.top=`${l.top}px`,G.width=`${l.width}px`,G.height=`${l.height}px`}let J=Math.min(window.devicePixelRatio||1,2),ce=Math.max(2,Math.round(l.width*J)),ue=Math.max(2,Math.round(l.height*J));(o.canvas.width!==ce||o.canvas.height!==ue)&&(o.canvas.width=ce,o.canvas.height=ue,W.sent.length=0);let T=l.unit,ie=l.refraction,Me=!0,oe,Ue,at=!!ie&&ie.paint.length>1,Ge=L(l,J),Ye=ie?.part?Ce(o,l,J,ce,ue,Ge):null;if(ie){oe=re.get(o),oe||re.set(o,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let G=performance.now(),St=oe.w===ce&&oe.h===ue&&oe.skip===Ge,vt=Ze(oe.held,Ye);Pe.active&&Math.abs(Pe.x-l.screenX)<=l.width/2+Le.reach&&Math.abs(Pe.y-l.screenY)<=l.height/2+Le.reach&&(oe.near=G);let Dt=M&&G-oe.near>Le.after;if(Me=!m&&St&&vt&&(S||Dt||G-oe.at<ve),!Me){let Jt=Ge?Math.max(2,Math.ceil(ce/2**Ge)):ce,Qt=Ge?Math.max(2,Math.ceil(ue/2**Ge)):ue,st=Y(Jt,Qt,at?ce:0,at?ue:0);st.back.ctx.setTransform(1,0,0,1,0,0),st.back.ctx.clearRect(0,0,Jt,Qt),Ge?st.back.ctx.setTransform(Jt/l.width,0,0,Qt/l.height,0,0):st.back.ctx.setTransform(J,0,0,J,0,0),at&&st.front&&(st.front.ctx.setTransform(1,0,0,1,0,0),st.front.ctx.clearRect(0,0,ce,ue),st.front.ctx.setTransform(J,0,0,J,0,0)),Me=ie.paint(st.back.ctx,(st.front??R).ctx)===!1&&St&&vt,Me||(Ue=st,oe.w=ce,oe.h=ue,oe.skip=Ge,oe.at=G)}}_e.length=wt.length=Yt.length=0;let ht=ie?ne((1-ie.frost)/.4):0,bt=l.strength*Math.max(0,l.tune?.mirror??1)*ht,ot=bt>.001?l.reflection:void 0;if(s&&l.reflection&&!ot){let G=z.get(o);G&&(G.due=!0)}let Ae,jt=!1,Cn,io=-1;if(ot){let G=z.get(o);G||(Oe.fade>0&&j(),z.set(o,G={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Cn=G;let St=G,vt=ne(ot.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)),Dt=Math.max(2,Math.ceil((l.width+2*vt)*B)),Jt=Math.max(2,Math.ceil((l.height+2*vt)*B)),Qt=performance.now();if((s||ot.live&&m||G.w!==Dt||G.h!==Jt||G.reach!==vt)&&(G.due=!0),!(G.due&&G.w&&o.around==="moving"&&!ot.live)){if(G.due&&G.w&&Ee&&!ot.live&&Qt-G.at<Se)G.busy=!0;else if(G.due&&G.w&&Qt-G.at<Re)G.timer||(G.timer=window.setTimeout(()=>{St.timer=0,z.get(o)===St&&(o.repaint=!0,O())},Re-(Qt-G.at)));else if(G.due){G.due=!1,(U.canvas.width!==Dt||U.canvas.height!==Jt)&&(U.canvas.width=Dt,U.canvas.height=Jt);let st=U.ctx;st.setTransform(1,0,0,1,0,0),st.clearRect(0,0,Dt,Jt),st.setTransform(B,0,0,B,vt*B,vt*B),ot.paint(st,vt),Ae=G,G.since&&Qt-G.since>=G.over&&V(G);let jr=Math.max(0,ot.live?Math.min(Oe.fade,Re):Oe.fade),Jr=G.pic.tex!==null&&G.w===Dt&&G.h===Jt&&G.reach===vt,lr=jr>0?te(U.canvas):null;Jr&&lr&&G.glance&&Q(lr,G.glance)&&j()?(jt=!0,G.since=Qt,G.over=jr,G.even=!!ot.live,G.dx=(l.left-G.left)*B/Dt,G.dy=-(l.top-G.top)*B/Jt):Jr||(G.since=0),G.glance=lr,G.w=Dt,G.h=Jt,G.at=Qt,G.left=l.left,G.top=l.top,G.reach=vt,_.push(G),Me=!1}}if(G.since){Me=!1;let st=(Qt-G.since)/G.over;io=st>=1?1:G.even?st:.5-.5*Math.cos(Math.PI*st),st<1&&f.add(o)}I("uAroundBox",(G.left-l.left-G.reach)/T,(G.top-l.top-G.reach)/T,G.w/B/T,G.h/B/T),I("uAroundScale",B*T),I("uReach",vt/T)}else I("uAroundBox",0,0,1,1),I("uAroundScale",1),I("uReach",0);I("uTextured",ie?1:0),I("uRefract",ie?.refract??0),I("uMag",ie?.magnify??0),I("uDisp",ie?.dispersion??0),I("uBlurCenter",ie?.blurCenter??0),I("uBlurEdge",ie?.blurEdge??0),I("uBlurShift",Math.log2(Math.max(T*J/2.27,.001))),I("uFrost",ie?.frost??0),I("uBackSkip",Ge),I("uFrostBlur",Math.max(0,ie?.blur??0)/T),I("uFrostMix",ne(ie?.blurMix??1));let Ho=Math.max(0,ie?.radial??0);I("uRadial",Ho*window.innerWidth/T,Ho*window.innerHeight/T);let Ct=ie?.bezel&&ie.bezel.depth>0?ie.bezel:void 0;I("uBezel",Ct?Ct.depth/T:0,Ct?Ct.bend/T:0,Ct?ne(Ct.zoom??1,.25,8):1,Ct?Math.max(0,Ct.split??0):0),I("uBezelShine",Ct?ne(Ct.shine??0):0),I("uCssPx",1/T),I("uSize",ce,ue),I("uUnit",T*J),I("uDevicePx",1/(T*J)),I("uCenter",l.cx/T,l.cy/T),I("uHalf",Math.max(l.hx/T,.5),Math.max(l.hy/T,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/T);I("uRadius",un);let lo=ie?Ct?Ct.depth/T:l.band??0:0;I("uBand",lo);let gt=G=>Math.min(Math.max(G,lo),Math.max(0,(Math.min(l.hx,l.hy)-.5)/T));I("uFieldRadius",gt(un));let[In,$n,co,Ur]=l.corners?l.corners.map(G=>Math.max(0,Math.min(G,l.hx-.5,l.hy-.5)/T)):[un,un,un,un];I("uCorners",In,$n,co,Ur),I("uFieldCorners",gt(In),gt($n),gt(co),gt(Ur)),I("uBodyX",l.bodyX/T),I("uDrop",(l.droplet?.x??0)/T,(l.droplet?.r??0)/T,(l.droplet?.k??0)/T);let zn=l.droplets,_r=zn?Math.min(Ka.length,zn.length):0;I("uDropCount",_r);for(let G=0;G<_r;G++)I(Ka[G],zn[G].x/T,zn[G].y/T,zn[G].r/T,zn[G].k/T);let xt=l.blob;I("uBlob",(xt?.x??0)/T,(xt?.y??0)/T,(xt?.hx??0)/T,(xt?.hy??0)/T),I("uBlobShape",(xt?.r??0)/T,(xt?.k??0)/T),I("uBlobNeck",(xt?.neck?.x??0)/T,(xt?.neck?.w??0)/T),I("uBlobFade",xt?.fade?.amount??0,xt?.fade?.reach??.5);let on=xt?.material;I("uBlobMat",ne(on?.frost??0),Math.max(0,on?.blur??0)/T,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),I("uBlobLine",Math.max(0,on?.borderWidth??0)/T,ne(on?.borderAlpha??0),on?1:0,ne(on?.borderShade??1));let ar=on?.color??l.color;I("uBlobLook",ar[0],ar[1],ar[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),I("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};I("uRim",.55*l.strength*(Xt.rim??1)),I("uCaustic",.08*l.strength*(Xt.caustic??1)),I("uInner",.1*l.strength*(Xt.inner??1)),I("uTopRefl",.3*l.strength*(Xt.reflection??1)),I("uTopBase",.02*l.strength*(Xt.reflection??1)),I("uRimWidth",Math.max(.05,Xt.rimWidth??1)),I("uFresnel",.02*(Xt.fresnel??1));let Xr=l.reflection?ne(l.reflection.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)):0,Gs=Math.max(.01,Oe.depth)*Math.max(1,Math.min(l.hx,l.hy,Xr||1/0))/T;I("uMirror",ne(Oe.line)*bt,Oe.band*bt,Gs,ne(Oe.dim)),I("uSoft",Math.max(0,Oe.soft)*Xr/T);let sr=Math.max(Oe.near+Oe.mid+Oe.far,.001);I("uSeen",Oe.near/sr,Oe.mid/sr,Oe.far/sr,Math.max(0,Oe.gain)),I("uBounce",Math.max(0,Oe.bounce),ne(Oe.tint)*ht),I("uFall",Math.max(.05,Oe.fall)),I("uUnder",Math.max(0,Oe.under),Math.max(Oe.under+.001,Oe.underFull)),I("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),I("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),I("uSaturation",Math.max(0,Xt.saturation??1)),I("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),I("uShadow",l.shadow*l.strength),I("uShadowSoft",l.shadowSoftness),I("uShadowOffset",l.shadowOffset),I("uShadowFlush",l.shadowFlush?1:0),I("uSurface",...l.surface),I("uColor",...l.color),I("uEdgeClear",l.edgeClear),I("uBorder",...l.border??l.color);let ir=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;I("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+ir)/T:0),I("uOutline",...l.outline?.color??l.color,ir?ne(l.outline.alpha):0),I("uOutlineWidth",ir/T),I("uBorderAlpha",ne(l.borderAlpha??1));let{aim:qr,mix:Is}=Do(l);I("uLightDir",Math.cos(qr),Math.sin(qr)),I("uLightMix",Is);let dn=l.glow??Fo(o);I("uGlow",(dn?.x??0)/T,(dn?.y??0)/T,(dn?.r??0)/T,Math.max(0,dn?.amount??0)),I("uGlowHalo",dn?.halo?dn.halo.around==="blob"&&xt?2:1:0,ne(dn?.halo?.amount??0)),I("uGlowBlob",ne(dn?.blob??1));let Ke=tt.get(o),An=l.lightOf&&l.lightOf!==o?tt.get(l.lightOf):void 0;if(An)Ke={...An,x:An.x+An.sx-An.bodyX-l.screenX,y:An.y+An.sy-l.screenY};else if(Lt.on&&l.pointerLight!==!1){if(!Ke){let St=Qe(o);Ke={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!St&&getComputedStyle(St).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},tt.set(o,Ke)}Ke.sx=l.screenX+l.bodyX,Ke.sy=l.screenY,Ke.hx=l.hx,Ke.hy=l.hy,Ke.bodyX=l.bodyX,Ke.blob=xt?{x:xt.x,y:xt.y,hx:xt.hx,hy:xt.hy}:null;let G=Ke.press||ze.id!==-1&&Nn(o,Ke)&&no(o);G!==Ke.press&&(ln=!0,G&&(Ke.x=ze.x-l.screenX,Ke.y=ze.y-l.screenY,Ke.onBlob=cn(Ke)&&(Math.abs(ze.x-Ke.sx)>Ke.hx||Math.abs(ze.y-Ke.sy)>Ke.hy))),Ke.press=G}let uo=Ke?Gn(Ke,l):null;uo?I("uLight",uo[0]/T,uo[1]/T,uo[2]/T,uo[3]):I("uLight",0,0,1,0);let En=o.button===!0&&sn.on?Ut.get(o):void 0,Go=En?Math.min(kn,En.length/vn):0;I("uNearCount",Go),Go&&I("uNearFade",Math.max(.01,sn.lightFade));for(let G=0;G<Go;G++){let St=so[G];for(let vt=0;vt<St.length;vt++){let Dt=G*vn+vt*4;I(St[vt],En[Dt],En[Dt+1],En[Dt+2],En[Dt+3])}I(No[G],En[G*vn+vn-2],En[G*vn+vn-1])}if(Me&&W.sent.length===_e.length&&_e.every((G,St)=>G===W.sent[St]))return;W.sent=_e.slice(),(e.width<ce||e.height<ue)&&(e.width=Math.max(e.width,ce),e.height=Math.max(e.height,ue)),t.viewport(0,0,ce,ue),t.activeTexture(t.TEXTURE0),oe&&Ue?oe.held=x(oe.back,Ue.back.canvas,!0,Ye):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??we.back),t.activeTexture(t.TEXTURE1),oe&&Ue?.front&&at?x(oe.front,Ue.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,at&&oe?.front.tex||we.front),Ae&&jt?([Ae.pic,Ae.was]=[Ae.was,Ae.pic],t.activeTexture(t.TEXTURE5),x(Ae.next,U.canvas,!0)):Ae&&(t.activeTexture(Ae.since?t.TEXTURE5:t.TEXTURE2),x(Ae.since?Ae.next:Ae.pic,U.canvas,!0)),Cn?.since&&(io>=1?V(Cn):xe(Cn,io,ce,ue)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Cn?.pic.tex||we.back),Mt();let Vr=ie&&!xt?.material?Math.max(0,ie.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*J:0,hn=Vr>=Te.sigma&&4*l.hx*l.hy*J*J>=Te.area?Math.min(Te.most,Math.floor(Vr/Te.texel)):0,Yr=hn>=2?Math.ceil(ce/hn)+1:0,Kr=hn>=2?Math.ceil(ue/hn)+1:0;if(hn>=2&&Rt(Yr,Kr)){let G=1/(hn*ke.w),St=1/(hn*ke.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,we.front),t.bindFramebuffer(t.FRAMEBUFFER,ke.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Yr,Kr),t.uniform4f(ct,1,hn,G,St),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,ce,ue),t.bindTexture(t.TEXTURE_2D,ke.tex),t.uniform4f(ct,2,hn,G,St),ut=2}else ut&&(t.uniform4f(ct,0,1,0,0),ut=0);let At=Fe(l,J,ce,ue,Go,!!dn?.halo);At&&(t.enable(t.SCISSOR_TEST),t.scissor(At.x,ue-At.y-At.h,At.w,At.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,ce,ue),At?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,At.x,e.height-ue+At.y,At.w,At.h,At.x,At.y,At.w,At.h)):o.ctx.drawImage(e,0,e.height-ue,ce,ue,0,0,ce,ue),o.drawn?.()},Ne=new Set,nt=o=>{let s=!1;for(let m of[...Ne])m(o)?s=!0:Ne.delete(m);return s},mt=!1,Be=0,D=o=>{let s=Be?Math.min((o-Be)/1e3,.03333333333333333):.016666666666666666;Be=o,mt=nt(s),mt?requestAnimationFrame(D):Be=0},de=()=>{mt||!Ne.size||(mt=!0,requestAnimationFrame(D))},be=0,We=0,pt=o=>{if(be=0,kt)return;let s=We?Math.min((o-We)/1e3,1/30):1/60;We=o;let m=Ht.matches,p=Pe.active&&!m?1:0,S=Pe.mix;Pe.mix+=(p-Pe.mix)*Math.min(1,s*6),Math.abs(Pe.mix-p)<.002&&(Pe.mix=p);let M=Pe.moved||Pe.mix!==S;Pe.moved=!1;let l=Pe.mix!==p;Ee=se||l,nt(s)&&(l=Ee=!0);let W=sn.on;if(!W&&Ut.size){for(let T of Ut.keys())T.near=void 0,T.dirty=!0;Ut.clear()}let q=[],J=!1,ce=!1,ue=C;C=!1;for(let T of Je){let ie=T.step(s,m),Me=Oo(T,s,m),oe=ie||Me,Ue=Wt(T,s,m),at=ro(T,s,m),Ge=Ue||at;(oe||Ge)&&(l=Ee=!0);let Ye=W&&T.button===!0;Ye&&T.visible!==y.has(T)&&(ue=!0);let ht=f.delete(T);if(!T.visible)continue;let bt=T.repaint===!0;if(T.around==="changed"){let ot=z.get(T);ot&&J?ce=!0:(T.around=void 0,ot&&(J=ht=ot.due=!0))}if(oe||Ge||T.dirty||bt||M||ht){let ot=!(oe||Ge||T.dirty||bt||M),Ae=T.dirty;T.dirty=!1,T.repaint=!1;let jt=!(oe||Ge||Ae||bt);Ye?q.push({v:T,refresh:Ae,repaint:oe||Ae||bt,kept:ot,lightOnly:jt}):me(T,Ae,oe||Ae||bt,void 0,ot,jt)}}if(W&&(q.length||ue)){let T=new Map;for(let oe of q)T.set(oe.v,oe.v.lens(oe.refresh));let{changed:ie,regrouped:Me}=fe(T);for(let oe of q)me(oe.v,oe.refresh,oe.repaint||Me.has(oe.v),T.get(oe.v),oe.kept,oe.lightOnly&&!ie.has(oe.v)&&!Me.has(oe.v));for(let oe of ie)oe.visible&&!q.some(Ue=>Ue.v===oe)&&me(oe,!1,Me.has(oe),T.get(oe))}if(ln&&(l=!0),ln=!1,l)for(let T of _)T.busy=!0;if(_.length=0,se=l,l)O();else{be||(We=0);let T=!1;for(let[ie,Me]of z)Me.busy&&(Me.busy=!1,Me.due=!0,Me.at=0,ie.repaint=!0,T=!0);T&&O()}(f.size||ce)&&O()},O=()=>{!be&&!kt&&(be=requestAnimationFrame(pt))},ae=()=>{for(let o of Je)o.dirty=!0;O()},ee=120,$e={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let o=ee-(performance.now()-$e.at);if(o>1){$e.timer=window.setTimeout(Et,o);return}$e.timer=0,$e.boxes.clear();let s=!1;for(let m of $e.beside)Je.has(m)&&(m.around="changed",s=!0);$e.beside.clear(),s&&O()};window.addEventListener("scroll",o=>{let s=o.target instanceof Element?o.target:null;if(!(!s||!z.size)){if(!$e.boxes.has(s)){$e.boxes.add(s);let m;for(let[p,S]of z){if(!p.visible||!S.w||$e.beside.has(p)||s.contains(p.canvas))continue;m??=s.getBoundingClientRect();let M=p.canvas.getBoundingClientRect();m.right>M.left-S.reach&&m.left<M.right+S.reach&&m.bottom>M.top-S.reach&&m.top<M.bottom+S.reach&&($e.beside.add(p),p.around="moving")}}$e.at=o.timeStamp,$e.timer||($e.timer=window.setTimeout(Et,ee))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Pe.x=o.clientX,Pe.y=o.clientY,Pe.active=!0,Pe.moved=!0,O())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Pe.active=!1,Pe.moved=!0,O()}),window.addEventListener("pointerdown",o=>{if(!et.on||o.button!==0||Ht.matches||!(o.target instanceof Node)||On.has(o))return;let s=null,m=null;for(let M of Je){let l=Qe(M);if(!(M.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ft.get(M)?.by)return;(!m||m.contains(l))&&(s=M,m=l)}}if(!s||!m)return;let p=Bo(s);if(!p.moved){let M=getComputedStyle(m).translate;p.own=!M||M==="none"?null:M.split(" ")}let S=ao(m,p);p.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:S.x,cy:S.y,lastX:S.x,lastY:S.y,size:Math.max(m.offsetWidth,m.offsetHeight)},p.driftX=p.driftY=0,s.held=!0,O()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let s of Ft.values())s.by?.id===o.pointerId&&(s.by.nowX=o.clientX,s.by.nowY=o.clientY,O())},{passive:!0,capture:!0});let It=o=>{for(let[s,m]of Ft)m.by?.id===o.pointerId&&(Hn(s,m),O())};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0});let qe=()=>{Pe.moved=!0,O()};window.addEventListener("pointermove",o=>{!Lt.on||o.pointerId!==ze.id||(ze.x=o.clientX,ze.y=o.clientY,ze.over=o.target,qe())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Lt.on||o.button!==0||On.has(o)||(ze.x=o.clientX,ze.y=o.clientY,ze.over=o.target,ze.id=o.pointerId,qe())},{passive:!0,capture:!0});let Bt=o=>{if(o.pointerId===ze.id){ze.id=-1;for(let s of tt.values())s.press=!1;qe()}};window.addEventListener("pointerup",Bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||On.has(o)||!(o.target instanceof Node))return;let s=o.target instanceof Element?o.target.closest(oo):null,m=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,p=null,S=null;for(let l of Je){let W=Qe(l);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??W).contains(o.target):!m||l.choices===!1||!l.visible||!W.contains(m))||(!S||S.contains(W))&&(p=l,S=W)}let M=p&&Rn(p,o.clientX,o.clientY,p.button===!0?void 0:m??void 0);M&&(M.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let s of De.values())s.by===o.pointerId&&(s.by=-1,O())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Ot=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&o.repeat)return;if(!s){for(let W of De.values())W.key=!1;return O()}let m=document.activeElement;if(!m)return;let p=m.closest(oo),S=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,M=null,l=null;for(let W of Je){let q=Qe(W);if(!(!q||q.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!m.contains(W.canvas))continue;let J=Rn(W);J&&(J.key=!0)}else S&&W.choices!==!1&&W.visible&&q.contains(S)&&(!l||l.contains(q))&&(M=W,l=q)}if(M&&S){let W=S.getBoundingClientRect(),q=Rn(M,W.left+W.width/2,W.top+W.height/2,S);q&&(q.key=!0)}O()};window.addEventListener("keydown",Ot,!0),window.addEventListener("keyup",Ot,!0),window.addEventListener("focusout",()=>{for(let o of De.values())o.key=!1;O()},!0);let Mn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&(!Lt.on||o.repeat))return;let m=document.activeElement;for(let[p,S]of tt){let M=s&&!S.free&&!!m&&m.contains(p.canvas);M&&!S.key&&!S.press&&(S.x=S.bodyX,S.y=0),S.key=M}O()};return window.addEventListener("keydown",Mn,!0),window.addEventListener("keyup",Mn,!0),window.addEventListener("focusout",()=>{for(let o of tt.values())o.key=!1;O()},!0),new MutationObserver(ae).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ae).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ae),window.addEventListener("resize",ae,{passive:!0}),e.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of Je)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,s]of Ft){let m=Qe(o);o.held=!1,m&&s.moved&&(m.style.translate=""),m&&s.scaled&&(m.style.scale="")}Ft.clear(),de(),Qo=void 0}),{add:o=>{Je.add(o),C=!0,O()},remove:o=>{Je.delete(o),tt.delete(o),De.delete(o),o.button===!0&&(C=!0,O()),Ut.delete(o),y.delete(o),o.near=void 0;let s=Ft.get(o);if(s){Ft.delete(o),o.held=!1;let S=Qe(o);S&&s.moved&&(S.style.translate=""),S&&s.scaled&&(S.style.scale="")}let m=z.get(o);m&&(z.delete(o),f.delete(o),clearTimeout(m.timer),t.deleteTexture(m.pic.tex),t.deleteTexture(m.was.tex),t.deleteTexture(m.next.tex));let p=re.get(o);p&&(re.delete(o),t.deleteTexture(p.back.tex),t.deleteTexture(p.front.tex))},wake:O,light:(o,s)=>{o.button===!0||s?.press?Rn(o,void 0,void 0,void 0,s?.on,s?.press===!0&&o.button!==!0,s?.brief):Rn(o,void 0,void 0,s?.on??Qe(o)??void 0,void 0,!1,s?.brief)},lit:o=>(De.get(o)?.glow.x??0)>.004||(tt.get(o)?.glow.x??0)>.004,drive:o=>(Ne.add(o),kt?de():O(),()=>void Ne.delete(o)),resolveColor:Xe}}var Qo;function Lo(){return typeof window>"u"?null:(Qo===void 0&&(Qo=ll()),Qo)}var Ar={after:120,apart:50},ns=0,cl=0;function os(e,t){let n=()=>{let a=Math.max(ns,cl+Ar.after)-performance.now();if(a>0)return e(window.setTimeout(n,a));ns=performance.now()+Ar.apart,e(0),t()};e(window.setTimeout(n,Ar.after))}var ul=`
${er}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function rs(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=ul,document.head.appendChild(e)}var as=120,ss=.6,lt={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},dl=.92,bn={alpha:.08,darkAlpha:.79,width:.3},yc={tint:lt.tint,blur:lt.blur,optics:{borderColor:"#000000",borderAlpha:bn.alpha,borderWidth:bn.width,frostMix:lt.frostMix,frostEdge:lt.frostEdge,saturation:lt.saturation,bendDepth:lt.bendDepth,bendCurve:lt.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:bn.darkAlpha}}},tr=16,hl=1,Pr=28,fl=56,He=Qa,Fr=":is([role=option],[role=menuitem],[data-glass-item])",is=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ml=":is([role=listbox],[role=menu],[data-glass-list])",ls=.07,fs=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],pl={omega:28,zeta:1},gl={omega:16,zeta:1},bl=.3,cs=1.08,xl=1.04,wl=.08,vl=6,yl=.16,us=.7,Br={lift:.55,bloom:7,alpha:.65},Or={duration:.4,gap:.01,blur:10},nr=1.06,Ml=2,ds=(e,t)=>e*(window.devicePixelRatio||1)>=Ml?`blur(${e.toFixed(t)}px)`:"";function El(e,t,n,a,i){let r=Math.min(e.r,e.hx,e.hy),u=c=>{let h=Math.abs(t*c)+a*c,w=Math.abs(n*c)+i*c;if(h>e.hx+.5||w>e.hy+.5)return!1;let x=h-(e.hx-r),g=w-(e.hy-r);return x<=0||g<=0||x*x+g*g<=(r+.5)*(r+.5)};if(u(1))return 1;let d=.2,b=1;for(let c=0;c<12;c++){let h=(d+b)/2;u(h)?d=h:b=h}return d}var ms=`
${er}
${[...fs,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Or.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Or.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Or.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,hs=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function ps(e,t,n){let a,i=()=>Ja(a)==="quick",r=t==="morph",u=t==="grow",d=n==="bottom"?-1:1,b=null,c=null,h=null,w=null,x=null,g=null,R={x:0,v:0},$={x:0,v:0},k={x:0,v:0},A={x:0,v:0},E={x:0,v:0},Y=0,le={x:0,v:0},L=0,re=!1,U={x:0,v:0},_={x:0,v:0},z={x:0,v:0},B={x:1,v:0},f={x:0,v:0},v={x:0,v:0},P={x:0,y:0},N=0,X=!1,te=!1,Q="",ge=y=>{Q!==y&&(Q=y,c&&(y?c.dataset.glassLabel=y:delete c.dataset.glassLabel))},j=0,V=(y,C)=>1-Ie(2,2.4,y/Math.max(C,1)),xe=()=>{let y=r?Zo:Bn,C=r?ja:Eo;if(j<=0)return y;if(j>=1)return C;let F={...y};for(let H of Object.keys(F))F[H]=pe(y[H],C[H],j);return F},Re=0,Se=!1,Ee=!1,se=!1,we=!1,ve=0,Le=!0,Te=!1,ct=!1,ut=!1,ke=!1,Rt=!1,Ve=[],tn=0,_e=null,wt=!1,Yt=!1,I=1,wn=[1,1,1],Mt=[1,1,1],Pt=ss,Je=lt.tint,Ht=[1,1,1],kt=!0,Gt=24,ft=()=>!!h&&h.hasAttribute("data-open")&&!h.hasAttribute("data-ending-style"),Kt=()=>w?.getAnimations().forEach(y=>y.finish()),dt=0,Xe=0,Pe=-1,ze=-1,tt=(y,C,F,H)=>{if(!h)return!1;if(u){let Fe=F?y:Ie(je.contentFrom,Math.max(je.contentTo,je.contentFrom+.01),ne(R.x));Xe=!F&&!y?Math.min(Fe,Math.max(0,Xe-C/Math.max(je.closeFade,.01))):Fe,dt=Xe>0?99:0}else if(r){let Fe=F?y:Ie(0,Math.max(he.contentFade,.01),ne(E.x));Xe=!F&&!y&&he.closeSoft>.5?Math.min(Fe,Math.max(0,Xe-C/Math.max(he.closeFade,.01))):Fe,dt=Xe>0?99:0}else H!==void 0?(dt=H,Xe=Math.max(0,Xe-C/ls)):F?(dt=y?99:0,Xe=y):y?(Xe=1,R.x>He.itemsAt&&(dt=Math.min(dt+C,99))):(Xe=Math.max(0,Xe-C/ls),Xe||(dt=0));let Z=h.style,fe=(Fe,me)=>{Z.getPropertyValue(Fe)!==me&&Z.setProperty(Fe,me)},K=h.querySelectorAll(Fr),Ce=K.length;if(dt===0)Pe=-1;else if(Pe<0||Ce!==ze){Pe=0,ze=Ce;for(let Fe of K)Pe=Math.max(Pe,parseFloat(Fe.style.getPropertyValue("--glass-i")||getComputedStyle(Fe).getPropertyValue("--glass-i"))||0)}let Ze=Math.max(He.itemsFade,.01);fe("--glass-items",(Pe<0?dt:Math.min(dt,Math.max(Pe,Ce)*He.itemsGap+Ze)).toFixed(3)),fe("--glass-out",Xe.toFixed(3)),fe("--glass-gap",String(He.itemsGap)),fe("--glass-fade",String(Ze));let ye=!r&&!u&&(!!y||H!==void 0)&&dt<Ce*He.itemsGap+He.itemsFade;return ye!=="glassArriving"in h.dataset&&(ye?h.dataset.glassArriving="":delete h.dataset.glassArriving),r||u?!1:y?ye:Xe>0},ln=new WeakMap,Qe=(y,C,F)=>{let H=ln.get(y);H||ln.set(y,H={}),H[C]!==F&&(H[C]=F,y.style.setProperty(C,F))},cn=null,Nn=()=>cn?.isConnected&&h?.contains(cn)?cn:cn=h?.querySelector(ml)??null,no=()=>{let y=h?.getBoundingClientRect();return y&&y.width>2&&y.height>2?y:null},Wt=!1,oo=()=>{if(!r||!c||he.closeSoft>.5)return;let y=no(),C=c.getBoundingClientRect(),F=y?y.top+y.height/2-(C.top+C.height/2):0;k.x=0,k.v=(F<-4?1:-1)*he.kick*he.closeKick/Math.max(he.weight,.1),Wt=k.v!==0},De=()=>{x&&(x.dirty=!0),g&&(g.dirty=!0),b?.wake()},nn=(y,C,F=1,H=!1,Z=!H&&!ft())=>{if(!c||u&&H)return;u&&(Z=!1);let fe=c.getBoundingClientRect();f.x<.08&&(v.x=v.v=0);let K=H?1/0:.5;P.x=y===void 0?0:ne(y-(fe.left+fe.width/2),-fe.width*K,fe.width*K),P.y=C===void 0?0:ne(C-(fe.top+fe.height/2),-fe.height*K,fe.height*K),j=V(c.offsetWidth,c.offsetHeight);let Ce=xe();Re=Math.min(Math.max(f.x,0)+F*(H?Ce.select:1),Ce.stack),X=Z,te=H,N=Ce.hold},Rn=y=>{let C=X&&ft(),F=xe(),H=C?R.x<F.coverUntil:Ee||x?.held===!0||N>0;N=Math.max(0,N-y);let Z=it(f,H?Re:0,{omega:H?F.riseSpeed:C?F.coverFadeSpeed:F.fadeSpeed,zeta:1},y),fe=it(v,H||f.x>.004?1:0,{omega:F.spreadSpeed,zeta:1},y);return N>0||Z||fe&&f.x>.004},ro=()=>1+2*vl/Math.max(c?.offsetWidth??1,1),Fo=(y,C)=>{if(!c)return!1;let F=!ft()&&R.x<.004;if(C)return U.x=_.x=z.x=U.v=_.v=z.v=B.v=0,B.x=1,f.x=f.v=v.x=v.v=N=0,x&&(x.grow=1),ve=0,Le=F,ge(""),!1;F&&!Le&&(r&&he.closeSoft>.5||(ve=yl),r&&he.closeSoft<=.5&&f.x<us&&nn(void 0,void 0,us-Math.max(f.x,0),!1,!1),r&&ge("in")),F||ge(""),Le=F;let H=ve>0;ve=Math.max(0,ve-y);let Z=(Se||H)&&F?1:0;x&&(x.pull=F);let fe=(Ee||x?.held===!0)&&F,K=fe?Math.min(cs,ro()):Z?Math.min(xl,ro()):1,Ce=it(U,fe?1:0,So.press,y),Ze=it(_,Z,So.hoverX,y),ye=it(z,Z,So.hoverY,y),Fe=it(B,K,So.press,y);x&&(x.grow=B.x);let me=Rn(y);return Ce||Ze||ye||Fe||me||H},Ft=()=>({frost:Je,blur:lt.blur,bendCurve:lt.bendCurve,bendDepth:lt.bendDepth,borderAlpha:kt?bn.alpha:bn.darkAlpha,borderWidth:bn.width,color:Ht,saturation:lt.saturation,borderShade:kt?0:1}),Bo=()=>{if(!c)return null;let y=c.getBoundingClientRect(),C=Math.max(.5,Number(B.x.toFixed(4))),F={x:x?.pulled?.sx??1,y:x?.pulled?.sy??1},H=C===1&&F.x===1&&F.y===1?y:new DOMRect(y.left+(y.width-c.offsetWidth)/2,y.top+(y.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(H.width<2||H.height<2)return null;j=V(H.width,H.height);let Z=pe(1,Math.min(cs,ro()),ne(U.x,-.12,1.15)),fe=H.height*wl,K=no(),Ce=ne($.x,0,1.1),Ze=Math.round(k.x*128)/128,ye=r?0:Ze;K&&(I=K.top<H.top?-1:1);let Fe=K?Ce*Ie(0,.6,ne(R.x)):0,me={cx:H.left+H.width/2,cy:H.top+H.height/2+I*(He.triggerSag*Fe-He.triggerJolt*ye)+(r?d*he.throw*Ze:0),hx:(H.width/2*Z+fe*_.x)*F.x-1.5*Fe+3.2*ye,hy:(H.height/2*Z+fe*z.x)*F.y+Fe-2*ye},Ne,nt=0;if(ct=!1,K&&!r&&!u){let s=ne(R.x,-.04,1.08),m=ne(s),p=I<0?H.top:H.bottom,S=I<0?K.bottom:K.top,M=I<0?K.top:K.bottom,l=I*He.panelJolt*ye*Ie(0,.35,m),W=pe(p-I*6,S-I*He.neckPull*Ce,Ie(0,bl,m))+l,q=pe(p-I,M,s)+l*.5,J=pe(H.width*.3,K.width/2,s)*(1-.012*ye),ce=Math.max(Math.abs(q-W)/2,.5);nt=Ie(0,48,I*(q-p));let ue=1-Ie(2,2.4,H.width/H.height),T=Math.max(pe(He.neckSoftness,He.smallNeckSoftness,ue)*Ce*Ie(0,90,I*(q-p)),.05);ct=T>2*Math.max(I*(W-(me.cy+I*me.hy)),0),Ne={x:pe(me.cx,K.left+K.width/2,m)-me.cx,y:(W+q)/2-me.cy,hx:J,hy:ce,r:Math.min(pe(Gt,Gt*1.8,Ce),J,ce),k:T,neck:{x:0,w:Math.max(H.width*pe(.2,.6,ne(Ce)),ue*H.height*pe(He.smallNeck,He.smallNeckWide,ne(Ce)))},fade:{amount:ne(He.smallEdgeFade)*ue,reach:He.smallEdgeReach},material:Ft()}}let mt;if(K&&r&&h){let s=Math.abs(K.height-H.height)>=Math.abs(K.width-H.width),m=R.x,p=A.x,S=ne(1-he.pinch*(m-p),.5,1.3),M=Math.max(pe(pe(Math.min(me.hx,me.hy),me.hx,ne(he.seed)),K.width/2,s?p:m)*(s?S:1),1),l=Math.max(pe(me.hy,K.height/2,s?m:p)*(s?1:S),1),W=pe(me.cx,K.left+K.width/2,s?p:m),q=pe(me.cy,K.top+K.height/2,s?m:p)-d*he.drop*(ne(m)-Math.min(le.x,ne(m))),J=Math.min(pe(Math.min(M,l),Gt,Ie(Math.min(he.cornersFrom,.99),1,ne(E.x))),M,l),ce=Nn();nt=Ie(0,48,2*Math.max(M-me.hx,l-me.hy)),Ne={x:W-me.cx,y:q-me.cy,hx:M,hy:l,r:J,k:he.gooey>.5?Math.max(he.softness,.05):.05,material:Ft()};let ue=M/(K.width/2),T=l/(K.height/2),ie=Math.sqrt(ue*T);mt={cx:W,cy:q,hx:M,hy:l,r:J,zoomX:pe(1,ne(ie*ne(ue/ie,1/nr,nr),.1,1.5),ne(he.zoom)),zoomY:pe(1,ne(ie*ne(T/ie,1/nr,nr),.1,1.5),ne(he.zoom)),list:ce&&{L:K.left+h.clientLeft+ce.offsetLeft,T:K.top+h.clientTop+ce.offsetTop,W:ce.offsetWidth,H:ce.offsetHeight}}}let Be;if(K&&u&&h){let s=R.x,m=K.top>=H.bottom-.5||K.bottom<=H.top+.5,p=K.left>=H.right-.5||K.right<=H.left+.5,S=Math.abs(K.left+K.width/2-me.cx)/Math.max(K.width,1),M=Math.abs(K.top+K.height/2-me.cy)/Math.max(K.height,1),l=m===p?M>=S:m,W=ht=>s>=1?s:ht?1-(1-Math.max(s,0))**je.lead:Math.max(s,0)**je.follow,q=W(!l),J=W(l),ce=Math.max(pe(me.hx,K.width/2,q),.5),ue=Math.max(pe(me.hy,K.height/2,J),.5),T=pe(me.cx,K.left+K.width/2,q),ie=pe(me.cy,K.top+K.height/2,J),Me=Math.min(ce,ue),oe=ne(s),Ue=pe(Math.min(me.hx,me.hy),Math.min(Gt,Me),oe),at=Math.min(Me,Math.max(Ue,2*je.round*Me)),Ge=Math.min(Me,pe(Ue,at,1-Ie(je.roundFrom,Math.max(je.roundUntil,je.roundFrom+.01),oe))),Ye=Nn();nt=Ie(0,48,2*Math.max(ce-me.hx,ue-me.hy)),Ne={x:T-me.cx,y:ie-me.cy,hx:ce,hy:ue,r:Ge,k:.05,material:Ft()},Be={cx:T,cy:ie,hx:ce,hy:ue,r:Ge,list:Ye&&{L:K.left+h.clientLeft+Ye.offsetLeft,T:K.top+h.clientTop+Ye.offsetTop,W:Ye.offsetWidth,H:Ye.offsetHeight}}}let D=ne(R.x),de=K?u?Ie(je.frostFrom,Math.max(je.frostTo,je.frostFrom+.01),D):r?Ie(he.frostFrom,Math.max(he.frostTo,he.frostFrom+.01),ne(E.x)):(1-Ie(0,.35,ne(Ce)))*Ie(.35,.8,D):0,be={y:me.cy-(H.top+H.height/2),sx:1+(3.2*ye-1.5*Fe)/(H.width/2),sy:1+(Fe-2*ye)/(H.height/2)},We=K?.75*I*He.panelJolt*ye*Ie(0,.35,ne(R.x)):0,pt=xe(),O=X&&Ne&&pt.cover>0?Ie(0,1,D):0,ae=ne(v.x),ee=r&&te&&he.closeSoft>.5&&!ft(),$e=ee?1-Ie(0,1,D):0,Et=H.height*C*(te?pt.selectReach+pt.selectSpread*ae:pt.reach+pt.spread*ae),It=f.x>.004?{x:pe(pe(P.x,0,$e),Ne?.x??0,O),y:pe(pe(P.y-be.y,0,$e),Ne?.y??0,O),r:pe(pe(Et,Math.min(Et,H.height*C*he.closeGlowReach),$e),Math.max(Et,2*pt.cover*Math.hypot(Ne?.hx??0,Ne?.hy??0)),O),amount:Math.max(0,f.x)*pt.amount*(te&&!ee?Ie(Math.min(pt.selectLeave,.99),1,D):1),blob:X||te?1:0,spill:pt.halo}:void 0,qe={hostLeft:c.clientLeft,hostTop:c.clientTop,left:h?.clientLeft??0,top:h?.clientTop??0},Bt=!!mt&&wt&&(D>=.004||ft()),_t=window.devicePixelRatio||1,Ot=s=>Math.round(s*_t)/_t,Mn={left:Ot(H.left),top:Ot(H.top),right:Ot(H.right),bottom:Ot(H.bottom)},o=!!Be&&de>=.999&&D>=je.labelTo;return{a:H,c:K,sc:C,stretch:F,seam:Mn,body:me,blob:Ne,t:D,card:de,out:nt,sway:be,ride:We,lit:It,edge:qe,morph:mt,grow:Be,onPanel:Bt,parted:u?o:r?!!Ne&&de>=.999:de>0&&!ct}},ao=null,Hn=!1,Oo=()=>(Hn||(Hn=!0,ao=Bo(),queueMicrotask(()=>Hn=!1)),ao),Do=y=>{let C=(D,de,be,We)=>{D&&(be===We?D.style.removeProperty(de):D.style.getPropertyValue(de)!==be&&D.style.setProperty(de,be))},F=Nn();if(C(c,"--glass-sway-y",`${y.sway.y.toFixed(2)}px`,"0.00px"),C(c,"--glass-sway-sx",y.sway.sx.toFixed(4),"1.0000"),C(c,"--glass-sway-sy",y.sway.sy.toFixed(4),"1.0000"),u){let D=y.grow?Ie(je.labelFrom,Math.max(je.labelTo,je.labelFrom+.01),y.t):0;c&&D>0!="glassMorphing"in c.dataset&&(D>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-D).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(je.labelBlur*D).toFixed(2)}px`,"0.00px");let de=y.grow,be=de?.list,We=de&&be?[de.cy-de.hy-be.T,be.L+be.W-(de.cx+de.hx),be.T+be.H-(de.cy+de.hy),de.cx-de.hx-be.L]:null,pt=!!de&&!!We&&Xe>0&&We.some(ae=>ae>.5);C(F,"--glass-clip",pt?`inset(${We.map(ae=>`${ae.toFixed(1)}px`).join(" ")} round ${de.r.toFixed(1)}px)`:"","");let O=Xe>0&&Xe<1?je.contentBlur*(1-Xe):0;C(F,"--glass-soft",ds(O,1),"");return}if(!r)return C(F,"--glass-ride-y",`${y.ride.toFixed(2)}px`,"0.00px");let H=Ie(0,he.labelOut,y.t);c&&H>0!="glassMorphing"in c.dataset&&(H>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-H).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(he.labelBlur*H).toFixed(2)}px`,"0.00px");let Z=y.morph,fe=Z?.list,K=(D,de)=>{if(!y.lit)return"";let be=Math.hypot(D-y.lit.x,de-y.lit.y)/Math.max(y.lit.r,1),We=y.lit.amount*Math.exp(-be*be);return We<.02?"":`brightness(${(1+We*Br.lift).toFixed(3)}) drop-shadow(0 0 ${(Br.bloom*Math.min(We,1)).toFixed(1)}px rgb(255 255 255 / ${(Br.alpha*Math.min(We/2,1)).toFixed(3)}))`};if(C(c,"--glass-lit",K(0,0),""),C(F,"--glass-list-lit",Z&&y.lit?.blob?K(Z.cx-y.body.cx,Z.cy-y.body.cy):"",""),!Z||!fe||!y.c||Math.abs(R.x-1)<.001&&Math.abs(A.x-1)<.001&&E.x>.999&&le.x>.9995){for(let D of fs)C(F,D,"","");return}let Ce=El(Z,(fe.L+fe.W/2-(y.c.left+y.c.width/2))*Z.zoomX,(fe.T+fe.H/2-(y.c.top+y.c.height/2))*Z.zoomY,fe.W/2*Z.zoomX,fe.H/2*Z.zoomY),Ze=Z.zoomX*Ce,ye=Z.zoomY*Ce,Fe=fe.L+fe.W/2,me=fe.T+fe.H/2,Ne=Z.cx+(Fe-(y.c.left+y.c.width/2))*Ze,nt=Z.cy+(me-(y.c.top+y.c.height/2))*ye,mt=[fe.H/2+(Z.cy-Z.hy-nt)/ye,fe.W/2-(Z.cx+Z.hx-Ne)/Ze,fe.H/2-(Z.cy+Z.hy-nt)/ye,fe.W/2+(Z.cx-Z.hx-Ne)/Ze],Be=he.contentBlur*(1-Ie(0,1,ne(E.x)));C(F,"--glass-ride-x",`${(Ne-Fe).toFixed(2)}px`,""),C(F,"--glass-ride-y",`${(nt-me).toFixed(2)}px`,""),C(F,"--glass-zoom",`${Ze.toFixed(4)} ${ye.toFixed(4)}`,""),C(F,"--glass-clip",`inset(${mt.map(D=>`${D.toFixed(1)}px`).join(" ")} round ${(Z.r/Ze).toFixed(1)}px / ${(Z.r/ye).toFixed(1)}px)`,""),C(F,"--glass-soft",ds(Be,2),"")},Gn=(y,C,F,H,Z=0)=>{let fe=C.a.height*C.sc/as;return{width:y.W,height:y.H,unit:fe,cx:C.body.cx-y.L,cy:C.body.cy-y.T,hx:C.body.hx,hy:C.body.hy,radius:999,bodyX:0,blob:C.blob,bevel:as*.42,shadow:.12*pe(.55,1,C.t),shadowSoftness:34*pe(.6,1,C.t),shadowOffset:22*pe(.5,1,C.t),strength:1-Z,tune:{bendCurve:pe(1.6,lt.bendCurve,Z),bendDepth:pe(1,lt.bendDepth,Z),saturation:pe(1,lt.saturation,Z),frostEdge:lt.frostEdge,fresnel:1-Z},color:Z>0?Za(Mt,Ht,Z):Mt,border:Z>0?kt?[0,0,0]:[1,1,1]:void 0,borderAlpha:Z>0?Z*(kt?bn.alpha:bn.darkAlpha):void 0,borderWidth:Z>0?bn.width:void 0,surface:wn,edgeClear:.2,cursorLight:Z<.5,glow:C.lit&&(C.blob&&!C.parted&&C.lit.blob?{...C.lit,halo:{around:"blob",amount:C.out*C.lit.spill}}:C.lit),refraction:{paint:K=>{let Ce=es(wn),Ze=Ce!==F.fill;F.fill=Ce,K.fillStyle=Ce,K.fillRect(0,0,y.W,y.H);let ye=K.canvas,Fe=`${ye.width}:${ye.height}:${y.L}:${y.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,me=performance.now();F.ctx||(F.ctx=F.canvas.getContext("2d"));let Ne={left:y.L,top:y.T,right:y.L+y.W,bottom:y.T+y.H},nt=F.rigid&&F.size===`${ye.width}:${ye.height}`&&Math.abs(y.L-F.left+scrollX-F.sx)<.05&&Math.abs(y.T-F.top+scrollY-F.sy)<.05&&!F.pinned.some(de=>{let be=de.getBoundingClientRect();return be.width>0&&be.height>0&&be.right>Ne.left&&be.left<Ne.right&&be.bottom>Ne.top&&be.top<Ne.bottom}),mt=me-F.at>120,Be=nt&&F.scrolled;F.scrolled=!1;let D=!!F.ctx&&(F.stale||Fe!==F.key&&!nt||!Te&&mt&&!Be);if(clearTimeout(F.timer),F.timer=0,Be&&mt&&!D&&!Te&&os(de=>F.timer=de,()=>{F.stale=!0,x&&(x.repaint=!0),g&&(g.repaint=!0),b?.wake()}),F.ctx&&D){F.stale=!1,F.key=Fe,F.at=me,F.size=`${ye.width}:${ye.height}`,F.left=y.L,F.top=y.T,F.sx=scrollX,F.sy=scrollY,(F.canvas.width!==ye.width||F.canvas.height!==ye.height)&&(F.canvas.width=ye.width,F.canvas.height=ye.height),F.ctx.setTransform(1,0,0,1,0,0),F.ctx.clearRect(0,0,ye.width,ye.height),F.ctx.setTransform(K.getTransform());let de={pinned:[],touched:!1,loose:!1};Cr(F.ctx,document.body,{origin:{left:y.L,top:y.T},region:Ne,skip:be=>be===c||be===h||be.hasAttribute("data-glass-skip"),onStale:()=>{F.stale=!0,H()},found:de}),F.pinned=de.pinned,F.rigid=!de.loose&&!de.touched}return K.save(),K.setTransform(1,0,0,1,0,0),K.drawImage(F.canvas,0,0),K.restore(),D||Ze},refract:44,magnify:0,dispersion:pe(.12,0,Z),blurCenter:.35,blurEdge:2.2,frost:pe(Pt,Je,Z),blur:lt.blur*Z,blurMix:lt.frostMix},screenX:C.body.cx,screenY:C.body.cy}},kn=(y,C)=>({height:C,paint:(F,H)=>{Va(F,document.body,{left:y.L,top:y.T,width:y.W,height:y.H},H,{skip:Z=>Z===c||Z===h||Z.hasAttribute("data-glass-skip"),onStale:De})}}),so=(y,C)=>y.grow&&y.blob?{cx:y.grow.cx-C.L,cy:y.grow.cy-C.T,hx:y.grow.hx,hy:y.grow.hy,radius:y.grow.r,blob:void 0,glow:y.lit&&{...y.lit,x:y.lit.x-y.blob.x,y:y.lit.y-y.blob.y,halo:void 0},screenX:y.grow.cx,screenY:y.grow.cy}:null,No=()=>{if(!c||!b)return;let y=b.resolveColor(ts(c.parentElement));wn=[y[0],y[1],y[2]];let C=.2126*y[0]+.7152*y[1]+.0722*y[2]>.5;if(Mt=C?[1,1,1]:[0,0,0],Pt=ss,Je=C?lt.tint:lt.darkTint,Ht=C?[1,1,1]:lt.dark,"glassFill"in c.dataset){let H="glassReady"in c.dataset;H&&delete c.dataset.glassReady;let Z=b.resolveColor(getComputedStyle(c).backgroundColor);H&&(c.dataset.glassReady=""),Z[3]>.02&&(Mt=[Z[0],Z[1],Z[2]],Pt=1,Je=dl,Ht=Mt,C=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2]>.5)}kt=C;let F=C?"light":"dark";if(c.dataset.glassTone!==F&&(c.dataset.glassTone=F),h){h.dataset.glassTone!==F&&(h.dataset.glassTone=F),Gt=parseFloat(getComputedStyle(h).borderTopLeftRadius)||24;let H=`${c.offsetWidth}px`;e&&h.style.width!==H&&(h.style.width=H)}},vn=y=>{let C=y?.parentElement,F=y?.getContext("2d");if(b=Lo(),!y||!C||!F||!b)return()=>{};let H=b;c=C,C.dataset.glassAnchor="",a&&(C.dataset.glassTempo=a);let Z=hs(),fe=[Z],K=(O,ae)=>{let ee=ft()?1:0,$e=!!no();if(ae)return R.x=A.x=E.x=le.x=ee,R.v=A.v=E.v=le.v=$.x=$.v=k.x=k.v=0,Wt=!1,tt(ee,O,!0),Ve=[],_e=null,ee||Kt(),Te=!1;if(ee&&R.x===0&&!ke){!Ee&&!N&&f.x<.08&&nn(void 0,void 0,1,!1,!0);for(let s of[...fe,yn])s&&(s.stale=!0);Ve=[],tn=0}if(u){if(ke=!!ee,ee&&!$e)return Te=!0;let s=ee?{omega:2*Math.PI/Math.max(i()?To.menu.open:je.open,.05),zeta:1-ne(je.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(i()?To.menu.close:je.close,.05),zeta:1-ne(je.closeBounce,0,.95)};return Te=it(R,ee,s,O),tt(ee,O,!1),!ee&&R.x<=.012&&Math.abs(R.v)<=.15?(R.x=R.v=0,re||(re=!0,tt(0,O,!0),Kt(),De()),Te=!1):re=!1,Te}if(i()){let s=r?To.morph:To.stretch;O*=ee?s.open:s.close}if(ee)L=0,Wt=!1;else if(r&&_e===null&&R.x>.004&&L<he.closeDelay)return L+=O,Te=!0;let Et=r&&he.closeSoft>.5;if(!ee&&_e===null&&Ve.length>1&&R.x>.004&&!Et){let s=(h?.querySelectorAll(Fr).length??0)*He.itemsGap+He.itemsFade,m=Ve.length-1,p=S=>r?Math.abs(S.open-1)<.012&&Math.abs(S.cross-1)<.012&&S.calm>.95&&Math.abs(S.rc)<.01&&S.drop>.995:S.open>=.995&&S.bridge<=.02&&S.reveal>=s;for(;m>0&&p(Ve[m]);)m--;_e=Ve[Math.min(m+1,Ve.length-1)].t}if(ee&&_e!==null){let s=_e;Ve=Ve.filter(m=>m.t<=s),tn=s,_e=null,R.v=A.v=E.v=$.v=k.v=0,ke=R.x>.02}if(_e!==null){if(_e-=O*(r?he.closePace:He.closeSpeed/Math.max(He.openSpeed,.1)),_e<=0)return _e=null,Ve=[],R.x=R.v=A.x=A.v=E.x=E.v=le.x=le.v=$.x=$.v=k.x=k.v=0,ke=Rt=ut=!1,tt(0,O,!0),oo(),Kt(),De(),Te=Wt;let s=Ve.length-2;for(;s>0&&Ve[s].t>_e;)s--;let m=Ve[s],p=Ve[s+1],S=ne((_e-m.t)/Math.max(p.t-m.t,1e-4));return R.x=pe(m.open,p.open,S),$.x=pe(m.bridge,p.bridge,S),k.x=pe(m.rc,p.rc,S),A.x=pe(m.cross,p.cross,S),E.x=pe(m.calm,p.calm,S),le.x=pe(m.drop,p.drop,S),le.v=0,R.v=A.v=E.v=$.v=k.v=0,Rt=m.snapped,ut=ct,tt(0,O,!1,pe(m.reveal,p.reveal,S)),Te=!0}if(r){let s={omega:Et?he.closeSpeed:he.openSpeed*1.5,zeta:1},m=Math.max(he.weight,.1);ee&&!ke&&(ke=!0,R.x>.02?Y=Math.max(he.openDelay,he.dropDelay):(Y=0,k.v+=he.kick/m)),ee||(ke=!1);let p=ee===1&&Y<he.openDelay;ee&&(Y+=O);let S=p||it(R,ee,ee?{omega:he.openSpeed,zeta:he.openDamping}:s,O),M=p||it(A,ee,ee?{omega:he.crossSpeed,zeta:he.crossDamping}:s,O),l=p||it(E,ee,ee?{omega:he.calmSpeed,zeta:1}:s,O),W=ee===1&&Y>=he.dropDelay,q=ee===1&&!W||it(le,W?1:ee,ee?{omega:he.dropSpeed,zeta:Math.min(he.dropDamping,1)}:s,O),J=it(k,0,ee||Wt?{omega:he.swingSpeed/Math.sqrt(m),zeta:Math.min(he.swingDamping,.999)}:s,O);return J&&Math.abs(k.x)<.006&&Math.abs(k.v)<.02&&(k.x=k.v=0,J=!1),tt(ee,O,!1),!ee&&Math.max(R.x,A.x,E.x)<.004?((R.x||A.x||E.x)&&(oo(),J=Wt),R.x=R.v=A.x=A.v=E.x=E.v=le.x=le.v=0,J||(k.x=k.v=0,Wt=!1),(Wt||!re)&&(Kt(),De()),re=!Wt,Te=Wt):(re=!1,Te=S||M||l||J||q,ee&&Te&&Ve.length<1500&&(tn+=O,Ve.push({t:tn,open:R.x,bridge:0,rc:k.x,reveal:dt,snapped:!1,cross:A.x,calm:E.x,drop:le.x})),Te)}let It=Math.max(He.weight,.1),qe=He.kick/It,Bt=it(R,ee,ee?{omega:He.openSpeed,zeta:He.openDamping}:{omega:He.closeSpeed,zeta:.7},O),_t=$e&&(ee?R.x<He.detachAt:!0),Ot=it($,_t?1:0,_t||!ee?pl:Rt?gl:{omega:He.snapSpeed,zeta:1},O);ee&&!ke&&R.x>.02&&(ke=!0,k.v+=qe*.5),ee||(ke=Rt=!1),ut&&!ct&&ee&&!Rt&&(Rt=!0,k.v+=qe),!ut&&ct&&!ee&&(k.v+=qe*.5),ut=ct;let Mn=it(k,0,{omega:He.recoilSpeed/Math.sqrt(It),zeta:Math.min(He.recoilDamping,.999)},O);Mn&&Math.abs(k.x)<.006&&Math.abs(k.v)<.02&&(k.x=k.v=0,Mn=!1);let o=tt(ee,O,!1);return!ee&&R.x<.004&&Kt(),Te=Bt||Ot||Mn||o,ee&&Te&&Ve.length<1500&&(tn+=O,Ve.push({t:tn,open:R.x,bridge:$.x,rc:k.x,reveal:dt,snapped:Rt,cross:0,calm:0,drop:0})),Te},Ce={canvas:y,ctx:F,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(O,ae)=>{let ee=ft(),$e=ae||ee!==we&&se;we=ee;let Et=K(O,$e);return Fo(O,$e)||Et},lens:O=>{O&&No();let ae=Oo();if(!ae||(Do(ae),ae.onPanel||ae.grow&&ae.parted&&wt))return null;let{a:ee}=ae,$e=r?Math.ceil(Math.abs(he.throw)*he.kick/(Math.sqrt(Math.max(he.weight,.1))*Math.max(he.swingSpeed,1))):0,Et=Math.ceil(Math.max(0,ae.stretch.x-1)*ee.width*.5),It=Math.ceil(Math.max(0,ae.stretch.y-1)*ee.height*.5),qe={L:Math.floor(ee.left-tr-Et),T:Math.floor(ee.top-tr-$e-It),W:Math.ceil(ee.width+2*(tr+Et))+1,H:Math.ceil(ee.height*1.8+2*(tr+It)+$e)+1},Bt=ae.sc*ae.stretch.x,_t=ae.sc*ae.stretch.y;Qe(y,"transform-origin",`${ee.left+ee.width/2-qe.L}px ${ee.top+ee.height/2-qe.T}px`),Qe(y,"scale",Bt===1&&_t===1?"":Bt===_t?(1/Bt).toFixed(6):`${(1/Bt).toFixed(6)} ${(1/_t).toFixed(6)}`);let Ot=hl;return Qe(y,"clip-path",ae.c&&wt&&!ae.parted?`inset(${ae.seam.top-qe.T-Ot}px ${qe.L+qe.W-ae.seam.right-Ot}px ${qe.T+qe.H-ae.seam.bottom-Ot}px ${ae.seam.left-qe.L-Ot}px)`:""),{...Gn(qe,ae,Z,De,ae.grow?ae.card:0),reflection:kn(qe,ee.height),blob:ae.parted?void 0:ae.blob,...so(ae,qe),left:qe.L-ee.left-ae.edge.hostLeft,top:qe.T-ee.top-ae.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,C.dataset.glassReady="")},lost:()=>{Yt=!1,delete C.dataset.glassReady,Ce.grow=1,delete C.dataset.glassMorphing,h&&(h.dataset.glassOff=""),Kt()}};x=Ce;let Ze=()=>C.matches(":disabled, [aria-disabled='true']"),ye=O=>{Ze()||O.button>0||On.has(O)||(Ee=!0,nn(O.clientX,O.clientY),De())},Fe=()=>{Ee=!1,De()},me=null,Ne=O=>{if(On.has(O)||O.button!==0||O.pointerType==="touch"||!(O.target instanceof Element))return;let ae=O.target.closest("[aria-haspopup]");!ae||!C.contains(ae)||ae.matches(":disabled, [data-disabled], [aria-disabled='true']")||ae.getAttribute("aria-expanded")==="true"||ft()||(O.stopPropagation(),me={id:O.pointerId,control:ae},ye(O))},nt=O=>{let ae=me;if(!ae||O.pointerId!==ae.id||(me=null,Ee=!1,De(),O.type!=="pointerup"||!(O.target instanceof Node)||!ae.control.contains(O.target)))return;let ee=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:O.pointerId,pointerType:O.pointerType,isPrimary:O.isPrimary,button:0,buttons:1,pressure:.5,width:O.width,height:O.height,clientX:O.clientX,clientY:O.clientY,screenX:O.screenX,screenY:O.screenY,ctrlKey:O.ctrlKey,shiftKey:O.shiftKey,altKey:O.altKey,metaKey:O.metaKey});On.add(ee),ae.control.dispatchEvent(ee),De()},mt=O=>{O.pointerType!=="mouse"||Ze()||(Se=!0,De())},Be=()=>{Ee=Se=!1,De()},D=()=>{se=!0},de=()=>{se=!1};addEventListener("keydown",D,{capture:!0}),addEventListener("pointerdown",de,{capture:!0}),C.addEventListener("pointerdown",Ne,{capture:!0}),addEventListener("pointerup",nt,{capture:!0}),addEventListener("pointercancel",nt,{capture:!0}),C.addEventListener("pointerdown",ye),C.addEventListener("pointerup",Fe),C.addEventListener("pointercancel",Fe),C.addEventListener("pointerenter",mt),C.addEventListener("pointerleave",Be);let be=new IntersectionObserver(([O])=>{Ce.visible=O.isIntersecting,De()});be.observe(C);let We=new ResizeObserver(De);We.observe(C);let pt=O=>{if(!(O.target instanceof Element))for(let ae of[...fe,yn])ae&&(ae.scrolled=!0);x&&(x.repaint=!0),g&&(g.repaint=!0),H.wake()};return addEventListener("scroll",pt,{passive:!0,capture:!0}),H.add(Ce),()=>{removeEventListener("keydown",D,{capture:!0}),removeEventListener("pointerdown",de,{capture:!0}),C.removeEventListener("pointerdown",Ne,{capture:!0}),removeEventListener("pointerup",nt,{capture:!0}),removeEventListener("pointercancel",nt,{capture:!0}),C.removeEventListener("pointerdown",ye),C.removeEventListener("pointerup",Fe),C.removeEventListener("pointercancel",Fe),C.removeEventListener("pointerenter",mt),C.removeEventListener("pointerleave",Be);for(let O of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])C.style.removeProperty(O);delete C.dataset.glassAnchor,delete C.dataset.glassMorphing,ge(""),Ee=Se=!1,H.remove(Ce),F.clearRect(0,0,y.width,y.height),be.disconnect(),We.disconnect(),removeEventListener("scroll",pt,{capture:!0});for(let O of fe)clearTimeout(O.timer);delete C.dataset.glassReady,delete C.dataset.glassTone,x=null,c=null}},yn=null;return{setTrigger:vn,setPanel:(y,C,F)=>{let H=y?.parentElement,Z=y?.getContext("2d");if(!y||!H||!Z)return()=>{};let fe=Lo();if(!fe)return H.dataset.glassOff="",()=>{};b=fe,h=H,w=C;let K=yn=hs(),Ce={canvas:y,ctx:Z,dirty:!0,visible:H.hasAttribute("data-open"),choices:u,step:()=>Te,lens:Be=>{Be&&No();let D=Oo();if(!D?.c||D.t<.004&&!ft())return wt=!1,null;let{a:de,c:be}=D,We=Math.floor(Math.min(de.left,be.left)-Pr),pt=r?d*he.drop:0,O=Math.floor(Math.min(de.top,be.top)-Pr-Math.max(pt,0)),ae={L:We,T:O,W:Math.ceil(Math.max(de.right,be.right)+Pr-We),H:Math.ceil(Math.max(de.bottom,be.bottom)+fl+Math.max(-pt,0)-O)},ee=D.seam.left-We,$e=D.seam.top-O;if(Qe(y,"clip-path",D.parted||D.morph?"":`path(evenodd,"M0 0H${ae.W}V${ae.H}H0Z M${ee} ${$e}H${D.seam.right-We}V${D.seam.bottom-O}H${ee}Z")`),F&&D.blob){let qe=D.body.cx+D.blob.x,Bt=D.body.cy+D.blob.y;Qe(F,"inset",`${(Bt-D.blob.hy-be.top-D.edge.top).toFixed(1)}px ${(be.right-qe-D.blob.hx-D.edge.left).toFixed(1)}px ${(be.bottom-Bt-D.blob.hy-D.edge.top).toFixed(1)}px ${(qe-D.blob.hx-be.left-D.edge.left).toFixed(1)}px`),Qe(F,"border-radius",`${D.blob.r.toFixed(1)}px`),Qe(F,"opacity",D.out.toFixed(3))}let Et=D.parted&&D.blob&&!D.grow?{cx:D.body.cx+D.blob.x-ae.L,cy:D.body.cy+D.blob.y-ae.T,hx:D.blob.hx,hy:D.blob.hy,radius:D.blob.r,blob:void 0,glow:D.lit&&D.lit.blob?{...D.lit,x:D.lit.x-D.blob.x,y:D.lit.y-D.blob.y,halo:{around:"body",amount:D.out*D.lit.spill}}:void 0,screenX:D.body.cx+D.blob.x,screenY:D.body.cy+D.blob.y}:{},It=!D.parted&&!D.morph&&x?x:void 0;return D.grow?{...Gn(ae,D,K,De,D.card),...so(D,ae),reflection:D.parted?void 0:kn(ae,de.height),lightOf:It,left:We-be.left-D.edge.left,top:O-be.top-D.edge.top}:{...Gn(ae,D,K,De,D.parted?1:D.morph?D.card:0),...Et,lightOf:It,left:We-be.left-D.edge.left,top:O-be.top-D.edge.top}},drawn:()=>{wt||(wt=!0,x&&(x.dirty=!0))},lost:()=>{H.dataset.glassOff=""}};g=Ce;let Ze=Be=>!!Be&&!Be.matches("[data-disabled], [aria-disabled='true']"),ye=Be=>{Be.button>0||!(Be.target instanceof Element)||!Ze(Be.target.closest(is))||(nn(Be.clientX,Be.clientY,1,!0),De())},Fe=Be=>{if(Be.key!=="Enter"&&Be.key!==" ")return;let D=document.activeElement?.closest(is)??H.querySelector(`${Fr}[data-highlighted]`);if(!Ze(D)||!H.contains(D))return;let de=D.getBoundingClientRect();nn(de.left+de.width/2,de.top+de.height/2,1,!0),De()};H.addEventListener("pointerdown",ye),H.addEventListener("keydown",Fe);let me=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,Ne=new MutationObserver(Be=>{let D=(H.getAttribute("style")??"").replace(me,"");if(Be.every(de=>de.attributeName==="style")){Be.some(de=>(de.oldValue??"").replace(me,"")!==D)&&(x&&(x.repaint=!0),Ce.repaint=!0,fe.wake());return}ft()&&(Ce.visible=!0),De()});Ne.observe(H,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let nt=new ResizeObserver(De);nt.observe(H);let mt=new IntersectionObserver(([Be])=>{Ce.visible=Be.isIntersecting,De()});return mt.observe(H),fe.add(Ce),De(),()=>{fe.remove(Ce),H.removeEventListener("pointerdown",ye),H.removeEventListener("keydown",Fe),Z.clearRect(0,0,y.width,y.height),Ne.disconnect(),nt.disconnect(),mt.disconnect(),delete H.dataset.glassTone,g=null,clearTimeout(K.timer),yn=null,wt=!1,h=null,w=null,De()}},setTempo:y=>{a=y,c&&(y?c.dataset.glassTempo=y:delete c.dataset.glassTempo)}}}var Sl=":is([role=listbox],[role=menu],[data-glass-list])",Tl=":is([role=option],[role=menuitem],[data-glass-item])",gs="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",Dr=new WeakMap;function Ll(){if(rs(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=ms,document.head.appendChild(e)}var bs=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function xs(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function ws(e,t){if(Dr.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(Sl)||!Lo())return!1;Ll();let n=ps(!1,"stretch","top"),a=(k,A)=>{let E=document.createElement(k);return E.setAttribute("aria-hidden","true"),A&&(E.style.cssText=A),E},i=a("canvas",gs);t.dataset.glassHost="",t.insertBefore(i,t.firstChild);let r=n.setTrigger(i),u=a("canvas",gs),d=a("span"),b=a("span");d.dataset.glassHold="",b.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(b),e.prepend(d),e.prepend(u),e.querySelectorAll(Tl).forEach((k,A)=>k.style.setProperty("--glass-i",String(A)));let c=t.getBoundingClientRect(),h=e.getBoundingClientRect();e.dataset.side=h.top>=c.top?"bottom":"top";let w=n.setPanel(u,d,b);e.dataset.open="";let x=!1,g=()=>{x||(x=!0,R.disconnect(),$.disconnect(),w(),r(),i.remove(),u.remove(),d.remove(),b.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,Dr.delete(e))},R=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let k=d.getAnimations(),A=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!k.length){A();return}Promise.all(k.map(E=>E.finished.catch(()=>{}))).then(A)})))});R.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let $=new MutationObserver(()=>{e.isConnected||g()});return $.observe(document.body,{childList:!0,subtree:!0}),Dr.set(e,g),!0}var Qn=null;function Rl(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(bs()){let r=xs(e);if(r&&ws(e,r))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let a=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),i=e.getBoundingClientRect();if(a&&!a.contains(e)&&!e.contains(a)&&i.width>0){let r=a.getBoundingClientRect(),u=t/i.width,d=n/i.height,b=Math.min(t,Math.max(40,r.width*u)),c=Math.min(n,Math.max(32,r.height*d)),h=Math.min(t-b,Math.max(0,(r.left-i.left)*u)),w=(r.top-i.top)*d,x=Math.min(parseFloat(getComputedStyle(a).borderTopLeftRadius)||c/2,c/2,40),g=e.style,R=w>n-c,$=0,k=0,A=0;w<0?($=0,k=n-c,A=w):R?($=n-c,k=0,A=(r.bottom-i.bottom)*d):($=w,k=n-c-w),g.setProperty("--ut0",`${$}px`),g.setProperty("--ur0",`${t-b-h}px`),g.setProperty("--ub0",`${k}px`),g.setProperty("--ul0",`${h}px`),g.setProperty("--urd0",`${x}px`),g.setProperty("--uy0",`${A}px`),R&&e.setAttribute("data-up","");let E=$;g.setProperty("--uf",`inset(${E}px ${t-b-h}px ${n-c-E}px ${h}px round ${x}px)`),document.documentElement.dataset.neck!=="on"&&(a.hasAttribute("aria-haspopup")||a.hasAttribute("data-open"))&&!a.closest(".bt-triplay, .bt-btngroup")&&a.setAttribute("data-held","")}else{let r=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!r||r.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(r[0]))),d=Math.min(n,Math.max(0,parseFloat(r[1]))),b=Math.min(64,t),c=Math.min(40,n),h=Math.min(t-b,Math.max(0,u-b/2)),w=Math.min(n-c,Math.max(0,d-c/2));e.style.setProperty("--uf",`inset(${w}px ${t-b-h}px ${n-c-w}px ${h}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var kl=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function vs(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function ys(e){typeof document>"u"||(e&&!Qn?(Qn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(a=>kl(a).forEach(i=>{(i.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&Rl(i)})),n.removedNodes.length&&vs()}),Qn.observe(document.body,{childList:!0,subtree:!0})):!e&&Qn&&(Qn.disconnect(),Qn=null,vs()))}var Zn=null;function Cl(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var Es=new WeakMap,Nr=null,Ln=null;function Al(e,t){let n=getComputedStyle(e).clipPath,a=/inset\(([^)]*)\)/.exec(n),i={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!a)return i;let r=a[1].split("round")[0].trim().split(/\s+/),u=(w,x)=>w?w.endsWith("%")?parseFloat(w)/100*x:parseFloat(w)||0:0,[d,b,c,h]=[r[0],r[1]??r[0],r[2]??r[0],r[3]??r[1]??r[0]];return i.t+=u(d,t.height),i.r-=u(b,t.width),i.b-=u(c,t.height),i.l+=u(h,t.width),i}function Ms(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Nr&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&or(e,Nr,"close");return}let t=Cl();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,a=n.getBoundingClientRect(),i=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let r=e.offsetParent,u=r?r.getBoundingClientRect():null,d=new DOMRect((u?u.left+r.clientLeft-r.scrollLeft:0)+e.offsetLeft,(u?u.top+r.clientTop-r.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),b=d.top>=a.bottom-1,c=d.bottom<=a.top+1;if(!b&&!c||(b?d.top-a.bottom:a.top-d.bottom)>80)return;let w={trig:t,bodyEl:n,T:a,TB:i,M:d,dir:b?1:-1};Es.set(e,w),Nr=w,or(e,w,"open")})}function or(e,t,n){if(Ln&&Ln.menu===e&&Ln.mode===n)return;Ln?.stop();let{bodyEl:a,trig:i,T:r,TB:u,M:d,dir:b}=t,c=a===i?r:u,h=48,w=Math.floor(Math.min(c.left,d.left)-h),x=Math.floor(Math.min(c.top,d.top)-h),g=Math.ceil(Math.max(c.right,d.right)+h),R=Math.ceil(Math.max(c.bottom,d.bottom)+h),$=g-w,k=R-x,A=document.createElement("canvas");A.width=$,A.height=k,A.setAttribute("aria-hidden","true"),A.style.cssText=`position:fixed;left:${w}px;top:${x}px;width:${$}px;height:${k}px;pointer-events:none;z-index:9`;let E=A.getContext("2d");if(!E)return;let Y=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),le=(se,we)=>{let ve=getComputedStyle(se).backgroundColor;return Y.clearRect(0,0,1,1),Y.fillStyle=ve==="rgba(0, 0, 0, 0)"?we:ve,Y.fillRect(0,0,1,1),[...Y.getImageData(0,0,1,1).data]},L=le(e,"rgb(120 120 130 / 0.5)"),re=le(i,"rgba(0,0,0,0)");re[3]<40&&(re=le(a,"rgb(120 120 130 / 0.5)")),re[3]<40&&(re=L);let U=(se,we)=>Math.min(parseFloat(getComputedStyle(se).borderTopLeftRadius)||we,9999),_=Math.min(U(i,12),c.height/2,c.width/2),z=Math.min(U(e,24),d.height/2,d.width/2),B=c.left+c.width/2-w,f=c.top+c.height/2-x,v=c.width/2,P=c.height/2,N=(se,we,ve,Le,Te,ct,ut)=>{let ke=Math.abs(se-ve)-Te+ut,Rt=Math.abs(we-Le)-ct+ut;return Math.hypot(Math.max(ke,0),Math.max(Rt,0))+Math.min(Math.max(ke,Rt),0)-ut},X=(se,we,ve)=>{if(ve<=.05)return Math.min(se,we);let Le=Math.max(ve-Math.abs(se-we),0)/ve;return Math.min(se,we)-Le*Le*ve*.25},te=E.createImageData($,k),Q=te.data;if(document.body.appendChild(A),a===i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let se=d.left+d.width/2-(r.left+r.width/2),we=d.top+d.height/2-(r.top+r.height/2),ve=Math.hypot(se,we)||1,Le=Math.abs(se)/ve,Te=Math.abs(we)/ve,ct=`${se>0?"0%":se<0?"100%":"50%"} ${we>0?"0%":we<0?"100%":"50%"}`,ut=1+.1*Le,ke=1+.1*Te;i.animate([{transform:"none"},{transform:`scale(${ut}, ${ke})`,offset:.35},{transform:`scale(${1-.03*Le}, ${1-.03*Te})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),i.style.transformOrigin=ct}let ge=performance.now(),j=n==="open"?950:460,V=(se,we,ve)=>{let Le=Math.min(1,Math.max(0,(ve-se)/(we-se)));return Le*Le*(3-2*Le)},xe=64,Re=!1,Se=()=>{Re=!0,A.remove(),Ln&&Ln.cv===A&&(Ln=null)};Ln={cv:A,stop:Se,menu:e,mode:n};let Ee=se=>{if(Re)return;let we=Math.min(1,(se-ge)/j);if(we>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){Se();return}let ve=n==="open"?we:1-we,Le=xe*(1-V(.2,1,ve))+.05;n==="close"&&(A.style.opacity=String(1-V(.82,1,we)));let Te=Al(e,e.getBoundingClientRect()),ct=Te.l-w,ut=Te.r-w,ke=Te.t-x,Rt=Te.b-x,Ve=(ct+ut)/2,tn=(ke+Rt)/2,_e=Math.max((ut-ct)/2,.5),wt=Math.max((Rt-ke)/2,.5),Yt=Math.min(z,_e,wt),I=.8,wn=ve<.5?0+ve*2:1;for(let Mt=0;Mt<k;Mt++)for(let Pt=0;Pt<$;Pt++){let Je=(Mt*$+Pt)*4,Ht=N(Pt+.5,Mt+.5,B,f,v,P,_);if(Ht<=0||Ht>Le+2||Pt+.5<B-v||Pt+.5>B+v){Q[Je+3]=0;continue}let kt=N(Pt+.5,Mt+.5,Ve,tn,_e,wt,Yt);if(kt<=0||kt>Le+2){Q[Je+3]=0;continue}let Gt=X(Ht,kt,Le);if(Gt>I){Q[Je+3]=0;continue}let ft=Math.min(1,Math.max(0,.5-Gt)),Kt=Ht/(Ht+kt),dt=.16+.9*Math.exp(-Math.pow((Kt-wn)/.22,2)),Xe=Math.max(0,1-Math.abs(Gt+.4)/1.2)*dt,Pe=V(.4,1,Kt),ze=re[0]+(L[0]-re[0])*Pe,tt=re[1]+(L[1]-re[1])*Pe,ln=re[2]+(L[2]-re[2])*Pe,Qe=re[3]+(L[3]-re[3])*Pe,cn=ft*Math.max(Qe/255,.62);Q[Je]=ze+(255-ze)*Xe*.6,Q[Je+1]=tt+(255-tt)*Xe*.6,Q[Je+2]=ln+(255-ln)*Xe*.6,Q[Je+3]=Math.round(255*Math.min(1,cn+Xe*.35*(ft>0?1:.6)))}E.putImageData(te,0,0),requestAnimationFrame(Ee)};requestAnimationFrame(Ee)}function Ss(e){typeof document>"u"||(e&&!Zn?(Zn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let a=n.target;if(!a.classList.contains("bt-menu"))continue;let i=Es.get(a);a.hasAttribute("data-leaving")?i&&or(a,i,"close"):n.oldValue!==null&&(i?or(a,i,"open"):Ms(a));continue}n.addedNodes.forEach(a=>{a instanceof HTMLElement&&(a.matches(".bt-menu")?[a]:[...a.querySelectorAll(".bt-menu")]).forEach(Ms)})}}),Zn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Zn&&(Zn.disconnect(),Zn=null))}var Pl='input.bt-range:not([aria-label="Seek"])',eo=new Map,rr=null,Ro=!1;function Fl(e){let t=Number(e.value),n=Number(e.min||0),a=Number(e.max||100);return a<=1&&n>=0?`${Math.round(t/(a||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function Bl(e){if(eo.has(e)||!e.parentElement||e.disabled)return;let t=e.classList.contains("bt-range-v"),n=()=>{let g=e.style.getPropertyValue("--p0").trim();return g.endsWith("%")?Math.min(1,Math.max(0,parseFloat(g)/100)):0},a=!!e.style.getPropertyValue("--p0"),i=e.parentElement,r=document.createElement("div");r.className=t?"bt-m3s v":"bt-m3s",a&&r.setAttribute("data-c",""),r.setAttribute("aria-hidden","true"),r.innerHTML='<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';let u=document.createElement("b");u.className="bt-m3s-v",getComputedStyle(i).position==="static"&&(i.style.position="relative"),e.after(r);let d=()=>{let g=Number(e.min||0),R=Number(e.max||100),$=R>g?Math.min(1,Math.max(0,(Number(e.value)-g)/(R-g))):0,k=t?e.offsetHeight:e.offsetWidth;r.style.setProperty("--f",String($)),r.style.setProperty(t?"--H":"--W",`${k}px`),r.style.setProperty("--zp",`${n()*k}px`),u.textContent=Fl(e);let A=e.getBoundingClientRect();t?(u.style.left=`${A.left+A.width/2-18}px`,u.style.top=`${A.bottom-$*A.height}px`):(u.style.left=`${A.left+$*A.width}px`,u.style.top=`${A.top+A.height/2-14-8-44}px`)},b=()=>{t?(r.style.left=`${e.offsetLeft+e.offsetWidth/2}px`,r.style.top=`${e.offsetTop}px`,r.style.height=`${e.offsetHeight}px`):(r.style.left=`${e.offsetLeft}px`,r.style.top=`${e.offsetTop+e.offsetHeight/2}px`,r.style.width=`${e.offsetWidth}px`),d()};b();let c=()=>{r.setAttribute("data-pressed",""),u.className=t?"bt-m3s-v vv on":"bt-m3s-v on",u.isConnected||(e.closest("[data-ui]")??document.body).appendChild(u),d()},h=()=>{r.removeAttribute("data-pressed"),u.className=t?"bt-m3s-v vv":"bt-m3s-v"};e.addEventListener("pointerdown",c),e.addEventListener("input",d),e.addEventListener("change",d),e.addEventListener("keydown",c),e.addEventListener("keyup",h),window.addEventListener("pointerup",h,!0),window.addEventListener("pointercancel",h,!0);let w=new ResizeObserver(b);w.observe(e),w.observe(i);let x=new MutationObserver(d);x.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]}),e.setAttribute("data-m3s",""),eo.set(e,{dispose:()=>{w.disconnect(),x.disconnect(),e.removeEventListener("pointerdown",c),e.removeEventListener("input",d),e.removeEventListener("change",d),e.removeEventListener("keydown",c),e.removeEventListener("keyup",h),window.removeEventListener("pointerup",h,!0),window.removeEventListener("pointercancel",h,!0),e.removeAttribute("data-m3s"),r.remove(),u.remove(),eo.delete(e)}})}var Hr=()=>{for(let[e]of eo)e.isConnected||eo.get(e)?.dispose();Ro&&document.querySelectorAll(Pl).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&Sn(t)?.effects?.includes("m3e-slider")&&Bl(e)})},Ts=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(d=>{d!==e.target&&d.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),a=Number(t.min||0),i=Number(t.max||100),r=i>a?(Number(t.value)-a)/(i-a):0;Math.hypot(e.clientX-(n.left+r*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function Ls(e){if(typeof document>"u"||e===Ro){Ro&&Hr();return}Ro=e,Ro?(rr=new MutationObserver(Hr),rr.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",Ts,!0),Hr()):(rr?.disconnect(),rr=null,window.removeEventListener("pointermove",Ts,!0),[...eo.values()].forEach(t=>t.dispose()))}var Ol='input.bt-range[aria-label="Seek"]',Dl="http://www.w3.org/2000/svg",Dn=32,Nl=3.2,Rs=5,ks=7,Cs=8.2,Hl=9,As=.11,Gr=40,Ps=1.5,Gl=40,to=new Map,ko=null,Co=!1,Il=0,xn=(e,t={})=>{let n=document.createElementNS(Dl,e);for(let[a,i]of Object.entries(t))n.setAttribute(a,i);return n};function $l(e){let t=e.parentElement;if(to.has(e)||!t)return;let n=`m3seek${Il++}`,a=xn("svg",{class:"bt-m3seek","aria-hidden":"true",height:String(Dn)}),i=xn("defs"),r=xn("mask",{id:n,maskUnits:"userSpaceOnUse"}),u=xn("rect",{fill:"#fff",x:"-20",y:"-20",height:String(Dn+40)}),d=xn("path",{fill:"#000",stroke:"#000","stroke-linejoin":"round"});r.append(u,d),i.append(r);let b=xn("g",{mask:`url(#${n})`}),c=xn("path",{class:"rest",fill:"none","stroke-linecap":"round"}),h=xn("path",{class:"played",fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});b.append(c,h);let w=xn("path",{class:"handle"});a.append(i,b,w),getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(a);let x=1,g={bar:4,grow:0,bloom:0,amp:0,rot:0,phase:0},R=NaN,$=!1,k=null,A=!1,E=0,Y=0,le=0,L=4,re=()=>e.hasAttribute("data-playing"),U=()=>{let xe=Number(e.min||0),Re=Number(e.max||100);return Re>xe?Math.min(1,Math.max(0,(Number(e.value)-xe)/(Re-xe))):0},_=()=>{let xe=parseFloat(getComputedStyle(e).getPropertyValue("--seek-scale"));x=Number.isFinite(xe)?Math.min(3,Math.max(.5,xe)):1,a.setAttribute("height",String(Dn*x)),le=e.offsetWidth,a.style.left=`${e.offsetLeft}px`,a.style.top=`${e.offsetTop+e.offsetHeight/2-Dn*x/2}px`,a.setAttribute("width",String(le)),a.setAttribute("viewBox",`0 0 ${le} ${Dn*x}`),u.setAttribute("width",String(le+40)),r.setAttribute("x","-20"),r.setAttribute("y","-20"),r.setAttribute("width",String(le+40)),r.setAttribute("height",String(Dn*x+40))},z=(xe,Re,Se,Ee,se)=>{let we="";for(let ve=0;ve<=120;ve++){let Le=ve/120*Math.PI*2,Te=Se*(1+Ee*Math.cos(Hl*(Le+se)));we+=`${ve?"L":"M"}${(xe+Te*Math.cos(Le)).toFixed(2)} ${(Re+Te*Math.sin(Le)).toFixed(2)}`}return`${we}Z`},B=()=>{if(!le)return;let xe=Dn*x/2,Re=x*(Rs+(ks-Rs)*g.grow+(Cs-ks)*g.bloom),Se=Re*(1+As*g.bloom),Ee=Math.min(le-Se,Math.max(Se,U()*le));g.bloom>.2&&Number.isFinite(R)&&(g.rot+=(Ee-R)/Re),R=Ee;let se=g.bar/2,we=z(Ee,xe,Re,As*g.bloom,g.rot);w.setAttribute("d",we),d.setAttribute("d",we),d.setAttribute("stroke-width",String(Nl*x*2)),c.setAttribute("d",`M${se} ${xe}L${le-se} ${xe}`),c.setAttribute("stroke-width",String(g.bar));let ve=`M${se} ${xe+g.amp*Math.sin(2*Math.PI*(se-g.phase)/Gr)}`;for(let Le=se+3;Le<Ee;Le+=3)ve+=`L${Le.toFixed(1)} ${(xe+g.amp*Math.sin(2*Math.PI*(Le-g.phase)/Gr)).toFixed(2)}`;ve+=`L${Math.max(Ee,se)} ${(xe+g.amp*Math.sin(2*Math.PI*(Ee-g.phase)/Gr)).toFixed(2)}`,h.setAttribute("d",ve),h.setAttribute("stroke-width",String(g.bar))},f=(xe,Re,Se,Ee)=>xe+(Re-xe)*(1-Math.exp(-Se/Ee)),v=xe=>{E=0;let Re=Math.min(.05,Y?(xe-Y)/1e3:.016);Y=xe;let Se={bar:x*(k?L:$&&!A?8:4),grow:A||k?1:0,bloom:k?1:0,amp:re()?Ps:0};g.bar=f(g.bar,Se.bar,Re,.05),g.grow=f(g.grow,Se.grow,Re,.06),g.bloom=f(g.bloom,Se.bloom,Re,.07),g.amp=f(g.amp,Se.amp,Re,.2),re()&&(g.phase+=Re*Gl),B(),!(Math.abs(g.bar-Se.bar)<.02&&Math.abs(g.grow-Se.grow)<.01&&Math.abs(g.bloom-Se.bloom)<.01&&Math.abs(g.amp-Se.amp)<.01)||re()||k?E=requestAnimationFrame(v):Y=0},P=()=>{E||(E=requestAnimationFrame(v))},N=()=>{$=!0,P()},X=()=>{$=!1,A=!1,P()},te=xe=>{let Re=e.getBoundingClientRect(),Ee=Math.hypot(xe.clientX-(Re.left+U()*Re.width),xe.clientY-(Re.top+Re.height/2))<=x*Cs+6;Ee!==A&&(A=Ee,P())},Q=()=>{k="thumb",L=$&&!A?8:4,P()},ge=()=>{k&&(k=null,P())};e.addEventListener("pointerenter",N),e.addEventListener("pointerleave",X),e.addEventListener("pointermove",te),e.addEventListener("pointerdown",Q),e.addEventListener("input",P),e.addEventListener("change",P),window.addEventListener("pointerup",ge,!0),window.addEventListener("pointercancel",ge,!0);let j=new ResizeObserver(()=>{_(),B()});j.observe(e),j.observe(t);let V=new MutationObserver(()=>{_(),P()});V.observe(e,{attributes:!0,attributeFilter:["value","min","max","style","data-playing"]}),e.setAttribute("data-m3seek",""),_(),g.amp=re()?Ps:0,B(),P(),to.set(e,{dispose:()=>{cancelAnimationFrame(E),j.disconnect(),V.disconnect(),e.removeEventListener("pointerenter",N),e.removeEventListener("pointerleave",X),e.removeEventListener("pointermove",te),e.removeEventListener("pointerdown",Q),e.removeEventListener("input",P),e.removeEventListener("change",P),window.removeEventListener("pointerup",ge,!0),window.removeEventListener("pointercancel",ge,!0),e.removeAttribute("data-m3seek"),a.remove(),to.delete(e)}})}function Fs(e,t=[]){return e.querySelectorAll("*").forEach(n=>{n.shadowRoot&&(t.push(n.shadowRoot),Fs(n.shadowRoot,t))}),t}function zl(e){for(let t=e;t;){let n=t.closest("[data-ui]");if(n)return n.getAttribute("data-ui");let a=t.getRootNode();t=a instanceof ShadowRoot?a.host:null}return null}var $r=new Set,Ir=()=>{for(let[t]of to)t.isConnected||to.get(t)?.dispose();if(!Co)return;let e=[document,...Fs(document)];for(let t of e)t instanceof ShadowRoot&&!$r.has(t)&&($r.add(t),ko?.observe(t,{childList:!0,subtree:!0}));for(let t of e)t.querySelectorAll(Ol).forEach(n=>{let a=zl(n);a&&Sn(a)?.effects?.includes("m3e-slider")&&$l(n)})};function Bs(e){if(typeof document>"u"||e===Co){Co&&Ir();return}Co=e,Co?(ko=new MutationObserver(Ir),ko.observe(document.body,{childList:!0,subtree:!0}),Ir()):(ko?.disconnect(),ko=null,$r.clear(),[...to.values()].forEach(t=>t.dispose()))}var Os="__turbothemesRangeSettle",Wl=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;var Ao=e=>{let t=Number(e.dataset.settle);return t>0?t:0},Ul=e=>({min:e.min===""?0:Number(e.min),max:e.max===""?100:Number(e.max)}),Po=new WeakMap;function zr(e,t){let n=String(Number(t.toFixed(4)));if(n===e.value)return;let a=Wl();a?a.call(e,n):e.value=n,e.dispatchEvent(new Event("input",{bubbles:!0}))}function Ds(e,t){let{min:n,max:a}=Ul(e),i=Math.max(n,Math.min(a,t)),r=Number(e.value),u=Po.get(e);if(u&&cancelAnimationFrame(u),Math.abs(i-r)<1e-6||matchMedia("(prefers-reduced-motion: reduce)").matches){zr(e,i),e.dispatchEvent(new Event("change",{bubbles:!0}));return}let d=performance.now(),b=c=>{let h=Math.min(1,(c-d)/150),w=1-Math.pow(1-h,3);zr(e,r+(i-r)*w),h<1?Po.set(e,requestAnimationFrame(b)):(Po.delete(e),zr(e,i),e.dispatchEvent(new Event("change",{bubbles:!0})))};Po.set(e,requestAnimationFrame(b))}function Ns(){if(typeof document>"u")return;let e=window;if(e[Os])return;e[Os]=!0;let t=null;document.addEventListener("pointerdown",a=>{let i=a.target;if(t=i instanceof HTMLInputElement&&i.type==="range"&&Ao(i)?i:null,t){let r=Po.get(t);r&&cancelAnimationFrame(r)}},!0);let n=()=>{let a=t;t=null,a&&a.isConnected&&Ds(a,Math.round(Number(a.value)/Ao(a))*Ao(a))};document.addEventListener("pointerup",n,!0),document.addEventListener("pointercancel",n,!0),document.addEventListener("keydown",a=>{let i=a.target;if(!(i instanceof HTMLInputElement)||i.type!=="range"||!Ao(i)||a.altKey||a.ctrlKey||a.metaKey)return;let r=a.key==="ArrowUp"||a.key==="ArrowRight"?1:a.key==="ArrowDown"||a.key==="ArrowLeft"?-1:0;if(!r)return;a.preventDefault();let u=Ao(i),d=Number(i.value);Ds(i,(Math.round(d/u)+r)*u)},!0)}function Hs(e){let t=Sn(e)?.effects??[];ua(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";Ea(n),La(n),ys(n),Oa(n),Ss(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),ha(),Ns(),Ls(t.includes("m3e-slider")),Bs(t.includes("m3e-slider"))}function Kc(e){return Qr(e),{sync:Hs}}export{Kc as create};

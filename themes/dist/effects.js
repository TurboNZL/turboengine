var na={getStyle:()=>{},options:()=>({lens:!0})},Ua=e=>{na=e},In=e=>na.getStyle(e),Wa=()=>na.options();var fn="http://www.w3.org/2000/svg",ws=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",vs=".bt-menu, .bt-window",ys=15e4,Ms=1.5,$a=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function _a(e,t,n,i,s){let r=Math.abs(e)-(n-s),u=Math.abs(t)-(i-s),h=Math.max(r,0),g=Math.max(u,0),c=Math.hypot(h,g)+Math.min(Math.max(r,u),0)-s,f=e<0?-1:1,b=t<0?-1:1,y,E;if(r>0&&u>0){let R=Math.hypot(r,u)||1;y=r/R*f,E=u/R*b}else r>u?(y=f,E=0):(y=0,E=b);return{sd:c,nx:y,ny:E}}var Es=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,ia=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,Ss=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),i=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:i}};function Ka(e,t){let n=t*.9,i=n*.5,{height:s,slope:r}=Ss(e),u=Math.min(Math.atan(r*(n/t)),Math.PI/180*86),h=Math.asin(Math.sin(u)/Ms);return(i+n*s)*Math.tan(u-h)}function Ts(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,Ka(n/1024,e));return t}var Xa=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function qa(e,t,n,i){for(let s=0;s<t;s++){if(s<n||s>=t-n||n*2>=e){for(let r=0;r<e;r++)i(r,s);continue}for(let r=0;r<n;r++)i(r,s);for(let r=e-n;r<e;r++)i(r,s)}}function Ls({w:e,h:t,r:n},i=1){let s=Es(e,t,ia()),r=Math.max(0,Math.min(n,e/2,t/2)),h=(Ts(s)||1)*2,g=e/2,c=t/2,f=Math.min(1,640/Math.max(e,t)),b=Math.max(2,Math.round(e*f)),y=Math.max(2,Math.round(t*f)),E=Xa(b,y),R=E.getContext("2d"),W=R.createImageData(b,y),C=128,O=Array.from({length:C+1},(X,U)=>Ka(U/C,s));for(let X=0;X<W.data.length;X+=4)W.data[X]=128,W.data[X+1]=128,W.data[X+2]=128,W.data[X+3]=255;qa(b,y,Math.ceil((s+r*.3+2)*f),(X,U)=>{let B=(X+.5)/f-g,d=(U+.5)/f-c,{sd:x,nx:H,ny:I}=_a(B,d,g,c,r),q=-x;if(q>=s)return;let ne=O[Math.max(0,Math.min(C,Math.round(Math.max(q,0)/s*C)))],ee=(U*b+X)*4;W.data[ee]=Math.round(255*(.5-H*ne/h)),W.data[ee+1]=Math.round(255*(.5-I*ne/h))}),R.putImageData(W,0,0);let M=Math.min(Math.max(i,1),2,Math.sqrt(9e5/(e*t))||1),K=Math.max(2,Math.round(e*M)),pe=Math.max(2,Math.round(t*M)),L=Xa(K,pe),se=L.getContext("2d"),$=se.createImageData(K,pe);return qa(K,pe,Math.ceil((10+r*.3)*M),(X,U)=>{let B=(X+.5)/M-g,d=(U+.5)/M-c,{sd:x,nx:H,ny:I}=_a(B,d,g,c,r),q=-x;if(q<0||q>9)return;let ne=H*$a[0]+I*$a[1],ee=.1+.9*Math.pow(Math.max(ne,0),1.6)+.5*Math.pow(Math.max(-ne,0),1.6),xe=Math.exp(-Math.pow(q/1.05,2))+.16*Math.exp(-Math.pow(q/5,2)),Z=Math.min(1,xe*ee),V=(U*K+X)*4;$.data[V]=$.data[V+1]=$.data[V+2]=255,$.data[V+3]=Math.round(255*Z)}),se.putImageData($,0,0),{map:E.toDataURL("image/png"),spec:L.toDataURL("image/png"),scale:h}}var Zt=null,ra=!1,Bo=null,co=null,sa=!1,Rs=0,uo=new Map,Un=new WeakMap,zn=new Set,ks=new WeakMap,lo=new WeakMap,Cs=()=>{let e=Wa().lens;return typeof e=="function"?e():e};function ja(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return Cs()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function Ja(e,t,n,i){let s=Ls(t,n),r=`lg-${i?"u":"k"}${++Rs}`,u=document.createElementNS(fn,"filter");u.setAttribute("id",r),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let h=document.createElementNS(fn,"feImage");h.setAttribute("href",s.map),h.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s.map),h.setAttribute("x","0"),h.setAttribute("y","0"),h.setAttribute("width",String(t.w)),h.setAttribute("height",String(t.h)),h.setAttribute("preserveAspectRatio","none"),h.setAttribute("result","map"),u.appendChild(h);let g=[];if(t.w*t.h>ys){let E=document.createElementNS(fn,"feDisplacementMap");E.setAttribute("in","SourceGraphic"),E.setAttribute("in2","map"),E.setAttribute("scale",String(s.scale)),E.setAttribute("xChannelSelector","R"),E.setAttribute("yChannelSelector","G"),E.setAttribute("result","out"),u.appendChild(E),g.push({el:E,base:s.scale}),Zt.appendChild(u);let R=new Image;R.src=s.map;let W={id:r,node:u,bases:g,spec:s.spec,ready:(R.decode?R.decode():Promise.resolve()).catch(()=>{})};return i||uo.set(e,W),W}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[E,R,W]of c){let C=document.createElementNS(fn,"feDisplacementMap");C.setAttribute("in","SourceGraphic"),C.setAttribute("in2","map"),C.setAttribute("scale",String(s.scale*R)),C.setAttribute("xChannelSelector","R"),C.setAttribute("yChannelSelector","G"),C.setAttribute("result",`d${E}`),u.appendChild(C),g.push({el:C,base:s.scale*R});let O=document.createElementNS(fn,"feColorMatrix");O.setAttribute("in",`d${E}`),O.setAttribute("type","matrix"),O.setAttribute("values",W),O.setAttribute("result",E),u.appendChild(O)}for(let[E,R,W]of[["r","g","rg"],["rg","b","out"]]){let C=document.createElementNS(fn,"feBlend");C.setAttribute("in",E),C.setAttribute("in2",R),C.setAttribute("mode","screen"),C.setAttribute("result",W),u.appendChild(C)}Zt.appendChild(u);let f=new Image;f.src=s.map;let b=(f.decode?f.decode():Promise.resolve()).catch(()=>{}),y={id:r,node:u,bases:g,spec:s.spec,ready:b};return i||uo.set(e,y),y}var As={w:54,h:29,r:14.5};function Va(){if(!ja()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${ia()}`,t=uo.get(e)??Ja(e,As,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var Ps=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function Bs(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,i=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(i)?i:parseFloat(t.borderTopLeftRadius)||0}var Fs=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",Os=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],Ds=28;function Gs(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let i=document.createElementNS(fn,"animate");i.setAttribute("attributeName","scale"),i.setAttribute("calcMode","discrete"),i.setAttribute("dur",`${Ds}s`),i.setAttribute("repeatCount","indefinite"),i.setAttribute("values",Os.map(s=>(n*s).toFixed(2)).join(";")),t.appendChild(i)}}}function Qa(e,t=!1){let n=e.offsetWidth,i=e.offsetHeight;if(n<4||i<4||!Ps(e))return;let s=Math.min(Bs(e),n/2,i/2),r=window.devicePixelRatio||1,u=e.matches(vs),h=W=>Math.max(4,Math.round(W/4)*4),g=(u?`${n}x${i}r${Math.round(s)}`:`${h(n)}x${h(i)}r${Math.round(s)}@${r}`)+`b${ia()}`,c=Un.get(e);if(c?.key===g){clearTimeout(lo.get(e)),lo.delete(e);return}if(c&&u&&!t){clearTimeout(lo.get(e)),lo.set(e,window.setTimeout(()=>{lo.delete(e),e.isConnected&&Qa(e,!0)},140));return}let f={w:u?n:h(n),h:u?i:h(i),r:s},b=!u&&uo.get(g)||Ja(g,f,r,u);if(c&&u&&c.lens.node.remove(),Un.set(e,{key:g,lens:b}),e.style.setProperty("--lg-spec",`url("${b.spec}")`),!ja())return;let y=!c;y&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let R=y&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map(W=>W.finished)):Promise.resolve();Promise.all([b.ready,R]).then(()=>{Un.get(e)?.lens!==b||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${b.id})`),e.removeAttribute("data-lens-pending"),y&&u&&e.matches(".bt-window")&&Hs(e,b),e.matches(Fs)&&Gs(b))})}var Ya=[.28,.58,.8,.93,1];function Hs(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let i=s=>t.bases.forEach(({el:r,base:u})=>r.setAttribute("scale",String(u*s)));i(0),Ya.forEach((s,r)=>ks.set(e,window.setTimeout(()=>{t.node.isConnected&&i(s)},(r+1)/Ya.length*n)))}function Ns(){if(sa=!1,!ra)return;let e=new Set(document.querySelectorAll(ws));for(let t of e)zn.has(t)||(zn.add(t),co?.observe(t)),Qa(t);for(let t of[...zn])if(!t.isConnected){zn.delete(t),co?.unobserve(t);let n=Un.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Un.delete(t)}}var Fo=()=>{sa||(sa=!0,requestAnimationFrame(Ns))};function Oo(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var oa=()=>document.documentElement.classList.add("lg-inactive"),aa=()=>document.documentElement.classList.remove("lg-inactive");function Za(e){if(!(typeof document>"u")){if(e===ra){e&&(Fo(),Va());return}if(ra=e,e)Zt=document.createElementNS(fn,"svg"),Zt.setAttribute("aria-hidden","true"),Zt.setAttribute("width","0"),Zt.setAttribute("height","0"),Zt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Zt.appendChild(document.createElementNS(fn,"defs")),document.body.appendChild(Zt),co=new ResizeObserver(Fo),Bo=new MutationObserver(Fo),Bo.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",Oo,{passive:!0}),document.addEventListener("pointerdown",Oo,{passive:!0}),window.addEventListener("blur",oa),window.addEventListener("focus",aa),document.hasFocus()||oa(),Fo(),Va();else{Bo?.disconnect(),co?.disconnect(),Bo=co=null,document.removeEventListener("pointermove",Oo),document.removeEventListener("pointerdown",Oo),window.removeEventListener("blur",oa),window.removeEventListener("focus",aa),aa();for(let t of zn)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Un.delete(t);zn.clear(),uo.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Zt?.remove(),Zt=null}}}var Is=".btn, .bt-nav, .bt-tab, .bt-toplink",er="__turbothemesRipple";function tr(){if(typeof document>"u")return;let e=document;e[er]||(e[er]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(Is);if(!n||n.disabled)return;let i=n.closest("[data-ui]")?.getAttribute("data-ui");if(!i||!In(i)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let s=n.getBoundingClientRect(),r=Math.max(s.width,s.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${r}px;height:${r}px;left:${t.clientX-s.left-r/2}px;top:${t.clientY-s.top-r/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function an(e,t,{omega:n,zeta:i},s){let r=e.x-t;if(i>.9995){let g=e.v+n*r,c=Math.exp(-n*s);e.x=t+(r+g*s)*c,e.v=(e.v-n*g*s)*c}else{let g=n*Math.sqrt(1-i*i),c=(e.v+i*n*r)/g,f=Math.exp(-i*n*s),b=Math.cos(g*s),y=Math.sin(g*s),E=(r*b+c*y)*f;e.x=t+E,e.v=f*g*(c*b-r*y)-i*n*E}let u=Math.max(1,Math.abs(t)),h=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return h&&(e.x=t,e.v=0),!h}var yt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},nr=new WeakSet;var or={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ar(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var zs=2.27;function Us(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Ws=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),$s=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,_s=`#version 300 es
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
`,rr=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function sr(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function ir(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function la(e,t){let[n,i,s]=ar(t);e[0]=n,e[1]=i,e[2]=s}async function Xs(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,i=0,s=0,r,u=new Float32Array(0),h=!1;function g(){let d=(ee,xe)=>{let Z=n.createShader(ee);return n.shaderSource(Z,xe),n.compileShader(Z),Z},x=d(n.VERTEX_SHADER,$s),H=d(n.FRAGMENT_SHADER,_s),I=n.createProgram();if(n.attachShader(I,x),n.attachShader(I,H),n.bindAttribLocation(I,0,"aPos"),n.bindAttribLocation(I,1,"aUv"),n.linkProgram(I),!n.getProgramParameter(I,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let ee of[x,H])n.getShaderParameter(ee,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(ee));throw new Error("The glass shader did not link")}n.useProgram(I),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,Ws,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let q=n.getUniformBlockIndex(I,"Lens");n.uniformBlockBinding(I,q,0);let ne=n.getActiveUniforms(I,n.getUniformIndices(I,[...rr]),n.UNIFORM_OFFSET);return r=Object.fromEntries(rr.map((ee,xe)=>[ee,ne[xe]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(I,q,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(I,"uBack"),0),n.uniform1i(n.getUniformLocation(I,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}h=g();function c(d,x,H,I){return n.activeTexture(n.TEXTURE0+x),d?n.bindTexture(n.TEXTURE_2D,d):(d=n.createTexture(),n.bindTexture(n.TEXTURE_2D,d),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,I?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,H),I&&n.generateMipmap(n.TEXTURE_2D),d}let f=new Set,b=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,E=()=>{y||(y=requestAnimationFrame(B))};e.addEventListener("webglcontextlost",d=>{d.preventDefault(),h=!1}),e.addEventListener("webglcontextrestored",()=>{for(let d of f)d.bgTex=d.fgTex=null,d.dirty=!0;i=e.width,s=e.height,h=g(),E()});let R=new IntersectionObserver(d=>{for(let x of d)for(let H of f)H.canvas===x.target&&(H.visible=x.isIntersecting,H.visible&&(H.dirty=!0));E()}),W=()=>{f.forEach(d=>d.dirty=!0),E()};new MutationObserver(W).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver(W).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function C(d,x){let H=Math.min(window.devicePixelRatio||1,2),I=Math.max(2,Math.round(x.width*H)),q=Math.max(2,Math.round(x.height*H));if(!(I===d.devW&&q===d.devH&&H===d.dpr)){d.devW=I,d.devH=q,d.dpr=H,d.canvas.width=I,d.canvas.height=q;for(let ne of[d.bgCanvas,d.fgCanvas])ne.width=I,ne.height=q}}let O={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",d=>{O.x=d.clientX,O.y=d.clientY,O.active=!0,O.moved=!0,E()},{passive:!0}),window.addEventListener("scroll",()=>{O.moved=!0,E()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{O.active=!1,O.moved=!0,E()});for(let d of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(d,E,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",d=>{!yt.on||d.pointerId!==M.id||(M.x=d.clientX,M.y=d.clientY,M.over=d.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",d=>{!yt.on||d.button!==0||nr.has(d)||(M.x=d.clientX,M.y=d.clientY,M.over=d.target,M.id=d.pointerId)},{passive:!0,capture:!0});let K=d=>{if(d.pointerId===M.id){M.id=-1;for(let x of f)x.light.press=!1}};window.addEventListener("pointerup",K,{passive:!0,capture:!0}),window.addEventListener("pointercancel",K,{passive:!0,capture:!0});let pe=d=>{if(d.key!==" "&&d.key!=="Enter")return;let x=d.type==="keydown";if(x&&(!yt.on||d.repeat))return;let H=document.activeElement;for(let I of f){let q=I.canvas.parentElement,ne=x&&!!H&&!!q&&(q.contains(H)||H.contains(q));ne&&!I.light.key&&!I.light.press&&(I.light.x=I.light.y=0),I.light.key=ne}E()};window.addEventListener("keydown",pe,!0),window.addEventListener("keyup",pe,!0),window.addEventListener("focusout",()=>{for(let d of f)d.light.key=!1;E()},!0);function L(d,x,H,I){let q=d.light,ne=d.u.light;if(!yt.on&&q.glow.x===0&&ne[3]===0)return{changed:!1,moving:!1};if(yt.on&&d.lensHx>0&&M.id!==-1&&!q.press){let le=d.canvas.getBoundingClientRect(),ve=le.left+d.lensX*x.unit,Te=le.top+d.lensY*x.unit,Ae=d.canvas.parentElement;Math.abs(M.x-ve)<=d.lensHx*x.unit&&Math.abs(M.y-Te)<=d.lensHy*x.unit&&!!Ae&&M.over instanceof Node&&Ae.contains(M.over)&&!Ae.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(q.press=!0,q.x=M.x-ve,q.y=M.y-Te)}let ee=q.press||q.key,xe=yt.on&&ee?yt.press:0,Z=!1;I?(q.glow.x=xe,q.glow.v=0):Z=an(q.glow,xe,ee?{omega:2*Math.PI/Math.max(yt.rise,.01),zeta:Math.min(1,Math.max(.05,1-yt.riseBounce))}:{omega:2*Math.PI/Math.max(yt.fade,.01),zeta:1},H);let V=Math.min(1,Math.max(0,q.glow.x)),Ke=ir(d.canvas)==="dark"?yt.strengthDark:yt.strength,gt=Math.min(Math.max(yt.sizeMin,yt.sizeMax),Math.max(yt.sizeMin,yt.size*2*Math.max(d.lensHx,d.lensHy)*x.unit)),_e=V>0?[q.x/x.unit,q.y/x.unit,gt/x.unit,V*Math.min(1,Math.max(0,Ke))]:[0,0,1,0],Ge=_e[0]!==ne[0]||_e[1]!==ne[1]||_e[2]!==ne[2]||_e[3]!==ne[3];if(Ge)for(let le=0;le<4;le++)ne[le]=_e[le];return{changed:Ge,moving:Z}}function se(d,x){let H=d.canvas.getBoundingClientRect(),I=O.x-(H.left+d.lensX*x.unit),q=O.y-(H.top+d.lensY*x.unit),ee=Math.hypot(I,q)>.5?Math.round(Math.atan2(q,I)*(360/Math.PI)):d.aim,xe=x.cursorLight?O.mix:0,Z=xe===d.u.lightMix&&(xe===0||ee===d.aim);return ee!==d.aim&&(d.aim=ee,d.u.lightDir[0]=Math.cos(ee*Math.PI/360),d.u.lightDir[1]=Math.sin(ee*Math.PI/360)),d.u.lightMix=xe,!Z}function $(d){if(!h||!d.bgTex||!d.fgTex)return;(i<d.devW||s<d.devH)&&(i=e.width=Math.max(i,d.devW),s=e.height=Math.max(s,d.devH)),n.viewport(0,s-d.devH,d.devW,d.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,d.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,d.fgTex);let x=d.u;u.set(x.size,r.uSize),u[r.uUnit]=x.unit,u[r.uDevicePx]=x.devicePx,u[r.uBlurShift]=x.blurShift,u.set(x.center,r.uCenter),u.set(x.half,r.uHalf),u[r.uRadius]=x.radius,u[r.uBevel]=x.bevel,u[r.uRefract]=x.refract,u[r.uMag]=x.mag,u[r.uDisp]=x.disp,u[r.uBlurC]=x.blurC,u[r.uBlurE]=x.blurE,u[r.uFrost]=x.frost,u[r.uRim]=x.rim,u[r.uCaustic]=x.caustic,u[r.uInner]=x.inner,u[r.uTopRefl]=x.topRefl,u[r.uShOp]=x.shOp,u[r.uShSoft]=x.shSoft,u[r.uShOff]=x.shOff,u.set(x.stretch,r.uStretch),u.set(x.shift,r.uShift),u.set(x.frostCenter,r.uFrostCenter),u.set(x.frostEdge,r.uFrostEdge),u.set(x.surface,r.uSurface),u[r.uLensOn]=x.lensOn,u.set(x.lightDir,r.uLightDir),u[r.uLightMix]=x.lightMix,u.set(x.light,r.uLight),u[r.uFgHide]=x.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),d.ctx.clearRect(0,0,d.devW,d.devH),d.ctx.drawImage(e,0,0,d.devW,d.devH,0,0,d.devW,d.devH)}function X(d,x){let H=performance.now(),I=d.spec();C(d,I);let q=ir(d.canvas),ne=or[q],ee=d.bgCanvas.getContext("2d"),xe=d.fgCanvas.getContext("2d");for(let Ke of[ee,xe])Ke.setTransform(1,0,0,1,0,0),Ke.clearRect(0,0,d.devW,d.devH),Ke.setTransform(d.dpr,0,0,d.dpr,0,0);let Z=I.draw(ee,xe,ne,q);h&&(d.bgTex=c(d.bgTex,0,d.bgCanvas,!0),d.fgTex=c(d.fgTex,1,d.fgCanvas,!1));let V=d.u;V.size[0]=d.devW,V.size[1]=d.devH,V.unit=I.unit*d.dpr,V.devicePx=1/(I.unit*d.dpr),V.blurShift=Math.log2(Math.max(I.unit*d.dpr/zs,.001)),V.center[0]=Z.x,V.center[1]=Z.y,V.half[0]=Math.max(Z.hx,.5),V.half[1]=Math.max(Z.hy,.5),V.radius=Math.max(0,Math.min(Z.radius,Math.min(Z.hx,Z.hy)-.5)),V.bevel=Math.max(Z.bevel,1),V.refract=Z.refract,V.mag=Z.mag,V.disp=Z.disp,V.blurC=Z.blurCenter,V.blurE=Z.blurEdge,V.frost=Z.frost,V.rim=Z.rim,V.caustic=Z.caustic,V.inner=Z.inner,V.topRefl=Z.topRefl,V.shOp=Z.shadowOpacity,V.shSoft=Z.shadowSoftness,V.shOff=Z.shadowOffset,V.stretch[0]=Z.stretchX,V.stretch[1]=Z.stretchY,V.shift[0]=Z.shiftX,V.shift[1]=0,la(V.frostCenter,Z.frostCenter??ne.frostCenter),la(V.frostEdge,Z.frostEdge??ne.frostEdge),(x||!d.surface)&&(d.surface=getComputedStyle(d.canvas).getPropertyValue("--glass-surface").trim()||ne.surface),la(V.surface,d.surface.startsWith("#")?d.surface:ne.surface),V.lensOn=Z.visible===!1?0:1,V.fgHide=I.fgUnderLens??0,d.lensX=Z.x,d.lensY=Z.y,d.lensHx=Z.visible===!1?0:Z.hx*Z.stretchX,d.lensHy=Z.visible===!1?0:Z.hy*Z.stretchY,se(d,I),$(d),d.renders++,d.renderMs+=performance.now()-H}let U=0;function B(d){y=0;let x=U?Math.min((d-U)/1e3,1/30):1/60;U=d;let H=O.active?1:0,I=O.mix;O.mix=b.matches?H:O.mix+(H-O.mix)*Math.min(1,x*6),Math.abs(O.mix-H)<.002&&(O.mix=H);let q=O.moved||O.mix!==I;O.moved=!1;let ne=O.mix!==H;for(let ee of f){let xe=ee.spec(),Z=xe.step?.(x,b.matches)??!1;if(Z&&(ne=!0),!ee.visible)continue;let V=L(ee,xe,x,b.matches);if(V.moving&&(ne=!0),Z||ee.dirty||xe.alwaysRender){let Ke=ee.dirty;ee.dirty=!1,X(ee,Ke),xe.alwaysRender&&(ne=!0)}else if(q&&ee.devW>0){let Ke=ee.spec();(Ke.cursorLight&&se(ee,Ke)||V.changed)&&$(ee)}else V.changed&&ee.devW>0&&$(ee)}ne?y=requestAnimationFrame(B):U=0}return E(),{async createView(d,x){let H={canvas:d,ctx:d.getContext("2d",{willReadFrequently:!1}),spec:x,bgCanvas:sr(),fgCanvas:sr(),bgTex:null,fgTex:null,u:Us(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return f.add(H),R.observe(d),C(H,x()),E(),{invalidate:()=>{H.dirty=!0,E()},stats:()=>({renders:H.renders,ms:H.renderMs}),dispose:()=>{f.delete(H),R.unobserve(d),n.deleteTexture(H.bgTex),n.deleteTexture(H.fgTex)}}}}}var lr=null;function Do(){return lr??=Xs(),lr}function mn(e,t,n,i,s){let r=e.x-t;if(i>.9995){let h=e.v+n*r,g=Math.exp(-n*s);e.x=t+(r+h*s)*g,e.v=(e.v-n*h*s)*g}else{let h=n*Math.sqrt(1-i*i),g=(e.v+i*n*r)/h,c=Math.exp(-i*n*s),f=Math.cos(h*s),b=Math.sin(h*s),y=(r*f+g*b)*c;e.x=t+y,e.v=c*h*(g*f-r*b)-i*n*y}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var En={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,rn=e=>Math.max(0,Math.min(1,e)),Gt={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function ho(e,t,n,i,s=Gt){let r=Math.max(-.12,Math.min(1.15,e)),u=rn(e),h=qt(t.w/2,n.w/2,r),g=qt(t.h/2,n.h/2,r),c=i*(1-u),f=1-c;return{hx:h,hy:g,radius:Math.min(qt(t.h/2,s.cornerRadius,u),Math.min(h,g)-1),bevel:Math.max(qt(t.h*.42,s.bevelWidth,u),2),refract:qt(s.restRefraction,s.refraction,u)*qt(.06,1,f),mag:s.magnification*u,disp:s.dispersion*f,blurCenter:qt(s.blurCenter,s.frostBlur,c),blurEdge:qt(s.blurEdge,s.frostBlur,c),frost:c,rim:s.rimIntensity*qt(.04,1,f),caustic:s.causticStrength*f,inner:s.innerShading*f,topRefl:s.topReflection*f,shadowOpacity:s.shadowOpacity*qt(.55,1,u)*f,shadowSoftness:s.shadowSoftness*qt(.6,1,u),shadowOffset:s.shadowOffset*qt(.5,1,u)}}function fo(e,t,n,i,s,r){let u=Math.max(0,Math.min(r,i/2,s/2));e.beginPath(),e.roundRect(t,n,Math.max(i,0),Math.max(s,0),u)}function Go(e,t){let{x:n,y:i,length:s,height:r,fillEnd:u}=t;fo(e,n,i-r/2,s,r,r/2),e.fillStyle=t.track,e.fill();let h=Math.max(n+r,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,fo(e,n,i-r/2,h-n,r,r/2),e.fillStyle=t.accent,e.fill(),e.restore())}function ca(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var cr=32,Vt=.6,qs=.5,Vs={w:245*Vt,h:120*Vt},dr={w:132*Vt,h:68*Vt},Ys=22,Ks={...Gt,refraction:Gt.refraction*Vt,restRefraction:Gt.restRefraction*Vt,bevelWidth:Gt.bevelWidth*Vt,cornerRadius:Gt.cornerRadius*Vt,blurEdge:Gt.blurEdge*Vt,frostBlur:Gt.frostBlur*Vt,shadowSoftness:Gt.shadowSoftness*Vt,shadowOffset:Gt.shadowOffset*Vt},mo=dr.w/2,zt={x:80,top:80,bottom:220},ur={stretch:3,smoothing:30},js="input.bt-range:not(.bt-range-v)",Wn=new Map,Ho=null,po=!1,Js=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function ua(e,t,n){let i=getComputedStyle(e).getPropertyValue(t).trim();if(!i)return n;let s=document.createElement("span");s.style.cssText=`display:none;color:${n}`,s.style.color=i,(e.parentElement??document.body).appendChild(s);let r=getComputedStyle(s).color;return s.remove(),r||n}function Qs(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(i=>Math.round(Number(i)).toString(16).padStart(2,"0")).join("")}function Zs(e){if(Wn.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let i={areaW:0,unit:1},s=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,r=()=>{i.unit=s()/cr,i.areaW=e.offsetWidth;let U=i.unit;n.style.left=`${e.offsetLeft-zt.x*U}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-zt.top*U}px`,n.style.width=`${i.areaW+zt.x*2*U}px`,n.style.height=`${(zt.top+zt.bottom)*U}px`};r();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),h=()=>{let{min:U,max:B}=u();return B>U?rn((Number(e.value)-U)/(B-U)):0},g={value:{x:h(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,f=null,b=!1,y=()=>Math.max(i.areaW/i.unit,1),E=()=>{let U=ho(g.press.x,dr,Vs,1,Ks),B=rn(g.press.x),d=y();return{lens:U,x:mo+g.value.x*(d-2*mo)-Ys*B*0}},R=(U,B)=>{if(U!==e.value){let d=Js();d?d.call(e,U):e.value=U,e.dispatchEvent(new Event("input",{bubbles:!0}))}B==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},W=U=>{let{min:B,max:d,step:x}=u(),H=B+rn(U)*(d-B),I=Math.min(d,Math.max(B,Math.round((H-B)/x)*x+B));R(String(Number(I.toFixed(6))),"input")},C=U=>U.clientX-e.getBoundingClientRect().left,O=U=>{if(U.button!==0||c)return;e.setPointerCapture(U.pointerId),e.focus({preventScroll:!0}),g.pressed=!0;let B=C(U),{lens:d,x}=E(),H=h();Math.abs(B/i.unit-x)>d.hx+8&&(H=rn((B/i.unit-mo)/Math.max(1,y()-2*mo)),W(H)),c={id:U.pointerId,startX:B,startFraction:H,before:e.value,moved:!1},f?.invalidate(),U.preventDefault()},M=U=>{if(!c||U.pointerId!==c.id)return;let B=C(U)-c.startX;Math.abs(B)>3&&(c.moved=!0),W(c.startFraction+B/Math.max(1,i.areaW-2*mo*i.unit))},K=U=>{if(c&&U.pointerId!==c.id)return;c&&U.type==="pointercancel"&&!c.moved&&R(c.before,"input");let B=c;c=null,g.pressed=!1,B&&R(e.value,"change"),f?.invalidate()},pe=()=>f?.invalidate();e.addEventListener("pointerdown",O),e.addEventListener("pointermove",M),e.addEventListener("pointerup",K),e.addEventListener("pointercancel",K),e.addEventListener("input",pe);let L=()=>{r(),f?.invalidate()};document.addEventListener("visibilitychange",L),window.addEventListener("pageshow",L),window.addEventListener("pointerup",L,!0),window.addEventListener("pointercancel",L,!0),e.style.touchAction="pan-y";let se=new ResizeObserver(()=>{r(),f?.invalidate()});se.observe(e),se.observe(t);let $=new MutationObserver(()=>f?.invalidate());$.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]});let X=()=>{b=!0,f?.dispose(),f=null,se.disconnect(),$.disconnect(),document.removeEventListener("visibilitychange",L),window.removeEventListener("pageshow",L),window.removeEventListener("pointerup",L,!0),window.removeEventListener("pointercancel",L,!0),e.style.touchAction="",e.removeEventListener("pointerdown",O),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",K),e.removeEventListener("pointercancel",K),e.removeEventListener("input",pe),e.removeAttribute("data-gs"),n.remove(),Wn.delete(e)};Wn.set(e,{dispose:X}),Promise.resolve(Do()).then(U=>U.createView(n,()=>{let B=i.unit;return{width:i.areaW+zt.x*2*B,height:(zt.top+zt.bottom)*B,unit:B,cursorLight:!0,step(d,x){let H=h(),I=g.pressed?1:0;if(x)return g.value={x:H,v:0},g.press={x:I,v:0},g.stretch=0,!1;let q=mn(g.value,H,ur.smoothing,1,d),ne=g.value.v*y(),ee=Math.max(-.04,Math.min(.04,ne*3e-5*ur.stretch));g.stretch+=(ee-g.stretch)*Math.min(1,d*18);let xe=mn(g.press,I,En.omega,En.zeta,d);return q||xe||Math.abs(g.stretch)>1e-4},draw(d,x,H){let I=ua(e,"--rng-track",H.track),q=ua(e,"--rng-fill",H.accent);n.style.setProperty("--glass-surface",Qs(ua(e,"--bg",H.surface),H.surface)),Go(d,{x:zt.x*B,y:zt.top*B,length:i.areaW,height:cr*qs*B,fillEnd:(zt.x+E().x)*B,track:I,accent:q});let{lens:ne,x:ee}=E();return{...ne,x:zt.x+ee,y:zt.top,stretchX:1+Math.abs(g.stretch),stretchY:1-Math.abs(g.stretch)*.45,shiftX:g.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then(U=>{if(b){U.dispose();return}f=U,e.setAttribute("data-gs","")}).catch(()=>X())}var da=()=>{for(let[e]of Wn)e.isConnected||Wn.get(e)?.dispose();po&&document.querySelectorAll(js).forEach(e=>{e.closest('[data-ui="liquid"]')&&Zs(e)})};function hr(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===po){po&&da();return}po=t,po?(Ho=new MutationObserver(()=>da()),Ho.observe(document.body,{childList:!0,subtree:!0}),da()):(Ho?.disconnect(),Ho=null,[...Wn.values()].forEach(n=>n.dispose()))}var ei='input[type="checkbox"]',_n=new Map,No=null,go=!1,Ut={w:137,h:60},Cn={w:81,h:51},fr=(Ut.h-Cn.h)/2,ti={x:60,top:50,bottom:130},ha={speed:.11,window:80},fa=1.55,ni=26,oi=.3,Tt=100,ai={x:40,top:40,bottom:120},$n=1.2,ri=.55,Io=1.18;function mr(e,t,n){let i=document.createElement("span");i.style.cssText=`display:none;color:${n}`,i.style.color=t,(e.parentElement??document.body).appendChild(i);let s=getComputedStyle(i).color;return i.remove(),s||n}var si=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(i=>Math.round(Number(i)).toString(16).padStart(2,"0")).join("")};function ii(e){if(_n.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",i=document.createElement("canvas");i.setAttribute("aria-hidden","true"),i.className="bt-glass-canvas",i.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(i);let s={unit:1,w:0,h:0},r=n?ti:ai,u=()=>{let $=e.offsetHeight||(n?28:22);s.h=$,s.unit=n?$/Ut.h:$/Tt,s.w=n?Ut.w*s.unit:$;let X=s.unit,U=n?{w:Ut.w,h:Ut.h}:{w:Tt,h:Tt};i.style.left=`${e.offsetLeft-r.x*X}px`,i.style.top=`${e.offsetTop-r.top*X}px`,i.style.width=`${(U.w+r.x*2)*X}px`,i.style.height=`${(U.h+r.top+r.bottom)*X}px`};u();let h={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},g=null,c=null,f=!1,b=Ut.w-Cn.w-fr*2,y=$=>$.clientX-e.getBoundingClientRect().left,E=$=>{e.checked!==$&&e.click()},R=$=>{$.button!==0||e.disabled||(h.pressed=!0,c?.invalidate(),!(!n||g)&&(e.setPointerCapture($.pointerId),g={id:$.pointerId,startX:y($),startPos:e.checked?1:0,moved:!1,trail:[{x:y($),t:$.timeStamp}]},$.preventDefault()))},W=$=>{let X=g;if(!X||$.pointerId!==X.id)return;for(X.trail.push({x:y($),t:$.timeStamp});X.trail.length>2&&$.timeStamp-X.trail[0].t>ha.window;)X.trail.shift();let U=y($)-X.startX;!X.moved&&Math.abs(U)<3||(X.moved=!0,h.dragPos=rn(X.startPos+U/(b*s.unit)),c?.invalidate())},C=$=>{h.pressed=!1;let X=g;if(!(X&&$.pointerId!==X.id)){if(g=null,X){if($.type==="pointercancel")h.dragPos=null;else{let U=X.trail[0],B=$.timeStamp-U.t,d=B>0&&B<=ha.window*2?(y($)-U.x)/B:0,x=X.moved?Math.abs(d)>=ha.speed?d>0:(h.dragPos??0)>.5:!e.checked;h.dragPos=null,E(x)}$.preventDefault()}c?.invalidate()}},O=$=>{n&&$.isTrusted&&$.detail>0&&$.preventDefault()},M=()=>c?.invalidate(),K=()=>{h.hover=!0,c?.invalidate()},pe=()=>{h.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",K),e.addEventListener("pointerleave",pe),e.addEventListener("pointerdown",R),e.addEventListener("pointermove",W),e.addEventListener("pointerup",C),e.addEventListener("pointercancel",C),e.addEventListener("pointerleave",C),e.addEventListener("change",M),e.addEventListener("click",O);let L=new ResizeObserver(()=>{u(),c?.invalidate()});L.observe(e),L.observe(t);let se=()=>{f=!0,c?.dispose(),c=null,L.disconnect();for(let[$,X]of[["pointerdown",R],["pointermove",W],["pointerup",C],["pointercancel",C],["pointerleave",C],["change",M],["click",O]])e.removeEventListener($,X);e.removeEventListener("pointerenter",K),e.removeEventListener("pointerleave",pe),e.removeAttribute("data-gc"),i.remove(),_n.delete(e)};_n.set(e,{dispose:se}),Promise.resolve(Do()).then($=>$.createView(i,()=>{let X=s.unit,U=n?{w:Ut.w,h:Ut.h}:{w:Tt,h:Tt};return{width:(U.w+r.x*2)*X,height:(U.h+r.top+r.bottom)*X,unit:X,cursorLight:!0,step(B,d){if(n){let q=h.dragPos??(e.checked?1:0);if(d)return h.pos={x:q,v:0},h.press={x:h.pressed?1:0,v:0},!1;let ne=h.dragPos===null&&Math.abs(h.pos.x-q)>.08,ee=h.dragPos!==null?mn(h.pos,q,40,1,B):mn(h.pos,q,15,1-oi,B),xe=mn(h.press,h.pressed||ne?1:h.hover?.32:0,En.omega,En.zeta,B);return ee||xe}let x=e.checked?1:0;if(d)return h.fill={x,v:0},h.press={x:h.pressed?1:0,v:0},!1;let H=mn(h.fill,x,18,1,B),I=mn(h.press,h.pressed?1:h.hover?.32:0,En.omega,En.zeta,B);return H||I},draw(B,d,x){let H=mr(e,"hsl(var(--accent))",x.accent);if(i.style.setProperty("--glass-surface",si(mr(e,"hsl(var(--bg))",x.surface),x.surface)),n){Go(B,{x:r.x*X,y:(r.top+Ut.h/2)*X,length:Ut.w*X,height:Ut.h*X,fillEnd:(r.x+Ut.w)*X,track:x.track,accent:H,fillOpacity:rn(h.pos.x)});let _e=Cn.h*fa/120,Ge={...ca(Gt,_e),refraction:ni,cornerRadius:999};return{...ho(h.press.x,Cn,{w:Cn.w*fa,h:Cn.h*fa},1,Ge),x:r.x+fr+Cn.w/2+h.pos.x*b,y:r.top+Ut.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let I=Tt*X,q=r.x*X,ne=r.top*X,ee=e.closest('[data-shape="circle"]')?Tt/2:30,xe=ee/Tt*I;fo(B,q,ne,I,I,xe),B.fillStyle=x.well,B.fill();let Z=rn(h.fill.x);if(Z>0){if(B.save(),B.globalAlpha=Z,fo(B,q,ne,I,I,xe),B.fillStyle=H,B.fill(),Z>.02){let _e=q+I/2,Ge=ne+I/2,le=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Ae,Ee])=>[_e+Ae*I,Ge+Ee*I]),ve=Math.hypot(le[1][0]-le[0][0],le[1][1]-le[0][1]),Te=Math.hypot(le[2][0]-le[1][0],le[2][1]-le[1][1]);B.strokeStyle="#ffffff",B.lineWidth=I*.13,B.lineCap="round",B.lineJoin="round",B.setLineDash([ve+Te,ve+Te]),B.lineDashOffset=(ve+Te)*(1-Z),B.beginPath(),B.moveTo(le[0][0],le[0][1]),B.lineTo(le[1][0],le[1][1]),B.lineTo(le[2][0],le[2][1]),B.stroke()}B.restore()}let V=ca(Gt,Tt*$n*Io/120),Ke={...V,restRefraction:V.refraction*ri,cornerRadius:ee*$n*Io},gt=ho(h.press.x,{w:Tt*$n,h:Tt*$n},{w:Tt*$n*Io,h:Tt*$n*Io},0,Ke);return gt.radius=ee*(gt.hy/(Tt/2)),{...gt,x:r.x+Tt/2,y:r.top+Tt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then($=>{if(f){$.dispose();return}c=$,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>se())}var ma=()=>{for(let[e]of _n)e.isConnected||_n.get(e)?.dispose();go&&document.querySelectorAll(ei).forEach(e=>{e.closest('[data-ui="liquid"]')&&ii(e)})};function pr(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===go){go&&ma();return}go=t,go?(No=new MutationObserver(()=>ma()),No.observe(document.body,{childList:!0,subtree:!0}),ma()):(No?.disconnect(),No=null,[..._n.values()].forEach(n=>n.dispose()))}var bo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},gr=1.08,br=1.04,xr=6,ot={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},xo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function pa(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var li=".btn",en=new Map,Uo=!1,Xn=0,zo=0,ci=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,vr=e=>{let t=en.get(e);return t||en.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},Wo=e=>e instanceof Element?e.closest(li):null,yr=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),ga=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function ui(e,t){let n=e.el,i=Math.max(n.offsetWidth,1),s=Math.max(n.offsetHeight,1),r=Math.max(i,s),u=1+2*xr/i,h=e.down||!!e.by,g=h?Math.min(gr,u):e.hover?Math.min(1+(br-1)*.5,u):1,c=an(e.press,h?1:0,bo.press,t);c=an(e.gx,e.hover?1:0,bo.hoverX,t)||c,c=an(e.gy,e.hover?1:0,bo.hoverY,t)||c,c=an(e.scale,g,bo.press,t)||c;let f=r<=ot.smallUntil,b=e.hover&&!e.down?e.lean.x*.25:0,y=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let d=e.by,x=ga(e),H=f?d.nx-d.x-(x.x-d.cx):d.nx-xo(d.nx,x.x-i/2,x.x+i/2),I=f?d.ny-d.y-(x.y-d.cy):d.ny-xo(d.ny,x.y-s/2,x.y+s/2),q=f?ot.smallReach+ot.smallReachPerPx*r:Math.min(ot.reachMax,ot.reach+ot.reachPerPx*r);b=pa(H,q,ot.resistance),y=pa(I,q,ot.resistance),t>0&&(e.dx+=((x.x-d.lx)/t-e.dx)*Math.min(1,t*ot.driftIn),e.dy+=((x.y-d.ly)/t-e.dy)*Math.min(1,t*ot.driftIn)),d.lx=x.x,d.ly=x.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*ot.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*ot.driftOut);let E=e.by?{omega:2*Math.PI/(ot.follow+ot.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/ot.release,zeta:1-ot.releaseBounce};c=an(e.px,b,E,t)||c,c=an(e.py,y,E,t)||c;let R=f?ot.smallStretchMax:ot.stretchMax,W=Math.hypot(e.px.x,e.py.x),C=Math.hypot(e.px.v,e.py.v),O=Math.hypot(e.dx,e.dy),M=Math.min(R,ot.stretch*W/r+ot.stretchPerSpeed*C+ot.stretchPerDrift*O),K=W>.2?Math.atan2(e.py.x,e.px.x):C>1?Math.atan2(e.py.v,e.px.v):O>1?Math.atan2(e.dy,e.dx):0,pe=1+M,L=1/Math.sqrt(1+M),$=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",X=e.scale.x,U=Math.abs(X-1)<1e-4?"":X.toFixed(4),B=M<1e-4?"":`rotate(${K.toFixed(4)}rad) scale(${pe.toFixed(5)}, ${L.toFixed(5)}) rotate(${(-K).toFixed(4)}rad)`;return B!==e.turned&&(n.style.transform=e.turned=B),$!==e.moved&&(n.style.translate=e.moved=$),U!==e.scaled&&(n.style.scale=e.scaled=U),c||!!e.by||e.dx!==0||e.dy!==0}function Mr(e){Xn=0;let t=Math.min(.05,zo?(e-zo)/1e3:1/60);zo=e;let n=!1;for(let[i,s]of en){if(!i.isConnected){en.delete(i);continue}ui(s,t)?n=!0:!s.hover&&!s.down&&en.delete(i)}n&&Uo?Xn=requestAnimationFrame(Mr):zo=0}var qn=()=>{!Xn&&Uo&&(Xn=requestAnimationFrame(Mr))},di=e=>{if(e.pointerType==="touch")return;let t=Wo(e.target);if(t&&!yr(t)){let n=vr(t);n.hover||(n.hover=!0,qn())}},hi=e=>{let t=Wo(e.target);if(t&&en.has(t)&&!t.contains(e.relatedTarget)){{let n=en.get(t);n.hover=!1,n.lean.x=n.lean.y=0}qn()}},fi=e=>{if(e.button!==0||ci())return;let t=Wo(e.target);if(!t||yr(t))return;let n=vr(t);if(n.down=!0,!n.moved){let s=getComputedStyle(t).translate;n.own=!s||s==="none"?null:s.split(" ")}let i=ga(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:i.x,cy:i.y,lx:i.x,ly:i.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,qn()},mi=e=>{for(let t of en.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,qn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=ga(t),i=t.el.offsetWidth||1,s=t.el.offsetHeight||1,r=Math.min(7,Math.max(i,s)*.1+2);t.lean.x=xo((e.clientX-n.x)/(i/2)*r,-r,r),t.lean.y=xo((e.clientY-n.y)/(s/2)*r,-r,r),qn()}},wr=e=>{for(let t of en.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,qn())},pi=e=>{Wo(e.target)&&e.preventDefault()};function Er(e){if(typeof window>"u"||e===Uo)return;Uo=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",pi,!0),document[t]("pointerover",di,!0),document[t]("pointerout",hi,!0),window[t]("pointerdown",fi,{capture:!0,passive:!0}),window[t]("pointermove",mi,{capture:!0,passive:!0}),window[t]("pointerup",wr,!0),window[t]("pointercancel",wr,!0),!e){cancelAnimationFrame(Xn),Xn=0;for(let n of en.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";en.clear()}}var gi=["TopLeft","TopRight","BottomRight","BottomLeft"];function bi(e,t,n){let i=e.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===e.borderTopRightRadius&&i===e.borderBottomRightRadius&&i===e.borderBottomLeftRadius?Math.min(parseFloat(i)||0,t/2,n/2):gi.map(s=>{let[r="0",u=r]=e[`border${s}Radius`].split(" ");return{x:Math.max(0,An(r,t)),y:Math.max(0,An(u,n))}})}var Br=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),xi=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),wo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function gn(e,t){let n=[],i=0,s=0;for(let r=0;r<e.length;r++){let u=e[r];u==="("?i++:u===")"?i--:u===t&&i===0&&(n.push(e.slice(s,r)),s=r+1)}return n.push(e.slice(s)),n.map(r=>r.trim()).filter(Boolean)}var An=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Vn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?An(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function va(e,t,n){let[i,s,r,u]=gn(e," ");return u?[i==="right"?t-Vn(s,t):Vn(s,t),r==="bottom"?n-Vn(u,n):Vn(u,n)]:((i==="top"||i==="bottom"||s==="left"||s==="right")&&([i,s]=[s,i]),[Vn(i,t),Vn(s,n)])}var Sr=new WeakMap;function Kn(e,t=""){let n=Sr.get(e);if(n&&n.key===t)return n.ok;let i=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let r=s.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(e,0,0,1,1),r.getImageData(0,0,1,1),i=!0)}catch{}return Sr.set(e,{key:t,ok:i}),i}var ba=new WeakMap;function ya(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=ba.get(e);if(!n){let i=n=new Set;ba.set(e,i),e.addEventListener("load",()=>{ba.delete(e),i.forEach(s=>s())},{once:!0})}return n.add(t),!1}var wi=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},$o=new Map;function Fr(e){let t=$o.get(e);return t||($o.size>200&&$o.clear(),t=new Image,wi(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,$o.set(e,t)),t}function Tr(e,t,n,i,s,r,u){let h=u.objectFit,g=s.w,c=s.h;if(h!=="fill"){let E=Math.min(s.w/n,s.h/i),R=h==="cover"?Math.max(s.w/n,s.h/i):h==="none"?1:h==="scale-down"?Math.min(1,E):E;g=n*R,c=i*R}let[f,b]=va(u.objectPosition,s.w-g,s.h-c),y=Br(r)||g>s.w+.5||c>s.h+.5;y&&(e.save(),e.beginPath(),e.roundRect(s.x,s.y,s.w,s.h,r),e.clip()),e.drawImage(t,s.x+f,s.y+b,g,c),y&&e.restore()}var Lr=new WeakMap,Rr=!1;function vi(e,t,n,i,s,r){if(Rr)return;let u=`${n}|${r}|${Math.round(i.w)}x${Math.round(i.h)}`,h=Lr.get(t);if(!h||h.key!==u){let g=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],f=[g,...g.querySelectorAll("*")];c.forEach((y,E)=>{let R=getComputedStyle(y),W=f[E];W.removeAttribute("class"),W.style.fill=R.fill,W.style.stroke=R.stroke,W.style.animation="none"}),g.setAttribute("xmlns","http://www.w3.org/2000/svg"),g.setAttribute("width",String(i.w)),g.setAttribute("height",String(i.h)),g.style.color=n;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`,h={key:u,image:b},Lr.set(t,h)}ya(h.image,s)&&(Kn(h.image)?e.drawImage(h.image,i.x,i.y,i.w,i.h):Rr=!0)}function kr(e,t){let n=[];for(let i of e){let s=gn(i," "),r=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)r.unshift(s.pop());if(!s.length)continue;let u=s.join(" ").replace(/currentcolor/gi,t);r.length||n.push({color:u,at:null,px:!1});for(let h of r)n.push({color:u,at:parseFloat(h),px:h.endsWith("px")})}return n.length>1?n:null}function Or(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!i)return null;let s=!!i[1],r=gn(i[3],","),u=r[0]??"",h=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),g=h===""&&u!=="";if(i[2]==="linear"){let R=Math.PI,W="",C=g;if(/^to\s/.test(h)){let M=/top/.test(h)?"t":/bottom/.test(h)?"b":"",K=/left/.test(h)?"l":/right/.test(h)?"r":"";M&&K?W=M+K:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||K]??Math.PI,C=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(h)){let M=parseFloat(h);R=h.endsWith("turn")?M*Math.PI*2:h.endsWith("grad")?M*Math.PI/200:h.endsWith("rad")?M:M*Math.PI/180,C=!0}let O=kr(C?r.slice(1):r,t);return O&&{kind:"linear",repeating:s,stops:O,angle:R,corner:W}}let c=g||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(h),[f="",b="center"]=c?h.split(/\s*\bat\s+/):[],y=f.match(/-?[\d.]+(px|%)/g)??[],E=kr(c?r.slice(1):r,t);return E&&{kind:"radial",repeating:s,stops:E,circle:/circle/.test(f)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:y,at:b}}var _o=new Map;function yi(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,i=_o.get(n);return i||(_o.size>300&&_o.clear(),i=gn(t,",").map(s=>Or(s,e.color)),_o.set(n,i)),i}function Cr(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Ar(e,t,n,i=1){let s=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let f=1;f<s.length;f++){if(s[f]===null){let b=f;for(;s[b]===null;)b++;let y=s[f-1],E=Math.max(s[b],y);for(let R=f;R<b;R++)s[R]=y+(E-y)*(R-f+1)/(b-f+1)}s[f]=Math.max(s[f],s[f-1])}let r=[];e.forEach((f,b)=>{let y=s[b],E=e[b-1],R=e[b+1],W=!wo(f.color),C=W&&!!E&&wo(E.color),O=W&&!!R&&wo(R.color);C&&r.push([y,Cr(E.color)]),O&&r.push([y,Cr(R.color)]),!C&&!O&&r.push([y,f.color])});let u=r[0][0],h=r[r.length-1][0],g=h-u;if(n&&g>1e-4){let f=Math.floor(-u/g),b=Math.ceil((i-u)/g)-f;if(b>200)return null;let y=r;r=[];for(let E=f;E<f+b;E++)for(let[R,W]of y)r.push([R+E*g,W]);u+=f*g,h=u+b*g}let c=Math.max(h-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:r.map(([f,b])=>[Math.min(1,Math.max(0,(f-u)/c)),b])}}function Dr(e,t,n,i){if(t.kind==="linear"){let R=t.angle;if(t.corner){let se=Math.atan2(i,n);R={tr:se,br:Math.PI-se,bl:Math.PI+se,tl:-se}[t.corner]??se}let W=Math.sin(R),C=Math.cos(R),O=Math.abs(n*W)+Math.abs(i*C),M=Ar(t.stops,O,t.repeating);if(!M)return;let K=se=>n/2+W*O*(se-.5),pe=se=>i/2-C*O*(se-.5),L=e.createLinearGradient(K(M.from),pe(M.from),K(M.to),pe(M.to));for(let[se,$]of M.stops)L.addColorStop(se,$);e.fillStyle=L,e.fillRect(0,0,n,i);return}let[s,r]=va(t.at,n,i),u=[Math.abs(s),Math.abs(n-s)],h=[Math.abs(r),Math.abs(i-r)],g=t.extent.startsWith("closest")?Math.min:Math.max,c=g(...u),f=g(...h);if(t.size.length?(c=An(t.size[0],n),f=t.size[1]?An(t.size[1],i):c):t.circle?c=f=t.extent.endsWith("corner")?Math.hypot(c,f):g(c,f):t.extent.endsWith("corner")&&(c*=Math.SQRT2,f*=Math.SQRT2),c<.01||f<.01)return;let b=Ar(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...h)/f));if(!b)return;let y=Math.max(0,c*b.from),E=e.createRadialGradient(0,0,y,0,0,Math.max(c*b.to,y+.001));for(let[R,W]of b.stops)E.addColorStop(R,W);e.save(),e.translate(s,r),e.scale(1,f/c),e.fillStyle=E,e.fillRect(-s,-r*c/f,n,i*c/f),e.restore()}function Mi(e,t,n,i,s){let r=yi(t),u=gn(t.backgroundSize,","),h=gn(t.backgroundPosition,","),g=gn(t.backgroundRepeat,",");for(let c=r.length-1;c>=0;c--){let f=r[c];if(!f)continue;let b=null,y=n.w,E=n.h;if(f.kind==="url"){if(b=Fr(f.src),!ya(b,s)||!Kn(b))continue;y=b.naturalWidth,E=b.naturalHeight}let R=u[c%u.length]??"auto";if(R==="cover"||R==="contain"){let x=(R==="cover"?Math.max:Math.min)(n.w/y,n.h/E);y*=x,E*=x}else{let[x="auto",H="auto"]=gn(R," "),I=y/E;x!=="auto"&&(y=An(x,n.w)),H!=="auto"&&(E=An(H,n.h)),b&&x!=="auto"&&H==="auto"&&(E=y/I),b&&x==="auto"&&H!=="auto"&&(y=E*I)}if(!(y>=.5&&E>=.5))continue;let[W,C]=va(h[c%h.length]??"0% 0%",n.w-y,n.h-E),O=g[c%g.length]??"repeat",[M,K=M]=O.split(" "),pe=O!=="repeat-y"&&M!=="no-repeat",L=O!=="repeat-x"&&K!=="no-repeat",se=n.x+W,$=n.y+C,X=pe?Math.floor((i.x-se)/y):0,U=pe?Math.floor((i.x+i.w-se-.01)/y):0,B=L?Math.floor((i.y-$)/E):0,d=L?Math.floor((i.y+i.h-$-.01)/E):0;if(!((U-X+1)*(d-B+1)>400))try{for(let x=B;x<=d;x++)for(let H=X;H<=U;H++)e.save(),e.translate(se+H*y,$+x*E),b?e.drawImage(b,0,0,y,E):Dr(e,f,y,E),e.restore()}catch{e.restore()}}}function Ei(e,t,n,i,s,r,u,h){let g=t.textContent??"",c=g.replace(/\s+/g," ").trim();if(!c)return;h.selectNodeContents(t);let f=[...h.getClientRects()].filter(K=>K.width>.5);if(!f.some(u))return;let b=n.textTransform;b==="uppercase"?c=c.toLocaleUpperCase(r):b==="lowercase"?c=c.toLocaleLowerCase(r):b==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(K,pe,L)=>pe+L.toUpperCase()));let y=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=y?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let E=e.measureText("Hg\u0130\u015F"),R=E.fontBoundingBoxAscent,W=E.fontBoundingBoxDescent,C=e.measureText(" ").width,O=c.split(" "),M=0;f.forEach((K,pe)=>{let L="";if(pe===f.length-1)L=O.slice(M).join(" ");else for(;M<O.length;){let X=L?`${L} ${O[M]}`:O[M];if(L&&e.measureText(X).width>K.width+1)break;L=X,M++}if(!L||!u(K))return;let se=pe===0&&!y&&/^\s/.test(g)&&K.width-e.measureText(L).width>C*.5?C:0,$=K.top-s+(K.height-(R+W))/2+R;e.fillText(L,K.left-i+se,$)})}var pn;function Si(e,t,n,i){let s=e.getTransform(),r=s.a,u=s.d,h=Math.max(0,Math.floor(t.x*r+s.e)),g=Math.max(0,Math.floor(t.y*u+s.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*r+s.e))-h,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+s.f))-g;if(c<1||f<1)return;let b=Math.ceil(i*r*3);pn??=document.createElement("canvas"),pn.width=c+2*b,pn.height=f+2*b;let y=pn.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(e.canvas,h,g,c,f,b,b,c,f),y.drawImage(pn,b,b,1,f,0,b,b,f),y.drawImage(pn,b+c-1,b,1,f,b+c,b,b,f),y.drawImage(pn,0,b,c+2*b,1,0,0,c+2*b,b),y.drawImage(pn,0,b+f-1,c+2*b,1,0,b+f,c+2*b,b),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(h,g,c,f),e.filter=`blur(${i*r}px)`,e.drawImage(pn,h-b,g-b),e.restore())}function Ti(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||gn(n,",").length!==1)return null;let i=e.maskSize||"auto",s=e.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,h=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,f,b,y)=>`${u*Number(f)/100+(b==="-"?-1:1)*Number(y)}px`);if(h.includes("calc("))return null;let g=Or(h,e.color);return g&&g.kind!=="url"?g:null}var Li=[],xa=0;function Ri(e,t,n,i){let s=e.getTransform(),r=Math.max(0,Math.floor(t.x*s.a+s.e)),u=Math.max(0,Math.floor(t.y*s.d+s.f)),h=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*s.a+s.e))-r,g=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s.d+s.f))-u;if(h<1||g<1)return;let c=Li[xa]??=[document.createElement("canvas"),document.createElement("canvas")],f=c.map(E=>(E.width=h,E.height=g,E.getContext("2d"))),[b,y]=f;if(!b||!y)return void i();b.drawImage(e.canvas,r,u,h,g,0,0,h,g),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),xa++;try{i()}finally{xa--,e.restore()}y.drawImage(e.canvas,r,u,h,g,0,0,h,g);try{for(let[E,R]of[[b,"destination-out"],[y,"destination-in"]])E.globalCompositeOperation=R,E.setTransform(s.a,0,0,s.d,s.e-r+t.x*s.a,s.f-u+t.y*s.d),Dr(E,n,t.w,t.h),E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(r,u,h,g),e.drawImage(c[0],r,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],r,u),e.restore()}function ki(e,t){let n=e.position!=="static",i=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return i?[i<0?0:3,i]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Ci(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let W=new Path2D;return W.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),W}let i=/^inset\((.*)\)$/s.exec(e);if(!i)return null;let[s,r=""]=i[1].split(/\s+round\s+/),u=(W,C)=>W.endsWith("%")?parseFloat(W)/100*C:parseFloat(W)||0,h=s.trim().split(/\s+/),g=u(h[0],t.h),c=u(h[1]??h[0],t.w),f=u(h[2]??h[0],t.h),b=u(h[3]??h[1]??h[0],t.w),y=Math.max(0,t.w-b-c),E=Math.max(0,t.h-g-f),R=new Path2D;return R.roundRect(t.x+b,t.y+g,y,E,Math.min(r?u(r.trim().split(/\s+/)[0],Math.min(y,E)):0,y/2,E/2)),R}var Ai=["Top","Right","Bottom","Left"],Yn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Pr=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,wa;function Pi(e){if(wa?.of===e)return wa.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return wa={of:e,is:t},t}function Ma(e,t,n){let{origin:i,region:s,pinnedIn:r,skip:u,onStale:h,cacheKey:g=document.documentElement.className,found:c}=n,f=i.left,b=i.top,y=[],E=M=>!s||M.right>s.left&&M.left<s.right&&M.bottom>s.top&&M.top<s.bottom,R=Pi(document.documentElement.lang),W=document.createRange(),C=(M,K,pe=!1,L=getComputedStyle(M),se)=>{if(u?.(M)||L.display==="none"||L.visibility==="hidden")return;let $=K*Number(L.opacity);if($<.01)return;if(!pe&&M!==t&&(L.position==="fixed"||L.position==="sticky")){y.push({element:M,opacity:K}),c?.pinned.push(M);return}let X=()=>{let x=/flex|grid/.test(L.display),H=[];if(L.contentVisibility==="hidden")return;let I=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let q of M.childNodes){if(I!==void 0&&q!==I)continue;if(!(q instanceof Element)){H.push({node:q,childStyle:null,layer:1,z:0});continue}let ne=getComputedStyle(q),ee;if(ne.position!=="fixed"&&ne.position!=="sticky"&&ne.display!=="contents"&&(ee=q.getBoundingClientRect(),Pr(ee)||!E(ee)))continue;let[xe,Z]=ki(ne,x);H.push({node:q,childStyle:ne,layer:xe,z:Z,rect:ee})}H.sort((q,ne)=>q.layer-ne.layer||q.z-ne.z);for(let{node:q,childStyle:ne,rect:ee}of H)ne?C(q,$,!1,ne,ee):q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=$,Ei(e,q,L,f,b,R,E,W))};if(L.display==="contents"){X();return}let U=se??M.getBoundingClientRect();if(Pr(U)||!E(U))return;if(c){if(pe)c.touched=!0;else if(!c.loose){let x=M.style;c.loose=L.animationName!=="none"||L.backgroundImage!=="none"&&L.backgroundAttachment.includes("fixed")||!!x&&!!(x.transform||x.translate||x.rotate||x.scale)}}let B={x:U.left-f,y:U.top-b,w:U.width,h:U.height},d=Ci(L.clipPath,B);d&&(e.save(),e.clip(d));try{let x=Ti(L,B);x?Ri(e,B,x,()=>O(M,L,U,B,$,X)):O(M,L,U,B,$,X)}finally{d&&e.restore()}},O=(M,K,pe,L,se,$)=>{let X=bi(K,pe.width,pe.height),U=/blur\(([\d.]+)px\)/.exec(K.backdropFilter);U&&Si(e,L,X,Number(U[1])),e.globalAlpha=se;let B=K.backgroundClip!=="text";if(B&&wo(K.backgroundColor)&&(e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.fillStyle=K.backgroundColor,e.fill()),B&&K.backgroundImage!=="none"){let x={...L};s&&(x.x=Math.max(L.x,s.left-f),x.y=Math.max(L.y,s.top-b),x.w=Math.min(L.x+L.w,s.right-f)-x.x,x.h=Math.min(L.y+L.h,s.bottom-b)-x.y);let H=K.backgroundAttachment.includes("fixed")?{x:-f,y:-b,w:innerWidth,h:innerHeight}:L;e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.clip(),Mi(e,K,H,x,h),e.restore()}if(K.borderWidth!=="0px"){let x=Ai.map(V=>({width:parseFloat(K[`border${V}Width`])||0,line:K[`border${V}Style`],color:K[`border${V}Color`]})),[H,I,q,ne]=x.map(V=>V.width),ee=x.every(V=>V.width===H&&V.line===x[0].line&&V.color===x[0].color),xe=[[L.x,L.y],[L.x+L.w,L.y],[L.x+L.w,L.y+L.h],[L.x,L.y+L.h]],Z=[[L.x+ne,L.y+H],[L.x+L.w-I,L.y+H],[L.x+L.w-I,L.y+L.h-q],[L.x+ne,L.y+L.h-q]];x.forEach(({width:V,line:Ke,color:gt},_e)=>{if(!(!(V>0)||Ke==="none"||!wo(gt)||ee&&_e>0)){if(e.save(),e.beginPath(),ee)e.roundRect(L.x+V/2,L.y+V/2,L.w-V,L.h-V,xi(X,V/2));else{let[Ge,le,ve,Te]=[xe[_e],xe[(_e+1)%4],Z[(_e+1)%4],Z[_e]];Br(X)&&(e.roundRect(L.x,L.y,L.w,L.h,X),e.clip(),e.beginPath());for(let[lt,ct]of[Yn(Ge,Te),Yn(le,ve),Yn(ve,le),Yn(Te,Ge)])e.lineTo(lt,ct);e.clip(),e.beginPath();let Ae=[(Ge[0]+Te[0])/2,(Ge[1]+Te[1])/2],Ee=[(le[0]+ve[0])/2,(le[1]+ve[1])/2];e.moveTo(...Yn(Ae,Ee)),e.lineTo(...Yn(Ee,Ae))}e.lineWidth=V,e.strokeStyle=gt,e.setLineDash(Ke==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(M instanceof SVGSVGElement){vi(e,M,K.color,L,h,g);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&Kn(M)&&e.drawImage(M,L.x,L.y,L.w,L.h);return}if(M instanceof HTMLImageElement){let x=M.currentSrc||M.src;if(!x)return;let H=M.complete&&M.naturalWidth&&Kn(M,x)?M:Fr(x);ya(H,h)&&Kn(H,x)&&Tr(e,H,H.naturalWidth,H.naturalHeight,L,X,K);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&Kn(M,M.currentSrc)&&Tr(e,M,M.videoWidth,M.videoHeight,L,X,K);return}let d=M!==t&&K.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;d&&(e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.clip()),$(),d&&e.restore()};C(t,1);for(let M=0;M<y.length;M++){if(r){let K=y[M].element.getBoundingClientRect();if(!(K.right>r.left&&K.left<r.right&&K.bottom>r.top&&K.top<r.bottom))continue}C(y[M].element,y[M].opacity,!0)}e.globalAlpha=1}function Gr(e,t,n,i,s){Ma(e,t,{...s,origin:n,region:{left:n.left-i,top:n.top-i,right:n.left+n.width+i,bottom:n.top+n.height+i}})}function st(e,t,{omega:n,zeta:i},s){let r=e.x-t;if(i>.9995){let g=e.v+n*r,c=Math.exp(-n*s);e.x=t+(r+g*s)*c,e.v=(e.v-n*g*s)*c}else{let g=n*Math.sqrt(1-i*i),c=(e.v+i*n*r)/g,f=Math.exp(-i*n*s),b=Math.cos(g*s),y=Math.sin(g*s),E=(r*b+c*y)*f;e.x=t+E,e.v=f*g*(c*b-r*y)-i*n*E}let u=Math.max(1,Math.abs(t)),h=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return h&&(e.x=t,e.v=0),!h}var Pn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ce={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},vo={...Pn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Bi={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},qo={...Pn,stack:3.5,hold:.5},Ir={...vo,stack:qo.stack,hold:qo.hold},Lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},yo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Ze={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},sn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Fi(e){return sn.on?Math.min(Math.max(sn.reach*e,sn.reachMin),Math.max(sn.reachMin,sn.reachMax)):0}var Bn=new WeakSet,Mo={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},Oi="default";var zr=e=>e??Oi,Vo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Hr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Ur={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},de={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},Ye={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},me=(e,t,n)=>e+(t-e)*n,te=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),De=(e,t,n)=>{let i=te((n-e)/(t-e));return i*i*(3-2*i)},Wr=(e,t,n)=>[me(e[0],t[0],n),me(e[1],t[1],n),me(e[2],t[2],n)],$r=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Di=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),Gi=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function _r(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Di(n)&&Gi(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Hi=120,Nr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ni=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ii=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,zi=`#version 300 es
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
`;function Ui(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,a)=>{let m=t.createShader(o);return m?(t.shaderSource(m,a),t.compileShader(m),m):null},i=n(t.VERTEX_SHADER,Ni),s=n(t.FRAGMENT_SHADER,zi),r=t.createProgram();if(!i||!s||!r)return null;if(t.attachShader(r,i),t.attachShader(r,s),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){for(let o of[i,s])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(r,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let h=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},g=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let a=t.createTexture();return t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),g(o),o&&t.generateMipmap(t.TEXTURE_2D),a},f=h(),b=(o,a,m,p)=>o.tex&&o.w===a&&o.h===m?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),g(p),t.texStorage2D(t.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(a,m)))+1:1,t.RGBA8,a,m),o.w=a,o.h=m,!0),y=(o,a,m,p)=>{let S=a.width,v=a.height;if(b(o,S,v,m)&&(p=null),p&&f.ctx){let l=Math.min(S,Math.max(f.canvas.width,p.w)),z=Math.min(v,Math.max(f.canvas.height,p.h));(f.canvas.width!==l||f.canvas.height!==z)&&(f.canvas.width=l,f.canvas.height=z),p={x:Math.min(p.x,S-l),y:Math.min(p.y,v-z),w:l,h:z};let _=f.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(a,p.x,p.y,p.w,p.h,0,0,p.w,p.h),t.texSubImage2D(t.TEXTURE_2D,0,p.x,v-p.y-p.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else p=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,a);return m&&t.generateMipmap(t.TEXTURE_2D),p??null},E=h(),R=h();if(!E.ctx||!R.ctx)return null;let W=12,C=new Map,O=0,M=(o,a)=>{let m=h();return m.canvas.width=o,m.canvas.height=a,m},K=(o,a,m,p)=>{let S=`${o}x${a}|${m}x${p}`,v=C.get(S);if(!v){if(C.size>=W){let l="",z=1/0;for(let[j,ie]of C)ie.used<z&&([l,z]=[j,ie.used]);let _=C.get(l);for(let j of _?[_.back,_.front]:[])j&&(j.canvas.width=j.canvas.height=0);C.delete(l)}C.set(S,v={back:M(o,a),front:null,used:0})}return m&&!v.front&&(v.front=M(m,p)),v.used=++O,v},pe={most:2},L=(o,a)=>{let m=o.refraction;if(!m||o.blob?.material||te(m.blurMix??1)<1)return 0;let p=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*a;return p>0?te(Math.floor(Math.log2(p*.8)-.5),0,pe.most):0},se=new Map,$=h();if(!$.ctx)return null;let X=[],U=new Map,B=.5,d=new Set,x=.25,H=2,I=document.createElement("canvas"),q=I.getContext("2d",{willReadFrequently:!0}),ne=o=>{if(!q)return null;let a=Math.max(1,Math.round(o.width*x)),m=Math.max(1,Math.round(o.height*x));return(I.width<a||I.height<m)&&(I.width=Math.max(I.width,a),I.height=Math.max(I.height,m)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(o,0,0,o.width,o.height,0,0,a,m),q.getImageData(0,0,a,m).data},ee=(o,a)=>{if(o.length!==a.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-a[m])>H)return!0;return!1},xe,Z=()=>{if(xe!==void 0)return xe;xe=null;let o=n(t.FRAGMENT_SHADER,Ii),a=t.createProgram(),m=t.createFramebuffer();return!o||!a||!m||(t.attachShader(a,i),t.attachShader(a,o),t.bindAttribLocation(a,u,"a"),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))?null:(t.useProgram(a),t.uniform1i(t.getUniformLocation(a,"uWas"),4),t.uniform1i(t.getUniformLocation(a,"uNext"),5),t.useProgram(r),xe={program:a,at:t.getUniformLocation(a,"uMix"),fbo:m,sure:!1})},V=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},Ke=(o,a,m,p)=>{let S=Z();if(!S)return V(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),b(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,S.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!S.sure&&(S.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),xe=null,V(o);t.viewport(0,0,o.w,o.h),t.useProgram(S.program),t.uniform4f(S.at,o.dx,o.dy,a,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(r),t.viewport(0,0,m,p),t.generateMipmap(t.TEXTURE_2D)},gt=400,_e=2e3,Ge=!1,le=!1,ve={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.activeTexture(t.TEXTURE0);let Te=120,Ae={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(r,"uBack"),0),t.uniform1i(t.getUniformLocation(r,"uFront"),1),t.uniform1i(t.getUniformLocation(r,"uAround"),2);let Ee={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(r,"uFrostPic"),3);let lt=t.getUniformLocation(r,"uFrostPass"),ct=0,ye={tex:null,fbo:null,w:0,h:0,broken:!1},Rt=(o,a)=>{if(ye.broken)return!1;if(ye.tex&&ye.w>=o&&ye.h>=a)return!0;let m=Math.max(ye.w,o),p=Math.max(ye.h,a);return ye.tex&&t.deleteTexture(ye.tex),ye.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ye.tex),g(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,m,p),ye.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye.tex,0),ye.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),ye.w=m,ye.h=p,!ye.broken},Xe=new Map,tn=o=>(Xe.has(o)||Xe.set(o,t.getUniformLocation(r,o)),Xe.get(o)??null),Ue=[],wt=[],Yt=[],N=(o,a,m,p,S)=>{wt.push(o),Yt.push(m===void 0?1:p===void 0?2:S===void 0?3:4),Ue.push(a,m??0,p??0,S??0)},xn=new Map,Mt=()=>{for(let o=0;o<wt.length;o++){let a=o*4,m=Ue[a],p=Ue[a+1],S=Ue[a+2],v=Ue[a+3],l=xn.get(wt[o]);if(l&&l[0]===m&&l[1]===p&&l[2]===S&&l[3]===v)continue;l?[l[0],l[1],l[2],l[3]]=[m,p,S,v]:xn.set(wt[o],l=[m,p,S,v]);let z=tn(wt[o]);Yt[o]===1?t.uniform1f(z,m):Yt[o]===2?t.uniform2f(z,m,p):Yt[o]===3?t.uniform3f(z,m,p,S):t.uniform4f(z,m,p,S,v)}},Pt=new WeakMap,je=new Set,Ht=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Nt=document.createElement("canvas");Nt.width=Nt.height=1;let ht=Nt.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ut=new Map,We=o=>{if(!ht)return[1,1,1,1];let a=Kt.test(o)&&!/currentcolor/i.test(o),m=a?ut.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let p=document.createElement("span");p.style.color=o,document.body.appendChild(p);let S=getComputedStyle(p).color;p.remove(),ht.clearRect(0,0,1,1),ht.fillStyle=S,ht.fillRect(0,0,1,1);let[v,l,z,_]=ht.getImageData(0,0,1,1).data;return a&&(ut.size>400&&ut.clear(),ut.set(o,[v/255,l/255,z/255,_/255])),[v/255,l/255,z/255,_/255]},Le={x:0,y:0,active:!1,moved:!1,mix:0},Ne={x:0,y:0,over:null,id:-1},et=new Map,ln=!1,Je=o=>o.canvas.parentElement,cn=o=>!!o.blob&&Math.abs(Ne.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(Ne.y-(o.sy+o.blob.y))<=o.blob.hy,Fn=(o,a)=>{if((Math.abs(Ne.x-a.sx)>a.hx||Math.abs(Ne.y-a.sy)>a.hy)&&!cn(a))return!1;if(a.free)return!0;let m=Je(o);return!!m&&Ne.over instanceof Node&&m.contains(Ne.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Zn=o=>{let a=Je(o);for(let[m,p]of et){let S=Je(m);if(m!==o&&!p.free&&m.visible&&a&&S&&S!==a&&a.contains(S)&&Fn(m,p))return!1}return!0},Wt=(o,a,m)=>{let p=et.get(o);if(!p)return!1;let S=p.press||p.key,v=Lt.on&&S?Lt.press:0;if(m){let l=p.glow.x!==v;return p.glow.x=v,p.glow.v=0,l}return st(p.glow,v,S?{omega:2*Math.PI/Math.max(Lt.rise,.01),zeta:te(1-Lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Lt.fade,.01),zeta:1},a)},eo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Pe=new Map,nn=(o,a=!1)=>{if(a)return{...nn(o),...Bi};if(o<=0)return Pn;if(o>=1)return vo;let m={...Pn};for(let p of Object.keys(m))m[p]=me(Pn[p],vo[p],o);return m},Tn=(o,a,m,p,S,v=!1,l=!1)=>{let z=Je(o);if(!z)return null;let _=Pe.get(o);_||Pe.set(o,_={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let j=z.getBoundingClientRect();_.glow.x<.08&&(_.spread.x=_.spread.v=0),_.x=a===void 0?0:te(a-(j.left+j.width/2),-j.width/2,j.width/2),_.y=m===void 0?0:te(m-(j.top+j.height/2),-j.height/2,j.height/2),_.choice=!!p,_.halo=v,_.brief=l,_.height=(p??S??z).offsetHeight,_.small=p?0:1-De(2,2.4,(S??z).offsetWidth/Math.max(_.height,1));let ie=nn(_.small,_.brief);return _.level=Math.min(Math.max(_.glow.x,0)+(p?ie.select:1),ie.stack),_.hold=ie.hold,P(),_},to=(o,a,m)=>{let p=Pe.get(o);if(!p)return!1;if(m){let j=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,j}let S=p.by!==-1||p.key||p.hold>0,v=p.hold>0;p.hold=Math.max(0,p.hold-a);let l=nn(p.small,p.brief),z=st(p.glow,S?p.level:0,{omega:S?l.riseSpeed:l.fadeSpeed,zeta:1},a),_=st(p.spread,S||p.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},a);return v||z||_&&p.glow.x>.004},To=o=>{let a=Pe.get(o);if(!a||a.glow.x<=.004)return;let m=nn(a.small,a.brief),p=Math.max(.5,o.grow??1),S=te(a.spread.x),v=a.choice?m.selectReach+m.selectSpread*S:m.reach+m.spread*S;return{x:a.x/p,y:a.y/p,r:a.height*v,amount:Math.max(0,a.glow.x)*m.amount,blob:1,halo:a.halo?{around:"body",amount:m.halo}:void 0}},Bt=new Map,Lo=o=>{let a=Bt.get(o);return a||Bt.set(o,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},no=(o,a)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-a.x.x,y:m.top+m.height/2-a.y.x}},On=(o,a)=>{a.by=null,o.held=!1},Ro=(o,a,m)=>{let p=Bt.get(o);if(!p&&o.grow===void 0)return!1;let S=Je(o);if(!S)return!1;let v=p??Lo(o);v.by&&(o.pull!==!0||!Ze.on)&&On(o,v);let l=1,z=1,_=!1;if(m)v.x.x=v.x.v=v.y.x=v.y.v=v.driftX=v.driftY=0;else if(v.by||v.x.x!==0||v.y.x!==0||v.x.v!==0||v.y.v!==0||v.driftX!==0||v.driftY!==0){let at=Math.max(S.offsetWidth,1),Oe=Math.max(S.offsetHeight,1),qe=Math.max(at,Oe),dt=qe<=Ze.smallUntil,bt=0,nt=0,Se=v.by;if(Se){let pt=no(S,v),Gn=dt?Se.nowX-Se.x-(pt.x-Se.cx):Se.nowX-te(Se.nowX,pt.x-at/2,pt.x+at/2),Hn=dt?Se.nowY-Se.y-(pt.y-Se.cy):Se.nowY-te(Se.nowY,pt.y-Oe/2,pt.y+Oe/2),so=dt?Ze.smallReach+Ze.smallReachPerPx*qe:Math.min(Ze.reachMax,Ze.reach+Ze.reachPerPx*qe);bt=Hr(Gn,so,Ze.resistance),nt=Hr(Hn,so,Ze.resistance),a>0&&(v.driftX+=((pt.x-Se.lastX)/a-v.driftX)*Math.min(1,a*Ze.driftIn),v.driftY+=((pt.y-Se.lastY)/a-v.driftY)*Math.min(1,a*Ze.driftIn)),Se.lastX=pt.x,Se.lastY=pt.y}else v.driftX=Math.abs(v.driftX)<1?0:v.driftX*Math.exp(-a*Ze.driftOut),v.driftY=Math.abs(v.driftY)<1?0:v.driftY*Math.exp(-a*Ze.driftOut);let jt=Se?{omega:2*Math.PI/(Ze.follow+Ze.followPerPx*Se.size),zeta:1}:{omega:2*Math.PI/Ze.release,zeta:1-Ze.releaseBounce},Rn=st(v.x,bt,jt,a),ao=st(v.y,nt,jt,a),Ao=dt?Ze.smallStretchMax:Ze.stretchMax,Ct=(pt,Gn,Hn)=>Math.min(Ao,Ze.stretch*Math.abs(pt.x)/Gn+Ze.stretchPerSpeed*Math.abs(pt.v)+Ze.stretchPerDrift*Math.abs(Hn)),un=Ct(v.x,at,v.driftX),ro=Ct(v.y,Oe,v.driftY);l=(1+un)/Math.sqrt(1+ro),z=(1+ro)/Math.sqrt(1+un),_=!!Se||Rn||ao||v.driftX!==0||v.driftY!==0}let j=Math.abs(v.x.x)>.01||Math.abs(v.y.x)>.01,ie=`${v.x.x.toFixed(3)}px`,ce=`${v.y.x.toFixed(3)}px`,T=j?v.own?`calc(${v.own[0]} + ${ie}) calc(${v.own[1]??"0px"} + ${ce})`:`${ie} ${ce}`:"",re=o.grow??1,we=Math.abs(l-1)<1e-4&&Math.abs(z-1)<1e-4,oe=we?re===1?"":re.toFixed(4):`${(re*l).toFixed(5)} ${(re*z).toFixed(5)}`;(T!==v.moved||oe!==v.scaled)&&(_=!0),T!==v.moved&&(S.style.translate=v.moved=T),oe!==v.scaled&&(S.style.scale=v.scaled=oe);let ze=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ze.x=j?v.x.x:0,ze.y=j?v.y.x:0,ze.sx=we?1:l,ze.sy=we?1:z,_},ko=o=>{let a=Le.x-o.screenX,m=Le.y-o.screenY,p=Math.hypot(a,m),S=o.cursorLight?Le.mix:0;return{aim:S>0&&p>.5?Math.round(Math.atan2(m,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:S}},Dn=(o,a)=>{let m=Lt.on&&a.pointerLight!==!1?te(o.glow.x):0;if(m<=0)return null;let p=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],S=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(a.hx,a.hy),v=te(Lt.size*2*S,Lt.sizeMin,Math.max(Lt.sizeMin,Lt.sizeMax));return[o.x,o.y,v,m*te(me(Lt.strengthDark,Lt.strength,De(.25,.6,p)))]},Ln=4,oo=Array.from({length:Ln},(o,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${a}]`)),Co=Array.from({length:Ln},(o,a)=>`uNearPair[${a}]`),wn=oo[0].length*4+2,vn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*te((1-o.refraction.frost)/.4):0,Pa=o=>{let a=o.reflection?te(o.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0;return{deep:Math.max(.01,Ce.depth)*Math.max(1,Math.min(o.hx,o.hy,a||1/0)),reach:vn(o)>0&&o.reflection?a:0,soft:Math.max(0,Ce.soft)*a}},$t=new Map,w=new Set,k=!1,A=(o,a)=>{let m=Je(o);if(!m||!a||a.width<2||a.height<2)return null;let p=a.scale&&a.scale>0?a.scale:1,S=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),v=a.refraction?(a.band??0)*a.unit:0;return{v:o,m:a,host:m,g:p,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*p,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*p,hy:Math.max(a.hy,.5*a.unit)*p,r:S*p,fr:Math.min(Math.max(S,v),Math.max(0,Math.min(a.hx,a.hy)-.5))*p,rest:Hi*a.unit*p,du:a.unit*p}},D=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,J=(o,a,m,p,S)=>{let v=1/o.du,l=a.m,z=l.refraction,_=l.border?Math.max(0,l.borderWidth??1):0,j=l.border??l.color;S.push((a.x-o.sx)*v,(a.y-o.sy)*v,a.hx*v,a.hy*v),S.push(a.r*v,a.fr*v,Math.max(m*v,.001),Math.max(l.bevel,2)*a.du*v),S.push(l.color[0],l.color[1],l.color[2],z?te(z.frost):0),S.push(j[0],j[1],j[2],_>0?te(l.borderAlpha??1):0),S.push((z?.refract??0)*a.du*v,z?1:0,_*a.g*v,ko(l).aim),S.push(l.shadow*l.strength,l.shadowSoftness*a.du*v,l.shadowOffset*a.du*v,a.du*v);let ie=Pa(l),ce=vn(o.m);S.push(ie.deep*a.g*v,ie.reach*a.g*v,ie.soft*a.g*v,ce>0?vn(l)/ce:0);let T=l.glow??To(a.v);T?S.push((a.sx+T.x*a.g-o.sx)*v,(a.sy+T.y*a.g-o.sy)*v,T.r*a.g*v,Math.max(0,T.amount)):S.push(0,0,1,0);let re=et.get(a.v),we=re?Dn(re,l):null;we?S.push((a.sx+we[0]*a.g-o.sx)*v,(a.sy+we[1]*a.g-o.sy)*v,we[2]*a.g*v,we[3]):S.push(0,0,1,0);let[oe,ze]=[D(o.host),D(a.host)];S.push((oe!==ze?ze>oe:o.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},he=o=>{let a=[],m=new Set;for(let l of je){if(l.button!==!0||!l.visible)continue;m.add(l);let z=o.get(l);z===void 0&&o.set(l,z=l.lens(!1));let _=A(l,z);_&&a.push(_)}w=m;let p=new Set,S=new Set,v=new Set;for(let l of a){let z=[];for(let T of a){if(T===l||l.host.contains(T.host)||T.host.contains(l.host))continue;let re=Fi(Math.min(l.rest,T.rest));if(re<=0)continue;let we=Math.max(Math.abs(T.x-l.x)-l.hx-T.hx,Math.abs(T.y-l.y)-l.hy-T.hy),oe=re*(1-De(.5,1,we/re));oe>.05&&z.push({b:T,gap:we,k:oe,join:(1-De(re/4,re/2,we))*te(sn.light)})}z.sort((T,re)=>T.gap-re.gap);let _=[],j=[];for(let{b:T,k:re,join:we}of z.slice(0,Ln))J(l,T,re,we,_),j.push(T.host);let ie=$t.get(l.v);((ie?.length??0)!==_.length||_.some((T,re)=>T!==ie[re]))&&p.add(l.v),_.length?($t.set(l.v,_),v.add(l.v)):$t.delete(l.v);let ce=l.v.near??[];(ce.length!==j.length||j.some(T=>!ce.includes(T)))&&(l.v.near=j.length?j:void 0,S.add(l.v))}for(let l of[...$t.keys()])v.has(l)||($t.delete(l),p.add(l));return{changed:p,regrouped:S}},Y={grain:32,most:.85},Me=(o,a,m,p,S,v)=>{let l=a.refraction;if(!l?.part||v||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||a.droplets?.length||o.button===!0&&sn.on&&$t.get(o)?.length)return null;let z=a.unit,_=l.magnify>=0?1:1/(1+l.magnify),j=Math.max(a.hx,z/2)+2,ie=Math.max(a.hy,z/2)+2,ce=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*z,T=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(z*m/2.27,.001)),re=2**(Math.ceil(Math.max(T,0))+2)+4,we=(qe,dt,bt)=>{let nt=Math.max(0,Math.floor(te(qe*m,0,bt)-re)),Se=Math.min(bt,Math.ceil(te(dt*m,0,bt)+re)),jt=Math.min(bt,Math.ceil((Se-nt)/Y.grain)*Y.grain);return[Math.max(0,Math.min(nt,bt-jt)),jt]},[oe,ze]=we(a.cx+Math.min(0,_*(a.bodyX-j))-ce,a.cx+Math.max(0,_*(a.bodyX+j))+ce,p),[at,Oe]=we(a.cy-_*ie-ce,a.cy+_*ie+ce,S);return ze*Oe<Y.most*p*S?{x:oe,y:at,w:ze,h:Oe}:null},Qe=(o,a)=>!o||!!a&&o.x<=a.x&&o.y<=a.y&&o.x+o.w>=a.x+a.w&&o.y+o.h>=a.y+a.h,be={pad:3,most:.85},Re=(o,a,m,p,S,v)=>{if(S||v||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,z=Math.max(o.hx/l,.5),_=Math.max(o.hy/l,.5),j=z,ie=_,ce=_;if(o.shadow*o.strength>0){let qe=o.shadowSoftness,dt=o.shadowOffset;if(!(qe>0)||!Number.isFinite(dt))return null;j=z+1.5*qe,ie=_+Math.max(0,qe-dt,1.5*qe-1.6*dt),ce=_+Math.max(0,qe+dt,1.5*qe+1.6*dt)}let T=l*a,re=(o.cx+o.bodyX)/l,we=o.cy/l,oe=Math.max(0,Math.floor((re-j)*T)-be.pad),ze=Math.min(m,Math.ceil((re+j)*T)+be.pad),at=Math.max(0,Math.floor((we-ie)*T)-be.pad),Oe=Math.min(p,Math.ceil((we+ce)*T)+be.pad);return ze>oe&&Oe>at&&(ze-oe)*(Oe-at)<be.most*m*p?{x:oe,y:at,w:ze-oe,h:Oe-at}:null},fe=(o,a,m,p,S=!1,v=!1)=>{let l=p!==void 0?p:o.lens(a),z=Pt.get(o);if(z||Pt.set(o,z={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),z.sent.length=0;return}let _=`${l.left}|${l.top}|${l.width}|${l.height}`;if(_!==z.box){z.box=_;let G=o.canvas.style;G.left=`${l.left}px`,G.top=`${l.top}px`,G.width=`${l.width}px`,G.height=`${l.height}px`}let j=Math.min(window.devicePixelRatio||1,2),ie=Math.max(2,Math.round(l.width*j)),ce=Math.max(2,Math.round(l.height*j));(o.canvas.width!==ie||o.canvas.height!==ce)&&(o.canvas.width=ie,o.canvas.height=ce,z.sent.length=0);let T=l.unit,re=l.refraction,we=!0,oe,ze,at=!!re&&re.paint.length>1,Oe=L(l,j),qe=re?.part?Me(o,l,j,ie,ce,Oe):null;if(re){oe=se.get(o),oe||se.set(o,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let G=performance.now(),St=oe.w===ie&&oe.h===ce&&oe.skip===Oe,vt=Qe(oe.held,qe);Le.active&&Math.abs(Le.x-l.screenX)<=l.width/2+Ae.reach&&Math.abs(Le.y-l.screenY)<=l.height/2+Ae.reach&&(oe.near=G);let Dt=v&&G-oe.near>Ae.after;if(we=!m&&St&&vt&&(S||Dt||G-oe.at<Te),!we){let Jt=Oe?Math.max(2,Math.ceil(ie/2**Oe)):ie,Qt=Oe?Math.max(2,Math.ceil(ce/2**Oe)):ce,rt=K(Jt,Qt,at?ie:0,at?ce:0);rt.back.ctx.setTransform(1,0,0,1,0,0),rt.back.ctx.clearRect(0,0,Jt,Qt),Oe?rt.back.ctx.setTransform(Jt/l.width,0,0,Qt/l.height,0,0):rt.back.ctx.setTransform(j,0,0,j,0,0),at&&rt.front&&(rt.front.ctx.setTransform(1,0,0,1,0,0),rt.front.ctx.clearRect(0,0,ie,ce),rt.front.ctx.setTransform(j,0,0,j,0,0)),we=re.paint(rt.back.ctx,(rt.front??R).ctx)===!1&&St&&vt,we||(ze=rt,oe.w=ie,oe.h=ce,oe.skip=Oe,oe.at=G)}}Ue.length=wt.length=Yt.length=0;let dt=re?te((1-re.frost)/.4):0,bt=l.strength*Math.max(0,l.tune?.mirror??1)*dt,nt=bt>.001?l.reflection:void 0;if(a&&l.reflection&&!nt){let G=U.get(o);G&&(G.due=!0)}let Se,jt=!1,Rn,ao=-1;if(nt){let G=U.get(o);G||(Ce.fade>0&&Z(),U.set(o,G={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Rn=G;let St=G,vt=te(nt.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)),Dt=Math.max(2,Math.ceil((l.width+2*vt)*B)),Jt=Math.max(2,Math.ceil((l.height+2*vt)*B)),Qt=performance.now();if((a||nt.live&&m||G.w!==Dt||G.h!==Jt||G.reach!==vt)&&(G.due=!0),!(G.due&&G.w&&o.around==="moving"&&!nt.live)){if(G.due&&G.w&&Ge&&!nt.live&&Qt-G.at<_e)G.busy=!0;else if(G.due&&G.w&&Qt-G.at<gt)G.timer||(G.timer=window.setTimeout(()=>{St.timer=0,U.get(o)===St&&(o.repaint=!0,P())},gt-(Qt-G.at)));else if(G.due){G.due=!1,($.canvas.width!==Dt||$.canvas.height!==Jt)&&($.canvas.width=Dt,$.canvas.height=Jt);let rt=$.ctx;rt.setTransform(1,0,0,1,0,0),rt.clearRect(0,0,Dt,Jt),rt.setTransform(B,0,0,B,vt*B,vt*B),nt.paint(rt,vt),Se=G,G.since&&Qt-G.since>=G.over&&V(G);let Ia=Math.max(0,nt.live?Math.min(Ce.fade,gt):Ce.fade),za=G.pic.tex!==null&&G.w===Dt&&G.h===Jt&&G.reach===vt,ta=Ia>0?ne($.canvas):null;za&&ta&&G.glance&&ee(ta,G.glance)&&Z()?(jt=!0,G.since=Qt,G.over=Ia,G.even=!!nt.live,G.dx=(l.left-G.left)*B/Dt,G.dy=-(l.top-G.top)*B/Jt):za||(G.since=0),G.glance=ta,G.w=Dt,G.h=Jt,G.at=Qt,G.left=l.left,G.top=l.top,G.reach=vt,X.push(G),we=!1}}if(G.since){we=!1;let rt=(Qt-G.since)/G.over;ao=rt>=1?1:G.even?rt:.5-.5*Math.cos(Math.PI*rt),rt<1&&d.add(o)}N("uAroundBox",(G.left-l.left-G.reach)/T,(G.top-l.top-G.reach)/T,G.w/B/T,G.h/B/T),N("uAroundScale",B*T),N("uReach",vt/T)}else N("uAroundBox",0,0,1,1),N("uAroundScale",1),N("uReach",0);N("uTextured",re?1:0),N("uRefract",re?.refract??0),N("uMag",re?.magnify??0),N("uDisp",re?.dispersion??0),N("uBlurCenter",re?.blurCenter??0),N("uBlurEdge",re?.blurEdge??0),N("uBlurShift",Math.log2(Math.max(T*j/2.27,.001))),N("uFrost",re?.frost??0),N("uBackSkip",Oe),N("uFrostBlur",Math.max(0,re?.blur??0)/T),N("uFrostMix",te(re?.blurMix??1));let Ao=Math.max(0,re?.radial??0);N("uRadial",Ao*window.innerWidth/T,Ao*window.innerHeight/T);let Ct=re?.bezel&&re.bezel.depth>0?re.bezel:void 0;N("uBezel",Ct?Ct.depth/T:0,Ct?Ct.bend/T:0,Ct?te(Ct.zoom??1,.25,8):1,Ct?Math.max(0,Ct.split??0):0),N("uBezelShine",Ct?te(Ct.shine??0):0),N("uCssPx",1/T),N("uSize",ie,ce),N("uUnit",T*j),N("uDevicePx",1/(T*j)),N("uCenter",l.cx/T,l.cy/T),N("uHalf",Math.max(l.hx/T,.5),Math.max(l.hy/T,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/T);N("uRadius",un);let ro=re?Ct?Ct.depth/T:l.band??0:0;N("uBand",ro);let pt=G=>Math.min(Math.max(G,ro),Math.max(0,(Math.min(l.hx,l.hy)-.5)/T));N("uFieldRadius",pt(un));let[Gn,Hn,so,Ba]=l.corners?l.corners.map(G=>Math.max(0,Math.min(G,l.hx-.5,l.hy-.5)/T)):[un,un,un,un];N("uCorners",Gn,Hn,so,Ba),N("uFieldCorners",pt(Gn),pt(Hn),pt(so),pt(Ba)),N("uBodyX",l.bodyX/T),N("uDrop",(l.droplet?.x??0)/T,(l.droplet?.r??0)/T,(l.droplet?.k??0)/T);let Nn=l.droplets,Fa=Nn?Math.min(Nr.length,Nn.length):0;N("uDropCount",Fa);for(let G=0;G<Fa;G++)N(Nr[G],Nn[G].x/T,Nn[G].y/T,Nn[G].r/T,Nn[G].k/T);let xt=l.blob;N("uBlob",(xt?.x??0)/T,(xt?.y??0)/T,(xt?.hx??0)/T,(xt?.hy??0)/T),N("uBlobShape",(xt?.r??0)/T,(xt?.k??0)/T),N("uBlobNeck",(xt?.neck?.x??0)/T,(xt?.neck?.w??0)/T),N("uBlobFade",xt?.fade?.amount??0,xt?.fade?.reach??.5);let on=xt?.material;N("uBlobMat",te(on?.frost??0),Math.max(0,on?.blur??0)/T,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),N("uBlobLine",Math.max(0,on?.borderWidth??0)/T,te(on?.borderAlpha??0),on?1:0,te(on?.borderShade??1));let Qo=on?.color??l.color;N("uBlobLook",Qo[0],Qo[1],Qo[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),N("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};N("uRim",.55*l.strength*(Xt.rim??1)),N("uCaustic",.08*l.strength*(Xt.caustic??1)),N("uInner",.1*l.strength*(Xt.inner??1)),N("uTopRefl",.3*l.strength*(Xt.reflection??1)),N("uTopBase",.02*l.strength*(Xt.reflection??1)),N("uRimWidth",Math.max(.05,Xt.rimWidth??1)),N("uFresnel",.02*(Xt.fresnel??1));let Oa=l.reflection?te(l.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0,bs=Math.max(.01,Ce.depth)*Math.max(1,Math.min(l.hx,l.hy,Oa||1/0))/T;N("uMirror",te(Ce.line)*bt,Ce.band*bt,bs,te(Ce.dim)),N("uSoft",Math.max(0,Ce.soft)*Oa/T);let Zo=Math.max(Ce.near+Ce.mid+Ce.far,.001);N("uSeen",Ce.near/Zo,Ce.mid/Zo,Ce.far/Zo,Math.max(0,Ce.gain)),N("uBounce",Math.max(0,Ce.bounce),te(Ce.tint)*dt),N("uFall",Math.max(.05,Ce.fall)),N("uUnder",Math.max(0,Ce.under),Math.max(Ce.under+.001,Ce.underFull)),N("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),N("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),N("uSaturation",Math.max(0,Xt.saturation??1)),N("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),N("uShadow",l.shadow*l.strength),N("uShadowSoft",l.shadowSoftness),N("uShadowOffset",l.shadowOffset),N("uShadowFlush",l.shadowFlush?1:0),N("uSurface",...l.surface),N("uColor",...l.color),N("uEdgeClear",l.edgeClear),N("uBorder",...l.border??l.color);let ea=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;N("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+ea)/T:0),N("uOutline",...l.outline?.color??l.color,ea?te(l.outline.alpha):0),N("uOutlineWidth",ea/T),N("uBorderAlpha",te(l.borderAlpha??1));let{aim:Da,mix:xs}=ko(l);N("uLightDir",Math.cos(Da),Math.sin(Da)),N("uLightMix",xs);let dn=l.glow??To(o);N("uGlow",(dn?.x??0)/T,(dn?.y??0)/T,(dn?.r??0)/T,Math.max(0,dn?.amount??0)),N("uGlowHalo",dn?.halo?dn.halo.around==="blob"&&xt?2:1:0,te(dn?.halo?.amount??0)),N("uGlowBlob",te(dn?.blob??1));let Ve=et.get(o),kn=l.lightOf&&l.lightOf!==o?et.get(l.lightOf):void 0;if(kn)Ve={...kn,x:kn.x+kn.sx-kn.bodyX-l.screenX,y:kn.y+kn.sy-l.screenY};else if(Lt.on&&l.pointerLight!==!1){if(!Ve){let St=Je(o);Ve={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!St&&getComputedStyle(St).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},et.set(o,Ve)}Ve.sx=l.screenX+l.bodyX,Ve.sy=l.screenY,Ve.hx=l.hx,Ve.hy=l.hy,Ve.bodyX=l.bodyX,Ve.blob=xt?{x:xt.x,y:xt.y,hx:xt.hx,hy:xt.hy}:null;let G=Ve.press||Ne.id!==-1&&Fn(o,Ve)&&Zn(o);G!==Ve.press&&(ln=!0,G&&(Ve.x=Ne.x-l.screenX,Ve.y=Ne.y-l.screenY,Ve.onBlob=cn(Ve)&&(Math.abs(Ne.x-Ve.sx)>Ve.hx||Math.abs(Ne.y-Ve.sy)>Ve.hy))),Ve.press=G}let io=Ve?Dn(Ve,l):null;io?N("uLight",io[0]/T,io[1]/T,io[2]/T,io[3]):N("uLight",0,0,1,0);let Mn=o.button===!0&&sn.on?$t.get(o):void 0,Po=Mn?Math.min(Ln,Mn.length/wn):0;N("uNearCount",Po),Po&&N("uNearFade",Math.max(.01,sn.lightFade));for(let G=0;G<Po;G++){let St=oo[G];for(let vt=0;vt<St.length;vt++){let Dt=G*wn+vt*4;N(St[vt],Mn[Dt],Mn[Dt+1],Mn[Dt+2],Mn[Dt+3])}N(Co[G],Mn[G*wn+wn-2],Mn[G*wn+wn-1])}if(we&&z.sent.length===Ue.length&&Ue.every((G,St)=>G===z.sent[St]))return;z.sent=Ue.slice(),(e.width<ie||e.height<ce)&&(e.width=Math.max(e.width,ie),e.height=Math.max(e.height,ce)),t.viewport(0,0,ie,ce),t.activeTexture(t.TEXTURE0),oe&&ze?oe.held=y(oe.back,ze.back.canvas,!0,qe):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??ve.back),t.activeTexture(t.TEXTURE1),oe&&ze?.front&&at?y(oe.front,ze.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,at&&oe?.front.tex||ve.front),Se&&jt?([Se.pic,Se.was]=[Se.was,Se.pic],t.activeTexture(t.TEXTURE5),y(Se.next,$.canvas,!0)):Se&&(t.activeTexture(Se.since?t.TEXTURE5:t.TEXTURE2),y(Se.since?Se.next:Se.pic,$.canvas,!0)),Rn?.since&&(ao>=1?V(Rn):Ke(Rn,ao,ie,ce)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Rn?.pic.tex||ve.back),Mt();let Ga=re&&!xt?.material?Math.max(0,re.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*j:0,hn=Ga>=Ee.sigma&&4*l.hx*l.hy*j*j>=Ee.area?Math.min(Ee.most,Math.floor(Ga/Ee.texel)):0,Ha=hn>=2?Math.ceil(ie/hn)+1:0,Na=hn>=2?Math.ceil(ce/hn)+1:0;if(hn>=2&&Rt(Ha,Na)){let G=1/(hn*ye.w),St=1/(hn*ye.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Ha,Na),t.uniform4f(lt,1,hn,G,St),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,ie,ce),t.bindTexture(t.TEXTURE_2D,ye.tex),t.uniform4f(lt,2,hn,G,St),ct=2}else ct&&(t.uniform4f(lt,0,1,0,0),ct=0);let At=Re(l,j,ie,ce,Po,!!dn?.halo);At&&(t.enable(t.SCISSOR_TEST),t.scissor(At.x,ce-At.y-At.h,At.w,At.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,ie,ce),At?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,At.x,e.height-ce+At.y,At.w,At.h,At.x,At.y,At.w,At.h)):o.ctx.drawImage(e,0,e.height-ce,ie,ce,0,0,ie,ce),o.drawn?.()},Be=new Set,tt=o=>{let a=!1;for(let m of[...Be])m(o)?a=!0:Be.delete(m);return a},ft=!1,ke=0,F=o=>{let a=ke?Math.min((o-ke)/1e3,.03333333333333333):.016666666666666666;ke=o,ft=tt(a),ft?requestAnimationFrame(F):ke=0},ue=()=>{ft||!Be.size||(ft=!0,requestAnimationFrame(F))},ge=0,Ie=0,mt=o=>{if(ge=0,kt)return;let a=Ie?Math.min((o-Ie)/1e3,1/30):1/60;Ie=o;let m=Ht.matches,p=Le.active&&!m?1:0,S=Le.mix;Le.mix+=(p-Le.mix)*Math.min(1,a*6),Math.abs(Le.mix-p)<.002&&(Le.mix=p);let v=Le.moved||Le.mix!==S;Le.moved=!1;let l=Le.mix!==p;Ge=le||l,tt(a)&&(l=Ge=!0);let z=sn.on;if(!z&&$t.size){for(let T of $t.keys())T.near=void 0,T.dirty=!0;$t.clear()}let _=[],j=!1,ie=!1,ce=k;k=!1;for(let T of je){let re=T.step(a,m),we=Ro(T,a,m),oe=re||we,ze=Wt(T,a,m),at=to(T,a,m),Oe=ze||at;(oe||Oe)&&(l=Ge=!0);let qe=z&&T.button===!0;qe&&T.visible!==w.has(T)&&(ce=!0);let dt=d.delete(T);if(!T.visible)continue;let bt=T.repaint===!0;if(T.around==="changed"){let nt=U.get(T);nt&&j?ie=!0:(T.around=void 0,nt&&(j=dt=nt.due=!0))}if(oe||Oe||T.dirty||bt||v||dt){let nt=!(oe||Oe||T.dirty||bt||v),Se=T.dirty;T.dirty=!1,T.repaint=!1;let jt=!(oe||Oe||Se||bt);qe?_.push({v:T,refresh:Se,repaint:oe||Se||bt,kept:nt,lightOnly:jt}):fe(T,Se,oe||Se||bt,void 0,nt,jt)}}if(z&&(_.length||ce)){let T=new Map;for(let oe of _)T.set(oe.v,oe.v.lens(oe.refresh));let{changed:re,regrouped:we}=he(T);for(let oe of _)fe(oe.v,oe.refresh,oe.repaint||we.has(oe.v),T.get(oe.v),oe.kept,oe.lightOnly&&!re.has(oe.v)&&!we.has(oe.v));for(let oe of re)oe.visible&&!_.some(ze=>ze.v===oe)&&fe(oe,!1,we.has(oe),T.get(oe))}if(ln&&(l=!0),ln=!1,l)for(let T of X)T.busy=!0;if(X.length=0,le=l,l)P();else{ge||(Ie=0);let T=!1;for(let[re,we]of U)we.busy&&(we.busy=!1,we.due=!0,we.at=0,re.repaint=!0,T=!0);T&&P()}(d.size||ie)&&P()},P=()=>{!ge&&!kt&&(ge=requestAnimationFrame(mt))},ae=()=>{for(let o of je)o.dirty=!0;P()},Q=120,He={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let o=Q-(performance.now()-He.at);if(o>1){He.timer=window.setTimeout(Et,o);return}He.timer=0,He.boxes.clear();let a=!1;for(let m of He.beside)je.has(m)&&(m.around="changed",a=!0);He.beside.clear(),a&&P()};window.addEventListener("scroll",o=>{let a=o.target instanceof Element?o.target:null;if(!(!a||!U.size)){if(!He.boxes.has(a)){He.boxes.add(a);let m;for(let[p,S]of U){if(!p.visible||!S.w||He.beside.has(p)||a.contains(p.canvas))continue;m??=a.getBoundingClientRect();let v=p.canvas.getBoundingClientRect();m.right>v.left-S.reach&&m.left<v.right+S.reach&&m.bottom>v.top-S.reach&&m.top<v.bottom+S.reach&&(He.beside.add(p),p.around="moving")}}He.at=o.timeStamp,He.timer||(He.timer=window.setTimeout(Et,Q))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Le.x=o.clientX,Le.y=o.clientY,Le.active=!0,Le.moved=!0,P())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Le.active=!1,Le.moved=!0,P()}),window.addEventListener("pointerdown",o=>{if(!Ze.on||o.button!==0||Ht.matches||!(o.target instanceof Node)||Bn.has(o))return;let a=null,m=null;for(let v of je){let l=Je(v);if(!(v.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Bt.get(v)?.by)return;(!m||m.contains(l))&&(a=v,m=l)}}if(!a||!m)return;let p=Lo(a);if(!p.moved){let v=getComputedStyle(m).translate;p.own=!v||v==="none"?null:v.split(" ")}let S=no(m,p);p.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:S.x,cy:S.y,lastX:S.x,lastY:S.y,size:Math.max(m.offsetWidth,m.offsetHeight)},p.driftX=p.driftY=0,a.held=!0,P()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let a of Bt.values())a.by?.id===o.pointerId&&(a.by.nowX=o.clientX,a.by.nowY=o.clientY,P())},{passive:!0,capture:!0});let It=o=>{for(let[a,m]of Bt)m.by?.id===o.pointerId&&(On(a,m),P())};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0});let $e=()=>{Le.moved=!0,P()};window.addEventListener("pointermove",o=>{!Lt.on||o.pointerId!==Ne.id||(Ne.x=o.clientX,Ne.y=o.clientY,Ne.over=o.target,$e())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Lt.on||o.button!==0||Bn.has(o)||(Ne.x=o.clientX,Ne.y=o.clientY,Ne.over=o.target,Ne.id=o.pointerId,$e())},{passive:!0,capture:!0});let Ft=o=>{if(o.pointerId===Ne.id){Ne.id=-1;for(let a of et.values())a.press=!1;$e()}};window.addEventListener("pointerup",Ft,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ft,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Bn.has(o)||!(o.target instanceof Node))return;let a=o.target instanceof Element?o.target.closest(eo):null,m=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null,p=null,S=null;for(let l of je){let z=Je(l);!z||z.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??z).contains(o.target):!m||l.choices===!1||!l.visible||!z.contains(m))||(!S||S.contains(z))&&(p=l,S=z)}let v=p&&Tn(p,o.clientX,o.clientY,p.button===!0?void 0:m??void 0);v&&(v.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let a of Pe.values())a.by===o.pointerId&&(a.by=-1,P())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Ot=o=>{if(o.key!==" "&&o.key!=="Enter")return;let a=o.type==="keydown";if(a&&o.repeat)return;if(!a){for(let z of Pe.values())z.key=!1;return P()}let m=document.activeElement;if(!m)return;let p=m.closest(eo),S=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,v=null,l=null;for(let z of je){let _=Je(z);if(!(!_||_.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(z.button===!0){if(!m.contains(z.canvas))continue;let j=Tn(z);j&&(j.key=!0)}else S&&z.choices!==!1&&z.visible&&_.contains(S)&&(!l||l.contains(_))&&(v=z,l=_)}if(v&&S){let z=S.getBoundingClientRect(),_=Tn(v,z.left+z.width/2,z.top+z.height/2,S);_&&(_.key=!0)}P()};window.addEventListener("keydown",Ot,!0),window.addEventListener("keyup",Ot,!0),window.addEventListener("focusout",()=>{for(let o of Pe.values())o.key=!1;P()},!0);let yn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let a=o.type==="keydown";if(a&&(!Lt.on||o.repeat))return;let m=document.activeElement;for(let[p,S]of et){let v=a&&!S.free&&!!m&&m.contains(p.canvas);v&&!S.key&&!S.press&&(S.x=S.bodyX,S.y=0),S.key=v}P()};return window.addEventListener("keydown",yn,!0),window.addEventListener("keyup",yn,!0),window.addEventListener("focusout",()=>{for(let o of et.values())o.key=!1;P()},!0),new MutationObserver(ae).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ae).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ae),window.addEventListener("resize",ae,{passive:!0}),e.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of je)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,a]of Bt){let m=Je(o);o.held=!1,m&&a.moved&&(m.style.translate=""),m&&a.scaled&&(m.style.scale="")}Bt.clear(),ue(),Xo=void 0}),{add:o=>{je.add(o),k=!0,P()},remove:o=>{je.delete(o),et.delete(o),Pe.delete(o),o.button===!0&&(k=!0,P()),$t.delete(o),w.delete(o),o.near=void 0;let a=Bt.get(o);if(a){Bt.delete(o),o.held=!1;let S=Je(o);S&&a.moved&&(S.style.translate=""),S&&a.scaled&&(S.style.scale="")}let m=U.get(o);m&&(U.delete(o),d.delete(o),clearTimeout(m.timer),t.deleteTexture(m.pic.tex),t.deleteTexture(m.was.tex),t.deleteTexture(m.next.tex));let p=se.get(o);p&&(se.delete(o),t.deleteTexture(p.back.tex),t.deleteTexture(p.front.tex))},wake:P,light:(o,a)=>{o.button===!0||a?.press?Tn(o,void 0,void 0,void 0,a?.on,a?.press===!0&&o.button!==!0,a?.brief):Tn(o,void 0,void 0,a?.on??Je(o)??void 0,void 0,!1,a?.brief)},lit:o=>(Pe.get(o)?.glow.x??0)>.004||(et.get(o)?.glow.x??0)>.004,drive:o=>(Be.add(o),kt?ue():P(),()=>void Be.delete(o)),resolveColor:We}}var Xo;function Eo(){return typeof window>"u"?null:(Xo===void 0&&(Xo=Ui()),Xo)}var Ea={after:120,apart:50},Xr=0,Wi=0;function qr(e,t){let n=()=>{let i=Math.max(Xr,Wi+Ea.after)-performance.now();if(i>0)return e(window.setTimeout(n,i));Xr=performance.now()+Ea.apart,e(0),t()};e(window.setTimeout(n,Ea.after))}var $i=`
${Vo}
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
`;function Vr(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=$i,document.head.appendChild(e)}var Yr=120,Kr=.6,it={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},_i=.92,bn={alpha:.08,darkAlpha:.79,width:.3},_l={tint:it.tint,blur:it.blur,optics:{borderColor:"#000000",borderAlpha:bn.alpha,borderWidth:bn.width,frostMix:it.frostMix,frostEdge:it.frostEdge,saturation:it.saturation,bendDepth:it.bendDepth,bendCurve:it.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:bn.darkAlpha}}},Yo=16,Xi=1,Sa=28,qi=56,Fe=Ur,Ta=":is([role=option],[role=menuitem],[data-glass-item])",jr=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Vi=":is([role=listbox],[role=menu],[data-glass-list])",Jr=.07,ns=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],Yi={omega:28,zeta:1},Ki={omega:16,zeta:1},ji=.3,Qr=1.08,Ji=1.04,Qi=.08,Zi=6,el=.16,Zr=.7,La={lift:.55,bloom:7,alpha:.65},Ra={duration:.4,gap:.01,blur:10},Ko=1.06,tl=2,es=(e,t)=>e*(window.devicePixelRatio||1)>=tl?`blur(${e.toFixed(t)}px)`:"";function nl(e,t,n,i,s){let r=Math.min(e.r,e.hx,e.hy),u=c=>{let f=Math.abs(t*c)+i*c,b=Math.abs(n*c)+s*c;if(f>e.hx+.5||b>e.hy+.5)return!1;let y=f-(e.hx-r),E=b-(e.hy-r);return y<=0||E<=0||y*y+E*E<=(r+.5)*(r+.5)};if(u(1))return 1;let h=.2,g=1;for(let c=0;c<12;c++){let f=(h+g)/2;u(f)?h=f:g=f}return h}var os=`
${Vo}
${[...ns,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Ra.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Ra.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Ra.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,ts=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function as(e,t,n){let i,s=()=>zr(i)==="quick",r=t==="morph",u=t==="grow",h=n==="bottom"?-1:1,g=null,c=null,f=null,b=null,y=null,E=null,R={x:0,v:0},W={x:0,v:0},C={x:0,v:0},O={x:0,v:0},M={x:0,v:0},K=0,pe={x:0,v:0},L=0,se=!1,$={x:0,v:0},X={x:0,v:0},U={x:0,v:0},B={x:1,v:0},d={x:0,v:0},x={x:0,v:0},H={x:0,y:0},I=0,q=!1,ne=!1,ee="",xe=w=>{ee!==w&&(ee=w,c&&(w?c.dataset.glassLabel=w:delete c.dataset.glassLabel))},Z=0,V=(w,k)=>1-De(2,2.4,w/Math.max(k,1)),Ke=()=>{let w=r?qo:Pn,k=r?Ir:vo;if(Z<=0)return w;if(Z>=1)return k;let A={...w};for(let D of Object.keys(A))A[D]=me(w[D],k[D],Z);return A},gt=0,_e=!1,Ge=!1,le=!1,ve=!1,Te=0,Ae=!0,Ee=!1,lt=!1,ct=!1,ye=!1,Rt=!1,Xe=[],tn=0,Ue=null,wt=!1,Yt=!1,N=1,xn=[1,1,1],Mt=[1,1,1],Pt=Kr,je=it.tint,Ht=[1,1,1],kt=!0,Nt=24,ht=()=>!!f&&f.hasAttribute("data-open")&&!f.hasAttribute("data-ending-style"),Kt=()=>b?.getAnimations().forEach(w=>w.finish()),ut=0,We=0,Le=-1,Ne=-1,et=(w,k,A,D)=>{if(!f)return!1;if(u){let Re=A?w:De(Ye.contentFrom,Math.max(Ye.contentTo,Ye.contentFrom+.01),te(R.x));We=!A&&!w?Math.min(Re,Math.max(0,We-k/Math.max(Ye.closeFade,.01))):Re,ut=We>0?99:0}else if(r){let Re=A?w:De(0,Math.max(de.contentFade,.01),te(M.x));We=!A&&!w&&de.closeSoft>.5?Math.min(Re,Math.max(0,We-k/Math.max(de.closeFade,.01))):Re,ut=We>0?99:0}else D!==void 0?(ut=D,We=Math.max(0,We-k/Jr)):A?(ut=w?99:0,We=w):w?(We=1,R.x>Fe.itemsAt&&(ut=Math.min(ut+k,99))):(We=Math.max(0,We-k/Jr),We||(ut=0));let J=f.style,he=(Re,fe)=>{J.getPropertyValue(Re)!==fe&&J.setProperty(Re,fe)},Y=f.querySelectorAll(Ta),Me=Y.length;if(ut===0)Le=-1;else if(Le<0||Me!==Ne){Le=0,Ne=Me;for(let Re of Y)Le=Math.max(Le,parseFloat(Re.style.getPropertyValue("--glass-i")||getComputedStyle(Re).getPropertyValue("--glass-i"))||0)}let Qe=Math.max(Fe.itemsFade,.01);he("--glass-items",(Le<0?ut:Math.min(ut,Math.max(Le,Me)*Fe.itemsGap+Qe)).toFixed(3)),he("--glass-out",We.toFixed(3)),he("--glass-gap",String(Fe.itemsGap)),he("--glass-fade",String(Qe));let be=!r&&!u&&(!!w||D!==void 0)&&ut<Me*Fe.itemsGap+Fe.itemsFade;return be!=="glassArriving"in f.dataset&&(be?f.dataset.glassArriving="":delete f.dataset.glassArriving),r||u?!1:w?be:We>0},ln=new WeakMap,Je=(w,k,A)=>{let D=ln.get(w);D||ln.set(w,D={}),D[k]!==A&&(D[k]=A,w.style.setProperty(k,A))},cn=null,Fn=()=>cn?.isConnected&&f?.contains(cn)?cn:cn=f?.querySelector(Vi)??null,Zn=()=>{let w=f?.getBoundingClientRect();return w&&w.width>2&&w.height>2?w:null},Wt=!1,eo=()=>{if(!r||!c||de.closeSoft>.5)return;let w=Zn(),k=c.getBoundingClientRect(),A=w?w.top+w.height/2-(k.top+k.height/2):0;C.x=0,C.v=(A<-4?1:-1)*de.kick*de.closeKick/Math.max(de.weight,.1),Wt=C.v!==0},Pe=()=>{y&&(y.dirty=!0),E&&(E.dirty=!0),g?.wake()},nn=(w,k,A=1,D=!1,J=!D&&!ht())=>{if(!c||u&&D)return;u&&(J=!1);let he=c.getBoundingClientRect();d.x<.08&&(x.x=x.v=0);let Y=D?1/0:.5;H.x=w===void 0?0:te(w-(he.left+he.width/2),-he.width*Y,he.width*Y),H.y=k===void 0?0:te(k-(he.top+he.height/2),-he.height*Y,he.height*Y),Z=V(c.offsetWidth,c.offsetHeight);let Me=Ke();gt=Math.min(Math.max(d.x,0)+A*(D?Me.select:1),Me.stack),q=J,ne=D,I=Me.hold},Tn=w=>{let k=q&&ht(),A=Ke(),D=k?R.x<A.coverUntil:Ge||y?.held===!0||I>0;I=Math.max(0,I-w);let J=st(d,D?gt:0,{omega:D?A.riseSpeed:k?A.coverFadeSpeed:A.fadeSpeed,zeta:1},w),he=st(x,D||d.x>.004?1:0,{omega:A.spreadSpeed,zeta:1},w);return I>0||J||he&&d.x>.004},to=()=>1+2*Zi/Math.max(c?.offsetWidth??1,1),To=(w,k)=>{if(!c)return!1;let A=!ht()&&R.x<.004;if(k)return $.x=X.x=U.x=$.v=X.v=U.v=B.v=0,B.x=1,d.x=d.v=x.x=x.v=I=0,y&&(y.grow=1),Te=0,Ae=A,xe(""),!1;A&&!Ae&&(r&&de.closeSoft>.5||(Te=el),r&&de.closeSoft<=.5&&d.x<Zr&&nn(void 0,void 0,Zr-Math.max(d.x,0),!1,!1),r&&xe("in")),A||xe(""),Ae=A;let D=Te>0;Te=Math.max(0,Te-w);let J=(_e||D)&&A?1:0;y&&(y.pull=A);let he=(Ge||y?.held===!0)&&A,Y=he?Math.min(Qr,to()):J?Math.min(Ji,to()):1,Me=st($,he?1:0,yo.press,w),Qe=st(X,J,yo.hoverX,w),be=st(U,J,yo.hoverY,w),Re=st(B,Y,yo.press,w);y&&(y.grow=B.x);let fe=Tn(w);return Me||Qe||be||Re||fe||D},Bt=()=>({frost:je,blur:it.blur,bendCurve:it.bendCurve,bendDepth:it.bendDepth,borderAlpha:kt?bn.alpha:bn.darkAlpha,borderWidth:bn.width,color:Ht,saturation:it.saturation,borderShade:kt?0:1}),Lo=()=>{if(!c)return null;let w=c.getBoundingClientRect(),k=Math.max(.5,Number(B.x.toFixed(4))),A={x:y?.pulled?.sx??1,y:y?.pulled?.sy??1},D=k===1&&A.x===1&&A.y===1?w:new DOMRect(w.left+(w.width-c.offsetWidth)/2,w.top+(w.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(D.width<2||D.height<2)return null;Z=V(D.width,D.height);let J=me(1,Math.min(Qr,to()),te($.x,-.12,1.15)),he=D.height*Qi,Y=Zn(),Me=te(W.x,0,1.1),Qe=Math.round(C.x*128)/128,be=r?0:Qe;Y&&(N=Y.top<D.top?-1:1);let Re=Y?Me*De(0,.6,te(R.x)):0,fe={cx:D.left+D.width/2,cy:D.top+D.height/2+N*(Fe.triggerSag*Re-Fe.triggerJolt*be)+(r?h*de.throw*Qe:0),hx:(D.width/2*J+he*X.x)*A.x-1.5*Re+3.2*be,hy:(D.height/2*J+he*U.x)*A.y+Re-2*be},Be,tt=0;if(lt=!1,Y&&!r&&!u){let a=te(R.x,-.04,1.08),m=te(a),p=N<0?D.top:D.bottom,S=N<0?Y.bottom:Y.top,v=N<0?Y.top:Y.bottom,l=N*Fe.panelJolt*be*De(0,.35,m),z=me(p-N*6,S-N*Fe.neckPull*Me,De(0,ji,m))+l,_=me(p-N,v,a)+l*.5,j=me(D.width*.3,Y.width/2,a)*(1-.012*be),ie=Math.max(Math.abs(_-z)/2,.5);tt=De(0,48,N*(_-p));let ce=1-De(2,2.4,D.width/D.height),T=Math.max(me(Fe.neckSoftness,Fe.smallNeckSoftness,ce)*Me*De(0,90,N*(_-p)),.05);lt=T>2*Math.max(N*(z-(fe.cy+N*fe.hy)),0),Be={x:me(fe.cx,Y.left+Y.width/2,m)-fe.cx,y:(z+_)/2-fe.cy,hx:j,hy:ie,r:Math.min(me(Nt,Nt*1.8,Me),j,ie),k:T,neck:{x:0,w:Math.max(D.width*me(.2,.6,te(Me)),ce*D.height*me(Fe.smallNeck,Fe.smallNeckWide,te(Me)))},fade:{amount:te(Fe.smallEdgeFade)*ce,reach:Fe.smallEdgeReach},material:Bt()}}let ft;if(Y&&r&&f){let a=Math.abs(Y.height-D.height)>=Math.abs(Y.width-D.width),m=R.x,p=O.x,S=te(1-de.pinch*(m-p),.5,1.3),v=Math.max(me(me(Math.min(fe.hx,fe.hy),fe.hx,te(de.seed)),Y.width/2,a?p:m)*(a?S:1),1),l=Math.max(me(fe.hy,Y.height/2,a?m:p)*(a?1:S),1),z=me(fe.cx,Y.left+Y.width/2,a?p:m),_=me(fe.cy,Y.top+Y.height/2,a?m:p)-h*de.drop*(te(m)-Math.min(pe.x,te(m))),j=Math.min(me(Math.min(v,l),Nt,De(Math.min(de.cornersFrom,.99),1,te(M.x))),v,l),ie=Fn();tt=De(0,48,2*Math.max(v-fe.hx,l-fe.hy)),Be={x:z-fe.cx,y:_-fe.cy,hx:v,hy:l,r:j,k:de.gooey>.5?Math.max(de.softness,.05):.05,material:Bt()};let ce=v/(Y.width/2),T=l/(Y.height/2),re=Math.sqrt(ce*T);ft={cx:z,cy:_,hx:v,hy:l,r:j,zoomX:me(1,te(re*te(ce/re,1/Ko,Ko),.1,1.5),te(de.zoom)),zoomY:me(1,te(re*te(T/re,1/Ko,Ko),.1,1.5),te(de.zoom)),list:ie&&{L:Y.left+f.clientLeft+ie.offsetLeft,T:Y.top+f.clientTop+ie.offsetTop,W:ie.offsetWidth,H:ie.offsetHeight}}}let ke;if(Y&&u&&f){let a=R.x,m=Y.top>=D.bottom-.5||Y.bottom<=D.top+.5,p=Y.left>=D.right-.5||Y.right<=D.left+.5,S=Math.abs(Y.left+Y.width/2-fe.cx)/Math.max(Y.width,1),v=Math.abs(Y.top+Y.height/2-fe.cy)/Math.max(Y.height,1),l=m===p?v>=S:m,z=dt=>a>=1?a:dt?1-(1-Math.max(a,0))**Ye.lead:Math.max(a,0)**Ye.follow,_=z(!l),j=z(l),ie=Math.max(me(fe.hx,Y.width/2,_),.5),ce=Math.max(me(fe.hy,Y.height/2,j),.5),T=me(fe.cx,Y.left+Y.width/2,_),re=me(fe.cy,Y.top+Y.height/2,j),we=Math.min(ie,ce),oe=te(a),ze=me(Math.min(fe.hx,fe.hy),Math.min(Nt,we),oe),at=Math.min(we,Math.max(ze,2*Ye.round*we)),Oe=Math.min(we,me(ze,at,1-De(Ye.roundFrom,Math.max(Ye.roundUntil,Ye.roundFrom+.01),oe))),qe=Fn();tt=De(0,48,2*Math.max(ie-fe.hx,ce-fe.hy)),Be={x:T-fe.cx,y:re-fe.cy,hx:ie,hy:ce,r:Oe,k:.05,material:Bt()},ke={cx:T,cy:re,hx:ie,hy:ce,r:Oe,list:qe&&{L:Y.left+f.clientLeft+qe.offsetLeft,T:Y.top+f.clientTop+qe.offsetTop,W:qe.offsetWidth,H:qe.offsetHeight}}}let F=te(R.x),ue=Y?u?De(Ye.frostFrom,Math.max(Ye.frostTo,Ye.frostFrom+.01),F):r?De(de.frostFrom,Math.max(de.frostTo,de.frostFrom+.01),te(M.x)):(1-De(0,.35,te(Me)))*De(.35,.8,F):0,ge={y:fe.cy-(D.top+D.height/2),sx:1+(3.2*be-1.5*Re)/(D.width/2),sy:1+(Re-2*be)/(D.height/2)},Ie=Y?.75*N*Fe.panelJolt*be*De(0,.35,te(R.x)):0,mt=Ke(),P=q&&Be&&mt.cover>0?De(0,1,F):0,ae=te(x.x),Q=r&&ne&&de.closeSoft>.5&&!ht(),He=Q?1-De(0,1,F):0,Et=D.height*k*(ne?mt.selectReach+mt.selectSpread*ae:mt.reach+mt.spread*ae),It=d.x>.004?{x:me(me(H.x,0,He),Be?.x??0,P),y:me(me(H.y-ge.y,0,He),Be?.y??0,P),r:me(me(Et,Math.min(Et,D.height*k*de.closeGlowReach),He),Math.max(Et,2*mt.cover*Math.hypot(Be?.hx??0,Be?.hy??0)),P),amount:Math.max(0,d.x)*mt.amount*(ne&&!Q?De(Math.min(mt.selectLeave,.99),1,F):1),blob:q||ne?1:0,spill:mt.halo}:void 0,$e={hostLeft:c.clientLeft,hostTop:c.clientTop,left:f?.clientLeft??0,top:f?.clientTop??0},Ft=!!ft&&wt&&(F>=.004||ht()),_t=window.devicePixelRatio||1,Ot=a=>Math.round(a*_t)/_t,yn={left:Ot(D.left),top:Ot(D.top),right:Ot(D.right),bottom:Ot(D.bottom)},o=!!ke&&ue>=.999&&F>=Ye.labelTo;return{a:D,c:Y,sc:k,stretch:A,seam:yn,body:fe,blob:Be,t:F,card:ue,out:tt,sway:ge,ride:Ie,lit:It,edge:$e,morph:ft,grow:ke,onPanel:Ft,parted:u?o:r?!!Be&&ue>=.999:ue>0&&!lt}},no=null,On=!1,Ro=()=>(On||(On=!0,no=Lo(),queueMicrotask(()=>On=!1)),no),ko=w=>{let k=(F,ue,ge,Ie)=>{F&&(ge===Ie?F.style.removeProperty(ue):F.style.getPropertyValue(ue)!==ge&&F.style.setProperty(ue,ge))},A=Fn();if(k(c,"--glass-sway-y",`${w.sway.y.toFixed(2)}px`,"0.00px"),k(c,"--glass-sway-sx",w.sway.sx.toFixed(4),"1.0000"),k(c,"--glass-sway-sy",w.sway.sy.toFixed(4),"1.0000"),u){let F=w.grow?De(Ye.labelFrom,Math.max(Ye.labelTo,Ye.labelFrom+.01),w.t):0;c&&F>0!="glassMorphing"in c.dataset&&(F>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),k(c,"--glass-label",(1-F).toFixed(3),"1.000"),k(c,"--glass-label-blur",`${(Ye.labelBlur*F).toFixed(2)}px`,"0.00px");let ue=w.grow,ge=ue?.list,Ie=ue&&ge?[ue.cy-ue.hy-ge.T,ge.L+ge.W-(ue.cx+ue.hx),ge.T+ge.H-(ue.cy+ue.hy),ue.cx-ue.hx-ge.L]:null,mt=!!ue&&!!Ie&&We>0&&Ie.some(ae=>ae>.5);k(A,"--glass-clip",mt?`inset(${Ie.map(ae=>`${ae.toFixed(1)}px`).join(" ")} round ${ue.r.toFixed(1)}px)`:"","");let P=We>0&&We<1?Ye.contentBlur*(1-We):0;k(A,"--glass-soft",es(P,1),"");return}if(!r)return k(A,"--glass-ride-y",`${w.ride.toFixed(2)}px`,"0.00px");let D=De(0,de.labelOut,w.t);c&&D>0!="glassMorphing"in c.dataset&&(D>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),k(c,"--glass-label",(1-D).toFixed(3),"1.000"),k(c,"--glass-label-blur",`${(de.labelBlur*D).toFixed(2)}px`,"0.00px");let J=w.morph,he=J?.list,Y=(F,ue)=>{if(!w.lit)return"";let ge=Math.hypot(F-w.lit.x,ue-w.lit.y)/Math.max(w.lit.r,1),Ie=w.lit.amount*Math.exp(-ge*ge);return Ie<.02?"":`brightness(${(1+Ie*La.lift).toFixed(3)}) drop-shadow(0 0 ${(La.bloom*Math.min(Ie,1)).toFixed(1)}px rgb(255 255 255 / ${(La.alpha*Math.min(Ie/2,1)).toFixed(3)}))`};if(k(c,"--glass-lit",Y(0,0),""),k(A,"--glass-list-lit",J&&w.lit?.blob?Y(J.cx-w.body.cx,J.cy-w.body.cy):"",""),!J||!he||!w.c||Math.abs(R.x-1)<.001&&Math.abs(O.x-1)<.001&&M.x>.999&&pe.x>.9995){for(let F of ns)k(A,F,"","");return}let Me=nl(J,(he.L+he.W/2-(w.c.left+w.c.width/2))*J.zoomX,(he.T+he.H/2-(w.c.top+w.c.height/2))*J.zoomY,he.W/2*J.zoomX,he.H/2*J.zoomY),Qe=J.zoomX*Me,be=J.zoomY*Me,Re=he.L+he.W/2,fe=he.T+he.H/2,Be=J.cx+(Re-(w.c.left+w.c.width/2))*Qe,tt=J.cy+(fe-(w.c.top+w.c.height/2))*be,ft=[he.H/2+(J.cy-J.hy-tt)/be,he.W/2-(J.cx+J.hx-Be)/Qe,he.H/2-(J.cy+J.hy-tt)/be,he.W/2+(J.cx-J.hx-Be)/Qe],ke=de.contentBlur*(1-De(0,1,te(M.x)));k(A,"--glass-ride-x",`${(Be-Re).toFixed(2)}px`,""),k(A,"--glass-ride-y",`${(tt-fe).toFixed(2)}px`,""),k(A,"--glass-zoom",`${Qe.toFixed(4)} ${be.toFixed(4)}`,""),k(A,"--glass-clip",`inset(${ft.map(F=>`${F.toFixed(1)}px`).join(" ")} round ${(J.r/Qe).toFixed(1)}px / ${(J.r/be).toFixed(1)}px)`,""),k(A,"--glass-soft",es(ke,2),"")},Dn=(w,k,A,D,J=0)=>{let he=k.a.height*k.sc/Yr;return{width:w.W,height:w.H,unit:he,cx:k.body.cx-w.L,cy:k.body.cy-w.T,hx:k.body.hx,hy:k.body.hy,radius:999,bodyX:0,blob:k.blob,bevel:Yr*.42,shadow:.12*me(.55,1,k.t),shadowSoftness:34*me(.6,1,k.t),shadowOffset:22*me(.5,1,k.t),strength:1-J,tune:{bendCurve:me(1.6,it.bendCurve,J),bendDepth:me(1,it.bendDepth,J),saturation:me(1,it.saturation,J),frostEdge:it.frostEdge,fresnel:1-J},color:J>0?Wr(Mt,Ht,J):Mt,border:J>0?kt?[0,0,0]:[1,1,1]:void 0,borderAlpha:J>0?J*(kt?bn.alpha:bn.darkAlpha):void 0,borderWidth:J>0?bn.width:void 0,surface:xn,edgeClear:.2,cursorLight:J<.5,glow:k.lit&&(k.blob&&!k.parted&&k.lit.blob?{...k.lit,halo:{around:"blob",amount:k.out*k.lit.spill}}:k.lit),refraction:{paint:Y=>{let Me=$r(xn),Qe=Me!==A.fill;A.fill=Me,Y.fillStyle=Me,Y.fillRect(0,0,w.W,w.H);let be=Y.canvas,Re=`${be.width}:${be.height}:${w.L}:${w.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,fe=performance.now();A.ctx||(A.ctx=A.canvas.getContext("2d"));let Be={left:w.L,top:w.T,right:w.L+w.W,bottom:w.T+w.H},tt=A.rigid&&A.size===`${be.width}:${be.height}`&&Math.abs(w.L-A.left+scrollX-A.sx)<.05&&Math.abs(w.T-A.top+scrollY-A.sy)<.05&&!A.pinned.some(ue=>{let ge=ue.getBoundingClientRect();return ge.width>0&&ge.height>0&&ge.right>Be.left&&ge.left<Be.right&&ge.bottom>Be.top&&ge.top<Be.bottom}),ft=fe-A.at>120,ke=tt&&A.scrolled;A.scrolled=!1;let F=!!A.ctx&&(A.stale||Re!==A.key&&!tt||!Ee&&ft&&!ke);if(clearTimeout(A.timer),A.timer=0,ke&&ft&&!F&&!Ee&&qr(ue=>A.timer=ue,()=>{A.stale=!0,y&&(y.repaint=!0),E&&(E.repaint=!0),g?.wake()}),A.ctx&&F){A.stale=!1,A.key=Re,A.at=fe,A.size=`${be.width}:${be.height}`,A.left=w.L,A.top=w.T,A.sx=scrollX,A.sy=scrollY,(A.canvas.width!==be.width||A.canvas.height!==be.height)&&(A.canvas.width=be.width,A.canvas.height=be.height),A.ctx.setTransform(1,0,0,1,0,0),A.ctx.clearRect(0,0,be.width,be.height),A.ctx.setTransform(Y.getTransform());let ue={pinned:[],touched:!1,loose:!1};Ma(A.ctx,document.body,{origin:{left:w.L,top:w.T},region:Be,skip:ge=>ge===c||ge===f||ge.hasAttribute("data-glass-skip"),onStale:()=>{A.stale=!0,D()},found:ue}),A.pinned=ue.pinned,A.rigid=!ue.loose&&!ue.touched}return Y.save(),Y.setTransform(1,0,0,1,0,0),Y.drawImage(A.canvas,0,0),Y.restore(),F||Qe},refract:44,magnify:0,dispersion:me(.12,0,J),blurCenter:.35,blurEdge:2.2,frost:me(Pt,je,J),blur:it.blur*J,blurMix:it.frostMix},screenX:k.body.cx,screenY:k.body.cy}},Ln=(w,k)=>({height:k,paint:(A,D)=>{Gr(A,document.body,{left:w.L,top:w.T,width:w.W,height:w.H},D,{skip:J=>J===c||J===f||J.hasAttribute("data-glass-skip"),onStale:Pe})}}),oo=(w,k)=>w.grow&&w.blob?{cx:w.grow.cx-k.L,cy:w.grow.cy-k.T,hx:w.grow.hx,hy:w.grow.hy,radius:w.grow.r,blob:void 0,glow:w.lit&&{...w.lit,x:w.lit.x-w.blob.x,y:w.lit.y-w.blob.y,halo:void 0},screenX:w.grow.cx,screenY:w.grow.cy}:null,Co=()=>{if(!c||!g)return;let w=g.resolveColor(_r(c.parentElement));xn=[w[0],w[1],w[2]];let k=.2126*w[0]+.7152*w[1]+.0722*w[2]>.5;if(Mt=k?[1,1,1]:[0,0,0],Pt=Kr,je=k?it.tint:it.darkTint,Ht=k?[1,1,1]:it.dark,"glassFill"in c.dataset){let D="glassReady"in c.dataset;D&&delete c.dataset.glassReady;let J=g.resolveColor(getComputedStyle(c).backgroundColor);D&&(c.dataset.glassReady=""),J[3]>.02&&(Mt=[J[0],J[1],J[2]],Pt=1,je=_i,Ht=Mt,k=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2]>.5)}kt=k;let A=k?"light":"dark";if(c.dataset.glassTone!==A&&(c.dataset.glassTone=A),f){f.dataset.glassTone!==A&&(f.dataset.glassTone=A),Nt=parseFloat(getComputedStyle(f).borderTopLeftRadius)||24;let D=`${c.offsetWidth}px`;e&&f.style.width!==D&&(f.style.width=D)}},wn=w=>{let k=w?.parentElement,A=w?.getContext("2d");if(g=Eo(),!w||!k||!A||!g)return()=>{};let D=g;c=k,k.dataset.glassAnchor="",i&&(k.dataset.glassTempo=i);let J=ts(),he=[J],Y=(P,ae)=>{let Q=ht()?1:0,He=!!Zn();if(ae)return R.x=O.x=M.x=pe.x=Q,R.v=O.v=M.v=pe.v=W.x=W.v=C.x=C.v=0,Wt=!1,et(Q,P,!0),Xe=[],Ue=null,Q||Kt(),Ee=!1;if(Q&&R.x===0&&!ye){!Ge&&!I&&d.x<.08&&nn(void 0,void 0,1,!1,!0);for(let a of[...he,vn])a&&(a.stale=!0);Xe=[],tn=0}if(u){if(ye=!!Q,Q&&!He)return Ee=!0;let a=Q?{omega:2*Math.PI/Math.max(s()?Mo.menu.open:Ye.open,.05),zeta:1-te(Ye.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(s()?Mo.menu.close:Ye.close,.05),zeta:1-te(Ye.closeBounce,0,.95)};return Ee=st(R,Q,a,P),et(Q,P,!1),!Q&&R.x<=.012&&Math.abs(R.v)<=.15?(R.x=R.v=0,se||(se=!0,et(0,P,!0),Kt(),Pe()),Ee=!1):se=!1,Ee}if(s()){let a=r?Mo.morph:Mo.stretch;P*=Q?a.open:a.close}if(Q)L=0,Wt=!1;else if(r&&Ue===null&&R.x>.004&&L<de.closeDelay)return L+=P,Ee=!0;let Et=r&&de.closeSoft>.5;if(!Q&&Ue===null&&Xe.length>1&&R.x>.004&&!Et){let a=(f?.querySelectorAll(Ta).length??0)*Fe.itemsGap+Fe.itemsFade,m=Xe.length-1,p=S=>r?Math.abs(S.open-1)<.012&&Math.abs(S.cross-1)<.012&&S.calm>.95&&Math.abs(S.rc)<.01&&S.drop>.995:S.open>=.995&&S.bridge<=.02&&S.reveal>=a;for(;m>0&&p(Xe[m]);)m--;Ue=Xe[Math.min(m+1,Xe.length-1)].t}if(Q&&Ue!==null){let a=Ue;Xe=Xe.filter(m=>m.t<=a),tn=a,Ue=null,R.v=O.v=M.v=W.v=C.v=0,ye=R.x>.02}if(Ue!==null){if(Ue-=P*(r?de.closePace:Fe.closeSpeed/Math.max(Fe.openSpeed,.1)),Ue<=0)return Ue=null,Xe=[],R.x=R.v=O.x=O.v=M.x=M.v=pe.x=pe.v=W.x=W.v=C.x=C.v=0,ye=Rt=ct=!1,et(0,P,!0),eo(),Kt(),Pe(),Ee=Wt;let a=Xe.length-2;for(;a>0&&Xe[a].t>Ue;)a--;let m=Xe[a],p=Xe[a+1],S=te((Ue-m.t)/Math.max(p.t-m.t,1e-4));return R.x=me(m.open,p.open,S),W.x=me(m.bridge,p.bridge,S),C.x=me(m.rc,p.rc,S),O.x=me(m.cross,p.cross,S),M.x=me(m.calm,p.calm,S),pe.x=me(m.drop,p.drop,S),pe.v=0,R.v=O.v=M.v=W.v=C.v=0,Rt=m.snapped,ct=lt,et(0,P,!1,me(m.reveal,p.reveal,S)),Ee=!0}if(r){let a={omega:Et?de.closeSpeed:de.openSpeed*1.5,zeta:1},m=Math.max(de.weight,.1);Q&&!ye&&(ye=!0,R.x>.02?K=Math.max(de.openDelay,de.dropDelay):(K=0,C.v+=de.kick/m)),Q||(ye=!1);let p=Q===1&&K<de.openDelay;Q&&(K+=P);let S=p||st(R,Q,Q?{omega:de.openSpeed,zeta:de.openDamping}:a,P),v=p||st(O,Q,Q?{omega:de.crossSpeed,zeta:de.crossDamping}:a,P),l=p||st(M,Q,Q?{omega:de.calmSpeed,zeta:1}:a,P),z=Q===1&&K>=de.dropDelay,_=Q===1&&!z||st(pe,z?1:Q,Q?{omega:de.dropSpeed,zeta:Math.min(de.dropDamping,1)}:a,P),j=st(C,0,Q||Wt?{omega:de.swingSpeed/Math.sqrt(m),zeta:Math.min(de.swingDamping,.999)}:a,P);return j&&Math.abs(C.x)<.006&&Math.abs(C.v)<.02&&(C.x=C.v=0,j=!1),et(Q,P,!1),!Q&&Math.max(R.x,O.x,M.x)<.004?((R.x||O.x||M.x)&&(eo(),j=Wt),R.x=R.v=O.x=O.v=M.x=M.v=pe.x=pe.v=0,j||(C.x=C.v=0,Wt=!1),(Wt||!se)&&(Kt(),Pe()),se=!Wt,Ee=Wt):(se=!1,Ee=S||v||l||j||_,Q&&Ee&&Xe.length<1500&&(tn+=P,Xe.push({t:tn,open:R.x,bridge:0,rc:C.x,reveal:ut,snapped:!1,cross:O.x,calm:M.x,drop:pe.x})),Ee)}let It=Math.max(Fe.weight,.1),$e=Fe.kick/It,Ft=st(R,Q,Q?{omega:Fe.openSpeed,zeta:Fe.openDamping}:{omega:Fe.closeSpeed,zeta:.7},P),_t=He&&(Q?R.x<Fe.detachAt:!0),Ot=st(W,_t?1:0,_t||!Q?Yi:Rt?Ki:{omega:Fe.snapSpeed,zeta:1},P);Q&&!ye&&R.x>.02&&(ye=!0,C.v+=$e*.5),Q||(ye=Rt=!1),ct&&!lt&&Q&&!Rt&&(Rt=!0,C.v+=$e),!ct&&lt&&!Q&&(C.v+=$e*.5),ct=lt;let yn=st(C,0,{omega:Fe.recoilSpeed/Math.sqrt(It),zeta:Math.min(Fe.recoilDamping,.999)},P);yn&&Math.abs(C.x)<.006&&Math.abs(C.v)<.02&&(C.x=C.v=0,yn=!1);let o=et(Q,P,!1);return!Q&&R.x<.004&&Kt(),Ee=Ft||Ot||yn||o,Q&&Ee&&Xe.length<1500&&(tn+=P,Xe.push({t:tn,open:R.x,bridge:W.x,rc:C.x,reveal:ut,snapped:Rt,cross:0,calm:0,drop:0})),Ee},Me={canvas:w,ctx:A,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(P,ae)=>{let Q=ht(),He=ae||Q!==ve&&le;ve=Q;let Et=Y(P,He);return To(P,He)||Et},lens:P=>{P&&Co();let ae=Ro();if(!ae||(ko(ae),ae.onPanel||ae.grow&&ae.parted&&wt))return null;let{a:Q}=ae,He=r?Math.ceil(Math.abs(de.throw)*de.kick/(Math.sqrt(Math.max(de.weight,.1))*Math.max(de.swingSpeed,1))):0,Et=Math.ceil(Math.max(0,ae.stretch.x-1)*Q.width*.5),It=Math.ceil(Math.max(0,ae.stretch.y-1)*Q.height*.5),$e={L:Math.floor(Q.left-Yo-Et),T:Math.floor(Q.top-Yo-He-It),W:Math.ceil(Q.width+2*(Yo+Et))+1,H:Math.ceil(Q.height*1.8+2*(Yo+It)+He)+1},Ft=ae.sc*ae.stretch.x,_t=ae.sc*ae.stretch.y;Je(w,"transform-origin",`${Q.left+Q.width/2-$e.L}px ${Q.top+Q.height/2-$e.T}px`),Je(w,"scale",Ft===1&&_t===1?"":Ft===_t?(1/Ft).toFixed(6):`${(1/Ft).toFixed(6)} ${(1/_t).toFixed(6)}`);let Ot=Xi;return Je(w,"clip-path",ae.c&&wt&&!ae.parted?`inset(${ae.seam.top-$e.T-Ot}px ${$e.L+$e.W-ae.seam.right-Ot}px ${$e.T+$e.H-ae.seam.bottom-Ot}px ${ae.seam.left-$e.L-Ot}px)`:""),{...Dn($e,ae,J,Pe,ae.grow?ae.card:0),reflection:Ln($e,Q.height),blob:ae.parted?void 0:ae.blob,...oo(ae,$e),left:$e.L-Q.left-ae.edge.hostLeft,top:$e.T-Q.top-ae.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,k.dataset.glassReady="")},lost:()=>{Yt=!1,delete k.dataset.glassReady,Me.grow=1,delete k.dataset.glassMorphing,f&&(f.dataset.glassOff=""),Kt()}};y=Me;let Qe=()=>k.matches(":disabled, [aria-disabled='true']"),be=P=>{Qe()||P.button>0||Bn.has(P)||(Ge=!0,nn(P.clientX,P.clientY),Pe())},Re=()=>{Ge=!1,Pe()},fe=null,Be=P=>{if(Bn.has(P)||P.button!==0||P.pointerType==="touch"||!(P.target instanceof Element))return;let ae=P.target.closest("[aria-haspopup]");!ae||!k.contains(ae)||ae.matches(":disabled, [data-disabled], [aria-disabled='true']")||ae.getAttribute("aria-expanded")==="true"||ht()||(P.stopPropagation(),fe={id:P.pointerId,control:ae},be(P))},tt=P=>{let ae=fe;if(!ae||P.pointerId!==ae.id||(fe=null,Ge=!1,Pe(),P.type!=="pointerup"||!(P.target instanceof Node)||!ae.control.contains(P.target)))return;let Q=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:P.pointerId,pointerType:P.pointerType,isPrimary:P.isPrimary,button:0,buttons:1,pressure:.5,width:P.width,height:P.height,clientX:P.clientX,clientY:P.clientY,screenX:P.screenX,screenY:P.screenY,ctrlKey:P.ctrlKey,shiftKey:P.shiftKey,altKey:P.altKey,metaKey:P.metaKey});Bn.add(Q),ae.control.dispatchEvent(Q),Pe()},ft=P=>{P.pointerType!=="mouse"||Qe()||(_e=!0,Pe())},ke=()=>{Ge=_e=!1,Pe()},F=()=>{le=!0},ue=()=>{le=!1};addEventListener("keydown",F,{capture:!0}),addEventListener("pointerdown",ue,{capture:!0}),k.addEventListener("pointerdown",Be,{capture:!0}),addEventListener("pointerup",tt,{capture:!0}),addEventListener("pointercancel",tt,{capture:!0}),k.addEventListener("pointerdown",be),k.addEventListener("pointerup",Re),k.addEventListener("pointercancel",Re),k.addEventListener("pointerenter",ft),k.addEventListener("pointerleave",ke);let ge=new IntersectionObserver(([P])=>{Me.visible=P.isIntersecting,Pe()});ge.observe(k);let Ie=new ResizeObserver(Pe);Ie.observe(k);let mt=P=>{if(!(P.target instanceof Element))for(let ae of[...he,vn])ae&&(ae.scrolled=!0);y&&(y.repaint=!0),E&&(E.repaint=!0),D.wake()};return addEventListener("scroll",mt,{passive:!0,capture:!0}),D.add(Me),()=>{removeEventListener("keydown",F,{capture:!0}),removeEventListener("pointerdown",ue,{capture:!0}),k.removeEventListener("pointerdown",Be,{capture:!0}),removeEventListener("pointerup",tt,{capture:!0}),removeEventListener("pointercancel",tt,{capture:!0}),k.removeEventListener("pointerdown",be),k.removeEventListener("pointerup",Re),k.removeEventListener("pointercancel",Re),k.removeEventListener("pointerenter",ft),k.removeEventListener("pointerleave",ke);for(let P of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])k.style.removeProperty(P);delete k.dataset.glassAnchor,delete k.dataset.glassMorphing,xe(""),Ge=_e=!1,D.remove(Me),A.clearRect(0,0,w.width,w.height),ge.disconnect(),Ie.disconnect(),removeEventListener("scroll",mt,{capture:!0});for(let P of he)clearTimeout(P.timer);delete k.dataset.glassReady,delete k.dataset.glassTone,y=null,c=null}},vn=null;return{setTrigger:wn,setPanel:(w,k,A)=>{let D=w?.parentElement,J=w?.getContext("2d");if(!w||!D||!J)return()=>{};let he=Eo();if(!he)return D.dataset.glassOff="",()=>{};g=he,f=D,b=k;let Y=vn=ts(),Me={canvas:w,ctx:J,dirty:!0,visible:D.hasAttribute("data-open"),choices:u,step:()=>Ee,lens:ke=>{ke&&Co();let F=Ro();if(!F?.c||F.t<.004&&!ht())return wt=!1,null;let{a:ue,c:ge}=F,Ie=Math.floor(Math.min(ue.left,ge.left)-Sa),mt=r?h*de.drop:0,P=Math.floor(Math.min(ue.top,ge.top)-Sa-Math.max(mt,0)),ae={L:Ie,T:P,W:Math.ceil(Math.max(ue.right,ge.right)+Sa-Ie),H:Math.ceil(Math.max(ue.bottom,ge.bottom)+qi+Math.max(-mt,0)-P)},Q=F.seam.left-Ie,He=F.seam.top-P;if(Je(w,"clip-path",F.parted||F.morph?"":`path(evenodd,"M0 0H${ae.W}V${ae.H}H0Z M${Q} ${He}H${F.seam.right-Ie}V${F.seam.bottom-P}H${Q}Z")`),A&&F.blob){let $e=F.body.cx+F.blob.x,Ft=F.body.cy+F.blob.y;Je(A,"inset",`${(Ft-F.blob.hy-ge.top-F.edge.top).toFixed(1)}px ${(ge.right-$e-F.blob.hx-F.edge.left).toFixed(1)}px ${(ge.bottom-Ft-F.blob.hy-F.edge.top).toFixed(1)}px ${($e-F.blob.hx-ge.left-F.edge.left).toFixed(1)}px`),Je(A,"border-radius",`${F.blob.r.toFixed(1)}px`),Je(A,"opacity",F.out.toFixed(3))}let Et=F.parted&&F.blob&&!F.grow?{cx:F.body.cx+F.blob.x-ae.L,cy:F.body.cy+F.blob.y-ae.T,hx:F.blob.hx,hy:F.blob.hy,radius:F.blob.r,blob:void 0,glow:F.lit&&F.lit.blob?{...F.lit,x:F.lit.x-F.blob.x,y:F.lit.y-F.blob.y,halo:{around:"body",amount:F.out*F.lit.spill}}:void 0,screenX:F.body.cx+F.blob.x,screenY:F.body.cy+F.blob.y}:{},It=!F.parted&&!F.morph&&y?y:void 0;return F.grow?{...Dn(ae,F,Y,Pe,F.card),...oo(F,ae),reflection:F.parted?void 0:Ln(ae,ue.height),lightOf:It,left:Ie-ge.left-F.edge.left,top:P-ge.top-F.edge.top}:{...Dn(ae,F,Y,Pe,F.parted?1:F.morph?F.card:0),...Et,lightOf:It,left:Ie-ge.left-F.edge.left,top:P-ge.top-F.edge.top}},drawn:()=>{wt||(wt=!0,y&&(y.dirty=!0))},lost:()=>{D.dataset.glassOff=""}};E=Me;let Qe=ke=>!!ke&&!ke.matches("[data-disabled], [aria-disabled='true']"),be=ke=>{ke.button>0||!(ke.target instanceof Element)||!Qe(ke.target.closest(jr))||(nn(ke.clientX,ke.clientY,1,!0),Pe())},Re=ke=>{if(ke.key!=="Enter"&&ke.key!==" ")return;let F=document.activeElement?.closest(jr)??D.querySelector(`${Ta}[data-highlighted]`);if(!Qe(F)||!D.contains(F))return;let ue=F.getBoundingClientRect();nn(ue.left+ue.width/2,ue.top+ue.height/2,1,!0),Pe()};D.addEventListener("pointerdown",be),D.addEventListener("keydown",Re);let fe=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,Be=new MutationObserver(ke=>{let F=(D.getAttribute("style")??"").replace(fe,"");if(ke.every(ue=>ue.attributeName==="style")){ke.some(ue=>(ue.oldValue??"").replace(fe,"")!==F)&&(y&&(y.repaint=!0),Me.repaint=!0,he.wake());return}ht()&&(Me.visible=!0),Pe()});Be.observe(D,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let tt=new ResizeObserver(Pe);tt.observe(D);let ft=new IntersectionObserver(([ke])=>{Me.visible=ke.isIntersecting,Pe()});return ft.observe(D),he.add(Me),Pe(),()=>{he.remove(Me),D.removeEventListener("pointerdown",be),D.removeEventListener("keydown",Re),J.clearRect(0,0,w.width,w.height),Be.disconnect(),tt.disconnect(),ft.disconnect(),delete D.dataset.glassTone,E=null,clearTimeout(Y.timer),vn=null,wt=!1,f=null,b=null,Pe()}},setTempo:w=>{i=w,c&&(w?c.dataset.glassTempo=w:delete c.dataset.glassTempo)}}}var ol=":is([role=listbox],[role=menu],[data-glass-list])",al=":is([role=option],[role=menuitem],[data-glass-item])",rs="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",ka=new WeakMap;function rl(){if(Vr(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=os,document.head.appendChild(e)}var ss=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function is(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function ls(e,t){if(ka.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(ol)||!Eo())return!1;rl();let n=as(!1,"stretch","top"),i=(C,O)=>{let M=document.createElement(C);return M.setAttribute("aria-hidden","true"),O&&(M.style.cssText=O),M},s=i("canvas",rs);t.dataset.glassHost="",t.insertBefore(s,t.firstChild);let r=n.setTrigger(s),u=i("canvas",rs),h=i("span"),g=i("span");h.dataset.glassHold="",g.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(g),e.prepend(h),e.prepend(u),e.querySelectorAll(al).forEach((C,O)=>C.style.setProperty("--glass-i",String(O)));let c=t.getBoundingClientRect(),f=e.getBoundingClientRect();e.dataset.side=f.top>=c.top?"bottom":"top";let b=n.setPanel(u,h,g);e.dataset.open="";let y=!1,E=()=>{y||(y=!0,R.disconnect(),W.disconnect(),b(),r(),s.remove(),u.remove(),h.remove(),g.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,ka.delete(e))},R=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let C=h.getAnimations(),O=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!C.length){O();return}Promise.all(C.map(M=>M.finished.catch(()=>{}))).then(O)})))});R.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let W=new MutationObserver(()=>{e.isConnected||E()});return W.observe(document.body,{childList:!0,subtree:!0}),ka.set(e,E),!0}var jn=null;function sl(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(ss()){let r=is(e);if(r&&ls(e,r))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let i=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),s=e.getBoundingClientRect();if(i&&!i.contains(e)&&!e.contains(i)&&s.width>0){let r=i.getBoundingClientRect(),u=t/s.width,h=n/s.height,g=Math.min(t,Math.max(40,r.width*u)),c=Math.min(n,Math.max(32,r.height*h)),f=Math.min(t-g,Math.max(0,(r.left-s.left)*u)),b=(r.top-s.top)*h,y=Math.min(parseFloat(getComputedStyle(i).borderTopLeftRadius)||c/2,c/2,40),E=e.style,R=b>n-c,W=0,C=0,O=0;b<0?(W=0,C=n-c,O=b):R?(W=n-c,C=0,O=(r.bottom-s.bottom)*h):(W=b,C=n-c-b),E.setProperty("--ut0",`${W}px`),E.setProperty("--ur0",`${t-g-f}px`),E.setProperty("--ub0",`${C}px`),E.setProperty("--ul0",`${f}px`),E.setProperty("--urd0",`${y}px`),E.setProperty("--uy0",`${O}px`),R&&e.setAttribute("data-up","");let M=W;E.setProperty("--uf",`inset(${M}px ${t-g-f}px ${n-c-M}px ${f}px round ${y}px)`),document.documentElement.dataset.neck!=="on"&&(i.hasAttribute("aria-haspopup")||i.hasAttribute("data-open"))&&!i.closest(".bt-triplay, .bt-btngroup")&&i.setAttribute("data-held","")}else{let r=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!r||r.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(r[0]))),h=Math.min(n,Math.max(0,parseFloat(r[1]))),g=Math.min(64,t),c=Math.min(40,n),f=Math.min(t-g,Math.max(0,u-g/2)),b=Math.min(n-c,Math.max(0,h-c/2));e.style.setProperty("--uf",`inset(${b}px ${t-g-f}px ${n-c-b}px ${f}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var il=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function cs(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function us(e){typeof document>"u"||(e&&!jn?(jn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(i=>il(i).forEach(s=>{(s.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&sl(s)})),n.removedNodes.length&&cs()}),jn.observe(document.body,{childList:!0,subtree:!0})):!e&&jn&&(jn.disconnect(),jn=null,cs()))}var Jn=null;function ll(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var hs=new WeakMap,Ca=null,Sn=null;function cl(e,t){let n=getComputedStyle(e).clipPath,i=/inset\(([^)]*)\)/.exec(n),s={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!i)return s;let r=i[1].split("round")[0].trim().split(/\s+/),u=(b,y)=>b?b.endsWith("%")?parseFloat(b)/100*y:parseFloat(b)||0:0,[h,g,c,f]=[r[0],r[1]??r[0],r[2]??r[0],r[3]??r[1]??r[0]];return s.t+=u(h,t.height),s.r-=u(g,t.width),s.b-=u(c,t.height),s.l+=u(f,t.width),s}function ds(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Ca&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&jo(e,Ca,"close");return}let t=ll();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,i=n.getBoundingClientRect(),s=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let r=e.offsetParent,u=r?r.getBoundingClientRect():null,h=new DOMRect((u?u.left+r.clientLeft-r.scrollLeft:0)+e.offsetLeft,(u?u.top+r.clientTop-r.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),g=h.top>=i.bottom-1,c=h.bottom<=i.top+1;if(!g&&!c||(g?h.top-i.bottom:i.top-h.bottom)>80)return;let b={trig:t,bodyEl:n,T:i,TB:s,M:h,dir:g?1:-1};hs.set(e,b),Ca=b,jo(e,b,"open")})}function jo(e,t,n){if(Sn&&Sn.menu===e&&Sn.mode===n)return;Sn?.stop();let{bodyEl:i,trig:s,T:r,TB:u,M:h,dir:g}=t,c=i===s?r:u,f=48,b=Math.floor(Math.min(c.left,h.left)-f),y=Math.floor(Math.min(c.top,h.top)-f),E=Math.ceil(Math.max(c.right,h.right)+f),R=Math.ceil(Math.max(c.bottom,h.bottom)+f),W=E-b,C=R-y,O=document.createElement("canvas");O.width=W,O.height=C,O.setAttribute("aria-hidden","true"),O.style.cssText=`position:fixed;left:${b}px;top:${y}px;width:${W}px;height:${C}px;pointer-events:none;z-index:9`;let M=O.getContext("2d");if(!M)return;let K=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),pe=(le,ve)=>{let Te=getComputedStyle(le).backgroundColor;return K.clearRect(0,0,1,1),K.fillStyle=Te==="rgba(0, 0, 0, 0)"?ve:Te,K.fillRect(0,0,1,1),[...K.getImageData(0,0,1,1).data]},L=pe(e,"rgb(120 120 130 / 0.5)"),se=pe(s,"rgba(0,0,0,0)");se[3]<40&&(se=pe(i,"rgb(120 120 130 / 0.5)")),se[3]<40&&(se=L);let $=(le,ve)=>Math.min(parseFloat(getComputedStyle(le).borderTopLeftRadius)||ve,9999),X=Math.min($(s,12),c.height/2,c.width/2),U=Math.min($(e,24),h.height/2,h.width/2),B=c.left+c.width/2-b,d=c.top+c.height/2-y,x=c.width/2,H=c.height/2,I=(le,ve,Te,Ae,Ee,lt,ct)=>{let ye=Math.abs(le-Te)-Ee+ct,Rt=Math.abs(ve-Ae)-lt+ct;return Math.hypot(Math.max(ye,0),Math.max(Rt,0))+Math.min(Math.max(ye,Rt),0)-ct},q=(le,ve,Te)=>{if(Te<=.05)return Math.min(le,ve);let Ae=Math.max(Te-Math.abs(le-ve),0)/Te;return Math.min(le,ve)-Ae*Ae*Te*.25},ne=M.createImageData(W,C),ee=ne.data;if(document.body.appendChild(O),i===s&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let le=h.left+h.width/2-(r.left+r.width/2),ve=h.top+h.height/2-(r.top+r.height/2),Te=Math.hypot(le,ve)||1,Ae=Math.abs(le)/Te,Ee=Math.abs(ve)/Te,lt=`${le>0?"0%":le<0?"100%":"50%"} ${ve>0?"0%":ve<0?"100%":"50%"}`,ct=1+.1*Ae,ye=1+.1*Ee;s.animate([{transform:"none"},{transform:`scale(${ct}, ${ye})`,offset:.35},{transform:`scale(${1-.03*Ae}, ${1-.03*Ee})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),s.style.transformOrigin=lt}let xe=performance.now(),Z=n==="open"?950:460,V=(le,ve,Te)=>{let Ae=Math.min(1,Math.max(0,(Te-le)/(ve-le)));return Ae*Ae*(3-2*Ae)},Ke=64,gt=!1,_e=()=>{gt=!0,O.remove(),Sn&&Sn.cv===O&&(Sn=null)};Sn={cv:O,stop:_e,menu:e,mode:n};let Ge=le=>{if(gt)return;let ve=Math.min(1,(le-xe)/Z);if(ve>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){_e();return}let Te=n==="open"?ve:1-ve,Ae=Ke*(1-V(.2,1,Te))+.05;n==="close"&&(O.style.opacity=String(1-V(.82,1,ve)));let Ee=cl(e,e.getBoundingClientRect()),lt=Ee.l-b,ct=Ee.r-b,ye=Ee.t-y,Rt=Ee.b-y,Xe=(lt+ct)/2,tn=(ye+Rt)/2,Ue=Math.max((ct-lt)/2,.5),wt=Math.max((Rt-ye)/2,.5),Yt=Math.min(U,Ue,wt),N=.8,xn=Te<.5?0+Te*2:1;for(let Mt=0;Mt<C;Mt++)for(let Pt=0;Pt<W;Pt++){let je=(Mt*W+Pt)*4,Ht=I(Pt+.5,Mt+.5,B,d,x,H,X);if(Ht<=0||Ht>Ae+2||Pt+.5<B-x||Pt+.5>B+x){ee[je+3]=0;continue}let kt=I(Pt+.5,Mt+.5,Xe,tn,Ue,wt,Yt);if(kt<=0||kt>Ae+2){ee[je+3]=0;continue}let Nt=q(Ht,kt,Ae);if(Nt>N){ee[je+3]=0;continue}let ht=Math.min(1,Math.max(0,.5-Nt)),Kt=Ht/(Ht+kt),ut=.16+.9*Math.exp(-Math.pow((Kt-xn)/.22,2)),We=Math.max(0,1-Math.abs(Nt+.4)/1.2)*ut,Le=V(.4,1,Kt),Ne=se[0]+(L[0]-se[0])*Le,et=se[1]+(L[1]-se[1])*Le,ln=se[2]+(L[2]-se[2])*Le,Je=se[3]+(L[3]-se[3])*Le,cn=ht*Math.max(Je/255,.62);ee[je]=Ne+(255-Ne)*We*.6,ee[je+1]=et+(255-et)*We*.6,ee[je+2]=ln+(255-ln)*We*.6,ee[je+3]=Math.round(255*Math.min(1,cn+We*.35*(ht>0?1:.6)))}M.putImageData(ne,0,0),requestAnimationFrame(Ge)};requestAnimationFrame(Ge)}function fs(e){typeof document>"u"||(e&&!Jn?(Jn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let i=n.target;if(!i.classList.contains("bt-menu"))continue;let s=hs.get(i);i.hasAttribute("data-leaving")?s&&jo(i,s,"close"):n.oldValue!==null&&(s?jo(i,s,"open"):ds(i));continue}n.addedNodes.forEach(i=>{i instanceof HTMLElement&&(i.matches(".bt-menu")?[i]:[...i.querySelectorAll(".bt-menu")]).forEach(ds)})}}),Jn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Jn&&(Jn.disconnect(),Jn=null))}var ul='input.bt-range:not(.bt-range-v):not([aria-label="Seek"])',Qn=new Map,Jo=null,So=!1;function dl(e){let t=Number(e.value),n=Number(e.min||0),i=Number(e.max||100);return i<=1&&n>=0?`${Math.round(t/(i||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function hl(e){if(Qn.has(e)||!e.parentElement||e.disabled||e.style.getPropertyValue("--p0"))return;let t=e.parentElement,n=document.createElement("div");n.className="bt-m3s",n.setAttribute("aria-hidden","true"),n.innerHTML='<i class="a"></i><i class="i"></i><i class="h"></i>';let i=document.createElement("b");i.className="bt-m3s-v",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let s=()=>{let f=Number(e.min||0),b=Number(e.max||100),y=b>f?Math.min(1,Math.max(0,(Number(e.value)-f)/(b-f))):0;n.style.setProperty("--f",String(y)),n.style.setProperty("--W",`${e.offsetWidth}px`),i.textContent=dl(e);let E=e.getBoundingClientRect();i.style.left=`${E.left+y*E.width}px`,i.style.top=`${E.top+E.height/2-14-8-44}px`},r=()=>{n.style.left=`${e.offsetLeft}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2}px`,n.style.width=`${e.offsetWidth}px`,s()};r();let u=()=>{n.setAttribute("data-pressed",""),i.className="bt-m3s-v on",i.isConnected||(e.closest("[data-ui]")??document.body).appendChild(i),s()},h=()=>{n.removeAttribute("data-pressed"),i.className="bt-m3s-v"};e.addEventListener("pointerdown",u),e.addEventListener("input",s),e.addEventListener("change",s),e.addEventListener("keydown",u),e.addEventListener("keyup",h),window.addEventListener("pointerup",h,!0),window.addEventListener("pointercancel",h,!0);let g=new ResizeObserver(r);g.observe(e),g.observe(t);let c=new MutationObserver(s);c.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]}),e.setAttribute("data-m3s",""),Qn.set(e,{dispose:()=>{g.disconnect(),c.disconnect(),e.removeEventListener("pointerdown",u),e.removeEventListener("input",s),e.removeEventListener("change",s),e.removeEventListener("keydown",u),e.removeEventListener("keyup",h),window.removeEventListener("pointerup",h,!0),window.removeEventListener("pointercancel",h,!0),e.removeAttribute("data-m3s"),n.remove(),i.remove(),Qn.delete(e)}})}var Aa=()=>{for(let[e]of Qn)e.isConnected||Qn.get(e)?.dispose();So&&document.querySelectorAll(ul).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&In(t)?.effects?.includes("m3e-slider")&&hl(e)})},ms=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(h=>{h!==e.target&&h.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),i=Number(t.min||0),s=Number(t.max||100),r=s>i?(Number(t.value)-i)/(s-i):0;Math.hypot(e.clientX-(n.left+r*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function ps(e){if(typeof document>"u"||e===So){So&&Aa();return}So=e,So?(Jo=new MutationObserver(Aa),Jo.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",ms,!0),Aa()):(Jo?.disconnect(),Jo=null,window.removeEventListener("pointermove",ms,!0),[...Qn.values()].forEach(t=>t.dispose()))}function gs(e){let t=In(e)?.effects??[];Za(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";hr(n),pr(n),us(n),Er(n),fs(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),tr(),ps(t.includes("m3e-slider"))}function fc(e){return Ua(e),{sync:gs}}export{fc as create};

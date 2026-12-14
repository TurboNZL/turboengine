var na={getStyle:()=>{},options:()=>({lens:!0})},Ua=e=>{na=e},In=e=>na.getStyle(e),Wa=()=>na.options();var fn="http://www.w3.org/2000/svg",ws=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",vs=".bt-menu, .bt-window",ys=15e4,Ms=1.5,$a=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function _a(e,t,n,i,s){let r=Math.abs(e)-(n-s),u=Math.abs(t)-(i-s),d=Math.max(r,0),g=Math.max(u,0),c=Math.hypot(d,g)+Math.min(Math.max(r,u),0)-s,h=e<0?-1:1,x=t<0?-1:1,w,S;if(r>0&&u>0){let R=Math.hypot(r,u)||1;w=r/R*h,S=u/R*x}else r>u?(w=h,S=0):(w=0,S=x);return{sd:c,nx:w,ny:S}}var Es=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,ia=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,Ss=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),i=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:i}};function Ka(e,t){let n=t*.9,i=n*.5,{height:s,slope:r}=Ss(e),u=Math.min(Math.atan(r*(n/t)),Math.PI/180*86),d=Math.asin(Math.sin(u)/Ms);return(i+n*s)*Math.tan(u-d)}function Ts(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,Ka(n/1024,e));return t}var Xa=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function qa(e,t,n,i){for(let s=0;s<t;s++){if(s<n||s>=t-n||n*2>=e){for(let r=0;r<e;r++)i(r,s);continue}for(let r=0;r<n;r++)i(r,s);for(let r=e-n;r<e;r++)i(r,s)}}function Ls({w:e,h:t,r:n},i=1){let s=Es(e,t,ia()),r=Math.max(0,Math.min(n,e/2,t/2)),d=(Ts(s)||1)*2,g=e/2,c=t/2,h=Math.min(1,640/Math.max(e,t)),x=Math.max(2,Math.round(e*h)),w=Math.max(2,Math.round(t*h)),S=Xa(x,w),R=S.getContext("2d"),W=R.createImageData(x,w),A=128,O=Array.from({length:A+1},(k,$)=>Ka($/A,s));for(let k=0;k<W.data.length;k+=4)W.data[k]=128,W.data[k+1]=128,W.data[k+2]=128,W.data[k+3]=255;qa(x,w,Math.ceil((s+r*.3+2)*h),(k,$)=>{let U=(k+.5)/h-g,f=($+.5)/h-c,{sd:b,nx:z,ny:I}=_a(U,f,g,c,r),q=-b;if(q>=s)return;let te=O[Math.max(0,Math.min(A,Math.round(Math.max(q,0)/s*A)))],ne=($*x+k)*4;W.data[ne]=Math.round(255*(.5-z*te/d)),W.data[ne+1]=Math.round(255*(.5-I*te/d))}),R.putImageData(W,0,0);let M=Math.min(Math.max(i,1),2,Math.sqrt(9e5/(e*t))||1),K=Math.max(2,Math.round(e*M)),pe=Math.max(2,Math.round(t*M)),L=Xa(K,pe),se=L.getContext("2d"),_=se.createImageData(K,pe);return qa(K,pe,Math.ceil((10+r*.3)*M),(k,$)=>{let U=(k+.5)/M-g,f=($+.5)/M-c,{sd:b,nx:z,ny:I}=_a(U,f,g,c,r),q=-b;if(q<0||q>9)return;let te=z*$a[0]+I*$a[1],ne=.1+.9*Math.pow(Math.max(te,0),1.6)+.5*Math.pow(Math.max(-te,0),1.6),we=Math.exp(-Math.pow(q/1.05,2))+.16*Math.exp(-Math.pow(q/5,2)),Z=Math.min(1,we*ne),V=($*K+k)*4;_.data[V]=_.data[V+1]=_.data[V+2]=255,_.data[V+3]=Math.round(255*Z)}),se.putImageData(_,0,0),{map:S.toDataURL("image/png"),spec:L.toDataURL("image/png"),scale:d}}var Zt=null,ra=!1,Bo=null,co=null,sa=!1,Rs=0,uo=new Map,Un=new WeakMap,zn=new Set,ks=new WeakMap,lo=new WeakMap,Cs=()=>{let e=Wa().lens;return typeof e=="function"?e():e};function ja(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return Cs()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function Ja(e,t,n,i){let s=Ls(t,n),r=`lg-${i?"u":"k"}${++Rs}`,u=document.createElementNS(fn,"filter");u.setAttribute("id",r),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let d=document.createElementNS(fn,"feImage");d.setAttribute("href",s.map),d.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s.map),d.setAttribute("x","0"),d.setAttribute("y","0"),d.setAttribute("width",String(t.w)),d.setAttribute("height",String(t.h)),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("result","map"),u.appendChild(d);let g=[];if(t.w*t.h>ys){let S=document.createElementNS(fn,"feDisplacementMap");S.setAttribute("in","SourceGraphic"),S.setAttribute("in2","map"),S.setAttribute("scale",String(s.scale)),S.setAttribute("xChannelSelector","R"),S.setAttribute("yChannelSelector","G"),S.setAttribute("result","out"),u.appendChild(S),g.push({el:S,base:s.scale}),Zt.appendChild(u);let R=new Image;R.src=s.map;let W={id:r,node:u,bases:g,spec:s.spec,ready:(R.decode?R.decode():Promise.resolve()).catch(()=>{})};return i||uo.set(e,W),W}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[S,R,W]of c){let A=document.createElementNS(fn,"feDisplacementMap");A.setAttribute("in","SourceGraphic"),A.setAttribute("in2","map"),A.setAttribute("scale",String(s.scale*R)),A.setAttribute("xChannelSelector","R"),A.setAttribute("yChannelSelector","G"),A.setAttribute("result",`d${S}`),u.appendChild(A),g.push({el:A,base:s.scale*R});let O=document.createElementNS(fn,"feColorMatrix");O.setAttribute("in",`d${S}`),O.setAttribute("type","matrix"),O.setAttribute("values",W),O.setAttribute("result",S),u.appendChild(O)}for(let[S,R,W]of[["r","g","rg"],["rg","b","out"]]){let A=document.createElementNS(fn,"feBlend");A.setAttribute("in",S),A.setAttribute("in2",R),A.setAttribute("mode","screen"),A.setAttribute("result",W),u.appendChild(A)}Zt.appendChild(u);let h=new Image;h.src=s.map;let x=(h.decode?h.decode():Promise.resolve()).catch(()=>{}),w={id:r,node:u,bases:g,spec:s.spec,ready:x};return i||uo.set(e,w),w}var As={w:54,h:29,r:14.5};function Va(){if(!ja()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${ia()}`,t=uo.get(e)??Ja(e,As,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var Ps=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function Bs(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,i=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(i)?i:parseFloat(t.borderTopLeftRadius)||0}var Fs=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",Os=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],Ds=28;function Gs(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let i=document.createElementNS(fn,"animate");i.setAttribute("attributeName","scale"),i.setAttribute("calcMode","discrete"),i.setAttribute("dur",`${Ds}s`),i.setAttribute("repeatCount","indefinite"),i.setAttribute("values",Os.map(s=>(n*s).toFixed(2)).join(";")),t.appendChild(i)}}}function Qa(e,t=!1){let n=e.offsetWidth,i=e.offsetHeight;if(n<4||i<4||!Ps(e))return;let s=Math.min(Bs(e),n/2,i/2),r=window.devicePixelRatio||1,u=e.matches(vs),d=W=>Math.max(4,Math.round(W/4)*4),g=(u?`${n}x${i}r${Math.round(s)}`:`${d(n)}x${d(i)}r${Math.round(s)}@${r}`)+`b${ia()}`,c=Un.get(e);if(c?.key===g){clearTimeout(lo.get(e)),lo.delete(e);return}if(c&&u&&!t){clearTimeout(lo.get(e)),lo.set(e,window.setTimeout(()=>{lo.delete(e),e.isConnected&&Qa(e,!0)},140));return}let h={w:u?n:d(n),h:u?i:d(i),r:s},x=!u&&uo.get(g)||Ja(g,h,r,u);if(c&&u&&c.lens.node.remove(),Un.set(e,{key:g,lens:x}),e.style.setProperty("--lg-spec",`url("${x.spec}")`),!ja())return;let w=!c;w&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let R=w&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map(W=>W.finished)):Promise.resolve();Promise.all([x.ready,R]).then(()=>{Un.get(e)?.lens!==x||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${x.id})`),e.removeAttribute("data-lens-pending"),w&&u&&e.matches(".bt-window")&&Hs(e,x),e.matches(Fs)&&Gs(x))})}var Ya=[.28,.58,.8,.93,1];function Hs(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let i=s=>t.bases.forEach(({el:r,base:u})=>r.setAttribute("scale",String(u*s)));i(0),Ya.forEach((s,r)=>ks.set(e,window.setTimeout(()=>{t.node.isConnected&&i(s)},(r+1)/Ya.length*n)))}function Ns(){if(sa=!1,!ra)return;let e=new Set(document.querySelectorAll(ws));for(let t of e)zn.has(t)||(zn.add(t),co?.observe(t)),Qa(t);for(let t of[...zn])if(!t.isConnected){zn.delete(t),co?.unobserve(t);let n=Un.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Un.delete(t)}}var Fo=()=>{sa||(sa=!0,requestAnimationFrame(Ns))};function Oo(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var oa=()=>document.documentElement.classList.add("lg-inactive"),aa=()=>document.documentElement.classList.remove("lg-inactive");function Za(e){if(!(typeof document>"u")){if(e===ra){e&&(Fo(),Va());return}if(ra=e,e)Zt=document.createElementNS(fn,"svg"),Zt.setAttribute("aria-hidden","true"),Zt.setAttribute("width","0"),Zt.setAttribute("height","0"),Zt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Zt.appendChild(document.createElementNS(fn,"defs")),document.body.appendChild(Zt),co=new ResizeObserver(Fo),Bo=new MutationObserver(Fo),Bo.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",Oo,{passive:!0}),document.addEventListener("pointerdown",Oo,{passive:!0}),window.addEventListener("blur",oa),window.addEventListener("focus",aa),document.hasFocus()||oa(),Fo(),Va();else{Bo?.disconnect(),co?.disconnect(),Bo=co=null,document.removeEventListener("pointermove",Oo),document.removeEventListener("pointerdown",Oo),window.removeEventListener("blur",oa),window.removeEventListener("focus",aa),aa();for(let t of zn)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Un.delete(t);zn.clear(),uo.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Zt?.remove(),Zt=null}}}var Is=".btn, .bt-nav, .bt-tab, .bt-toplink",er="__turbothemesRipple";function tr(){if(typeof document>"u")return;let e=document;e[er]||(e[er]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(Is);if(!n||n.disabled)return;let i=n.closest("[data-ui]")?.getAttribute("data-ui");if(!i||!In(i)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let s=n.getBoundingClientRect(),r=Math.max(s.width,s.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${r}px;height:${r}px;left:${t.clientX-s.left-r/2}px;top:${t.clientY-s.top-r/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function an(e,t,{omega:n,zeta:i},s){let r=e.x-t;if(i>.9995){let g=e.v+n*r,c=Math.exp(-n*s);e.x=t+(r+g*s)*c,e.v=(e.v-n*g*s)*c}else{let g=n*Math.sqrt(1-i*i),c=(e.v+i*n*r)/g,h=Math.exp(-i*n*s),x=Math.cos(g*s),w=Math.sin(g*s),S=(r*x+c*w)*h;e.x=t+S,e.v=h*g*(c*x-r*w)-i*n*S}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var yt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},nr=new WeakSet;var or={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ar(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var zs=2.27;function Us(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Ws=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),$s=`#version 300 es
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
`,rr=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function sr(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function ir(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function la(e,t){let[n,i,s]=ar(t);e[0]=n,e[1]=i,e[2]=s}async function Xs(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,i=0,s=0,r,u=new Float32Array(0),d=!1;function g(){let f=(ne,we)=>{let Z=n.createShader(ne);return n.shaderSource(Z,we),n.compileShader(Z),Z},b=f(n.VERTEX_SHADER,$s),z=f(n.FRAGMENT_SHADER,_s),I=n.createProgram();if(n.attachShader(I,b),n.attachShader(I,z),n.bindAttribLocation(I,0,"aPos"),n.bindAttribLocation(I,1,"aUv"),n.linkProgram(I),!n.getProgramParameter(I,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let ne of[b,z])n.getShaderParameter(ne,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(ne));throw new Error("The glass shader did not link")}n.useProgram(I),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,Ws,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let q=n.getUniformBlockIndex(I,"Lens");n.uniformBlockBinding(I,q,0);let te=n.getActiveUniforms(I,n.getUniformIndices(I,[...rr]),n.UNIFORM_OFFSET);return r=Object.fromEntries(rr.map((ne,we)=>[ne,te[we]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(I,q,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(I,"uBack"),0),n.uniform1i(n.getUniformLocation(I,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=g();function c(f,b,z,I){return n.activeTexture(n.TEXTURE0+b),f?n.bindTexture(n.TEXTURE_2D,f):(f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,I?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,z),I&&n.generateMipmap(n.TEXTURE_2D),f}let h=new Set,x=window.matchMedia("(prefers-reduced-motion: reduce)"),w=0,S=()=>{w||(w=requestAnimationFrame(U))};e.addEventListener("webglcontextlost",f=>{f.preventDefault(),d=!1}),e.addEventListener("webglcontextrestored",()=>{for(let f of h)f.bgTex=f.fgTex=null,f.dirty=!0;i=e.width,s=e.height,d=g(),S()});let R=new IntersectionObserver(f=>{for(let b of f)for(let z of h)z.canvas===b.target&&(z.visible=b.isIntersecting,z.visible&&(z.dirty=!0));S()}),W=()=>{h.forEach(f=>f.dirty=!0),S()};new MutationObserver(W).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver(W).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function A(f,b){let z=Math.min(window.devicePixelRatio||1,2),I=Math.max(2,Math.round(b.width*z)),q=Math.max(2,Math.round(b.height*z));if(!(I===f.devW&&q===f.devH&&z===f.dpr)){f.devW=I,f.devH=q,f.dpr=z,f.canvas.width=I,f.canvas.height=q;for(let te of[f.bgCanvas,f.fgCanvas])te.width=I,te.height=q}}let O={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",f=>{O.x=f.clientX,O.y=f.clientY,O.active=!0,O.moved=!0,S()},{passive:!0}),window.addEventListener("scroll",()=>{O.moved=!0,S()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{O.active=!1,O.moved=!0,S()});for(let f of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(f,S,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",f=>{!yt.on||f.pointerId!==M.id||(M.x=f.clientX,M.y=f.clientY,M.over=f.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",f=>{!yt.on||f.button!==0||nr.has(f)||(M.x=f.clientX,M.y=f.clientY,M.over=f.target,M.id=f.pointerId)},{passive:!0,capture:!0});let K=f=>{if(f.pointerId===M.id){M.id=-1;for(let b of h)b.light.press=!1}};window.addEventListener("pointerup",K,{passive:!0,capture:!0}),window.addEventListener("pointercancel",K,{passive:!0,capture:!0});let pe=f=>{if(f.key!==" "&&f.key!=="Enter")return;let b=f.type==="keydown";if(b&&(!yt.on||f.repeat))return;let z=document.activeElement;for(let I of h){let q=I.canvas.parentElement,te=b&&!!z&&!!q&&(q.contains(z)||z.contains(q));te&&!I.light.key&&!I.light.press&&(I.light.x=I.light.y=0),I.light.key=te}S()};window.addEventListener("keydown",pe,!0),window.addEventListener("keyup",pe,!0),window.addEventListener("focusout",()=>{for(let f of h)f.light.key=!1;S()},!0);function L(f,b,z,I){let q=f.light,te=f.u.light;if(!yt.on&&q.glow.x===0&&te[3]===0)return{changed:!1,moving:!1};if(yt.on&&f.lensHx>0&&M.id!==-1&&!q.press){let le=f.canvas.getBoundingClientRect(),ve=le.left+f.lensX*b.unit,Te=le.top+f.lensY*b.unit,Ae=f.canvas.parentElement;Math.abs(M.x-ve)<=f.lensHx*b.unit&&Math.abs(M.y-Te)<=f.lensHy*b.unit&&!!Ae&&M.over instanceof Node&&Ae.contains(M.over)&&!Ae.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(q.press=!0,q.x=M.x-ve,q.y=M.y-Te)}let ne=q.press||q.key,we=yt.on&&ne?yt.press:0,Z=!1;I?(q.glow.x=we,q.glow.v=0):Z=an(q.glow,we,ne?{omega:2*Math.PI/Math.max(yt.rise,.01),zeta:Math.min(1,Math.max(.05,1-yt.riseBounce))}:{omega:2*Math.PI/Math.max(yt.fade,.01),zeta:1},z);let V=Math.min(1,Math.max(0,q.glow.x)),Ke=ir(f.canvas)==="dark"?yt.strengthDark:yt.strength,gt=Math.min(Math.max(yt.sizeMin,yt.sizeMax),Math.max(yt.sizeMin,yt.size*2*Math.max(f.lensHx,f.lensHy)*b.unit)),_e=V>0?[q.x/b.unit,q.y/b.unit,gt/b.unit,V*Math.min(1,Math.max(0,Ke))]:[0,0,1,0],Ge=_e[0]!==te[0]||_e[1]!==te[1]||_e[2]!==te[2]||_e[3]!==te[3];if(Ge)for(let le=0;le<4;le++)te[le]=_e[le];return{changed:Ge,moving:Z}}function se(f,b){let z=f.canvas.getBoundingClientRect(),I=O.x-(z.left+f.lensX*b.unit),q=O.y-(z.top+f.lensY*b.unit),ne=Math.hypot(I,q)>.5?Math.round(Math.atan2(q,I)*(360/Math.PI)):f.aim,we=b.cursorLight?O.mix:0,Z=we===f.u.lightMix&&(we===0||ne===f.aim);return ne!==f.aim&&(f.aim=ne,f.u.lightDir[0]=Math.cos(ne*Math.PI/360),f.u.lightDir[1]=Math.sin(ne*Math.PI/360)),f.u.lightMix=we,!Z}function _(f){if(!d||!f.bgTex||!f.fgTex)return;(i<f.devW||s<f.devH)&&(i=e.width=Math.max(i,f.devW),s=e.height=Math.max(s,f.devH)),n.viewport(0,s-f.devH,f.devW,f.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,f.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f.fgTex);let b=f.u;u.set(b.size,r.uSize),u[r.uUnit]=b.unit,u[r.uDevicePx]=b.devicePx,u[r.uBlurShift]=b.blurShift,u.set(b.center,r.uCenter),u.set(b.half,r.uHalf),u[r.uRadius]=b.radius,u[r.uBevel]=b.bevel,u[r.uRefract]=b.refract,u[r.uMag]=b.mag,u[r.uDisp]=b.disp,u[r.uBlurC]=b.blurC,u[r.uBlurE]=b.blurE,u[r.uFrost]=b.frost,u[r.uRim]=b.rim,u[r.uCaustic]=b.caustic,u[r.uInner]=b.inner,u[r.uTopRefl]=b.topRefl,u[r.uShOp]=b.shOp,u[r.uShSoft]=b.shSoft,u[r.uShOff]=b.shOff,u.set(b.stretch,r.uStretch),u.set(b.shift,r.uShift),u.set(b.frostCenter,r.uFrostCenter),u.set(b.frostEdge,r.uFrostEdge),u.set(b.surface,r.uSurface),u[r.uLensOn]=b.lensOn,u.set(b.lightDir,r.uLightDir),u[r.uLightMix]=b.lightMix,u.set(b.light,r.uLight),u[r.uFgHide]=b.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),f.ctx.clearRect(0,0,f.devW,f.devH),f.ctx.drawImage(e,0,0,f.devW,f.devH,0,0,f.devW,f.devH)}function k(f,b){let z=performance.now(),I=f.spec();A(f,I);let q=ir(f.canvas),te=or[q],ne=f.bgCanvas.getContext("2d"),we=f.fgCanvas.getContext("2d");for(let Ke of[ne,we])Ke.setTransform(1,0,0,1,0,0),Ke.clearRect(0,0,f.devW,f.devH),Ke.setTransform(f.dpr,0,0,f.dpr,0,0);let Z=I.draw(ne,we,te,q);d&&(f.bgTex=c(f.bgTex,0,f.bgCanvas,!0),f.fgTex=c(f.fgTex,1,f.fgCanvas,!1));let V=f.u;V.size[0]=f.devW,V.size[1]=f.devH,V.unit=I.unit*f.dpr,V.devicePx=1/(I.unit*f.dpr),V.blurShift=Math.log2(Math.max(I.unit*f.dpr/zs,.001)),V.center[0]=Z.x,V.center[1]=Z.y,V.half[0]=Math.max(Z.hx,.5),V.half[1]=Math.max(Z.hy,.5),V.radius=Math.max(0,Math.min(Z.radius,Math.min(Z.hx,Z.hy)-.5)),V.bevel=Math.max(Z.bevel,1),V.refract=Z.refract,V.mag=Z.mag,V.disp=Z.disp,V.blurC=Z.blurCenter,V.blurE=Z.blurEdge,V.frost=Z.frost,V.rim=Z.rim,V.caustic=Z.caustic,V.inner=Z.inner,V.topRefl=Z.topRefl,V.shOp=Z.shadowOpacity,V.shSoft=Z.shadowSoftness,V.shOff=Z.shadowOffset,V.stretch[0]=Z.stretchX,V.stretch[1]=Z.stretchY,V.shift[0]=Z.shiftX,V.shift[1]=0,la(V.frostCenter,Z.frostCenter??te.frostCenter),la(V.frostEdge,Z.frostEdge??te.frostEdge),(b||!f.surface)&&(f.surface=getComputedStyle(f.canvas).getPropertyValue("--glass-surface").trim()||te.surface),la(V.surface,f.surface.startsWith("#")?f.surface:te.surface),V.lensOn=Z.visible===!1?0:1,V.fgHide=I.fgUnderLens??0,f.lensX=Z.x,f.lensY=Z.y,f.lensHx=Z.visible===!1?0:Z.hx*Z.stretchX,f.lensHy=Z.visible===!1?0:Z.hy*Z.stretchY,se(f,I),_(f),f.renders++,f.renderMs+=performance.now()-z}let $=0;function U(f){w=0;let b=$?Math.min((f-$)/1e3,1/30):1/60;$=f;let z=O.active?1:0,I=O.mix;O.mix=x.matches?z:O.mix+(z-O.mix)*Math.min(1,b*6),Math.abs(O.mix-z)<.002&&(O.mix=z);let q=O.moved||O.mix!==I;O.moved=!1;let te=O.mix!==z;for(let ne of h){let we=ne.spec(),Z=we.step?.(b,x.matches)??!1;if(Z&&(te=!0),!ne.visible)continue;let V=L(ne,we,b,x.matches);if(V.moving&&(te=!0),Z||ne.dirty||we.alwaysRender){let Ke=ne.dirty;ne.dirty=!1,k(ne,Ke),we.alwaysRender&&(te=!0)}else if(q&&ne.devW>0){let Ke=ne.spec();(Ke.cursorLight&&se(ne,Ke)||V.changed)&&_(ne)}else V.changed&&ne.devW>0&&_(ne)}te?w=requestAnimationFrame(U):$=0}return S(),{async createView(f,b){let z={canvas:f,ctx:f.getContext("2d",{willReadFrequently:!1}),spec:b,bgCanvas:sr(),fgCanvas:sr(),bgTex:null,fgTex:null,u:Us(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(z),R.observe(f),A(z,b()),S(),{invalidate:()=>{z.dirty=!0,S()},stats:()=>({renders:z.renders,ms:z.renderMs}),dispose:()=>{h.delete(z),R.unobserve(f),n.deleteTexture(z.bgTex),n.deleteTexture(z.fgTex)}}}}}var lr=null;function Do(){return lr??=Xs(),lr}function mn(e,t,n,i,s){let r=e.x-t;if(i>.9995){let d=e.v+n*r,g=Math.exp(-n*s);e.x=t+(r+d*s)*g,e.v=(e.v-n*d*s)*g}else{let d=n*Math.sqrt(1-i*i),g=(e.v+i*n*r)/d,c=Math.exp(-i*n*s),h=Math.cos(d*s),x=Math.sin(d*s),w=(r*h+g*x)*c;e.x=t+w,e.v=c*d*(g*h-r*x)-i*n*w}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var En={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,rn=e=>Math.max(0,Math.min(1,e)),Gt={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function ho(e,t,n,i,s=Gt){let r=Math.max(-.12,Math.min(1.15,e)),u=rn(e),d=qt(t.w/2,n.w/2,r),g=qt(t.h/2,n.h/2,r),c=i*(1-u),h=1-c;return{hx:d,hy:g,radius:Math.min(qt(t.h/2,s.cornerRadius,u),Math.min(d,g)-1),bevel:Math.max(qt(t.h*.42,s.bevelWidth,u),2),refract:qt(s.restRefraction,s.refraction,u)*qt(.06,1,h),mag:s.magnification*u,disp:s.dispersion*h,blurCenter:qt(s.blurCenter,s.frostBlur,c),blurEdge:qt(s.blurEdge,s.frostBlur,c),frost:c,rim:s.rimIntensity*qt(.04,1,h),caustic:s.causticStrength*h,inner:s.innerShading*h,topRefl:s.topReflection*h,shadowOpacity:s.shadowOpacity*qt(.55,1,u)*h,shadowSoftness:s.shadowSoftness*qt(.6,1,u),shadowOffset:s.shadowOffset*qt(.5,1,u)}}function fo(e,t,n,i,s,r){let u=Math.max(0,Math.min(r,i/2,s/2));e.beginPath(),e.roundRect(t,n,Math.max(i,0),Math.max(s,0),u)}function Go(e,t){let{x:n,y:i,length:s,height:r,fillEnd:u}=t;fo(e,n,i-r/2,s,r,r/2),e.fillStyle=t.track,e.fill();let d=Math.max(n+r,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,fo(e,n,i-r/2,d-n,r,r/2),e.fillStyle=t.accent,e.fill(),e.restore())}function ca(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var cr=32,Vt=.6,qs=.5,Vs={w:245*Vt,h:120*Vt},dr={w:132*Vt,h:68*Vt},Ys=22,Ks={...Gt,refraction:Gt.refraction*Vt,restRefraction:Gt.restRefraction*Vt,bevelWidth:Gt.bevelWidth*Vt,cornerRadius:Gt.cornerRadius*Vt,blurEdge:Gt.blurEdge*Vt,frostBlur:Gt.frostBlur*Vt,shadowSoftness:Gt.shadowSoftness*Vt,shadowOffset:Gt.shadowOffset*Vt},mo=dr.w/2,zt={x:80,top:80,bottom:220},ur={stretch:3,smoothing:30},js="input.bt-range:not(.bt-range-v)",Wn=new Map,Ho=null,po=!1,Js=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function ua(e,t,n){let i=getComputedStyle(e).getPropertyValue(t).trim();if(!i)return n;let s=document.createElement("span");s.style.cssText=`display:none;color:${n}`,s.style.color=i,(e.parentElement??document.body).appendChild(s);let r=getComputedStyle(s).color;return s.remove(),r||n}function Qs(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(i=>Math.round(Number(i)).toString(16).padStart(2,"0")).join("")}function Zs(e){if(Wn.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let i={areaW:0,unit:1},s=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,r=()=>{i.unit=s()/cr,i.areaW=e.offsetWidth;let k=i.unit;n.style.left=`${e.offsetLeft-zt.x*k}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-zt.top*k}px`,n.style.width=`${i.areaW+zt.x*2*k}px`,n.style.height=`${(zt.top+zt.bottom)*k}px`};r();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),d=()=>{let{min:k,max:$}=u();return $>k?rn((Number(e.value)-k)/($-k)):0},g={value:{x:d(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,h=null,x=!1,w=()=>Math.max(i.areaW/i.unit,1),S=()=>{let k=ho(g.press.x,dr,Vs,1,Ks),$=rn(g.press.x),U=w();return{lens:k,x:mo+g.value.x*(U-2*mo)-Ys*$*0}},R=(k,$)=>{if(k!==e.value){let U=Js();U?U.call(e,k):e.value=k,e.dispatchEvent(new Event("input",{bubbles:!0}))}$==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},W=k=>{let{min:$,max:U,step:f}=u(),b=$+rn(k)*(U-$),z=Math.min(U,Math.max($,Math.round((b-$)/f)*f+$));R(String(Number(z.toFixed(6))),"input")},A=k=>k.clientX-e.getBoundingClientRect().left,O=k=>{if(k.button!==0||c)return;e.setPointerCapture(k.pointerId),e.focus({preventScroll:!0}),g.pressed=!0;let $=A(k),{lens:U,x:f}=S(),b=d();Math.abs($/i.unit-f)>U.hx+8&&(b=rn(($/i.unit-mo)/Math.max(1,w()-2*mo)),W(b)),c={id:k.pointerId,startX:$,startFraction:b,before:e.value,moved:!1},h?.invalidate(),k.preventDefault()},M=k=>{if(!c||k.pointerId!==c.id)return;let $=A(k)-c.startX;Math.abs($)>3&&(c.moved=!0),W(c.startFraction+$/Math.max(1,i.areaW-2*mo*i.unit))},K=k=>{if(c&&k.pointerId!==c.id)return;c&&k.type==="pointercancel"&&!c.moved&&R(c.before,"input");let $=c;c=null,g.pressed=!1,$&&R(e.value,"change"),h?.invalidate()},pe=()=>h?.invalidate();e.addEventListener("pointerdown",O),e.addEventListener("pointermove",M),e.addEventListener("pointerup",K),e.addEventListener("pointercancel",K),e.addEventListener("input",pe);let L=()=>{r(),h?.invalidate()};document.addEventListener("visibilitychange",L),window.addEventListener("pageshow",L),window.addEventListener("pointerup",L,!0),window.addEventListener("pointercancel",L,!0),e.style.touchAction="pan-y";let se=new ResizeObserver(()=>{r(),h?.invalidate()});se.observe(e),se.observe(t);let _=()=>{x=!0,h?.dispose(),h=null,se.disconnect(),document.removeEventListener("visibilitychange",L),window.removeEventListener("pageshow",L),window.removeEventListener("pointerup",L,!0),window.removeEventListener("pointercancel",L,!0),e.style.touchAction="",e.removeEventListener("pointerdown",O),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",K),e.removeEventListener("pointercancel",K),e.removeEventListener("input",pe),e.removeAttribute("data-gs"),n.remove(),Wn.delete(e)};Wn.set(e,{dispose:_}),Promise.resolve(Do()).then(k=>k.createView(n,()=>{let $=i.unit;return{width:i.areaW+zt.x*2*$,height:(zt.top+zt.bottom)*$,unit:$,cursorLight:!0,step(U,f){let b=d(),z=g.pressed?1:0;if(f)return g.value={x:b,v:0},g.press={x:z,v:0},g.stretch=0,!1;let I=mn(g.value,b,ur.smoothing,1,U),q=g.value.v*w(),te=Math.max(-.04,Math.min(.04,q*3e-5*ur.stretch));g.stretch+=(te-g.stretch)*Math.min(1,U*18);let ne=mn(g.press,z,En.omega,En.zeta,U);return I||ne||Math.abs(g.stretch)>1e-4},draw(U,f,b){let z=ua(e,"--rng-track",b.track),I=ua(e,"--rng-fill",b.accent);n.style.setProperty("--glass-surface",Qs(ua(e,"--bg",b.surface),b.surface)),Go(U,{x:zt.x*$,y:zt.top*$,length:i.areaW,height:cr*qs*$,fillEnd:(zt.x+S().x)*$,track:z,accent:I});let{lens:q,x:te}=S();return{...q,x:zt.x+te,y:zt.top,stretchX:1+Math.abs(g.stretch),stretchY:1-Math.abs(g.stretch)*.45,shiftX:g.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then(k=>{if(x){k.dispose();return}h=k,e.setAttribute("data-gs","")}).catch(()=>_())}var da=()=>{for(let[e]of Wn)e.isConnected||Wn.get(e)?.dispose();po&&document.querySelectorAll(js).forEach(e=>{e.closest('[data-ui="liquid"]')&&Zs(e)})};function hr(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===po){po&&da();return}po=t,po?(Ho=new MutationObserver(()=>da()),Ho.observe(document.body,{childList:!0,subtree:!0}),da()):(Ho?.disconnect(),Ho=null,[...Wn.values()].forEach(n=>n.dispose()))}var ei='input[type="checkbox"]',_n=new Map,No=null,go=!1,Ut={w:137,h:60},Cn={w:81,h:51},fr=(Ut.h-Cn.h)/2,ti={x:60,top:50,bottom:130},ha={speed:.11,window:80},fa=1.55,ni=26,oi=.3,Tt=100,ai={x:40,top:40,bottom:120},$n=1.2,ri=.55,Io=1.18;function mr(e,t,n){let i=document.createElement("span");i.style.cssText=`display:none;color:${n}`,i.style.color=t,(e.parentElement??document.body).appendChild(i);let s=getComputedStyle(i).color;return i.remove(),s||n}var si=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(i=>Math.round(Number(i)).toString(16).padStart(2,"0")).join("")};function ii(e){if(_n.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",i=document.createElement("canvas");i.setAttribute("aria-hidden","true"),i.className="bt-glass-canvas",i.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(i);let s={unit:1,w:0,h:0},r=n?ti:ai,u=()=>{let _=e.offsetHeight||(n?28:22);s.h=_,s.unit=n?_/Ut.h:_/Tt,s.w=n?Ut.w*s.unit:_;let k=s.unit,$=n?{w:Ut.w,h:Ut.h}:{w:Tt,h:Tt};i.style.left=`${e.offsetLeft-r.x*k}px`,i.style.top=`${e.offsetTop-r.top*k}px`,i.style.width=`${($.w+r.x*2)*k}px`,i.style.height=`${($.h+r.top+r.bottom)*k}px`};u();let d={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},g=null,c=null,h=!1,x=Ut.w-Cn.w-fr*2,w=_=>_.clientX-e.getBoundingClientRect().left,S=_=>{e.checked!==_&&e.click()},R=_=>{_.button!==0||e.disabled||(d.pressed=!0,c?.invalidate(),!(!n||g)&&(e.setPointerCapture(_.pointerId),g={id:_.pointerId,startX:w(_),startPos:e.checked?1:0,moved:!1,trail:[{x:w(_),t:_.timeStamp}]},_.preventDefault()))},W=_=>{let k=g;if(!k||_.pointerId!==k.id)return;for(k.trail.push({x:w(_),t:_.timeStamp});k.trail.length>2&&_.timeStamp-k.trail[0].t>ha.window;)k.trail.shift();let $=w(_)-k.startX;!k.moved&&Math.abs($)<3||(k.moved=!0,d.dragPos=rn(k.startPos+$/(x*s.unit)),c?.invalidate())},A=_=>{d.pressed=!1;let k=g;if(!(k&&_.pointerId!==k.id)){if(g=null,k){if(_.type==="pointercancel")d.dragPos=null;else{let $=k.trail[0],U=_.timeStamp-$.t,f=U>0&&U<=ha.window*2?(w(_)-$.x)/U:0,b=k.moved?Math.abs(f)>=ha.speed?f>0:(d.dragPos??0)>.5:!e.checked;d.dragPos=null,S(b)}_.preventDefault()}c?.invalidate()}},O=_=>{n&&_.isTrusted&&_.detail>0&&_.preventDefault()},M=()=>c?.invalidate(),K=()=>{d.hover=!0,c?.invalidate()},pe=()=>{d.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",K),e.addEventListener("pointerleave",pe),e.addEventListener("pointerdown",R),e.addEventListener("pointermove",W),e.addEventListener("pointerup",A),e.addEventListener("pointercancel",A),e.addEventListener("pointerleave",A),e.addEventListener("change",M),e.addEventListener("click",O);let L=new ResizeObserver(()=>{u(),c?.invalidate()});L.observe(e),L.observe(t);let se=()=>{h=!0,c?.dispose(),c=null,L.disconnect();for(let[_,k]of[["pointerdown",R],["pointermove",W],["pointerup",A],["pointercancel",A],["pointerleave",A],["change",M],["click",O]])e.removeEventListener(_,k);e.removeEventListener("pointerenter",K),e.removeEventListener("pointerleave",pe),e.removeAttribute("data-gc"),i.remove(),_n.delete(e)};_n.set(e,{dispose:se}),Promise.resolve(Do()).then(_=>_.createView(i,()=>{let k=s.unit,$=n?{w:Ut.w,h:Ut.h}:{w:Tt,h:Tt};return{width:($.w+r.x*2)*k,height:($.h+r.top+r.bottom)*k,unit:k,cursorLight:!0,step(U,f){if(n){let q=d.dragPos??(e.checked?1:0);if(f)return d.pos={x:q,v:0},d.press={x:d.pressed?1:0,v:0},!1;let te=d.dragPos===null&&Math.abs(d.pos.x-q)>.08,ne=d.dragPos!==null?mn(d.pos,q,40,1,U):mn(d.pos,q,15,1-oi,U),we=mn(d.press,d.pressed||te?1:d.hover?.32:0,En.omega,En.zeta,U);return ne||we}let b=e.checked?1:0;if(f)return d.fill={x:b,v:0},d.press={x:d.pressed?1:0,v:0},!1;let z=mn(d.fill,b,18,1,U),I=mn(d.press,d.pressed?1:d.hover?.32:0,En.omega,En.zeta,U);return z||I},draw(U,f,b){let z=mr(e,"hsl(var(--accent))",b.accent);if(i.style.setProperty("--glass-surface",si(mr(e,"hsl(var(--bg))",b.surface),b.surface)),n){Go(U,{x:r.x*k,y:(r.top+Ut.h/2)*k,length:Ut.w*k,height:Ut.h*k,fillEnd:(r.x+Ut.w)*k,track:b.track,accent:z,fillOpacity:rn(d.pos.x)});let _e=Cn.h*fa/120,Ge={...ca(Gt,_e),refraction:ni,cornerRadius:999};return{...ho(d.press.x,Cn,{w:Cn.w*fa,h:Cn.h*fa},1,Ge),x:r.x+fr+Cn.w/2+d.pos.x*x,y:r.top+Ut.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let I=Tt*k,q=r.x*k,te=r.top*k,ne=e.closest('[data-shape="circle"]')?Tt/2:30,we=ne/Tt*I;fo(U,q,te,I,I,we),U.fillStyle=b.well,U.fill();let Z=rn(d.fill.x);if(Z>0){if(U.save(),U.globalAlpha=Z,fo(U,q,te,I,I,we),U.fillStyle=z,U.fill(),Z>.02){let _e=q+I/2,Ge=te+I/2,le=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Ae,Ee])=>[_e+Ae*I,Ge+Ee*I]),ve=Math.hypot(le[1][0]-le[0][0],le[1][1]-le[0][1]),Te=Math.hypot(le[2][0]-le[1][0],le[2][1]-le[1][1]);U.strokeStyle="#ffffff",U.lineWidth=I*.13,U.lineCap="round",U.lineJoin="round",U.setLineDash([ve+Te,ve+Te]),U.lineDashOffset=(ve+Te)*(1-Z),U.beginPath(),U.moveTo(le[0][0],le[0][1]),U.lineTo(le[1][0],le[1][1]),U.lineTo(le[2][0],le[2][1]),U.stroke()}U.restore()}let V=ca(Gt,Tt*$n*Io/120),Ke={...V,restRefraction:V.refraction*ri,cornerRadius:ne*$n*Io},gt=ho(d.press.x,{w:Tt*$n,h:Tt*$n},{w:Tt*$n*Io,h:Tt*$n*Io},0,Ke);return gt.radius=ne*(gt.hy/(Tt/2)),{...gt,x:r.x+Tt/2,y:r.top+Tt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then(_=>{if(h){_.dispose();return}c=_,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>se())}var ma=()=>{for(let[e]of _n)e.isConnected||_n.get(e)?.dispose();go&&document.querySelectorAll(ei).forEach(e=>{e.closest('[data-ui="liquid"]')&&ii(e)})};function pr(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===go){go&&ma();return}go=t,go?(No=new MutationObserver(()=>ma()),No.observe(document.body,{childList:!0,subtree:!0}),ma()):(No?.disconnect(),No=null,[..._n.values()].forEach(n=>n.dispose()))}var bo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},gr=1.08,br=1.04,xr=6,ot={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},xo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function pa(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var li=".btn",en=new Map,Uo=!1,Xn=0,zo=0,ci=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,vr=e=>{let t=en.get(e);return t||en.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},Wo=e=>e instanceof Element?e.closest(li):null,yr=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),ga=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function ui(e,t){let n=e.el,i=Math.max(n.offsetWidth,1),s=Math.max(n.offsetHeight,1),r=Math.max(i,s),u=1+2*xr/i,d=e.down||!!e.by,g=d?Math.min(gr,u):e.hover?Math.min(1+(br-1)*.5,u):1,c=an(e.press,d?1:0,bo.press,t);c=an(e.gx,e.hover?1:0,bo.hoverX,t)||c,c=an(e.gy,e.hover?1:0,bo.hoverY,t)||c,c=an(e.scale,g,bo.press,t)||c;let h=r<=ot.smallUntil,x=e.hover&&!e.down?e.lean.x*.25:0,w=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let f=e.by,b=ga(e),z=h?f.nx-f.x-(b.x-f.cx):f.nx-xo(f.nx,b.x-i/2,b.x+i/2),I=h?f.ny-f.y-(b.y-f.cy):f.ny-xo(f.ny,b.y-s/2,b.y+s/2),q=h?ot.smallReach+ot.smallReachPerPx*r:Math.min(ot.reachMax,ot.reach+ot.reachPerPx*r);x=pa(z,q,ot.resistance),w=pa(I,q,ot.resistance),t>0&&(e.dx+=((b.x-f.lx)/t-e.dx)*Math.min(1,t*ot.driftIn),e.dy+=((b.y-f.ly)/t-e.dy)*Math.min(1,t*ot.driftIn)),f.lx=b.x,f.ly=b.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*ot.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*ot.driftOut);let S=e.by?{omega:2*Math.PI/(ot.follow+ot.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/ot.release,zeta:1-ot.releaseBounce};c=an(e.px,x,S,t)||c,c=an(e.py,w,S,t)||c;let R=h?ot.smallStretchMax:ot.stretchMax,W=Math.hypot(e.px.x,e.py.x),A=Math.hypot(e.px.v,e.py.v),O=Math.hypot(e.dx,e.dy),M=Math.min(R,ot.stretch*W/r+ot.stretchPerSpeed*A+ot.stretchPerDrift*O),K=W>.2?Math.atan2(e.py.x,e.px.x):A>1?Math.atan2(e.py.v,e.px.v):O>1?Math.atan2(e.dy,e.dx):0,pe=1+M,L=1/Math.sqrt(1+M),_=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",k=e.scale.x,$=Math.abs(k-1)<1e-4?"":k.toFixed(4),U=M<1e-4?"":`rotate(${K.toFixed(4)}rad) scale(${pe.toFixed(5)}, ${L.toFixed(5)}) rotate(${(-K).toFixed(4)}rad)`;return U!==e.turned&&(n.style.transform=e.turned=U),_!==e.moved&&(n.style.translate=e.moved=_),$!==e.scaled&&(n.style.scale=e.scaled=$),c||!!e.by||e.dx!==0||e.dy!==0}function Mr(e){Xn=0;let t=Math.min(.05,zo?(e-zo)/1e3:1/60);zo=e;let n=!1;for(let[i,s]of en){if(!i.isConnected){en.delete(i);continue}ui(s,t)?n=!0:!s.hover&&!s.down&&en.delete(i)}n&&Uo?Xn=requestAnimationFrame(Mr):zo=0}var qn=()=>{!Xn&&Uo&&(Xn=requestAnimationFrame(Mr))},di=e=>{if(e.pointerType==="touch")return;let t=Wo(e.target);if(t&&!yr(t)){let n=vr(t);n.hover||(n.hover=!0,qn())}},hi=e=>{let t=Wo(e.target);if(t&&en.has(t)&&!t.contains(e.relatedTarget)){{let n=en.get(t);n.hover=!1,n.lean.x=n.lean.y=0}qn()}},fi=e=>{if(e.button!==0||ci())return;let t=Wo(e.target);if(!t||yr(t))return;let n=vr(t);if(n.down=!0,!n.moved){let s=getComputedStyle(t).translate;n.own=!s||s==="none"?null:s.split(" ")}let i=ga(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:i.x,cy:i.y,lx:i.x,ly:i.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,qn()},mi=e=>{for(let t of en.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,qn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=ga(t),i=t.el.offsetWidth||1,s=t.el.offsetHeight||1,r=Math.min(7,Math.max(i,s)*.1+2);t.lean.x=xo((e.clientX-n.x)/(i/2)*r,-r,r),t.lean.y=xo((e.clientY-n.y)/(s/2)*r,-r,r),qn()}},wr=e=>{for(let t of en.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,qn())},pi=e=>{Wo(e.target)&&e.preventDefault()};function Er(e){if(typeof window>"u"||e===Uo)return;Uo=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",pi,!0),document[t]("pointerover",di,!0),document[t]("pointerout",hi,!0),window[t]("pointerdown",fi,{capture:!0,passive:!0}),window[t]("pointermove",mi,{capture:!0,passive:!0}),window[t]("pointerup",wr,!0),window[t]("pointercancel",wr,!0),!e){cancelAnimationFrame(Xn),Xn=0;for(let n of en.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";en.clear()}}var gi=["TopLeft","TopRight","BottomRight","BottomLeft"];function bi(e,t,n){let i=e.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===e.borderTopRightRadius&&i===e.borderBottomRightRadius&&i===e.borderBottomLeftRadius?Math.min(parseFloat(i)||0,t/2,n/2):gi.map(s=>{let[r="0",u=r]=e[`border${s}Radius`].split(" ");return{x:Math.max(0,An(r,t)),y:Math.max(0,An(u,n))}})}var Br=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),xi=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),wo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function gn(e,t){let n=[],i=0,s=0;for(let r=0;r<e.length;r++){let u=e[r];u==="("?i++:u===")"?i--:u===t&&i===0&&(n.push(e.slice(s,r)),s=r+1)}return n.push(e.slice(s)),n.map(r=>r.trim()).filter(Boolean)}var An=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Vn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?An(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function va(e,t,n){let[i,s,r,u]=gn(e," ");return u?[i==="right"?t-Vn(s,t):Vn(s,t),r==="bottom"?n-Vn(u,n):Vn(u,n)]:((i==="top"||i==="bottom"||s==="left"||s==="right")&&([i,s]=[s,i]),[Vn(i,t),Vn(s,n)])}var Sr=new WeakMap;function Kn(e,t=""){let n=Sr.get(e);if(n&&n.key===t)return n.ok;let i=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let r=s.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(e,0,0,1,1),r.getImageData(0,0,1,1),i=!0)}catch{}return Sr.set(e,{key:t,ok:i}),i}var ba=new WeakMap;function ya(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=ba.get(e);if(!n){let i=n=new Set;ba.set(e,i),e.addEventListener("load",()=>{ba.delete(e),i.forEach(s=>s())},{once:!0})}return n.add(t),!1}var wi=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},$o=new Map;function Fr(e){let t=$o.get(e);return t||($o.size>200&&$o.clear(),t=new Image,wi(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,$o.set(e,t)),t}function Tr(e,t,n,i,s,r,u){let d=u.objectFit,g=s.w,c=s.h;if(d!=="fill"){let S=Math.min(s.w/n,s.h/i),R=d==="cover"?Math.max(s.w/n,s.h/i):d==="none"?1:d==="scale-down"?Math.min(1,S):S;g=n*R,c=i*R}let[h,x]=va(u.objectPosition,s.w-g,s.h-c),w=Br(r)||g>s.w+.5||c>s.h+.5;w&&(e.save(),e.beginPath(),e.roundRect(s.x,s.y,s.w,s.h,r),e.clip()),e.drawImage(t,s.x+h,s.y+x,g,c),w&&e.restore()}var Lr=new WeakMap,Rr=!1;function vi(e,t,n,i,s,r){if(Rr)return;let u=`${n}|${r}|${Math.round(i.w)}x${Math.round(i.h)}`,d=Lr.get(t);if(!d||d.key!==u){let g=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],h=[g,...g.querySelectorAll("*")];c.forEach((w,S)=>{let R=getComputedStyle(w),W=h[S];W.removeAttribute("class"),W.style.fill=R.fill,W.style.stroke=R.stroke,W.style.animation="none"}),g.setAttribute("xmlns","http://www.w3.org/2000/svg"),g.setAttribute("width",String(i.w)),g.setAttribute("height",String(i.h)),g.style.color=n;let x=new Image;x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`,d={key:u,image:x},Lr.set(t,d)}ya(d.image,s)&&(Kn(d.image)?e.drawImage(d.image,i.x,i.y,i.w,i.h):Rr=!0)}function kr(e,t){let n=[];for(let i of e){let s=gn(i," "),r=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)r.unshift(s.pop());if(!s.length)continue;let u=s.join(" ").replace(/currentcolor/gi,t);r.length||n.push({color:u,at:null,px:!1});for(let d of r)n.push({color:u,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function Or(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!i)return null;let s=!!i[1],r=gn(i[3],","),u=r[0]??"",d=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),g=d===""&&u!=="";if(i[2]==="linear"){let R=Math.PI,W="",A=g;if(/^to\s/.test(d)){let M=/top/.test(d)?"t":/bottom/.test(d)?"b":"",K=/left/.test(d)?"l":/right/.test(d)?"r":"";M&&K?W=M+K:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||K]??Math.PI,A=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let M=parseFloat(d);R=d.endsWith("turn")?M*Math.PI*2:d.endsWith("grad")?M*Math.PI/200:d.endsWith("rad")?M:M*Math.PI/180,A=!0}let O=kr(A?r.slice(1):r,t);return O&&{kind:"linear",repeating:s,stops:O,angle:R,corner:W}}let c=g||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[h="",x="center"]=c?d.split(/\s*\bat\s+/):[],w=h.match(/-?[\d.]+(px|%)/g)??[],S=kr(c?r.slice(1):r,t);return S&&{kind:"radial",repeating:s,stops:S,circle:/circle/.test(h)||w.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:w,at:x}}var _o=new Map;function yi(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,i=_o.get(n);return i||(_o.size>300&&_o.clear(),i=gn(t,",").map(s=>Or(s,e.color)),_o.set(n,i)),i}function Cr(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Ar(e,t,n,i=1){let s=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let h=1;h<s.length;h++){if(s[h]===null){let x=h;for(;s[x]===null;)x++;let w=s[h-1],S=Math.max(s[x],w);for(let R=h;R<x;R++)s[R]=w+(S-w)*(R-h+1)/(x-h+1)}s[h]=Math.max(s[h],s[h-1])}let r=[];e.forEach((h,x)=>{let w=s[x],S=e[x-1],R=e[x+1],W=!wo(h.color),A=W&&!!S&&wo(S.color),O=W&&!!R&&wo(R.color);A&&r.push([w,Cr(S.color)]),O&&r.push([w,Cr(R.color)]),!A&&!O&&r.push([w,h.color])});let u=r[0][0],d=r[r.length-1][0],g=d-u;if(n&&g>1e-4){let h=Math.floor(-u/g),x=Math.ceil((i-u)/g)-h;if(x>200)return null;let w=r;r=[];for(let S=h;S<h+x;S++)for(let[R,W]of w)r.push([R+S*g,W]);u+=h*g,d=u+x*g}let c=Math.max(d-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:r.map(([h,x])=>[Math.min(1,Math.max(0,(h-u)/c)),x])}}function Dr(e,t,n,i){if(t.kind==="linear"){let R=t.angle;if(t.corner){let se=Math.atan2(i,n);R={tr:se,br:Math.PI-se,bl:Math.PI+se,tl:-se}[t.corner]??se}let W=Math.sin(R),A=Math.cos(R),O=Math.abs(n*W)+Math.abs(i*A),M=Ar(t.stops,O,t.repeating);if(!M)return;let K=se=>n/2+W*O*(se-.5),pe=se=>i/2-A*O*(se-.5),L=e.createLinearGradient(K(M.from),pe(M.from),K(M.to),pe(M.to));for(let[se,_]of M.stops)L.addColorStop(se,_);e.fillStyle=L,e.fillRect(0,0,n,i);return}let[s,r]=va(t.at,n,i),u=[Math.abs(s),Math.abs(n-s)],d=[Math.abs(r),Math.abs(i-r)],g=t.extent.startsWith("closest")?Math.min:Math.max,c=g(...u),h=g(...d);if(t.size.length?(c=An(t.size[0],n),h=t.size[1]?An(t.size[1],i):c):t.circle?c=h=t.extent.endsWith("corner")?Math.hypot(c,h):g(c,h):t.extent.endsWith("corner")&&(c*=Math.SQRT2,h*=Math.SQRT2),c<.01||h<.01)return;let x=Ar(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...d)/h));if(!x)return;let w=Math.max(0,c*x.from),S=e.createRadialGradient(0,0,w,0,0,Math.max(c*x.to,w+.001));for(let[R,W]of x.stops)S.addColorStop(R,W);e.save(),e.translate(s,r),e.scale(1,h/c),e.fillStyle=S,e.fillRect(-s,-r*c/h,n,i*c/h),e.restore()}function Mi(e,t,n,i,s){let r=yi(t),u=gn(t.backgroundSize,","),d=gn(t.backgroundPosition,","),g=gn(t.backgroundRepeat,",");for(let c=r.length-1;c>=0;c--){let h=r[c];if(!h)continue;let x=null,w=n.w,S=n.h;if(h.kind==="url"){if(x=Fr(h.src),!ya(x,s)||!Kn(x))continue;w=x.naturalWidth,S=x.naturalHeight}let R=u[c%u.length]??"auto";if(R==="cover"||R==="contain"){let b=(R==="cover"?Math.max:Math.min)(n.w/w,n.h/S);w*=b,S*=b}else{let[b="auto",z="auto"]=gn(R," "),I=w/S;b!=="auto"&&(w=An(b,n.w)),z!=="auto"&&(S=An(z,n.h)),x&&b!=="auto"&&z==="auto"&&(S=w/I),x&&b==="auto"&&z!=="auto"&&(w=S*I)}if(!(w>=.5&&S>=.5))continue;let[W,A]=va(d[c%d.length]??"0% 0%",n.w-w,n.h-S),O=g[c%g.length]??"repeat",[M,K=M]=O.split(" "),pe=O!=="repeat-y"&&M!=="no-repeat",L=O!=="repeat-x"&&K!=="no-repeat",se=n.x+W,_=n.y+A,k=pe?Math.floor((i.x-se)/w):0,$=pe?Math.floor((i.x+i.w-se-.01)/w):0,U=L?Math.floor((i.y-_)/S):0,f=L?Math.floor((i.y+i.h-_-.01)/S):0;if(!(($-k+1)*(f-U+1)>400))try{for(let b=U;b<=f;b++)for(let z=k;z<=$;z++)e.save(),e.translate(se+z*w,_+b*S),x?e.drawImage(x,0,0,w,S):Dr(e,h,w,S),e.restore()}catch{e.restore()}}}function Ei(e,t,n,i,s,r,u,d){let g=t.textContent??"",c=g.replace(/\s+/g," ").trim();if(!c)return;d.selectNodeContents(t);let h=[...d.getClientRects()].filter(K=>K.width>.5);if(!h.some(u))return;let x=n.textTransform;x==="uppercase"?c=c.toLocaleUpperCase(r):x==="lowercase"?c=c.toLocaleLowerCase(r):x==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(K,pe,L)=>pe+L.toUpperCase()));let w=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=w?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let S=e.measureText("Hg\u0130\u015F"),R=S.fontBoundingBoxAscent,W=S.fontBoundingBoxDescent,A=e.measureText(" ").width,O=c.split(" "),M=0;h.forEach((K,pe)=>{let L="";if(pe===h.length-1)L=O.slice(M).join(" ");else for(;M<O.length;){let k=L?`${L} ${O[M]}`:O[M];if(L&&e.measureText(k).width>K.width+1)break;L=k,M++}if(!L||!u(K))return;let se=pe===0&&!w&&/^\s/.test(g)&&K.width-e.measureText(L).width>A*.5?A:0,_=K.top-s+(K.height-(R+W))/2+R;e.fillText(L,K.left-i+se,_)})}var pn;function Si(e,t,n,i){let s=e.getTransform(),r=s.a,u=s.d,d=Math.max(0,Math.floor(t.x*r+s.e)),g=Math.max(0,Math.floor(t.y*u+s.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*r+s.e))-d,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+s.f))-g;if(c<1||h<1)return;let x=Math.ceil(i*r*3);pn??=document.createElement("canvas"),pn.width=c+2*x,pn.height=h+2*x;let w=pn.getContext("2d");w&&(w.imageSmoothingEnabled=!1,w.drawImage(e.canvas,d,g,c,h,x,x,c,h),w.drawImage(pn,x,x,1,h,0,x,x,h),w.drawImage(pn,x+c-1,x,1,h,x+c,x,x,h),w.drawImage(pn,0,x,c+2*x,1,0,0,c+2*x,x),w.drawImage(pn,0,x+h-1,c+2*x,1,0,x+h,c+2*x,x),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(d,g,c,h),e.filter=`blur(${i*r}px)`,e.drawImage(pn,d-x,g-x),e.restore())}function Ti(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||gn(n,",").length!==1)return null;let i=e.maskSize||"auto",s=e.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,h,x,w)=>`${u*Number(h)/100+(x==="-"?-1:1)*Number(w)}px`);if(d.includes("calc("))return null;let g=Or(d,e.color);return g&&g.kind!=="url"?g:null}var Li=[],xa=0;function Ri(e,t,n,i){let s=e.getTransform(),r=Math.max(0,Math.floor(t.x*s.a+s.e)),u=Math.max(0,Math.floor(t.y*s.d+s.f)),d=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*s.a+s.e))-r,g=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s.d+s.f))-u;if(d<1||g<1)return;let c=Li[xa]??=[document.createElement("canvas"),document.createElement("canvas")],h=c.map(S=>(S.width=d,S.height=g,S.getContext("2d"))),[x,w]=h;if(!x||!w)return void i();x.drawImage(e.canvas,r,u,d,g,0,0,d,g),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),xa++;try{i()}finally{xa--,e.restore()}w.drawImage(e.canvas,r,u,d,g,0,0,d,g);try{for(let[S,R]of[[x,"destination-out"],[w,"destination-in"]])S.globalCompositeOperation=R,S.setTransform(s.a,0,0,s.d,s.e-r+t.x*s.a,s.f-u+t.y*s.d),Dr(S,n,t.w,t.h),S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(r,u,d,g),e.drawImage(c[0],r,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],r,u),e.restore()}function ki(e,t){let n=e.position!=="static",i=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return i?[i<0?0:3,i]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Ci(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let W=new Path2D;return W.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),W}let i=/^inset\((.*)\)$/s.exec(e);if(!i)return null;let[s,r=""]=i[1].split(/\s+round\s+/),u=(W,A)=>W.endsWith("%")?parseFloat(W)/100*A:parseFloat(W)||0,d=s.trim().split(/\s+/),g=u(d[0],t.h),c=u(d[1]??d[0],t.w),h=u(d[2]??d[0],t.h),x=u(d[3]??d[1]??d[0],t.w),w=Math.max(0,t.w-x-c),S=Math.max(0,t.h-g-h),R=new Path2D;return R.roundRect(t.x+x,t.y+g,w,S,Math.min(r?u(r.trim().split(/\s+/)[0],Math.min(w,S)):0,w/2,S/2)),R}var Ai=["Top","Right","Bottom","Left"],Yn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Pr=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,wa;function Pi(e){if(wa?.of===e)return wa.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return wa={of:e,is:t},t}function Ma(e,t,n){let{origin:i,region:s,pinnedIn:r,skip:u,onStale:d,cacheKey:g=document.documentElement.className,found:c}=n,h=i.left,x=i.top,w=[],S=M=>!s||M.right>s.left&&M.left<s.right&&M.bottom>s.top&&M.top<s.bottom,R=Pi(document.documentElement.lang),W=document.createRange(),A=(M,K,pe=!1,L=getComputedStyle(M),se)=>{if(u?.(M)||L.display==="none"||L.visibility==="hidden")return;let _=K*Number(L.opacity);if(_<.01)return;if(!pe&&M!==t&&(L.position==="fixed"||L.position==="sticky")){w.push({element:M,opacity:K}),c?.pinned.push(M);return}let k=()=>{let b=/flex|grid/.test(L.display),z=[];if(L.contentVisibility==="hidden")return;let I=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let q of M.childNodes){if(I!==void 0&&q!==I)continue;if(!(q instanceof Element)){z.push({node:q,childStyle:null,layer:1,z:0});continue}let te=getComputedStyle(q),ne;if(te.position!=="fixed"&&te.position!=="sticky"&&te.display!=="contents"&&(ne=q.getBoundingClientRect(),Pr(ne)||!S(ne)))continue;let[we,Z]=ki(te,b);z.push({node:q,childStyle:te,layer:we,z:Z,rect:ne})}z.sort((q,te)=>q.layer-te.layer||q.z-te.z);for(let{node:q,childStyle:te,rect:ne}of z)te?A(q,_,!1,te,ne):q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=_,Ei(e,q,L,h,x,R,S,W))};if(L.display==="contents"){k();return}let $=se??M.getBoundingClientRect();if(Pr($)||!S($))return;if(c){if(pe)c.touched=!0;else if(!c.loose){let b=M.style;c.loose=L.animationName!=="none"||L.backgroundImage!=="none"&&L.backgroundAttachment.includes("fixed")||!!b&&!!(b.transform||b.translate||b.rotate||b.scale)}}let U={x:$.left-h,y:$.top-x,w:$.width,h:$.height},f=Ci(L.clipPath,U);f&&(e.save(),e.clip(f));try{let b=Ti(L,U);b?Ri(e,U,b,()=>O(M,L,$,U,_,k)):O(M,L,$,U,_,k)}finally{f&&e.restore()}},O=(M,K,pe,L,se,_)=>{let k=bi(K,pe.width,pe.height),$=/blur\(([\d.]+)px\)/.exec(K.backdropFilter);$&&Si(e,L,k,Number($[1])),e.globalAlpha=se;let U=K.backgroundClip!=="text";if(U&&wo(K.backgroundColor)&&(e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,k),e.fillStyle=K.backgroundColor,e.fill()),U&&K.backgroundImage!=="none"){let b={...L};s&&(b.x=Math.max(L.x,s.left-h),b.y=Math.max(L.y,s.top-x),b.w=Math.min(L.x+L.w,s.right-h)-b.x,b.h=Math.min(L.y+L.h,s.bottom-x)-b.y);let z=K.backgroundAttachment.includes("fixed")?{x:-h,y:-x,w:innerWidth,h:innerHeight}:L;e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,k),e.clip(),Mi(e,K,z,b,d),e.restore()}if(K.borderWidth!=="0px"){let b=Ai.map(V=>({width:parseFloat(K[`border${V}Width`])||0,line:K[`border${V}Style`],color:K[`border${V}Color`]})),[z,I,q,te]=b.map(V=>V.width),ne=b.every(V=>V.width===z&&V.line===b[0].line&&V.color===b[0].color),we=[[L.x,L.y],[L.x+L.w,L.y],[L.x+L.w,L.y+L.h],[L.x,L.y+L.h]],Z=[[L.x+te,L.y+z],[L.x+L.w-I,L.y+z],[L.x+L.w-I,L.y+L.h-q],[L.x+te,L.y+L.h-q]];b.forEach(({width:V,line:Ke,color:gt},_e)=>{if(!(!(V>0)||Ke==="none"||!wo(gt)||ne&&_e>0)){if(e.save(),e.beginPath(),ne)e.roundRect(L.x+V/2,L.y+V/2,L.w-V,L.h-V,xi(k,V/2));else{let[Ge,le,ve,Te]=[we[_e],we[(_e+1)%4],Z[(_e+1)%4],Z[_e]];Br(k)&&(e.roundRect(L.x,L.y,L.w,L.h,k),e.clip(),e.beginPath());for(let[lt,ct]of[Yn(Ge,Te),Yn(le,ve),Yn(ve,le),Yn(Te,Ge)])e.lineTo(lt,ct);e.clip(),e.beginPath();let Ae=[(Ge[0]+Te[0])/2,(Ge[1]+Te[1])/2],Ee=[(le[0]+ve[0])/2,(le[1]+ve[1])/2];e.moveTo(...Yn(Ae,Ee)),e.lineTo(...Yn(Ee,Ae))}e.lineWidth=V,e.strokeStyle=gt,e.setLineDash(Ke==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(M instanceof SVGSVGElement){vi(e,M,K.color,L,d,g);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&Kn(M)&&e.drawImage(M,L.x,L.y,L.w,L.h);return}if(M instanceof HTMLImageElement){let b=M.currentSrc||M.src;if(!b)return;let z=M.complete&&M.naturalWidth&&Kn(M,b)?M:Fr(b);ya(z,d)&&Kn(z,b)&&Tr(e,z,z.naturalWidth,z.naturalHeight,L,k,K);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&Kn(M,M.currentSrc)&&Tr(e,M,M.videoWidth,M.videoHeight,L,k,K);return}let f=M!==t&&K.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;f&&(e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,k),e.clip()),_(),f&&e.restore()};A(t,1);for(let M=0;M<w.length;M++){if(r){let K=w[M].element.getBoundingClientRect();if(!(K.right>r.left&&K.left<r.right&&K.bottom>r.top&&K.top<r.bottom))continue}A(w[M].element,w[M].opacity,!0)}e.globalAlpha=1}function Gr(e,t,n,i,s){Ma(e,t,{...s,origin:n,region:{left:n.left-i,top:n.top-i,right:n.left+n.width+i,bottom:n.top+n.height+i}})}function st(e,t,{omega:n,zeta:i},s){let r=e.x-t;if(i>.9995){let g=e.v+n*r,c=Math.exp(-n*s);e.x=t+(r+g*s)*c,e.v=(e.v-n*g*s)*c}else{let g=n*Math.sqrt(1-i*i),c=(e.v+i*n*r)/g,h=Math.exp(-i*n*s),x=Math.cos(g*s),w=Math.sin(g*s),S=(r*x+c*w)*h;e.x=t+S,e.v=h*g*(c*x-r*w)-i*n*S}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var Pn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ce={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},vo={...Pn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Bi={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},qo={...Pn,stack:3.5,hold:.5},Ir={...vo,stack:qo.stack,hold:qo.hold},Lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},yo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Ze={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},sn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Fi(e){return sn.on?Math.min(Math.max(sn.reach*e,sn.reachMin),Math.max(sn.reachMin,sn.reachMax)):0}var Bn=new WeakSet,Mo={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},Oi="default";var zr=e=>e??Oi,Vo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Hr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Ur={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},de={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},Ye={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},me=(e,t,n)=>e+(t-e)*n,ee=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),De=(e,t,n)=>{let i=ee((n-e)/(t-e));return i*i*(3-2*i)},Wr=(e,t,n)=>[me(e[0],t[0],n),me(e[1],t[1],n),me(e[2],t[2],n)],$r=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Di=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),Gi=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function _r(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Di(n)&&Gi(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Hi=120,Nr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ni=`#version 300 es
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
`;function Ui(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,a)=>{let m=t.createShader(o);return m?(t.shaderSource(m,a),t.compileShader(m),m):null},i=n(t.VERTEX_SHADER,Ni),s=n(t.FRAGMENT_SHADER,zi),r=t.createProgram();if(!i||!s||!r)return null;if(t.attachShader(r,i),t.attachShader(r,s),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){for(let o of[i,s])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(r,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},g=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let a=t.createTexture();return t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),g(o),o&&t.generateMipmap(t.TEXTURE_2D),a},h=d(),x=(o,a,m,p)=>o.tex&&o.w===a&&o.h===m?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),g(p),t.texStorage2D(t.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(a,m)))+1:1,t.RGBA8,a,m),o.w=a,o.h=m,!0),w=(o,a,m,p)=>{let E=a.width,y=a.height;if(x(o,E,y,m)&&(p=null),p&&h.ctx){let l=Math.min(E,Math.max(h.canvas.width,p.w)),N=Math.min(y,Math.max(h.canvas.height,p.h));(h.canvas.width!==l||h.canvas.height!==N)&&(h.canvas.width=l,h.canvas.height=N),p={x:Math.min(p.x,E-l),y:Math.min(p.y,y-N),w:l,h:N};let X=h.ctx;X.globalCompositeOperation="copy",X.imageSmoothingEnabled=!1,X.drawImage(a,p.x,p.y,p.w,p.h,0,0,p.w,p.h),t.texSubImage2D(t.TEXTURE_2D,0,p.x,y-p.y-p.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else p=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,a);return m&&t.generateMipmap(t.TEXTURE_2D),p??null},S=d(),R=d();if(!S.ctx||!R.ctx)return null;let W=12,A=new Map,O=0,M=(o,a)=>{let m=d();return m.canvas.width=o,m.canvas.height=a,m},K=(o,a,m,p)=>{let E=`${o}x${a}|${m}x${p}`,y=A.get(E);if(!y){if(A.size>=W){let l="",N=1/0;for(let[j,ie]of A)ie.used<N&&([l,N]=[j,ie.used]);let X=A.get(l);for(let j of X?[X.back,X.front]:[])j&&(j.canvas.width=j.canvas.height=0);A.delete(l)}A.set(E,y={back:M(o,a),front:null,used:0})}return m&&!y.front&&(y.front=M(m,p)),y.used=++O,y},pe={most:2},L=(o,a)=>{let m=o.refraction;if(!m||o.blob?.material||ee(m.blurMix??1)<1)return 0;let p=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*a;return p>0?ee(Math.floor(Math.log2(p*.8)-.5),0,pe.most):0},se=new Map,_=d();if(!_.ctx)return null;let k=[],$=new Map,U=.5,f=new Set,b=.25,z=2,I=document.createElement("canvas"),q=I.getContext("2d",{willReadFrequently:!0}),te=o=>{if(!q)return null;let a=Math.max(1,Math.round(o.width*b)),m=Math.max(1,Math.round(o.height*b));return(I.width<a||I.height<m)&&(I.width=Math.max(I.width,a),I.height=Math.max(I.height,m)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(o,0,0,o.width,o.height,0,0,a,m),q.getImageData(0,0,a,m).data},ne=(o,a)=>{if(o.length!==a.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-a[m])>z)return!0;return!1},we,Z=()=>{if(we!==void 0)return we;we=null;let o=n(t.FRAGMENT_SHADER,Ii),a=t.createProgram(),m=t.createFramebuffer();return!o||!a||!m||(t.attachShader(a,i),t.attachShader(a,o),t.bindAttribLocation(a,u,"a"),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))?null:(t.useProgram(a),t.uniform1i(t.getUniformLocation(a,"uWas"),4),t.uniform1i(t.getUniformLocation(a,"uNext"),5),t.useProgram(r),we={program:a,at:t.getUniformLocation(a,"uMix"),fbo:m,sure:!1})},V=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},Ke=(o,a,m,p)=>{let E=Z();if(!E)return V(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),x(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,E.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!E.sure&&(E.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),we=null,V(o);t.viewport(0,0,o.w,o.h),t.useProgram(E.program),t.uniform4f(E.at,o.dx,o.dy,a,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(r),t.viewport(0,0,m,p),t.generateMipmap(t.TEXTURE_2D)},gt=400,_e=2e3,Ge=!1,le=!1,ve={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.activeTexture(t.TEXTURE0);let Te=120,Ae={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(r,"uBack"),0),t.uniform1i(t.getUniformLocation(r,"uFront"),1),t.uniform1i(t.getUniformLocation(r,"uAround"),2);let Ee={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(r,"uFrostPic"),3);let lt=t.getUniformLocation(r,"uFrostPass"),ct=0,ye={tex:null,fbo:null,w:0,h:0,broken:!1},Rt=(o,a)=>{if(ye.broken)return!1;if(ye.tex&&ye.w>=o&&ye.h>=a)return!0;let m=Math.max(ye.w,o),p=Math.max(ye.h,a);return ye.tex&&t.deleteTexture(ye.tex),ye.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ye.tex),g(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,m,p),ye.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye.tex,0),ye.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),ye.w=m,ye.h=p,!ye.broken},Xe=new Map,tn=o=>(Xe.has(o)||Xe.set(o,t.getUniformLocation(r,o)),Xe.get(o)??null),Ue=[],wt=[],Yt=[],H=(o,a,m,p,E)=>{wt.push(o),Yt.push(m===void 0?1:p===void 0?2:E===void 0?3:4),Ue.push(a,m??0,p??0,E??0)},xn=new Map,Mt=()=>{for(let o=0;o<wt.length;o++){let a=o*4,m=Ue[a],p=Ue[a+1],E=Ue[a+2],y=Ue[a+3],l=xn.get(wt[o]);if(l&&l[0]===m&&l[1]===p&&l[2]===E&&l[3]===y)continue;l?[l[0],l[1],l[2],l[3]]=[m,p,E,y]:xn.set(wt[o],l=[m,p,E,y]);let N=tn(wt[o]);Yt[o]===1?t.uniform1f(N,m):Yt[o]===2?t.uniform2f(N,m,p):Yt[o]===3?t.uniform3f(N,m,p,E):t.uniform4f(N,m,p,E,y)}},Pt=new WeakMap,je=new Set,Ht=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Nt=document.createElement("canvas");Nt.width=Nt.height=1;let ht=Nt.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ut=new Map,We=o=>{if(!ht)return[1,1,1,1];let a=Kt.test(o)&&!/currentcolor/i.test(o),m=a?ut.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let p=document.createElement("span");p.style.color=o,document.body.appendChild(p);let E=getComputedStyle(p).color;p.remove(),ht.clearRect(0,0,1,1),ht.fillStyle=E,ht.fillRect(0,0,1,1);let[y,l,N,X]=ht.getImageData(0,0,1,1).data;return a&&(ut.size>400&&ut.clear(),ut.set(o,[y/255,l/255,N/255,X/255])),[y/255,l/255,N/255,X/255]},Le={x:0,y:0,active:!1,moved:!1,mix:0},Ne={x:0,y:0,over:null,id:-1},et=new Map,ln=!1,Je=o=>o.canvas.parentElement,cn=o=>!!o.blob&&Math.abs(Ne.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(Ne.y-(o.sy+o.blob.y))<=o.blob.hy,Fn=(o,a)=>{if((Math.abs(Ne.x-a.sx)>a.hx||Math.abs(Ne.y-a.sy)>a.hy)&&!cn(a))return!1;if(a.free)return!0;let m=Je(o);return!!m&&Ne.over instanceof Node&&m.contains(Ne.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Zn=o=>{let a=Je(o);for(let[m,p]of et){let E=Je(m);if(m!==o&&!p.free&&m.visible&&a&&E&&E!==a&&a.contains(E)&&Fn(m,p))return!1}return!0},Wt=(o,a,m)=>{let p=et.get(o);if(!p)return!1;let E=p.press||p.key,y=Lt.on&&E?Lt.press:0;if(m){let l=p.glow.x!==y;return p.glow.x=y,p.glow.v=0,l}return st(p.glow,y,E?{omega:2*Math.PI/Math.max(Lt.rise,.01),zeta:ee(1-Lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Lt.fade,.01),zeta:1},a)},eo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Pe=new Map,nn=(o,a=!1)=>{if(a)return{...nn(o),...Bi};if(o<=0)return Pn;if(o>=1)return vo;let m={...Pn};for(let p of Object.keys(m))m[p]=me(Pn[p],vo[p],o);return m},Tn=(o,a,m,p,E,y=!1,l=!1)=>{let N=Je(o);if(!N)return null;let X=Pe.get(o);X||Pe.set(o,X={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let j=N.getBoundingClientRect();X.glow.x<.08&&(X.spread.x=X.spread.v=0),X.x=a===void 0?0:ee(a-(j.left+j.width/2),-j.width/2,j.width/2),X.y=m===void 0?0:ee(m-(j.top+j.height/2),-j.height/2,j.height/2),X.choice=!!p,X.halo=y,X.brief=l,X.height=(p??E??N).offsetHeight,X.small=p?0:1-De(2,2.4,(E??N).offsetWidth/Math.max(X.height,1));let ie=nn(X.small,X.brief);return X.level=Math.min(Math.max(X.glow.x,0)+(p?ie.select:1),ie.stack),X.hold=ie.hold,B(),X},to=(o,a,m)=>{let p=Pe.get(o);if(!p)return!1;if(m){let j=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,j}let E=p.by!==-1||p.key||p.hold>0,y=p.hold>0;p.hold=Math.max(0,p.hold-a);let l=nn(p.small,p.brief),N=st(p.glow,E?p.level:0,{omega:E?l.riseSpeed:l.fadeSpeed,zeta:1},a),X=st(p.spread,E||p.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},a);return y||N||X&&p.glow.x>.004},To=o=>{let a=Pe.get(o);if(!a||a.glow.x<=.004)return;let m=nn(a.small,a.brief),p=Math.max(.5,o.grow??1),E=ee(a.spread.x),y=a.choice?m.selectReach+m.selectSpread*E:m.reach+m.spread*E;return{x:a.x/p,y:a.y/p,r:a.height*y,amount:Math.max(0,a.glow.x)*m.amount,blob:1,halo:a.halo?{around:"body",amount:m.halo}:void 0}},Bt=new Map,Lo=o=>{let a=Bt.get(o);return a||Bt.set(o,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},no=(o,a)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-a.x.x,y:m.top+m.height/2-a.y.x}},On=(o,a)=>{a.by=null,o.held=!1},Ro=(o,a,m)=>{let p=Bt.get(o);if(!p&&o.grow===void 0)return!1;let E=Je(o);if(!E)return!1;let y=p??Lo(o);y.by&&(o.pull!==!0||!Ze.on)&&On(o,y);let l=1,N=1,X=!1;if(m)y.x.x=y.x.v=y.y.x=y.y.v=y.driftX=y.driftY=0;else if(y.by||y.x.x!==0||y.y.x!==0||y.x.v!==0||y.y.v!==0||y.driftX!==0||y.driftY!==0){let at=Math.max(E.offsetWidth,1),Oe=Math.max(E.offsetHeight,1),qe=Math.max(at,Oe),dt=qe<=Ze.smallUntil,bt=0,nt=0,Se=y.by;if(Se){let pt=no(E,y),Gn=dt?Se.nowX-Se.x-(pt.x-Se.cx):Se.nowX-ee(Se.nowX,pt.x-at/2,pt.x+at/2),Hn=dt?Se.nowY-Se.y-(pt.y-Se.cy):Se.nowY-ee(Se.nowY,pt.y-Oe/2,pt.y+Oe/2),so=dt?Ze.smallReach+Ze.smallReachPerPx*qe:Math.min(Ze.reachMax,Ze.reach+Ze.reachPerPx*qe);bt=Hr(Gn,so,Ze.resistance),nt=Hr(Hn,so,Ze.resistance),a>0&&(y.driftX+=((pt.x-Se.lastX)/a-y.driftX)*Math.min(1,a*Ze.driftIn),y.driftY+=((pt.y-Se.lastY)/a-y.driftY)*Math.min(1,a*Ze.driftIn)),Se.lastX=pt.x,Se.lastY=pt.y}else y.driftX=Math.abs(y.driftX)<1?0:y.driftX*Math.exp(-a*Ze.driftOut),y.driftY=Math.abs(y.driftY)<1?0:y.driftY*Math.exp(-a*Ze.driftOut);let jt=Se?{omega:2*Math.PI/(Ze.follow+Ze.followPerPx*Se.size),zeta:1}:{omega:2*Math.PI/Ze.release,zeta:1-Ze.releaseBounce},Rn=st(y.x,bt,jt,a),ao=st(y.y,nt,jt,a),Ao=dt?Ze.smallStretchMax:Ze.stretchMax,Ct=(pt,Gn,Hn)=>Math.min(Ao,Ze.stretch*Math.abs(pt.x)/Gn+Ze.stretchPerSpeed*Math.abs(pt.v)+Ze.stretchPerDrift*Math.abs(Hn)),un=Ct(y.x,at,y.driftX),ro=Ct(y.y,Oe,y.driftY);l=(1+un)/Math.sqrt(1+ro),N=(1+ro)/Math.sqrt(1+un),X=!!Se||Rn||ao||y.driftX!==0||y.driftY!==0}let j=Math.abs(y.x.x)>.01||Math.abs(y.y.x)>.01,ie=`${y.x.x.toFixed(3)}px`,ce=`${y.y.x.toFixed(3)}px`,T=j?y.own?`calc(${y.own[0]} + ${ie}) calc(${y.own[1]??"0px"} + ${ce})`:`${ie} ${ce}`:"",re=o.grow??1,xe=Math.abs(l-1)<1e-4&&Math.abs(N-1)<1e-4,oe=xe?re===1?"":re.toFixed(4):`${(re*l).toFixed(5)} ${(re*N).toFixed(5)}`;(T!==y.moved||oe!==y.scaled)&&(X=!0),T!==y.moved&&(E.style.translate=y.moved=T),oe!==y.scaled&&(E.style.scale=y.scaled=oe);let ze=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ze.x=j?y.x.x:0,ze.y=j?y.y.x:0,ze.sx=xe?1:l,ze.sy=xe?1:N,X},ko=o=>{let a=Le.x-o.screenX,m=Le.y-o.screenY,p=Math.hypot(a,m),E=o.cursorLight?Le.mix:0;return{aim:E>0&&p>.5?Math.round(Math.atan2(m,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:E}},Dn=(o,a)=>{let m=Lt.on&&a.pointerLight!==!1?ee(o.glow.x):0;if(m<=0)return null;let p=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],E=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(a.hx,a.hy),y=ee(Lt.size*2*E,Lt.sizeMin,Math.max(Lt.sizeMin,Lt.sizeMax));return[o.x,o.y,y,m*ee(me(Lt.strengthDark,Lt.strength,De(.25,.6,p)))]},Ln=4,oo=Array.from({length:Ln},(o,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${a}]`)),Co=Array.from({length:Ln},(o,a)=>`uNearPair[${a}]`),wn=oo[0].length*4+2,vn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ee((1-o.refraction.frost)/.4):0,Pa=o=>{let a=o.reflection?ee(o.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0;return{deep:Math.max(.01,Ce.depth)*Math.max(1,Math.min(o.hx,o.hy,a||1/0)),reach:vn(o)>0&&o.reflection?a:0,soft:Math.max(0,Ce.soft)*a}},$t=new Map,v=new Set,C=!1,P=(o,a)=>{let m=Je(o);if(!m||!a||a.width<2||a.height<2)return null;let p=a.scale&&a.scale>0?a.scale:1,E=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),y=a.refraction?(a.band??0)*a.unit:0;return{v:o,m:a,host:m,g:p,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*p,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*p,hy:Math.max(a.hy,.5*a.unit)*p,r:E*p,fr:Math.min(Math.max(E,y),Math.max(0,Math.min(a.hx,a.hy)-.5))*p,rest:Hi*a.unit*p,du:a.unit*p}},D=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,J=(o,a,m,p,E)=>{let y=1/o.du,l=a.m,N=l.refraction,X=l.border?Math.max(0,l.borderWidth??1):0,j=l.border??l.color;E.push((a.x-o.sx)*y,(a.y-o.sy)*y,a.hx*y,a.hy*y),E.push(a.r*y,a.fr*y,Math.max(m*y,.001),Math.max(l.bevel,2)*a.du*y),E.push(l.color[0],l.color[1],l.color[2],N?ee(N.frost):0),E.push(j[0],j[1],j[2],X>0?ee(l.borderAlpha??1):0),E.push((N?.refract??0)*a.du*y,N?1:0,X*a.g*y,ko(l).aim),E.push(l.shadow*l.strength,l.shadowSoftness*a.du*y,l.shadowOffset*a.du*y,a.du*y);let ie=Pa(l),ce=vn(o.m);E.push(ie.deep*a.g*y,ie.reach*a.g*y,ie.soft*a.g*y,ce>0?vn(l)/ce:0);let T=l.glow??To(a.v);T?E.push((a.sx+T.x*a.g-o.sx)*y,(a.sy+T.y*a.g-o.sy)*y,T.r*a.g*y,Math.max(0,T.amount)):E.push(0,0,1,0);let re=et.get(a.v),xe=re?Dn(re,l):null;xe?E.push((a.sx+xe[0]*a.g-o.sx)*y,(a.sy+xe[1]*a.g-o.sy)*y,xe[2]*a.g*y,xe[3]):E.push(0,0,1,0);let[oe,ze]=[D(o.host),D(a.host)];E.push((oe!==ze?ze>oe:o.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},he=o=>{let a=[],m=new Set;for(let l of je){if(l.button!==!0||!l.visible)continue;m.add(l);let N=o.get(l);N===void 0&&o.set(l,N=l.lens(!1));let X=P(l,N);X&&a.push(X)}v=m;let p=new Set,E=new Set,y=new Set;for(let l of a){let N=[];for(let T of a){if(T===l||l.host.contains(T.host)||T.host.contains(l.host))continue;let re=Fi(Math.min(l.rest,T.rest));if(re<=0)continue;let xe=Math.max(Math.abs(T.x-l.x)-l.hx-T.hx,Math.abs(T.y-l.y)-l.hy-T.hy),oe=re*(1-De(.5,1,xe/re));oe>.05&&N.push({b:T,gap:xe,k:oe,join:(1-De(re/4,re/2,xe))*ee(sn.light)})}N.sort((T,re)=>T.gap-re.gap);let X=[],j=[];for(let{b:T,k:re,join:xe}of N.slice(0,Ln))J(l,T,re,xe,X),j.push(T.host);let ie=$t.get(l.v);((ie?.length??0)!==X.length||X.some((T,re)=>T!==ie[re]))&&p.add(l.v),X.length?($t.set(l.v,X),y.add(l.v)):$t.delete(l.v);let ce=l.v.near??[];(ce.length!==j.length||j.some(T=>!ce.includes(T)))&&(l.v.near=j.length?j:void 0,E.add(l.v))}for(let l of[...$t.keys()])y.has(l)||($t.delete(l),p.add(l));return{changed:p,regrouped:E}},Y={grain:32,most:.85},Me=(o,a,m,p,E,y)=>{let l=a.refraction;if(!l?.part||y||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||a.droplets?.length||o.button===!0&&sn.on&&$t.get(o)?.length)return null;let N=a.unit,X=l.magnify>=0?1:1/(1+l.magnify),j=Math.max(a.hx,N/2)+2,ie=Math.max(a.hy,N/2)+2,ce=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*N,T=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(N*m/2.27,.001)),re=2**(Math.ceil(Math.max(T,0))+2)+4,xe=(qe,dt,bt)=>{let nt=Math.max(0,Math.floor(ee(qe*m,0,bt)-re)),Se=Math.min(bt,Math.ceil(ee(dt*m,0,bt)+re)),jt=Math.min(bt,Math.ceil((Se-nt)/Y.grain)*Y.grain);return[Math.max(0,Math.min(nt,bt-jt)),jt]},[oe,ze]=xe(a.cx+Math.min(0,X*(a.bodyX-j))-ce,a.cx+Math.max(0,X*(a.bodyX+j))+ce,p),[at,Oe]=xe(a.cy-X*ie-ce,a.cy+X*ie+ce,E);return ze*Oe<Y.most*p*E?{x:oe,y:at,w:ze,h:Oe}:null},Qe=(o,a)=>!o||!!a&&o.x<=a.x&&o.y<=a.y&&o.x+o.w>=a.x+a.w&&o.y+o.h>=a.y+a.h,be={pad:3,most:.85},Re=(o,a,m,p,E,y)=>{if(E||y||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,N=Math.max(o.hx/l,.5),X=Math.max(o.hy/l,.5),j=N,ie=X,ce=X;if(o.shadow*o.strength>0){let qe=o.shadowSoftness,dt=o.shadowOffset;if(!(qe>0)||!Number.isFinite(dt))return null;j=N+1.5*qe,ie=X+Math.max(0,qe-dt,1.5*qe-1.6*dt),ce=X+Math.max(0,qe+dt,1.5*qe+1.6*dt)}let T=l*a,re=(o.cx+o.bodyX)/l,xe=o.cy/l,oe=Math.max(0,Math.floor((re-j)*T)-be.pad),ze=Math.min(m,Math.ceil((re+j)*T)+be.pad),at=Math.max(0,Math.floor((xe-ie)*T)-be.pad),Oe=Math.min(p,Math.ceil((xe+ce)*T)+be.pad);return ze>oe&&Oe>at&&(ze-oe)*(Oe-at)<be.most*m*p?{x:oe,y:at,w:ze-oe,h:Oe-at}:null},fe=(o,a,m,p,E=!1,y=!1)=>{let l=p!==void 0?p:o.lens(a),N=Pt.get(o);if(N||Pt.set(o,N={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),N.sent.length=0;return}let X=`${l.left}|${l.top}|${l.width}|${l.height}`;if(X!==N.box){N.box=X;let G=o.canvas.style;G.left=`${l.left}px`,G.top=`${l.top}px`,G.width=`${l.width}px`,G.height=`${l.height}px`}let j=Math.min(window.devicePixelRatio||1,2),ie=Math.max(2,Math.round(l.width*j)),ce=Math.max(2,Math.round(l.height*j));(o.canvas.width!==ie||o.canvas.height!==ce)&&(o.canvas.width=ie,o.canvas.height=ce,N.sent.length=0);let T=l.unit,re=l.refraction,xe=!0,oe,ze,at=!!re&&re.paint.length>1,Oe=L(l,j),qe=re?.part?Me(o,l,j,ie,ce,Oe):null;if(re){oe=se.get(o),oe||se.set(o,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let G=performance.now(),St=oe.w===ie&&oe.h===ce&&oe.skip===Oe,vt=Qe(oe.held,qe);Le.active&&Math.abs(Le.x-l.screenX)<=l.width/2+Ae.reach&&Math.abs(Le.y-l.screenY)<=l.height/2+Ae.reach&&(oe.near=G);let Dt=y&&G-oe.near>Ae.after;if(xe=!m&&St&&vt&&(E||Dt||G-oe.at<Te),!xe){let Jt=Oe?Math.max(2,Math.ceil(ie/2**Oe)):ie,Qt=Oe?Math.max(2,Math.ceil(ce/2**Oe)):ce,rt=K(Jt,Qt,at?ie:0,at?ce:0);rt.back.ctx.setTransform(1,0,0,1,0,0),rt.back.ctx.clearRect(0,0,Jt,Qt),Oe?rt.back.ctx.setTransform(Jt/l.width,0,0,Qt/l.height,0,0):rt.back.ctx.setTransform(j,0,0,j,0,0),at&&rt.front&&(rt.front.ctx.setTransform(1,0,0,1,0,0),rt.front.ctx.clearRect(0,0,ie,ce),rt.front.ctx.setTransform(j,0,0,j,0,0)),xe=re.paint(rt.back.ctx,(rt.front??R).ctx)===!1&&St&&vt,xe||(ze=rt,oe.w=ie,oe.h=ce,oe.skip=Oe,oe.at=G)}}Ue.length=wt.length=Yt.length=0;let dt=re?ee((1-re.frost)/.4):0,bt=l.strength*Math.max(0,l.tune?.mirror??1)*dt,nt=bt>.001?l.reflection:void 0;if(a&&l.reflection&&!nt){let G=$.get(o);G&&(G.due=!0)}let Se,jt=!1,Rn,ao=-1;if(nt){let G=$.get(o);G||(Ce.fade>0&&Z(),$.set(o,G={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Rn=G;let St=G,vt=ee(nt.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)),Dt=Math.max(2,Math.ceil((l.width+2*vt)*U)),Jt=Math.max(2,Math.ceil((l.height+2*vt)*U)),Qt=performance.now();if((a||nt.live&&m||G.w!==Dt||G.h!==Jt||G.reach!==vt)&&(G.due=!0),!(G.due&&G.w&&o.around==="moving"&&!nt.live)){if(G.due&&G.w&&Ge&&!nt.live&&Qt-G.at<_e)G.busy=!0;else if(G.due&&G.w&&Qt-G.at<gt)G.timer||(G.timer=window.setTimeout(()=>{St.timer=0,$.get(o)===St&&(o.repaint=!0,B())},gt-(Qt-G.at)));else if(G.due){G.due=!1,(_.canvas.width!==Dt||_.canvas.height!==Jt)&&(_.canvas.width=Dt,_.canvas.height=Jt);let rt=_.ctx;rt.setTransform(1,0,0,1,0,0),rt.clearRect(0,0,Dt,Jt),rt.setTransform(U,0,0,U,vt*U,vt*U),nt.paint(rt,vt),Se=G,G.since&&Qt-G.since>=G.over&&V(G);let Ia=Math.max(0,nt.live?Math.min(Ce.fade,gt):Ce.fade),za=G.pic.tex!==null&&G.w===Dt&&G.h===Jt&&G.reach===vt,ta=Ia>0?te(_.canvas):null;za&&ta&&G.glance&&ne(ta,G.glance)&&Z()?(jt=!0,G.since=Qt,G.over=Ia,G.even=!!nt.live,G.dx=(l.left-G.left)*U/Dt,G.dy=-(l.top-G.top)*U/Jt):za||(G.since=0),G.glance=ta,G.w=Dt,G.h=Jt,G.at=Qt,G.left=l.left,G.top=l.top,G.reach=vt,k.push(G),xe=!1}}if(G.since){xe=!1;let rt=(Qt-G.since)/G.over;ao=rt>=1?1:G.even?rt:.5-.5*Math.cos(Math.PI*rt),rt<1&&f.add(o)}H("uAroundBox",(G.left-l.left-G.reach)/T,(G.top-l.top-G.reach)/T,G.w/U/T,G.h/U/T),H("uAroundScale",U*T),H("uReach",vt/T)}else H("uAroundBox",0,0,1,1),H("uAroundScale",1),H("uReach",0);H("uTextured",re?1:0),H("uRefract",re?.refract??0),H("uMag",re?.magnify??0),H("uDisp",re?.dispersion??0),H("uBlurCenter",re?.blurCenter??0),H("uBlurEdge",re?.blurEdge??0),H("uBlurShift",Math.log2(Math.max(T*j/2.27,.001))),H("uFrost",re?.frost??0),H("uBackSkip",Oe),H("uFrostBlur",Math.max(0,re?.blur??0)/T),H("uFrostMix",ee(re?.blurMix??1));let Ao=Math.max(0,re?.radial??0);H("uRadial",Ao*window.innerWidth/T,Ao*window.innerHeight/T);let Ct=re?.bezel&&re.bezel.depth>0?re.bezel:void 0;H("uBezel",Ct?Ct.depth/T:0,Ct?Ct.bend/T:0,Ct?ee(Ct.zoom??1,.25,8):1,Ct?Math.max(0,Ct.split??0):0),H("uBezelShine",Ct?ee(Ct.shine??0):0),H("uCssPx",1/T),H("uSize",ie,ce),H("uUnit",T*j),H("uDevicePx",1/(T*j)),H("uCenter",l.cx/T,l.cy/T),H("uHalf",Math.max(l.hx/T,.5),Math.max(l.hy/T,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/T);H("uRadius",un);let ro=re?Ct?Ct.depth/T:l.band??0:0;H("uBand",ro);let pt=G=>Math.min(Math.max(G,ro),Math.max(0,(Math.min(l.hx,l.hy)-.5)/T));H("uFieldRadius",pt(un));let[Gn,Hn,so,Ba]=l.corners?l.corners.map(G=>Math.max(0,Math.min(G,l.hx-.5,l.hy-.5)/T)):[un,un,un,un];H("uCorners",Gn,Hn,so,Ba),H("uFieldCorners",pt(Gn),pt(Hn),pt(so),pt(Ba)),H("uBodyX",l.bodyX/T),H("uDrop",(l.droplet?.x??0)/T,(l.droplet?.r??0)/T,(l.droplet?.k??0)/T);let Nn=l.droplets,Fa=Nn?Math.min(Nr.length,Nn.length):0;H("uDropCount",Fa);for(let G=0;G<Fa;G++)H(Nr[G],Nn[G].x/T,Nn[G].y/T,Nn[G].r/T,Nn[G].k/T);let xt=l.blob;H("uBlob",(xt?.x??0)/T,(xt?.y??0)/T,(xt?.hx??0)/T,(xt?.hy??0)/T),H("uBlobShape",(xt?.r??0)/T,(xt?.k??0)/T),H("uBlobNeck",(xt?.neck?.x??0)/T,(xt?.neck?.w??0)/T),H("uBlobFade",xt?.fade?.amount??0,xt?.fade?.reach??.5);let on=xt?.material;H("uBlobMat",ee(on?.frost??0),Math.max(0,on?.blur??0)/T,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),H("uBlobLine",Math.max(0,on?.borderWidth??0)/T,ee(on?.borderAlpha??0),on?1:0,ee(on?.borderShade??1));let Qo=on?.color??l.color;H("uBlobLook",Qo[0],Qo[1],Qo[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),H("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};H("uRim",.55*l.strength*(Xt.rim??1)),H("uCaustic",.08*l.strength*(Xt.caustic??1)),H("uInner",.1*l.strength*(Xt.inner??1)),H("uTopRefl",.3*l.strength*(Xt.reflection??1)),H("uTopBase",.02*l.strength*(Xt.reflection??1)),H("uRimWidth",Math.max(.05,Xt.rimWidth??1)),H("uFresnel",.02*(Xt.fresnel??1));let Oa=l.reflection?ee(l.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0,bs=Math.max(.01,Ce.depth)*Math.max(1,Math.min(l.hx,l.hy,Oa||1/0))/T;H("uMirror",ee(Ce.line)*bt,Ce.band*bt,bs,ee(Ce.dim)),H("uSoft",Math.max(0,Ce.soft)*Oa/T);let Zo=Math.max(Ce.near+Ce.mid+Ce.far,.001);H("uSeen",Ce.near/Zo,Ce.mid/Zo,Ce.far/Zo,Math.max(0,Ce.gain)),H("uBounce",Math.max(0,Ce.bounce),ee(Ce.tint)*dt),H("uFall",Math.max(.05,Ce.fall)),H("uUnder",Math.max(0,Ce.under),Math.max(Ce.under+.001,Ce.underFull)),H("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),H("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),H("uSaturation",Math.max(0,Xt.saturation??1)),H("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),H("uShadow",l.shadow*l.strength),H("uShadowSoft",l.shadowSoftness),H("uShadowOffset",l.shadowOffset),H("uShadowFlush",l.shadowFlush?1:0),H("uSurface",...l.surface),H("uColor",...l.color),H("uEdgeClear",l.edgeClear),H("uBorder",...l.border??l.color);let ea=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;H("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+ea)/T:0),H("uOutline",...l.outline?.color??l.color,ea?ee(l.outline.alpha):0),H("uOutlineWidth",ea/T),H("uBorderAlpha",ee(l.borderAlpha??1));let{aim:Da,mix:xs}=ko(l);H("uLightDir",Math.cos(Da),Math.sin(Da)),H("uLightMix",xs);let dn=l.glow??To(o);H("uGlow",(dn?.x??0)/T,(dn?.y??0)/T,(dn?.r??0)/T,Math.max(0,dn?.amount??0)),H("uGlowHalo",dn?.halo?dn.halo.around==="blob"&&xt?2:1:0,ee(dn?.halo?.amount??0)),H("uGlowBlob",ee(dn?.blob??1));let Ve=et.get(o),kn=l.lightOf&&l.lightOf!==o?et.get(l.lightOf):void 0;if(kn)Ve={...kn,x:kn.x+kn.sx-kn.bodyX-l.screenX,y:kn.y+kn.sy-l.screenY};else if(Lt.on&&l.pointerLight!==!1){if(!Ve){let St=Je(o);Ve={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!St&&getComputedStyle(St).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},et.set(o,Ve)}Ve.sx=l.screenX+l.bodyX,Ve.sy=l.screenY,Ve.hx=l.hx,Ve.hy=l.hy,Ve.bodyX=l.bodyX,Ve.blob=xt?{x:xt.x,y:xt.y,hx:xt.hx,hy:xt.hy}:null;let G=Ve.press||Ne.id!==-1&&Fn(o,Ve)&&Zn(o);G!==Ve.press&&(ln=!0,G&&(Ve.x=Ne.x-l.screenX,Ve.y=Ne.y-l.screenY,Ve.onBlob=cn(Ve)&&(Math.abs(Ne.x-Ve.sx)>Ve.hx||Math.abs(Ne.y-Ve.sy)>Ve.hy))),Ve.press=G}let io=Ve?Dn(Ve,l):null;io?H("uLight",io[0]/T,io[1]/T,io[2]/T,io[3]):H("uLight",0,0,1,0);let Mn=o.button===!0&&sn.on?$t.get(o):void 0,Po=Mn?Math.min(Ln,Mn.length/wn):0;H("uNearCount",Po),Po&&H("uNearFade",Math.max(.01,sn.lightFade));for(let G=0;G<Po;G++){let St=oo[G];for(let vt=0;vt<St.length;vt++){let Dt=G*wn+vt*4;H(St[vt],Mn[Dt],Mn[Dt+1],Mn[Dt+2],Mn[Dt+3])}H(Co[G],Mn[G*wn+wn-2],Mn[G*wn+wn-1])}if(xe&&N.sent.length===Ue.length&&Ue.every((G,St)=>G===N.sent[St]))return;N.sent=Ue.slice(),(e.width<ie||e.height<ce)&&(e.width=Math.max(e.width,ie),e.height=Math.max(e.height,ce)),t.viewport(0,0,ie,ce),t.activeTexture(t.TEXTURE0),oe&&ze?oe.held=w(oe.back,ze.back.canvas,!0,qe):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??ve.back),t.activeTexture(t.TEXTURE1),oe&&ze?.front&&at?w(oe.front,ze.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,at&&oe?.front.tex||ve.front),Se&&jt?([Se.pic,Se.was]=[Se.was,Se.pic],t.activeTexture(t.TEXTURE5),w(Se.next,_.canvas,!0)):Se&&(t.activeTexture(Se.since?t.TEXTURE5:t.TEXTURE2),w(Se.since?Se.next:Se.pic,_.canvas,!0)),Rn?.since&&(ao>=1?V(Rn):Ke(Rn,ao,ie,ce)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Rn?.pic.tex||ve.back),Mt();let Ga=re&&!xt?.material?Math.max(0,re.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*j:0,hn=Ga>=Ee.sigma&&4*l.hx*l.hy*j*j>=Ee.area?Math.min(Ee.most,Math.floor(Ga/Ee.texel)):0,Ha=hn>=2?Math.ceil(ie/hn)+1:0,Na=hn>=2?Math.ceil(ce/hn)+1:0;if(hn>=2&&Rt(Ha,Na)){let G=1/(hn*ye.w),St=1/(hn*ye.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Ha,Na),t.uniform4f(lt,1,hn,G,St),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,ie,ce),t.bindTexture(t.TEXTURE_2D,ye.tex),t.uniform4f(lt,2,hn,G,St),ct=2}else ct&&(t.uniform4f(lt,0,1,0,0),ct=0);let At=Re(l,j,ie,ce,Po,!!dn?.halo);At&&(t.enable(t.SCISSOR_TEST),t.scissor(At.x,ce-At.y-At.h,At.w,At.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,ie,ce),At?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,At.x,e.height-ce+At.y,At.w,At.h,At.x,At.y,At.w,At.h)):o.ctx.drawImage(e,0,e.height-ce,ie,ce,0,0,ie,ce),o.drawn?.()},Be=new Set,tt=o=>{let a=!1;for(let m of[...Be])m(o)?a=!0:Be.delete(m);return a},ft=!1,ke=0,F=o=>{let a=ke?Math.min((o-ke)/1e3,.03333333333333333):.016666666666666666;ke=o,ft=tt(a),ft?requestAnimationFrame(F):ke=0},ue=()=>{ft||!Be.size||(ft=!0,requestAnimationFrame(F))},ge=0,Ie=0,mt=o=>{if(ge=0,kt)return;let a=Ie?Math.min((o-Ie)/1e3,1/30):1/60;Ie=o;let m=Ht.matches,p=Le.active&&!m?1:0,E=Le.mix;Le.mix+=(p-Le.mix)*Math.min(1,a*6),Math.abs(Le.mix-p)<.002&&(Le.mix=p);let y=Le.moved||Le.mix!==E;Le.moved=!1;let l=Le.mix!==p;Ge=le||l,tt(a)&&(l=Ge=!0);let N=sn.on;if(!N&&$t.size){for(let T of $t.keys())T.near=void 0,T.dirty=!0;$t.clear()}let X=[],j=!1,ie=!1,ce=C;C=!1;for(let T of je){let re=T.step(a,m),xe=Ro(T,a,m),oe=re||xe,ze=Wt(T,a,m),at=to(T,a,m),Oe=ze||at;(oe||Oe)&&(l=Ge=!0);let qe=N&&T.button===!0;qe&&T.visible!==v.has(T)&&(ce=!0);let dt=f.delete(T);if(!T.visible)continue;let bt=T.repaint===!0;if(T.around==="changed"){let nt=$.get(T);nt&&j?ie=!0:(T.around=void 0,nt&&(j=dt=nt.due=!0))}if(oe||Oe||T.dirty||bt||y||dt){let nt=!(oe||Oe||T.dirty||bt||y),Se=T.dirty;T.dirty=!1,T.repaint=!1;let jt=!(oe||Oe||Se||bt);qe?X.push({v:T,refresh:Se,repaint:oe||Se||bt,kept:nt,lightOnly:jt}):fe(T,Se,oe||Se||bt,void 0,nt,jt)}}if(N&&(X.length||ce)){let T=new Map;for(let oe of X)T.set(oe.v,oe.v.lens(oe.refresh));let{changed:re,regrouped:xe}=he(T);for(let oe of X)fe(oe.v,oe.refresh,oe.repaint||xe.has(oe.v),T.get(oe.v),oe.kept,oe.lightOnly&&!re.has(oe.v)&&!xe.has(oe.v));for(let oe of re)oe.visible&&!X.some(ze=>ze.v===oe)&&fe(oe,!1,xe.has(oe),T.get(oe))}if(ln&&(l=!0),ln=!1,l)for(let T of k)T.busy=!0;if(k.length=0,le=l,l)B();else{ge||(Ie=0);let T=!1;for(let[re,xe]of $)xe.busy&&(xe.busy=!1,xe.due=!0,xe.at=0,re.repaint=!0,T=!0);T&&B()}(f.size||ie)&&B()},B=()=>{!ge&&!kt&&(ge=requestAnimationFrame(mt))},ae=()=>{for(let o of je)o.dirty=!0;B()},Q=120,He={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let o=Q-(performance.now()-He.at);if(o>1){He.timer=window.setTimeout(Et,o);return}He.timer=0,He.boxes.clear();let a=!1;for(let m of He.beside)je.has(m)&&(m.around="changed",a=!0);He.beside.clear(),a&&B()};window.addEventListener("scroll",o=>{let a=o.target instanceof Element?o.target:null;if(!(!a||!$.size)){if(!He.boxes.has(a)){He.boxes.add(a);let m;for(let[p,E]of $){if(!p.visible||!E.w||He.beside.has(p)||a.contains(p.canvas))continue;m??=a.getBoundingClientRect();let y=p.canvas.getBoundingClientRect();m.right>y.left-E.reach&&m.left<y.right+E.reach&&m.bottom>y.top-E.reach&&m.top<y.bottom+E.reach&&(He.beside.add(p),p.around="moving")}}He.at=o.timeStamp,He.timer||(He.timer=window.setTimeout(Et,Q))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Le.x=o.clientX,Le.y=o.clientY,Le.active=!0,Le.moved=!0,B())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Le.active=!1,Le.moved=!0,B()}),window.addEventListener("pointerdown",o=>{if(!Ze.on||o.button!==0||Ht.matches||!(o.target instanceof Node)||Bn.has(o))return;let a=null,m=null;for(let y of je){let l=Je(y);if(!(y.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Bt.get(y)?.by)return;(!m||m.contains(l))&&(a=y,m=l)}}if(!a||!m)return;let p=Lo(a);if(!p.moved){let y=getComputedStyle(m).translate;p.own=!y||y==="none"?null:y.split(" ")}let E=no(m,p);p.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:E.x,cy:E.y,lastX:E.x,lastY:E.y,size:Math.max(m.offsetWidth,m.offsetHeight)},p.driftX=p.driftY=0,a.held=!0,B()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let a of Bt.values())a.by?.id===o.pointerId&&(a.by.nowX=o.clientX,a.by.nowY=o.clientY,B())},{passive:!0,capture:!0});let It=o=>{for(let[a,m]of Bt)m.by?.id===o.pointerId&&(On(a,m),B())};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0});let $e=()=>{Le.moved=!0,B()};window.addEventListener("pointermove",o=>{!Lt.on||o.pointerId!==Ne.id||(Ne.x=o.clientX,Ne.y=o.clientY,Ne.over=o.target,$e())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Lt.on||o.button!==0||Bn.has(o)||(Ne.x=o.clientX,Ne.y=o.clientY,Ne.over=o.target,Ne.id=o.pointerId,$e())},{passive:!0,capture:!0});let Ft=o=>{if(o.pointerId===Ne.id){Ne.id=-1;for(let a of et.values())a.press=!1;$e()}};window.addEventListener("pointerup",Ft,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ft,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Bn.has(o)||!(o.target instanceof Node))return;let a=o.target instanceof Element?o.target.closest(eo):null,m=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null,p=null,E=null;for(let l of je){let N=Je(l);!N||N.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??N).contains(o.target):!m||l.choices===!1||!l.visible||!N.contains(m))||(!E||E.contains(N))&&(p=l,E=N)}let y=p&&Tn(p,o.clientX,o.clientY,p.button===!0?void 0:m??void 0);y&&(y.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let a of Pe.values())a.by===o.pointerId&&(a.by=-1,B())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Ot=o=>{if(o.key!==" "&&o.key!=="Enter")return;let a=o.type==="keydown";if(a&&o.repeat)return;if(!a){for(let N of Pe.values())N.key=!1;return B()}let m=document.activeElement;if(!m)return;let p=m.closest(eo),E=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,y=null,l=null;for(let N of je){let X=Je(N);if(!(!X||X.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(N.button===!0){if(!m.contains(N.canvas))continue;let j=Tn(N);j&&(j.key=!0)}else E&&N.choices!==!1&&N.visible&&X.contains(E)&&(!l||l.contains(X))&&(y=N,l=X)}if(y&&E){let N=E.getBoundingClientRect(),X=Tn(y,N.left+N.width/2,N.top+N.height/2,E);X&&(X.key=!0)}B()};window.addEventListener("keydown",Ot,!0),window.addEventListener("keyup",Ot,!0),window.addEventListener("focusout",()=>{for(let o of Pe.values())o.key=!1;B()},!0);let yn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let a=o.type==="keydown";if(a&&(!Lt.on||o.repeat))return;let m=document.activeElement;for(let[p,E]of et){let y=a&&!E.free&&!!m&&m.contains(p.canvas);y&&!E.key&&!E.press&&(E.x=E.bodyX,E.y=0),E.key=y}B()};return window.addEventListener("keydown",yn,!0),window.addEventListener("keyup",yn,!0),window.addEventListener("focusout",()=>{for(let o of et.values())o.key=!1;B()},!0),new MutationObserver(ae).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ae).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ae),window.addEventListener("resize",ae,{passive:!0}),e.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of je)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,a]of Bt){let m=Je(o);o.held=!1,m&&a.moved&&(m.style.translate=""),m&&a.scaled&&(m.style.scale="")}Bt.clear(),ue(),Xo=void 0}),{add:o=>{je.add(o),C=!0,B()},remove:o=>{je.delete(o),et.delete(o),Pe.delete(o),o.button===!0&&(C=!0,B()),$t.delete(o),v.delete(o),o.near=void 0;let a=Bt.get(o);if(a){Bt.delete(o),o.held=!1;let E=Je(o);E&&a.moved&&(E.style.translate=""),E&&a.scaled&&(E.style.scale="")}let m=$.get(o);m&&($.delete(o),f.delete(o),clearTimeout(m.timer),t.deleteTexture(m.pic.tex),t.deleteTexture(m.was.tex),t.deleteTexture(m.next.tex));let p=se.get(o);p&&(se.delete(o),t.deleteTexture(p.back.tex),t.deleteTexture(p.front.tex))},wake:B,light:(o,a)=>{o.button===!0||a?.press?Tn(o,void 0,void 0,void 0,a?.on,a?.press===!0&&o.button!==!0,a?.brief):Tn(o,void 0,void 0,a?.on??Je(o)??void 0,void 0,!1,a?.brief)},lit:o=>(Pe.get(o)?.glow.x??0)>.004||(et.get(o)?.glow.x??0)>.004,drive:o=>(Be.add(o),kt?ue():B(),()=>void Be.delete(o)),resolveColor:We}}var Xo;function Eo(){return typeof window>"u"?null:(Xo===void 0&&(Xo=Ui()),Xo)}var Ea={after:120,apart:50},Xr=0,Wi=0;function qr(e,t){let n=()=>{let i=Math.max(Xr,Wi+Ea.after)-performance.now();if(i>0)return e(window.setTimeout(n,i));Xr=performance.now()+Ea.apart,e(0),t()};e(window.setTimeout(n,Ea.after))}var $i=`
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
`;function Vr(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=$i,document.head.appendChild(e)}var Yr=120,Kr=.6,it={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},_i=.92,bn={alpha:.08,darkAlpha:.79,width:.3},_l={tint:it.tint,blur:it.blur,optics:{borderColor:"#000000",borderAlpha:bn.alpha,borderWidth:bn.width,frostMix:it.frostMix,frostEdge:it.frostEdge,saturation:it.saturation,bendDepth:it.bendDepth,bendCurve:it.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:bn.darkAlpha}}},Yo=16,Xi=1,Sa=28,qi=56,Fe=Ur,Ta=":is([role=option],[role=menuitem],[data-glass-item])",jr=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Vi=":is([role=listbox],[role=menu],[data-glass-list])",Jr=.07,ns=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],Yi={omega:28,zeta:1},Ki={omega:16,zeta:1},ji=.3,Qr=1.08,Ji=1.04,Qi=.08,Zi=6,el=.16,Zr=.7,La={lift:.55,bloom:7,alpha:.65},Ra={duration:.4,gap:.01,blur:10},Ko=1.06,tl=2,es=(e,t)=>e*(window.devicePixelRatio||1)>=tl?`blur(${e.toFixed(t)}px)`:"";function nl(e,t,n,i,s){let r=Math.min(e.r,e.hx,e.hy),u=c=>{let h=Math.abs(t*c)+i*c,x=Math.abs(n*c)+s*c;if(h>e.hx+.5||x>e.hy+.5)return!1;let w=h-(e.hx-r),S=x-(e.hy-r);return w<=0||S<=0||w*w+S*S<=(r+.5)*(r+.5)};if(u(1))return 1;let d=.2,g=1;for(let c=0;c<12;c++){let h=(d+g)/2;u(h)?d=h:g=h}return d}var os=`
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
`,ts=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function as(e,t,n){let i,s=()=>zr(i)==="quick",r=t==="morph",u=t==="grow",d=n==="bottom"?-1:1,g=null,c=null,h=null,x=null,w=null,S=null,R={x:0,v:0},W={x:0,v:0},A={x:0,v:0},O={x:0,v:0},M={x:0,v:0},K=0,pe={x:0,v:0},L=0,se=!1,_={x:0,v:0},k={x:0,v:0},$={x:0,v:0},U={x:1,v:0},f={x:0,v:0},b={x:0,v:0},z={x:0,y:0},I=0,q=!1,te=!1,ne="",we=v=>{ne!==v&&(ne=v,c&&(v?c.dataset.glassLabel=v:delete c.dataset.glassLabel))},Z=0,V=(v,C)=>1-De(2,2.4,v/Math.max(C,1)),Ke=()=>{let v=r?qo:Pn,C=r?Ir:vo;if(Z<=0)return v;if(Z>=1)return C;let P={...v};for(let D of Object.keys(P))P[D]=me(v[D],C[D],Z);return P},gt=0,_e=!1,Ge=!1,le=!1,ve=!1,Te=0,Ae=!0,Ee=!1,lt=!1,ct=!1,ye=!1,Rt=!1,Xe=[],tn=0,Ue=null,wt=!1,Yt=!1,H=1,xn=[1,1,1],Mt=[1,1,1],Pt=Kr,je=it.tint,Ht=[1,1,1],kt=!0,Nt=24,ht=()=>!!h&&h.hasAttribute("data-open")&&!h.hasAttribute("data-ending-style"),Kt=()=>x?.getAnimations().forEach(v=>v.finish()),ut=0,We=0,Le=-1,Ne=-1,et=(v,C,P,D)=>{if(!h)return!1;if(u){let Re=P?v:De(Ye.contentFrom,Math.max(Ye.contentTo,Ye.contentFrom+.01),ee(R.x));We=!P&&!v?Math.min(Re,Math.max(0,We-C/Math.max(Ye.closeFade,.01))):Re,ut=We>0?99:0}else if(r){let Re=P?v:De(0,Math.max(de.contentFade,.01),ee(M.x));We=!P&&!v&&de.closeSoft>.5?Math.min(Re,Math.max(0,We-C/Math.max(de.closeFade,.01))):Re,ut=We>0?99:0}else D!==void 0?(ut=D,We=Math.max(0,We-C/Jr)):P?(ut=v?99:0,We=v):v?(We=1,R.x>Fe.itemsAt&&(ut=Math.min(ut+C,99))):(We=Math.max(0,We-C/Jr),We||(ut=0));let J=h.style,he=(Re,fe)=>{J.getPropertyValue(Re)!==fe&&J.setProperty(Re,fe)},Y=h.querySelectorAll(Ta),Me=Y.length;if(ut===0)Le=-1;else if(Le<0||Me!==Ne){Le=0,Ne=Me;for(let Re of Y)Le=Math.max(Le,parseFloat(Re.style.getPropertyValue("--glass-i")||getComputedStyle(Re).getPropertyValue("--glass-i"))||0)}let Qe=Math.max(Fe.itemsFade,.01);he("--glass-items",(Le<0?ut:Math.min(ut,Math.max(Le,Me)*Fe.itemsGap+Qe)).toFixed(3)),he("--glass-out",We.toFixed(3)),he("--glass-gap",String(Fe.itemsGap)),he("--glass-fade",String(Qe));let be=!r&&!u&&(!!v||D!==void 0)&&ut<Me*Fe.itemsGap+Fe.itemsFade;return be!=="glassArriving"in h.dataset&&(be?h.dataset.glassArriving="":delete h.dataset.glassArriving),r||u?!1:v?be:We>0},ln=new WeakMap,Je=(v,C,P)=>{let D=ln.get(v);D||ln.set(v,D={}),D[C]!==P&&(D[C]=P,v.style.setProperty(C,P))},cn=null,Fn=()=>cn?.isConnected&&h?.contains(cn)?cn:cn=h?.querySelector(Vi)??null,Zn=()=>{let v=h?.getBoundingClientRect();return v&&v.width>2&&v.height>2?v:null},Wt=!1,eo=()=>{if(!r||!c||de.closeSoft>.5)return;let v=Zn(),C=c.getBoundingClientRect(),P=v?v.top+v.height/2-(C.top+C.height/2):0;A.x=0,A.v=(P<-4?1:-1)*de.kick*de.closeKick/Math.max(de.weight,.1),Wt=A.v!==0},Pe=()=>{w&&(w.dirty=!0),S&&(S.dirty=!0),g?.wake()},nn=(v,C,P=1,D=!1,J=!D&&!ht())=>{if(!c||u&&D)return;u&&(J=!1);let he=c.getBoundingClientRect();f.x<.08&&(b.x=b.v=0);let Y=D?1/0:.5;z.x=v===void 0?0:ee(v-(he.left+he.width/2),-he.width*Y,he.width*Y),z.y=C===void 0?0:ee(C-(he.top+he.height/2),-he.height*Y,he.height*Y),Z=V(c.offsetWidth,c.offsetHeight);let Me=Ke();gt=Math.min(Math.max(f.x,0)+P*(D?Me.select:1),Me.stack),q=J,te=D,I=Me.hold},Tn=v=>{let C=q&&ht(),P=Ke(),D=C?R.x<P.coverUntil:Ge||w?.held===!0||I>0;I=Math.max(0,I-v);let J=st(f,D?gt:0,{omega:D?P.riseSpeed:C?P.coverFadeSpeed:P.fadeSpeed,zeta:1},v),he=st(b,D||f.x>.004?1:0,{omega:P.spreadSpeed,zeta:1},v);return I>0||J||he&&f.x>.004},to=()=>1+2*Zi/Math.max(c?.offsetWidth??1,1),To=(v,C)=>{if(!c)return!1;let P=!ht()&&R.x<.004;if(C)return _.x=k.x=$.x=_.v=k.v=$.v=U.v=0,U.x=1,f.x=f.v=b.x=b.v=I=0,w&&(w.grow=1),Te=0,Ae=P,we(""),!1;P&&!Ae&&(r&&de.closeSoft>.5||(Te=el),r&&de.closeSoft<=.5&&f.x<Zr&&nn(void 0,void 0,Zr-Math.max(f.x,0),!1,!1),r&&we("in")),P||we(""),Ae=P;let D=Te>0;Te=Math.max(0,Te-v);let J=(_e||D)&&P?1:0;w&&(w.pull=P);let he=(Ge||w?.held===!0)&&P,Y=he?Math.min(Qr,to()):J?Math.min(Ji,to()):1,Me=st(_,he?1:0,yo.press,v),Qe=st(k,J,yo.hoverX,v),be=st($,J,yo.hoverY,v),Re=st(U,Y,yo.press,v);w&&(w.grow=U.x);let fe=Tn(v);return Me||Qe||be||Re||fe||D},Bt=()=>({frost:je,blur:it.blur,bendCurve:it.bendCurve,bendDepth:it.bendDepth,borderAlpha:kt?bn.alpha:bn.darkAlpha,borderWidth:bn.width,color:Ht,saturation:it.saturation,borderShade:kt?0:1}),Lo=()=>{if(!c)return null;let v=c.getBoundingClientRect(),C=Math.max(.5,Number(U.x.toFixed(4))),P={x:w?.pulled?.sx??1,y:w?.pulled?.sy??1},D=C===1&&P.x===1&&P.y===1?v:new DOMRect(v.left+(v.width-c.offsetWidth)/2,v.top+(v.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(D.width<2||D.height<2)return null;Z=V(D.width,D.height);let J=me(1,Math.min(Qr,to()),ee(_.x,-.12,1.15)),he=D.height*Qi,Y=Zn(),Me=ee(W.x,0,1.1),Qe=Math.round(A.x*128)/128,be=r?0:Qe;Y&&(H=Y.top<D.top?-1:1);let Re=Y?Me*De(0,.6,ee(R.x)):0,fe={cx:D.left+D.width/2,cy:D.top+D.height/2+H*(Fe.triggerSag*Re-Fe.triggerJolt*be)+(r?d*de.throw*Qe:0),hx:(D.width/2*J+he*k.x)*P.x-1.5*Re+3.2*be,hy:(D.height/2*J+he*$.x)*P.y+Re-2*be},Be,tt=0;if(lt=!1,Y&&!r&&!u){let a=ee(R.x,-.04,1.08),m=ee(a),p=H<0?D.top:D.bottom,E=H<0?Y.bottom:Y.top,y=H<0?Y.top:Y.bottom,l=H*Fe.panelJolt*be*De(0,.35,m),N=me(p-H*6,E-H*Fe.neckPull*Me,De(0,ji,m))+l,X=me(p-H,y,a)+l*.5,j=me(D.width*.3,Y.width/2,a)*(1-.012*be),ie=Math.max(Math.abs(X-N)/2,.5);tt=De(0,48,H*(X-p));let ce=1-De(2,2.4,D.width/D.height),T=Math.max(me(Fe.neckSoftness,Fe.smallNeckSoftness,ce)*Me*De(0,90,H*(X-p)),.05);lt=T>2*Math.max(H*(N-(fe.cy+H*fe.hy)),0),Be={x:me(fe.cx,Y.left+Y.width/2,m)-fe.cx,y:(N+X)/2-fe.cy,hx:j,hy:ie,r:Math.min(me(Nt,Nt*1.8,Me),j,ie),k:T,neck:{x:0,w:Math.max(D.width*me(.2,.6,ee(Me)),ce*D.height*me(Fe.smallNeck,Fe.smallNeckWide,ee(Me)))},fade:{amount:ee(Fe.smallEdgeFade)*ce,reach:Fe.smallEdgeReach},material:Bt()}}let ft;if(Y&&r&&h){let a=Math.abs(Y.height-D.height)>=Math.abs(Y.width-D.width),m=R.x,p=O.x,E=ee(1-de.pinch*(m-p),.5,1.3),y=Math.max(me(me(Math.min(fe.hx,fe.hy),fe.hx,ee(de.seed)),Y.width/2,a?p:m)*(a?E:1),1),l=Math.max(me(fe.hy,Y.height/2,a?m:p)*(a?1:E),1),N=me(fe.cx,Y.left+Y.width/2,a?p:m),X=me(fe.cy,Y.top+Y.height/2,a?m:p)-d*de.drop*(ee(m)-Math.min(pe.x,ee(m))),j=Math.min(me(Math.min(y,l),Nt,De(Math.min(de.cornersFrom,.99),1,ee(M.x))),y,l),ie=Fn();tt=De(0,48,2*Math.max(y-fe.hx,l-fe.hy)),Be={x:N-fe.cx,y:X-fe.cy,hx:y,hy:l,r:j,k:de.gooey>.5?Math.max(de.softness,.05):.05,material:Bt()};let ce=y/(Y.width/2),T=l/(Y.height/2),re=Math.sqrt(ce*T);ft={cx:N,cy:X,hx:y,hy:l,r:j,zoomX:me(1,ee(re*ee(ce/re,1/Ko,Ko),.1,1.5),ee(de.zoom)),zoomY:me(1,ee(re*ee(T/re,1/Ko,Ko),.1,1.5),ee(de.zoom)),list:ie&&{L:Y.left+h.clientLeft+ie.offsetLeft,T:Y.top+h.clientTop+ie.offsetTop,W:ie.offsetWidth,H:ie.offsetHeight}}}let ke;if(Y&&u&&h){let a=R.x,m=Y.top>=D.bottom-.5||Y.bottom<=D.top+.5,p=Y.left>=D.right-.5||Y.right<=D.left+.5,E=Math.abs(Y.left+Y.width/2-fe.cx)/Math.max(Y.width,1),y=Math.abs(Y.top+Y.height/2-fe.cy)/Math.max(Y.height,1),l=m===p?y>=E:m,N=dt=>a>=1?a:dt?1-(1-Math.max(a,0))**Ye.lead:Math.max(a,0)**Ye.follow,X=N(!l),j=N(l),ie=Math.max(me(fe.hx,Y.width/2,X),.5),ce=Math.max(me(fe.hy,Y.height/2,j),.5),T=me(fe.cx,Y.left+Y.width/2,X),re=me(fe.cy,Y.top+Y.height/2,j),xe=Math.min(ie,ce),oe=ee(a),ze=me(Math.min(fe.hx,fe.hy),Math.min(Nt,xe),oe),at=Math.min(xe,Math.max(ze,2*Ye.round*xe)),Oe=Math.min(xe,me(ze,at,1-De(Ye.roundFrom,Math.max(Ye.roundUntil,Ye.roundFrom+.01),oe))),qe=Fn();tt=De(0,48,2*Math.max(ie-fe.hx,ce-fe.hy)),Be={x:T-fe.cx,y:re-fe.cy,hx:ie,hy:ce,r:Oe,k:.05,material:Bt()},ke={cx:T,cy:re,hx:ie,hy:ce,r:Oe,list:qe&&{L:Y.left+h.clientLeft+qe.offsetLeft,T:Y.top+h.clientTop+qe.offsetTop,W:qe.offsetWidth,H:qe.offsetHeight}}}let F=ee(R.x),ue=Y?u?De(Ye.frostFrom,Math.max(Ye.frostTo,Ye.frostFrom+.01),F):r?De(de.frostFrom,Math.max(de.frostTo,de.frostFrom+.01),ee(M.x)):(1-De(0,.35,ee(Me)))*De(.35,.8,F):0,ge={y:fe.cy-(D.top+D.height/2),sx:1+(3.2*be-1.5*Re)/(D.width/2),sy:1+(Re-2*be)/(D.height/2)},Ie=Y?.75*H*Fe.panelJolt*be*De(0,.35,ee(R.x)):0,mt=Ke(),B=q&&Be&&mt.cover>0?De(0,1,F):0,ae=ee(b.x),Q=r&&te&&de.closeSoft>.5&&!ht(),He=Q?1-De(0,1,F):0,Et=D.height*C*(te?mt.selectReach+mt.selectSpread*ae:mt.reach+mt.spread*ae),It=f.x>.004?{x:me(me(z.x,0,He),Be?.x??0,B),y:me(me(z.y-ge.y,0,He),Be?.y??0,B),r:me(me(Et,Math.min(Et,D.height*C*de.closeGlowReach),He),Math.max(Et,2*mt.cover*Math.hypot(Be?.hx??0,Be?.hy??0)),B),amount:Math.max(0,f.x)*mt.amount*(te&&!Q?De(Math.min(mt.selectLeave,.99),1,F):1),blob:q||te?1:0,spill:mt.halo}:void 0,$e={hostLeft:c.clientLeft,hostTop:c.clientTop,left:h?.clientLeft??0,top:h?.clientTop??0},Ft=!!ft&&wt&&(F>=.004||ht()),_t=window.devicePixelRatio||1,Ot=a=>Math.round(a*_t)/_t,yn={left:Ot(D.left),top:Ot(D.top),right:Ot(D.right),bottom:Ot(D.bottom)},o=!!ke&&ue>=.999&&F>=Ye.labelTo;return{a:D,c:Y,sc:C,stretch:P,seam:yn,body:fe,blob:Be,t:F,card:ue,out:tt,sway:ge,ride:Ie,lit:It,edge:$e,morph:ft,grow:ke,onPanel:Ft,parted:u?o:r?!!Be&&ue>=.999:ue>0&&!lt}},no=null,On=!1,Ro=()=>(On||(On=!0,no=Lo(),queueMicrotask(()=>On=!1)),no),ko=v=>{let C=(F,ue,ge,Ie)=>{F&&(ge===Ie?F.style.removeProperty(ue):F.style.getPropertyValue(ue)!==ge&&F.style.setProperty(ue,ge))},P=Fn();if(C(c,"--glass-sway-y",`${v.sway.y.toFixed(2)}px`,"0.00px"),C(c,"--glass-sway-sx",v.sway.sx.toFixed(4),"1.0000"),C(c,"--glass-sway-sy",v.sway.sy.toFixed(4),"1.0000"),u){let F=v.grow?De(Ye.labelFrom,Math.max(Ye.labelTo,Ye.labelFrom+.01),v.t):0;c&&F>0!="glassMorphing"in c.dataset&&(F>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-F).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(Ye.labelBlur*F).toFixed(2)}px`,"0.00px");let ue=v.grow,ge=ue?.list,Ie=ue&&ge?[ue.cy-ue.hy-ge.T,ge.L+ge.W-(ue.cx+ue.hx),ge.T+ge.H-(ue.cy+ue.hy),ue.cx-ue.hx-ge.L]:null,mt=!!ue&&!!Ie&&We>0&&Ie.some(ae=>ae>.5);C(P,"--glass-clip",mt?`inset(${Ie.map(ae=>`${ae.toFixed(1)}px`).join(" ")} round ${ue.r.toFixed(1)}px)`:"","");let B=We>0&&We<1?Ye.contentBlur*(1-We):0;C(P,"--glass-soft",es(B,1),"");return}if(!r)return C(P,"--glass-ride-y",`${v.ride.toFixed(2)}px`,"0.00px");let D=De(0,de.labelOut,v.t);c&&D>0!="glassMorphing"in c.dataset&&(D>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-D).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(de.labelBlur*D).toFixed(2)}px`,"0.00px");let J=v.morph,he=J?.list,Y=(F,ue)=>{if(!v.lit)return"";let ge=Math.hypot(F-v.lit.x,ue-v.lit.y)/Math.max(v.lit.r,1),Ie=v.lit.amount*Math.exp(-ge*ge);return Ie<.02?"":`brightness(${(1+Ie*La.lift).toFixed(3)}) drop-shadow(0 0 ${(La.bloom*Math.min(Ie,1)).toFixed(1)}px rgb(255 255 255 / ${(La.alpha*Math.min(Ie/2,1)).toFixed(3)}))`};if(C(c,"--glass-lit",Y(0,0),""),C(P,"--glass-list-lit",J&&v.lit?.blob?Y(J.cx-v.body.cx,J.cy-v.body.cy):"",""),!J||!he||!v.c||Math.abs(R.x-1)<.001&&Math.abs(O.x-1)<.001&&M.x>.999&&pe.x>.9995){for(let F of ns)C(P,F,"","");return}let Me=nl(J,(he.L+he.W/2-(v.c.left+v.c.width/2))*J.zoomX,(he.T+he.H/2-(v.c.top+v.c.height/2))*J.zoomY,he.W/2*J.zoomX,he.H/2*J.zoomY),Qe=J.zoomX*Me,be=J.zoomY*Me,Re=he.L+he.W/2,fe=he.T+he.H/2,Be=J.cx+(Re-(v.c.left+v.c.width/2))*Qe,tt=J.cy+(fe-(v.c.top+v.c.height/2))*be,ft=[he.H/2+(J.cy-J.hy-tt)/be,he.W/2-(J.cx+J.hx-Be)/Qe,he.H/2-(J.cy+J.hy-tt)/be,he.W/2+(J.cx-J.hx-Be)/Qe],ke=de.contentBlur*(1-De(0,1,ee(M.x)));C(P,"--glass-ride-x",`${(Be-Re).toFixed(2)}px`,""),C(P,"--glass-ride-y",`${(tt-fe).toFixed(2)}px`,""),C(P,"--glass-zoom",`${Qe.toFixed(4)} ${be.toFixed(4)}`,""),C(P,"--glass-clip",`inset(${ft.map(F=>`${F.toFixed(1)}px`).join(" ")} round ${(J.r/Qe).toFixed(1)}px / ${(J.r/be).toFixed(1)}px)`,""),C(P,"--glass-soft",es(ke,2),"")},Dn=(v,C,P,D,J=0)=>{let he=C.a.height*C.sc/Yr;return{width:v.W,height:v.H,unit:he,cx:C.body.cx-v.L,cy:C.body.cy-v.T,hx:C.body.hx,hy:C.body.hy,radius:999,bodyX:0,blob:C.blob,bevel:Yr*.42,shadow:.12*me(.55,1,C.t),shadowSoftness:34*me(.6,1,C.t),shadowOffset:22*me(.5,1,C.t),strength:1-J,tune:{bendCurve:me(1.6,it.bendCurve,J),bendDepth:me(1,it.bendDepth,J),saturation:me(1,it.saturation,J),frostEdge:it.frostEdge,fresnel:1-J},color:J>0?Wr(Mt,Ht,J):Mt,border:J>0?kt?[0,0,0]:[1,1,1]:void 0,borderAlpha:J>0?J*(kt?bn.alpha:bn.darkAlpha):void 0,borderWidth:J>0?bn.width:void 0,surface:xn,edgeClear:.2,cursorLight:J<.5,glow:C.lit&&(C.blob&&!C.parted&&C.lit.blob?{...C.lit,halo:{around:"blob",amount:C.out*C.lit.spill}}:C.lit),refraction:{paint:Y=>{let Me=$r(xn),Qe=Me!==P.fill;P.fill=Me,Y.fillStyle=Me,Y.fillRect(0,0,v.W,v.H);let be=Y.canvas,Re=`${be.width}:${be.height}:${v.L}:${v.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,fe=performance.now();P.ctx||(P.ctx=P.canvas.getContext("2d"));let Be={left:v.L,top:v.T,right:v.L+v.W,bottom:v.T+v.H},tt=P.rigid&&P.size===`${be.width}:${be.height}`&&Math.abs(v.L-P.left+scrollX-P.sx)<.05&&Math.abs(v.T-P.top+scrollY-P.sy)<.05&&!P.pinned.some(ue=>{let ge=ue.getBoundingClientRect();return ge.width>0&&ge.height>0&&ge.right>Be.left&&ge.left<Be.right&&ge.bottom>Be.top&&ge.top<Be.bottom}),ft=fe-P.at>120,ke=tt&&P.scrolled;P.scrolled=!1;let F=!!P.ctx&&(P.stale||Re!==P.key&&!tt||!Ee&&ft&&!ke);if(clearTimeout(P.timer),P.timer=0,ke&&ft&&!F&&!Ee&&qr(ue=>P.timer=ue,()=>{P.stale=!0,w&&(w.repaint=!0),S&&(S.repaint=!0),g?.wake()}),P.ctx&&F){P.stale=!1,P.key=Re,P.at=fe,P.size=`${be.width}:${be.height}`,P.left=v.L,P.top=v.T,P.sx=scrollX,P.sy=scrollY,(P.canvas.width!==be.width||P.canvas.height!==be.height)&&(P.canvas.width=be.width,P.canvas.height=be.height),P.ctx.setTransform(1,0,0,1,0,0),P.ctx.clearRect(0,0,be.width,be.height),P.ctx.setTransform(Y.getTransform());let ue={pinned:[],touched:!1,loose:!1};Ma(P.ctx,document.body,{origin:{left:v.L,top:v.T},region:Be,skip:ge=>ge===c||ge===h||ge.hasAttribute("data-glass-skip"),onStale:()=>{P.stale=!0,D()},found:ue}),P.pinned=ue.pinned,P.rigid=!ue.loose&&!ue.touched}return Y.save(),Y.setTransform(1,0,0,1,0,0),Y.drawImage(P.canvas,0,0),Y.restore(),F||Qe},refract:44,magnify:0,dispersion:me(.12,0,J),blurCenter:.35,blurEdge:2.2,frost:me(Pt,je,J),blur:it.blur*J,blurMix:it.frostMix},screenX:C.body.cx,screenY:C.body.cy}},Ln=(v,C)=>({height:C,paint:(P,D)=>{Gr(P,document.body,{left:v.L,top:v.T,width:v.W,height:v.H},D,{skip:J=>J===c||J===h||J.hasAttribute("data-glass-skip"),onStale:Pe})}}),oo=(v,C)=>v.grow&&v.blob?{cx:v.grow.cx-C.L,cy:v.grow.cy-C.T,hx:v.grow.hx,hy:v.grow.hy,radius:v.grow.r,blob:void 0,glow:v.lit&&{...v.lit,x:v.lit.x-v.blob.x,y:v.lit.y-v.blob.y,halo:void 0},screenX:v.grow.cx,screenY:v.grow.cy}:null,Co=()=>{if(!c||!g)return;let v=g.resolveColor(_r(c.parentElement));xn=[v[0],v[1],v[2]];let C=.2126*v[0]+.7152*v[1]+.0722*v[2]>.5;if(Mt=C?[1,1,1]:[0,0,0],Pt=Kr,je=C?it.tint:it.darkTint,Ht=C?[1,1,1]:it.dark,"glassFill"in c.dataset){let D="glassReady"in c.dataset;D&&delete c.dataset.glassReady;let J=g.resolveColor(getComputedStyle(c).backgroundColor);D&&(c.dataset.glassReady=""),J[3]>.02&&(Mt=[J[0],J[1],J[2]],Pt=1,je=_i,Ht=Mt,C=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2]>.5)}kt=C;let P=C?"light":"dark";if(c.dataset.glassTone!==P&&(c.dataset.glassTone=P),h){h.dataset.glassTone!==P&&(h.dataset.glassTone=P),Nt=parseFloat(getComputedStyle(h).borderTopLeftRadius)||24;let D=`${c.offsetWidth}px`;e&&h.style.width!==D&&(h.style.width=D)}},wn=v=>{let C=v?.parentElement,P=v?.getContext("2d");if(g=Eo(),!v||!C||!P||!g)return()=>{};let D=g;c=C,C.dataset.glassAnchor="",i&&(C.dataset.glassTempo=i);let J=ts(),he=[J],Y=(B,ae)=>{let Q=ht()?1:0,He=!!Zn();if(ae)return R.x=O.x=M.x=pe.x=Q,R.v=O.v=M.v=pe.v=W.x=W.v=A.x=A.v=0,Wt=!1,et(Q,B,!0),Xe=[],Ue=null,Q||Kt(),Ee=!1;if(Q&&R.x===0&&!ye){!Ge&&!I&&f.x<.08&&nn(void 0,void 0,1,!1,!0);for(let a of[...he,vn])a&&(a.stale=!0);Xe=[],tn=0}if(u){if(ye=!!Q,Q&&!He)return Ee=!0;let a=Q?{omega:2*Math.PI/Math.max(s()?Mo.menu.open:Ye.open,.05),zeta:1-ee(Ye.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(s()?Mo.menu.close:Ye.close,.05),zeta:1-ee(Ye.closeBounce,0,.95)};return Ee=st(R,Q,a,B),et(Q,B,!1),!Q&&R.x<=.012&&Math.abs(R.v)<=.15?(R.x=R.v=0,se||(se=!0,et(0,B,!0),Kt(),Pe()),Ee=!1):se=!1,Ee}if(s()){let a=r?Mo.morph:Mo.stretch;B*=Q?a.open:a.close}if(Q)L=0,Wt=!1;else if(r&&Ue===null&&R.x>.004&&L<de.closeDelay)return L+=B,Ee=!0;let Et=r&&de.closeSoft>.5;if(!Q&&Ue===null&&Xe.length>1&&R.x>.004&&!Et){let a=(h?.querySelectorAll(Ta).length??0)*Fe.itemsGap+Fe.itemsFade,m=Xe.length-1,p=E=>r?Math.abs(E.open-1)<.012&&Math.abs(E.cross-1)<.012&&E.calm>.95&&Math.abs(E.rc)<.01&&E.drop>.995:E.open>=.995&&E.bridge<=.02&&E.reveal>=a;for(;m>0&&p(Xe[m]);)m--;Ue=Xe[Math.min(m+1,Xe.length-1)].t}if(Q&&Ue!==null){let a=Ue;Xe=Xe.filter(m=>m.t<=a),tn=a,Ue=null,R.v=O.v=M.v=W.v=A.v=0,ye=R.x>.02}if(Ue!==null){if(Ue-=B*(r?de.closePace:Fe.closeSpeed/Math.max(Fe.openSpeed,.1)),Ue<=0)return Ue=null,Xe=[],R.x=R.v=O.x=O.v=M.x=M.v=pe.x=pe.v=W.x=W.v=A.x=A.v=0,ye=Rt=ct=!1,et(0,B,!0),eo(),Kt(),Pe(),Ee=Wt;let a=Xe.length-2;for(;a>0&&Xe[a].t>Ue;)a--;let m=Xe[a],p=Xe[a+1],E=ee((Ue-m.t)/Math.max(p.t-m.t,1e-4));return R.x=me(m.open,p.open,E),W.x=me(m.bridge,p.bridge,E),A.x=me(m.rc,p.rc,E),O.x=me(m.cross,p.cross,E),M.x=me(m.calm,p.calm,E),pe.x=me(m.drop,p.drop,E),pe.v=0,R.v=O.v=M.v=W.v=A.v=0,Rt=m.snapped,ct=lt,et(0,B,!1,me(m.reveal,p.reveal,E)),Ee=!0}if(r){let a={omega:Et?de.closeSpeed:de.openSpeed*1.5,zeta:1},m=Math.max(de.weight,.1);Q&&!ye&&(ye=!0,R.x>.02?K=Math.max(de.openDelay,de.dropDelay):(K=0,A.v+=de.kick/m)),Q||(ye=!1);let p=Q===1&&K<de.openDelay;Q&&(K+=B);let E=p||st(R,Q,Q?{omega:de.openSpeed,zeta:de.openDamping}:a,B),y=p||st(O,Q,Q?{omega:de.crossSpeed,zeta:de.crossDamping}:a,B),l=p||st(M,Q,Q?{omega:de.calmSpeed,zeta:1}:a,B),N=Q===1&&K>=de.dropDelay,X=Q===1&&!N||st(pe,N?1:Q,Q?{omega:de.dropSpeed,zeta:Math.min(de.dropDamping,1)}:a,B),j=st(A,0,Q||Wt?{omega:de.swingSpeed/Math.sqrt(m),zeta:Math.min(de.swingDamping,.999)}:a,B);return j&&Math.abs(A.x)<.006&&Math.abs(A.v)<.02&&(A.x=A.v=0,j=!1),et(Q,B,!1),!Q&&Math.max(R.x,O.x,M.x)<.004?((R.x||O.x||M.x)&&(eo(),j=Wt),R.x=R.v=O.x=O.v=M.x=M.v=pe.x=pe.v=0,j||(A.x=A.v=0,Wt=!1),(Wt||!se)&&(Kt(),Pe()),se=!Wt,Ee=Wt):(se=!1,Ee=E||y||l||j||X,Q&&Ee&&Xe.length<1500&&(tn+=B,Xe.push({t:tn,open:R.x,bridge:0,rc:A.x,reveal:ut,snapped:!1,cross:O.x,calm:M.x,drop:pe.x})),Ee)}let It=Math.max(Fe.weight,.1),$e=Fe.kick/It,Ft=st(R,Q,Q?{omega:Fe.openSpeed,zeta:Fe.openDamping}:{omega:Fe.closeSpeed,zeta:.7},B),_t=He&&(Q?R.x<Fe.detachAt:!0),Ot=st(W,_t?1:0,_t||!Q?Yi:Rt?Ki:{omega:Fe.snapSpeed,zeta:1},B);Q&&!ye&&R.x>.02&&(ye=!0,A.v+=$e*.5),Q||(ye=Rt=!1),ct&&!lt&&Q&&!Rt&&(Rt=!0,A.v+=$e),!ct&&lt&&!Q&&(A.v+=$e*.5),ct=lt;let yn=st(A,0,{omega:Fe.recoilSpeed/Math.sqrt(It),zeta:Math.min(Fe.recoilDamping,.999)},B);yn&&Math.abs(A.x)<.006&&Math.abs(A.v)<.02&&(A.x=A.v=0,yn=!1);let o=et(Q,B,!1);return!Q&&R.x<.004&&Kt(),Ee=Ft||Ot||yn||o,Q&&Ee&&Xe.length<1500&&(tn+=B,Xe.push({t:tn,open:R.x,bridge:W.x,rc:A.x,reveal:ut,snapped:Rt,cross:0,calm:0,drop:0})),Ee},Me={canvas:v,ctx:P,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(B,ae)=>{let Q=ht(),He=ae||Q!==ve&&le;ve=Q;let Et=Y(B,He);return To(B,He)||Et},lens:B=>{B&&Co();let ae=Ro();if(!ae||(ko(ae),ae.onPanel||ae.grow&&ae.parted&&wt))return null;let{a:Q}=ae,He=r?Math.ceil(Math.abs(de.throw)*de.kick/(Math.sqrt(Math.max(de.weight,.1))*Math.max(de.swingSpeed,1))):0,Et=Math.ceil(Math.max(0,ae.stretch.x-1)*Q.width*.5),It=Math.ceil(Math.max(0,ae.stretch.y-1)*Q.height*.5),$e={L:Math.floor(Q.left-Yo-Et),T:Math.floor(Q.top-Yo-He-It),W:Math.ceil(Q.width+2*(Yo+Et))+1,H:Math.ceil(Q.height*1.8+2*(Yo+It)+He)+1},Ft=ae.sc*ae.stretch.x,_t=ae.sc*ae.stretch.y;Je(v,"transform-origin",`${Q.left+Q.width/2-$e.L}px ${Q.top+Q.height/2-$e.T}px`),Je(v,"scale",Ft===1&&_t===1?"":Ft===_t?(1/Ft).toFixed(6):`${(1/Ft).toFixed(6)} ${(1/_t).toFixed(6)}`);let Ot=Xi;return Je(v,"clip-path",ae.c&&wt&&!ae.parted?`inset(${ae.seam.top-$e.T-Ot}px ${$e.L+$e.W-ae.seam.right-Ot}px ${$e.T+$e.H-ae.seam.bottom-Ot}px ${ae.seam.left-$e.L-Ot}px)`:""),{...Dn($e,ae,J,Pe,ae.grow?ae.card:0),reflection:Ln($e,Q.height),blob:ae.parted?void 0:ae.blob,...oo(ae,$e),left:$e.L-Q.left-ae.edge.hostLeft,top:$e.T-Q.top-ae.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,C.dataset.glassReady="")},lost:()=>{Yt=!1,delete C.dataset.glassReady,Me.grow=1,delete C.dataset.glassMorphing,h&&(h.dataset.glassOff=""),Kt()}};w=Me;let Qe=()=>C.matches(":disabled, [aria-disabled='true']"),be=B=>{Qe()||B.button>0||Bn.has(B)||(Ge=!0,nn(B.clientX,B.clientY),Pe())},Re=()=>{Ge=!1,Pe()},fe=null,Be=B=>{if(Bn.has(B)||B.button!==0||B.pointerType==="touch"||!(B.target instanceof Element))return;let ae=B.target.closest("[aria-haspopup]");!ae||!C.contains(ae)||ae.matches(":disabled, [data-disabled], [aria-disabled='true']")||ae.getAttribute("aria-expanded")==="true"||ht()||(B.stopPropagation(),fe={id:B.pointerId,control:ae},be(B))},tt=B=>{let ae=fe;if(!ae||B.pointerId!==ae.id||(fe=null,Ge=!1,Pe(),B.type!=="pointerup"||!(B.target instanceof Node)||!ae.control.contains(B.target)))return;let Q=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:B.pointerId,pointerType:B.pointerType,isPrimary:B.isPrimary,button:0,buttons:1,pressure:.5,width:B.width,height:B.height,clientX:B.clientX,clientY:B.clientY,screenX:B.screenX,screenY:B.screenY,ctrlKey:B.ctrlKey,shiftKey:B.shiftKey,altKey:B.altKey,metaKey:B.metaKey});Bn.add(Q),ae.control.dispatchEvent(Q),Pe()},ft=B=>{B.pointerType!=="mouse"||Qe()||(_e=!0,Pe())},ke=()=>{Ge=_e=!1,Pe()},F=()=>{le=!0},ue=()=>{le=!1};addEventListener("keydown",F,{capture:!0}),addEventListener("pointerdown",ue,{capture:!0}),C.addEventListener("pointerdown",Be,{capture:!0}),addEventListener("pointerup",tt,{capture:!0}),addEventListener("pointercancel",tt,{capture:!0}),C.addEventListener("pointerdown",be),C.addEventListener("pointerup",Re),C.addEventListener("pointercancel",Re),C.addEventListener("pointerenter",ft),C.addEventListener("pointerleave",ke);let ge=new IntersectionObserver(([B])=>{Me.visible=B.isIntersecting,Pe()});ge.observe(C);let Ie=new ResizeObserver(Pe);Ie.observe(C);let mt=B=>{if(!(B.target instanceof Element))for(let ae of[...he,vn])ae&&(ae.scrolled=!0);w&&(w.repaint=!0),S&&(S.repaint=!0),D.wake()};return addEventListener("scroll",mt,{passive:!0,capture:!0}),D.add(Me),()=>{removeEventListener("keydown",F,{capture:!0}),removeEventListener("pointerdown",ue,{capture:!0}),C.removeEventListener("pointerdown",Be,{capture:!0}),removeEventListener("pointerup",tt,{capture:!0}),removeEventListener("pointercancel",tt,{capture:!0}),C.removeEventListener("pointerdown",be),C.removeEventListener("pointerup",Re),C.removeEventListener("pointercancel",Re),C.removeEventListener("pointerenter",ft),C.removeEventListener("pointerleave",ke);for(let B of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])C.style.removeProperty(B);delete C.dataset.glassAnchor,delete C.dataset.glassMorphing,we(""),Ge=_e=!1,D.remove(Me),P.clearRect(0,0,v.width,v.height),ge.disconnect(),Ie.disconnect(),removeEventListener("scroll",mt,{capture:!0});for(let B of he)clearTimeout(B.timer);delete C.dataset.glassReady,delete C.dataset.glassTone,w=null,c=null}},vn=null;return{setTrigger:wn,setPanel:(v,C,P)=>{let D=v?.parentElement,J=v?.getContext("2d");if(!v||!D||!J)return()=>{};let he=Eo();if(!he)return D.dataset.glassOff="",()=>{};g=he,h=D,x=C;let Y=vn=ts(),Me={canvas:v,ctx:J,dirty:!0,visible:D.hasAttribute("data-open"),choices:u,step:()=>Ee,lens:ke=>{ke&&Co();let F=Ro();if(!F?.c||F.t<.004&&!ht())return wt=!1,null;let{a:ue,c:ge}=F,Ie=Math.floor(Math.min(ue.left,ge.left)-Sa),mt=r?d*de.drop:0,B=Math.floor(Math.min(ue.top,ge.top)-Sa-Math.max(mt,0)),ae={L:Ie,T:B,W:Math.ceil(Math.max(ue.right,ge.right)+Sa-Ie),H:Math.ceil(Math.max(ue.bottom,ge.bottom)+qi+Math.max(-mt,0)-B)},Q=F.seam.left-Ie,He=F.seam.top-B;if(Je(v,"clip-path",F.parted||F.morph?"":`path(evenodd,"M0 0H${ae.W}V${ae.H}H0Z M${Q} ${He}H${F.seam.right-Ie}V${F.seam.bottom-B}H${Q}Z")`),P&&F.blob){let $e=F.body.cx+F.blob.x,Ft=F.body.cy+F.blob.y;Je(P,"inset",`${(Ft-F.blob.hy-ge.top-F.edge.top).toFixed(1)}px ${(ge.right-$e-F.blob.hx-F.edge.left).toFixed(1)}px ${(ge.bottom-Ft-F.blob.hy-F.edge.top).toFixed(1)}px ${($e-F.blob.hx-ge.left-F.edge.left).toFixed(1)}px`),Je(P,"border-radius",`${F.blob.r.toFixed(1)}px`),Je(P,"opacity",F.out.toFixed(3))}let Et=F.parted&&F.blob&&!F.grow?{cx:F.body.cx+F.blob.x-ae.L,cy:F.body.cy+F.blob.y-ae.T,hx:F.blob.hx,hy:F.blob.hy,radius:F.blob.r,blob:void 0,glow:F.lit&&F.lit.blob?{...F.lit,x:F.lit.x-F.blob.x,y:F.lit.y-F.blob.y,halo:{around:"body",amount:F.out*F.lit.spill}}:void 0,screenX:F.body.cx+F.blob.x,screenY:F.body.cy+F.blob.y}:{},It=!F.parted&&!F.morph&&w?w:void 0;return F.grow?{...Dn(ae,F,Y,Pe,F.card),...oo(F,ae),reflection:F.parted?void 0:Ln(ae,ue.height),lightOf:It,left:Ie-ge.left-F.edge.left,top:B-ge.top-F.edge.top}:{...Dn(ae,F,Y,Pe,F.parted?1:F.morph?F.card:0),...Et,lightOf:It,left:Ie-ge.left-F.edge.left,top:B-ge.top-F.edge.top}},drawn:()=>{wt||(wt=!0,w&&(w.dirty=!0))},lost:()=>{D.dataset.glassOff=""}};S=Me;let Qe=ke=>!!ke&&!ke.matches("[data-disabled], [aria-disabled='true']"),be=ke=>{ke.button>0||!(ke.target instanceof Element)||!Qe(ke.target.closest(jr))||(nn(ke.clientX,ke.clientY,1,!0),Pe())},Re=ke=>{if(ke.key!=="Enter"&&ke.key!==" ")return;let F=document.activeElement?.closest(jr)??D.querySelector(`${Ta}[data-highlighted]`);if(!Qe(F)||!D.contains(F))return;let ue=F.getBoundingClientRect();nn(ue.left+ue.width/2,ue.top+ue.height/2,1,!0),Pe()};D.addEventListener("pointerdown",be),D.addEventListener("keydown",Re);let fe=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,Be=new MutationObserver(ke=>{let F=(D.getAttribute("style")??"").replace(fe,"");if(ke.every(ue=>ue.attributeName==="style")){ke.some(ue=>(ue.oldValue??"").replace(fe,"")!==F)&&(w&&(w.repaint=!0),Me.repaint=!0,he.wake());return}ht()&&(Me.visible=!0),Pe()});Be.observe(D,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let tt=new ResizeObserver(Pe);tt.observe(D);let ft=new IntersectionObserver(([ke])=>{Me.visible=ke.isIntersecting,Pe()});return ft.observe(D),he.add(Me),Pe(),()=>{he.remove(Me),D.removeEventListener("pointerdown",be),D.removeEventListener("keydown",Re),J.clearRect(0,0,v.width,v.height),Be.disconnect(),tt.disconnect(),ft.disconnect(),delete D.dataset.glassTone,S=null,clearTimeout(Y.timer),vn=null,wt=!1,h=null,x=null,Pe()}},setTempo:v=>{i=v,c&&(v?c.dataset.glassTempo=v:delete c.dataset.glassTempo)}}}var ol=":is([role=listbox],[role=menu],[data-glass-list])",al=":is([role=option],[role=menuitem],[data-glass-item])",rs="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",ka=new WeakMap;function rl(){if(Vr(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=os,document.head.appendChild(e)}var ss=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function is(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function ls(e,t){if(ka.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(ol)||!Eo())return!1;rl();let n=as(!1,"stretch","top"),i=(A,O)=>{let M=document.createElement(A);return M.setAttribute("aria-hidden","true"),O&&(M.style.cssText=O),M},s=i("canvas",rs);t.dataset.glassHost="",t.insertBefore(s,t.firstChild);let r=n.setTrigger(s),u=i("canvas",rs),d=i("span"),g=i("span");d.dataset.glassHold="",g.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(g),e.prepend(d),e.prepend(u),e.querySelectorAll(al).forEach((A,O)=>A.style.setProperty("--glass-i",String(O)));let c=t.getBoundingClientRect(),h=e.getBoundingClientRect();e.dataset.side=h.top>=c.top?"bottom":"top";let x=n.setPanel(u,d,g);e.dataset.open="";let w=!1,S=()=>{w||(w=!0,R.disconnect(),W.disconnect(),x(),r(),s.remove(),u.remove(),d.remove(),g.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,ka.delete(e))},R=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let A=d.getAnimations(),O=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!A.length){O();return}Promise.all(A.map(M=>M.finished.catch(()=>{}))).then(O)})))});R.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let W=new MutationObserver(()=>{e.isConnected||S()});return W.observe(document.body,{childList:!0,subtree:!0}),ka.set(e,S),!0}var jn=null;function sl(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(ss()){let r=is(e);if(r&&ls(e,r))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let i=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),s=e.getBoundingClientRect();if(i&&!i.contains(e)&&!e.contains(i)&&s.width>0){let r=i.getBoundingClientRect(),u=t/s.width,d=n/s.height,g=Math.min(t,Math.max(40,r.width*u)),c=Math.min(n,Math.max(32,r.height*d)),h=Math.min(t-g,Math.max(0,(r.left-s.left)*u)),x=(r.top-s.top)*d,w=Math.min(parseFloat(getComputedStyle(i).borderTopLeftRadius)||c/2,c/2,40),S=e.style,R=x>n-c,W=0,A=0,O=0;x<0?(W=0,A=n-c,O=x):R?(W=n-c,A=0,O=(r.bottom-s.bottom)*d):(W=x,A=n-c-x),S.setProperty("--ut0",`${W}px`),S.setProperty("--ur0",`${t-g-h}px`),S.setProperty("--ub0",`${A}px`),S.setProperty("--ul0",`${h}px`),S.setProperty("--urd0",`${w}px`),S.setProperty("--uy0",`${O}px`),R&&e.setAttribute("data-up","");let M=W;S.setProperty("--uf",`inset(${M}px ${t-g-h}px ${n-c-M}px ${h}px round ${w}px)`),document.documentElement.dataset.neck!=="on"&&(i.hasAttribute("aria-haspopup")||i.hasAttribute("data-open"))&&!i.closest(".bt-triplay, .bt-btngroup")&&i.setAttribute("data-held","")}else{let r=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!r||r.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(r[0]))),d=Math.min(n,Math.max(0,parseFloat(r[1]))),g=Math.min(64,t),c=Math.min(40,n),h=Math.min(t-g,Math.max(0,u-g/2)),x=Math.min(n-c,Math.max(0,d-c/2));e.style.setProperty("--uf",`inset(${x}px ${t-g-h}px ${n-c-x}px ${h}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var il=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function cs(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function us(e){typeof document>"u"||(e&&!jn?(jn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(i=>il(i).forEach(s=>{(s.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&sl(s)})),n.removedNodes.length&&cs()}),jn.observe(document.body,{childList:!0,subtree:!0})):!e&&jn&&(jn.disconnect(),jn=null,cs()))}var Jn=null;function ll(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var hs=new WeakMap,Ca=null,Sn=null;function cl(e,t){let n=getComputedStyle(e).clipPath,i=/inset\(([^)]*)\)/.exec(n),s={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!i)return s;let r=i[1].split("round")[0].trim().split(/\s+/),u=(x,w)=>x?x.endsWith("%")?parseFloat(x)/100*w:parseFloat(x)||0:0,[d,g,c,h]=[r[0],r[1]??r[0],r[2]??r[0],r[3]??r[1]??r[0]];return s.t+=u(d,t.height),s.r-=u(g,t.width),s.b-=u(c,t.height),s.l+=u(h,t.width),s}function ds(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Ca&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&jo(e,Ca,"close");return}let t=ll();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,i=n.getBoundingClientRect(),s=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let r=e.offsetParent,u=r?r.getBoundingClientRect():null,d=new DOMRect((u?u.left+r.clientLeft-r.scrollLeft:0)+e.offsetLeft,(u?u.top+r.clientTop-r.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),g=d.top>=i.bottom-1,c=d.bottom<=i.top+1;if(!g&&!c||(g?d.top-i.bottom:i.top-d.bottom)>80)return;let x={trig:t,bodyEl:n,T:i,TB:s,M:d,dir:g?1:-1};hs.set(e,x),Ca=x,jo(e,x,"open")})}function jo(e,t,n){if(Sn&&Sn.menu===e&&Sn.mode===n)return;Sn?.stop();let{bodyEl:i,trig:s,T:r,TB:u,M:d,dir:g}=t,c=i===s?r:u,h=48,x=Math.floor(Math.min(c.left,d.left)-h),w=Math.floor(Math.min(c.top,d.top)-h),S=Math.ceil(Math.max(c.right,d.right)+h),R=Math.ceil(Math.max(c.bottom,d.bottom)+h),W=S-x,A=R-w,O=document.createElement("canvas");O.width=W,O.height=A,O.setAttribute("aria-hidden","true"),O.style.cssText=`position:fixed;left:${x}px;top:${w}px;width:${W}px;height:${A}px;pointer-events:none;z-index:9`;let M=O.getContext("2d");if(!M)return;let K=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),pe=(le,ve)=>{let Te=getComputedStyle(le).backgroundColor;return K.clearRect(0,0,1,1),K.fillStyle=Te==="rgba(0, 0, 0, 0)"?ve:Te,K.fillRect(0,0,1,1),[...K.getImageData(0,0,1,1).data]},L=pe(e,"rgb(120 120 130 / 0.5)"),se=pe(s,"rgba(0,0,0,0)");se[3]<40&&(se=pe(i,"rgb(120 120 130 / 0.5)")),se[3]<40&&(se=L);let _=(le,ve)=>Math.min(parseFloat(getComputedStyle(le).borderTopLeftRadius)||ve,9999),k=Math.min(_(s,12),c.height/2,c.width/2),$=Math.min(_(e,24),d.height/2,d.width/2),U=c.left+c.width/2-x,f=c.top+c.height/2-w,b=c.width/2,z=c.height/2,I=(le,ve,Te,Ae,Ee,lt,ct)=>{let ye=Math.abs(le-Te)-Ee+ct,Rt=Math.abs(ve-Ae)-lt+ct;return Math.hypot(Math.max(ye,0),Math.max(Rt,0))+Math.min(Math.max(ye,Rt),0)-ct},q=(le,ve,Te)=>{if(Te<=.05)return Math.min(le,ve);let Ae=Math.max(Te-Math.abs(le-ve),0)/Te;return Math.min(le,ve)-Ae*Ae*Te*.25},te=M.createImageData(W,A),ne=te.data;if(document.body.appendChild(O),i===s&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let le=d.left+d.width/2-(r.left+r.width/2),ve=d.top+d.height/2-(r.top+r.height/2),Te=Math.hypot(le,ve)||1,Ae=Math.abs(le)/Te,Ee=Math.abs(ve)/Te,lt=`${le>0?"0%":le<0?"100%":"50%"} ${ve>0?"0%":ve<0?"100%":"50%"}`,ct=1+.1*Ae,ye=1+.1*Ee;s.animate([{transform:"none"},{transform:`scale(${ct}, ${ye})`,offset:.35},{transform:`scale(${1-.03*Ae}, ${1-.03*Ee})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),s.style.transformOrigin=lt}let we=performance.now(),Z=n==="open"?950:460,V=(le,ve,Te)=>{let Ae=Math.min(1,Math.max(0,(Te-le)/(ve-le)));return Ae*Ae*(3-2*Ae)},Ke=64,gt=!1,_e=()=>{gt=!0,O.remove(),Sn&&Sn.cv===O&&(Sn=null)};Sn={cv:O,stop:_e,menu:e,mode:n};let Ge=le=>{if(gt)return;let ve=Math.min(1,(le-we)/Z);if(ve>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){_e();return}let Te=n==="open"?ve:1-ve,Ae=Ke*(1-V(.2,1,Te))+.05;n==="close"&&(O.style.opacity=String(1-V(.82,1,ve)));let Ee=cl(e,e.getBoundingClientRect()),lt=Ee.l-x,ct=Ee.r-x,ye=Ee.t-w,Rt=Ee.b-w,Xe=(lt+ct)/2,tn=(ye+Rt)/2,Ue=Math.max((ct-lt)/2,.5),wt=Math.max((Rt-ye)/2,.5),Yt=Math.min($,Ue,wt),H=.8,xn=Te<.5?0+Te*2:1;for(let Mt=0;Mt<A;Mt++)for(let Pt=0;Pt<W;Pt++){let je=(Mt*W+Pt)*4,Ht=I(Pt+.5,Mt+.5,U,f,b,z,k);if(Ht<=0||Ht>Ae+2||Pt+.5<U-b||Pt+.5>U+b){ne[je+3]=0;continue}let kt=I(Pt+.5,Mt+.5,Xe,tn,Ue,wt,Yt);if(kt<=0||kt>Ae+2){ne[je+3]=0;continue}let Nt=q(Ht,kt,Ae);if(Nt>H){ne[je+3]=0;continue}let ht=Math.min(1,Math.max(0,.5-Nt)),Kt=Ht/(Ht+kt),ut=.16+.9*Math.exp(-Math.pow((Kt-xn)/.22,2)),We=Math.max(0,1-Math.abs(Nt+.4)/1.2)*ut,Le=V(.4,1,Kt),Ne=se[0]+(L[0]-se[0])*Le,et=se[1]+(L[1]-se[1])*Le,ln=se[2]+(L[2]-se[2])*Le,Je=se[3]+(L[3]-se[3])*Le,cn=ht*Math.max(Je/255,.62);ne[je]=Ne+(255-Ne)*We*.6,ne[je+1]=et+(255-et)*We*.6,ne[je+2]=ln+(255-ln)*We*.6,ne[je+3]=Math.round(255*Math.min(1,cn+We*.35*(ht>0?1:.6)))}M.putImageData(te,0,0),requestAnimationFrame(Ge)};requestAnimationFrame(Ge)}function fs(e){typeof document>"u"||(e&&!Jn?(Jn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let i=n.target;if(!i.classList.contains("bt-menu"))continue;let s=hs.get(i);i.hasAttribute("data-leaving")?s&&jo(i,s,"close"):n.oldValue!==null&&(s?jo(i,s,"open"):ds(i));continue}n.addedNodes.forEach(i=>{i instanceof HTMLElement&&(i.matches(".bt-menu")?[i]:[...i.querySelectorAll(".bt-menu")]).forEach(ds)})}}),Jn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Jn&&(Jn.disconnect(),Jn=null))}var ul='input.bt-range:not(.bt-range-v):not([aria-label="Seek"])',Qn=new Map,Jo=null,So=!1;function dl(e){let t=Number(e.value),n=Number(e.min||0),i=Number(e.max||100);return i<=1&&n>=0?`${Math.round(t/(i||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function hl(e){if(Qn.has(e)||!e.parentElement||e.disabled||e.style.getPropertyValue("--p0"))return;let t=e.parentElement,n=document.createElement("div");n.className="bt-m3s",n.setAttribute("aria-hidden","true"),n.innerHTML='<i class="a"></i><i class="i"></i><i class="h"></i>';let i=document.createElement("b");i.className="bt-m3s-v",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let s=()=>{let c=Number(e.min||0),h=Number(e.max||100),x=h>c?Math.min(1,Math.max(0,(Number(e.value)-c)/(h-c))):0;n.style.setProperty("--f",String(x)),n.style.setProperty("--W",`${e.offsetWidth}px`),i.textContent=dl(e);let w=e.getBoundingClientRect();i.style.left=`${w.left+x*w.width}px`,i.style.top=`${w.top+w.height/2-14-8-44}px`},r=()=>{n.style.left=`${e.offsetLeft}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2}px`,n.style.width=`${e.offsetWidth}px`,s()};r();let u=()=>{n.setAttribute("data-pressed",""),i.className="bt-m3s-v on",i.isConnected||(e.closest("[data-ui]")??document.body).appendChild(i),s()},d=()=>{n.removeAttribute("data-pressed"),i.className="bt-m3s-v"};e.addEventListener("pointerdown",u),e.addEventListener("input",s),e.addEventListener("change",s),e.addEventListener("keydown",u),e.addEventListener("keyup",d),window.addEventListener("pointerup",d,!0),window.addEventListener("pointercancel",d,!0);let g=new ResizeObserver(r);g.observe(e),g.observe(t),e.setAttribute("data-m3s",""),Qn.set(e,{dispose:()=>{g.disconnect(),e.removeEventListener("pointerdown",u),e.removeEventListener("input",s),e.removeEventListener("change",s),e.removeEventListener("keydown",u),e.removeEventListener("keyup",d),window.removeEventListener("pointerup",d,!0),window.removeEventListener("pointercancel",d,!0),e.removeAttribute("data-m3s"),n.remove(),i.remove(),Qn.delete(e)}})}var Aa=()=>{for(let[e]of Qn)e.isConnected||Qn.get(e)?.dispose();So&&document.querySelectorAll(ul).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&In(t)?.effects?.includes("m3e-slider")&&hl(e)})},ms=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(d=>{d!==e.target&&d.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),i=Number(t.min||0),s=Number(t.max||100),r=s>i?(Number(t.value)-i)/(s-i):0;Math.hypot(e.clientX-(n.left+r*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function ps(e){if(typeof document>"u"||e===So){So&&Aa();return}So=e,So?(Jo=new MutationObserver(Aa),Jo.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",ms,!0),Aa()):(Jo?.disconnect(),Jo=null,window.removeEventListener("pointermove",ms,!0),[...Qn.values()].forEach(t=>t.dispose()))}function gs(e){let t=In(e)?.effects??[];Za(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";hr(n),pr(n),us(n),Er(n),fs(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),tr(),ps(t.includes("m3e-slider"))}function fc(e){return Ua(e),{sync:gs}}export{fc as create};

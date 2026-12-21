var aa={getStyle:()=>{},options:()=>({lens:!0})},_a=e=>{aa=e},In=e=>aa.getStyle(e),Xa=()=>aa.options();var fn="http://www.w3.org/2000/svg",Ts=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",Ls=".bt-menu, .bt-window",Rs=15e4,ks=1.5,qa=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function Va(e,t,n,s,i){let a=Math.abs(e)-(n-i),u=Math.abs(t)-(s-i),d=Math.max(a,0),g=Math.max(u,0),c=Math.hypot(d,g)+Math.min(Math.max(a,u),0)-i,h=e<0?-1:1,b=t<0?-1:1,y,E;if(a>0&&u>0){let R=Math.hypot(a,u)||1;y=a/R*h,E=u/R*b}else a>u?(y=h,E=0):(y=0,E=b);return{sd:c,nx:y,ny:E}}var Cs=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,ca=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,As=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),s=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:s}};function Qa(e,t){let n=t*.9,s=n*.5,{height:i,slope:a}=As(e),u=Math.min(Math.atan(a*(n/t)),Math.PI/180*86),d=Math.asin(Math.sin(u)/ks);return(s+n*i)*Math.tan(u-d)}function Ps(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,Qa(n/1024,e));return t}var Ya=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function Ka(e,t,n,s){for(let i=0;i<t;i++){if(i<n||i>=t-n||n*2>=e){for(let a=0;a<e;a++)s(a,i);continue}for(let a=0;a<n;a++)s(a,i);for(let a=e-n;a<e;a++)s(a,i)}}function Fs({w:e,h:t,r:n},s=1){let i=Cs(e,t,ca()),a=Math.max(0,Math.min(n,e/2,t/2)),d=(Ps(i)||1)*2,g=e/2,c=t/2,h=Math.min(1,640/Math.max(e,t)),b=Math.max(2,Math.round(e*h)),y=Math.max(2,Math.round(t*h)),E=Ya(b,y),R=E.getContext("2d"),U=R.createImageData(b,y),C=128,A=Array.from({length:C+1},(X,W)=>Qa(W/C,i));for(let X=0;X<U.data.length;X+=4)U.data[X]=128,U.data[X+1]=128,U.data[X+2]=128,U.data[X+3]=255;Ka(b,y,Math.ceil((i+a*.3+2)*h),(X,W)=>{let B=(X+.5)/h-g,f=(W+.5)/h-c,{sd:x,nx:G,ny:I}=Va(B,f,g,c,a),q=-x;if(q>=i)return;let ne=A[Math.max(0,Math.min(C,Math.round(Math.max(q,0)/i*C)))],ee=(W*b+X)*4;U.data[ee]=Math.round(255*(.5-G*ne/d)),U.data[ee+1]=Math.round(255*(.5-I*ne/d))}),R.putImageData(U,0,0);let M=Math.min(Math.max(s,1),2,Math.sqrt(9e5/(e*t))||1),K=Math.max(2,Math.round(e*M)),pe=Math.max(2,Math.round(t*M)),L=Ya(K,pe),se=L.getContext("2d"),$=se.createImageData(K,pe);return Ka(K,pe,Math.ceil((10+a*.3)*M),(X,W)=>{let B=(X+.5)/M-g,f=(W+.5)/M-c,{sd:x,nx:G,ny:I}=Va(B,f,g,c,a),q=-x;if(q<0||q>9)return;let ne=G*qa[0]+I*qa[1],ee=.1+.9*Math.pow(Math.max(ne,0),1.6)+.5*Math.pow(Math.max(-ne,0),1.6),xe=Math.exp(-Math.pow(q/1.05,2))+.16*Math.exp(-Math.pow(q/5,2)),Z=Math.min(1,xe*ee),V=(W*K+X)*4;$.data[V]=$.data[V+1]=$.data[V+2]=255,$.data[V+3]=Math.round(255*Z)}),se.putImageData($,0,0),{map:E.toDataURL("image/png"),spec:L.toDataURL("image/png"),scale:d}}var Zt=null,ia=!1,Oo=null,co=null,la=!1,Bs=0,uo=new Map,Wn=new WeakMap,zn=new Set,Os=new WeakMap,lo=new WeakMap,Ds=()=>{let e=Xa().lens;return typeof e=="function"?e():e};function Za(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return Ds()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function er(e,t,n,s){let i=Fs(t,n),a=`lg-${s?"u":"k"}${++Bs}`,u=document.createElementNS(fn,"filter");u.setAttribute("id",a),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let d=document.createElementNS(fn,"feImage");d.setAttribute("href",i.map),d.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i.map),d.setAttribute("x","0"),d.setAttribute("y","0"),d.setAttribute("width",String(t.w)),d.setAttribute("height",String(t.h)),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("result","map"),u.appendChild(d);let g=[];if(t.w*t.h>Rs){let E=document.createElementNS(fn,"feDisplacementMap");E.setAttribute("in","SourceGraphic"),E.setAttribute("in2","map"),E.setAttribute("scale",String(i.scale)),E.setAttribute("xChannelSelector","R"),E.setAttribute("yChannelSelector","G"),E.setAttribute("result","out"),u.appendChild(E),g.push({el:E,base:i.scale}),Zt.appendChild(u);let R=new Image;R.src=i.map;let U={id:a,node:u,bases:g,spec:i.spec,ready:(R.decode?R.decode():Promise.resolve()).catch(()=>{})};return s||uo.set(e,U),U}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[E,R,U]of c){let C=document.createElementNS(fn,"feDisplacementMap");C.setAttribute("in","SourceGraphic"),C.setAttribute("in2","map"),C.setAttribute("scale",String(i.scale*R)),C.setAttribute("xChannelSelector","R"),C.setAttribute("yChannelSelector","G"),C.setAttribute("result",`d${E}`),u.appendChild(C),g.push({el:C,base:i.scale*R});let A=document.createElementNS(fn,"feColorMatrix");A.setAttribute("in",`d${E}`),A.setAttribute("type","matrix"),A.setAttribute("values",U),A.setAttribute("result",E),u.appendChild(A)}for(let[E,R,U]of[["r","g","rg"],["rg","b","out"]]){let C=document.createElementNS(fn,"feBlend");C.setAttribute("in",E),C.setAttribute("in2",R),C.setAttribute("mode","screen"),C.setAttribute("result",U),u.appendChild(C)}Zt.appendChild(u);let h=new Image;h.src=i.map;let b=(h.decode?h.decode():Promise.resolve()).catch(()=>{}),y={id:a,node:u,bases:g,spec:i.spec,ready:b};return s||uo.set(e,y),y}var Hs={w:54,h:29,r:14.5};function ja(){if(!Za()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${ca()}`,t=uo.get(e)??er(e,Hs,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var Gs=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function Ns(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,s=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(s)?s:parseFloat(t.borderTopLeftRadius)||0}var Is=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",zs=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],Ws=28;function Us(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let s=document.createElementNS(fn,"animate");s.setAttribute("attributeName","scale"),s.setAttribute("calcMode","discrete"),s.setAttribute("dur",`${Ws}s`),s.setAttribute("repeatCount","indefinite"),s.setAttribute("values",zs.map(i=>(n*i).toFixed(2)).join(";")),t.appendChild(s)}}}function tr(e,t=!1){let n=e.offsetWidth,s=e.offsetHeight;if(n<4||s<4||!Gs(e))return;let i=Math.min(Ns(e),n/2,s/2),a=window.devicePixelRatio||1,u=e.matches(Ls),d=U=>Math.max(4,Math.round(U/4)*4),g=(u?`${n}x${s}r${Math.round(i)}`:`${d(n)}x${d(s)}r${Math.round(i)}@${a}`)+`b${ca()}`,c=Wn.get(e);if(c?.key===g){clearTimeout(lo.get(e)),lo.delete(e);return}if(c&&u&&!t){clearTimeout(lo.get(e)),lo.set(e,window.setTimeout(()=>{lo.delete(e),e.isConnected&&tr(e,!0)},140));return}let h={w:u?n:d(n),h:u?s:d(s),r:i},b=!u&&uo.get(g)||er(g,h,a,u);if(c&&u&&c.lens.node.remove(),Wn.set(e,{key:g,lens:b}),e.style.setProperty("--lg-spec",`url("${b.spec}")`),!Za())return;let y=!c;y&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let R=y&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map(U=>U.finished)):Promise.resolve();Promise.all([b.ready,R]).then(()=>{Wn.get(e)?.lens!==b||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${b.id})`),e.removeAttribute("data-lens-pending"),y&&u&&e.matches(".bt-window")&&$s(e,b),e.matches(Is)&&Us(b))})}var Ja=[.28,.58,.8,.93,1];function $s(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let s=i=>t.bases.forEach(({el:a,base:u})=>a.setAttribute("scale",String(u*i)));s(0),Ja.forEach((i,a)=>Os.set(e,window.setTimeout(()=>{t.node.isConnected&&s(i)},(a+1)/Ja.length*n)))}function _s(){if(la=!1,!ia)return;let e=new Set(document.querySelectorAll(Ts));for(let t of e)zn.has(t)||(zn.add(t),co?.observe(t)),tr(t);for(let t of[...zn])if(!t.isConnected){zn.delete(t),co?.unobserve(t);let n=Wn.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Wn.delete(t)}}var Do=()=>{la||(la=!0,requestAnimationFrame(_s))};function Ho(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var ra=()=>document.documentElement.classList.add("lg-inactive"),sa=()=>document.documentElement.classList.remove("lg-inactive");function nr(e){if(!(typeof document>"u")){if(e===ia){e&&(Do(),ja());return}if(ia=e,e)Zt=document.createElementNS(fn,"svg"),Zt.setAttribute("aria-hidden","true"),Zt.setAttribute("width","0"),Zt.setAttribute("height","0"),Zt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Zt.appendChild(document.createElementNS(fn,"defs")),document.body.appendChild(Zt),co=new ResizeObserver(Do),Oo=new MutationObserver(Do),Oo.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",Ho,{passive:!0}),document.addEventListener("pointerdown",Ho,{passive:!0}),window.addEventListener("blur",ra),window.addEventListener("focus",sa),document.hasFocus()||ra(),Do(),ja();else{Oo?.disconnect(),co?.disconnect(),Oo=co=null,document.removeEventListener("pointermove",Ho),document.removeEventListener("pointerdown",Ho),window.removeEventListener("blur",ra),window.removeEventListener("focus",sa),sa();for(let t of zn)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Wn.delete(t);zn.clear(),uo.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Zt?.remove(),Zt=null}}}var Xs=".btn, .bt-nav, .bt-tab, .bt-toplink",or="__turbothemesRipple";function ar(){if(typeof document>"u")return;let e=document;e[or]||(e[or]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(Xs);if(!n||n.disabled)return;let s=n.closest("[data-ui]")?.getAttribute("data-ui");if(!s||!In(s)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let i=n.getBoundingClientRect(),a=Math.max(i.width,i.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${a}px;height:${a}px;left:${t.clientX-i.left-a/2}px;top:${t.clientY-i.top-a/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function an(e,t,{omega:n,zeta:s},i){let a=e.x-t;if(s>.9995){let g=e.v+n*a,c=Math.exp(-n*i);e.x=t+(a+g*i)*c,e.v=(e.v-n*g*i)*c}else{let g=n*Math.sqrt(1-s*s),c=(e.v+s*n*a)/g,h=Math.exp(-s*n*i),b=Math.cos(g*i),y=Math.sin(g*i),E=(a*b+c*y)*h;e.x=t+E,e.v=h*g*(c*b-a*y)-s*n*E}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var yt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},rr=new WeakSet;var sr={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ir(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var qs=2.27;function Vs(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Ys=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),Ks=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,js=`#version 300 es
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
`,lr=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function cr(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function ur(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function ua(e,t){let[n,s,i]=ir(t);e[0]=n,e[1]=s,e[2]=i}async function Js(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,s=0,i=0,a,u=new Float32Array(0),d=!1;function g(){let f=(ee,xe)=>{let Z=n.createShader(ee);return n.shaderSource(Z,xe),n.compileShader(Z),Z},x=f(n.VERTEX_SHADER,Ks),G=f(n.FRAGMENT_SHADER,js),I=n.createProgram();if(n.attachShader(I,x),n.attachShader(I,G),n.bindAttribLocation(I,0,"aPos"),n.bindAttribLocation(I,1,"aUv"),n.linkProgram(I),!n.getProgramParameter(I,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let ee of[x,G])n.getShaderParameter(ee,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(ee));throw new Error("The glass shader did not link")}n.useProgram(I),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,Ys,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let q=n.getUniformBlockIndex(I,"Lens");n.uniformBlockBinding(I,q,0);let ne=n.getActiveUniforms(I,n.getUniformIndices(I,[...lr]),n.UNIFORM_OFFSET);return a=Object.fromEntries(lr.map((ee,xe)=>[ee,ne[xe]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(I,q,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(I,"uBack"),0),n.uniform1i(n.getUniformLocation(I,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=g();function c(f,x,G,I){return n.activeTexture(n.TEXTURE0+x),f?n.bindTexture(n.TEXTURE_2D,f):(f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,I?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,G),I&&n.generateMipmap(n.TEXTURE_2D),f}let h=new Set,b=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,E=()=>{y||(y=requestAnimationFrame(B))};e.addEventListener("webglcontextlost",f=>{f.preventDefault(),d=!1}),e.addEventListener("webglcontextrestored",()=>{for(let f of h)f.bgTex=f.fgTex=null,f.dirty=!0;s=e.width,i=e.height,d=g(),E()});let R=new IntersectionObserver(f=>{for(let x of f)for(let G of h)G.canvas===x.target&&(G.visible=x.isIntersecting,G.visible&&(G.dirty=!0));E()}),U=()=>{h.forEach(f=>f.dirty=!0),E()};new MutationObserver(U).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver(U).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function C(f,x){let G=Math.min(window.devicePixelRatio||1,2),I=Math.max(2,Math.round(x.width*G)),q=Math.max(2,Math.round(x.height*G));if(!(I===f.devW&&q===f.devH&&G===f.dpr)){f.devW=I,f.devH=q,f.dpr=G,f.canvas.width=I,f.canvas.height=q;for(let ne of[f.bgCanvas,f.fgCanvas])ne.width=I,ne.height=q}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",f=>{A.x=f.clientX,A.y=f.clientY,A.active=!0,A.moved=!0,E()},{passive:!0}),window.addEventListener("scroll",()=>{A.moved=!0,E()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,E()});for(let f of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(f,E,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",f=>{!yt.on||f.pointerId!==M.id||(M.x=f.clientX,M.y=f.clientY,M.over=f.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",f=>{!yt.on||f.button!==0||rr.has(f)||(M.x=f.clientX,M.y=f.clientY,M.over=f.target,M.id=f.pointerId)},{passive:!0,capture:!0});let K=f=>{if(f.pointerId===M.id){M.id=-1;for(let x of h)x.light.press=!1}};window.addEventListener("pointerup",K,{passive:!0,capture:!0}),window.addEventListener("pointercancel",K,{passive:!0,capture:!0});let pe=f=>{if(f.key!==" "&&f.key!=="Enter")return;let x=f.type==="keydown";if(x&&(!yt.on||f.repeat))return;let G=document.activeElement;for(let I of h){let q=I.canvas.parentElement,ne=x&&!!G&&!!q&&(q.contains(G)||G.contains(q));ne&&!I.light.key&&!I.light.press&&(I.light.x=I.light.y=0),I.light.key=ne}E()};window.addEventListener("keydown",pe,!0),window.addEventListener("keyup",pe,!0),window.addEventListener("focusout",()=>{for(let f of h)f.light.key=!1;E()},!0);function L(f,x,G,I){let q=f.light,ne=f.u.light;if(!yt.on&&q.glow.x===0&&ne[3]===0)return{changed:!1,moving:!1};if(yt.on&&f.lensHx>0&&M.id!==-1&&!q.press){let le=f.canvas.getBoundingClientRect(),ve=le.left+f.lensX*x.unit,Te=le.top+f.lensY*x.unit,Ae=f.canvas.parentElement;Math.abs(M.x-ve)<=f.lensHx*x.unit&&Math.abs(M.y-Te)<=f.lensHy*x.unit&&!!Ae&&M.over instanceof Node&&Ae.contains(M.over)&&!Ae.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(q.press=!0,q.x=M.x-ve,q.y=M.y-Te)}let ee=q.press||q.key,xe=yt.on&&ee?yt.press:0,Z=!1;I?(q.glow.x=xe,q.glow.v=0):Z=an(q.glow,xe,ee?{omega:2*Math.PI/Math.max(yt.rise,.01),zeta:Math.min(1,Math.max(.05,1-yt.riseBounce))}:{omega:2*Math.PI/Math.max(yt.fade,.01),zeta:1},G);let V=Math.min(1,Math.max(0,q.glow.x)),Ke=ur(f.canvas)==="dark"?yt.strengthDark:yt.strength,gt=Math.min(Math.max(yt.sizeMin,yt.sizeMax),Math.max(yt.sizeMin,yt.size*2*Math.max(f.lensHx,f.lensHy)*x.unit)),_e=V>0?[q.x/x.unit,q.y/x.unit,gt/x.unit,V*Math.min(1,Math.max(0,Ke))]:[0,0,1,0],He=_e[0]!==ne[0]||_e[1]!==ne[1]||_e[2]!==ne[2]||_e[3]!==ne[3];if(He)for(let le=0;le<4;le++)ne[le]=_e[le];return{changed:He,moving:Z}}function se(f,x){let G=f.canvas.getBoundingClientRect(),I=A.x-(G.left+f.lensX*x.unit),q=A.y-(G.top+f.lensY*x.unit),ee=Math.hypot(I,q)>.5?Math.round(Math.atan2(q,I)*(360/Math.PI)):f.aim,xe=x.cursorLight?A.mix:0,Z=xe===f.u.lightMix&&(xe===0||ee===f.aim);return ee!==f.aim&&(f.aim=ee,f.u.lightDir[0]=Math.cos(ee*Math.PI/360),f.u.lightDir[1]=Math.sin(ee*Math.PI/360)),f.u.lightMix=xe,!Z}function $(f){if(!d||!f.bgTex||!f.fgTex)return;(s<f.devW||i<f.devH)&&(s=e.width=Math.max(s,f.devW),i=e.height=Math.max(i,f.devH)),n.viewport(0,i-f.devH,f.devW,f.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,f.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f.fgTex);let x=f.u;u.set(x.size,a.uSize),u[a.uUnit]=x.unit,u[a.uDevicePx]=x.devicePx,u[a.uBlurShift]=x.blurShift,u.set(x.center,a.uCenter),u.set(x.half,a.uHalf),u[a.uRadius]=x.radius,u[a.uBevel]=x.bevel,u[a.uRefract]=x.refract,u[a.uMag]=x.mag,u[a.uDisp]=x.disp,u[a.uBlurC]=x.blurC,u[a.uBlurE]=x.blurE,u[a.uFrost]=x.frost,u[a.uRim]=x.rim,u[a.uCaustic]=x.caustic,u[a.uInner]=x.inner,u[a.uTopRefl]=x.topRefl,u[a.uShOp]=x.shOp,u[a.uShSoft]=x.shSoft,u[a.uShOff]=x.shOff,u.set(x.stretch,a.uStretch),u.set(x.shift,a.uShift),u.set(x.frostCenter,a.uFrostCenter),u.set(x.frostEdge,a.uFrostEdge),u.set(x.surface,a.uSurface),u[a.uLensOn]=x.lensOn,u.set(x.lightDir,a.uLightDir),u[a.uLightMix]=x.lightMix,u.set(x.light,a.uLight),u[a.uFgHide]=x.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),f.ctx.clearRect(0,0,f.devW,f.devH),f.ctx.drawImage(e,0,0,f.devW,f.devH,0,0,f.devW,f.devH)}function X(f,x){let G=performance.now(),I=f.spec();C(f,I);let q=ur(f.canvas),ne=sr[q],ee=f.bgCanvas.getContext("2d"),xe=f.fgCanvas.getContext("2d");for(let Ke of[ee,xe])Ke.setTransform(1,0,0,1,0,0),Ke.clearRect(0,0,f.devW,f.devH),Ke.setTransform(f.dpr,0,0,f.dpr,0,0);let Z=I.draw(ee,xe,ne,q);d&&(f.bgTex=c(f.bgTex,0,f.bgCanvas,!0),f.fgTex=c(f.fgTex,1,f.fgCanvas,!1));let V=f.u;V.size[0]=f.devW,V.size[1]=f.devH,V.unit=I.unit*f.dpr,V.devicePx=1/(I.unit*f.dpr),V.blurShift=Math.log2(Math.max(I.unit*f.dpr/qs,.001)),V.center[0]=Z.x,V.center[1]=Z.y,V.half[0]=Math.max(Z.hx,.5),V.half[1]=Math.max(Z.hy,.5),V.radius=Math.max(0,Math.min(Z.radius,Math.min(Z.hx,Z.hy)-.5)),V.bevel=Math.max(Z.bevel,1),V.refract=Z.refract,V.mag=Z.mag,V.disp=Z.disp,V.blurC=Z.blurCenter,V.blurE=Z.blurEdge,V.frost=Z.frost,V.rim=Z.rim,V.caustic=Z.caustic,V.inner=Z.inner,V.topRefl=Z.topRefl,V.shOp=Z.shadowOpacity,V.shSoft=Z.shadowSoftness,V.shOff=Z.shadowOffset,V.stretch[0]=Z.stretchX,V.stretch[1]=Z.stretchY,V.shift[0]=Z.shiftX,V.shift[1]=0,ua(V.frostCenter,Z.frostCenter??ne.frostCenter),ua(V.frostEdge,Z.frostEdge??ne.frostEdge),(x||!f.surface)&&(f.surface=getComputedStyle(f.canvas).getPropertyValue("--glass-surface").trim()||ne.surface),ua(V.surface,f.surface.startsWith("#")?f.surface:ne.surface),V.lensOn=Z.visible===!1?0:1,V.fgHide=I.fgUnderLens??0,f.lensX=Z.x,f.lensY=Z.y,f.lensHx=Z.visible===!1?0:Z.hx*Z.stretchX,f.lensHy=Z.visible===!1?0:Z.hy*Z.stretchY,se(f,I),$(f),f.renders++,f.renderMs+=performance.now()-G}let W=0;function B(f){y=0;let x=W?Math.min((f-W)/1e3,1/30):1/60;W=f;let G=A.active?1:0,I=A.mix;A.mix=b.matches?G:A.mix+(G-A.mix)*Math.min(1,x*6),Math.abs(A.mix-G)<.002&&(A.mix=G);let q=A.moved||A.mix!==I;A.moved=!1;let ne=A.mix!==G;for(let ee of h){let xe=ee.spec(),Z=xe.step?.(x,b.matches)??!1;if(Z&&(ne=!0),!ee.visible)continue;let V=L(ee,xe,x,b.matches);if(V.moving&&(ne=!0),Z||ee.dirty||xe.alwaysRender){let Ke=ee.dirty;ee.dirty=!1,X(ee,Ke),xe.alwaysRender&&(ne=!0)}else if(q&&ee.devW>0){let Ke=ee.spec();(Ke.cursorLight&&se(ee,Ke)||V.changed)&&$(ee)}else V.changed&&ee.devW>0&&$(ee)}ne?y=requestAnimationFrame(B):W=0}return E(),{async createView(f,x){let G={canvas:f,ctx:f.getContext("2d",{willReadFrequently:!1}),spec:x,bgCanvas:cr(),fgCanvas:cr(),bgTex:null,fgTex:null,u:Vs(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(G),R.observe(f),C(G,x()),E(),{invalidate:()=>{G.dirty=!0,E()},stats:()=>({renders:G.renders,ms:G.renderMs}),dispose:()=>{h.delete(G),R.unobserve(f),n.deleteTexture(G.bgTex),n.deleteTexture(G.fgTex)}}}}}var dr=null;function Go(){return dr??=Js(),dr}function mn(e,t,n,s,i){let a=e.x-t;if(s>.9995){let d=e.v+n*a,g=Math.exp(-n*i);e.x=t+(a+d*i)*g,e.v=(e.v-n*d*i)*g}else{let d=n*Math.sqrt(1-s*s),g=(e.v+s*n*a)/d,c=Math.exp(-s*n*i),h=Math.cos(d*i),b=Math.sin(d*i),y=(a*h+g*b)*c;e.x=t+y,e.v=c*d*(g*h-a*b)-s*n*y}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var En={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,rn=e=>Math.max(0,Math.min(1,e)),Ht={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function ho(e,t,n,s,i=Ht){let a=Math.max(-.12,Math.min(1.15,e)),u=rn(e),d=qt(t.w/2,n.w/2,a),g=qt(t.h/2,n.h/2,a),c=s*(1-u),h=1-c;return{hx:d,hy:g,radius:Math.min(qt(t.h/2,i.cornerRadius,u),Math.min(d,g)-1),bevel:Math.max(qt(t.h*.42,i.bevelWidth,u),2),refract:qt(i.restRefraction,i.refraction,u)*qt(.06,1,h),mag:i.magnification*u,disp:i.dispersion*h,blurCenter:qt(i.blurCenter,i.frostBlur,c),blurEdge:qt(i.blurEdge,i.frostBlur,c),frost:c,rim:i.rimIntensity*qt(.04,1,h),caustic:i.causticStrength*h,inner:i.innerShading*h,topRefl:i.topReflection*h,shadowOpacity:i.shadowOpacity*qt(.55,1,u)*h,shadowSoftness:i.shadowSoftness*qt(.6,1,u),shadowOffset:i.shadowOffset*qt(.5,1,u)}}function fo(e,t,n,s,i,a){let u=Math.max(0,Math.min(a,s/2,i/2));e.beginPath(),e.roundRect(t,n,Math.max(s,0),Math.max(i,0),u)}function No(e,t){let{x:n,y:s,length:i,height:a,fillEnd:u}=t;fo(e,n,s-a/2,i,a,a/2),e.fillStyle=t.track,e.fill();let d=Math.max(n+a,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,fo(e,n,s-a/2,d-n,a,a/2),e.fillStyle=t.accent,e.fill(),e.restore())}function da(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var hr=32,Vt=.6,Qs=.5,Zs={w:245*Vt,h:120*Vt},mr={w:132*Vt,h:68*Vt},ei=22,ti={...Ht,refraction:Ht.refraction*Vt,restRefraction:Ht.restRefraction*Vt,bevelWidth:Ht.bevelWidth*Vt,cornerRadius:Ht.cornerRadius*Vt,blurEdge:Ht.blurEdge*Vt,frostBlur:Ht.frostBlur*Vt,shadowSoftness:Ht.shadowSoftness*Vt,shadowOffset:Ht.shadowOffset*Vt},mo=mr.w/2,zt={x:80,top:80,bottom:220},fr={stretch:3,smoothing:30},ni="input.bt-range:not(.bt-range-v)",Un=new Map,Io=null,po=!1,oi=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function ha(e,t,n){let s=getComputedStyle(e).getPropertyValue(t).trim();if(!s)return n;let i=document.createElement("span");i.style.cssText=`display:none;color:${n}`,i.style.color=s,(e.parentElement??document.body).appendChild(i);let a=getComputedStyle(i).color;return i.remove(),a||n}function ai(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(s=>Math.round(Number(s)).toString(16).padStart(2,"0")).join("")}function ri(e){if(Un.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let s={areaW:0,unit:1},i=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,a=()=>{s.unit=i()/hr,s.areaW=e.offsetWidth;let W=s.unit;n.style.left=`${e.offsetLeft-zt.x*W}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-zt.top*W}px`,n.style.width=`${s.areaW+zt.x*2*W}px`,n.style.height=`${(zt.top+zt.bottom)*W}px`};a();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),d=()=>{let{min:W,max:B}=u();return B>W?rn((Number(e.value)-W)/(B-W)):0},g={value:{x:d(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,h=null,b=!1,y=()=>Math.max(s.areaW/s.unit,1),E=()=>{let W=ho(g.press.x,mr,Zs,1,ti),B=rn(g.press.x),f=y();return{lens:W,x:mo+g.value.x*(f-2*mo)-ei*B*0}},R=(W,B)=>{if(W!==e.value){let f=oi();f?f.call(e,W):e.value=W,e.dispatchEvent(new Event("input",{bubbles:!0}))}B==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},U=W=>{let{min:B,max:f,step:x}=u(),G=B+rn(W)*(f-B),I=Math.min(f,Math.max(B,Math.round((G-B)/x)*x+B));R(String(Number(I.toFixed(6))),"input")},C=W=>W.clientX-e.getBoundingClientRect().left,A=W=>{if(W.button!==0||c)return;e.setPointerCapture(W.pointerId),e.focus({preventScroll:!0}),g.pressed=!0;let B=C(W),{lens:f,x}=E(),G=d();Math.abs(B/s.unit-x)>f.hx+8&&(G=rn((B/s.unit-mo)/Math.max(1,y()-2*mo)),U(G)),c={id:W.pointerId,startX:B,startFraction:G,before:e.value,moved:!1},h?.invalidate(),W.preventDefault()},M=W=>{if(!c||W.pointerId!==c.id)return;let B=C(W)-c.startX;Math.abs(B)>3&&(c.moved=!0),U(c.startFraction+B/Math.max(1,s.areaW-2*mo*s.unit))},K=W=>{if(c&&W.pointerId!==c.id)return;c&&W.type==="pointercancel"&&!c.moved&&R(c.before,"input");let B=c;c=null,g.pressed=!1,B&&R(e.value,"change"),h?.invalidate()},pe=()=>h?.invalidate();e.addEventListener("pointerdown",A),e.addEventListener("pointermove",M),e.addEventListener("pointerup",K),e.addEventListener("pointercancel",K),e.addEventListener("input",pe);let L=()=>{a(),h?.invalidate()};document.addEventListener("visibilitychange",L),window.addEventListener("pageshow",L),window.addEventListener("pointerup",L,!0),window.addEventListener("pointercancel",L,!0),e.style.touchAction="pan-y";let se=new ResizeObserver(()=>{a(),h?.invalidate()});se.observe(e),se.observe(t);let $=new MutationObserver(()=>h?.invalidate());$.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]});let X=()=>{b=!0,h?.dispose(),h=null,se.disconnect(),$.disconnect(),document.removeEventListener("visibilitychange",L),window.removeEventListener("pageshow",L),window.removeEventListener("pointerup",L,!0),window.removeEventListener("pointercancel",L,!0),e.style.touchAction="",e.removeEventListener("pointerdown",A),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",K),e.removeEventListener("pointercancel",K),e.removeEventListener("input",pe),e.removeAttribute("data-gs"),n.remove(),Un.delete(e)};Un.set(e,{dispose:X}),Promise.resolve(Go()).then(W=>W.createView(n,()=>{let B=s.unit;return{width:s.areaW+zt.x*2*B,height:(zt.top+zt.bottom)*B,unit:B,cursorLight:!0,step(f,x){let G=d(),I=g.pressed?1:0;if(x)return g.value={x:G,v:0},g.press={x:I,v:0},g.stretch=0,!1;let q=mn(g.value,G,fr.smoothing,1,f),ne=g.value.v*y(),ee=Math.max(-.04,Math.min(.04,ne*3e-5*fr.stretch));g.stretch+=(ee-g.stretch)*Math.min(1,f*18);let xe=mn(g.press,I,En.omega,En.zeta,f);return q||xe||Math.abs(g.stretch)>1e-4},draw(f,x,G){let I=ha(e,"--rng-track",G.track),q=ha(e,"--rng-fill",G.accent);n.style.setProperty("--glass-surface",ai(ha(e,"--bg",G.surface),G.surface)),No(f,{x:zt.x*B,y:zt.top*B,length:s.areaW,height:hr*Qs*B,fillEnd:(zt.x+E().x)*B,track:I,accent:q});let{lens:ne,x:ee}=E();return{...ne,x:zt.x+ee,y:zt.top,stretchX:1+Math.abs(g.stretch),stretchY:1-Math.abs(g.stretch)*.45,shiftX:g.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then(W=>{if(b){W.dispose();return}h=W,e.setAttribute("data-gs","")}).catch(()=>X())}var fa=()=>{for(let[e]of Un)e.isConnected||Un.get(e)?.dispose();po&&document.querySelectorAll(ni).forEach(e=>{e.closest('[data-ui="liquid"]')&&ri(e)})};function pr(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===po){po&&fa();return}po=t,po?(Io=new MutationObserver(()=>fa()),Io.observe(document.body,{childList:!0,subtree:!0}),fa()):(Io?.disconnect(),Io=null,[...Un.values()].forEach(n=>n.dispose()))}var si='input[type="checkbox"]',_n=new Map,zo=null,go=!1,Wt={w:137,h:60},Cn={w:81,h:51},gr=(Wt.h-Cn.h)/2,ii={x:60,top:50,bottom:130},ma={speed:.11,window:80},pa=1.55,li=26,ci=.3,Tt=100,ui={x:40,top:40,bottom:120},$n=1.2,di=.55,Wo=1.18;function br(e,t,n){let s=document.createElement("span");s.style.cssText=`display:none;color:${n}`,s.style.color=t,(e.parentElement??document.body).appendChild(s);let i=getComputedStyle(s).color;return s.remove(),i||n}var hi=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(s=>Math.round(Number(s)).toString(16).padStart(2,"0")).join("")};function fi(e){if(_n.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="bt-glass-canvas",s.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(s);let i={unit:1,w:0,h:0},a=n?ii:ui,u=()=>{let $=e.offsetHeight||(n?28:22);i.h=$,i.unit=n?$/Wt.h:$/Tt,i.w=n?Wt.w*i.unit:$;let X=i.unit,W=n?{w:Wt.w,h:Wt.h}:{w:Tt,h:Tt};s.style.left=`${e.offsetLeft-a.x*X}px`,s.style.top=`${e.offsetTop-a.top*X}px`,s.style.width=`${(W.w+a.x*2)*X}px`,s.style.height=`${(W.h+a.top+a.bottom)*X}px`};u();let d={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},g=null,c=null,h=!1,b=Wt.w-Cn.w-gr*2,y=$=>$.clientX-e.getBoundingClientRect().left,E=$=>{e.checked!==$&&e.click()},R=$=>{$.button!==0||e.disabled||(d.pressed=!0,c?.invalidate(),!(!n||g)&&(e.setPointerCapture($.pointerId),g={id:$.pointerId,startX:y($),startPos:e.checked?1:0,moved:!1,trail:[{x:y($),t:$.timeStamp}]},$.preventDefault()))},U=$=>{let X=g;if(!X||$.pointerId!==X.id)return;for(X.trail.push({x:y($),t:$.timeStamp});X.trail.length>2&&$.timeStamp-X.trail[0].t>ma.window;)X.trail.shift();let W=y($)-X.startX;!X.moved&&Math.abs(W)<3||(X.moved=!0,d.dragPos=rn(X.startPos+W/(b*i.unit)),c?.invalidate())},C=$=>{d.pressed=!1;let X=g;if(!(X&&$.pointerId!==X.id)){if(g=null,X){if($.type==="pointercancel")d.dragPos=null;else{let W=X.trail[0],B=$.timeStamp-W.t,f=B>0&&B<=ma.window*2?(y($)-W.x)/B:0,x=X.moved?Math.abs(f)>=ma.speed?f>0:(d.dragPos??0)>.5:!e.checked;d.dragPos=null,E(x)}$.preventDefault()}c?.invalidate()}},A=$=>{n&&$.isTrusted&&$.detail>0&&$.preventDefault()},M=()=>c?.invalidate(),K=()=>{d.hover=!0,c?.invalidate()},pe=()=>{d.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",K),e.addEventListener("pointerleave",pe),e.addEventListener("pointerdown",R),e.addEventListener("pointermove",U),e.addEventListener("pointerup",C),e.addEventListener("pointercancel",C),e.addEventListener("pointerleave",C),e.addEventListener("change",M),e.addEventListener("click",A);let L=new ResizeObserver(()=>{u(),c?.invalidate()});L.observe(e),L.observe(t);let se=()=>{h=!0,c?.dispose(),c=null,L.disconnect();for(let[$,X]of[["pointerdown",R],["pointermove",U],["pointerup",C],["pointercancel",C],["pointerleave",C],["change",M],["click",A]])e.removeEventListener($,X);e.removeEventListener("pointerenter",K),e.removeEventListener("pointerleave",pe),e.removeAttribute("data-gc"),s.remove(),_n.delete(e)};_n.set(e,{dispose:se}),Promise.resolve(Go()).then($=>$.createView(s,()=>{let X=i.unit,W=n?{w:Wt.w,h:Wt.h}:{w:Tt,h:Tt};return{width:(W.w+a.x*2)*X,height:(W.h+a.top+a.bottom)*X,unit:X,cursorLight:!0,step(B,f){if(n){let q=d.dragPos??(e.checked?1:0);if(f)return d.pos={x:q,v:0},d.press={x:d.pressed?1:0,v:0},!1;let ne=d.dragPos===null&&Math.abs(d.pos.x-q)>.08,ee=d.dragPos!==null?mn(d.pos,q,40,1,B):mn(d.pos,q,15,1-ci,B),xe=mn(d.press,d.pressed||ne?1:d.hover?.32:0,En.omega,En.zeta,B);return ee||xe}let x=e.checked?1:0;if(f)return d.fill={x,v:0},d.press={x:d.pressed?1:0,v:0},!1;let G=mn(d.fill,x,18,1,B),I=mn(d.press,d.pressed?1:d.hover?.32:0,En.omega,En.zeta,B);return G||I},draw(B,f,x){let G=br(e,"hsl(var(--accent))",x.accent);if(s.style.setProperty("--glass-surface",hi(br(e,"hsl(var(--bg))",x.surface),x.surface)),n){No(B,{x:a.x*X,y:(a.top+Wt.h/2)*X,length:Wt.w*X,height:Wt.h*X,fillEnd:(a.x+Wt.w)*X,track:x.track,accent:G,fillOpacity:rn(d.pos.x)});let _e=Cn.h*pa/120,He={...da(Ht,_e),refraction:li,cornerRadius:999};return{...ho(d.press.x,Cn,{w:Cn.w*pa,h:Cn.h*pa},1,He),x:a.x+gr+Cn.w/2+d.pos.x*b,y:a.top+Wt.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let I=Tt*X,q=a.x*X,ne=a.top*X,ee=e.closest('[data-shape="circle"]')?Tt/2:30,xe=ee/Tt*I;fo(B,q,ne,I,I,xe),B.fillStyle=x.well,B.fill();let Z=rn(d.fill.x);if(Z>0){if(B.save(),B.globalAlpha=Z,fo(B,q,ne,I,I,xe),B.fillStyle=G,B.fill(),Z>.02){let _e=q+I/2,He=ne+I/2,le=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Ae,Ee])=>[_e+Ae*I,He+Ee*I]),ve=Math.hypot(le[1][0]-le[0][0],le[1][1]-le[0][1]),Te=Math.hypot(le[2][0]-le[1][0],le[2][1]-le[1][1]);B.strokeStyle="#ffffff",B.lineWidth=I*.13,B.lineCap="round",B.lineJoin="round",B.setLineDash([ve+Te,ve+Te]),B.lineDashOffset=(ve+Te)*(1-Z),B.beginPath(),B.moveTo(le[0][0],le[0][1]),B.lineTo(le[1][0],le[1][1]),B.lineTo(le[2][0],le[2][1]),B.stroke()}B.restore()}let V=da(Ht,Tt*$n*Wo/120),Ke={...V,restRefraction:V.refraction*di,cornerRadius:ee*$n*Wo},gt=ho(d.press.x,{w:Tt*$n,h:Tt*$n},{w:Tt*$n*Wo,h:Tt*$n*Wo},0,Ke);return gt.radius=ee*(gt.hy/(Tt/2)),{...gt,x:a.x+Tt/2,y:a.top+Tt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then($=>{if(h){$.dispose();return}c=$,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>se())}var ga=()=>{for(let[e]of _n)e.isConnected||_n.get(e)?.dispose();go&&document.querySelectorAll(si).forEach(e=>{e.closest('[data-ui="liquid"]')&&fi(e)})};function xr(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===go){go&&ga();return}go=t,go?(zo=new MutationObserver(()=>ga()),zo.observe(document.body,{childList:!0,subtree:!0}),ga()):(zo?.disconnect(),zo=null,[..._n.values()].forEach(n=>n.dispose()))}var bo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},wr=1.08,vr=1.04,yr=6,ot={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},xo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function ba(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var mi=".btn",en=new Map,$o=!1,Xn=0,Uo=0,pi=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Er=e=>{let t=en.get(e);return t||en.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},_o=e=>e instanceof Element?e.closest(mi):null,Sr=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),xa=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function gi(e,t){let n=e.el,s=Math.max(n.offsetWidth,1),i=Math.max(n.offsetHeight,1),a=Math.max(s,i),u=1+2*yr/s,d=e.down||!!e.by,g=d?Math.min(wr,u):e.hover?Math.min(1+(vr-1)*.5,u):1,c=an(e.press,d?1:0,bo.press,t);c=an(e.gx,e.hover?1:0,bo.hoverX,t)||c,c=an(e.gy,e.hover?1:0,bo.hoverY,t)||c,c=an(e.scale,g,bo.press,t)||c;let h=a<=ot.smallUntil,b=e.hover&&!e.down?e.lean.x*.25:0,y=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let f=e.by,x=xa(e),G=h?f.nx-f.x-(x.x-f.cx):f.nx-xo(f.nx,x.x-s/2,x.x+s/2),I=h?f.ny-f.y-(x.y-f.cy):f.ny-xo(f.ny,x.y-i/2,x.y+i/2),q=h?ot.smallReach+ot.smallReachPerPx*a:Math.min(ot.reachMax,ot.reach+ot.reachPerPx*a);b=ba(G,q,ot.resistance),y=ba(I,q,ot.resistance),t>0&&(e.dx+=((x.x-f.lx)/t-e.dx)*Math.min(1,t*ot.driftIn),e.dy+=((x.y-f.ly)/t-e.dy)*Math.min(1,t*ot.driftIn)),f.lx=x.x,f.ly=x.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*ot.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*ot.driftOut);let E=e.by?{omega:2*Math.PI/(ot.follow+ot.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/ot.release,zeta:1-ot.releaseBounce};c=an(e.px,b,E,t)||c,c=an(e.py,y,E,t)||c;let R=h?ot.smallStretchMax:ot.stretchMax,U=Math.hypot(e.px.x,e.py.x),C=Math.hypot(e.px.v,e.py.v),A=Math.hypot(e.dx,e.dy),M=Math.min(R,ot.stretch*U/a+ot.stretchPerSpeed*C+ot.stretchPerDrift*A),K=U>.2?Math.atan2(e.py.x,e.px.x):C>1?Math.atan2(e.py.v,e.px.v):A>1?Math.atan2(e.dy,e.dx):0,pe=1+M,L=1/Math.sqrt(1+M),$=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",X=e.scale.x,W=Math.abs(X-1)<1e-4?"":X.toFixed(4),B=M<1e-4?"":`rotate(${K.toFixed(4)}rad) scale(${pe.toFixed(5)}, ${L.toFixed(5)}) rotate(${(-K).toFixed(4)}rad)`;return B!==e.turned&&(n.style.transform=e.turned=B),$!==e.moved&&(n.style.translate=e.moved=$),W!==e.scaled&&(n.style.scale=e.scaled=W),c||!!e.by||e.dx!==0||e.dy!==0}function Tr(e){Xn=0;let t=Math.min(.05,Uo?(e-Uo)/1e3:1/60);Uo=e;let n=!1;for(let[s,i]of en){if(!s.isConnected){en.delete(s);continue}gi(i,t)?n=!0:!i.hover&&!i.down&&en.delete(s)}n&&$o?Xn=requestAnimationFrame(Tr):Uo=0}var qn=()=>{!Xn&&$o&&(Xn=requestAnimationFrame(Tr))},bi=e=>{if(e.pointerType==="touch")return;let t=_o(e.target);if(t&&!Sr(t)){let n=Er(t);n.hover||(n.hover=!0,qn())}},xi=e=>{let t=_o(e.target);if(t&&en.has(t)&&!t.contains(e.relatedTarget)){{let n=en.get(t);n.hover=!1,n.lean.x=n.lean.y=0}qn()}},wi=e=>{if(e.button!==0||pi())return;let t=_o(e.target);if(!t||Sr(t))return;let n=Er(t);if(n.down=!0,!n.moved){let i=getComputedStyle(t).translate;n.own=!i||i==="none"?null:i.split(" ")}let s=xa(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:s.x,cy:s.y,lx:s.x,ly:s.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,qn()},vi=e=>{for(let t of en.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,qn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=xa(t),s=t.el.offsetWidth||1,i=t.el.offsetHeight||1,a=Math.min(7,Math.max(s,i)*.1+2);t.lean.x=xo((e.clientX-n.x)/(s/2)*a,-a,a),t.lean.y=xo((e.clientY-n.y)/(i/2)*a,-a,a),qn()}},Mr=e=>{for(let t of en.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,qn())},yi=e=>{_o(e.target)&&e.preventDefault()};function Lr(e){if(typeof window>"u"||e===$o)return;$o=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",yi,!0),document[t]("pointerover",bi,!0),document[t]("pointerout",xi,!0),window[t]("pointerdown",wi,{capture:!0,passive:!0}),window[t]("pointermove",vi,{capture:!0,passive:!0}),window[t]("pointerup",Mr,!0),window[t]("pointercancel",Mr,!0),!e){cancelAnimationFrame(Xn),Xn=0;for(let n of en.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";en.clear()}}var Mi=["TopLeft","TopRight","BottomRight","BottomLeft"];function Ei(e,t,n){let s=e.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===e.borderTopRightRadius&&s===e.borderBottomRightRadius&&s===e.borderBottomLeftRadius?Math.min(parseFloat(s)||0,t/2,n/2):Mi.map(i=>{let[a="0",u=a]=e[`border${i}Radius`].split(" ");return{x:Math.max(0,An(a,t)),y:Math.max(0,An(u,n))}})}var Dr=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),Si=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),wo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function gn(e,t){let n=[],s=0,i=0;for(let a=0;a<e.length;a++){let u=e[a];u==="("?s++:u===")"?s--:u===t&&s===0&&(n.push(e.slice(i,a)),i=a+1)}return n.push(e.slice(i)),n.map(a=>a.trim()).filter(Boolean)}var An=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Vn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?An(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Ma(e,t,n){let[s,i,a,u]=gn(e," ");return u?[s==="right"?t-Vn(i,t):Vn(i,t),a==="bottom"?n-Vn(u,n):Vn(u,n)]:((s==="top"||s==="bottom"||i==="left"||i==="right")&&([s,i]=[i,s]),[Vn(s,t),Vn(i,n)])}var Rr=new WeakMap;function Kn(e,t=""){let n=Rr.get(e);if(n&&n.key===t)return n.ok;let s=!1;try{let i=document.createElement("canvas");i.width=i.height=1;let a=i.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(e,0,0,1,1),a.getImageData(0,0,1,1),s=!0)}catch{}return Rr.set(e,{key:t,ok:s}),s}var wa=new WeakMap;function Ea(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=wa.get(e);if(!n){let s=n=new Set;wa.set(e,s),e.addEventListener("load",()=>{wa.delete(e),s.forEach(i=>i())},{once:!0})}return n.add(t),!1}var Ti=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Xo=new Map;function Hr(e){let t=Xo.get(e);return t||(Xo.size>200&&Xo.clear(),t=new Image,Ti(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Xo.set(e,t)),t}function kr(e,t,n,s,i,a,u){let d=u.objectFit,g=i.w,c=i.h;if(d!=="fill"){let E=Math.min(i.w/n,i.h/s),R=d==="cover"?Math.max(i.w/n,i.h/s):d==="none"?1:d==="scale-down"?Math.min(1,E):E;g=n*R,c=s*R}let[h,b]=Ma(u.objectPosition,i.w-g,i.h-c),y=Dr(a)||g>i.w+.5||c>i.h+.5;y&&(e.save(),e.beginPath(),e.roundRect(i.x,i.y,i.w,i.h,a),e.clip()),e.drawImage(t,i.x+h,i.y+b,g,c),y&&e.restore()}var Cr=new WeakMap,Ar=!1;function Li(e,t,n,s,i,a){if(Ar)return;let u=`${n}|${a}|${Math.round(s.w)}x${Math.round(s.h)}`,d=Cr.get(t);if(!d||d.key!==u){let g=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],h=[g,...g.querySelectorAll("*")];c.forEach((y,E)=>{let R=getComputedStyle(y),U=h[E];U.removeAttribute("class"),U.style.fill=R.fill,U.style.stroke=R.stroke,U.style.animation="none"}),g.setAttribute("xmlns","http://www.w3.org/2000/svg"),g.setAttribute("width",String(s.w)),g.setAttribute("height",String(s.h)),g.style.color=n;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`,d={key:u,image:b},Cr.set(t,d)}Ea(d.image,i)&&(Kn(d.image)?e.drawImage(d.image,s.x,s.y,s.w,s.h):Ar=!0)}function Pr(e,t){let n=[];for(let s of e){let i=gn(s," "),a=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)a.unshift(i.pop());if(!i.length)continue;let u=i.join(" ").replace(/currentcolor/gi,t);a.length||n.push({color:u,at:null,px:!1});for(let d of a)n.push({color:u,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function Gr(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!s)return null;let i=!!s[1],a=gn(s[3],","),u=a[0]??"",d=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),g=d===""&&u!=="";if(s[2]==="linear"){let R=Math.PI,U="",C=g;if(/^to\s/.test(d)){let M=/top/.test(d)?"t":/bottom/.test(d)?"b":"",K=/left/.test(d)?"l":/right/.test(d)?"r":"";M&&K?U=M+K:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||K]??Math.PI,C=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let M=parseFloat(d);R=d.endsWith("turn")?M*Math.PI*2:d.endsWith("grad")?M*Math.PI/200:d.endsWith("rad")?M:M*Math.PI/180,C=!0}let A=Pr(C?a.slice(1):a,t);return A&&{kind:"linear",repeating:i,stops:A,angle:R,corner:U}}let c=g||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[h="",b="center"]=c?d.split(/\s*\bat\s+/):[],y=h.match(/-?[\d.]+(px|%)/g)??[],E=Pr(c?a.slice(1):a,t);return E&&{kind:"radial",repeating:i,stops:E,circle:/circle/.test(h)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:y,at:b}}var qo=new Map;function Ri(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,s=qo.get(n);return s||(qo.size>300&&qo.clear(),s=gn(t,",").map(i=>Gr(i,e.color)),qo.set(n,s)),s}function Fr(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Br(e,t,n,s=1){let i=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let b=h;for(;i[b]===null;)b++;let y=i[h-1],E=Math.max(i[b],y);for(let R=h;R<b;R++)i[R]=y+(E-y)*(R-h+1)/(b-h+1)}i[h]=Math.max(i[h],i[h-1])}let a=[];e.forEach((h,b)=>{let y=i[b],E=e[b-1],R=e[b+1],U=!wo(h.color),C=U&&!!E&&wo(E.color),A=U&&!!R&&wo(R.color);C&&a.push([y,Fr(E.color)]),A&&a.push([y,Fr(R.color)]),!C&&!A&&a.push([y,h.color])});let u=a[0][0],d=a[a.length-1][0],g=d-u;if(n&&g>1e-4){let h=Math.floor(-u/g),b=Math.ceil((s-u)/g)-h;if(b>200)return null;let y=a;a=[];for(let E=h;E<h+b;E++)for(let[R,U]of y)a.push([R+E*g,U]);u+=h*g,d=u+b*g}let c=Math.max(d-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:a.map(([h,b])=>[Math.min(1,Math.max(0,(h-u)/c)),b])}}function Nr(e,t,n,s){if(t.kind==="linear"){let R=t.angle;if(t.corner){let se=Math.atan2(s,n);R={tr:se,br:Math.PI-se,bl:Math.PI+se,tl:-se}[t.corner]??se}let U=Math.sin(R),C=Math.cos(R),A=Math.abs(n*U)+Math.abs(s*C),M=Br(t.stops,A,t.repeating);if(!M)return;let K=se=>n/2+U*A*(se-.5),pe=se=>s/2-C*A*(se-.5),L=e.createLinearGradient(K(M.from),pe(M.from),K(M.to),pe(M.to));for(let[se,$]of M.stops)L.addColorStop(se,$);e.fillStyle=L,e.fillRect(0,0,n,s);return}let[i,a]=Ma(t.at,n,s),u=[Math.abs(i),Math.abs(n-i)],d=[Math.abs(a),Math.abs(s-a)],g=t.extent.startsWith("closest")?Math.min:Math.max,c=g(...u),h=g(...d);if(t.size.length?(c=An(t.size[0],n),h=t.size[1]?An(t.size[1],s):c):t.circle?c=h=t.extent.endsWith("corner")?Math.hypot(c,h):g(c,h):t.extent.endsWith("corner")&&(c*=Math.SQRT2,h*=Math.SQRT2),c<.01||h<.01)return;let b=Br(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...d)/h));if(!b)return;let y=Math.max(0,c*b.from),E=e.createRadialGradient(0,0,y,0,0,Math.max(c*b.to,y+.001));for(let[R,U]of b.stops)E.addColorStop(R,U);e.save(),e.translate(i,a),e.scale(1,h/c),e.fillStyle=E,e.fillRect(-i,-a*c/h,n,s*c/h),e.restore()}function ki(e,t,n,s,i){let a=Ri(t),u=gn(t.backgroundSize,","),d=gn(t.backgroundPosition,","),g=gn(t.backgroundRepeat,",");for(let c=a.length-1;c>=0;c--){let h=a[c];if(!h)continue;let b=null,y=n.w,E=n.h;if(h.kind==="url"){if(b=Hr(h.src),!Ea(b,i)||!Kn(b))continue;y=b.naturalWidth,E=b.naturalHeight}let R=u[c%u.length]??"auto";if(R==="cover"||R==="contain"){let x=(R==="cover"?Math.max:Math.min)(n.w/y,n.h/E);y*=x,E*=x}else{let[x="auto",G="auto"]=gn(R," "),I=y/E;x!=="auto"&&(y=An(x,n.w)),G!=="auto"&&(E=An(G,n.h)),b&&x!=="auto"&&G==="auto"&&(E=y/I),b&&x==="auto"&&G!=="auto"&&(y=E*I)}if(!(y>=.5&&E>=.5))continue;let[U,C]=Ma(d[c%d.length]??"0% 0%",n.w-y,n.h-E),A=g[c%g.length]??"repeat",[M,K=M]=A.split(" "),pe=A!=="repeat-y"&&M!=="no-repeat",L=A!=="repeat-x"&&K!=="no-repeat",se=n.x+U,$=n.y+C,X=pe?Math.floor((s.x-se)/y):0,W=pe?Math.floor((s.x+s.w-se-.01)/y):0,B=L?Math.floor((s.y-$)/E):0,f=L?Math.floor((s.y+s.h-$-.01)/E):0;if(!((W-X+1)*(f-B+1)>400))try{for(let x=B;x<=f;x++)for(let G=X;G<=W;G++)e.save(),e.translate(se+G*y,$+x*E),b?e.drawImage(b,0,0,y,E):Nr(e,h,y,E),e.restore()}catch{e.restore()}}}function Ci(e,t,n,s,i,a,u,d){let g=t.textContent??"",c=g.replace(/\s+/g," ").trim();if(!c)return;d.selectNodeContents(t);let h=[...d.getClientRects()].filter(K=>K.width>.5);if(!h.some(u))return;let b=n.textTransform;b==="uppercase"?c=c.toLocaleUpperCase(a):b==="lowercase"?c=c.toLocaleLowerCase(a):b==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(K,pe,L)=>pe+L.toUpperCase()));let y=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=y?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let E=e.measureText("Hg\u0130\u015F"),R=E.fontBoundingBoxAscent,U=E.fontBoundingBoxDescent,C=e.measureText(" ").width,A=c.split(" "),M=0;h.forEach((K,pe)=>{let L="";if(pe===h.length-1)L=A.slice(M).join(" ");else for(;M<A.length;){let X=L?`${L} ${A[M]}`:A[M];if(L&&e.measureText(X).width>K.width+1)break;L=X,M++}if(!L||!u(K))return;let se=pe===0&&!y&&/^\s/.test(g)&&K.width-e.measureText(L).width>C*.5?C:0,$=K.top-i+(K.height-(R+U))/2+R;e.fillText(L,K.left-s+se,$)})}var pn;function Ai(e,t,n,s){let i=e.getTransform(),a=i.a,u=i.d,d=Math.max(0,Math.floor(t.x*a+i.e)),g=Math.max(0,Math.floor(t.y*u+i.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*a+i.e))-d,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+i.f))-g;if(c<1||h<1)return;let b=Math.ceil(s*a*3);pn??=document.createElement("canvas"),pn.width=c+2*b,pn.height=h+2*b;let y=pn.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(e.canvas,d,g,c,h,b,b,c,h),y.drawImage(pn,b,b,1,h,0,b,b,h),y.drawImage(pn,b+c-1,b,1,h,b+c,b,b,h),y.drawImage(pn,0,b,c+2*b,1,0,0,c+2*b,b),y.drawImage(pn,0,b+h-1,c+2*b,1,0,b+h,c+2*b,b),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(d,g,c,h),e.filter=`blur(${s*a}px)`,e.drawImage(pn,d-b,g-b),e.restore())}function Pi(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||gn(n,",").length!==1)return null;let s=e.maskSize||"auto",i=e.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,h,b,y)=>`${u*Number(h)/100+(b==="-"?-1:1)*Number(y)}px`);if(d.includes("calc("))return null;let g=Gr(d,e.color);return g&&g.kind!=="url"?g:null}var Fi=[],va=0;function Bi(e,t,n,s){let i=e.getTransform(),a=Math.max(0,Math.floor(t.x*i.a+i.e)),u=Math.max(0,Math.floor(t.y*i.d+i.f)),d=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*i.a+i.e))-a,g=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i.d+i.f))-u;if(d<1||g<1)return;let c=Fi[va]??=[document.createElement("canvas"),document.createElement("canvas")],h=c.map(E=>(E.width=d,E.height=g,E.getContext("2d"))),[b,y]=h;if(!b||!y)return void s();b.drawImage(e.canvas,a,u,d,g,0,0,d,g),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),va++;try{s()}finally{va--,e.restore()}y.drawImage(e.canvas,a,u,d,g,0,0,d,g);try{for(let[E,R]of[[b,"destination-out"],[y,"destination-in"]])E.globalCompositeOperation=R,E.setTransform(i.a,0,0,i.d,i.e-a+t.x*i.a,i.f-u+t.y*i.d),Nr(E,n,t.w,t.h),E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(a,u,d,g),e.drawImage(c[0],a,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],a,u),e.restore()}function Oi(e,t){let n=e.position!=="static",s=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return s?[s<0?0:3,s]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Di(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let U=new Path2D;return U.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),U}let s=/^inset\((.*)\)$/s.exec(e);if(!s)return null;let[i,a=""]=s[1].split(/\s+round\s+/),u=(U,C)=>U.endsWith("%")?parseFloat(U)/100*C:parseFloat(U)||0,d=i.trim().split(/\s+/),g=u(d[0],t.h),c=u(d[1]??d[0],t.w),h=u(d[2]??d[0],t.h),b=u(d[3]??d[1]??d[0],t.w),y=Math.max(0,t.w-b-c),E=Math.max(0,t.h-g-h),R=new Path2D;return R.roundRect(t.x+b,t.y+g,y,E,Math.min(a?u(a.trim().split(/\s+/)[0],Math.min(y,E)):0,y/2,E/2)),R}var Hi=["Top","Right","Bottom","Left"],Yn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Or=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,ya;function Gi(e){if(ya?.of===e)return ya.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return ya={of:e,is:t},t}function Sa(e,t,n){let{origin:s,region:i,pinnedIn:a,skip:u,onStale:d,cacheKey:g=document.documentElement.className,found:c}=n,h=s.left,b=s.top,y=[],E=M=>!i||M.right>i.left&&M.left<i.right&&M.bottom>i.top&&M.top<i.bottom,R=Gi(document.documentElement.lang),U=document.createRange(),C=(M,K,pe=!1,L=getComputedStyle(M),se)=>{if(u?.(M)||L.display==="none"||L.visibility==="hidden")return;let $=K*Number(L.opacity);if($<.01)return;if(!pe&&M!==t&&(L.position==="fixed"||L.position==="sticky")){y.push({element:M,opacity:K}),c?.pinned.push(M);return}let X=()=>{let x=/flex|grid/.test(L.display),G=[];if(L.contentVisibility==="hidden")return;let I=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let q of M.childNodes){if(I!==void 0&&q!==I)continue;if(!(q instanceof Element)){G.push({node:q,childStyle:null,layer:1,z:0});continue}let ne=getComputedStyle(q),ee;if(ne.position!=="fixed"&&ne.position!=="sticky"&&ne.display!=="contents"&&(ee=q.getBoundingClientRect(),Or(ee)||!E(ee)))continue;let[xe,Z]=Oi(ne,x);G.push({node:q,childStyle:ne,layer:xe,z:Z,rect:ee})}G.sort((q,ne)=>q.layer-ne.layer||q.z-ne.z);for(let{node:q,childStyle:ne,rect:ee}of G)ne?C(q,$,!1,ne,ee):q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=$,Ci(e,q,L,h,b,R,E,U))};if(L.display==="contents"){X();return}let W=se??M.getBoundingClientRect();if(Or(W)||!E(W))return;if(c){if(pe)c.touched=!0;else if(!c.loose){let x=M.style;c.loose=L.animationName!=="none"||L.backgroundImage!=="none"&&L.backgroundAttachment.includes("fixed")||!!x&&!!(x.transform||x.translate||x.rotate||x.scale)}}let B={x:W.left-h,y:W.top-b,w:W.width,h:W.height},f=Di(L.clipPath,B);f&&(e.save(),e.clip(f));try{let x=Pi(L,B);x?Bi(e,B,x,()=>A(M,L,W,B,$,X)):A(M,L,W,B,$,X)}finally{f&&e.restore()}},A=(M,K,pe,L,se,$)=>{let X=Ei(K,pe.width,pe.height),W=/blur\(([\d.]+)px\)/.exec(K.backdropFilter);W&&Ai(e,L,X,Number(W[1])),e.globalAlpha=se;let B=K.backgroundClip!=="text";if(B&&wo(K.backgroundColor)&&(e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.fillStyle=K.backgroundColor,e.fill()),B&&K.backgroundImage!=="none"){let x={...L};i&&(x.x=Math.max(L.x,i.left-h),x.y=Math.max(L.y,i.top-b),x.w=Math.min(L.x+L.w,i.right-h)-x.x,x.h=Math.min(L.y+L.h,i.bottom-b)-x.y);let G=K.backgroundAttachment.includes("fixed")?{x:-h,y:-b,w:innerWidth,h:innerHeight}:L;e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.clip(),ki(e,K,G,x,d),e.restore()}if(K.borderWidth!=="0px"){let x=Hi.map(V=>({width:parseFloat(K[`border${V}Width`])||0,line:K[`border${V}Style`],color:K[`border${V}Color`]})),[G,I,q,ne]=x.map(V=>V.width),ee=x.every(V=>V.width===G&&V.line===x[0].line&&V.color===x[0].color),xe=[[L.x,L.y],[L.x+L.w,L.y],[L.x+L.w,L.y+L.h],[L.x,L.y+L.h]],Z=[[L.x+ne,L.y+G],[L.x+L.w-I,L.y+G],[L.x+L.w-I,L.y+L.h-q],[L.x+ne,L.y+L.h-q]];x.forEach(({width:V,line:Ke,color:gt},_e)=>{if(!(!(V>0)||Ke==="none"||!wo(gt)||ee&&_e>0)){if(e.save(),e.beginPath(),ee)e.roundRect(L.x+V/2,L.y+V/2,L.w-V,L.h-V,Si(X,V/2));else{let[He,le,ve,Te]=[xe[_e],xe[(_e+1)%4],Z[(_e+1)%4],Z[_e]];Dr(X)&&(e.roundRect(L.x,L.y,L.w,L.h,X),e.clip(),e.beginPath());for(let[lt,ct]of[Yn(He,Te),Yn(le,ve),Yn(ve,le),Yn(Te,He)])e.lineTo(lt,ct);e.clip(),e.beginPath();let Ae=[(He[0]+Te[0])/2,(He[1]+Te[1])/2],Ee=[(le[0]+ve[0])/2,(le[1]+ve[1])/2];e.moveTo(...Yn(Ae,Ee)),e.lineTo(...Yn(Ee,Ae))}e.lineWidth=V,e.strokeStyle=gt,e.setLineDash(Ke==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(M instanceof SVGSVGElement){Li(e,M,K.color,L,d,g);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&Kn(M)&&e.drawImage(M,L.x,L.y,L.w,L.h);return}if(M instanceof HTMLImageElement){let x=M.currentSrc||M.src;if(!x)return;let G=M.complete&&M.naturalWidth&&Kn(M,x)?M:Hr(x);Ea(G,d)&&Kn(G,x)&&kr(e,G,G.naturalWidth,G.naturalHeight,L,X,K);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&Kn(M,M.currentSrc)&&kr(e,M,M.videoWidth,M.videoHeight,L,X,K);return}let f=M!==t&&K.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;f&&(e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.clip()),$(),f&&e.restore()};C(t,1);for(let M=0;M<y.length;M++){if(a){let K=y[M].element.getBoundingClientRect();if(!(K.right>a.left&&K.left<a.right&&K.bottom>a.top&&K.top<a.bottom))continue}C(y[M].element,y[M].opacity,!0)}e.globalAlpha=1}function Ir(e,t,n,s,i){Sa(e,t,{...i,origin:n,region:{left:n.left-s,top:n.top-s,right:n.left+n.width+s,bottom:n.top+n.height+s}})}function st(e,t,{omega:n,zeta:s},i){let a=e.x-t;if(s>.9995){let g=e.v+n*a,c=Math.exp(-n*i);e.x=t+(a+g*i)*c,e.v=(e.v-n*g*i)*c}else{let g=n*Math.sqrt(1-s*s),c=(e.v+s*n*a)/g,h=Math.exp(-s*n*i),b=Math.cos(g*i),y=Math.sin(g*i),E=(a*b+c*y)*h;e.x=t+E,e.v=h*g*(c*b-a*y)-s*n*E}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var Pn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ce={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},vo={...Pn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ni={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Yo={...Pn,stack:3.5,hold:.5},Ur={...vo,stack:Yo.stack,hold:Yo.hold},Lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},yo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Ze={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},sn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ii(e){return sn.on?Math.min(Math.max(sn.reach*e,sn.reachMin),Math.max(sn.reachMin,sn.reachMax)):0}var Fn=new WeakSet,Mo={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},zi="default";var $r=e=>e??zi,Ko=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function zr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var _r={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},de={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},Ye={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},me=(e,t,n)=>e+(t-e)*n,te=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),De=(e,t,n)=>{let s=te((n-e)/(t-e));return s*s*(3-2*s)},Xr=(e,t,n)=>[me(e[0],t[0],n),me(e[1],t[1],n),me(e[2],t[2],n)],qr=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Wi=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),Ui=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function Vr(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Wi(n)&&Ui(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var $i=120,Wr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],_i=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Xi=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,qi=`#version 300 es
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
`;function Vi(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,r)=>{let m=t.createShader(o);return m?(t.shaderSource(m,r),t.compileShader(m),m):null},s=n(t.VERTEX_SHADER,_i),i=n(t.FRAGMENT_SHADER,qi),a=t.createProgram();if(!s||!i||!a)return null;if(t.attachShader(a,s),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){for(let o of[s,i])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(a,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},g=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let r=t.createTexture();return t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),g(o),o&&t.generateMipmap(t.TEXTURE_2D),r},h=d(),b=(o,r,m,p)=>o.tex&&o.w===r&&o.h===m?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),g(p),t.texStorage2D(t.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(r,m)))+1:1,t.RGBA8,r,m),o.w=r,o.h=m,!0),y=(o,r,m,p)=>{let S=r.width,v=r.height;if(b(o,S,v,m)&&(p=null),p&&h.ctx){let l=Math.min(S,Math.max(h.canvas.width,p.w)),z=Math.min(v,Math.max(h.canvas.height,p.h));(h.canvas.width!==l||h.canvas.height!==z)&&(h.canvas.width=l,h.canvas.height=z),p={x:Math.min(p.x,S-l),y:Math.min(p.y,v-z),w:l,h:z};let _=h.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(r,p.x,p.y,p.w,p.h,0,0,p.w,p.h),t.texSubImage2D(t.TEXTURE_2D,0,p.x,v-p.y-p.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else p=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,r);return m&&t.generateMipmap(t.TEXTURE_2D),p??null},E=d(),R=d();if(!E.ctx||!R.ctx)return null;let U=12,C=new Map,A=0,M=(o,r)=>{let m=d();return m.canvas.width=o,m.canvas.height=r,m},K=(o,r,m,p)=>{let S=`${o}x${r}|${m}x${p}`,v=C.get(S);if(!v){if(C.size>=U){let l="",z=1/0;for(let[j,ie]of C)ie.used<z&&([l,z]=[j,ie.used]);let _=C.get(l);for(let j of _?[_.back,_.front]:[])j&&(j.canvas.width=j.canvas.height=0);C.delete(l)}C.set(S,v={back:M(o,r),front:null,used:0})}return m&&!v.front&&(v.front=M(m,p)),v.used=++A,v},pe={most:2},L=(o,r)=>{let m=o.refraction;if(!m||o.blob?.material||te(m.blurMix??1)<1)return 0;let p=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*r;return p>0?te(Math.floor(Math.log2(p*.8)-.5),0,pe.most):0},se=new Map,$=d();if(!$.ctx)return null;let X=[],W=new Map,B=.5,f=new Set,x=.25,G=2,I=document.createElement("canvas"),q=I.getContext("2d",{willReadFrequently:!0}),ne=o=>{if(!q)return null;let r=Math.max(1,Math.round(o.width*x)),m=Math.max(1,Math.round(o.height*x));return(I.width<r||I.height<m)&&(I.width=Math.max(I.width,r),I.height=Math.max(I.height,m)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(o,0,0,o.width,o.height,0,0,r,m),q.getImageData(0,0,r,m).data},ee=(o,r)=>{if(o.length!==r.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-r[m])>G)return!0;return!1},xe,Z=()=>{if(xe!==void 0)return xe;xe=null;let o=n(t.FRAGMENT_SHADER,Xi),r=t.createProgram(),m=t.createFramebuffer();return!o||!r||!m||(t.attachShader(r,s),t.attachShader(r,o),t.bindAttribLocation(r,u,"a"),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))?null:(t.useProgram(r),t.uniform1i(t.getUniformLocation(r,"uWas"),4),t.uniform1i(t.getUniformLocation(r,"uNext"),5),t.useProgram(a),xe={program:r,at:t.getUniformLocation(r,"uMix"),fbo:m,sure:!1})},V=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},Ke=(o,r,m,p)=>{let S=Z();if(!S)return V(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),b(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,S.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!S.sure&&(S.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),xe=null,V(o);t.viewport(0,0,o.w,o.h),t.useProgram(S.program),t.uniform4f(S.at,o.dx,o.dy,r,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(a),t.viewport(0,0,m,p),t.generateMipmap(t.TEXTURE_2D)},gt=400,_e=2e3,He=!1,le=!1,ve={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.activeTexture(t.TEXTURE0);let Te=120,Ae={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(a,"uBack"),0),t.uniform1i(t.getUniformLocation(a,"uFront"),1),t.uniform1i(t.getUniformLocation(a,"uAround"),2);let Ee={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(a,"uFrostPic"),3);let lt=t.getUniformLocation(a,"uFrostPass"),ct=0,ye={tex:null,fbo:null,w:0,h:0,broken:!1},Rt=(o,r)=>{if(ye.broken)return!1;if(ye.tex&&ye.w>=o&&ye.h>=r)return!0;let m=Math.max(ye.w,o),p=Math.max(ye.h,r);return ye.tex&&t.deleteTexture(ye.tex),ye.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ye.tex),g(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,m,p),ye.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye.tex,0),ye.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),ye.w=m,ye.h=p,!ye.broken},Xe=new Map,tn=o=>(Xe.has(o)||Xe.set(o,t.getUniformLocation(a,o)),Xe.get(o)??null),We=[],wt=[],Yt=[],N=(o,r,m,p,S)=>{wt.push(o),Yt.push(m===void 0?1:p===void 0?2:S===void 0?3:4),We.push(r,m??0,p??0,S??0)},xn=new Map,Mt=()=>{for(let o=0;o<wt.length;o++){let r=o*4,m=We[r],p=We[r+1],S=We[r+2],v=We[r+3],l=xn.get(wt[o]);if(l&&l[0]===m&&l[1]===p&&l[2]===S&&l[3]===v)continue;l?[l[0],l[1],l[2],l[3]]=[m,p,S,v]:xn.set(wt[o],l=[m,p,S,v]);let z=tn(wt[o]);Yt[o]===1?t.uniform1f(z,m):Yt[o]===2?t.uniform2f(z,m,p):Yt[o]===3?t.uniform3f(z,m,p,S):t.uniform4f(z,m,p,S,v)}},Pt=new WeakMap,je=new Set,Gt=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Nt=document.createElement("canvas");Nt.width=Nt.height=1;let ht=Nt.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ut=new Map,Ue=o=>{if(!ht)return[1,1,1,1];let r=Kt.test(o)&&!/currentcolor/i.test(o),m=r?ut.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let p=document.createElement("span");p.style.color=o,document.body.appendChild(p);let S=getComputedStyle(p).color;p.remove(),ht.clearRect(0,0,1,1),ht.fillStyle=S,ht.fillRect(0,0,1,1);let[v,l,z,_]=ht.getImageData(0,0,1,1).data;return r&&(ut.size>400&&ut.clear(),ut.set(o,[v/255,l/255,z/255,_/255])),[v/255,l/255,z/255,_/255]},Le={x:0,y:0,active:!1,moved:!1,mix:0},Ne={x:0,y:0,over:null,id:-1},et=new Map,ln=!1,Je=o=>o.canvas.parentElement,cn=o=>!!o.blob&&Math.abs(Ne.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(Ne.y-(o.sy+o.blob.y))<=o.blob.hy,Bn=(o,r)=>{if((Math.abs(Ne.x-r.sx)>r.hx||Math.abs(Ne.y-r.sy)>r.hy)&&!cn(r))return!1;if(r.free)return!0;let m=Je(o);return!!m&&Ne.over instanceof Node&&m.contains(Ne.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Zn=o=>{let r=Je(o);for(let[m,p]of et){let S=Je(m);if(m!==o&&!p.free&&m.visible&&r&&S&&S!==r&&r.contains(S)&&Bn(m,p))return!1}return!0},Ut=(o,r,m)=>{let p=et.get(o);if(!p)return!1;let S=p.press||p.key,v=Lt.on&&S?Lt.press:0;if(m){let l=p.glow.x!==v;return p.glow.x=v,p.glow.v=0,l}return st(p.glow,v,S?{omega:2*Math.PI/Math.max(Lt.rise,.01),zeta:te(1-Lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Lt.fade,.01),zeta:1},r)},eo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Pe=new Map,nn=(o,r=!1)=>{if(r)return{...nn(o),...Ni};if(o<=0)return Pn;if(o>=1)return vo;let m={...Pn};for(let p of Object.keys(m))m[p]=me(Pn[p],vo[p],o);return m},Tn=(o,r,m,p,S,v=!1,l=!1)=>{let z=Je(o);if(!z)return null;let _=Pe.get(o);_||Pe.set(o,_={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let j=z.getBoundingClientRect();_.glow.x<.08&&(_.spread.x=_.spread.v=0),_.x=r===void 0?0:te(r-(j.left+j.width/2),-j.width/2,j.width/2),_.y=m===void 0?0:te(m-(j.top+j.height/2),-j.height/2,j.height/2),_.choice=!!p,_.halo=v,_.brief=l,_.height=(p??S??z).offsetHeight,_.small=p?0:1-De(2,2.4,(S??z).offsetWidth/Math.max(_.height,1));let ie=nn(_.small,_.brief);return _.level=Math.min(Math.max(_.glow.x,0)+(p?ie.select:1),ie.stack),_.hold=ie.hold,F(),_},to=(o,r,m)=>{let p=Pe.get(o);if(!p)return!1;if(m){let j=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,j}let S=p.by!==-1||p.key||p.hold>0,v=p.hold>0;p.hold=Math.max(0,p.hold-r);let l=nn(p.small,p.brief),z=st(p.glow,S?p.level:0,{omega:S?l.riseSpeed:l.fadeSpeed,zeta:1},r),_=st(p.spread,S||p.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},r);return v||z||_&&p.glow.x>.004},Ro=o=>{let r=Pe.get(o);if(!r||r.glow.x<=.004)return;let m=nn(r.small,r.brief),p=Math.max(.5,o.grow??1),S=te(r.spread.x),v=r.choice?m.selectReach+m.selectSpread*S:m.reach+m.spread*S;return{x:r.x/p,y:r.y/p,r:r.height*v,amount:Math.max(0,r.glow.x)*m.amount,blob:1,halo:r.halo?{around:"body",amount:m.halo}:void 0}},Ft=new Map,ko=o=>{let r=Ft.get(o);return r||Ft.set(o,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},no=(o,r)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-r.x.x,y:m.top+m.height/2-r.y.x}},On=(o,r)=>{r.by=null,o.held=!1},Co=(o,r,m)=>{let p=Ft.get(o);if(!p&&o.grow===void 0)return!1;let S=Je(o);if(!S)return!1;let v=p??ko(o);v.by&&(o.pull!==!0||!Ze.on)&&On(o,v);let l=1,z=1,_=!1;if(m)v.x.x=v.x.v=v.y.x=v.y.v=v.driftX=v.driftY=0;else if(v.by||v.x.x!==0||v.y.x!==0||v.x.v!==0||v.y.v!==0||v.driftX!==0||v.driftY!==0){let at=Math.max(S.offsetWidth,1),Oe=Math.max(S.offsetHeight,1),qe=Math.max(at,Oe),dt=qe<=Ze.smallUntil,bt=0,nt=0,Se=v.by;if(Se){let pt=no(S,v),Hn=dt?Se.nowX-Se.x-(pt.x-Se.cx):Se.nowX-te(Se.nowX,pt.x-at/2,pt.x+at/2),Gn=dt?Se.nowY-Se.y-(pt.y-Se.cy):Se.nowY-te(Se.nowY,pt.y-Oe/2,pt.y+Oe/2),so=dt?Ze.smallReach+Ze.smallReachPerPx*qe:Math.min(Ze.reachMax,Ze.reach+Ze.reachPerPx*qe);bt=zr(Hn,so,Ze.resistance),nt=zr(Gn,so,Ze.resistance),r>0&&(v.driftX+=((pt.x-Se.lastX)/r-v.driftX)*Math.min(1,r*Ze.driftIn),v.driftY+=((pt.y-Se.lastY)/r-v.driftY)*Math.min(1,r*Ze.driftIn)),Se.lastX=pt.x,Se.lastY=pt.y}else v.driftX=Math.abs(v.driftX)<1?0:v.driftX*Math.exp(-r*Ze.driftOut),v.driftY=Math.abs(v.driftY)<1?0:v.driftY*Math.exp(-r*Ze.driftOut);let jt=Se?{omega:2*Math.PI/(Ze.follow+Ze.followPerPx*Se.size),zeta:1}:{omega:2*Math.PI/Ze.release,zeta:1-Ze.releaseBounce},Rn=st(v.x,bt,jt,r),ao=st(v.y,nt,jt,r),Fo=dt?Ze.smallStretchMax:Ze.stretchMax,Ct=(pt,Hn,Gn)=>Math.min(Fo,Ze.stretch*Math.abs(pt.x)/Hn+Ze.stretchPerSpeed*Math.abs(pt.v)+Ze.stretchPerDrift*Math.abs(Gn)),un=Ct(v.x,at,v.driftX),ro=Ct(v.y,Oe,v.driftY);l=(1+un)/Math.sqrt(1+ro),z=(1+ro)/Math.sqrt(1+un),_=!!Se||Rn||ao||v.driftX!==0||v.driftY!==0}let j=Math.abs(v.x.x)>.01||Math.abs(v.y.x)>.01,ie=`${v.x.x.toFixed(3)}px`,ce=`${v.y.x.toFixed(3)}px`,T=j?v.own?`calc(${v.own[0]} + ${ie}) calc(${v.own[1]??"0px"} + ${ce})`:`${ie} ${ce}`:"",re=o.grow??1,we=Math.abs(l-1)<1e-4&&Math.abs(z-1)<1e-4,oe=we?re===1?"":re.toFixed(4):`${(re*l).toFixed(5)} ${(re*z).toFixed(5)}`;(T!==v.moved||oe!==v.scaled)&&(_=!0),T!==v.moved&&(S.style.translate=v.moved=T),oe!==v.scaled&&(S.style.scale=v.scaled=oe);let ze=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ze.x=j?v.x.x:0,ze.y=j?v.y.x:0,ze.sx=we?1:l,ze.sy=we?1:z,_},Ao=o=>{let r=Le.x-o.screenX,m=Le.y-o.screenY,p=Math.hypot(r,m),S=o.cursorLight?Le.mix:0;return{aim:S>0&&p>.5?Math.round(Math.atan2(m,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:S}},Dn=(o,r)=>{let m=Lt.on&&r.pointerLight!==!1?te(o.glow.x):0;if(m<=0)return null;let p=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],S=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(r.hx,r.hy),v=te(Lt.size*2*S,Lt.sizeMin,Math.max(Lt.sizeMin,Lt.sizeMax));return[o.x,o.y,v,m*te(me(Lt.strengthDark,Lt.strength,De(.25,.6,p)))]},Ln=4,oo=Array.from({length:Ln},(o,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${r}]`)),Po=Array.from({length:Ln},(o,r)=>`uNearPair[${r}]`),wn=oo[0].length*4+2,vn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*te((1-o.refraction.frost)/.4):0,Oa=o=>{let r=o.reflection?te(o.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0;return{deep:Math.max(.01,Ce.depth)*Math.max(1,Math.min(o.hx,o.hy,r||1/0)),reach:vn(o)>0&&o.reflection?r:0,soft:Math.max(0,Ce.soft)*r}},$t=new Map,w=new Set,k=!1,P=(o,r)=>{let m=Je(o);if(!m||!r||r.width<2||r.height<2)return null;let p=r.scale&&r.scale>0?r.scale:1,S=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),v=r.refraction?(r.band??0)*r.unit:0;return{v:o,m:r,host:m,g:p,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*p,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*p,hy:Math.max(r.hy,.5*r.unit)*p,r:S*p,fr:Math.min(Math.max(S,v),Math.max(0,Math.min(r.hx,r.hy)-.5))*p,rest:$i*r.unit*p,du:r.unit*p}},D=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,J=(o,r,m,p,S)=>{let v=1/o.du,l=r.m,z=l.refraction,_=l.border?Math.max(0,l.borderWidth??1):0,j=l.border??l.color;S.push((r.x-o.sx)*v,(r.y-o.sy)*v,r.hx*v,r.hy*v),S.push(r.r*v,r.fr*v,Math.max(m*v,.001),Math.max(l.bevel,2)*r.du*v),S.push(l.color[0],l.color[1],l.color[2],z?te(z.frost):0),S.push(j[0],j[1],j[2],_>0?te(l.borderAlpha??1):0),S.push((z?.refract??0)*r.du*v,z?1:0,_*r.g*v,Ao(l).aim),S.push(l.shadow*l.strength,l.shadowSoftness*r.du*v,l.shadowOffset*r.du*v,r.du*v);let ie=Oa(l),ce=vn(o.m);S.push(ie.deep*r.g*v,ie.reach*r.g*v,ie.soft*r.g*v,ce>0?vn(l)/ce:0);let T=l.glow??Ro(r.v);T?S.push((r.sx+T.x*r.g-o.sx)*v,(r.sy+T.y*r.g-o.sy)*v,T.r*r.g*v,Math.max(0,T.amount)):S.push(0,0,1,0);let re=et.get(r.v),we=re?Dn(re,l):null;we?S.push((r.sx+we[0]*r.g-o.sx)*v,(r.sy+we[1]*r.g-o.sy)*v,we[2]*r.g*v,we[3]):S.push(0,0,1,0);let[oe,ze]=[D(o.host),D(r.host)];S.push((oe!==ze?ze>oe:o.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},he=o=>{let r=[],m=new Set;for(let l of je){if(l.button!==!0||!l.visible)continue;m.add(l);let z=o.get(l);z===void 0&&o.set(l,z=l.lens(!1));let _=P(l,z);_&&r.push(_)}w=m;let p=new Set,S=new Set,v=new Set;for(let l of r){let z=[];for(let T of r){if(T===l||l.host.contains(T.host)||T.host.contains(l.host))continue;let re=Ii(Math.min(l.rest,T.rest));if(re<=0)continue;let we=Math.max(Math.abs(T.x-l.x)-l.hx-T.hx,Math.abs(T.y-l.y)-l.hy-T.hy),oe=re*(1-De(.5,1,we/re));oe>.05&&z.push({b:T,gap:we,k:oe,join:(1-De(re/4,re/2,we))*te(sn.light)})}z.sort((T,re)=>T.gap-re.gap);let _=[],j=[];for(let{b:T,k:re,join:we}of z.slice(0,Ln))J(l,T,re,we,_),j.push(T.host);let ie=$t.get(l.v);((ie?.length??0)!==_.length||_.some((T,re)=>T!==ie[re]))&&p.add(l.v),_.length?($t.set(l.v,_),v.add(l.v)):$t.delete(l.v);let ce=l.v.near??[];(ce.length!==j.length||j.some(T=>!ce.includes(T)))&&(l.v.near=j.length?j:void 0,S.add(l.v))}for(let l of[...$t.keys()])v.has(l)||($t.delete(l),p.add(l));return{changed:p,regrouped:S}},Y={grain:32,most:.85},Me=(o,r,m,p,S,v)=>{let l=r.refraction;if(!l?.part||v||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||o.button===!0&&sn.on&&$t.get(o)?.length)return null;let z=r.unit,_=l.magnify>=0?1:1/(1+l.magnify),j=Math.max(r.hx,z/2)+2,ie=Math.max(r.hy,z/2)+2,ce=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*z,T=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(z*m/2.27,.001)),re=2**(Math.ceil(Math.max(T,0))+2)+4,we=(qe,dt,bt)=>{let nt=Math.max(0,Math.floor(te(qe*m,0,bt)-re)),Se=Math.min(bt,Math.ceil(te(dt*m,0,bt)+re)),jt=Math.min(bt,Math.ceil((Se-nt)/Y.grain)*Y.grain);return[Math.max(0,Math.min(nt,bt-jt)),jt]},[oe,ze]=we(r.cx+Math.min(0,_*(r.bodyX-j))-ce,r.cx+Math.max(0,_*(r.bodyX+j))+ce,p),[at,Oe]=we(r.cy-_*ie-ce,r.cy+_*ie+ce,S);return ze*Oe<Y.most*p*S?{x:oe,y:at,w:ze,h:Oe}:null},Qe=(o,r)=>!o||!!r&&o.x<=r.x&&o.y<=r.y&&o.x+o.w>=r.x+r.w&&o.y+o.h>=r.y+r.h,be={pad:3,most:.85},Re=(o,r,m,p,S,v)=>{if(S||v||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,z=Math.max(o.hx/l,.5),_=Math.max(o.hy/l,.5),j=z,ie=_,ce=_;if(o.shadow*o.strength>0){let qe=o.shadowSoftness,dt=o.shadowOffset;if(!(qe>0)||!Number.isFinite(dt))return null;j=z+1.5*qe,ie=_+Math.max(0,qe-dt,1.5*qe-1.6*dt),ce=_+Math.max(0,qe+dt,1.5*qe+1.6*dt)}let T=l*r,re=(o.cx+o.bodyX)/l,we=o.cy/l,oe=Math.max(0,Math.floor((re-j)*T)-be.pad),ze=Math.min(m,Math.ceil((re+j)*T)+be.pad),at=Math.max(0,Math.floor((we-ie)*T)-be.pad),Oe=Math.min(p,Math.ceil((we+ce)*T)+be.pad);return ze>oe&&Oe>at&&(ze-oe)*(Oe-at)<be.most*m*p?{x:oe,y:at,w:ze-oe,h:Oe-at}:null},fe=(o,r,m,p,S=!1,v=!1)=>{let l=p!==void 0?p:o.lens(r),z=Pt.get(o);if(z||Pt.set(o,z={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),z.sent.length=0;return}let _=`${l.left}|${l.top}|${l.width}|${l.height}`;if(_!==z.box){z.box=_;let H=o.canvas.style;H.left=`${l.left}px`,H.top=`${l.top}px`,H.width=`${l.width}px`,H.height=`${l.height}px`}let j=Math.min(window.devicePixelRatio||1,2),ie=Math.max(2,Math.round(l.width*j)),ce=Math.max(2,Math.round(l.height*j));(o.canvas.width!==ie||o.canvas.height!==ce)&&(o.canvas.width=ie,o.canvas.height=ce,z.sent.length=0);let T=l.unit,re=l.refraction,we=!0,oe,ze,at=!!re&&re.paint.length>1,Oe=L(l,j),qe=re?.part?Me(o,l,j,ie,ce,Oe):null;if(re){oe=se.get(o),oe||se.set(o,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let H=performance.now(),St=oe.w===ie&&oe.h===ce&&oe.skip===Oe,vt=Qe(oe.held,qe);Le.active&&Math.abs(Le.x-l.screenX)<=l.width/2+Ae.reach&&Math.abs(Le.y-l.screenY)<=l.height/2+Ae.reach&&(oe.near=H);let Dt=v&&H-oe.near>Ae.after;if(we=!m&&St&&vt&&(S||Dt||H-oe.at<Te),!we){let Jt=Oe?Math.max(2,Math.ceil(ie/2**Oe)):ie,Qt=Oe?Math.max(2,Math.ceil(ce/2**Oe)):ce,rt=K(Jt,Qt,at?ie:0,at?ce:0);rt.back.ctx.setTransform(1,0,0,1,0,0),rt.back.ctx.clearRect(0,0,Jt,Qt),Oe?rt.back.ctx.setTransform(Jt/l.width,0,0,Qt/l.height,0,0):rt.back.ctx.setTransform(j,0,0,j,0,0),at&&rt.front&&(rt.front.ctx.setTransform(1,0,0,1,0,0),rt.front.ctx.clearRect(0,0,ie,ce),rt.front.ctx.setTransform(j,0,0,j,0,0)),we=re.paint(rt.back.ctx,(rt.front??R).ctx)===!1&&St&&vt,we||(ze=rt,oe.w=ie,oe.h=ce,oe.skip=Oe,oe.at=H)}}We.length=wt.length=Yt.length=0;let dt=re?te((1-re.frost)/.4):0,bt=l.strength*Math.max(0,l.tune?.mirror??1)*dt,nt=bt>.001?l.reflection:void 0;if(r&&l.reflection&&!nt){let H=W.get(o);H&&(H.due=!0)}let Se,jt=!1,Rn,ao=-1;if(nt){let H=W.get(o);H||(Ce.fade>0&&Z(),W.set(o,H={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Rn=H;let St=H,vt=te(nt.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)),Dt=Math.max(2,Math.ceil((l.width+2*vt)*B)),Jt=Math.max(2,Math.ceil((l.height+2*vt)*B)),Qt=performance.now();if((r||nt.live&&m||H.w!==Dt||H.h!==Jt||H.reach!==vt)&&(H.due=!0),!(H.due&&H.w&&o.around==="moving"&&!nt.live)){if(H.due&&H.w&&He&&!nt.live&&Qt-H.at<_e)H.busy=!0;else if(H.due&&H.w&&Qt-H.at<gt)H.timer||(H.timer=window.setTimeout(()=>{St.timer=0,W.get(o)===St&&(o.repaint=!0,F())},gt-(Qt-H.at)));else if(H.due){H.due=!1,($.canvas.width!==Dt||$.canvas.height!==Jt)&&($.canvas.width=Dt,$.canvas.height=Jt);let rt=$.ctx;rt.setTransform(1,0,0,1,0,0),rt.clearRect(0,0,Dt,Jt),rt.setTransform(B,0,0,B,vt*B,vt*B),nt.paint(rt,vt),Se=H,H.since&&Qt-H.since>=H.over&&V(H);let Ua=Math.max(0,nt.live?Math.min(Ce.fade,gt):Ce.fade),$a=H.pic.tex!==null&&H.w===Dt&&H.h===Jt&&H.reach===vt,oa=Ua>0?ne($.canvas):null;$a&&oa&&H.glance&&ee(oa,H.glance)&&Z()?(jt=!0,H.since=Qt,H.over=Ua,H.even=!!nt.live,H.dx=(l.left-H.left)*B/Dt,H.dy=-(l.top-H.top)*B/Jt):$a||(H.since=0),H.glance=oa,H.w=Dt,H.h=Jt,H.at=Qt,H.left=l.left,H.top=l.top,H.reach=vt,X.push(H),we=!1}}if(H.since){we=!1;let rt=(Qt-H.since)/H.over;ao=rt>=1?1:H.even?rt:.5-.5*Math.cos(Math.PI*rt),rt<1&&f.add(o)}N("uAroundBox",(H.left-l.left-H.reach)/T,(H.top-l.top-H.reach)/T,H.w/B/T,H.h/B/T),N("uAroundScale",B*T),N("uReach",vt/T)}else N("uAroundBox",0,0,1,1),N("uAroundScale",1),N("uReach",0);N("uTextured",re?1:0),N("uRefract",re?.refract??0),N("uMag",re?.magnify??0),N("uDisp",re?.dispersion??0),N("uBlurCenter",re?.blurCenter??0),N("uBlurEdge",re?.blurEdge??0),N("uBlurShift",Math.log2(Math.max(T*j/2.27,.001))),N("uFrost",re?.frost??0),N("uBackSkip",Oe),N("uFrostBlur",Math.max(0,re?.blur??0)/T),N("uFrostMix",te(re?.blurMix??1));let Fo=Math.max(0,re?.radial??0);N("uRadial",Fo*window.innerWidth/T,Fo*window.innerHeight/T);let Ct=re?.bezel&&re.bezel.depth>0?re.bezel:void 0;N("uBezel",Ct?Ct.depth/T:0,Ct?Ct.bend/T:0,Ct?te(Ct.zoom??1,.25,8):1,Ct?Math.max(0,Ct.split??0):0),N("uBezelShine",Ct?te(Ct.shine??0):0),N("uCssPx",1/T),N("uSize",ie,ce),N("uUnit",T*j),N("uDevicePx",1/(T*j)),N("uCenter",l.cx/T,l.cy/T),N("uHalf",Math.max(l.hx/T,.5),Math.max(l.hy/T,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/T);N("uRadius",un);let ro=re?Ct?Ct.depth/T:l.band??0:0;N("uBand",ro);let pt=H=>Math.min(Math.max(H,ro),Math.max(0,(Math.min(l.hx,l.hy)-.5)/T));N("uFieldRadius",pt(un));let[Hn,Gn,so,Da]=l.corners?l.corners.map(H=>Math.max(0,Math.min(H,l.hx-.5,l.hy-.5)/T)):[un,un,un,un];N("uCorners",Hn,Gn,so,Da),N("uFieldCorners",pt(Hn),pt(Gn),pt(so),pt(Da)),N("uBodyX",l.bodyX/T),N("uDrop",(l.droplet?.x??0)/T,(l.droplet?.r??0)/T,(l.droplet?.k??0)/T);let Nn=l.droplets,Ha=Nn?Math.min(Wr.length,Nn.length):0;N("uDropCount",Ha);for(let H=0;H<Ha;H++)N(Wr[H],Nn[H].x/T,Nn[H].y/T,Nn[H].r/T,Nn[H].k/T);let xt=l.blob;N("uBlob",(xt?.x??0)/T,(xt?.y??0)/T,(xt?.hx??0)/T,(xt?.hy??0)/T),N("uBlobShape",(xt?.r??0)/T,(xt?.k??0)/T),N("uBlobNeck",(xt?.neck?.x??0)/T,(xt?.neck?.w??0)/T),N("uBlobFade",xt?.fade?.amount??0,xt?.fade?.reach??.5);let on=xt?.material;N("uBlobMat",te(on?.frost??0),Math.max(0,on?.blur??0)/T,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),N("uBlobLine",Math.max(0,on?.borderWidth??0)/T,te(on?.borderAlpha??0),on?1:0,te(on?.borderShade??1));let ea=on?.color??l.color;N("uBlobLook",ea[0],ea[1],ea[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),N("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};N("uRim",.55*l.strength*(Xt.rim??1)),N("uCaustic",.08*l.strength*(Xt.caustic??1)),N("uInner",.1*l.strength*(Xt.inner??1)),N("uTopRefl",.3*l.strength*(Xt.reflection??1)),N("uTopBase",.02*l.strength*(Xt.reflection??1)),N("uRimWidth",Math.max(.05,Xt.rimWidth??1)),N("uFresnel",.02*(Xt.fresnel??1));let Ga=l.reflection?te(l.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0,Es=Math.max(.01,Ce.depth)*Math.max(1,Math.min(l.hx,l.hy,Ga||1/0))/T;N("uMirror",te(Ce.line)*bt,Ce.band*bt,Es,te(Ce.dim)),N("uSoft",Math.max(0,Ce.soft)*Ga/T);let ta=Math.max(Ce.near+Ce.mid+Ce.far,.001);N("uSeen",Ce.near/ta,Ce.mid/ta,Ce.far/ta,Math.max(0,Ce.gain)),N("uBounce",Math.max(0,Ce.bounce),te(Ce.tint)*dt),N("uFall",Math.max(.05,Ce.fall)),N("uUnder",Math.max(0,Ce.under),Math.max(Ce.under+.001,Ce.underFull)),N("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),N("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),N("uSaturation",Math.max(0,Xt.saturation??1)),N("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),N("uShadow",l.shadow*l.strength),N("uShadowSoft",l.shadowSoftness),N("uShadowOffset",l.shadowOffset),N("uShadowFlush",l.shadowFlush?1:0),N("uSurface",...l.surface),N("uColor",...l.color),N("uEdgeClear",l.edgeClear),N("uBorder",...l.border??l.color);let na=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;N("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+na)/T:0),N("uOutline",...l.outline?.color??l.color,na?te(l.outline.alpha):0),N("uOutlineWidth",na/T),N("uBorderAlpha",te(l.borderAlpha??1));let{aim:Na,mix:Ss}=Ao(l);N("uLightDir",Math.cos(Na),Math.sin(Na)),N("uLightMix",Ss);let dn=l.glow??Ro(o);N("uGlow",(dn?.x??0)/T,(dn?.y??0)/T,(dn?.r??0)/T,Math.max(0,dn?.amount??0)),N("uGlowHalo",dn?.halo?dn.halo.around==="blob"&&xt?2:1:0,te(dn?.halo?.amount??0)),N("uGlowBlob",te(dn?.blob??1));let Ve=et.get(o),kn=l.lightOf&&l.lightOf!==o?et.get(l.lightOf):void 0;if(kn)Ve={...kn,x:kn.x+kn.sx-kn.bodyX-l.screenX,y:kn.y+kn.sy-l.screenY};else if(Lt.on&&l.pointerLight!==!1){if(!Ve){let St=Je(o);Ve={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!St&&getComputedStyle(St).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},et.set(o,Ve)}Ve.sx=l.screenX+l.bodyX,Ve.sy=l.screenY,Ve.hx=l.hx,Ve.hy=l.hy,Ve.bodyX=l.bodyX,Ve.blob=xt?{x:xt.x,y:xt.y,hx:xt.hx,hy:xt.hy}:null;let H=Ve.press||Ne.id!==-1&&Bn(o,Ve)&&Zn(o);H!==Ve.press&&(ln=!0,H&&(Ve.x=Ne.x-l.screenX,Ve.y=Ne.y-l.screenY,Ve.onBlob=cn(Ve)&&(Math.abs(Ne.x-Ve.sx)>Ve.hx||Math.abs(Ne.y-Ve.sy)>Ve.hy))),Ve.press=H}let io=Ve?Dn(Ve,l):null;io?N("uLight",io[0]/T,io[1]/T,io[2]/T,io[3]):N("uLight",0,0,1,0);let Mn=o.button===!0&&sn.on?$t.get(o):void 0,Bo=Mn?Math.min(Ln,Mn.length/wn):0;N("uNearCount",Bo),Bo&&N("uNearFade",Math.max(.01,sn.lightFade));for(let H=0;H<Bo;H++){let St=oo[H];for(let vt=0;vt<St.length;vt++){let Dt=H*wn+vt*4;N(St[vt],Mn[Dt],Mn[Dt+1],Mn[Dt+2],Mn[Dt+3])}N(Po[H],Mn[H*wn+wn-2],Mn[H*wn+wn-1])}if(we&&z.sent.length===We.length&&We.every((H,St)=>H===z.sent[St]))return;z.sent=We.slice(),(e.width<ie||e.height<ce)&&(e.width=Math.max(e.width,ie),e.height=Math.max(e.height,ce)),t.viewport(0,0,ie,ce),t.activeTexture(t.TEXTURE0),oe&&ze?oe.held=y(oe.back,ze.back.canvas,!0,qe):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??ve.back),t.activeTexture(t.TEXTURE1),oe&&ze?.front&&at?y(oe.front,ze.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,at&&oe?.front.tex||ve.front),Se&&jt?([Se.pic,Se.was]=[Se.was,Se.pic],t.activeTexture(t.TEXTURE5),y(Se.next,$.canvas,!0)):Se&&(t.activeTexture(Se.since?t.TEXTURE5:t.TEXTURE2),y(Se.since?Se.next:Se.pic,$.canvas,!0)),Rn?.since&&(ao>=1?V(Rn):Ke(Rn,ao,ie,ce)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Rn?.pic.tex||ve.back),Mt();let Ia=re&&!xt?.material?Math.max(0,re.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*j:0,hn=Ia>=Ee.sigma&&4*l.hx*l.hy*j*j>=Ee.area?Math.min(Ee.most,Math.floor(Ia/Ee.texel)):0,za=hn>=2?Math.ceil(ie/hn)+1:0,Wa=hn>=2?Math.ceil(ce/hn)+1:0;if(hn>=2&&Rt(za,Wa)){let H=1/(hn*ye.w),St=1/(hn*ye.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,za,Wa),t.uniform4f(lt,1,hn,H,St),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,ie,ce),t.bindTexture(t.TEXTURE_2D,ye.tex),t.uniform4f(lt,2,hn,H,St),ct=2}else ct&&(t.uniform4f(lt,0,1,0,0),ct=0);let At=Re(l,j,ie,ce,Bo,!!dn?.halo);At&&(t.enable(t.SCISSOR_TEST),t.scissor(At.x,ce-At.y-At.h,At.w,At.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,ie,ce),At?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,At.x,e.height-ce+At.y,At.w,At.h,At.x,At.y,At.w,At.h)):o.ctx.drawImage(e,0,e.height-ce,ie,ce,0,0,ie,ce),o.drawn?.()},Fe=new Set,tt=o=>{let r=!1;for(let m of[...Fe])m(o)?r=!0:Fe.delete(m);return r},ft=!1,ke=0,O=o=>{let r=ke?Math.min((o-ke)/1e3,.03333333333333333):.016666666666666666;ke=o,ft=tt(r),ft?requestAnimationFrame(O):ke=0},ue=()=>{ft||!Fe.size||(ft=!0,requestAnimationFrame(O))},ge=0,Ie=0,mt=o=>{if(ge=0,kt)return;let r=Ie?Math.min((o-Ie)/1e3,1/30):1/60;Ie=o;let m=Gt.matches,p=Le.active&&!m?1:0,S=Le.mix;Le.mix+=(p-Le.mix)*Math.min(1,r*6),Math.abs(Le.mix-p)<.002&&(Le.mix=p);let v=Le.moved||Le.mix!==S;Le.moved=!1;let l=Le.mix!==p;He=le||l,tt(r)&&(l=He=!0);let z=sn.on;if(!z&&$t.size){for(let T of $t.keys())T.near=void 0,T.dirty=!0;$t.clear()}let _=[],j=!1,ie=!1,ce=k;k=!1;for(let T of je){let re=T.step(r,m),we=Co(T,r,m),oe=re||we,ze=Ut(T,r,m),at=to(T,r,m),Oe=ze||at;(oe||Oe)&&(l=He=!0);let qe=z&&T.button===!0;qe&&T.visible!==w.has(T)&&(ce=!0);let dt=f.delete(T);if(!T.visible)continue;let bt=T.repaint===!0;if(T.around==="changed"){let nt=W.get(T);nt&&j?ie=!0:(T.around=void 0,nt&&(j=dt=nt.due=!0))}if(oe||Oe||T.dirty||bt||v||dt){let nt=!(oe||Oe||T.dirty||bt||v),Se=T.dirty;T.dirty=!1,T.repaint=!1;let jt=!(oe||Oe||Se||bt);qe?_.push({v:T,refresh:Se,repaint:oe||Se||bt,kept:nt,lightOnly:jt}):fe(T,Se,oe||Se||bt,void 0,nt,jt)}}if(z&&(_.length||ce)){let T=new Map;for(let oe of _)T.set(oe.v,oe.v.lens(oe.refresh));let{changed:re,regrouped:we}=he(T);for(let oe of _)fe(oe.v,oe.refresh,oe.repaint||we.has(oe.v),T.get(oe.v),oe.kept,oe.lightOnly&&!re.has(oe.v)&&!we.has(oe.v));for(let oe of re)oe.visible&&!_.some(ze=>ze.v===oe)&&fe(oe,!1,we.has(oe),T.get(oe))}if(ln&&(l=!0),ln=!1,l)for(let T of X)T.busy=!0;if(X.length=0,le=l,l)F();else{ge||(Ie=0);let T=!1;for(let[re,we]of W)we.busy&&(we.busy=!1,we.due=!0,we.at=0,re.repaint=!0,T=!0);T&&F()}(f.size||ie)&&F()},F=()=>{!ge&&!kt&&(ge=requestAnimationFrame(mt))},ae=()=>{for(let o of je)o.dirty=!0;F()},Q=120,Ge={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let o=Q-(performance.now()-Ge.at);if(o>1){Ge.timer=window.setTimeout(Et,o);return}Ge.timer=0,Ge.boxes.clear();let r=!1;for(let m of Ge.beside)je.has(m)&&(m.around="changed",r=!0);Ge.beside.clear(),r&&F()};window.addEventListener("scroll",o=>{let r=o.target instanceof Element?o.target:null;if(!(!r||!W.size)){if(!Ge.boxes.has(r)){Ge.boxes.add(r);let m;for(let[p,S]of W){if(!p.visible||!S.w||Ge.beside.has(p)||r.contains(p.canvas))continue;m??=r.getBoundingClientRect();let v=p.canvas.getBoundingClientRect();m.right>v.left-S.reach&&m.left<v.right+S.reach&&m.bottom>v.top-S.reach&&m.top<v.bottom+S.reach&&(Ge.beside.add(p),p.around="moving")}}Ge.at=o.timeStamp,Ge.timer||(Ge.timer=window.setTimeout(Et,Q))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Le.x=o.clientX,Le.y=o.clientY,Le.active=!0,Le.moved=!0,F())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Le.active=!1,Le.moved=!0,F()}),window.addEventListener("pointerdown",o=>{if(!Ze.on||o.button!==0||Gt.matches||!(o.target instanceof Node)||Fn.has(o))return;let r=null,m=null;for(let v of je){let l=Je(v);if(!(v.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ft.get(v)?.by)return;(!m||m.contains(l))&&(r=v,m=l)}}if(!r||!m)return;let p=ko(r);if(!p.moved){let v=getComputedStyle(m).translate;p.own=!v||v==="none"?null:v.split(" ")}let S=no(m,p);p.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:S.x,cy:S.y,lastX:S.x,lastY:S.y,size:Math.max(m.offsetWidth,m.offsetHeight)},p.driftX=p.driftY=0,r.held=!0,F()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let r of Ft.values())r.by?.id===o.pointerId&&(r.by.nowX=o.clientX,r.by.nowY=o.clientY,F())},{passive:!0,capture:!0});let It=o=>{for(let[r,m]of Ft)m.by?.id===o.pointerId&&(On(r,m),F())};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0});let $e=()=>{Le.moved=!0,F()};window.addEventListener("pointermove",o=>{!Lt.on||o.pointerId!==Ne.id||(Ne.x=o.clientX,Ne.y=o.clientY,Ne.over=o.target,$e())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Lt.on||o.button!==0||Fn.has(o)||(Ne.x=o.clientX,Ne.y=o.clientY,Ne.over=o.target,Ne.id=o.pointerId,$e())},{passive:!0,capture:!0});let Bt=o=>{if(o.pointerId===Ne.id){Ne.id=-1;for(let r of et.values())r.press=!1;$e()}};window.addEventListener("pointerup",Bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Fn.has(o)||!(o.target instanceof Node))return;let r=o.target instanceof Element?o.target.closest(eo):null,m=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,p=null,S=null;for(let l of je){let z=Je(l);!z||z.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??z).contains(o.target):!m||l.choices===!1||!l.visible||!z.contains(m))||(!S||S.contains(z))&&(p=l,S=z)}let v=p&&Tn(p,o.clientX,o.clientY,p.button===!0?void 0:m??void 0);v&&(v.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let r of Pe.values())r.by===o.pointerId&&(r.by=-1,F())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Ot=o=>{if(o.key!==" "&&o.key!=="Enter")return;let r=o.type==="keydown";if(r&&o.repeat)return;if(!r){for(let z of Pe.values())z.key=!1;return F()}let m=document.activeElement;if(!m)return;let p=m.closest(eo),S=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,v=null,l=null;for(let z of je){let _=Je(z);if(!(!_||_.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(z.button===!0){if(!m.contains(z.canvas))continue;let j=Tn(z);j&&(j.key=!0)}else S&&z.choices!==!1&&z.visible&&_.contains(S)&&(!l||l.contains(_))&&(v=z,l=_)}if(v&&S){let z=S.getBoundingClientRect(),_=Tn(v,z.left+z.width/2,z.top+z.height/2,S);_&&(_.key=!0)}F()};window.addEventListener("keydown",Ot,!0),window.addEventListener("keyup",Ot,!0),window.addEventListener("focusout",()=>{for(let o of Pe.values())o.key=!1;F()},!0);let yn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let r=o.type==="keydown";if(r&&(!Lt.on||o.repeat))return;let m=document.activeElement;for(let[p,S]of et){let v=r&&!S.free&&!!m&&m.contains(p.canvas);v&&!S.key&&!S.press&&(S.x=S.bodyX,S.y=0),S.key=v}F()};return window.addEventListener("keydown",yn,!0),window.addEventListener("keyup",yn,!0),window.addEventListener("focusout",()=>{for(let o of et.values())o.key=!1;F()},!0),new MutationObserver(ae).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ae).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ae),window.addEventListener("resize",ae,{passive:!0}),e.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of je)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,r]of Ft){let m=Je(o);o.held=!1,m&&r.moved&&(m.style.translate=""),m&&r.scaled&&(m.style.scale="")}Ft.clear(),ue(),Vo=void 0}),{add:o=>{je.add(o),k=!0,F()},remove:o=>{je.delete(o),et.delete(o),Pe.delete(o),o.button===!0&&(k=!0,F()),$t.delete(o),w.delete(o),o.near=void 0;let r=Ft.get(o);if(r){Ft.delete(o),o.held=!1;let S=Je(o);S&&r.moved&&(S.style.translate=""),S&&r.scaled&&(S.style.scale="")}let m=W.get(o);m&&(W.delete(o),f.delete(o),clearTimeout(m.timer),t.deleteTexture(m.pic.tex),t.deleteTexture(m.was.tex),t.deleteTexture(m.next.tex));let p=se.get(o);p&&(se.delete(o),t.deleteTexture(p.back.tex),t.deleteTexture(p.front.tex))},wake:F,light:(o,r)=>{o.button===!0||r?.press?Tn(o,void 0,void 0,void 0,r?.on,r?.press===!0&&o.button!==!0,r?.brief):Tn(o,void 0,void 0,r?.on??Je(o)??void 0,void 0,!1,r?.brief)},lit:o=>(Pe.get(o)?.glow.x??0)>.004||(et.get(o)?.glow.x??0)>.004,drive:o=>(Fe.add(o),kt?ue():F(),()=>void Fe.delete(o)),resolveColor:Ue}}var Vo;function Eo(){return typeof window>"u"?null:(Vo===void 0&&(Vo=Vi()),Vo)}var Ta={after:120,apart:50},Yr=0,Yi=0;function Kr(e,t){let n=()=>{let s=Math.max(Yr,Yi+Ta.after)-performance.now();if(s>0)return e(window.setTimeout(n,s));Yr=performance.now()+Ta.apart,e(0),t()};e(window.setTimeout(n,Ta.after))}var Ki=`
${Ko}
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
`;function jr(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=Ki,document.head.appendChild(e)}var Jr=120,Qr=.6,it={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},ji=.92,bn={alpha:.08,darkAlpha:.79,width:.3},Ql={tint:it.tint,blur:it.blur,optics:{borderColor:"#000000",borderAlpha:bn.alpha,borderWidth:bn.width,frostMix:it.frostMix,frostEdge:it.frostEdge,saturation:it.saturation,bendDepth:it.bendDepth,bendCurve:it.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:bn.darkAlpha}}},jo=16,Ji=1,La=28,Qi=56,Be=_r,Ra=":is([role=option],[role=menuitem],[data-glass-item])",Zr=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Zi=":is([role=listbox],[role=menu],[data-glass-list])",es=.07,rs=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],el={omega:28,zeta:1},tl={omega:16,zeta:1},nl=.3,ts=1.08,ol=1.04,al=.08,rl=6,sl=.16,ns=.7,ka={lift:.55,bloom:7,alpha:.65},Ca={duration:.4,gap:.01,blur:10},Jo=1.06,il=2,os=(e,t)=>e*(window.devicePixelRatio||1)>=il?`blur(${e.toFixed(t)}px)`:"";function ll(e,t,n,s,i){let a=Math.min(e.r,e.hx,e.hy),u=c=>{let h=Math.abs(t*c)+s*c,b=Math.abs(n*c)+i*c;if(h>e.hx+.5||b>e.hy+.5)return!1;let y=h-(e.hx-a),E=b-(e.hy-a);return y<=0||E<=0||y*y+E*E<=(a+.5)*(a+.5)};if(u(1))return 1;let d=.2,g=1;for(let c=0;c<12;c++){let h=(d+g)/2;u(h)?d=h:g=h}return d}var ss=`
${Ko}
${[...rs,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Ca.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Ca.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Ca.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,as=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function is(e,t,n){let s,i=()=>$r(s)==="quick",a=t==="morph",u=t==="grow",d=n==="bottom"?-1:1,g=null,c=null,h=null,b=null,y=null,E=null,R={x:0,v:0},U={x:0,v:0},C={x:0,v:0},A={x:0,v:0},M={x:0,v:0},K=0,pe={x:0,v:0},L=0,se=!1,$={x:0,v:0},X={x:0,v:0},W={x:0,v:0},B={x:1,v:0},f={x:0,v:0},x={x:0,v:0},G={x:0,y:0},I=0,q=!1,ne=!1,ee="",xe=w=>{ee!==w&&(ee=w,c&&(w?c.dataset.glassLabel=w:delete c.dataset.glassLabel))},Z=0,V=(w,k)=>1-De(2,2.4,w/Math.max(k,1)),Ke=()=>{let w=a?Yo:Pn,k=a?Ur:vo;if(Z<=0)return w;if(Z>=1)return k;let P={...w};for(let D of Object.keys(P))P[D]=me(w[D],k[D],Z);return P},gt=0,_e=!1,He=!1,le=!1,ve=!1,Te=0,Ae=!0,Ee=!1,lt=!1,ct=!1,ye=!1,Rt=!1,Xe=[],tn=0,We=null,wt=!1,Yt=!1,N=1,xn=[1,1,1],Mt=[1,1,1],Pt=Qr,je=it.tint,Gt=[1,1,1],kt=!0,Nt=24,ht=()=>!!h&&h.hasAttribute("data-open")&&!h.hasAttribute("data-ending-style"),Kt=()=>b?.getAnimations().forEach(w=>w.finish()),ut=0,Ue=0,Le=-1,Ne=-1,et=(w,k,P,D)=>{if(!h)return!1;if(u){let Re=P?w:De(Ye.contentFrom,Math.max(Ye.contentTo,Ye.contentFrom+.01),te(R.x));Ue=!P&&!w?Math.min(Re,Math.max(0,Ue-k/Math.max(Ye.closeFade,.01))):Re,ut=Ue>0?99:0}else if(a){let Re=P?w:De(0,Math.max(de.contentFade,.01),te(M.x));Ue=!P&&!w&&de.closeSoft>.5?Math.min(Re,Math.max(0,Ue-k/Math.max(de.closeFade,.01))):Re,ut=Ue>0?99:0}else D!==void 0?(ut=D,Ue=Math.max(0,Ue-k/es)):P?(ut=w?99:0,Ue=w):w?(Ue=1,R.x>Be.itemsAt&&(ut=Math.min(ut+k,99))):(Ue=Math.max(0,Ue-k/es),Ue||(ut=0));let J=h.style,he=(Re,fe)=>{J.getPropertyValue(Re)!==fe&&J.setProperty(Re,fe)},Y=h.querySelectorAll(Ra),Me=Y.length;if(ut===0)Le=-1;else if(Le<0||Me!==Ne){Le=0,Ne=Me;for(let Re of Y)Le=Math.max(Le,parseFloat(Re.style.getPropertyValue("--glass-i")||getComputedStyle(Re).getPropertyValue("--glass-i"))||0)}let Qe=Math.max(Be.itemsFade,.01);he("--glass-items",(Le<0?ut:Math.min(ut,Math.max(Le,Me)*Be.itemsGap+Qe)).toFixed(3)),he("--glass-out",Ue.toFixed(3)),he("--glass-gap",String(Be.itemsGap)),he("--glass-fade",String(Qe));let be=!a&&!u&&(!!w||D!==void 0)&&ut<Me*Be.itemsGap+Be.itemsFade;return be!=="glassArriving"in h.dataset&&(be?h.dataset.glassArriving="":delete h.dataset.glassArriving),a||u?!1:w?be:Ue>0},ln=new WeakMap,Je=(w,k,P)=>{let D=ln.get(w);D||ln.set(w,D={}),D[k]!==P&&(D[k]=P,w.style.setProperty(k,P))},cn=null,Bn=()=>cn?.isConnected&&h?.contains(cn)?cn:cn=h?.querySelector(Zi)??null,Zn=()=>{let w=h?.getBoundingClientRect();return w&&w.width>2&&w.height>2?w:null},Ut=!1,eo=()=>{if(!a||!c||de.closeSoft>.5)return;let w=Zn(),k=c.getBoundingClientRect(),P=w?w.top+w.height/2-(k.top+k.height/2):0;C.x=0,C.v=(P<-4?1:-1)*de.kick*de.closeKick/Math.max(de.weight,.1),Ut=C.v!==0},Pe=()=>{y&&(y.dirty=!0),E&&(E.dirty=!0),g?.wake()},nn=(w,k,P=1,D=!1,J=!D&&!ht())=>{if(!c||u&&D)return;u&&(J=!1);let he=c.getBoundingClientRect();f.x<.08&&(x.x=x.v=0);let Y=D?1/0:.5;G.x=w===void 0?0:te(w-(he.left+he.width/2),-he.width*Y,he.width*Y),G.y=k===void 0?0:te(k-(he.top+he.height/2),-he.height*Y,he.height*Y),Z=V(c.offsetWidth,c.offsetHeight);let Me=Ke();gt=Math.min(Math.max(f.x,0)+P*(D?Me.select:1),Me.stack),q=J,ne=D,I=Me.hold},Tn=w=>{let k=q&&ht(),P=Ke(),D=k?R.x<P.coverUntil:He||y?.held===!0||I>0;I=Math.max(0,I-w);let J=st(f,D?gt:0,{omega:D?P.riseSpeed:k?P.coverFadeSpeed:P.fadeSpeed,zeta:1},w),he=st(x,D||f.x>.004?1:0,{omega:P.spreadSpeed,zeta:1},w);return I>0||J||he&&f.x>.004},to=()=>1+2*rl/Math.max(c?.offsetWidth??1,1),Ro=(w,k)=>{if(!c)return!1;let P=!ht()&&R.x<.004;if(k)return $.x=X.x=W.x=$.v=X.v=W.v=B.v=0,B.x=1,f.x=f.v=x.x=x.v=I=0,y&&(y.grow=1),Te=0,Ae=P,xe(""),!1;P&&!Ae&&(a&&de.closeSoft>.5||(Te=sl),a&&de.closeSoft<=.5&&f.x<ns&&nn(void 0,void 0,ns-Math.max(f.x,0),!1,!1),a&&xe("in")),P||xe(""),Ae=P;let D=Te>0;Te=Math.max(0,Te-w);let J=(_e||D)&&P?1:0;y&&(y.pull=P);let he=(He||y?.held===!0)&&P,Y=he?Math.min(ts,to()):J?Math.min(ol,to()):1,Me=st($,he?1:0,yo.press,w),Qe=st(X,J,yo.hoverX,w),be=st(W,J,yo.hoverY,w),Re=st(B,Y,yo.press,w);y&&(y.grow=B.x);let fe=Tn(w);return Me||Qe||be||Re||fe||D},Ft=()=>({frost:je,blur:it.blur,bendCurve:it.bendCurve,bendDepth:it.bendDepth,borderAlpha:kt?bn.alpha:bn.darkAlpha,borderWidth:bn.width,color:Gt,saturation:it.saturation,borderShade:kt?0:1}),ko=()=>{if(!c)return null;let w=c.getBoundingClientRect(),k=Math.max(.5,Number(B.x.toFixed(4))),P={x:y?.pulled?.sx??1,y:y?.pulled?.sy??1},D=k===1&&P.x===1&&P.y===1?w:new DOMRect(w.left+(w.width-c.offsetWidth)/2,w.top+(w.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(D.width<2||D.height<2)return null;Z=V(D.width,D.height);let J=me(1,Math.min(ts,to()),te($.x,-.12,1.15)),he=D.height*al,Y=Zn(),Me=te(U.x,0,1.1),Qe=Math.round(C.x*128)/128,be=a?0:Qe;Y&&(N=Y.top<D.top?-1:1);let Re=Y?Me*De(0,.6,te(R.x)):0,fe={cx:D.left+D.width/2,cy:D.top+D.height/2+N*(Be.triggerSag*Re-Be.triggerJolt*be)+(a?d*de.throw*Qe:0),hx:(D.width/2*J+he*X.x)*P.x-1.5*Re+3.2*be,hy:(D.height/2*J+he*W.x)*P.y+Re-2*be},Fe,tt=0;if(lt=!1,Y&&!a&&!u){let r=te(R.x,-.04,1.08),m=te(r),p=N<0?D.top:D.bottom,S=N<0?Y.bottom:Y.top,v=N<0?Y.top:Y.bottom,l=N*Be.panelJolt*be*De(0,.35,m),z=me(p-N*6,S-N*Be.neckPull*Me,De(0,nl,m))+l,_=me(p-N,v,r)+l*.5,j=me(D.width*.3,Y.width/2,r)*(1-.012*be),ie=Math.max(Math.abs(_-z)/2,.5);tt=De(0,48,N*(_-p));let ce=1-De(2,2.4,D.width/D.height),T=Math.max(me(Be.neckSoftness,Be.smallNeckSoftness,ce)*Me*De(0,90,N*(_-p)),.05);lt=T>2*Math.max(N*(z-(fe.cy+N*fe.hy)),0),Fe={x:me(fe.cx,Y.left+Y.width/2,m)-fe.cx,y:(z+_)/2-fe.cy,hx:j,hy:ie,r:Math.min(me(Nt,Nt*1.8,Me),j,ie),k:T,neck:{x:0,w:Math.max(D.width*me(.2,.6,te(Me)),ce*D.height*me(Be.smallNeck,Be.smallNeckWide,te(Me)))},fade:{amount:te(Be.smallEdgeFade)*ce,reach:Be.smallEdgeReach},material:Ft()}}let ft;if(Y&&a&&h){let r=Math.abs(Y.height-D.height)>=Math.abs(Y.width-D.width),m=R.x,p=A.x,S=te(1-de.pinch*(m-p),.5,1.3),v=Math.max(me(me(Math.min(fe.hx,fe.hy),fe.hx,te(de.seed)),Y.width/2,r?p:m)*(r?S:1),1),l=Math.max(me(fe.hy,Y.height/2,r?m:p)*(r?1:S),1),z=me(fe.cx,Y.left+Y.width/2,r?p:m),_=me(fe.cy,Y.top+Y.height/2,r?m:p)-d*de.drop*(te(m)-Math.min(pe.x,te(m))),j=Math.min(me(Math.min(v,l),Nt,De(Math.min(de.cornersFrom,.99),1,te(M.x))),v,l),ie=Bn();tt=De(0,48,2*Math.max(v-fe.hx,l-fe.hy)),Fe={x:z-fe.cx,y:_-fe.cy,hx:v,hy:l,r:j,k:de.gooey>.5?Math.max(de.softness,.05):.05,material:Ft()};let ce=v/(Y.width/2),T=l/(Y.height/2),re=Math.sqrt(ce*T);ft={cx:z,cy:_,hx:v,hy:l,r:j,zoomX:me(1,te(re*te(ce/re,1/Jo,Jo),.1,1.5),te(de.zoom)),zoomY:me(1,te(re*te(T/re,1/Jo,Jo),.1,1.5),te(de.zoom)),list:ie&&{L:Y.left+h.clientLeft+ie.offsetLeft,T:Y.top+h.clientTop+ie.offsetTop,W:ie.offsetWidth,H:ie.offsetHeight}}}let ke;if(Y&&u&&h){let r=R.x,m=Y.top>=D.bottom-.5||Y.bottom<=D.top+.5,p=Y.left>=D.right-.5||Y.right<=D.left+.5,S=Math.abs(Y.left+Y.width/2-fe.cx)/Math.max(Y.width,1),v=Math.abs(Y.top+Y.height/2-fe.cy)/Math.max(Y.height,1),l=m===p?v>=S:m,z=dt=>r>=1?r:dt?1-(1-Math.max(r,0))**Ye.lead:Math.max(r,0)**Ye.follow,_=z(!l),j=z(l),ie=Math.max(me(fe.hx,Y.width/2,_),.5),ce=Math.max(me(fe.hy,Y.height/2,j),.5),T=me(fe.cx,Y.left+Y.width/2,_),re=me(fe.cy,Y.top+Y.height/2,j),we=Math.min(ie,ce),oe=te(r),ze=me(Math.min(fe.hx,fe.hy),Math.min(Nt,we),oe),at=Math.min(we,Math.max(ze,2*Ye.round*we)),Oe=Math.min(we,me(ze,at,1-De(Ye.roundFrom,Math.max(Ye.roundUntil,Ye.roundFrom+.01),oe))),qe=Bn();tt=De(0,48,2*Math.max(ie-fe.hx,ce-fe.hy)),Fe={x:T-fe.cx,y:re-fe.cy,hx:ie,hy:ce,r:Oe,k:.05,material:Ft()},ke={cx:T,cy:re,hx:ie,hy:ce,r:Oe,list:qe&&{L:Y.left+h.clientLeft+qe.offsetLeft,T:Y.top+h.clientTop+qe.offsetTop,W:qe.offsetWidth,H:qe.offsetHeight}}}let O=te(R.x),ue=Y?u?De(Ye.frostFrom,Math.max(Ye.frostTo,Ye.frostFrom+.01),O):a?De(de.frostFrom,Math.max(de.frostTo,de.frostFrom+.01),te(M.x)):(1-De(0,.35,te(Me)))*De(.35,.8,O):0,ge={y:fe.cy-(D.top+D.height/2),sx:1+(3.2*be-1.5*Re)/(D.width/2),sy:1+(Re-2*be)/(D.height/2)},Ie=Y?.75*N*Be.panelJolt*be*De(0,.35,te(R.x)):0,mt=Ke(),F=q&&Fe&&mt.cover>0?De(0,1,O):0,ae=te(x.x),Q=a&&ne&&de.closeSoft>.5&&!ht(),Ge=Q?1-De(0,1,O):0,Et=D.height*k*(ne?mt.selectReach+mt.selectSpread*ae:mt.reach+mt.spread*ae),It=f.x>.004?{x:me(me(G.x,0,Ge),Fe?.x??0,F),y:me(me(G.y-ge.y,0,Ge),Fe?.y??0,F),r:me(me(Et,Math.min(Et,D.height*k*de.closeGlowReach),Ge),Math.max(Et,2*mt.cover*Math.hypot(Fe?.hx??0,Fe?.hy??0)),F),amount:Math.max(0,f.x)*mt.amount*(ne&&!Q?De(Math.min(mt.selectLeave,.99),1,O):1),blob:q||ne?1:0,spill:mt.halo}:void 0,$e={hostLeft:c.clientLeft,hostTop:c.clientTop,left:h?.clientLeft??0,top:h?.clientTop??0},Bt=!!ft&&wt&&(O>=.004||ht()),_t=window.devicePixelRatio||1,Ot=r=>Math.round(r*_t)/_t,yn={left:Ot(D.left),top:Ot(D.top),right:Ot(D.right),bottom:Ot(D.bottom)},o=!!ke&&ue>=.999&&O>=Ye.labelTo;return{a:D,c:Y,sc:k,stretch:P,seam:yn,body:fe,blob:Fe,t:O,card:ue,out:tt,sway:ge,ride:Ie,lit:It,edge:$e,morph:ft,grow:ke,onPanel:Bt,parted:u?o:a?!!Fe&&ue>=.999:ue>0&&!lt}},no=null,On=!1,Co=()=>(On||(On=!0,no=ko(),queueMicrotask(()=>On=!1)),no),Ao=w=>{let k=(O,ue,ge,Ie)=>{O&&(ge===Ie?O.style.removeProperty(ue):O.style.getPropertyValue(ue)!==ge&&O.style.setProperty(ue,ge))},P=Bn();if(k(c,"--glass-sway-y",`${w.sway.y.toFixed(2)}px`,"0.00px"),k(c,"--glass-sway-sx",w.sway.sx.toFixed(4),"1.0000"),k(c,"--glass-sway-sy",w.sway.sy.toFixed(4),"1.0000"),u){let O=w.grow?De(Ye.labelFrom,Math.max(Ye.labelTo,Ye.labelFrom+.01),w.t):0;c&&O>0!="glassMorphing"in c.dataset&&(O>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),k(c,"--glass-label",(1-O).toFixed(3),"1.000"),k(c,"--glass-label-blur",`${(Ye.labelBlur*O).toFixed(2)}px`,"0.00px");let ue=w.grow,ge=ue?.list,Ie=ue&&ge?[ue.cy-ue.hy-ge.T,ge.L+ge.W-(ue.cx+ue.hx),ge.T+ge.H-(ue.cy+ue.hy),ue.cx-ue.hx-ge.L]:null,mt=!!ue&&!!Ie&&Ue>0&&Ie.some(ae=>ae>.5);k(P,"--glass-clip",mt?`inset(${Ie.map(ae=>`${ae.toFixed(1)}px`).join(" ")} round ${ue.r.toFixed(1)}px)`:"","");let F=Ue>0&&Ue<1?Ye.contentBlur*(1-Ue):0;k(P,"--glass-soft",os(F,1),"");return}if(!a)return k(P,"--glass-ride-y",`${w.ride.toFixed(2)}px`,"0.00px");let D=De(0,de.labelOut,w.t);c&&D>0!="glassMorphing"in c.dataset&&(D>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),k(c,"--glass-label",(1-D).toFixed(3),"1.000"),k(c,"--glass-label-blur",`${(de.labelBlur*D).toFixed(2)}px`,"0.00px");let J=w.morph,he=J?.list,Y=(O,ue)=>{if(!w.lit)return"";let ge=Math.hypot(O-w.lit.x,ue-w.lit.y)/Math.max(w.lit.r,1),Ie=w.lit.amount*Math.exp(-ge*ge);return Ie<.02?"":`brightness(${(1+Ie*ka.lift).toFixed(3)}) drop-shadow(0 0 ${(ka.bloom*Math.min(Ie,1)).toFixed(1)}px rgb(255 255 255 / ${(ka.alpha*Math.min(Ie/2,1)).toFixed(3)}))`};if(k(c,"--glass-lit",Y(0,0),""),k(P,"--glass-list-lit",J&&w.lit?.blob?Y(J.cx-w.body.cx,J.cy-w.body.cy):"",""),!J||!he||!w.c||Math.abs(R.x-1)<.001&&Math.abs(A.x-1)<.001&&M.x>.999&&pe.x>.9995){for(let O of rs)k(P,O,"","");return}let Me=ll(J,(he.L+he.W/2-(w.c.left+w.c.width/2))*J.zoomX,(he.T+he.H/2-(w.c.top+w.c.height/2))*J.zoomY,he.W/2*J.zoomX,he.H/2*J.zoomY),Qe=J.zoomX*Me,be=J.zoomY*Me,Re=he.L+he.W/2,fe=he.T+he.H/2,Fe=J.cx+(Re-(w.c.left+w.c.width/2))*Qe,tt=J.cy+(fe-(w.c.top+w.c.height/2))*be,ft=[he.H/2+(J.cy-J.hy-tt)/be,he.W/2-(J.cx+J.hx-Fe)/Qe,he.H/2-(J.cy+J.hy-tt)/be,he.W/2+(J.cx-J.hx-Fe)/Qe],ke=de.contentBlur*(1-De(0,1,te(M.x)));k(P,"--glass-ride-x",`${(Fe-Re).toFixed(2)}px`,""),k(P,"--glass-ride-y",`${(tt-fe).toFixed(2)}px`,""),k(P,"--glass-zoom",`${Qe.toFixed(4)} ${be.toFixed(4)}`,""),k(P,"--glass-clip",`inset(${ft.map(O=>`${O.toFixed(1)}px`).join(" ")} round ${(J.r/Qe).toFixed(1)}px / ${(J.r/be).toFixed(1)}px)`,""),k(P,"--glass-soft",os(ke,2),"")},Dn=(w,k,P,D,J=0)=>{let he=k.a.height*k.sc/Jr;return{width:w.W,height:w.H,unit:he,cx:k.body.cx-w.L,cy:k.body.cy-w.T,hx:k.body.hx,hy:k.body.hy,radius:999,bodyX:0,blob:k.blob,bevel:Jr*.42,shadow:.12*me(.55,1,k.t),shadowSoftness:34*me(.6,1,k.t),shadowOffset:22*me(.5,1,k.t),strength:1-J,tune:{bendCurve:me(1.6,it.bendCurve,J),bendDepth:me(1,it.bendDepth,J),saturation:me(1,it.saturation,J),frostEdge:it.frostEdge,fresnel:1-J},color:J>0?Xr(Mt,Gt,J):Mt,border:J>0?kt?[0,0,0]:[1,1,1]:void 0,borderAlpha:J>0?J*(kt?bn.alpha:bn.darkAlpha):void 0,borderWidth:J>0?bn.width:void 0,surface:xn,edgeClear:.2,cursorLight:J<.5,glow:k.lit&&(k.blob&&!k.parted&&k.lit.blob?{...k.lit,halo:{around:"blob",amount:k.out*k.lit.spill}}:k.lit),refraction:{paint:Y=>{let Me=qr(xn),Qe=Me!==P.fill;P.fill=Me,Y.fillStyle=Me,Y.fillRect(0,0,w.W,w.H);let be=Y.canvas,Re=`${be.width}:${be.height}:${w.L}:${w.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,fe=performance.now();P.ctx||(P.ctx=P.canvas.getContext("2d"));let Fe={left:w.L,top:w.T,right:w.L+w.W,bottom:w.T+w.H},tt=P.rigid&&P.size===`${be.width}:${be.height}`&&Math.abs(w.L-P.left+scrollX-P.sx)<.05&&Math.abs(w.T-P.top+scrollY-P.sy)<.05&&!P.pinned.some(ue=>{let ge=ue.getBoundingClientRect();return ge.width>0&&ge.height>0&&ge.right>Fe.left&&ge.left<Fe.right&&ge.bottom>Fe.top&&ge.top<Fe.bottom}),ft=fe-P.at>120,ke=tt&&P.scrolled;P.scrolled=!1;let O=!!P.ctx&&(P.stale||Re!==P.key&&!tt||!Ee&&ft&&!ke);if(clearTimeout(P.timer),P.timer=0,ke&&ft&&!O&&!Ee&&Kr(ue=>P.timer=ue,()=>{P.stale=!0,y&&(y.repaint=!0),E&&(E.repaint=!0),g?.wake()}),P.ctx&&O){P.stale=!1,P.key=Re,P.at=fe,P.size=`${be.width}:${be.height}`,P.left=w.L,P.top=w.T,P.sx=scrollX,P.sy=scrollY,(P.canvas.width!==be.width||P.canvas.height!==be.height)&&(P.canvas.width=be.width,P.canvas.height=be.height),P.ctx.setTransform(1,0,0,1,0,0),P.ctx.clearRect(0,0,be.width,be.height),P.ctx.setTransform(Y.getTransform());let ue={pinned:[],touched:!1,loose:!1};Sa(P.ctx,document.body,{origin:{left:w.L,top:w.T},region:Fe,skip:ge=>ge===c||ge===h||ge.hasAttribute("data-glass-skip"),onStale:()=>{P.stale=!0,D()},found:ue}),P.pinned=ue.pinned,P.rigid=!ue.loose&&!ue.touched}return Y.save(),Y.setTransform(1,0,0,1,0,0),Y.drawImage(P.canvas,0,0),Y.restore(),O||Qe},refract:44,magnify:0,dispersion:me(.12,0,J),blurCenter:.35,blurEdge:2.2,frost:me(Pt,je,J),blur:it.blur*J,blurMix:it.frostMix},screenX:k.body.cx,screenY:k.body.cy}},Ln=(w,k)=>({height:k,paint:(P,D)=>{Ir(P,document.body,{left:w.L,top:w.T,width:w.W,height:w.H},D,{skip:J=>J===c||J===h||J.hasAttribute("data-glass-skip"),onStale:Pe})}}),oo=(w,k)=>w.grow&&w.blob?{cx:w.grow.cx-k.L,cy:w.grow.cy-k.T,hx:w.grow.hx,hy:w.grow.hy,radius:w.grow.r,blob:void 0,glow:w.lit&&{...w.lit,x:w.lit.x-w.blob.x,y:w.lit.y-w.blob.y,halo:void 0},screenX:w.grow.cx,screenY:w.grow.cy}:null,Po=()=>{if(!c||!g)return;let w=g.resolveColor(Vr(c.parentElement));xn=[w[0],w[1],w[2]];let k=.2126*w[0]+.7152*w[1]+.0722*w[2]>.5;if(Mt=k?[1,1,1]:[0,0,0],Pt=Qr,je=k?it.tint:it.darkTint,Gt=k?[1,1,1]:it.dark,"glassFill"in c.dataset){let D="glassReady"in c.dataset;D&&delete c.dataset.glassReady;let J=g.resolveColor(getComputedStyle(c).backgroundColor);D&&(c.dataset.glassReady=""),J[3]>.02&&(Mt=[J[0],J[1],J[2]],Pt=1,je=ji,Gt=Mt,k=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2]>.5)}kt=k;let P=k?"light":"dark";if(c.dataset.glassTone!==P&&(c.dataset.glassTone=P),h){h.dataset.glassTone!==P&&(h.dataset.glassTone=P),Nt=parseFloat(getComputedStyle(h).borderTopLeftRadius)||24;let D=`${c.offsetWidth}px`;e&&h.style.width!==D&&(h.style.width=D)}},wn=w=>{let k=w?.parentElement,P=w?.getContext("2d");if(g=Eo(),!w||!k||!P||!g)return()=>{};let D=g;c=k,k.dataset.glassAnchor="",s&&(k.dataset.glassTempo=s);let J=as(),he=[J],Y=(F,ae)=>{let Q=ht()?1:0,Ge=!!Zn();if(ae)return R.x=A.x=M.x=pe.x=Q,R.v=A.v=M.v=pe.v=U.x=U.v=C.x=C.v=0,Ut=!1,et(Q,F,!0),Xe=[],We=null,Q||Kt(),Ee=!1;if(Q&&R.x===0&&!ye){!He&&!I&&f.x<.08&&nn(void 0,void 0,1,!1,!0);for(let r of[...he,vn])r&&(r.stale=!0);Xe=[],tn=0}if(u){if(ye=!!Q,Q&&!Ge)return Ee=!0;let r=Q?{omega:2*Math.PI/Math.max(i()?Mo.menu.open:Ye.open,.05),zeta:1-te(Ye.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(i()?Mo.menu.close:Ye.close,.05),zeta:1-te(Ye.closeBounce,0,.95)};return Ee=st(R,Q,r,F),et(Q,F,!1),!Q&&R.x<=.012&&Math.abs(R.v)<=.15?(R.x=R.v=0,se||(se=!0,et(0,F,!0),Kt(),Pe()),Ee=!1):se=!1,Ee}if(i()){let r=a?Mo.morph:Mo.stretch;F*=Q?r.open:r.close}if(Q)L=0,Ut=!1;else if(a&&We===null&&R.x>.004&&L<de.closeDelay)return L+=F,Ee=!0;let Et=a&&de.closeSoft>.5;if(!Q&&We===null&&Xe.length>1&&R.x>.004&&!Et){let r=(h?.querySelectorAll(Ra).length??0)*Be.itemsGap+Be.itemsFade,m=Xe.length-1,p=S=>a?Math.abs(S.open-1)<.012&&Math.abs(S.cross-1)<.012&&S.calm>.95&&Math.abs(S.rc)<.01&&S.drop>.995:S.open>=.995&&S.bridge<=.02&&S.reveal>=r;for(;m>0&&p(Xe[m]);)m--;We=Xe[Math.min(m+1,Xe.length-1)].t}if(Q&&We!==null){let r=We;Xe=Xe.filter(m=>m.t<=r),tn=r,We=null,R.v=A.v=M.v=U.v=C.v=0,ye=R.x>.02}if(We!==null){if(We-=F*(a?de.closePace:Be.closeSpeed/Math.max(Be.openSpeed,.1)),We<=0)return We=null,Xe=[],R.x=R.v=A.x=A.v=M.x=M.v=pe.x=pe.v=U.x=U.v=C.x=C.v=0,ye=Rt=ct=!1,et(0,F,!0),eo(),Kt(),Pe(),Ee=Ut;let r=Xe.length-2;for(;r>0&&Xe[r].t>We;)r--;let m=Xe[r],p=Xe[r+1],S=te((We-m.t)/Math.max(p.t-m.t,1e-4));return R.x=me(m.open,p.open,S),U.x=me(m.bridge,p.bridge,S),C.x=me(m.rc,p.rc,S),A.x=me(m.cross,p.cross,S),M.x=me(m.calm,p.calm,S),pe.x=me(m.drop,p.drop,S),pe.v=0,R.v=A.v=M.v=U.v=C.v=0,Rt=m.snapped,ct=lt,et(0,F,!1,me(m.reveal,p.reveal,S)),Ee=!0}if(a){let r={omega:Et?de.closeSpeed:de.openSpeed*1.5,zeta:1},m=Math.max(de.weight,.1);Q&&!ye&&(ye=!0,R.x>.02?K=Math.max(de.openDelay,de.dropDelay):(K=0,C.v+=de.kick/m)),Q||(ye=!1);let p=Q===1&&K<de.openDelay;Q&&(K+=F);let S=p||st(R,Q,Q?{omega:de.openSpeed,zeta:de.openDamping}:r,F),v=p||st(A,Q,Q?{omega:de.crossSpeed,zeta:de.crossDamping}:r,F),l=p||st(M,Q,Q?{omega:de.calmSpeed,zeta:1}:r,F),z=Q===1&&K>=de.dropDelay,_=Q===1&&!z||st(pe,z?1:Q,Q?{omega:de.dropSpeed,zeta:Math.min(de.dropDamping,1)}:r,F),j=st(C,0,Q||Ut?{omega:de.swingSpeed/Math.sqrt(m),zeta:Math.min(de.swingDamping,.999)}:r,F);return j&&Math.abs(C.x)<.006&&Math.abs(C.v)<.02&&(C.x=C.v=0,j=!1),et(Q,F,!1),!Q&&Math.max(R.x,A.x,M.x)<.004?((R.x||A.x||M.x)&&(eo(),j=Ut),R.x=R.v=A.x=A.v=M.x=M.v=pe.x=pe.v=0,j||(C.x=C.v=0,Ut=!1),(Ut||!se)&&(Kt(),Pe()),se=!Ut,Ee=Ut):(se=!1,Ee=S||v||l||j||_,Q&&Ee&&Xe.length<1500&&(tn+=F,Xe.push({t:tn,open:R.x,bridge:0,rc:C.x,reveal:ut,snapped:!1,cross:A.x,calm:M.x,drop:pe.x})),Ee)}let It=Math.max(Be.weight,.1),$e=Be.kick/It,Bt=st(R,Q,Q?{omega:Be.openSpeed,zeta:Be.openDamping}:{omega:Be.closeSpeed,zeta:.7},F),_t=Ge&&(Q?R.x<Be.detachAt:!0),Ot=st(U,_t?1:0,_t||!Q?el:Rt?tl:{omega:Be.snapSpeed,zeta:1},F);Q&&!ye&&R.x>.02&&(ye=!0,C.v+=$e*.5),Q||(ye=Rt=!1),ct&&!lt&&Q&&!Rt&&(Rt=!0,C.v+=$e),!ct&&lt&&!Q&&(C.v+=$e*.5),ct=lt;let yn=st(C,0,{omega:Be.recoilSpeed/Math.sqrt(It),zeta:Math.min(Be.recoilDamping,.999)},F);yn&&Math.abs(C.x)<.006&&Math.abs(C.v)<.02&&(C.x=C.v=0,yn=!1);let o=et(Q,F,!1);return!Q&&R.x<.004&&Kt(),Ee=Bt||Ot||yn||o,Q&&Ee&&Xe.length<1500&&(tn+=F,Xe.push({t:tn,open:R.x,bridge:U.x,rc:C.x,reveal:ut,snapped:Rt,cross:0,calm:0,drop:0})),Ee},Me={canvas:w,ctx:P,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(F,ae)=>{let Q=ht(),Ge=ae||Q!==ve&&le;ve=Q;let Et=Y(F,Ge);return Ro(F,Ge)||Et},lens:F=>{F&&Po();let ae=Co();if(!ae||(Ao(ae),ae.onPanel||ae.grow&&ae.parted&&wt))return null;let{a:Q}=ae,Ge=a?Math.ceil(Math.abs(de.throw)*de.kick/(Math.sqrt(Math.max(de.weight,.1))*Math.max(de.swingSpeed,1))):0,Et=Math.ceil(Math.max(0,ae.stretch.x-1)*Q.width*.5),It=Math.ceil(Math.max(0,ae.stretch.y-1)*Q.height*.5),$e={L:Math.floor(Q.left-jo-Et),T:Math.floor(Q.top-jo-Ge-It),W:Math.ceil(Q.width+2*(jo+Et))+1,H:Math.ceil(Q.height*1.8+2*(jo+It)+Ge)+1},Bt=ae.sc*ae.stretch.x,_t=ae.sc*ae.stretch.y;Je(w,"transform-origin",`${Q.left+Q.width/2-$e.L}px ${Q.top+Q.height/2-$e.T}px`),Je(w,"scale",Bt===1&&_t===1?"":Bt===_t?(1/Bt).toFixed(6):`${(1/Bt).toFixed(6)} ${(1/_t).toFixed(6)}`);let Ot=Ji;return Je(w,"clip-path",ae.c&&wt&&!ae.parted?`inset(${ae.seam.top-$e.T-Ot}px ${$e.L+$e.W-ae.seam.right-Ot}px ${$e.T+$e.H-ae.seam.bottom-Ot}px ${ae.seam.left-$e.L-Ot}px)`:""),{...Dn($e,ae,J,Pe,ae.grow?ae.card:0),reflection:Ln($e,Q.height),blob:ae.parted?void 0:ae.blob,...oo(ae,$e),left:$e.L-Q.left-ae.edge.hostLeft,top:$e.T-Q.top-ae.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,k.dataset.glassReady="")},lost:()=>{Yt=!1,delete k.dataset.glassReady,Me.grow=1,delete k.dataset.glassMorphing,h&&(h.dataset.glassOff=""),Kt()}};y=Me;let Qe=()=>k.matches(":disabled, [aria-disabled='true']"),be=F=>{Qe()||F.button>0||Fn.has(F)||(He=!0,nn(F.clientX,F.clientY),Pe())},Re=()=>{He=!1,Pe()},fe=null,Fe=F=>{if(Fn.has(F)||F.button!==0||F.pointerType==="touch"||!(F.target instanceof Element))return;let ae=F.target.closest("[aria-haspopup]");!ae||!k.contains(ae)||ae.matches(":disabled, [data-disabled], [aria-disabled='true']")||ae.getAttribute("aria-expanded")==="true"||ht()||(F.stopPropagation(),fe={id:F.pointerId,control:ae},be(F))},tt=F=>{let ae=fe;if(!ae||F.pointerId!==ae.id||(fe=null,He=!1,Pe(),F.type!=="pointerup"||!(F.target instanceof Node)||!ae.control.contains(F.target)))return;let Q=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:F.pointerId,pointerType:F.pointerType,isPrimary:F.isPrimary,button:0,buttons:1,pressure:.5,width:F.width,height:F.height,clientX:F.clientX,clientY:F.clientY,screenX:F.screenX,screenY:F.screenY,ctrlKey:F.ctrlKey,shiftKey:F.shiftKey,altKey:F.altKey,metaKey:F.metaKey});Fn.add(Q),ae.control.dispatchEvent(Q),Pe()},ft=F=>{F.pointerType!=="mouse"||Qe()||(_e=!0,Pe())},ke=()=>{He=_e=!1,Pe()},O=()=>{le=!0},ue=()=>{le=!1};addEventListener("keydown",O,{capture:!0}),addEventListener("pointerdown",ue,{capture:!0}),k.addEventListener("pointerdown",Fe,{capture:!0}),addEventListener("pointerup",tt,{capture:!0}),addEventListener("pointercancel",tt,{capture:!0}),k.addEventListener("pointerdown",be),k.addEventListener("pointerup",Re),k.addEventListener("pointercancel",Re),k.addEventListener("pointerenter",ft),k.addEventListener("pointerleave",ke);let ge=new IntersectionObserver(([F])=>{Me.visible=F.isIntersecting,Pe()});ge.observe(k);let Ie=new ResizeObserver(Pe);Ie.observe(k);let mt=F=>{if(!(F.target instanceof Element))for(let ae of[...he,vn])ae&&(ae.scrolled=!0);y&&(y.repaint=!0),E&&(E.repaint=!0),D.wake()};return addEventListener("scroll",mt,{passive:!0,capture:!0}),D.add(Me),()=>{removeEventListener("keydown",O,{capture:!0}),removeEventListener("pointerdown",ue,{capture:!0}),k.removeEventListener("pointerdown",Fe,{capture:!0}),removeEventListener("pointerup",tt,{capture:!0}),removeEventListener("pointercancel",tt,{capture:!0}),k.removeEventListener("pointerdown",be),k.removeEventListener("pointerup",Re),k.removeEventListener("pointercancel",Re),k.removeEventListener("pointerenter",ft),k.removeEventListener("pointerleave",ke);for(let F of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])k.style.removeProperty(F);delete k.dataset.glassAnchor,delete k.dataset.glassMorphing,xe(""),He=_e=!1,D.remove(Me),P.clearRect(0,0,w.width,w.height),ge.disconnect(),Ie.disconnect(),removeEventListener("scroll",mt,{capture:!0});for(let F of he)clearTimeout(F.timer);delete k.dataset.glassReady,delete k.dataset.glassTone,y=null,c=null}},vn=null;return{setTrigger:wn,setPanel:(w,k,P)=>{let D=w?.parentElement,J=w?.getContext("2d");if(!w||!D||!J)return()=>{};let he=Eo();if(!he)return D.dataset.glassOff="",()=>{};g=he,h=D,b=k;let Y=vn=as(),Me={canvas:w,ctx:J,dirty:!0,visible:D.hasAttribute("data-open"),choices:u,step:()=>Ee,lens:ke=>{ke&&Po();let O=Co();if(!O?.c||O.t<.004&&!ht())return wt=!1,null;let{a:ue,c:ge}=O,Ie=Math.floor(Math.min(ue.left,ge.left)-La),mt=a?d*de.drop:0,F=Math.floor(Math.min(ue.top,ge.top)-La-Math.max(mt,0)),ae={L:Ie,T:F,W:Math.ceil(Math.max(ue.right,ge.right)+La-Ie),H:Math.ceil(Math.max(ue.bottom,ge.bottom)+Qi+Math.max(-mt,0)-F)},Q=O.seam.left-Ie,Ge=O.seam.top-F;if(Je(w,"clip-path",O.parted||O.morph?"":`path(evenodd,"M0 0H${ae.W}V${ae.H}H0Z M${Q} ${Ge}H${O.seam.right-Ie}V${O.seam.bottom-F}H${Q}Z")`),P&&O.blob){let $e=O.body.cx+O.blob.x,Bt=O.body.cy+O.blob.y;Je(P,"inset",`${(Bt-O.blob.hy-ge.top-O.edge.top).toFixed(1)}px ${(ge.right-$e-O.blob.hx-O.edge.left).toFixed(1)}px ${(ge.bottom-Bt-O.blob.hy-O.edge.top).toFixed(1)}px ${($e-O.blob.hx-ge.left-O.edge.left).toFixed(1)}px`),Je(P,"border-radius",`${O.blob.r.toFixed(1)}px`),Je(P,"opacity",O.out.toFixed(3))}let Et=O.parted&&O.blob&&!O.grow?{cx:O.body.cx+O.blob.x-ae.L,cy:O.body.cy+O.blob.y-ae.T,hx:O.blob.hx,hy:O.blob.hy,radius:O.blob.r,blob:void 0,glow:O.lit&&O.lit.blob?{...O.lit,x:O.lit.x-O.blob.x,y:O.lit.y-O.blob.y,halo:{around:"body",amount:O.out*O.lit.spill}}:void 0,screenX:O.body.cx+O.blob.x,screenY:O.body.cy+O.blob.y}:{},It=!O.parted&&!O.morph&&y?y:void 0;return O.grow?{...Dn(ae,O,Y,Pe,O.card),...oo(O,ae),reflection:O.parted?void 0:Ln(ae,ue.height),lightOf:It,left:Ie-ge.left-O.edge.left,top:F-ge.top-O.edge.top}:{...Dn(ae,O,Y,Pe,O.parted?1:O.morph?O.card:0),...Et,lightOf:It,left:Ie-ge.left-O.edge.left,top:F-ge.top-O.edge.top}},drawn:()=>{wt||(wt=!0,y&&(y.dirty=!0))},lost:()=>{D.dataset.glassOff=""}};E=Me;let Qe=ke=>!!ke&&!ke.matches("[data-disabled], [aria-disabled='true']"),be=ke=>{ke.button>0||!(ke.target instanceof Element)||!Qe(ke.target.closest(Zr))||(nn(ke.clientX,ke.clientY,1,!0),Pe())},Re=ke=>{if(ke.key!=="Enter"&&ke.key!==" ")return;let O=document.activeElement?.closest(Zr)??D.querySelector(`${Ra}[data-highlighted]`);if(!Qe(O)||!D.contains(O))return;let ue=O.getBoundingClientRect();nn(ue.left+ue.width/2,ue.top+ue.height/2,1,!0),Pe()};D.addEventListener("pointerdown",be),D.addEventListener("keydown",Re);let fe=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,Fe=new MutationObserver(ke=>{let O=(D.getAttribute("style")??"").replace(fe,"");if(ke.every(ue=>ue.attributeName==="style")){ke.some(ue=>(ue.oldValue??"").replace(fe,"")!==O)&&(y&&(y.repaint=!0),Me.repaint=!0,he.wake());return}ht()&&(Me.visible=!0),Pe()});Fe.observe(D,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let tt=new ResizeObserver(Pe);tt.observe(D);let ft=new IntersectionObserver(([ke])=>{Me.visible=ke.isIntersecting,Pe()});return ft.observe(D),he.add(Me),Pe(),()=>{he.remove(Me),D.removeEventListener("pointerdown",be),D.removeEventListener("keydown",Re),J.clearRect(0,0,w.width,w.height),Fe.disconnect(),tt.disconnect(),ft.disconnect(),delete D.dataset.glassTone,E=null,clearTimeout(Y.timer),vn=null,wt=!1,h=null,b=null,Pe()}},setTempo:w=>{s=w,c&&(w?c.dataset.glassTempo=w:delete c.dataset.glassTempo)}}}var cl=":is([role=listbox],[role=menu],[data-glass-list])",ul=":is([role=option],[role=menuitem],[data-glass-item])",ls="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",Aa=new WeakMap;function dl(){if(jr(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=ss,document.head.appendChild(e)}var cs=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function us(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function ds(e,t){if(Aa.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(cl)||!Eo())return!1;dl();let n=is(!1,"stretch","top"),s=(C,A)=>{let M=document.createElement(C);return M.setAttribute("aria-hidden","true"),A&&(M.style.cssText=A),M},i=s("canvas",ls);t.dataset.glassHost="",t.insertBefore(i,t.firstChild);let a=n.setTrigger(i),u=s("canvas",ls),d=s("span"),g=s("span");d.dataset.glassHold="",g.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(g),e.prepend(d),e.prepend(u),e.querySelectorAll(ul).forEach((C,A)=>C.style.setProperty("--glass-i",String(A)));let c=t.getBoundingClientRect(),h=e.getBoundingClientRect();e.dataset.side=h.top>=c.top?"bottom":"top";let b=n.setPanel(u,d,g);e.dataset.open="";let y=!1,E=()=>{y||(y=!0,R.disconnect(),U.disconnect(),b(),a(),i.remove(),u.remove(),d.remove(),g.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,Aa.delete(e))},R=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let C=d.getAnimations(),A=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!C.length){A();return}Promise.all(C.map(M=>M.finished.catch(()=>{}))).then(A)})))});R.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let U=new MutationObserver(()=>{e.isConnected||E()});return U.observe(document.body,{childList:!0,subtree:!0}),Aa.set(e,E),!0}var jn=null;function hl(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(cs()){let a=us(e);if(a&&ds(e,a))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let s=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),i=e.getBoundingClientRect();if(s&&!s.contains(e)&&!e.contains(s)&&i.width>0){let a=s.getBoundingClientRect(),u=t/i.width,d=n/i.height,g=Math.min(t,Math.max(40,a.width*u)),c=Math.min(n,Math.max(32,a.height*d)),h=Math.min(t-g,Math.max(0,(a.left-i.left)*u)),b=(a.top-i.top)*d,y=Math.min(parseFloat(getComputedStyle(s).borderTopLeftRadius)||c/2,c/2,40),E=e.style,R=b>n-c,U=0,C=0,A=0;b<0?(U=0,C=n-c,A=b):R?(U=n-c,C=0,A=(a.bottom-i.bottom)*d):(U=b,C=n-c-b),E.setProperty("--ut0",`${U}px`),E.setProperty("--ur0",`${t-g-h}px`),E.setProperty("--ub0",`${C}px`),E.setProperty("--ul0",`${h}px`),E.setProperty("--urd0",`${y}px`),E.setProperty("--uy0",`${A}px`),R&&e.setAttribute("data-up","");let M=U;E.setProperty("--uf",`inset(${M}px ${t-g-h}px ${n-c-M}px ${h}px round ${y}px)`),document.documentElement.dataset.neck!=="on"&&(s.hasAttribute("aria-haspopup")||s.hasAttribute("data-open"))&&!s.closest(".bt-triplay, .bt-btngroup")&&s.setAttribute("data-held","")}else{let a=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!a||a.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(a[0]))),d=Math.min(n,Math.max(0,parseFloat(a[1]))),g=Math.min(64,t),c=Math.min(40,n),h=Math.min(t-g,Math.max(0,u-g/2)),b=Math.min(n-c,Math.max(0,d-c/2));e.style.setProperty("--uf",`inset(${b}px ${t-g-h}px ${n-c-b}px ${h}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var fl=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function hs(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function fs(e){typeof document>"u"||(e&&!jn?(jn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(s=>fl(s).forEach(i=>{(i.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&hl(i)})),n.removedNodes.length&&hs()}),jn.observe(document.body,{childList:!0,subtree:!0})):!e&&jn&&(jn.disconnect(),jn=null,hs()))}var Jn=null;function ml(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var ps=new WeakMap,Pa=null,Sn=null;function pl(e,t){let n=getComputedStyle(e).clipPath,s=/inset\(([^)]*)\)/.exec(n),i={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!s)return i;let a=s[1].split("round")[0].trim().split(/\s+/),u=(b,y)=>b?b.endsWith("%")?parseFloat(b)/100*y:parseFloat(b)||0:0,[d,g,c,h]=[a[0],a[1]??a[0],a[2]??a[0],a[3]??a[1]??a[0]];return i.t+=u(d,t.height),i.r-=u(g,t.width),i.b-=u(c,t.height),i.l+=u(h,t.width),i}function ms(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Pa&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&Qo(e,Pa,"close");return}let t=ml();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,s=n.getBoundingClientRect(),i=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let a=e.offsetParent,u=a?a.getBoundingClientRect():null,d=new DOMRect((u?u.left+a.clientLeft-a.scrollLeft:0)+e.offsetLeft,(u?u.top+a.clientTop-a.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),g=d.top>=s.bottom-1,c=d.bottom<=s.top+1;if(!g&&!c||(g?d.top-s.bottom:s.top-d.bottom)>80)return;let b={trig:t,bodyEl:n,T:s,TB:i,M:d,dir:g?1:-1};ps.set(e,b),Pa=b,Qo(e,b,"open")})}function Qo(e,t,n){if(Sn&&Sn.menu===e&&Sn.mode===n)return;Sn?.stop();let{bodyEl:s,trig:i,T:a,TB:u,M:d,dir:g}=t,c=s===i?a:u,h=48,b=Math.floor(Math.min(c.left,d.left)-h),y=Math.floor(Math.min(c.top,d.top)-h),E=Math.ceil(Math.max(c.right,d.right)+h),R=Math.ceil(Math.max(c.bottom,d.bottom)+h),U=E-b,C=R-y,A=document.createElement("canvas");A.width=U,A.height=C,A.setAttribute("aria-hidden","true"),A.style.cssText=`position:fixed;left:${b}px;top:${y}px;width:${U}px;height:${C}px;pointer-events:none;z-index:9`;let M=A.getContext("2d");if(!M)return;let K=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),pe=(le,ve)=>{let Te=getComputedStyle(le).backgroundColor;return K.clearRect(0,0,1,1),K.fillStyle=Te==="rgba(0, 0, 0, 0)"?ve:Te,K.fillRect(0,0,1,1),[...K.getImageData(0,0,1,1).data]},L=pe(e,"rgb(120 120 130 / 0.5)"),se=pe(i,"rgba(0,0,0,0)");se[3]<40&&(se=pe(s,"rgb(120 120 130 / 0.5)")),se[3]<40&&(se=L);let $=(le,ve)=>Math.min(parseFloat(getComputedStyle(le).borderTopLeftRadius)||ve,9999),X=Math.min($(i,12),c.height/2,c.width/2),W=Math.min($(e,24),d.height/2,d.width/2),B=c.left+c.width/2-b,f=c.top+c.height/2-y,x=c.width/2,G=c.height/2,I=(le,ve,Te,Ae,Ee,lt,ct)=>{let ye=Math.abs(le-Te)-Ee+ct,Rt=Math.abs(ve-Ae)-lt+ct;return Math.hypot(Math.max(ye,0),Math.max(Rt,0))+Math.min(Math.max(ye,Rt),0)-ct},q=(le,ve,Te)=>{if(Te<=.05)return Math.min(le,ve);let Ae=Math.max(Te-Math.abs(le-ve),0)/Te;return Math.min(le,ve)-Ae*Ae*Te*.25},ne=M.createImageData(U,C),ee=ne.data;if(document.body.appendChild(A),s===i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let le=d.left+d.width/2-(a.left+a.width/2),ve=d.top+d.height/2-(a.top+a.height/2),Te=Math.hypot(le,ve)||1,Ae=Math.abs(le)/Te,Ee=Math.abs(ve)/Te,lt=`${le>0?"0%":le<0?"100%":"50%"} ${ve>0?"0%":ve<0?"100%":"50%"}`,ct=1+.1*Ae,ye=1+.1*Ee;i.animate([{transform:"none"},{transform:`scale(${ct}, ${ye})`,offset:.35},{transform:`scale(${1-.03*Ae}, ${1-.03*Ee})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),i.style.transformOrigin=lt}let xe=performance.now(),Z=n==="open"?950:460,V=(le,ve,Te)=>{let Ae=Math.min(1,Math.max(0,(Te-le)/(ve-le)));return Ae*Ae*(3-2*Ae)},Ke=64,gt=!1,_e=()=>{gt=!0,A.remove(),Sn&&Sn.cv===A&&(Sn=null)};Sn={cv:A,stop:_e,menu:e,mode:n};let He=le=>{if(gt)return;let ve=Math.min(1,(le-xe)/Z);if(ve>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){_e();return}let Te=n==="open"?ve:1-ve,Ae=Ke*(1-V(.2,1,Te))+.05;n==="close"&&(A.style.opacity=String(1-V(.82,1,ve)));let Ee=pl(e,e.getBoundingClientRect()),lt=Ee.l-b,ct=Ee.r-b,ye=Ee.t-y,Rt=Ee.b-y,Xe=(lt+ct)/2,tn=(ye+Rt)/2,We=Math.max((ct-lt)/2,.5),wt=Math.max((Rt-ye)/2,.5),Yt=Math.min(W,We,wt),N=.8,xn=Te<.5?0+Te*2:1;for(let Mt=0;Mt<C;Mt++)for(let Pt=0;Pt<U;Pt++){let je=(Mt*U+Pt)*4,Gt=I(Pt+.5,Mt+.5,B,f,x,G,X);if(Gt<=0||Gt>Ae+2||Pt+.5<B-x||Pt+.5>B+x){ee[je+3]=0;continue}let kt=I(Pt+.5,Mt+.5,Xe,tn,We,wt,Yt);if(kt<=0||kt>Ae+2){ee[je+3]=0;continue}let Nt=q(Gt,kt,Ae);if(Nt>N){ee[je+3]=0;continue}let ht=Math.min(1,Math.max(0,.5-Nt)),Kt=Gt/(Gt+kt),ut=.16+.9*Math.exp(-Math.pow((Kt-xn)/.22,2)),Ue=Math.max(0,1-Math.abs(Nt+.4)/1.2)*ut,Le=V(.4,1,Kt),Ne=se[0]+(L[0]-se[0])*Le,et=se[1]+(L[1]-se[1])*Le,ln=se[2]+(L[2]-se[2])*Le,Je=se[3]+(L[3]-se[3])*Le,cn=ht*Math.max(Je/255,.62);ee[je]=Ne+(255-Ne)*Ue*.6,ee[je+1]=et+(255-et)*Ue*.6,ee[je+2]=ln+(255-ln)*Ue*.6,ee[je+3]=Math.round(255*Math.min(1,cn+Ue*.35*(ht>0?1:.6)))}M.putImageData(ne,0,0),requestAnimationFrame(He)};requestAnimationFrame(He)}function gs(e){typeof document>"u"||(e&&!Jn?(Jn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let s=n.target;if(!s.classList.contains("bt-menu"))continue;let i=ps.get(s);s.hasAttribute("data-leaving")?i&&Qo(s,i,"close"):n.oldValue!==null&&(i?Qo(s,i,"open"):ms(s));continue}n.addedNodes.forEach(s=>{s instanceof HTMLElement&&(s.matches(".bt-menu")?[s]:[...s.querySelectorAll(".bt-menu")]).forEach(ms)})}}),Jn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Jn&&(Jn.disconnect(),Jn=null))}var gl='input.bt-range:not([aria-label="Seek"])',Qn=new Map,Zo=null,So=!1;function bl(e){let t=Number(e.value),n=Number(e.min||0),s=Number(e.max||100);return s<=1&&n>=0?`${Math.round(t/(s||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function xl(e){if(Qn.has(e)||!e.parentElement||e.disabled)return;let t=e.classList.contains("bt-range-v"),n=()=>{let E=e.style.getPropertyValue("--p0").trim();return E.endsWith("%")?Math.min(1,Math.max(0,parseFloat(E)/100)):0},s=!!e.style.getPropertyValue("--p0"),i=e.parentElement,a=document.createElement("div");a.className=t?"bt-m3s v":"bt-m3s",s&&a.setAttribute("data-c",""),a.setAttribute("aria-hidden","true"),a.innerHTML='<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';let u=document.createElement("b");u.className="bt-m3s-v",getComputedStyle(i).position==="static"&&(i.style.position="relative"),e.after(a);let d=()=>{let E=Number(e.min||0),R=Number(e.max||100),U=R>E?Math.min(1,Math.max(0,(Number(e.value)-E)/(R-E))):0,C=t?e.offsetHeight:e.offsetWidth;a.style.setProperty("--f",String(U)),a.style.setProperty(t?"--H":"--W",`${C}px`),a.style.setProperty("--zp",`${n()*C}px`),u.textContent=bl(e);let A=e.getBoundingClientRect();t?(u.style.left=`${A.left+A.width/2-18}px`,u.style.top=`${A.bottom-U*A.height}px`):(u.style.left=`${A.left+U*A.width}px`,u.style.top=`${A.top+A.height/2-14-8-44}px`)},g=()=>{t?(a.style.left=`${e.offsetLeft+e.offsetWidth/2}px`,a.style.top=`${e.offsetTop}px`,a.style.height=`${e.offsetHeight}px`):(a.style.left=`${e.offsetLeft}px`,a.style.top=`${e.offsetTop+e.offsetHeight/2}px`,a.style.width=`${e.offsetWidth}px`),d()};g();let c=()=>{a.setAttribute("data-pressed",""),u.className=t?"bt-m3s-v vv on":"bt-m3s-v on",u.isConnected||(e.closest("[data-ui]")??document.body).appendChild(u),d()},h=()=>{a.removeAttribute("data-pressed"),u.className=t?"bt-m3s-v vv":"bt-m3s-v"};e.addEventListener("pointerdown",c),e.addEventListener("input",d),e.addEventListener("change",d),e.addEventListener("keydown",c),e.addEventListener("keyup",h),window.addEventListener("pointerup",h,!0),window.addEventListener("pointercancel",h,!0);let b=new ResizeObserver(g);b.observe(e),b.observe(i);let y=new MutationObserver(d);y.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]}),e.setAttribute("data-m3s",""),Qn.set(e,{dispose:()=>{b.disconnect(),y.disconnect(),e.removeEventListener("pointerdown",c),e.removeEventListener("input",d),e.removeEventListener("change",d),e.removeEventListener("keydown",c),e.removeEventListener("keyup",h),window.removeEventListener("pointerup",h,!0),window.removeEventListener("pointercancel",h,!0),e.removeAttribute("data-m3s"),a.remove(),u.remove(),Qn.delete(e)}})}var Fa=()=>{for(let[e]of Qn)e.isConnected||Qn.get(e)?.dispose();So&&document.querySelectorAll(gl).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&In(t)?.effects?.includes("m3e-slider")&&xl(e)})},bs=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(d=>{d!==e.target&&d.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),s=Number(t.min||0),i=Number(t.max||100),a=i>s?(Number(t.value)-s)/(i-s):0;Math.hypot(e.clientX-(n.left+a*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function xs(e){if(typeof document>"u"||e===So){So&&Fa();return}So=e,So?(Zo=new MutationObserver(Fa),Zo.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",bs,!0),Fa()):(Zo?.disconnect(),Zo=null,window.removeEventListener("pointermove",bs,!0),[...Qn.values()].forEach(t=>t.dispose()))}var ws="__turbothemesRangeSettle",wl=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;var To=e=>{let t=Number(e.dataset.settle);return t>0?t:0},vl=e=>({min:e.min===""?0:Number(e.min),max:e.max===""?100:Number(e.max)}),Lo=new WeakMap;function Ba(e,t){let n=String(Number(t.toFixed(4)));if(n===e.value)return;let s=wl();s?s.call(e,n):e.value=n,e.dispatchEvent(new Event("input",{bubbles:!0}))}function vs(e,t){let{min:n,max:s}=vl(e),i=Math.max(n,Math.min(s,t)),a=Number(e.value),u=Lo.get(e);if(u&&cancelAnimationFrame(u),Math.abs(i-a)<1e-6||matchMedia("(prefers-reduced-motion: reduce)").matches){Ba(e,i),e.dispatchEvent(new Event("change",{bubbles:!0}));return}let d=performance.now(),g=c=>{let h=Math.min(1,(c-d)/150),b=1-Math.pow(1-h,3);Ba(e,a+(i-a)*b),h<1?Lo.set(e,requestAnimationFrame(g)):(Lo.delete(e),Ba(e,i),e.dispatchEvent(new Event("change",{bubbles:!0})))};Lo.set(e,requestAnimationFrame(g))}function ys(){if(typeof document>"u")return;let e=window;if(e[ws])return;e[ws]=!0;let t=null;document.addEventListener("pointerdown",s=>{let i=s.target;if(t=i instanceof HTMLInputElement&&i.type==="range"&&To(i)?i:null,t){let a=Lo.get(t);a&&cancelAnimationFrame(a)}},!0);let n=()=>{let s=t;t=null,s&&s.isConnected&&vs(s,Math.round(Number(s.value)/To(s))*To(s))};document.addEventListener("pointerup",n,!0),document.addEventListener("pointercancel",n,!0),document.addEventListener("keydown",s=>{let i=s.target;if(!(i instanceof HTMLInputElement)||i.type!=="range"||!To(i)||s.altKey||s.ctrlKey||s.metaKey)return;let a=s.key==="ArrowUp"||s.key==="ArrowRight"?1:s.key==="ArrowDown"||s.key==="ArrowLeft"?-1:0;if(!a)return;s.preventDefault();let u=To(i),d=Number(i.value);vs(i,(Math.round(d/u)+a)*u)},!0)}function Ms(e){let t=In(e)?.effects??[];nr(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";pr(n),xr(n),fs(n),Lr(n),gs(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),ar(),ys(),xs(t.includes("m3e-slider"))}function Ec(e){return _a(e),{sync:Ms}}export{Ec as create};

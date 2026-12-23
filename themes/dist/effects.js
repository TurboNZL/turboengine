var cr={getStyle:()=>{},options:()=>({lens:!0})},Zr=e=>{cr=e},Sn=e=>cr.getStyle(e),ea=()=>cr.options();var fn="http://www.w3.org/2000/svg",$s=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",zs=".bt-menu, .bt-window",Ws=15e4,Us=1.5,ta=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function na(e,t,n,a,i){let r=Math.abs(e)-(n-i),u=Math.abs(t)-(a-i),d=Math.max(r,0),b=Math.max(u,0),c=Math.hypot(d,b)+Math.min(Math.max(r,u),0)-i,h=e<0?-1:1,w=t<0?-1:1,p,E;if(r>0&&u>0){let R=Math.hypot(r,u)||1;p=r/R*h,E=u/R*w}else r>u?(p=h,E=0):(p=0,E=w);return{sd:c,nx:p,ny:E}}var _s=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,mr=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,Xs=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),a=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:a}};function ia(e,t){let n=t*.9,a=n*.5,{height:i,slope:r}=Xs(e),u=Math.min(Math.atan(r*(n/t)),Math.PI/180*86),d=Math.asin(Math.sin(u)/Us);return(a+n*i)*Math.tan(u-d)}function qs(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,ia(n/1024,e));return t}var oa=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function ra(e,t,n,a){for(let i=0;i<t;i++){if(i<n||i>=t-n||n*2>=e){for(let r=0;r<e;r++)a(r,i);continue}for(let r=0;r<n;r++)a(r,i);for(let r=e-n;r<e;r++)a(r,i)}}function Vs({w:e,h:t,r:n},a=1){let i=_s(e,t,mr()),r=Math.max(0,Math.min(n,e/2,t/2)),d=(qs(i)||1)*2,b=e/2,c=t/2,h=Math.min(1,640/Math.max(e,t)),w=Math.max(2,Math.round(e*h)),p=Math.max(2,Math.round(t*h)),E=oa(w,p),R=E.getContext("2d"),O=R.createImageData(w,p),k=128,A=Array.from({length:k+1},(_,$)=>ia($/k,i));for(let _=0;_<O.data.length;_+=4)O.data[_]=128,O.data[_+1]=128,O.data[_+2]=128,O.data[_+3]=255;ra(w,p,Math.ceil((i+r*.3+2)*h),(_,$)=>{let P=(_+.5)/h-b,f=($+.5)/h-c,{sd:x,nx:D,ny:N}=na(P,f,b,c,r),X=-x;if(X>=i)return;let te=A[Math.max(0,Math.min(k,Math.round(Math.max(X,0)/i*k)))],Q=($*w+_)*4;O.data[Q]=Math.round(255*(.5-D*te/d)),O.data[Q+1]=Math.round(255*(.5-N*te/d))}),R.putImageData(O,0,0);let M=Math.min(Math.max(a,1),2,Math.sqrt(9e5/(e*t))||1),V=Math.max(2,Math.round(e*M)),ue=Math.max(2,Math.round(t*M)),T=oa(V,ue),ae=T.getContext("2d"),U=ae.createImageData(V,ue);return ra(V,ue,Math.ceil((10+r*.3)*M),(_,$)=>{let P=(_+.5)/M-b,f=($+.5)/M-c,{sd:x,nx:D,ny:N}=na(P,f,b,c,r),X=-x;if(X<0||X>9)return;let te=D*ta[0]+N*ta[1],Q=.1+.9*Math.pow(Math.max(te,0),1.6)+.5*Math.pow(Math.max(-te,0),1.6),ge=Math.exp(-Math.pow(X/1.05,2))+.16*Math.exp(-Math.pow(X/5,2)),j=Math.min(1,ge*Q),Y=($*V+_)*4;U.data[Y]=U.data[Y+1]=U.data[Y+2]=255,U.data[Y+3]=Math.round(255*j)}),ae.putImageData(U,0,0),{map:E.toDataURL("image/png"),spec:T.toDataURL("image/png"),scale:d}}var Zt=null,hr=!1,Io=null,fo=null,fr=!1,Ys=0,mo=new Map,Wn=new WeakMap,zn=new Set,Ks=new WeakMap,ho=new WeakMap,js=()=>{let e=ea().lens;return typeof e=="function"?e():e};function la(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return js()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function ca(e,t,n,a){let i=Vs(t,n),r=`lg-${a?"u":"k"}${++Ys}`,u=document.createElementNS(fn,"filter");u.setAttribute("id",r),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let d=document.createElementNS(fn,"feImage");d.setAttribute("href",i.map),d.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i.map),d.setAttribute("x","0"),d.setAttribute("y","0"),d.setAttribute("width",String(t.w)),d.setAttribute("height",String(t.h)),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("result","map"),u.appendChild(d);let b=[];if(t.w*t.h>Ws){let E=document.createElementNS(fn,"feDisplacementMap");E.setAttribute("in","SourceGraphic"),E.setAttribute("in2","map"),E.setAttribute("scale",String(i.scale)),E.setAttribute("xChannelSelector","R"),E.setAttribute("yChannelSelector","G"),E.setAttribute("result","out"),u.appendChild(E),b.push({el:E,base:i.scale}),Zt.appendChild(u);let R=new Image;R.src=i.map;let O={id:r,node:u,bases:b,spec:i.spec,ready:(R.decode?R.decode():Promise.resolve()).catch(()=>{})};return a||mo.set(e,O),O}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[E,R,O]of c){let k=document.createElementNS(fn,"feDisplacementMap");k.setAttribute("in","SourceGraphic"),k.setAttribute("in2","map"),k.setAttribute("scale",String(i.scale*R)),k.setAttribute("xChannelSelector","R"),k.setAttribute("yChannelSelector","G"),k.setAttribute("result",`d${E}`),u.appendChild(k),b.push({el:k,base:i.scale*R});let A=document.createElementNS(fn,"feColorMatrix");A.setAttribute("in",`d${E}`),A.setAttribute("type","matrix"),A.setAttribute("values",O),A.setAttribute("result",E),u.appendChild(A)}for(let[E,R,O]of[["r","g","rg"],["rg","b","out"]]){let k=document.createElementNS(fn,"feBlend");k.setAttribute("in",E),k.setAttribute("in2",R),k.setAttribute("mode","screen"),k.setAttribute("result",O),u.appendChild(k)}Zt.appendChild(u);let h=new Image;h.src=i.map;let w=(h.decode?h.decode():Promise.resolve()).catch(()=>{}),p={id:r,node:u,bases:b,spec:i.spec,ready:w};return a||mo.set(e,p),p}var Js={w:54,h:29,r:14.5};function aa(){if(!la()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${mr()}`,t=mo.get(e)??ca(e,Js,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var Qs=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function Zs(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,a=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(a)?a:parseFloat(t.borderTopLeftRadius)||0}var ei=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",ti=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],ni=28;function oi(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let a=document.createElementNS(fn,"animate");a.setAttribute("attributeName","scale"),a.setAttribute("calcMode","discrete"),a.setAttribute("dur",`${ni}s`),a.setAttribute("repeatCount","indefinite"),a.setAttribute("values",ti.map(i=>(n*i).toFixed(2)).join(";")),t.appendChild(a)}}}function ua(e,t=!1){let n=e.offsetWidth,a=e.offsetHeight;if(n<4||a<4||!Qs(e))return;let i=Math.min(Zs(e),n/2,a/2),r=window.devicePixelRatio||1,u=e.matches(zs),d=O=>Math.max(4,Math.round(O/4)*4),b=(u?`${n}x${a}r${Math.round(i)}`:`${d(n)}x${d(a)}r${Math.round(i)}@${r}`)+`b${mr()}`,c=Wn.get(e);if(c?.key===b){clearTimeout(ho.get(e)),ho.delete(e);return}if(c&&u&&!t){clearTimeout(ho.get(e)),ho.set(e,window.setTimeout(()=>{ho.delete(e),e.isConnected&&ua(e,!0)},140));return}let h={w:u?n:d(n),h:u?a:d(a),r:i},w=!u&&mo.get(b)||ca(b,h,r,u);if(c&&u&&c.lens.node.remove(),Wn.set(e,{key:b,lens:w}),e.style.setProperty("--lg-spec",`url("${w.spec}")`),!la())return;let p=!c;p&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let R=p&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map(O=>O.finished)):Promise.resolve();Promise.all([w.ready,R]).then(()=>{Wn.get(e)?.lens!==w||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${w.id})`),e.removeAttribute("data-lens-pending"),p&&u&&e.matches(".bt-window")&&ri(e,w),e.matches(ei)&&oi(w))})}var sa=[.28,.58,.8,.93,1];function ri(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let a=i=>t.bases.forEach(({el:r,base:u})=>r.setAttribute("scale",String(u*i)));a(0),sa.forEach((i,r)=>Ks.set(e,window.setTimeout(()=>{t.node.isConnected&&a(i)},(r+1)/sa.length*n)))}function ai(){if(fr=!1,!hr)return;let e=new Set(document.querySelectorAll($s));for(let t of e)zn.has(t)||(zn.add(t),fo?.observe(t)),ua(t);for(let t of[...zn])if(!t.isConnected){zn.delete(t),fo?.unobserve(t);let n=Wn.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Wn.delete(t)}}var $o=()=>{fr||(fr=!0,requestAnimationFrame(ai))};function zo(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var ur=()=>document.documentElement.classList.add("lg-inactive"),dr=()=>document.documentElement.classList.remove("lg-inactive");function da(e){if(!(typeof document>"u")){if(e===hr){e&&($o(),aa());return}if(hr=e,e)Zt=document.createElementNS(fn,"svg"),Zt.setAttribute("aria-hidden","true"),Zt.setAttribute("width","0"),Zt.setAttribute("height","0"),Zt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Zt.appendChild(document.createElementNS(fn,"defs")),document.body.appendChild(Zt),fo=new ResizeObserver($o),Io=new MutationObserver($o),Io.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",zo,{passive:!0}),document.addEventListener("pointerdown",zo,{passive:!0}),window.addEventListener("blur",ur),window.addEventListener("focus",dr),document.hasFocus()||ur(),$o(),aa();else{Io?.disconnect(),fo?.disconnect(),Io=fo=null,document.removeEventListener("pointermove",zo),document.removeEventListener("pointerdown",zo),window.removeEventListener("blur",ur),window.removeEventListener("focus",dr),dr();for(let t of zn)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Wn.delete(t);zn.clear(),mo.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Zt?.remove(),Zt=null}}}var si=".btn, .bt-nav, .bt-tab, .bt-toplink",ha="__turbothemesRipple";function fa(){if(typeof document>"u")return;let e=document;e[ha]||(e[ha]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(si);if(!n||n.disabled)return;let a=n.closest("[data-ui]")?.getAttribute("data-ui");if(!a||!Sn(a)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let i=n.getBoundingClientRect(),r=Math.max(i.width,i.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${r}px;height:${r}px;left:${t.clientX-i.left-r/2}px;top:${t.clientY-i.top-r/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function rn(e,t,{omega:n,zeta:a},i){let r=e.x-t;if(a>.9995){let b=e.v+n*r,c=Math.exp(-n*i);e.x=t+(r+b*i)*c,e.v=(e.v-n*b*i)*c}else{let b=n*Math.sqrt(1-a*a),c=(e.v+a*n*r)/b,h=Math.exp(-a*n*i),w=Math.cos(b*i),p=Math.sin(b*i),E=(r*w+c*p)*h;e.x=t+E,e.v=h*b*(c*w-r*p)-a*n*E}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var yt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ma=new WeakSet;var pa={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ga(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var ii=2.27;function li(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var ci=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),ui=`#version 300 es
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
`,ba=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function xa(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function wa(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function pr(e,t){let[n,a,i]=ga(t);e[0]=n,e[1]=a,e[2]=i}async function hi(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,a=0,i=0,r,u=new Float32Array(0),d=!1;function b(){let f=(Q,ge)=>{let j=n.createShader(Q);return n.shaderSource(j,ge),n.compileShader(j),j},x=f(n.VERTEX_SHADER,ui),D=f(n.FRAGMENT_SHADER,di),N=n.createProgram();if(n.attachShader(N,x),n.attachShader(N,D),n.bindAttribLocation(N,0,"aPos"),n.bindAttribLocation(N,1,"aUv"),n.linkProgram(N),!n.getProgramParameter(N,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let Q of[x,D])n.getShaderParameter(Q,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(Q));throw new Error("The glass shader did not link")}n.useProgram(N),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,ci,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let X=n.getUniformBlockIndex(N,"Lens");n.uniformBlockBinding(N,X,0);let te=n.getActiveUniforms(N,n.getUniformIndices(N,[...ba]),n.UNIFORM_OFFSET);return r=Object.fromEntries(ba.map((Q,ge)=>[Q,te[ge]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(N,X,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(N,"uBack"),0),n.uniform1i(n.getUniformLocation(N,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=b();function c(f,x,D,N){return n.activeTexture(n.TEXTURE0+x),f?n.bindTexture(n.TEXTURE_2D,f):(f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,N?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,D),N&&n.generateMipmap(n.TEXTURE_2D),f}let h=new Set,w=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,E=()=>{p||(p=requestAnimationFrame(P))};e.addEventListener("webglcontextlost",f=>{f.preventDefault(),d=!1}),e.addEventListener("webglcontextrestored",()=>{for(let f of h)f.bgTex=f.fgTex=null,f.dirty=!0;a=e.width,i=e.height,d=b(),E()});let R=new IntersectionObserver(f=>{for(let x of f)for(let D of h)D.canvas===x.target&&(D.visible=x.isIntersecting,D.visible&&(D.dirty=!0));E()}),O=()=>{h.forEach(f=>f.dirty=!0),E()};new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function k(f,x){let D=Math.min(window.devicePixelRatio||1,2),N=Math.max(2,Math.round(x.width*D)),X=Math.max(2,Math.round(x.height*D));if(!(N===f.devW&&X===f.devH&&D===f.dpr)){f.devW=N,f.devH=X,f.dpr=D,f.canvas.width=N,f.canvas.height=X;for(let te of[f.bgCanvas,f.fgCanvas])te.width=N,te.height=X}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",f=>{A.x=f.clientX,A.y=f.clientY,A.active=!0,A.moved=!0,E()},{passive:!0}),window.addEventListener("scroll",()=>{A.moved=!0,E()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,E()});for(let f of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(f,E,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",f=>{!yt.on||f.pointerId!==M.id||(M.x=f.clientX,M.y=f.clientY,M.over=f.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",f=>{!yt.on||f.button!==0||ma.has(f)||(M.x=f.clientX,M.y=f.clientY,M.over=f.target,M.id=f.pointerId)},{passive:!0,capture:!0});let V=f=>{if(f.pointerId===M.id){M.id=-1;for(let x of h)x.light.press=!1}};window.addEventListener("pointerup",V,{passive:!0,capture:!0}),window.addEventListener("pointercancel",V,{passive:!0,capture:!0});let ue=f=>{if(f.key!==" "&&f.key!=="Enter")return;let x=f.type==="keydown";if(x&&(!yt.on||f.repeat))return;let D=document.activeElement;for(let N of h){let X=N.canvas.parentElement,te=x&&!!D&&!!X&&(X.contains(D)||D.contains(X));te&&!N.light.key&&!N.light.press&&(N.light.x=N.light.y=0),N.light.key=te}E()};window.addEventListener("keydown",ue,!0),window.addEventListener("keyup",ue,!0),window.addEventListener("focusout",()=>{for(let f of h)f.light.key=!1;E()},!0);function T(f,x,D,N){let X=f.light,te=f.u.light;if(!yt.on&&X.glow.x===0&&te[3]===0)return{changed:!1,moving:!1};if(yt.on&&f.lensHx>0&&M.id!==-1&&!X.press){let se=f.canvas.getBoundingClientRect(),we=se.left+f.lensX*x.unit,ve=se.top+f.lensY*x.unit,Re=f.canvas.parentElement;Math.abs(M.x-we)<=f.lensHx*x.unit&&Math.abs(M.y-ve)<=f.lensHy*x.unit&&!!Re&&M.over instanceof Node&&Re.contains(M.over)&&!Re.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(X.press=!0,X.x=M.x-we,X.y=M.y-ve)}let Q=X.press||X.key,ge=yt.on&&Q?yt.press:0,j=!1;N?(X.glow.x=ge,X.glow.v=0):j=rn(X.glow,ge,Q?{omega:2*Math.PI/Math.max(yt.rise,.01),zeta:Math.min(1,Math.max(.05,1-yt.riseBounce))}:{omega:2*Math.PI/Math.max(yt.fade,.01),zeta:1},D);let Y=Math.min(1,Math.max(0,X.glow.x)),be=wa(f.canvas)==="dark"?yt.strengthDark:yt.strength,Me=Math.min(Math.max(yt.sizeMin,yt.sizeMax),Math.max(yt.sizeMin,yt.size*2*Math.max(f.lensHx,f.lensHy)*x.unit)),Te=Y>0?[X.x/x.unit,X.y/x.unit,Me/x.unit,Y*Math.min(1,Math.max(0,be))]:[0,0,1,0],Se=Te[0]!==te[0]||Te[1]!==te[1]||Te[2]!==te[2]||Te[3]!==te[3];if(Se)for(let se=0;se<4;se++)te[se]=Te[se];return{changed:Se,moving:j}}function ae(f,x){let D=f.canvas.getBoundingClientRect(),N=A.x-(D.left+f.lensX*x.unit),X=A.y-(D.top+f.lensY*x.unit),Q=Math.hypot(N,X)>.5?Math.round(Math.atan2(X,N)*(360/Math.PI)):f.aim,ge=x.cursorLight?A.mix:0,j=ge===f.u.lightMix&&(ge===0||Q===f.aim);return Q!==f.aim&&(f.aim=Q,f.u.lightDir[0]=Math.cos(Q*Math.PI/360),f.u.lightDir[1]=Math.sin(Q*Math.PI/360)),f.u.lightMix=ge,!j}function U(f){if(!d||!f.bgTex||!f.fgTex)return;(a<f.devW||i<f.devH)&&(a=e.width=Math.max(a,f.devW),i=e.height=Math.max(i,f.devH)),n.viewport(0,i-f.devH,f.devW,f.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,f.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f.fgTex);let x=f.u;u.set(x.size,r.uSize),u[r.uUnit]=x.unit,u[r.uDevicePx]=x.devicePx,u[r.uBlurShift]=x.blurShift,u.set(x.center,r.uCenter),u.set(x.half,r.uHalf),u[r.uRadius]=x.radius,u[r.uBevel]=x.bevel,u[r.uRefract]=x.refract,u[r.uMag]=x.mag,u[r.uDisp]=x.disp,u[r.uBlurC]=x.blurC,u[r.uBlurE]=x.blurE,u[r.uFrost]=x.frost,u[r.uRim]=x.rim,u[r.uCaustic]=x.caustic,u[r.uInner]=x.inner,u[r.uTopRefl]=x.topRefl,u[r.uShOp]=x.shOp,u[r.uShSoft]=x.shSoft,u[r.uShOff]=x.shOff,u.set(x.stretch,r.uStretch),u.set(x.shift,r.uShift),u.set(x.frostCenter,r.uFrostCenter),u.set(x.frostEdge,r.uFrostEdge),u.set(x.surface,r.uSurface),u[r.uLensOn]=x.lensOn,u.set(x.lightDir,r.uLightDir),u[r.uLightMix]=x.lightMix,u.set(x.light,r.uLight),u[r.uFgHide]=x.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),f.ctx.clearRect(0,0,f.devW,f.devH),f.ctx.drawImage(e,0,0,f.devW,f.devH,0,0,f.devW,f.devH)}function _(f,x){let D=performance.now(),N=f.spec();k(f,N);let X=wa(f.canvas),te=pa[X],Q=f.bgCanvas.getContext("2d"),ge=f.fgCanvas.getContext("2d");for(let be of[Q,ge])be.setTransform(1,0,0,1,0,0),be.clearRect(0,0,f.devW,f.devH),be.setTransform(f.dpr,0,0,f.dpr,0,0);let j=N.draw(Q,ge,te,X);d&&(f.bgTex=c(f.bgTex,0,f.bgCanvas,!0),f.fgTex=c(f.fgTex,1,f.fgCanvas,!1));let Y=f.u;Y.size[0]=f.devW,Y.size[1]=f.devH,Y.unit=N.unit*f.dpr,Y.devicePx=1/(N.unit*f.dpr),Y.blurShift=Math.log2(Math.max(N.unit*f.dpr/ii,.001)),Y.center[0]=j.x,Y.center[1]=j.y,Y.half[0]=Math.max(j.hx,.5),Y.half[1]=Math.max(j.hy,.5),Y.radius=Math.max(0,Math.min(j.radius,Math.min(j.hx,j.hy)-.5)),Y.bevel=Math.max(j.bevel,1),Y.refract=j.refract,Y.mag=j.mag,Y.disp=j.disp,Y.blurC=j.blurCenter,Y.blurE=j.blurEdge,Y.frost=j.frost,Y.rim=j.rim,Y.caustic=j.caustic,Y.inner=j.inner,Y.topRefl=j.topRefl,Y.shOp=j.shadowOpacity,Y.shSoft=j.shadowSoftness,Y.shOff=j.shadowOffset,Y.stretch[0]=j.stretchX,Y.stretch[1]=j.stretchY,Y.shift[0]=j.shiftX,Y.shift[1]=0,pr(Y.frostCenter,j.frostCenter??te.frostCenter),pr(Y.frostEdge,j.frostEdge??te.frostEdge),(x||!f.surface)&&(f.surface=getComputedStyle(f.canvas).getPropertyValue("--glass-surface").trim()||te.surface),pr(Y.surface,f.surface.startsWith("#")?f.surface:te.surface),Y.lensOn=j.visible===!1?0:1,Y.fgHide=N.fgUnderLens??0,f.lensX=j.x,f.lensY=j.y,f.lensHx=j.visible===!1?0:j.hx*j.stretchX,f.lensHy=j.visible===!1?0:j.hy*j.stretchY,ae(f,N),U(f),f.renders++,f.renderMs+=performance.now()-D}let $=0;function P(f){p=0;let x=$?Math.min((f-$)/1e3,1/30):1/60;$=f;let D=A.active?1:0,N=A.mix;A.mix=w.matches?D:A.mix+(D-A.mix)*Math.min(1,x*6),Math.abs(A.mix-D)<.002&&(A.mix=D);let X=A.moved||A.mix!==N;A.moved=!1;let te=A.mix!==D;for(let Q of h){let ge=Q.spec(),j=ge.step?.(x,w.matches)??!1;if(j&&(te=!0),!Q.visible)continue;let Y=T(Q,ge,x,w.matches);if(Y.moving&&(te=!0),j||Q.dirty||ge.alwaysRender){let be=Q.dirty;Q.dirty=!1,_(Q,be),ge.alwaysRender&&(te=!0)}else if(X&&Q.devW>0){let be=Q.spec();(be.cursorLight&&ae(Q,be)||Y.changed)&&U(Q)}else Y.changed&&Q.devW>0&&U(Q)}te?p=requestAnimationFrame(P):$=0}return E(),{async createView(f,x){let D={canvas:f,ctx:f.getContext("2d",{willReadFrequently:!1}),spec:x,bgCanvas:xa(),fgCanvas:xa(),bgTex:null,fgTex:null,u:li(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(D),R.observe(f),k(D,x()),E(),{invalidate:()=>{D.dirty=!0,E()},stats:()=>({renders:D.renders,ms:D.renderMs}),dispose:()=>{h.delete(D),R.unobserve(f),n.deleteTexture(D.bgTex),n.deleteTexture(D.fgTex)}}}}}var va=null;function Wo(){return va??=hi(),va}function mn(e,t,n,a,i){let r=e.x-t;if(a>.9995){let d=e.v+n*r,b=Math.exp(-n*i);e.x=t+(r+d*i)*b,e.v=(e.v-n*d*i)*b}else{let d=n*Math.sqrt(1-a*a),b=(e.v+a*n*r)/d,c=Math.exp(-a*n*i),h=Math.cos(d*i),w=Math.sin(d*i),p=(r*h+b*w)*c;e.x=t+p,e.v=c*d*(b*h-r*w)-a*n*p}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var Tn={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,an=e=>Math.max(0,Math.min(1,e)),Ht={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function po(e,t,n,a,i=Ht){let r=Math.max(-.12,Math.min(1.15,e)),u=an(e),d=qt(t.w/2,n.w/2,r),b=qt(t.h/2,n.h/2,r),c=a*(1-u),h=1-c;return{hx:d,hy:b,radius:Math.min(qt(t.h/2,i.cornerRadius,u),Math.min(d,b)-1),bevel:Math.max(qt(t.h*.42,i.bevelWidth,u),2),refract:qt(i.restRefraction,i.refraction,u)*qt(.06,1,h),mag:i.magnification*u,disp:i.dispersion*h,blurCenter:qt(i.blurCenter,i.frostBlur,c),blurEdge:qt(i.blurEdge,i.frostBlur,c),frost:c,rim:i.rimIntensity*qt(.04,1,h),caustic:i.causticStrength*h,inner:i.innerShading*h,topRefl:i.topReflection*h,shadowOpacity:i.shadowOpacity*qt(.55,1,u)*h,shadowSoftness:i.shadowSoftness*qt(.6,1,u),shadowOffset:i.shadowOffset*qt(.5,1,u)}}function go(e,t,n,a,i,r){let u=Math.max(0,Math.min(r,a/2,i/2));e.beginPath(),e.roundRect(t,n,Math.max(a,0),Math.max(i,0),u)}function Uo(e,t){let{x:n,y:a,length:i,height:r,fillEnd:u}=t;go(e,n,a-r/2,i,r,r/2),e.fillStyle=t.track,e.fill();let d=Math.max(n+r,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,go(e,n,a-r/2,d-n,r,r/2),e.fillStyle=t.accent,e.fill(),e.restore())}function gr(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var ya=32,Vt=.6,fi=.5,mi={w:245*Vt,h:120*Vt},Ea={w:132*Vt,h:68*Vt},pi=22,gi={...Ht,refraction:Ht.refraction*Vt,restRefraction:Ht.restRefraction*Vt,bevelWidth:Ht.bevelWidth*Vt,cornerRadius:Ht.cornerRadius*Vt,blurEdge:Ht.blurEdge*Vt,frostBlur:Ht.frostBlur*Vt,shadowSoftness:Ht.shadowSoftness*Vt,shadowOffset:Ht.shadowOffset*Vt},bo=Ea.w/2,$t={x:80,top:80,bottom:220},Ma={stretch:3,smoothing:30},bi="input.bt-range:not(.bt-range-v)",Un=new Map,_o=null,xo=!1,xi=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function br(e,t,n){let a=getComputedStyle(e).getPropertyValue(t).trim();if(!a)return n;let i=document.createElement("span");i.style.cssText=`display:none;color:${n}`,i.style.color=a,(e.parentElement??document.body).appendChild(i);let r=getComputedStyle(i).color;return i.remove(),r||n}function wi(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(a=>Math.round(Number(a)).toString(16).padStart(2,"0")).join("")}function vi(e){if(Un.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let a={areaW:0,unit:1},i=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,r=()=>{a.unit=i()/ya,a.areaW=e.offsetWidth;let $=a.unit;n.style.left=`${e.offsetLeft-$t.x*$}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-$t.top*$}px`,n.style.width=`${a.areaW+$t.x*2*$}px`,n.style.height=`${($t.top+$t.bottom)*$}px`};r();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),d=()=>{let{min:$,max:P}=u();return P>$?an((Number(e.value)-$)/(P-$)):0},b={value:{x:d(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,h=null,w=!1,p=()=>Math.max(a.areaW/a.unit,1),E=()=>{let $=po(b.press.x,Ea,mi,1,gi),P=an(b.press.x),f=p();return{lens:$,x:bo+b.value.x*(f-2*bo)-pi*P*0}},R=($,P)=>{if($!==e.value){let f=xi();f?f.call(e,$):e.value=$,e.dispatchEvent(new Event("input",{bubbles:!0}))}P==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},O=$=>{let{min:P,max:f,step:x}=u(),D=P+an($)*(f-P),N=Math.min(f,Math.max(P,Math.round((D-P)/x)*x+P));R(String(Number(N.toFixed(6))),"input")},k=$=>$.clientX-e.getBoundingClientRect().left,A=$=>{if($.button!==0||c)return;e.setPointerCapture($.pointerId),e.focus({preventScroll:!0}),b.pressed=!0;let P=k($),{lens:f,x}=E(),D=d();Math.abs(P/a.unit-x)>f.hx+8&&(D=an((P/a.unit-bo)/Math.max(1,p()-2*bo)),O(D)),c={id:$.pointerId,startX:P,startFraction:D,before:e.value,moved:!1},h?.invalidate(),$.preventDefault()},M=$=>{if(!c||$.pointerId!==c.id)return;let P=k($)-c.startX;Math.abs(P)>3&&(c.moved=!0),O(c.startFraction+P/Math.max(1,a.areaW-2*bo*a.unit))},V=$=>{if(c&&$.pointerId!==c.id)return;c&&$.type==="pointercancel"&&!c.moved&&R(c.before,"input");let P=c;c=null,b.pressed=!1,P&&R(e.value,"change"),h?.invalidate()},ue=()=>h?.invalidate();e.addEventListener("pointerdown",A),e.addEventListener("pointermove",M),e.addEventListener("pointerup",V),e.addEventListener("pointercancel",V),e.addEventListener("input",ue);let T=()=>{r(),h?.invalidate()};document.addEventListener("visibilitychange",T),window.addEventListener("pageshow",T),window.addEventListener("pointerup",T,!0),window.addEventListener("pointercancel",T,!0),e.style.touchAction="pan-y";let ae=new ResizeObserver(()=>{r(),h?.invalidate()});ae.observe(e),ae.observe(t);let U=new MutationObserver(()=>h?.invalidate());U.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]});let _=()=>{w=!0,h?.dispose(),h=null,ae.disconnect(),U.disconnect(),document.removeEventListener("visibilitychange",T),window.removeEventListener("pageshow",T),window.removeEventListener("pointerup",T,!0),window.removeEventListener("pointercancel",T,!0),e.style.touchAction="",e.removeEventListener("pointerdown",A),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",V),e.removeEventListener("pointercancel",V),e.removeEventListener("input",ue),e.removeAttribute("data-gs"),n.remove(),Un.delete(e)};Un.set(e,{dispose:_}),Promise.resolve(Wo()).then($=>$.createView(n,()=>{let P=a.unit;return{width:a.areaW+$t.x*2*P,height:($t.top+$t.bottom)*P,unit:P,cursorLight:!0,step(f,x){let D=d(),N=b.pressed?1:0;if(x)return b.value={x:D,v:0},b.press={x:N,v:0},b.stretch=0,!1;let X=mn(b.value,D,Ma.smoothing,1,f),te=b.value.v*p(),Q=Math.max(-.04,Math.min(.04,te*3e-5*Ma.stretch));b.stretch+=(Q-b.stretch)*Math.min(1,f*18);let ge=mn(b.press,N,Tn.omega,Tn.zeta,f);return X||ge||Math.abs(b.stretch)>1e-4},draw(f,x,D){let N=br(e,"--rng-track",D.track),X=br(e,"--rng-fill",D.accent);n.style.setProperty("--glass-surface",wi(br(e,"--bg",D.surface),D.surface)),Uo(f,{x:$t.x*P,y:$t.top*P,length:a.areaW,height:ya*fi*P,fillEnd:($t.x+E().x)*P,track:N,accent:X});let{lens:te,x:Q}=E();return{...te,x:$t.x+Q,y:$t.top,stretchX:1+Math.abs(b.stretch),stretchY:1-Math.abs(b.stretch)*.45,shiftX:b.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then($=>{if(w){$.dispose();return}h=$,e.setAttribute("data-gs","")}).catch(()=>_())}var xr=()=>{for(let[e]of Un)e.isConnected||Un.get(e)?.dispose();xo&&document.querySelectorAll(bi).forEach(e=>{e.closest('[data-ui="liquid"]')&&vi(e)})};function Sa(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===xo){xo&&xr();return}xo=t,xo?(_o=new MutationObserver(()=>xr()),_o.observe(document.body,{childList:!0,subtree:!0}),xr()):(_o?.disconnect(),_o=null,[...Un.values()].forEach(n=>n.dispose()))}var yi='input[type="checkbox"]',Xn=new Map,Xo=null,wo=!1,zt={w:137,h:60},Pn={w:81,h:51},Ta=(zt.h-Pn.h)/2,Mi={x:60,top:50,bottom:130},wr={speed:.11,window:80},vr=1.55,Ei=26,Si=.3,Tt=100,Ti={x:40,top:40,bottom:120},_n=1.2,Li=.55,qo=1.18;function La(e,t,n){let a=document.createElement("span");a.style.cssText=`display:none;color:${n}`,a.style.color=t,(e.parentElement??document.body).appendChild(a);let i=getComputedStyle(a).color;return a.remove(),i||n}var Ri=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(a=>Math.round(Number(a)).toString(16).padStart(2,"0")).join("")};function ki(e){if(Xn.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",a=document.createElement("canvas");a.setAttribute("aria-hidden","true"),a.className="bt-glass-canvas",a.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(a);let i={unit:1,w:0,h:0},r=n?Mi:Ti,u=()=>{let U=e.offsetHeight||(n?28:22);i.h=U,i.unit=n?U/zt.h:U/Tt,i.w=n?zt.w*i.unit:U;let _=i.unit,$=n?{w:zt.w,h:zt.h}:{w:Tt,h:Tt};a.style.left=`${e.offsetLeft-r.x*_}px`,a.style.top=`${e.offsetTop-r.top*_}px`,a.style.width=`${($.w+r.x*2)*_}px`,a.style.height=`${($.h+r.top+r.bottom)*_}px`};u();let d={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},b=null,c=null,h=!1,w=zt.w-Pn.w-Ta*2,p=U=>U.clientX-e.getBoundingClientRect().left,E=U=>{e.checked!==U&&e.click()},R=U=>{U.button!==0||e.disabled||(d.pressed=!0,c?.invalidate(),!(!n||b)&&(e.setPointerCapture(U.pointerId),b={id:U.pointerId,startX:p(U),startPos:e.checked?1:0,moved:!1,trail:[{x:p(U),t:U.timeStamp}]},U.preventDefault()))},O=U=>{let _=b;if(!_||U.pointerId!==_.id)return;for(_.trail.push({x:p(U),t:U.timeStamp});_.trail.length>2&&U.timeStamp-_.trail[0].t>wr.window;)_.trail.shift();let $=p(U)-_.startX;!_.moved&&Math.abs($)<3||(_.moved=!0,d.dragPos=an(_.startPos+$/(w*i.unit)),c?.invalidate())},k=U=>{d.pressed=!1;let _=b;if(!(_&&U.pointerId!==_.id)){if(b=null,_){if(U.type==="pointercancel")d.dragPos=null;else{let $=_.trail[0],P=U.timeStamp-$.t,f=P>0&&P<=wr.window*2?(p(U)-$.x)/P:0,x=_.moved?Math.abs(f)>=wr.speed?f>0:(d.dragPos??0)>.5:!e.checked;d.dragPos=null,E(x)}U.preventDefault()}c?.invalidate()}},A=U=>{n&&U.isTrusted&&U.detail>0&&U.preventDefault()},M=()=>c?.invalidate(),V=()=>{d.hover=!0,c?.invalidate()},ue=()=>{d.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",V),e.addEventListener("pointerleave",ue),e.addEventListener("pointerdown",R),e.addEventListener("pointermove",O),e.addEventListener("pointerup",k),e.addEventListener("pointercancel",k),e.addEventListener("pointerleave",k),e.addEventListener("change",M),e.addEventListener("click",A);let T=new ResizeObserver(()=>{u(),c?.invalidate()});T.observe(e),T.observe(t);let ae=()=>{h=!0,c?.dispose(),c=null,T.disconnect();for(let[U,_]of[["pointerdown",R],["pointermove",O],["pointerup",k],["pointercancel",k],["pointerleave",k],["change",M],["click",A]])e.removeEventListener(U,_);e.removeEventListener("pointerenter",V),e.removeEventListener("pointerleave",ue),e.removeAttribute("data-gc"),a.remove(),Xn.delete(e)};Xn.set(e,{dispose:ae}),Promise.resolve(Wo()).then(U=>U.createView(a,()=>{let _=i.unit,$=n?{w:zt.w,h:zt.h}:{w:Tt,h:Tt};return{width:($.w+r.x*2)*_,height:($.h+r.top+r.bottom)*_,unit:_,cursorLight:!0,step(P,f){if(n){let X=d.dragPos??(e.checked?1:0);if(f)return d.pos={x:X,v:0},d.press={x:d.pressed?1:0,v:0},!1;let te=d.dragPos===null&&Math.abs(d.pos.x-X)>.08,Q=d.dragPos!==null?mn(d.pos,X,40,1,P):mn(d.pos,X,15,1-Si,P),ge=mn(d.press,d.pressed||te?1:d.hover?.32:0,Tn.omega,Tn.zeta,P);return Q||ge}let x=e.checked?1:0;if(f)return d.fill={x,v:0},d.press={x:d.pressed?1:0,v:0},!1;let D=mn(d.fill,x,18,1,P),N=mn(d.press,d.pressed?1:d.hover?.32:0,Tn.omega,Tn.zeta,P);return D||N},draw(P,f,x){let D=La(e,"hsl(var(--accent))",x.accent);if(a.style.setProperty("--glass-surface",Ri(La(e,"hsl(var(--bg))",x.surface),x.surface)),n){Uo(P,{x:r.x*_,y:(r.top+zt.h/2)*_,length:zt.w*_,height:zt.h*_,fillEnd:(r.x+zt.w)*_,track:x.track,accent:D,fillOpacity:an(d.pos.x)});let Te=Pn.h*vr/120,Se={...gr(Ht,Te),refraction:Ei,cornerRadius:999};return{...po(d.press.x,Pn,{w:Pn.w*vr,h:Pn.h*vr},1,Se),x:r.x+Ta+Pn.w/2+d.pos.x*w,y:r.top+zt.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let N=Tt*_,X=r.x*_,te=r.top*_,Q=e.closest('[data-shape="circle"]')?Tt/2:30,ge=Q/Tt*N;go(P,X,te,N,N,ge),P.fillStyle=x.well,P.fill();let j=an(d.fill.x);if(j>0){if(P.save(),P.globalAlpha=j,go(P,X,te,N,N,ge),P.fillStyle=D,P.fill(),j>.02){let Te=X+N/2,Se=te+N/2,se=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Re,Le])=>[Te+Re*N,Se+Le*N]),we=Math.hypot(se[1][0]-se[0][0],se[1][1]-se[0][1]),ve=Math.hypot(se[2][0]-se[1][0],se[2][1]-se[1][1]);P.strokeStyle="#ffffff",P.lineWidth=N*.13,P.lineCap="round",P.lineJoin="round",P.setLineDash([we+ve,we+ve]),P.lineDashOffset=(we+ve)*(1-j),P.beginPath(),P.moveTo(se[0][0],se[0][1]),P.lineTo(se[1][0],se[1][1]),P.lineTo(se[2][0],se[2][1]),P.stroke()}P.restore()}let Y=gr(Ht,Tt*_n*qo/120),be={...Y,restRefraction:Y.refraction*Li,cornerRadius:Q*_n*qo},Me=po(d.press.x,{w:Tt*_n,h:Tt*_n},{w:Tt*_n*qo,h:Tt*_n*qo},0,be);return Me.radius=Q*(Me.hy/(Tt/2)),{...Me,x:r.x+Tt/2,y:r.top+Tt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then(U=>{if(h){U.dispose();return}c=U,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>ae())}var yr=()=>{for(let[e]of Xn)e.isConnected||Xn.get(e)?.dispose();wo&&document.querySelectorAll(yi).forEach(e=>{e.closest('[data-ui="liquid"]')&&ki(e)})};function Ra(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===wo){wo&&yr();return}wo=t,wo?(Xo=new MutationObserver(()=>yr()),Xo.observe(document.body,{childList:!0,subtree:!0}),yr()):(Xo?.disconnect(),Xo=null,[...Xn.values()].forEach(n=>n.dispose()))}var vo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},ka=1.08,Ca=1.04,Aa=6,rt={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},yo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function Mr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Ci=".btn",en=new Map,Yo=!1,qn=0,Vo=0,Ai=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Fa=e=>{let t=en.get(e);return t||en.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},Ko=e=>e instanceof Element?e.closest(Ci):null,Ba=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),Er=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function Pi(e,t){let n=e.el,a=Math.max(n.offsetWidth,1),i=Math.max(n.offsetHeight,1),r=Math.max(a,i),u=1+2*Aa/a,d=e.down||!!e.by,b=d?Math.min(ka,u):e.hover?Math.min(1+(Ca-1)*.5,u):1,c=rn(e.press,d?1:0,vo.press,t);c=rn(e.gx,e.hover?1:0,vo.hoverX,t)||c,c=rn(e.gy,e.hover?1:0,vo.hoverY,t)||c,c=rn(e.scale,b,vo.press,t)||c;let h=r<=rt.smallUntil,w=e.hover&&!e.down?e.lean.x*.25:0,p=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let f=e.by,x=Er(e),D=h?f.nx-f.x-(x.x-f.cx):f.nx-yo(f.nx,x.x-a/2,x.x+a/2),N=h?f.ny-f.y-(x.y-f.cy):f.ny-yo(f.ny,x.y-i/2,x.y+i/2),X=h?rt.smallReach+rt.smallReachPerPx*r:Math.min(rt.reachMax,rt.reach+rt.reachPerPx*r);w=Mr(D,X,rt.resistance),p=Mr(N,X,rt.resistance),t>0&&(e.dx+=((x.x-f.lx)/t-e.dx)*Math.min(1,t*rt.driftIn),e.dy+=((x.y-f.ly)/t-e.dy)*Math.min(1,t*rt.driftIn)),f.lx=x.x,f.ly=x.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*rt.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*rt.driftOut);let E=e.by?{omega:2*Math.PI/(rt.follow+rt.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/rt.release,zeta:1-rt.releaseBounce};c=rn(e.px,w,E,t)||c,c=rn(e.py,p,E,t)||c;let R=h?rt.smallStretchMax:rt.stretchMax,O=Math.hypot(e.px.x,e.py.x),k=Math.hypot(e.px.v,e.py.v),A=Math.hypot(e.dx,e.dy),M=Math.min(R,rt.stretch*O/r+rt.stretchPerSpeed*k+rt.stretchPerDrift*A),V=O>.2?Math.atan2(e.py.x,e.px.x):k>1?Math.atan2(e.py.v,e.px.v):A>1?Math.atan2(e.dy,e.dx):0,ue=1+M,T=1/Math.sqrt(1+M),U=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",_=e.scale.x,$=Math.abs(_-1)<1e-4?"":_.toFixed(4),P=M<1e-4?"":`rotate(${V.toFixed(4)}rad) scale(${ue.toFixed(5)}, ${T.toFixed(5)}) rotate(${(-V).toFixed(4)}rad)`;return P!==e.turned&&(n.style.transform=e.turned=P),U!==e.moved&&(n.style.translate=e.moved=U),$!==e.scaled&&(n.style.scale=e.scaled=$),c||!!e.by||e.dx!==0||e.dy!==0}function Oa(e){qn=0;let t=Math.min(.05,Vo?(e-Vo)/1e3:1/60);Vo=e;let n=!1;for(let[a,i]of en){if(!a.isConnected){en.delete(a);continue}Pi(i,t)?n=!0:!i.hover&&!i.down&&en.delete(a)}n&&Yo?qn=requestAnimationFrame(Oa):Vo=0}var Vn=()=>{!qn&&Yo&&(qn=requestAnimationFrame(Oa))},Fi=e=>{if(e.pointerType==="touch")return;let t=Ko(e.target);if(t&&!Ba(t)){let n=Fa(t);n.hover||(n.hover=!0,Vn())}},Bi=e=>{let t=Ko(e.target);if(t&&en.has(t)&&!t.contains(e.relatedTarget)){{let n=en.get(t);n.hover=!1,n.lean.x=n.lean.y=0}Vn()}},Oi=e=>{if(e.button!==0||Ai())return;let t=Ko(e.target);if(!t||Ba(t))return;let n=Fa(t);if(n.down=!0,!n.moved){let i=getComputedStyle(t).translate;n.own=!i||i==="none"?null:i.split(" ")}let a=Er(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:a.x,cy:a.y,lx:a.x,ly:a.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,Vn()},Di=e=>{for(let t of en.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,Vn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=Er(t),a=t.el.offsetWidth||1,i=t.el.offsetHeight||1,r=Math.min(7,Math.max(a,i)*.1+2);t.lean.x=yo((e.clientX-n.x)/(a/2)*r,-r,r),t.lean.y=yo((e.clientY-n.y)/(i/2)*r,-r,r),Vn()}},Pa=e=>{for(let t of en.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,Vn())},Hi=e=>{Ko(e.target)&&e.preventDefault()};function Da(e){if(typeof window>"u"||e===Yo)return;Yo=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",Hi,!0),document[t]("pointerover",Fi,!0),document[t]("pointerout",Bi,!0),window[t]("pointerdown",Oi,{capture:!0,passive:!0}),window[t]("pointermove",Di,{capture:!0,passive:!0}),window[t]("pointerup",Pa,!0),window[t]("pointercancel",Pa,!0),!e){cancelAnimationFrame(qn),qn=0;for(let n of en.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";en.clear()}}var Ni=["TopLeft","TopRight","BottomRight","BottomLeft"];function Gi(e,t,n){let a=e.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===e.borderTopRightRadius&&a===e.borderBottomRightRadius&&a===e.borderBottomLeftRadius?Math.min(parseFloat(a)||0,t/2,n/2):Ni.map(i=>{let[r="0",u=r]=e[`border${i}Radius`].split(" ");return{x:Math.max(0,Fn(r,t)),y:Math.max(0,Fn(u,n))}})}var _a=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),Ii=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),Mo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function gn(e,t){let n=[],a=0,i=0;for(let r=0;r<e.length;r++){let u=e[r];u==="("?a++:u===")"?a--:u===t&&a===0&&(n.push(e.slice(i,r)),i=r+1)}return n.push(e.slice(i)),n.map(r=>r.trim()).filter(Boolean)}var Fn=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Yn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Fn(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Rr(e,t,n){let[a,i,r,u]=gn(e," ");return u?[a==="right"?t-Yn(i,t):Yn(i,t),r==="bottom"?n-Yn(u,n):Yn(u,n)]:((a==="top"||a==="bottom"||i==="left"||i==="right")&&([a,i]=[i,a]),[Yn(a,t),Yn(i,n)])}var Ha=new WeakMap;function jn(e,t=""){let n=Ha.get(e);if(n&&n.key===t)return n.ok;let a=!1;try{let i=document.createElement("canvas");i.width=i.height=1;let r=i.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(e,0,0,1,1),r.getImageData(0,0,1,1),a=!0)}catch{}return Ha.set(e,{key:t,ok:a}),a}var Sr=new WeakMap;function kr(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Sr.get(e);if(!n){let a=n=new Set;Sr.set(e,a),e.addEventListener("load",()=>{Sr.delete(e),a.forEach(i=>i())},{once:!0})}return n.add(t),!1}var $i=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},jo=new Map;function Xa(e){let t=jo.get(e);return t||(jo.size>200&&jo.clear(),t=new Image,$i(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,jo.set(e,t)),t}function Na(e,t,n,a,i,r,u){let d=u.objectFit,b=i.w,c=i.h;if(d!=="fill"){let E=Math.min(i.w/n,i.h/a),R=d==="cover"?Math.max(i.w/n,i.h/a):d==="none"?1:d==="scale-down"?Math.min(1,E):E;b=n*R,c=a*R}let[h,w]=Rr(u.objectPosition,i.w-b,i.h-c),p=_a(r)||b>i.w+.5||c>i.h+.5;p&&(e.save(),e.beginPath(),e.roundRect(i.x,i.y,i.w,i.h,r),e.clip()),e.drawImage(t,i.x+h,i.y+w,b,c),p&&e.restore()}var Ga=new WeakMap,Ia=!1;function zi(e,t,n,a,i,r){if(Ia)return;let u=`${n}|${r}|${Math.round(a.w)}x${Math.round(a.h)}`,d=Ga.get(t);if(!d||d.key!==u){let b=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],h=[b,...b.querySelectorAll("*")];c.forEach((p,E)=>{let R=getComputedStyle(p),O=h[E];O.removeAttribute("class"),O.style.fill=R.fill,O.style.stroke=R.stroke,O.style.animation="none"}),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),b.setAttribute("width",String(a.w)),b.setAttribute("height",String(a.h)),b.style.color=n;let w=new Image;w.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(b))}`,d={key:u,image:w},Ga.set(t,d)}kr(d.image,i)&&(jn(d.image)?e.drawImage(d.image,a.x,a.y,a.w,a.h):Ia=!0)}function $a(e,t){let n=[];for(let a of e){let i=gn(a," "),r=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)r.unshift(i.pop());if(!i.length)continue;let u=i.join(" ").replace(/currentcolor/gi,t);r.length||n.push({color:u,at:null,px:!1});for(let d of r)n.push({color:u,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function qa(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!a)return null;let i=!!a[1],r=gn(a[3],","),u=r[0]??"",d=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),b=d===""&&u!=="";if(a[2]==="linear"){let R=Math.PI,O="",k=b;if(/^to\s/.test(d)){let M=/top/.test(d)?"t":/bottom/.test(d)?"b":"",V=/left/.test(d)?"l":/right/.test(d)?"r":"";M&&V?O=M+V:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||V]??Math.PI,k=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let M=parseFloat(d);R=d.endsWith("turn")?M*Math.PI*2:d.endsWith("grad")?M*Math.PI/200:d.endsWith("rad")?M:M*Math.PI/180,k=!0}let A=$a(k?r.slice(1):r,t);return A&&{kind:"linear",repeating:i,stops:A,angle:R,corner:O}}let c=b||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[h="",w="center"]=c?d.split(/\s*\bat\s+/):[],p=h.match(/-?[\d.]+(px|%)/g)??[],E=$a(c?r.slice(1):r,t);return E&&{kind:"radial",repeating:i,stops:E,circle:/circle/.test(h)||p.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:p,at:w}}var Jo=new Map;function Wi(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,a=Jo.get(n);return a||(Jo.size>300&&Jo.clear(),a=gn(t,",").map(i=>qa(i,e.color)),Jo.set(n,a)),a}function za(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Wa(e,t,n,a=1){let i=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let w=h;for(;i[w]===null;)w++;let p=i[h-1],E=Math.max(i[w],p);for(let R=h;R<w;R++)i[R]=p+(E-p)*(R-h+1)/(w-h+1)}i[h]=Math.max(i[h],i[h-1])}let r=[];e.forEach((h,w)=>{let p=i[w],E=e[w-1],R=e[w+1],O=!Mo(h.color),k=O&&!!E&&Mo(E.color),A=O&&!!R&&Mo(R.color);k&&r.push([p,za(E.color)]),A&&r.push([p,za(R.color)]),!k&&!A&&r.push([p,h.color])});let u=r[0][0],d=r[r.length-1][0],b=d-u;if(n&&b>1e-4){let h=Math.floor(-u/b),w=Math.ceil((a-u)/b)-h;if(w>200)return null;let p=r;r=[];for(let E=h;E<h+w;E++)for(let[R,O]of p)r.push([R+E*b,O]);u+=h*b,d=u+w*b}let c=Math.max(d-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:r.map(([h,w])=>[Math.min(1,Math.max(0,(h-u)/c)),w])}}function Va(e,t,n,a){if(t.kind==="linear"){let R=t.angle;if(t.corner){let ae=Math.atan2(a,n);R={tr:ae,br:Math.PI-ae,bl:Math.PI+ae,tl:-ae}[t.corner]??ae}let O=Math.sin(R),k=Math.cos(R),A=Math.abs(n*O)+Math.abs(a*k),M=Wa(t.stops,A,t.repeating);if(!M)return;let V=ae=>n/2+O*A*(ae-.5),ue=ae=>a/2-k*A*(ae-.5),T=e.createLinearGradient(V(M.from),ue(M.from),V(M.to),ue(M.to));for(let[ae,U]of M.stops)T.addColorStop(ae,U);e.fillStyle=T,e.fillRect(0,0,n,a);return}let[i,r]=Rr(t.at,n,a),u=[Math.abs(i),Math.abs(n-i)],d=[Math.abs(r),Math.abs(a-r)],b=t.extent.startsWith("closest")?Math.min:Math.max,c=b(...u),h=b(...d);if(t.size.length?(c=Fn(t.size[0],n),h=t.size[1]?Fn(t.size[1],a):c):t.circle?c=h=t.extent.endsWith("corner")?Math.hypot(c,h):b(c,h):t.extent.endsWith("corner")&&(c*=Math.SQRT2,h*=Math.SQRT2),c<.01||h<.01)return;let w=Wa(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...d)/h));if(!w)return;let p=Math.max(0,c*w.from),E=e.createRadialGradient(0,0,p,0,0,Math.max(c*w.to,p+.001));for(let[R,O]of w.stops)E.addColorStop(R,O);e.save(),e.translate(i,r),e.scale(1,h/c),e.fillStyle=E,e.fillRect(-i,-r*c/h,n,a*c/h),e.restore()}function Ui(e,t,n,a,i){let r=Wi(t),u=gn(t.backgroundSize,","),d=gn(t.backgroundPosition,","),b=gn(t.backgroundRepeat,",");for(let c=r.length-1;c>=0;c--){let h=r[c];if(!h)continue;let w=null,p=n.w,E=n.h;if(h.kind==="url"){if(w=Xa(h.src),!kr(w,i)||!jn(w))continue;p=w.naturalWidth,E=w.naturalHeight}let R=u[c%u.length]??"auto";if(R==="cover"||R==="contain"){let x=(R==="cover"?Math.max:Math.min)(n.w/p,n.h/E);p*=x,E*=x}else{let[x="auto",D="auto"]=gn(R," "),N=p/E;x!=="auto"&&(p=Fn(x,n.w)),D!=="auto"&&(E=Fn(D,n.h)),w&&x!=="auto"&&D==="auto"&&(E=p/N),w&&x==="auto"&&D!=="auto"&&(p=E*N)}if(!(p>=.5&&E>=.5))continue;let[O,k]=Rr(d[c%d.length]??"0% 0%",n.w-p,n.h-E),A=b[c%b.length]??"repeat",[M,V=M]=A.split(" "),ue=A!=="repeat-y"&&M!=="no-repeat",T=A!=="repeat-x"&&V!=="no-repeat",ae=n.x+O,U=n.y+k,_=ue?Math.floor((a.x-ae)/p):0,$=ue?Math.floor((a.x+a.w-ae-.01)/p):0,P=T?Math.floor((a.y-U)/E):0,f=T?Math.floor((a.y+a.h-U-.01)/E):0;if(!(($-_+1)*(f-P+1)>400))try{for(let x=P;x<=f;x++)for(let D=_;D<=$;D++)e.save(),e.translate(ae+D*p,U+x*E),w?e.drawImage(w,0,0,p,E):Va(e,h,p,E),e.restore()}catch{e.restore()}}}function _i(e,t,n,a,i,r,u,d){let b=t.textContent??"",c=b.replace(/\s+/g," ").trim();if(!c)return;d.selectNodeContents(t);let h=[...d.getClientRects()].filter(V=>V.width>.5);if(!h.some(u))return;let w=n.textTransform;w==="uppercase"?c=c.toLocaleUpperCase(r):w==="lowercase"?c=c.toLocaleLowerCase(r):w==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(V,ue,T)=>ue+T.toUpperCase()));let p=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=p?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let E=e.measureText("Hg\u0130\u015F"),R=E.fontBoundingBoxAscent,O=E.fontBoundingBoxDescent,k=e.measureText(" ").width,A=c.split(" "),M=0;h.forEach((V,ue)=>{let T="";if(ue===h.length-1)T=A.slice(M).join(" ");else for(;M<A.length;){let _=T?`${T} ${A[M]}`:A[M];if(T&&e.measureText(_).width>V.width+1)break;T=_,M++}if(!T||!u(V))return;let ae=ue===0&&!p&&/^\s/.test(b)&&V.width-e.measureText(T).width>k*.5?k:0,U=V.top-i+(V.height-(R+O))/2+R;e.fillText(T,V.left-a+ae,U)})}var pn;function Xi(e,t,n,a){let i=e.getTransform(),r=i.a,u=i.d,d=Math.max(0,Math.floor(t.x*r+i.e)),b=Math.max(0,Math.floor(t.y*u+i.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*r+i.e))-d,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+i.f))-b;if(c<1||h<1)return;let w=Math.ceil(a*r*3);pn??=document.createElement("canvas"),pn.width=c+2*w,pn.height=h+2*w;let p=pn.getContext("2d");p&&(p.imageSmoothingEnabled=!1,p.drawImage(e.canvas,d,b,c,h,w,w,c,h),p.drawImage(pn,w,w,1,h,0,w,w,h),p.drawImage(pn,w+c-1,w,1,h,w+c,w,w,h),p.drawImage(pn,0,w,c+2*w,1,0,0,c+2*w,w),p.drawImage(pn,0,w+h-1,c+2*w,1,0,w+h,c+2*w,w),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(d,b,c,h),e.filter=`blur(${a*r}px)`,e.drawImage(pn,d-w,b-w),e.restore())}function qi(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||gn(n,",").length!==1)return null;let a=e.maskSize||"auto",i=e.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,h,w,p)=>`${u*Number(h)/100+(w==="-"?-1:1)*Number(p)}px`);if(d.includes("calc("))return null;let b=qa(d,e.color);return b&&b.kind!=="url"?b:null}var Vi=[],Tr=0;function Yi(e,t,n,a){let i=e.getTransform(),r=Math.max(0,Math.floor(t.x*i.a+i.e)),u=Math.max(0,Math.floor(t.y*i.d+i.f)),d=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*i.a+i.e))-r,b=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i.d+i.f))-u;if(d<1||b<1)return;let c=Vi[Tr]??=[document.createElement("canvas"),document.createElement("canvas")],h=c.map(E=>(E.width=d,E.height=b,E.getContext("2d"))),[w,p]=h;if(!w||!p)return void a();w.drawImage(e.canvas,r,u,d,b,0,0,d,b),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),Tr++;try{a()}finally{Tr--,e.restore()}p.drawImage(e.canvas,r,u,d,b,0,0,d,b);try{for(let[E,R]of[[w,"destination-out"],[p,"destination-in"]])E.globalCompositeOperation=R,E.setTransform(i.a,0,0,i.d,i.e-r+t.x*i.a,i.f-u+t.y*i.d),Va(E,n,t.w,t.h),E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(r,u,d,b),e.drawImage(c[0],r,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],r,u),e.restore()}function Ki(e,t){let n=e.position!=="static",a=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return a?[a<0?0:3,a]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function ji(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let O=new Path2D;return O.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),O}let a=/^inset\((.*)\)$/s.exec(e);if(!a)return null;let[i,r=""]=a[1].split(/\s+round\s+/),u=(O,k)=>O.endsWith("%")?parseFloat(O)/100*k:parseFloat(O)||0,d=i.trim().split(/\s+/),b=u(d[0],t.h),c=u(d[1]??d[0],t.w),h=u(d[2]??d[0],t.h),w=u(d[3]??d[1]??d[0],t.w),p=Math.max(0,t.w-w-c),E=Math.max(0,t.h-b-h),R=new Path2D;return R.roundRect(t.x+w,t.y+b,p,E,Math.min(r?u(r.trim().split(/\s+/)[0],Math.min(p,E)):0,p/2,E/2)),R}var Ji=["Top","Right","Bottom","Left"],Kn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Ua=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Lr;function Qi(e){if(Lr?.of===e)return Lr.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Lr={of:e,is:t},t}function Cr(e,t,n){let{origin:a,region:i,pinnedIn:r,skip:u,onStale:d,cacheKey:b=document.documentElement.className,found:c}=n,h=a.left,w=a.top,p=[],E=M=>!i||M.right>i.left&&M.left<i.right&&M.bottom>i.top&&M.top<i.bottom,R=Qi(document.documentElement.lang),O=document.createRange(),k=(M,V,ue=!1,T=getComputedStyle(M),ae)=>{if(u?.(M)||T.display==="none"||T.visibility==="hidden")return;let U=V*Number(T.opacity);if(U<.01)return;if(!ue&&M!==t&&(T.position==="fixed"||T.position==="sticky")){p.push({element:M,opacity:V}),c?.pinned.push(M);return}let _=()=>{let x=/flex|grid/.test(T.display),D=[];if(T.contentVisibility==="hidden")return;let N=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let X of M.childNodes){if(N!==void 0&&X!==N)continue;if(!(X instanceof Element)){D.push({node:X,childStyle:null,layer:1,z:0});continue}let te=getComputedStyle(X),Q;if(te.position!=="fixed"&&te.position!=="sticky"&&te.display!=="contents"&&(Q=X.getBoundingClientRect(),Ua(Q)||!E(Q)))continue;let[ge,j]=Ki(te,x);D.push({node:X,childStyle:te,layer:ge,z:j,rect:Q})}D.sort((X,te)=>X.layer-te.layer||X.z-te.z);for(let{node:X,childStyle:te,rect:Q}of D)te?k(X,U,!1,te,Q):X.nodeType===Node.TEXT_NODE&&(e.globalAlpha=U,_i(e,X,T,h,w,R,E,O))};if(T.display==="contents"){_();return}let $=ae??M.getBoundingClientRect();if(Ua($)||!E($))return;if(c){if(ue)c.touched=!0;else if(!c.loose){let x=M.style;c.loose=T.animationName!=="none"||T.backgroundImage!=="none"&&T.backgroundAttachment.includes("fixed")||!!x&&!!(x.transform||x.translate||x.rotate||x.scale)}}let P={x:$.left-h,y:$.top-w,w:$.width,h:$.height},f=ji(T.clipPath,P);f&&(e.save(),e.clip(f));try{let x=qi(T,P);x?Yi(e,P,x,()=>A(M,T,$,P,U,_)):A(M,T,$,P,U,_)}finally{f&&e.restore()}},A=(M,V,ue,T,ae,U)=>{let _=Gi(V,ue.width,ue.height),$=/blur\(([\d.]+)px\)/.exec(V.backdropFilter);$&&Xi(e,T,_,Number($[1])),e.globalAlpha=ae;let P=V.backgroundClip!=="text";if(P&&Mo(V.backgroundColor)&&(e.beginPath(),e.roundRect(T.x,T.y,T.w,T.h,_),e.fillStyle=V.backgroundColor,e.fill()),P&&V.backgroundImage!=="none"){let x={...T};i&&(x.x=Math.max(T.x,i.left-h),x.y=Math.max(T.y,i.top-w),x.w=Math.min(T.x+T.w,i.right-h)-x.x,x.h=Math.min(T.y+T.h,i.bottom-w)-x.y);let D=V.backgroundAttachment.includes("fixed")?{x:-h,y:-w,w:innerWidth,h:innerHeight}:T;e.save(),e.beginPath(),e.roundRect(T.x,T.y,T.w,T.h,_),e.clip(),Ui(e,V,D,x,d),e.restore()}if(V.borderWidth!=="0px"){let x=Ji.map(Y=>({width:parseFloat(V[`border${Y}Width`])||0,line:V[`border${Y}Style`],color:V[`border${Y}Color`]})),[D,N,X,te]=x.map(Y=>Y.width),Q=x.every(Y=>Y.width===D&&Y.line===x[0].line&&Y.color===x[0].color),ge=[[T.x,T.y],[T.x+T.w,T.y],[T.x+T.w,T.y+T.h],[T.x,T.y+T.h]],j=[[T.x+te,T.y+D],[T.x+T.w-N,T.y+D],[T.x+T.w-N,T.y+T.h-X],[T.x+te,T.y+T.h-X]];x.forEach(({width:Y,line:be,color:Me},Te)=>{if(!(!(Y>0)||be==="none"||!Mo(Me)||Q&&Te>0)){if(e.save(),e.beginPath(),Q)e.roundRect(T.x+Y/2,T.y+Y/2,T.w-Y,T.h-Y,Ii(_,Y/2));else{let[Se,se,we,ve]=[ge[Te],ge[(Te+1)%4],j[(Te+1)%4],j[Te]];_a(_)&&(e.roundRect(T.x,T.y,T.w,T.h,_),e.clip(),e.beginPath());for(let[ct,ut]of[Kn(Se,ve),Kn(se,we),Kn(we,se),Kn(ve,Se)])e.lineTo(ct,ut);e.clip(),e.beginPath();let Re=[(Se[0]+ve[0])/2,(Se[1]+ve[1])/2],Le=[(se[0]+we[0])/2,(se[1]+we[1])/2];e.moveTo(...Kn(Re,Le)),e.lineTo(...Kn(Le,Re))}e.lineWidth=Y,e.strokeStyle=Me,e.setLineDash(be==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(M instanceof SVGSVGElement){zi(e,M,V.color,T,d,b);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&jn(M)&&e.drawImage(M,T.x,T.y,T.w,T.h);return}if(M instanceof HTMLImageElement){let x=M.currentSrc||M.src;if(!x)return;let D=M.complete&&M.naturalWidth&&jn(M,x)?M:Xa(x);kr(D,d)&&jn(D,x)&&Na(e,D,D.naturalWidth,D.naturalHeight,T,_,V);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&jn(M,M.currentSrc)&&Na(e,M,M.videoWidth,M.videoHeight,T,_,V);return}let f=M!==t&&V.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;f&&(e.save(),e.beginPath(),e.roundRect(T.x,T.y,T.w,T.h,_),e.clip()),U(),f&&e.restore()};k(t,1);for(let M=0;M<p.length;M++){if(r){let V=p[M].element.getBoundingClientRect();if(!(V.right>r.left&&V.left<r.right&&V.bottom>r.top&&V.top<r.bottom))continue}k(p[M].element,p[M].opacity,!0)}e.globalAlpha=1}function Ya(e,t,n,a,i){Cr(e,t,{...i,origin:n,region:{left:n.left-a,top:n.top-a,right:n.left+n.width+a,bottom:n.top+n.height+a}})}function it(e,t,{omega:n,zeta:a},i){let r=e.x-t;if(a>.9995){let b=e.v+n*r,c=Math.exp(-n*i);e.x=t+(r+b*i)*c,e.v=(e.v-n*b*i)*c}else{let b=n*Math.sqrt(1-a*a),c=(e.v+a*n*r)/b,h=Math.exp(-a*n*i),w=Math.cos(b*i),p=Math.sin(b*i),E=(r*w+c*p)*h;e.x=t+E,e.v=h*b*(c*w-r*p)-a*n*E}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var Bn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Oe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Eo={...Bn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Zi={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Zo={...Bn,stack:3.5,hold:.5},Ja={...Eo,stack:Zo.stack,hold:Zo.hold},Lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},So={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},et={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},sn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function el(e){return sn.on?Math.min(Math.max(sn.reach*e,sn.reachMin),Math.max(sn.reachMin,sn.reachMax)):0}var On=new WeakSet,To={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},tl="default";var Qa=e=>e??tl,er=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ka(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Za={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},he={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},je={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},pe=(e,t,n)=>e+(t-e)*n,ne=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ie=(e,t,n)=>{let a=ne((n-e)/(t-e));return a*a*(3-2*a)},es=(e,t,n)=>[pe(e[0],t[0],n),pe(e[1],t[1],n),pe(e[2],t[2],n)],ts=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,nl=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),ol=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function ns(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(nl(n)&&ol(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var rl=120,ja=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],al=`#version 300 es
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
`;function ll(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,s)=>{let m=t.createShader(o);return m?(t.shaderSource(m,s),t.compileShader(m),m):null},a=n(t.VERTEX_SHADER,al),i=n(t.FRAGMENT_SHADER,il),r=t.createProgram();if(!a||!i||!r)return null;if(t.attachShader(r,a),t.attachShader(r,i),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){for(let o of[a,i])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(r,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},b=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let s=t.createTexture();return t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),b(o),o&&t.generateMipmap(t.TEXTURE_2D),s},h=d(),w=(o,s,m,g)=>o.tex&&o.w===s&&o.h===m?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),b(g),t.texStorage2D(t.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(s,m)))+1:1,t.RGBA8,s,m),o.w=s,o.h=m,!0),p=(o,s,m,g)=>{let S=s.width,y=s.height;if(w(o,S,y,m)&&(g=null),g&&h.ctx){let l=Math.min(S,Math.max(h.canvas.width,g.w)),W=Math.min(y,Math.max(h.canvas.height,g.h));(h.canvas.width!==l||h.canvas.height!==W)&&(h.canvas.width=l,h.canvas.height=W),g={x:Math.min(g.x,S-l),y:Math.min(g.y,y-W),w:l,h:W};let q=h.ctx;q.globalCompositeOperation="copy",q.imageSmoothingEnabled=!1,q.drawImage(s,g.x,g.y,g.w,g.h,0,0,g.w,g.h),t.texSubImage2D(t.TEXTURE_2D,0,g.x,y-g.y-g.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else g=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,s);return m&&t.generateMipmap(t.TEXTURE_2D),g??null},E=d(),R=d();if(!E.ctx||!R.ctx)return null;let O=12,k=new Map,A=0,M=(o,s)=>{let m=d();return m.canvas.width=o,m.canvas.height=s,m},V=(o,s,m,g)=>{let S=`${o}x${s}|${m}x${g}`,y=k.get(S);if(!y){if(k.size>=O){let l="",W=1/0;for(let[J,le]of k)le.used<W&&([l,W]=[J,le.used]);let q=k.get(l);for(let J of q?[q.back,q.front]:[])J&&(J.canvas.width=J.canvas.height=0);k.delete(l)}k.set(S,y={back:M(o,s),front:null,used:0})}return m&&!y.front&&(y.front=M(m,g)),y.used=++A,y},ue={most:2},T=(o,s)=>{let m=o.refraction;if(!m||o.blob?.material||ne(m.blurMix??1)<1)return 0;let g=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*s;return g>0?ne(Math.floor(Math.log2(g*.8)-.5),0,ue.most):0},ae=new Map,U=d();if(!U.ctx)return null;let _=[],$=new Map,P=.5,f=new Set,x=.25,D=2,N=document.createElement("canvas"),X=N.getContext("2d",{willReadFrequently:!0}),te=o=>{if(!X)return null;let s=Math.max(1,Math.round(o.width*x)),m=Math.max(1,Math.round(o.height*x));return(N.width<s||N.height<m)&&(N.width=Math.max(N.width,s),N.height=Math.max(N.height,m)),X.globalCompositeOperation="copy",X.imageSmoothingQuality="high",X.drawImage(o,0,0,o.width,o.height,0,0,s,m),X.getImageData(0,0,s,m).data},Q=(o,s)=>{if(o.length!==s.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-s[m])>D)return!0;return!1},ge,j=()=>{if(ge!==void 0)return ge;ge=null;let o=n(t.FRAGMENT_SHADER,sl),s=t.createProgram(),m=t.createFramebuffer();return!o||!s||!m||(t.attachShader(s,a),t.attachShader(s,o),t.bindAttribLocation(s,u,"a"),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))?null:(t.useProgram(s),t.uniform1i(t.getUniformLocation(s,"uWas"),4),t.uniform1i(t.getUniformLocation(s,"uNext"),5),t.useProgram(r),ge={program:s,at:t.getUniformLocation(s,"uMix"),fbo:m,sure:!1})},Y=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},be=(o,s,m,g)=>{let S=j();if(!S)return Y(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),w(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,S.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!S.sure&&(S.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),ge=null,Y(o);t.viewport(0,0,o.w,o.h),t.useProgram(S.program),t.uniform4f(S.at,o.dx,o.dy,s,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(r),t.viewport(0,0,m,g),t.generateMipmap(t.TEXTURE_2D)},Me=400,Te=2e3,Se=!1,se=!1,we={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,we.front),t.activeTexture(t.TEXTURE0);let ve=120,Re={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(r,"uBack"),0),t.uniform1i(t.getUniformLocation(r,"uFront"),1),t.uniform1i(t.getUniformLocation(r,"uAround"),2);let Le={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(r,"uFrostPic"),3);let ct=t.getUniformLocation(r,"uFrostPass"),ut=0,ke={tex:null,fbo:null,w:0,h:0,broken:!1},Rt=(o,s)=>{if(ke.broken)return!1;if(ke.tex&&ke.w>=o&&ke.h>=s)return!0;let m=Math.max(ke.w,o),g=Math.max(ke.h,s);return ke.tex&&t.deleteTexture(ke.tex),ke.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ke.tex),b(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,m,g),ke.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ke.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ke.tex,0),ke.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),ke.w=m,ke.h=g,!ke.broken},Ve=new Map,tn=o=>(Ve.has(o)||Ve.set(o,t.getUniformLocation(r,o)),Ve.get(o)??null),_e=[],wt=[],Yt=[],z=(o,s,m,g,S)=>{wt.push(o),Yt.push(m===void 0?1:g===void 0?2:S===void 0?3:4),_e.push(s,m??0,g??0,S??0)},wn=new Map,Mt=()=>{for(let o=0;o<wt.length;o++){let s=o*4,m=_e[s],g=_e[s+1],S=_e[s+2],y=_e[s+3],l=wn.get(wt[o]);if(l&&l[0]===m&&l[1]===g&&l[2]===S&&l[3]===y)continue;l?[l[0],l[1],l[2],l[3]]=[m,g,S,y]:wn.set(wt[o],l=[m,g,S,y]);let W=tn(wt[o]);Yt[o]===1?t.uniform1f(W,m):Yt[o]===2?t.uniform2f(W,m,g):Yt[o]===3?t.uniform3f(W,m,g,S):t.uniform4f(W,m,g,S,y)}},Pt=new WeakMap,Je=new Set,Nt=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Gt=document.createElement("canvas");Gt.width=Gt.height=1;let ft=Gt.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,dt=new Map,Xe=o=>{if(!ft)return[1,1,1,1];let s=Kt.test(o)&&!/currentcolor/i.test(o),m=s?dt.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let g=document.createElement("span");g.style.color=o,document.body.appendChild(g);let S=getComputedStyle(g).color;g.remove(),ft.clearRect(0,0,1,1),ft.fillStyle=S,ft.fillRect(0,0,1,1);let[y,l,W,q]=ft.getImageData(0,0,1,1).data;return s&&(dt.size>400&&dt.clear(),dt.set(o,[y/255,l/255,W/255,q/255])),[y/255,l/255,W/255,q/255]},Pe={x:0,y:0,active:!1,moved:!1,mix:0},ze={x:0,y:0,over:null,id:-1},tt=new Map,ln=!1,Qe=o=>o.canvas.parentElement,cn=o=>!!o.blob&&Math.abs(ze.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(ze.y-(o.sy+o.blob.y))<=o.blob.hy,Dn=(o,s)=>{if((Math.abs(ze.x-s.sx)>s.hx||Math.abs(ze.y-s.sy)>s.hy)&&!cn(s))return!1;if(s.free)return!0;let m=Qe(o);return!!m&&ze.over instanceof Node&&m.contains(ze.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},no=o=>{let s=Qe(o);for(let[m,g]of tt){let S=Qe(m);if(m!==o&&!g.free&&m.visible&&s&&S&&S!==s&&s.contains(S)&&Dn(m,g))return!1}return!0},Wt=(o,s,m)=>{let g=tt.get(o);if(!g)return!1;let S=g.press||g.key,y=Lt.on&&S?Lt.press:0;if(m){let l=g.glow.x!==y;return g.glow.x=y,g.glow.v=0,l}return it(g.glow,y,S?{omega:2*Math.PI/Math.max(Lt.rise,.01),zeta:ne(1-Lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Lt.fade,.01),zeta:1},s)},oo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",De=new Map,nn=(o,s=!1)=>{if(s)return{...nn(o),...Zi};if(o<=0)return Bn;if(o>=1)return Eo;let m={...Bn};for(let g of Object.keys(m))m[g]=pe(Bn[g],Eo[g],o);return m},Rn=(o,s,m,g,S,y=!1,l=!1)=>{let W=Qe(o);if(!W)return null;let q=De.get(o);q||De.set(o,q={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=W.getBoundingClientRect();q.glow.x<.08&&(q.spread.x=q.spread.v=0),q.x=s===void 0?0:ne(s-(J.left+J.width/2),-J.width/2,J.width/2),q.y=m===void 0?0:ne(m-(J.top+J.height/2),-J.height/2,J.height/2),q.choice=!!g,q.halo=y,q.brief=l,q.height=(g??S??W).offsetHeight,q.small=g?0:1-Ie(2,2.4,(S??W).offsetWidth/Math.max(q.height,1));let le=nn(q.small,q.brief);return q.level=Math.min(Math.max(q.glow.x,0)+(g?le.select:1),le.stack),q.hold=le.hold,B(),q},ro=(o,s,m)=>{let g=De.get(o);if(!g)return!1;if(m){let J=g.glow.x!==0;return g.glow.x=g.glow.v=g.spread.x=g.spread.v=g.hold=0,J}let S=g.by!==-1||g.key||g.hold>0,y=g.hold>0;g.hold=Math.max(0,g.hold-s);let l=nn(g.small,g.brief),W=it(g.glow,S?g.level:0,{omega:S?l.riseSpeed:l.fadeSpeed,zeta:1},s),q=it(g.spread,S||g.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},s);return y||W||q&&g.glow.x>.004},Fo=o=>{let s=De.get(o);if(!s||s.glow.x<=.004)return;let m=nn(s.small,s.brief),g=Math.max(.5,o.grow??1),S=ne(s.spread.x),y=s.choice?m.selectReach+m.selectSpread*S:m.reach+m.spread*S;return{x:s.x/g,y:s.y/g,r:s.height*y,amount:Math.max(0,s.glow.x)*m.amount,blob:1,halo:s.halo?{around:"body",amount:m.halo}:void 0}},Ft=new Map,Bo=o=>{let s=Ft.get(o);return s||Ft.set(o,s={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),s},ao=(o,s)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-s.x.x,y:m.top+m.height/2-s.y.x}},Hn=(o,s)=>{s.by=null,o.held=!1},Oo=(o,s,m)=>{let g=Ft.get(o);if(!g&&o.grow===void 0)return!1;let S=Qe(o);if(!S)return!1;let y=g??Bo(o);y.by&&(o.pull!==!0||!et.on)&&Hn(o,y);let l=1,W=1,q=!1;if(m)y.x.x=y.x.v=y.y.x=y.y.v=y.driftX=y.driftY=0;else if(y.by||y.x.x!==0||y.y.x!==0||y.x.v!==0||y.y.v!==0||y.driftX!==0||y.driftY!==0){let at=Math.max(S.offsetWidth,1),Ge=Math.max(S.offsetHeight,1),Ye=Math.max(at,Ge),ht=Ye<=et.smallUntil,bt=0,ot=0,Ae=y.by;if(Ae){let gt=ao(S,y),Gn=ht?Ae.nowX-Ae.x-(gt.x-Ae.cx):Ae.nowX-ne(Ae.nowX,gt.x-at/2,gt.x+at/2),In=ht?Ae.nowY-Ae.y-(gt.y-Ae.cy):Ae.nowY-ne(Ae.nowY,gt.y-Ge/2,gt.y+Ge/2),co=ht?et.smallReach+et.smallReachPerPx*Ye:Math.min(et.reachMax,et.reach+et.reachPerPx*Ye);bt=Ka(Gn,co,et.resistance),ot=Ka(In,co,et.resistance),s>0&&(y.driftX+=((gt.x-Ae.lastX)/s-y.driftX)*Math.min(1,s*et.driftIn),y.driftY+=((gt.y-Ae.lastY)/s-y.driftY)*Math.min(1,s*et.driftIn)),Ae.lastX=gt.x,Ae.lastY=gt.y}else y.driftX=Math.abs(y.driftX)<1?0:y.driftX*Math.exp(-s*et.driftOut),y.driftY=Math.abs(y.driftY)<1?0:y.driftY*Math.exp(-s*et.driftOut);let jt=Ae?{omega:2*Math.PI/(et.follow+et.followPerPx*Ae.size),zeta:1}:{omega:2*Math.PI/et.release,zeta:1-et.releaseBounce},Cn=it(y.x,bt,jt,s),io=it(y.y,ot,jt,s),No=ht?et.smallStretchMax:et.stretchMax,Ct=(gt,Gn,In)=>Math.min(No,et.stretch*Math.abs(gt.x)/Gn+et.stretchPerSpeed*Math.abs(gt.v)+et.stretchPerDrift*Math.abs(In)),un=Ct(y.x,at,y.driftX),lo=Ct(y.y,Ge,y.driftY);l=(1+un)/Math.sqrt(1+lo),W=(1+lo)/Math.sqrt(1+un),q=!!Ae||Cn||io||y.driftX!==0||y.driftY!==0}let J=Math.abs(y.x.x)>.01||Math.abs(y.y.x)>.01,le=`${y.x.x.toFixed(3)}px`,ce=`${y.y.x.toFixed(3)}px`,L=J?y.own?`calc(${y.own[0]} + ${le}) calc(${y.own[1]??"0px"} + ${ce})`:`${le} ${ce}`:"",ie=o.grow??1,Ee=Math.abs(l-1)<1e-4&&Math.abs(W-1)<1e-4,oe=Ee?ie===1?"":ie.toFixed(4):`${(ie*l).toFixed(5)} ${(ie*W).toFixed(5)}`;(L!==y.moved||oe!==y.scaled)&&(q=!0),L!==y.moved&&(S.style.translate=y.moved=L),oe!==y.scaled&&(S.style.scale=y.scaled=oe);let Ue=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return Ue.x=J?y.x.x:0,Ue.y=J?y.y.x:0,Ue.sx=Ee?1:l,Ue.sy=Ee?1:W,q},Do=o=>{let s=Pe.x-o.screenX,m=Pe.y-o.screenY,g=Math.hypot(s,m),S=o.cursorLight?Pe.mix:0;return{aim:S>0&&g>.5?Math.round(Math.atan2(m,s)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:S}},Nn=(o,s)=>{let m=Lt.on&&s.pointerLight!==!1?ne(o.glow.x):0;if(m<=0)return null;let g=.2126*s.surface[0]+.7152*s.surface[1]+.0722*s.surface[2],S=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(s.hx,s.hy),y=ne(Lt.size*2*S,Lt.sizeMin,Math.max(Lt.sizeMin,Lt.sizeMax));return[o.x,o.y,y,m*ne(pe(Lt.strengthDark,Lt.strength,Ie(.25,.6,g)))]},kn=4,so=Array.from({length:kn},(o,s)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${s}]`)),Ho=Array.from({length:kn},(o,s)=>`uNearPair[${s}]`),vn=so[0].length*4+2,yn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ne((1-o.refraction.frost)/.4):0,Ur=o=>{let s=o.reflection?ne(o.reflection.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)):0;return{deep:Math.max(.01,Oe.depth)*Math.max(1,Math.min(o.hx,o.hy,s||1/0)),reach:yn(o)>0&&o.reflection?s:0,soft:Math.max(0,Oe.soft)*s}},Ut=new Map,v=new Set,C=!1,F=(o,s)=>{let m=Qe(o);if(!m||!s||s.width<2||s.height<2)return null;let g=s.scale&&s.scale>0?s.scale:1,S=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)),y=s.refraction?(s.band??0)*s.unit:0;return{v:o,m:s,host:m,g,sx:s.screenX,sy:s.screenY,x:s.screenX+s.bodyX*g,y:s.screenY,hx:Math.max(s.hx,.5*s.unit)*g,hy:Math.max(s.hy,.5*s.unit)*g,r:S*g,fr:Math.min(Math.max(S,y),Math.max(0,Math.min(s.hx,s.hy)-.5))*g,rest:rl*s.unit*g,du:s.unit*g}},G=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,Z=(o,s,m,g,S)=>{let y=1/o.du,l=s.m,W=l.refraction,q=l.border?Math.max(0,l.borderWidth??1):0,J=l.border??l.color;S.push((s.x-o.sx)*y,(s.y-o.sy)*y,s.hx*y,s.hy*y),S.push(s.r*y,s.fr*y,Math.max(m*y,.001),Math.max(l.bevel,2)*s.du*y),S.push(l.color[0],l.color[1],l.color[2],W?ne(W.frost):0),S.push(J[0],J[1],J[2],q>0?ne(l.borderAlpha??1):0),S.push((W?.refract??0)*s.du*y,W?1:0,q*s.g*y,Do(l).aim),S.push(l.shadow*l.strength,l.shadowSoftness*s.du*y,l.shadowOffset*s.du*y,s.du*y);let le=Ur(l),ce=yn(o.m);S.push(le.deep*s.g*y,le.reach*s.g*y,le.soft*s.g*y,ce>0?yn(l)/ce:0);let L=l.glow??Fo(s.v);L?S.push((s.sx+L.x*s.g-o.sx)*y,(s.sy+L.y*s.g-o.sy)*y,L.r*s.g*y,Math.max(0,L.amount)):S.push(0,0,1,0);let ie=tt.get(s.v),Ee=ie?Nn(ie,l):null;Ee?S.push((s.sx+Ee[0]*s.g-o.sx)*y,(s.sy+Ee[1]*s.g-o.sy)*y,Ee[2]*s.g*y,Ee[3]):S.push(0,0,1,0);let[oe,Ue]=[G(o.host),G(s.host)];S.push((oe!==Ue?Ue>oe:o.host.compareDocumentPosition(s.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,g)},fe=o=>{let s=[],m=new Set;for(let l of Je){if(l.button!==!0||!l.visible)continue;m.add(l);let W=o.get(l);W===void 0&&o.set(l,W=l.lens(!1));let q=F(l,W);q&&s.push(q)}v=m;let g=new Set,S=new Set,y=new Set;for(let l of s){let W=[];for(let L of s){if(L===l||l.host.contains(L.host)||L.host.contains(l.host))continue;let ie=el(Math.min(l.rest,L.rest));if(ie<=0)continue;let Ee=Math.max(Math.abs(L.x-l.x)-l.hx-L.hx,Math.abs(L.y-l.y)-l.hy-L.hy),oe=ie*(1-Ie(.5,1,Ee/ie));oe>.05&&W.push({b:L,gap:Ee,k:oe,join:(1-Ie(ie/4,ie/2,Ee))*ne(sn.light)})}W.sort((L,ie)=>L.gap-ie.gap);let q=[],J=[];for(let{b:L,k:ie,join:Ee}of W.slice(0,kn))Z(l,L,ie,Ee,q),J.push(L.host);let le=Ut.get(l.v);((le?.length??0)!==q.length||q.some((L,ie)=>L!==le[ie]))&&g.add(l.v),q.length?(Ut.set(l.v,q),y.add(l.v)):Ut.delete(l.v);let ce=l.v.near??[];(ce.length!==J.length||J.some(L=>!ce.includes(L)))&&(l.v.near=J.length?J:void 0,S.add(l.v))}for(let l of[...Ut.keys()])y.has(l)||(Ut.delete(l),g.add(l));return{changed:g,regrouped:S}},K={grain:32,most:.85},Ce=(o,s,m,g,S,y)=>{let l=s.refraction;if(!l?.part||y||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||s.blob||s.droplet&&s.droplet.r>0||s.droplets?.length||o.button===!0&&sn.on&&Ut.get(o)?.length)return null;let W=s.unit,q=l.magnify>=0?1:1/(1+l.magnify),J=Math.max(s.hx,W/2)+2,le=Math.max(s.hy,W/2)+2,ce=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*W,L=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(W*m/2.27,.001)),ie=2**(Math.ceil(Math.max(L,0))+2)+4,Ee=(Ye,ht,bt)=>{let ot=Math.max(0,Math.floor(ne(Ye*m,0,bt)-ie)),Ae=Math.min(bt,Math.ceil(ne(ht*m,0,bt)+ie)),jt=Math.min(bt,Math.ceil((Ae-ot)/K.grain)*K.grain);return[Math.max(0,Math.min(ot,bt-jt)),jt]},[oe,Ue]=Ee(s.cx+Math.min(0,q*(s.bodyX-J))-ce,s.cx+Math.max(0,q*(s.bodyX+J))+ce,g),[at,Ge]=Ee(s.cy-q*le-ce,s.cy+q*le+ce,S);return Ue*Ge<K.most*g*S?{x:oe,y:at,w:Ue,h:Ge}:null},Ze=(o,s)=>!o||!!s&&o.x<=s.x&&o.y<=s.y&&o.x+o.w>=s.x+s.w&&o.y+o.h>=s.y+s.h,ye={pad:3,most:.85},Fe=(o,s,m,g,S,y)=>{if(S||y||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,W=Math.max(o.hx/l,.5),q=Math.max(o.hy/l,.5),J=W,le=q,ce=q;if(o.shadow*o.strength>0){let Ye=o.shadowSoftness,ht=o.shadowOffset;if(!(Ye>0)||!Number.isFinite(ht))return null;J=W+1.5*Ye,le=q+Math.max(0,Ye-ht,1.5*Ye-1.6*ht),ce=q+Math.max(0,Ye+ht,1.5*Ye+1.6*ht)}let L=l*s,ie=(o.cx+o.bodyX)/l,Ee=o.cy/l,oe=Math.max(0,Math.floor((ie-J)*L)-ye.pad),Ue=Math.min(m,Math.ceil((ie+J)*L)+ye.pad),at=Math.max(0,Math.floor((Ee-le)*L)-ye.pad),Ge=Math.min(g,Math.ceil((Ee+ce)*L)+ye.pad);return Ue>oe&&Ge>at&&(Ue-oe)*(Ge-at)<ye.most*m*g?{x:oe,y:at,w:Ue-oe,h:Ge-at}:null},me=(o,s,m,g,S=!1,y=!1)=>{let l=g!==void 0?g:o.lens(s),W=Pt.get(o);if(W||Pt.set(o,W={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),W.sent.length=0;return}let q=`${l.left}|${l.top}|${l.width}|${l.height}`;if(q!==W.box){W.box=q;let I=o.canvas.style;I.left=`${l.left}px`,I.top=`${l.top}px`,I.width=`${l.width}px`,I.height=`${l.height}px`}let J=Math.min(window.devicePixelRatio||1,2),le=Math.max(2,Math.round(l.width*J)),ce=Math.max(2,Math.round(l.height*J));(o.canvas.width!==le||o.canvas.height!==ce)&&(o.canvas.width=le,o.canvas.height=ce,W.sent.length=0);let L=l.unit,ie=l.refraction,Ee=!0,oe,Ue,at=!!ie&&ie.paint.length>1,Ge=T(l,J),Ye=ie?.part?Ce(o,l,J,le,ce,Ge):null;if(ie){oe=ae.get(o),oe||ae.set(o,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let I=performance.now(),St=oe.w===le&&oe.h===ce&&oe.skip===Ge,vt=Ze(oe.held,Ye);Pe.active&&Math.abs(Pe.x-l.screenX)<=l.width/2+Re.reach&&Math.abs(Pe.y-l.screenY)<=l.height/2+Re.reach&&(oe.near=I);let Dt=y&&I-oe.near>Re.after;if(Ee=!m&&St&&vt&&(S||Dt||I-oe.at<ve),!Ee){let Jt=Ge?Math.max(2,Math.ceil(le/2**Ge)):le,Qt=Ge?Math.max(2,Math.ceil(ce/2**Ge)):ce,st=V(Jt,Qt,at?le:0,at?ce:0);st.back.ctx.setTransform(1,0,0,1,0,0),st.back.ctx.clearRect(0,0,Jt,Qt),Ge?st.back.ctx.setTransform(Jt/l.width,0,0,Qt/l.height,0,0):st.back.ctx.setTransform(J,0,0,J,0,0),at&&st.front&&(st.front.ctx.setTransform(1,0,0,1,0,0),st.front.ctx.clearRect(0,0,le,ce),st.front.ctx.setTransform(J,0,0,J,0,0)),Ee=ie.paint(st.back.ctx,(st.front??R).ctx)===!1&&St&&vt,Ee||(Ue=st,oe.w=le,oe.h=ce,oe.skip=Ge,oe.at=I)}}_e.length=wt.length=Yt.length=0;let ht=ie?ne((1-ie.frost)/.4):0,bt=l.strength*Math.max(0,l.tune?.mirror??1)*ht,ot=bt>.001?l.reflection:void 0;if(s&&l.reflection&&!ot){let I=$.get(o);I&&(I.due=!0)}let Ae,jt=!1,Cn,io=-1;if(ot){let I=$.get(o);I||(Oe.fade>0&&j(),$.set(o,I={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Cn=I;let St=I,vt=ne(ot.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)),Dt=Math.max(2,Math.ceil((l.width+2*vt)*P)),Jt=Math.max(2,Math.ceil((l.height+2*vt)*P)),Qt=performance.now();if((s||ot.live&&m||I.w!==Dt||I.h!==Jt||I.reach!==vt)&&(I.due=!0),!(I.due&&I.w&&o.around==="moving"&&!ot.live)){if(I.due&&I.w&&Se&&!ot.live&&Qt-I.at<Te)I.busy=!0;else if(I.due&&I.w&&Qt-I.at<Me)I.timer||(I.timer=window.setTimeout(()=>{St.timer=0,$.get(o)===St&&(o.repaint=!0,B())},Me-(Qt-I.at)));else if(I.due){I.due=!1,(U.canvas.width!==Dt||U.canvas.height!==Jt)&&(U.canvas.width=Dt,U.canvas.height=Jt);let st=U.ctx;st.setTransform(1,0,0,1,0,0),st.clearRect(0,0,Dt,Jt),st.setTransform(P,0,0,P,vt*P,vt*P),ot.paint(st,vt),Ae=I,I.since&&Qt-I.since>=I.over&&Y(I);let Jr=Math.max(0,ot.live?Math.min(Oe.fade,Me):Oe.fade),Qr=I.pic.tex!==null&&I.w===Dt&&I.h===Jt&&I.reach===vt,lr=Jr>0?te(U.canvas):null;Qr&&lr&&I.glance&&Q(lr,I.glance)&&j()?(jt=!0,I.since=Qt,I.over=Jr,I.even=!!ot.live,I.dx=(l.left-I.left)*P/Dt,I.dy=-(l.top-I.top)*P/Jt):Qr||(I.since=0),I.glance=lr,I.w=Dt,I.h=Jt,I.at=Qt,I.left=l.left,I.top=l.top,I.reach=vt,_.push(I),Ee=!1}}if(I.since){Ee=!1;let st=(Qt-I.since)/I.over;io=st>=1?1:I.even?st:.5-.5*Math.cos(Math.PI*st),st<1&&f.add(o)}z("uAroundBox",(I.left-l.left-I.reach)/L,(I.top-l.top-I.reach)/L,I.w/P/L,I.h/P/L),z("uAroundScale",P*L),z("uReach",vt/L)}else z("uAroundBox",0,0,1,1),z("uAroundScale",1),z("uReach",0);z("uTextured",ie?1:0),z("uRefract",ie?.refract??0),z("uMag",ie?.magnify??0),z("uDisp",ie?.dispersion??0),z("uBlurCenter",ie?.blurCenter??0),z("uBlurEdge",ie?.blurEdge??0),z("uBlurShift",Math.log2(Math.max(L*J/2.27,.001))),z("uFrost",ie?.frost??0),z("uBackSkip",Ge),z("uFrostBlur",Math.max(0,ie?.blur??0)/L),z("uFrostMix",ne(ie?.blurMix??1));let No=Math.max(0,ie?.radial??0);z("uRadial",No*window.innerWidth/L,No*window.innerHeight/L);let Ct=ie?.bezel&&ie.bezel.depth>0?ie.bezel:void 0;z("uBezel",Ct?Ct.depth/L:0,Ct?Ct.bend/L:0,Ct?ne(Ct.zoom??1,.25,8):1,Ct?Math.max(0,Ct.split??0):0),z("uBezelShine",Ct?ne(Ct.shine??0):0),z("uCssPx",1/L),z("uSize",le,ce),z("uUnit",L*J),z("uDevicePx",1/(L*J)),z("uCenter",l.cx/L,l.cy/L),z("uHalf",Math.max(l.hx/L,.5),Math.max(l.hy/L,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/L);z("uRadius",un);let lo=ie?Ct?Ct.depth/L:l.band??0:0;z("uBand",lo);let gt=I=>Math.min(Math.max(I,lo),Math.max(0,(Math.min(l.hx,l.hy)-.5)/L));z("uFieldRadius",gt(un));let[Gn,In,co,_r]=l.corners?l.corners.map(I=>Math.max(0,Math.min(I,l.hx-.5,l.hy-.5)/L)):[un,un,un,un];z("uCorners",Gn,In,co,_r),z("uFieldCorners",gt(Gn),gt(In),gt(co),gt(_r)),z("uBodyX",l.bodyX/L),z("uDrop",(l.droplet?.x??0)/L,(l.droplet?.r??0)/L,(l.droplet?.k??0)/L);let $n=l.droplets,Xr=$n?Math.min(ja.length,$n.length):0;z("uDropCount",Xr);for(let I=0;I<Xr;I++)z(ja[I],$n[I].x/L,$n[I].y/L,$n[I].r/L,$n[I].k/L);let xt=l.blob;z("uBlob",(xt?.x??0)/L,(xt?.y??0)/L,(xt?.hx??0)/L,(xt?.hy??0)/L),z("uBlobShape",(xt?.r??0)/L,(xt?.k??0)/L),z("uBlobNeck",(xt?.neck?.x??0)/L,(xt?.neck?.w??0)/L),z("uBlobFade",xt?.fade?.amount??0,xt?.fade?.reach??.5);let on=xt?.material;z("uBlobMat",ne(on?.frost??0),Math.max(0,on?.blur??0)/L,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),z("uBlobLine",Math.max(0,on?.borderWidth??0)/L,ne(on?.borderAlpha??0),on?1:0,ne(on?.borderShade??1));let ar=on?.color??l.color;z("uBlobLook",ar[0],ar[1],ar[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),z("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};z("uRim",.55*l.strength*(Xt.rim??1)),z("uCaustic",.08*l.strength*(Xt.caustic??1)),z("uInner",.1*l.strength*(Xt.inner??1)),z("uTopRefl",.3*l.strength*(Xt.reflection??1)),z("uTopBase",.02*l.strength*(Xt.reflection??1)),z("uRimWidth",Math.max(.05,Xt.rimWidth??1)),z("uFresnel",.02*(Xt.fresnel??1));let qr=l.reflection?ne(l.reflection.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)):0,Gs=Math.max(.01,Oe.depth)*Math.max(1,Math.min(l.hx,l.hy,qr||1/0))/L;z("uMirror",ne(Oe.line)*bt,Oe.band*bt,Gs,ne(Oe.dim)),z("uSoft",Math.max(0,Oe.soft)*qr/L);let sr=Math.max(Oe.near+Oe.mid+Oe.far,.001);z("uSeen",Oe.near/sr,Oe.mid/sr,Oe.far/sr,Math.max(0,Oe.gain)),z("uBounce",Math.max(0,Oe.bounce),ne(Oe.tint)*ht),z("uFall",Math.max(.05,Oe.fall)),z("uUnder",Math.max(0,Oe.under),Math.max(Oe.under+.001,Oe.underFull)),z("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),z("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),z("uSaturation",Math.max(0,Xt.saturation??1)),z("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),z("uShadow",l.shadow*l.strength),z("uShadowSoft",l.shadowSoftness),z("uShadowOffset",l.shadowOffset),z("uShadowFlush",l.shadowFlush?1:0),z("uSurface",...l.surface),z("uColor",...l.color),z("uEdgeClear",l.edgeClear),z("uBorder",...l.border??l.color);let ir=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;z("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+ir)/L:0),z("uOutline",...l.outline?.color??l.color,ir?ne(l.outline.alpha):0),z("uOutlineWidth",ir/L),z("uBorderAlpha",ne(l.borderAlpha??1));let{aim:Vr,mix:Is}=Do(l);z("uLightDir",Math.cos(Vr),Math.sin(Vr)),z("uLightMix",Is);let dn=l.glow??Fo(o);z("uGlow",(dn?.x??0)/L,(dn?.y??0)/L,(dn?.r??0)/L,Math.max(0,dn?.amount??0)),z("uGlowHalo",dn?.halo?dn.halo.around==="blob"&&xt?2:1:0,ne(dn?.halo?.amount??0)),z("uGlowBlob",ne(dn?.blob??1));let Ke=tt.get(o),An=l.lightOf&&l.lightOf!==o?tt.get(l.lightOf):void 0;if(An)Ke={...An,x:An.x+An.sx-An.bodyX-l.screenX,y:An.y+An.sy-l.screenY};else if(Lt.on&&l.pointerLight!==!1){if(!Ke){let St=Qe(o);Ke={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!St&&getComputedStyle(St).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},tt.set(o,Ke)}Ke.sx=l.screenX+l.bodyX,Ke.sy=l.screenY,Ke.hx=l.hx,Ke.hy=l.hy,Ke.bodyX=l.bodyX,Ke.blob=xt?{x:xt.x,y:xt.y,hx:xt.hx,hy:xt.hy}:null;let I=Ke.press||ze.id!==-1&&Dn(o,Ke)&&no(o);I!==Ke.press&&(ln=!0,I&&(Ke.x=ze.x-l.screenX,Ke.y=ze.y-l.screenY,Ke.onBlob=cn(Ke)&&(Math.abs(ze.x-Ke.sx)>Ke.hx||Math.abs(ze.y-Ke.sy)>Ke.hy))),Ke.press=I}let uo=Ke?Nn(Ke,l):null;uo?z("uLight",uo[0]/L,uo[1]/L,uo[2]/L,uo[3]):z("uLight",0,0,1,0);let En=o.button===!0&&sn.on?Ut.get(o):void 0,Go=En?Math.min(kn,En.length/vn):0;z("uNearCount",Go),Go&&z("uNearFade",Math.max(.01,sn.lightFade));for(let I=0;I<Go;I++){let St=so[I];for(let vt=0;vt<St.length;vt++){let Dt=I*vn+vt*4;z(St[vt],En[Dt],En[Dt+1],En[Dt+2],En[Dt+3])}z(Ho[I],En[I*vn+vn-2],En[I*vn+vn-1])}if(Ee&&W.sent.length===_e.length&&_e.every((I,St)=>I===W.sent[St]))return;W.sent=_e.slice(),(e.width<le||e.height<ce)&&(e.width=Math.max(e.width,le),e.height=Math.max(e.height,ce)),t.viewport(0,0,le,ce),t.activeTexture(t.TEXTURE0),oe&&Ue?oe.held=p(oe.back,Ue.back.canvas,!0,Ye):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??we.back),t.activeTexture(t.TEXTURE1),oe&&Ue?.front&&at?p(oe.front,Ue.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,at&&oe?.front.tex||we.front),Ae&&jt?([Ae.pic,Ae.was]=[Ae.was,Ae.pic],t.activeTexture(t.TEXTURE5),p(Ae.next,U.canvas,!0)):Ae&&(t.activeTexture(Ae.since?t.TEXTURE5:t.TEXTURE2),p(Ae.since?Ae.next:Ae.pic,U.canvas,!0)),Cn?.since&&(io>=1?Y(Cn):be(Cn,io,le,ce)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Cn?.pic.tex||we.back),Mt();let Yr=ie&&!xt?.material?Math.max(0,ie.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*J:0,hn=Yr>=Le.sigma&&4*l.hx*l.hy*J*J>=Le.area?Math.min(Le.most,Math.floor(Yr/Le.texel)):0,Kr=hn>=2?Math.ceil(le/hn)+1:0,jr=hn>=2?Math.ceil(ce/hn)+1:0;if(hn>=2&&Rt(Kr,jr)){let I=1/(hn*ke.w),St=1/(hn*ke.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,we.front),t.bindFramebuffer(t.FRAMEBUFFER,ke.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Kr,jr),t.uniform4f(ct,1,hn,I,St),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,le,ce),t.bindTexture(t.TEXTURE_2D,ke.tex),t.uniform4f(ct,2,hn,I,St),ut=2}else ut&&(t.uniform4f(ct,0,1,0,0),ut=0);let At=Fe(l,J,le,ce,Go,!!dn?.halo);At&&(t.enable(t.SCISSOR_TEST),t.scissor(At.x,ce-At.y-At.h,At.w,At.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,le,ce),At?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,At.x,e.height-ce+At.y,At.w,At.h,At.x,At.y,At.w,At.h)):o.ctx.drawImage(e,0,e.height-ce,le,ce,0,0,le,ce),o.drawn?.()},He=new Set,nt=o=>{let s=!1;for(let m of[...He])m(o)?s=!0:He.delete(m);return s},mt=!1,Be=0,H=o=>{let s=Be?Math.min((o-Be)/1e3,.03333333333333333):.016666666666666666;Be=o,mt=nt(s),mt?requestAnimationFrame(H):Be=0},de=()=>{mt||!He.size||(mt=!0,requestAnimationFrame(H))},xe=0,We=0,pt=o=>{if(xe=0,kt)return;let s=We?Math.min((o-We)/1e3,1/30):1/60;We=o;let m=Nt.matches,g=Pe.active&&!m?1:0,S=Pe.mix;Pe.mix+=(g-Pe.mix)*Math.min(1,s*6),Math.abs(Pe.mix-g)<.002&&(Pe.mix=g);let y=Pe.moved||Pe.mix!==S;Pe.moved=!1;let l=Pe.mix!==g;Se=se||l,nt(s)&&(l=Se=!0);let W=sn.on;if(!W&&Ut.size){for(let L of Ut.keys())L.near=void 0,L.dirty=!0;Ut.clear()}let q=[],J=!1,le=!1,ce=C;C=!1;for(let L of Je){let ie=L.step(s,m),Ee=Oo(L,s,m),oe=ie||Ee,Ue=Wt(L,s,m),at=ro(L,s,m),Ge=Ue||at;(oe||Ge)&&(l=Se=!0);let Ye=W&&L.button===!0;Ye&&L.visible!==v.has(L)&&(ce=!0);let ht=f.delete(L);if(!L.visible)continue;let bt=L.repaint===!0;if(L.around==="changed"){let ot=$.get(L);ot&&J?le=!0:(L.around=void 0,ot&&(J=ht=ot.due=!0))}if(oe||Ge||L.dirty||bt||y||ht){let ot=!(oe||Ge||L.dirty||bt||y),Ae=L.dirty;L.dirty=!1,L.repaint=!1;let jt=!(oe||Ge||Ae||bt);Ye?q.push({v:L,refresh:Ae,repaint:oe||Ae||bt,kept:ot,lightOnly:jt}):me(L,Ae,oe||Ae||bt,void 0,ot,jt)}}if(W&&(q.length||ce)){let L=new Map;for(let oe of q)L.set(oe.v,oe.v.lens(oe.refresh));let{changed:ie,regrouped:Ee}=fe(L);for(let oe of q)me(oe.v,oe.refresh,oe.repaint||Ee.has(oe.v),L.get(oe.v),oe.kept,oe.lightOnly&&!ie.has(oe.v)&&!Ee.has(oe.v));for(let oe of ie)oe.visible&&!q.some(Ue=>Ue.v===oe)&&me(oe,!1,Ee.has(oe),L.get(oe))}if(ln&&(l=!0),ln=!1,l)for(let L of _)L.busy=!0;if(_.length=0,se=l,l)B();else{xe||(We=0);let L=!1;for(let[ie,Ee]of $)Ee.busy&&(Ee.busy=!1,Ee.due=!0,Ee.at=0,ie.repaint=!0,L=!0);L&&B()}(f.size||le)&&B()},B=()=>{!xe&&!kt&&(xe=requestAnimationFrame(pt))},re=()=>{for(let o of Je)o.dirty=!0;B()},ee=120,$e={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let o=ee-(performance.now()-$e.at);if(o>1){$e.timer=window.setTimeout(Et,o);return}$e.timer=0,$e.boxes.clear();let s=!1;for(let m of $e.beside)Je.has(m)&&(m.around="changed",s=!0);$e.beside.clear(),s&&B()};window.addEventListener("scroll",o=>{let s=o.target instanceof Element?o.target:null;if(!(!s||!$.size)){if(!$e.boxes.has(s)){$e.boxes.add(s);let m;for(let[g,S]of $){if(!g.visible||!S.w||$e.beside.has(g)||s.contains(g.canvas))continue;m??=s.getBoundingClientRect();let y=g.canvas.getBoundingClientRect();m.right>y.left-S.reach&&m.left<y.right+S.reach&&m.bottom>y.top-S.reach&&m.top<y.bottom+S.reach&&($e.beside.add(g),g.around="moving")}}$e.at=o.timeStamp,$e.timer||($e.timer=window.setTimeout(Et,ee))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Pe.x=o.clientX,Pe.y=o.clientY,Pe.active=!0,Pe.moved=!0,B())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Pe.active=!1,Pe.moved=!0,B()}),window.addEventListener("pointerdown",o=>{if(!et.on||o.button!==0||Nt.matches||!(o.target instanceof Node)||On.has(o))return;let s=null,m=null;for(let y of Je){let l=Qe(y);if(!(y.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ft.get(y)?.by)return;(!m||m.contains(l))&&(s=y,m=l)}}if(!s||!m)return;let g=Bo(s);if(!g.moved){let y=getComputedStyle(m).translate;g.own=!y||y==="none"?null:y.split(" ")}let S=ao(m,g);g.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:S.x,cy:S.y,lastX:S.x,lastY:S.y,size:Math.max(m.offsetWidth,m.offsetHeight)},g.driftX=g.driftY=0,s.held=!0,B()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let s of Ft.values())s.by?.id===o.pointerId&&(s.by.nowX=o.clientX,s.by.nowY=o.clientY,B())},{passive:!0,capture:!0});let It=o=>{for(let[s,m]of Ft)m.by?.id===o.pointerId&&(Hn(s,m),B())};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0});let qe=()=>{Pe.moved=!0,B()};window.addEventListener("pointermove",o=>{!Lt.on||o.pointerId!==ze.id||(ze.x=o.clientX,ze.y=o.clientY,ze.over=o.target,qe())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Lt.on||o.button!==0||On.has(o)||(ze.x=o.clientX,ze.y=o.clientY,ze.over=o.target,ze.id=o.pointerId,qe())},{passive:!0,capture:!0});let Bt=o=>{if(o.pointerId===ze.id){ze.id=-1;for(let s of tt.values())s.press=!1;qe()}};window.addEventListener("pointerup",Bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||On.has(o)||!(o.target instanceof Node))return;let s=o.target instanceof Element?o.target.closest(oo):null,m=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,g=null,S=null;for(let l of Je){let W=Qe(l);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??W).contains(o.target):!m||l.choices===!1||!l.visible||!W.contains(m))||(!S||S.contains(W))&&(g=l,S=W)}let y=g&&Rn(g,o.clientX,o.clientY,g.button===!0?void 0:m??void 0);y&&(y.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let s of De.values())s.by===o.pointerId&&(s.by=-1,B())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Ot=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&o.repeat)return;if(!s){for(let W of De.values())W.key=!1;return B()}let m=document.activeElement;if(!m)return;let g=m.closest(oo),S=g&&!g.matches('[data-disabled], [aria-disabled="true"]')?g:null,y=null,l=null;for(let W of Je){let q=Qe(W);if(!(!q||q.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!m.contains(W.canvas))continue;let J=Rn(W);J&&(J.key=!0)}else S&&W.choices!==!1&&W.visible&&q.contains(S)&&(!l||l.contains(q))&&(y=W,l=q)}if(y&&S){let W=S.getBoundingClientRect(),q=Rn(y,W.left+W.width/2,W.top+W.height/2,S);q&&(q.key=!0)}B()};window.addEventListener("keydown",Ot,!0),window.addEventListener("keyup",Ot,!0),window.addEventListener("focusout",()=>{for(let o of De.values())o.key=!1;B()},!0);let Mn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&(!Lt.on||o.repeat))return;let m=document.activeElement;for(let[g,S]of tt){let y=s&&!S.free&&!!m&&m.contains(g.canvas);y&&!S.key&&!S.press&&(S.x=S.bodyX,S.y=0),S.key=y}B()};return window.addEventListener("keydown",Mn,!0),window.addEventListener("keyup",Mn,!0),window.addEventListener("focusout",()=>{for(let o of tt.values())o.key=!1;B()},!0),new MutationObserver(re).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(re).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",re),window.addEventListener("resize",re,{passive:!0}),e.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of Je)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,s]of Ft){let m=Qe(o);o.held=!1,m&&s.moved&&(m.style.translate=""),m&&s.scaled&&(m.style.scale="")}Ft.clear(),de(),Qo=void 0}),{add:o=>{Je.add(o),C=!0,B()},remove:o=>{Je.delete(o),tt.delete(o),De.delete(o),o.button===!0&&(C=!0,B()),Ut.delete(o),v.delete(o),o.near=void 0;let s=Ft.get(o);if(s){Ft.delete(o),o.held=!1;let S=Qe(o);S&&s.moved&&(S.style.translate=""),S&&s.scaled&&(S.style.scale="")}let m=$.get(o);m&&($.delete(o),f.delete(o),clearTimeout(m.timer),t.deleteTexture(m.pic.tex),t.deleteTexture(m.was.tex),t.deleteTexture(m.next.tex));let g=ae.get(o);g&&(ae.delete(o),t.deleteTexture(g.back.tex),t.deleteTexture(g.front.tex))},wake:B,light:(o,s)=>{o.button===!0||s?.press?Rn(o,void 0,void 0,void 0,s?.on,s?.press===!0&&o.button!==!0,s?.brief):Rn(o,void 0,void 0,s?.on??Qe(o)??void 0,void 0,!1,s?.brief)},lit:o=>(De.get(o)?.glow.x??0)>.004||(tt.get(o)?.glow.x??0)>.004,drive:o=>(He.add(o),kt?de():B(),()=>void He.delete(o)),resolveColor:Xe}}var Qo;function Lo(){return typeof window>"u"?null:(Qo===void 0&&(Qo=ll()),Qo)}var Ar={after:120,apart:50},os=0,cl=0;function rs(e,t){let n=()=>{let a=Math.max(os,cl+Ar.after)-performance.now();if(a>0)return e(window.setTimeout(n,a));os=performance.now()+Ar.apart,e(0),t()};e(window.setTimeout(n,Ar.after))}var ul=`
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
`;function as(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=ul,document.head.appendChild(e)}var ss=120,is=.6,lt={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},dl=.92,bn={alpha:.08,darkAlpha:.79,width:.3},yc={tint:lt.tint,blur:lt.blur,optics:{borderColor:"#000000",borderAlpha:bn.alpha,borderWidth:bn.width,frostMix:lt.frostMix,frostEdge:lt.frostEdge,saturation:lt.saturation,bendDepth:lt.bendDepth,bendCurve:lt.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:bn.darkAlpha}}},tr=16,hl=1,Pr=28,fl=56,Ne=Za,Fr=":is([role=option],[role=menuitem],[data-glass-item])",ls=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ml=":is([role=listbox],[role=menu],[data-glass-list])",cs=.07,ms=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],pl={omega:28,zeta:1},gl={omega:16,zeta:1},bl=.3,us=1.08,xl=1.04,wl=.08,vl=6,yl=.16,ds=.7,Br={lift:.55,bloom:7,alpha:.65},Or={duration:.4,gap:.01,blur:10},nr=1.06,Ml=2,hs=(e,t)=>e*(window.devicePixelRatio||1)>=Ml?`blur(${e.toFixed(t)}px)`:"";function El(e,t,n,a,i){let r=Math.min(e.r,e.hx,e.hy),u=c=>{let h=Math.abs(t*c)+a*c,w=Math.abs(n*c)+i*c;if(h>e.hx+.5||w>e.hy+.5)return!1;let p=h-(e.hx-r),E=w-(e.hy-r);return p<=0||E<=0||p*p+E*E<=(r+.5)*(r+.5)};if(u(1))return 1;let d=.2,b=1;for(let c=0;c<12;c++){let h=(d+b)/2;u(h)?d=h:b=h}return d}var ps=`
${er}
${[...ms,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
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
`,fs=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function gs(e,t,n){let a,i=()=>Qa(a)==="quick",r=t==="morph",u=t==="grow",d=n==="bottom"?-1:1,b=null,c=null,h=null,w=null,p=null,E=null,R={x:0,v:0},O={x:0,v:0},k={x:0,v:0},A={x:0,v:0},M={x:0,v:0},V=0,ue={x:0,v:0},T=0,ae=!1,U={x:0,v:0},_={x:0,v:0},$={x:0,v:0},P={x:1,v:0},f={x:0,v:0},x={x:0,v:0},D={x:0,y:0},N=0,X=!1,te=!1,Q="",ge=v=>{Q!==v&&(Q=v,c&&(v?c.dataset.glassLabel=v:delete c.dataset.glassLabel))},j=0,Y=(v,C)=>1-Ie(2,2.4,v/Math.max(C,1)),be=()=>{let v=r?Zo:Bn,C=r?Ja:Eo;if(j<=0)return v;if(j>=1)return C;let F={...v};for(let G of Object.keys(F))F[G]=pe(v[G],C[G],j);return F},Me=0,Te=!1,Se=!1,se=!1,we=!1,ve=0,Re=!0,Le=!1,ct=!1,ut=!1,ke=!1,Rt=!1,Ve=[],tn=0,_e=null,wt=!1,Yt=!1,z=1,wn=[1,1,1],Mt=[1,1,1],Pt=is,Je=lt.tint,Nt=[1,1,1],kt=!0,Gt=24,ft=()=>!!h&&h.hasAttribute("data-open")&&!h.hasAttribute("data-ending-style"),Kt=()=>w?.getAnimations().forEach(v=>v.finish()),dt=0,Xe=0,Pe=-1,ze=-1,tt=(v,C,F,G)=>{if(!h)return!1;if(u){let Fe=F?v:Ie(je.contentFrom,Math.max(je.contentTo,je.contentFrom+.01),ne(R.x));Xe=!F&&!v?Math.min(Fe,Math.max(0,Xe-C/Math.max(je.closeFade,.01))):Fe,dt=Xe>0?99:0}else if(r){let Fe=F?v:Ie(0,Math.max(he.contentFade,.01),ne(M.x));Xe=!F&&!v&&he.closeSoft>.5?Math.min(Fe,Math.max(0,Xe-C/Math.max(he.closeFade,.01))):Fe,dt=Xe>0?99:0}else G!==void 0?(dt=G,Xe=Math.max(0,Xe-C/cs)):F?(dt=v?99:0,Xe=v):v?(Xe=1,R.x>Ne.itemsAt&&(dt=Math.min(dt+C,99))):(Xe=Math.max(0,Xe-C/cs),Xe||(dt=0));let Z=h.style,fe=(Fe,me)=>{Z.getPropertyValue(Fe)!==me&&Z.setProperty(Fe,me)},K=h.querySelectorAll(Fr),Ce=K.length;if(dt===0)Pe=-1;else if(Pe<0||Ce!==ze){Pe=0,ze=Ce;for(let Fe of K)Pe=Math.max(Pe,parseFloat(Fe.style.getPropertyValue("--glass-i")||getComputedStyle(Fe).getPropertyValue("--glass-i"))||0)}let Ze=Math.max(Ne.itemsFade,.01);fe("--glass-items",(Pe<0?dt:Math.min(dt,Math.max(Pe,Ce)*Ne.itemsGap+Ze)).toFixed(3)),fe("--glass-out",Xe.toFixed(3)),fe("--glass-gap",String(Ne.itemsGap)),fe("--glass-fade",String(Ze));let ye=!r&&!u&&(!!v||G!==void 0)&&dt<Ce*Ne.itemsGap+Ne.itemsFade;return ye!=="glassArriving"in h.dataset&&(ye?h.dataset.glassArriving="":delete h.dataset.glassArriving),r||u?!1:v?ye:Xe>0},ln=new WeakMap,Qe=(v,C,F)=>{let G=ln.get(v);G||ln.set(v,G={}),G[C]!==F&&(G[C]=F,v.style.setProperty(C,F))},cn=null,Dn=()=>cn?.isConnected&&h?.contains(cn)?cn:cn=h?.querySelector(ml)??null,no=()=>{let v=h?.getBoundingClientRect();return v&&v.width>2&&v.height>2?v:null},Wt=!1,oo=()=>{if(!r||!c||he.closeSoft>.5)return;let v=no(),C=c.getBoundingClientRect(),F=v?v.top+v.height/2-(C.top+C.height/2):0;k.x=0,k.v=(F<-4?1:-1)*he.kick*he.closeKick/Math.max(he.weight,.1),Wt=k.v!==0},De=()=>{p&&(p.dirty=!0),E&&(E.dirty=!0),b?.wake()},nn=(v,C,F=1,G=!1,Z=!G&&!ft())=>{if(!c||u&&G)return;u&&(Z=!1);let fe=c.getBoundingClientRect();f.x<.08&&(x.x=x.v=0);let K=G?1/0:.5;D.x=v===void 0?0:ne(v-(fe.left+fe.width/2),-fe.width*K,fe.width*K),D.y=C===void 0?0:ne(C-(fe.top+fe.height/2),-fe.height*K,fe.height*K),j=Y(c.offsetWidth,c.offsetHeight);let Ce=be();Me=Math.min(Math.max(f.x,0)+F*(G?Ce.select:1),Ce.stack),X=Z,te=G,N=Ce.hold},Rn=v=>{let C=X&&ft(),F=be(),G=C?R.x<F.coverUntil:Se||p?.held===!0||N>0;N=Math.max(0,N-v);let Z=it(f,G?Me:0,{omega:G?F.riseSpeed:C?F.coverFadeSpeed:F.fadeSpeed,zeta:1},v),fe=it(x,G||f.x>.004?1:0,{omega:F.spreadSpeed,zeta:1},v);return N>0||Z||fe&&f.x>.004},ro=()=>1+2*vl/Math.max(c?.offsetWidth??1,1),Fo=(v,C)=>{if(!c)return!1;let F=!ft()&&R.x<.004;if(C)return U.x=_.x=$.x=U.v=_.v=$.v=P.v=0,P.x=1,f.x=f.v=x.x=x.v=N=0,p&&(p.grow=1),ve=0,Re=F,ge(""),!1;F&&!Re&&(r&&he.closeSoft>.5||(ve=yl),r&&he.closeSoft<=.5&&f.x<ds&&nn(void 0,void 0,ds-Math.max(f.x,0),!1,!1),r&&ge("in")),F||ge(""),Re=F;let G=ve>0;ve=Math.max(0,ve-v);let Z=(Te||G)&&F?1:0;p&&(p.pull=F);let fe=(Se||p?.held===!0)&&F,K=fe?Math.min(us,ro()):Z?Math.min(xl,ro()):1,Ce=it(U,fe?1:0,So.press,v),Ze=it(_,Z,So.hoverX,v),ye=it($,Z,So.hoverY,v),Fe=it(P,K,So.press,v);p&&(p.grow=P.x);let me=Rn(v);return Ce||Ze||ye||Fe||me||G},Ft=()=>({frost:Je,blur:lt.blur,bendCurve:lt.bendCurve,bendDepth:lt.bendDepth,borderAlpha:kt?bn.alpha:bn.darkAlpha,borderWidth:bn.width,color:Nt,saturation:lt.saturation,borderShade:kt?0:1}),Bo=()=>{if(!c)return null;let v=c.getBoundingClientRect(),C=Math.max(.5,Number(P.x.toFixed(4))),F={x:p?.pulled?.sx??1,y:p?.pulled?.sy??1},G=C===1&&F.x===1&&F.y===1?v:new DOMRect(v.left+(v.width-c.offsetWidth)/2,v.top+(v.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(G.width<2||G.height<2)return null;j=Y(G.width,G.height);let Z=pe(1,Math.min(us,ro()),ne(U.x,-.12,1.15)),fe=G.height*wl,K=no(),Ce=ne(O.x,0,1.1),Ze=Math.round(k.x*128)/128,ye=r?0:Ze;K&&(z=K.top<G.top?-1:1);let Fe=K?Ce*Ie(0,.6,ne(R.x)):0,me={cx:G.left+G.width/2,cy:G.top+G.height/2+z*(Ne.triggerSag*Fe-Ne.triggerJolt*ye)+(r?d*he.throw*Ze:0),hx:(G.width/2*Z+fe*_.x)*F.x-1.5*Fe+3.2*ye,hy:(G.height/2*Z+fe*$.x)*F.y+Fe-2*ye},He,nt=0;if(ct=!1,K&&!r&&!u){let s=ne(R.x,-.04,1.08),m=ne(s),g=z<0?G.top:G.bottom,S=z<0?K.bottom:K.top,y=z<0?K.top:K.bottom,l=z*Ne.panelJolt*ye*Ie(0,.35,m),W=pe(g-z*6,S-z*Ne.neckPull*Ce,Ie(0,bl,m))+l,q=pe(g-z,y,s)+l*.5,J=pe(G.width*.3,K.width/2,s)*(1-.012*ye),le=Math.max(Math.abs(q-W)/2,.5);nt=Ie(0,48,z*(q-g));let ce=1-Ie(2,2.4,G.width/G.height),L=Math.max(pe(Ne.neckSoftness,Ne.smallNeckSoftness,ce)*Ce*Ie(0,90,z*(q-g)),.05);ct=L>2*Math.max(z*(W-(me.cy+z*me.hy)),0),He={x:pe(me.cx,K.left+K.width/2,m)-me.cx,y:(W+q)/2-me.cy,hx:J,hy:le,r:Math.min(pe(Gt,Gt*1.8,Ce),J,le),k:L,neck:{x:0,w:Math.max(G.width*pe(.2,.6,ne(Ce)),ce*G.height*pe(Ne.smallNeck,Ne.smallNeckWide,ne(Ce)))},fade:{amount:ne(Ne.smallEdgeFade)*ce,reach:Ne.smallEdgeReach},material:Ft()}}let mt;if(K&&r&&h){let s=Math.abs(K.height-G.height)>=Math.abs(K.width-G.width),m=R.x,g=A.x,S=ne(1-he.pinch*(m-g),.5,1.3),y=Math.max(pe(pe(Math.min(me.hx,me.hy),me.hx,ne(he.seed)),K.width/2,s?g:m)*(s?S:1),1),l=Math.max(pe(me.hy,K.height/2,s?m:g)*(s?1:S),1),W=pe(me.cx,K.left+K.width/2,s?g:m),q=pe(me.cy,K.top+K.height/2,s?m:g)-d*he.drop*(ne(m)-Math.min(ue.x,ne(m))),J=Math.min(pe(Math.min(y,l),Gt,Ie(Math.min(he.cornersFrom,.99),1,ne(M.x))),y,l),le=Dn();nt=Ie(0,48,2*Math.max(y-me.hx,l-me.hy)),He={x:W-me.cx,y:q-me.cy,hx:y,hy:l,r:J,k:he.gooey>.5?Math.max(he.softness,.05):.05,material:Ft()};let ce=y/(K.width/2),L=l/(K.height/2),ie=Math.sqrt(ce*L);mt={cx:W,cy:q,hx:y,hy:l,r:J,zoomX:pe(1,ne(ie*ne(ce/ie,1/nr,nr),.1,1.5),ne(he.zoom)),zoomY:pe(1,ne(ie*ne(L/ie,1/nr,nr),.1,1.5),ne(he.zoom)),list:le&&{L:K.left+h.clientLeft+le.offsetLeft,T:K.top+h.clientTop+le.offsetTop,W:le.offsetWidth,H:le.offsetHeight}}}let Be;if(K&&u&&h){let s=R.x,m=K.top>=G.bottom-.5||K.bottom<=G.top+.5,g=K.left>=G.right-.5||K.right<=G.left+.5,S=Math.abs(K.left+K.width/2-me.cx)/Math.max(K.width,1),y=Math.abs(K.top+K.height/2-me.cy)/Math.max(K.height,1),l=m===g?y>=S:m,W=ht=>s>=1?s:ht?1-(1-Math.max(s,0))**je.lead:Math.max(s,0)**je.follow,q=W(!l),J=W(l),le=Math.max(pe(me.hx,K.width/2,q),.5),ce=Math.max(pe(me.hy,K.height/2,J),.5),L=pe(me.cx,K.left+K.width/2,q),ie=pe(me.cy,K.top+K.height/2,J),Ee=Math.min(le,ce),oe=ne(s),Ue=pe(Math.min(me.hx,me.hy),Math.min(Gt,Ee),oe),at=Math.min(Ee,Math.max(Ue,2*je.round*Ee)),Ge=Math.min(Ee,pe(Ue,at,1-Ie(je.roundFrom,Math.max(je.roundUntil,je.roundFrom+.01),oe))),Ye=Dn();nt=Ie(0,48,2*Math.max(le-me.hx,ce-me.hy)),He={x:L-me.cx,y:ie-me.cy,hx:le,hy:ce,r:Ge,k:.05,material:Ft()},Be={cx:L,cy:ie,hx:le,hy:ce,r:Ge,list:Ye&&{L:K.left+h.clientLeft+Ye.offsetLeft,T:K.top+h.clientTop+Ye.offsetTop,W:Ye.offsetWidth,H:Ye.offsetHeight}}}let H=ne(R.x),de=K?u?Ie(je.frostFrom,Math.max(je.frostTo,je.frostFrom+.01),H):r?Ie(he.frostFrom,Math.max(he.frostTo,he.frostFrom+.01),ne(M.x)):(1-Ie(0,.35,ne(Ce)))*Ie(.35,.8,H):0,xe={y:me.cy-(G.top+G.height/2),sx:1+(3.2*ye-1.5*Fe)/(G.width/2),sy:1+(Fe-2*ye)/(G.height/2)},We=K?.75*z*Ne.panelJolt*ye*Ie(0,.35,ne(R.x)):0,pt=be(),B=X&&He&&pt.cover>0?Ie(0,1,H):0,re=ne(x.x),ee=r&&te&&he.closeSoft>.5&&!ft(),$e=ee?1-Ie(0,1,H):0,Et=G.height*C*(te?pt.selectReach+pt.selectSpread*re:pt.reach+pt.spread*re),It=f.x>.004?{x:pe(pe(D.x,0,$e),He?.x??0,B),y:pe(pe(D.y-xe.y,0,$e),He?.y??0,B),r:pe(pe(Et,Math.min(Et,G.height*C*he.closeGlowReach),$e),Math.max(Et,2*pt.cover*Math.hypot(He?.hx??0,He?.hy??0)),B),amount:Math.max(0,f.x)*pt.amount*(te&&!ee?Ie(Math.min(pt.selectLeave,.99),1,H):1),blob:X||te?1:0,spill:pt.halo}:void 0,qe={hostLeft:c.clientLeft,hostTop:c.clientTop,left:h?.clientLeft??0,top:h?.clientTop??0},Bt=!!mt&&wt&&(H>=.004||ft()),_t=window.devicePixelRatio||1,Ot=s=>Math.round(s*_t)/_t,Mn={left:Ot(G.left),top:Ot(G.top),right:Ot(G.right),bottom:Ot(G.bottom)},o=!!Be&&de>=.999&&H>=je.labelTo;return{a:G,c:K,sc:C,stretch:F,seam:Mn,body:me,blob:He,t:H,card:de,out:nt,sway:xe,ride:We,lit:It,edge:qe,morph:mt,grow:Be,onPanel:Bt,parted:u?o:r?!!He&&de>=.999:de>0&&!ct}},ao=null,Hn=!1,Oo=()=>(Hn||(Hn=!0,ao=Bo(),queueMicrotask(()=>Hn=!1)),ao),Do=v=>{let C=(H,de,xe,We)=>{H&&(xe===We?H.style.removeProperty(de):H.style.getPropertyValue(de)!==xe&&H.style.setProperty(de,xe))},F=Dn();if(C(c,"--glass-sway-y",`${v.sway.y.toFixed(2)}px`,"0.00px"),C(c,"--glass-sway-sx",v.sway.sx.toFixed(4),"1.0000"),C(c,"--glass-sway-sy",v.sway.sy.toFixed(4),"1.0000"),u){let H=v.grow?Ie(je.labelFrom,Math.max(je.labelTo,je.labelFrom+.01),v.t):0;c&&H>0!="glassMorphing"in c.dataset&&(H>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-H).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(je.labelBlur*H).toFixed(2)}px`,"0.00px");let de=v.grow,xe=de?.list,We=de&&xe?[de.cy-de.hy-xe.T,xe.L+xe.W-(de.cx+de.hx),xe.T+xe.H-(de.cy+de.hy),de.cx-de.hx-xe.L]:null,pt=!!de&&!!We&&Xe>0&&We.some(re=>re>.5);C(F,"--glass-clip",pt?`inset(${We.map(re=>`${re.toFixed(1)}px`).join(" ")} round ${de.r.toFixed(1)}px)`:"","");let B=Xe>0&&Xe<1?je.contentBlur*(1-Xe):0;C(F,"--glass-soft",hs(B,1),"");return}if(!r)return C(F,"--glass-ride-y",`${v.ride.toFixed(2)}px`,"0.00px");let G=Ie(0,he.labelOut,v.t);c&&G>0!="glassMorphing"in c.dataset&&(G>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-G).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(he.labelBlur*G).toFixed(2)}px`,"0.00px");let Z=v.morph,fe=Z?.list,K=(H,de)=>{if(!v.lit)return"";let xe=Math.hypot(H-v.lit.x,de-v.lit.y)/Math.max(v.lit.r,1),We=v.lit.amount*Math.exp(-xe*xe);return We<.02?"":`brightness(${(1+We*Br.lift).toFixed(3)}) drop-shadow(0 0 ${(Br.bloom*Math.min(We,1)).toFixed(1)}px rgb(255 255 255 / ${(Br.alpha*Math.min(We/2,1)).toFixed(3)}))`};if(C(c,"--glass-lit",K(0,0),""),C(F,"--glass-list-lit",Z&&v.lit?.blob?K(Z.cx-v.body.cx,Z.cy-v.body.cy):"",""),!Z||!fe||!v.c||Math.abs(R.x-1)<.001&&Math.abs(A.x-1)<.001&&M.x>.999&&ue.x>.9995){for(let H of ms)C(F,H,"","");return}let Ce=El(Z,(fe.L+fe.W/2-(v.c.left+v.c.width/2))*Z.zoomX,(fe.T+fe.H/2-(v.c.top+v.c.height/2))*Z.zoomY,fe.W/2*Z.zoomX,fe.H/2*Z.zoomY),Ze=Z.zoomX*Ce,ye=Z.zoomY*Ce,Fe=fe.L+fe.W/2,me=fe.T+fe.H/2,He=Z.cx+(Fe-(v.c.left+v.c.width/2))*Ze,nt=Z.cy+(me-(v.c.top+v.c.height/2))*ye,mt=[fe.H/2+(Z.cy-Z.hy-nt)/ye,fe.W/2-(Z.cx+Z.hx-He)/Ze,fe.H/2-(Z.cy+Z.hy-nt)/ye,fe.W/2+(Z.cx-Z.hx-He)/Ze],Be=he.contentBlur*(1-Ie(0,1,ne(M.x)));C(F,"--glass-ride-x",`${(He-Fe).toFixed(2)}px`,""),C(F,"--glass-ride-y",`${(nt-me).toFixed(2)}px`,""),C(F,"--glass-zoom",`${Ze.toFixed(4)} ${ye.toFixed(4)}`,""),C(F,"--glass-clip",`inset(${mt.map(H=>`${H.toFixed(1)}px`).join(" ")} round ${(Z.r/Ze).toFixed(1)}px / ${(Z.r/ye).toFixed(1)}px)`,""),C(F,"--glass-soft",hs(Be,2),"")},Nn=(v,C,F,G,Z=0)=>{let fe=C.a.height*C.sc/ss;return{width:v.W,height:v.H,unit:fe,cx:C.body.cx-v.L,cy:C.body.cy-v.T,hx:C.body.hx,hy:C.body.hy,radius:999,bodyX:0,blob:C.blob,bevel:ss*.42,shadow:.12*pe(.55,1,C.t),shadowSoftness:34*pe(.6,1,C.t),shadowOffset:22*pe(.5,1,C.t),strength:1-Z,tune:{bendCurve:pe(1.6,lt.bendCurve,Z),bendDepth:pe(1,lt.bendDepth,Z),saturation:pe(1,lt.saturation,Z),frostEdge:lt.frostEdge,fresnel:1-Z},color:Z>0?es(Mt,Nt,Z):Mt,border:Z>0?kt?[0,0,0]:[1,1,1]:void 0,borderAlpha:Z>0?Z*(kt?bn.alpha:bn.darkAlpha):void 0,borderWidth:Z>0?bn.width:void 0,surface:wn,edgeClear:.2,cursorLight:Z<.5,glow:C.lit&&(C.blob&&!C.parted&&C.lit.blob?{...C.lit,halo:{around:"blob",amount:C.out*C.lit.spill}}:C.lit),refraction:{paint:K=>{let Ce=ts(wn),Ze=Ce!==F.fill;F.fill=Ce,K.fillStyle=Ce,K.fillRect(0,0,v.W,v.H);let ye=K.canvas,Fe=`${ye.width}:${ye.height}:${v.L}:${v.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,me=performance.now();F.ctx||(F.ctx=F.canvas.getContext("2d"));let He={left:v.L,top:v.T,right:v.L+v.W,bottom:v.T+v.H},nt=F.rigid&&F.size===`${ye.width}:${ye.height}`&&Math.abs(v.L-F.left+scrollX-F.sx)<.05&&Math.abs(v.T-F.top+scrollY-F.sy)<.05&&!F.pinned.some(de=>{let xe=de.getBoundingClientRect();return xe.width>0&&xe.height>0&&xe.right>He.left&&xe.left<He.right&&xe.bottom>He.top&&xe.top<He.bottom}),mt=me-F.at>120,Be=nt&&F.scrolled;F.scrolled=!1;let H=!!F.ctx&&(F.stale||Fe!==F.key&&!nt||!Le&&mt&&!Be);if(clearTimeout(F.timer),F.timer=0,Be&&mt&&!H&&!Le&&rs(de=>F.timer=de,()=>{F.stale=!0,p&&(p.repaint=!0),E&&(E.repaint=!0),b?.wake()}),F.ctx&&H){F.stale=!1,F.key=Fe,F.at=me,F.size=`${ye.width}:${ye.height}`,F.left=v.L,F.top=v.T,F.sx=scrollX,F.sy=scrollY,(F.canvas.width!==ye.width||F.canvas.height!==ye.height)&&(F.canvas.width=ye.width,F.canvas.height=ye.height),F.ctx.setTransform(1,0,0,1,0,0),F.ctx.clearRect(0,0,ye.width,ye.height),F.ctx.setTransform(K.getTransform());let de={pinned:[],touched:!1,loose:!1};Cr(F.ctx,document.body,{origin:{left:v.L,top:v.T},region:He,skip:xe=>xe===c||xe===h||xe.hasAttribute("data-glass-skip"),onStale:()=>{F.stale=!0,G()},found:de}),F.pinned=de.pinned,F.rigid=!de.loose&&!de.touched}return K.save(),K.setTransform(1,0,0,1,0,0),K.drawImage(F.canvas,0,0),K.restore(),H||Ze},refract:44,magnify:0,dispersion:pe(.12,0,Z),blurCenter:.35,blurEdge:2.2,frost:pe(Pt,Je,Z),blur:lt.blur*Z,blurMix:lt.frostMix},screenX:C.body.cx,screenY:C.body.cy}},kn=(v,C)=>({height:C,paint:(F,G)=>{Ya(F,document.body,{left:v.L,top:v.T,width:v.W,height:v.H},G,{skip:Z=>Z===c||Z===h||Z.hasAttribute("data-glass-skip"),onStale:De})}}),so=(v,C)=>v.grow&&v.blob?{cx:v.grow.cx-C.L,cy:v.grow.cy-C.T,hx:v.grow.hx,hy:v.grow.hy,radius:v.grow.r,blob:void 0,glow:v.lit&&{...v.lit,x:v.lit.x-v.blob.x,y:v.lit.y-v.blob.y,halo:void 0},screenX:v.grow.cx,screenY:v.grow.cy}:null,Ho=()=>{if(!c||!b)return;let v=b.resolveColor(ns(c.parentElement));wn=[v[0],v[1],v[2]];let C=.2126*v[0]+.7152*v[1]+.0722*v[2]>.5;if(Mt=C?[1,1,1]:[0,0,0],Pt=is,Je=C?lt.tint:lt.darkTint,Nt=C?[1,1,1]:lt.dark,"glassFill"in c.dataset){let G="glassReady"in c.dataset;G&&delete c.dataset.glassReady;let Z=b.resolveColor(getComputedStyle(c).backgroundColor);G&&(c.dataset.glassReady=""),Z[3]>.02&&(Mt=[Z[0],Z[1],Z[2]],Pt=1,Je=dl,Nt=Mt,C=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2]>.5)}kt=C;let F=C?"light":"dark";if(c.dataset.glassTone!==F&&(c.dataset.glassTone=F),h){h.dataset.glassTone!==F&&(h.dataset.glassTone=F),Gt=parseFloat(getComputedStyle(h).borderTopLeftRadius)||24;let G=`${c.offsetWidth}px`;e&&h.style.width!==G&&(h.style.width=G)}},vn=v=>{let C=v?.parentElement,F=v?.getContext("2d");if(b=Lo(),!v||!C||!F||!b)return()=>{};let G=b;c=C,C.dataset.glassAnchor="",a&&(C.dataset.glassTempo=a);let Z=fs(),fe=[Z],K=(B,re)=>{let ee=ft()?1:0,$e=!!no();if(re)return R.x=A.x=M.x=ue.x=ee,R.v=A.v=M.v=ue.v=O.x=O.v=k.x=k.v=0,Wt=!1,tt(ee,B,!0),Ve=[],_e=null,ee||Kt(),Le=!1;if(ee&&R.x===0&&!ke){!Se&&!N&&f.x<.08&&nn(void 0,void 0,1,!1,!0);for(let s of[...fe,yn])s&&(s.stale=!0);Ve=[],tn=0}if(u){if(ke=!!ee,ee&&!$e)return Le=!0;let s=ee?{omega:2*Math.PI/Math.max(i()?To.menu.open:je.open,.05),zeta:1-ne(je.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(i()?To.menu.close:je.close,.05),zeta:1-ne(je.closeBounce,0,.95)};return Le=it(R,ee,s,B),tt(ee,B,!1),!ee&&R.x<=.012&&Math.abs(R.v)<=.15?(R.x=R.v=0,ae||(ae=!0,tt(0,B,!0),Kt(),De()),Le=!1):ae=!1,Le}if(i()){let s=r?To.morph:To.stretch;B*=ee?s.open:s.close}if(ee)T=0,Wt=!1;else if(r&&_e===null&&R.x>.004&&T<he.closeDelay)return T+=B,Le=!0;let Et=r&&he.closeSoft>.5;if(!ee&&_e===null&&Ve.length>1&&R.x>.004&&!Et){let s=(h?.querySelectorAll(Fr).length??0)*Ne.itemsGap+Ne.itemsFade,m=Ve.length-1,g=S=>r?Math.abs(S.open-1)<.012&&Math.abs(S.cross-1)<.012&&S.calm>.95&&Math.abs(S.rc)<.01&&S.drop>.995:S.open>=.995&&S.bridge<=.02&&S.reveal>=s;for(;m>0&&g(Ve[m]);)m--;_e=Ve[Math.min(m+1,Ve.length-1)].t}if(ee&&_e!==null){let s=_e;Ve=Ve.filter(m=>m.t<=s),tn=s,_e=null,R.v=A.v=M.v=O.v=k.v=0,ke=R.x>.02}if(_e!==null){if(_e-=B*(r?he.closePace:Ne.closeSpeed/Math.max(Ne.openSpeed,.1)),_e<=0)return _e=null,Ve=[],R.x=R.v=A.x=A.v=M.x=M.v=ue.x=ue.v=O.x=O.v=k.x=k.v=0,ke=Rt=ut=!1,tt(0,B,!0),oo(),Kt(),De(),Le=Wt;let s=Ve.length-2;for(;s>0&&Ve[s].t>_e;)s--;let m=Ve[s],g=Ve[s+1],S=ne((_e-m.t)/Math.max(g.t-m.t,1e-4));return R.x=pe(m.open,g.open,S),O.x=pe(m.bridge,g.bridge,S),k.x=pe(m.rc,g.rc,S),A.x=pe(m.cross,g.cross,S),M.x=pe(m.calm,g.calm,S),ue.x=pe(m.drop,g.drop,S),ue.v=0,R.v=A.v=M.v=O.v=k.v=0,Rt=m.snapped,ut=ct,tt(0,B,!1,pe(m.reveal,g.reveal,S)),Le=!0}if(r){let s={omega:Et?he.closeSpeed:he.openSpeed*1.5,zeta:1},m=Math.max(he.weight,.1);ee&&!ke&&(ke=!0,R.x>.02?V=Math.max(he.openDelay,he.dropDelay):(V=0,k.v+=he.kick/m)),ee||(ke=!1);let g=ee===1&&V<he.openDelay;ee&&(V+=B);let S=g||it(R,ee,ee?{omega:he.openSpeed,zeta:he.openDamping}:s,B),y=g||it(A,ee,ee?{omega:he.crossSpeed,zeta:he.crossDamping}:s,B),l=g||it(M,ee,ee?{omega:he.calmSpeed,zeta:1}:s,B),W=ee===1&&V>=he.dropDelay,q=ee===1&&!W||it(ue,W?1:ee,ee?{omega:he.dropSpeed,zeta:Math.min(he.dropDamping,1)}:s,B),J=it(k,0,ee||Wt?{omega:he.swingSpeed/Math.sqrt(m),zeta:Math.min(he.swingDamping,.999)}:s,B);return J&&Math.abs(k.x)<.006&&Math.abs(k.v)<.02&&(k.x=k.v=0,J=!1),tt(ee,B,!1),!ee&&Math.max(R.x,A.x,M.x)<.004?((R.x||A.x||M.x)&&(oo(),J=Wt),R.x=R.v=A.x=A.v=M.x=M.v=ue.x=ue.v=0,J||(k.x=k.v=0,Wt=!1),(Wt||!ae)&&(Kt(),De()),ae=!Wt,Le=Wt):(ae=!1,Le=S||y||l||J||q,ee&&Le&&Ve.length<1500&&(tn+=B,Ve.push({t:tn,open:R.x,bridge:0,rc:k.x,reveal:dt,snapped:!1,cross:A.x,calm:M.x,drop:ue.x})),Le)}let It=Math.max(Ne.weight,.1),qe=Ne.kick/It,Bt=it(R,ee,ee?{omega:Ne.openSpeed,zeta:Ne.openDamping}:{omega:Ne.closeSpeed,zeta:.7},B),_t=$e&&(ee?R.x<Ne.detachAt:!0),Ot=it(O,_t?1:0,_t||!ee?pl:Rt?gl:{omega:Ne.snapSpeed,zeta:1},B);ee&&!ke&&R.x>.02&&(ke=!0,k.v+=qe*.5),ee||(ke=Rt=!1),ut&&!ct&&ee&&!Rt&&(Rt=!0,k.v+=qe),!ut&&ct&&!ee&&(k.v+=qe*.5),ut=ct;let Mn=it(k,0,{omega:Ne.recoilSpeed/Math.sqrt(It),zeta:Math.min(Ne.recoilDamping,.999)},B);Mn&&Math.abs(k.x)<.006&&Math.abs(k.v)<.02&&(k.x=k.v=0,Mn=!1);let o=tt(ee,B,!1);return!ee&&R.x<.004&&Kt(),Le=Bt||Ot||Mn||o,ee&&Le&&Ve.length<1500&&(tn+=B,Ve.push({t:tn,open:R.x,bridge:O.x,rc:k.x,reveal:dt,snapped:Rt,cross:0,calm:0,drop:0})),Le},Ce={canvas:v,ctx:F,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(B,re)=>{let ee=ft(),$e=re||ee!==we&&se;we=ee;let Et=K(B,$e);return Fo(B,$e)||Et},lens:B=>{B&&Ho();let re=Oo();if(!re||(Do(re),re.onPanel||re.grow&&re.parted&&wt))return null;let{a:ee}=re,$e=r?Math.ceil(Math.abs(he.throw)*he.kick/(Math.sqrt(Math.max(he.weight,.1))*Math.max(he.swingSpeed,1))):0,Et=Math.ceil(Math.max(0,re.stretch.x-1)*ee.width*.5),It=Math.ceil(Math.max(0,re.stretch.y-1)*ee.height*.5),qe={L:Math.floor(ee.left-tr-Et),T:Math.floor(ee.top-tr-$e-It),W:Math.ceil(ee.width+2*(tr+Et))+1,H:Math.ceil(ee.height*1.8+2*(tr+It)+$e)+1},Bt=re.sc*re.stretch.x,_t=re.sc*re.stretch.y;Qe(v,"transform-origin",`${ee.left+ee.width/2-qe.L}px ${ee.top+ee.height/2-qe.T}px`),Qe(v,"scale",Bt===1&&_t===1?"":Bt===_t?(1/Bt).toFixed(6):`${(1/Bt).toFixed(6)} ${(1/_t).toFixed(6)}`);let Ot=hl;return Qe(v,"clip-path",re.c&&wt&&!re.parted?`inset(${re.seam.top-qe.T-Ot}px ${qe.L+qe.W-re.seam.right-Ot}px ${qe.T+qe.H-re.seam.bottom-Ot}px ${re.seam.left-qe.L-Ot}px)`:""),{...Nn(qe,re,Z,De,re.grow?re.card:0),reflection:kn(qe,ee.height),blob:re.parted?void 0:re.blob,...so(re,qe),left:qe.L-ee.left-re.edge.hostLeft,top:qe.T-ee.top-re.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,C.dataset.glassReady="")},lost:()=>{Yt=!1,delete C.dataset.glassReady,Ce.grow=1,delete C.dataset.glassMorphing,h&&(h.dataset.glassOff=""),Kt()}};p=Ce;let Ze=()=>C.matches(":disabled, [aria-disabled='true']"),ye=B=>{Ze()||B.button>0||On.has(B)||(Se=!0,nn(B.clientX,B.clientY),De())},Fe=()=>{Se=!1,De()},me=null,He=B=>{if(On.has(B)||B.button!==0||B.pointerType==="touch"||!(B.target instanceof Element))return;let re=B.target.closest("[aria-haspopup]");!re||!C.contains(re)||re.matches(":disabled, [data-disabled], [aria-disabled='true']")||re.getAttribute("aria-expanded")==="true"||ft()||(B.stopPropagation(),me={id:B.pointerId,control:re},ye(B))},nt=B=>{let re=me;if(!re||B.pointerId!==re.id||(me=null,Se=!1,De(),B.type!=="pointerup"||!(B.target instanceof Node)||!re.control.contains(B.target)))return;let ee=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:B.pointerId,pointerType:B.pointerType,isPrimary:B.isPrimary,button:0,buttons:1,pressure:.5,width:B.width,height:B.height,clientX:B.clientX,clientY:B.clientY,screenX:B.screenX,screenY:B.screenY,ctrlKey:B.ctrlKey,shiftKey:B.shiftKey,altKey:B.altKey,metaKey:B.metaKey});On.add(ee),re.control.dispatchEvent(ee),De()},mt=B=>{B.pointerType!=="mouse"||Ze()||(Te=!0,De())},Be=()=>{Se=Te=!1,De()},H=()=>{se=!0},de=()=>{se=!1};addEventListener("keydown",H,{capture:!0}),addEventListener("pointerdown",de,{capture:!0}),C.addEventListener("pointerdown",He,{capture:!0}),addEventListener("pointerup",nt,{capture:!0}),addEventListener("pointercancel",nt,{capture:!0}),C.addEventListener("pointerdown",ye),C.addEventListener("pointerup",Fe),C.addEventListener("pointercancel",Fe),C.addEventListener("pointerenter",mt),C.addEventListener("pointerleave",Be);let xe=new IntersectionObserver(([B])=>{Ce.visible=B.isIntersecting,De()});xe.observe(C);let We=new ResizeObserver(De);We.observe(C);let pt=B=>{if(!(B.target instanceof Element))for(let re of[...fe,yn])re&&(re.scrolled=!0);p&&(p.repaint=!0),E&&(E.repaint=!0),G.wake()};return addEventListener("scroll",pt,{passive:!0,capture:!0}),G.add(Ce),()=>{removeEventListener("keydown",H,{capture:!0}),removeEventListener("pointerdown",de,{capture:!0}),C.removeEventListener("pointerdown",He,{capture:!0}),removeEventListener("pointerup",nt,{capture:!0}),removeEventListener("pointercancel",nt,{capture:!0}),C.removeEventListener("pointerdown",ye),C.removeEventListener("pointerup",Fe),C.removeEventListener("pointercancel",Fe),C.removeEventListener("pointerenter",mt),C.removeEventListener("pointerleave",Be);for(let B of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])C.style.removeProperty(B);delete C.dataset.glassAnchor,delete C.dataset.glassMorphing,ge(""),Se=Te=!1,G.remove(Ce),F.clearRect(0,0,v.width,v.height),xe.disconnect(),We.disconnect(),removeEventListener("scroll",pt,{capture:!0});for(let B of fe)clearTimeout(B.timer);delete C.dataset.glassReady,delete C.dataset.glassTone,p=null,c=null}},yn=null;return{setTrigger:vn,setPanel:(v,C,F)=>{let G=v?.parentElement,Z=v?.getContext("2d");if(!v||!G||!Z)return()=>{};let fe=Lo();if(!fe)return G.dataset.glassOff="",()=>{};b=fe,h=G,w=C;let K=yn=fs(),Ce={canvas:v,ctx:Z,dirty:!0,visible:G.hasAttribute("data-open"),choices:u,step:()=>Le,lens:Be=>{Be&&Ho();let H=Oo();if(!H?.c||H.t<.004&&!ft())return wt=!1,null;let{a:de,c:xe}=H,We=Math.floor(Math.min(de.left,xe.left)-Pr),pt=r?d*he.drop:0,B=Math.floor(Math.min(de.top,xe.top)-Pr-Math.max(pt,0)),re={L:We,T:B,W:Math.ceil(Math.max(de.right,xe.right)+Pr-We),H:Math.ceil(Math.max(de.bottom,xe.bottom)+fl+Math.max(-pt,0)-B)},ee=H.seam.left-We,$e=H.seam.top-B;if(Qe(v,"clip-path",H.parted||H.morph?"":`path(evenodd,"M0 0H${re.W}V${re.H}H0Z M${ee} ${$e}H${H.seam.right-We}V${H.seam.bottom-B}H${ee}Z")`),F&&H.blob){let qe=H.body.cx+H.blob.x,Bt=H.body.cy+H.blob.y;Qe(F,"inset",`${(Bt-H.blob.hy-xe.top-H.edge.top).toFixed(1)}px ${(xe.right-qe-H.blob.hx-H.edge.left).toFixed(1)}px ${(xe.bottom-Bt-H.blob.hy-H.edge.top).toFixed(1)}px ${(qe-H.blob.hx-xe.left-H.edge.left).toFixed(1)}px`),Qe(F,"border-radius",`${H.blob.r.toFixed(1)}px`),Qe(F,"opacity",H.out.toFixed(3))}let Et=H.parted&&H.blob&&!H.grow?{cx:H.body.cx+H.blob.x-re.L,cy:H.body.cy+H.blob.y-re.T,hx:H.blob.hx,hy:H.blob.hy,radius:H.blob.r,blob:void 0,glow:H.lit&&H.lit.blob?{...H.lit,x:H.lit.x-H.blob.x,y:H.lit.y-H.blob.y,halo:{around:"body",amount:H.out*H.lit.spill}}:void 0,screenX:H.body.cx+H.blob.x,screenY:H.body.cy+H.blob.y}:{},It=!H.parted&&!H.morph&&p?p:void 0;return H.grow?{...Nn(re,H,K,De,H.card),...so(H,re),reflection:H.parted?void 0:kn(re,de.height),lightOf:It,left:We-xe.left-H.edge.left,top:B-xe.top-H.edge.top}:{...Nn(re,H,K,De,H.parted?1:H.morph?H.card:0),...Et,lightOf:It,left:We-xe.left-H.edge.left,top:B-xe.top-H.edge.top}},drawn:()=>{wt||(wt=!0,p&&(p.dirty=!0))},lost:()=>{G.dataset.glassOff=""}};E=Ce;let Ze=Be=>!!Be&&!Be.matches("[data-disabled], [aria-disabled='true']"),ye=Be=>{Be.button>0||!(Be.target instanceof Element)||!Ze(Be.target.closest(ls))||(nn(Be.clientX,Be.clientY,1,!0),De())},Fe=Be=>{if(Be.key!=="Enter"&&Be.key!==" ")return;let H=document.activeElement?.closest(ls)??G.querySelector(`${Fr}[data-highlighted]`);if(!Ze(H)||!G.contains(H))return;let de=H.getBoundingClientRect();nn(de.left+de.width/2,de.top+de.height/2,1,!0),De()};G.addEventListener("pointerdown",ye),G.addEventListener("keydown",Fe);let me=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,He=new MutationObserver(Be=>{let H=(G.getAttribute("style")??"").replace(me,"");if(Be.every(de=>de.attributeName==="style")){Be.some(de=>(de.oldValue??"").replace(me,"")!==H)&&(p&&(p.repaint=!0),Ce.repaint=!0,fe.wake());return}ft()&&(Ce.visible=!0),De()});He.observe(G,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let nt=new ResizeObserver(De);nt.observe(G);let mt=new IntersectionObserver(([Be])=>{Ce.visible=Be.isIntersecting,De()});return mt.observe(G),fe.add(Ce),De(),()=>{fe.remove(Ce),G.removeEventListener("pointerdown",ye),G.removeEventListener("keydown",Fe),Z.clearRect(0,0,v.width,v.height),He.disconnect(),nt.disconnect(),mt.disconnect(),delete G.dataset.glassTone,E=null,clearTimeout(K.timer),yn=null,wt=!1,h=null,w=null,De()}},setTempo:v=>{a=v,c&&(v?c.dataset.glassTempo=v:delete c.dataset.glassTempo)}}}var Sl=":is([role=listbox],[role=menu],[data-glass-list])",Tl=":is([role=option],[role=menuitem],[data-glass-item])",bs="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",Dr=new WeakMap;function Ll(){if(as(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=ps,document.head.appendChild(e)}var xs=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function ws(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function vs(e,t){if(Dr.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(Sl)||!Lo())return!1;Ll();let n=gs(!1,"stretch","top"),a=(k,A)=>{let M=document.createElement(k);return M.setAttribute("aria-hidden","true"),A&&(M.style.cssText=A),M},i=a("canvas",bs);t.dataset.glassHost="",t.insertBefore(i,t.firstChild);let r=n.setTrigger(i),u=a("canvas",bs),d=a("span"),b=a("span");d.dataset.glassHold="",b.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(b),e.prepend(d),e.prepend(u),e.querySelectorAll(Tl).forEach((k,A)=>k.style.setProperty("--glass-i",String(A)));let c=t.getBoundingClientRect(),h=e.getBoundingClientRect();e.dataset.side=h.top>=c.top?"bottom":"top";let w=n.setPanel(u,d,b);e.dataset.open="";let p=!1,E=()=>{p||(p=!0,R.disconnect(),O.disconnect(),w(),r(),i.remove(),u.remove(),d.remove(),b.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,Dr.delete(e))},R=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let k=d.getAnimations(),A=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!k.length){A();return}Promise.all(k.map(M=>M.finished.catch(()=>{}))).then(A)})))});R.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let O=new MutationObserver(()=>{e.isConnected||E()});return O.observe(document.body,{childList:!0,subtree:!0}),Dr.set(e,E),!0}var Jn=null;function Rl(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(xs()){let r=ws(e);if(r&&vs(e,r))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let a=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),i=e.getBoundingClientRect();if(a&&!a.contains(e)&&!e.contains(a)&&i.width>0){let r=a.getBoundingClientRect(),u=t/i.width,d=n/i.height,b=Math.min(t,Math.max(40,r.width*u)),c=Math.min(n,Math.max(32,r.height*d)),h=Math.min(t-b,Math.max(0,(r.left-i.left)*u)),w=(r.top-i.top)*d,p=Math.min(parseFloat(getComputedStyle(a).borderTopLeftRadius)||c/2,c/2,40),E=e.style,R=w>n-c,O=0,k=0,A=0;w<0?(O=0,k=n-c,A=w):R?(O=n-c,k=0,A=(r.bottom-i.bottom)*d):(O=w,k=n-c-w),E.setProperty("--ut0",`${O}px`),E.setProperty("--ur0",`${t-b-h}px`),E.setProperty("--ub0",`${k}px`),E.setProperty("--ul0",`${h}px`),E.setProperty("--urd0",`${p}px`),E.setProperty("--uy0",`${A}px`),R&&e.setAttribute("data-up","");let M=O;E.setProperty("--uf",`inset(${M}px ${t-b-h}px ${n-c-M}px ${h}px round ${p}px)`),document.documentElement.dataset.neck!=="on"&&(a.hasAttribute("aria-haspopup")||a.hasAttribute("data-open"))&&!a.closest(".bt-triplay, .bt-btngroup")&&a.setAttribute("data-held","")}else{let r=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!r||r.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(r[0]))),d=Math.min(n,Math.max(0,parseFloat(r[1]))),b=Math.min(64,t),c=Math.min(40,n),h=Math.min(t-b,Math.max(0,u-b/2)),w=Math.min(n-c,Math.max(0,d-c/2));e.style.setProperty("--uf",`inset(${w}px ${t-b-h}px ${n-c-w}px ${h}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var kl=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function ys(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function Ms(e){typeof document>"u"||(e&&!Jn?(Jn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(a=>kl(a).forEach(i=>{(i.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&Rl(i)})),n.removedNodes.length&&ys()}),Jn.observe(document.body,{childList:!0,subtree:!0})):!e&&Jn&&(Jn.disconnect(),Jn=null,ys()))}var Qn=null;function Cl(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var Ss=new WeakMap,Hr=null,Ln=null;function Al(e,t){let n=getComputedStyle(e).clipPath,a=/inset\(([^)]*)\)/.exec(n),i={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!a)return i;let r=a[1].split("round")[0].trim().split(/\s+/),u=(w,p)=>w?w.endsWith("%")?parseFloat(w)/100*p:parseFloat(w)||0:0,[d,b,c,h]=[r[0],r[1]??r[0],r[2]??r[0],r[3]??r[1]??r[0]];return i.t+=u(d,t.height),i.r-=u(b,t.width),i.b-=u(c,t.height),i.l+=u(h,t.width),i}function Es(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Hr&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&or(e,Hr,"close");return}let t=Cl();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,a=n.getBoundingClientRect(),i=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let r=e.offsetParent,u=r?r.getBoundingClientRect():null,d=new DOMRect((u?u.left+r.clientLeft-r.scrollLeft:0)+e.offsetLeft,(u?u.top+r.clientTop-r.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),b=d.top>=a.bottom-1,c=d.bottom<=a.top+1;if(!b&&!c||(b?d.top-a.bottom:a.top-d.bottom)>80)return;let w={trig:t,bodyEl:n,T:a,TB:i,M:d,dir:b?1:-1};Ss.set(e,w),Hr=w,or(e,w,"open")})}function or(e,t,n){if(Ln&&Ln.menu===e&&Ln.mode===n)return;Ln?.stop();let{bodyEl:a,trig:i,T:r,TB:u,M:d,dir:b}=t,c=a===i?r:u,h=48,w=Math.floor(Math.min(c.left,d.left)-h),p=Math.floor(Math.min(c.top,d.top)-h),E=Math.ceil(Math.max(c.right,d.right)+h),R=Math.ceil(Math.max(c.bottom,d.bottom)+h),O=E-w,k=R-p,A=document.createElement("canvas");A.width=O,A.height=k,A.setAttribute("aria-hidden","true"),A.style.cssText=`position:fixed;left:${w}px;top:${p}px;width:${O}px;height:${k}px;pointer-events:none;z-index:9`;let M=A.getContext("2d");if(!M)return;let V=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ue=(se,we)=>{let ve=getComputedStyle(se).backgroundColor;return V.clearRect(0,0,1,1),V.fillStyle=ve==="rgba(0, 0, 0, 0)"?we:ve,V.fillRect(0,0,1,1),[...V.getImageData(0,0,1,1).data]},T=ue(e,"rgb(120 120 130 / 0.5)"),ae=ue(i,"rgba(0,0,0,0)");ae[3]<40&&(ae=ue(a,"rgb(120 120 130 / 0.5)")),ae[3]<40&&(ae=T);let U=(se,we)=>Math.min(parseFloat(getComputedStyle(se).borderTopLeftRadius)||we,9999),_=Math.min(U(i,12),c.height/2,c.width/2),$=Math.min(U(e,24),d.height/2,d.width/2),P=c.left+c.width/2-w,f=c.top+c.height/2-p,x=c.width/2,D=c.height/2,N=(se,we,ve,Re,Le,ct,ut)=>{let ke=Math.abs(se-ve)-Le+ut,Rt=Math.abs(we-Re)-ct+ut;return Math.hypot(Math.max(ke,0),Math.max(Rt,0))+Math.min(Math.max(ke,Rt),0)-ut},X=(se,we,ve)=>{if(ve<=.05)return Math.min(se,we);let Re=Math.max(ve-Math.abs(se-we),0)/ve;return Math.min(se,we)-Re*Re*ve*.25},te=M.createImageData(O,k),Q=te.data;if(document.body.appendChild(A),a===i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let se=d.left+d.width/2-(r.left+r.width/2),we=d.top+d.height/2-(r.top+r.height/2),ve=Math.hypot(se,we)||1,Re=Math.abs(se)/ve,Le=Math.abs(we)/ve,ct=`${se>0?"0%":se<0?"100%":"50%"} ${we>0?"0%":we<0?"100%":"50%"}`,ut=1+.1*Re,ke=1+.1*Le;i.animate([{transform:"none"},{transform:`scale(${ut}, ${ke})`,offset:.35},{transform:`scale(${1-.03*Re}, ${1-.03*Le})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),i.style.transformOrigin=ct}let ge=performance.now(),j=n==="open"?950:460,Y=(se,we,ve)=>{let Re=Math.min(1,Math.max(0,(ve-se)/(we-se)));return Re*Re*(3-2*Re)},be=64,Me=!1,Te=()=>{Me=!0,A.remove(),Ln&&Ln.cv===A&&(Ln=null)};Ln={cv:A,stop:Te,menu:e,mode:n};let Se=se=>{if(Me)return;let we=Math.min(1,(se-ge)/j);if(we>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){Te();return}let ve=n==="open"?we:1-we,Re=be*(1-Y(.2,1,ve))+.05;n==="close"&&(A.style.opacity=String(1-Y(.82,1,we)));let Le=Al(e,e.getBoundingClientRect()),ct=Le.l-w,ut=Le.r-w,ke=Le.t-p,Rt=Le.b-p,Ve=(ct+ut)/2,tn=(ke+Rt)/2,_e=Math.max((ut-ct)/2,.5),wt=Math.max((Rt-ke)/2,.5),Yt=Math.min($,_e,wt),z=.8,wn=ve<.5?0+ve*2:1;for(let Mt=0;Mt<k;Mt++)for(let Pt=0;Pt<O;Pt++){let Je=(Mt*O+Pt)*4,Nt=N(Pt+.5,Mt+.5,P,f,x,D,_);if(Nt<=0||Nt>Re+2||Pt+.5<P-x||Pt+.5>P+x){Q[Je+3]=0;continue}let kt=N(Pt+.5,Mt+.5,Ve,tn,_e,wt,Yt);if(kt<=0||kt>Re+2){Q[Je+3]=0;continue}let Gt=X(Nt,kt,Re);if(Gt>z){Q[Je+3]=0;continue}let ft=Math.min(1,Math.max(0,.5-Gt)),Kt=Nt/(Nt+kt),dt=.16+.9*Math.exp(-Math.pow((Kt-wn)/.22,2)),Xe=Math.max(0,1-Math.abs(Gt+.4)/1.2)*dt,Pe=Y(.4,1,Kt),ze=ae[0]+(T[0]-ae[0])*Pe,tt=ae[1]+(T[1]-ae[1])*Pe,ln=ae[2]+(T[2]-ae[2])*Pe,Qe=ae[3]+(T[3]-ae[3])*Pe,cn=ft*Math.max(Qe/255,.62);Q[Je]=ze+(255-ze)*Xe*.6,Q[Je+1]=tt+(255-tt)*Xe*.6,Q[Je+2]=ln+(255-ln)*Xe*.6,Q[Je+3]=Math.round(255*Math.min(1,cn+Xe*.35*(ft>0?1:.6)))}M.putImageData(te,0,0),requestAnimationFrame(Se)};requestAnimationFrame(Se)}function Ts(e){typeof document>"u"||(e&&!Qn?(Qn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let a=n.target;if(!a.classList.contains("bt-menu"))continue;let i=Ss.get(a);a.hasAttribute("data-leaving")?i&&or(a,i,"close"):n.oldValue!==null&&(i?or(a,i,"open"):Es(a));continue}n.addedNodes.forEach(a=>{a instanceof HTMLElement&&(a.matches(".bt-menu")?[a]:[...a.querySelectorAll(".bt-menu")]).forEach(Es)})}}),Qn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Qn&&(Qn.disconnect(),Qn=null))}var Pl='input.bt-range:not([aria-label="Seek"])',Zn=new Map,rr=null,Ro=!1;function Fl(e){let t=Number(e.value),n=Number(e.min||0),a=Number(e.max||100);return a<=1&&n>=0?`${Math.round(t/(a||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function Bl(e){if(Zn.has(e)||!e.parentElement||e.disabled)return;let t=e.classList.contains("bt-range-v"),n=()=>{let E=e.style.getPropertyValue("--p0").trim();return E.endsWith("%")?Math.min(1,Math.max(0,parseFloat(E)/100)):0},a=!!e.style.getPropertyValue("--p0"),i=e.parentElement,r=document.createElement("div");r.className=t?"bt-m3s v":"bt-m3s",a&&r.setAttribute("data-c",""),r.setAttribute("aria-hidden","true"),r.innerHTML='<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';let u=document.createElement("b");u.className="bt-m3s-v",getComputedStyle(i).position==="static"&&(i.style.position="relative"),e.after(r);let d=()=>{let E=Number(e.min||0),R=Number(e.max||100),O=R>E?Math.min(1,Math.max(0,(Number(e.value)-E)/(R-E))):0,k=t?e.offsetHeight:e.offsetWidth;r.style.setProperty("--f",String(O)),r.style.setProperty(t?"--H":"--W",`${k}px`),r.style.setProperty("--zp",`${n()*k}px`),u.textContent=Fl(e);let A=e.getBoundingClientRect();t?(u.style.left=`${A.left+A.width/2-18}px`,u.style.top=`${A.bottom-O*A.height}px`):(u.style.left=`${A.left+O*A.width}px`,u.style.top=`${A.top+A.height/2-14-8-44}px`)},b=()=>{t?(r.style.left=`${e.offsetLeft+e.offsetWidth/2}px`,r.style.top=`${e.offsetTop}px`,r.style.height=`${e.offsetHeight}px`):(r.style.left=`${e.offsetLeft}px`,r.style.top=`${e.offsetTop+e.offsetHeight/2}px`,r.style.width=`${e.offsetWidth}px`),d()};b();let c=()=>{r.setAttribute("data-pressed",""),u.className=t?"bt-m3s-v vv on":"bt-m3s-v on",u.isConnected||(e.closest("[data-ui]")??document.body).appendChild(u),d()},h=()=>{r.removeAttribute("data-pressed"),u.className=t?"bt-m3s-v vv":"bt-m3s-v"};e.addEventListener("pointerdown",c),e.addEventListener("input",d),e.addEventListener("change",d),e.addEventListener("keydown",c),e.addEventListener("keyup",h),window.addEventListener("pointerup",h,!0),window.addEventListener("pointercancel",h,!0);let w=new ResizeObserver(b);w.observe(e),w.observe(i);let p=new MutationObserver(d);p.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]}),e.setAttribute("data-m3s",""),Zn.set(e,{dispose:()=>{w.disconnect(),p.disconnect(),e.removeEventListener("pointerdown",c),e.removeEventListener("input",d),e.removeEventListener("change",d),e.removeEventListener("keydown",c),e.removeEventListener("keyup",h),window.removeEventListener("pointerup",h,!0),window.removeEventListener("pointercancel",h,!0),e.removeAttribute("data-m3s"),r.remove(),u.remove(),Zn.delete(e)}})}var Nr=()=>{for(let[e]of Zn)e.isConnected||Zn.get(e)?.dispose();Ro&&document.querySelectorAll(Pl).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&Sn(t)?.effects?.includes("m3e-slider")&&Bl(e)})},Ls=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(d=>{d!==e.target&&d.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),a=Number(t.min||0),i=Number(t.max||100),r=i>a?(Number(t.value)-a)/(i-a):0;Math.hypot(e.clientX-(n.left+r*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function Rs(e){if(typeof document>"u"||e===Ro){Ro&&Nr();return}Ro=e,Ro?(rr=new MutationObserver(Nr),rr.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",Ls,!0),Nr()):(rr?.disconnect(),rr=null,window.removeEventListener("pointermove",Ls,!0),[...Zn.values()].forEach(t=>t.dispose()))}var Ol='input.bt-range[aria-label="Seek"]',Dl="http://www.w3.org/2000/svg",eo=32,Hl=3.2,ks=5,Cs=7,Gr=8.2,Nl=9,As=.11,Ir=40,Ps=1.5,Gl=40,to=new Map,ko=null,Co=!1,Il=0,xn=(e,t={})=>{let n=document.createElementNS(Dl,e);for(let[a,i]of Object.entries(t))n.setAttribute(a,i);return n};function $l(e){let t=e.parentElement;if(to.has(e)||!t)return;let n=`m3seek${Il++}`,a=xn("svg",{class:"bt-m3seek","aria-hidden":"true",height:String(eo)}),i=xn("defs"),r=xn("mask",{id:n,maskUnits:"userSpaceOnUse"}),u=xn("rect",{fill:"#fff",x:"-20",y:"-20",height:String(eo+40)}),d=xn("path",{fill:"#000",stroke:"#000","stroke-linejoin":"round"});r.append(u,d),i.append(r);let b=xn("g",{mask:`url(#${n})`}),c=xn("path",{class:"rest",fill:"none","stroke-linecap":"round"}),h=xn("path",{class:"played",fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});b.append(c,h);let w=xn("path",{class:"handle"});a.append(i,b,w),getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(a);let p={bar:4,grow:0,bloom:0,amp:0,rot:0,phase:0},E=NaN,R=!1,O=null,k=!1,A=0,M=0,V=0,ue=4,T=()=>e.hasAttribute("data-playing"),ae=()=>{let be=Number(e.min||0),Me=Number(e.max||100);return Me>be?Math.min(1,Math.max(0,(Number(e.value)-be)/(Me-be))):0},U=()=>{V=e.offsetWidth,a.style.left=`${e.offsetLeft}px`,a.style.top=`${e.offsetTop+e.offsetHeight/2-eo/2}px`,a.setAttribute("width",String(V)),a.setAttribute("viewBox",`0 0 ${V} ${eo}`),u.setAttribute("width",String(V+40)),r.setAttribute("x","-20"),r.setAttribute("y","-20"),r.setAttribute("width",String(V+40)),r.setAttribute("height",String(eo+40))},_=(be,Me,Te,Se,se)=>{let we="";for(let ve=0;ve<=120;ve++){let Re=ve/120*Math.PI*2,Le=Te*(1+Se*Math.cos(Nl*(Re+se)));we+=`${ve?"L":"M"}${(be+Le*Math.cos(Re)).toFixed(2)} ${(Me+Le*Math.sin(Re)).toFixed(2)}`}return`${we}Z`},$=()=>{if(!V)return;let be=eo/2,Me=ks+(Cs-ks)*p.grow+(Gr-Cs)*p.bloom,Te=Me*(1+As*p.bloom),Se=Math.min(V-Te,Math.max(Te,ae()*V));p.bloom>.2&&Number.isFinite(E)&&(p.rot+=(Se-E)/Me),E=Se;let se=p.bar/2,we=_(Se,be,Me,As*p.bloom,p.rot);w.setAttribute("d",we),d.setAttribute("d",we),d.setAttribute("stroke-width",String(Hl*2)),c.setAttribute("d",`M${se} ${be}L${V-se} ${be}`),c.setAttribute("stroke-width",String(p.bar));let ve=`M${se} ${be+p.amp*Math.sin(2*Math.PI*(se-p.phase)/Ir)}`;for(let Re=se+3;Re<Se;Re+=3)ve+=`L${Re.toFixed(1)} ${(be+p.amp*Math.sin(2*Math.PI*(Re-p.phase)/Ir)).toFixed(2)}`;ve+=`L${Math.max(Se,se)} ${(be+p.amp*Math.sin(2*Math.PI*(Se-p.phase)/Ir)).toFixed(2)}`,h.setAttribute("d",ve),h.setAttribute("stroke-width",String(p.bar))},P=(be,Me,Te,Se)=>be+(Me-be)*(1-Math.exp(-Te/Se)),f=be=>{A=0;let Me=Math.min(.05,M?(be-M)/1e3:.016);M=be;let Te={bar:O==="thumb"?ue:O==="bar"?10:R&&!k?8:4,grow:k&&O!=="bar"||O==="thumb"?1:0,bloom:O==="thumb"?1:0,amp:T()?Ps:0};p.bar=P(p.bar,Te.bar,Me,.05),p.grow=P(p.grow,Te.grow,Me,.06),p.bloom=P(p.bloom,Te.bloom,Me,.07),p.amp=P(p.amp,Te.amp,Me,.2),T()&&(p.phase+=Me*Gl),$(),!(Math.abs(p.bar-Te.bar)<.02&&Math.abs(p.grow-Te.grow)<.01&&Math.abs(p.bloom-Te.bloom)<.01&&Math.abs(p.amp-Te.amp)<.01)||T()||O?A=requestAnimationFrame(f):M=0},x=()=>{A||(A=requestAnimationFrame(f))},D=()=>{R=!0,x()},N=()=>{R=!1,k=!1,x()},X=be=>{let Me=e.getBoundingClientRect(),Se=Math.hypot(be.clientX-(Me.left+ae()*Me.width),be.clientY-(Me.top+Me.height/2))<=Gr+6;Se!==k&&(k=Se,x())},te=be=>{let Me=e.getBoundingClientRect();return Math.hypot(be.clientX-(Me.left+ae()*Me.width),be.clientY-(Me.top+Me.height/2))<=Gr+6},Q=be=>{O=te(be)?"thumb":"bar",ue=R&&!k?8:4,x()},ge=()=>{O&&(O=null,x())};e.addEventListener("pointerenter",D),e.addEventListener("pointerleave",N),e.addEventListener("pointermove",X),e.addEventListener("pointerdown",Q),e.addEventListener("input",x),e.addEventListener("change",x),window.addEventListener("pointerup",ge,!0),window.addEventListener("pointercancel",ge,!0);let j=new ResizeObserver(()=>{U(),$()});j.observe(e),j.observe(t);let Y=new MutationObserver(()=>{U(),x()});Y.observe(e,{attributes:!0,attributeFilter:["value","min","max","style","data-playing"]}),e.setAttribute("data-m3seek",""),U(),p.amp=T()?Ps:0,$(),x(),to.set(e,{dispose:()=>{cancelAnimationFrame(A),j.disconnect(),Y.disconnect(),e.removeEventListener("pointerenter",D),e.removeEventListener("pointerleave",N),e.removeEventListener("pointermove",X),e.removeEventListener("pointerdown",Q),e.removeEventListener("input",x),e.removeEventListener("change",x),window.removeEventListener("pointerup",ge,!0),window.removeEventListener("pointercancel",ge,!0),e.removeAttribute("data-m3seek"),a.remove(),to.delete(e)}})}function Fs(e,t=[]){return e.querySelectorAll("*").forEach(n=>{n.shadowRoot&&(t.push(n.shadowRoot),Fs(n.shadowRoot,t))}),t}function zl(e){for(let t=e;t;){let n=t.closest("[data-ui]");if(n)return n.getAttribute("data-ui");let a=t.getRootNode();t=a instanceof ShadowRoot?a.host:null}return null}var zr=new Set,$r=()=>{for(let[t]of to)t.isConnected||to.get(t)?.dispose();if(!Co)return;let e=[document,...Fs(document)];for(let t of e)t instanceof ShadowRoot&&!zr.has(t)&&(zr.add(t),ko?.observe(t,{childList:!0,subtree:!0}));for(let t of e)t.querySelectorAll(Ol).forEach(n=>{let a=zl(n);a&&Sn(a)?.effects?.includes("m3e-slider")&&$l(n)})};function Bs(e){if(typeof document>"u"||e===Co){Co&&$r();return}Co=e,Co?(ko=new MutationObserver($r),ko.observe(document.body,{childList:!0,subtree:!0}),$r()):(ko?.disconnect(),ko=null,zr.clear(),[...to.values()].forEach(t=>t.dispose()))}var Os="__turbothemesRangeSettle",Wl=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;var Ao=e=>{let t=Number(e.dataset.settle);return t>0?t:0},Ul=e=>({min:e.min===""?0:Number(e.min),max:e.max===""?100:Number(e.max)}),Po=new WeakMap;function Wr(e,t){let n=String(Number(t.toFixed(4)));if(n===e.value)return;let a=Wl();a?a.call(e,n):e.value=n,e.dispatchEvent(new Event("input",{bubbles:!0}))}function Ds(e,t){let{min:n,max:a}=Ul(e),i=Math.max(n,Math.min(a,t)),r=Number(e.value),u=Po.get(e);if(u&&cancelAnimationFrame(u),Math.abs(i-r)<1e-6||matchMedia("(prefers-reduced-motion: reduce)").matches){Wr(e,i),e.dispatchEvent(new Event("change",{bubbles:!0}));return}let d=performance.now(),b=c=>{let h=Math.min(1,(c-d)/150),w=1-Math.pow(1-h,3);Wr(e,r+(i-r)*w),h<1?Po.set(e,requestAnimationFrame(b)):(Po.delete(e),Wr(e,i),e.dispatchEvent(new Event("change",{bubbles:!0})))};Po.set(e,requestAnimationFrame(b))}function Hs(){if(typeof document>"u")return;let e=window;if(e[Os])return;e[Os]=!0;let t=null;document.addEventListener("pointerdown",a=>{let i=a.target;if(t=i instanceof HTMLInputElement&&i.type==="range"&&Ao(i)?i:null,t){let r=Po.get(t);r&&cancelAnimationFrame(r)}},!0);let n=()=>{let a=t;t=null,a&&a.isConnected&&Ds(a,Math.round(Number(a.value)/Ao(a))*Ao(a))};document.addEventListener("pointerup",n,!0),document.addEventListener("pointercancel",n,!0),document.addEventListener("keydown",a=>{let i=a.target;if(!(i instanceof HTMLInputElement)||i.type!=="range"||!Ao(i)||a.altKey||a.ctrlKey||a.metaKey)return;let r=a.key==="ArrowUp"||a.key==="ArrowRight"?1:a.key==="ArrowDown"||a.key==="ArrowLeft"?-1:0;if(!r)return;a.preventDefault();let u=Ao(i),d=Number(i.value);Ds(i,(Math.round(d/u)+r)*u)},!0)}function Ns(e){let t=Sn(e)?.effects??[];da(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";Sa(n),Ra(n),Ms(n),Da(n),Ts(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),fa(),Hs(),Rs(t.includes("m3e-slider")),Bs(t.includes("m3e-slider"))}function Kc(e){return Zr(e),{sync:Ns}}export{Kc as create};

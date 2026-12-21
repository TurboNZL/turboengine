var cr={getStyle:()=>{},options:()=>({lens:!0})},Jr=e=>{cr=e},Sn=e=>cr.getStyle(e),Qr=()=>cr.options();var fn="http://www.w3.org/2000/svg",Ns=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",Gs=".bt-menu, .bt-window",Is=15e4,$s=1.5,Zr=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function ea(e,t,n,a,i){let r=Math.abs(e)-(n-i),u=Math.abs(t)-(a-i),d=Math.max(r,0),b=Math.max(u,0),c=Math.hypot(d,b)+Math.min(Math.max(r,u),0)-i,h=e<0?-1:1,x=t<0?-1:1,p,E;if(r>0&&u>0){let T=Math.hypot(r,u)||1;p=r/T*h,E=u/T*x}else r>u?(p=h,E=0):(p=0,E=x);return{sd:c,nx:p,ny:E}}var zs=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,mr=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,Ws=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),a=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:a}};function aa(e,t){let n=t*.9,a=n*.5,{height:i,slope:r}=Ws(e),u=Math.min(Math.atan(r*(n/t)),Math.PI/180*86),d=Math.asin(Math.sin(u)/$s);return(a+n*i)*Math.tan(u-d)}function Us(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,aa(n/1024,e));return t}var ta=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function na(e,t,n,a){for(let i=0;i<t;i++){if(i<n||i>=t-n||n*2>=e){for(let r=0;r<e;r++)a(r,i);continue}for(let r=0;r<n;r++)a(r,i);for(let r=e-n;r<e;r++)a(r,i)}}function _s({w:e,h:t,r:n},a=1){let i=zs(e,t,mr()),r=Math.max(0,Math.min(n,e/2,t/2)),d=(Us(i)||1)*2,b=e/2,c=t/2,h=Math.min(1,640/Math.max(e,t)),x=Math.max(2,Math.round(e*h)),p=Math.max(2,Math.round(t*h)),E=ta(x,p),T=E.getContext("2d"),$=T.createImageData(x,p),k=128,P=Array.from({length:k+1},(X,z)=>aa(z/k,i));for(let X=0;X<$.data.length;X+=4)$.data[X]=128,$.data[X+1]=128,$.data[X+2]=128,$.data[X+3]=255;na(x,p,Math.ceil((i+r*.3+2)*h),(X,z)=>{let A=(X+.5)/h-b,f=(z+.5)/h-c,{sd:v,nx:O,ny:H}=ea(A,f,b,c,r),q=-v;if(q>=i)return;let ee=P[Math.max(0,Math.min(k,Math.round(Math.max(q,0)/i*k)))],Q=(z*x+X)*4;$.data[Q]=Math.round(255*(.5-O*ee/d)),$.data[Q+1]=Math.round(255*(.5-H*ee/d))}),T.putImageData($,0,0);let M=Math.min(Math.max(a,1),2,Math.sqrt(9e5/(e*t))||1),K=Math.max(2,Math.round(e*M)),de=Math.max(2,Math.round(t*M)),L=ta(K,de),le=L.getContext("2d"),U=le.createImageData(K,de);return na(K,de,Math.ceil((10+r*.3)*M),(X,z)=>{let A=(X+.5)/M-b,f=(z+.5)/M-c,{sd:v,nx:O,ny:H}=ea(A,f,b,c,r),q=-v;if(q<0||q>9)return;let ee=O*Zr[0]+H*Zr[1],Q=.1+.9*Math.pow(Math.max(ee,0),1.6)+.5*Math.pow(Math.max(-ee,0),1.6),re=Math.exp(-Math.pow(q/1.05,2))+.16*Math.exp(-Math.pow(q/5,2)),V=Math.min(1,re*Q),_=(z*K+X)*4;U.data[_]=U.data[_+1]=U.data[_+2]=255,U.data[_+3]=Math.round(255*V)}),le.putImageData(U,0,0),{map:E.toDataURL("image/png"),spec:L.toDataURL("image/png"),scale:d}}var Zt=null,hr=!1,Go=null,fo=null,fr=!1,Xs=0,mo=new Map,Wn=new WeakMap,zn=new Set,qs=new WeakMap,ho=new WeakMap,Vs=()=>{let e=Qr().lens;return typeof e=="function"?e():e};function sa(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return Vs()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function ia(e,t,n,a){let i=_s(t,n),r=`lg-${a?"u":"k"}${++Xs}`,u=document.createElementNS(fn,"filter");u.setAttribute("id",r),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let d=document.createElementNS(fn,"feImage");d.setAttribute("href",i.map),d.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i.map),d.setAttribute("x","0"),d.setAttribute("y","0"),d.setAttribute("width",String(t.w)),d.setAttribute("height",String(t.h)),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("result","map"),u.appendChild(d);let b=[];if(t.w*t.h>Is){let E=document.createElementNS(fn,"feDisplacementMap");E.setAttribute("in","SourceGraphic"),E.setAttribute("in2","map"),E.setAttribute("scale",String(i.scale)),E.setAttribute("xChannelSelector","R"),E.setAttribute("yChannelSelector","G"),E.setAttribute("result","out"),u.appendChild(E),b.push({el:E,base:i.scale}),Zt.appendChild(u);let T=new Image;T.src=i.map;let $={id:r,node:u,bases:b,spec:i.spec,ready:(T.decode?T.decode():Promise.resolve()).catch(()=>{})};return a||mo.set(e,$),$}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[E,T,$]of c){let k=document.createElementNS(fn,"feDisplacementMap");k.setAttribute("in","SourceGraphic"),k.setAttribute("in2","map"),k.setAttribute("scale",String(i.scale*T)),k.setAttribute("xChannelSelector","R"),k.setAttribute("yChannelSelector","G"),k.setAttribute("result",`d${E}`),u.appendChild(k),b.push({el:k,base:i.scale*T});let P=document.createElementNS(fn,"feColorMatrix");P.setAttribute("in",`d${E}`),P.setAttribute("type","matrix"),P.setAttribute("values",$),P.setAttribute("result",E),u.appendChild(P)}for(let[E,T,$]of[["r","g","rg"],["rg","b","out"]]){let k=document.createElementNS(fn,"feBlend");k.setAttribute("in",E),k.setAttribute("in2",T),k.setAttribute("mode","screen"),k.setAttribute("result",$),u.appendChild(k)}Zt.appendChild(u);let h=new Image;h.src=i.map;let x=(h.decode?h.decode():Promise.resolve()).catch(()=>{}),p={id:r,node:u,bases:b,spec:i.spec,ready:x};return a||mo.set(e,p),p}var Ys={w:54,h:29,r:14.5};function oa(){if(!sa()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${mr()}`,t=mo.get(e)??ia(e,Ys,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var Ks=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function js(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,a=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(a)?a:parseFloat(t.borderTopLeftRadius)||0}var Js=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",Qs=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],Zs=28;function ei(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let a=document.createElementNS(fn,"animate");a.setAttribute("attributeName","scale"),a.setAttribute("calcMode","discrete"),a.setAttribute("dur",`${Zs}s`),a.setAttribute("repeatCount","indefinite"),a.setAttribute("values",Qs.map(i=>(n*i).toFixed(2)).join(";")),t.appendChild(a)}}}function la(e,t=!1){let n=e.offsetWidth,a=e.offsetHeight;if(n<4||a<4||!Ks(e))return;let i=Math.min(js(e),n/2,a/2),r=window.devicePixelRatio||1,u=e.matches(Gs),d=$=>Math.max(4,Math.round($/4)*4),b=(u?`${n}x${a}r${Math.round(i)}`:`${d(n)}x${d(a)}r${Math.round(i)}@${r}`)+`b${mr()}`,c=Wn.get(e);if(c?.key===b){clearTimeout(ho.get(e)),ho.delete(e);return}if(c&&u&&!t){clearTimeout(ho.get(e)),ho.set(e,window.setTimeout(()=>{ho.delete(e),e.isConnected&&la(e,!0)},140));return}let h={w:u?n:d(n),h:u?a:d(a),r:i},x=!u&&mo.get(b)||ia(b,h,r,u);if(c&&u&&c.lens.node.remove(),Wn.set(e,{key:b,lens:x}),e.style.setProperty("--lg-spec",`url("${x.spec}")`),!sa())return;let p=!c;p&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let T=p&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map($=>$.finished)):Promise.resolve();Promise.all([x.ready,T]).then(()=>{Wn.get(e)?.lens!==x||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${x.id})`),e.removeAttribute("data-lens-pending"),p&&u&&e.matches(".bt-window")&&ti(e,x),e.matches(Js)&&ei(x))})}var ra=[.28,.58,.8,.93,1];function ti(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let a=i=>t.bases.forEach(({el:r,base:u})=>r.setAttribute("scale",String(u*i)));a(0),ra.forEach((i,r)=>qs.set(e,window.setTimeout(()=>{t.node.isConnected&&a(i)},(r+1)/ra.length*n)))}function ni(){if(fr=!1,!hr)return;let e=new Set(document.querySelectorAll(Ns));for(let t of e)zn.has(t)||(zn.add(t),fo?.observe(t)),la(t);for(let t of[...zn])if(!t.isConnected){zn.delete(t),fo?.unobserve(t);let n=Wn.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Wn.delete(t)}}var Io=()=>{fr||(fr=!0,requestAnimationFrame(ni))};function $o(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var ur=()=>document.documentElement.classList.add("lg-inactive"),dr=()=>document.documentElement.classList.remove("lg-inactive");function ca(e){if(!(typeof document>"u")){if(e===hr){e&&(Io(),oa());return}if(hr=e,e)Zt=document.createElementNS(fn,"svg"),Zt.setAttribute("aria-hidden","true"),Zt.setAttribute("width","0"),Zt.setAttribute("height","0"),Zt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Zt.appendChild(document.createElementNS(fn,"defs")),document.body.appendChild(Zt),fo=new ResizeObserver(Io),Go=new MutationObserver(Io),Go.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",$o,{passive:!0}),document.addEventListener("pointerdown",$o,{passive:!0}),window.addEventListener("blur",ur),window.addEventListener("focus",dr),document.hasFocus()||ur(),Io(),oa();else{Go?.disconnect(),fo?.disconnect(),Go=fo=null,document.removeEventListener("pointermove",$o),document.removeEventListener("pointerdown",$o),window.removeEventListener("blur",ur),window.removeEventListener("focus",dr),dr();for(let t of zn)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Wn.delete(t);zn.clear(),mo.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Zt?.remove(),Zt=null}}}var oi=".btn, .bt-nav, .bt-tab, .bt-toplink",ua="__turbothemesRipple";function da(){if(typeof document>"u")return;let e=document;e[ua]||(e[ua]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(oi);if(!n||n.disabled)return;let a=n.closest("[data-ui]")?.getAttribute("data-ui");if(!a||!Sn(a)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let i=n.getBoundingClientRect(),r=Math.max(i.width,i.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${r}px;height:${r}px;left:${t.clientX-i.left-r/2}px;top:${t.clientY-i.top-r/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function rn(e,t,{omega:n,zeta:a},i){let r=e.x-t;if(a>.9995){let b=e.v+n*r,c=Math.exp(-n*i);e.x=t+(r+b*i)*c,e.v=(e.v-n*b*i)*c}else{let b=n*Math.sqrt(1-a*a),c=(e.v+a*n*r)/b,h=Math.exp(-a*n*i),x=Math.cos(b*i),p=Math.sin(b*i),E=(r*x+c*p)*h;e.x=t+E,e.v=h*b*(c*x-r*p)-a*n*E}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var yt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ha=new WeakSet;var fa={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ma(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var ri=2.27;function ai(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var si=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),ii=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,li=`#version 300 es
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
`,pa=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function ga(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function ba(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function pr(e,t){let[n,a,i]=ma(t);e[0]=n,e[1]=a,e[2]=i}async function ci(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,a=0,i=0,r,u=new Float32Array(0),d=!1;function b(){let f=(Q,re)=>{let V=n.createShader(Q);return n.shaderSource(V,re),n.compileShader(V),V},v=f(n.VERTEX_SHADER,ii),O=f(n.FRAGMENT_SHADER,li),H=n.createProgram();if(n.attachShader(H,v),n.attachShader(H,O),n.bindAttribLocation(H,0,"aPos"),n.bindAttribLocation(H,1,"aUv"),n.linkProgram(H),!n.getProgramParameter(H,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let Q of[v,O])n.getShaderParameter(Q,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(Q));throw new Error("The glass shader did not link")}n.useProgram(H),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,si,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let q=n.getUniformBlockIndex(H,"Lens");n.uniformBlockBinding(H,q,0);let ee=n.getActiveUniforms(H,n.getUniformIndices(H,[...pa]),n.UNIFORM_OFFSET);return r=Object.fromEntries(pa.map((Q,re)=>[Q,ee[re]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(H,q,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(H,"uBack"),0),n.uniform1i(n.getUniformLocation(H,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=b();function c(f,v,O,H){return n.activeTexture(n.TEXTURE0+v),f?n.bindTexture(n.TEXTURE_2D,f):(f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,H?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,O),H&&n.generateMipmap(n.TEXTURE_2D),f}let h=new Set,x=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,E=()=>{p||(p=requestAnimationFrame(A))};e.addEventListener("webglcontextlost",f=>{f.preventDefault(),d=!1}),e.addEventListener("webglcontextrestored",()=>{for(let f of h)f.bgTex=f.fgTex=null,f.dirty=!0;a=e.width,i=e.height,d=b(),E()});let T=new IntersectionObserver(f=>{for(let v of f)for(let O of h)O.canvas===v.target&&(O.visible=v.isIntersecting,O.visible&&(O.dirty=!0));E()}),$=()=>{h.forEach(f=>f.dirty=!0),E()};new MutationObserver($).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver($).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function k(f,v){let O=Math.min(window.devicePixelRatio||1,2),H=Math.max(2,Math.round(v.width*O)),q=Math.max(2,Math.round(v.height*O));if(!(H===f.devW&&q===f.devH&&O===f.dpr)){f.devW=H,f.devH=q,f.dpr=O,f.canvas.width=H,f.canvas.height=q;for(let ee of[f.bgCanvas,f.fgCanvas])ee.width=H,ee.height=q}}let P={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",f=>{P.x=f.clientX,P.y=f.clientY,P.active=!0,P.moved=!0,E()},{passive:!0}),window.addEventListener("scroll",()=>{P.moved=!0,E()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{P.active=!1,P.moved=!0,E()});for(let f of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(f,E,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",f=>{!yt.on||f.pointerId!==M.id||(M.x=f.clientX,M.y=f.clientY,M.over=f.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",f=>{!yt.on||f.button!==0||ha.has(f)||(M.x=f.clientX,M.y=f.clientY,M.over=f.target,M.id=f.pointerId)},{passive:!0,capture:!0});let K=f=>{if(f.pointerId===M.id){M.id=-1;for(let v of h)v.light.press=!1}};window.addEventListener("pointerup",K,{passive:!0,capture:!0}),window.addEventListener("pointercancel",K,{passive:!0,capture:!0});let de=f=>{if(f.key!==" "&&f.key!=="Enter")return;let v=f.type==="keydown";if(v&&(!yt.on||f.repeat))return;let O=document.activeElement;for(let H of h){let q=H.canvas.parentElement,ee=v&&!!O&&!!q&&(q.contains(O)||O.contains(q));ee&&!H.light.key&&!H.light.press&&(H.light.x=H.light.y=0),H.light.key=ee}E()};window.addEventListener("keydown",de,!0),window.addEventListener("keyup",de,!0),window.addEventListener("focusout",()=>{for(let f of h)f.light.key=!1;E()},!0);function L(f,v,O,H){let q=f.light,ee=f.u.light;if(!yt.on&&q.glow.x===0&&ee[3]===0)return{changed:!1,moving:!1};if(yt.on&&f.lensHx>0&&M.id!==-1&&!q.press){let se=f.canvas.getBoundingClientRect(),ve=se.left+f.lensX*v.unit,Te=se.top+f.lensY*v.unit,Fe=f.canvas.parentElement;Math.abs(M.x-ve)<=f.lensHx*v.unit&&Math.abs(M.y-Te)<=f.lensHy*v.unit&&!!Fe&&M.over instanceof Node&&Fe.contains(M.over)&&!Fe.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(q.press=!0,q.x=M.x-ve,q.y=M.y-Te)}let Q=q.press||q.key,re=yt.on&&Q?yt.press:0,V=!1;H?(q.glow.x=re,q.glow.v=0):V=rn(q.glow,re,Q?{omega:2*Math.PI/Math.max(yt.rise,.01),zeta:Math.min(1,Math.max(.05,1-yt.riseBounce))}:{omega:2*Math.PI/Math.max(yt.fade,.01),zeta:1},O);let _=Math.min(1,Math.max(0,q.glow.x)),Re=ba(f.canvas)==="dark"?yt.strengthDark:yt.strength,$e=Math.min(Math.max(yt.sizeMin,yt.sizeMax),Math.max(yt.sizeMin,yt.size*2*Math.max(f.lensHx,f.lensHy)*v.unit)),De=_>0?[q.x/v.unit,q.y/v.unit,$e/v.unit,_*Math.min(1,Math.max(0,Re))]:[0,0,1,0],Le=De[0]!==ee[0]||De[1]!==ee[1]||De[2]!==ee[2]||De[3]!==ee[3];if(Le)for(let se=0;se<4;se++)ee[se]=De[se];return{changed:Le,moving:V}}function le(f,v){let O=f.canvas.getBoundingClientRect(),H=P.x-(O.left+f.lensX*v.unit),q=P.y-(O.top+f.lensY*v.unit),Q=Math.hypot(H,q)>.5?Math.round(Math.atan2(q,H)*(360/Math.PI)):f.aim,re=v.cursorLight?P.mix:0,V=re===f.u.lightMix&&(re===0||Q===f.aim);return Q!==f.aim&&(f.aim=Q,f.u.lightDir[0]=Math.cos(Q*Math.PI/360),f.u.lightDir[1]=Math.sin(Q*Math.PI/360)),f.u.lightMix=re,!V}function U(f){if(!d||!f.bgTex||!f.fgTex)return;(a<f.devW||i<f.devH)&&(a=e.width=Math.max(a,f.devW),i=e.height=Math.max(i,f.devH)),n.viewport(0,i-f.devH,f.devW,f.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,f.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f.fgTex);let v=f.u;u.set(v.size,r.uSize),u[r.uUnit]=v.unit,u[r.uDevicePx]=v.devicePx,u[r.uBlurShift]=v.blurShift,u.set(v.center,r.uCenter),u.set(v.half,r.uHalf),u[r.uRadius]=v.radius,u[r.uBevel]=v.bevel,u[r.uRefract]=v.refract,u[r.uMag]=v.mag,u[r.uDisp]=v.disp,u[r.uBlurC]=v.blurC,u[r.uBlurE]=v.blurE,u[r.uFrost]=v.frost,u[r.uRim]=v.rim,u[r.uCaustic]=v.caustic,u[r.uInner]=v.inner,u[r.uTopRefl]=v.topRefl,u[r.uShOp]=v.shOp,u[r.uShSoft]=v.shSoft,u[r.uShOff]=v.shOff,u.set(v.stretch,r.uStretch),u.set(v.shift,r.uShift),u.set(v.frostCenter,r.uFrostCenter),u.set(v.frostEdge,r.uFrostEdge),u.set(v.surface,r.uSurface),u[r.uLensOn]=v.lensOn,u.set(v.lightDir,r.uLightDir),u[r.uLightMix]=v.lightMix,u.set(v.light,r.uLight),u[r.uFgHide]=v.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),f.ctx.clearRect(0,0,f.devW,f.devH),f.ctx.drawImage(e,0,0,f.devW,f.devH,0,0,f.devW,f.devH)}function X(f,v){let O=performance.now(),H=f.spec();k(f,H);let q=ba(f.canvas),ee=fa[q],Q=f.bgCanvas.getContext("2d"),re=f.fgCanvas.getContext("2d");for(let Re of[Q,re])Re.setTransform(1,0,0,1,0,0),Re.clearRect(0,0,f.devW,f.devH),Re.setTransform(f.dpr,0,0,f.dpr,0,0);let V=H.draw(Q,re,ee,q);d&&(f.bgTex=c(f.bgTex,0,f.bgCanvas,!0),f.fgTex=c(f.fgTex,1,f.fgCanvas,!1));let _=f.u;_.size[0]=f.devW,_.size[1]=f.devH,_.unit=H.unit*f.dpr,_.devicePx=1/(H.unit*f.dpr),_.blurShift=Math.log2(Math.max(H.unit*f.dpr/ri,.001)),_.center[0]=V.x,_.center[1]=V.y,_.half[0]=Math.max(V.hx,.5),_.half[1]=Math.max(V.hy,.5),_.radius=Math.max(0,Math.min(V.radius,Math.min(V.hx,V.hy)-.5)),_.bevel=Math.max(V.bevel,1),_.refract=V.refract,_.mag=V.mag,_.disp=V.disp,_.blurC=V.blurCenter,_.blurE=V.blurEdge,_.frost=V.frost,_.rim=V.rim,_.caustic=V.caustic,_.inner=V.inner,_.topRefl=V.topRefl,_.shOp=V.shadowOpacity,_.shSoft=V.shadowSoftness,_.shOff=V.shadowOffset,_.stretch[0]=V.stretchX,_.stretch[1]=V.stretchY,_.shift[0]=V.shiftX,_.shift[1]=0,pr(_.frostCenter,V.frostCenter??ee.frostCenter),pr(_.frostEdge,V.frostEdge??ee.frostEdge),(v||!f.surface)&&(f.surface=getComputedStyle(f.canvas).getPropertyValue("--glass-surface").trim()||ee.surface),pr(_.surface,f.surface.startsWith("#")?f.surface:ee.surface),_.lensOn=V.visible===!1?0:1,_.fgHide=H.fgUnderLens??0,f.lensX=V.x,f.lensY=V.y,f.lensHx=V.visible===!1?0:V.hx*V.stretchX,f.lensHy=V.visible===!1?0:V.hy*V.stretchY,le(f,H),U(f),f.renders++,f.renderMs+=performance.now()-O}let z=0;function A(f){p=0;let v=z?Math.min((f-z)/1e3,1/30):1/60;z=f;let O=P.active?1:0,H=P.mix;P.mix=x.matches?O:P.mix+(O-P.mix)*Math.min(1,v*6),Math.abs(P.mix-O)<.002&&(P.mix=O);let q=P.moved||P.mix!==H;P.moved=!1;let ee=P.mix!==O;for(let Q of h){let re=Q.spec(),V=re.step?.(v,x.matches)??!1;if(V&&(ee=!0),!Q.visible)continue;let _=L(Q,re,v,x.matches);if(_.moving&&(ee=!0),V||Q.dirty||re.alwaysRender){let Re=Q.dirty;Q.dirty=!1,X(Q,Re),re.alwaysRender&&(ee=!0)}else if(q&&Q.devW>0){let Re=Q.spec();(Re.cursorLight&&le(Q,Re)||_.changed)&&U(Q)}else _.changed&&Q.devW>0&&U(Q)}ee?p=requestAnimationFrame(A):z=0}return E(),{async createView(f,v){let O={canvas:f,ctx:f.getContext("2d",{willReadFrequently:!1}),spec:v,bgCanvas:ga(),fgCanvas:ga(),bgTex:null,fgTex:null,u:ai(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(O),T.observe(f),k(O,v()),E(),{invalidate:()=>{O.dirty=!0,E()},stats:()=>({renders:O.renders,ms:O.renderMs}),dispose:()=>{h.delete(O),T.unobserve(f),n.deleteTexture(O.bgTex),n.deleteTexture(O.fgTex)}}}}}var xa=null;function zo(){return xa??=ci(),xa}function mn(e,t,n,a,i){let r=e.x-t;if(a>.9995){let d=e.v+n*r,b=Math.exp(-n*i);e.x=t+(r+d*i)*b,e.v=(e.v-n*d*i)*b}else{let d=n*Math.sqrt(1-a*a),b=(e.v+a*n*r)/d,c=Math.exp(-a*n*i),h=Math.cos(d*i),x=Math.sin(d*i),p=(r*h+b*x)*c;e.x=t+p,e.v=c*d*(b*h-r*x)-a*n*p}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var Tn={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,an=e=>Math.max(0,Math.min(1,e)),Ht={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function po(e,t,n,a,i=Ht){let r=Math.max(-.12,Math.min(1.15,e)),u=an(e),d=qt(t.w/2,n.w/2,r),b=qt(t.h/2,n.h/2,r),c=a*(1-u),h=1-c;return{hx:d,hy:b,radius:Math.min(qt(t.h/2,i.cornerRadius,u),Math.min(d,b)-1),bevel:Math.max(qt(t.h*.42,i.bevelWidth,u),2),refract:qt(i.restRefraction,i.refraction,u)*qt(.06,1,h),mag:i.magnification*u,disp:i.dispersion*h,blurCenter:qt(i.blurCenter,i.frostBlur,c),blurEdge:qt(i.blurEdge,i.frostBlur,c),frost:c,rim:i.rimIntensity*qt(.04,1,h),caustic:i.causticStrength*h,inner:i.innerShading*h,topRefl:i.topReflection*h,shadowOpacity:i.shadowOpacity*qt(.55,1,u)*h,shadowSoftness:i.shadowSoftness*qt(.6,1,u),shadowOffset:i.shadowOffset*qt(.5,1,u)}}function go(e,t,n,a,i,r){let u=Math.max(0,Math.min(r,a/2,i/2));e.beginPath(),e.roundRect(t,n,Math.max(a,0),Math.max(i,0),u)}function Wo(e,t){let{x:n,y:a,length:i,height:r,fillEnd:u}=t;go(e,n,a-r/2,i,r,r/2),e.fillStyle=t.track,e.fill();let d=Math.max(n+r,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,go(e,n,a-r/2,d-n,r,r/2),e.fillStyle=t.accent,e.fill(),e.restore())}function gr(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var va=32,Vt=.6,ui=.5,di={w:245*Vt,h:120*Vt},ya={w:132*Vt,h:68*Vt},hi=22,fi={...Ht,refraction:Ht.refraction*Vt,restRefraction:Ht.restRefraction*Vt,bevelWidth:Ht.bevelWidth*Vt,cornerRadius:Ht.cornerRadius*Vt,blurEdge:Ht.blurEdge*Vt,frostBlur:Ht.frostBlur*Vt,shadowSoftness:Ht.shadowSoftness*Vt,shadowOffset:Ht.shadowOffset*Vt},bo=ya.w/2,$t={x:80,top:80,bottom:220},wa={stretch:3,smoothing:30},mi="input.bt-range:not(.bt-range-v)",Un=new Map,Uo=null,xo=!1,pi=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function br(e,t,n){let a=getComputedStyle(e).getPropertyValue(t).trim();if(!a)return n;let i=document.createElement("span");i.style.cssText=`display:none;color:${n}`,i.style.color=a,(e.parentElement??document.body).appendChild(i);let r=getComputedStyle(i).color;return i.remove(),r||n}function gi(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(a=>Math.round(Number(a)).toString(16).padStart(2,"0")).join("")}function bi(e){if(Un.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let a={areaW:0,unit:1},i=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,r=()=>{a.unit=i()/va,a.areaW=e.offsetWidth;let z=a.unit;n.style.left=`${e.offsetLeft-$t.x*z}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-$t.top*z}px`,n.style.width=`${a.areaW+$t.x*2*z}px`,n.style.height=`${($t.top+$t.bottom)*z}px`};r();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),d=()=>{let{min:z,max:A}=u();return A>z?an((Number(e.value)-z)/(A-z)):0},b={value:{x:d(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,h=null,x=!1,p=()=>Math.max(a.areaW/a.unit,1),E=()=>{let z=po(b.press.x,ya,di,1,fi),A=an(b.press.x),f=p();return{lens:z,x:bo+b.value.x*(f-2*bo)-hi*A*0}},T=(z,A)=>{if(z!==e.value){let f=pi();f?f.call(e,z):e.value=z,e.dispatchEvent(new Event("input",{bubbles:!0}))}A==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},$=z=>{let{min:A,max:f,step:v}=u(),O=A+an(z)*(f-A),H=Math.min(f,Math.max(A,Math.round((O-A)/v)*v+A));T(String(Number(H.toFixed(6))),"input")},k=z=>z.clientX-e.getBoundingClientRect().left,P=z=>{if(z.button!==0||c)return;e.setPointerCapture(z.pointerId),e.focus({preventScroll:!0}),b.pressed=!0;let A=k(z),{lens:f,x:v}=E(),O=d();Math.abs(A/a.unit-v)>f.hx+8&&(O=an((A/a.unit-bo)/Math.max(1,p()-2*bo)),$(O)),c={id:z.pointerId,startX:A,startFraction:O,before:e.value,moved:!1},h?.invalidate(),z.preventDefault()},M=z=>{if(!c||z.pointerId!==c.id)return;let A=k(z)-c.startX;Math.abs(A)>3&&(c.moved=!0),$(c.startFraction+A/Math.max(1,a.areaW-2*bo*a.unit))},K=z=>{if(c&&z.pointerId!==c.id)return;c&&z.type==="pointercancel"&&!c.moved&&T(c.before,"input");let A=c;c=null,b.pressed=!1,A&&T(e.value,"change"),h?.invalidate()},de=()=>h?.invalidate();e.addEventListener("pointerdown",P),e.addEventListener("pointermove",M),e.addEventListener("pointerup",K),e.addEventListener("pointercancel",K),e.addEventListener("input",de);let L=()=>{r(),h?.invalidate()};document.addEventListener("visibilitychange",L),window.addEventListener("pageshow",L),window.addEventListener("pointerup",L,!0),window.addEventListener("pointercancel",L,!0),e.style.touchAction="pan-y";let le=new ResizeObserver(()=>{r(),h?.invalidate()});le.observe(e),le.observe(t);let U=new MutationObserver(()=>h?.invalidate());U.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]});let X=()=>{x=!0,h?.dispose(),h=null,le.disconnect(),U.disconnect(),document.removeEventListener("visibilitychange",L),window.removeEventListener("pageshow",L),window.removeEventListener("pointerup",L,!0),window.removeEventListener("pointercancel",L,!0),e.style.touchAction="",e.removeEventListener("pointerdown",P),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",K),e.removeEventListener("pointercancel",K),e.removeEventListener("input",de),e.removeAttribute("data-gs"),n.remove(),Un.delete(e)};Un.set(e,{dispose:X}),Promise.resolve(zo()).then(z=>z.createView(n,()=>{let A=a.unit;return{width:a.areaW+$t.x*2*A,height:($t.top+$t.bottom)*A,unit:A,cursorLight:!0,step(f,v){let O=d(),H=b.pressed?1:0;if(v)return b.value={x:O,v:0},b.press={x:H,v:0},b.stretch=0,!1;let q=mn(b.value,O,wa.smoothing,1,f),ee=b.value.v*p(),Q=Math.max(-.04,Math.min(.04,ee*3e-5*wa.stretch));b.stretch+=(Q-b.stretch)*Math.min(1,f*18);let re=mn(b.press,H,Tn.omega,Tn.zeta,f);return q||re||Math.abs(b.stretch)>1e-4},draw(f,v,O){let H=br(e,"--rng-track",O.track),q=br(e,"--rng-fill",O.accent);n.style.setProperty("--glass-surface",gi(br(e,"--bg",O.surface),O.surface)),Wo(f,{x:$t.x*A,y:$t.top*A,length:a.areaW,height:va*ui*A,fillEnd:($t.x+E().x)*A,track:H,accent:q});let{lens:ee,x:Q}=E();return{...ee,x:$t.x+Q,y:$t.top,stretchX:1+Math.abs(b.stretch),stretchY:1-Math.abs(b.stretch)*.45,shiftX:b.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then(z=>{if(x){z.dispose();return}h=z,e.setAttribute("data-gs","")}).catch(()=>X())}var xr=()=>{for(let[e]of Un)e.isConnected||Un.get(e)?.dispose();xo&&document.querySelectorAll(mi).forEach(e=>{e.closest('[data-ui="liquid"]')&&bi(e)})};function Ma(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===xo){xo&&xr();return}xo=t,xo?(Uo=new MutationObserver(()=>xr()),Uo.observe(document.body,{childList:!0,subtree:!0}),xr()):(Uo?.disconnect(),Uo=null,[...Un.values()].forEach(n=>n.dispose()))}var xi='input[type="checkbox"]',Xn=new Map,_o=null,vo=!1,zt={w:137,h:60},Pn={w:81,h:51},Ea=(zt.h-Pn.h)/2,vi={x:60,top:50,bottom:130},vr={speed:.11,window:80},wr=1.55,wi=26,yi=.3,Tt=100,Mi={x:40,top:40,bottom:120},_n=1.2,Ei=.55,Xo=1.18;function Sa(e,t,n){let a=document.createElement("span");a.style.cssText=`display:none;color:${n}`,a.style.color=t,(e.parentElement??document.body).appendChild(a);let i=getComputedStyle(a).color;return a.remove(),i||n}var Si=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(a=>Math.round(Number(a)).toString(16).padStart(2,"0")).join("")};function Ti(e){if(Xn.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",a=document.createElement("canvas");a.setAttribute("aria-hidden","true"),a.className="bt-glass-canvas",a.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(a);let i={unit:1,w:0,h:0},r=n?vi:Mi,u=()=>{let U=e.offsetHeight||(n?28:22);i.h=U,i.unit=n?U/zt.h:U/Tt,i.w=n?zt.w*i.unit:U;let X=i.unit,z=n?{w:zt.w,h:zt.h}:{w:Tt,h:Tt};a.style.left=`${e.offsetLeft-r.x*X}px`,a.style.top=`${e.offsetTop-r.top*X}px`,a.style.width=`${(z.w+r.x*2)*X}px`,a.style.height=`${(z.h+r.top+r.bottom)*X}px`};u();let d={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},b=null,c=null,h=!1,x=zt.w-Pn.w-Ea*2,p=U=>U.clientX-e.getBoundingClientRect().left,E=U=>{e.checked!==U&&e.click()},T=U=>{U.button!==0||e.disabled||(d.pressed=!0,c?.invalidate(),!(!n||b)&&(e.setPointerCapture(U.pointerId),b={id:U.pointerId,startX:p(U),startPos:e.checked?1:0,moved:!1,trail:[{x:p(U),t:U.timeStamp}]},U.preventDefault()))},$=U=>{let X=b;if(!X||U.pointerId!==X.id)return;for(X.trail.push({x:p(U),t:U.timeStamp});X.trail.length>2&&U.timeStamp-X.trail[0].t>vr.window;)X.trail.shift();let z=p(U)-X.startX;!X.moved&&Math.abs(z)<3||(X.moved=!0,d.dragPos=an(X.startPos+z/(x*i.unit)),c?.invalidate())},k=U=>{d.pressed=!1;let X=b;if(!(X&&U.pointerId!==X.id)){if(b=null,X){if(U.type==="pointercancel")d.dragPos=null;else{let z=X.trail[0],A=U.timeStamp-z.t,f=A>0&&A<=vr.window*2?(p(U)-z.x)/A:0,v=X.moved?Math.abs(f)>=vr.speed?f>0:(d.dragPos??0)>.5:!e.checked;d.dragPos=null,E(v)}U.preventDefault()}c?.invalidate()}},P=U=>{n&&U.isTrusted&&U.detail>0&&U.preventDefault()},M=()=>c?.invalidate(),K=()=>{d.hover=!0,c?.invalidate()},de=()=>{d.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",K),e.addEventListener("pointerleave",de),e.addEventListener("pointerdown",T),e.addEventListener("pointermove",$),e.addEventListener("pointerup",k),e.addEventListener("pointercancel",k),e.addEventListener("pointerleave",k),e.addEventListener("change",M),e.addEventListener("click",P);let L=new ResizeObserver(()=>{u(),c?.invalidate()});L.observe(e),L.observe(t);let le=()=>{h=!0,c?.dispose(),c=null,L.disconnect();for(let[U,X]of[["pointerdown",T],["pointermove",$],["pointerup",k],["pointercancel",k],["pointerleave",k],["change",M],["click",P]])e.removeEventListener(U,X);e.removeEventListener("pointerenter",K),e.removeEventListener("pointerleave",de),e.removeAttribute("data-gc"),a.remove(),Xn.delete(e)};Xn.set(e,{dispose:le}),Promise.resolve(zo()).then(U=>U.createView(a,()=>{let X=i.unit,z=n?{w:zt.w,h:zt.h}:{w:Tt,h:Tt};return{width:(z.w+r.x*2)*X,height:(z.h+r.top+r.bottom)*X,unit:X,cursorLight:!0,step(A,f){if(n){let q=d.dragPos??(e.checked?1:0);if(f)return d.pos={x:q,v:0},d.press={x:d.pressed?1:0,v:0},!1;let ee=d.dragPos===null&&Math.abs(d.pos.x-q)>.08,Q=d.dragPos!==null?mn(d.pos,q,40,1,A):mn(d.pos,q,15,1-yi,A),re=mn(d.press,d.pressed||ee?1:d.hover?.32:0,Tn.omega,Tn.zeta,A);return Q||re}let v=e.checked?1:0;if(f)return d.fill={x:v,v:0},d.press={x:d.pressed?1:0,v:0},!1;let O=mn(d.fill,v,18,1,A),H=mn(d.press,d.pressed?1:d.hover?.32:0,Tn.omega,Tn.zeta,A);return O||H},draw(A,f,v){let O=Sa(e,"hsl(var(--accent))",v.accent);if(a.style.setProperty("--glass-surface",Si(Sa(e,"hsl(var(--bg))",v.surface),v.surface)),n){Wo(A,{x:r.x*X,y:(r.top+zt.h/2)*X,length:zt.w*X,height:zt.h*X,fillEnd:(r.x+zt.w)*X,track:v.track,accent:O,fillOpacity:an(d.pos.x)});let De=Pn.h*wr/120,Le={...gr(Ht,De),refraction:wi,cornerRadius:999};return{...po(d.press.x,Pn,{w:Pn.w*wr,h:Pn.h*wr},1,Le),x:r.x+Ea+Pn.w/2+d.pos.x*x,y:r.top+zt.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let H=Tt*X,q=r.x*X,ee=r.top*X,Q=e.closest('[data-shape="circle"]')?Tt/2:30,re=Q/Tt*H;go(A,q,ee,H,H,re),A.fillStyle=v.well,A.fill();let V=an(d.fill.x);if(V>0){if(A.save(),A.globalAlpha=V,go(A,q,ee,H,H,re),A.fillStyle=O,A.fill(),V>.02){let De=q+H/2,Le=ee+H/2,se=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Fe,Ee])=>[De+Fe*H,Le+Ee*H]),ve=Math.hypot(se[1][0]-se[0][0],se[1][1]-se[0][1]),Te=Math.hypot(se[2][0]-se[1][0],se[2][1]-se[1][1]);A.strokeStyle="#ffffff",A.lineWidth=H*.13,A.lineCap="round",A.lineJoin="round",A.setLineDash([ve+Te,ve+Te]),A.lineDashOffset=(ve+Te)*(1-V),A.beginPath(),A.moveTo(se[0][0],se[0][1]),A.lineTo(se[1][0],se[1][1]),A.lineTo(se[2][0],se[2][1]),A.stroke()}A.restore()}let _=gr(Ht,Tt*_n*Xo/120),Re={..._,restRefraction:_.refraction*Ei,cornerRadius:Q*_n*Xo},$e=po(d.press.x,{w:Tt*_n,h:Tt*_n},{w:Tt*_n*Xo,h:Tt*_n*Xo},0,Re);return $e.radius=Q*($e.hy/(Tt/2)),{...$e,x:r.x+Tt/2,y:r.top+Tt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then(U=>{if(h){U.dispose();return}c=U,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>le())}var yr=()=>{for(let[e]of Xn)e.isConnected||Xn.get(e)?.dispose();vo&&document.querySelectorAll(xi).forEach(e=>{e.closest('[data-ui="liquid"]')&&Ti(e)})};function Ta(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===vo){vo&&yr();return}vo=t,vo?(_o=new MutationObserver(()=>yr()),_o.observe(document.body,{childList:!0,subtree:!0}),yr()):(_o?.disconnect(),_o=null,[...Xn.values()].forEach(n=>n.dispose()))}var wo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},La=1.08,Ra=1.04,ka=6,rt={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},yo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function Mr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Li=".btn",en=new Map,Vo=!1,qn=0,qo=0,Ri=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Aa=e=>{let t=en.get(e);return t||en.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},Yo=e=>e instanceof Element?e.closest(Li):null,Pa=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),Er=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function ki(e,t){let n=e.el,a=Math.max(n.offsetWidth,1),i=Math.max(n.offsetHeight,1),r=Math.max(a,i),u=1+2*ka/a,d=e.down||!!e.by,b=d?Math.min(La,u):e.hover?Math.min(1+(Ra-1)*.5,u):1,c=rn(e.press,d?1:0,wo.press,t);c=rn(e.gx,e.hover?1:0,wo.hoverX,t)||c,c=rn(e.gy,e.hover?1:0,wo.hoverY,t)||c,c=rn(e.scale,b,wo.press,t)||c;let h=r<=rt.smallUntil,x=e.hover&&!e.down?e.lean.x*.25:0,p=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let f=e.by,v=Er(e),O=h?f.nx-f.x-(v.x-f.cx):f.nx-yo(f.nx,v.x-a/2,v.x+a/2),H=h?f.ny-f.y-(v.y-f.cy):f.ny-yo(f.ny,v.y-i/2,v.y+i/2),q=h?rt.smallReach+rt.smallReachPerPx*r:Math.min(rt.reachMax,rt.reach+rt.reachPerPx*r);x=Mr(O,q,rt.resistance),p=Mr(H,q,rt.resistance),t>0&&(e.dx+=((v.x-f.lx)/t-e.dx)*Math.min(1,t*rt.driftIn),e.dy+=((v.y-f.ly)/t-e.dy)*Math.min(1,t*rt.driftIn)),f.lx=v.x,f.ly=v.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*rt.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*rt.driftOut);let E=e.by?{omega:2*Math.PI/(rt.follow+rt.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/rt.release,zeta:1-rt.releaseBounce};c=rn(e.px,x,E,t)||c,c=rn(e.py,p,E,t)||c;let T=h?rt.smallStretchMax:rt.stretchMax,$=Math.hypot(e.px.x,e.py.x),k=Math.hypot(e.px.v,e.py.v),P=Math.hypot(e.dx,e.dy),M=Math.min(T,rt.stretch*$/r+rt.stretchPerSpeed*k+rt.stretchPerDrift*P),K=$>.2?Math.atan2(e.py.x,e.px.x):k>1?Math.atan2(e.py.v,e.px.v):P>1?Math.atan2(e.dy,e.dx):0,de=1+M,L=1/Math.sqrt(1+M),U=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",X=e.scale.x,z=Math.abs(X-1)<1e-4?"":X.toFixed(4),A=M<1e-4?"":`rotate(${K.toFixed(4)}rad) scale(${de.toFixed(5)}, ${L.toFixed(5)}) rotate(${(-K).toFixed(4)}rad)`;return A!==e.turned&&(n.style.transform=e.turned=A),U!==e.moved&&(n.style.translate=e.moved=U),z!==e.scaled&&(n.style.scale=e.scaled=z),c||!!e.by||e.dx!==0||e.dy!==0}function Fa(e){qn=0;let t=Math.min(.05,qo?(e-qo)/1e3:1/60);qo=e;let n=!1;for(let[a,i]of en){if(!a.isConnected){en.delete(a);continue}ki(i,t)?n=!0:!i.hover&&!i.down&&en.delete(a)}n&&Vo?qn=requestAnimationFrame(Fa):qo=0}var Vn=()=>{!qn&&Vo&&(qn=requestAnimationFrame(Fa))},Ci=e=>{if(e.pointerType==="touch")return;let t=Yo(e.target);if(t&&!Pa(t)){let n=Aa(t);n.hover||(n.hover=!0,Vn())}},Ai=e=>{let t=Yo(e.target);if(t&&en.has(t)&&!t.contains(e.relatedTarget)){{let n=en.get(t);n.hover=!1,n.lean.x=n.lean.y=0}Vn()}},Pi=e=>{if(e.button!==0||Ri())return;let t=Yo(e.target);if(!t||Pa(t))return;let n=Aa(t);if(n.down=!0,!n.moved){let i=getComputedStyle(t).translate;n.own=!i||i==="none"?null:i.split(" ")}let a=Er(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:a.x,cy:a.y,lx:a.x,ly:a.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,Vn()},Fi=e=>{for(let t of en.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,Vn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=Er(t),a=t.el.offsetWidth||1,i=t.el.offsetHeight||1,r=Math.min(7,Math.max(a,i)*.1+2);t.lean.x=yo((e.clientX-n.x)/(a/2)*r,-r,r),t.lean.y=yo((e.clientY-n.y)/(i/2)*r,-r,r),Vn()}},Ca=e=>{for(let t of en.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,Vn())},Bi=e=>{Yo(e.target)&&e.preventDefault()};function Ba(e){if(typeof window>"u"||e===Vo)return;Vo=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",Bi,!0),document[t]("pointerover",Ci,!0),document[t]("pointerout",Ai,!0),window[t]("pointerdown",Pi,{capture:!0,passive:!0}),window[t]("pointermove",Fi,{capture:!0,passive:!0}),window[t]("pointerup",Ca,!0),window[t]("pointercancel",Ca,!0),!e){cancelAnimationFrame(qn),qn=0;for(let n of en.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";en.clear()}}var Oi=["TopLeft","TopRight","BottomRight","BottomLeft"];function Di(e,t,n){let a=e.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===e.borderTopRightRadius&&a===e.borderBottomRightRadius&&a===e.borderBottomLeftRadius?Math.min(parseFloat(a)||0,t/2,n/2):Oi.map(i=>{let[r="0",u=r]=e[`border${i}Radius`].split(" ");return{x:Math.max(0,Fn(r,t)),y:Math.max(0,Fn(u,n))}})}var Wa=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),Hi=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),Mo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function gn(e,t){let n=[],a=0,i=0;for(let r=0;r<e.length;r++){let u=e[r];u==="("?a++:u===")"?a--:u===t&&a===0&&(n.push(e.slice(i,r)),i=r+1)}return n.push(e.slice(i)),n.map(r=>r.trim()).filter(Boolean)}var Fn=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Yn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Fn(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Rr(e,t,n){let[a,i,r,u]=gn(e," ");return u?[a==="right"?t-Yn(i,t):Yn(i,t),r==="bottom"?n-Yn(u,n):Yn(u,n)]:((a==="top"||a==="bottom"||i==="left"||i==="right")&&([a,i]=[i,a]),[Yn(a,t),Yn(i,n)])}var Oa=new WeakMap;function jn(e,t=""){let n=Oa.get(e);if(n&&n.key===t)return n.ok;let a=!1;try{let i=document.createElement("canvas");i.width=i.height=1;let r=i.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(e,0,0,1,1),r.getImageData(0,0,1,1),a=!0)}catch{}return Oa.set(e,{key:t,ok:a}),a}var Sr=new WeakMap;function kr(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Sr.get(e);if(!n){let a=n=new Set;Sr.set(e,a),e.addEventListener("load",()=>{Sr.delete(e),a.forEach(i=>i())},{once:!0})}return n.add(t),!1}var Ni=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Ko=new Map;function Ua(e){let t=Ko.get(e);return t||(Ko.size>200&&Ko.clear(),t=new Image,Ni(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Ko.set(e,t)),t}function Da(e,t,n,a,i,r,u){let d=u.objectFit,b=i.w,c=i.h;if(d!=="fill"){let E=Math.min(i.w/n,i.h/a),T=d==="cover"?Math.max(i.w/n,i.h/a):d==="none"?1:d==="scale-down"?Math.min(1,E):E;b=n*T,c=a*T}let[h,x]=Rr(u.objectPosition,i.w-b,i.h-c),p=Wa(r)||b>i.w+.5||c>i.h+.5;p&&(e.save(),e.beginPath(),e.roundRect(i.x,i.y,i.w,i.h,r),e.clip()),e.drawImage(t,i.x+h,i.y+x,b,c),p&&e.restore()}var Ha=new WeakMap,Na=!1;function Gi(e,t,n,a,i,r){if(Na)return;let u=`${n}|${r}|${Math.round(a.w)}x${Math.round(a.h)}`,d=Ha.get(t);if(!d||d.key!==u){let b=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],h=[b,...b.querySelectorAll("*")];c.forEach((p,E)=>{let T=getComputedStyle(p),$=h[E];$.removeAttribute("class"),$.style.fill=T.fill,$.style.stroke=T.stroke,$.style.animation="none"}),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),b.setAttribute("width",String(a.w)),b.setAttribute("height",String(a.h)),b.style.color=n;let x=new Image;x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(b))}`,d={key:u,image:x},Ha.set(t,d)}kr(d.image,i)&&(jn(d.image)?e.drawImage(d.image,a.x,a.y,a.w,a.h):Na=!0)}function Ga(e,t){let n=[];for(let a of e){let i=gn(a," "),r=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)r.unshift(i.pop());if(!i.length)continue;let u=i.join(" ").replace(/currentcolor/gi,t);r.length||n.push({color:u,at:null,px:!1});for(let d of r)n.push({color:u,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function _a(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!a)return null;let i=!!a[1],r=gn(a[3],","),u=r[0]??"",d=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),b=d===""&&u!=="";if(a[2]==="linear"){let T=Math.PI,$="",k=b;if(/^to\s/.test(d)){let M=/top/.test(d)?"t":/bottom/.test(d)?"b":"",K=/left/.test(d)?"l":/right/.test(d)?"r":"";M&&K?$=M+K:T={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||K]??Math.PI,k=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let M=parseFloat(d);T=d.endsWith("turn")?M*Math.PI*2:d.endsWith("grad")?M*Math.PI/200:d.endsWith("rad")?M:M*Math.PI/180,k=!0}let P=Ga(k?r.slice(1):r,t);return P&&{kind:"linear",repeating:i,stops:P,angle:T,corner:$}}let c=b||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[h="",x="center"]=c?d.split(/\s*\bat\s+/):[],p=h.match(/-?[\d.]+(px|%)/g)??[],E=Ga(c?r.slice(1):r,t);return E&&{kind:"radial",repeating:i,stops:E,circle:/circle/.test(h)||p.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:p,at:x}}var jo=new Map;function Ii(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,a=jo.get(n);return a||(jo.size>300&&jo.clear(),a=gn(t,",").map(i=>_a(i,e.color)),jo.set(n,a)),a}function Ia(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function $a(e,t,n,a=1){let i=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let h=1;h<i.length;h++){if(i[h]===null){let x=h;for(;i[x]===null;)x++;let p=i[h-1],E=Math.max(i[x],p);for(let T=h;T<x;T++)i[T]=p+(E-p)*(T-h+1)/(x-h+1)}i[h]=Math.max(i[h],i[h-1])}let r=[];e.forEach((h,x)=>{let p=i[x],E=e[x-1],T=e[x+1],$=!Mo(h.color),k=$&&!!E&&Mo(E.color),P=$&&!!T&&Mo(T.color);k&&r.push([p,Ia(E.color)]),P&&r.push([p,Ia(T.color)]),!k&&!P&&r.push([p,h.color])});let u=r[0][0],d=r[r.length-1][0],b=d-u;if(n&&b>1e-4){let h=Math.floor(-u/b),x=Math.ceil((a-u)/b)-h;if(x>200)return null;let p=r;r=[];for(let E=h;E<h+x;E++)for(let[T,$]of p)r.push([T+E*b,$]);u+=h*b,d=u+x*b}let c=Math.max(d-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:r.map(([h,x])=>[Math.min(1,Math.max(0,(h-u)/c)),x])}}function Xa(e,t,n,a){if(t.kind==="linear"){let T=t.angle;if(t.corner){let le=Math.atan2(a,n);T={tr:le,br:Math.PI-le,bl:Math.PI+le,tl:-le}[t.corner]??le}let $=Math.sin(T),k=Math.cos(T),P=Math.abs(n*$)+Math.abs(a*k),M=$a(t.stops,P,t.repeating);if(!M)return;let K=le=>n/2+$*P*(le-.5),de=le=>a/2-k*P*(le-.5),L=e.createLinearGradient(K(M.from),de(M.from),K(M.to),de(M.to));for(let[le,U]of M.stops)L.addColorStop(le,U);e.fillStyle=L,e.fillRect(0,0,n,a);return}let[i,r]=Rr(t.at,n,a),u=[Math.abs(i),Math.abs(n-i)],d=[Math.abs(r),Math.abs(a-r)],b=t.extent.startsWith("closest")?Math.min:Math.max,c=b(...u),h=b(...d);if(t.size.length?(c=Fn(t.size[0],n),h=t.size[1]?Fn(t.size[1],a):c):t.circle?c=h=t.extent.endsWith("corner")?Math.hypot(c,h):b(c,h):t.extent.endsWith("corner")&&(c*=Math.SQRT2,h*=Math.SQRT2),c<.01||h<.01)return;let x=$a(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...d)/h));if(!x)return;let p=Math.max(0,c*x.from),E=e.createRadialGradient(0,0,p,0,0,Math.max(c*x.to,p+.001));for(let[T,$]of x.stops)E.addColorStop(T,$);e.save(),e.translate(i,r),e.scale(1,h/c),e.fillStyle=E,e.fillRect(-i,-r*c/h,n,a*c/h),e.restore()}function $i(e,t,n,a,i){let r=Ii(t),u=gn(t.backgroundSize,","),d=gn(t.backgroundPosition,","),b=gn(t.backgroundRepeat,",");for(let c=r.length-1;c>=0;c--){let h=r[c];if(!h)continue;let x=null,p=n.w,E=n.h;if(h.kind==="url"){if(x=Ua(h.src),!kr(x,i)||!jn(x))continue;p=x.naturalWidth,E=x.naturalHeight}let T=u[c%u.length]??"auto";if(T==="cover"||T==="contain"){let v=(T==="cover"?Math.max:Math.min)(n.w/p,n.h/E);p*=v,E*=v}else{let[v="auto",O="auto"]=gn(T," "),H=p/E;v!=="auto"&&(p=Fn(v,n.w)),O!=="auto"&&(E=Fn(O,n.h)),x&&v!=="auto"&&O==="auto"&&(E=p/H),x&&v==="auto"&&O!=="auto"&&(p=E*H)}if(!(p>=.5&&E>=.5))continue;let[$,k]=Rr(d[c%d.length]??"0% 0%",n.w-p,n.h-E),P=b[c%b.length]??"repeat",[M,K=M]=P.split(" "),de=P!=="repeat-y"&&M!=="no-repeat",L=P!=="repeat-x"&&K!=="no-repeat",le=n.x+$,U=n.y+k,X=de?Math.floor((a.x-le)/p):0,z=de?Math.floor((a.x+a.w-le-.01)/p):0,A=L?Math.floor((a.y-U)/E):0,f=L?Math.floor((a.y+a.h-U-.01)/E):0;if(!((z-X+1)*(f-A+1)>400))try{for(let v=A;v<=f;v++)for(let O=X;O<=z;O++)e.save(),e.translate(le+O*p,U+v*E),x?e.drawImage(x,0,0,p,E):Xa(e,h,p,E),e.restore()}catch{e.restore()}}}function zi(e,t,n,a,i,r,u,d){let b=t.textContent??"",c=b.replace(/\s+/g," ").trim();if(!c)return;d.selectNodeContents(t);let h=[...d.getClientRects()].filter(K=>K.width>.5);if(!h.some(u))return;let x=n.textTransform;x==="uppercase"?c=c.toLocaleUpperCase(r):x==="lowercase"?c=c.toLocaleLowerCase(r):x==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(K,de,L)=>de+L.toUpperCase()));let p=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=p?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let E=e.measureText("Hg\u0130\u015F"),T=E.fontBoundingBoxAscent,$=E.fontBoundingBoxDescent,k=e.measureText(" ").width,P=c.split(" "),M=0;h.forEach((K,de)=>{let L="";if(de===h.length-1)L=P.slice(M).join(" ");else for(;M<P.length;){let X=L?`${L} ${P[M]}`:P[M];if(L&&e.measureText(X).width>K.width+1)break;L=X,M++}if(!L||!u(K))return;let le=de===0&&!p&&/^\s/.test(b)&&K.width-e.measureText(L).width>k*.5?k:0,U=K.top-i+(K.height-(T+$))/2+T;e.fillText(L,K.left-a+le,U)})}var pn;function Wi(e,t,n,a){let i=e.getTransform(),r=i.a,u=i.d,d=Math.max(0,Math.floor(t.x*r+i.e)),b=Math.max(0,Math.floor(t.y*u+i.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*r+i.e))-d,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+i.f))-b;if(c<1||h<1)return;let x=Math.ceil(a*r*3);pn??=document.createElement("canvas"),pn.width=c+2*x,pn.height=h+2*x;let p=pn.getContext("2d");p&&(p.imageSmoothingEnabled=!1,p.drawImage(e.canvas,d,b,c,h,x,x,c,h),p.drawImage(pn,x,x,1,h,0,x,x,h),p.drawImage(pn,x+c-1,x,1,h,x+c,x,x,h),p.drawImage(pn,0,x,c+2*x,1,0,0,c+2*x,x),p.drawImage(pn,0,x+h-1,c+2*x,1,0,x+h,c+2*x,x),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(d,b,c,h),e.filter=`blur(${a*r}px)`,e.drawImage(pn,d-x,b-x),e.restore())}function Ui(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||gn(n,",").length!==1)return null;let a=e.maskSize||"auto",i=e.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(i))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,h,x,p)=>`${u*Number(h)/100+(x==="-"?-1:1)*Number(p)}px`);if(d.includes("calc("))return null;let b=_a(d,e.color);return b&&b.kind!=="url"?b:null}var _i=[],Tr=0;function Xi(e,t,n,a){let i=e.getTransform(),r=Math.max(0,Math.floor(t.x*i.a+i.e)),u=Math.max(0,Math.floor(t.y*i.d+i.f)),d=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*i.a+i.e))-r,b=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i.d+i.f))-u;if(d<1||b<1)return;let c=_i[Tr]??=[document.createElement("canvas"),document.createElement("canvas")],h=c.map(E=>(E.width=d,E.height=b,E.getContext("2d"))),[x,p]=h;if(!x||!p)return void a();x.drawImage(e.canvas,r,u,d,b,0,0,d,b),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),Tr++;try{a()}finally{Tr--,e.restore()}p.drawImage(e.canvas,r,u,d,b,0,0,d,b);try{for(let[E,T]of[[x,"destination-out"],[p,"destination-in"]])E.globalCompositeOperation=T,E.setTransform(i.a,0,0,i.d,i.e-r+t.x*i.a,i.f-u+t.y*i.d),Xa(E,n,t.w,t.h),E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(r,u,d,b),e.drawImage(c[0],r,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],r,u),e.restore()}function qi(e,t){let n=e.position!=="static",a=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return a?[a<0?0:3,a]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Vi(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let $=new Path2D;return $.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),$}let a=/^inset\((.*)\)$/s.exec(e);if(!a)return null;let[i,r=""]=a[1].split(/\s+round\s+/),u=($,k)=>$.endsWith("%")?parseFloat($)/100*k:parseFloat($)||0,d=i.trim().split(/\s+/),b=u(d[0],t.h),c=u(d[1]??d[0],t.w),h=u(d[2]??d[0],t.h),x=u(d[3]??d[1]??d[0],t.w),p=Math.max(0,t.w-x-c),E=Math.max(0,t.h-b-h),T=new Path2D;return T.roundRect(t.x+x,t.y+b,p,E,Math.min(r?u(r.trim().split(/\s+/)[0],Math.min(p,E)):0,p/2,E/2)),T}var Yi=["Top","Right","Bottom","Left"],Kn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],za=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Lr;function Ki(e){if(Lr?.of===e)return Lr.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Lr={of:e,is:t},t}function Cr(e,t,n){let{origin:a,region:i,pinnedIn:r,skip:u,onStale:d,cacheKey:b=document.documentElement.className,found:c}=n,h=a.left,x=a.top,p=[],E=M=>!i||M.right>i.left&&M.left<i.right&&M.bottom>i.top&&M.top<i.bottom,T=Ki(document.documentElement.lang),$=document.createRange(),k=(M,K,de=!1,L=getComputedStyle(M),le)=>{if(u?.(M)||L.display==="none"||L.visibility==="hidden")return;let U=K*Number(L.opacity);if(U<.01)return;if(!de&&M!==t&&(L.position==="fixed"||L.position==="sticky")){p.push({element:M,opacity:K}),c?.pinned.push(M);return}let X=()=>{let v=/flex|grid/.test(L.display),O=[];if(L.contentVisibility==="hidden")return;let H=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let q of M.childNodes){if(H!==void 0&&q!==H)continue;if(!(q instanceof Element)){O.push({node:q,childStyle:null,layer:1,z:0});continue}let ee=getComputedStyle(q),Q;if(ee.position!=="fixed"&&ee.position!=="sticky"&&ee.display!=="contents"&&(Q=q.getBoundingClientRect(),za(Q)||!E(Q)))continue;let[re,V]=qi(ee,v);O.push({node:q,childStyle:ee,layer:re,z:V,rect:Q})}O.sort((q,ee)=>q.layer-ee.layer||q.z-ee.z);for(let{node:q,childStyle:ee,rect:Q}of O)ee?k(q,U,!1,ee,Q):q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=U,zi(e,q,L,h,x,T,E,$))};if(L.display==="contents"){X();return}let z=le??M.getBoundingClientRect();if(za(z)||!E(z))return;if(c){if(de)c.touched=!0;else if(!c.loose){let v=M.style;c.loose=L.animationName!=="none"||L.backgroundImage!=="none"&&L.backgroundAttachment.includes("fixed")||!!v&&!!(v.transform||v.translate||v.rotate||v.scale)}}let A={x:z.left-h,y:z.top-x,w:z.width,h:z.height},f=Vi(L.clipPath,A);f&&(e.save(),e.clip(f));try{let v=Ui(L,A);v?Xi(e,A,v,()=>P(M,L,z,A,U,X)):P(M,L,z,A,U,X)}finally{f&&e.restore()}},P=(M,K,de,L,le,U)=>{let X=Di(K,de.width,de.height),z=/blur\(([\d.]+)px\)/.exec(K.backdropFilter);z&&Wi(e,L,X,Number(z[1])),e.globalAlpha=le;let A=K.backgroundClip!=="text";if(A&&Mo(K.backgroundColor)&&(e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.fillStyle=K.backgroundColor,e.fill()),A&&K.backgroundImage!=="none"){let v={...L};i&&(v.x=Math.max(L.x,i.left-h),v.y=Math.max(L.y,i.top-x),v.w=Math.min(L.x+L.w,i.right-h)-v.x,v.h=Math.min(L.y+L.h,i.bottom-x)-v.y);let O=K.backgroundAttachment.includes("fixed")?{x:-h,y:-x,w:innerWidth,h:innerHeight}:L;e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.clip(),$i(e,K,O,v,d),e.restore()}if(K.borderWidth!=="0px"){let v=Yi.map(_=>({width:parseFloat(K[`border${_}Width`])||0,line:K[`border${_}Style`],color:K[`border${_}Color`]})),[O,H,q,ee]=v.map(_=>_.width),Q=v.every(_=>_.width===O&&_.line===v[0].line&&_.color===v[0].color),re=[[L.x,L.y],[L.x+L.w,L.y],[L.x+L.w,L.y+L.h],[L.x,L.y+L.h]],V=[[L.x+ee,L.y+O],[L.x+L.w-H,L.y+O],[L.x+L.w-H,L.y+L.h-q],[L.x+ee,L.y+L.h-q]];v.forEach(({width:_,line:Re,color:$e},De)=>{if(!(!(_>0)||Re==="none"||!Mo($e)||Q&&De>0)){if(e.save(),e.beginPath(),Q)e.roundRect(L.x+_/2,L.y+_/2,L.w-_,L.h-_,Hi(X,_/2));else{let[Le,se,ve,Te]=[re[De],re[(De+1)%4],V[(De+1)%4],V[De]];Wa(X)&&(e.roundRect(L.x,L.y,L.w,L.h,X),e.clip(),e.beginPath());for(let[ct,ut]of[Kn(Le,Te),Kn(se,ve),Kn(ve,se),Kn(Te,Le)])e.lineTo(ct,ut);e.clip(),e.beginPath();let Fe=[(Le[0]+Te[0])/2,(Le[1]+Te[1])/2],Ee=[(se[0]+ve[0])/2,(se[1]+ve[1])/2];e.moveTo(...Kn(Fe,Ee)),e.lineTo(...Kn(Ee,Fe))}e.lineWidth=_,e.strokeStyle=$e,e.setLineDash(Re==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(M instanceof SVGSVGElement){Gi(e,M,K.color,L,d,b);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&jn(M)&&e.drawImage(M,L.x,L.y,L.w,L.h);return}if(M instanceof HTMLImageElement){let v=M.currentSrc||M.src;if(!v)return;let O=M.complete&&M.naturalWidth&&jn(M,v)?M:Ua(v);kr(O,d)&&jn(O,v)&&Da(e,O,O.naturalWidth,O.naturalHeight,L,X,K);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&jn(M,M.currentSrc)&&Da(e,M,M.videoWidth,M.videoHeight,L,X,K);return}let f=M!==t&&K.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;f&&(e.save(),e.beginPath(),e.roundRect(L.x,L.y,L.w,L.h,X),e.clip()),U(),f&&e.restore()};k(t,1);for(let M=0;M<p.length;M++){if(r){let K=p[M].element.getBoundingClientRect();if(!(K.right>r.left&&K.left<r.right&&K.bottom>r.top&&K.top<r.bottom))continue}k(p[M].element,p[M].opacity,!0)}e.globalAlpha=1}function qa(e,t,n,a,i){Cr(e,t,{...i,origin:n,region:{left:n.left-a,top:n.top-a,right:n.left+n.width+a,bottom:n.top+n.height+a}})}function it(e,t,{omega:n,zeta:a},i){let r=e.x-t;if(a>.9995){let b=e.v+n*r,c=Math.exp(-n*i);e.x=t+(r+b*i)*c,e.v=(e.v-n*b*i)*c}else{let b=n*Math.sqrt(1-a*a),c=(e.v+a*n*r)/b,h=Math.exp(-a*n*i),x=Math.cos(b*i),p=Math.sin(b*i),E=(r*x+c*p)*h;e.x=t+E,e.v=h*b*(c*x-r*p)-a*n*E}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var Bn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Pe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Eo={...Bn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},ji={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Qo={...Bn,stack:3.5,hold:.5},Ka={...Eo,stack:Qo.stack,hold:Qo.hold},Lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},So={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},et={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},sn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ji(e){return sn.on?Math.min(Math.max(sn.reach*e,sn.reachMin),Math.max(sn.reachMin,sn.reachMax)):0}var On=new WeakSet,To={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},Qi="default";var ja=e=>e??Qi,Zo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Va(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Ja={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},fe={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},je={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},ge=(e,t,n)=>e+(t-e)*n,ne=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ge=(e,t,n)=>{let a=ne((n-e)/(t-e));return a*a*(3-2*a)},Qa=(e,t,n)=>[ge(e[0],t[0],n),ge(e[1],t[1],n),ge(e[2],t[2],n)],Za=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Zi=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),el=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function es(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Zi(n)&&el(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var tl=120,Ya=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],nl=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ol=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,rl=`#version 300 es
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
`;function al(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,s)=>{let m=t.createShader(o);return m?(t.shaderSource(m,s),t.compileShader(m),m):null},a=n(t.VERTEX_SHADER,nl),i=n(t.FRAGMENT_SHADER,rl),r=t.createProgram();if(!a||!i||!r)return null;if(t.attachShader(r,a),t.attachShader(r,i),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){for(let o of[a,i])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(r,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},b=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let s=t.createTexture();return t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),b(o),o&&t.generateMipmap(t.TEXTURE_2D),s},h=d(),x=(o,s,m,g)=>o.tex&&o.w===s&&o.h===m?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),b(g),t.texStorage2D(t.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(s,m)))+1:1,t.RGBA8,s,m),o.w=s,o.h=m,!0),p=(o,s,m,g)=>{let S=s.width,y=s.height;if(x(o,S,y,m)&&(g=null),g&&h.ctx){let l=Math.min(S,Math.max(h.canvas.width,g.w)),W=Math.min(y,Math.max(h.canvas.height,g.h));(h.canvas.width!==l||h.canvas.height!==W)&&(h.canvas.width=l,h.canvas.height=W),g={x:Math.min(g.x,S-l),y:Math.min(g.y,y-W),w:l,h:W};let Y=h.ctx;Y.globalCompositeOperation="copy",Y.imageSmoothingEnabled=!1,Y.drawImage(s,g.x,g.y,g.w,g.h,0,0,g.w,g.h),t.texSubImage2D(t.TEXTURE_2D,0,g.x,y-g.y-g.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else g=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,s);return m&&t.generateMipmap(t.TEXTURE_2D),g??null},E=d(),T=d();if(!E.ctx||!T.ctx)return null;let $=12,k=new Map,P=0,M=(o,s)=>{let m=d();return m.canvas.width=o,m.canvas.height=s,m},K=(o,s,m,g)=>{let S=`${o}x${s}|${m}x${g}`,y=k.get(S);if(!y){if(k.size>=$){let l="",W=1/0;for(let[J,ce]of k)ce.used<W&&([l,W]=[J,ce.used]);let Y=k.get(l);for(let J of Y?[Y.back,Y.front]:[])J&&(J.canvas.width=J.canvas.height=0);k.delete(l)}k.set(S,y={back:M(o,s),front:null,used:0})}return m&&!y.front&&(y.front=M(m,g)),y.used=++P,y},de={most:2},L=(o,s)=>{let m=o.refraction;if(!m||o.blob?.material||ne(m.blurMix??1)<1)return 0;let g=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*s;return g>0?ne(Math.floor(Math.log2(g*.8)-.5),0,de.most):0},le=new Map,U=d();if(!U.ctx)return null;let X=[],z=new Map,A=.5,f=new Set,v=.25,O=2,H=document.createElement("canvas"),q=H.getContext("2d",{willReadFrequently:!0}),ee=o=>{if(!q)return null;let s=Math.max(1,Math.round(o.width*v)),m=Math.max(1,Math.round(o.height*v));return(H.width<s||H.height<m)&&(H.width=Math.max(H.width,s),H.height=Math.max(H.height,m)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(o,0,0,o.width,o.height,0,0,s,m),q.getImageData(0,0,s,m).data},Q=(o,s)=>{if(o.length!==s.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-s[m])>O)return!0;return!1},re,V=()=>{if(re!==void 0)return re;re=null;let o=n(t.FRAGMENT_SHADER,ol),s=t.createProgram(),m=t.createFramebuffer();return!o||!s||!m||(t.attachShader(s,a),t.attachShader(s,o),t.bindAttribLocation(s,u,"a"),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))?null:(t.useProgram(s),t.uniform1i(t.getUniformLocation(s,"uWas"),4),t.uniform1i(t.getUniformLocation(s,"uNext"),5),t.useProgram(r),re={program:s,at:t.getUniformLocation(s,"uMix"),fbo:m,sure:!1})},_=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},Re=(o,s,m,g)=>{let S=V();if(!S)return _(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),x(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,S.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!S.sure&&(S.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),re=null,_(o);t.viewport(0,0,o.w,o.h),t.useProgram(S.program),t.uniform4f(S.at,o.dx,o.dy,s,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(r),t.viewport(0,0,m,g),t.generateMipmap(t.TEXTURE_2D)},$e=400,De=2e3,Le=!1,se=!1,ve={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.activeTexture(t.TEXTURE0);let Te=120,Fe={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(r,"uBack"),0),t.uniform1i(t.getUniformLocation(r,"uFront"),1),t.uniform1i(t.getUniformLocation(r,"uAround"),2);let Ee={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(r,"uFrostPic"),3);let ct=t.getUniformLocation(r,"uFrostPass"),ut=0,ye={tex:null,fbo:null,w:0,h:0,broken:!1},Rt=(o,s)=>{if(ye.broken)return!1;if(ye.tex&&ye.w>=o&&ye.h>=s)return!0;let m=Math.max(ye.w,o),g=Math.max(ye.h,s);return ye.tex&&t.deleteTexture(ye.tex),ye.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ye.tex),b(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,m,g),ye.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye.tex,0),ye.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),ye.w=m,ye.h=g,!ye.broken},Ve=new Map,tn=o=>(Ve.has(o)||Ve.set(o,t.getUniformLocation(r,o)),Ve.get(o)??null),_e=[],vt=[],Yt=[],I=(o,s,m,g,S)=>{vt.push(o),Yt.push(m===void 0?1:g===void 0?2:S===void 0?3:4),_e.push(s,m??0,g??0,S??0)},vn=new Map,Mt=()=>{for(let o=0;o<vt.length;o++){let s=o*4,m=_e[s],g=_e[s+1],S=_e[s+2],y=_e[s+3],l=vn.get(vt[o]);if(l&&l[0]===m&&l[1]===g&&l[2]===S&&l[3]===y)continue;l?[l[0],l[1],l[2],l[3]]=[m,g,S,y]:vn.set(vt[o],l=[m,g,S,y]);let W=tn(vt[o]);Yt[o]===1?t.uniform1f(W,m):Yt[o]===2?t.uniform2f(W,m,g):Yt[o]===3?t.uniform3f(W,m,g,S):t.uniform4f(W,m,g,S,y)}},Pt=new WeakMap,Je=new Set,Nt=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Gt=document.createElement("canvas");Gt.width=Gt.height=1;let ft=Gt.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,dt=new Map,Xe=o=>{if(!ft)return[1,1,1,1];let s=Kt.test(o)&&!/currentcolor/i.test(o),m=s?dt.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let g=document.createElement("span");g.style.color=o,document.body.appendChild(g);let S=getComputedStyle(g).color;g.remove(),ft.clearRect(0,0,1,1),ft.fillStyle=S,ft.fillRect(0,0,1,1);let[y,l,W,Y]=ft.getImageData(0,0,1,1).data;return s&&(dt.size>400&&dt.clear(),dt.set(o,[y/255,l/255,W/255,Y/255])),[y/255,l/255,W/255,Y/255]},ke={x:0,y:0,active:!1,moved:!1,mix:0},ze={x:0,y:0,over:null,id:-1},tt=new Map,ln=!1,Qe=o=>o.canvas.parentElement,cn=o=>!!o.blob&&Math.abs(ze.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(ze.y-(o.sy+o.blob.y))<=o.blob.hy,Dn=(o,s)=>{if((Math.abs(ze.x-s.sx)>s.hx||Math.abs(ze.y-s.sy)>s.hy)&&!cn(s))return!1;if(s.free)return!0;let m=Qe(o);return!!m&&ze.over instanceof Node&&m.contains(ze.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},no=o=>{let s=Qe(o);for(let[m,g]of tt){let S=Qe(m);if(m!==o&&!g.free&&m.visible&&s&&S&&S!==s&&s.contains(S)&&Dn(m,g))return!1}return!0},Wt=(o,s,m)=>{let g=tt.get(o);if(!g)return!1;let S=g.press||g.key,y=Lt.on&&S?Lt.press:0;if(m){let l=g.glow.x!==y;return g.glow.x=y,g.glow.v=0,l}return it(g.glow,y,S?{omega:2*Math.PI/Math.max(Lt.rise,.01),zeta:ne(1-Lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Lt.fade,.01),zeta:1},s)},oo=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Be=new Map,nn=(o,s=!1)=>{if(s)return{...nn(o),...ji};if(o<=0)return Bn;if(o>=1)return Eo;let m={...Bn};for(let g of Object.keys(m))m[g]=ge(Bn[g],Eo[g],o);return m},Rn=(o,s,m,g,S,y=!1,l=!1)=>{let W=Qe(o);if(!W)return null;let Y=Be.get(o);Y||Be.set(o,Y={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=W.getBoundingClientRect();Y.glow.x<.08&&(Y.spread.x=Y.spread.v=0),Y.x=s===void 0?0:ne(s-(J.left+J.width/2),-J.width/2,J.width/2),Y.y=m===void 0?0:ne(m-(J.top+J.height/2),-J.height/2,J.height/2),Y.choice=!!g,Y.halo=y,Y.brief=l,Y.height=(g??S??W).offsetHeight,Y.small=g?0:1-Ge(2,2.4,(S??W).offsetWidth/Math.max(Y.height,1));let ce=nn(Y.small,Y.brief);return Y.level=Math.min(Math.max(Y.glow.x,0)+(g?ce.select:1),ce.stack),Y.hold=ce.hold,B(),Y},ro=(o,s,m)=>{let g=Be.get(o);if(!g)return!1;if(m){let J=g.glow.x!==0;return g.glow.x=g.glow.v=g.spread.x=g.spread.v=g.hold=0,J}let S=g.by!==-1||g.key||g.hold>0,y=g.hold>0;g.hold=Math.max(0,g.hold-s);let l=nn(g.small,g.brief),W=it(g.glow,S?g.level:0,{omega:S?l.riseSpeed:l.fadeSpeed,zeta:1},s),Y=it(g.spread,S||g.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},s);return y||W||Y&&g.glow.x>.004},Po=o=>{let s=Be.get(o);if(!s||s.glow.x<=.004)return;let m=nn(s.small,s.brief),g=Math.max(.5,o.grow??1),S=ne(s.spread.x),y=s.choice?m.selectReach+m.selectSpread*S:m.reach+m.spread*S;return{x:s.x/g,y:s.y/g,r:s.height*y,amount:Math.max(0,s.glow.x)*m.amount,blob:1,halo:s.halo?{around:"body",amount:m.halo}:void 0}},Ft=new Map,Fo=o=>{let s=Ft.get(o);return s||Ft.set(o,s={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),s},ao=(o,s)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-s.x.x,y:m.top+m.height/2-s.y.x}},Hn=(o,s)=>{s.by=null,o.held=!1},Bo=(o,s,m)=>{let g=Ft.get(o);if(!g&&o.grow===void 0)return!1;let S=Qe(o);if(!S)return!1;let y=g??Fo(o);y.by&&(o.pull!==!0||!et.on)&&Hn(o,y);let l=1,W=1,Y=!1;if(m)y.x.x=y.x.v=y.y.x=y.y.v=y.driftX=y.driftY=0;else if(y.by||y.x.x!==0||y.y.x!==0||y.x.v!==0||y.y.v!==0||y.driftX!==0||y.driftY!==0){let at=Math.max(S.offsetWidth,1),Ne=Math.max(S.offsetHeight,1),Ye=Math.max(at,Ne),ht=Ye<=et.smallUntil,bt=0,ot=0,Se=y.by;if(Se){let gt=ao(S,y),Gn=ht?Se.nowX-Se.x-(gt.x-Se.cx):Se.nowX-ne(Se.nowX,gt.x-at/2,gt.x+at/2),In=ht?Se.nowY-Se.y-(gt.y-Se.cy):Se.nowY-ne(Se.nowY,gt.y-Ne/2,gt.y+Ne/2),co=ht?et.smallReach+et.smallReachPerPx*Ye:Math.min(et.reachMax,et.reach+et.reachPerPx*Ye);bt=Va(Gn,co,et.resistance),ot=Va(In,co,et.resistance),s>0&&(y.driftX+=((gt.x-Se.lastX)/s-y.driftX)*Math.min(1,s*et.driftIn),y.driftY+=((gt.y-Se.lastY)/s-y.driftY)*Math.min(1,s*et.driftIn)),Se.lastX=gt.x,Se.lastY=gt.y}else y.driftX=Math.abs(y.driftX)<1?0:y.driftX*Math.exp(-s*et.driftOut),y.driftY=Math.abs(y.driftY)<1?0:y.driftY*Math.exp(-s*et.driftOut);let jt=Se?{omega:2*Math.PI/(et.follow+et.followPerPx*Se.size),zeta:1}:{omega:2*Math.PI/et.release,zeta:1-et.releaseBounce},Cn=it(y.x,bt,jt,s),io=it(y.y,ot,jt,s),Ho=ht?et.smallStretchMax:et.stretchMax,Ct=(gt,Gn,In)=>Math.min(Ho,et.stretch*Math.abs(gt.x)/Gn+et.stretchPerSpeed*Math.abs(gt.v)+et.stretchPerDrift*Math.abs(In)),un=Ct(y.x,at,y.driftX),lo=Ct(y.y,Ne,y.driftY);l=(1+un)/Math.sqrt(1+lo),W=(1+lo)/Math.sqrt(1+un),Y=!!Se||Cn||io||y.driftX!==0||y.driftY!==0}let J=Math.abs(y.x.x)>.01||Math.abs(y.y.x)>.01,ce=`${y.x.x.toFixed(3)}px`,ue=`${y.y.x.toFixed(3)}px`,R=J?y.own?`calc(${y.own[0]} + ${ce}) calc(${y.own[1]??"0px"} + ${ue})`:`${ce} ${ue}`:"",ie=o.grow??1,we=Math.abs(l-1)<1e-4&&Math.abs(W-1)<1e-4,oe=we?ie===1?"":ie.toFixed(4):`${(ie*l).toFixed(5)} ${(ie*W).toFixed(5)}`;(R!==y.moved||oe!==y.scaled)&&(Y=!0),R!==y.moved&&(S.style.translate=y.moved=R),oe!==y.scaled&&(S.style.scale=y.scaled=oe);let Ue=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return Ue.x=J?y.x.x:0,Ue.y=J?y.y.x:0,Ue.sx=we?1:l,Ue.sy=we?1:W,Y},Oo=o=>{let s=ke.x-o.screenX,m=ke.y-o.screenY,g=Math.hypot(s,m),S=o.cursorLight?ke.mix:0;return{aim:S>0&&g>.5?Math.round(Math.atan2(m,s)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:S}},Nn=(o,s)=>{let m=Lt.on&&s.pointerLight!==!1?ne(o.glow.x):0;if(m<=0)return null;let g=.2126*s.surface[0]+.7152*s.surface[1]+.0722*s.surface[2],S=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(s.hx,s.hy),y=ne(Lt.size*2*S,Lt.sizeMin,Math.max(Lt.sizeMin,Lt.sizeMax));return[o.x,o.y,y,m*ne(ge(Lt.strengthDark,Lt.strength,Ge(.25,.6,g)))]},kn=4,so=Array.from({length:kn},(o,s)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${s}]`)),Do=Array.from({length:kn},(o,s)=>`uNearPair[${s}]`),wn=so[0].length*4+2,yn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ne((1-o.refraction.frost)/.4):0,zr=o=>{let s=o.reflection?ne(o.reflection.height*Pe.reach,Pe.reachMin,Math.max(Pe.reachMin,Pe.reachMax)):0;return{deep:Math.max(.01,Pe.depth)*Math.max(1,Math.min(o.hx,o.hy,s||1/0)),reach:yn(o)>0&&o.reflection?s:0,soft:Math.max(0,Pe.soft)*s}},Ut=new Map,w=new Set,C=!1,F=(o,s)=>{let m=Qe(o);if(!m||!s||s.width<2||s.height<2)return null;let g=s.scale&&s.scale>0?s.scale:1,S=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)),y=s.refraction?(s.band??0)*s.unit:0;return{v:o,m:s,host:m,g,sx:s.screenX,sy:s.screenY,x:s.screenX+s.bodyX*g,y:s.screenY,hx:Math.max(s.hx,.5*s.unit)*g,hy:Math.max(s.hy,.5*s.unit)*g,r:S*g,fr:Math.min(Math.max(S,y),Math.max(0,Math.min(s.hx,s.hy)-.5))*g,rest:tl*s.unit*g,du:s.unit*g}},N=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,Z=(o,s,m,g,S)=>{let y=1/o.du,l=s.m,W=l.refraction,Y=l.border?Math.max(0,l.borderWidth??1):0,J=l.border??l.color;S.push((s.x-o.sx)*y,(s.y-o.sy)*y,s.hx*y,s.hy*y),S.push(s.r*y,s.fr*y,Math.max(m*y,.001),Math.max(l.bevel,2)*s.du*y),S.push(l.color[0],l.color[1],l.color[2],W?ne(W.frost):0),S.push(J[0],J[1],J[2],Y>0?ne(l.borderAlpha??1):0),S.push((W?.refract??0)*s.du*y,W?1:0,Y*s.g*y,Oo(l).aim),S.push(l.shadow*l.strength,l.shadowSoftness*s.du*y,l.shadowOffset*s.du*y,s.du*y);let ce=zr(l),ue=yn(o.m);S.push(ce.deep*s.g*y,ce.reach*s.g*y,ce.soft*s.g*y,ue>0?yn(l)/ue:0);let R=l.glow??Po(s.v);R?S.push((s.sx+R.x*s.g-o.sx)*y,(s.sy+R.y*s.g-o.sy)*y,R.r*s.g*y,Math.max(0,R.amount)):S.push(0,0,1,0);let ie=tt.get(s.v),we=ie?Nn(ie,l):null;we?S.push((s.sx+we[0]*s.g-o.sx)*y,(s.sy+we[1]*s.g-o.sy)*y,we[2]*s.g*y,we[3]):S.push(0,0,1,0);let[oe,Ue]=[N(o.host),N(s.host)];S.push((oe!==Ue?Ue>oe:o.host.compareDocumentPosition(s.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,g)},me=o=>{let s=[],m=new Set;for(let l of Je){if(l.button!==!0||!l.visible)continue;m.add(l);let W=o.get(l);W===void 0&&o.set(l,W=l.lens(!1));let Y=F(l,W);Y&&s.push(Y)}w=m;let g=new Set,S=new Set,y=new Set;for(let l of s){let W=[];for(let R of s){if(R===l||l.host.contains(R.host)||R.host.contains(l.host))continue;let ie=Ji(Math.min(l.rest,R.rest));if(ie<=0)continue;let we=Math.max(Math.abs(R.x-l.x)-l.hx-R.hx,Math.abs(R.y-l.y)-l.hy-R.hy),oe=ie*(1-Ge(.5,1,we/ie));oe>.05&&W.push({b:R,gap:we,k:oe,join:(1-Ge(ie/4,ie/2,we))*ne(sn.light)})}W.sort((R,ie)=>R.gap-ie.gap);let Y=[],J=[];for(let{b:R,k:ie,join:we}of W.slice(0,kn))Z(l,R,ie,we,Y),J.push(R.host);let ce=Ut.get(l.v);((ce?.length??0)!==Y.length||Y.some((R,ie)=>R!==ce[ie]))&&g.add(l.v),Y.length?(Ut.set(l.v,Y),y.add(l.v)):Ut.delete(l.v);let ue=l.v.near??[];(ue.length!==J.length||J.some(R=>!ue.includes(R)))&&(l.v.near=J.length?J:void 0,S.add(l.v))}for(let l of[...Ut.keys()])y.has(l)||(Ut.delete(l),g.add(l));return{changed:g,regrouped:S}},j={grain:32,most:.85},Me=(o,s,m,g,S,y)=>{let l=s.refraction;if(!l?.part||y||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||s.blob||s.droplet&&s.droplet.r>0||s.droplets?.length||o.button===!0&&sn.on&&Ut.get(o)?.length)return null;let W=s.unit,Y=l.magnify>=0?1:1/(1+l.magnify),J=Math.max(s.hx,W/2)+2,ce=Math.max(s.hy,W/2)+2,ue=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*W,R=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(W*m/2.27,.001)),ie=2**(Math.ceil(Math.max(R,0))+2)+4,we=(Ye,ht,bt)=>{let ot=Math.max(0,Math.floor(ne(Ye*m,0,bt)-ie)),Se=Math.min(bt,Math.ceil(ne(ht*m,0,bt)+ie)),jt=Math.min(bt,Math.ceil((Se-ot)/j.grain)*j.grain);return[Math.max(0,Math.min(ot,bt-jt)),jt]},[oe,Ue]=we(s.cx+Math.min(0,Y*(s.bodyX-J))-ue,s.cx+Math.max(0,Y*(s.bodyX+J))+ue,g),[at,Ne]=we(s.cy-Y*ce-ue,s.cy+Y*ce+ue,S);return Ue*Ne<j.most*g*S?{x:oe,y:at,w:Ue,h:Ne}:null},Ze=(o,s)=>!o||!!s&&o.x<=s.x&&o.y<=s.y&&o.x+o.w>=s.x+s.w&&o.y+o.h>=s.y+s.h,xe={pad:3,most:.85},Ce=(o,s,m,g,S,y)=>{if(S||y||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,W=Math.max(o.hx/l,.5),Y=Math.max(o.hy/l,.5),J=W,ce=Y,ue=Y;if(o.shadow*o.strength>0){let Ye=o.shadowSoftness,ht=o.shadowOffset;if(!(Ye>0)||!Number.isFinite(ht))return null;J=W+1.5*Ye,ce=Y+Math.max(0,Ye-ht,1.5*Ye-1.6*ht),ue=Y+Math.max(0,Ye+ht,1.5*Ye+1.6*ht)}let R=l*s,ie=(o.cx+o.bodyX)/l,we=o.cy/l,oe=Math.max(0,Math.floor((ie-J)*R)-xe.pad),Ue=Math.min(m,Math.ceil((ie+J)*R)+xe.pad),at=Math.max(0,Math.floor((we-ce)*R)-xe.pad),Ne=Math.min(g,Math.ceil((we+ue)*R)+xe.pad);return Ue>oe&&Ne>at&&(Ue-oe)*(Ne-at)<xe.most*m*g?{x:oe,y:at,w:Ue-oe,h:Ne-at}:null},pe=(o,s,m,g,S=!1,y=!1)=>{let l=g!==void 0?g:o.lens(s),W=Pt.get(o);if(W||Pt.set(o,W={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),W.sent.length=0;return}let Y=`${l.left}|${l.top}|${l.width}|${l.height}`;if(Y!==W.box){W.box=Y;let G=o.canvas.style;G.left=`${l.left}px`,G.top=`${l.top}px`,G.width=`${l.width}px`,G.height=`${l.height}px`}let J=Math.min(window.devicePixelRatio||1,2),ce=Math.max(2,Math.round(l.width*J)),ue=Math.max(2,Math.round(l.height*J));(o.canvas.width!==ce||o.canvas.height!==ue)&&(o.canvas.width=ce,o.canvas.height=ue,W.sent.length=0);let R=l.unit,ie=l.refraction,we=!0,oe,Ue,at=!!ie&&ie.paint.length>1,Ne=L(l,J),Ye=ie?.part?Me(o,l,J,ce,ue,Ne):null;if(ie){oe=le.get(o),oe||le.set(o,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let G=performance.now(),St=oe.w===ce&&oe.h===ue&&oe.skip===Ne,wt=Ze(oe.held,Ye);ke.active&&Math.abs(ke.x-l.screenX)<=l.width/2+Fe.reach&&Math.abs(ke.y-l.screenY)<=l.height/2+Fe.reach&&(oe.near=G);let Dt=y&&G-oe.near>Fe.after;if(we=!m&&St&&wt&&(S||Dt||G-oe.at<Te),!we){let Jt=Ne?Math.max(2,Math.ceil(ce/2**Ne)):ce,Qt=Ne?Math.max(2,Math.ceil(ue/2**Ne)):ue,st=K(Jt,Qt,at?ce:0,at?ue:0);st.back.ctx.setTransform(1,0,0,1,0,0),st.back.ctx.clearRect(0,0,Jt,Qt),Ne?st.back.ctx.setTransform(Jt/l.width,0,0,Qt/l.height,0,0):st.back.ctx.setTransform(J,0,0,J,0,0),at&&st.front&&(st.front.ctx.setTransform(1,0,0,1,0,0),st.front.ctx.clearRect(0,0,ce,ue),st.front.ctx.setTransform(J,0,0,J,0,0)),we=ie.paint(st.back.ctx,(st.front??T).ctx)===!1&&St&&wt,we||(Ue=st,oe.w=ce,oe.h=ue,oe.skip=Ne,oe.at=G)}}_e.length=vt.length=Yt.length=0;let ht=ie?ne((1-ie.frost)/.4):0,bt=l.strength*Math.max(0,l.tune?.mirror??1)*ht,ot=bt>.001?l.reflection:void 0;if(s&&l.reflection&&!ot){let G=z.get(o);G&&(G.due=!0)}let Se,jt=!1,Cn,io=-1;if(ot){let G=z.get(o);G||(Pe.fade>0&&V(),z.set(o,G={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Cn=G;let St=G,wt=ne(ot.height*Pe.reach,Pe.reachMin,Math.max(Pe.reachMin,Pe.reachMax)),Dt=Math.max(2,Math.ceil((l.width+2*wt)*A)),Jt=Math.max(2,Math.ceil((l.height+2*wt)*A)),Qt=performance.now();if((s||ot.live&&m||G.w!==Dt||G.h!==Jt||G.reach!==wt)&&(G.due=!0),!(G.due&&G.w&&o.around==="moving"&&!ot.live)){if(G.due&&G.w&&Le&&!ot.live&&Qt-G.at<De)G.busy=!0;else if(G.due&&G.w&&Qt-G.at<$e)G.timer||(G.timer=window.setTimeout(()=>{St.timer=0,z.get(o)===St&&(o.repaint=!0,B())},$e-(Qt-G.at)));else if(G.due){G.due=!1,(U.canvas.width!==Dt||U.canvas.height!==Jt)&&(U.canvas.width=Dt,U.canvas.height=Jt);let st=U.ctx;st.setTransform(1,0,0,1,0,0),st.clearRect(0,0,Dt,Jt),st.setTransform(A,0,0,A,wt*A,wt*A),ot.paint(st,wt),Se=G,G.since&&Qt-G.since>=G.over&&_(G);let Kr=Math.max(0,ot.live?Math.min(Pe.fade,$e):Pe.fade),jr=G.pic.tex!==null&&G.w===Dt&&G.h===Jt&&G.reach===wt,lr=Kr>0?ee(U.canvas):null;jr&&lr&&G.glance&&Q(lr,G.glance)&&V()?(jt=!0,G.since=Qt,G.over=Kr,G.even=!!ot.live,G.dx=(l.left-G.left)*A/Dt,G.dy=-(l.top-G.top)*A/Jt):jr||(G.since=0),G.glance=lr,G.w=Dt,G.h=Jt,G.at=Qt,G.left=l.left,G.top=l.top,G.reach=wt,X.push(G),we=!1}}if(G.since){we=!1;let st=(Qt-G.since)/G.over;io=st>=1?1:G.even?st:.5-.5*Math.cos(Math.PI*st),st<1&&f.add(o)}I("uAroundBox",(G.left-l.left-G.reach)/R,(G.top-l.top-G.reach)/R,G.w/A/R,G.h/A/R),I("uAroundScale",A*R),I("uReach",wt/R)}else I("uAroundBox",0,0,1,1),I("uAroundScale",1),I("uReach",0);I("uTextured",ie?1:0),I("uRefract",ie?.refract??0),I("uMag",ie?.magnify??0),I("uDisp",ie?.dispersion??0),I("uBlurCenter",ie?.blurCenter??0),I("uBlurEdge",ie?.blurEdge??0),I("uBlurShift",Math.log2(Math.max(R*J/2.27,.001))),I("uFrost",ie?.frost??0),I("uBackSkip",Ne),I("uFrostBlur",Math.max(0,ie?.blur??0)/R),I("uFrostMix",ne(ie?.blurMix??1));let Ho=Math.max(0,ie?.radial??0);I("uRadial",Ho*window.innerWidth/R,Ho*window.innerHeight/R);let Ct=ie?.bezel&&ie.bezel.depth>0?ie.bezel:void 0;I("uBezel",Ct?Ct.depth/R:0,Ct?Ct.bend/R:0,Ct?ne(Ct.zoom??1,.25,8):1,Ct?Math.max(0,Ct.split??0):0),I("uBezelShine",Ct?ne(Ct.shine??0):0),I("uCssPx",1/R),I("uSize",ce,ue),I("uUnit",R*J),I("uDevicePx",1/(R*J)),I("uCenter",l.cx/R,l.cy/R),I("uHalf",Math.max(l.hx/R,.5),Math.max(l.hy/R,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/R);I("uRadius",un);let lo=ie?Ct?Ct.depth/R:l.band??0:0;I("uBand",lo);let gt=G=>Math.min(Math.max(G,lo),Math.max(0,(Math.min(l.hx,l.hy)-.5)/R));I("uFieldRadius",gt(un));let[Gn,In,co,Wr]=l.corners?l.corners.map(G=>Math.max(0,Math.min(G,l.hx-.5,l.hy-.5)/R)):[un,un,un,un];I("uCorners",Gn,In,co,Wr),I("uFieldCorners",gt(Gn),gt(In),gt(co),gt(Wr)),I("uBodyX",l.bodyX/R),I("uDrop",(l.droplet?.x??0)/R,(l.droplet?.r??0)/R,(l.droplet?.k??0)/R);let $n=l.droplets,Ur=$n?Math.min(Ya.length,$n.length):0;I("uDropCount",Ur);for(let G=0;G<Ur;G++)I(Ya[G],$n[G].x/R,$n[G].y/R,$n[G].r/R,$n[G].k/R);let xt=l.blob;I("uBlob",(xt?.x??0)/R,(xt?.y??0)/R,(xt?.hx??0)/R,(xt?.hy??0)/R),I("uBlobShape",(xt?.r??0)/R,(xt?.k??0)/R),I("uBlobNeck",(xt?.neck?.x??0)/R,(xt?.neck?.w??0)/R),I("uBlobFade",xt?.fade?.amount??0,xt?.fade?.reach??.5);let on=xt?.material;I("uBlobMat",ne(on?.frost??0),Math.max(0,on?.blur??0)/R,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),I("uBlobLine",Math.max(0,on?.borderWidth??0)/R,ne(on?.borderAlpha??0),on?1:0,ne(on?.borderShade??1));let ar=on?.color??l.color;I("uBlobLook",ar[0],ar[1],ar[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),I("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};I("uRim",.55*l.strength*(Xt.rim??1)),I("uCaustic",.08*l.strength*(Xt.caustic??1)),I("uInner",.1*l.strength*(Xt.inner??1)),I("uTopRefl",.3*l.strength*(Xt.reflection??1)),I("uTopBase",.02*l.strength*(Xt.reflection??1)),I("uRimWidth",Math.max(.05,Xt.rimWidth??1)),I("uFresnel",.02*(Xt.fresnel??1));let _r=l.reflection?ne(l.reflection.height*Pe.reach,Pe.reachMin,Math.max(Pe.reachMin,Pe.reachMax)):0,Ds=Math.max(.01,Pe.depth)*Math.max(1,Math.min(l.hx,l.hy,_r||1/0))/R;I("uMirror",ne(Pe.line)*bt,Pe.band*bt,Ds,ne(Pe.dim)),I("uSoft",Math.max(0,Pe.soft)*_r/R);let sr=Math.max(Pe.near+Pe.mid+Pe.far,.001);I("uSeen",Pe.near/sr,Pe.mid/sr,Pe.far/sr,Math.max(0,Pe.gain)),I("uBounce",Math.max(0,Pe.bounce),ne(Pe.tint)*ht),I("uFall",Math.max(.05,Pe.fall)),I("uUnder",Math.max(0,Pe.under),Math.max(Pe.under+.001,Pe.underFull)),I("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),I("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),I("uSaturation",Math.max(0,Xt.saturation??1)),I("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),I("uShadow",l.shadow*l.strength),I("uShadowSoft",l.shadowSoftness),I("uShadowOffset",l.shadowOffset),I("uShadowFlush",l.shadowFlush?1:0),I("uSurface",...l.surface),I("uColor",...l.color),I("uEdgeClear",l.edgeClear),I("uBorder",...l.border??l.color);let ir=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;I("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+ir)/R:0),I("uOutline",...l.outline?.color??l.color,ir?ne(l.outline.alpha):0),I("uOutlineWidth",ir/R),I("uBorderAlpha",ne(l.borderAlpha??1));let{aim:Xr,mix:Hs}=Oo(l);I("uLightDir",Math.cos(Xr),Math.sin(Xr)),I("uLightMix",Hs);let dn=l.glow??Po(o);I("uGlow",(dn?.x??0)/R,(dn?.y??0)/R,(dn?.r??0)/R,Math.max(0,dn?.amount??0)),I("uGlowHalo",dn?.halo?dn.halo.around==="blob"&&xt?2:1:0,ne(dn?.halo?.amount??0)),I("uGlowBlob",ne(dn?.blob??1));let Ke=tt.get(o),An=l.lightOf&&l.lightOf!==o?tt.get(l.lightOf):void 0;if(An)Ke={...An,x:An.x+An.sx-An.bodyX-l.screenX,y:An.y+An.sy-l.screenY};else if(Lt.on&&l.pointerLight!==!1){if(!Ke){let St=Qe(o);Ke={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!St&&getComputedStyle(St).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},tt.set(o,Ke)}Ke.sx=l.screenX+l.bodyX,Ke.sy=l.screenY,Ke.hx=l.hx,Ke.hy=l.hy,Ke.bodyX=l.bodyX,Ke.blob=xt?{x:xt.x,y:xt.y,hx:xt.hx,hy:xt.hy}:null;let G=Ke.press||ze.id!==-1&&Dn(o,Ke)&&no(o);G!==Ke.press&&(ln=!0,G&&(Ke.x=ze.x-l.screenX,Ke.y=ze.y-l.screenY,Ke.onBlob=cn(Ke)&&(Math.abs(ze.x-Ke.sx)>Ke.hx||Math.abs(ze.y-Ke.sy)>Ke.hy))),Ke.press=G}let uo=Ke?Nn(Ke,l):null;uo?I("uLight",uo[0]/R,uo[1]/R,uo[2]/R,uo[3]):I("uLight",0,0,1,0);let En=o.button===!0&&sn.on?Ut.get(o):void 0,No=En?Math.min(kn,En.length/wn):0;I("uNearCount",No),No&&I("uNearFade",Math.max(.01,sn.lightFade));for(let G=0;G<No;G++){let St=so[G];for(let wt=0;wt<St.length;wt++){let Dt=G*wn+wt*4;I(St[wt],En[Dt],En[Dt+1],En[Dt+2],En[Dt+3])}I(Do[G],En[G*wn+wn-2],En[G*wn+wn-1])}if(we&&W.sent.length===_e.length&&_e.every((G,St)=>G===W.sent[St]))return;W.sent=_e.slice(),(e.width<ce||e.height<ue)&&(e.width=Math.max(e.width,ce),e.height=Math.max(e.height,ue)),t.viewport(0,0,ce,ue),t.activeTexture(t.TEXTURE0),oe&&Ue?oe.held=p(oe.back,Ue.back.canvas,!0,Ye):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??ve.back),t.activeTexture(t.TEXTURE1),oe&&Ue?.front&&at?p(oe.front,Ue.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,at&&oe?.front.tex||ve.front),Se&&jt?([Se.pic,Se.was]=[Se.was,Se.pic],t.activeTexture(t.TEXTURE5),p(Se.next,U.canvas,!0)):Se&&(t.activeTexture(Se.since?t.TEXTURE5:t.TEXTURE2),p(Se.since?Se.next:Se.pic,U.canvas,!0)),Cn?.since&&(io>=1?_(Cn):Re(Cn,io,ce,ue)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Cn?.pic.tex||ve.back),Mt();let qr=ie&&!xt?.material?Math.max(0,ie.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*J:0,hn=qr>=Ee.sigma&&4*l.hx*l.hy*J*J>=Ee.area?Math.min(Ee.most,Math.floor(qr/Ee.texel)):0,Vr=hn>=2?Math.ceil(ce/hn)+1:0,Yr=hn>=2?Math.ceil(ue/hn)+1:0;if(hn>=2&&Rt(Vr,Yr)){let G=1/(hn*ye.w),St=1/(hn*ye.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.bindFramebuffer(t.FRAMEBUFFER,ye.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Vr,Yr),t.uniform4f(ct,1,hn,G,St),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,ce,ue),t.bindTexture(t.TEXTURE_2D,ye.tex),t.uniform4f(ct,2,hn,G,St),ut=2}else ut&&(t.uniform4f(ct,0,1,0,0),ut=0);let At=Ce(l,J,ce,ue,No,!!dn?.halo);At&&(t.enable(t.SCISSOR_TEST),t.scissor(At.x,ue-At.y-At.h,At.w,At.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,ce,ue),At?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,At.x,e.height-ue+At.y,At.w,At.h,At.x,At.y,At.w,At.h)):o.ctx.drawImage(e,0,e.height-ue,ce,ue,0,0,ce,ue),o.drawn?.()},Oe=new Set,nt=o=>{let s=!1;for(let m of[...Oe])m(o)?s=!0:Oe.delete(m);return s},mt=!1,Ae=0,D=o=>{let s=Ae?Math.min((o-Ae)/1e3,.03333333333333333):.016666666666666666;Ae=o,mt=nt(s),mt?requestAnimationFrame(D):Ae=0},he=()=>{mt||!Oe.size||(mt=!0,requestAnimationFrame(D))},be=0,We=0,pt=o=>{if(be=0,kt)return;let s=We?Math.min((o-We)/1e3,1/30):1/60;We=o;let m=Nt.matches,g=ke.active&&!m?1:0,S=ke.mix;ke.mix+=(g-ke.mix)*Math.min(1,s*6),Math.abs(ke.mix-g)<.002&&(ke.mix=g);let y=ke.moved||ke.mix!==S;ke.moved=!1;let l=ke.mix!==g;Le=se||l,nt(s)&&(l=Le=!0);let W=sn.on;if(!W&&Ut.size){for(let R of Ut.keys())R.near=void 0,R.dirty=!0;Ut.clear()}let Y=[],J=!1,ce=!1,ue=C;C=!1;for(let R of Je){let ie=R.step(s,m),we=Bo(R,s,m),oe=ie||we,Ue=Wt(R,s,m),at=ro(R,s,m),Ne=Ue||at;(oe||Ne)&&(l=Le=!0);let Ye=W&&R.button===!0;Ye&&R.visible!==w.has(R)&&(ue=!0);let ht=f.delete(R);if(!R.visible)continue;let bt=R.repaint===!0;if(R.around==="changed"){let ot=z.get(R);ot&&J?ce=!0:(R.around=void 0,ot&&(J=ht=ot.due=!0))}if(oe||Ne||R.dirty||bt||y||ht){let ot=!(oe||Ne||R.dirty||bt||y),Se=R.dirty;R.dirty=!1,R.repaint=!1;let jt=!(oe||Ne||Se||bt);Ye?Y.push({v:R,refresh:Se,repaint:oe||Se||bt,kept:ot,lightOnly:jt}):pe(R,Se,oe||Se||bt,void 0,ot,jt)}}if(W&&(Y.length||ue)){let R=new Map;for(let oe of Y)R.set(oe.v,oe.v.lens(oe.refresh));let{changed:ie,regrouped:we}=me(R);for(let oe of Y)pe(oe.v,oe.refresh,oe.repaint||we.has(oe.v),R.get(oe.v),oe.kept,oe.lightOnly&&!ie.has(oe.v)&&!we.has(oe.v));for(let oe of ie)oe.visible&&!Y.some(Ue=>Ue.v===oe)&&pe(oe,!1,we.has(oe),R.get(oe))}if(ln&&(l=!0),ln=!1,l)for(let R of X)R.busy=!0;if(X.length=0,se=l,l)B();else{be||(We=0);let R=!1;for(let[ie,we]of z)we.busy&&(we.busy=!1,we.due=!0,we.at=0,ie.repaint=!0,R=!0);R&&B()}(f.size||ce)&&B()},B=()=>{!be&&!kt&&(be=requestAnimationFrame(pt))},ae=()=>{for(let o of Je)o.dirty=!0;B()},te=120,Ie={at:0,timer:0,boxes:new Set,beside:new Set},Et=()=>{let o=te-(performance.now()-Ie.at);if(o>1){Ie.timer=window.setTimeout(Et,o);return}Ie.timer=0,Ie.boxes.clear();let s=!1;for(let m of Ie.beside)Je.has(m)&&(m.around="changed",s=!0);Ie.beside.clear(),s&&B()};window.addEventListener("scroll",o=>{let s=o.target instanceof Element?o.target:null;if(!(!s||!z.size)){if(!Ie.boxes.has(s)){Ie.boxes.add(s);let m;for(let[g,S]of z){if(!g.visible||!S.w||Ie.beside.has(g)||s.contains(g.canvas))continue;m??=s.getBoundingClientRect();let y=g.canvas.getBoundingClientRect();m.right>y.left-S.reach&&m.left<y.right+S.reach&&m.bottom>y.top-S.reach&&m.top<y.bottom+S.reach&&(Ie.beside.add(g),g.around="moving")}}Ie.at=o.timeStamp,Ie.timer||(Ie.timer=window.setTimeout(Et,te))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(ke.x=o.clientX,ke.y=o.clientY,ke.active=!0,ke.moved=!0,B())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ke.active=!1,ke.moved=!0,B()}),window.addEventListener("pointerdown",o=>{if(!et.on||o.button!==0||Nt.matches||!(o.target instanceof Node)||On.has(o))return;let s=null,m=null;for(let y of Je){let l=Qe(y);if(!(y.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ft.get(y)?.by)return;(!m||m.contains(l))&&(s=y,m=l)}}if(!s||!m)return;let g=Fo(s);if(!g.moved){let y=getComputedStyle(m).translate;g.own=!y||y==="none"?null:y.split(" ")}let S=ao(m,g);g.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:S.x,cy:S.y,lastX:S.x,lastY:S.y,size:Math.max(m.offsetWidth,m.offsetHeight)},g.driftX=g.driftY=0,s.held=!0,B()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let s of Ft.values())s.by?.id===o.pointerId&&(s.by.nowX=o.clientX,s.by.nowY=o.clientY,B())},{passive:!0,capture:!0});let It=o=>{for(let[s,m]of Ft)m.by?.id===o.pointerId&&(Hn(s,m),B())};window.addEventListener("pointerup",It,{passive:!0,capture:!0}),window.addEventListener("pointercancel",It,{passive:!0,capture:!0});let qe=()=>{ke.moved=!0,B()};window.addEventListener("pointermove",o=>{!Lt.on||o.pointerId!==ze.id||(ze.x=o.clientX,ze.y=o.clientY,ze.over=o.target,qe())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Lt.on||o.button!==0||On.has(o)||(ze.x=o.clientX,ze.y=o.clientY,ze.over=o.target,ze.id=o.pointerId,qe())},{passive:!0,capture:!0});let Bt=o=>{if(o.pointerId===ze.id){ze.id=-1;for(let s of tt.values())s.press=!1;qe()}};window.addEventListener("pointerup",Bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||On.has(o)||!(o.target instanceof Node))return;let s=o.target instanceof Element?o.target.closest(oo):null,m=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null,g=null,S=null;for(let l of Je){let W=Qe(l);!W||W.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??W).contains(o.target):!m||l.choices===!1||!l.visible||!W.contains(m))||(!S||S.contains(W))&&(g=l,S=W)}let y=g&&Rn(g,o.clientX,o.clientY,g.button===!0?void 0:m??void 0);y&&(y.by=o.pointerId)},{passive:!0,capture:!0});let _t=o=>{for(let s of Be.values())s.by===o.pointerId&&(s.by=-1,B())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let Ot=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&o.repeat)return;if(!s){for(let W of Be.values())W.key=!1;return B()}let m=document.activeElement;if(!m)return;let g=m.closest(oo),S=g&&!g.matches('[data-disabled], [aria-disabled="true"]')?g:null,y=null,l=null;for(let W of Je){let Y=Qe(W);if(!(!Y||Y.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(W.button===!0){if(!m.contains(W.canvas))continue;let J=Rn(W);J&&(J.key=!0)}else S&&W.choices!==!1&&W.visible&&Y.contains(S)&&(!l||l.contains(Y))&&(y=W,l=Y)}if(y&&S){let W=S.getBoundingClientRect(),Y=Rn(y,W.left+W.width/2,W.top+W.height/2,S);Y&&(Y.key=!0)}B()};window.addEventListener("keydown",Ot,!0),window.addEventListener("keyup",Ot,!0),window.addEventListener("focusout",()=>{for(let o of Be.values())o.key=!1;B()},!0);let Mn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let s=o.type==="keydown";if(s&&(!Lt.on||o.repeat))return;let m=document.activeElement;for(let[g,S]of tt){let y=s&&!S.free&&!!m&&m.contains(g.canvas);y&&!S.key&&!S.press&&(S.x=S.bodyX,S.y=0),S.key=y}B()};return window.addEventListener("keydown",Mn,!0),window.addEventListener("keyup",Mn,!0),window.addEventListener("focusout",()=>{for(let o of tt.values())o.key=!1;B()},!0),new MutationObserver(ae).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ae).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ae),window.addEventListener("resize",ae,{passive:!0}),e.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of Je)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,s]of Ft){let m=Qe(o);o.held=!1,m&&s.moved&&(m.style.translate=""),m&&s.scaled&&(m.style.scale="")}Ft.clear(),he(),Jo=void 0}),{add:o=>{Je.add(o),C=!0,B()},remove:o=>{Je.delete(o),tt.delete(o),Be.delete(o),o.button===!0&&(C=!0,B()),Ut.delete(o),w.delete(o),o.near=void 0;let s=Ft.get(o);if(s){Ft.delete(o),o.held=!1;let S=Qe(o);S&&s.moved&&(S.style.translate=""),S&&s.scaled&&(S.style.scale="")}let m=z.get(o);m&&(z.delete(o),f.delete(o),clearTimeout(m.timer),t.deleteTexture(m.pic.tex),t.deleteTexture(m.was.tex),t.deleteTexture(m.next.tex));let g=le.get(o);g&&(le.delete(o),t.deleteTexture(g.back.tex),t.deleteTexture(g.front.tex))},wake:B,light:(o,s)=>{o.button===!0||s?.press?Rn(o,void 0,void 0,void 0,s?.on,s?.press===!0&&o.button!==!0,s?.brief):Rn(o,void 0,void 0,s?.on??Qe(o)??void 0,void 0,!1,s?.brief)},lit:o=>(Be.get(o)?.glow.x??0)>.004||(tt.get(o)?.glow.x??0)>.004,drive:o=>(Oe.add(o),kt?he():B(),()=>void Oe.delete(o)),resolveColor:Xe}}var Jo;function Lo(){return typeof window>"u"?null:(Jo===void 0&&(Jo=al()),Jo)}var Ar={after:120,apart:50},ts=0,sl=0;function ns(e,t){let n=()=>{let a=Math.max(ts,sl+Ar.after)-performance.now();if(a>0)return e(window.setTimeout(n,a));ts=performance.now()+Ar.apart,e(0),t()};e(window.setTimeout(n,Ar.after))}var il=`
${Zo}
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
`;function os(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=il,document.head.appendChild(e)}var rs=120,as=.6,lt={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},ll=.92,bn={alpha:.08,darkAlpha:.79,width:.3},bc={tint:lt.tint,blur:lt.blur,optics:{borderColor:"#000000",borderAlpha:bn.alpha,borderWidth:bn.width,frostMix:lt.frostMix,frostEdge:lt.frostEdge,saturation:lt.saturation,bendDepth:lt.bendDepth,bendCurve:lt.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:bn.darkAlpha}}},er=16,cl=1,Pr=28,ul=56,He=Ja,Fr=":is([role=option],[role=menuitem],[data-glass-item])",ss=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",dl=":is([role=listbox],[role=menu],[data-glass-list])",is=.07,hs=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],hl={omega:28,zeta:1},fl={omega:16,zeta:1},ml=.3,ls=1.08,pl=1.04,gl=.08,bl=6,xl=.16,cs=.7,Br={lift:.55,bloom:7,alpha:.65},Or={duration:.4,gap:.01,blur:10},tr=1.06,vl=2,us=(e,t)=>e*(window.devicePixelRatio||1)>=vl?`blur(${e.toFixed(t)}px)`:"";function wl(e,t,n,a,i){let r=Math.min(e.r,e.hx,e.hy),u=c=>{let h=Math.abs(t*c)+a*c,x=Math.abs(n*c)+i*c;if(h>e.hx+.5||x>e.hy+.5)return!1;let p=h-(e.hx-r),E=x-(e.hy-r);return p<=0||E<=0||p*p+E*E<=(r+.5)*(r+.5)};if(u(1))return 1;let d=.2,b=1;for(let c=0;c<12;c++){let h=(d+b)/2;u(h)?d=h:b=h}return d}var fs=`
${Zo}
${[...hs,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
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
`,ds=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function ms(e,t,n){let a,i=()=>ja(a)==="quick",r=t==="morph",u=t==="grow",d=n==="bottom"?-1:1,b=null,c=null,h=null,x=null,p=null,E=null,T={x:0,v:0},$={x:0,v:0},k={x:0,v:0},P={x:0,v:0},M={x:0,v:0},K=0,de={x:0,v:0},L=0,le=!1,U={x:0,v:0},X={x:0,v:0},z={x:0,v:0},A={x:1,v:0},f={x:0,v:0},v={x:0,v:0},O={x:0,y:0},H=0,q=!1,ee=!1,Q="",re=w=>{Q!==w&&(Q=w,c&&(w?c.dataset.glassLabel=w:delete c.dataset.glassLabel))},V=0,_=(w,C)=>1-Ge(2,2.4,w/Math.max(C,1)),Re=()=>{let w=r?Qo:Bn,C=r?Ka:Eo;if(V<=0)return w;if(V>=1)return C;let F={...w};for(let N of Object.keys(F))F[N]=ge(w[N],C[N],V);return F},$e=0,De=!1,Le=!1,se=!1,ve=!1,Te=0,Fe=!0,Ee=!1,ct=!1,ut=!1,ye=!1,Rt=!1,Ve=[],tn=0,_e=null,vt=!1,Yt=!1,I=1,vn=[1,1,1],Mt=[1,1,1],Pt=as,Je=lt.tint,Nt=[1,1,1],kt=!0,Gt=24,ft=()=>!!h&&h.hasAttribute("data-open")&&!h.hasAttribute("data-ending-style"),Kt=()=>x?.getAnimations().forEach(w=>w.finish()),dt=0,Xe=0,ke=-1,ze=-1,tt=(w,C,F,N)=>{if(!h)return!1;if(u){let Ce=F?w:Ge(je.contentFrom,Math.max(je.contentTo,je.contentFrom+.01),ne(T.x));Xe=!F&&!w?Math.min(Ce,Math.max(0,Xe-C/Math.max(je.closeFade,.01))):Ce,dt=Xe>0?99:0}else if(r){let Ce=F?w:Ge(0,Math.max(fe.contentFade,.01),ne(M.x));Xe=!F&&!w&&fe.closeSoft>.5?Math.min(Ce,Math.max(0,Xe-C/Math.max(fe.closeFade,.01))):Ce,dt=Xe>0?99:0}else N!==void 0?(dt=N,Xe=Math.max(0,Xe-C/is)):F?(dt=w?99:0,Xe=w):w?(Xe=1,T.x>He.itemsAt&&(dt=Math.min(dt+C,99))):(Xe=Math.max(0,Xe-C/is),Xe||(dt=0));let Z=h.style,me=(Ce,pe)=>{Z.getPropertyValue(Ce)!==pe&&Z.setProperty(Ce,pe)},j=h.querySelectorAll(Fr),Me=j.length;if(dt===0)ke=-1;else if(ke<0||Me!==ze){ke=0,ze=Me;for(let Ce of j)ke=Math.max(ke,parseFloat(Ce.style.getPropertyValue("--glass-i")||getComputedStyle(Ce).getPropertyValue("--glass-i"))||0)}let Ze=Math.max(He.itemsFade,.01);me("--glass-items",(ke<0?dt:Math.min(dt,Math.max(ke,Me)*He.itemsGap+Ze)).toFixed(3)),me("--glass-out",Xe.toFixed(3)),me("--glass-gap",String(He.itemsGap)),me("--glass-fade",String(Ze));let xe=!r&&!u&&(!!w||N!==void 0)&&dt<Me*He.itemsGap+He.itemsFade;return xe!=="glassArriving"in h.dataset&&(xe?h.dataset.glassArriving="":delete h.dataset.glassArriving),r||u?!1:w?xe:Xe>0},ln=new WeakMap,Qe=(w,C,F)=>{let N=ln.get(w);N||ln.set(w,N={}),N[C]!==F&&(N[C]=F,w.style.setProperty(C,F))},cn=null,Dn=()=>cn?.isConnected&&h?.contains(cn)?cn:cn=h?.querySelector(dl)??null,no=()=>{let w=h?.getBoundingClientRect();return w&&w.width>2&&w.height>2?w:null},Wt=!1,oo=()=>{if(!r||!c||fe.closeSoft>.5)return;let w=no(),C=c.getBoundingClientRect(),F=w?w.top+w.height/2-(C.top+C.height/2):0;k.x=0,k.v=(F<-4?1:-1)*fe.kick*fe.closeKick/Math.max(fe.weight,.1),Wt=k.v!==0},Be=()=>{p&&(p.dirty=!0),E&&(E.dirty=!0),b?.wake()},nn=(w,C,F=1,N=!1,Z=!N&&!ft())=>{if(!c||u&&N)return;u&&(Z=!1);let me=c.getBoundingClientRect();f.x<.08&&(v.x=v.v=0);let j=N?1/0:.5;O.x=w===void 0?0:ne(w-(me.left+me.width/2),-me.width*j,me.width*j),O.y=C===void 0?0:ne(C-(me.top+me.height/2),-me.height*j,me.height*j),V=_(c.offsetWidth,c.offsetHeight);let Me=Re();$e=Math.min(Math.max(f.x,0)+F*(N?Me.select:1),Me.stack),q=Z,ee=N,H=Me.hold},Rn=w=>{let C=q&&ft(),F=Re(),N=C?T.x<F.coverUntil:Le||p?.held===!0||H>0;H=Math.max(0,H-w);let Z=it(f,N?$e:0,{omega:N?F.riseSpeed:C?F.coverFadeSpeed:F.fadeSpeed,zeta:1},w),me=it(v,N||f.x>.004?1:0,{omega:F.spreadSpeed,zeta:1},w);return H>0||Z||me&&f.x>.004},ro=()=>1+2*bl/Math.max(c?.offsetWidth??1,1),Po=(w,C)=>{if(!c)return!1;let F=!ft()&&T.x<.004;if(C)return U.x=X.x=z.x=U.v=X.v=z.v=A.v=0,A.x=1,f.x=f.v=v.x=v.v=H=0,p&&(p.grow=1),Te=0,Fe=F,re(""),!1;F&&!Fe&&(r&&fe.closeSoft>.5||(Te=xl),r&&fe.closeSoft<=.5&&f.x<cs&&nn(void 0,void 0,cs-Math.max(f.x,0),!1,!1),r&&re("in")),F||re(""),Fe=F;let N=Te>0;Te=Math.max(0,Te-w);let Z=(De||N)&&F?1:0;p&&(p.pull=F);let me=(Le||p?.held===!0)&&F,j=me?Math.min(ls,ro()):Z?Math.min(pl,ro()):1,Me=it(U,me?1:0,So.press,w),Ze=it(X,Z,So.hoverX,w),xe=it(z,Z,So.hoverY,w),Ce=it(A,j,So.press,w);p&&(p.grow=A.x);let pe=Rn(w);return Me||Ze||xe||Ce||pe||N},Ft=()=>({frost:Je,blur:lt.blur,bendCurve:lt.bendCurve,bendDepth:lt.bendDepth,borderAlpha:kt?bn.alpha:bn.darkAlpha,borderWidth:bn.width,color:Nt,saturation:lt.saturation,borderShade:kt?0:1}),Fo=()=>{if(!c)return null;let w=c.getBoundingClientRect(),C=Math.max(.5,Number(A.x.toFixed(4))),F={x:p?.pulled?.sx??1,y:p?.pulled?.sy??1},N=C===1&&F.x===1&&F.y===1?w:new DOMRect(w.left+(w.width-c.offsetWidth)/2,w.top+(w.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(N.width<2||N.height<2)return null;V=_(N.width,N.height);let Z=ge(1,Math.min(ls,ro()),ne(U.x,-.12,1.15)),me=N.height*gl,j=no(),Me=ne($.x,0,1.1),Ze=Math.round(k.x*128)/128,xe=r?0:Ze;j&&(I=j.top<N.top?-1:1);let Ce=j?Me*Ge(0,.6,ne(T.x)):0,pe={cx:N.left+N.width/2,cy:N.top+N.height/2+I*(He.triggerSag*Ce-He.triggerJolt*xe)+(r?d*fe.throw*Ze:0),hx:(N.width/2*Z+me*X.x)*F.x-1.5*Ce+3.2*xe,hy:(N.height/2*Z+me*z.x)*F.y+Ce-2*xe},Oe,nt=0;if(ct=!1,j&&!r&&!u){let s=ne(T.x,-.04,1.08),m=ne(s),g=I<0?N.top:N.bottom,S=I<0?j.bottom:j.top,y=I<0?j.top:j.bottom,l=I*He.panelJolt*xe*Ge(0,.35,m),W=ge(g-I*6,S-I*He.neckPull*Me,Ge(0,ml,m))+l,Y=ge(g-I,y,s)+l*.5,J=ge(N.width*.3,j.width/2,s)*(1-.012*xe),ce=Math.max(Math.abs(Y-W)/2,.5);nt=Ge(0,48,I*(Y-g));let ue=1-Ge(2,2.4,N.width/N.height),R=Math.max(ge(He.neckSoftness,He.smallNeckSoftness,ue)*Me*Ge(0,90,I*(Y-g)),.05);ct=R>2*Math.max(I*(W-(pe.cy+I*pe.hy)),0),Oe={x:ge(pe.cx,j.left+j.width/2,m)-pe.cx,y:(W+Y)/2-pe.cy,hx:J,hy:ce,r:Math.min(ge(Gt,Gt*1.8,Me),J,ce),k:R,neck:{x:0,w:Math.max(N.width*ge(.2,.6,ne(Me)),ue*N.height*ge(He.smallNeck,He.smallNeckWide,ne(Me)))},fade:{amount:ne(He.smallEdgeFade)*ue,reach:He.smallEdgeReach},material:Ft()}}let mt;if(j&&r&&h){let s=Math.abs(j.height-N.height)>=Math.abs(j.width-N.width),m=T.x,g=P.x,S=ne(1-fe.pinch*(m-g),.5,1.3),y=Math.max(ge(ge(Math.min(pe.hx,pe.hy),pe.hx,ne(fe.seed)),j.width/2,s?g:m)*(s?S:1),1),l=Math.max(ge(pe.hy,j.height/2,s?m:g)*(s?1:S),1),W=ge(pe.cx,j.left+j.width/2,s?g:m),Y=ge(pe.cy,j.top+j.height/2,s?m:g)-d*fe.drop*(ne(m)-Math.min(de.x,ne(m))),J=Math.min(ge(Math.min(y,l),Gt,Ge(Math.min(fe.cornersFrom,.99),1,ne(M.x))),y,l),ce=Dn();nt=Ge(0,48,2*Math.max(y-pe.hx,l-pe.hy)),Oe={x:W-pe.cx,y:Y-pe.cy,hx:y,hy:l,r:J,k:fe.gooey>.5?Math.max(fe.softness,.05):.05,material:Ft()};let ue=y/(j.width/2),R=l/(j.height/2),ie=Math.sqrt(ue*R);mt={cx:W,cy:Y,hx:y,hy:l,r:J,zoomX:ge(1,ne(ie*ne(ue/ie,1/tr,tr),.1,1.5),ne(fe.zoom)),zoomY:ge(1,ne(ie*ne(R/ie,1/tr,tr),.1,1.5),ne(fe.zoom)),list:ce&&{L:j.left+h.clientLeft+ce.offsetLeft,T:j.top+h.clientTop+ce.offsetTop,W:ce.offsetWidth,H:ce.offsetHeight}}}let Ae;if(j&&u&&h){let s=T.x,m=j.top>=N.bottom-.5||j.bottom<=N.top+.5,g=j.left>=N.right-.5||j.right<=N.left+.5,S=Math.abs(j.left+j.width/2-pe.cx)/Math.max(j.width,1),y=Math.abs(j.top+j.height/2-pe.cy)/Math.max(j.height,1),l=m===g?y>=S:m,W=ht=>s>=1?s:ht?1-(1-Math.max(s,0))**je.lead:Math.max(s,0)**je.follow,Y=W(!l),J=W(l),ce=Math.max(ge(pe.hx,j.width/2,Y),.5),ue=Math.max(ge(pe.hy,j.height/2,J),.5),R=ge(pe.cx,j.left+j.width/2,Y),ie=ge(pe.cy,j.top+j.height/2,J),we=Math.min(ce,ue),oe=ne(s),Ue=ge(Math.min(pe.hx,pe.hy),Math.min(Gt,we),oe),at=Math.min(we,Math.max(Ue,2*je.round*we)),Ne=Math.min(we,ge(Ue,at,1-Ge(je.roundFrom,Math.max(je.roundUntil,je.roundFrom+.01),oe))),Ye=Dn();nt=Ge(0,48,2*Math.max(ce-pe.hx,ue-pe.hy)),Oe={x:R-pe.cx,y:ie-pe.cy,hx:ce,hy:ue,r:Ne,k:.05,material:Ft()},Ae={cx:R,cy:ie,hx:ce,hy:ue,r:Ne,list:Ye&&{L:j.left+h.clientLeft+Ye.offsetLeft,T:j.top+h.clientTop+Ye.offsetTop,W:Ye.offsetWidth,H:Ye.offsetHeight}}}let D=ne(T.x),he=j?u?Ge(je.frostFrom,Math.max(je.frostTo,je.frostFrom+.01),D):r?Ge(fe.frostFrom,Math.max(fe.frostTo,fe.frostFrom+.01),ne(M.x)):(1-Ge(0,.35,ne(Me)))*Ge(.35,.8,D):0,be={y:pe.cy-(N.top+N.height/2),sx:1+(3.2*xe-1.5*Ce)/(N.width/2),sy:1+(Ce-2*xe)/(N.height/2)},We=j?.75*I*He.panelJolt*xe*Ge(0,.35,ne(T.x)):0,pt=Re(),B=q&&Oe&&pt.cover>0?Ge(0,1,D):0,ae=ne(v.x),te=r&&ee&&fe.closeSoft>.5&&!ft(),Ie=te?1-Ge(0,1,D):0,Et=N.height*C*(ee?pt.selectReach+pt.selectSpread*ae:pt.reach+pt.spread*ae),It=f.x>.004?{x:ge(ge(O.x,0,Ie),Oe?.x??0,B),y:ge(ge(O.y-be.y,0,Ie),Oe?.y??0,B),r:ge(ge(Et,Math.min(Et,N.height*C*fe.closeGlowReach),Ie),Math.max(Et,2*pt.cover*Math.hypot(Oe?.hx??0,Oe?.hy??0)),B),amount:Math.max(0,f.x)*pt.amount*(ee&&!te?Ge(Math.min(pt.selectLeave,.99),1,D):1),blob:q||ee?1:0,spill:pt.halo}:void 0,qe={hostLeft:c.clientLeft,hostTop:c.clientTop,left:h?.clientLeft??0,top:h?.clientTop??0},Bt=!!mt&&vt&&(D>=.004||ft()),_t=window.devicePixelRatio||1,Ot=s=>Math.round(s*_t)/_t,Mn={left:Ot(N.left),top:Ot(N.top),right:Ot(N.right),bottom:Ot(N.bottom)},o=!!Ae&&he>=.999&&D>=je.labelTo;return{a:N,c:j,sc:C,stretch:F,seam:Mn,body:pe,blob:Oe,t:D,card:he,out:nt,sway:be,ride:We,lit:It,edge:qe,morph:mt,grow:Ae,onPanel:Bt,parted:u?o:r?!!Oe&&he>=.999:he>0&&!ct}},ao=null,Hn=!1,Bo=()=>(Hn||(Hn=!0,ao=Fo(),queueMicrotask(()=>Hn=!1)),ao),Oo=w=>{let C=(D,he,be,We)=>{D&&(be===We?D.style.removeProperty(he):D.style.getPropertyValue(he)!==be&&D.style.setProperty(he,be))},F=Dn();if(C(c,"--glass-sway-y",`${w.sway.y.toFixed(2)}px`,"0.00px"),C(c,"--glass-sway-sx",w.sway.sx.toFixed(4),"1.0000"),C(c,"--glass-sway-sy",w.sway.sy.toFixed(4),"1.0000"),u){let D=w.grow?Ge(je.labelFrom,Math.max(je.labelTo,je.labelFrom+.01),w.t):0;c&&D>0!="glassMorphing"in c.dataset&&(D>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-D).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(je.labelBlur*D).toFixed(2)}px`,"0.00px");let he=w.grow,be=he?.list,We=he&&be?[he.cy-he.hy-be.T,be.L+be.W-(he.cx+he.hx),be.T+be.H-(he.cy+he.hy),he.cx-he.hx-be.L]:null,pt=!!he&&!!We&&Xe>0&&We.some(ae=>ae>.5);C(F,"--glass-clip",pt?`inset(${We.map(ae=>`${ae.toFixed(1)}px`).join(" ")} round ${he.r.toFixed(1)}px)`:"","");let B=Xe>0&&Xe<1?je.contentBlur*(1-Xe):0;C(F,"--glass-soft",us(B,1),"");return}if(!r)return C(F,"--glass-ride-y",`${w.ride.toFixed(2)}px`,"0.00px");let N=Ge(0,fe.labelOut,w.t);c&&N>0!="glassMorphing"in c.dataset&&(N>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-N).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(fe.labelBlur*N).toFixed(2)}px`,"0.00px");let Z=w.morph,me=Z?.list,j=(D,he)=>{if(!w.lit)return"";let be=Math.hypot(D-w.lit.x,he-w.lit.y)/Math.max(w.lit.r,1),We=w.lit.amount*Math.exp(-be*be);return We<.02?"":`brightness(${(1+We*Br.lift).toFixed(3)}) drop-shadow(0 0 ${(Br.bloom*Math.min(We,1)).toFixed(1)}px rgb(255 255 255 / ${(Br.alpha*Math.min(We/2,1)).toFixed(3)}))`};if(C(c,"--glass-lit",j(0,0),""),C(F,"--glass-list-lit",Z&&w.lit?.blob?j(Z.cx-w.body.cx,Z.cy-w.body.cy):"",""),!Z||!me||!w.c||Math.abs(T.x-1)<.001&&Math.abs(P.x-1)<.001&&M.x>.999&&de.x>.9995){for(let D of hs)C(F,D,"","");return}let Me=wl(Z,(me.L+me.W/2-(w.c.left+w.c.width/2))*Z.zoomX,(me.T+me.H/2-(w.c.top+w.c.height/2))*Z.zoomY,me.W/2*Z.zoomX,me.H/2*Z.zoomY),Ze=Z.zoomX*Me,xe=Z.zoomY*Me,Ce=me.L+me.W/2,pe=me.T+me.H/2,Oe=Z.cx+(Ce-(w.c.left+w.c.width/2))*Ze,nt=Z.cy+(pe-(w.c.top+w.c.height/2))*xe,mt=[me.H/2+(Z.cy-Z.hy-nt)/xe,me.W/2-(Z.cx+Z.hx-Oe)/Ze,me.H/2-(Z.cy+Z.hy-nt)/xe,me.W/2+(Z.cx-Z.hx-Oe)/Ze],Ae=fe.contentBlur*(1-Ge(0,1,ne(M.x)));C(F,"--glass-ride-x",`${(Oe-Ce).toFixed(2)}px`,""),C(F,"--glass-ride-y",`${(nt-pe).toFixed(2)}px`,""),C(F,"--glass-zoom",`${Ze.toFixed(4)} ${xe.toFixed(4)}`,""),C(F,"--glass-clip",`inset(${mt.map(D=>`${D.toFixed(1)}px`).join(" ")} round ${(Z.r/Ze).toFixed(1)}px / ${(Z.r/xe).toFixed(1)}px)`,""),C(F,"--glass-soft",us(Ae,2),"")},Nn=(w,C,F,N,Z=0)=>{let me=C.a.height*C.sc/rs;return{width:w.W,height:w.H,unit:me,cx:C.body.cx-w.L,cy:C.body.cy-w.T,hx:C.body.hx,hy:C.body.hy,radius:999,bodyX:0,blob:C.blob,bevel:rs*.42,shadow:.12*ge(.55,1,C.t),shadowSoftness:34*ge(.6,1,C.t),shadowOffset:22*ge(.5,1,C.t),strength:1-Z,tune:{bendCurve:ge(1.6,lt.bendCurve,Z),bendDepth:ge(1,lt.bendDepth,Z),saturation:ge(1,lt.saturation,Z),frostEdge:lt.frostEdge,fresnel:1-Z},color:Z>0?Qa(Mt,Nt,Z):Mt,border:Z>0?kt?[0,0,0]:[1,1,1]:void 0,borderAlpha:Z>0?Z*(kt?bn.alpha:bn.darkAlpha):void 0,borderWidth:Z>0?bn.width:void 0,surface:vn,edgeClear:.2,cursorLight:Z<.5,glow:C.lit&&(C.blob&&!C.parted&&C.lit.blob?{...C.lit,halo:{around:"blob",amount:C.out*C.lit.spill}}:C.lit),refraction:{paint:j=>{let Me=Za(vn),Ze=Me!==F.fill;F.fill=Me,j.fillStyle=Me,j.fillRect(0,0,w.W,w.H);let xe=j.canvas,Ce=`${xe.width}:${xe.height}:${w.L}:${w.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,pe=performance.now();F.ctx||(F.ctx=F.canvas.getContext("2d"));let Oe={left:w.L,top:w.T,right:w.L+w.W,bottom:w.T+w.H},nt=F.rigid&&F.size===`${xe.width}:${xe.height}`&&Math.abs(w.L-F.left+scrollX-F.sx)<.05&&Math.abs(w.T-F.top+scrollY-F.sy)<.05&&!F.pinned.some(he=>{let be=he.getBoundingClientRect();return be.width>0&&be.height>0&&be.right>Oe.left&&be.left<Oe.right&&be.bottom>Oe.top&&be.top<Oe.bottom}),mt=pe-F.at>120,Ae=nt&&F.scrolled;F.scrolled=!1;let D=!!F.ctx&&(F.stale||Ce!==F.key&&!nt||!Ee&&mt&&!Ae);if(clearTimeout(F.timer),F.timer=0,Ae&&mt&&!D&&!Ee&&ns(he=>F.timer=he,()=>{F.stale=!0,p&&(p.repaint=!0),E&&(E.repaint=!0),b?.wake()}),F.ctx&&D){F.stale=!1,F.key=Ce,F.at=pe,F.size=`${xe.width}:${xe.height}`,F.left=w.L,F.top=w.T,F.sx=scrollX,F.sy=scrollY,(F.canvas.width!==xe.width||F.canvas.height!==xe.height)&&(F.canvas.width=xe.width,F.canvas.height=xe.height),F.ctx.setTransform(1,0,0,1,0,0),F.ctx.clearRect(0,0,xe.width,xe.height),F.ctx.setTransform(j.getTransform());let he={pinned:[],touched:!1,loose:!1};Cr(F.ctx,document.body,{origin:{left:w.L,top:w.T},region:Oe,skip:be=>be===c||be===h||be.hasAttribute("data-glass-skip"),onStale:()=>{F.stale=!0,N()},found:he}),F.pinned=he.pinned,F.rigid=!he.loose&&!he.touched}return j.save(),j.setTransform(1,0,0,1,0,0),j.drawImage(F.canvas,0,0),j.restore(),D||Ze},refract:44,magnify:0,dispersion:ge(.12,0,Z),blurCenter:.35,blurEdge:2.2,frost:ge(Pt,Je,Z),blur:lt.blur*Z,blurMix:lt.frostMix},screenX:C.body.cx,screenY:C.body.cy}},kn=(w,C)=>({height:C,paint:(F,N)=>{qa(F,document.body,{left:w.L,top:w.T,width:w.W,height:w.H},N,{skip:Z=>Z===c||Z===h||Z.hasAttribute("data-glass-skip"),onStale:Be})}}),so=(w,C)=>w.grow&&w.blob?{cx:w.grow.cx-C.L,cy:w.grow.cy-C.T,hx:w.grow.hx,hy:w.grow.hy,radius:w.grow.r,blob:void 0,glow:w.lit&&{...w.lit,x:w.lit.x-w.blob.x,y:w.lit.y-w.blob.y,halo:void 0},screenX:w.grow.cx,screenY:w.grow.cy}:null,Do=()=>{if(!c||!b)return;let w=b.resolveColor(es(c.parentElement));vn=[w[0],w[1],w[2]];let C=.2126*w[0]+.7152*w[1]+.0722*w[2]>.5;if(Mt=C?[1,1,1]:[0,0,0],Pt=as,Je=C?lt.tint:lt.darkTint,Nt=C?[1,1,1]:lt.dark,"glassFill"in c.dataset){let N="glassReady"in c.dataset;N&&delete c.dataset.glassReady;let Z=b.resolveColor(getComputedStyle(c).backgroundColor);N&&(c.dataset.glassReady=""),Z[3]>.02&&(Mt=[Z[0],Z[1],Z[2]],Pt=1,Je=ll,Nt=Mt,C=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2]>.5)}kt=C;let F=C?"light":"dark";if(c.dataset.glassTone!==F&&(c.dataset.glassTone=F),h){h.dataset.glassTone!==F&&(h.dataset.glassTone=F),Gt=parseFloat(getComputedStyle(h).borderTopLeftRadius)||24;let N=`${c.offsetWidth}px`;e&&h.style.width!==N&&(h.style.width=N)}},wn=w=>{let C=w?.parentElement,F=w?.getContext("2d");if(b=Lo(),!w||!C||!F||!b)return()=>{};let N=b;c=C,C.dataset.glassAnchor="",a&&(C.dataset.glassTempo=a);let Z=ds(),me=[Z],j=(B,ae)=>{let te=ft()?1:0,Ie=!!no();if(ae)return T.x=P.x=M.x=de.x=te,T.v=P.v=M.v=de.v=$.x=$.v=k.x=k.v=0,Wt=!1,tt(te,B,!0),Ve=[],_e=null,te||Kt(),Ee=!1;if(te&&T.x===0&&!ye){!Le&&!H&&f.x<.08&&nn(void 0,void 0,1,!1,!0);for(let s of[...me,yn])s&&(s.stale=!0);Ve=[],tn=0}if(u){if(ye=!!te,te&&!Ie)return Ee=!0;let s=te?{omega:2*Math.PI/Math.max(i()?To.menu.open:je.open,.05),zeta:1-ne(je.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(i()?To.menu.close:je.close,.05),zeta:1-ne(je.closeBounce,0,.95)};return Ee=it(T,te,s,B),tt(te,B,!1),!te&&T.x<=.012&&Math.abs(T.v)<=.15?(T.x=T.v=0,le||(le=!0,tt(0,B,!0),Kt(),Be()),Ee=!1):le=!1,Ee}if(i()){let s=r?To.morph:To.stretch;B*=te?s.open:s.close}if(te)L=0,Wt=!1;else if(r&&_e===null&&T.x>.004&&L<fe.closeDelay)return L+=B,Ee=!0;let Et=r&&fe.closeSoft>.5;if(!te&&_e===null&&Ve.length>1&&T.x>.004&&!Et){let s=(h?.querySelectorAll(Fr).length??0)*He.itemsGap+He.itemsFade,m=Ve.length-1,g=S=>r?Math.abs(S.open-1)<.012&&Math.abs(S.cross-1)<.012&&S.calm>.95&&Math.abs(S.rc)<.01&&S.drop>.995:S.open>=.995&&S.bridge<=.02&&S.reveal>=s;for(;m>0&&g(Ve[m]);)m--;_e=Ve[Math.min(m+1,Ve.length-1)].t}if(te&&_e!==null){let s=_e;Ve=Ve.filter(m=>m.t<=s),tn=s,_e=null,T.v=P.v=M.v=$.v=k.v=0,ye=T.x>.02}if(_e!==null){if(_e-=B*(r?fe.closePace:He.closeSpeed/Math.max(He.openSpeed,.1)),_e<=0)return _e=null,Ve=[],T.x=T.v=P.x=P.v=M.x=M.v=de.x=de.v=$.x=$.v=k.x=k.v=0,ye=Rt=ut=!1,tt(0,B,!0),oo(),Kt(),Be(),Ee=Wt;let s=Ve.length-2;for(;s>0&&Ve[s].t>_e;)s--;let m=Ve[s],g=Ve[s+1],S=ne((_e-m.t)/Math.max(g.t-m.t,1e-4));return T.x=ge(m.open,g.open,S),$.x=ge(m.bridge,g.bridge,S),k.x=ge(m.rc,g.rc,S),P.x=ge(m.cross,g.cross,S),M.x=ge(m.calm,g.calm,S),de.x=ge(m.drop,g.drop,S),de.v=0,T.v=P.v=M.v=$.v=k.v=0,Rt=m.snapped,ut=ct,tt(0,B,!1,ge(m.reveal,g.reveal,S)),Ee=!0}if(r){let s={omega:Et?fe.closeSpeed:fe.openSpeed*1.5,zeta:1},m=Math.max(fe.weight,.1);te&&!ye&&(ye=!0,T.x>.02?K=Math.max(fe.openDelay,fe.dropDelay):(K=0,k.v+=fe.kick/m)),te||(ye=!1);let g=te===1&&K<fe.openDelay;te&&(K+=B);let S=g||it(T,te,te?{omega:fe.openSpeed,zeta:fe.openDamping}:s,B),y=g||it(P,te,te?{omega:fe.crossSpeed,zeta:fe.crossDamping}:s,B),l=g||it(M,te,te?{omega:fe.calmSpeed,zeta:1}:s,B),W=te===1&&K>=fe.dropDelay,Y=te===1&&!W||it(de,W?1:te,te?{omega:fe.dropSpeed,zeta:Math.min(fe.dropDamping,1)}:s,B),J=it(k,0,te||Wt?{omega:fe.swingSpeed/Math.sqrt(m),zeta:Math.min(fe.swingDamping,.999)}:s,B);return J&&Math.abs(k.x)<.006&&Math.abs(k.v)<.02&&(k.x=k.v=0,J=!1),tt(te,B,!1),!te&&Math.max(T.x,P.x,M.x)<.004?((T.x||P.x||M.x)&&(oo(),J=Wt),T.x=T.v=P.x=P.v=M.x=M.v=de.x=de.v=0,J||(k.x=k.v=0,Wt=!1),(Wt||!le)&&(Kt(),Be()),le=!Wt,Ee=Wt):(le=!1,Ee=S||y||l||J||Y,te&&Ee&&Ve.length<1500&&(tn+=B,Ve.push({t:tn,open:T.x,bridge:0,rc:k.x,reveal:dt,snapped:!1,cross:P.x,calm:M.x,drop:de.x})),Ee)}let It=Math.max(He.weight,.1),qe=He.kick/It,Bt=it(T,te,te?{omega:He.openSpeed,zeta:He.openDamping}:{omega:He.closeSpeed,zeta:.7},B),_t=Ie&&(te?T.x<He.detachAt:!0),Ot=it($,_t?1:0,_t||!te?hl:Rt?fl:{omega:He.snapSpeed,zeta:1},B);te&&!ye&&T.x>.02&&(ye=!0,k.v+=qe*.5),te||(ye=Rt=!1),ut&&!ct&&te&&!Rt&&(Rt=!0,k.v+=qe),!ut&&ct&&!te&&(k.v+=qe*.5),ut=ct;let Mn=it(k,0,{omega:He.recoilSpeed/Math.sqrt(It),zeta:Math.min(He.recoilDamping,.999)},B);Mn&&Math.abs(k.x)<.006&&Math.abs(k.v)<.02&&(k.x=k.v=0,Mn=!1);let o=tt(te,B,!1);return!te&&T.x<.004&&Kt(),Ee=Bt||Ot||Mn||o,te&&Ee&&Ve.length<1500&&(tn+=B,Ve.push({t:tn,open:T.x,bridge:$.x,rc:k.x,reveal:dt,snapped:Rt,cross:0,calm:0,drop:0})),Ee},Me={canvas:w,ctx:F,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(B,ae)=>{let te=ft(),Ie=ae||te!==ve&&se;ve=te;let Et=j(B,Ie);return Po(B,Ie)||Et},lens:B=>{B&&Do();let ae=Bo();if(!ae||(Oo(ae),ae.onPanel||ae.grow&&ae.parted&&vt))return null;let{a:te}=ae,Ie=r?Math.ceil(Math.abs(fe.throw)*fe.kick/(Math.sqrt(Math.max(fe.weight,.1))*Math.max(fe.swingSpeed,1))):0,Et=Math.ceil(Math.max(0,ae.stretch.x-1)*te.width*.5),It=Math.ceil(Math.max(0,ae.stretch.y-1)*te.height*.5),qe={L:Math.floor(te.left-er-Et),T:Math.floor(te.top-er-Ie-It),W:Math.ceil(te.width+2*(er+Et))+1,H:Math.ceil(te.height*1.8+2*(er+It)+Ie)+1},Bt=ae.sc*ae.stretch.x,_t=ae.sc*ae.stretch.y;Qe(w,"transform-origin",`${te.left+te.width/2-qe.L}px ${te.top+te.height/2-qe.T}px`),Qe(w,"scale",Bt===1&&_t===1?"":Bt===_t?(1/Bt).toFixed(6):`${(1/Bt).toFixed(6)} ${(1/_t).toFixed(6)}`);let Ot=cl;return Qe(w,"clip-path",ae.c&&vt&&!ae.parted?`inset(${ae.seam.top-qe.T-Ot}px ${qe.L+qe.W-ae.seam.right-Ot}px ${qe.T+qe.H-ae.seam.bottom-Ot}px ${ae.seam.left-qe.L-Ot}px)`:""),{...Nn(qe,ae,Z,Be,ae.grow?ae.card:0),reflection:kn(qe,te.height),blob:ae.parted?void 0:ae.blob,...so(ae,qe),left:qe.L-te.left-ae.edge.hostLeft,top:qe.T-te.top-ae.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,C.dataset.glassReady="")},lost:()=>{Yt=!1,delete C.dataset.glassReady,Me.grow=1,delete C.dataset.glassMorphing,h&&(h.dataset.glassOff=""),Kt()}};p=Me;let Ze=()=>C.matches(":disabled, [aria-disabled='true']"),xe=B=>{Ze()||B.button>0||On.has(B)||(Le=!0,nn(B.clientX,B.clientY),Be())},Ce=()=>{Le=!1,Be()},pe=null,Oe=B=>{if(On.has(B)||B.button!==0||B.pointerType==="touch"||!(B.target instanceof Element))return;let ae=B.target.closest("[aria-haspopup]");!ae||!C.contains(ae)||ae.matches(":disabled, [data-disabled], [aria-disabled='true']")||ae.getAttribute("aria-expanded")==="true"||ft()||(B.stopPropagation(),pe={id:B.pointerId,control:ae},xe(B))},nt=B=>{let ae=pe;if(!ae||B.pointerId!==ae.id||(pe=null,Le=!1,Be(),B.type!=="pointerup"||!(B.target instanceof Node)||!ae.control.contains(B.target)))return;let te=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:B.pointerId,pointerType:B.pointerType,isPrimary:B.isPrimary,button:0,buttons:1,pressure:.5,width:B.width,height:B.height,clientX:B.clientX,clientY:B.clientY,screenX:B.screenX,screenY:B.screenY,ctrlKey:B.ctrlKey,shiftKey:B.shiftKey,altKey:B.altKey,metaKey:B.metaKey});On.add(te),ae.control.dispatchEvent(te),Be()},mt=B=>{B.pointerType!=="mouse"||Ze()||(De=!0,Be())},Ae=()=>{Le=De=!1,Be()},D=()=>{se=!0},he=()=>{se=!1};addEventListener("keydown",D,{capture:!0}),addEventListener("pointerdown",he,{capture:!0}),C.addEventListener("pointerdown",Oe,{capture:!0}),addEventListener("pointerup",nt,{capture:!0}),addEventListener("pointercancel",nt,{capture:!0}),C.addEventListener("pointerdown",xe),C.addEventListener("pointerup",Ce),C.addEventListener("pointercancel",Ce),C.addEventListener("pointerenter",mt),C.addEventListener("pointerleave",Ae);let be=new IntersectionObserver(([B])=>{Me.visible=B.isIntersecting,Be()});be.observe(C);let We=new ResizeObserver(Be);We.observe(C);let pt=B=>{if(!(B.target instanceof Element))for(let ae of[...me,yn])ae&&(ae.scrolled=!0);p&&(p.repaint=!0),E&&(E.repaint=!0),N.wake()};return addEventListener("scroll",pt,{passive:!0,capture:!0}),N.add(Me),()=>{removeEventListener("keydown",D,{capture:!0}),removeEventListener("pointerdown",he,{capture:!0}),C.removeEventListener("pointerdown",Oe,{capture:!0}),removeEventListener("pointerup",nt,{capture:!0}),removeEventListener("pointercancel",nt,{capture:!0}),C.removeEventListener("pointerdown",xe),C.removeEventListener("pointerup",Ce),C.removeEventListener("pointercancel",Ce),C.removeEventListener("pointerenter",mt),C.removeEventListener("pointerleave",Ae);for(let B of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])C.style.removeProperty(B);delete C.dataset.glassAnchor,delete C.dataset.glassMorphing,re(""),Le=De=!1,N.remove(Me),F.clearRect(0,0,w.width,w.height),be.disconnect(),We.disconnect(),removeEventListener("scroll",pt,{capture:!0});for(let B of me)clearTimeout(B.timer);delete C.dataset.glassReady,delete C.dataset.glassTone,p=null,c=null}},yn=null;return{setTrigger:wn,setPanel:(w,C,F)=>{let N=w?.parentElement,Z=w?.getContext("2d");if(!w||!N||!Z)return()=>{};let me=Lo();if(!me)return N.dataset.glassOff="",()=>{};b=me,h=N,x=C;let j=yn=ds(),Me={canvas:w,ctx:Z,dirty:!0,visible:N.hasAttribute("data-open"),choices:u,step:()=>Ee,lens:Ae=>{Ae&&Do();let D=Bo();if(!D?.c||D.t<.004&&!ft())return vt=!1,null;let{a:he,c:be}=D,We=Math.floor(Math.min(he.left,be.left)-Pr),pt=r?d*fe.drop:0,B=Math.floor(Math.min(he.top,be.top)-Pr-Math.max(pt,0)),ae={L:We,T:B,W:Math.ceil(Math.max(he.right,be.right)+Pr-We),H:Math.ceil(Math.max(he.bottom,be.bottom)+ul+Math.max(-pt,0)-B)},te=D.seam.left-We,Ie=D.seam.top-B;if(Qe(w,"clip-path",D.parted||D.morph?"":`path(evenodd,"M0 0H${ae.W}V${ae.H}H0Z M${te} ${Ie}H${D.seam.right-We}V${D.seam.bottom-B}H${te}Z")`),F&&D.blob){let qe=D.body.cx+D.blob.x,Bt=D.body.cy+D.blob.y;Qe(F,"inset",`${(Bt-D.blob.hy-be.top-D.edge.top).toFixed(1)}px ${(be.right-qe-D.blob.hx-D.edge.left).toFixed(1)}px ${(be.bottom-Bt-D.blob.hy-D.edge.top).toFixed(1)}px ${(qe-D.blob.hx-be.left-D.edge.left).toFixed(1)}px`),Qe(F,"border-radius",`${D.blob.r.toFixed(1)}px`),Qe(F,"opacity",D.out.toFixed(3))}let Et=D.parted&&D.blob&&!D.grow?{cx:D.body.cx+D.blob.x-ae.L,cy:D.body.cy+D.blob.y-ae.T,hx:D.blob.hx,hy:D.blob.hy,radius:D.blob.r,blob:void 0,glow:D.lit&&D.lit.blob?{...D.lit,x:D.lit.x-D.blob.x,y:D.lit.y-D.blob.y,halo:{around:"body",amount:D.out*D.lit.spill}}:void 0,screenX:D.body.cx+D.blob.x,screenY:D.body.cy+D.blob.y}:{},It=!D.parted&&!D.morph&&p?p:void 0;return D.grow?{...Nn(ae,D,j,Be,D.card),...so(D,ae),reflection:D.parted?void 0:kn(ae,he.height),lightOf:It,left:We-be.left-D.edge.left,top:B-be.top-D.edge.top}:{...Nn(ae,D,j,Be,D.parted?1:D.morph?D.card:0),...Et,lightOf:It,left:We-be.left-D.edge.left,top:B-be.top-D.edge.top}},drawn:()=>{vt||(vt=!0,p&&(p.dirty=!0))},lost:()=>{N.dataset.glassOff=""}};E=Me;let Ze=Ae=>!!Ae&&!Ae.matches("[data-disabled], [aria-disabled='true']"),xe=Ae=>{Ae.button>0||!(Ae.target instanceof Element)||!Ze(Ae.target.closest(ss))||(nn(Ae.clientX,Ae.clientY,1,!0),Be())},Ce=Ae=>{if(Ae.key!=="Enter"&&Ae.key!==" ")return;let D=document.activeElement?.closest(ss)??N.querySelector(`${Fr}[data-highlighted]`);if(!Ze(D)||!N.contains(D))return;let he=D.getBoundingClientRect();nn(he.left+he.width/2,he.top+he.height/2,1,!0),Be()};N.addEventListener("pointerdown",xe),N.addEventListener("keydown",Ce);let pe=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,Oe=new MutationObserver(Ae=>{let D=(N.getAttribute("style")??"").replace(pe,"");if(Ae.every(he=>he.attributeName==="style")){Ae.some(he=>(he.oldValue??"").replace(pe,"")!==D)&&(p&&(p.repaint=!0),Me.repaint=!0,me.wake());return}ft()&&(Me.visible=!0),Be()});Oe.observe(N,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let nt=new ResizeObserver(Be);nt.observe(N);let mt=new IntersectionObserver(([Ae])=>{Me.visible=Ae.isIntersecting,Be()});return mt.observe(N),me.add(Me),Be(),()=>{me.remove(Me),N.removeEventListener("pointerdown",xe),N.removeEventListener("keydown",Ce),Z.clearRect(0,0,w.width,w.height),Oe.disconnect(),nt.disconnect(),mt.disconnect(),delete N.dataset.glassTone,E=null,clearTimeout(j.timer),yn=null,vt=!1,h=null,x=null,Be()}},setTempo:w=>{a=w,c&&(w?c.dataset.glassTempo=w:delete c.dataset.glassTempo)}}}var yl=":is([role=listbox],[role=menu],[data-glass-list])",Ml=":is([role=option],[role=menuitem],[data-glass-item])",ps="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",Dr=new WeakMap;function El(){if(os(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=fs,document.head.appendChild(e)}var gs=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function bs(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function xs(e,t){if(Dr.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(yl)||!Lo())return!1;El();let n=ms(!1,"stretch","top"),a=(k,P)=>{let M=document.createElement(k);return M.setAttribute("aria-hidden","true"),P&&(M.style.cssText=P),M},i=a("canvas",ps);t.dataset.glassHost="",t.insertBefore(i,t.firstChild);let r=n.setTrigger(i),u=a("canvas",ps),d=a("span"),b=a("span");d.dataset.glassHold="",b.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(b),e.prepend(d),e.prepend(u),e.querySelectorAll(Ml).forEach((k,P)=>k.style.setProperty("--glass-i",String(P)));let c=t.getBoundingClientRect(),h=e.getBoundingClientRect();e.dataset.side=h.top>=c.top?"bottom":"top";let x=n.setPanel(u,d,b);e.dataset.open="";let p=!1,E=()=>{p||(p=!0,T.disconnect(),$.disconnect(),x(),r(),i.remove(),u.remove(),d.remove(),b.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,Dr.delete(e))},T=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let k=d.getAnimations(),P=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!k.length){P();return}Promise.all(k.map(M=>M.finished.catch(()=>{}))).then(P)})))});T.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let $=new MutationObserver(()=>{e.isConnected||E()});return $.observe(document.body,{childList:!0,subtree:!0}),Dr.set(e,E),!0}var Jn=null;function Sl(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(gs()){let r=bs(e);if(r&&xs(e,r))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let a=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),i=e.getBoundingClientRect();if(a&&!a.contains(e)&&!e.contains(a)&&i.width>0){let r=a.getBoundingClientRect(),u=t/i.width,d=n/i.height,b=Math.min(t,Math.max(40,r.width*u)),c=Math.min(n,Math.max(32,r.height*d)),h=Math.min(t-b,Math.max(0,(r.left-i.left)*u)),x=(r.top-i.top)*d,p=Math.min(parseFloat(getComputedStyle(a).borderTopLeftRadius)||c/2,c/2,40),E=e.style,T=x>n-c,$=0,k=0,P=0;x<0?($=0,k=n-c,P=x):T?($=n-c,k=0,P=(r.bottom-i.bottom)*d):($=x,k=n-c-x),E.setProperty("--ut0",`${$}px`),E.setProperty("--ur0",`${t-b-h}px`),E.setProperty("--ub0",`${k}px`),E.setProperty("--ul0",`${h}px`),E.setProperty("--urd0",`${p}px`),E.setProperty("--uy0",`${P}px`),T&&e.setAttribute("data-up","");let M=$;E.setProperty("--uf",`inset(${M}px ${t-b-h}px ${n-c-M}px ${h}px round ${p}px)`),document.documentElement.dataset.neck!=="on"&&(a.hasAttribute("aria-haspopup")||a.hasAttribute("data-open"))&&!a.closest(".bt-triplay, .bt-btngroup")&&a.setAttribute("data-held","")}else{let r=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!r||r.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(r[0]))),d=Math.min(n,Math.max(0,parseFloat(r[1]))),b=Math.min(64,t),c=Math.min(40,n),h=Math.min(t-b,Math.max(0,u-b/2)),x=Math.min(n-c,Math.max(0,d-c/2));e.style.setProperty("--uf",`inset(${x}px ${t-b-h}px ${n-c-x}px ${h}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var Tl=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function vs(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function ws(e){typeof document>"u"||(e&&!Jn?(Jn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(a=>Tl(a).forEach(i=>{(i.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&Sl(i)})),n.removedNodes.length&&vs()}),Jn.observe(document.body,{childList:!0,subtree:!0})):!e&&Jn&&(Jn.disconnect(),Jn=null,vs()))}var Qn=null;function Ll(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var Ms=new WeakMap,Hr=null,Ln=null;function Rl(e,t){let n=getComputedStyle(e).clipPath,a=/inset\(([^)]*)\)/.exec(n),i={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!a)return i;let r=a[1].split("round")[0].trim().split(/\s+/),u=(x,p)=>x?x.endsWith("%")?parseFloat(x)/100*p:parseFloat(x)||0:0,[d,b,c,h]=[r[0],r[1]??r[0],r[2]??r[0],r[3]??r[1]??r[0]];return i.t+=u(d,t.height),i.r-=u(b,t.width),i.b-=u(c,t.height),i.l+=u(h,t.width),i}function ys(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Hr&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&nr(e,Hr,"close");return}let t=Ll();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,a=n.getBoundingClientRect(),i=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let r=e.offsetParent,u=r?r.getBoundingClientRect():null,d=new DOMRect((u?u.left+r.clientLeft-r.scrollLeft:0)+e.offsetLeft,(u?u.top+r.clientTop-r.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),b=d.top>=a.bottom-1,c=d.bottom<=a.top+1;if(!b&&!c||(b?d.top-a.bottom:a.top-d.bottom)>80)return;let x={trig:t,bodyEl:n,T:a,TB:i,M:d,dir:b?1:-1};Ms.set(e,x),Hr=x,nr(e,x,"open")})}function nr(e,t,n){if(Ln&&Ln.menu===e&&Ln.mode===n)return;Ln?.stop();let{bodyEl:a,trig:i,T:r,TB:u,M:d,dir:b}=t,c=a===i?r:u,h=48,x=Math.floor(Math.min(c.left,d.left)-h),p=Math.floor(Math.min(c.top,d.top)-h),E=Math.ceil(Math.max(c.right,d.right)+h),T=Math.ceil(Math.max(c.bottom,d.bottom)+h),$=E-x,k=T-p,P=document.createElement("canvas");P.width=$,P.height=k,P.setAttribute("aria-hidden","true"),P.style.cssText=`position:fixed;left:${x}px;top:${p}px;width:${$}px;height:${k}px;pointer-events:none;z-index:9`;let M=P.getContext("2d");if(!M)return;let K=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),de=(se,ve)=>{let Te=getComputedStyle(se).backgroundColor;return K.clearRect(0,0,1,1),K.fillStyle=Te==="rgba(0, 0, 0, 0)"?ve:Te,K.fillRect(0,0,1,1),[...K.getImageData(0,0,1,1).data]},L=de(e,"rgb(120 120 130 / 0.5)"),le=de(i,"rgba(0,0,0,0)");le[3]<40&&(le=de(a,"rgb(120 120 130 / 0.5)")),le[3]<40&&(le=L);let U=(se,ve)=>Math.min(parseFloat(getComputedStyle(se).borderTopLeftRadius)||ve,9999),X=Math.min(U(i,12),c.height/2,c.width/2),z=Math.min(U(e,24),d.height/2,d.width/2),A=c.left+c.width/2-x,f=c.top+c.height/2-p,v=c.width/2,O=c.height/2,H=(se,ve,Te,Fe,Ee,ct,ut)=>{let ye=Math.abs(se-Te)-Ee+ut,Rt=Math.abs(ve-Fe)-ct+ut;return Math.hypot(Math.max(ye,0),Math.max(Rt,0))+Math.min(Math.max(ye,Rt),0)-ut},q=(se,ve,Te)=>{if(Te<=.05)return Math.min(se,ve);let Fe=Math.max(Te-Math.abs(se-ve),0)/Te;return Math.min(se,ve)-Fe*Fe*Te*.25},ee=M.createImageData($,k),Q=ee.data;if(document.body.appendChild(P),a===i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let se=d.left+d.width/2-(r.left+r.width/2),ve=d.top+d.height/2-(r.top+r.height/2),Te=Math.hypot(se,ve)||1,Fe=Math.abs(se)/Te,Ee=Math.abs(ve)/Te,ct=`${se>0?"0%":se<0?"100%":"50%"} ${ve>0?"0%":ve<0?"100%":"50%"}`,ut=1+.1*Fe,ye=1+.1*Ee;i.animate([{transform:"none"},{transform:`scale(${ut}, ${ye})`,offset:.35},{transform:`scale(${1-.03*Fe}, ${1-.03*Ee})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),i.style.transformOrigin=ct}let re=performance.now(),V=n==="open"?950:460,_=(se,ve,Te)=>{let Fe=Math.min(1,Math.max(0,(Te-se)/(ve-se)));return Fe*Fe*(3-2*Fe)},Re=64,$e=!1,De=()=>{$e=!0,P.remove(),Ln&&Ln.cv===P&&(Ln=null)};Ln={cv:P,stop:De,menu:e,mode:n};let Le=se=>{if($e)return;let ve=Math.min(1,(se-re)/V);if(ve>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){De();return}let Te=n==="open"?ve:1-ve,Fe=Re*(1-_(.2,1,Te))+.05;n==="close"&&(P.style.opacity=String(1-_(.82,1,ve)));let Ee=Rl(e,e.getBoundingClientRect()),ct=Ee.l-x,ut=Ee.r-x,ye=Ee.t-p,Rt=Ee.b-p,Ve=(ct+ut)/2,tn=(ye+Rt)/2,_e=Math.max((ut-ct)/2,.5),vt=Math.max((Rt-ye)/2,.5),Yt=Math.min(z,_e,vt),I=.8,vn=Te<.5?0+Te*2:1;for(let Mt=0;Mt<k;Mt++)for(let Pt=0;Pt<$;Pt++){let Je=(Mt*$+Pt)*4,Nt=H(Pt+.5,Mt+.5,A,f,v,O,X);if(Nt<=0||Nt>Fe+2||Pt+.5<A-v||Pt+.5>A+v){Q[Je+3]=0;continue}let kt=H(Pt+.5,Mt+.5,Ve,tn,_e,vt,Yt);if(kt<=0||kt>Fe+2){Q[Je+3]=0;continue}let Gt=q(Nt,kt,Fe);if(Gt>I){Q[Je+3]=0;continue}let ft=Math.min(1,Math.max(0,.5-Gt)),Kt=Nt/(Nt+kt),dt=.16+.9*Math.exp(-Math.pow((Kt-vn)/.22,2)),Xe=Math.max(0,1-Math.abs(Gt+.4)/1.2)*dt,ke=_(.4,1,Kt),ze=le[0]+(L[0]-le[0])*ke,tt=le[1]+(L[1]-le[1])*ke,ln=le[2]+(L[2]-le[2])*ke,Qe=le[3]+(L[3]-le[3])*ke,cn=ft*Math.max(Qe/255,.62);Q[Je]=ze+(255-ze)*Xe*.6,Q[Je+1]=tt+(255-tt)*Xe*.6,Q[Je+2]=ln+(255-ln)*Xe*.6,Q[Je+3]=Math.round(255*Math.min(1,cn+Xe*.35*(ft>0?1:.6)))}M.putImageData(ee,0,0),requestAnimationFrame(Le)};requestAnimationFrame(Le)}function Es(e){typeof document>"u"||(e&&!Qn?(Qn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let a=n.target;if(!a.classList.contains("bt-menu"))continue;let i=Ms.get(a);a.hasAttribute("data-leaving")?i&&nr(a,i,"close"):n.oldValue!==null&&(i?nr(a,i,"open"):ys(a));continue}n.addedNodes.forEach(a=>{a instanceof HTMLElement&&(a.matches(".bt-menu")?[a]:[...a.querySelectorAll(".bt-menu")]).forEach(ys)})}}),Qn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Qn&&(Qn.disconnect(),Qn=null))}var kl='input.bt-range:not([aria-label="Seek"])',Zn=new Map,or=null,Ro=!1;function Cl(e){let t=Number(e.value),n=Number(e.min||0),a=Number(e.max||100);return a<=1&&n>=0?`${Math.round(t/(a||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function Al(e){if(Zn.has(e)||!e.parentElement||e.disabled)return;let t=e.classList.contains("bt-range-v"),n=()=>{let E=e.style.getPropertyValue("--p0").trim();return E.endsWith("%")?Math.min(1,Math.max(0,parseFloat(E)/100)):0},a=!!e.style.getPropertyValue("--p0"),i=e.parentElement,r=document.createElement("div");r.className=t?"bt-m3s v":"bt-m3s",a&&r.setAttribute("data-c",""),r.setAttribute("aria-hidden","true"),r.innerHTML='<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';let u=document.createElement("b");u.className="bt-m3s-v",getComputedStyle(i).position==="static"&&(i.style.position="relative"),e.after(r);let d=()=>{let E=Number(e.min||0),T=Number(e.max||100),$=T>E?Math.min(1,Math.max(0,(Number(e.value)-E)/(T-E))):0,k=t?e.offsetHeight:e.offsetWidth;r.style.setProperty("--f",String($)),r.style.setProperty(t?"--H":"--W",`${k}px`),r.style.setProperty("--zp",`${n()*k}px`),u.textContent=Cl(e);let P=e.getBoundingClientRect();t?(u.style.left=`${P.left+P.width/2-18}px`,u.style.top=`${P.bottom-$*P.height}px`):(u.style.left=`${P.left+$*P.width}px`,u.style.top=`${P.top+P.height/2-14-8-44}px`)},b=()=>{t?(r.style.left=`${e.offsetLeft+e.offsetWidth/2}px`,r.style.top=`${e.offsetTop}px`,r.style.height=`${e.offsetHeight}px`):(r.style.left=`${e.offsetLeft}px`,r.style.top=`${e.offsetTop+e.offsetHeight/2}px`,r.style.width=`${e.offsetWidth}px`),d()};b();let c=()=>{r.setAttribute("data-pressed",""),u.className=t?"bt-m3s-v vv on":"bt-m3s-v on",u.isConnected||(e.closest("[data-ui]")??document.body).appendChild(u),d()},h=()=>{r.removeAttribute("data-pressed"),u.className=t?"bt-m3s-v vv":"bt-m3s-v"};e.addEventListener("pointerdown",c),e.addEventListener("input",d),e.addEventListener("change",d),e.addEventListener("keydown",c),e.addEventListener("keyup",h),window.addEventListener("pointerup",h,!0),window.addEventListener("pointercancel",h,!0);let x=new ResizeObserver(b);x.observe(e),x.observe(i);let p=new MutationObserver(d);p.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]}),e.setAttribute("data-m3s",""),Zn.set(e,{dispose:()=>{x.disconnect(),p.disconnect(),e.removeEventListener("pointerdown",c),e.removeEventListener("input",d),e.removeEventListener("change",d),e.removeEventListener("keydown",c),e.removeEventListener("keyup",h),window.removeEventListener("pointerup",h,!0),window.removeEventListener("pointercancel",h,!0),e.removeAttribute("data-m3s"),r.remove(),u.remove(),Zn.delete(e)}})}var Nr=()=>{for(let[e]of Zn)e.isConnected||Zn.get(e)?.dispose();Ro&&document.querySelectorAll(kl).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&Sn(t)?.effects?.includes("m3e-slider")&&Al(e)})},Ss=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(d=>{d!==e.target&&d.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),a=Number(t.min||0),i=Number(t.max||100),r=i>a?(Number(t.value)-a)/(i-a):0;Math.hypot(e.clientX-(n.left+r*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function Ts(e){if(typeof document>"u"||e===Ro){Ro&&Nr();return}Ro=e,Ro?(or=new MutationObserver(Nr),or.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",Ss,!0),Nr()):(or?.disconnect(),or=null,window.removeEventListener("pointermove",Ss,!0),[...Zn.values()].forEach(t=>t.dispose()))}var Pl='input.bt-range[aria-label="Seek"]',Fl="http://www.w3.org/2000/svg",eo=32,Bl=3.2,Ls=5,Rs=8.2,Ol=9,ks=.11,Gr=40,Cs=1.5,Dl=40,to=new Map,rr=null,ko=!1,Hl=0,xn=(e,t={})=>{let n=document.createElementNS(Fl,e);for(let[a,i]of Object.entries(t))n.setAttribute(a,i);return n};function Nl(e){let t=e.parentElement;if(to.has(e)||!t)return;let n=`m3seek${Hl++}`,a=xn("svg",{class:"bt-m3seek","aria-hidden":"true",height:String(eo)}),i=xn("defs"),r=xn("mask",{id:n,maskUnits:"userSpaceOnUse"}),u=xn("rect",{fill:"#fff",x:"-20",y:"-20",height:String(eo+40)}),d=xn("path",{fill:"#000",stroke:"#000","stroke-linejoin":"round"});r.append(u,d),i.append(r);let b=xn("g",{mask:`url(#${n})`}),c=xn("path",{class:"rest",fill:"none","stroke-linecap":"round"}),h=xn("path",{class:"played",fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});b.append(c,h);let x=xn("path",{class:"handle"});a.append(i,b,x),getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(a);let p={bar:4,bloom:0,amp:0,rot:0,phase:0},E=!1,T=!1,$=!1,k=0,P=0,M=0,K=()=>e.hasAttribute("data-playing"),de=()=>{let re=Number(e.min||0),V=Number(e.max||100);return V>re?Math.min(1,Math.max(0,(Number(e.value)-re)/(V-re))):0},L=()=>{M=e.offsetWidth,a.style.left=`${e.offsetLeft}px`,a.style.top=`${e.offsetTop+e.offsetHeight/2-eo/2}px`,a.setAttribute("width",String(M)),a.setAttribute("viewBox",`0 0 ${M} ${eo}`),u.setAttribute("width",String(M+40)),r.setAttribute("x","-20"),r.setAttribute("y","-20"),r.setAttribute("width",String(M+40)),r.setAttribute("height",String(eo+40))},le=(re,V,_,Re,$e)=>{let De="";for(let Le=0;Le<=120;Le++){let se=Le/120*Math.PI*2,ve=_*(1+Re*Math.cos(Ol*(se+$e)));De+=`${Le?"L":"M"}${(re+ve*Math.cos(se)).toFixed(2)} ${(V+ve*Math.sin(se)).toFixed(2)}`}return`${De}Z`},U=()=>{if(!M)return;let re=eo/2,V=Ls+(Rs-Ls)*p.bloom,_=V*(1+ks*p.bloom),Re=Math.min(M-_,Math.max(_,de()*M)),$e=p.bar/2,De=le(Re,re,V,ks*p.bloom,p.rot);x.setAttribute("d",De),d.setAttribute("d",De),d.setAttribute("stroke-width",String(Bl*2)),c.setAttribute("d",`M${$e} ${re}L${M-$e} ${re}`),c.setAttribute("stroke-width",String(p.bar));let Le=`M${$e} ${re+p.amp*Math.sin(2*Math.PI*($e-p.phase)/Gr)}`;for(let se=$e+3;se<Re;se+=3)Le+=`L${se.toFixed(1)} ${(re+p.amp*Math.sin(2*Math.PI*(se-p.phase)/Gr)).toFixed(2)}`;Le+=`L${Math.max(Re,$e)} ${(re+p.amp*Math.sin(2*Math.PI*(Re-p.phase)/Gr)).toFixed(2)}`,h.setAttribute("d",Le),h.setAttribute("stroke-width",String(p.bar))},X=(re,V,_,Re)=>re+(V-re)*(1-Math.exp(-_/Re)),z=re=>{k=0;let V=Math.min(.05,P?(re-P)/1e3:.016);P=re;let _={bar:E||T?8:4,bloom:$||T?1:0,amp:K()?Cs:0};p.bar=X(p.bar,_.bar,V,.05),p.bloom=X(p.bloom,_.bloom,V,.07),p.amp=X(p.amp,_.amp,V,.2),p.bloom>.2&&(p.rot+=V*2.4),K()&&(p.phase+=V*Dl),U(),!(Math.abs(p.bar-_.bar)<.02&&Math.abs(p.bloom-_.bloom)<.01&&Math.abs(p.amp-_.amp)<.01)||K()||p.bloom>.2?k=requestAnimationFrame(z):P=0},A=()=>{k||(k=requestAnimationFrame(z))},f=()=>{E=!0,A()},v=()=>{E=!1,$=!1,A()},O=re=>{let V=e.getBoundingClientRect(),Re=Math.hypot(re.clientX-(V.left+de()*V.width),re.clientY-(V.top+V.height/2))<=Rs+6;Re!==$&&($=Re,A())},H=()=>{T=!0,A()},q=()=>{T&&(T=!1,A())};e.addEventListener("pointerenter",f),e.addEventListener("pointerleave",v),e.addEventListener("pointermove",O),e.addEventListener("pointerdown",H),e.addEventListener("input",A),e.addEventListener("change",A),window.addEventListener("pointerup",q,!0),window.addEventListener("pointercancel",q,!0);let ee=new ResizeObserver(()=>{L(),U()});ee.observe(e),ee.observe(t);let Q=new MutationObserver(()=>{L(),A()});Q.observe(e,{attributes:!0,attributeFilter:["value","min","max","style","data-playing"]}),e.setAttribute("data-m3seek",""),L(),p.amp=K()?Cs:0,U(),A(),to.set(e,{dispose:()=>{cancelAnimationFrame(k),ee.disconnect(),Q.disconnect(),e.removeEventListener("pointerenter",f),e.removeEventListener("pointerleave",v),e.removeEventListener("pointermove",O),e.removeEventListener("pointerdown",H),e.removeEventListener("input",A),e.removeEventListener("change",A),window.removeEventListener("pointerup",q,!0),window.removeEventListener("pointercancel",q,!0),e.removeAttribute("data-m3seek"),a.remove(),to.delete(e)}})}var Ir=()=>{for(let[e]of to)e.isConnected||to.get(e)?.dispose();ko&&document.querySelectorAll(Pl).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&Sn(t)?.effects?.includes("m3e-slider")&&Nl(e)})};function As(e){if(typeof document>"u"||e===ko){ko&&Ir();return}ko=e,ko?(rr=new MutationObserver(Ir),rr.observe(document.body,{childList:!0,subtree:!0}),Ir()):(rr?.disconnect(),rr=null,[...to.values()].forEach(t=>t.dispose()))}var Ps="__turbothemesRangeSettle",Gl=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;var Co=e=>{let t=Number(e.dataset.settle);return t>0?t:0},Il=e=>({min:e.min===""?0:Number(e.min),max:e.max===""?100:Number(e.max)}),Ao=new WeakMap;function $r(e,t){let n=String(Number(t.toFixed(4)));if(n===e.value)return;let a=Gl();a?a.call(e,n):e.value=n,e.dispatchEvent(new Event("input",{bubbles:!0}))}function Fs(e,t){let{min:n,max:a}=Il(e),i=Math.max(n,Math.min(a,t)),r=Number(e.value),u=Ao.get(e);if(u&&cancelAnimationFrame(u),Math.abs(i-r)<1e-6||matchMedia("(prefers-reduced-motion: reduce)").matches){$r(e,i),e.dispatchEvent(new Event("change",{bubbles:!0}));return}let d=performance.now(),b=c=>{let h=Math.min(1,(c-d)/150),x=1-Math.pow(1-h,3);$r(e,r+(i-r)*x),h<1?Ao.set(e,requestAnimationFrame(b)):(Ao.delete(e),$r(e,i),e.dispatchEvent(new Event("change",{bubbles:!0})))};Ao.set(e,requestAnimationFrame(b))}function Bs(){if(typeof document>"u")return;let e=window;if(e[Ps])return;e[Ps]=!0;let t=null;document.addEventListener("pointerdown",a=>{let i=a.target;if(t=i instanceof HTMLInputElement&&i.type==="range"&&Co(i)?i:null,t){let r=Ao.get(t);r&&cancelAnimationFrame(r)}},!0);let n=()=>{let a=t;t=null,a&&a.isConnected&&Fs(a,Math.round(Number(a.value)/Co(a))*Co(a))};document.addEventListener("pointerup",n,!0),document.addEventListener("pointercancel",n,!0),document.addEventListener("keydown",a=>{let i=a.target;if(!(i instanceof HTMLInputElement)||i.type!=="range"||!Co(i)||a.altKey||a.ctrlKey||a.metaKey)return;let r=a.key==="ArrowUp"||a.key==="ArrowRight"?1:a.key==="ArrowDown"||a.key==="ArrowLeft"?-1:0;if(!r)return;a.preventDefault();let u=Co(i),d=Number(i.value);Fs(i,(Math.round(d/u)+r)*u)},!0)}function Os(e){let t=Sn(e)?.effects??[];ca(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";Ma(n),Ta(n),ws(n),Ba(n),Es(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),da(),Bs(),Ts(t.includes("m3e-slider")),As(t.includes("m3e-slider"))}function Xc(e){return Jr(e),{sync:Os}}export{Xc as create};

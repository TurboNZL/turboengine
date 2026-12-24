var cr={getStyle:()=>{},options:()=>({lens:!0})},es=e=>{cr=e},Sn=e=>cr.getStyle(e),ts=()=>cr.options();var mn="http://www.w3.org/2000/svg",Wa=".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel",Ua=".bt-menu, .bt-window",_a=15e4,Xa=1.5,ns=(()=>{let n=Math.hypot(-.62,-.78);return[-.62/n,-.78/n]})();function os(e,t,n,s,a){let r=Math.abs(e)-(n-a),u=Math.abs(t)-(s-a),d=Math.max(r,0),b=Math.max(u,0),c=Math.hypot(d,b)+Math.min(Math.max(r,u),0)-a,h=e<0?-1:1,w=t<0?-1:1,v,g;if(r>0&&u>0){let R=Math.hypot(r,u)||1;v=r/R*h,g=u/R*w}else r>u?(v=h,g=0):(v=0,g=w);return{sd:c,nx:v,ny:g}}var qa=(e,t,n=1)=>Math.max(8,Math.min(28,Math.min(e,t)*.22))*n,mr=()=>typeof document<"u"&&document.documentElement.dataset.glass==="real"?2:1,Va=e=>{let t=Math.pow(1-e,4),n=Math.pow(1-t,.25),s=t===1?1/0:Math.pow(1-e,3)/Math.pow(1-t,.75);return{height:n,slope:s}};function ls(e,t){let n=t*.9,s=n*.5,{height:a,slope:r}=Va(e),u=Math.min(Math.atan(r*(n/t)),Math.PI/180*86),d=Math.asin(Math.sin(u)/Xa);return(s+n*a)*Math.tan(u-d)}function Ya(e){let t=0;for(let n=0;n<=1024;n++)t=Math.max(t,ls(n/1024,e));return t}var rs=(e,t)=>{let n=document.createElement("canvas");return n.width=Math.max(1,e),n.height=Math.max(1,t),n};function ss(e,t,n,s){for(let a=0;a<t;a++){if(a<n||a>=t-n||n*2>=e){for(let r=0;r<e;r++)s(r,a);continue}for(let r=0;r<n;r++)s(r,a);for(let r=e-n;r<e;r++)s(r,a)}}function Ka({w:e,h:t,r:n},s=1){let a=qa(e,t,mr()),r=Math.max(0,Math.min(n,e/2,t/2)),d=(Ya(a)||1)*2,b=e/2,c=t/2,h=Math.min(1,640/Math.max(e,t)),w=Math.max(2,Math.round(e*h)),v=Math.max(2,Math.round(t*h)),g=rs(w,v),R=g.getContext("2d"),z=R.createImageData(w,v),A=128,P=Array.from({length:A+1},(U,$)=>ls($/A,a));for(let U=0;U<z.data.length;U+=4)z.data[U]=128,z.data[U+1]=128,z.data[U+2]=128,z.data[U+3]=255;ss(w,v,Math.ceil((a+r*.3+2)*h),(U,$)=>{let D=(U+.5)/h-b,f=($+.5)/h-c,{sd:M,nx:F,ny:G}=os(D,f,b,c,r),_=-M;if(_>=a)return;let re=P[Math.max(0,Math.min(A,Math.round(Math.max(_,0)/a*A)))],te=($*w+U)*4;z.data[te]=Math.round(255*(.5-F*re/d)),z.data[te+1]=Math.round(255*(.5-G*re/d))}),R.putImageData(z,0,0);let E=Math.min(Math.max(s,1),2,Math.sqrt(9e5/(e*t))||1),q=Math.max(2,Math.round(e*E)),ce=Math.max(2,Math.round(t*E)),T=rs(q,ce),se=T.getContext("2d"),W=se.createImageData(q,ce);return ss(q,ce,Math.ceil((10+r*.3)*E),(U,$)=>{let D=(U+.5)/E-b,f=($+.5)/E-c,{sd:M,nx:F,ny:G}=os(D,f,b,c,r),_=-M;if(_<0||_>9)return;let re=F*ns[0]+G*ns[1],te=.1+.9*Math.pow(Math.max(re,0),1.6)+.5*Math.pow(Math.max(-re,0),1.6),xe=Math.exp(-Math.pow(_/1.05,2))+.16*Math.exp(-Math.pow(_/5,2)),ee=Math.min(1,xe*te),K=($*q+U)*4;W.data[K]=W.data[K+1]=W.data[K+2]=255,W.data[K+3]=Math.round(255*ee)}),se.putImageData(W,0,0),{map:g.toDataURL("image/png"),spec:T.toDataURL("image/png"),scale:d}}var Jt=null,hr=!1,No=null,uo=null,fr=!1,ja=0,ho=new Map,Wn=new WeakMap,$n=new Set,Ja=new WeakMap,co=new WeakMap,Qa=()=>{let e=ts().lens;return typeof e=="function"?e():e};function cs(){if(typeof CSS>"u"||typeof navigator>"u")return!1;let t=(navigator.userAgentData?.brands.map(n=>n.brand)??[]).includes("Chromium")||/Chrome\//.test(navigator.userAgent)&&!/Edg\/.*Firefox/.test(navigator.userAgent);return Qa()?t&&CSS.supports("backdrop-filter","url(#x) blur(1px)"):!1}function us(e,t,n,s){let a=Ka(t,n),r=`lg-${s?"u":"k"}${++ja}`,u=document.createElementNS(mn,"filter");u.setAttribute("id",r),u.setAttribute("color-interpolation-filters","sRGB"),u.setAttribute("filterUnits","userSpaceOnUse"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("width",String(t.w)),u.setAttribute("height",String(t.h));let d=document.createElementNS(mn,"feImage");d.setAttribute("href",a.map),d.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a.map),d.setAttribute("x","0"),d.setAttribute("y","0"),d.setAttribute("width",String(t.w)),d.setAttribute("height",String(t.h)),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("result","map"),u.appendChild(d);let b=[];if(t.w*t.h>_a){let g=document.createElementNS(mn,"feDisplacementMap");g.setAttribute("in","SourceGraphic"),g.setAttribute("in2","map"),g.setAttribute("scale",String(a.scale)),g.setAttribute("xChannelSelector","R"),g.setAttribute("yChannelSelector","G"),g.setAttribute("result","out"),u.appendChild(g),b.push({el:g,base:a.scale}),Jt.appendChild(u);let R=new Image;R.src=a.map;let z={id:r,node:u,bases:b,spec:a.spec,ready:(R.decode?R.decode():Promise.resolve()).catch(()=>{})};return s||ho.set(e,z),z}let c=[["r",1,"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],["g",.955,"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],["b",.91,"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];for(let[g,R,z]of c){let A=document.createElementNS(mn,"feDisplacementMap");A.setAttribute("in","SourceGraphic"),A.setAttribute("in2","map"),A.setAttribute("scale",String(a.scale*R)),A.setAttribute("xChannelSelector","R"),A.setAttribute("yChannelSelector","G"),A.setAttribute("result",`d${g}`),u.appendChild(A),b.push({el:A,base:a.scale*R});let P=document.createElementNS(mn,"feColorMatrix");P.setAttribute("in",`d${g}`),P.setAttribute("type","matrix"),P.setAttribute("values",z),P.setAttribute("result",g),u.appendChild(P)}for(let[g,R,z]of[["r","g","rg"],["rg","b","out"]]){let A=document.createElementNS(mn,"feBlend");A.setAttribute("in",g),A.setAttribute("in2",R),A.setAttribute("mode","screen"),A.setAttribute("result",z),u.appendChild(A)}Jt.appendChild(u);let h=new Image;h.src=a.map;let w=(h.decode?h.decode():Promise.resolve()).catch(()=>{}),v={id:r,node:u,bases:b,spec:a.spec,ready:w};return s||ho.set(e,v),v}var Za={w:54,h:29,r:14.5};function as(){if(!cs()){document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec");return}let e=`thumb${mr()}`,t=ho.get(e)??us(e,Za,window.devicePixelRatio||1,!1);document.documentElement.style.setProperty("--lg-thumb-spec",`url("${t.spec}")`),t.ready.then(()=>document.documentElement.style.setProperty("--lg-thumb-filter",`url(#${t.id})`))}var ei=e=>e.closest("[data-ui]")?.dataset.ui==="liquid";function ti(e){let t=getComputedStyle(e),n=e.matches(".bt-menu")?"--menu-r":e.matches(".bt-window")?"--win-r":null,s=n?parseFloat(t.getPropertyValue(n)):NaN;return Number.isFinite(s)?s:parseFloat(t.borderTopLeftRadius)||0}var ni=".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell",oi=[1,1.1,1.24,1.3,1.16,1.02,.92,.96,1.08,1.22,1.12,.98],ri=28;function si(e){if(!(e.breathing||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)){e.breathing=!0;for(let{el:t,base:n}of e.bases){let s=document.createElementNS(mn,"animate");s.setAttribute("attributeName","scale"),s.setAttribute("calcMode","discrete"),s.setAttribute("dur",`${ri}s`),s.setAttribute("repeatCount","indefinite"),s.setAttribute("values",oi.map(a=>(n*a).toFixed(2)).join(";")),t.appendChild(s)}}}function ds(e,t=!1){let n=e.offsetWidth,s=e.offsetHeight;if(n<4||s<4||!ei(e))return;let a=Math.min(ti(e),n/2,s/2),r=window.devicePixelRatio||1,u=e.matches(Ua),d=z=>Math.max(4,Math.round(z/4)*4),b=(u?`${n}x${s}r${Math.round(a)}`:`${d(n)}x${d(s)}r${Math.round(a)}@${r}`)+`b${mr()}`,c=Wn.get(e);if(c?.key===b){clearTimeout(co.get(e)),co.delete(e);return}if(c&&u&&!t){clearTimeout(co.get(e)),co.set(e,window.setTimeout(()=>{co.delete(e),e.isConnected&&ds(e,!0)},140));return}let h={w:u?n:d(n),h:u?s:d(s),r:a},w=!u&&ho.get(b)||us(b,h,r,u);if(c&&u&&c.lens.node.remove(),Wn.set(e,{key:b,lens:w}),e.style.setProperty("--lg-spec",`url("${w.spec}")`),!cs())return;let v=!c;v&&u&&e.matches(".bt-menu")&&(e.setAttribute("data-lens-pending",""),window.setTimeout(()=>e.removeAttribute("data-lens-pending"),450));let R=v&&u&&e.matches(".bt-window")?Promise.allSettled(e.getAnimations().map(z=>z.finished)):Promise.resolve();Promise.all([w.ready,R]).then(()=>{Wn.get(e)?.lens!==w||!e.isConnected||(e.style.setProperty("--lg-filter",`url(#${w.id})`),e.removeAttribute("data-lens-pending"),v&&u&&e.matches(".bt-window")&&ai(e,w),e.matches(ni)&&si(w))})}var is=[.28,.58,.8,.93,1];function ai(e,t,n=300){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let s=a=>t.bases.forEach(({el:r,base:u})=>r.setAttribute("scale",String(u*a)));s(0),is.forEach((a,r)=>Ja.set(e,window.setTimeout(()=>{t.node.isConnected&&s(a)},(r+1)/is.length*n)))}function ii(){if(fr=!1,!hr)return;let e=new Set(document.querySelectorAll(Wa));for(let t of e)$n.has(t)||($n.add(t),uo?.observe(t)),ds(t);for(let t of[...$n])if(!t.isConnected){$n.delete(t),uo?.unobserve(t);let n=Wn.get(t);n&&n.lens.id.startsWith("lg-u")&&n.lens.node.remove(),Wn.delete(t)}}var Go=()=>{fr||(fr=!0,requestAnimationFrame(ii))};function Io(e){let t=e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)}var ur=()=>document.documentElement.classList.add("lg-inactive"),dr=()=>document.documentElement.classList.remove("lg-inactive");function hs(e){if(!(typeof document>"u")){if(e===hr){e&&(Go(),as());return}if(hr=e,e)Jt=document.createElementNS(mn,"svg"),Jt.setAttribute("aria-hidden","true"),Jt.setAttribute("width","0"),Jt.setAttribute("height","0"),Jt.style.cssText="position:absolute;width:0;height:0;pointer-events:none;overflow:hidden",Jt.appendChild(document.createElementNS(mn,"defs")),document.body.appendChild(Jt),uo=new ResizeObserver(Go),No=new MutationObserver(Go),No.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("pointermove",Io,{passive:!0}),document.addEventListener("pointerdown",Io,{passive:!0}),window.addEventListener("blur",ur),window.addEventListener("focus",dr),document.hasFocus()||ur(),Go(),as();else{No?.disconnect(),uo?.disconnect(),No=uo=null,document.removeEventListener("pointermove",Io),document.removeEventListener("pointerdown",Io),window.removeEventListener("blur",ur),window.removeEventListener("focus",dr),dr();for(let t of $n)t.style.removeProperty("--lg-filter"),t.style.removeProperty("--lg-spec"),Wn.delete(t);$n.clear(),ho.clear(),document.documentElement.style.removeProperty("--lg-thumb-filter"),document.documentElement.style.removeProperty("--lg-thumb-spec"),Jt?.remove(),Jt=null}}}var li=".btn, .bt-nav, .bt-tab, .bt-toplink",fs="__turbothemesRipple";function ms(){if(typeof document>"u")return;let e=document;e[fs]||(e[fs]=!0,document.addEventListener("pointerdown",t=>{if(!(t.target instanceof Element))return;let n=t.target.closest(li);if(!n||n.disabled)return;let s=n.closest("[data-ui]")?.getAttribute("data-ui");if(!s||!Sn(s)?.effects?.includes("ripple"))return;getComputedStyle(n).position==="static"&&(n.style.position="relative");let a=n.getBoundingClientRect(),r=Math.max(a.width,a.height)*2.2,u=document.createElement("span");u.className="bt-ripple",u.style.cssText=`width:${r}px;height:${r}px;left:${t.clientX-a.left-r/2}px;top:${t.clientY-a.top-r/2}px`,n.appendChild(u),u.addEventListener("animationend",()=>u.remove(),{once:!0})},{capture:!0,passive:!0}))}function rn(e,t,{omega:n,zeta:s},a){let r=e.x-t;if(s>.9995){let b=e.v+n*r,c=Math.exp(-n*a);e.x=t+(r+b*a)*c,e.v=(e.v-n*b*a)*c}else{let b=n*Math.sqrt(1-s*s),c=(e.v+s*n*r)/b,h=Math.exp(-s*n*a),w=Math.cos(b*a),v=Math.sin(b*a),g=(r*w+c*v)*h;e.x=t+g,e.v=h*b*(c*w-r*v)-s*n*g}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var wt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},ps=new WeakSet;var gs={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function bs(e){let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var ci=2.27;function ui(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var di=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),hi=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,fi=`#version 300 es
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
`,xs=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function ws(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function vs(e){let t=e.closest("[data-mode]")?.getAttribute("data-mode");return t?t==="dark"?"dark":"light":document.documentElement.getAttribute("data-mode")==="light"?"light":"dark"}function pr(e,t){let[n,s,a]=bs(t);e[0]=n,e[1]=s,e[2]=a}async function mi(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw new Error("WebGL2 is not available");let n=t,s=0,a=0,r,u=new Float32Array(0),d=!1;function b(){let f=(te,xe)=>{let ee=n.createShader(te);return n.shaderSource(ee,xe),n.compileShader(ee),ee},M=f(n.VERTEX_SHADER,hi),F=f(n.FRAGMENT_SHADER,fi),G=n.createProgram();if(n.attachShader(G,M),n.attachShader(G,F),n.bindAttribLocation(G,0,"aPos"),n.bindAttribLocation(G,1,"aUv"),n.linkProgram(G),!n.getProgramParameter(G,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let te of[M,F])n.getShaderParameter(te,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(te));throw new Error("The glass shader did not link")}n.useProgram(G),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,di,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let _=n.getUniformBlockIndex(G,"Lens");n.uniformBlockBinding(G,_,0);let re=n.getActiveUniforms(G,n.getUniformIndices(G,[...xs]),n.UNIFORM_OFFSET);return r=Object.fromEntries(xs.map((te,xe)=>[te,re[xe]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(G,_,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(G,"uBack"),0),n.uniform1i(n.getUniformLocation(G,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=b();function c(f,M,F,G){return n.activeTexture(n.TEXTURE0+M),f?n.bindTexture(n.TEXTURE_2D,f):(f=n.createTexture(),n.bindTexture(n.TEXTURE_2D,f),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,G?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,F),G&&n.generateMipmap(n.TEXTURE_2D),f}let h=new Set,w=window.matchMedia("(prefers-reduced-motion: reduce)"),v=0,g=()=>{v||(v=requestAnimationFrame(D))};e.addEventListener("webglcontextlost",f=>{f.preventDefault(),d=!1}),e.addEventListener("webglcontextrestored",()=>{for(let f of h)f.bgTex=f.fgTex=null,f.dirty=!0;s=e.width,a=e.height,d=b(),g()});let R=new IntersectionObserver(f=>{for(let M of f)for(let F of h)F.canvas===M.target&&(F.visible=M.isIntersecting,F.visible&&(F.dirty=!0));g()}),z=()=>{h.forEach(f=>f.dirty=!0),g()};new MutationObserver(z).observe(document.documentElement,{attributes:!0,attributeFilter:["data-mode"],subtree:!0}),new MutationObserver(z).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function A(f,M){let F=Math.min(window.devicePixelRatio||1,2),G=Math.max(2,Math.round(M.width*F)),_=Math.max(2,Math.round(M.height*F));if(!(G===f.devW&&_===f.devH&&F===f.dpr)){f.devW=G,f.devH=_,f.dpr=F,f.canvas.width=G,f.canvas.height=_;for(let re of[f.bgCanvas,f.fgCanvas])re.width=G,re.height=_}}let P={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",f=>{P.x=f.clientX,P.y=f.clientY,P.active=!0,P.moved=!0,g()},{passive:!0}),window.addEventListener("scroll",()=>{P.moved=!0,g()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{P.active=!1,P.moved=!0,g()});for(let f of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(f,g,{passive:!0,capture:!0});let E={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",f=>{!wt.on||f.pointerId!==E.id||(E.x=f.clientX,E.y=f.clientY,E.over=f.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",f=>{!wt.on||f.button!==0||ps.has(f)||(E.x=f.clientX,E.y=f.clientY,E.over=f.target,E.id=f.pointerId)},{passive:!0,capture:!0});let q=f=>{if(f.pointerId===E.id){E.id=-1;for(let M of h)M.light.press=!1}};window.addEventListener("pointerup",q,{passive:!0,capture:!0}),window.addEventListener("pointercancel",q,{passive:!0,capture:!0});let ce=f=>{if(f.key!==" "&&f.key!=="Enter")return;let M=f.type==="keydown";if(M&&(!wt.on||f.repeat))return;let F=document.activeElement;for(let G of h){let _=G.canvas.parentElement,re=M&&!!F&&!!_&&(_.contains(F)||F.contains(_));re&&!G.light.key&&!G.light.press&&(G.light.x=G.light.y=0),G.light.key=re}g()};window.addEventListener("keydown",ce,!0),window.addEventListener("keyup",ce,!0),window.addEventListener("focusout",()=>{for(let f of h)f.light.key=!1;g()},!0);function T(f,M,F,G){let _=f.light,re=f.u.light;if(!wt.on&&_.glow.x===0&&re[3]===0)return{changed:!1,moving:!1};if(wt.on&&f.lensHx>0&&E.id!==-1&&!_.press){let ae=f.canvas.getBoundingClientRect(),ve=ae.left+f.lensX*M.unit,ye=ae.top+f.lensY*M.unit,ke=f.canvas.parentElement;Math.abs(E.x-ve)<=f.lensHx*M.unit&&Math.abs(E.y-ye)<=f.lensHy*M.unit&&!!ke&&E.over instanceof Node&&ke.contains(E.over)&&!ke.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(_.press=!0,_.x=E.x-ve,_.y=E.y-ye)}let te=_.press||_.key,xe=wt.on&&te?wt.press:0,ee=!1;G?(_.glow.x=xe,_.glow.v=0):ee=rn(_.glow,xe,te?{omega:2*Math.PI/Math.max(wt.rise,.01),zeta:Math.min(1,Math.max(.05,1-wt.riseBounce))}:{omega:2*Math.PI/Math.max(wt.fade,.01),zeta:1},F);let K=Math.min(1,Math.max(0,_.glow.x)),we=vs(f.canvas)==="dark"?wt.strengthDark:wt.strength,Ce=Math.min(Math.max(wt.sizeMin,wt.sizeMax),Math.max(wt.sizeMin,wt.size*2*Math.max(f.lensHx,f.lensHy)*M.unit)),Le=K>0?[_.x/M.unit,_.y/M.unit,Ce/M.unit,K*Math.min(1,Math.max(0,we))]:[0,0,1,0],Ee=Le[0]!==re[0]||Le[1]!==re[1]||Le[2]!==re[2]||Le[3]!==re[3];if(Ee)for(let ae=0;ae<4;ae++)re[ae]=Le[ae];return{changed:Ee,moving:ee}}function se(f,M){let F=f.canvas.getBoundingClientRect(),G=P.x-(F.left+f.lensX*M.unit),_=P.y-(F.top+f.lensY*M.unit),te=Math.hypot(G,_)>.5?Math.round(Math.atan2(_,G)*(360/Math.PI)):f.aim,xe=M.cursorLight?P.mix:0,ee=xe===f.u.lightMix&&(xe===0||te===f.aim);return te!==f.aim&&(f.aim=te,f.u.lightDir[0]=Math.cos(te*Math.PI/360),f.u.lightDir[1]=Math.sin(te*Math.PI/360)),f.u.lightMix=xe,!ee}function W(f){if(!d||!f.bgTex||!f.fgTex)return;(s<f.devW||a<f.devH)&&(s=e.width=Math.max(s,f.devW),a=e.height=Math.max(a,f.devH)),n.viewport(0,a-f.devH,f.devW,f.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,f.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,f.fgTex);let M=f.u;u.set(M.size,r.uSize),u[r.uUnit]=M.unit,u[r.uDevicePx]=M.devicePx,u[r.uBlurShift]=M.blurShift,u.set(M.center,r.uCenter),u.set(M.half,r.uHalf),u[r.uRadius]=M.radius,u[r.uBevel]=M.bevel,u[r.uRefract]=M.refract,u[r.uMag]=M.mag,u[r.uDisp]=M.disp,u[r.uBlurC]=M.blurC,u[r.uBlurE]=M.blurE,u[r.uFrost]=M.frost,u[r.uRim]=M.rim,u[r.uCaustic]=M.caustic,u[r.uInner]=M.inner,u[r.uTopRefl]=M.topRefl,u[r.uShOp]=M.shOp,u[r.uShSoft]=M.shSoft,u[r.uShOff]=M.shOff,u.set(M.stretch,r.uStretch),u.set(M.shift,r.uShift),u.set(M.frostCenter,r.uFrostCenter),u.set(M.frostEdge,r.uFrostEdge),u.set(M.surface,r.uSurface),u[r.uLensOn]=M.lensOn,u.set(M.lightDir,r.uLightDir),u[r.uLightMix]=M.lightMix,u.set(M.light,r.uLight),u[r.uFgHide]=M.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),f.ctx.clearRect(0,0,f.devW,f.devH),f.ctx.drawImage(e,0,0,f.devW,f.devH,0,0,f.devW,f.devH)}function U(f,M){let F=performance.now(),G=f.spec();A(f,G);let _=vs(f.canvas),re=gs[_],te=f.bgCanvas.getContext("2d"),xe=f.fgCanvas.getContext("2d");for(let we of[te,xe])we.setTransform(1,0,0,1,0,0),we.clearRect(0,0,f.devW,f.devH),we.setTransform(f.dpr,0,0,f.dpr,0,0);let ee=G.draw(te,xe,re,_);d&&(f.bgTex=c(f.bgTex,0,f.bgCanvas,!0),f.fgTex=c(f.fgTex,1,f.fgCanvas,!1));let K=f.u;K.size[0]=f.devW,K.size[1]=f.devH,K.unit=G.unit*f.dpr,K.devicePx=1/(G.unit*f.dpr),K.blurShift=Math.log2(Math.max(G.unit*f.dpr/ci,.001)),K.center[0]=ee.x,K.center[1]=ee.y,K.half[0]=Math.max(ee.hx,.5),K.half[1]=Math.max(ee.hy,.5),K.radius=Math.max(0,Math.min(ee.radius,Math.min(ee.hx,ee.hy)-.5)),K.bevel=Math.max(ee.bevel,1),K.refract=ee.refract,K.mag=ee.mag,K.disp=ee.disp,K.blurC=ee.blurCenter,K.blurE=ee.blurEdge,K.frost=ee.frost,K.rim=ee.rim,K.caustic=ee.caustic,K.inner=ee.inner,K.topRefl=ee.topRefl,K.shOp=ee.shadowOpacity,K.shSoft=ee.shadowSoftness,K.shOff=ee.shadowOffset,K.stretch[0]=ee.stretchX,K.stretch[1]=ee.stretchY,K.shift[0]=ee.shiftX,K.shift[1]=0,pr(K.frostCenter,ee.frostCenter??re.frostCenter),pr(K.frostEdge,ee.frostEdge??re.frostEdge),(M||!f.surface)&&(f.surface=getComputedStyle(f.canvas).getPropertyValue("--glass-surface").trim()||re.surface),pr(K.surface,f.surface.startsWith("#")?f.surface:re.surface),K.lensOn=ee.visible===!1?0:1,K.fgHide=G.fgUnderLens??0,f.lensX=ee.x,f.lensY=ee.y,f.lensHx=ee.visible===!1?0:ee.hx*ee.stretchX,f.lensHy=ee.visible===!1?0:ee.hy*ee.stretchY,se(f,G),W(f),f.renders++,f.renderMs+=performance.now()-F}let $=0;function D(f){v=0;let M=$?Math.min((f-$)/1e3,1/30):1/60;$=f;let F=P.active?1:0,G=P.mix;P.mix=w.matches?F:P.mix+(F-P.mix)*Math.min(1,M*6),Math.abs(P.mix-F)<.002&&(P.mix=F);let _=P.moved||P.mix!==G;P.moved=!1;let re=P.mix!==F;for(let te of h){let xe=te.spec(),ee=xe.step?.(M,w.matches)??!1;if(ee&&(re=!0),!te.visible)continue;let K=T(te,xe,M,w.matches);if(K.moving&&(re=!0),ee||te.dirty||xe.alwaysRender){let we=te.dirty;te.dirty=!1,U(te,we),xe.alwaysRender&&(re=!0)}else if(_&&te.devW>0){let we=te.spec();(we.cursorLight&&se(te,we)||K.changed)&&W(te)}else K.changed&&te.devW>0&&W(te)}re?v=requestAnimationFrame(D):$=0}return g(),{async createView(f,M){let F={canvas:f,ctx:f.getContext("2d",{willReadFrequently:!1}),spec:M,bgCanvas:ws(),fgCanvas:ws(),bgTex:null,fgTex:null,u:ui(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(F),R.observe(f),A(F,M()),g(),{invalidate:()=>{F.dirty=!0,g()},stats:()=>({renders:F.renders,ms:F.renderMs}),dispose:()=>{h.delete(F),R.unobserve(f),n.deleteTexture(F.bgTex),n.deleteTexture(F.fgTex)}}}}}var ys=null;function zo(){return ys??=mi(),ys}function pn(e,t,n,s,a){let r=e.x-t;if(s>.9995){let d=e.v+n*r,b=Math.exp(-n*a);e.x=t+(r+d*a)*b,e.v=(e.v-n*d*a)*b}else{let d=n*Math.sqrt(1-s*s),b=(e.v+s*n*r)/d,c=Math.exp(-s*n*a),h=Math.cos(d*a),w=Math.sin(d*a),v=(r*h+b*w)*c;e.x=t+v,e.v=c*d*(b*h-r*w)-s*n*v}let u=Math.abs(e.x-t)<5e-4*Math.max(1,Math.abs(t))&&Math.abs(e.v)<.005;return u&&(e.x=t,e.v=0),!u}var Ln={omega:16,zeta:.6};var qt=(e,t,n)=>e+(t-e)*n,sn=e=>Math.max(0,Math.min(1,e)),Dt={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function fo(e,t,n,s,a=Dt){let r=Math.max(-.12,Math.min(1.15,e)),u=sn(e),d=qt(t.w/2,n.w/2,r),b=qt(t.h/2,n.h/2,r),c=s*(1-u),h=1-c;return{hx:d,hy:b,radius:Math.min(qt(t.h/2,a.cornerRadius,u),Math.min(d,b)-1),bevel:Math.max(qt(t.h*.42,a.bevelWidth,u),2),refract:qt(a.restRefraction,a.refraction,u)*qt(.06,1,h),mag:a.magnification*u,disp:a.dispersion*h,blurCenter:qt(a.blurCenter,a.frostBlur,c),blurEdge:qt(a.blurEdge,a.frostBlur,c),frost:c,rim:a.rimIntensity*qt(.04,1,h),caustic:a.causticStrength*h,inner:a.innerShading*h,topRefl:a.topReflection*h,shadowOpacity:a.shadowOpacity*qt(.55,1,u)*h,shadowSoftness:a.shadowSoftness*qt(.6,1,u),shadowOffset:a.shadowOffset*qt(.5,1,u)}}function mo(e,t,n,s,a,r){let u=Math.max(0,Math.min(r,s/2,a/2));e.beginPath(),e.roundRect(t,n,Math.max(s,0),Math.max(a,0),u)}function $o(e,t){let{x:n,y:s,length:a,height:r,fillEnd:u}=t;mo(e,n,s-r/2,a,r,r/2),e.fillStyle=t.track,e.fill();let d=Math.max(n+r,u);u<=n||(t.fillOpacity??1)<=0||(e.save(),e.globalAlpha=t.fillOpacity??1,mo(e,n,s-r/2,d-n,r,r/2),e.fillStyle=t.accent,e.fill(),e.restore())}function gr(e,t){return{...e,refraction:e.refraction*t,restRefraction:e.restRefraction*t,bevelWidth:e.bevelWidth*t,shadowSoftness:e.shadowSoftness*t,shadowOffset:e.shadowOffset*t}}var Ms=32,Vt=.6,pi=.5,gi={w:245*Vt,h:120*Vt},Ss={w:132*Vt,h:68*Vt},bi=22,xi={...Dt,refraction:Dt.refraction*Vt,restRefraction:Dt.restRefraction*Vt,bevelWidth:Dt.bevelWidth*Vt,cornerRadius:Dt.cornerRadius*Vt,blurEdge:Dt.blurEdge*Vt,frostBlur:Dt.frostBlur*Vt,shadowSoftness:Dt.shadowSoftness*Vt,shadowOffset:Dt.shadowOffset*Vt},po=Ss.w/2,zt={x:80,top:80,bottom:220},Es={stretch:3,smoothing:30},wi="input.bt-range:not(.bt-range-v)",Un=new Map,Wo=null,go=!1,vi=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;function br(e,t,n){let s=getComputedStyle(e).getPropertyValue(t).trim();if(!s)return n;let a=document.createElement("span");a.style.cssText=`display:none;color:${n}`,a.style.color=s,(e.parentElement??document.body).appendChild(a);let r=getComputedStyle(a).color;return a.remove(),r||n}function yi(e,t){let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(s=>Math.round(Number(s)).toString(16).padStart(2,"0")).join("")}function Mi(e){if(Un.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),n.className="bt-glass-canvas",n.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(n);let s={areaW:0,unit:1},a=()=>parseFloat(getComputedStyle(e).getPropertyValue("--rng-h"))||12,r=()=>{s.unit=a()/Ms,s.areaW=e.offsetWidth;let $=s.unit;n.style.left=`${e.offsetLeft-zt.x*$}px`,n.style.top=`${e.offsetTop+e.offsetHeight/2-zt.top*$}px`,n.style.width=`${s.areaW+zt.x*2*$}px`,n.style.height=`${(zt.top+zt.bottom)*$}px`};r();let u=()=>({min:Number(e.min||0),max:Number(e.max||100),step:Number(e.step||1)}),d=()=>{let{min:$,max:D}=u();return D>$?sn((Number(e.value)-$)/(D-$)):0},b={value:{x:d(),v:0},press:{x:0,v:0},stretch:0,pressed:!1},c=null,h=null,w=!1,v=()=>Math.max(s.areaW/s.unit,1),g=()=>{let $=fo(b.press.x,Ss,gi,1,xi),D=sn(b.press.x),f=v();return{lens:$,x:po+b.value.x*(f-2*po)-bi*D*0}},R=($,D)=>{if($!==e.value){let f=vi();f?f.call(e,$):e.value=$,e.dispatchEvent(new Event("input",{bubbles:!0}))}D==="change"&&e.dispatchEvent(new Event("change",{bubbles:!0}))},z=$=>{let{min:D,max:f,step:M}=u(),F=D+sn($)*(f-D),G=Math.min(f,Math.max(D,Math.round((F-D)/M)*M+D));R(String(Number(G.toFixed(6))),"input")},A=$=>$.clientX-e.getBoundingClientRect().left,P=$=>{if($.button!==0||c)return;e.setPointerCapture($.pointerId),e.focus({preventScroll:!0}),b.pressed=!0;let D=A($),{lens:f,x:M}=g(),F=d();Math.abs(D/s.unit-M)>f.hx+8&&(F=sn((D/s.unit-po)/Math.max(1,v()-2*po)),z(F)),c={id:$.pointerId,startX:D,startFraction:F,before:e.value,moved:!1},h?.invalidate(),$.preventDefault()},E=$=>{if(!c||$.pointerId!==c.id)return;let D=A($)-c.startX;Math.abs(D)>3&&(c.moved=!0),z(c.startFraction+D/Math.max(1,s.areaW-2*po*s.unit))},q=$=>{if(c&&$.pointerId!==c.id)return;c&&$.type==="pointercancel"&&!c.moved&&R(c.before,"input");let D=c;c=null,b.pressed=!1,D&&R(e.value,"change"),h?.invalidate()},ce=()=>h?.invalidate();e.addEventListener("pointerdown",P),e.addEventListener("pointermove",E),e.addEventListener("pointerup",q),e.addEventListener("pointercancel",q),e.addEventListener("input",ce);let T=()=>{r(),h?.invalidate()};document.addEventListener("visibilitychange",T),window.addEventListener("pageshow",T),window.addEventListener("pointerup",T,!0),window.addEventListener("pointercancel",T,!0),e.style.touchAction="pan-y";let se=new ResizeObserver(()=>{r(),h?.invalidate()});se.observe(e),se.observe(t);let W=new MutationObserver(()=>h?.invalidate());W.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]});let U=()=>{w=!0,h?.dispose(),h=null,se.disconnect(),W.disconnect(),document.removeEventListener("visibilitychange",T),window.removeEventListener("pageshow",T),window.removeEventListener("pointerup",T,!0),window.removeEventListener("pointercancel",T,!0),e.style.touchAction="",e.removeEventListener("pointerdown",P),e.removeEventListener("pointermove",E),e.removeEventListener("pointerup",q),e.removeEventListener("pointercancel",q),e.removeEventListener("input",ce),e.removeAttribute("data-gs"),n.remove(),Un.delete(e)};Un.set(e,{dispose:U}),Promise.resolve(zo()).then($=>$.createView(n,()=>{let D=s.unit;return{width:s.areaW+zt.x*2*D,height:(zt.top+zt.bottom)*D,unit:D,cursorLight:!0,step(f,M){let F=d(),G=b.pressed?1:0;if(M)return b.value={x:F,v:0},b.press={x:G,v:0},b.stretch=0,!1;let _=pn(b.value,F,Es.smoothing,1,f),re=b.value.v*v(),te=Math.max(-.04,Math.min(.04,re*3e-5*Es.stretch));b.stretch+=(te-b.stretch)*Math.min(1,f*18);let xe=pn(b.press,G,Ln.omega,Ln.zeta,f);return _||xe||Math.abs(b.stretch)>1e-4},draw(f,M,F){let G=br(e,"--rng-track",F.track),_=br(e,"--rng-fill",F.accent);n.style.setProperty("--glass-surface",yi(br(e,"--bg",F.surface),F.surface)),$o(f,{x:zt.x*D,y:zt.top*D,length:s.areaW,height:Ms*pi*D,fillEnd:(zt.x+g().x)*D,track:G,accent:_});let{lens:re,x:te}=g();return{...re,x:zt.x+te,y:zt.top,stretchX:1+Math.abs(b.stretch),stretchY:1-Math.abs(b.stretch)*.45,shiftX:b.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}})).then($=>{if(w){$.dispose();return}h=$,e.setAttribute("data-gs","")}).catch(()=>U())}var xr=()=>{for(let[e]of Un)e.isConnected||Un.get(e)?.dispose();go&&document.querySelectorAll(wi).forEach(e=>{e.closest('[data-ui="liquid"]')&&Mi(e)})};function Ls(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===go){go&&xr();return}go=t,go?(Wo=new MutationObserver(()=>xr()),Wo.observe(document.body,{childList:!0,subtree:!0}),xr()):(Wo?.disconnect(),Wo=null,[...Un.values()].forEach(n=>n.dispose()))}var Ei='input[type="checkbox"]',Xn=new Map,Uo=null,bo=!1,$t={w:137,h:60},Pn={w:81,h:51},Ts=($t.h-Pn.h)/2,Si={x:60,top:50,bottom:130},wr={speed:.11,window:80},vr=1.55,Li=26,Ti=.3,Rt=100,Ri={x:40,top:40,bottom:120},_n=1.2,ki=.55,_o=1.18;function Rs(e,t,n){let s=document.createElement("span");s.style.cssText=`display:none;color:${n}`,s.style.color=t,(e.parentElement??document.body).appendChild(s);let a=getComputedStyle(s).color;return s.remove(),a||n}var Ci=(e,t)=>{let n=e.match(/\d+(\.\d+)?/g);return!n||n.length<3?t:"#"+n.slice(0,3).map(s=>Math.round(Number(s)).toString(16).padStart(2,"0")).join("")};function Ai(e){if(Xn.has(e)||!e.parentElement||e.disabled)return;let t=e.parentElement,n=e.getAttribute("role")==="switch",s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="bt-glass-canvas",s.style.cssText="position:absolute;pointer-events:none;z-index:2",getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(s);let a={unit:1,w:0,h:0},r=n?Si:Ri,u=()=>{let W=e.offsetHeight||(n?28:22);a.h=W,a.unit=n?W/$t.h:W/Rt,a.w=n?$t.w*a.unit:W;let U=a.unit,$=n?{w:$t.w,h:$t.h}:{w:Rt,h:Rt};s.style.left=`${e.offsetLeft-r.x*U}px`,s.style.top=`${e.offsetTop-r.top*U}px`,s.style.width=`${($.w+r.x*2)*U}px`,s.style.height=`${($.h+r.top+r.bottom)*U}px`};u();let d={pos:{x:e.checked?1:0,v:0},fill:{x:e.checked?1:0,v:0},press:{x:0,v:0},pressed:!1,hover:!1,dragPos:null},b=null,c=null,h=!1,w=$t.w-Pn.w-Ts*2,v=W=>W.clientX-e.getBoundingClientRect().left,g=W=>{e.checked!==W&&e.click()},R=W=>{W.button!==0||e.disabled||(d.pressed=!0,c?.invalidate(),!(!n||b)&&(e.setPointerCapture(W.pointerId),b={id:W.pointerId,startX:v(W),startPos:e.checked?1:0,moved:!1,trail:[{x:v(W),t:W.timeStamp}]},W.preventDefault()))},z=W=>{let U=b;if(!U||W.pointerId!==U.id)return;for(U.trail.push({x:v(W),t:W.timeStamp});U.trail.length>2&&W.timeStamp-U.trail[0].t>wr.window;)U.trail.shift();let $=v(W)-U.startX;!U.moved&&Math.abs($)<3||(U.moved=!0,d.dragPos=sn(U.startPos+$/(w*a.unit)),c?.invalidate())},A=W=>{d.pressed=!1;let U=b;if(!(U&&W.pointerId!==U.id)){if(b=null,U){if(W.type==="pointercancel")d.dragPos=null;else{let $=U.trail[0],D=W.timeStamp-$.t,f=D>0&&D<=wr.window*2?(v(W)-$.x)/D:0,M=U.moved?Math.abs(f)>=wr.speed?f>0:(d.dragPos??0)>.5:!e.checked;d.dragPos=null,g(M)}W.preventDefault()}c?.invalidate()}},P=W=>{n&&W.isTrusted&&W.detail>0&&W.preventDefault()},E=()=>c?.invalidate(),q=()=>{d.hover=!0,c?.invalidate()},ce=()=>{d.hover=!1,c?.invalidate()};e.addEventListener("pointerenter",q),e.addEventListener("pointerleave",ce),e.addEventListener("pointerdown",R),e.addEventListener("pointermove",z),e.addEventListener("pointerup",A),e.addEventListener("pointercancel",A),e.addEventListener("pointerleave",A),e.addEventListener("change",E),e.addEventListener("click",P);let T=new ResizeObserver(()=>{u(),c?.invalidate()});T.observe(e),T.observe(t);let se=()=>{h=!0,c?.dispose(),c=null,T.disconnect();for(let[W,U]of[["pointerdown",R],["pointermove",z],["pointerup",A],["pointercancel",A],["pointerleave",A],["change",E],["click",P]])e.removeEventListener(W,U);e.removeEventListener("pointerenter",q),e.removeEventListener("pointerleave",ce),e.removeAttribute("data-gc"),s.remove(),Xn.delete(e)};Xn.set(e,{dispose:se}),Promise.resolve(zo()).then(W=>W.createView(s,()=>{let U=a.unit,$=n?{w:$t.w,h:$t.h}:{w:Rt,h:Rt};return{width:($.w+r.x*2)*U,height:($.h+r.top+r.bottom)*U,unit:U,cursorLight:!0,step(D,f){if(n){let _=d.dragPos??(e.checked?1:0);if(f)return d.pos={x:_,v:0},d.press={x:d.pressed?1:0,v:0},!1;let re=d.dragPos===null&&Math.abs(d.pos.x-_)>.08,te=d.dragPos!==null?pn(d.pos,_,40,1,D):pn(d.pos,_,15,1-Ti,D),xe=pn(d.press,d.pressed||re?1:d.hover?.32:0,Ln.omega,Ln.zeta,D);return te||xe}let M=e.checked?1:0;if(f)return d.fill={x:M,v:0},d.press={x:d.pressed?1:0,v:0},!1;let F=pn(d.fill,M,18,1,D),G=pn(d.press,d.pressed?1:d.hover?.32:0,Ln.omega,Ln.zeta,D);return F||G},draw(D,f,M){let F=Rs(e,"hsl(var(--accent))",M.accent);if(s.style.setProperty("--glass-surface",Ci(Rs(e,"hsl(var(--bg))",M.surface),M.surface)),n){$o(D,{x:r.x*U,y:(r.top+$t.h/2)*U,length:$t.w*U,height:$t.h*U,fillEnd:(r.x+$t.w)*U,track:M.track,accent:F,fillOpacity:sn(d.pos.x)});let Le=Pn.h*vr/120,Ee={...gr(Dt,Le),refraction:Li,cornerRadius:999};return{...fo(d.press.x,Pn,{w:Pn.w*vr,h:Pn.h*vr},1,Ee),x:r.x+Ts+Pn.w/2+d.pos.x*w,y:r.top+$t.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}let G=Rt*U,_=r.x*U,re=r.top*U,te=e.closest('[data-shape="circle"]')?Rt/2:30,xe=te/Rt*G;mo(D,_,re,G,G,xe),D.fillStyle=M.well,D.fill();let ee=sn(d.fill.x);if(ee>0){if(D.save(),D.globalAlpha=ee,mo(D,_,re,G,G,xe),D.fillStyle=F,D.fill(),ee>.02){let Le=_+G/2,Ee=re+G/2,ae=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([ke,Te])=>[Le+ke*G,Ee+Te*G]),ve=Math.hypot(ae[1][0]-ae[0][0],ae[1][1]-ae[0][1]),ye=Math.hypot(ae[2][0]-ae[1][0],ae[2][1]-ae[1][1]);D.strokeStyle="#ffffff",D.lineWidth=G*.13,D.lineCap="round",D.lineJoin="round",D.setLineDash([ve+ye,ve+ye]),D.lineDashOffset=(ve+ye)*(1-ee),D.beginPath(),D.moveTo(ae[0][0],ae[0][1]),D.lineTo(ae[1][0],ae[1][1]),D.lineTo(ae[2][0],ae[2][1]),D.stroke()}D.restore()}let K=gr(Dt,Rt*_n*_o/120),we={...K,restRefraction:K.refraction*ki,cornerRadius:te*_n*_o},Ce=fo(d.press.x,{w:Rt*_n,h:Rt*_n},{w:Rt*_n*_o,h:Rt*_n*_o},0,we);return Ce.radius=te*(Ce.hy/(Rt/2)),{...Ce,x:r.x+Rt/2,y:r.top+Rt/2,stretchX:1,stretchY:1,shiftX:0}}}})).then(W=>{if(h){W.dispose();return}c=W,e.setAttribute("data-gc",n?"switch":"check")}).catch(()=>se())}var yr=()=>{for(let[e]of Xn)e.isConnected||Xn.get(e)?.dispose();bo&&document.querySelectorAll(Ei).forEach(e=>{e.closest('[data-ui="liquid"]')&&Ai(e)})};function ks(e){if(typeof document>"u")return;let t=e&&!!document.createElement("canvas").getContext("webgl2");if(t===bo){bo&&yr();return}bo=t,bo?(Uo=new MutationObserver(()=>yr()),Uo.observe(document.body,{childList:!0,subtree:!0}),yr()):(Uo?.disconnect(),Uo=null,[...Xn.values()].forEach(n=>n.dispose()))}var xo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34}},Cs=1.08,As=1.04,Ps=6,ot={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},wo=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function Mr(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var Pi=".btn",Qt=new Map,qo=!1,qn=0,Xo=0,Fi=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Bs=e=>{let t=Qt.get(e);return t||Qt.set(e,t={el:e,press:{x:0,v:0},gx:{x:0,v:0},gy:{x:0,v:0},scale:{x:1,v:0},px:{x:0,v:0},py:{x:0,v:0},hover:!1,lean:{x:0,y:0},down:!1,by:null,dx:0,dy:0,own:null,moved:"",scaled:"",turned:""}),t},Vo=e=>e instanceof Element?e.closest(Pi):null,Os=e=>e.matches(':disabled, [data-disabled], [aria-disabled="true"]'),Er=e=>{let t=e.el.getBoundingClientRect();return{x:t.left+t.width/2-e.px.x,y:t.top+t.height/2-e.py.x}};function Bi(e,t){let n=e.el,s=Math.max(n.offsetWidth,1),a=Math.max(n.offsetHeight,1),r=Math.max(s,a),u=1+2*Ps/s,d=e.down||!!e.by,b=d?Math.min(Cs,u):e.hover?Math.min(1+(As-1)*.5,u):1,c=rn(e.press,d?1:0,xo.press,t);c=rn(e.gx,e.hover?1:0,xo.hoverX,t)||c,c=rn(e.gy,e.hover?1:0,xo.hoverY,t)||c,c=rn(e.scale,b,xo.press,t)||c;let h=r<=ot.smallUntil,w=e.hover&&!e.down?e.lean.x*.25:0,v=e.hover&&!e.down?e.lean.y*.25:0;if(e.by){let f=e.by,M=Er(e),F=h?f.nx-f.x-(M.x-f.cx):f.nx-wo(f.nx,M.x-s/2,M.x+s/2),G=h?f.ny-f.y-(M.y-f.cy):f.ny-wo(f.ny,M.y-a/2,M.y+a/2),_=h?ot.smallReach+ot.smallReachPerPx*r:Math.min(ot.reachMax,ot.reach+ot.reachPerPx*r);w=Mr(F,_,ot.resistance),v=Mr(G,_,ot.resistance),t>0&&(e.dx+=((M.x-f.lx)/t-e.dx)*Math.min(1,t*ot.driftIn),e.dy+=((M.y-f.ly)/t-e.dy)*Math.min(1,t*ot.driftIn)),f.lx=M.x,f.ly=M.y,c=!0}else e.dx=Math.abs(e.dx)<1?0:e.dx*Math.exp(-t*ot.driftOut),e.dy=Math.abs(e.dy)<1?0:e.dy*Math.exp(-t*ot.driftOut);let g=e.by?{omega:2*Math.PI/(ot.follow+ot.followPerPx*e.by.size),zeta:1}:{omega:2*Math.PI/ot.release,zeta:1-ot.releaseBounce};c=rn(e.px,w,g,t)||c,c=rn(e.py,v,g,t)||c;let R=h?ot.smallStretchMax:ot.stretchMax,z=Math.hypot(e.px.x,e.py.x),A=Math.hypot(e.px.v,e.py.v),P=Math.hypot(e.dx,e.dy),E=Math.min(R,ot.stretch*z/r+ot.stretchPerSpeed*A+ot.stretchPerDrift*P),q=z>.2?Math.atan2(e.py.x,e.px.x):A>1?Math.atan2(e.py.v,e.px.v):P>1?Math.atan2(e.dy,e.dx):0,ce=1+E,T=1/Math.sqrt(1+E),W=Math.abs(e.px.x)>.01||Math.abs(e.py.x)>.01?e.own?`calc(${e.own[0]} + ${e.px.x.toFixed(3)}px) calc(${e.own[1]??"0px"} + ${e.py.x.toFixed(3)}px)`:`${e.px.x.toFixed(3)}px ${e.py.x.toFixed(3)}px`:"",U=e.scale.x,$=Math.abs(U-1)<1e-4?"":U.toFixed(4),D=E<1e-4?"":`rotate(${q.toFixed(4)}rad) scale(${ce.toFixed(5)}, ${T.toFixed(5)}) rotate(${(-q).toFixed(4)}rad)`;return D!==e.turned&&(n.style.transform=e.turned=D),W!==e.moved&&(n.style.translate=e.moved=W),$!==e.scaled&&(n.style.scale=e.scaled=$),c||!!e.by||e.dx!==0||e.dy!==0}function Ds(e){qn=0;let t=Math.min(.05,Xo?(e-Xo)/1e3:1/60);Xo=e;let n=!1;for(let[s,a]of Qt){if(!s.isConnected){Qt.delete(s);continue}Bi(a,t)?n=!0:!a.hover&&!a.down&&Qt.delete(s)}n&&qo?qn=requestAnimationFrame(Ds):Xo=0}var Vn=()=>{!qn&&qo&&(qn=requestAnimationFrame(Ds))},Oi=e=>{if(e.pointerType==="touch")return;let t=Vo(e.target);if(t&&!Os(t)){let n=Bs(t);n.hover||(n.hover=!0,Vn())}},Di=e=>{let t=Vo(e.target);if(t&&Qt.has(t)&&!t.contains(e.relatedTarget)){{let n=Qt.get(t);n.hover=!1,n.lean.x=n.lean.y=0}Vn()}},Hi=e=>{if(e.button!==0||Fi())return;let t=Vo(e.target);if(!t||Os(t))return;let n=Bs(t);if(n.down=!0,!n.moved){let a=getComputedStyle(t).translate;n.own=!a||a==="none"?null:a.split(" ")}let s=Er(n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nx:e.clientX,ny:e.clientY,cx:s.x,cy:s.y,lx:s.x,ly:s.y,size:Math.max(t.offsetWidth,t.offsetHeight)},n.dx=n.dy=0,Vn()},Ni=e=>{for(let t of Qt.values())if(t.by?.id===e.pointerId)t.by.nx=e.clientX,t.by.ny=e.clientY,Vn();else if(t.hover&&!t.down&&e.pointerType!=="touch"){let n=Er(t),s=t.el.offsetWidth||1,a=t.el.offsetHeight||1,r=Math.min(7,Math.max(s,a)*.1+2);t.lean.x=wo((e.clientX-n.x)/(s/2)*r,-r,r),t.lean.y=wo((e.clientY-n.y)/(a/2)*r,-r,r),Vn()}},Fs=e=>{for(let t of Qt.values())(t.by?.id===e.pointerId||t.down&&!t.by)&&(t.by=null,t.down=!1,Vn())},Gi=e=>{Vo(e.target)&&e.preventDefault()};function Hs(e){if(typeof window>"u"||e===qo)return;qo=e;let t=e?"addEventListener":"removeEventListener";if(document[t]("dragstart",Gi,!0),document[t]("pointerover",Oi,!0),document[t]("pointerout",Di,!0),window[t]("pointerdown",Hi,{capture:!0,passive:!0}),window[t]("pointermove",Ni,{capture:!0,passive:!0}),window[t]("pointerup",Fs,!0),window[t]("pointercancel",Fs,!0),!e){cancelAnimationFrame(qn),qn=0;for(let n of Qt.values())n.el.style.translate="",n.el.style.scale="",n.el.style.transform="";Qt.clear()}}var Ii=["TopLeft","TopRight","BottomRight","BottomLeft"];function zi(e,t,n){let s=e.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===e.borderTopRightRadius&&s===e.borderBottomRightRadius&&s===e.borderBottomLeftRadius?Math.min(parseFloat(s)||0,t/2,n/2):Ii.map(a=>{let[r="0",u=r]=e[`border${a}Radius`].split(" ");return{x:Math.max(0,Fn(r,t)),y:Math.max(0,Fn(u,n))}})}var Xs=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),$i=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(n=>({x:Math.max(0,n.x-t),y:Math.max(0,n.y-t)})),vo=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function bn(e,t){let n=[],s=0,a=0;for(let r=0;r<e.length;r++){let u=e[r];u==="("?s++:u===")"?s--:u===t&&s===0&&(n.push(e.slice(a,r)),a=r+1)}return n.push(e.slice(a)),n.map(r=>r.trim()).filter(Boolean)}var Fn=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Yn(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Fn(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Rr(e,t,n){let[s,a,r,u]=bn(e," ");return u?[s==="right"?t-Yn(a,t):Yn(a,t),r==="bottom"?n-Yn(u,n):Yn(u,n)]:((s==="top"||s==="bottom"||a==="left"||a==="right")&&([s,a]=[a,s]),[Yn(s,t),Yn(a,n)])}var Ns=new WeakMap;function jn(e,t=""){let n=Ns.get(e);if(n&&n.key===t)return n.ok;let s=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let r=a.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(e,0,0,1,1),r.getImageData(0,0,1,1),s=!0)}catch{}return Ns.set(e,{key:t,ok:s}),s}var Sr=new WeakMap;function kr(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Sr.get(e);if(!n){let s=n=new Set;Sr.set(e,s),e.addEventListener("load",()=>{Sr.delete(e),s.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Wi=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Yo=new Map;function qs(e){let t=Yo.get(e);return t||(Yo.size>200&&Yo.clear(),t=new Image,Wi(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Yo.set(e,t)),t}function Gs(e,t,n,s,a,r,u){let d=u.objectFit,b=a.w,c=a.h;if(d!=="fill"){let g=Math.min(a.w/n,a.h/s),R=d==="cover"?Math.max(a.w/n,a.h/s):d==="none"?1:d==="scale-down"?Math.min(1,g):g;b=n*R,c=s*R}let[h,w]=Rr(u.objectPosition,a.w-b,a.h-c),v=Xs(r)||b>a.w+.5||c>a.h+.5;v&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,r),e.clip()),e.drawImage(t,a.x+h,a.y+w,b,c),v&&e.restore()}var Is=new WeakMap,zs=!1;function Ui(e,t,n,s,a,r){if(zs)return;let u=`${n}|${r}|${Math.round(s.w)}x${Math.round(s.h)}`,d=Is.get(t);if(!d||d.key!==u){let b=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],h=[b,...b.querySelectorAll("*")];c.forEach((v,g)=>{let R=getComputedStyle(v),z=h[g];z.removeAttribute("class"),z.style.fill=R.fill,z.style.stroke=R.stroke,z.style.animation="none"}),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),b.setAttribute("width",String(s.w)),b.setAttribute("height",String(s.h)),b.style.color=n;let w=new Image;w.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(b))}`,d={key:u,image:w},Is.set(t,d)}kr(d.image,a)&&(jn(d.image)?e.drawImage(d.image,s.x,s.y,s.w,s.h):zs=!0)}function $s(e,t){let n=[];for(let s of e){let a=bn(s," "),r=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)r.unshift(a.pop());if(!a.length)continue;let u=a.join(" ").replace(/currentcolor/gi,t);r.length||n.push({color:u,at:null,px:!1});for(let d of r)n.push({color:u,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function Vs(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!s)return null;let a=!!s[1],r=bn(s[3],","),u=r[0]??"",d=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),b=d===""&&u!=="";if(s[2]==="linear"){let R=Math.PI,z="",A=b;if(/^to\s/.test(d)){let E=/top/.test(d)?"t":/bottom/.test(d)?"b":"",q=/left/.test(d)?"l":/right/.test(d)?"r":"";E&&q?z=E+q:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[E||q]??Math.PI,A=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let E=parseFloat(d);R=d.endsWith("turn")?E*Math.PI*2:d.endsWith("grad")?E*Math.PI/200:d.endsWith("rad")?E:E*Math.PI/180,A=!0}let P=$s(A?r.slice(1):r,t);return P&&{kind:"linear",repeating:a,stops:P,angle:R,corner:z}}let c=b||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[h="",w="center"]=c?d.split(/\s*\bat\s+/):[],v=h.match(/-?[\d.]+(px|%)/g)??[],g=$s(c?r.slice(1):r,t);return g&&{kind:"radial",repeating:a,stops:g,circle:/circle/.test(h)||v.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:v,at:w}}var Ko=new Map;function _i(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,s=Ko.get(n);return s||(Ko.size>300&&Ko.clear(),s=bn(t,",").map(a=>Vs(a,e.color)),Ko.set(n,s)),s}function Ws(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Us(e,t,n,s=1){let a=e.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let h=1;h<a.length;h++){if(a[h]===null){let w=h;for(;a[w]===null;)w++;let v=a[h-1],g=Math.max(a[w],v);for(let R=h;R<w;R++)a[R]=v+(g-v)*(R-h+1)/(w-h+1)}a[h]=Math.max(a[h],a[h-1])}let r=[];e.forEach((h,w)=>{let v=a[w],g=e[w-1],R=e[w+1],z=!vo(h.color),A=z&&!!g&&vo(g.color),P=z&&!!R&&vo(R.color);A&&r.push([v,Ws(g.color)]),P&&r.push([v,Ws(R.color)]),!A&&!P&&r.push([v,h.color])});let u=r[0][0],d=r[r.length-1][0],b=d-u;if(n&&b>1e-4){let h=Math.floor(-u/b),w=Math.ceil((s-u)/b)-h;if(w>200)return null;let v=r;r=[];for(let g=h;g<h+w;g++)for(let[R,z]of v)r.push([R+g*b,z]);u+=h*b,d=u+w*b}let c=Math.max(d-u,.02/Math.max(t,1e-6));return{from:u,to:u+c,stops:r.map(([h,w])=>[Math.min(1,Math.max(0,(h-u)/c)),w])}}function Ys(e,t,n,s){if(t.kind==="linear"){let R=t.angle;if(t.corner){let se=Math.atan2(s,n);R={tr:se,br:Math.PI-se,bl:Math.PI+se,tl:-se}[t.corner]??se}let z=Math.sin(R),A=Math.cos(R),P=Math.abs(n*z)+Math.abs(s*A),E=Us(t.stops,P,t.repeating);if(!E)return;let q=se=>n/2+z*P*(se-.5),ce=se=>s/2-A*P*(se-.5),T=e.createLinearGradient(q(E.from),ce(E.from),q(E.to),ce(E.to));for(let[se,W]of E.stops)T.addColorStop(se,W);e.fillStyle=T,e.fillRect(0,0,n,s);return}let[a,r]=Rr(t.at,n,s),u=[Math.abs(a),Math.abs(n-a)],d=[Math.abs(r),Math.abs(s-r)],b=t.extent.startsWith("closest")?Math.min:Math.max,c=b(...u),h=b(...d);if(t.size.length?(c=Fn(t.size[0],n),h=t.size[1]?Fn(t.size[1],s):c):t.circle?c=h=t.extent.endsWith("corner")?Math.hypot(c,h):b(c,h):t.extent.endsWith("corner")&&(c*=Math.SQRT2,h*=Math.SQRT2),c<.01||h<.01)return;let w=Us(t.stops,c,t.repeating,Math.hypot(Math.max(...u)/c,Math.max(...d)/h));if(!w)return;let v=Math.max(0,c*w.from),g=e.createRadialGradient(0,0,v,0,0,Math.max(c*w.to,v+.001));for(let[R,z]of w.stops)g.addColorStop(R,z);e.save(),e.translate(a,r),e.scale(1,h/c),e.fillStyle=g,e.fillRect(-a,-r*c/h,n,s*c/h),e.restore()}function Xi(e,t,n,s,a){let r=_i(t),u=bn(t.backgroundSize,","),d=bn(t.backgroundPosition,","),b=bn(t.backgroundRepeat,",");for(let c=r.length-1;c>=0;c--){let h=r[c];if(!h)continue;let w=null,v=n.w,g=n.h;if(h.kind==="url"){if(w=qs(h.src),!kr(w,a)||!jn(w))continue;v=w.naturalWidth,g=w.naturalHeight}let R=u[c%u.length]??"auto";if(R==="cover"||R==="contain"){let M=(R==="cover"?Math.max:Math.min)(n.w/v,n.h/g);v*=M,g*=M}else{let[M="auto",F="auto"]=bn(R," "),G=v/g;M!=="auto"&&(v=Fn(M,n.w)),F!=="auto"&&(g=Fn(F,n.h)),w&&M!=="auto"&&F==="auto"&&(g=v/G),w&&M==="auto"&&F!=="auto"&&(v=g*G)}if(!(v>=.5&&g>=.5))continue;let[z,A]=Rr(d[c%d.length]??"0% 0%",n.w-v,n.h-g),P=b[c%b.length]??"repeat",[E,q=E]=P.split(" "),ce=P!=="repeat-y"&&E!=="no-repeat",T=P!=="repeat-x"&&q!=="no-repeat",se=n.x+z,W=n.y+A,U=ce?Math.floor((s.x-se)/v):0,$=ce?Math.floor((s.x+s.w-se-.01)/v):0,D=T?Math.floor((s.y-W)/g):0,f=T?Math.floor((s.y+s.h-W-.01)/g):0;if(!(($-U+1)*(f-D+1)>400))try{for(let M=D;M<=f;M++)for(let F=U;F<=$;F++)e.save(),e.translate(se+F*v,W+M*g),w?e.drawImage(w,0,0,v,g):Ys(e,h,v,g),e.restore()}catch{e.restore()}}}function qi(e,t,n,s,a,r,u,d){let b=t.textContent??"",c=b.replace(/\s+/g," ").trim();if(!c)return;d.selectNodeContents(t);let h=[...d.getClientRects()].filter(q=>q.width>.5);if(!h.some(u))return;let w=n.textTransform;w==="uppercase"?c=c.toLocaleUpperCase(r):w==="lowercase"?c=c.toLocaleLowerCase(r):w==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(q,ce,T)=>ce+T.toUpperCase()));let v=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=v?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let g=e.measureText("Hg\u0130\u015F"),R=g.fontBoundingBoxAscent,z=g.fontBoundingBoxDescent,A=e.measureText(" ").width,P=c.split(" "),E=0;h.forEach((q,ce)=>{let T="";if(ce===h.length-1)T=P.slice(E).join(" ");else for(;E<P.length;){let U=T?`${T} ${P[E]}`:P[E];if(T&&e.measureText(U).width>q.width+1)break;T=U,E++}if(!T||!u(q))return;let se=ce===0&&!v&&/^\s/.test(b)&&q.width-e.measureText(T).width>A*.5?A:0,W=q.top-a+(q.height-(R+z))/2+R;e.fillText(T,q.left-s+se,W)})}var gn;function Vi(e,t,n,s){let a=e.getTransform(),r=a.a,u=a.d,d=Math.max(0,Math.floor(t.x*r+a.e)),b=Math.max(0,Math.floor(t.y*u+a.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*r+a.e))-d,h=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*u+a.f))-b;if(c<1||h<1)return;let w=Math.ceil(s*r*3);gn??=document.createElement("canvas"),gn.width=c+2*w,gn.height=h+2*w;let v=gn.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(e.canvas,d,b,c,h,w,w,c,h),v.drawImage(gn,w,w,1,h,0,w,w,h),v.drawImage(gn,w+c-1,w,1,h,w+c,w,w,h),v.drawImage(gn,0,w,c+2*w,1,0,0,c+2*w,w),v.drawImage(gn,0,w+h-1,c+2*w,1,0,w+h,c+2*w,w),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(d,b,c,h),e.filter=`blur(${s*r}px)`,e.drawImage(gn,d-w,b-w),e.restore())}function Yi(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||bn(n,",").length!==1)return null;let s=e.maskSize||"auto",a=e.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(a))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,h,w,v)=>`${u*Number(h)/100+(w==="-"?-1:1)*Number(v)}px`);if(d.includes("calc("))return null;let b=Vs(d,e.color);return b&&b.kind!=="url"?b:null}var Ki=[],Lr=0;function ji(e,t,n,s){let a=e.getTransform(),r=Math.max(0,Math.floor(t.x*a.a+a.e)),u=Math.max(0,Math.floor(t.y*a.d+a.f)),d=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*a.a+a.e))-r,b=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*a.d+a.f))-u;if(d<1||b<1)return;let c=Ki[Lr]??=[document.createElement("canvas"),document.createElement("canvas")],h=c.map(g=>(g.width=d,g.height=b,g.getContext("2d"))),[w,v]=h;if(!w||!v)return void s();w.drawImage(e.canvas,r,u,d,b,0,0,d,b),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),Lr++;try{s()}finally{Lr--,e.restore()}v.drawImage(e.canvas,r,u,d,b,0,0,d,b);try{for(let[g,R]of[[w,"destination-out"],[v,"destination-in"]])g.globalCompositeOperation=R,g.setTransform(a.a,0,0,a.d,a.e-r+t.x*a.a,a.f-u+t.y*a.d),Ys(g,n,t.w,t.h),g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(r,u,d,b),e.drawImage(c[0],r,u),e.globalCompositeOperation="lighter",e.drawImage(c[1],r,u),e.restore()}function Ji(e,t){let n=e.position!=="static",s=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return s?[s<0?0:3,s]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Qi(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let z=new Path2D;return z.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),z}let s=/^inset\((.*)\)$/s.exec(e);if(!s)return null;let[a,r=""]=s[1].split(/\s+round\s+/),u=(z,A)=>z.endsWith("%")?parseFloat(z)/100*A:parseFloat(z)||0,d=a.trim().split(/\s+/),b=u(d[0],t.h),c=u(d[1]??d[0],t.w),h=u(d[2]??d[0],t.h),w=u(d[3]??d[1]??d[0],t.w),v=Math.max(0,t.w-w-c),g=Math.max(0,t.h-b-h),R=new Path2D;return R.roundRect(t.x+w,t.y+b,v,g,Math.min(r?u(r.trim().split(/\s+/)[0],Math.min(v,g)):0,v/2,g/2)),R}var Zi=["Top","Right","Bottom","Left"],Kn=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],_s=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Tr;function el(e){if(Tr?.of===e)return Tr.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Tr={of:e,is:t},t}function Cr(e,t,n){let{origin:s,region:a,pinnedIn:r,skip:u,onStale:d,cacheKey:b=document.documentElement.className,found:c}=n,h=s.left,w=s.top,v=[],g=E=>!a||E.right>a.left&&E.left<a.right&&E.bottom>a.top&&E.top<a.bottom,R=el(document.documentElement.lang),z=document.createRange(),A=(E,q,ce=!1,T=getComputedStyle(E),se)=>{if(u?.(E)||T.display==="none"||T.visibility==="hidden")return;let W=q*Number(T.opacity);if(W<.01)return;if(!ce&&E!==t&&(T.position==="fixed"||T.position==="sticky")){v.push({element:E,opacity:q}),c?.pinned.push(E);return}let U=()=>{let M=/flex|grid/.test(T.display),F=[];if(T.contentVisibility==="hidden")return;let G=E instanceof HTMLDetailsElement&&!E.open?E.querySelector(":scope > summary"):void 0;for(let _ of E.childNodes){if(G!==void 0&&_!==G)continue;if(!(_ instanceof Element)){F.push({node:_,childStyle:null,layer:1,z:0});continue}let re=getComputedStyle(_),te;if(re.position!=="fixed"&&re.position!=="sticky"&&re.display!=="contents"&&(te=_.getBoundingClientRect(),_s(te)||!g(te)))continue;let[xe,ee]=Ji(re,M);F.push({node:_,childStyle:re,layer:xe,z:ee,rect:te})}F.sort((_,re)=>_.layer-re.layer||_.z-re.z);for(let{node:_,childStyle:re,rect:te}of F)re?A(_,W,!1,re,te):_.nodeType===Node.TEXT_NODE&&(e.globalAlpha=W,qi(e,_,T,h,w,R,g,z))};if(T.display==="contents"){U();return}let $=se??E.getBoundingClientRect();if(_s($)||!g($))return;if(c){if(ce)c.touched=!0;else if(!c.loose){let M=E.style;c.loose=T.animationName!=="none"||T.backgroundImage!=="none"&&T.backgroundAttachment.includes("fixed")||!!M&&!!(M.transform||M.translate||M.rotate||M.scale)}}let D={x:$.left-h,y:$.top-w,w:$.width,h:$.height},f=Qi(T.clipPath,D);f&&(e.save(),e.clip(f));try{let M=Yi(T,D);M?ji(e,D,M,()=>P(E,T,$,D,W,U)):P(E,T,$,D,W,U)}finally{f&&e.restore()}},P=(E,q,ce,T,se,W)=>{let U=zi(q,ce.width,ce.height),$=/blur\(([\d.]+)px\)/.exec(q.backdropFilter);$&&Vi(e,T,U,Number($[1])),e.globalAlpha=se;let D=q.backgroundClip!=="text";if(D&&vo(q.backgroundColor)&&(e.beginPath(),e.roundRect(T.x,T.y,T.w,T.h,U),e.fillStyle=q.backgroundColor,e.fill()),D&&q.backgroundImage!=="none"){let M={...T};a&&(M.x=Math.max(T.x,a.left-h),M.y=Math.max(T.y,a.top-w),M.w=Math.min(T.x+T.w,a.right-h)-M.x,M.h=Math.min(T.y+T.h,a.bottom-w)-M.y);let F=q.backgroundAttachment.includes("fixed")?{x:-h,y:-w,w:innerWidth,h:innerHeight}:T;e.save(),e.beginPath(),e.roundRect(T.x,T.y,T.w,T.h,U),e.clip(),Xi(e,q,F,M,d),e.restore()}if(q.borderWidth!=="0px"){let M=Zi.map(K=>({width:parseFloat(q[`border${K}Width`])||0,line:q[`border${K}Style`],color:q[`border${K}Color`]})),[F,G,_,re]=M.map(K=>K.width),te=M.every(K=>K.width===F&&K.line===M[0].line&&K.color===M[0].color),xe=[[T.x,T.y],[T.x+T.w,T.y],[T.x+T.w,T.y+T.h],[T.x,T.y+T.h]],ee=[[T.x+re,T.y+F],[T.x+T.w-G,T.y+F],[T.x+T.w-G,T.y+T.h-_],[T.x+re,T.y+T.h-_]];M.forEach(({width:K,line:we,color:Ce},Le)=>{if(!(!(K>0)||we==="none"||!vo(Ce)||te&&Le>0)){if(e.save(),e.beginPath(),te)e.roundRect(T.x+K/2,T.y+K/2,T.w-K,T.h-K,$i(U,K/2));else{let[Ee,ae,ve,ye]=[xe[Le],xe[(Le+1)%4],ee[(Le+1)%4],ee[Le]];Xs(U)&&(e.roundRect(T.x,T.y,T.w,T.h,U),e.clip(),e.beginPath());for(let[ct,ut]of[Kn(Ee,ye),Kn(ae,ve),Kn(ve,ae),Kn(ye,Ee)])e.lineTo(ct,ut);e.clip(),e.beginPath();let ke=[(Ee[0]+ye[0])/2,(Ee[1]+ye[1])/2],Te=[(ae[0]+ve[0])/2,(ae[1]+ve[1])/2];e.moveTo(...Kn(ke,Te)),e.lineTo(...Kn(Te,ke))}e.lineWidth=K,e.strokeStyle=Ce,e.setLineDash(we==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}if(E instanceof SVGSVGElement){Ui(e,E,q.color,T,d,b);return}if(E instanceof HTMLCanvasElement){E.width&&E.height&&jn(E)&&e.drawImage(E,T.x,T.y,T.w,T.h);return}if(E instanceof HTMLImageElement){let M=E.currentSrc||E.src;if(!M)return;let F=E.complete&&E.naturalWidth&&jn(E,M)?E:qs(M);kr(F,d)&&jn(F,M)&&Gs(e,F,F.naturalWidth,F.naturalHeight,T,U,q);return}if(E instanceof HTMLVideoElement){E.readyState>=2&&E.videoWidth&&jn(E,E.currentSrc)&&Gs(e,E,E.videoWidth,E.videoHeight,T,U,q);return}let f=E!==t&&q.overflow!=="visible"&&E!==document.body&&E!==document.documentElement;f&&(e.save(),e.beginPath(),e.roundRect(T.x,T.y,T.w,T.h,U),e.clip()),W(),f&&e.restore()};A(t,1);for(let E=0;E<v.length;E++){if(r){let q=v[E].element.getBoundingClientRect();if(!(q.right>r.left&&q.left<r.right&&q.bottom>r.top&&q.top<r.bottom))continue}A(v[E].element,v[E].opacity,!0)}e.globalAlpha=1}function Ks(e,t,n,s,a){Cr(e,t,{...a,origin:n,region:{left:n.left-s,top:n.top-s,right:n.left+n.width+s,bottom:n.top+n.height+s}})}function lt(e,t,{omega:n,zeta:s},a){let r=e.x-t;if(s>.9995){let b=e.v+n*r,c=Math.exp(-n*a);e.x=t+(r+b*a)*c,e.v=(e.v-n*b*a)*c}else{let b=n*Math.sqrt(1-s*s),c=(e.v+s*n*r)/b,h=Math.exp(-s*n*a),w=Math.cos(b*a),v=Math.sin(b*a),g=(r*w+c*v)*h;e.x=t+g,e.v=h*b*(c*w-r*v)-s*n*g}let u=Math.max(1,Math.abs(t)),d=Math.abs(e.x-t)<5e-4*u&&Math.abs(e.v)<.005*u;return d&&(e.x=t,e.v=0),!d}var Bn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Oe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},yo={...Bn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},tl={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Jo={...Bn,stack:3.5,hold:.5},Qs={...yo,stack:Jo.stack,hold:Jo.hold},kt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Mo={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},tt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},an={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function nl(e){return an.on?Math.min(Math.max(an.reach*e,an.reachMin),Math.max(an.reachMin,an.reachMax)):0}var On=new WeakSet,Eo={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},ol="default";var Zs=e=>e??ol,Qo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function js(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var ea={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},be={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},Qe={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},pe=(e,t,n)=>e+(t-e)*n,oe=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ze=(e,t,n)=>{let s=oe((n-e)/(t-e));return s*s*(3-2*s)},Ar=(e,t,n)=>[pe(e[0],t[0],n),pe(e[1],t[1],n),pe(e[2],t[2],n)],ta=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,rl=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e),sl=e=>{let t=/(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(e);if(!t)return 1;let n=parseFloat(t[1]);return t[1].endsWith("%")?n/100:n};function na(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(rl(n)&&sl(n)>=.6)return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var al=120,Js=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],il=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ll=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,cl=`#version 300 es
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
// TurboMusic: 1 = live glass. The page is not drawn from the picture; the glass is see-through there and the real page shows (refraction.live).
uniform float uLive;
// TurboMusic: two canvases that draw one shape between them (see GlassLens.share). uShadowless: 1 = this one leaves out all that lies outside the glass; uHole: the box (device px, from the top left) where this one draws only that.
uniform float uShadowless;
uniform vec4 uHole;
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

  if (uShadowless > 0.5) outsideCol = vec4(0.0);
  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  if (!pre && uHole.z > uHole.x && px.x > uHole.x && px.y > uHole.y && px.x < uHole.z && px.y < uHole.w) {
    outColor = outsideCol * (1.0 - mask);
    return;
  }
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
  // (Live, the control's solid colour thins out into the surface over a longer way, so the two melt
  // together: over the light's short one the control would show as a hard capsule on thin glass.)
  float melt = uLive > 0.5 && uBlobShape.y > 0.0 ? smoothstep(-0.6 * uHalf.y, 2.2 * uHalf.y, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) * uBlobLine.z : own;
  float frostCover = mix(uFrost, uBlobMat.x, melt);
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

  // Live glass: what lies behind is let through instead of drawn (thru: how much of it), so every
  // step below that dims or covers the picture takes the same share of the page itself.
  float live = uLive * step(0.5, uTextured);
  float thru = live;
  glass *= 1.0 - live;
  thru *= dot(topDim, vec3(0.3333)) * (1.0 - frostCover);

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
  float innerDim = dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  glass *= innerDim;
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  float deepDim = dim(1.0 - deepBand * left * inner * 2.0);
  glass *= deepDim;
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  float ringDim = dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);
  glass *= ringDim;
  thru *= innerDim * deepDim * ringDim;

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
  // (Live, thin glass is lit as much as the same glass would be if it were solid, and only its own
  // colour is: judged by its thin, dark self it would be lifted to a flat pink.)
  vec3 judged = live > 0.5 ? mix(uColor, uBlobLook.rgb, own) : glass;
  float glassL = max(dot(judged, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  float lift = pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;
  glass *= lift;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));
  thru *= 1.0 - min(max(white, 0.0), 1.0);

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  float lineHere = smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha;
  glass = mix(glass, lineColor, lineHere);
  thru *= 1.0 - lineHere;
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
  float blobLineHere = smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own;
  glass = mix(glass, live > 0.5 ? mix(uBlobLook.rgb, vec3(1.0), 0.45) : vec3(uBlobLine.w), blobLineHere);
  thru *= 1.0 - blobLineHere;
  // (Premultiplied: live, the colour is what the glass itself adds and the alpha what it holds back.)
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0 - clamp(thru, 0.0, 1.0)), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function ul(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(o,i)=>{let p=t.createShader(o);return p?(t.shaderSource(p,i),t.compileShader(p),p):null},s=n(t.VERTEX_SHADER,il),a=n(t.FRAGMENT_SHADER,cl),r=t.createProgram();if(!s||!a||!r)return null;if(t.attachShader(r,s),t.attachShader(r,a),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){for(let o of[s,a])t.getShaderParameter(o,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(o));return null}t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(r,"a");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},b=o=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,o?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=o=>{let i=t.createTexture();return t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),b(o),o&&t.generateMipmap(t.TEXTURE_2D),i},h=d(),w=(o,i,p,y)=>o.tex&&o.w===i&&o.h===p?(t.bindTexture(t.TEXTURE_2D,o.tex),!1):(o.tex&&t.deleteTexture(o.tex),o.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,o.tex),b(y),t.texStorage2D(t.TEXTURE_2D,y?Math.floor(Math.log2(Math.max(i,p)))+1:1,t.RGBA8,i,p),o.w=i,o.h=p,!0),v=(o,i,p,y)=>{let k=i.width,m=i.height;if(w(o,k,m,p)&&(y=null),y&&h.ctx){let l=Math.min(k,Math.max(h.canvas.width,y.w)),O=Math.min(m,Math.max(h.canvas.height,y.h));(h.canvas.width!==l||h.canvas.height!==O)&&(h.canvas.width=l,h.canvas.height=O),y={x:Math.min(y.x,k-l),y:Math.min(y.y,m-O),w:l,h:O};let N=h.ctx;N.globalCompositeOperation="copy",N.imageSmoothingEnabled=!1,N.drawImage(i,y.x,y.y,y.w,y.h,0,0,y.w,y.h),t.texSubImage2D(t.TEXTURE_2D,0,y.x,m-y.y-y.h,t.RGBA,t.UNSIGNED_BYTE,h.canvas)}else y=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,i);return p&&t.generateMipmap(t.TEXTURE_2D),y??null},g=d(),R=d();if(!g.ctx||!R.ctx)return null;let z=12,A=new Map,P=0,E=(o,i)=>{let p=d();return p.canvas.width=o,p.canvas.height=i,p},q=(o,i,p,y)=>{let k=`${o}x${i}|${p}x${y}`,m=A.get(k);if(!m){if(A.size>=z){let l="",O=1/0;for(let[Z,le]of A)le.used<O&&([l,O]=[Z,le.used]);let N=A.get(l);for(let Z of N?[N.back,N.front]:[])Z&&(Z.canvas.width=Z.canvas.height=0);A.delete(l)}A.set(k,m={back:E(o,i),front:null,used:0})}return p&&!m.front&&(m.front=E(p,y)),m.used=++P,m},ce={most:2},T=(o,i)=>{let p=o.refraction;if(!p||o.blob?.material||oe(p.blurMix??1)<1)return 0;let y=Math.max(0,p.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*i;return y>0?oe(Math.floor(Math.log2(y*.8)-.5),0,ce.most):0},se=new Map,W=d();if(!W.ctx)return null;let U=[],$=new Map,D=.5,f=new Set,M=.25,F=2,G=document.createElement("canvas"),_=G.getContext("2d",{willReadFrequently:!0}),re=o=>{if(!_)return null;let i=Math.max(1,Math.round(o.width*M)),p=Math.max(1,Math.round(o.height*M));return(G.width<i||G.height<p)&&(G.width=Math.max(G.width,i),G.height=Math.max(G.height,p)),_.globalCompositeOperation="copy",_.imageSmoothingQuality="high",_.drawImage(o,0,0,o.width,o.height,0,0,i,p),_.getImageData(0,0,i,p).data},te=(o,i)=>{if(o.length!==i.length)return!0;for(let p=0;p<o.length;p++)if(Math.abs(o[p]-i[p])>F)return!0;return!1},xe,ee=()=>{if(xe!==void 0)return xe;xe=null;let o=n(t.FRAGMENT_SHADER,ll),i=t.createProgram(),p=t.createFramebuffer();return!o||!i||!p||(t.attachShader(i,s),t.attachShader(i,o),t.bindAttribLocation(i,u,"a"),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))?null:(t.useProgram(i),t.uniform1i(t.getUniformLocation(i,"uWas"),4),t.uniform1i(t.getUniformLocation(i,"uNext"),5),t.useProgram(r),xe={program:i,at:t.getUniformLocation(i,"uMix"),fbo:p,sure:!1})},K=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},we=(o,i,p,y)=>{let k=ee();if(!k)return K(o);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,o.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,o.next.tex),t.activeTexture(t.TEXTURE2),w(o.pic,o.w,o.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,k.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.pic.tex,0),!k.sure&&(k.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),xe=null,K(o);t.viewport(0,0,o.w,o.h),t.useProgram(k.program),t.uniform4f(k.at,o.dx,o.dy,i,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(r),t.viewport(0,0,p,y),t.generateMipmap(t.TEXTURE_2D)},Ce=400,Le=2e3,Ee=!1,ae=!1,ve={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.activeTexture(t.TEXTURE0);let ye=120,ke={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(r,"uBack"),0),t.uniform1i(t.getUniformLocation(r,"uFront"),1),t.uniform1i(t.getUniformLocation(r,"uAround"),2);let Te={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(r,"uFrostPic"),3);let ct=t.getUniformLocation(r,"uFrostPass"),ut=0,Ae={tex:null,fbo:null,w:0,h:0,broken:!1},Ct=(o,i)=>{if(Ae.broken)return!1;if(Ae.tex&&Ae.w>=o&&Ae.h>=i)return!0;let p=Math.max(Ae.w,o),y=Math.max(Ae.h,i);return Ae.tex&&t.deleteTexture(Ae.tex),Ae.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Ae.tex),b(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,p,y),Ae.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,Ae.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ae.tex,0),Ae.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),Ae.w=p,Ae.h=y,!Ae.broken},Ke=new Map,Zt=o=>(Ke.has(o)||Ke.set(o,t.getUniformLocation(r,o)),Ke.get(o)??null),Xe=[],gt=[],Yt=[],H=(o,i,p,y,k)=>{gt.push(o),Yt.push(p===void 0?1:y===void 0?2:k===void 0?3:4),Xe.push(i,p??0,y??0,k??0)},wn=new Map,vt=()=>{for(let o=0;o<gt.length;o++){let i=o*4,p=Xe[i],y=Xe[i+1],k=Xe[i+2],m=Xe[i+3],l=wn.get(gt[o]);if(l&&l[0]===p&&l[1]===y&&l[2]===k&&l[3]===m)continue;l?[l[0],l[1],l[2],l[3]]=[p,y,k,m]:wn.set(gt[o],l=[p,y,k,m]);let O=Zt(gt[o]);Yt[o]===1?t.uniform1f(O,p):Yt[o]===2?t.uniform2f(O,p,y):Yt[o]===3?t.uniform3f(O,p,y,k):t.uniform4f(O,p,y,k,m)}},Ft=new WeakMap,Ze=new Set,ht=window.matchMedia("(prefers-reduced-motion: reduce)"),yt=!1,Ht=document.createElement("canvas");Ht.width=Ht.height=1;let Wt=Ht.getContext("2d",{willReadFrequently:!0}),en=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ut=new Map,_t=o=>{if(!Wt)return[1,1,1,1];let i=en.test(o)&&!/currentcolor/i.test(o),p=i?Ut.get(o):void 0;if(p)return[p[0],p[1],p[2],p[3]];let y=document.createElement("span");y.style.color=o,document.body.appendChild(y);let k=getComputedStyle(y).color;y.remove(),Wt.clearRect(0,0,1,1),Wt.fillStyle=k,Wt.fillRect(0,0,1,1);let[m,l,O,N]=Wt.getImageData(0,0,1,1).data;return i&&(Ut.size>400&&Ut.clear(),Ut.set(o,[m/255,l/255,O/255,N/255])),[m/255,l/255,O/255,N/255]},Pe={x:0,y:0,active:!1,moved:!1,mix:0},Ge={x:0,y:0,over:null,id:-1},Ue=new Map,qe=!1,et=o=>o.canvas.parentElement,Rn=o=>!!o.blob&&Math.abs(Ge.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(Ge.y-(o.sy+o.blob.y))<=o.blob.hy,tn=(o,i)=>{if((Math.abs(Ge.x-i.sx)>i.hx||Math.abs(Ge.y-i.sy)>i.hy)&&!Rn(i))return!1;if(i.free)return!0;let p=et(o);return!!p&&Ge.over instanceof Node&&p.contains(Ge.over)&&!p.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ao=o=>{let i=et(o);for(let[p,y]of Ue){let k=et(p);if(p!==o&&!y.free&&p.visible&&i&&k&&k!==i&&i.contains(k)&&tn(p,y))return!1}return!0},vn=(o,i,p)=>{let y=Ue.get(o);if(!y)return!1;let k=y.press||y.key,m=kt.on&&k?kt.press:0;if(p){let l=y.glow.x!==m;return y.glow.x=m,y.glow.v=0,l}return lt(y.glow,m,k?{omega:2*Math.PI/Math.max(kt.rise,.01),zeta:oe(1-kt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(kt.fade,.01),zeta:1},i)},kn=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Nt=new Map,yn=(o,i=!1)=>{if(i)return{...yn(o),...tl};if(o<=0)return Bn;if(o>=1)return yo;let p={...Bn};for(let y of Object.keys(p))p[y]=pe(Bn[y],yo[y],o);return p},Mt=(o,i,p,y,k,m=!1,l=!1)=>{let O=et(o);if(!O)return null;let N=Nt.get(o);N||Nt.set(o,N={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Z=O.getBoundingClientRect();N.glow.x<.08&&(N.spread.x=N.spread.v=0),N.x=i===void 0?0:oe(i-(Z.left+Z.width/2),-Z.width/2,Z.width/2),N.y=p===void 0?0:oe(p-(Z.top+Z.height/2),-Z.height/2,Z.height/2),N.choice=!!y,N.halo=m,N.brief=l,N.height=(y??k??O).offsetHeight,N.small=y?0:1-ze(2,2.4,(k??O).offsetWidth/Math.max(N.height,1));let le=yn(N.small,N.brief);return N.level=Math.min(Math.max(N.glow.x,0)+(y?le.select:1),le.stack),N.hold=le.hold,S(),N},Po=(o,i,p)=>{let y=Nt.get(o);if(!y)return!1;if(p){let Z=y.glow.x!==0;return y.glow.x=y.glow.v=y.spread.x=y.spread.v=y.hold=0,Z}let k=y.by!==-1||y.key||y.hold>0,m=y.hold>0;y.hold=Math.max(0,y.hold-i);let l=yn(y.small,y.brief),O=lt(y.glow,k?y.level:0,{omega:k?l.riseSpeed:l.fadeSpeed,zeta:1},i),N=lt(y.spread,k||y.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},i);return m||O||N&&y.glow.x>.004},Ve=o=>{let i=Nt.get(o);if(!i||i.glow.x<=.004)return;let p=yn(i.small,i.brief),y=Math.max(.5,o.grow??1),k=oe(i.spread.x),m=i.choice?p.selectReach+p.selectSpread*k:p.reach+p.spread*k;return{x:i.x/y,y:i.y/y,r:i.height*m,amount:Math.max(0,i.glow.x)*p.amount,blob:1,halo:i.halo?{around:"body",amount:p.halo}:void 0}},Et=new Map,Fo=o=>{let i=Et.get(o);return i||Et.set(o,i={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),i},Hn=(o,i)=>{let p=o.getBoundingClientRect();return{x:p.left+p.width/2-i.x.x,y:p.top+p.height/2-i.y.x}},Bo=(o,i)=>{i.by=null,o.held=!1},to=(o,i,p)=>{let y=Et.get(o);if(!y&&o.grow===void 0)return!1;let k=et(o);if(!k)return!1;let m=y??Fo(o);m.by&&(o.pull!==!0||!tt.on)&&Bo(o,m);let l=1,O=1,N=!1;if(p)m.x.x=m.x.v=m.y.x=m.y.v=m.driftX=m.driftY=0;else if(m.by||m.x.x!==0||m.y.x!==0||m.x.v!==0||m.y.v!==0||m.driftX!==0||m.driftY!==0){let _e=Math.max(k.offsetWidth,1),Ie=Math.max(k.offsetHeight,1),st=Math.max(_e,Ie),at=st<=tt.smallUntil,dt=0,Ye=0,Me=m.by;if(Me){let Lt=Hn(k,m),dn=at?Me.nowX-Me.x-(Lt.x-Me.cx):Me.nowX-oe(Me.nowX,Lt.x-_e/2,Lt.x+_e/2),In=at?Me.nowY-Me.y-(Lt.y-Me.cy):Me.nowY-oe(Me.nowY,Lt.y-Ie/2,Lt.y+Ie/2),io=at?tt.smallReach+tt.smallReachPerPx*st:Math.min(tt.reachMax,tt.reach+tt.reachPerPx*st);dt=js(dn,io,tt.resistance),Ye=js(In,io,tt.resistance),i>0&&(m.driftX+=((Lt.x-Me.lastX)/i-m.driftX)*Math.min(1,i*tt.driftIn),m.driftY+=((Lt.y-Me.lastY)/i-m.driftY)*Math.min(1,i*tt.driftIn)),Me.lastX=Lt.x,Me.lastY=Lt.y}else m.driftX=Math.abs(m.driftX)<1?0:m.driftX*Math.exp(-i*tt.driftOut),m.driftY=Math.abs(m.driftY)<1?0:m.driftY*Math.exp(-i*tt.driftOut);let It=Me?{omega:2*Math.PI/(tt.follow+tt.followPerPx*Me.size),zeta:1}:{omega:2*Math.PI/tt.release,zeta:1-tt.releaseBounce},Cn=lt(m.x,dt,It,i),so=lt(m.y,Ye,It,i),Gn=at?tt.smallStretchMax:tt.stretchMax,ao=(Lt,dn,In)=>Math.min(Gn,tt.stretch*Math.abs(Lt.x)/dn+tt.stretchPerSpeed*Math.abs(Lt.v)+tt.stretchPerDrift*Math.abs(In)),At=ao(m.x,_e,m.driftX),un=ao(m.y,Ie,m.driftY);l=(1+At)/Math.sqrt(1+un),O=(1+un)/Math.sqrt(1+At),N=!!Me||Cn||so||m.driftX!==0||m.driftY!==0}let Z=Math.abs(m.x.x)>.01||Math.abs(m.y.x)>.01,le=`${m.x.x.toFixed(3)}px`,de=`${m.y.x.toFixed(3)}px`,L=Z?m.own?`calc(${m.own[0]} + ${le}) calc(${m.own[1]??"0px"} + ${de})`:`${le} ${de}`:"",ne=o.grow??1,me=Math.abs(l-1)<1e-4&&Math.abs(O-1)<1e-4,Q=me?ne===1?"":ne.toFixed(4):`${(ne*l).toFixed(5)} ${(ne*O).toFixed(5)}`;(L!==m.moved||Q!==m.scaled)&&(N=!0),L!==m.moved&&(k.style.translate=m.moved=L),Q!==m.scaled&&(k.style.scale=m.scaled=Q);let He=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return He.x=Z?m.x.x:0,He.y=Z?m.y.x:0,He.sx=me?1:l,He.sy=me?1:O,N},Oo=o=>{let i=Pe.x-o.screenX,p=Pe.y-o.screenY,y=Math.hypot(i,p),k=o.cursorLight?Pe.mix:0;return{aim:k>0&&y>.5?Math.round(Math.atan2(p,i)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:k}},no=(o,i)=>{let p=kt.on&&i.pointerLight!==!1?oe(o.glow.x):0;if(p<=0)return null;let y=.2126*i.surface[0]+.7152*i.surface[1]+.0722*i.surface[2],k=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(i.hx,i.hy),m=oe(kt.size*2*k,kt.sizeMin,Math.max(kt.sizeMin,kt.sizeMax));return[o.x,o.y,m,p*oe(pe(kt.strengthDark,kt.strength,ze(.25,.6,y)))]},Mn=4,oo=Array.from({length:Mn},(o,i)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(p=>`${p}[${i}]`)),or=Array.from({length:Mn},(o,i)=>`uNearPair[${i}]`),nn=oo[0].length*4+2,Nn=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*oe((1-o.refraction.frost)/.4):0,Do=o=>{let i=o.reflection?oe(o.reflection.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)):0;return{deep:Math.max(.01,Oe.depth)*Math.max(1,Math.min(o.hx,o.hy,i||1/0)),reach:Nn(o)>0&&o.reflection?i:0,soft:Math.max(0,Oe.soft)*i}},Bt=new Map,ro=new Set,cn=!1,Ur=(o,i)=>{let p=et(o);if(!p||!i||i.width<2||i.height<2)return null;let y=i.scale&&i.scale>0?i.scale:1,k=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)),m=i.refraction?(i.band??0)*i.unit:0;return{v:o,m:i,host:p,g:y,sx:i.screenX,sy:i.screenY,x:i.screenX+i.bodyX*y,y:i.screenY,hx:Math.max(i.hx,.5*i.unit)*y,hy:Math.max(i.hy,.5*i.unit)*y,r:k*y,fr:Math.min(Math.max(k,m),Math.max(0,Math.min(i.hx,i.hy)-.5))*y,rest:al*i.unit*y,du:i.unit*y}},rr=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,x=(o,i,p,y,k)=>{let m=1/o.du,l=i.m,O=l.refraction,N=l.border?Math.max(0,l.borderWidth??1):0,Z=l.border??l.color;k.push((i.x-o.sx)*m,(i.y-o.sy)*m,i.hx*m,i.hy*m),k.push(i.r*m,i.fr*m,Math.max(p*m,.001),Math.max(l.bevel,2)*i.du*m),k.push(l.color[0],l.color[1],l.color[2],O?oe(O.frost):0),k.push(Z[0],Z[1],Z[2],N>0?oe(l.borderAlpha??1):0),k.push((O?.refract??0)*i.du*m,O?1:0,N*i.g*m,Oo(l).aim),k.push(l.shadow*l.strength,l.shadowSoftness*i.du*m,l.shadowOffset*i.du*m,i.du*m);let le=Do(l),de=Nn(o.m);k.push(le.deep*i.g*m,le.reach*i.g*m,le.soft*i.g*m,de>0?Nn(l)/de:0);let L=l.glow??Ve(i.v);L?k.push((i.sx+L.x*i.g-o.sx)*m,(i.sy+L.y*i.g-o.sy)*m,L.r*i.g*m,Math.max(0,L.amount)):k.push(0,0,1,0);let ne=Ue.get(i.v),me=ne?no(ne,l):null;me?k.push((i.sx+me[0]*i.g-o.sx)*m,(i.sy+me[1]*i.g-o.sy)*m,me[2]*i.g*m,me[3]):k.push(0,0,1,0);let[Q,He]=[rr(o.host),rr(i.host)];k.push((Q!==He?He>Q:o.host.compareDocumentPosition(i.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,y)},C=o=>{let i=[],p=new Set;for(let l of Ze){if(l.button!==!0||!l.visible)continue;p.add(l);let O=o.get(l);O===void 0&&o.set(l,O=l.lens(!1));let N=Ur(l,O);N&&i.push(N)}ro=p;let y=new Set,k=new Set,m=new Set;for(let l of i){let O=[];for(let L of i){if(L===l||l.host.contains(L.host)||L.host.contains(l.host))continue;let ne=nl(Math.min(l.rest,L.rest));if(ne<=0)continue;let me=Math.max(Math.abs(L.x-l.x)-l.hx-L.hx,Math.abs(L.y-l.y)-l.hy-L.hy),Q=ne*(1-ze(.5,1,me/ne));Q>.05&&O.push({b:L,gap:me,k:Q,join:(1-ze(ne/4,ne/2,me))*oe(an.light)})}O.sort((L,ne)=>L.gap-ne.gap);let N=[],Z=[];for(let{b:L,k:ne,join:me}of O.slice(0,Mn))x(l,L,ne,me,N),Z.push(L.host);let le=Bt.get(l.v);((le?.length??0)!==N.length||N.some((L,ne)=>L!==le[ne]))&&y.add(l.v),N.length?(Bt.set(l.v,N),m.add(l.v)):Bt.delete(l.v);let de=l.v.near??[];(de.length!==Z.length||Z.some(L=>!de.includes(L)))&&(l.v.near=Z.length?Z:void 0,k.add(l.v))}for(let l of[...Bt.keys()])m.has(l)||(Bt.delete(l),y.add(l));return{changed:y,regrouped:k}},B={grain:32,most:.85},V=(o,i,p,y,k,m)=>{let l=i.refraction;if(!l?.part||m||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||i.blob||i.droplet&&i.droplet.r>0||i.droplets?.length||o.button===!0&&an.on&&Bt.get(o)?.length)return null;let O=i.unit,N=l.magnify>=0?1:1/(1+l.magnify),Z=Math.max(i.hx,O/2)+2,le=Math.max(i.hy,O/2)+2,de=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*O,L=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(O*p/2.27,.001)),ne=2**(Math.ceil(Math.max(L,0))+2)+4,me=(st,at,dt)=>{let Ye=Math.max(0,Math.floor(oe(st*p,0,dt)-ne)),Me=Math.min(dt,Math.ceil(oe(at*p,0,dt)+ne)),It=Math.min(dt,Math.ceil((Me-Ye)/B.grain)*B.grain);return[Math.max(0,Math.min(Ye,dt-It)),It]},[Q,He]=me(i.cx+Math.min(0,N*(i.bodyX-Z))-de,i.cx+Math.max(0,N*(i.bodyX+Z))+de,y),[_e,Ie]=me(i.cy-N*le-de,i.cy+N*le+de,k);return He*Ie<B.most*y*k?{x:Q,y:_e,w:He,h:Ie}:null},X=(o,i)=>!o||!!i&&o.x<=i.x&&o.y<=i.y&&o.x+o.w>=i.x+i.w&&o.y+o.h>=i.y+i.h,ue={pad:3,most:.85},j=(o,i,p,y,k,m)=>{if(k||m||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,O=Math.max(o.hx/l,.5),N=Math.max(o.hy/l,.5),Z=O,le=N,de=N;if(o.shadow*o.strength>0){let st=o.shadowSoftness,at=o.shadowOffset;if(!(st>0)||!Number.isFinite(at))return null;Z=O+1.5*st,le=N+Math.max(0,st-at,1.5*st-1.6*at),de=N+Math.max(0,st+at,1.5*st+1.6*at)}let L=l*i,ne=(o.cx+o.bodyX)/l,me=o.cy/l,Q=Math.max(0,Math.floor((ne-Z)*L)-ue.pad),He=Math.min(p,Math.ceil((ne+Z)*L)+ue.pad),_e=Math.max(0,Math.floor((me-le)*L)-ue.pad),Ie=Math.min(y,Math.ceil((me+de)*L)+ue.pad);return He>Q&&Ie>_e&&(He-Q)*(Ie-_e)<ue.most*p*y?{x:Q,y:_e,w:He-Q,h:Ie-_e}:null},Re=(o,i,p,y,k=!1,m=!1)=>{let l=y!==void 0?y:o.lens(i),O=Ft.get(o);if(O||Ft.set(o,O={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),O.sent.length=0;return}let N=`${l.left}|${l.top}|${l.width}|${l.height}`;if(N!==O.box){O.box=N;let I=o.canvas.style;I.left=`${l.left}px`,I.top=`${l.top}px`,I.width=`${l.width}px`,I.height=`${l.height}px`}let Z=Math.min(window.devicePixelRatio||1,2),le=Math.max(2,Math.round(l.width*Z)),de=Math.max(2,Math.round(l.height*Z));(o.canvas.width!==le||o.canvas.height!==de)&&(o.canvas.width=le,o.canvas.height=de,O.sent.length=0);let L=l.unit,ne=l.refraction,me=!0,Q,He,_e=!!ne&&ne.paint.length>1,Ie=T(l,Z),st=ne?.part?V(o,l,Z,le,de,Ie):null;if(ne){Q=se.get(o),Q||se.set(o,Q={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let I=performance.now(),Tt=Q.w===le&&Q.h===de&&Q.skip===Ie,xt=X(Q.held,st);Pe.active&&Math.abs(Pe.x-l.screenX)<=l.width/2+ke.reach&&Math.abs(Pe.y-l.screenY)<=l.height/2+ke.reach&&(Q.near=I);let Ot=m&&I-Q.near>ke.after;if(me=!p&&Tt&&xt&&(k||Ot||I-Q.at<ye),!me){let Kt=Ie?Math.max(2,Math.ceil(le/2**Ie)):le,jt=Ie?Math.max(2,Math.ceil(de/2**Ie)):de,it=q(Kt,jt,_e?le:0,_e?de:0);it.back.ctx.setTransform(1,0,0,1,0,0),it.back.ctx.clearRect(0,0,Kt,jt),Ie?it.back.ctx.setTransform(Kt/l.width,0,0,jt/l.height,0,0):it.back.ctx.setTransform(Z,0,0,Z,0,0),_e&&it.front&&(it.front.ctx.setTransform(1,0,0,1,0,0),it.front.ctx.clearRect(0,0,le,de),it.front.ctx.setTransform(Z,0,0,Z,0,0)),me=ne.paint(it.back.ctx,(it.front??R).ctx)===!1&&Tt&&xt,me||(He=it,Q.w=le,Q.h=de,Q.skip=Ie,Q.at=I)}}Xe.length=gt.length=Yt.length=0;let at=ne?oe((1-ne.frost)/.4):0,dt=l.strength*Math.max(0,l.tune?.mirror??1)*at,Ye=dt>.001?l.reflection:void 0;if(i&&l.reflection&&!Ye){let I=$.get(o);I&&(I.due=!0)}let Me,It=!1,Cn,so=-1;if(Ye){let I=$.get(o);I||(Oe.fade>0&&ee(),$.set(o,I={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Cn=I;let Tt=I,xt=oe(Ye.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)),Ot=Math.max(2,Math.ceil((l.width+2*xt)*D)),Kt=Math.max(2,Math.ceil((l.height+2*xt)*D)),jt=performance.now();if((i||Ye.live&&p||I.w!==Ot||I.h!==Kt||I.reach!==xt)&&(I.due=!0),!(I.due&&I.w&&o.around==="moving"&&!Ye.live)){if(I.due&&I.w&&Ee&&!Ye.live&&jt-I.at<Le)I.busy=!0;else if(I.due&&I.w&&jt-I.at<Ce)I.timer||(I.timer=window.setTimeout(()=>{Tt.timer=0,$.get(o)===Tt&&(o.repaint=!0,S())},Ce-(jt-I.at)));else if(I.due){I.due=!1,(W.canvas.width!==Ot||W.canvas.height!==Kt)&&(W.canvas.width=Ot,W.canvas.height=Kt);let it=W.ctx;it.setTransform(1,0,0,1,0,0),it.clearRect(0,0,Ot,Kt),it.setTransform(D,0,0,D,xt*D,xt*D),Ye.paint(it,xt),Me=I,I.since&&jt-I.since>=I.over&&K(I);let Qr=Math.max(0,Ye.live?Math.min(Oe.fade,Ce):Oe.fade),Zr=I.pic.tex!==null&&I.w===Ot&&I.h===Kt&&I.reach===xt,lr=Qr>0?re(W.canvas):null;Zr&&lr&&I.glance&&te(lr,I.glance)&&ee()?(It=!0,I.since=jt,I.over=Qr,I.even=!!Ye.live,I.dx=(l.left-I.left)*D/Ot,I.dy=-(l.top-I.top)*D/Kt):Zr||(I.since=0),I.glance=lr,I.w=Ot,I.h=Kt,I.at=jt,I.left=l.left,I.top=l.top,I.reach=xt,U.push(I),me=!1}}if(I.since){me=!1;let it=(jt-I.since)/I.over;so=it>=1?1:I.even?it:.5-.5*Math.cos(Math.PI*it),it<1&&f.add(o)}H("uAroundBox",(I.left-l.left-I.reach)/L,(I.top-l.top-I.reach)/L,I.w/D/L,I.h/D/L),H("uAroundScale",D*L),H("uReach",xt/L)}else H("uAroundBox",0,0,1,1),H("uAroundScale",1),H("uReach",0);H("uTextured",ne?1:0),H("uRefract",ne?.refract??0),H("uMag",ne?.magnify??0),H("uDisp",ne?.dispersion??0),H("uBlurCenter",ne?.blurCenter??0),H("uBlurEdge",ne?.blurEdge??0),H("uBlurShift",Math.log2(Math.max(L*Z/2.27,.001))),H("uFrost",ne?.frost??0),H("uLive",ne?.live?1:0),H("uShadowless",l.share==="glass"?1:0);let Gn=typeof l.share=="object"?l.share:void 0;H("uHole",(Gn?.left??0)*Z,(Gn?.top??0)*Z,(Gn?.right??0)*Z,(Gn?.bottom??0)*Z),H("uBackSkip",Ie),H("uFrostBlur",Math.max(0,ne?.blur??0)/L),H("uFrostMix",oe(ne?.blurMix??1));let ao=Math.max(0,ne?.radial??0);H("uRadial",ao*window.innerWidth/L,ao*window.innerHeight/L);let At=ne?.bezel&&ne.bezel.depth>0?ne.bezel:void 0;H("uBezel",At?At.depth/L:0,At?At.bend/L:0,At?oe(At.zoom??1,.25,8):1,At?Math.max(0,At.split??0):0),H("uBezelShine",At?oe(At.shine??0):0),H("uCssPx",1/L),H("uSize",le,de),H("uUnit",L*Z),H("uDevicePx",1/(L*Z)),H("uCenter",l.cx/L,l.cy/L),H("uHalf",Math.max(l.hx/L,.5),Math.max(l.hy/L,.5));let un=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/L);H("uRadius",un);let Lt=ne?At?At.depth/L:l.band??0:0;H("uBand",Lt);let dn=I=>Math.min(Math.max(I,Lt),Math.max(0,(Math.min(l.hx,l.hy)-.5)/L));H("uFieldRadius",dn(un));let[In,io,_r,Xr]=l.corners?l.corners.map(I=>Math.max(0,Math.min(I,l.hx-.5,l.hy-.5)/L)):[un,un,un,un];H("uCorners",In,io,_r,Xr),H("uFieldCorners",dn(In),dn(io),dn(_r),dn(Xr)),H("uBodyX",l.bodyX/L),H("uDrop",(l.droplet?.x??0)/L,(l.droplet?.r??0)/L,(l.droplet?.k??0)/L);let zn=l.droplets,qr=zn?Math.min(Js.length,zn.length):0;H("uDropCount",qr);for(let I=0;I<qr;I++)H(Js[I],zn[I].x/L,zn[I].y/L,zn[I].r/L,zn[I].k/L);let pt=l.blob;H("uBlob",(pt?.x??0)/L,(pt?.y??0)/L,(pt?.hx??0)/L,(pt?.hy??0)/L),H("uBlobShape",(pt?.r??0)/L,(pt?.k??0)/L),H("uBlobNeck",(pt?.neck?.x??0)/L,(pt?.neck?.w??0)/L),H("uBlobFade",pt?.fade?.amount??0,pt?.fade?.reach??.5);let on=pt?.material;H("uBlobMat",oe(on?.frost??0),Math.max(0,on?.blur??0)/L,Math.max(.05,on?.bendCurve??1.6),.35*Math.max(.05,on?.bendDepth??1)),H("uBlobLine",Math.max(0,on?.borderWidth??0)/L,oe(on?.borderAlpha??0),on?1:0,oe(on?.borderShade??1));let sr=on?.color??l.color;H("uBlobLook",sr[0],sr[1],sr[2],Math.max(0,on?.saturation??l.tune?.saturation??1)),H("uBevel",Math.max(l.bevel,2));let Xt=l.tune??{};H("uRim",.55*l.strength*(Xt.rim??1)),H("uCaustic",.08*l.strength*(Xt.caustic??1)),H("uInner",.1*l.strength*(Xt.inner??1)),H("uTopRefl",.3*l.strength*(Xt.reflection??1)),H("uTopBase",.02*l.strength*(Xt.reflection??1)),H("uRimWidth",Math.max(.05,Xt.rimWidth??1)),H("uFresnel",.02*(Xt.fresnel??1));let Vr=l.reflection?oe(l.reflection.height*Oe.reach,Oe.reachMin,Math.max(Oe.reachMin,Oe.reachMax)):0,za=Math.max(.01,Oe.depth)*Math.max(1,Math.min(l.hx,l.hy,Vr||1/0))/L;H("uMirror",oe(Oe.line)*dt,Oe.band*dt,za,oe(Oe.dim)),H("uSoft",Math.max(0,Oe.soft)*Vr/L);let ar=Math.max(Oe.near+Oe.mid+Oe.far,.001);H("uSeen",Oe.near/ar,Oe.mid/ar,Oe.far/ar,Math.max(0,Oe.gain)),H("uBounce",Math.max(0,Oe.bounce),oe(Oe.tint)*at),H("uFall",Math.max(.05,Oe.fall)),H("uUnder",Math.max(0,Oe.under),Math.max(Oe.under+.001,Oe.underFull)),H("uBendCurve",Math.max(.05,Xt.bendCurve??1.6)),H("uEdgeBand",.35*Math.max(.05,Xt.bendDepth??1)),H("uSaturation",Math.max(0,Xt.saturation??1)),H("uFrostEdge",Math.max(.05,Xt.frostEdge??1)),H("uShadow",l.shadow*l.strength),H("uShadowSoft",l.shadowSoftness),H("uShadowOffset",l.shadowOffset),H("uShadowFlush",l.shadowFlush?1:0),H("uSurface",...l.surface),H("uColor",...l.color),H("uEdgeClear",l.edgeClear),H("uBorder",...l.border??l.color);let ir=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;H("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+ir)/L:0),H("uOutline",...l.outline?.color??l.color,ir?oe(l.outline.alpha):0),H("uOutlineWidth",ir/L),H("uBorderAlpha",oe(l.borderAlpha??1));let{aim:Yr,mix:$a}=Oo(l);H("uLightDir",Math.cos(Yr),Math.sin(Yr)),H("uLightMix",$a);let hn=l.glow??Ve(o);H("uGlow",(hn?.x??0)/L,(hn?.y??0)/L,(hn?.r??0)/L,Math.max(0,hn?.amount??0)),H("uGlowHalo",hn?.halo?hn.halo.around==="blob"&&pt?2:1:0,oe(hn?.halo?.amount??0)),H("uGlowBlob",oe(hn?.blob??1));let Je=Ue.get(o),An=l.lightOf&&l.lightOf!==o?Ue.get(l.lightOf):void 0;if(An)Je={...An,x:An.x+An.sx-An.bodyX-l.screenX,y:An.y+An.sy-l.screenY};else if(kt.on&&l.pointerLight!==!1){if(!Je){let Tt=et(o);Je={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Tt&&getComputedStyle(Tt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ue.set(o,Je)}Je.sx=l.screenX+l.bodyX,Je.sy=l.screenY,Je.hx=l.hx,Je.hy=l.hy,Je.bodyX=l.bodyX,Je.blob=pt?{x:pt.x,y:pt.y,hx:pt.hx,hy:pt.hy}:null;let I=Je.press||Ge.id!==-1&&tn(o,Je)&&Ao(o);I!==Je.press&&(qe=!0,I&&(Je.x=Ge.x-l.screenX,Je.y=Ge.y-l.screenY,Je.onBlob=Rn(Je)&&(Math.abs(Ge.x-Je.sx)>Je.hx||Math.abs(Ge.y-Je.sy)>Je.hy))),Je.press=I}let lo=Je?no(Je,l):null;lo?H("uLight",lo[0]/L,lo[1]/L,lo[2]/L,lo[3]):H("uLight",0,0,1,0);let En=o.button===!0&&an.on?Bt.get(o):void 0,Ho=En?Math.min(Mn,En.length/nn):0;H("uNearCount",Ho),Ho&&H("uNearFade",Math.max(.01,an.lightFade));for(let I=0;I<Ho;I++){let Tt=oo[I];for(let xt=0;xt<Tt.length;xt++){let Ot=I*nn+xt*4;H(Tt[xt],En[Ot],En[Ot+1],En[Ot+2],En[Ot+3])}H(or[I],En[I*nn+nn-2],En[I*nn+nn-1])}if(me&&O.sent.length===Xe.length&&Xe.every((I,Tt)=>I===O.sent[Tt]))return;O.sent=Xe.slice(),(e.width<le||e.height<de)&&(e.width=Math.max(e.width,le),e.height=Math.max(e.height,de)),t.viewport(0,0,le,de),t.activeTexture(t.TEXTURE0),Q&&He?Q.held=v(Q.back,He.back.canvas,!0,st):t.bindTexture(t.TEXTURE_2D,Q?.back.tex??ve.back),t.activeTexture(t.TEXTURE1),Q&&He?.front&&_e?v(Q.front,He.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,_e&&Q?.front.tex||ve.front),Me&&It?([Me.pic,Me.was]=[Me.was,Me.pic],t.activeTexture(t.TEXTURE5),v(Me.next,W.canvas,!0)):Me&&(t.activeTexture(Me.since?t.TEXTURE5:t.TEXTURE2),v(Me.since?Me.next:Me.pic,W.canvas,!0)),Cn?.since&&(so>=1?K(Cn):we(Cn,so,le,de)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Cn?.pic.tex||ve.back),vt();let Kr=ne&&!pt?.material?Math.max(0,ne.blur??0)*Math.min(1,Math.max(.05,Xt.frostEdge??1))*Z:0,fn=Kr>=Te.sigma&&4*l.hx*l.hy*Z*Z>=Te.area?Math.min(Te.most,Math.floor(Kr/Te.texel)):0,jr=fn>=2?Math.ceil(le/fn)+1:0,Jr=fn>=2?Math.ceil(de/fn)+1:0;if(fn>=2&&Ct(jr,Jr)){let I=1/(fn*Ae.w),Tt=1/(fn*Ae.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ve.front),t.bindFramebuffer(t.FRAMEBUFFER,Ae.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,jr,Jr),t.uniform4f(ct,1,fn,I,Tt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,le,de),t.bindTexture(t.TEXTURE_2D,Ae.tex),t.uniform4f(ct,2,fn,I,Tt),ut=2}else ut&&(t.uniform4f(ct,0,1,0,0),ut=0);let Pt=j(l,Z,le,de,Ho,!!hn?.halo);Pt&&(t.enable(t.SCISSOR_TEST),t.scissor(Pt.x,de-Pt.y-Pt.h,Pt.w,Pt.h)),t.drawArrays(t.TRIANGLES,0,3),o.ctx.clearRect(0,0,le,de),Pt?(t.disable(t.SCISSOR_TEST),o.ctx.drawImage(e,Pt.x,e.height-de+Pt.y,Pt.w,Pt.h,Pt.x,Pt.y,Pt.w,Pt.h)):o.ctx.drawImage(e,0,e.height-de,le,de,0,0,le,de),o.drawn?.()},Ne=new Set,Se=o=>{let i=!1;for(let p of[...Ne])p(o)?i=!0:Ne.delete(p);return i},Fe=!1,ge=0,We=o=>{let i=ge?Math.min((o-ge)/1e3,.03333333333333333):.016666666666666666;ge=o,Fe=Se(i),Fe?requestAnimationFrame(We):ge=0},nt=()=>{Fe||!Ne.size||(Fe=!0,requestAnimationFrame(We))},ft=0,mt=0,he=o=>{if(ft=0,yt)return;let i=mt?Math.min((o-mt)/1e3,1/30):1/60;mt=o;let p=ht.matches,y=Pe.active&&!p?1:0,k=Pe.mix;Pe.mix+=(y-Pe.mix)*Math.min(1,i*6),Math.abs(Pe.mix-y)<.002&&(Pe.mix=y);let m=Pe.moved||Pe.mix!==k;Pe.moved=!1;let l=Pe.mix!==y;Ee=ae||l,Se(i)&&(l=Ee=!0);let O=an.on;if(!O&&Bt.size){for(let L of Bt.keys())L.near=void 0,L.dirty=!0;Bt.clear()}let N=[],Z=!1,le=!1,de=cn;cn=!1;for(let L of Ze){let ne=L.step(i,p),me=to(L,i,p),Q=ne||me,He=vn(L,i,p),_e=Po(L,i,p),Ie=He||_e;(Q||Ie)&&(l=Ee=!0);let st=O&&L.button===!0;st&&L.visible!==ro.has(L)&&(de=!0);let at=f.delete(L);if(!L.visible)continue;let dt=L.repaint===!0;if(L.around==="changed"){let Ye=$.get(L);Ye&&Z?le=!0:(L.around=void 0,Ye&&(Z=at=Ye.due=!0))}if(Q||Ie||L.dirty||dt||m||at){let Ye=!(Q||Ie||L.dirty||dt||m),Me=L.dirty;L.dirty=!1,L.repaint=!1;let It=!(Q||Ie||Me||dt);st?N.push({v:L,refresh:Me,repaint:Q||Me||dt,kept:Ye,lightOnly:It}):Re(L,Me,Q||Me||dt,void 0,Ye,It)}}if(O&&(N.length||de)){let L=new Map;for(let Q of N)L.set(Q.v,Q.v.lens(Q.refresh));let{changed:ne,regrouped:me}=C(L);for(let Q of N)Re(Q.v,Q.refresh,Q.repaint||me.has(Q.v),L.get(Q.v),Q.kept,Q.lightOnly&&!ne.has(Q.v)&&!me.has(Q.v));for(let Q of ne)Q.visible&&!N.some(He=>He.v===Q)&&Re(Q,!1,me.has(Q),L.get(Q))}if(qe&&(l=!0),qe=!1,l)for(let L of U)L.busy=!0;if(U.length=0,ae=l,l)S();else{ft||(mt=0);let L=!1;for(let[ne,me]of $)me.busy&&(me.busy=!1,me.due=!0,me.at=0,ne.repaint=!0,L=!0);L&&S()}(f.size||le)&&S()},S=()=>{!ft&&!yt&&(ft=requestAnimationFrame(he))},fe=()=>{for(let o of Ze)o.dirty=!0;S()},De=120,Be={at:0,timer:0,boxes:new Set,beside:new Set},Y=()=>{let o=De-(performance.now()-Be.at);if(o>1){Be.timer=window.setTimeout(Y,o);return}Be.timer=0,Be.boxes.clear();let i=!1;for(let p of Be.beside)Ze.has(p)&&(p.around="changed",i=!0);Be.beside.clear(),i&&S()};window.addEventListener("scroll",o=>{let i=o.target instanceof Element?o.target:null;if(!(!i||!$.size)){if(!Be.boxes.has(i)){Be.boxes.add(i);let p;for(let[y,k]of $){if(!y.visible||!k.w||Be.beside.has(y)||i.contains(y.canvas))continue;p??=i.getBoundingClientRect();let m=y.canvas.getBoundingClientRect();p.right>m.left-k.reach&&p.left<m.right+k.reach&&p.bottom>m.top-k.reach&&p.top<m.bottom+k.reach&&(Be.beside.add(y),y.around="moving")}}Be.at=o.timeStamp,Be.timer||(Be.timer=window.setTimeout(Y,De))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Pe.x=o.clientX,Pe.y=o.clientY,Pe.active=!0,Pe.moved=!0,S())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Pe.active=!1,Pe.moved=!0,S()}),window.addEventListener("pointerdown",o=>{if(!tt.on||o.button!==0||ht.matches||!(o.target instanceof Node)||On.has(o))return;let i=null,p=null;for(let m of Ze){let l=et(m);if(!(m.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Et.get(m)?.by)return;(!p||p.contains(l))&&(i=m,p=l)}}if(!i||!p)return;let y=Fo(i);if(!y.moved){let m=getComputedStyle(p).translate;y.own=!m||m==="none"?null:m.split(" ")}let k=Hn(p,y);y.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:k.x,cy:k.y,lastX:k.x,lastY:k.y,size:Math.max(p.offsetWidth,p.offsetHeight)},y.driftX=y.driftY=0,i.held=!0,S()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let i of Et.values())i.by?.id===o.pointerId&&(i.by.nowX=o.clientX,i.by.nowY=o.clientY,S())},{passive:!0,capture:!0});let ie=o=>{for(let[i,p]of Et)p.by?.id===o.pointerId&&(Bo(i,p),S())};window.addEventListener("pointerup",ie,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ie,{passive:!0,capture:!0});let J=()=>{Pe.moved=!0,S()};window.addEventListener("pointermove",o=>{!kt.on||o.pointerId!==Ge.id||(Ge.x=o.clientX,Ge.y=o.clientY,Ge.over=o.target,J())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!kt.on||o.button!==0||On.has(o)||(Ge.x=o.clientX,Ge.y=o.clientY,Ge.over=o.target,Ge.id=o.pointerId,J())},{passive:!0,capture:!0});let bt=o=>{if(o.pointerId===Ge.id){Ge.id=-1;for(let i of Ue.values())i.press=!1;J()}};window.addEventListener("pointerup",bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||On.has(o)||!(o.target instanceof Node))return;let i=o.target instanceof Element?o.target.closest(kn):null,p=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null,y=null,k=null;for(let l of Ze){let O=et(l);!O||O.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??O).contains(o.target):!p||l.choices===!1||!l.visible||!O.contains(p))||(!k||k.contains(O))&&(y=l,k=O)}let m=y&&Mt(y,o.clientX,o.clientY,y.button===!0?void 0:p??void 0);m&&(m.by=o.pointerId)},{passive:!0,capture:!0});let St=o=>{for(let i of Nt.values())i.by===o.pointerId&&(i.by=-1,S())};window.addEventListener("pointerup",St,{passive:!0,capture:!0}),window.addEventListener("pointercancel",St,{passive:!0,capture:!0});let Gt=o=>{if(o.key!==" "&&o.key!=="Enter")return;let i=o.type==="keydown";if(i&&o.repeat)return;if(!i){for(let O of Nt.values())O.key=!1;return S()}let p=document.activeElement;if(!p)return;let y=p.closest(kn),k=y&&!y.matches('[data-disabled], [aria-disabled="true"]')?y:null,m=null,l=null;for(let O of Ze){let N=et(O);if(!(!N||N.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(O.button===!0){if(!p.contains(O.canvas))continue;let Z=Mt(O);Z&&(Z.key=!0)}else k&&O.choices!==!1&&O.visible&&N.contains(k)&&(!l||l.contains(N))&&(m=O,l=N)}if(m&&k){let O=k.getBoundingClientRect(),N=Mt(m,O.left+O.width/2,O.top+O.height/2,k);N&&(N.key=!0)}S()};window.addEventListener("keydown",Gt,!0),window.addEventListener("keyup",Gt,!0),window.addEventListener("focusout",()=>{for(let o of Nt.values())o.key=!1;S()},!0);let je=o=>{if(o.key!==" "&&o.key!=="Enter")return;let i=o.type==="keydown";if(i&&(!kt.on||o.repeat))return;let p=document.activeElement;for(let[y,k]of Ue){let m=i&&!k.free&&!!p&&p.contains(y.canvas);m&&!k.key&&!k.press&&(k.x=k.bodyX,k.y=0),k.key=m}S()};return window.addEventListener("keydown",je,!0),window.addEventListener("keyup",je,!0),window.addEventListener("focusout",()=>{for(let o of Ue.values())o.key=!1;S()},!0),new MutationObserver(fe).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(fe).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",fe),window.addEventListener("resize",fe,{passive:!0}),e.addEventListener("webglcontextlost",()=>{yt=!0;for(let o of Ze)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,i]of Et){let p=et(o);o.held=!1,p&&i.moved&&(p.style.translate=""),p&&i.scaled&&(p.style.scale="")}Et.clear(),nt(),jo=void 0}),{add:o=>{Ze.add(o),cn=!0,S()},remove:o=>{Ze.delete(o),Ue.delete(o),Nt.delete(o),o.button===!0&&(cn=!0,S()),Bt.delete(o),ro.delete(o),o.near=void 0;let i=Et.get(o);if(i){Et.delete(o),o.held=!1;let k=et(o);k&&i.moved&&(k.style.translate=""),k&&i.scaled&&(k.style.scale="")}let p=$.get(o);p&&($.delete(o),f.delete(o),clearTimeout(p.timer),t.deleteTexture(p.pic.tex),t.deleteTexture(p.was.tex),t.deleteTexture(p.next.tex));let y=se.get(o);y&&(se.delete(o),t.deleteTexture(y.back.tex),t.deleteTexture(y.front.tex))},wake:S,light:(o,i)=>{o.button===!0||i?.press?Mt(o,void 0,void 0,void 0,i?.on,i?.press===!0&&o.button!==!0,i?.brief):Mt(o,void 0,void 0,i?.on??et(o)??void 0,void 0,!1,i?.brief)},lit:o=>(Nt.get(o)?.glow.x??0)>.004||(Ue.get(o)?.glow.x??0)>.004,drive:o=>(Ne.add(o),yt?nt():S(),()=>void Ne.delete(o)),resolveColor:_t}}var jo;function So(){return typeof window>"u"?null:(jo===void 0&&(jo=ul()),jo)}var Pr={after:120,apart:50},oa=0,dl=0;function ra(e,t){let n=()=>{let s=Math.max(oa,dl+Pr.after)-performance.now();if(s>0)return e(window.setTimeout(n,s));oa=performance.now()+Pr.apart,e(0),t()};e(window.setTimeout(n,Pr.after))}var hl=`
${Qo}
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
`;function sa(){if(typeof document>"u"||document.getElementById("liquid-glass-css"))return;let e=document.createElement("style");e.id="liquid-glass-css",e.textContent=hl,document.head.appendChild(e)}var aa=120,ia=.6,rt={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},fl=.92,la=.6,ml={rim:.3,inner:.35,reflection:.4,caustic:.3},ln={alpha:.08,darkAlpha:.79,width:.3},Sc={tint:rt.tint,blur:rt.blur,optics:{borderColor:"#000000",borderAlpha:ln.alpha,borderWidth:ln.width,frostMix:rt.frostMix,frostEdge:rt.frostEdge,saturation:rt.saturation,bendDepth:rt.bendDepth,bendCurve:rt.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:ln.darkAlpha}}},Zo=16,pl=1,Fr=28,gl=56,$e=ea,Br=":is([role=option],[role=menuitem],[data-glass-item])",ca=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",bl=":is([role=listbox],[role=menu],[data-glass-list])",ua=.07,pa=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],xl={omega:28,zeta:1},wl={omega:16,zeta:1},vl=.3,da=1.08,yl=1.04,Ml=.08,El=6,Sl=.16,ha=.7,Or={lift:.55,bloom:7,alpha:.65},Dr={duration:.4,gap:.01,blur:10},er=1.06,Ll=2,fa=(e,t)=>e*(window.devicePixelRatio||1)>=Ll?`blur(${e.toFixed(t)}px)`:"";function Tl(e,t,n,s,a){let r=Math.min(e.r,e.hx,e.hy),u=c=>{let h=Math.abs(t*c)+s*c,w=Math.abs(n*c)+a*c;if(h>e.hx+.5||w>e.hy+.5)return!1;let v=h-(e.hx-r),g=w-(e.hy-r);return v<=0||g<=0||v*v+g*g<=(r+.5)*(r+.5)};if(u(1))return 1;let d=.2,b=1;for(let c=0;c<12;c++){let h=(d+b)/2;u(h)?d=h:b=h}return d}var ga=`
${Qo}
${[...pa,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Dr.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Dr.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Dr.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,ma=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function ba(e,t,n){let s,a=()=>Zs(s)==="quick",r=t==="morph",u=t==="grow",d=n==="bottom"?-1:1,b=null,c=null,h=null,w=null,v=null,g=null,R={x:0,v:0},z={x:0,v:0},A={x:0,v:0},P={x:0,v:0},E={x:0,v:0},q=0,ce={x:0,v:0},T=0,se=!1,W={x:0,v:0},U={x:0,v:0},$={x:0,v:0},D={x:1,v:0},f={x:0,v:0},M={x:0,v:0},F={x:0,y:0},G=0,_=!1,re=!1,te="",xe=x=>{te!==x&&(te=x,c&&(x?c.dataset.glassLabel=x:delete c.dataset.glassLabel))},ee=0,K=(x,C)=>1-ze(2,2.4,x/Math.max(C,1)),we=()=>{let x=r?Jo:Bn,C=r?Qs:yo;if(ee<=0)return x;if(ee>=1)return C;let B={...x};for(let V of Object.keys(B))B[V]=pe(x[V],C[V],ee);return B},Ce=0,Le=!1,Ee=!1,ae=!1,ve=!1,ye=0,ke=!0,Te=!1,ct=!1,ut=!1,Ae=!1,Ct=!1,Ke=[],Zt=0,Xe=null,gt=!1,Yt=!1,H=1,wn=[1,1,1],vt=[1,1,1],Ft=ia,Ze=rt.tint,ht=!1,yt=null,Ht=rt.blur,Wt=rt.saturation,en=[1,1,1],Ut=!0,_t=24,Pe=()=>!!h&&h.hasAttribute("data-open")&&!h.hasAttribute("data-ending-style"),Ge=()=>w?.getAnimations().forEach(x=>x.finish()),Ue=0,qe=0,et=-1,Rn=-1,tn=(x,C,B,V)=>{if(!h)return!1;if(u){let Fe=B?x:ze(Qe.contentFrom,Math.max(Qe.contentTo,Qe.contentFrom+.01),oe(R.x));qe=!B&&!x?Math.min(Fe,Math.max(0,qe-C/Math.max(Qe.closeFade,.01))):Fe,Ue=qe>0?99:0}else if(r){let Fe=B?x:ze(0,Math.max(be.contentFade,.01),oe(E.x));qe=!B&&!x&&be.closeSoft>.5?Math.min(Fe,Math.max(0,qe-C/Math.max(be.closeFade,.01))):Fe,Ue=qe>0?99:0}else V!==void 0?(Ue=V,qe=Math.max(0,qe-C/ua)):B?(Ue=x?99:0,qe=x):x?(qe=1,R.x>$e.itemsAt&&(Ue=Math.min(Ue+C,99))):(qe=Math.max(0,qe-C/ua),qe||(Ue=0));let X=h.style,ue=(Fe,ge)=>{X.getPropertyValue(Fe)!==ge&&X.setProperty(Fe,ge)},j=h.querySelectorAll(Br),Re=j.length;if(Ue===0)et=-1;else if(et<0||Re!==Rn){et=0,Rn=Re;for(let Fe of j)et=Math.max(et,parseFloat(Fe.style.getPropertyValue("--glass-i")||getComputedStyle(Fe).getPropertyValue("--glass-i"))||0)}let Ne=Math.max($e.itemsFade,.01);ue("--glass-items",(et<0?Ue:Math.min(Ue,Math.max(et,Re)*$e.itemsGap+Ne)).toFixed(3)),ue("--glass-out",qe.toFixed(3)),ue("--glass-gap",String($e.itemsGap)),ue("--glass-fade",String(Ne));let Se=!r&&!u&&(!!x||V!==void 0)&&Ue<Re*$e.itemsGap+$e.itemsFade;return Se!=="glassArriving"in h.dataset&&(Se?h.dataset.glassArriving="":delete h.dataset.glassArriving),r||u?!1:x?Se:qe>0},Ao=new WeakMap,vn=(x,C,B)=>{let V=Ao.get(x);V||Ao.set(x,V={}),V[C]!==B&&(V[C]=B,x.style.setProperty(C,B))},kn=null,Nt=()=>kn?.isConnected&&h?.contains(kn)?kn:kn=h?.querySelector(bl)??null,yn=()=>{let x=h?.getBoundingClientRect();return x&&x.width>2&&x.height>2?x:null},Mt=!1,Po=()=>{if(!r||!c||be.closeSoft>.5)return;let x=yn(),C=c.getBoundingClientRect(),B=x?x.top+x.height/2-(C.top+C.height/2):0;A.x=0,A.v=(B<-4?1:-1)*be.kick*be.closeKick/Math.max(be.weight,.1),Mt=A.v!==0},Ve=()=>{v&&(v.dirty=!0),g&&(g.dirty=!0),b?.wake()},Et=(x,C,B=1,V=!1,X=!V&&!Pe())=>{if(!c||u&&V)return;u&&(X=!1);let ue=c.getBoundingClientRect();f.x<.08&&(M.x=M.v=0);let j=V?1/0:.5;F.x=x===void 0?0:oe(x-(ue.left+ue.width/2),-ue.width*j,ue.width*j),F.y=C===void 0?0:oe(C-(ue.top+ue.height/2),-ue.height*j,ue.height*j),ee=K(c.offsetWidth,c.offsetHeight);let Re=we();Ce=Math.min(Math.max(f.x,0)+B*(V?Re.select:1),Re.stack),_=X,re=V,G=Re.hold},Fo=x=>{let C=_&&Pe(),B=we(),V=C?R.x<B.coverUntil:Ee||v?.held===!0||G>0;G=Math.max(0,G-x);let X=lt(f,V?Ce:0,{omega:V?B.riseSpeed:C?B.coverFadeSpeed:B.fadeSpeed,zeta:1},x),ue=lt(M,V||f.x>.004?1:0,{omega:B.spreadSpeed,zeta:1},x);return G>0||X||ue&&f.x>.004},Hn=()=>1+2*El/Math.max(c?.offsetWidth??1,1),Bo=(x,C)=>{if(!c)return!1;let B=!Pe()&&R.x<.004;if(C)return W.x=U.x=$.x=W.v=U.v=$.v=D.v=0,D.x=1,f.x=f.v=M.x=M.v=G=0,v&&(v.grow=1),ye=0,ke=B,xe(""),!1;B&&!ke&&(r&&be.closeSoft>.5||(ye=Sl),r&&be.closeSoft<=.5&&f.x<ha&&Et(void 0,void 0,ha-Math.max(f.x,0),!1,!1),r&&xe("in")),B||xe(""),ke=B;let V=ye>0;ye=Math.max(0,ye-x);let X=(Le||V)&&B?1:0;v&&(v.pull=B);let ue=(Ee||v?.held===!0)&&B,j=ue?Math.min(da,Hn()):X?Math.min(yl,Hn()):1,Re=lt(W,ue?1:0,Mo.press,x),Ne=lt(U,X,Mo.hoverX,x),Se=lt($,X,Mo.hoverY,x),Fe=lt(D,j,Mo.press,x);v&&(v.grow=D.x);let ge=Fo(x);return Re||Ne||Se||Fe||ge||V},to=()=>({frost:Ze,blur:Ht,bendCurve:rt.bendCurve,bendDepth:rt.bendDepth,borderAlpha:ht?la:Ut?ln.alpha:ln.darkAlpha,borderWidth:ln.width,color:en,saturation:Wt,borderShade:Ut?0:1}),Oo=()=>{if(!c)return null;let x=c.getBoundingClientRect(),C=Math.max(.5,Number(D.x.toFixed(4))),B={x:v?.pulled?.sx??1,y:v?.pulled?.sy??1},V=C===1&&B.x===1&&B.y===1?x:new DOMRect(x.left+(x.width-c.offsetWidth)/2,x.top+(x.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(V.width<2||V.height<2)return null;ee=K(V.width,V.height);let X=pe(1,Math.min(da,Hn()),oe(W.x,-.12,1.15)),ue=V.height*Ml,j=yn(),Re=oe(z.x,0,1.1),Ne=Math.round(A.x*128)/128,Se=r?0:Ne;j&&(H=j.top<V.top?-1:1);let Fe=j?Re*ze(0,.6,oe(R.x)):0,ge={cx:V.left+V.width/2,cy:V.top+V.height/2+H*($e.triggerSag*Fe-$e.triggerJolt*Se)+(r?d*be.throw*Ne:0),hx:(V.width/2*X+ue*U.x)*B.x-1.5*Fe+3.2*Se,hy:(V.height/2*X+ue*$.x)*B.y+Fe-2*Se},We,nt=0;if(ct=!1,j&&!r&&!u){let m=oe(R.x,-.04,1.08),l=oe(m),O=H<0?V.top:V.bottom,N=H<0?j.bottom:j.top,Z=H<0?j.top:j.bottom,le=H*$e.panelJolt*Se*ze(0,.35,l),de=pe(O-H*6,N-H*$e.neckPull*Re,ze(0,vl,l))+le,L=pe(O-H,Z,m)+le*.5,ne=pe(V.width*.3,j.width/2,m)*(1-.012*Se),me=Math.max(Math.abs(L-de)/2,.5);nt=ze(0,48,H*(L-O));let Q=1-ze(2,2.4,V.width/V.height),He=Math.max(pe($e.neckSoftness,$e.smallNeckSoftness,Q)*Re*ze(0,90,H*(L-O)),.05);ct=He>2*Math.max(H*(de-(ge.cy+H*ge.hy)),0),We={x:pe(ge.cx,j.left+j.width/2,l)-ge.cx,y:(de+L)/2-ge.cy,hx:ne,hy:me,r:Math.min(pe(_t,_t*1.8,Re),ne,me),k:He,neck:{x:0,w:Math.max(V.width*pe(.2,.6,oe(Re)),Q*V.height*pe($e.smallNeck,$e.smallNeckWide,oe(Re)))},fade:{amount:oe($e.smallEdgeFade)*Q,reach:$e.smallEdgeReach},material:to()}}let ft;if(j&&r&&h){let m=Math.abs(j.height-V.height)>=Math.abs(j.width-V.width),l=R.x,O=P.x,N=oe(1-be.pinch*(l-O),.5,1.3),Z=Math.max(pe(pe(Math.min(ge.hx,ge.hy),ge.hx,oe(be.seed)),j.width/2,m?O:l)*(m?N:1),1),le=Math.max(pe(ge.hy,j.height/2,m?l:O)*(m?1:N),1),de=pe(ge.cx,j.left+j.width/2,m?O:l),L=pe(ge.cy,j.top+j.height/2,m?l:O)-d*be.drop*(oe(l)-Math.min(ce.x,oe(l))),ne=Math.min(pe(Math.min(Z,le),_t,ze(Math.min(be.cornersFrom,.99),1,oe(E.x))),Z,le),me=Nt();nt=ze(0,48,2*Math.max(Z-ge.hx,le-ge.hy)),We={x:de-ge.cx,y:L-ge.cy,hx:Z,hy:le,r:ne,k:be.gooey>.5?Math.max(be.softness,.05):.05,material:to()};let Q=Z/(j.width/2),He=le/(j.height/2),_e=Math.sqrt(Q*He);ft={cx:de,cy:L,hx:Z,hy:le,r:ne,zoomX:pe(1,oe(_e*oe(Q/_e,1/er,er),.1,1.5),oe(be.zoom)),zoomY:pe(1,oe(_e*oe(He/_e,1/er,er),.1,1.5),oe(be.zoom)),list:me&&{L:j.left+h.clientLeft+me.offsetLeft,T:j.top+h.clientTop+me.offsetTop,W:me.offsetWidth,H:me.offsetHeight}}}let mt;if(j&&u&&h){let m=R.x,l=j.top>=V.bottom-.5||j.bottom<=V.top+.5,O=j.left>=V.right-.5||j.right<=V.left+.5,N=Math.abs(j.left+j.width/2-ge.cx)/Math.max(j.width,1),Z=Math.abs(j.top+j.height/2-ge.cy)/Math.max(j.height,1),le=l===O?Z>=N:l,de=It=>m>=1?m:It?1-(1-Math.max(m,0))**Qe.lead:Math.max(m,0)**Qe.follow,L=de(!le),ne=de(le),me=Math.max(pe(ge.hx,j.width/2,L),.5),Q=Math.max(pe(ge.hy,j.height/2,ne),.5),He=pe(ge.cx,j.left+j.width/2,L),_e=pe(ge.cy,j.top+j.height/2,ne),Ie=Math.min(me,Q),st=oe(m),at=pe(Math.min(ge.hx,ge.hy),Math.min(_t,Ie),st),dt=Math.min(Ie,Math.max(at,2*Qe.round*Ie)),Ye=Math.min(Ie,pe(at,dt,1-ze(Qe.roundFrom,Math.max(Qe.roundUntil,Qe.roundFrom+.01),st))),Me=Nt();nt=ze(0,48,2*Math.max(me-ge.hx,Q-ge.hy)),We={x:He-ge.cx,y:_e-ge.cy,hx:me,hy:Q,r:Ye,k:.05,material:to()},mt={cx:He,cy:_e,hx:me,hy:Q,r:Ye,list:Me&&{L:j.left+h.clientLeft+Me.offsetLeft,T:j.top+h.clientTop+Me.offsetTop,W:Me.offsetWidth,H:Me.offsetHeight}}}let he=oe(R.x),S=j?u?ze(Qe.frostFrom,Math.max(Qe.frostTo,Qe.frostFrom+.01),he):r?ze(be.frostFrom,Math.max(be.frostTo,be.frostFrom+.01),oe(E.x)):(1-ze(0,.35,oe(Re)))*ze(.35,.8,he):0,fe={y:ge.cy-(V.top+V.height/2),sx:1+(3.2*Se-1.5*Fe)/(V.width/2),sy:1+(Fe-2*Se)/(V.height/2)},De=j?.75*H*$e.panelJolt*Se*ze(0,.35,oe(R.x)):0,Be=we(),Y=_&&We&&Be.cover>0?ze(0,1,he):0,ie=oe(M.x),J=r&&re&&be.closeSoft>.5&&!Pe(),bt=J?1-ze(0,1,he):0,St=V.height*C*(re?Be.selectReach+Be.selectSpread*ie:Be.reach+Be.spread*ie),Gt=f.x>.004?{x:pe(pe(F.x,0,bt),We?.x??0,Y),y:pe(pe(F.y-fe.y,0,bt),We?.y??0,Y),r:pe(pe(St,Math.min(St,V.height*C*be.closeGlowReach),bt),Math.max(St,2*Be.cover*Math.hypot(We?.hx??0,We?.hy??0)),Y),amount:Math.max(0,f.x)*Be.amount*(re&&!J?ze(Math.min(Be.selectLeave,.99),1,he):1),blob:_||re?1:0,spill:Be.halo}:void 0,je={hostLeft:c.clientLeft,hostTop:c.clientTop,left:h?.clientLeft??0,top:h?.clientTop??0},o=!!ft&&gt&&(he>=.004||Pe()),i=window.devicePixelRatio||1,p=m=>Math.round(m*i)/i,y={left:p(V.left),top:p(V.top),right:p(V.right),bottom:p(V.bottom)},k=!!mt&&S>=.999&&he>=Qe.labelTo;return{a:V,c:j,sc:C,stretch:B,seam:y,body:ge,blob:We,t:he,card:S,out:nt,sway:fe,ride:De,lit:Gt,edge:je,morph:ft,grow:mt,onPanel:o,parted:u?k:r?!!We&&S>=.999:S>0&&!ct}},no=null,Mn=!1,oo=()=>(Mn||(Mn=!0,no=Oo(),queueMicrotask(()=>Mn=!1)),no),or=x=>{let C=(he,S,fe,De)=>{he&&(fe===De?he.style.removeProperty(S):he.style.getPropertyValue(S)!==fe&&he.style.setProperty(S,fe))};if(yt){let he=ht&&!!x.blob&&!!x.c&&x.out>0;if(C(yt,"visibility",he?"visible":"hidden",""),C(yt,"--live-rim",ze(.6,1,x.card).toFixed(2),""),he&&x.blob&&x.c){let S=x.blob,fe=x.body.cx+S.x,De=x.body.cy+S.y,Be=[De-S.hy-x.c.top,x.c.right-(fe+S.hx),x.c.bottom-(De+S.hy),fe-S.hx-x.c.left];C(yt,"clip-path",`inset(${Be.map(Y=>`${Math.max(Y,0).toFixed(1)}px`).join(" ")} round ${Math.min(S.r,S.hx,S.hy).toFixed(1)}px)`,"")}}let B=Nt();if(C(c,"--glass-sway-y",`${x.sway.y.toFixed(2)}px`,"0.00px"),C(c,"--glass-sway-sx",x.sway.sx.toFixed(4),"1.0000"),C(c,"--glass-sway-sy",x.sway.sy.toFixed(4),"1.0000"),u){let he=x.grow?ze(Qe.labelFrom,Math.max(Qe.labelTo,Qe.labelFrom+.01),x.t):0;c&&he>0!="glassMorphing"in c.dataset&&(he>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-he).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(Qe.labelBlur*he).toFixed(2)}px`,"0.00px");let S=x.grow,fe=S?.list,De=S&&fe?[S.cy-S.hy-fe.T,fe.L+fe.W-(S.cx+S.hx),fe.T+fe.H-(S.cy+S.hy),S.cx-S.hx-fe.L]:null,Be=!!S&&!!De&&qe>0&&De.some(ie=>ie>.5);C(B,"--glass-clip",Be?`inset(${De.map(ie=>`${ie.toFixed(1)}px`).join(" ")} round ${S.r.toFixed(1)}px)`:"","");let Y=qe>0&&qe<1?Qe.contentBlur*(1-qe):0;C(B,"--glass-soft",fa(Y,1),"");return}if(!r)return C(B,"--glass-ride-y",`${x.ride.toFixed(2)}px`,"0.00px");let V=ze(0,be.labelOut,x.t);c&&V>0!="glassMorphing"in c.dataset&&(V>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),C(c,"--glass-label",(1-V).toFixed(3),"1.000"),C(c,"--glass-label-blur",`${(be.labelBlur*V).toFixed(2)}px`,"0.00px");let X=x.morph,ue=X?.list,j=(he,S)=>{if(!x.lit)return"";let fe=Math.hypot(he-x.lit.x,S-x.lit.y)/Math.max(x.lit.r,1),De=x.lit.amount*Math.exp(-fe*fe);return De<.02?"":`brightness(${(1+De*Or.lift).toFixed(3)}) drop-shadow(0 0 ${(Or.bloom*Math.min(De,1)).toFixed(1)}px rgb(255 255 255 / ${(Or.alpha*Math.min(De/2,1)).toFixed(3)}))`};if(C(c,"--glass-lit",j(0,0),""),C(B,"--glass-list-lit",X&&x.lit?.blob?j(X.cx-x.body.cx,X.cy-x.body.cy):"",""),!X||!ue||!x.c||Math.abs(R.x-1)<.001&&Math.abs(P.x-1)<.001&&E.x>.999&&ce.x>.9995){for(let he of pa)C(B,he,"","");return}let Re=Tl(X,(ue.L+ue.W/2-(x.c.left+x.c.width/2))*X.zoomX,(ue.T+ue.H/2-(x.c.top+x.c.height/2))*X.zoomY,ue.W/2*X.zoomX,ue.H/2*X.zoomY),Ne=X.zoomX*Re,Se=X.zoomY*Re,Fe=ue.L+ue.W/2,ge=ue.T+ue.H/2,We=X.cx+(Fe-(x.c.left+x.c.width/2))*Ne,nt=X.cy+(ge-(x.c.top+x.c.height/2))*Se,ft=[ue.H/2+(X.cy-X.hy-nt)/Se,ue.W/2-(X.cx+X.hx-We)/Ne,ue.H/2-(X.cy+X.hy-nt)/Se,ue.W/2+(X.cx-X.hx-We)/Ne],mt=be.contentBlur*(1-ze(0,1,oe(E.x)));C(B,"--glass-ride-x",`${(We-Fe).toFixed(2)}px`,""),C(B,"--glass-ride-y",`${(nt-ge).toFixed(2)}px`,""),C(B,"--glass-zoom",`${Ne.toFixed(4)} ${Se.toFixed(4)}`,""),C(B,"--glass-clip",`inset(${ft.map(he=>`${he.toFixed(1)}px`).join(" ")} round ${(X.r/Ne).toFixed(1)}px / ${(X.r/Se).toFixed(1)}px)`,""),C(B,"--glass-soft",fa(mt,2),"")},nn=(x,C,B,V,X=0)=>{let ue=C.a.height*C.sc/aa;return{width:x.W,height:x.H,unit:ue,cx:C.body.cx-x.L,cy:C.body.cy-x.T,hx:C.body.hx,hy:C.body.hy,radius:999,bodyX:0,blob:C.blob,bevel:aa*.42,shadow:.12*pe(.55,1,C.t),shadowSoftness:34*pe(.6,1,C.t),shadowOffset:22*pe(.5,1,C.t),strength:1-X,tune:{bendCurve:pe(1.6,rt.bendCurve,X),bendDepth:pe(1,rt.bendDepth,X),saturation:pe(1,rt.saturation,X),frostEdge:rt.frostEdge,fresnel:1-X,...ht?ml:null},color:X>0?Ar(vt,en,X):vt,border:ht?Ar(en,[1,1,1],pe(.6,.45,X)):X>0?Ut?[0,0,0]:[1,1,1]:void 0,borderAlpha:ht?la:X>0?X*(Ut?ln.alpha:ln.darkAlpha):void 0,borderWidth:ht?pe(.8,ln.width,X):X>0?ln.width:void 0,surface:wn,edgeClear:.2,cursorLight:X<.5,glow:C.lit&&(C.blob&&!C.parted&&C.lit.blob?{...C.lit,halo:{around:"blob",amount:C.out*C.lit.spill}}:C.lit),refraction:{paint:j=>{let Re=ta(wn),Ne=Re!==B.fill;if(B.fill=Re,j.fillStyle=Re,j.fillRect(0,0,x.W,x.H),ht)return Ne;let Se=j.canvas,Fe=`${Se.width}:${Se.height}:${x.L}:${x.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,ge=performance.now();B.ctx||(B.ctx=B.canvas.getContext("2d"));let We={left:x.L,top:x.T,right:x.L+x.W,bottom:x.T+x.H},nt=B.rigid&&B.size===`${Se.width}:${Se.height}`&&Math.abs(x.L-B.left+scrollX-B.sx)<.05&&Math.abs(x.T-B.top+scrollY-B.sy)<.05&&!B.pinned.some(S=>{let fe=S.getBoundingClientRect();return fe.width>0&&fe.height>0&&fe.right>We.left&&fe.left<We.right&&fe.bottom>We.top&&fe.top<We.bottom}),ft=ge-B.at>120,mt=nt&&B.scrolled;B.scrolled=!1;let he=!!B.ctx&&(B.stale||Fe!==B.key&&!nt||!Te&&ft&&!mt);if(clearTimeout(B.timer),B.timer=0,mt&&ft&&!he&&!Te&&ra(S=>B.timer=S,()=>{B.stale=!0,v&&(v.repaint=!0),g&&(g.repaint=!0),b?.wake()}),B.ctx&&he){B.stale=!1,B.key=Fe,B.at=ge,B.size=`${Se.width}:${Se.height}`,B.left=x.L,B.top=x.T,B.sx=scrollX,B.sy=scrollY,(B.canvas.width!==Se.width||B.canvas.height!==Se.height)&&(B.canvas.width=Se.width,B.canvas.height=Se.height),B.ctx.setTransform(1,0,0,1,0,0),B.ctx.clearRect(0,0,Se.width,Se.height),B.ctx.setTransform(j.getTransform());let S={pinned:[],touched:!1,loose:!1};Cr(B.ctx,document.body,{origin:{left:x.L,top:x.T},region:We,skip:fe=>fe===c||fe===h||fe.hasAttribute("data-glass-skip"),onStale:()=>{B.stale=!0,V()},found:S}),B.pinned=S.pinned,B.rigid=!S.loose&&!S.touched}return j.save(),j.setTransform(1,0,0,1,0,0),j.drawImage(B.canvas,0,0),j.restore(),he||Ne},refract:44,magnify:0,dispersion:pe(.12,0,X),blurCenter:.35,blurEdge:2.2,frost:pe(Ft,Ze,X),blur:Ht*X,blurMix:rt.frostMix,live:ht},screenX:C.body.cx,screenY:C.body.cy}},Nn=(x,C)=>({height:C,paint:(B,V)=>{Ks(B,document.body,{left:x.L,top:x.T,width:x.W,height:x.H},V,{skip:X=>X===c||X===h||X.hasAttribute("data-glass-skip"),onStale:Ve})}}),Do=(x,C)=>x.grow&&x.blob?{cx:x.grow.cx-C.L,cy:x.grow.cy-C.T,hx:x.grow.hx,hy:x.grow.hy,radius:x.grow.r,blob:void 0,glow:x.lit&&{...x.lit,x:x.lit.x-x.blob.x,y:x.lit.y-x.blob.y,halo:void 0},screenX:x.grow.cx,screenY:x.grow.cy}:null,Bt=()=>{if(!c||!b)return;let x=b.resolveColor(na(c.parentElement));wn=[x[0],x[1],x[2]];let C=.2126*x[0]+.7152*x[1]+.0722*x[2]>.5;if(vt=C?[1,1,1]:[0,0,0],Ft=ia,Ze=C?rt.tint:rt.darkTint,Ht=rt.blur,Wt=rt.saturation,en=C?[1,1,1]:rt.dark,ht="glassLive"in c.dataset,"glassFill"in c.dataset){let V="glassReady"in c.dataset;V&&delete c.dataset.glassReady;let X=b.resolveColor(getComputedStyle(c).backgroundColor);if(V&&(c.dataset.glassReady=""),X[3]>.02){vt=[X[0],X[1],X[2]],Ft=1;let ue=parseFloat(c.dataset.glassCover??"");Ze=Number.isFinite(ue)?oe(ue,.05,1):fl,en=vt;let j=parseFloat(c.dataset.glassBlur??""),Re=parseFloat(c.dataset.glassSat??"");Number.isFinite(j)&&(Ht=oe(j,0,24)),Number.isFinite(Re)&&(Wt=oe(Re,.5,3)),C=.2126*vt[0]+.7152*vt[1]+.0722*vt[2]>.5}}ht&&(Ht=0),Ut=C;let B=C?"light":"dark";if(c.dataset.glassTone!==B&&(c.dataset.glassTone=B),h){h.dataset.glassTone!==B&&(h.dataset.glassTone=B),_t=parseFloat(getComputedStyle(h).borderTopLeftRadius)||24;let V=`${c.offsetWidth}px`;e&&h.style.width!==V&&(h.style.width=V)}},ro=x=>{let C=x?.parentElement,B=x?.getContext("2d");if(b=So(),!x||!C||!B||!b)return()=>{};let V=b;c=C,C.dataset.glassAnchor="",s&&(C.dataset.glassTempo=s);let X=ma(),ue=[X],j=(Y,ie)=>{let J=Pe()?1:0,bt=!!yn();if(ie)return R.x=P.x=E.x=ce.x=J,R.v=P.v=E.v=ce.v=z.x=z.v=A.x=A.v=0,Mt=!1,tn(J,Y,!0),Ke=[],Xe=null,J||Ge(),Te=!1;if(J&&R.x===0&&!Ae){!Ee&&!G&&f.x<.08&&Et(void 0,void 0,1,!1,!0);for(let m of[...ue,cn])m&&(m.stale=!0);Ke=[],Zt=0}if(u){if(Ae=!!J,J&&!bt)return Te=!0;let m=J?{omega:2*Math.PI/Math.max(a()?Eo.menu.open:Qe.open,.05),zeta:1-oe(Qe.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(a()?Eo.menu.close:Qe.close,.05),zeta:1-oe(Qe.closeBounce,0,.95)};return Te=lt(R,J,m,Y),tn(J,Y,!1),!J&&R.x<=.012&&Math.abs(R.v)<=.15?(R.x=R.v=0,se||(se=!0,tn(0,Y,!0),Ge(),Ve()),Te=!1):se=!1,Te}if(a()){let m=r?Eo.morph:Eo.stretch;Y*=J?m.open:m.close}if(J)T=0,Mt=!1;else if(r&&Xe===null&&R.x>.004&&T<be.closeDelay)return T+=Y,Te=!0;let St=r&&be.closeSoft>.5;if(!J&&Xe===null&&Ke.length>1&&R.x>.004&&!St){let m=(h?.querySelectorAll(Br).length??0)*$e.itemsGap+$e.itemsFade,l=Ke.length-1,O=N=>r?Math.abs(N.open-1)<.012&&Math.abs(N.cross-1)<.012&&N.calm>.95&&Math.abs(N.rc)<.01&&N.drop>.995:N.open>=.995&&N.bridge<=.02&&N.reveal>=m;for(;l>0&&O(Ke[l]);)l--;Xe=Ke[Math.min(l+1,Ke.length-1)].t}if(J&&Xe!==null){let m=Xe;Ke=Ke.filter(l=>l.t<=m),Zt=m,Xe=null,R.v=P.v=E.v=z.v=A.v=0,Ae=R.x>.02}if(Xe!==null){if(Xe-=Y*(r?be.closePace:$e.closeSpeed/Math.max($e.openSpeed,.1)),Xe<=0)return Xe=null,Ke=[],R.x=R.v=P.x=P.v=E.x=E.v=ce.x=ce.v=z.x=z.v=A.x=A.v=0,Ae=Ct=ut=!1,tn(0,Y,!0),Po(),Ge(),Ve(),Te=Mt;let m=Ke.length-2;for(;m>0&&Ke[m].t>Xe;)m--;let l=Ke[m],O=Ke[m+1],N=oe((Xe-l.t)/Math.max(O.t-l.t,1e-4));return R.x=pe(l.open,O.open,N),z.x=pe(l.bridge,O.bridge,N),A.x=pe(l.rc,O.rc,N),P.x=pe(l.cross,O.cross,N),E.x=pe(l.calm,O.calm,N),ce.x=pe(l.drop,O.drop,N),ce.v=0,R.v=P.v=E.v=z.v=A.v=0,Ct=l.snapped,ut=ct,tn(0,Y,!1,pe(l.reveal,O.reveal,N)),Te=!0}if(r){let m={omega:St?be.closeSpeed:be.openSpeed*1.5,zeta:1},l=Math.max(be.weight,.1);J&&!Ae&&(Ae=!0,R.x>.02?q=Math.max(be.openDelay,be.dropDelay):(q=0,A.v+=be.kick/l)),J||(Ae=!1);let O=J===1&&q<be.openDelay;J&&(q+=Y);let N=O||lt(R,J,J?{omega:be.openSpeed,zeta:be.openDamping}:m,Y),Z=O||lt(P,J,J?{omega:be.crossSpeed,zeta:be.crossDamping}:m,Y),le=O||lt(E,J,J?{omega:be.calmSpeed,zeta:1}:m,Y),de=J===1&&q>=be.dropDelay,L=J===1&&!de||lt(ce,de?1:J,J?{omega:be.dropSpeed,zeta:Math.min(be.dropDamping,1)}:m,Y),ne=lt(A,0,J||Mt?{omega:be.swingSpeed/Math.sqrt(l),zeta:Math.min(be.swingDamping,.999)}:m,Y);return ne&&Math.abs(A.x)<.006&&Math.abs(A.v)<.02&&(A.x=A.v=0,ne=!1),tn(J,Y,!1),!J&&Math.max(R.x,P.x,E.x)<.004?((R.x||P.x||E.x)&&(Po(),ne=Mt),R.x=R.v=P.x=P.v=E.x=E.v=ce.x=ce.v=0,ne||(A.x=A.v=0,Mt=!1),(Mt||!se)&&(Ge(),Ve()),se=!Mt,Te=Mt):(se=!1,Te=N||Z||le||ne||L,J&&Te&&Ke.length<1500&&(Zt+=Y,Ke.push({t:Zt,open:R.x,bridge:0,rc:A.x,reveal:Ue,snapped:!1,cross:P.x,calm:E.x,drop:ce.x})),Te)}let Gt=Math.max($e.weight,.1),je=$e.kick/Gt,o=lt(R,J,J?{omega:$e.openSpeed,zeta:$e.openDamping}:{omega:$e.closeSpeed,zeta:.7},Y),i=bt&&(J?R.x<$e.detachAt:!0),p=lt(z,i?1:0,i||!J?xl:Ct?wl:{omega:$e.snapSpeed,zeta:1},Y);J&&!Ae&&R.x>.02&&(Ae=!0,A.v+=je*.5),J||(Ae=Ct=!1),ut&&!ct&&J&&!Ct&&(Ct=!0,A.v+=je),!ut&&ct&&!J&&(A.v+=je*.5),ut=ct;let y=lt(A,0,{omega:$e.recoilSpeed/Math.sqrt(Gt),zeta:Math.min($e.recoilDamping,.999)},Y);y&&Math.abs(A.x)<.006&&Math.abs(A.v)<.02&&(A.x=A.v=0,y=!1);let k=tn(J,Y,!1);return!J&&R.x<.004&&Ge(),Te=o||p||y||k,J&&Te&&Ke.length<1500&&(Zt+=Y,Ke.push({t:Zt,open:R.x,bridge:z.x,rc:A.x,reveal:Ue,snapped:Ct,cross:0,calm:0,drop:0})),Te},Re={canvas:x,ctx:B,dirty:!0,visible:!1,choices:u,pull:!0,grow:1,step:(Y,ie)=>{let J=Pe(),bt=ie||J!==ve&&ae;ve=J;let St=j(Y,bt);return Bo(Y,bt)||St},lens:Y=>{Y&&Bt();let ie=oo();if(!ie||(or(ie),ie.onPanel||ie.grow&&ie.parted&&gt))return null;let{a:J}=ie,bt=r?Math.ceil(Math.abs(be.throw)*be.kick/(Math.sqrt(Math.max(be.weight,.1))*Math.max(be.swingSpeed,1))):0,St=Math.ceil(Math.max(0,ie.stretch.x-1)*J.width*.5),Gt=Math.ceil(Math.max(0,ie.stretch.y-1)*J.height*.5),je={L:Math.floor(J.left-Zo-St),T:Math.floor(J.top-Zo-bt-Gt),W:Math.ceil(J.width+2*(Zo+St))+1,H:Math.ceil(J.height*1.8+2*(Zo+Gt)+bt)+1},o=ie.sc*ie.stretch.x,i=ie.sc*ie.stretch.y;vn(x,"transform-origin",`${J.left+J.width/2-je.L}px ${J.top+J.height/2-je.T}px`),vn(x,"scale",o===1&&i===1?"":o===i?(1/o).toFixed(6):`${(1/o).toFixed(6)} ${(1/i).toFixed(6)}`);let p=pl,y=!!ie.c&&gt&&!ie.parted;return vn(x,"clip-path",y?`inset(${ie.seam.top-je.T-p}px ${je.L+je.W-ie.seam.right-p}px ${je.T+je.H-ie.seam.bottom-p}px ${ie.seam.left-je.L-p}px)`:""),{...nn(je,ie,X,Ve,ie.grow?ie.card:0),reflection:Nn(je,J.height),blob:ie.parted?void 0:ie.blob,...Do(ie,je),share:y?"glass":void 0,left:je.L-J.left-ie.edge.hostLeft,top:je.T-J.top-ie.edge.hostTop}},drawn:()=>{Yt||(Yt=!0,C.dataset.glassReady="")},lost:()=>{Yt=!1,delete C.dataset.glassReady,Re.grow=1,delete C.dataset.glassMorphing,h&&(h.dataset.glassOff=""),Ge()}};v=Re;let Ne=()=>C.matches(":disabled, [aria-disabled='true']"),Se=Y=>{Ne()||Y.button>0||On.has(Y)||(Ee=!0,Et(Y.clientX,Y.clientY),Ve())},Fe=()=>{Ee=!1,Ve()},ge=null,We=Y=>{if(On.has(Y)||Y.button!==0||Y.pointerType==="touch"||!(Y.target instanceof Element))return;let ie=Y.target.closest("[aria-haspopup]");!ie||!C.contains(ie)||ie.matches(":disabled, [data-disabled], [aria-disabled='true']")||ie.getAttribute("aria-expanded")==="true"||Pe()||(Y.stopPropagation(),ge={id:Y.pointerId,control:ie},Se(Y))},nt=Y=>{let ie=ge;if(!ie||Y.pointerId!==ie.id||(ge=null,Ee=!1,Ve(),Y.type!=="pointerup"||!(Y.target instanceof Node)||!ie.control.contains(Y.target)))return;let J=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:Y.pointerId,pointerType:Y.pointerType,isPrimary:Y.isPrimary,button:0,buttons:1,pressure:.5,width:Y.width,height:Y.height,clientX:Y.clientX,clientY:Y.clientY,screenX:Y.screenX,screenY:Y.screenY,ctrlKey:Y.ctrlKey,shiftKey:Y.shiftKey,altKey:Y.altKey,metaKey:Y.metaKey});On.add(J),ie.control.dispatchEvent(J),Ve()},ft=Y=>{Y.pointerType!=="mouse"||Ne()||(Le=!0,Ve())},mt=()=>{Ee=Le=!1,Ve()},he=()=>{ae=!0},S=()=>{ae=!1};addEventListener("keydown",he,{capture:!0}),addEventListener("pointerdown",S,{capture:!0}),C.addEventListener("pointerdown",We,{capture:!0}),addEventListener("pointerup",nt,{capture:!0}),addEventListener("pointercancel",nt,{capture:!0}),C.addEventListener("pointerdown",Se),C.addEventListener("pointerup",Fe),C.addEventListener("pointercancel",Fe),C.addEventListener("pointerenter",ft),C.addEventListener("pointerleave",mt);let fe=new IntersectionObserver(([Y])=>{Re.visible=Y.isIntersecting,Ve()});fe.observe(C);let De=new ResizeObserver(Ve);De.observe(C);let Be=Y=>{if(!(Y.target instanceof Element))for(let ie of[...ue,cn])ie&&(ie.scrolled=!0);v&&(v.repaint=!0),g&&(g.repaint=!0),V.wake()};return addEventListener("scroll",Be,{passive:!0,capture:!0}),V.add(Re),()=>{removeEventListener("keydown",he,{capture:!0}),removeEventListener("pointerdown",S,{capture:!0}),C.removeEventListener("pointerdown",We,{capture:!0}),removeEventListener("pointerup",nt,{capture:!0}),removeEventListener("pointercancel",nt,{capture:!0}),C.removeEventListener("pointerdown",Se),C.removeEventListener("pointerup",Fe),C.removeEventListener("pointercancel",Fe),C.removeEventListener("pointerenter",ft),C.removeEventListener("pointerleave",mt);for(let Y of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])C.style.removeProperty(Y);delete C.dataset.glassAnchor,delete C.dataset.glassMorphing,xe(""),Ee=Le=!1,V.remove(Re),B.clearRect(0,0,x.width,x.height),fe.disconnect(),De.disconnect(),removeEventListener("scroll",Be,{capture:!0});for(let Y of ue)clearTimeout(Y.timer);delete C.dataset.glassReady,delete C.dataset.glassTone,v=null,c=null}},cn=null;return{setTrigger:ro,setPanel:(x,C,B,V=null)=>{yt=V;let X=x?.parentElement,ue=x?.getContext("2d");if(!x||!X||!ue)return()=>{};let j=So();if(!j)return X.dataset.glassOff="",()=>{};b=j,h=X,w=C;let Re=cn=ma(),Ne={canvas:x,ctx:ue,dirty:!0,visible:X.hasAttribute("data-open"),choices:u,step:()=>Te,lens:he=>{he&&Bt();let S=oo();if(!S?.c||S.t<.004&&!Pe())return gt=!1,null;let{a:fe,c:De}=S,Be=Math.floor(Math.min(fe.left,De.left)-Fr),Y=r?d*be.drop:0,ie=Math.floor(Math.min(fe.top,De.top)-Fr-Math.max(Y,0)),J={L:Be,T:ie,W:Math.ceil(Math.max(fe.right,De.right)+Fr-Be),H:Math.ceil(Math.max(fe.bottom,De.bottom)+gl+Math.max(-Y,0)-ie)},bt=S.seam.left-Be,St=S.seam.top-ie,Gt=S.parted||S.morph?void 0:{left:bt,top:St,right:S.seam.right-Be,bottom:S.seam.bottom-ie};if(B&&S.blob){let i=S.body.cx+S.blob.x,p=S.body.cy+S.blob.y;vn(B,"inset",`${(p-S.blob.hy-De.top-S.edge.top).toFixed(1)}px ${(De.right-i-S.blob.hx-S.edge.left).toFixed(1)}px ${(De.bottom-p-S.blob.hy-S.edge.top).toFixed(1)}px ${(i-S.blob.hx-De.left-S.edge.left).toFixed(1)}px`),vn(B,"border-radius",`${S.blob.r.toFixed(1)}px`),vn(B,"opacity",S.out.toFixed(3))}let je=S.parted&&S.blob&&!S.grow?{cx:S.body.cx+S.blob.x-J.L,cy:S.body.cy+S.blob.y-J.T,hx:S.blob.hx,hy:S.blob.hy,radius:S.blob.r,blob:void 0,glow:S.lit&&S.lit.blob?{...S.lit,x:S.lit.x-S.blob.x,y:S.lit.y-S.blob.y,halo:{around:"body",amount:S.out*S.lit.spill}}:void 0,screenX:S.body.cx+S.blob.x,screenY:S.body.cy+S.blob.y}:{},o=!S.parted&&!S.morph&&v?v:void 0;return S.grow?{...nn(J,S,Re,Ve,S.card),...Do(S,J),share:Gt,reflection:S.parted?void 0:Nn(J,fe.height),lightOf:o,left:Be-De.left-S.edge.left,top:ie-De.top-S.edge.top}:{...nn(J,S,Re,Ve,S.parted?1:S.morph?S.card:0),...je,share:Gt,lightOf:o,left:Be-De.left-S.edge.left,top:ie-De.top-S.edge.top}},drawn:()=>{gt||(gt=!0,v&&(v.dirty=!0))},lost:()=>{X.dataset.glassOff=""}};g=Ne;let Se=he=>!!he&&!he.matches("[data-disabled], [aria-disabled='true']"),Fe=he=>{he.button>0||!(he.target instanceof Element)||!Se(he.target.closest(ca))||(Et(he.clientX,he.clientY,1,!0),Ve())},ge=he=>{if(he.key!=="Enter"&&he.key!==" ")return;let S=document.activeElement?.closest(ca)??X.querySelector(`${Br}[data-highlighted]`);if(!Se(S)||!X.contains(S))return;let fe=S.getBoundingClientRect();Et(fe.left+fe.width/2,fe.top+fe.height/2,1,!0),Ve()};X.addEventListener("pointerdown",Fe),X.addEventListener("keydown",ge);let We=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,nt=new MutationObserver(he=>{let S=(X.getAttribute("style")??"").replace(We,"");if(he.every(fe=>fe.attributeName==="style")){he.some(fe=>(fe.oldValue??"").replace(We,"")!==S)&&(v&&(v.repaint=!0),Ne.repaint=!0,j.wake());return}Pe()&&(Ne.visible=!0),Ve()});nt.observe(X,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let ft=new ResizeObserver(Ve);ft.observe(X);let mt=new IntersectionObserver(([he])=>{Ne.visible=he.isIntersecting,Ve()});return mt.observe(X),j.add(Ne),Ve(),()=>{j.remove(Ne),X.removeEventListener("pointerdown",Fe),X.removeEventListener("keydown",ge),ue.clearRect(0,0,x.width,x.height),nt.disconnect(),ft.disconnect(),mt.disconnect(),delete X.dataset.glassTone,g=null,clearTimeout(Re.timer),cn=null,gt=!1,h=null,w=null,yt=null,Ve()}},setTempo:x=>{s=x,c&&(x?c.dataset.glassTempo=x:delete c.dataset.glassTempo)}}}var Rl=":is([role=listbox],[role=menu],[data-glass-list])",kl=":is([role=option],[role=menuitem],[data-glass-item])",xa="position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0",Hr=new WeakMap;function Cl(){if(sa(),typeof document>"u"||document.getElementById("liquid-glass-popup-css"))return;let e=document.createElement("style");e.id="liquid-glass-popup-css",e.textContent=ga,document.head.appendChild(e)}var wa=()=>typeof document<"u"&&document.documentElement.dataset.popup==="kit";function va(e){let t=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');return t&&!t.contains(e)&&!e.contains(t)?t:null}function ya(e,t){if(Hr.has(e))return!0;if(t.dataset.glassHost!==void 0||!e.querySelector(Rl)||!So())return!1;Cl();let n=ba(!1,"stretch","top"),s=(P,E)=>{let q=document.createElement(P);return q.setAttribute("aria-hidden","true"),E&&(q.style.cssText=E),q},a=s("canvas",xa);t.dataset.glassHost="",t.insertBefore(a,t.firstChild);let r=n.setTrigger(a),u=s("canvas",xa),d=s("span"),b=s("span"),c=s("span","position:absolute;inset:0;z-index:-2;visibility:hidden;pointer-events:none");c.className="bt-kit-live",d.dataset.glassHold="",b.dataset.glassCardShadow="",e.dataset.glassPopup="",e.dataset.glassSkip="",e.prepend(c),e.prepend(b),e.prepend(d),e.prepend(u),e.querySelectorAll(kl).forEach((P,E)=>P.style.setProperty("--glass-i",String(E)));let h=t.getBoundingClientRect(),w=e.getBoundingClientRect();e.dataset.side=w.top>=h.top?"bottom":"top";let v=n.setPanel(u,d,b,c);e.dataset.open="";let g=!1,R=()=>{g||(g=!0,z.disconnect(),A.disconnect(),v(),r(),a.remove(),u.remove(),d.remove(),b.remove(),c.remove(),delete t.dataset.glassHost,delete t.dataset.glassAnchor,delete t.dataset.glassTempo,Hr.delete(e))},z=new MutationObserver(()=>{!e.hasAttribute("data-leaving")||e.hasAttribute("data-ending-style")||(delete e.dataset.open,e.dataset.endingStyle="",requestAnimationFrame(()=>requestAnimationFrame(()=>{let P=d.getAnimations(),E=()=>{e.dataset.glassDone="",e.dispatchEvent(new Event("glassdone"))};if(!P.length){E();return}Promise.all(P.map(q=>q.finished.catch(()=>{}))).then(E)})))});z.observe(e,{attributes:!0,attributeFilter:["data-leaving"]});let A=new MutationObserver(()=>{e.isConnected||R()});return A.observe(document.body,{childList:!0,subtree:!0}),Hr.set(e,R),!0}var Jn=null;function Al(e){if(e.hasAttribute("data-unfold")||e.hasAttribute("data-glass-popup"))return;if(wa()){let r=va(e);if(r&&ya(e,r))return}let t=e.offsetWidth,n=e.offsetHeight;if(!t||!n)return;let s=document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]'),a=e.getBoundingClientRect();if(s&&!s.contains(e)&&!e.contains(s)&&a.width>0){let r=s.getBoundingClientRect(),u=t/a.width,d=n/a.height,b=Math.min(t,Math.max(40,r.width*u)),c=Math.min(n,Math.max(32,r.height*d)),h=Math.min(t-b,Math.max(0,(r.left-a.left)*u)),w=(r.top-a.top)*d,v=Math.min(parseFloat(getComputedStyle(s).borderTopLeftRadius)||c/2,c/2,40),g=e.style,R=w>n-c,z=0,A=0,P=0;w<0?(z=0,A=n-c,P=w):R?(z=n-c,A=0,P=(r.bottom-a.bottom)*d):(z=w,A=n-c-w),g.setProperty("--ut0",`${z}px`),g.setProperty("--ur0",`${t-b-h}px`),g.setProperty("--ub0",`${A}px`),g.setProperty("--ul0",`${h}px`),g.setProperty("--urd0",`${v}px`),g.setProperty("--uy0",`${P}px`),R&&e.setAttribute("data-up","");let E=z;g.setProperty("--uf",`inset(${E}px ${t-b-h}px ${n-c-E}px ${h}px round ${v}px)`),document.documentElement.dataset.neck!=="on"&&(s.hasAttribute("aria-haspopup")||s.hasAttribute("data-open"))&&!s.closest(".bt-triplay, .bt-btngroup")&&s.setAttribute("data-held","")}else{let r=getComputedStyle(e).transformOrigin.match(/-?[\d.]+/g);if(!r||r.length<2)return;let u=Math.min(t,Math.max(0,parseFloat(r[0]))),d=Math.min(n,Math.max(0,parseFloat(r[1]))),b=Math.min(64,t),c=Math.min(40,n),h=Math.min(t-b,Math.max(0,u-b/2)),w=Math.min(n-c,Math.max(0,d-c/2));e.style.setProperty("--uf",`inset(${w}px ${t-b-h}px ${n-c-w}px ${h}px round ${Math.min(c,40)/2}px)`),e.setAttribute("data-unfold","melt");return}e.setAttribute("data-unfold","")}var Pl=e=>e instanceof HTMLElement?e.matches(".bt-menu")?[e]:[...e.querySelectorAll(".bt-menu")]:[];function Ma(){document.querySelector(".bt-menu")||document.querySelectorAll("[data-held]").forEach(e=>e.removeAttribute("data-held"))}function Ea(e){typeof document>"u"||(e&&!Jn?(Jn=new MutationObserver(t=>{for(let n of t)n.addedNodes.forEach(s=>Pl(s).forEach(a=>{(a.closest('[data-ui="liquid"]')||document.documentElement.dataset.ui==="liquid")&&Al(a)})),n.removedNodes.length&&Ma()}),Jn.observe(document.body,{childList:!0,subtree:!0})):!e&&Jn&&(Jn.disconnect(),Jn=null,Ma()))}var Qn=null;function Fl(){return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]')}var La=new WeakMap,Nr=null,Tn=null;function Bl(e,t){let n=getComputedStyle(e).clipPath,s=/inset\(([^)]*)\)/.exec(n),a={l:t.left,t:t.top,r:t.right,b:t.bottom};if(!s)return a;let r=s[1].split("round")[0].trim().split(/\s+/),u=(w,v)=>w?w.endsWith("%")?parseFloat(w)/100*v:parseFloat(w)||0:0,[d,b,c,h]=[r[0],r[1]??r[0],r[2]??r[0],r[3]??r[1]??r[0]];return a.t+=u(d,t.height),a.r-=u(b,t.width),a.b-=u(c,t.height),a.l+=u(h,t.width),a}function Sa(e){if(e.hasAttribute("data-glass-popup"))return;if(e.hasAttribute("data-leaving")){Nr&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&tr(e,Nr,"close");return}let t=Fl();if(!t||t.contains(e)||e.contains(t)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=t.closest(".bt-tabbar, .bt-dock")??t,s=n.getBoundingClientRect(),a=t.getBoundingClientRect();requestAnimationFrame(()=>{if(!e.isConnected)return;let r=e.offsetParent,u=r?r.getBoundingClientRect():null,d=new DOMRect((u?u.left+r.clientLeft-r.scrollLeft:0)+e.offsetLeft,(u?u.top+r.clientTop-r.scrollTop:0)+e.offsetTop,e.offsetWidth,e.offsetHeight),b=d.top>=s.bottom-1,c=d.bottom<=s.top+1;if(!b&&!c||(b?d.top-s.bottom:s.top-d.bottom)>80)return;let w={trig:t,bodyEl:n,T:s,TB:a,M:d,dir:b?1:-1};La.set(e,w),Nr=w,tr(e,w,"open")})}function tr(e,t,n){if(Tn&&Tn.menu===e&&Tn.mode===n)return;Tn?.stop();let{bodyEl:s,trig:a,T:r,TB:u,M:d,dir:b}=t,c=s===a?r:u,h=48,w=Math.floor(Math.min(c.left,d.left)-h),v=Math.floor(Math.min(c.top,d.top)-h),g=Math.ceil(Math.max(c.right,d.right)+h),R=Math.ceil(Math.max(c.bottom,d.bottom)+h),z=g-w,A=R-v,P=document.createElement("canvas");P.width=z,P.height=A,P.setAttribute("aria-hidden","true"),P.style.cssText=`position:fixed;left:${w}px;top:${v}px;width:${z}px;height:${A}px;pointer-events:none;z-index:9`;let E=P.getContext("2d");if(!E)return;let q=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ce=(ae,ve)=>{let ye=getComputedStyle(ae).backgroundColor;return q.clearRect(0,0,1,1),q.fillStyle=ye==="rgba(0, 0, 0, 0)"?ve:ye,q.fillRect(0,0,1,1),[...q.getImageData(0,0,1,1).data]},T=ce(e,"rgb(120 120 130 / 0.5)"),se=ce(a,"rgba(0,0,0,0)");se[3]<40&&(se=ce(s,"rgb(120 120 130 / 0.5)")),se[3]<40&&(se=T);let W=(ae,ve)=>Math.min(parseFloat(getComputedStyle(ae).borderTopLeftRadius)||ve,9999),U=Math.min(W(a,12),c.height/2,c.width/2),$=Math.min(W(e,24),d.height/2,d.width/2),D=c.left+c.width/2-w,f=c.top+c.height/2-v,M=c.width/2,F=c.height/2,G=(ae,ve,ye,ke,Te,ct,ut)=>{let Ae=Math.abs(ae-ye)-Te+ut,Ct=Math.abs(ve-ke)-ct+ut;return Math.hypot(Math.max(Ae,0),Math.max(Ct,0))+Math.min(Math.max(Ae,Ct),0)-ut},_=(ae,ve,ye)=>{if(ye<=.05)return Math.min(ae,ve);let ke=Math.max(ye-Math.abs(ae-ve),0)/ye;return Math.min(ae,ve)-ke*ke*ye*.25},re=E.createImageData(z,A),te=re.data;if(document.body.appendChild(P),s===a&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let ae=d.left+d.width/2-(r.left+r.width/2),ve=d.top+d.height/2-(r.top+r.height/2),ye=Math.hypot(ae,ve)||1,ke=Math.abs(ae)/ye,Te=Math.abs(ve)/ye,ct=`${ae>0?"0%":ae<0?"100%":"50%"} ${ve>0?"0%":ve<0?"100%":"50%"}`,ut=1+.1*ke,Ae=1+.1*Te;a.animate([{transform:"none"},{transform:`scale(${ut}, ${Ae})`,offset:.35},{transform:`scale(${1-.03*ke}, ${1-.03*Te})`,offset:.7},{transform:"none"}],{duration:n==="open"?720:360,easing:"ease-out"}),a.style.transformOrigin=ct}let xe=performance.now(),ee=n==="open"?950:460,K=(ae,ve,ye)=>{let ke=Math.min(1,Math.max(0,(ye-ae)/(ve-ae)));return ke*ke*(3-2*ke)},we=64,Ce=!1,Le=()=>{Ce=!0,P.remove(),Tn&&Tn.cv===P&&(Tn=null)};Tn={cv:P,stop:Le,menu:e,mode:n};let Ee=ae=>{if(Ce)return;let ve=Math.min(1,(ae-xe)/ee);if(ve>=1||!e.isConnected||n==="open"&&e.hasAttribute("data-leaving")){Le();return}let ye=n==="open"?ve:1-ve,ke=we*(1-K(.2,1,ye))+.05;n==="close"&&(P.style.opacity=String(1-K(.82,1,ve)));let Te=Bl(e,e.getBoundingClientRect()),ct=Te.l-w,ut=Te.r-w,Ae=Te.t-v,Ct=Te.b-v,Ke=(ct+ut)/2,Zt=(Ae+Ct)/2,Xe=Math.max((ut-ct)/2,.5),gt=Math.max((Ct-Ae)/2,.5),Yt=Math.min($,Xe,gt),H=.8,wn=ye<.5?0+ye*2:1;for(let vt=0;vt<A;vt++)for(let Ft=0;Ft<z;Ft++){let Ze=(vt*z+Ft)*4,ht=G(Ft+.5,vt+.5,D,f,M,F,U);if(ht<=0||ht>ke+2||Ft+.5<D-M||Ft+.5>D+M){te[Ze+3]=0;continue}let yt=G(Ft+.5,vt+.5,Ke,Zt,Xe,gt,Yt);if(yt<=0||yt>ke+2){te[Ze+3]=0;continue}let Ht=_(ht,yt,ke);if(Ht>H){te[Ze+3]=0;continue}let Wt=Math.min(1,Math.max(0,.5-Ht)),en=ht/(ht+yt),Ut=.16+.9*Math.exp(-Math.pow((en-wn)/.22,2)),_t=Math.max(0,1-Math.abs(Ht+.4)/1.2)*Ut,Pe=K(.4,1,en),Ge=se[0]+(T[0]-se[0])*Pe,Ue=se[1]+(T[1]-se[1])*Pe,qe=se[2]+(T[2]-se[2])*Pe,et=se[3]+(T[3]-se[3])*Pe,Rn=Wt*Math.max(et/255,.62);te[Ze]=Ge+(255-Ge)*_t*.6,te[Ze+1]=Ue+(255-Ue)*_t*.6,te[Ze+2]=qe+(255-qe)*_t*.6,te[Ze+3]=Math.round(255*Math.min(1,Rn+_t*.35*(Wt>0?1:.6)))}E.putImageData(re,0,0),requestAnimationFrame(Ee)};requestAnimationFrame(Ee)}function Ta(e){typeof document>"u"||(e&&!Qn?(Qn=new MutationObserver(t=>{for(let n of t){if(n.type==="attributes"){let s=n.target;if(!s.classList.contains("bt-menu"))continue;let a=La.get(s);s.hasAttribute("data-leaving")?a&&tr(s,a,"close"):n.oldValue!==null&&(a?tr(s,a,"open"):Sa(s));continue}n.addedNodes.forEach(s=>{s instanceof HTMLElement&&(s.matches(".bt-menu")?[s]:[...s.querySelectorAll(".bt-menu")]).forEach(Sa)})}}),Qn.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-leaving"],attributeOldValue:!0})):!e&&Qn&&(Qn.disconnect(),Qn=null))}var Ol='input.bt-range:not([aria-label="Seek"])',Zn=new Map,nr=null,Lo=!1;function Dl(e){let t=Number(e.value),n=Number(e.min||0),s=Number(e.max||100);return s<=1&&n>=0?`${Math.round(t/(s||1)*100)}%`:Number(e.step||1)<1?t.toFixed(1):String(Math.round(t))}function Hl(e){if(Zn.has(e)||!e.parentElement||e.disabled)return;let t=e.classList.contains("bt-range-v"),n=()=>{let g=e.style.getPropertyValue("--p0").trim();return g.endsWith("%")?Math.min(1,Math.max(0,parseFloat(g)/100)):0},s=!!e.style.getPropertyValue("--p0"),a=e.parentElement,r=document.createElement("div");r.className=t?"bt-m3s v":"bt-m3s",s&&r.setAttribute("data-c",""),r.setAttribute("aria-hidden","true"),r.innerHTML='<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';let u=document.createElement("b");u.className="bt-m3s-v",getComputedStyle(a).position==="static"&&(a.style.position="relative"),e.after(r);let d=()=>{let g=Number(e.min||0),R=Number(e.max||100),z=R>g?Math.min(1,Math.max(0,(Number(e.value)-g)/(R-g))):0,A=t?e.offsetHeight:e.offsetWidth;r.style.setProperty("--f",String(z)),r.style.setProperty(t?"--H":"--W",`${A}px`),r.style.setProperty("--zp",`${n()*A}px`),u.textContent=Dl(e);let P=e.getBoundingClientRect();t?(u.style.left=`${P.left+P.width/2-18}px`,u.style.top=`${P.bottom-z*P.height}px`):(u.style.left=`${P.left+z*P.width}px`,u.style.top=`${P.top+P.height/2-14-8-44}px`)},b=()=>{t?(r.style.left=`${e.offsetLeft+e.offsetWidth/2}px`,r.style.top=`${e.offsetTop}px`,r.style.height=`${e.offsetHeight}px`):(r.style.left=`${e.offsetLeft}px`,r.style.top=`${e.offsetTop+e.offsetHeight/2}px`,r.style.width=`${e.offsetWidth}px`),d()};b();let c=()=>{r.setAttribute("data-pressed",""),u.className=t?"bt-m3s-v vv on":"bt-m3s-v on",u.isConnected||(e.closest("[data-ui]")??document.body).appendChild(u),d()},h=()=>{r.removeAttribute("data-pressed"),u.className=t?"bt-m3s-v vv":"bt-m3s-v"};e.addEventListener("pointerdown",c),e.addEventListener("input",d),e.addEventListener("change",d),e.addEventListener("keydown",c),e.addEventListener("keyup",h),window.addEventListener("pointerup",h,!0),window.addEventListener("pointercancel",h,!0);let w=new ResizeObserver(b);w.observe(e),w.observe(a);let v=new MutationObserver(d);v.observe(e,{attributes:!0,attributeFilter:["value","min","max","style"]}),e.setAttribute("data-m3s",""),Zn.set(e,{dispose:()=>{w.disconnect(),v.disconnect(),e.removeEventListener("pointerdown",c),e.removeEventListener("input",d),e.removeEventListener("change",d),e.removeEventListener("keydown",c),e.removeEventListener("keyup",h),window.removeEventListener("pointerup",h,!0),window.removeEventListener("pointercancel",h,!0),e.removeAttribute("data-m3s"),r.remove(),u.remove(),Zn.delete(e)}})}var Gr=()=>{for(let[e]of Zn)e.isConnected||Zn.get(e)?.dispose();Lo&&document.querySelectorAll(Ol).forEach(e=>{let t=e.closest("[data-ui]")?.getAttribute("data-ui");t&&Sn(t)?.effects?.includes("m3e-slider")&&Hl(e)})},Ra=e=>{document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach(d=>{d!==e.target&&d.removeAttribute("data-near")});let t=e.target;if(!(t instanceof HTMLInputElement)||t.getAttribute("aria-label")!=="Seek")return;let n=t.getBoundingClientRect(),s=Number(t.min||0),a=Number(t.max||100),r=a>s?(Number(t.value)-s)/(a-s):0;Math.hypot(e.clientX-(n.left+r*n.width),e.clientY-(n.top+n.height/2))<=14?t.setAttribute("data-near",""):t.removeAttribute("data-near")};function ka(e){if(typeof document>"u"||e===Lo){Lo&&Gr();return}Lo=e,Lo?(nr=new MutationObserver(Gr),nr.observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pointermove",Ra,!0),Gr()):(nr?.disconnect(),nr=null,window.removeEventListener("pointermove",Ra,!0),[...Zn.values()].forEach(t=>t.dispose()))}var Nl='input.bt-range[aria-label="Seek"]',Gl="http://www.w3.org/2000/svg",Dn=32,Il=3.2,Ca=5,Aa=7,Pa=8.2,zl=9,Fa=.11,Ir=40,Ba=1.5,$l=40,eo=new Map,To=null,Ro=!1,Wl=0,xn=(e,t={})=>{let n=document.createElementNS(Gl,e);for(let[s,a]of Object.entries(t))n.setAttribute(s,a);return n};function Ul(e){let t=e.parentElement;if(eo.has(e)||!t)return;let n=`m3seek${Wl++}`,s=xn("svg",{class:"bt-m3seek","aria-hidden":"true",height:String(Dn)}),a=xn("defs"),r=xn("mask",{id:n,maskUnits:"userSpaceOnUse"}),u=xn("rect",{fill:"#fff",x:"-20",y:"-20",height:String(Dn+40)}),d=xn("path",{fill:"#000",stroke:"#000","stroke-linejoin":"round"});r.append(u,d),a.append(r);let b=xn("g",{mask:`url(#${n})`}),c=xn("path",{class:"rest",fill:"none","stroke-linecap":"round"}),h=xn("path",{class:"played",fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});b.append(c,h);let w=xn("path",{class:"handle"});s.append(a,b,w),getComputedStyle(t).position==="static"&&(t.style.position="relative"),e.after(s);let v=1,g={bar:4,grow:0,bloom:0,amp:0,rot:0,phase:0},R=NaN,z=!1,A=null,P=!1,E=0,q=0,ce=0,T=4,se=()=>e.hasAttribute("data-playing"),W=()=>{let we=Number(e.min||0),Ce=Number(e.max||100);return Ce>we?Math.min(1,Math.max(0,(Number(e.value)-we)/(Ce-we))):0},U=()=>{let we=parseFloat(getComputedStyle(e).getPropertyValue("--seek-scale"));v=Number.isFinite(we)?Math.min(3,Math.max(.5,we)):1,s.setAttribute("height",String(Dn*v)),ce=e.offsetWidth,s.style.left=`${e.offsetLeft}px`,s.style.top=`${e.offsetTop+e.offsetHeight/2-Dn*v/2}px`,s.setAttribute("width",String(ce)),s.setAttribute("viewBox",`0 0 ${ce} ${Dn*v}`),u.setAttribute("width",String(ce+40)),r.setAttribute("x","-20"),r.setAttribute("y","-20"),r.setAttribute("width",String(ce+40)),r.setAttribute("height",String(Dn*v+40))},$=(we,Ce,Le,Ee,ae)=>{let ve="";for(let ye=0;ye<=120;ye++){let ke=ye/120*Math.PI*2,Te=Le*(1+Ee*Math.cos(zl*(ke+ae)));ve+=`${ye?"L":"M"}${(we+Te*Math.cos(ke)).toFixed(2)} ${(Ce+Te*Math.sin(ke)).toFixed(2)}`}return`${ve}Z`},D=()=>{if(!ce)return;let we=Dn*v/2,Ce=v*(Ca+(Aa-Ca)*g.grow+(Pa-Aa)*g.bloom),Le=Ce*(1+Fa*g.bloom),Ee=Math.min(ce-Le,Math.max(Le,W()*ce));g.bloom>.2&&Number.isFinite(R)&&(g.rot+=(Ee-R)/Ce),R=Ee;let ae=g.bar/2,ve=$(Ee,we,Ce,Fa*g.bloom,g.rot);w.setAttribute("d",ve),d.setAttribute("d",ve),d.setAttribute("stroke-width",String(Il*v*2)),c.setAttribute("d",`M${ae} ${we}L${ce-ae} ${we}`),c.setAttribute("stroke-width",String(g.bar));let ye=`M${ae} ${we+g.amp*Math.sin(2*Math.PI*(ae-g.phase)/Ir)}`;for(let ke=ae+3;ke<Ee;ke+=3)ye+=`L${ke.toFixed(1)} ${(we+g.amp*Math.sin(2*Math.PI*(ke-g.phase)/Ir)).toFixed(2)}`;ye+=`L${Math.max(Ee,ae)} ${(we+g.amp*Math.sin(2*Math.PI*(Ee-g.phase)/Ir)).toFixed(2)}`,h.setAttribute("d",ye),h.setAttribute("stroke-width",String(g.bar))},f=(we,Ce,Le,Ee)=>we+(Ce-we)*(1-Math.exp(-Le/Ee)),M=we=>{E=0;let Ce=Math.min(.05,q?(we-q)/1e3:.016);q=we;let Le={bar:v*(A?T:z&&!P?8:4),grow:P||A?1:0,bloom:A?1:0,amp:se()?Ba:0};g.bar=f(g.bar,Le.bar,Ce,.05),g.grow=f(g.grow,Le.grow,Ce,.06),g.bloom=f(g.bloom,Le.bloom,Ce,.07),g.amp=f(g.amp,Le.amp,Ce,.2),se()&&(g.phase+=Ce*$l),D(),!(Math.abs(g.bar-Le.bar)<.02&&Math.abs(g.grow-Le.grow)<.01&&Math.abs(g.bloom-Le.bloom)<.01&&Math.abs(g.amp-Le.amp)<.01)||se()||A?E=requestAnimationFrame(M):q=0},F=()=>{E||(E=requestAnimationFrame(M))},G=()=>{z=!0,F()},_=()=>{z=!1,P=!1,F()},re=we=>{let Ce=e.getBoundingClientRect(),Ee=Math.hypot(we.clientX-(Ce.left+W()*Ce.width),we.clientY-(Ce.top+Ce.height/2))<=v*Pa+6;Ee!==P&&(P=Ee,F())},te=()=>{A="thumb",T=z&&!P?8:4,F()},xe=()=>{A&&(A=null,F())};e.addEventListener("pointerenter",G),e.addEventListener("pointerleave",_),e.addEventListener("pointermove",re),e.addEventListener("pointerdown",te),e.addEventListener("input",F),e.addEventListener("change",F),window.addEventListener("pointerup",xe,!0),window.addEventListener("pointercancel",xe,!0);let ee=new ResizeObserver(()=>{U(),D()});ee.observe(e),ee.observe(t);let K=new MutationObserver(()=>{U(),F()});K.observe(e,{attributes:!0,attributeFilter:["value","min","max","style","data-playing"]}),e.setAttribute("data-m3seek",""),U(),g.amp=se()?Ba:0,D(),F(),eo.set(e,{dispose:()=>{cancelAnimationFrame(E),ee.disconnect(),K.disconnect(),e.removeEventListener("pointerenter",G),e.removeEventListener("pointerleave",_),e.removeEventListener("pointermove",re),e.removeEventListener("pointerdown",te),e.removeEventListener("input",F),e.removeEventListener("change",F),window.removeEventListener("pointerup",xe,!0),window.removeEventListener("pointercancel",xe,!0),e.removeAttribute("data-m3seek"),s.remove(),eo.delete(e)}})}function Oa(e,t=[]){return e.querySelectorAll("*").forEach(n=>{n.shadowRoot&&(t.push(n.shadowRoot),Oa(n.shadowRoot,t))}),t}function _l(e){for(let t=e;t;){let n=t.closest("[data-ui]");if(n)return n.getAttribute("data-ui");let s=t.getRootNode();t=s instanceof ShadowRoot?s.host:null}return null}var $r=new Set,zr=()=>{for(let[t]of eo)t.isConnected||eo.get(t)?.dispose();if(!Ro)return;let e=[document,...Oa(document)];for(let t of e)t instanceof ShadowRoot&&!$r.has(t)&&($r.add(t),To?.observe(t,{childList:!0,subtree:!0}));for(let t of e)t.querySelectorAll(Nl).forEach(n=>{let s=_l(n);s&&Sn(s)?.effects?.includes("m3e-slider")&&Ul(n)})};function Da(e){if(typeof document>"u"||e===Ro){Ro&&zr();return}Ro=e,Ro?(To=new MutationObserver(zr),To.observe(document.body,{childList:!0,subtree:!0}),zr()):(To?.disconnect(),To=null,$r.clear(),[...eo.values()].forEach(t=>t.dispose()))}var Ha="__turbothemesRangeSettle",Xl=()=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;var ko=e=>{let t=Number(e.dataset.settle);return t>0?t:0},ql=e=>({min:e.min===""?0:Number(e.min),max:e.max===""?100:Number(e.max)}),Co=new WeakMap;function Wr(e,t){let n=String(Number(t.toFixed(4)));if(n===e.value)return;let s=Xl();s?s.call(e,n):e.value=n,e.dispatchEvent(new Event("input",{bubbles:!0}))}function Na(e,t){let{min:n,max:s}=ql(e),a=Math.max(n,Math.min(s,t)),r=Number(e.value),u=Co.get(e);if(u&&cancelAnimationFrame(u),Math.abs(a-r)<1e-6||matchMedia("(prefers-reduced-motion: reduce)").matches){Wr(e,a),e.dispatchEvent(new Event("change",{bubbles:!0}));return}let d=performance.now(),b=c=>{let h=Math.min(1,(c-d)/150),w=1-Math.pow(1-h,3);Wr(e,r+(a-r)*w),h<1?Co.set(e,requestAnimationFrame(b)):(Co.delete(e),Wr(e,a),e.dispatchEvent(new Event("change",{bubbles:!0})))};Co.set(e,requestAnimationFrame(b))}function Ga(){if(typeof document>"u")return;let e=window;if(e[Ha])return;e[Ha]=!0;let t=null;document.addEventListener("pointerdown",s=>{let a=s.target;if(t=a instanceof HTMLInputElement&&a.type==="range"&&ko(a)?a:null,t){let r=Co.get(t);r&&cancelAnimationFrame(r)}},!0);let n=()=>{let s=t;t=null,s&&s.isConnected&&Na(s,Math.round(Number(s.value)/ko(s))*ko(s))};document.addEventListener("pointerup",n,!0),document.addEventListener("pointercancel",n,!0),document.addEventListener("keydown",s=>{let a=s.target;if(!(a instanceof HTMLInputElement)||a.type!=="range"||!ko(a)||s.altKey||s.ctrlKey||s.metaKey)return;let r=s.key==="ArrowUp"||s.key==="ArrowRight"?1:s.key==="ArrowDown"||s.key==="ArrowLeft"?-1:0;if(!r)return;s.preventDefault();let u=ko(a),d=Number(a.value);Na(a,(Math.round(d/u)+r)*u)},!0)}function Ia(e){let t=Sn(e)?.effects??[];hs(t.includes("liquid-glass"));let n=t.includes("liquid-glass")&&document.documentElement.getAttribute("data-glass")==="real";Ls(n),ks(n),Ea(n),Hs(n),Ta(t.includes("liquid-glass")&&document.documentElement.getAttribute("data-neck")==="on"),ms(),Ga(),ka(t.includes("m3e-slider")),Da(t.includes("m3e-slider"))}function Qc(e){return es(e),{sync:Ia}}export{Qc as create};

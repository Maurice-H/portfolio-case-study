import{$ as e,A as t,Bt as n,I as r,J as i,Lt as a,M as o,N as s,R as c,V as l,Y as u,Z as d,_ as f,_t as p,a as m,at as h,b as g,bt as _,c as v,d as y,f as b,g as x,gt as S,h as C,i as w,j as T,k as E,l as D,m as O,n as k,o as A,ot as j,p as M,r as N,s as P,st as F,t as I,v as L,w as R,x as z,y as B,zt as V}from"./three-vendor-kGS1dg4V.js";import{a as ee,i as H,n as U,o as W,r as G,s as K,t as q}from"./index-KOivFgGy.js";var J={class:`ufo-body`},Y={key:0,class:`ufo-glow`},te={class:`drone-x`},ne={class:`drone-y`},re={class:`drone-scale`},ie={class:`drone-rotate`},ae={class:`drone-body`},oe={key:0,class:`drone-pulse`},se={class:`css-particles`},ce=W(c({__name:`CSSBackground`,setup(r){let i=U(),c=q(),l=E(()=>i.phase===G.NAV),u=E(()=>i.phase===G.CONTENT),f=E(()=>c.lightingEnabled),p=E(()=>c.isBlueprintMode),m=e=>{let t=e*1.3%6,n=4+e%4,r=e*8.3%100,i=e*7.1%100,a=2+e%3;return{"--p-delay":`${t}s`,"--p-duration":`${n}s`,left:`${r}%`,top:`${i}%`,width:`${a}px`,height:`${a}px`}};return(r,i)=>(d(),s(`div`,{class:a([`css-background`,{"phase-content":u.value}])},[t(`div`,{class:a([`css-ufo`,{"ufo-visible":l.value,"ufo-blueprint":p.value}])},[t(`div`,J,[i[0]||=t(`div`,{class:`ufo-dome`},null,-1),i[1]||=t(`div`,{class:`ufo-hull`},null,-1),i[2]||=t(`div`,{class:`ufo-ring`},null,-1),f.value?(d(),s(`div`,Y)):o(``,!0)])],2),t(`div`,{class:a([`css-drone`,{"drone-visible":u.value,"drone-blueprint":p.value}])},[t(`div`,te,[t(`div`,ne,[t(`div`,re,[t(`div`,ie,[t(`div`,ae,[f.value?(d(),s(`div`,oe)):o(``,!0),i[3]||=t(`div`,{class:`drone-base`},null,-1),i[4]||=t(`div`,{class:`drone-core`},null,-1),i[5]||=t(`div`,{class:`drone-ring`},null,-1),f.value?(d(),s(R,{key:1},e(8,e=>t(`div`,{key:e,class:`drone-light`,style:n({"--dot-angle":e*45+`deg`,animationDelay:e*.2+`s`})},null,4)),64)):o(``,!0)])])])])])],2),t(`div`,se,[(d(),s(R,null,e(12,e=>t(`span`,{key:e,class:`particle`,style:n(m(e))},null,4)),64))])],2))}}),[[`__scopeId`,`data-v-62909d4b`]]),le=`
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel-like effect: brightest when looking directly through the center
    float viewDot = abs(dot(normal, viewDir));

    // Soft core and subtle aura
    float core = smoothstep(0.7, 1.0, viewDot) * 0.8;
    float aura = smoothstep(0.0, 0.8, viewDot) * 0.2;
    float intensity = core + aura;

    // Vertical fade: vUv.y is 1.0 at the narrow tip (lens), 0.0 at the wide base.
    // By squaring vUv.y, it creates a smooth exponential fade that completely
    // dissipates to 0.0 at the end of the beam!
    float verticalFade = pow(vUv.y, 1.5);

    float alpha = intensity * verticalFade * 0.6;

    gl_FragColor = vec4(uColor, alpha);
  }
`,ue=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`,de=`
  #define PI 3.14159265359
  uniform float uProgress;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float dist = length(p);
    if (dist > 1.0) discard;

    // ── Expanding Wave ──
    // Leading edge: sharp cut off ahead of the wave
    float leadingEdge = smoothstep(uProgress + 0.01, uProgress, dist);

    // Trailing fade: long soft tail behind the wave
    float tailLength = 0.6; // How far the tail stretches backwards
    float trailingFade = smoothstep(uProgress - tailLength, uProgress, dist);
    // Exponential fade makes it look more explosive/natural
    trailingFade = pow(trailingFade, 1.5);

    float wave = leadingEdge * trailingFade;

    // ── Holographic Matrix Grid ──
    float gridScale = 120.0;
    vec2 gridId = floor(p * gridScale);
    vec2 gridUv = fract(p * gridScale);

    // Distance from center of current cell
    float dotDist = length(gridUv - vec2(0.5));

    // Noise to make dots flicker/vary organically
    float noise = random(gridId);

    // Glowing dots
    float dots = smoothstep(0.4, 0.1, dotDist) * (0.3 + 0.7 * noise);

    // Concentric radar rings
    float rings = smoothstep(0.01, 0.0, abs(fract(dist * 12.0) - 0.5));

    // Combine patterns
    float techPattern = max(dots, rings * 0.4);

    // Apply the wave to the pattern
    float alpha = techPattern * wave;

    // Add a solid glowing core ring at the exact leading edge
    float coreRing = smoothstep(uProgress - 0.015, uProgress, dist) * smoothstep(uProgress + 0.015, uProgress, dist);
    alpha += coreRing * 0.8;

    alpha *= smoothstep(1.0, 0.8, dist);
    alpha *= uOpacity;

    gl_FragColor = vec4(uColor, alpha);
  }
`,et=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function tt(e){if(!e?.image)return e;let t=e.image,n=document.createElement(`canvas`);n.width=t.width||1024,n.height=t.height||1024;let r=n.getContext(`2d`,{willReadFrequently:!0});if(!r)return e;try{r.drawImage(t,0,0,n.width,n.height);let i=r.getImageData(0,0,n.width,n.height),a=i.data;for(let e=0;e<a.length;e+=4){let t=a[e],n=a[e+1],r=a[e+2];if(n/(t+n+r||1)>.35&&n>15){let i=Math.min(255,(.299*t+.587*n+.114*r)*2);a[e]=i,a[e+1]=i,a[e+2]=i}}r.putImageData(i,0,0);let o=new b(n);return o.flipY=e.flipY,o.colorSpace=e.colorSpace,o.wrapS=e.wrapS,o.wrapT=e.wrapT,o.magFilter=e.magFilter,o.minFilter=e.minFilter,o.needsUpdate=!0,o}catch(t){return console.error(`Grayscale texture failed:`,t),e}}function X(e,t){let n=e=>{let t=new y;return t.makeEmpty(),e.updateWorldMatrix(!0,!0),e.traverse(e=>{if(e instanceof C&&e.visible&&e.geometry){let n=e.geometry;if(n.boundingBox||n.computeBoundingBox(),n.boundingBox){let r=n.boundingBox.clone();r.applyMatrix4(e.matrixWorld),t.union(r)}}}),t},r=n(e);if(r.isEmpty())return;let i=new z;r.getSize(i);let a=Math.max(i.x,i.y,i.z);if(a===0)return;let o=t/a;e.scale.setScalar(o);let s=n(e),c=new z;s.getCenter(c),e.position.sub(c)}function Z(e){e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material,r=(t.name||``).toLowerCase(),i=(n.name||``).toLowerCase();if(r.includes(`shadow`)||i.includes(`shadow`)||r.includes(`collision`)||r.includes(`proxy`))t.visible=!1;else if(!(n.transparent&&n.opacity<.05)){if(n instanceof f){t.userData.__originalEmissive||(t.userData.__originalEmissive=n.emissive.clone(),t.userData.__hadEmissiveMap=!!n.emissiveMap,t.userData.__originalColor=n.color.clone());let e=n.transparent;if(!e){let e={h:0,s:0,l:0};n.color.getHSL(e),!n.map&&e.l>.85?n.color.setHSL(e.h,e.s,.35):e.l<.15&&n.color.setHSL(e.h,Math.max(e.s,.2),.35),n.emissive.copy(n.color),n.emissiveIntensity=.8,n.userData.isUfoMaterial&&(n.emissiveMap&&!n.userData.__grayscaledEmissive&&(n.emissiveMap=tt(n.emissiveMap),n.userData.__grayscaledEmissive=!0),n.needsUpdate=!0)}n.metalness=e?n.metalness:Math.min(n.metalness,.3),n.roughness=e?n.roughness:Math.max(n.roughness,.4),n.needsUpdate=!0}else if(n instanceof x){let e={h:0,s:0,l:0};n.color.getHSL(e),n.color.setHSL(e.h,e.s,Math.min(e.l*1.5,1)),n.needsUpdate=!0}}})}function Q(e,t){new M(t).getHSL({h:0,s:0,l:0}),e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material;if(!(r instanceof f))return;let i=n.userData.__originalEmissive;if(!i)return;if(r.userData.isUfoMaterial||n.userData.__hadEmissiveMap&&r.emissiveMap){r.emissive.set(t),r.emissiveIntensity=.9,r.needsUpdate=!0;return}let a=(r.name||``).toLowerCase(),o=(n.name||``).toLowerCase(),s=a.includes(`lens`)||a.includes(`glass`)||a.includes(`eye`)||o.includes(`lens`)||o.includes(`glass`)||o.includes(`eye`),c=a.includes(`glow`)||a.includes(`accent`)||a.includes(`light`)||a.includes(`neon`)||a.includes(`ring`)||a.includes(`emitter`)||o.includes(`glow`)||o.includes(`accent`)||o.includes(`light`)||o.includes(`neon`)||o.includes(`ring`)||o.includes(`emitter`);if(s||c){r.emissive.set(t),c&&r.color.set(t),r.emissiveIntensity=1,r.needsUpdate=!0;return}let l={h:0,s:0,l:0};i.getHSL(l);let u=l.h>=.278&&l.h<=.5&&l.s>.1;!u&&n.userData.__originalColor&&(n.userData.__originalColor.getHSL(l),u=l.h>=.278&&l.h<=.5&&l.s>.1),u&&(r.color.set(t),r.emissive.set(t),r.emissiveIntensity=.9,r.needsUpdate=!0)})}var nt=[`object`,`rotation`],rt={key:1,scale:[.15,.15,.15]},it=[`rotation`],at=[`color`],ot={position:[.27,.26,-.1]},st=[`color`,`angle`],ct={position:[-.78,-.67,1.2],rotation:[5,0,0]},lt={key:0,args:[.4,3,16,1,!0]},ut=[`vertex-shader`,`fragment-shader`],dt=[`vertex-shader`,`fragment-shader`],en=.3,tn=c({__name:`DroneEntity`,props:{accentColor:{},lightingEnabled:{type:Boolean}},setup(e,{expose:n}){let r=e,a=p(null),c=p(null),l=p(null),f=p(null),m=p(),g={uColor:{value:new M(r.accentColor)}},v={uProgress:{value:0},uColor:{value:[.063,.725,.506]},uOpacity:{value:0}};h(()=>r.accentColor,e=>{g.uColor.value.set(e);let t=new M(e);v.uColor.value=[t.r,t.g,t.b],a.value&&Q(a.value,e)});let y=new I,b=!1;function x(){b||a.value||(b=!0,y.load(`${K.BASE_URL}models/drone.glb`,e=>{e.scene.traverse(e=>{let t=e;t.isMesh&&t.name.toLowerCase().includes(`plane`)&&(t.visible=!1)}),Z(e.scene),X(e.scene,en),Q(e.scene,r.accentColor),a.value=e.scene},void 0,e=>{console.error(`[DroneEntity] drone.glb not found — using primitive fallback.`,e),b=!1}))}return n({droneRef:c,droneScene:a,droneSpotlightRef:l,droneSpotTargetRef:f,scanRingRef:m,scanUniforms:v,beamUniforms:g,startLoading:function(){x()}}),i(()=>{l.value&&f.value&&(l.value.target=f.value)}),u(()=>{a.value=null}),(n,r)=>(d(),s(R,null,[t(`TresGroup`,{ref_key:`droneRef`,ref:c,position:[0,0,2]},[a.value?(d(),s(`primitive`,{key:0,object:a.value,rotation:[0,Math.PI,0]},null,8,nt)):(d(),s(`TresMesh`,rt,[r[1]||=t(`TresSphereGeometry`,{args:[1,32,32]},null,-1),r[2]||=t(`TresMeshStandardMaterial`,{color:`#333333`,metalness:.8,roughness:.2},null,-1),t(`TresMesh`,{rotation:[Math.PI/2,0,0]},[r[0]||=t(`TresTorusGeometry`,{args:[1.5,.1,12,32]},null,-1),t(`TresMeshBasicMaterial`,{color:e.accentColor},null,8,at)],8,it)])),t(`TresGroup`,ot,[t(`TresSpotLight`,{ref_key:`droneSpotlightRef`,ref:l,color:e.accentColor,intensity:3,angle:Math.PI/12,penumbra:.4,distance:15,decay:2,position:[0,0,0]},null,8,st),t(`TresObject3D`,{ref_key:`droneSpotTargetRef`,ref:f,position:[0,0,0]},null,512),t(`TresMesh`,ct,[e.lightingEnabled?(d(),s(`TresConeGeometry`,lt)):o(``,!0),t(`TresShaderMaterial`,{"vertex-shader":_(ue),"fragment-shader":_(le),uniforms:g,transparent:!0,blending:2,"depth-write":!1,side:2},null,8,ut)])])],512),t(`TresMesh`,{ref_key:`scanRingRef`,ref:m,visible:!1,rotation:[0,0,0]},[r[3]||=t(`TresPlaneGeometry`,{args:[20,20]},null,-1),t(`TresShaderMaterial`,{"vertex-shader":_(et),"fragment-shader":_(de),uniforms:v,transparent:!0,"depth-write":!1,side:2},null,8,dt)],512)],64))}}),nn=`uniform vec2 uMouse;
uniform vec2 uResolution;
uniform float uTime;
uniform float uThemeState;
uniform bool uLightingEnabled;
uniform float uPhase;
uniform vec3 uAccentColor;
uniform vec2 uUfoPosition;
uniform bool uIsMobile;

varying vec2 vUv;

float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  vec3 baseColor = vec3(0.0);
  vec3 lightColor = vec3(0.0);

  if (uLightingEnabled) {
    // Use vUv (0..1) for stable coordinate mapping across devices
    vec2 st = vUv;
    float aspect = uResolution.x / uResolution.y;
    st.x *= aspect;

    // Flipped mouse in WebGL coords
    vec2 mouse = uMouse / uResolution;
    mouse.y = 1.0 - mouse.y;
    mouse.x *= aspect;

    //   NAV phase: UFO Tractor Beam 
    if (uPhase < 0.5) {
      // Use dynamic emitter position from projected UFO coordinates
      vec2 emitterPos = uUfoPosition;
      emitterPos.x *= aspect; 
      
      vec2 toEmitter = st - emitterPos;
      
      if (toEmitter.y < 0.0) { // Drawing below the UFO
        float beamWidth = 2.00; // Wie breit der Strahl unten wird
        float distFromCenter = abs(toEmitter.x) / (abs(toEmitter.y) * beamWidth + 0.05);
        
        // Core = Innerer harter Strahl (x 1.2 macht ihn heller)
        float core = smoothstep(0.30, 0.0, distFromCenter) * 0.6;
        // Aura = Weicher Nebel drumherum
        float aura = smoothstep(0.8, 0.0, distFromCenter) * 0.40;
        
        float verticalFade = smoothstep(0.0, emitterPos.y, st.y);
        
        lightColor += uAccentColor * (core + aura) * verticalFade;
      }
    }

    //   CONTENT phase: custom cursor Cyber-Optic HUD Scanner (Micro)
    if (uPhase > 0.9 && !uIsMobile) {
      vec2 dir = st - mouse;
      float dist = length(dir);
      float angle = atan(dir.y, dir.x);
      
      // 1. GRÖSSE: Still micro
      float outerRadius = 0.025; 
      float coreRadius = 0.003; 
      
      // 2. KERN
      float core = smoothstep(coreRadius, 0.0, dist) * 2.5;
      
      // 3. TECH-RING
      float ring = smoothstep(outerRadius, outerRadius - 0.001, dist) - 
                   smoothstep(outerRadius - 0.001, outerRadius - 0.003, dist);
      float gaps = sin(angle * 8.0 + uTime * -3.0); 
      ring *= smoothstep(0.0, 0.5, gaps) * 1.5; 
      
      // 4. RADAR-SWEEP
      float sweepAngle = fract(angle / 6.28318 + uTime * 1.2); 
      float sweep = sweepAngle * smoothstep(outerRadius, 0.0, dist) * 0.2;
      
      // 5. AMBIENT
      float ambient = smoothstep(0.06, 0.0, dist) * 0.1;
      
      lightColor += uAccentColor * (core + ring + sweep + ambient);
    }

    // Noise/grain (both phases)
    float noise = random(vUv * uTime * 0.1) * 0.03;
    lightColor += noise;
  }

  // Cosmic Void Background: Immer tiefes Schwarz plus das reine Licht.
  // uThemeState ändert nur die *Farbe* des Lichts (wird via uAccentColor gesteuert), 
  // aber niemals den Hintergrund.
  vec3 finalColor = baseColor + lightColor;
  gl_FragColor = vec4(finalColor, 1.0);
}
`,rn=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,an={"render-order":-1},on=[`vertex-shader`,`fragment-shader`],sn=[`position`],cn=c({__name:`EnvironmentLighting`,props:{particleCount:{}},setup(e,{expose:n}){let r=e,i=p(),a=p(),o={uMouse:{value:new g(typeof window<`u`?window.innerWidth/2:600,typeof window<`u`?window.innerHeight/2:400)},uResolution:{value:new g(typeof window<`u`?window.innerWidth:1200,typeof window<`u`?window.innerHeight:800)},uTime:{value:0},uThemeState:{value:0},uLightingEnabled:{value:!0},uPhase:{value:0},uIsMobile:{value:!1},uAccentColor:{value:[.063,.725,.506]},uUfoPosition:{value:new g(.5,.85)}},c=new Float32Array(r.particleCount*3);for(let e=0;e<r.particleCount*3;e++)c[e]=(Math.random()-.5)*6;return n({shaderMaterialRef:i,dustRef:a,uniforms:o}),(e,n)=>(d(),s(R,null,[t(`TresMesh`,an,[n[0]||=t(`TresPlaneGeometry`,{args:[2,2]},null,-1),t(`TresShaderMaterial`,{ref_key:`shaderMaterialRef`,ref:i,"vertex-shader":_(rn),"fragment-shader":_(nn),uniforms:o,"depth-write":!1,"depth-test":!1},null,8,on)]),t(`TresPoints`,{ref_key:`dustRef`,ref:a},[t(`TresBufferGeometry`,{position:[_(c),3]},null,8,sn),n[1]||=t(`TresPointsMaterial`,{color:`#f8fafc`,size:.02,transparent:!0,opacity:.25,"size-attenuation":!0,"depth-write":!1},null,-1)],512),n[2]||=t(`TresDirectionalLight`,{position:[5,10,5],intensity:2},null,-1),n[3]||=t(`TresAmbientLight`,{intensity:.5},null,-1)],64))}}),ln=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    // Circle shape for points
    float r = distance(gl_PointCoord, vec2(0.5));
    if (r > 0.5) discard;

    // Soft edge
    float alpha = (0.5 - r) * 2.0;

    gl_FragColor = vec4(uColor, alpha * uOpacity);
  }
`,un=`
  uniform float uTime;
  uniform float uActivationTime;
  uniform float uPixelRatio;
  attribute float aVelocity;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;

    // Relative time since activation
    float localTime = max(0.0, uTime - uActivationTime);

    // Apply velocity over time and wrap around (simulate modulus operator logic for floats)
    float currentY = pos.y + aVelocity * localTime;

    // wrap logic: starting from -2.0, going up to 4.0, length of 6.0
    float wrappedY = mod(currentY + 2.0, 6.0) - 2.0;
    pos.y = wrappedY;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    // Proper size attenuation logic replicating TresPointsMaterial :size="0.04"
    gl_PointSize = 0.04 * uPixelRatio * (1000.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`,dn=[`object`],er={key:1,scale:[.3,.3,.3]},tr=[`rotation`],nr=[`color`],rr=[`position`,`a-velocity`],ir=[`vertex-shader`,`fragment-shader`],ar=.8,or=150,sr=c({__name:`UfoEntity`,props:{accentColor:{},visible:{type:Boolean}},emits:[`loaded`],setup(e,{expose:n,emit:r}){let a=e,c=r,l=p(null),f=p(null),m=p(),g=S(!1),v=new Float32Array(450),y=new Float32Array(or);for(let e=0;e<or;e++){let t=.2+Math.random()*.8,n=Math.random()*Math.PI*2;v[e*3]=Math.cos(n)*t,v[e*3+1]=-2+Math.random()*4,v[e*3+2]=Math.sin(n)*t,y[e]=2+Math.random()*4}let b={uTime:{value:0},uActivationTime:{value:0},uPixelRatio:{value:typeof window<`u`&&window.devicePixelRatio||1},uColor:{value:new M(a.accentColor)},uOpacity:{value:0}};h(()=>a.accentColor,e=>{b.uColor.value.set(e),l.value&&Q(l.value,e)}),n({ufoRef:f,ufoScene:l,abductionParticlesRef:m,abductionUniforms:b,isTransitioning:g,setTransitioning:function(e){g.value=e}});let x=new I;return i(()=>{x.load(`${K.BASE_URL}models/ufo.glb`,e=>{e.scene.traverse(e=>{let t=e;t.isMesh&&t.material&&(t.material.userData.isUfoMaterial=!0)}),Z(e.scene),X(e.scene,ar),Q(e.scene,a.accentColor),l.value=e.scene,c(`loaded`)},void 0,e=>{console.error(`[UfoEntity] ufo.glb not found — using primitive fallback.`,e),c(`loaded`)})}),u(()=>{l.value=null}),(n,r)=>(d(),s(R,null,[e.visible||g.value?(d(),s(`TresGroup`,{key:0,ref_key:`ufoRef`,ref:f,position:[0,15,0]},[l.value?(d(),s(`primitive`,{key:0,object:l.value},null,8,dn)):(d(),s(`TresMesh`,er,[r[1]||=t(`TresCylinderGeometry`,{args:[1.2,1.5,.4,32]},null,-1),r[2]||=t(`TresMeshStandardMaterial`,{color:`#333333`,metalness:.8,roughness:.2},null,-1),t(`TresMesh`,{position:[0,-.2,0],rotation:[Math.PI/2,0,0]},[r[0]||=t(`TresTorusGeometry`,{args:[1.4,.05,12,32]},null,-1),t(`TresMeshBasicMaterial`,{color:e.accentColor},null,8,nr)],8,tr)]))],512)):o(``,!0),t(`TresPoints`,{ref_key:`abductionParticlesRef`,ref:m,visible:!1},[t(`TresBufferGeometry`,{position:[_(v),3],"a-velocity":[_(y),1]},null,8,rr),t(`TresShaderMaterial`,{"vertex-shader":_(un),"fragment-shader":_(ln),uniforms:b,transparent:!0,blending:2,"depth-write":!1},null,8,ir)],512)],64))}}),cr={springStrength:15,damping:.82,maxFocusDuration:3.2,scanInterval:20,scanDuration:3};function lr(e={}){let t={...cr,...e},n=S(`IDLE`),r=S(0),i=S(0),a=10,o=new z(0,0,-2),s=new z,c=new L,l=new z,u=new z,d=0,f=0,p=null,m=0,h=!1,g=0;function _(e,t,a,o,s){let c=Math.max(.35,Math.min(1,s/1200)),l=s<768,u=(Math.sin(e*.2)*4+Math.sin(e*.5)*2)*c,f=+Math.cos(e*.3)+Math.sin(e*.8)*.5,p=Math.sin(e*.25)*2-3;if(!l&&a&&d>.01){let e=a.x*5*c,t=a.y*3;u=O.lerp(u,e,.85*d),f=O.lerp(f,t,.85*d),p=O.lerp(p,-1.2,.85*d)}let m=e-r.value;if(m>0&&m<i.value){let t=m/i.value,r=t<.5?4*t*t*t:1-(-2*t+2)**3/2,s=Math.sin(r*Math.PI);if(n.value===`CLOSE_VISIT`)p=O.lerp(p,3.8,s),u=O.lerp(u,Math.sin(e*.5)*1.5*c,s),f=O.lerp(f,Math.cos(e*.4)*.5,s);else if(n.value===`DISTANT_PROBE`)p=O.lerp(p,-18,s),u=O.lerp(u,u*1.5,s);else if(!l&&n.value===`FOLLOW_MOUSE`&&!a){let t=o.x*8*c,n=o.y*-5;u=O.lerp(u,t+Math.sin(e*2)*.5,s),f=O.lerp(f,n+Math.cos(e*2)*.5,s),p=O.lerp(p,-1.5,s)}else if(n.value===`LOOPING`){let e=2.5*s,n=t*Math.PI*2;f+=Math.sin(n)*e,p+=(Math.cos(n)-1)*e}}t.set(u,f,p)}function v(e,t,o){if(t)return;let s=o<768,c=Math.random();c<.3?(n.value=`CLOSE_VISIT`,i.value=6):c<.5?(n.value=`DISTANT_PROBE`,i.value=8):c<.75?(n.value=`LOOPING`,i.value=5):(n.value=s?`CLOSE_VISIT`:`FOLLOW_MOUSE`,i.value=10),r.value=e,a=e+i.value+12+Math.random()*8}return{currentManeuver:n,update:function(e){let{elapsed:y,delta:b,focusedElementPos:x,mouseNormalized:S,screenWidth:C}=e,w=Math.max(.35,Math.min(1,C/1200));if(x){x!==p&&(f=y,p=x);let e=+(y-f<t.maxFocusDuration);d=O.lerp(d,e,b*3)}else d=O.lerp(d,0,b*4),p=null;y>a&&v(y,x,C),n.value!==`IDLE`&&y>r.value+i.value&&(n.value=`IDLE`),_(y,l,x,S,C);let T=l.clone().sub(o).multiplyScalar(t.springStrength);s.add(T.multiplyScalar(b));let E=t.damping**(b*60);s.multiplyScalar(E),o.add(s.clone().multiplyScalar(b));let D=Math.sin(y*3.5)*.1,k=o.clone();if(k.y+=D,_(y+.4,u,x,S,C),x&&d>.1){let e=x.x*5*w,t=x.y*3;u.set(e,t,-2)}else n.value===`IDLE`&&(u.x+=S.x*5*.5,u.y+=S.y*-3*.5);let A=o.distanceTo(new z(0,0,5)),j=n.value===`CLOSE_VISIT`&&A<2.5;j&&u.set(0,0,8),c.position.copy(o),c.lookAt(u);let M=-(l.y-o.y)*.8,N=c.rotation.y-(c.userData.lastYaw??c.rotation.y);c.userData.lastYaw=c.rotation.y;let P=Math.atan2(Math.sin(N),Math.cos(N))*1.5;c.rotateX(M),c.rotateZ(P);let F=!1,I=null,L=!1;return y-m>=t.scanInterval&&!h&&(h=!0,g=0,m=y,F=!0),h&&(g+=b,(I=Math.min(g/t.scanDuration,1))>=1&&(h=!1,L=!0,I=null)),{position:k,quaternion:c.quaternion,isVeryClose:j,shouldStartScan:F,scanProgress:I,scanJustCompleted:L}},getState:function(){return{currentManeuver:n,position:o.clone(),velocity:s.clone(),rotationHelper:c,scanActive:h,scanElapsed:g,focusWeight:d}},resetScan:function(){h=!1,g=0},getOrganicFlightPosition:_,triggerManeuver:v}}var ur={uniforms:{tDiffuse:{value:null},amount:{value:.005},angle:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float amount;
    uniform float angle;
    varying vec2 vUv;
    void main() {
      vec2 offset = vec2(cos(angle), sin(angle)) * amount;
      vec4 cr = texture2D(tDiffuse, vUv + offset);
      vec4 cga = texture2D(tDiffuse, vUv);
      vec4 cb = texture2D(tDiffuse, vUv - offset);
      gl_FragColor = vec4(cr.r, cga.g, cb.b, cga.a);
    }
  `},$=new z,dr=c({components:{DroneEntity:tn,EnvironmentLighting:cn,UfoEntity:sr},__name:`WebGLScene`,setup(e){let n=q(),i=U(),a=H(),o=ee(),c=E(()=>n.isBlueprintMode?`#38bdf8`:`#10b981`),l=E(()=>a.gpuTier&&a.gpuTier>=3),u=p(null),f=p(null),y=p(null),b=lr(),x=a.isCiMode?10:l.value?200:50;h(()=>i.phase,(e,t)=>{t===`NAV`&&e===`CONTENT`&&f.value?.setTransitioning(!0)});let{renderer:S,scene:C,camera:T,sizes:P}=D(),F=null,I=null,L=null;j(()=>{let e=S.instance,t=T.activeCamera.value;if(e&&C.value&&t&&!F){F=new m(e);let n=new N(C.value,t);F.addPass(n),I=new A(ur),I.uniforms.amount.value=0,F.addPass(I);let r=()=>{if(F){if(l.value&&!a.isCiMode){let e=new k(new g(P.width.value,P.height.value),.15,.5,.9);F.insertPass(e,1)}l.value&&(L=new w,L.enabled=!1,L.goWild=!1,F.addPass(L))}};typeof requestIdleCallback<`u`?requestIdleCallback(r,{timeout:2e3}):setTimeout(r,500)}}),h([()=>P.width.value,()=>P.height.value],([e,t])=>{F&&F.setSize(e,t);let n=u.value;n?.shaderMaterialRef&&n.shaderMaterialRef.uniforms.uResolution.value.set(e,t)});let z;h(()=>n.isBlueprintMode,()=>{L&&(L.enabled=!0,clearTimeout(z),z=setTimeout(()=>{L&&(L.enabled=!1)},350))});let B=new M;j(()=>{B.set(c.value);let e=u.value;e?.shaderMaterialRef&&(e.shaderMaterialRef.uniforms.uAccentColor.value=[B.r,B.g,B.b])});let V={isNavPhase:!0,isContentPhase:!1,isBlueprintMode:0,lightingEnabled:!0};j(()=>{V.isNavPhase=i.phase===`NAV`,V.isContentPhase=i.phase===`CONTENT`,V.isBlueprintMode=+!!n.isBlueprintMode,V.lightingEnabled=n.lightingEnabled});function W(){setTimeout(()=>{y.value?.startLoading()},500)}let{onBeforeRender:G,render:K}=v(),J=new g(o.rawMouse.x,o.rawMouse.y),Y=0;return K(()=>{F&&F.render()}),G(({elapsed:e,delta:t})=>{let n=f.value?.ufoRef,r=y.value?.droneRef,a=u.value;if(n&&T.activeCamera.value){let r=V.isNavPhase?1.6+Math.sin(e*2)*.1:15,i=1-Math.exp((V.isNavPhase?-2:-3)*t);n.position.y+=(r-n.position.y)*i;let o=n.position.y<10;n.visible=o,!o&&!V.isNavPhase&&f.value?.setTransitioning(!1),o&&a?.shaderMaterialRef&&function(e,t,n){$.copy(e).project(t);let r=($.x+1)/2,i=($.y+1)/2;return n?n.set(r,i):new g(r,i)}(n.position,T.activeCamera.value,a.shaderMaterialRef.uniforms.uUfoPosition.value)}if(r){let n=V.isContentPhase;if(r.visible!==n&&(r.visible=n,!n)){b.resetScan();let e=y.value?.scanRingRef,t=y.value?.scanUniforms;e&&(e.visible=!1,t&&(t.uProgress.value=0,t.uOpacity.value=0))}if(n){let n={x:o.rawMouse.x/P.width.value-.5,y:o.rawMouse.y/P.height.value-.5},a=typeof window<`u`?window.innerWidth:1200,s=b.update({elapsed:e,delta:t,focusedElementPos:i.focusedElementPos,mouseNormalized:n,screenWidth:a});r.position.copy(s.position);let l=1-Math.exp(-3.5*t);r.quaternion.slerp(s.quaternion,l),b.currentManeuver.value===`IDLE`&&y.value?.droneScene&&Q(y.value.droneScene,c.value),s.isVeryClose&&T.activeCamera.value&&r.position.distanceTo(T.activeCamera.value.position)<1.8&&L&&!L.enabled&&Math.random()>.95&&(L.enabled=!0,y.value?.droneScene&&Q(y.value.droneScene,`#ef4444`),setTimeout(()=>{L&&(L.enabled=!1),y.value?.droneScene&&Q(y.value.droneScene,c.value)},400));let u=y.value?.droneSpotlightRef,d=y.value?.droneSpotTargetRef;if(u&&d){u.target=d;let n=s.position.distanceTo(r.position)/t,i=Math.min(n*.1,4),a=s.isVeryClose?5:0;u.intensity=3+i+a+Math.sin(e*8)*.5+Math.sin(e*13)*.3;let o=1+i*.2+a*.5;y.value?.beamUniforms.uColor.value.set(c.value).multiplyScalar(o)}s.shouldStartScan&&L&&(L.enabled=!0,setTimeout(()=>{L&&(L.enabled=!1)},300));let f=y.value?.scanRingRef,p=y.value?.scanUniforms;s.scanProgress!==null&&f&&p&&(f.visible=!0,f.position.copy(r.position),f.position.y-=.5,p.uProgress.value=s.scanProgress,p.uOpacity.value=1-s.scanProgress*s.scanProgress),s.scanJustCompleted&&f&&p&&(f.visible=!1,p.uProgress.value=0,p.uOpacity.value=0)}}let s=f.value?.abductionParticlesRef,l=f.value?.abductionUniforms;if(s&&l&&s.geometry?.attributes?.position){let n=f.value?.ufoRef,r=V.isContentPhase&&n&&n.position.y<8;r&&!s.visible&&(l.uActivationTime.value=e),r?(Y=O.lerp(Y,1,t*10),s.visible=!0):(Y=O.lerp(Y,0,t*5))<.01&&(s.visible=!1),s.visible&&(l.uOpacity.value=Y*.8)}if(l&&(l.uTime.value=e),a?.dustRef&&(a.dustRef.rotation.y+=.05*t,a.dustRef.rotation.x+=.02*t),I){let e=o.rawMouse.x,t=o.rawMouse.y,n=e-J.x,r=t-J.y,i=Math.sqrt(n*n+r*r);J.set(e,t);let a=Math.min(i*5e-5,.005);I.uniforms.amount.value+=(a-I.uniforms.amount.value)*.1}if(!a?.shaderMaterialRef)return;let d=a.shaderMaterialRef.uniforms;d.uTime.value=e,d.uMouse.value.set(o.rawMouse.x,o.rawMouse.y),d.uThemeState.value!==V.isBlueprintMode&&(d.uThemeState.value=V.isBlueprintMode),d.uLightingEnabled.value!==V.lightingEnabled&&(d.uLightingEnabled.value=V.lightingEnabled);let p=(typeof window<`u`?window.innerWidth:1200)<768;d.uIsMobile.value=p;let m=+!!V.isContentPhase,h=1-Math.exp(-4*t);d.uPhase.value+=(m-d.uPhase.value)*h}),(e,a)=>(d(),s(R,null,[a[0]||=t(`TresPerspectiveCamera`,{position:[0,0,5],"look-at":[0,0,0]},null,-1),r(cn,{ref_key:`envRef`,ref:u,"particle-count":_(x)},null,8,[`particle-count`]),r(sr,{ref_key:`ufoEntity`,ref:f,"accent-color":c.value,visible:_(i).phase===`NAV`,onLoaded:W},null,8,[`accent-color`,`visible`]),r(tn,{ref_key:`droneEntity`,ref:y,"accent-color":c.value,"lighting-enabled":_(n).lightingEnabled},null,8,[`accent-color`,`lighting-enabled`])],64))}}),ei={key:0,class:`fixed inset-0 w-full h-full z-50 mix-blend-screen pointer-events-none`},ti=c({__name:`WebGLBackground`,setup(e){let t=H(),n=E(()=>{let e=t.gpuTier||2;return{clearColor:`#000000`,shadows:!1,alpha:!1,shadowMapType:0,outputColorSpace:B,toneMapping:0,antialias:e>=3,pixelRatio:e<3?Math.min(window.devicePixelRatio,1.5):Math.min(window.devicePixelRatio,2),powerPreference:e>=3?`high-performance`:`default`}});return(e,i)=>_(t).isReady&&_(t).isWebGLSupported?(d(),s(`div`,ei,[r(_(P),V(l(n.value)),{default:F(()=>[r(dr)]),_:1},16)])):_(t).isReady?(d(),T(ce,{key:1})):o(``,!0)}});export{ti as default};
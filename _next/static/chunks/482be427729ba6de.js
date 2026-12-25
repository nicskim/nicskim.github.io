(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94573,e=>{"use strict";e.s(["default",0,{lookLimits:{yawDeg:8,pitchDeg:4},enterAt:.76,path:[[0,0,0],[.022,.004,-.18],[.059,.009,-.39],[.082,.016,-.57]],cameraCorridor:[[-.21,0],[.33,0],[.34,-.8],[-.14,-.8]],groundBounds:[[.31,.78],[.51,.748],[.65,.8],[.76,.978],[.19,.978]],hotspots:[{id:"tree",label:"The tree",section:"Apples",title:"In the shade",body:"The biggest tree in the courtyard makes a good place to pause. The apples have their own notes, from the very crisp to the ones I wouldn’t buy twice.",link:"Open the apple notes",href:"/apples/",uv:[.275,.411],depth:9.4,radius:.045},{id:"pots",label:"The blue pot",section:"Recipes",title:"Blue and white",body:"The pots mark the edge of the path. If you’d rather be in the kitchen, the recipe cards are just around the corner.",link:"Browse recipes",href:"/recipes/",uv:[.251,.803],depth:5.96,radius:.026},{id:"hoop",label:"The child with the hoop",section:"Events",title:"Jean in the courtyard",body:"Monet’s son Jean is playing with a hoop. The Events gallery is where I keep notes on going out and having people over.",link:"Visit the Events gallery",href:"/events/#section-content",uv:[.462,.743],depth:4.65,radius:.023},{id:"doorway",label:"The doorway",section:"Journal",title:"By the doorway",body:"Camille is standing among the vines. My journal is the quieter corner of the site.",link:"Read the journal",href:"/journal/",uv:[.811,.574],depth:8.4,radius:.025},{id:"window",label:"The shutters",section:"About",title:"A look inside",body:"A little more about me and why I started Nicole’s Notes.",link:"Read about the project",href:"/about/",uv:[.703,.447],depth:10.85,radius:.02}],discoveries:{hoopTaps:3,doorwayMs:5e3,skyMs:4e3},arrival:[{atMs:300,name:"petals"},{atMs:720,name:"pins"},{atMs:1150,name:"bunny"}]}],73531);var t=e.i(73531);e.s(["default",0,{tree:{bounds:[.1853298611111111,.3241232731137088,.3932291666666667,.6535600425079703],depth:9.55,section:"Apples"},pots:{bounds:[.22569444444444445,.7662061636556854,.2894965277777778,.8544102019128587],depth:5.96,section:"Recipes"},hoop:{bounds:[.455,.75,.496,.923],depth:4.65,section:"Events"},doorway:{bounds:[.7877604166666666,.4760892667375133,.8407118055555556,.7422954303931987],depth:8.4,section:"Journal"},window:{bounds:[.884,.239,.977,.582],depth:7.18,section:"About"}}],49685);var r=e.i(49685);let a={progress:0,yaw:0,pitch:0},o=[2.34,2.34*1482/1210],n=e=>e*Math.PI/180,i=(e,t,r)=>Math.min(r,Math.max(t,e)),l=t.default;function c(e,t,r){let a=!1;for(let o=0,n=r.length-1;o<r.length;n=o++){let[i,l]=r[o],[c,s]=r[n];l>t!=s>t&&e<(c-i)*(t-l)/(s-l)+i&&(a=!a)}return a}function s(e,r){let a=e.length-1,o=i(r,0,1)*a,n=Math.min(a-1,Math.floor(o)),l=o-n,s=e[Math.max(0,n-1)],u=e[n],d=e[n+1],h=e[Math.min(a,n+2)],m=u.map((e,t)=>.5*(2*e+(-s[t]+d[t])*l+(2*s[t]-5*e+4*d[t]-h[t])*l*l+(-s[t]+3*e-3*d[t]+h[t])*l*l*l));return r<=0||c(m[0],m[2],t.default.cameraCorridor)?m:u.map((e,t)=>e+(d[t]-e)*l)}function u(e,t,r){return[(2*e-1)*r/o[0],(1-2*t)*r/o[1],-r]}let d=t.default.hotspots.map(e=>{let t=r.default[e.id],[a,o,n,i]=t.bounds;return{...e,detail:t,world:u((a+n)*.5,(o+i)*.5,t.depth)}});function h(e,r,a=s(t.default.path,r.progress)){var n,i,l;let c,u,d,m,f,p=(n=e.map((e,t)=>e-a[t]),i=r.yaw,l=r.pitch,c=Math.cos(i),u=Math.sin(i),d=Math.cos(l),m=Math.sin(l),f=-u*n[0]+c*n[2],[c*n[0]+u*n[2],d*n[1]+m*f,-m*n[1]+d*f]);return p[2]>-.1?null:[(1+-(o[0]*p[0]/p[2]))*.5,(1- -(o[1]*p[1]/p[2]))*.5]}let m={zoom:1,x:.5,y:.5},f=[4.08,5.7,8,29.1];function p(e){if(0===e.progress&&0===e.yaw&&0===e.pitch)return m;let r=s(t.default.path,e.progress),a=.022*i(.85*e.progress+5*Math.abs(e.yaw)+3*Math.abs(e.pitch),0,1),o=0,n=0,l=1,c=1;for(let t of f){let[i,s,d,m]=[[a,a],[1-a,a],[a,1-a],[1-a,1-a]].map(([a,o])=>h(u(a,o,t),e,r));o=Math.max(o,i[0],d[0]),c=Math.min(c,s[0],m[0]),n=Math.max(n,i[1],s[1]),l=Math.min(l,d[1],m[1])}let d=Math.max(1,1/Math.max(c-o-.004,.55),1/Math.max(l-n-.004,.55)),p=.5/d;return{zoom:d,x:i(.5,o+p,c-p),y:i(.5,n+p,l-p)}}function E(e){return{zoom:1+(e.zoom-1)*.32,x:.5+(e.x-.5)*.32,y:.5+(e.y-.5)*.32}}function T(e,t,r=m){let a=h(e,t);return a?[.5+(a[0]-r.x)*r.zoom,.5+(a[1]-r.y)*r.zoom]:null}let x=`
 vec3 viewTurn(vec3 p,vec2 aim){
  float cy=cos(aim.x),sy=sin(aim.x),cp=cos(aim.y),sp=sin(aim.y);
  float z=-sy*p.x+cy*p.z;
  return vec3(cy*p.x+sy*p.z,cp*p.y+sp*z,-sp*p.y+cp*z);
 }
`,g=e=>1.52/Math.max(.115,(e-.466)/(1482/1210*1.17))-.024,v=[[.444,.814],[.432,.816],[.419,.827],[.413,.845],[.412,.856],[.413,.875],[.421,.894],[.432,.906],[.443,.911]],R=function(e,r,n){let l=E(p(n));e=l.x+(e-.5)/l.zoom,r=l.y+(r-.5)/l.zoom;let d=s(t.default.path,n.progress),h=u(e,r,1),m=Math.cos(n.pitch),f=Math.sin(n.pitch),x=Math.cos(n.yaw),g=Math.sin(n.yaw),v=m*h[1]-f*h[2],R=f*h[1]+m*h[2],b=[x*h[0]-g*R,v,g*h[0]+x*R],y=-(.5-.466)/(o[1]/2),A=(-1.52+y*d[2]-d[1])/(b[1]-y*b[2]);if(A<=0||A>26)return null;let w=T(d.map((e,t)=>e+b[t]*A),a);return w&&c(w[0],w[1],t.default.groundBounds)?i((.957-w[1])/.195,0,1):null},b=[.451,.863,4.98],y=e=>({progress:i(e.progress,0,1),yaw:i(e.yaw,-n(t.default.lookLimits.yawDeg),n(t.default.lookLimits.yawDeg)),pitch:i(e.pitch,-n(t.default.lookLimits.pitchDeg),n(t.default.lookLimits.pitchDeg))});e.s(["$",()=>g,"D",()=>m,"E",()=>d,"J",()=>s,"K",()=>a,"M",()=>x,"O",()=>i,"P",()=>u,"S",()=>l,"T",()=>E,"U",()=>p,"V",()=>v,"W",()=>R,"h",()=>n,"k",()=>T,"r",()=>b,"y",()=>y],94573)},34602,e=>{"use strict";let t=`
 attribute vec2 unit; varying vec2 sampleAt;
 void main(){sampleAt=unit*.5+.5; gl_Position=vec4(unit,0.,1.);}
`,r=`
 #ifdef GL_FRAGMENT_PRECISION_HIGH
 precision highp float;
 #else
 precision mediump float;
 #endif
 varying vec2 sampleAt;
 uniform sampler2D painting, grade, depthMap;
 uniform vec2 px;
 uniform vec3 air, shadow;
 uniform vec4 strength;
 uniform float radius, amount, hasDepth;
 float lum(vec3 v){return dot(v,vec3(.2126,.7152,.0722));}
 vec3 at(vec2 xy){return texture2D(painting,xy).rgb;}
 float distanceAt(vec2 xy){return .1/max(.0025,1.0025-texture2D(depthMap,xy).r);}
 vec3 mapColor(vec3 color){
  vec3 x=clamp(color,0.,1.)*15.;
  float b=floor(x.b);
  vec2 coord=vec2((b*16.+x.r+.5)/256.,(x.g+.5)/16.);
  vec2 next=vec2(min(b+1.,15.)*16./256.+(x.r+.5)/256.,coord.y);
  return mix(texture2D(grade,coord).rgb,texture2D(grade,next).rgb,fract(x.b));
 }
 void quadrant(vec2 x, vec2 a, vec2 b, vec3 center, inout vec3 accum, inout float weights){
   vec3 n1=at(x+a*.78),n2=at(x+b*.57),n3=at(x+(a*.87+b*.65)),n4=at(x+(a*.48+b*.30));
   vec3 mean=(center+n1+n2+n3+n4)*.2;
   vec3 variance=max((center*center+n1*n1+n2*n2+n3*n3+n4*n4)*.2-mean*mean,vec3(0.));
   float w=1./(.018+dot(variance,vec3(2.,3.,2.))*40.);
   accum+=mean*w; weights+=w;
 }
 void main(){
  vec2 x=sampleAt;
  vec3 raw=at(x);
  // Local structure controls the angle and the elongation of the brush footprint.
  vec2 g=vec2(lum(at(x+vec2(px.x*1.5,0.)))-lum(at(x-vec2(px.x*1.5,0.))),
             lum(at(x+vec2(0.,px.y*1.5)))-lum(at(x-vec2(0.,px.y*1.5))));
  float edge=length(g);
  vec2 normal=normalize(g+vec2(.004,.008));
  vec2 tangent=vec2(-normal.y,normal.x);
  vec2 a=tangent*px*radius;
  vec2 b=normal*px*radius*mix(.72,.36,smoothstep(.02,.17,edge));
  vec3 sum=vec3(0.);float w=0.;
  quadrant(x,a,b,raw,sum,w);quadrant(x,-a,b,raw,sum,w);
  quadrant(x,a,-b,raw,sum,w);quadrant(x,-a,-b,raw,sum,w);
  vec3 color=mix(raw,sum/max(.0001,w),strength.x*mix(1.08,.56,smoothstep(.04,.20,edge)));
  color=mix(color,mapColor(color),strength.y);
  if(hasDepth>.5){
   float d=distanceAt(x);
   float d2=distanceAt(x-3.*vec2(px.x,px.y));
   float d3=distanceAt(x+4.*vec2(px.x,0.));
   float touch=clamp((d-min(d2,d3))*.7,0.,1.)*(1.-smoothstep(14.,21.,d));
   color=mix(color,color*.80+shadow*.13,touch*.25);
   color=mix(color,air,smoothstep(7.,30.,d)*strength.z);
  }
  // Weave and grain are stationary in pixel space; strokes follow image structure.
  vec2 p=gl_FragCoord.xy;
  float weave=sin(p.x*1.9)*sin(p.y*1.7)*.27+sin(p.x*.94+p.y*.17)*.095;
  float grain=fract(sin(dot(mod(p,vec2(419.,389.)),vec2(12.9898,78.233)))*43758.5453)-.5;
  vec2 local=fract(p/19.)-.5;
  float strokes=sin(dot(local,normal)*30.+grain*.75)*max(0.,.48-length(local))*.42;
  float surface=(weave+grain*.48+strokes)*strength.w;
  color+=surface;
  gl_FragColor=vec4(mix(raw,color,amount),1.);
 }
`,a=async function(e,a,o){let n=e.createFramebuffer(),i=e.createTexture(),l=e.createTexture(),c=e.createRenderbuffer(),s=e.createBuffer(),u=e.createProgram(),d=e.getExtension("WEBGL_depth_texture")?e.createTexture():null,h=!1,m=-1,f=-1,p=!1,E=[],T=()=>{for(let t of(e.deleteFramebuffer(n),e.deleteTexture(i),e.deleteTexture(l),e.deleteTexture(d),e.deleteRenderbuffer(c),e.deleteBuffer(s),e.deleteProgram(u),E))e.deleteShader(t)};if(!n||!i||!l||!c||!s||!u)throw T(),Error("Scene look could not allocate resources");let x=(t,r)=>{e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r)};try{for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let t=e.createShader(a);if(!t)throw Error("Scene look shader unavailable");if(E.push(t),e.shaderSource(t,o),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??"Scene look shader failed");e.attachShader(u,t)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS))throw Error("Scene look shader link failed");let g=await createImageBitmap(o,{premultiplyAlpha:"none",colorSpaceConversion:"none"});x(l,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,g),g.close(),x(i,e.LINEAR),d&&x(d,e.NEAREST),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.useProgram(u);let v=e.getAttribLocation(u,"unit"),R=e.getUniformLocation(u,"px"),b=e.getUniformLocation(u,"hasDepth"),y=e.getUniformLocation(u,"radius"),A=e.getUniformLocation(u,"amount");return e.uniform1i(e.getUniformLocation(u,"painting"),0),e.uniform1i(e.getUniformLocation(u,"grade"),1),e.uniform1i(e.getUniformLocation(u,"depthMap"),2),e.uniform3fv(e.getUniformLocation(u,"air"),a.air),e.uniform3fv(e.getUniformLocation(u,"shadow"),a.groundShadow),e.uniform4f(e.getUniformLocation(u,"strength"),a.brushStrength,a.gradeStrength,a.atmosphereStrength,a.canvasStrength),{begin:(t,r)=>(e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,n),(t!==m||r!==f)&&(m=t,f=r,e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),h=!1,d&&(e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT,t,r,0,e.DEPTH_COMPONENT,e.UNSIGNED_SHORT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,d,0),h=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),h||(e.bindRenderbuffer(e.RENDERBUFFER,c),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,t,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,c)),p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),p||e.bindFramebuffer(e.FRAMEBUFFER,null),p),end(t,r){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.useProgram(u),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,h?d:i),e.uniform2f(R,1/m,1/f),e.uniform1f(b,+!!h),e.uniform1f(y,t?a.radiusPx.mobile:a.radiusPx.desktop),e.uniform1f(A,r),e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(v),e.vertexAttribPointer(v,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)},dispose:T}}catch(e){throw T(),e}};e.s(["D",()=>a,"Y",()=>r])}]);
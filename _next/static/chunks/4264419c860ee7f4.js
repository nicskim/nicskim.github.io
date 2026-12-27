(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,34602,e=>{"use strict";let t=`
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
`,a=async function(e,a,o){let i=e.createFramebuffer(),n=e.createTexture(),l=e.createTexture(),c=e.createRenderbuffer(),f=e.createBuffer(),s=e.createProgram(),m=e.getExtension("WEBGL_depth_texture")?e.createTexture():null,u=!1,d=-1,E=-1,h=!1,T=[],p=()=>{for(let t of(e.deleteFramebuffer(i),e.deleteTexture(n),e.deleteTexture(l),e.deleteTexture(m),e.deleteRenderbuffer(c),e.deleteBuffer(f),e.deleteProgram(s),T))e.deleteShader(t)};if(!i||!n||!l||!c||!f||!s)throw p(),Error("Scene look could not allocate resources");let g=(t,r)=>{e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r)};try{for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let t=e.createShader(a);if(!t)throw Error("Scene look shader unavailable");if(T.push(t),e.shaderSource(t,o),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??"Scene look shader failed");e.attachShader(s,t)}if(e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw Error("Scene look shader link failed");let x=await createImageBitmap(o,{premultiplyAlpha:"none",colorSpaceConversion:"none"});g(l,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,x),x.close(),g(n,e.LINEAR),m&&g(m,e.NEAREST),e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.useProgram(s);let b=e.getAttribLocation(s,"unit"),v=e.getUniformLocation(s,"px"),R=e.getUniformLocation(s,"hasDepth"),U=e.getUniformLocation(s,"radius"),_=e.getUniformLocation(s,"amount");return e.uniform1i(e.getUniformLocation(s,"painting"),0),e.uniform1i(e.getUniformLocation(s,"grade"),1),e.uniform1i(e.getUniformLocation(s,"depthMap"),2),e.uniform3fv(e.getUniformLocation(s,"air"),a.air),e.uniform3fv(e.getUniformLocation(s,"shadow"),a.groundShadow),e.uniform4f(e.getUniformLocation(s,"strength"),a.brushStrength,a.gradeStrength,a.atmosphereStrength,a.canvasStrength),{begin:(t,r)=>(e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,i),(t!==d||r!==E)&&(d=t,E=r,e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),u=!1,m&&(e.bindTexture(e.TEXTURE_2D,m),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT,t,r,0,e.DEPTH_COMPONENT,e.UNSIGNED_SHORT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,m,0),u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),u||(e.bindRenderbuffer(e.RENDERBUFFER,c),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,t,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,c)),h=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),h||e.bindFramebuffer(e.FRAMEBUFFER,null),h),end(t,r){e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.useProgram(s),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,u?m:n),e.uniform2f(v,1/d,1/E),e.uniform1f(R,+!!u),e.uniform1f(U,t?a.radiusPx.mobile:a.radiusPx.desktop),e.uniform1f(_,r),e.bindBuffer(e.ARRAY_BUFFER,f),e.enableVertexAttribArray(b),e.vertexAttribPointer(b,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)},dispose:p}}catch(e){throw p(),e}};e.s(["D",()=>a,"Y",()=>r])},9908,e=>{"use strict";var t=e.i(94573),r=e.i(34602);let a=`
 attribute vec2 quad; varying vec2 spriteUV;
 uniform vec3 eye, origin;uniform vec2 lens, scale, aim;
 ${t.M}
 uniform mediump float groundPlane;uniform float face;
 void main(){
  vec3 at=origin;
  at.x+=(quad.x-.5)*scale.x;
  if(groundPlane>.5){at.z+=(quad.y-.5)*scale.y;}else{at.y+=(.81-quad.y)*scale.y;}
  vec3 p=viewTurn(at-eye,aim);
  float d=-p.z;
  gl_Position=vec4(p.x*lens.x,p.y*lens.y,d*1.005-.2,d);
  spriteUV=vec2(face<0.?1.-quad.x:quad.x,quad.y);
 }
`,o=`
 precision mediump float;
 varying vec2 spriteUV; uniform sampler2D sheet;
 uniform vec2 grid, tile, nextTile;
 uniform vec3 hue, warmRim; uniform mediump float groundPlane;uniform float opacity, border, fraction, halo, brighten;
 void main(){
  if(groundPlane>.5){
   vec2 p=(spriteUV-.5)*2.;
   float alpha=.56*exp(-3.8*dot(p,p))*(1.-smoothstep(.58,1.,length(p)))*opacity;
   if(alpha<.005)discard;
   gl_FragColor=vec4(hue,alpha);
  }else{
   vec2 uv=clamp(spriteUV,vec2(.008),vec2(.992));
   vec4 a=texture2D(sheet,(uv+tile)/grid);
   vec4 b=texture2D(sheet,(uv+nextTile)/grid);
   float alpha=mix(a.a,b.a,fraction);
   vec4 color=vec4(mix(a.rgb*a.a,b.rgb*b.a,fraction)/max(.001,alpha),alpha);
   if(halo>.0){
    // A shallow, warm diffusion around painted pixels, not a bright outline.
    vec2 r=vec2(.056)/grid, q=(uv+tile)/grid;
    float bloom=(texture2D(sheet,q+vec2(r.x,0.)).a+texture2D(sheet,q-vec2(r.x,0.)).a+
      texture2D(sheet,q+vec2(0.,r.y)).a+texture2D(sheet,q-vec2(0.,r.y)).a)*.19;
    bloom+=(texture2D(sheet,q+r*.69).a+texture2D(sheet,q-r*.69).a+
      texture2D(sheet,q+vec2(r.x,-r.y)*.69).a+texture2D(sheet,q+vec2(-r.x,r.y)*.69).a)*.06;
    float rim=max(0.,bloom-alpha*.84)*halo;
    float coverage=alpha+rim*(1.-alpha);
    if(coverage<.010)discard;
    gl_FragColor=vec4((mix(color.rgb,warmRim,brighten)*alpha+warmRim*rim*(1.-alpha))/coverage,coverage*opacity);
   }else{
    if(color.a<border)discard;
    gl_FragColor=vec4(mix(color.rgb,warmRim,brighten),color.a*opacity);
   }
  }
 }
`;function i(e){let t=(e%6.3+6.3)%6.3,r=(e,t,r)=>{let a,o=Math.min(1,Math.max(0,e/t));if(o<=0||o>=1)return{advance:o,phase:0,active:!1};let i=o*r,n=i%1;return{advance:(Math.floor(i)+(a=Math.min(1,Math.max(0,n)))*a*(3-2*a))/r,phase:n,active:!0}},a=r(t-.55,1.5,2),o=r(t-4.07,1.75,2),i=a.advance-o.advance,n=o.active?o.phase:a.phase,l=a.active||o.active,c=l?.103*Math.pow(Math.sin(Math.PI*n),1.65):0,f=l?Math.pow(.5*Math.cos(2*Math.PI*n)+.5,4)*Math.sin(Math.PI*n)*.12:0,s=-5.8+.55*i,m=-1.52+-((.5-.466)*s)/(1482/1210*1.17),u=2*e*Math.PI/4.7;return{rabbit:[-1.31+.62*i,m+c,s],rabbitShadow:[-1.36+.62*i,m+.016,s+.042],rabbitFrame:15*n,rabbitFace:t>=4.07&&t<6.05?-1:1,rabbitLift:c,rabbitCompress:f,butterfly:[.86+.33*Math.sin(u),-.7+.2*Math.sin(1.7*u+.5)+.035*Math.sin(14*e),-5.15+.32*Math.cos(u)],butterflyFrame:Math.floor(16*e*5)%16,butterflyFace:0>Math.cos(u)?-1:1,flowerBend:.68*Math.max(0,Math.cos(u-1.35))}}let n=`
 attribute vec3 position; varying vec3 projector;
 uniform vec3 eye; uniform vec2 lens; uniform vec3 breeze; uniform vec2 aim;
 ${t.M}
 void main(){
   vec3 p = position - eye;
   float flex = smoothstep(-1.17,1.9,position.y);
   float canopy = sin(breeze.x*1.40+position.y*.85+position.x*.63)*.62+sin(breeze.x*.75+position.z*.8)*.38;
   p.x += breeze.y*flex*flex*canopy;
   p.z += breeze.y*flex*sin(breeze.x*.71+position.x)*.28;
   p.y += breeze.z*exp(-pow((position.x-.92)*1.5,2.)-pow((position.z+5.25)*.92,2.));
   p=viewTurn(p,aim);
   float d = -p.z;
   gl_Position = vec4(p.x*lens.x,p.y*lens.y,d*1.005-.2,d);
   projector=vec3(position.x*lens.x, position.y*lens.y, -position.z);
 }`,l=`
 precision mediump float;
 varying vec3 projector; uniform sampler2D paint; uniform float border; uniform vec4 crop; uniform vec2 edgeBlend; uniform vec4 attention;
 void main(){
  vec2 source = vec2(.5 + .5*projector.x/projector.z, .5 - .5*projector.y/projector.z);
  vec2 paintUV=(source-crop.xy)/(crop.zw-crop.xy);
  vec4 color=texture2D(paint,paintUV);
  if(color.a<border) discard;
  // Blend along the artwork edge, before projection. Each layer carries
  // its feather with it as the camera moves; the fill remains behind it.
  if(edgeBlend.x>.001){
   vec2 fromEdge=min(source,vec2(1.)-source);
   if(edgeBlend.y<.5){
    float edge=smoothstep(0.,edgeBlend.x,fromEdge.x)
             * smoothstep(0.,edgeBlend.x*.72,fromEdge.y);
    if(border>.5 && edge<.999) discard;
    color.a*=edge;
   } else {
    float softness=1.-smoothstep(-.075,.085,min(fromEdge.x,fromEdge.y));
    if(softness>.012){
     vec2 d=vec2(.018,.019)*softness/(crop.zw-crop.xy);
     vec3 soft=color.rgb*.24;
     soft+=texture2D(paint,paintUV+vec2(d.x,d.y*.52)).rgb*.19;
     soft+=texture2D(paint,paintUV-vec2(d.x,d.y*.52)).rgb*.19;
     soft+=texture2D(paint,paintUV+vec2(d.x*.52,-d.y)).rgb*.19;
     soft+=texture2D(paint,paintUV-vec2(d.x*.52,-d.y)).rgb*.19;
     color.rgb=mix(color.rgb,soft,softness);
    }
   }
  }
  float lift=exp(-4.*pow(length(source-attention.xy)/max(.001,attention.z),2.))*attention.w;
  gl_FragColor=vec4(mix(color.rgb,color.rgb*.78+vec3(.82,.79,.67)*.22,lift),color.a);
 }`,c=async function(e,c,f="/scenes/garden/"){let s=e.getContext("webgl",{alpha:!1,antialias:!1,depth:!0,failIfMajorPerformanceCaveat:!1});if(!s)throw Error("WebGL unavailable");let m=async(e,t)=>{let r=await fetch(f+e,{signal:c});if(!r.ok)throw Error("The garden assets are not available.");return t(r)},[u,d]=await Promise.all([m("scene.json",e=>e.json()),m("camera.json",e=>e.json())]),E=s.createProgram();if(!E)throw Error("Could not allocate shader program");let h=[],T=[],p=[],g=null,x=null,b="left_trees",v=()=>{for(let e of(x?.dispose(),g?.dispose(),T))s.deleteBuffer(e);for(let e of p)s.deleteTexture(e);for(let e of h)s.deleteShader(e);s.deleteProgram(E)};try{for(let[e,t]of[[s.VERTEX_SHADER,n],[s.FRAGMENT_SHADER,l]]){let r=s.createShader(e);if(!r)throw Error("Could not allocate shader");if(h.push(r),s.shaderSource(r,t),s.compileShader(r),!s.getShaderParameter(r,s.COMPILE_STATUS))throw Error(s.getShaderInfoLog(r)??"Invalid shader");s.attachShader(E,r)}if(s.linkProgram(E),!s.getProgramParameter(E,s.LINK_STATUS))throw Error("The garden shader could not be linked");s.useProgram(E);let U=s.getAttribLocation(E,"position"),_=s.getUniformLocation(E,"eye"),A=s.getUniformLocation(E,"lens"),w=s.getUniformLocation(E,"border"),M=s.getUniformLocation(E,"crop"),y=s.getUniformLocation(E,"breeze"),D=s.getUniformLocation(E,"aim"),F=s.getUniformLocation(E,"attention"),L=[2*d.focalWidth,2*d.focalWidth*d.imageSize[0]/d.imageSize[1]],P=s.getUniformLocation(E,"edgeBlend");s.uniform2fv(A,L),s.uniform1i(s.getUniformLocation(E,"paint"),0);let[S,...B]=await Promise.all([m(u.geometry,e=>e.arrayBuffer()),...u.layers.map(e=>m(e.texture,e=>e.blob()))]);function R(e,t){let r=u.accessors[e],a=u.views[r.bufferView],o=s.createBuffer();if(!o)throw Error("Could not allocate geometry");return T.push(o),s.bindBuffer(t,o),s.bufferData(t,new Uint8Array(S,a.byteOffset,a.byteLength),s.STATIC_DRAW),o}c.throwIfAborted();let I=[];for(let e=0;e<u.layers.length;e++){c.throwIfAborted();let t=u.layers[e],r=await createImageBitmap(B[e],{premultiplyAlpha:"none",colorSpaceConversion:"none"}),a=s.createTexture();if(!a)throw r.close(),Error("Could not allocate texture");p.push(a),s.bindTexture(s.TEXTURE_2D,a),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,r),r.close(),I.push({id:t.id,texture:a,position:R(t.attributes.POSITION,s.ARRAY_BUFFER),bounds:t.bounds,index:R(t.indices,s.ELEMENT_ARRAY_BUFFER),count:u.accessors[t.indices].count})}if(u.look)try{let e=await m(u.look,e=>e.json()),t=await m(e.lut,e=>e.blob());g=await (0,r.D)(s,e,t)}catch(e){if(c.aborted)throw e;s.bindFramebuffer(s.FRAMEBUFFER,null)}if(u.life)try{let e=await m(u.life,e=>e.json());b=e.treeMesh;let[r,n,...l]=await Promise.all([m(e.rabbit,e=>e.blob()),m(e.butterfly,e=>e.blob()),...(e.props??[]).map(e=>m(e.sheet,e=>e.blob()))]);x=await async function(e,r,n,l,c,f=[]){let s=e.createProgram(),m=e.createBuffer(),u=[],d=[],E=()=>{for(let t of u)e.deleteShader(t);for(let t of d)e.deleteTexture(t);e.deleteBuffer(m),e.deleteProgram(s)};if(!s||!m)throw E(),Error("Cannot allocate garden sprites");try{for(let[t,r]of[[e.VERTEX_SHADER,a],[e.FRAGMENT_SHADER,o]]){let a=e.createShader(t);if(!a)throw Error("Garden sprite shader allocation failed");if(u.push(a),e.shaderSource(a,r),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(a)??"Garden sprite shader did not compile");e.attachShader(s,a)}if(e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw Error("Garden sprites unavailable");for(let t of[n,l,...f]){let r=await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),a=e.createTexture();if(!a)throw r.close(),Error("Cannot allocate garden sprite texture");d.push(a),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),r.width===r.height&&Number.isInteger(Math.log2(r.width))&&(e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR)),r.close()}e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,0,1,1,0,1,1]),e.STATIC_DRAW),e.useProgram(s);let h=e.getAttribLocation(s,"quad"),T=e.getUniformLocation(s,"eye"),p=e.getUniformLocation(s,"origin"),g=e.getUniformLocation(s,"scale"),x=e.getUniformLocation(s,"groundPlane"),b=e.getUniformLocation(s,"aim"),v=e.getUniformLocation(s,"face"),R=e.getUniformLocation(s,"tile"),U=e.getUniformLocation(s,"nextTile"),_=e.getUniformLocation(s,"fraction"),A=e.getUniformLocation(s,"opacity"),w=e.getUniformLocation(s,"border"),M=e.getUniformLocation(s,"halo"),y=e.getUniformLocation(s,"brighten");return e.uniform2fv(e.getUniformLocation(s,"lens"),c),e.uniform2f(e.getUniformLocation(s,"grid"),r.columns,r.rows),e.uniform1i(e.getUniformLocation(s,"sheet"),0),e.uniform3fv(e.getUniformLocation(s,"hue"),r.shadow),e.uniform3fv(e.getUniformLocation(s,"warmRim"),r.rimLight),{draw:(a,o,n,l,c,u,E=n)=>{if(.002>=Math.max(n,E))return;let D=i(o);e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,m),e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0),e.uniform3fv(T,a),e.uniform2fv(b,c),e.uniform1f(x,+("shadow"===l)),e.uniform1f(w,"cores"===l?.72:.04),e.activeTexture(e.TEXTURE0);let F=(t,a,i,n,c,f,s,m=0)=>{if(s<=.002)return;e.uniform1f(y,m),e.uniform1f(M,"edges"===l?(0===t?.26:1===t?.34:2===t?.53:.62)*(1+.07*Math.sin(2*o))+.72*m:0);let u=Math.floor(c)%r.frames,E=(u+1)%r.frames;e.bindTexture(e.TEXTURE_2D,d[t]),e.uniform3fv(p,a),e.uniform2f(g,i,n),e.uniform2f(R,u%r.columns,Math.floor(u/r.columns)),e.uniform2f(U,E%r.columns,Math.floor(E/r.columns)),e.uniform1f(_,c-Math.floor(c)),e.uniform1f(v,f),e.uniform1f(A,s),e.drawArrays(e.TRIANGLE_STRIP,0,4)},L=r.props??[];"shadow"===l?F(0,D.rabbitShadow,1.095*r.scaleM.rabbit+D.rabbitLift,.905*r.scaleM.rabbit+D.rabbitLift,0,1,n*(1-3.7*D.rabbitLift)):(L.forEach((e,r)=>{if(!f[r]||"hoop"===e.id)return;let a=(0,t.P)(...e.uv,e.depth),i=Math.floor(12*o),l=12*o-i,c=t=>t/12+e.phase+.008*Math.sin(9.03*t+14*e.phase),s=c(i)*(1-l)+c(i+1)*l,[m,d]=e.scale;if(a[1]+=(e.attach-.81)*d,"apple"===e.id){let[e,t,r]=a,i=Math.max(0,Math.min(1,(t+1.17)/3.07)),l=i*i*(3-2*i);a[0]+=.043*n*l*l*(.62*Math.sin(1.4*o+.85*t+.63*e)+.38*Math.sin(.75*o+.8*r)),a[2]+=.043*n*l*Math.sin(.71*o+e)*.28}let h=E*(.97+.025*Math.sin(4*s));F(r+2,a,m,d,7*s%16,1,h,.14*(u===e.id))}),F(0,D.rabbit,r.scaleM.rabbit*(1+.76*D.rabbitCompress),r.scaleM.rabbit*(1-D.rabbitCompress),D.rabbitFrame,D.rabbitFace,.9*n),F(1,D.butterfly,r.scaleM.butterfly,r.scaleM.butterfly,D.butterflyFrame,D.butterflyFace,.95*n))},dispose:E}}catch(e){throw E(),e}}(s,e,r,n,L,l)}catch(e){if(c.aborted)throw e}return c.throwIfAborted(),s.clearColor(.27,.29,.15,1),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.enableVertexAttribArray(U),{render:(r,a=!0,o=0,n=!0,l=[0,0],c,m=!1,h)=>{(t=>{let r=e.clientWidth;if(!r)return;let a=t?innerWidth<700?384:576:innerWidth<700?720:1240,o=Math.min(a,Math.round(r*Math.min(devicePixelRatio,1.5))),i=Math.round(o*d.imageSize[1]/d.imageSize[0]);(e.width!==o||e.height!==i)&&(e.width=o,e.height=i),s.viewport(0,0,o,i)})(m);let T=a&&g?.begin(e.width,e.height);s.useProgram(E),s.enable(s.DEPTH_TEST),s.enableVertexAttribArray(U),s.activeTexture(s.TEXTURE0);let p=(0,t.J)(u.walkPath,r);s.uniform2fv(D,l),c?s.uniform4f(F,c.uv[0],c.uv[1],c.radius,.7+.25*Math.sin(3.6*o)):s.uniform4f(F,0,0,.01,0);let v=n&&x?Math.min(1,Math.max(0,(r-.22)*3.2)):0,R=i(o),A="/scenes/garden/"===f?.087*Math.min(1,Math.hypot(.85*r,6.2*l[0],7*l[1])):0;s.uniform3fv(_,p),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let L=e=>{let t=e.id===b?.043:.02*("vines"===e.id),r="right_bed"===e.id||"pot_near"===e.id?-.014*R.flowerBend:0;s.uniform3f(y,o,t*v,r*v),s.uniform2f(P,A,+("sky"===e.id)),s.bindTexture(s.TEXTURE_2D,e.texture),s.bindBuffer(s.ARRAY_BUFFER,e.position),s.vertexAttribPointer(U,3,s.FLOAT,!1,0,0),s.uniform4fv(M,e.bounds),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.index),s.drawElements(s.TRIANGLES,e.count,s.UNSIGNED_SHORT,0)};for(let e of(s.depthMask(!0),s.disable(s.BLEND),s.uniform1f(w,.79),I))L(e);for(let e of(s.depthMask(!1),s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),s.uniform1f(w,.055),I))L(e);if(x&&n){let e=h??(c?.id==="tree"?"apple":c?.id==="pots"?"rosemary":c?.id==="hoop"?"hoop":void 0);x.draw(p,o,v,"shadow",l,e,1),s.depthMask(!0),x.draw(p,o,v,"cores",l,e,1),s.depthMask(!1),x.draw(p,o,v,"edges",l,e,1)}return s.depthMask(!0),T&&g?.end(innerWidth<700,Math.min(1,9*r)),!!T},dispose:v,hasLife:!!x,drawCalls:2*I.length+ +!!g+12*!!x}}catch(e){throw v(),e}};e.s(["loadGarden",()=>c])}]);
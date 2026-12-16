(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,63032,a=>{let b=`
 attribute vec2 unit; varying vec2 sampleAt;
 void main(){sampleAt=unit*.5+.5; gl_Position=vec4(unit,0.,1.);}
`,c=`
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
`;a.s(["D",0,async function(a,d,e){let f=a.createFramebuffer(),g=a.createTexture(),h=a.createTexture(),i=a.createRenderbuffer(),j=a.createBuffer(),k=a.createProgram(),l=a.getExtension("WEBGL_depth_texture")?a.createTexture():null,m=!1,n=-1,o=-1,p=!1,q=[],r=()=>{for(let b of(a.deleteFramebuffer(f),a.deleteTexture(g),a.deleteTexture(h),a.deleteTexture(l),a.deleteRenderbuffer(i),a.deleteBuffer(j),a.deleteProgram(k),q))a.deleteShader(b)};if(!f||!g||!h||!i||!j||!k)throw r(),Error("Scene look could not allocate resources");let s=(b,c)=>{a.bindTexture(a.TEXTURE_2D,b),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c)};try{for(let[d,e]of[[a.VERTEX_SHADER,b],[a.FRAGMENT_SHADER,c]]){let b=a.createShader(d);if(!b)throw Error("Scene look shader unavailable");if(q.push(b),a.shaderSource(b,e),a.compileShader(b),!a.getShaderParameter(b,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(b)??"Scene look shader failed");a.attachShader(k,b)}if(a.linkProgram(k),!a.getProgramParameter(k,a.LINK_STATUS))throw Error("Scene look shader link failed");let t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"});s(h,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),t.close(),s(g,a.LINEAR),l&&s(l,a.NEAREST),a.bindBuffer(a.ARRAY_BUFFER,j),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.useProgram(k);let u=a.getAttribLocation(k,"unit"),v=a.getUniformLocation(k,"px"),w=a.getUniformLocation(k,"hasDepth"),x=a.getUniformLocation(k,"radius"),y=a.getUniformLocation(k,"amount");return a.uniform1i(a.getUniformLocation(k,"painting"),0),a.uniform1i(a.getUniformLocation(k,"grade"),1),a.uniform1i(a.getUniformLocation(k,"depthMap"),2),a.uniform3fv(a.getUniformLocation(k,"air"),d.air),a.uniform3fv(a.getUniformLocation(k,"shadow"),d.groundShadow),a.uniform4f(a.getUniformLocation(k,"strength"),d.brushStrength,d.gradeStrength,d.atmosphereStrength,d.canvasStrength),{begin:(b,c)=>(a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,f),(b!==n||c!==o)&&(n=b,o=c,a.bindTexture(a.TEXTURE_2D,g),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,b,c,0,a.RGBA,a.UNSIGNED_BYTE,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,g,0),m=!1,l&&(a.bindTexture(a.TEXTURE_2D,l),a.texImage2D(a.TEXTURE_2D,0,a.DEPTH_COMPONENT,b,c,0,a.DEPTH_COMPONENT,a.UNSIGNED_SHORT,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,l,0),m=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),m||(a.bindRenderbuffer(a.RENDERBUFFER,i),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,b,c),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,i)),p=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),p||a.bindFramebuffer(a.FRAMEBUFFER,null),p),end(b,c){a.bindFramebuffer(a.FRAMEBUFFER,null),a.disable(a.DEPTH_TEST),a.disable(a.BLEND),a.useProgram(k),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,g),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,h),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,m?l:g),a.uniform2f(v,1/n,1/o),a.uniform1f(w,+!!m),a.uniform1f(x,b?d.radiusPx.mobile:d.radiusPx.desktop),a.uniform1f(y,c),a.bindBuffer(a.ARRAY_BUFFER,j),a.enableVertexAttribArray(u),a.vertexAttribPointer(u,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLES,0,3),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)},dispose:r}}catch(a){throw r(),a}},"Y",0,c])},76167,a=>{var b=a.i(92956);let c=`
 attribute vec2 quad; varying vec2 spriteUV;
 uniform vec3 eye, origin;uniform vec2 lens, scale, aim;
 ${b.M}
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
`,d=`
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
`;function e(a){let b=(a%6.3+6.3)%6.3,c=(a,b,c)=>{let d,e=Math.min(1,Math.max(0,a/b));if(e<=0||e>=1)return{advance:e,phase:0,active:!1};let f=e*c,g=f%1;return{advance:(Math.floor(f)+(d=Math.min(1,Math.max(0,g)))*d*(3-2*d))/c,phase:g,active:!0}},d=c(b-.55,1.5,2),e=c(b-4.07,1.75,2),f=d.advance-e.advance,g=e.active?e.phase:d.phase,h=d.active||e.active,i=h?.103*Math.pow(Math.sin(Math.PI*g),1.65):0,j=h?Math.pow(.5*Math.cos(2*Math.PI*g)+.5,4)*Math.sin(Math.PI*g)*.12:0,k=-5.8+.55*f,l=-1.52+-((.5-.466)*k)/(1482/1210*1.17),m=2*a*Math.PI/4.7;return{rabbit:[-1.31+.62*f,l+i,k],rabbitShadow:[-1.36+.62*f,l+.016,k+.042],rabbitFrame:15*g,rabbitFace:b>=4.07&&b<6.05?-1:1,rabbitLift:i,rabbitCompress:j,butterfly:[.86+.33*Math.sin(m),-.7+.2*Math.sin(1.7*m+.5)+.035*Math.sin(14*a),-5.15+.32*Math.cos(m)],butterflyFrame:Math.floor(16*a*5)%16,butterflyFace:0>Math.cos(m)?-1:1,flowerBend:.68*Math.max(0,Math.cos(m-1.35))}}var f=a.i(63032);let g=`
 attribute vec3 position; varying vec3 projector;
 uniform vec3 eye; uniform vec2 lens; uniform vec3 breeze; uniform vec2 aim;
 ${b.M}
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
 }`,h=`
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
 }`;a.s(["loadGarden",0,async function(a,i,j="/scenes/garden/"){let k=a.getContext("webgl",{alpha:!1,antialias:!1,depth:!0,failIfMajorPerformanceCaveat:!1});if(!k)throw Error("WebGL unavailable");let l=async(a,b)=>{let c=await fetch(j+a,{signal:i});if(!c.ok)throw Error("The garden assets are not available.");return b(c)},[m,n]=await Promise.all([l("scene.json",a=>a.json()),l("camera.json",a=>a.json())]),o=k.createProgram();if(!o)throw Error("Could not allocate shader program");let p=[],q=[],r=[],s=null,t=null,u="left_trees",v=()=>{for(let a of(t?.dispose(),s?.dispose(),q))k.deleteBuffer(a);for(let a of r)k.deleteTexture(a);for(let a of p)k.deleteShader(a);k.deleteProgram(o)};try{for(let[a,b]of[[k.VERTEX_SHADER,g],[k.FRAGMENT_SHADER,h]]){let c=k.createShader(a);if(!c)throw Error("Could not allocate shader");if(p.push(c),k.shaderSource(c,b),k.compileShader(c),!k.getShaderParameter(c,k.COMPILE_STATUS))throw Error(k.getShaderInfoLog(c)??"Invalid shader");k.attachShader(o,c)}if(k.linkProgram(o),!k.getProgramParameter(o,k.LINK_STATUS))throw Error("The garden shader could not be linked");k.useProgram(o);let x=k.getAttribLocation(o,"position"),y=k.getUniformLocation(o,"eye"),z=k.getUniformLocation(o,"lens"),A=k.getUniformLocation(o,"border"),B=k.getUniformLocation(o,"crop"),C=k.getUniformLocation(o,"breeze"),D=k.getUniformLocation(o,"aim"),E=k.getUniformLocation(o,"attention"),F=[2*n.focalWidth,2*n.focalWidth*n.imageSize[0]/n.imageSize[1]],G=k.getUniformLocation(o,"edgeBlend");k.uniform2fv(z,F),k.uniform1i(k.getUniformLocation(o,"paint"),0);let[H,...I]=await Promise.all([l(m.geometry,a=>a.arrayBuffer()),...m.layers.map(a=>l(a.texture,a=>a.blob()))]);function w(a,b){let c=m.accessors[a],d=m.views[c.bufferView],e=k.createBuffer();if(!e)throw Error("Could not allocate geometry");return q.push(e),k.bindBuffer(b,e),k.bufferData(b,new Uint8Array(H,d.byteOffset,d.byteLength),k.STATIC_DRAW),e}i.throwIfAborted();let J=[];for(let a=0;a<m.layers.length;a++){i.throwIfAborted();let b=m.layers[a],c=await createImageBitmap(I[a],{premultiplyAlpha:"none",colorSpaceConversion:"none"}),d=k.createTexture();if(!d)throw c.close(),Error("Could not allocate texture");r.push(d),k.bindTexture(k.TEXTURE_2D,d),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MAG_FILTER,k.LINEAR),k.texImage2D(k.TEXTURE_2D,0,k.RGBA,k.RGBA,k.UNSIGNED_BYTE,c),c.close(),J.push({id:b.id,texture:d,position:w(b.attributes.POSITION,k.ARRAY_BUFFER),bounds:b.bounds,index:w(b.indices,k.ELEMENT_ARRAY_BUFFER),count:m.accessors[b.indices].count})}if(m.look)try{let a=await l(m.look,a=>a.json()),b=await l(a.lut,a=>a.blob());s=await (0,f.D)(k,a,b)}catch(a){if(i.aborted)throw a;k.bindFramebuffer(k.FRAMEBUFFER,null)}if(m.life)try{let a=await l(m.life,a=>a.json());u=a.treeMesh;let[f,g,...h]=await Promise.all([l(a.rabbit,a=>a.blob()),l(a.butterfly,a=>a.blob()),...(a.props??[]).map(a=>l(a.sheet,a=>a.blob()))]);t=await async function(a,f,g,h,i,j=[]){let k=a.createProgram(),l=a.createBuffer(),m=[],n=[],o=()=>{for(let b of m)a.deleteShader(b);for(let b of n)a.deleteTexture(b);a.deleteBuffer(l),a.deleteProgram(k)};if(!k||!l)throw o(),Error("Cannot allocate garden sprites");try{for(let[b,e]of[[a.VERTEX_SHADER,c],[a.FRAGMENT_SHADER,d]]){let c=a.createShader(b);if(!c)throw Error("Garden sprite shader allocation failed");if(m.push(c),a.shaderSource(c,e),a.compileShader(c),!a.getShaderParameter(c,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(c)??"Garden sprite shader did not compile");a.attachShader(k,c)}if(a.linkProgram(k),!a.getProgramParameter(k,a.LINK_STATUS))throw Error("Garden sprites unavailable");for(let b of[g,h,...j]){let c=await createImageBitmap(b,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),d=a.createTexture();if(!d)throw c.close(),Error("Cannot allocate garden sprite texture");n.push(d),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,d),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,c),c.close()}a.bindBuffer(a.ARRAY_BUFFER,l),a.bufferData(a.ARRAY_BUFFER,new Float32Array([0,0,0,1,1,0,1,1]),a.STATIC_DRAW),a.useProgram(k);let p=a.getAttribLocation(k,"quad"),q=a.getUniformLocation(k,"eye"),r=a.getUniformLocation(k,"origin"),s=a.getUniformLocation(k,"scale"),t=a.getUniformLocation(k,"groundPlane"),u=a.getUniformLocation(k,"aim"),v=a.getUniformLocation(k,"face"),w=a.getUniformLocation(k,"tile"),x=a.getUniformLocation(k,"nextTile"),y=a.getUniformLocation(k,"fraction"),z=a.getUniformLocation(k,"opacity"),A=a.getUniformLocation(k,"border"),B=a.getUniformLocation(k,"halo"),C=a.getUniformLocation(k,"brighten");return a.uniform2fv(a.getUniformLocation(k,"lens"),i),a.uniform2f(a.getUniformLocation(k,"grid"),f.columns,f.rows),a.uniform1i(a.getUniformLocation(k,"sheet"),0),a.uniform3fv(a.getUniformLocation(k,"hue"),f.shadow),a.uniform3fv(a.getUniformLocation(k,"warmRim"),f.rimLight),{draw:(c,d,g,h,i,m,o=g)=>{if(.002>=Math.max(g,o))return;let D=e(d);a.useProgram(k),a.bindBuffer(a.ARRAY_BUFFER,l),a.enableVertexAttribArray(p),a.vertexAttribPointer(p,2,a.FLOAT,!1,0,0),a.uniform3fv(q,c),a.uniform2fv(u,i),a.uniform1f(t,+("shadow"===h)),a.uniform1f(A,"cores"===h?.72:.04),a.activeTexture(a.TEXTURE0);let E=(b,c,e,g,i,j,k,l=0)=>{if(k<=.002)return;a.uniform1f(C,l),a.uniform1f(B,"edges"===h?(0===b?.26:1===b?.34:2===b?.53:.62)*(1+.07*Math.sin(2*d))+.72*l:0);let m=Math.floor(i)%f.frames,o=(m+1)%f.frames;a.bindTexture(a.TEXTURE_2D,n[b]),a.uniform3fv(r,c),a.uniform2f(s,e,g),a.uniform2f(w,m%f.columns,Math.floor(m/f.columns)),a.uniform2f(x,o%f.columns,Math.floor(o/f.columns)),a.uniform1f(y,i-Math.floor(i)),a.uniform1f(v,j),a.uniform1f(z,k),a.drawArrays(a.TRIANGLE_STRIP,0,4)},F=f.props??[];"shadow"===h?E(0,D.rabbitShadow,1.095*f.scaleM.rabbit+D.rabbitLift,.905*f.scaleM.rabbit+D.rabbitLift,0,1,g*(1-3.7*D.rabbitLift)):(F.forEach((a,c)=>{if(!j[c]||"hoop"===a.id)return;let e=(0,b.P)(...a.uv,a.depth),f=Math.floor(12*d),h=12*d-f,i=b=>b/12+a.phase+.008*Math.sin(9.03*b+14*a.phase),k=i(f)*(1-h)+i(f+1)*h,[l,n]=a.scale;if(e[1]+=(a.attach-.81)*n,"apple"===a.id){let[a,b,c]=e,f=Math.max(0,Math.min(1,(b+1.17)/3.07)),h=f*f*(3-2*f);e[0]+=.043*g*h*h*(.62*Math.sin(1.4*d+.85*b+.63*a)+.38*Math.sin(.75*d+.8*c)),e[2]+=.043*g*h*Math.sin(.71*d+a)*.28}let p=o*(.97+.025*Math.sin(4*k));E(c+2,e,l,n,7*k%16,1,p,.14*(m===a.id))}),E(0,D.rabbit,f.scaleM.rabbit*(1+.76*D.rabbitCompress),f.scaleM.rabbit*(1-D.rabbitCompress),D.rabbitFrame,D.rabbitFace,.9*g),E(1,D.butterfly,f.scaleM.butterfly,f.scaleM.butterfly,D.butterflyFrame,D.butterflyFace,.95*g))},dispose:o}}catch(a){throw o(),a}}(k,a,f,g,F,h)}catch(a){if(i.aborted)throw a}return i.throwIfAborted(),k.clearColor(.27,.29,.15,1),k.enable(k.DEPTH_TEST),k.depthFunc(k.LEQUAL),k.enableVertexAttribArray(x),{render:(c,d=!0,f=0,g=!0,h=[0,0],i,l=!1,p)=>{(b=>{let c=a.clientWidth;if(!c)return;let d=b?innerWidth<700?384:576:innerWidth<700?720:1240,e=Math.min(d,Math.round(c*Math.min(devicePixelRatio,1.5))),f=Math.round(e*n.imageSize[1]/n.imageSize[0]);(a.width!==e||a.height!==f)&&(a.width=e,a.height=f),k.viewport(0,0,e,f)})(l);let q=d&&s?.begin(a.width,a.height);k.useProgram(o),k.enable(k.DEPTH_TEST),k.enableVertexAttribArray(x),k.activeTexture(k.TEXTURE0);let r=(0,b.J)(m.walkPath,c);k.uniform2fv(D,h),i?k.uniform4f(E,i.uv[0],i.uv[1],i.radius,.7+.25*Math.sin(3.6*f)):k.uniform4f(E,0,0,.01,0);let v=g&&t?Math.min(1,Math.max(0,(c-.22)*3.2)):0,w=e(f),z="/scenes/garden/"===j?.087*Math.min(1,Math.hypot(.85*c,6.2*h[0],7*h[1])):0;k.uniform3fv(y,r),k.clear(k.COLOR_BUFFER_BIT|k.DEPTH_BUFFER_BIT);let F=a=>{let b=a.id===u?.043:.02*("vines"===a.id),c="right_bed"===a.id||"pot_near"===a.id?-.014*w.flowerBend:0;k.uniform3f(C,f,b*v,c*v),k.uniform2f(G,z,+("sky"===a.id)),k.bindTexture(k.TEXTURE_2D,a.texture),k.bindBuffer(k.ARRAY_BUFFER,a.position),k.vertexAttribPointer(x,3,k.FLOAT,!1,0,0),k.uniform4fv(B,a.bounds),k.bindBuffer(k.ELEMENT_ARRAY_BUFFER,a.index),k.drawElements(k.TRIANGLES,a.count,k.UNSIGNED_SHORT,0)};for(let a of(k.depthMask(!0),k.disable(k.BLEND),k.uniform1f(A,.79),J))F(a);for(let a of(k.depthMask(!1),k.enable(k.BLEND),k.blendFunc(k.SRC_ALPHA,k.ONE_MINUS_SRC_ALPHA),k.uniform1f(A,.055),J))F(a);if(t&&g){let a=p??(i?.id==="tree"?"apple":i?.id==="pots"?"rosemary":i?.id==="hoop"?"hoop":void 0);t.draw(r,f,v,"shadow",h,a,1),k.depthMask(!0),t.draw(r,f,v,"cores",h,a,1),k.depthMask(!1),t.draw(r,f,v,"edges",h,a,1)}return k.depthMask(!0),q&&s?.end(innerWidth<700,Math.min(1,9*c)),!!q},dispose:v,hasLife:!!t,drawCalls:2*J.length+ +!!s+12*!!t}}catch(a){throw v(),a}}],76167)}]);})()
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,63032,a=>{"use strict";let b=`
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
`;a.s(["D",0,async function(a,d,e){let f=a.createFramebuffer(),g=a.createTexture(),h=a.createTexture(),i=a.createRenderbuffer(),j=a.createBuffer(),k=a.createProgram(),l=a.getExtension("WEBGL_depth_texture")?a.createTexture():null,m=!1,n=-1,o=-1,p=!1,q=[],r=()=>{for(let b of(a.deleteFramebuffer(f),a.deleteTexture(g),a.deleteTexture(h),a.deleteTexture(l),a.deleteRenderbuffer(i),a.deleteBuffer(j),a.deleteProgram(k),q))a.deleteShader(b)};if(!f||!g||!h||!i||!j||!k)throw r(),Error("Scene look could not allocate resources");let s=(b,c)=>{a.bindTexture(a.TEXTURE_2D,b),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c)};try{for(let[d,e]of[[a.VERTEX_SHADER,b],[a.FRAGMENT_SHADER,c]]){let b=a.createShader(d);if(!b)throw Error("Scene look shader unavailable");if(q.push(b),a.shaderSource(b,e),a.compileShader(b),!a.getShaderParameter(b,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(b)??"Scene look shader failed");a.attachShader(k,b)}if(a.linkProgram(k),!a.getProgramParameter(k,a.LINK_STATUS))throw Error("Scene look shader link failed");let t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"});s(h,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),t.close(),s(g,a.LINEAR),l&&s(l,a.NEAREST),a.bindBuffer(a.ARRAY_BUFFER,j),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.useProgram(k);let u=a.getAttribLocation(k,"unit"),v=a.getUniformLocation(k,"px"),w=a.getUniformLocation(k,"hasDepth"),x=a.getUniformLocation(k,"radius"),y=a.getUniformLocation(k,"amount");return a.uniform1i(a.getUniformLocation(k,"painting"),0),a.uniform1i(a.getUniformLocation(k,"grade"),1),a.uniform1i(a.getUniformLocation(k,"depthMap"),2),a.uniform3fv(a.getUniformLocation(k,"air"),d.air),a.uniform3fv(a.getUniformLocation(k,"shadow"),d.groundShadow),a.uniform4f(a.getUniformLocation(k,"strength"),d.brushStrength,d.gradeStrength,d.atmosphereStrength,d.canvasStrength),{begin:(b,c)=>(a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,f),(b!==n||c!==o)&&(n=b,o=c,a.bindTexture(a.TEXTURE_2D,g),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,b,c,0,a.RGBA,a.UNSIGNED_BYTE,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,g,0),m=!1,l&&(a.bindTexture(a.TEXTURE_2D,l),a.texImage2D(a.TEXTURE_2D,0,a.DEPTH_COMPONENT,b,c,0,a.DEPTH_COMPONENT,a.UNSIGNED_SHORT,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,l,0),m=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),m||(a.bindRenderbuffer(a.RENDERBUFFER,i),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,b,c),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,i)),p=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),p||a.bindFramebuffer(a.FRAMEBUFFER,null),p),end(b,c){a.bindFramebuffer(a.FRAMEBUFFER,null),a.disable(a.DEPTH_TEST),a.disable(a.BLEND),a.useProgram(k),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,g),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,h),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,m?l:g),a.uniform2f(v,1/n,1/o),a.uniform1f(w,+!!m),a.uniform1f(x,b?d.radiusPx.mobile:d.radiusPx.desktop),a.uniform1f(y,c),a.bindBuffer(a.ARRAY_BUFFER,j),a.enableVertexAttribArray(u),a.vertexAttribPointer(u,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLES,0,3),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)},dispose:r}}catch(a){throw r(),a}},"Y",0,c])}]);
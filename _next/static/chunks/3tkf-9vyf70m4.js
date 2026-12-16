(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,92956,a=>{"use strict";var b=a.i(58425),c=a.i(35398);let d={progress:0,yaw:0,pitch:0},e=[2.34,2.34*1482/1210],f=a=>a*Math.PI/180,g=(a,b,c)=>Math.min(c,Math.max(b,a)),h=b.default;function i(a,b,c){let d=!1;for(let e=0,f=c.length-1;e<c.length;f=e++){let[g,h]=c[e],[i,j]=c[f];h>b!=j>b&&a<(i-g)*(b-h)/(j-h)+g&&(d=!d)}return d}function j(a,c){let d=a.length-1,e=g(c,0,1)*d,f=Math.min(d-1,Math.floor(e)),h=e-f,j=a[Math.max(0,f-1)],k=a[f],l=a[f+1],m=a[Math.min(d,f+2)],n=k.map((a,b)=>.5*(2*a+(-j[b]+l[b])*h+(2*j[b]-5*a+4*l[b]-m[b])*h*h+(-j[b]+3*a-3*l[b]+m[b])*h*h*h));return c<=0||i(n[0],n[2],b.default.cameraCorridor)?n:k.map((a,b)=>a+(l[b]-a)*h)}function k(a,b,c){return[(2*a-1)*c/e[0],(1-2*b)*c/e[1],-c]}let l=b.default.hotspots.map(a=>{let b=c.default[a.id],[d,e,f,g]=b.bounds;return{...a,detail:b,world:k((d+f)*.5,(e+g)*.5,b.depth)}});function m(a,c,d=j(b.default.path,c.progress)){var f,g,h;let i,k,l,n,o,p=(f=a.map((a,b)=>a-d[b]),g=c.yaw,h=c.pitch,i=Math.cos(g),k=Math.sin(g),l=Math.cos(h),n=Math.sin(h),o=-k*f[0]+i*f[2],[i*f[0]+k*f[2],l*f[1]+n*o,-n*f[1]+l*o]);return p[2]>-.1?null:[(1+-(e[0]*p[0]/p[2]))*.5,(1- -(e[1]*p[1]/p[2]))*.5]}let n={zoom:1,x:.5,y:.5},o=[4.08,5.7,8,29.1];function p(a){if(0===a.progress&&0===a.yaw&&0===a.pitch)return n;let c=j(b.default.path,a.progress),d=.022*g(.85*a.progress+5*Math.abs(a.yaw)+3*Math.abs(a.pitch),0,1),e=0,f=0,h=1,i=1;for(let b of o){let[g,j,l,n]=[[d,d],[1-d,d],[d,1-d],[1-d,1-d]].map(([d,e])=>m(k(d,e,b),a,c));e=Math.max(e,g[0],l[0]),i=Math.min(i,j[0],n[0]),f=Math.max(f,g[1],j[1]),h=Math.min(h,l[1],n[1])}let l=Math.max(1,1/Math.max(i-e-.004,.55),1/Math.max(h-f-.004,.55)),p=.5/l;return{zoom:l,x:g(.5,e+p,i-p),y:g(.5,f+p,h-p)}}function q(a){return{zoom:1+(a.zoom-1)*.32,x:.5+(a.x-.5)*.32,y:.5+(a.y-.5)*.32}}function r(a,b,c=n){let d=m(a,b);return d?[.5+(d[0]-c.x)*c.zoom,.5+(d[1]-c.y)*c.zoom]:null}let s=`
 vec3 viewTurn(vec3 p,vec2 aim){
  float cy=cos(aim.x),sy=sin(aim.x),cp=cos(aim.y),sp=sin(aim.y);
  float z=-sy*p.x+cy*p.z;
  return vec3(cy*p.x+sy*p.z,cp*p.y+sp*z,-sp*p.y+cp*z);
 }
`;a.s(["$",0,a=>1.52/Math.max(.115,(a-.466)/(1482/1210*1.17))-.024,"D",0,n,"E",0,l,"J",0,j,"K",0,d,"M",0,s,"O",0,g,"P",0,k,"S",0,h,"T",0,q,"U",0,p,"V",0,[[.444,.814],[.432,.816],[.419,.827],[.413,.845],[.412,.856],[.413,.875],[.421,.894],[.432,.906],[.443,.911]],"W",0,function(a,c,f){let h=q(p(f));a=h.x+(a-.5)/h.zoom,c=h.y+(c-.5)/h.zoom;let l=j(b.default.path,f.progress),m=k(a,c,1),n=Math.cos(f.pitch),o=Math.sin(f.pitch),s=Math.cos(f.yaw),t=Math.sin(f.yaw),u=n*m[1]-o*m[2],v=o*m[1]+n*m[2],w=[s*m[0]-t*v,u,t*m[0]+s*v],x=-(.5-.466)/(e[1]/2),y=(-1.52+x*l[2]-l[1])/(w[1]-x*w[2]);if(y<=0||y>26)return null;let z=r(l.map((a,b)=>a+w[b]*y),d);return z&&i(z[0],z[1],b.default.groundBounds)?g((.957-z[1])/.195,0,1):null},"h",0,f,"k",0,r,"r",0,[.451,.863,4.98],"y",0,a=>({progress:g(a.progress,0,1),yaw:g(a.yaw,-f(b.default.lookLimits.yawDeg),f(b.default.lookLimits.yawDeg)),pitch:g(a.pitch,-f(b.default.lookLimits.pitchDeg),f(b.default.lookLimits.pitchDeg))})])},63032,a=>{"use strict";let b=`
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
`;a.s(["D",0,async function(a,d,e){let f=a.createFramebuffer(),g=a.createTexture(),h=a.createTexture(),i=a.createRenderbuffer(),j=a.createBuffer(),k=a.createProgram(),l=a.getExtension("WEBGL_depth_texture")?a.createTexture():null,m=!1,n=-1,o=-1,p=!1,q=[],r=()=>{for(let b of(a.deleteFramebuffer(f),a.deleteTexture(g),a.deleteTexture(h),a.deleteTexture(l),a.deleteRenderbuffer(i),a.deleteBuffer(j),a.deleteProgram(k),q))a.deleteShader(b)};if(!f||!g||!h||!i||!j||!k)throw r(),Error("Scene look could not allocate resources");let s=(b,c)=>{a.bindTexture(a.TEXTURE_2D,b),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,c)};try{for(let[d,e]of[[a.VERTEX_SHADER,b],[a.FRAGMENT_SHADER,c]]){let b=a.createShader(d);if(!b)throw Error("Scene look shader unavailable");if(q.push(b),a.shaderSource(b,e),a.compileShader(b),!a.getShaderParameter(b,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(b)??"Scene look shader failed");a.attachShader(k,b)}if(a.linkProgram(k),!a.getProgramParameter(k,a.LINK_STATUS))throw Error("Scene look shader link failed");let t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"});s(h,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),t.close(),s(g,a.LINEAR),l&&s(l,a.NEAREST),a.bindBuffer(a.ARRAY_BUFFER,j),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.useProgram(k);let u=a.getAttribLocation(k,"unit"),v=a.getUniformLocation(k,"px"),w=a.getUniformLocation(k,"hasDepth"),x=a.getUniformLocation(k,"radius"),y=a.getUniformLocation(k,"amount");return a.uniform1i(a.getUniformLocation(k,"painting"),0),a.uniform1i(a.getUniformLocation(k,"grade"),1),a.uniform1i(a.getUniformLocation(k,"depthMap"),2),a.uniform3fv(a.getUniformLocation(k,"air"),d.air),a.uniform3fv(a.getUniformLocation(k,"shadow"),d.groundShadow),a.uniform4f(a.getUniformLocation(k,"strength"),d.brushStrength,d.gradeStrength,d.atmosphereStrength,d.canvasStrength),{begin:(b,c)=>(a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,f),(b!==n||c!==o)&&(n=b,o=c,a.bindTexture(a.TEXTURE_2D,g),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,b,c,0,a.RGBA,a.UNSIGNED_BYTE,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,g,0),m=!1,l&&(a.bindTexture(a.TEXTURE_2D,l),a.texImage2D(a.TEXTURE_2D,0,a.DEPTH_COMPONENT,b,c,0,a.DEPTH_COMPONENT,a.UNSIGNED_SHORT,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,l,0),m=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),m||(a.bindRenderbuffer(a.RENDERBUFFER,i),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,b,c),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,i)),p=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE),p||a.bindFramebuffer(a.FRAMEBUFFER,null),p),end(b,c){a.bindFramebuffer(a.FRAMEBUFFER,null),a.disable(a.DEPTH_TEST),a.disable(a.BLEND),a.useProgram(k),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,g),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,h),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,m?l:g),a.uniform2f(v,1/n,1/o),a.uniform1f(w,+!!m),a.uniform1f(x,b?d.radiusPx.mobile:d.radiusPx.desktop),a.uniform1f(y,c),a.bindBuffer(a.ARRAY_BUFFER,j),a.enableVertexAttribArray(u),a.vertexAttribPointer(u,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLES,0,3),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0)},dispose:r}}catch(a){throw r(),a}},"Y",0,c])},35398,(a,b,c)=>{b.exports={tree:{bounds:[.1853298611111111,.3241232731137088,.3932291666666667,.6535600425079703],depth:9.55,section:"Apples"},pots:{bounds:[.22569444444444445,.7662061636556854,.2894965277777778,.8544102019128587],depth:5.96,section:"Recipes"},hoop:{bounds:[.455,.75,.496,.923],depth:4.65,section:"Events"},doorway:{bounds:[.7877604166666666,.4760892667375133,.8407118055555556,.7422954303931987],depth:8.4,section:"Journal"},window:{bounds:[.884,.239,.977,.582],depth:7.18,section:"About"}}},58425,(a,b,c)=>{b.exports={lookLimits:{yawDeg:8,pitchDeg:4},enterAt:.76,path:[[0,0,0],[.022,.004,-.18],[.059,.009,-.39],[.082,.016,-.57]],cameraCorridor:[[-.21,0],[.33,0],[.34,-.8],[-.14,-.8]],groundBounds:[[.31,.78],[.51,.748],[.65,.8],[.76,.978],[.19,.978]],hotspots:[{id:"tree",label:"The tree",section:"Apples",title:"In the shade",body:"The biggest tree in the courtyard makes a good place to pause. The apples have their own notes, from the very crisp to the ones I wouldn’t buy twice.",link:"Open the apple notes",href:"/apples/",uv:[.275,.411],depth:9.4,radius:.045},{id:"pots",label:"The blue pot",section:"Recipes",title:"Blue and white",body:"The pots mark the edge of the path. If you’d rather be in the kitchen, the recipe cards are just around the corner.",link:"Browse recipes",href:"/recipes/",uv:[.251,.803],depth:5.96,radius:.026},{id:"hoop",label:"The child with the hoop",section:"Events",title:"Jean in the courtyard",body:"Monet’s son Jean is playing with a hoop. The Events gallery is where I keep notes on going out and having people over.",link:"Visit the Events gallery",href:"/events/#section-content",uv:[.462,.743],depth:4.65,radius:.023},{id:"doorway",label:"The doorway",section:"Journal",title:"By the doorway",body:"Camille is standing among the vines. My journal is the quieter corner of the site.",link:"Read the journal",href:"/journal/",uv:[.811,.574],depth:8.4,radius:.025},{id:"window",label:"The shutters",section:"About",title:"A look inside",body:"A little more about me and why I started Nicole’s Notes.",link:"Read about the project",href:"/about/",uv:[.703,.447],depth:10.85,radius:.02}],discoveries:{hoopTaps:3,doorwayMs:5e3,skyMs:4e3},arrival:[{atMs:300,name:"petals"},{atMs:720,name:"pins"},{atMs:1150,name:"bunny"}]}}]);
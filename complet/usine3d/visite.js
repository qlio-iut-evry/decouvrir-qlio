(async()=>{var Cc="160",xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bf=0,fh=1,zf=2;var Xu=1,Ic=2,Ci=3,Yi=0,_n=1,vn=2;var Wi=0,Qs=1,Ko=2,dh=3,ph=4,kf=5,rs=100,Hf=101,Gf=102,mh=103,gh=104,Vf=200,Wf=201,Xf=202,qf=203,Bl=204,zl=205,Yf=206,Zf=207,Kf=208,$f=209,Jf=210,jf=211,Qf=212,ed=213,td=214,nd=0,id=1,sd=2,$o=3,rd=4,od=5,ad=6,ld=7,qu=0,cd=1,hd=2,Xi=0,ud=1,fd=2,dd=3,Lc=4,pd=5,md=6;var Yu=300,nr=301,ir=302,kl=303,Hl=304,La=306,us=1e3,ti=1001,Gl=1002,un=1003,xh=1004;var il=1005;var qn=1006,gd=1007;var Br=1008;var qi=1009,xd=1010,_d=1011,Dc=1012,Zu=1013,Gi=1014,Vi=1015,zr=1016,Ku=1017,$u=1018,ls=1020,yd=1021,Bn=1023,vd=1024,Md=1025,cs=1026,sr=1027,bd=1028,Ju=1029,Ed=1030,ju=1031,Qu=1033,sl=33776,rl=33777,ol=33778,al=33779,_h=35840,yh=35841,vh=35842,Mh=35843,ef=36196,bh=37492,Eh=37496,Sh=37808,Th=37809,wh=37810,Ah=37811,Rh=37812,Ph=37813,Ch=37814,Ih=37815,Lh=37816,Dh=37817,Uh=37818,Nh=37819,Oh=37820,Fh=37821,ll=36492,Bh=36494,zh=36495,Sd=36283,kh=36284,Hh=36285,Gh=36286;var Jo=2300,jo=2301,cl=2302,Vh=2400,Wh=2401,Xh=2402;var tf=3e3,hs=3001,Td=3200,wd=3201,Uc=0,Ad=1,Dn="",Zt="srgb",Li="srgb-linear",Nc="display-p3",Da="display-p3-linear",Qo="linear",Wt="srgb",ea="rec709",ta="p3";var Cs=7680;var qh=519,Rd=512,Pd=513,Cd=514,nf=515,Id=516,Ld=517,Dd=518,Ud=519,Vl=35044;var Yh="300 es",Wl=1035,Ii=2e3,na=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return false;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,l=s.length;r<l;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,Ir=Math.PI/180,kr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function on(i,e,t){return Math.max(e,Math.min(t,i))}function Oc(i,e){return(i%e+e)%e}function Nd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Od(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function Fd(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function Bd(i,e=1){return e-Math.abs(Oc(i,e*2)-e)}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gd(i,e){return i+Math.random()*(e-i)}function Vd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Zh=i);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xd(i){return i*Ir}function qd(i){return i*kr}function Xl(i){return(i&i-1)===0&&i!==0}function Yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ia(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zd(i,e,t,n,s){let r=Math.cos,l=Math.sin,a=r(t/2),u=l(t/2),d=r((e+n)/2),m=l((e+n)/2),x=r((e-n)/2),y=l((e-n)/2),_=r((n-e)/2),E=l((n-e)/2);switch(s){case"XYX":i.set(a*m,u*x,u*y,a*d);break;case"YZY":i.set(u*y,a*m,u*x,a*d);break;case"ZXZ":i.set(u*x,u*y,a*m,a*d);break;case"XZX":i.set(a*m,u*E,u*_,a*d);break;case"YXY":i.set(u*_,a*m,u*E,a*d);break;case"ZYZ":i.set(u*E,u*_,a*m,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var sf={DEG2RAD:Ir,RAD2DEG:kr,generateUUID:yi,clamp:on,euclideanModulo:Oc,mapLinear:Nd,inverseLerp:Od,lerp:Lr,damp:Fd,pingpong:Bd,smoothstep:zd,smootherstep:kd,randInt:Hd,randFloat:Gd,randFloatSpread:Vd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Xl,ceilPowerOfTwo:Yd,floorPowerOfTwo:ia,setQuaternionFromProperEuler:Zd,normalize:kt,denormalize:_i},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=true,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,l=this.y-e.y;return this.x=r*n-l*s+e.x,this.y=r*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(e,t,n,s,r,l,a,u,d){i.prototype.isMatrix3=true,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,l,a,u,d)}set(e,t,n,s,r,l,a,u,d){let m=this.elements;return m[0]=e,m[1]=s,m[2]=a,m[3]=t,m[4]=r,m[5]=u,m[6]=n,m[7]=l,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,l=n[0],a=n[3],u=n[6],d=n[1],m=n[4],x=n[7],y=n[2],_=n[5],E=n[8],R=s[0],M=s[3],c=s[6],P=s[1],w=s[4],k=s[7],Z=s[2],V=s[5],X=s[8];return r[0]=l*R+a*P+u*Z,r[3]=l*M+a*w+u*V,r[6]=l*c+a*k+u*X,r[1]=d*R+m*P+x*Z,r[4]=d*M+m*w+x*V,r[7]=d*c+m*k+x*X,r[2]=y*R+_*P+E*Z,r[5]=y*M+_*w+E*V,r[8]=y*c+_*k+E*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],l=e[4],a=e[5],u=e[6],d=e[7],m=e[8];return t*l*m-t*a*d-n*r*m+n*a*u+s*r*d-s*l*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],l=e[4],a=e[5],u=e[6],d=e[7],m=e[8],x=m*l-a*d,y=a*u-m*r,_=d*r-l*u,E=t*x+n*y+s*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=x*R,e[1]=(s*d-m*n)*R,e[2]=(a*n-s*l)*R,e[3]=y*R,e[4]=(m*t-s*u)*R,e[5]=(s*r-a*t)*R,e[6]=_*R,e[7]=(n*u-d*t)*R,e[8]=(l*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,l,a){let u=Math.cos(r),d=Math.sin(r);return this.set(n*u,n*d,-n*(u*l+d*a)+l+e,-s*d,s*u,-s*(-d*l+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return false;return true}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Pt;function rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return true;return false}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=Hr("canvas");return i.style.display="block",i}var Kh={};function Dr(i){i in Kh||(Kh[i]=true,console.warn(i))}var $h=new Pt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jh=new Pt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vo={[Li]:{transfer:Qo,primaries:ea,toReference:i=>i,fromReference:i=>i},[Zt]:{transfer:Wt,primaries:ea,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Da]:{transfer:Qo,primaries:ta,toReference:i=>i.applyMatrix3(Jh),fromReference:i=>i.applyMatrix3($h)},[Nc]:{transfer:Wt,primaries:ta,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Jh),fromReference:i=>i.applyMatrix3($h).convertLinearToSRGB()}},$d=new Set([Li,Da]),Ht={enabled:true,_workingColorSpace:Li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!$d.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===false||e===t||!e||!t)return i;let n=vo[e].toReference,s=vo[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return vo[i].primaries},getTransfer:function(i){return i===Dn?Qo:vo[i].transfer}};function er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ul(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,sa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=Hr("canvas")),Is.width=e.width,Is.height=e.height;let n=Is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let l=0;l<r.length;l++)r[l]=er(r[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(er(t[n]/255)*255):t[n]=er(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,ra=class{constructor(e=null){this.isSource=true,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=yi(),this.data=e,this.version=0}set needsUpdate(e){e===true&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let l=0,a=s.length;l<a;l++)s[l].isDataTexture?r.push(fl(s[l].image)):r.push(fl(s[l]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jd=0,Un=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=qn,l=Br,a=Bn,u=qi,d=i.DEFAULT_ANISOTROPY,m=Dn){super(),this.isTexture=true,Object.defineProperty(this,"id",{value:jd++}),this.uuid=yi(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=l,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=u,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=true,this.matrix=new Pt,this.generateMipmaps=true,this.premultiplyAlpha=false,this.flipY=true,this.unpackAlignment=4,typeof m=="string"?this.colorSpace=m:(Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=m===hs?Zt:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=false,this.needsPMREMUpdate=false}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=true,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===true&&(this.version++,this.source.needsUpdate=true)}get encoding(){return Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Zt?hs:tf}set encoding(e){Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===hs?Zt:Dn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Yu;Un.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=true,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*r,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*r,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*r,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,d=u[0],m=u[4],x=u[8],y=u[1],_=u[5],E=u[9],R=u[2],M=u[6],c=u[10];if(Math.abs(m-y)<.01&&Math.abs(x-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(m+y)<.1&&Math.abs(x+R)<.1&&Math.abs(E+M)<.1&&Math.abs(d+_+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(d+1)/2,k=(_+1)/2,Z=(c+1)/2,V=(m+y)/4,X=(x+R)/4,W=(E+M)/4;return w>k&&w>Z?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=V/n,r=X/n):k>Z?k<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(k),n=V/s,r=W/s):Z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Z),n=X/r,s=W/r),this.set(n,s,r,t),this}let P=Math.sqrt((M-E)*(M-E)+(x-R)*(x-R)+(y-m)*(y-m));return Math.abs(P)<.001&&(P=1),this.x=(M-E)/P,this.y=(x-R)/P,this.z=(y-m)/P,this.w=Math.acos((d+_+c-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=true,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=false,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===hs?Zt:Dn),n=Object.assign({generateMipmaps:false,internalFormat:null,minFilter:qn,depthBuffer:true,stencilBuffer:false,depthTexture:null,samples:0},n),this.texture=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=true,this.texture.flipY=false,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=true;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=true}},oa=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=true,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ti,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}};var Yl=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=true,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ti,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}};var ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=true,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,l,a){let u=n[s+0],d=n[s+1],m=n[s+2],x=n[s+3],y=r[l+0],_=r[l+1],E=r[l+2],R=r[l+3];if(a===0){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(a===1){e[t+0]=y,e[t+1]=_,e[t+2]=E,e[t+3]=R;return}if(x!==R||u!==y||d!==_||m!==E){let M=1-a,c=u*y+d*_+m*E+x*R,P=c>=0?1:-1,w=1-c*c;if(w>Number.EPSILON){let Z=Math.sqrt(w),V=Math.atan2(Z,c*P);M=Math.sin(M*V)/Z,a=Math.sin(a*V)/Z}let k=a*P;if(u=u*M+y*k,d=d*M+_*k,m=m*M+E*k,x=x*M+R*k,M===1-a){let Z=1/Math.sqrt(u*u+d*d+m*m+x*x);u*=Z,d*=Z,m*=Z,x*=Z}}e[t]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x}static multiplyQuaternionsFlat(e,t,n,s,r,l){let a=n[s],u=n[s+1],d=n[s+2],m=n[s+3],x=r[l],y=r[l+1],_=r[l+2],E=r[l+3];return e[t]=a*E+m*x+u*_-d*y,e[t+1]=u*E+m*y+d*x-a*_,e[t+2]=d*E+m*_+a*y-u*x,e[t+3]=m*E-a*x-u*y-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=true){let n=e._x,s=e._y,r=e._z,l=e._order,a=Math.cos,u=Math.sin,d=a(n/2),m=a(s/2),x=a(r/2),y=u(n/2),_=u(s/2),E=u(r/2);switch(l){case"XYZ":this._x=y*m*x+d*_*E,this._y=d*_*x-y*m*E,this._z=d*m*E+y*_*x,this._w=d*m*x-y*_*E;break;case"YXZ":this._x=y*m*x+d*_*E,this._y=d*_*x-y*m*E,this._z=d*m*E-y*_*x,this._w=d*m*x+y*_*E;break;case"ZXY":this._x=y*m*x-d*_*E,this._y=d*_*x+y*m*E,this._z=d*m*E+y*_*x,this._w=d*m*x-y*_*E;break;case"ZYX":this._x=y*m*x-d*_*E,this._y=d*_*x+y*m*E,this._z=d*m*E-y*_*x,this._w=d*m*x+y*_*E;break;case"YZX":this._x=y*m*x+d*_*E,this._y=d*_*x+y*m*E,this._z=d*m*E-y*_*x,this._w=d*m*x-y*_*E;break;case"XZY":this._x=y*m*x-d*_*E,this._y=d*_*x-y*m*E,this._z=d*m*E+y*_*x,this._w=d*m*x+y*_*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===true&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],l=t[1],a=t[5],u=t[9],d=t[2],m=t[6],x=t[10],y=n+a+x;if(y>0){let _=.5/Math.sqrt(y+1);this._w=.25/_,this._x=(m-u)*_,this._y=(r-d)*_,this._z=(l-s)*_}else if(n>a&&n>x){let _=2*Math.sqrt(1+n-a-x);this._w=(m-u)/_,this._x=.25*_,this._y=(s+l)/_,this._z=(r+d)/_}else if(a>x){let _=2*Math.sqrt(1+a-n-x);this._w=(r-d)/_,this._x=(s+l)/_,this._y=.25*_,this._z=(u+m)/_}else{let _=2*Math.sqrt(1+x-n-a);this._w=(l-s)/_,this._x=(r+d)/_,this._y=(u+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,l=e._w,a=t._x,u=t._y,d=t._z,m=t._w;return this._x=n*m+l*a+s*d-r*u,this._y=s*m+l*u+r*a-n*d,this._z=r*m+l*d+n*u-s*a,this._w=l*m-n*a-s*u-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,l=this._w,a=l*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=l,this._x=n,this._y=s,this._z=r,this;let u=1-a*a;if(u<=Number.EPSILON){let _=1-t;return this._w=_*l+t*this._w,this._x=_*n+t*this._x,this._y=_*s+t*this._y,this._z=_*r+t*this._z,this.normalize(),this}let d=Math.sqrt(u),m=Math.atan2(d,a),x=Math.sin((1-t)*m)/d,y=Math.sin(t*m)/d;return this._w=l*x+this._w*y,this._x=n*x+this._x*y,this._y=s*x+this._y*y,this._z=r*x+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=true,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,l=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*l,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*l,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,l=e.y,a=e.z,u=e.w,d=2*(l*s-a*n),m=2*(a*t-r*s),x=2*(r*n-l*t);return this.x=t+u*d+l*x-a*m,this.y=n+u*m+a*d-r*x,this.z=s+u*x+r*m-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,l=t.x,a=t.y,u=t.z;return this.x=s*u-r*a,this.y=r*l-n*u,this.z=n*a-s*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new G,jh=new ni,Mi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=true,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=false){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=false){e.updateWorldMatrix(false,false);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===true&&r!==void 0&&e.isInstancedMesh!==true)for(let l=0,a=r.count;l<a;l++)e.isMesh===true?e.getVertexPosition(l,jn):jn.fromBufferAttribute(r,l),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,l=s.length;r<l;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return false;this.getCenter(Er),bo.subVectors(this.max,Er),Ls.subVectors(e.a,Er),Ds.subVectors(e.b,Er),Us.subVectors(e.c,Er),Fi.subVectors(Ds,Ls),Bi.subVectors(Us,Ds),es.subVectors(Ls,Us);let t=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-es.z,es.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,es.z,0,-es.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-es.y,es.x,0];return!pl(t,Ls,Ds,Us,bo)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,Ls,Ds,Us,bo))?false:(Eo.crossVectors(Fi,Bi),t=[Eo.x,Eo.y,Eo.z],pl(t,Ls,Ds,Us,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],jn=new G,Mo=new Mi,Ls=new G,Ds=new G,Us=new G,Fi=new G,Bi=new G,es=new G,Er=new G,bo=new G,Eo=new G,ts=new G;function pl(i,e,t,n,s){for(let r=0,l=i.length-3;r<=l;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),u=e.dot(ts),d=t.dot(ts),m=n.dot(ts);if(Math.max(-Math.max(u,d,m),Math.min(u,d,m))>a)return false}return true}var Qd=new Mi,Sr=new G,ml=new G,Gr=class{constructor(e=new G,t=-1){this.isSphere=true,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,l=e.length;r<l;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===true?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(ml)),this.expandByPoint(Sr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new G,gl=new G,So=new G,zi=new G,xl=new G,To=new G,_l=new G,rr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,l=-this.direction.dot(So),a=zi.dot(this.direction),u=-zi.dot(So),d=zi.lengthSq(),m=Math.abs(1-l*l),x,y,_,E;if(m>0)if(x=l*u-a,y=l*a-u,E=r*m,x>=0)if(y>=-E)if(y<=E){let R=1/m;x*=R,y*=R,_=x*(x+l*y+2*a)+y*(l*x+y+2*u)+d}else y=r,x=Math.max(0,-(l*y+a)),_=-x*x+y*(y+2*u)+d;else y=-r,x=Math.max(0,-(l*y+a)),_=-x*x+y*(y+2*u)+d;else y<=-E?(x=Math.max(0,-(-l*r+a)),y=x>0?-r:Math.min(Math.max(-r,-u),r),_=-x*x+y*(y+2*u)+d):y<=E?(x=0,y=Math.min(Math.max(-r,-u),r),_=y*(y+2*u)+d):(x=Math.max(0,-(l*r+a)),y=x>0?r:Math.min(Math.max(-r,-u),r),_=-x*x+y*(y+2*u)+d);else y=l>0?-r:r,x=Math.max(0,-(l*y+a)),_=-x*x+y*(y+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(gl).addScaledVector(So,y),_}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let l=Math.sqrt(r-s),a=n-l,u=n+l;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,l,a,u,d=1/this.direction.x,m=1/this.direction.y,x=1/this.direction.z,y=this.origin;return d>=0?(n=(e.min.x-y.x)*d,s=(e.max.x-y.x)*d):(n=(e.max.x-y.x)*d,s=(e.min.x-y.x)*d),m>=0?(r=(e.min.y-y.y)*m,l=(e.max.y-y.y)*m):(r=(e.max.y-y.y)*m,l=(e.min.y-y.y)*m),n>l||r>s||((r>n||isNaN(n))&&(n=r),(l<s||isNaN(s))&&(s=l),x>=0?(a=(e.min.z-y.z)*x,u=(e.max.z-y.z)*x):(a=(e.max.z-y.z)*x,u=(e.min.z-y.z)*x),n>u||a>s)||((a>n||n!==n)&&(n=a),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){xl.subVectors(t,e),To.subVectors(n,e),_l.crossVectors(xl,To);let l=this.direction.dot(_l),a;if(l>0){if(s)return null;a=1}else if(l<0)a=-1,l=-l;else return null;zi.subVectors(this.origin,e);let u=a*this.direction.dot(To.crossVectors(zi,To));if(u<0)return null;let d=a*this.direction.dot(xl.cross(zi));if(d<0||u+d>l)return null;let m=-a*zi.dot(_l);return m<0?null:this.at(m/l,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(e,t,n,s,r,l,a,u,d,m,x,y,_,E,R,M){i.prototype.isMatrix4=true,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,l,a,u,d,m,x,y,_,E,R,M)}set(e,t,n,s,r,l,a,u,d,m,x,y,_,E,R,M){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=l,c[9]=a,c[13]=u,c[2]=d,c[6]=m,c[10]=x,c[14]=y,c[3]=_,c[7]=E,c[11]=R,c[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),l=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,l=Math.cos(n),a=Math.sin(n),u=Math.cos(s),d=Math.sin(s),m=Math.cos(r),x=Math.sin(r);if(e.order==="XYZ"){let y=l*m,_=l*x,E=a*m,R=a*x;t[0]=u*m,t[4]=-u*x,t[8]=d,t[1]=_+E*d,t[5]=y-R*d,t[9]=-a*u,t[2]=R-y*d,t[6]=E+_*d,t[10]=l*u}else if(e.order==="YXZ"){let y=u*m,_=u*x,E=d*m,R=d*x;t[0]=y+R*a,t[4]=E*a-_,t[8]=l*d,t[1]=l*x,t[5]=l*m,t[9]=-a,t[2]=_*a-E,t[6]=R+y*a,t[10]=l*u}else if(e.order==="ZXY"){let y=u*m,_=u*x,E=d*m,R=d*x;t[0]=y-R*a,t[4]=-l*x,t[8]=E+_*a,t[1]=_+E*a,t[5]=l*m,t[9]=R-y*a,t[2]=-l*d,t[6]=a,t[10]=l*u}else if(e.order==="ZYX"){let y=l*m,_=l*x,E=a*m,R=a*x;t[0]=u*m,t[4]=E*d-_,t[8]=y*d+R,t[1]=u*x,t[5]=R*d+y,t[9]=_*d-E,t[2]=-d,t[6]=a*u,t[10]=l*u}else if(e.order==="YZX"){let y=l*u,_=l*d,E=a*u,R=a*d;t[0]=u*m,t[4]=R-y*x,t[8]=E*x+_,t[1]=x,t[5]=l*m,t[9]=-a*m,t[2]=-d*m,t[6]=_*x+E,t[10]=y-R*x}else if(e.order==="XZY"){let y=l*u,_=l*d,E=a*u,R=a*d;t[0]=u*m,t[4]=-x,t[8]=d*m,t[1]=y*x+R,t[5]=l*m,t[9]=_*x-E,t[2]=E*x-_,t[6]=a*m,t[10]=R*x+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ep,e,tp)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ki.crossVectors(n,Nn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ki.crossVectors(n,Nn)),ki.normalize(),wo.crossVectors(Nn,ki),s[0]=ki.x,s[4]=wo.x,s[8]=Nn.x,s[1]=ki.y,s[5]=wo.y,s[9]=Nn.y,s[2]=ki.z,s[6]=wo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,l=n[0],a=n[4],u=n[8],d=n[12],m=n[1],x=n[5],y=n[9],_=n[13],E=n[2],R=n[6],M=n[10],c=n[14],P=n[3],w=n[7],k=n[11],Z=n[15],V=s[0],X=s[4],W=s[8],A=s[12],U=s[1],ee=s[5],re=s[9],ve=s[13],N=s[2],j=s[6],ue=s[10],b=s[14],q=s[3],ne=s[7],_e=s[11],be=s[15];return r[0]=l*V+a*U+u*N+d*q,r[4]=l*X+a*ee+u*j+d*ne,r[8]=l*W+a*re+u*ue+d*_e,r[12]=l*A+a*ve+u*b+d*be,r[1]=m*V+x*U+y*N+_*q,r[5]=m*X+x*ee+y*j+_*ne,r[9]=m*W+x*re+y*ue+_*_e,r[13]=m*A+x*ve+y*b+_*be,r[2]=E*V+R*U+M*N+c*q,r[6]=E*X+R*ee+M*j+c*ne,r[10]=E*W+R*re+M*ue+c*_e,r[14]=E*A+R*ve+M*b+c*be,r[3]=P*V+w*U+k*N+Z*q,r[7]=P*X+w*ee+k*j+Z*ne,r[11]=P*W+w*re+k*ue+Z*_e,r[15]=P*A+w*ve+k*b+Z*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],l=e[1],a=e[5],u=e[9],d=e[13],m=e[2],x=e[6],y=e[10],_=e[14],E=e[3],R=e[7],M=e[11],c=e[15];return E*(+r*u*x-s*d*x-r*a*y+n*d*y+s*a*_-n*u*_)+R*(+t*u*_-t*d*y+r*l*y-s*l*_+s*d*m-r*u*m)+M*(+t*d*x-t*a*_-r*l*x+n*l*_+r*a*m-n*d*m)+c*(-s*a*m-t*u*x+t*a*y+s*l*x-n*l*y+n*u*m)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],l=e[4],a=e[5],u=e[6],d=e[7],m=e[8],x=e[9],y=e[10],_=e[11],E=e[12],R=e[13],M=e[14],c=e[15],P=x*M*d-R*y*d+R*u*_-a*M*_-x*u*c+a*y*c,w=E*y*d-m*M*d-E*u*_+l*M*_+m*u*c-l*y*c,k=m*R*d-E*x*d+E*a*_-l*R*_-m*a*c+l*x*c,Z=E*x*u-m*R*u-E*a*y+l*R*y+m*a*M-l*x*M,V=t*P+n*w+s*k+r*Z;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return e[0]=P*X,e[1]=(R*y*r-x*M*r-R*s*_+n*M*_+x*s*c-n*y*c)*X,e[2]=(a*M*r-R*u*r+R*s*d-n*M*d-a*s*c+n*u*c)*X,e[3]=(x*u*r-a*y*r-x*s*d+n*y*d+a*s*_-n*u*_)*X,e[4]=w*X,e[5]=(m*M*r-E*y*r+E*s*_-t*M*_-m*s*c+t*y*c)*X,e[6]=(E*u*r-l*M*r-E*s*d+t*M*d+l*s*c-t*u*c)*X,e[7]=(l*y*r-m*u*r+m*s*d-t*y*d-l*s*_+t*u*_)*X,e[8]=k*X,e[9]=(E*x*r-m*R*r-E*n*_+t*R*_+m*n*c-t*x*c)*X,e[10]=(l*R*r-E*a*r+E*n*d-t*R*d-l*n*c+t*a*c)*X,e[11]=(m*a*r-l*x*r-m*n*d+t*x*d+l*n*_-t*a*_)*X,e[12]=Z*X,e[13]=(m*R*s-E*x*s+E*n*y-t*R*y-m*n*M+t*x*M)*X,e[14]=(E*a*s-l*R*s-E*n*u+t*R*u+l*n*M-t*a*M)*X,e[15]=(l*x*s-m*a*s+m*n*u-t*x*u-l*n*y+t*a*y)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,l=e.x,a=e.y,u=e.z,d=r*l,m=r*a;return this.set(d*l+n,d*a-s*u,d*u+s*a,0,d*a+s*u,m*a+n,m*u-s*l,0,d*u-s*a,m*u+s*l,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,l){return this.set(1,n,r,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,l=t._y,a=t._z,u=t._w,d=r+r,m=l+l,x=a+a,y=r*d,_=r*m,E=r*x,R=l*m,M=l*x,c=a*x,P=u*d,w=u*m,k=u*x,Z=n.x,V=n.y,X=n.z;return s[0]=(1-(R+c))*Z,s[1]=(_+k)*Z,s[2]=(E-w)*Z,s[3]=0,s[4]=(_-k)*V,s[5]=(1-(y+c))*V,s[6]=(M+P)*V,s[7]=0,s[8]=(E+w)*X,s[9]=(M-P)*X,s[10]=(1-(y+R))*X,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),l=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let d=1/r,m=1/l,x=1/a;return Qn.elements[0]*=d,Qn.elements[1]*=d,Qn.elements[2]*=d,Qn.elements[4]*=m,Qn.elements[5]*=m,Qn.elements[6]*=m,Qn.elements[8]*=x,Qn.elements[9]*=x,Qn.elements[10]*=x,t.setFromRotationMatrix(Qn),n.x=r,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,l,a=Ii){let u=this.elements,d=2*r/(t-e),m=2*r/(n-s),x=(t+e)/(t-e),y=(n+s)/(n-s),_,E;if(a===Ii)_=-(l+r)/(l-r),E=-2*l*r/(l-r);else if(a===na)_=-l/(l-r),E=-l*r/(l-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=x,u[12]=0,u[1]=0,u[5]=m,u[9]=y,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,l,a=Ii){let u=this.elements,d=1/(t-e),m=1/(n-s),x=1/(l-r),y=(t+e)*d,_=(n+s)*m,E,R;if(a===Ii)E=(l+r)*x,R=-2*x;else if(a===na)E=r*x,R=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=2*d,u[4]=0,u[8]=0,u[12]=-y,u[1]=0,u[5]=2*m,u[9]=0,u[13]=-_,u[2]=0,u[6]=0,u[10]=R,u[14]=-E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return false;return true}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new G,Qn=new Qt,ep=new G(0,0,0),tp=new G(1,1,1),ki=new G,wo=new G,Nn=new G,Qh=new Qt,eu=new ni,aa=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=true,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=true){let s=e.elements,r=s[0],l=s[4],a=s[8],u=s[1],d=s[5],m=s[9],x=s[2],y=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-l,r)):(this._x=Math.atan2(y,d),this._z=0);break;case"YXZ":this._x=Math.asin(-on(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-x,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-on(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(y,_),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(y,d),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-m,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===true&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},np=0,tu=new G,Os=new ni,Ai=new Qt,Ao=new G,Tr=new G,ip=new G,sp=new ni,nu=new G(1,0,0),iu=new G(0,1,0),su=new G(0,0,1),rp={type:"added"},op={type:"removed"},An=class i extends vi{constructor(){super(),this.isObject3D=true,Object.defineProperty(this,"id",{value:np++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new aa,n=new ni,s=new G(1,1,1);function r(){n.setFromEuler(t,false)}function l(){t.setFromQuaternion(n,void 0,false)}t._onChange(r),n._onChange(l),Object.defineProperties(this,{position:{configurable:true,enumerable:true,value:e},rotation:{configurable:true,enumerable:true,value:t},quaternion:{configurable:true,enumerable:true,value:n},scale:{configurable:true,enumerable:true,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Pt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=false,this.layers=new Vr,this.visible=true,this.castShadow=false,this.receiveShadow=false,this.frustumCulled=true,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,true)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(true,false),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Tr,Ao,this.up):Ai.lookAt(Ao,Tr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Ai),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(rp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(true,false),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(true,false),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),this.add(e),e.updateWorldMatrix(false,true),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(true,false),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Tr,e,ip),e}getWorldScale(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Tr,sp,e),e}getWorldDirection(e){this.updateWorldMatrix(true,false);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===false)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=true}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=false,e=true);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===true||e===true)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===true&&n!==null&&n.matrixWorldAutoUpdate===true&&n.updateWorldMatrix(true,false),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===true){let s=this.children;for(let r=0,l=s.length;r<l;r++){let a=s[r];a.matrixWorldAutoUpdate===true&&a.updateWorldMatrix(false,true)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===true&&(s.castShadow=true),this.receiveShadow===true&&(s.receiveShadow=true),this.visible===false&&(s.visible=false),this.frustumCulled===false&&(s.frustumCulled=false),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===false&&(s.matrixAutoUpdate=false),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==true&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let d=0,m=u.length;d<m;d++){let x=u[d];r(e.shapes,x)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,d=this.material.length;u<d;u++)a.push(r(e.materials,this.material[u]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];s.animations.push(r(e.animations,u))}}if(t){let a=l(e.geometries),u=l(e.materials),d=l(e.textures),m=l(e.images),x=l(e.shapes),y=l(e.skeletons),_=l(e.animations),E=l(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),m.length>0&&(n.images=m),x.length>0&&(n.shapes=x),y.length>0&&(n.skeletons=y),_.length>0&&(n.animations=_),E.length>0&&(n.nodes=E)}return n.object=s,n;function l(a){let u=[];for(let d in a){let m=a[d];delete m.metadata,u.push(m)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=true){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===true)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};An.DEFAULT_UP=new G(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=true;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=true;var ei=new G,Ri=new G,yl=new G,Pi=new G,Fs=new G,Bs=new G,ru=new G,vl=new G,Ml=new G,bl=new G,Ro=false,as=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ri.subVectors(n,t),yl.subVectors(e,t);let l=ei.dot(ei),a=ei.dot(Ri),u=ei.dot(yl),d=Ri.dot(Ri),m=Ri.dot(yl),x=l*d-a*a;if(x===0)return r.set(0,0,0),null;let y=1/x,_=(d*u-a*m)*y,E=(l*m-a*u)*y;return r.set(1-_-E,E,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?false:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getUV(e,t,n,s,r,l,a,u){return Ro===false&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ro=true),this.getInterpolation(e,t,n,s,r,l,a,u)}static getInterpolation(e,t,n,s,r,l,a,u){return this.getBarycoord(e,t,n,s,Pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Pi.x),u.addScaledVector(l,Pi.y),u.addScaledVector(a,Pi.z),u)}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ri.subVectors(e,t),ei.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ei.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Ro===false&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ro=true),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,l,a;Fs.subVectors(s,n),Bs.subVectors(r,n),vl.subVectors(e,n);let u=Fs.dot(vl),d=Bs.dot(vl);if(u<=0&&d<=0)return t.copy(n);Ml.subVectors(e,s);let m=Fs.dot(Ml),x=Bs.dot(Ml);if(m>=0&&x<=m)return t.copy(s);let y=u*x-m*d;if(y<=0&&u>=0&&m<=0)return l=u/(u-m),t.copy(n).addScaledVector(Fs,l);bl.subVectors(e,r);let _=Fs.dot(bl),E=Bs.dot(bl);if(E>=0&&_<=E)return t.copy(r);let R=_*d-u*E;if(R<=0&&d>=0&&E<=0)return a=d/(d-E),t.copy(n).addScaledVector(Bs,a);let M=m*E-_*x;if(M<=0&&x-m>=0&&_-E>=0)return ru.subVectors(r,s),a=(x-m)/(x-m+(_-E)),t.copy(s).addScaledVector(ru,a);let c=1/(M+R+y);return l=R*c,a=y*c,t.copy(n).addScaledVector(Fs,l).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xt=class{constructor(e,t,n){return this.isColor=true,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ht.workingColorSpace){if(e=Oc(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,l=2*n-r;this.r=El(l,r,e+1/3),this.g=El(l,r,e),this.b=El(l,r,e-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,l=s[1],a=s[2];switch(l){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],l=r.length;if(l===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=ul(e.r),this.g=ul(e.g),this.b=ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Ht.fromWorkingColorSpace(Tn.copy(this),e),Math.round(on(Tn.r*255,0,255))*65536+Math.round(on(Tn.g*255,0,255))*256+Math.round(on(Tn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,l=Math.max(n,s,r),a=Math.min(n,s,r),u,d,m=(a+l)/2;if(a===l)u=0,d=0;else{let x=l-a;switch(d=m<=.5?x/(l+a):x/(2-l-a),l){case n:u=(s-r)/x+(s<r?6:0);break;case s:u=(r-n)/x+2;break;case r:u=(n-s)/x+4;break}u/=6}return e.h=u,e.s=d,e.l=m,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Zt){Ht.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Po);let n=Lr(Hi.h,Po.h,t),s=Lr(Hi.s,Po.s,t),r=Lr(Hi.l,Po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new xt;xt.NAMES=of;var ap=0,Ui=class extends vi{constructor(){super(),this.isMaterial=true,Object.defineProperty(this,"id",{value:ap++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Qs,this.side=Yi,this.vertexColors=false,this.opacity=1,this.transparent=false,this.alphaHash=false,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=true,this.depthWrite=true,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=false,this.clippingPlanes=null,this.clipIntersection=false,this.clipShadows=false,this.shadowSide=null,this.colorWrite=true,this.precision=null,this.polygonOffset=false,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=false,this.alphaToCoverage=false,this.premultipliedAlpha=false,this.forceSinglePass=false,this.visible=true,this.toneMapped=true,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===true&&(n.vertexColors=true),this.opacity<1&&(n.opacity=this.opacity),this.transparent===true&&(n.transparent=true),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$o&&(n.depthFunc=this.depthFunc),this.depthTest===false&&(n.depthTest=this.depthTest),this.depthWrite===false&&(n.depthWrite=this.depthWrite),this.colorWrite===false&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===true&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===true&&(n.polygonOffset=true),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===true&&(n.dithering=true),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===true&&(n.alphaHash=true),this.alphaToCoverage===true&&(n.alphaToCoverage=true),this.premultipliedAlpha===true&&(n.premultipliedAlpha=true),this.forceSinglePass===true&&(n.forceSinglePass=true),this.wireframe===true&&(n.wireframe=true),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===true&&(n.flatShading=true),this.visible===false&&(n.visible=false),this.toneMapped===false&&(n.toneMapped=false),this.fog===false&&(n.fog=false),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let l=[];for(let a in r){let u=r[a];delete u.metadata,l.push(u)}return l}if(t){let r=s(e.textures),l=s(e.images);r.length>0&&(n.textures=r),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===true&&this.version++}},zn=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=true,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rn=new G,Co=new Se,fn=class{constructor(e,t,n=false){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=true,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===true&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}};var la=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}};var lp=0,Xn=new Qt,Sl=new An,zs=new G,On=new Mi,wr=new Mi,xn=new G,en=class i extends vi{constructor(){super(),this.isBufferGeometry=true,Object.defineProperty(this,"id",{value:lp++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=false,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?ca:la)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=true);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=true}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=true),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new It(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,l=t.length;r<l;r++){let a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(On.min,wr.min),On.expandByPoint(xn),xn.addVectors(On.max,wr.max),On.expandByPoint(xn)):(On.expandByPoint(wr.min),On.expandByPoint(wr.max))}On.getCenter(n);let s=0;for(let r=0,l=e.count;r<l;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,l=t.length;r<l;r++){let a=t[r],u=this.morphTargetsRelative;for(let d=0,m=a.count;d<m;d++)xn.fromBufferAttribute(a,d),u&&(zs.fromBufferAttribute(e,d),xn.add(zs)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,l=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===false&&this.setAttribute("tangent",new fn(new Float32Array(4*a),4));let u=this.getAttribute("tangent").array,d=[],m=[];for(let U=0;U<a;U++)d[U]=new G,m[U]=new G;let x=new G,y=new G,_=new G,E=new Se,R=new Se,M=new Se,c=new G,P=new G;function w(U,ee,re){x.fromArray(s,U*3),y.fromArray(s,ee*3),_.fromArray(s,re*3),E.fromArray(l,U*2),R.fromArray(l,ee*2),M.fromArray(l,re*2),y.sub(x),_.sub(x),R.sub(E),M.sub(E);let ve=1/(R.x*M.y-M.x*R.y);isFinite(ve)&&(c.copy(y).multiplyScalar(M.y).addScaledVector(_,-R.y).multiplyScalar(ve),P.copy(_).multiplyScalar(R.x).addScaledVector(y,-M.x).multiplyScalar(ve),d[U].add(c),d[ee].add(c),d[re].add(c),m[U].add(P),m[ee].add(P),m[re].add(P))}let k=this.groups;k.length===0&&(k=[{start:0,count:n.length}]);for(let U=0,ee=k.length;U<ee;++U){let re=k[U],ve=re.start,N=re.count;for(let j=ve,ue=ve+N;j<ue;j+=3)w(n[j+0],n[j+1],n[j+2])}let Z=new G,V=new G,X=new G,W=new G;function A(U){X.fromArray(r,U*3),W.copy(X);let ee=d[U];Z.copy(ee),Z.sub(X.multiplyScalar(X.dot(ee))).normalize(),V.crossVectors(W,ee);let ve=V.dot(m[U])<0?-1:1;u[U*4]=Z.x,u[U*4+1]=Z.y,u[U*4+2]=Z.z,u[U*4+3]=ve}for(let U=0,ee=k.length;U<ee;++U){let re=k[U],ve=re.start,N=re.count;for(let j=ve,ue=ve+N;j<ue;j+=3)A(n[j+0]),A(n[j+1]),A(n[j+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let y=0,_=n.count;y<_;y++)n.setXYZ(y,0,0,0);let s=new G,r=new G,l=new G,a=new G,u=new G,d=new G,m=new G,x=new G;if(e)for(let y=0,_=e.count;y<_;y+=3){let E=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,R),l.fromBufferAttribute(t,M),m.subVectors(l,r),x.subVectors(s,r),m.cross(x),a.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,M),a.add(m),u.add(m),d.add(m),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(M,d.x,d.y,d.z)}else for(let y=0,_=t.count;y<_;y+=3)s.fromBufferAttribute(t,y+0),r.fromBufferAttribute(t,y+1),l.fromBufferAttribute(t,y+2),m.subVectors(l,r),x.subVectors(s,r),m.cross(x),n.setXYZ(y+0,m.x,m.y,m.z),n.setXYZ(y+1,m.x,m.y,m.z),n.setXYZ(y+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=true}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,u){let d=a.array,m=a.itemSize,x=a.normalized,y=new d.constructor(u.length*m),_=0,E=0;for(let R=0,M=u.length;R<M;R++){a.isInterleavedBufferAttribute?_=u[R]*a.data.stride+a.offset:_=u[R]*m;for(let c=0;c<m;c++)y[E++]=d[_++]}return new fn(y,m,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let u=s[a],d=e(u,n);t.setAttribute(a,d)}let r=this.morphAttributes;for(let a in r){let u=[],d=r[a];for(let m=0,x=d.length;m<x;m++){let y=d[m],_=e(y,n);u.push(_)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let a=0,u=l.length;a<u;a++){let d=l[a];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let s={},r=false;for(let u in this.morphAttributes){let d=this.morphAttributes[u],m=[];for(let x=0,y=d.length;x<y;x++){let _=d[x];m.push(_.toJSON(e.data))}m.length>0&&(s[u]=m,r=true)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let d in s){let m=s[d];this.setAttribute(d,m.clone(t))}let r=e.morphAttributes;for(let d in r){let m=[],x=r[d];for(let y=0,_=x.length;y<_;y++)m.push(x[y].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let d=0,m=l.length;d<m;d++){let x=l[d];this.addGroup(x.start,x.count,x.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new Qt,ns=new rr,Io=new Gr,au=new G,ks=new G,Hs=new G,Gs=new G,Tl=new G,Lo=new G,Do=new Se,Uo=new Se,No=new Se,lu=new G,cu=new G,hu=new G,Oo=new G,Fo=new G,we=class extends An{constructor(e=new en,t=new zn){super(),this.isMesh=true,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let u=0,d=r.length;u<d;u++){let m=a[u],x=r[u];m!==0&&(Tl.fromBufferAttribute(x,e),l?Lo.addScaledVector(Tl,m):Lo.addScaledVector(Tl.sub(t),m))}t.add(Lo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Io.containsPoint(ns.origin)===false&&(ns.intersectSphere(Io,au)===null||ns.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ou.copy(r).invert(),ns.copy(e.ray).applyMatrix4(ou),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===false)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,l=this.material,a=r.index,u=r.attributes.position,d=r.attributes.uv,m=r.attributes.uv1,x=r.attributes.normal,y=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(l))for(let E=0,R=y.length;E<R;E++){let M=y[E],c=l[M.materialIndex],P=Math.max(M.start,_.start),w=Math.min(a.count,Math.min(M.start+M.count,_.start+_.count));for(let k=P,Z=w;k<Z;k+=3){let V=a.getX(k),X=a.getX(k+1),W=a.getX(k+2);s=Bo(this,c,e,n,d,m,x,V,X,W),s&&(s.faceIndex=Math.floor(k/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let E=Math.max(0,_.start),R=Math.min(a.count,_.start+_.count);for(let M=E,c=R;M<c;M+=3){let P=a.getX(M),w=a.getX(M+1),k=a.getX(M+2);s=Bo(this,l,e,n,d,m,x,P,w,k),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(l))for(let E=0,R=y.length;E<R;E++){let M=y[E],c=l[M.materialIndex],P=Math.max(M.start,_.start),w=Math.min(u.count,Math.min(M.start+M.count,_.start+_.count));for(let k=P,Z=w;k<Z;k+=3){let V=k,X=k+1,W=k+2;s=Bo(this,c,e,n,d,m,x,V,X,W),s&&(s.faceIndex=Math.floor(k/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let E=Math.max(0,_.start),R=Math.min(u.count,_.start+_.count);for(let M=E,c=R;M<c;M+=3){let P=M,w=M+1,k=M+2;s=Bo(this,l,e,n,d,m,x,P,w,k),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function cp(i,e,t,n,s,r,l,a){let u;if(e.side===_n?u=n.intersectTriangle(l,r,s,true,a):u=n.intersectTriangle(s,r,l,e.side===Yi,a),u===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Fo);return d<t.near||d>t.far?null:{distance:d,point:Fo.clone(),object:i}}function Bo(i,e,t,n,s,r,l,a,u,d){i.getVertexPosition(a,ks),i.getVertexPosition(u,Hs),i.getVertexPosition(d,Gs);let m=cp(i,e,t,n,ks,Hs,Gs,Oo);if(m){s&&(Do.fromBufferAttribute(s,a),Uo.fromBufferAttribute(s,u),No.fromBufferAttribute(s,d),m.uv=as.getInterpolation(Oo,ks,Hs,Gs,Do,Uo,No,new Se)),r&&(Do.fromBufferAttribute(r,a),Uo.fromBufferAttribute(r,u),No.fromBufferAttribute(r,d),m.uv1=as.getInterpolation(Oo,ks,Hs,Gs,Do,Uo,No,new Se),m.uv2=m.uv1),l&&(lu.fromBufferAttribute(l,a),cu.fromBufferAttribute(l,u),hu.fromBufferAttribute(l,d),m.normal=as.getInterpolation(Oo,ks,Hs,Gs,lu,cu,hu,new G),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let x={a,b:u,c:d,normal:new G,materialIndex:0};as.getNormal(ks,Hs,Gs,x.normal),m.face=x}return m}var Yn=class i extends en{constructor(e=1,t=1,n=1,s=1,r=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:l};let a=this;s=Math.floor(s),r=Math.floor(r),l=Math.floor(l);let u=[],d=[],m=[],x=[],y=0,_=0;E("z","y","x",-1,-1,n,t,e,l,r,0),E("z","y","x",1,-1,n,t,-e,l,r,1),E("x","z","y",1,1,e,n,t,s,l,2),E("x","z","y",1,-1,e,n,-t,s,l,3),E("x","y","z",1,-1,e,t,n,s,r,4),E("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(m,3)),this.setAttribute("uv",new It(x,2));function E(R,M,c,P,w,k,Z,V,X,W,A){let U=k/X,ee=Z/W,re=k/2,ve=Z/2,N=V/2,j=X+1,ue=W+1,b=0,q=0,ne=new G;for(let _e=0;_e<ue;_e++){let be=_e*ee-ve;for(let Ne=0;Ne<j;Ne++){let le=Ne*U-re;ne[R]=le*P,ne[M]=be*w,ne[c]=N,d.push(ne.x,ne.y,ne.z),ne[R]=0,ne[M]=0,ne[c]=V>0?1:-1,m.push(ne.x,ne.y,ne.z),x.push(Ne/X),x.push(1-_e/W),b+=1}}for(let _e=0;_e<W;_e++)for(let be=0;be<X;be++){let Ne=y+be+j*_e,le=y+be+j*(_e+1),de=y+(be+1)+j*(_e+1),Fe=y+(be+1)+j*_e;u.push(Ne,le,Fe),u.push(le,de,Fe),q+=6}a.addGroup(_,q,A),_+=q,y+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function af(i){return i.getRenderTarget()===null?i.outputColorSpace:Ht.workingColorSpace}var Fc={clone:or,merge:Ln},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ui{constructor(e){super(),this.isShaderMaterial=true,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=false,this.wireframeLinewidth=1,this.fog=false,this.lights=false,this.clipping=false,this.forceSinglePass=true,this.extensions={derivatives:false,fragDepth:false,drawBuffers:false,shaderTextureLOD:false,clipCullDistance:false},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=false,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===true&&(n[s]=true);return Object.keys(n).length>0&&(t.extensions=n),t}},ha=class extends An{constructor(){super(),this.isCamera=true,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wn=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=true,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,l){this.aspect=e/t,this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;r+=l.offsetX*s/u,t-=l.offsetY*n/d,s*=l.width/u,n*=l.height/d}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Ws=1,Zl=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new wn(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let l=new wn(Vs,Ws,e,t);l.layers=this.layers,this.add(l);let a=new wn(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let u=new wn(Vs,Ws,e,t);u.layers=this.layers,this.add(u);let d=new wn(Vs,Ws,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,l,a,u]=t;for(let d of t)this.remove(d);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,l,a,u,d,m]=this.children,x=e.getRenderTarget(),y=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=false;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=false,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,l),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,d),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,s),e.render(t,m),e.setRenderTarget(x,y,_),e.xr.enabled=E,n.texture.needsPMREMUpdate=true}},ua=class extends Un{constructor(e,t,n,s,r,l,a,u,d,m){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,n,s,r,l,a,u,d,m),this.isCubeTexture=true,this.flipY=false}get images(){return this.image}set images(e){this.image=e}},Kl=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=true;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===hs?Zt:Dn),this.texture=new ua(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=true,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:false,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Yn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Wi});r.uniforms.tEquirect.value=t;let l=new we(s,r),a=t.minFilter;return t.minFilter===Br&&(t.minFilter=qn),new Zl(1,10,this).update(e,l),t.minFilter=a,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(r)}},wl=new G,dp=new G,pp=new Pt,Fn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=true,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wl.subVectors(n,t).cross(dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),s=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new Gr,zo=new G,Wr=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,l=new Fn){this.planes=[e,t,n,s,r,l]}set(e,t,n,s,r,l){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii){let n=this.planes,s=e.elements,r=s[0],l=s[1],a=s[2],u=s[3],d=s[4],m=s[5],x=s[6],y=s[7],_=s[8],E=s[9],R=s[10],M=s[11],c=s[12],P=s[13],w=s[14],k=s[15];if(n[0].setComponents(u-r,y-d,M-_,k-c).normalize(),n[1].setComponents(u+r,y+d,M+_,k+c).normalize(),n[2].setComponents(u+l,y+m,M+E,k+P).normalize(),n[3].setComponents(u-l,y-m,M-E,k-P).normalize(),n[4].setComponents(u-a,y-x,M-R,k-w).normalize(),t===Ii)n[5].setComponents(u+a,y+x,M+R,k+w).normalize();else if(t===na)n[5].setComponents(a,x,R,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return false;return true}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zo.x=s.normal.x>0?e.max.x:e.min.x,zo.y=s.normal.y>0?e.max.y:e.min.y,zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zo)<0)return false}return true}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return false;return true}clone(){return new this.constructor().copy(this)}};function lf(){let i=null,e=false,t=null,n=null;function s(r,l){t(r,l),n=i.requestAnimationFrame(s)}return{start:function(){e!==true&&t!==null&&(n=i.requestAnimationFrame(s),e=true)},stop:function(){i.cancelAnimationFrame(n),e=false},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mp(i,e){let t=e.isWebGL2,n=new WeakMap;function s(d,m){let x=d.array,y=d.usage,_=x.byteLength,E=i.createBuffer();i.bindBuffer(m,E),i.bufferData(m,x,y),d.onUploadCallback();let R;if(x instanceof Float32Array)R=i.FLOAT;else if(x instanceof Uint16Array)if(d.isFloat16BufferAttribute)if(t)R=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else R=i.UNSIGNED_SHORT;else if(x instanceof Int16Array)R=i.SHORT;else if(x instanceof Uint32Array)R=i.UNSIGNED_INT;else if(x instanceof Int32Array)R=i.INT;else if(x instanceof Int8Array)R=i.BYTE;else if(x instanceof Uint8Array)R=i.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)R=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:E,type:R,bytesPerElement:x.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,m,x){let y=m.array,_=m._updateRange,E=m.updateRanges;if(i.bindBuffer(x,d),_.count===-1&&E.length===0&&i.bufferSubData(x,0,y),E.length!==0){for(let R=0,M=E.length;R<M;R++){let c=E[R];t?i.bufferSubData(x,c.start*y.BYTES_PER_ELEMENT,y,c.start,c.count):i.bufferSubData(x,c.start*y.BYTES_PER_ELEMENT,y.subarray(c.start,c.start+c.count))}m.clearUpdateRanges()}_.count!==-1&&(t?i.bufferSubData(x,_.offset*y.BYTES_PER_ELEMENT,y,_.offset,_.count):i.bufferSubData(x,_.offset*y.BYTES_PER_ELEMENT,y.subarray(_.offset,_.offset+_.count)),_.count=-1),m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function a(d){d.isInterleavedBufferAttribute&&(d=d.data);let m=n.get(d);m&&(i.deleteBuffer(m.buffer),n.delete(d))}function u(d,m){if(d.isGLBufferAttribute){let y=n.get(d);(!y||y.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}d.isInterleavedBufferAttribute&&(d=d.data);let x=n.get(d);if(x===void 0)n.set(d,s(d,m));else if(x.version<d.version){if(x.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(x.buffer,d,m),x.version=d.version}}return{get:l,remove:a,update:u}}var vt=class i extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,l=t/2,a=Math.floor(n),u=Math.floor(s),d=a+1,m=u+1,x=e/a,y=t/u,_=[],E=[],R=[],M=[];for(let c=0;c<m;c++){let P=c*y-l;for(let w=0;w<d;w++){let k=w*x-r;E.push(k,-P,0),R.push(0,0,1),M.push(w/a),M.push(1-c/u)}}for(let c=0;c<u;c++)for(let P=0;P<a;P++){let w=P+d*c,k=P+d*(c+1),Z=P+1+d*(c+1),V=P+1+d*c;_.push(w,k,V),_.push(k,Z,V)}this.setIndex(_),this.setAttribute("position",new It(E,3)),this.setAttribute("normal",new It(R,3)),this.setAttribute("uv",new It(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,s0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,c0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,m0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,g0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,I0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,em=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Em=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Um=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,km=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ym=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wt={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:yp,alphatest_fragment:vp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Sp,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Pp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Op,color_pars_vertex:Fp,color_vertex:Bp,common:zp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Vp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:c0,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:e0,fog_fragment:t0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:f0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:b0,map_fragment:E0,map_pars_fragment:S0,map_particle_fragment:T0,map_particle_pars_fragment:w0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphcolor_vertex:P0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:O0,normal_vertex:F0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:fm,uv_vertex:dm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:xm,backgroundCube_frag:_m,cube_vert:ym,cube_frag:vm,depth_vert:Mm,depth_frag:bm,distanceRGBA_vert:Em,distanceRGBA_frag:Sm,equirect_vert:Tm,equirect_frag:wm,linedashed_vert:Am,linedashed_frag:Rm,meshbasic_vert:Pm,meshbasic_frag:Cm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:Nm,meshnormal_frag:Om,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:km,meshtoon_vert:Hm,meshtoon_frag:Gm,points_vert:Vm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Zm},De={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},xi={basic:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new xt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Ln([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Ln([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new xt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Ln([De.points,De.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Ln([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Ln([De.common,De.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Ln([De.sprite,De.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Ln([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Ln([De.lights,De.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};xi.physical={uniforms:Ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var ko={r:0,b:0,g:0};function Km(i,e,t,n,s,r,l){let a=new xt(0),u=r===true?0:1,d,m,x=null,y=0,_=null;function E(M,c){let P=false,w=c.isScene===true?c.background:null;w&&w.isTexture&&(w=(c.backgroundBlurriness>0?t:e).get(w)),w===null?R(a,u):w&&w.isColor&&(R(w,1),P=true);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,l):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(i.autoClear||P)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),w&&(w.isCubeTexture||w.mapping===La)?(m===void 0&&(m=new we(new Yn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:or(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:_n,depthTest:false,depthWrite:false,fog:false})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(Z,V,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===false?-1:1,m.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,m.material.toneMapped=Ht.getTransfer(w.colorSpace)!==Wt,(x!==w||y!==w.version||_!==i.toneMapping)&&(m.material.needsUpdate=true,x=w,y=w.version,_=i.toneMapping),m.layers.enableAll(),M.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(d===void 0&&(d=new we(new vt(2,2),new ii({name:"BackgroundMaterial",uniforms:or(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Yi,depthTest:false,depthWrite:false,fog:false})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,d.material.toneMapped=Ht.getTransfer(w.colorSpace)!==Wt,w.matrixAutoUpdate===true&&w.updateMatrix(),d.material.uniforms.uvTransform.value.copy(w.matrix),(x!==w||y!==w.version||_!==i.toneMapping)&&(d.material.needsUpdate=true,x=w,y=w.version,_=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function R(M,c){M.getRGB(ko,af(i)),n.buffers.color.setClear(ko.r,ko.g,ko.b,c,l)}return{getClearColor:function(){return a},setClearColor:function(M,c=1){a.set(M),u=c,R(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,R(a,u)},render:E}}function $m(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),l=n.isWebGL2||r!==null,a={},u=M(null),d=u,m=false;function x(N,j,ue,b,q){let ne=false;if(l){let _e=R(b,ue,j);d!==_e&&(d=_e,_(d.object)),ne=c(N,b,ue,q),ne&&P(N,b,ue,q)}else{let _e=j.wireframe===true;(d.geometry!==b.id||d.program!==ue.id||d.wireframe!==_e)&&(d.geometry=b.id,d.program=ue.id,d.wireframe=_e,ne=true)}q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(ne||m)&&(m=false,W(N,j,ue,b),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function y(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function _(N){return n.isWebGL2?i.bindVertexArray(N):r.bindVertexArrayOES(N)}function E(N){return n.isWebGL2?i.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function R(N,j,ue){let b=ue.wireframe===true,q=a[N.id];q===void 0&&(q={},a[N.id]=q);let ne=q[j.id];ne===void 0&&(ne={},q[j.id]=ne);let _e=ne[b];return _e===void 0&&(_e=M(y()),ne[b]=_e),_e}function M(N){let j=[],ue=[],b=[];for(let q=0;q<s;q++)j[q]=0,ue[q]=0,b[q]=0;return{geometry:null,program:null,wireframe:false,newAttributes:j,enabledAttributes:ue,attributeDivisors:b,object:N,attributes:{},index:null}}function c(N,j,ue,b){let q=d.attributes,ne=j.attributes,_e=0,be=ue.getAttributes();for(let Ne in be)if(be[Ne].location>=0){let de=q[Ne],Fe=ne[Ne];if(Fe===void 0&&(Ne==="instanceMatrix"&&N.instanceMatrix&&(Fe=N.instanceMatrix),Ne==="instanceColor"&&N.instanceColor&&(Fe=N.instanceColor)),de===void 0||de.attribute!==Fe||Fe&&de.data!==Fe.data)return true;_e++}return d.attributesNum!==_e||d.index!==b}function P(N,j,ue,b){let q={},ne=j.attributes,_e=0,be=ue.getAttributes();for(let Ne in be)if(be[Ne].location>=0){let de=ne[Ne];de===void 0&&(Ne==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),Ne==="instanceColor"&&N.instanceColor&&(de=N.instanceColor));let Fe={};Fe.attribute=de,de&&de.data&&(Fe.data=de.data),q[Ne]=Fe,_e++}d.attributes=q,d.attributesNum=_e,d.index=b}function w(){let N=d.newAttributes;for(let j=0,ue=N.length;j<ue;j++)N[j]=0}function k(N){Z(N,0)}function Z(N,j){let ue=d.newAttributes,b=d.enabledAttributes,q=d.attributeDivisors;ue[N]=1,b[N]===0&&(i.enableVertexAttribArray(N),b[N]=1),q[N]!==j&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,j),q[N]=j)}function V(){let N=d.newAttributes,j=d.enabledAttributes;for(let ue=0,b=j.length;ue<b;ue++)j[ue]!==N[ue]&&(i.disableVertexAttribArray(ue),j[ue]=0)}function X(N,j,ue,b,q,ne,_e){_e===true?i.vertexAttribIPointer(N,j,ue,q,ne):i.vertexAttribPointer(N,j,ue,b,q,ne)}function W(N,j,ue,b){if(n.isWebGL2===false&&(N.isInstancedMesh||b.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;w();let q=b.attributes,ne=ue.getAttributes(),_e=j.defaultAttributeValues;for(let be in ne){let Ne=ne[be];if(Ne.location>=0){let le=q[be];if(le===void 0&&(be==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),be==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),le!==void 0){let de=le.normalized,Fe=le.itemSize,We=t.get(le);if(We===void 0)continue;let Xe=We.buffer,nt=We.type,dt=We.bytesPerElement,Qe=n.isWebGL2===true&&(nt===i.INT||nt===i.UNSIGNED_INT||le.gpuType===Zu);if(le.isInterleavedBufferAttribute){let Mt=le.data,ie=Mt.stride,Jt=le.offset;if(Mt.isInstancedInterleavedBuffer){for(let Ke=0;Ke<Ne.locationSize;Ke++)Z(Ne.location+Ke,Mt.meshPerAttribute);N.isInstancedMesh!==true&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ke=0;Ke<Ne.locationSize;Ke++)k(Ne.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Ke=0;Ke<Ne.locationSize;Ke++)X(Ne.location+Ke,Fe/Ne.locationSize,nt,de,ie*dt,(Jt+Fe/Ne.locationSize*Ke)*dt,Qe)}else{if(le.isInstancedBufferAttribute){for(let Mt=0;Mt<Ne.locationSize;Mt++)Z(Ne.location+Mt,le.meshPerAttribute);N.isInstancedMesh!==true&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Mt=0;Mt<Ne.locationSize;Mt++)k(Ne.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Mt=0;Mt<Ne.locationSize;Mt++)X(Ne.location+Mt,Fe/Ne.locationSize,nt,de,Fe*dt,Fe/Ne.locationSize*Mt*dt,Qe)}}else if(_e!==void 0){let de=_e[be];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(Ne.location,de);break;case 3:i.vertexAttrib3fv(Ne.location,de);break;case 4:i.vertexAttrib4fv(Ne.location,de);break;default:i.vertexAttrib1fv(Ne.location,de)}}}}V()}function A(){re();for(let N in a){let j=a[N];for(let ue in j){let b=j[ue];for(let q in b)E(b[q].object),delete b[q];delete j[ue]}delete a[N]}}function U(N){if(a[N.id]===void 0)return;let j=a[N.id];for(let ue in j){let b=j[ue];for(let q in b)E(b[q].object),delete b[q];delete j[ue]}delete a[N.id]}function ee(N){for(let j in a){let ue=a[j];if(ue[N.id]===void 0)continue;let b=ue[N.id];for(let q in b)E(b[q].object),delete b[q];delete ue[N.id]}}function re(){ve(),m=true,d!==u&&(d=u,_(d.object))}function ve(){u.geometry=null,u.program=null,u.wireframe=false}return{setup:x,reset:re,resetDefaultState:ve,dispose:A,releaseStatesOfGeometry:U,releaseStatesOfProgram:ee,initAttributes:w,enableAttribute:k,disableUnusedAttributes:V}}function Jm(i,e,t,n){let s=n.isWebGL2,r;function l(m){r=m}function a(m,x){i.drawArrays(r,m,x),t.update(x,r,1)}function u(m,x,y){if(y===0)return;let _,E;if(s)_=i,E="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),E="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[E](r,m,x,y),t.update(x,r,y)}function d(m,x,y){if(y===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let E=0;E<y;E++)this.render(m[E],x[E]);else{_.multiDrawArraysWEBGL(r,m,0,x,0,y);let E=0;for(let R=0;R<y;R++)E+=x[R];t.update(E,r,1)}}this.setMode=l,this.render=a,this.renderInstances=u,this.renderMultiDraw=d}function jm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===true){let X=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(X.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(X){if(X==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";X="mediump"}return X==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",u=r(a);u!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",u,"instead."),a=u);let d=l||e.has("WEBGL_draw_buffers"),m=t.logarithmicDepthBuffer===true,x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),E=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),R=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),c=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=y>0,k=l||e.has("OES_texture_float"),Z=w&&k,V=l?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:l,drawBuffers:d,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:m,maxTextures:x,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:E,maxAttributes:R,maxVertexUniforms:M,maxVaryings:c,maxFragmentUniforms:P,vertexTextures:w,floatFragmentTextures:k,floatVertexTextures:Z,maxSamples:V}}function Qm(i){let e=this,t=null,n=0,s=false,r=false,l=new Fn,a=new Pt,u={value:null,needsUpdate:false};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){let _=x.length!==0||y||n!==0||s;return s=y,n=x.length,_},this.beginShadows=function(){r=true,m(null)},this.endShadows=function(){r=false},this.setGlobalState=function(x,y){t=m(x,y,0)},this.setState=function(x,y,_){let E=x.clippingPlanes,R=x.clipIntersection,M=x.clipShadows,c=i.get(x);if(!s||E===null||E.length===0||r&&!M)r?m(null):d();else{let P=r?0:n,w=P*4,k=c.clippingState||null;u.value=k,k=m(E,y,w,_);for(let Z=0;Z!==w;++Z)k[Z]=t[Z];c.clippingState=k,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(x,y,_,E){let R=x!==null?x.length:0,M=null;if(R!==0){if(M=u.value,E!==true||M===null){let c=_+R*4,P=y.matrixWorldInverse;a.getNormalMatrix(P),(M===null||M.length<c)&&(M=new Float32Array(c));for(let w=0,k=_;w!==R;++w,k+=4)l.copy(x[w]).applyMatrix4(P,a),l.normal.toArray(M,k),M[k+3]=l.constant}u.value=M,u.needsUpdate=true}return e.numPlanes=R,e.numIntersection=0,M}}function eg(i){let e=new WeakMap;function t(l,a){return a===kl?l.mapping=nr:a===Hl&&(l.mapping=ir),l}function n(l){if(l&&l.isTexture){let a=l.mapping;if(a===kl||a===Hl)if(e.has(l)){let u=e.get(l).texture;return t(u,l.mapping)}else{let u=l.image;if(u&&u.height>0){let d=new Kl(u.height/2);return d.fromEquirectangularTexture(i,l),e.set(l,d),l.addEventListener("dispose",s),t(d.texture,l.mapping)}else return null}}return l}function s(l){let a=l.target;a.removeEventListener("dispose",s);let u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ar=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,l=2e3){super(),this.isOrthographicCamera=true,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,l){this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,l=n+e,a=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,l=r+d*this.view.width,a-=m*this.view.offsetY,u=a-m*this.view.height}this.projectionMatrix.makeOrthographic(r,l,a,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$s=4,uu=[.125,.215,.35,.446,.526,.582],os=20,Al=new ar,fu=new xt,Rl=null,Pl=0,Cl=0,ss=(1+Math.sqrt(5))/2,Xs=1/ss,du=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,ss,Xs),new G(0,ss,-Xs),new G(Xs,0,ss),new G(-Xs,0,ss),new G(ss,Xs,0),new G(-ss,Xs,0)],lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Rl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=true,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rl,Pl,Cl),e.scissorTest=false,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:false,type:zr,format:Bn,colorSpace:Li,depthBuffer:false},s=pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=ng(r,e,t)}return s}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,Al)}_sceneToCubeUV(e,t,n,s){let a=new wn(90,1,t,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,y=m.toneMapping;m.getClearColor(fu),m.toneMapping=Xi,m.autoClear=false;let _=new zn({name:"PMREM.Background",side:_n,depthWrite:false,depthTest:false}),E=new we(new Yn,_),R=false,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,R=true):(_.color.copy(fu),R=true);for(let c=0;c<6;c++){let P=c%3;P===0?(a.up.set(0,u[c],0),a.lookAt(d[c],0,0)):P===1?(a.up.set(0,0,u[c]),a.lookAt(0,d[c],0)):(a.up.set(0,u[c],0),a.lookAt(0,0,d[c]));let w=this._cubeSize;Ho(s,P*w,c>2?w:0,w,w),m.setRenderTarget(s),R&&m.render(E,a),m.render(e,a)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=y,m.autoClear=x,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===false?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let r=s?this._cubemapMaterial:this._equirectMaterial,l=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let u=this._cubeSize;Ho(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(l,Al)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=false;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=du[(s-1)%du.length];this._blur(e,s-1,s,r,l)}t.autoClear=n}_blur(e,t,n,s,r){let l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,s,"latitudinal",r),this._halfBlur(l,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,l,a){let u=this._renderer,d=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,x=new we(this._lodPlanes[s],d),y=d.uniforms,_=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*os-1),R=r/E,M=isFinite(r)?1+Math.floor(m*R):os;M>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${os}`);let c=[],P=0;for(let X=0;X<os;++X){let W=X/R,A=Math.exp(-W*W/2);c.push(A),X===0?P+=A:X<M&&(P+=2*A)}for(let X=0;X<c.length;X++)c[X]=c[X]/P;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=c,y.latitudinal.value=l==="latitudinal",a&&(y.poleAxis.value=a);let{_lodMax:w}=this;y.dTheta.value=E,y.mipInt.value=w-n;let k=this._sizeLods[s],Z=3*k*(s>w-$s?s-w+$s:0),V=4*(this._cubeSize-k);Ho(t,Z,V,3*k,2*k),u.setRenderTarget(t),u.render(x,Al)}};function tg(i){let e=[],t=[],n=[],s=i,r=i-$s+1+uu.length;for(let l=0;l<r;l++){let a=Math.pow(2,s);t.push(a);let u=1/a;l>i-$s?u=uu[l-i+$s-1]:l===0&&(u=0),n.push(u);let d=1/(a-2),m=-d,x=1+d,y=[m,m,x,m,x,x,m,m,x,x,m,x],_=6,E=6,R=3,M=2,c=1,P=new Float32Array(R*E*_),w=new Float32Array(M*E*_),k=new Float32Array(c*E*_);for(let V=0;V<_;V++){let X=V%3*2/3-1,W=V>2?0:-1,A=[X,W,0,X+2/3,W,0,X+2/3,W+1,0,X,W,0,X+2/3,W+1,0,X,W+1,0];P.set(A,R*E*V),w.set(y,M*E*V);let U=[V,V,V,V,V,V];k.set(U,c*E*V)}let Z=new en;Z.setAttribute("position",new fn(P,R)),Z.setAttribute("uv",new fn(w,M)),Z.setAttribute("faceIndex",new fn(k,c)),e.push(Z),s>$s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pu(i,e,t){let n=new Di(i,e,t);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=true,n}function Ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ng(i,e,t){let n=new Float32Array(os),s=new G(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:false},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:false,depthWrite:false})}function mu(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:false,depthWrite:false})}function gu(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:false,depthWrite:false})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ig(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let u=a.mapping,d=u===kl||u===Hl,m=u===nr||u===ir;if(d||m)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===true){a.needsPMREMUpdate=false;let x=e.get(a);return t===null&&(t=new lr(i)),x=d?t.fromEquirectangular(a,x):t.fromCubemap(a,x),e.set(a,x),x.texture}else{if(e.has(a))return e.get(a).texture;{let x=a.image;if(d&&x&&x.height>0||m&&x&&s(x)){t===null&&(t=new lr(i));let y=d?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,y),a.addEventListener("dispose",r),y.texture}else return null}}}return a}function s(a){let u=0,d=6;for(let m=0;m<d;m++)a[m]!==void 0&&u++;return u===d}function r(a){let u=a.target;u.removeEventListener("dispose",r);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,e,t,n){let s={},r=new WeakMap;function l(x){let y=x.target;y.index!==null&&e.remove(y.index);for(let E in y.attributes)e.remove(y.attributes[E]);for(let E in y.morphAttributes){let R=y.morphAttributes[E];for(let M=0,c=R.length;M<c;M++)e.remove(R[M])}y.removeEventListener("dispose",l),delete s[y.id];let _=r.get(y);_&&(e.remove(_),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===true&&delete y._maxInstanceCount,t.memory.geometries--}function a(x,y){return s[y.id]===true||(y.addEventListener("dispose",l),s[y.id]=true,t.memory.geometries++),y}function u(x){let y=x.attributes;for(let E in y)e.update(y[E],i.ARRAY_BUFFER);let _=x.morphAttributes;for(let E in _){let R=_[E];for(let M=0,c=R.length;M<c;M++)e.update(R[M],i.ARRAY_BUFFER)}}function d(x){let y=[],_=x.index,E=x.attributes.position,R=0;if(_!==null){let P=_.array;R=_.version;for(let w=0,k=P.length;w<k;w+=3){let Z=P[w+0],V=P[w+1],X=P[w+2];y.push(Z,V,V,X,X,Z)}}else if(E!==void 0){let P=E.array;R=E.version;for(let w=0,k=P.length/3-1;w<k;w+=3){let Z=w+0,V=w+1,X=w+2;y.push(Z,V,V,X,X,Z)}}else return;let M=new(rf(y)?ca:la)(y,1);M.version=R;let c=r.get(x);c&&e.remove(c),r.set(x,M)}function m(x){let y=r.get(x);if(y){let _=x.index;_!==null&&y.version<_.version&&d(x)}else d(x);return r.get(x)}return{get:a,update:u,getWireframeAttribute:m}}function og(i,e,t,n){let s=n.isWebGL2,r;function l(_){r=_}let a,u;function d(_){a=_.type,u=_.bytesPerElement}function m(_,E){i.drawElements(r,E,a,_*u),t.update(E,r,1)}function x(_,E,R){if(R===0)return;let M,c;if(s)M=i,c="drawElementsInstanced";else if(M=e.get("ANGLE_instanced_arrays"),c="drawElementsInstancedANGLE",M===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[c](r,E,a,_*u,R),t.update(E,r,R)}function y(_,E,R){if(R===0)return;let M=e.get("WEBGL_multi_draw");if(M===null)for(let c=0;c<R;c++)this.render(_[c]/u,E[c]);else{M.multiDrawElementsWEBGL(r,E,0,a,_,0,R);let c=0;for(let P=0;P<R;P++)c+=E[P];t.update(c,r,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=x,this.renderMultiDraw=y}function ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,l,a){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:true,reset:s,update:n}}function lg(i,e){return i[0]-e[0]}function cg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function hg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,l=new Kt,a=[];for(let d=0;d<8;d++)a[d]=[d,0];function u(d,m,x){let y=d.morphTargetInfluences;if(e.isWebGL2===true){let _=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,E=_!==void 0?_.length:0,R=r.get(m);if(R===void 0||R.count!==E){let N=function(){re.dispose(),r.delete(m),m.removeEventListener("dispose",N)};R!==void 0&&R.texture.dispose();let P=m.morphAttributes.position!==void 0,w=m.morphAttributes.normal!==void 0,k=m.morphAttributes.color!==void 0,Z=m.morphAttributes.position||[],V=m.morphAttributes.normal||[],X=m.morphAttributes.color||[],W=0;P===true&&(W=1),w===true&&(W=2),k===true&&(W=3);let A=m.attributes.position.count*W,U=1;A>e.maxTextureSize&&(U=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let ee=new Float32Array(A*U*4*E),re=new oa(ee,A,U,E);re.type=Vi,re.needsUpdate=true;let ve=W*4;for(let j=0;j<E;j++){let ue=Z[j],b=V[j],q=X[j],ne=A*U*4*j;for(let _e=0;_e<ue.count;_e++){let be=_e*ve;P===true&&(l.fromBufferAttribute(ue,_e),ee[ne+be+0]=l.x,ee[ne+be+1]=l.y,ee[ne+be+2]=l.z,ee[ne+be+3]=0),w===true&&(l.fromBufferAttribute(b,_e),ee[ne+be+4]=l.x,ee[ne+be+5]=l.y,ee[ne+be+6]=l.z,ee[ne+be+7]=0),k===true&&(l.fromBufferAttribute(q,_e),ee[ne+be+8]=l.x,ee[ne+be+9]=l.y,ee[ne+be+10]=l.z,ee[ne+be+11]=q.itemSize===4?l.w:1)}}R={count:E,texture:re,size:new Se(A,U)},r.set(m,R),m.addEventListener("dispose",N)}let M=0;for(let P=0;P<y.length;P++)M+=y[P];let c=m.morphTargetsRelative?1:1-M;x.getUniforms().setValue(i,"morphTargetBaseInfluence",c),x.getUniforms().setValue(i,"morphTargetInfluences",y),x.getUniforms().setValue(i,"morphTargetsTexture",R.texture,t),x.getUniforms().setValue(i,"morphTargetsTextureSize",R.size)}else{let _=y===void 0?0:y.length,E=n[m.id];if(E===void 0||E.length!==_){E=[];for(let w=0;w<_;w++)E[w]=[w,0];n[m.id]=E}for(let w=0;w<_;w++){let k=E[w];k[0]=w,k[1]=y[w]}E.sort(cg);for(let w=0;w<8;w++)w<_&&E[w][1]?(a[w][0]=E[w][0],a[w][1]=E[w][1]):(a[w][0]=Number.MAX_SAFE_INTEGER,a[w][1]=0);a.sort(lg);let R=m.morphAttributes.position,M=m.morphAttributes.normal,c=0;for(let w=0;w<8;w++){let k=a[w],Z=k[0],V=k[1];Z!==Number.MAX_SAFE_INTEGER&&V?(R&&m.getAttribute("morphTarget"+w)!==R[Z]&&m.setAttribute("morphTarget"+w,R[Z]),M&&m.getAttribute("morphNormal"+w)!==M[Z]&&m.setAttribute("morphNormal"+w,M[Z]),s[w]=V,c+=V):(R&&m.hasAttribute("morphTarget"+w)===true&&m.deleteAttribute("morphTarget"+w),M&&m.hasAttribute("morphNormal"+w)===true&&m.deleteAttribute("morphNormal"+w),s[w]=0)}let P=m.morphTargetsRelative?1:1-c;x.getUniforms().setValue(i,"morphTargetBaseInfluence",P),x.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:u}}function ug(i,e,t,n){let s=new WeakMap;function r(u){let d=n.render.frame,m=u.geometry,x=e.get(u,m);if(s.get(x)!==d&&(e.update(x),s.set(x,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===false&&u.addEventListener("dispose",a),s.get(u)!==d&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){let y=u.skeleton;s.get(y)!==d&&(y.update(),s.set(y,d))}return x}function l(){s=new WeakMap}function a(u){let d=u.target;d.removeEventListener("dispose",a),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:l}}var fa=class extends Un{constructor(e,t,n,s,r,l,a,u,d,m){if(m=m!==void 0?m:cs,m!==cs&&m!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===cs&&(n=Gi),n===void 0&&m===sr&&(n=ls),super(null,s,r,l,a,u,m,n,d),this.isDepthTexture=true,this.image={width:e,height:t},this.magFilter=a!==void 0?a:un,this.minFilter=u!==void 0?u:un,this.flipY=false,this.generateMipmaps=false,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cf=new Un,hf=new fa(1,1);hf.compareFunction=nf;var uf=new oa,ff=new Yl,df=new ua,xu=[],_u=[],yu=new Float32Array(16),vu=new Float32Array(9),Mu=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),e!==0){n.toArray(r,0);for(let l=1,a=0;l!==e;++l)a+=t,i[l].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return false;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return false;return true}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ua(i,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,false,e),pn(t,e)}else{if(dn(t,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,false,Mu),pn(t,n)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,false,e),pn(t,e)}else{if(dn(t,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,false,vu),pn(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,false,e),pn(t,e)}else{if(dn(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,false,yu),pn(t,n)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?hf:cf;t.setTexture2D(e||r,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||df,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uf,s)}function Ig(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return Sg;case 36295:return Tg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Lg(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Ng(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,false,t)}function Fg(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,false,t)}function Bg(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,false,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function kg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Gg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Wg(i,e){i.uniform2uiv(this.addr,e)}function Xg(i,e){i.uniform3uiv(this.addr,e)}function qg(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let l=0;l!==s;++l)t.setTexture2D(e[l]||cf,r[l])}function Zg(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||ff,r[l])}function Kg(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let l=0;l!==s;++l)t.setTextureCube(e[l]||df,r[l])}function $g(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||uf,r[l])}function Jg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Og;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return $g}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}},Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jg(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,l=s.length;r!==l;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function bu(i,e){i.seq.push(e),i.map[e.id]=e}function jg(i,e,t){let n=i.name,s=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),l=Il.lastIndex,a=r[1],u=r[2]==="]",d=r[3];if(u&&(a=a|0),d===void 0||d==="["&&l+2===s){bu(t,d===void 0?new $l(a,i,e):new Jl(a,i,e));break}else{let x=t.map[a];x===void 0&&(x=new jl(a),bu(t,x)),t=x}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),l=e.getUniformLocation(t,r.name);jg(r,l,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,l=t.length;r!==l;++r){let a=t[r],u=n[a.id];u.needsUpdate!==false&&a.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let l=e[s];l.id in t&&n.push(l)}return n}};function Eu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qg=37297,e1=0;function t1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let l=s;l<r;l++){let a=l+1;n.push(`${a===e?">":" "} ${a}: ${t[l]}`)}return n.join(`
`)}function n1(i){let e=Ht.getPrimaries(Ht.workingColorSpace),t=Ht.getPrimaries(i),n;switch(e===t?n="":e===ta&&t===ea?n="LinearDisplayP3ToLinearSRGB":e===ea&&t===ta&&(n="LinearSRGBToLinearDisplayP3"),i){case Li:case Da:return[n,"LinearTransferOETF"];case Zt:case Nc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let l=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t1(i.getShaderSource(e),l)}else return s}function i1(i,e){let t=n1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function s1(i,e){let t;switch(e){case ud:t="Linear";break;case fd:t="Reinhard";break;case dd:t="OptimizedCineon";break;case Lc:t="ACESFilmic";break;case md:t="AgX";break;case pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function r1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Js).join(`
`)}function o1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Js).join(`
`)}function a1(i){let e=[];for(let t in i){let n=i[t];n!==false&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),l=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[l]={type:r.type,location:i.getAttribLocation(e,l),locationSize:a}}return t}function Js(i){return i!==""}function Tu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(c1,u1)}var h1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function u1(i,e){let t=wt[e];if(t===void 0){let n=h1.get(e);if(n!==void 0)t=wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(f1,d1)}function d1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ic?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function m1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case La:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function x1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:e="ENVMAP_BLENDING_MULTIPLY";break;case cd:e="ENVMAP_BLENDING_MIX";break;case hd:e="ENVMAP_BLENDING_ADD";break}return e}function _1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function y1(i,e,t,n){let s=i.getContext(),r=t.defines,l=t.vertexShader,a=t.fragmentShader,u=p1(t),d=m1(t),m=g1(t),x=x1(t),y=_1(t),_=t.isWebGL2?"":r1(t),E=o1(t),R=a1(r),M=s.createProgram(),c,P,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R].filter(Js).join(`
`),c.length>0&&(c+=`
`),P=[_,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R].filter(Js).join(`
`),P.length>0&&(P+=`
`)):(c=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===false?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),P=[_,Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,i1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),l=Ql(l),l=Tu(l,t),l=wu(l,t),a=Ql(a),a=Tu(a,t),a=wu(a,t),l=Au(l),a=Au(a),t.isWebGL2&&t.isRawShaderMaterial!==true&&(w=`#version 300 es
`,c=[E,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,P=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);let k=w+c+l,Z=w+P+a,V=Eu(s,s.VERTEX_SHADER,k),X=Eu(s,s.FRAGMENT_SHADER,Z);s.attachShader(M,V),s.attachShader(M,X),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===true&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function W(re){if(i.debug.checkShaderErrors){let ve=s.getProgramInfoLog(M).trim(),N=s.getShaderInfoLog(V).trim(),j=s.getShaderInfoLog(X).trim(),ue=true,b=true;if(s.getProgramParameter(M,s.LINK_STATUS)===false)if(ue=false,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,V,X);else{let q=Su(s,V,"vertex"),ne=Su(s,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Program Info Log: `+ve+`
`+q+`
`+ne)}else ve!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ve):(N===""||j==="")&&(b=false);b&&(re.diagnostics={runnable:ue,programLog:ve,vertexShader:{log:N,prefix:c},fragmentShader:{log:j,prefix:P}})}s.deleteShader(V),s.deleteShader(X),A=new tr(s,M),U=l1(s,M)}let A;this.getUniforms=function(){return A===void 0&&W(this),A};let U;this.getAttributes=function(){return U===void 0&&W(this),U};let ee=t.rendererExtensionParallelShaderCompile===false;return this.isReady=function(){return ee===false&&(ee=s.getProgramParameter(M,Qg)),ee},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=V,this.fragmentShader=X,this}var v1=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(s)===false&&(l.add(s),s.usedTimes++),l.has(r)===false&&(l.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tc(e),t.set(e,n)),n}},tc=class{constructor(e){this.id=v1++,this.code=e,this.usedTimes=0}};function M1(i,e,t,n,s,r,l){let a=new Vr,u=new ec,d=[],m=s.isWebGL2,x=s.logarithmicDepthBuffer,y=s.vertexTextures,_=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(A){return A===0?"uv":`uv${A}`}function M(A,U,ee,re,ve){let N=re.fog,j=ve.geometry,ue=A.isMeshStandardMaterial?re.environment:null,b=(A.isMeshStandardMaterial?t:e).get(A.envMap||ue),q=b&&b.mapping===La?b.image.height:null,ne=E[A.type];A.precision!==null&&(_=s.getMaxPrecision(A.precision),_!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",_,"instead."));let _e=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,be=_e!==void 0?_e.length:0,Ne=0;j.morphAttributes.position!==void 0&&(Ne=1),j.morphAttributes.normal!==void 0&&(Ne=2),j.morphAttributes.color!==void 0&&(Ne=3);let le,de,Fe,We;if(ne){let mn=xi[ne];le=mn.vertexShader,de=mn.fragmentShader}else le=A.vertexShader,de=A.fragmentShader,u.update(A),Fe=u.getVertexShaderID(A),We=u.getFragmentShaderID(A);let Xe=i.getRenderTarget(),nt=ve.isInstancedMesh===true,dt=ve.isBatchedMesh===true,Qe=!!A.map,Mt=!!A.matcap,ie=!!b,Jt=!!A.aoMap,Ke=!!A.lightMap,ot=!!A.bumpMap,Ge=!!A.normalMap,zt=!!A.displacementMap,yt=!!A.emissiveMap,B=!!A.metalnessMap,D=!!A.roughnessMap,te=A.anisotropy>0,Ee=A.clearcoat>0,ye=A.iridescence>0,Te=A.sheen>0,Ye=A.transmission>0,Be=te&&!!A.anisotropyMap,Ve=Ee&&!!A.clearcoatMap,$e=Ee&&!!A.clearcoatNormalMap,rt=Ee&&!!A.clearcoatRoughnessMap,Me=ye&&!!A.iridescenceMap,lt=ye&&!!A.iridescenceThicknessMap,Y=Te&&!!A.sheenColorMap,ge=Te&&!!A.sheenRoughnessMap,se=!!A.specularMap,pe=!!A.specularColorMap,Oe=!!A.specularIntensityMap,St=Ye&&!!A.transmissionMap,Rt=Ye&&!!A.thicknessMap,Le=!!A.gradientMap,Ce=!!A.alphaMap,K=A.alphaTest>0,Re=!!A.alphaHash,Ae=!!A.extensions,et=!!j.attributes.uv1,Je=!!j.attributes.uv2,Dt=!!j.attributes.uv3,Ut=Xi;return A.toneMapped&&(Xe===null||Xe.isXRRenderTarget===true)&&(Ut=i.toneMapping),{isWebGL2:m,shaderID:ne,shaderType:A.type,shaderName:A.name,vertexShader:le,fragmentShader:de,defines:A.defines,customVertexShaderID:Fe,customFragmentShaderID:We,isRawShaderMaterial:A.isRawShaderMaterial===true,glslVersion:A.glslVersion,precision:_,batching:dt,instancing:nt,instancingColor:nt&&ve.instanceColor!==null,supportsVertexTextures:y,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===true?Xe.texture.colorSpace:Li,map:Qe,matcap:Mt,envMap:ie,envMapMode:ie&&b.mapping,envMapCubeUVHeight:q,aoMap:Jt,lightMap:Ke,bumpMap:ot,normalMap:Ge,displacementMap:y&&zt,emissiveMap:yt,normalMapObjectSpace:Ge&&A.normalMapType===Ad,normalMapTangentSpace:Ge&&A.normalMapType===Uc,metalnessMap:B,roughnessMap:D,anisotropy:te,anisotropyMap:Be,clearcoat:Ee,clearcoatMap:Ve,clearcoatNormalMap:$e,clearcoatRoughnessMap:rt,iridescence:ye,iridescenceMap:Me,iridescenceThicknessMap:lt,sheen:Te,sheenColorMap:Y,sheenRoughnessMap:ge,specularMap:se,specularColorMap:pe,specularIntensityMap:Oe,transmission:Ye,transmissionMap:St,thicknessMap:Rt,gradientMap:Le,opaque:A.transparent===false&&A.blending===Qs,alphaMap:Ce,alphaTest:K,alphaHash:Re,combine:A.combine,mapUv:Qe&&R(A.map.channel),aoMapUv:Jt&&R(A.aoMap.channel),lightMapUv:Ke&&R(A.lightMap.channel),bumpMapUv:ot&&R(A.bumpMap.channel),normalMapUv:Ge&&R(A.normalMap.channel),displacementMapUv:zt&&R(A.displacementMap.channel),emissiveMapUv:yt&&R(A.emissiveMap.channel),metalnessMapUv:B&&R(A.metalnessMap.channel),roughnessMapUv:D&&R(A.roughnessMap.channel),anisotropyMapUv:Be&&R(A.anisotropyMap.channel),clearcoatMapUv:Ve&&R(A.clearcoatMap.channel),clearcoatNormalMapUv:$e&&R(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&R(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&R(A.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&R(A.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&R(A.sheenColorMap.channel),sheenRoughnessMapUv:ge&&R(A.sheenRoughnessMap.channel),specularMapUv:se&&R(A.specularMap.channel),specularColorMapUv:pe&&R(A.specularColorMap.channel),specularIntensityMapUv:Oe&&R(A.specularIntensityMap.channel),transmissionMapUv:St&&R(A.transmissionMap.channel),thicknessMapUv:Rt&&R(A.thicknessMap.channel),alphaMapUv:Ce&&R(A.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ge||te),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===true&&!!j.attributes.color&&j.attributes.color.itemSize===4,vertexUv1s:et,vertexUv2s:Je,vertexUv3s:Dt,pointsUvs:ve.isPoints===true&&!!j.attributes.uv&&(Qe||Ce),fog:!!N,useFog:A.fog===true,fogExp2:N&&N.isFogExp2,flatShading:A.flatShading===true,sizeAttenuation:A.sizeAttenuation===true,logarithmicDepthBuffer:x,skinning:ve.isSkinnedMesh===true,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ne,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&ee.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Qe&&A.map.isVideoTexture===true&&Ht.getTransfer(A.map.colorSpace)===Wt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===vn,flipSided:A.side===_n,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:Ae&&A.extensions.derivatives===true,extensionFragDepth:Ae&&A.extensions.fragDepth===true,extensionDrawBuffers:Ae&&A.extensions.drawBuffers===true,extensionShaderTextureLOD:Ae&&A.extensions.shaderTextureLOD===true,extensionClipCullDistance:Ae&&A.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:m||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:m||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:m||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function c(A){let U=[];if(A.shaderID?U.push(A.shaderID):(U.push(A.customVertexShaderID),U.push(A.customFragmentShaderID)),A.defines!==void 0)for(let ee in A.defines)U.push(ee),U.push(A.defines[ee]);return A.isRawShaderMaterial===false&&(P(U,A),w(U,A),U.push(i.outputColorSpace)),U.push(A.customProgramCacheKey),U.join()}function P(A,U){A.push(U.precision),A.push(U.outputColorSpace),A.push(U.envMapMode),A.push(U.envMapCubeUVHeight),A.push(U.mapUv),A.push(U.alphaMapUv),A.push(U.lightMapUv),A.push(U.aoMapUv),A.push(U.bumpMapUv),A.push(U.normalMapUv),A.push(U.displacementMapUv),A.push(U.emissiveMapUv),A.push(U.metalnessMapUv),A.push(U.roughnessMapUv),A.push(U.anisotropyMapUv),A.push(U.clearcoatMapUv),A.push(U.clearcoatNormalMapUv),A.push(U.clearcoatRoughnessMapUv),A.push(U.iridescenceMapUv),A.push(U.iridescenceThicknessMapUv),A.push(U.sheenColorMapUv),A.push(U.sheenRoughnessMapUv),A.push(U.specularMapUv),A.push(U.specularColorMapUv),A.push(U.specularIntensityMapUv),A.push(U.transmissionMapUv),A.push(U.thicknessMapUv),A.push(U.combine),A.push(U.fogExp2),A.push(U.sizeAttenuation),A.push(U.morphTargetsCount),A.push(U.morphAttributeCount),A.push(U.numDirLights),A.push(U.numPointLights),A.push(U.numSpotLights),A.push(U.numSpotLightMaps),A.push(U.numHemiLights),A.push(U.numRectAreaLights),A.push(U.numDirLightShadows),A.push(U.numPointLightShadows),A.push(U.numSpotLightShadows),A.push(U.numSpotLightShadowsWithMaps),A.push(U.numLightProbes),A.push(U.shadowMapType),A.push(U.toneMapping),A.push(U.numClippingPlanes),A.push(U.numClipIntersection),A.push(U.depthPacking)}function w(A,U){a.disableAll(),U.isWebGL2&&a.enable(0),U.supportsVertexTextures&&a.enable(1),U.instancing&&a.enable(2),U.instancingColor&&a.enable(3),U.matcap&&a.enable(4),U.envMap&&a.enable(5),U.normalMapObjectSpace&&a.enable(6),U.normalMapTangentSpace&&a.enable(7),U.clearcoat&&a.enable(8),U.iridescence&&a.enable(9),U.alphaTest&&a.enable(10),U.vertexColors&&a.enable(11),U.vertexAlphas&&a.enable(12),U.vertexUv1s&&a.enable(13),U.vertexUv2s&&a.enable(14),U.vertexUv3s&&a.enable(15),U.vertexTangents&&a.enable(16),U.anisotropy&&a.enable(17),U.alphaHash&&a.enable(18),U.batching&&a.enable(19),A.push(a.mask),a.disableAll(),U.fog&&a.enable(0),U.useFog&&a.enable(1),U.flatShading&&a.enable(2),U.logarithmicDepthBuffer&&a.enable(3),U.skinning&&a.enable(4),U.morphTargets&&a.enable(5),U.morphNormals&&a.enable(6),U.morphColors&&a.enable(7),U.premultipliedAlpha&&a.enable(8),U.shadowMapEnabled&&a.enable(9),U.useLegacyLights&&a.enable(10),U.doubleSided&&a.enable(11),U.flipSided&&a.enable(12),U.useDepthPacking&&a.enable(13),U.dithering&&a.enable(14),U.transmission&&a.enable(15),U.sheen&&a.enable(16),U.opaque&&a.enable(17),U.pointsUvs&&a.enable(18),U.decodeVideoTexture&&a.enable(19),A.push(a.mask)}function k(A){let U=E[A.type],ee;if(U){let re=xi[U];ee=Fc.clone(re.uniforms)}else ee=A.uniforms;return ee}function Z(A,U){let ee;for(let re=0,ve=d.length;re<ve;re++){let N=d[re];if(N.cacheKey===U){ee=N,++ee.usedTimes;break}}return ee===void 0&&(ee=new y1(i,U,A,r),d.push(ee)),ee}function V(A){if(--A.usedTimes===0){let U=d.indexOf(A);d[U]=d[d.length-1],d.pop(),A.destroy()}}function X(A){u.remove(A)}function W(){u.dispose()}return{getParameters:M,getProgramCacheKey:c,getUniforms:k,acquireProgram:Z,releaseProgram:V,releaseShaderCache:X,programs:d,dispose:W}}function b1(){let i=new WeakMap;function e(r){let l=i.get(r);return l===void 0&&(l={},i.set(r,l)),l}function t(r){i.delete(r)}function n(r,l,a){i.get(r)[l]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function l(x,y,_,E,R,M){let c=i[e];return c===void 0?(c={id:x.id,object:x,geometry:y,material:_,groupOrder:E,renderOrder:x.renderOrder,z:R,group:M},i[e]=c):(c.id=x.id,c.object=x,c.geometry=y,c.material=_,c.groupOrder=E,c.renderOrder=x.renderOrder,c.z=R,c.group=M),e++,c}function a(x,y,_,E,R,M){let c=l(x,y,_,E,R,M);_.transmission>0?n.push(c):_.transparent===true?s.push(c):t.push(c)}function u(x,y,_,E,R,M){let c=l(x,y,_,E,R,M);_.transmission>0?n.unshift(c):_.transparent===true?s.unshift(c):t.unshift(c)}function d(x,y){t.length>1&&t.sort(x||E1),n.length>1&&n.sort(y||Pu),s.length>1&&s.sort(y||Pu)}function m(){for(let x=e,y=i.length;x<y;x++){let _=i[x];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:u,finish:m,sort:d}}function S1(){let i=new WeakMap;function e(n,s){let r=i.get(n),l;return r===void 0?(l=new Cu,i.set(n,[l])):s>=r.length?(l=new Cu,r.push(l)):l=r[s],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new xt};break;case"SpotLight":t={position:new G,direction:new G,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function w1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A1=0;function R1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P1(i,e){let t=new T1,n=w1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new G);let r=new G,l=new Qt,a=new Qt;function u(m,x){let y=0,_=0,E=0;for(let re=0;re<9;re++)s.probe[re].set(0,0,0);let R=0,M=0,c=0,P=0,w=0,k=0,Z=0,V=0,X=0,W=0,A=0;m.sort(R1);let U=x===true?Math.PI:1;for(let re=0,ve=m.length;re<ve;re++){let N=m[re],j=N.color,ue=N.intensity,b=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)y+=j.r*ue*U,_+=j.g*ue*U,E+=j.b*ue*U;else if(N.isLightProbe){for(let ne=0;ne<9;ne++)s.probe[ne].addScaledVector(N.sh.coefficients[ne],ue);A++}else if(N.isDirectionalLight){let ne=t.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity*U),N.castShadow){let _e=N.shadow,be=n.get(N);be.shadowBias=_e.bias,be.shadowNormalBias=_e.normalBias,be.shadowRadius=_e.radius,be.shadowMapSize=_e.mapSize,s.directionalShadow[R]=be,s.directionalShadowMap[R]=q,s.directionalShadowMatrix[R]=N.shadow.matrix,k++}s.directional[R]=ne,R++}else if(N.isSpotLight){let ne=t.get(N);ne.position.setFromMatrixPosition(N.matrixWorld),ne.color.copy(j).multiplyScalar(ue*U),ne.distance=b,ne.coneCos=Math.cos(N.angle),ne.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ne.decay=N.decay,s.spot[c]=ne;let _e=N.shadow;if(N.map&&(s.spotLightMap[X]=N.map,X++,_e.updateMatrices(N),N.castShadow&&W++),s.spotLightMatrix[c]=_e.matrix,N.castShadow){let be=n.get(N);be.shadowBias=_e.bias,be.shadowNormalBias=_e.normalBias,be.shadowRadius=_e.radius,be.shadowMapSize=_e.mapSize,s.spotShadow[c]=be,s.spotShadowMap[c]=q,V++}c++}else if(N.isRectAreaLight){let ne=t.get(N);ne.color.copy(j).multiplyScalar(ue),ne.halfWidth.set(N.width*.5,0,0),ne.halfHeight.set(0,N.height*.5,0),s.rectArea[P]=ne,P++}else if(N.isPointLight){let ne=t.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity*U),ne.distance=N.distance,ne.decay=N.decay,N.castShadow){let _e=N.shadow,be=n.get(N);be.shadowBias=_e.bias,be.shadowNormalBias=_e.normalBias,be.shadowRadius=_e.radius,be.shadowMapSize=_e.mapSize,be.shadowCameraNear=_e.camera.near,be.shadowCameraFar=_e.camera.far,s.pointShadow[M]=be,s.pointShadowMap[M]=q,s.pointShadowMatrix[M]=N.shadow.matrix,Z++}s.point[M]=ne,M++}else if(N.isHemisphereLight){let ne=t.get(N);ne.skyColor.copy(N.color).multiplyScalar(ue*U),ne.groundColor.copy(N.groundColor).multiplyScalar(ue*U),s.hemi[w]=ne,w++}}P>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===true?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):i.has("OES_texture_float_linear")===true?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===true?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=y,s.ambient[1]=_,s.ambient[2]=E;let ee=s.hash;(ee.directionalLength!==R||ee.pointLength!==M||ee.spotLength!==c||ee.rectAreaLength!==P||ee.hemiLength!==w||ee.numDirectionalShadows!==k||ee.numPointShadows!==Z||ee.numSpotShadows!==V||ee.numSpotMaps!==X||ee.numLightProbes!==A)&&(s.directional.length=R,s.spot.length=c,s.rectArea.length=P,s.point.length=M,s.hemi.length=w,s.directionalShadow.length=k,s.directionalShadowMap.length=k,s.pointShadow.length=Z,s.pointShadowMap.length=Z,s.spotShadow.length=V,s.spotShadowMap.length=V,s.directionalShadowMatrix.length=k,s.pointShadowMatrix.length=Z,s.spotLightMatrix.length=V+X-W,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=A,ee.directionalLength=R,ee.pointLength=M,ee.spotLength=c,ee.rectAreaLength=P,ee.hemiLength=w,ee.numDirectionalShadows=k,ee.numPointShadows=Z,ee.numSpotShadows=V,ee.numSpotMaps=X,ee.numLightProbes=A,s.version=A1++)}function d(m,x){let y=0,_=0,E=0,R=0,M=0,c=x.matrixWorldInverse;for(let P=0,w=m.length;P<w;P++){let k=m[P];if(k.isDirectionalLight){let Z=s.directional[y];Z.direction.setFromMatrixPosition(k.matrixWorld),r.setFromMatrixPosition(k.target.matrixWorld),Z.direction.sub(r),Z.direction.transformDirection(c),y++}else if(k.isSpotLight){let Z=s.spot[E];Z.position.setFromMatrixPosition(k.matrixWorld),Z.position.applyMatrix4(c),Z.direction.setFromMatrixPosition(k.matrixWorld),r.setFromMatrixPosition(k.target.matrixWorld),Z.direction.sub(r),Z.direction.transformDirection(c),E++}else if(k.isRectAreaLight){let Z=s.rectArea[R];Z.position.setFromMatrixPosition(k.matrixWorld),Z.position.applyMatrix4(c),a.identity(),l.copy(k.matrixWorld),l.premultiply(c),a.extractRotation(l),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),Z.halfWidth.applyMatrix4(a),Z.halfHeight.applyMatrix4(a),R++}else if(k.isPointLight){let Z=s.point[_];Z.position.setFromMatrixPosition(k.matrixWorld),Z.position.applyMatrix4(c),_++}else if(k.isHemisphereLight){let Z=s.hemi[M];Z.direction.setFromMatrixPosition(k.matrixWorld),Z.direction.transformDirection(c),M++}}}return{setup:u,setupView:d,state:s}}function Iu(i,e){let t=new P1(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function l(x){n.push(x)}function a(x){s.push(x)}function u(x){t.setup(n,x)}function d(x){t.setupView(n,x)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:u,setupLightsView:d,pushLight:l,pushShadow:a}}function C1(i,e){let t=new WeakMap;function n(r,l=0){let a=t.get(r),u;return a===void 0?(u=new Iu(i,e),t.set(r,[u])):l>=a.length?(u=new Iu(i,e),a.push(u)):u=a[l],u}function s(){t=new WeakMap}return{get:n,dispose:s}}var nc=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=true,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=false,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=true,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function D1(i,e,t){let n=new Wr,s=new Se,r=new Se,l=new Kt,a=new nc({depthPacking:wd}),u=new ic,d={},m=t.maxTextureSize,x={[Yi]:_n,[_n]:Yi,[vn]:vn},y=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:I1,fragmentShader:L1}),_=y.clone();_.defines.HORIZONTAL_PASS=1;let E=new en;E.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new we(E,y),M=this;this.enabled=false,this.autoUpdate=true,this.needsUpdate=false,this.type=Xu;let c=this.type;this.render=function(V,X,W){if(M.enabled===false||M.autoUpdate===false&&M.needsUpdate===false||V.length===0)return;let A=i.getRenderTarget(),U=i.getActiveCubeFace(),ee=i.getActiveMipmapLevel(),re=i.state;re.setBlending(Wi),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(true),re.setScissorTest(false);let ve=c!==Ci&&this.type===Ci,N=c===Ci&&this.type!==Ci;for(let j=0,ue=V.length;j<ue;j++){let b=V[j],q=b.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",b,"has no shadow.");continue}if(q.autoUpdate===false&&q.needsUpdate===false)continue;s.copy(q.mapSize);let ne=q.getFrameExtents();if(s.multiply(ne),r.copy(q.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/ne.x),s.x=r.x*ne.x,q.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/ne.y),s.y=r.y*ne.y,q.mapSize.y=r.y)),q.map===null||ve===true||N===true){let be=this.type!==Ci?{minFilter:un,magFilter:un}:{};q.map!==null&&q.map.dispose(),q.map=new Di(s.x,s.y,be),q.map.texture.name=b.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let _e=q.getViewportCount();for(let be=0;be<_e;be++){let Ne=q.getViewport(be);l.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),re.viewport(l),q.updateMatrices(b,be),n=q.getFrustum(),k(X,W,q.camera,b,this.type)}q.isPointLightShadow!==true&&this.type===Ci&&P(q,W),q.needsUpdate=false}c=this.type,M.needsUpdate=false,i.setRenderTarget(A,U,ee)};function P(V,X){let W=e.update(R);y.defines.VSM_SAMPLES!==V.blurSamples&&(y.defines.VSM_SAMPLES=V.blurSamples,_.defines.VSM_SAMPLES=V.blurSamples,y.needsUpdate=true,_.needsUpdate=true),V.mapPass===null&&(V.mapPass=new Di(s.x,s.y)),y.uniforms.shadow_pass.value=V.map.texture,y.uniforms.resolution.value=V.mapSize,y.uniforms.radius.value=V.radius,i.setRenderTarget(V.mapPass),i.clear(),i.renderBufferDirect(X,null,W,y,R,null),_.uniforms.shadow_pass.value=V.mapPass.texture,_.uniforms.resolution.value=V.mapSize,_.uniforms.radius.value=V.radius,i.setRenderTarget(V.map),i.clear(),i.renderBufferDirect(X,null,W,_,R,null)}function w(V,X,W,A){let U=null,ee=W.isPointLight===true?V.customDistanceMaterial:V.customDepthMaterial;if(ee!==void 0)U=ee;else if(U=W.isPointLight===true?u:a,i.localClippingEnabled&&X.clipShadows===true&&Array.isArray(X.clippingPlanes)&&X.clippingPlanes.length!==0||X.displacementMap&&X.displacementScale!==0||X.alphaMap&&X.alphaTest>0||X.map&&X.alphaTest>0){let re=U.uuid,ve=X.uuid,N=d[re];N===void 0&&(N={},d[re]=N);let j=N[ve];j===void 0&&(j=U.clone(),N[ve]=j,X.addEventListener("dispose",Z)),U=j}if(U.visible=X.visible,U.wireframe=X.wireframe,A===Ci?U.side=X.shadowSide!==null?X.shadowSide:X.side:U.side=X.shadowSide!==null?X.shadowSide:x[X.side],U.alphaMap=X.alphaMap,U.alphaTest=X.alphaTest,U.map=X.map,U.clipShadows=X.clipShadows,U.clippingPlanes=X.clippingPlanes,U.clipIntersection=X.clipIntersection,U.displacementMap=X.displacementMap,U.displacementScale=X.displacementScale,U.displacementBias=X.displacementBias,U.wireframeLinewidth=X.wireframeLinewidth,U.linewidth=X.linewidth,W.isPointLight===true&&U.isMeshDistanceMaterial===true){let re=i.properties.get(U);re.light=W}return U}function k(V,X,W,A,U){if(V.visible===false)return;if(V.layers.test(X.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&U===Ci)&&(!V.frustumCulled||n.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,V.matrixWorld);let ve=e.update(V),N=V.material;if(Array.isArray(N)){let j=ve.groups;for(let ue=0,b=j.length;ue<b;ue++){let q=j[ue],ne=N[q.materialIndex];if(ne&&ne.visible){let _e=w(V,ne,A,U);V.onBeforeShadow(i,V,X,W,ve,_e,q),i.renderBufferDirect(W,null,ve,_e,V,q),V.onAfterShadow(i,V,X,W,ve,_e,q)}}}else if(N.visible){let j=w(V,N,A,U);V.onBeforeShadow(i,V,X,W,ve,j,null),i.renderBufferDirect(W,null,ve,j,V,null),V.onAfterShadow(i,V,X,W,ve,j,null)}}let re=V.children;for(let ve=0,N=re.length;ve<N;ve++)k(re[ve],X,W,A,U)}function Z(V){V.target.removeEventListener("dispose",Z);for(let W in d){let A=d[W],U=V.target.uuid;U in A&&(A[U].dispose(),delete A[U])}}}function U1(i,e,t){let n=t.isWebGL2;function s(){let K=false,Re=new Kt,Ae=null,et=new Kt(0,0,0,0);return{setMask:function(Je){Ae!==Je&&!K&&(i.colorMask(Je,Je,Je,Je),Ae=Je)},setLocked:function(Je){K=Je},setClear:function(Je,Dt,Ut,tn,mn){mn===true&&(Je*=tn,Dt*=tn,Ut*=tn),Re.set(Je,Dt,Ut,tn),et.equals(Re)===false&&(i.clearColor(Je,Dt,Ut,tn),et.copy(Re))},reset:function(){K=false,Ae=null,et.set(-1,0,0,0)}}}function r(){let K=false,Re=null,Ae=null,et=null;return{setTest:function(Je){Je?dt(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(Je){Re!==Je&&!K&&(i.depthMask(Je),Re=Je)},setFunc:function(Je){if(Ae!==Je){switch(Je){case nd:i.depthFunc(i.NEVER);break;case id:i.depthFunc(i.ALWAYS);break;case sd:i.depthFunc(i.LESS);break;case $o:i.depthFunc(i.LEQUAL);break;case rd:i.depthFunc(i.EQUAL);break;case od:i.depthFunc(i.GEQUAL);break;case ad:i.depthFunc(i.GREATER);break;case ld:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Je}},setLocked:function(Je){K=Je},setClear:function(Je){et!==Je&&(i.clearDepth(Je),et=Je)},reset:function(){K=false,Re=null,Ae=null,et=null}}}function l(){let K=false,Re=null,Ae=null,et=null,Je=null,Dt=null,Ut=null,tn=null,mn=null;return{setTest:function(bt){K||(bt?dt(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(bt){Re!==bt&&!K&&(i.stencilMask(bt),Re=bt)},setFunc:function(bt,gn,kn){(Ae!==bt||et!==gn||Je!==kn)&&(i.stencilFunc(bt,gn,kn),Ae=bt,et=gn,Je=kn)},setOp:function(bt,gn,kn){(Dt!==bt||Ut!==gn||tn!==kn)&&(i.stencilOp(bt,gn,kn),Dt=bt,Ut=gn,tn=kn)},setLocked:function(bt){K=bt},setClear:function(bt){mn!==bt&&(i.clearStencil(bt),mn=bt)},reset:function(){K=false,Re=null,Ae=null,et=null,Je=null,Dt=null,Ut=null,tn=null,mn=null}}}let a=new s,u=new r,d=new l,m=new WeakMap,x=new WeakMap,y={},_={},E=new WeakMap,R=[],M=null,c=false,P=null,w=null,k=null,Z=null,V=null,X=null,W=null,A=new xt(0,0,0),U=0,ee=false,re=null,ve=null,N=null,j=null,ue=null,b=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=false,ne=0,_e=i.getParameter(i.VERSION);_e.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(_e)[1]),q=ne>=1):_e.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),q=ne>=2);let be=null,Ne={},le=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Fe=new Kt().fromArray(le),We=new Kt().fromArray(de);function Xe(K,Re,Ae,et){let Je=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(K,Dt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Ae;Ut++)n&&(K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY)?i.texImage3D(Re,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Je):i.texImage2D(Re+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Je);return Dt}let nt={};nt[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(nt[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),u.setClear(1),d.setClear(0),dt(i.DEPTH_TEST),u.setFunc($o),yt(false),B(fh),dt(i.CULL_FACE),Ge(Wi);function dt(K){y[K]!==true&&(i.enable(K),y[K]=true)}function Qe(K){y[K]!==false&&(i.disable(K),y[K]=false)}function Mt(K,Re){return _[K]!==Re?(i.bindFramebuffer(K,Re),_[K]=Re,n&&(K===i.DRAW_FRAMEBUFFER&&(_[i.FRAMEBUFFER]=Re),K===i.FRAMEBUFFER&&(_[i.DRAW_FRAMEBUFFER]=Re)),true):false}function ie(K,Re){let Ae=R,et=false;if(K)if(Ae=E.get(Re),Ae===void 0&&(Ae=[],E.set(Re,Ae)),K.isWebGLMultipleRenderTargets){let Je=K.texture;if(Ae.length!==Je.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Ut=Je.length;Dt<Ut;Dt++)Ae[Dt]=i.COLOR_ATTACHMENT0+Dt;Ae.length=Je.length,et=true}}else Ae[0]!==i.COLOR_ATTACHMENT0&&(Ae[0]=i.COLOR_ATTACHMENT0,et=true);else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,et=true);et&&(t.isWebGL2?i.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function Jt(K){return M!==K?(i.useProgram(K),M=K,true):false}let Ke={[rs]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};if(n)Ke[mh]=i.MIN,Ke[gh]=i.MAX;else{let K=e.get("EXT_blend_minmax");K!==null&&(Ke[mh]=K.MIN_EXT,Ke[gh]=K.MAX_EXT)}let ot={[Vf]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(K,Re,Ae,et,Je,Dt,Ut,tn,mn,bt){if(K===Wi){c===true&&(Qe(i.BLEND),c=false);return}if(c===false&&(dt(i.BLEND),c=true),K!==kf){if(K!==P||bt!==ee){if((w!==rs||V!==rs)&&(i.blendEquation(i.FUNC_ADD),w=rs,V=rs),bt)switch(K){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}k=null,Z=null,X=null,W=null,A.set(0,0,0),U=0,P=K,ee=bt}return}Je=Je||Re,Dt=Dt||Ae,Ut=Ut||et,(Re!==w||Je!==V)&&(i.blendEquationSeparate(Ke[Re],Ke[Je]),w=Re,V=Je),(Ae!==k||et!==Z||Dt!==X||Ut!==W)&&(i.blendFuncSeparate(ot[Ae],ot[et],ot[Dt],ot[Ut]),k=Ae,Z=et,X=Dt,W=Ut),(tn.equals(A)===false||mn!==U)&&(i.blendColor(tn.r,tn.g,tn.b,mn),A.copy(tn),U=mn),P=K,ee=false}function zt(K,Re){K.side===vn?Qe(i.CULL_FACE):dt(i.CULL_FACE);let Ae=K.side===_n;Re&&(Ae=!Ae),yt(Ae),K.blending===Qs&&K.transparent===false?Ge(Wi):Ge(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),u.setFunc(K.depthFunc),u.setTest(K.depthTest),u.setMask(K.depthWrite),a.setMask(K.colorWrite);let et=K.stencilWrite;d.setTest(et),et&&(d.setMask(K.stencilWriteMask),d.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),d.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),te(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===true?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(K){re!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),re=K)}function B(K){K!==Bf?(dt(i.CULL_FACE),K!==ve&&(K===fh?i.cullFace(i.BACK):K===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),ve=K}function D(K){K!==N&&(q&&i.lineWidth(K),N=K)}function te(K,Re,Ae){K?(dt(i.POLYGON_OFFSET_FILL),(j!==Re||ue!==Ae)&&(i.polygonOffset(Re,Ae),j=Re,ue=Ae)):Qe(i.POLYGON_OFFSET_FILL)}function Ee(K){K?dt(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function ye(K){K===void 0&&(K=i.TEXTURE0+b-1),be!==K&&(i.activeTexture(K),be=K)}function Te(K,Re,Ae){Ae===void 0&&(be===null?Ae=i.TEXTURE0+b-1:Ae=be);let et=Ne[Ae];et===void 0&&(et={type:void 0,texture:void 0},Ne[Ae]=et),(et.type!==K||et.texture!==Re)&&(be!==Ae&&(i.activeTexture(Ae),be=Ae),i.bindTexture(K,Re||nt[K]),et.type=K,et.texture=Re)}function Ye(){let K=Ne[be];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Be(){try{i.compressedTexImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function $e(){try{i.texSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function rt(){try{i.texSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Y(){try{i.texStorage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function se(){try{i.texImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pe(){try{i.texImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Oe(K){Fe.equals(K)===false&&(i.scissor(K.x,K.y,K.z,K.w),Fe.copy(K))}function St(K){We.equals(K)===false&&(i.viewport(K.x,K.y,K.z,K.w),We.copy(K))}function Rt(K,Re){let Ae=x.get(Re);Ae===void 0&&(Ae=new WeakMap,x.set(Re,Ae));let et=Ae.get(K);et===void 0&&(et=i.getUniformBlockIndex(Re,K.name),Ae.set(K,et))}function Le(K,Re){let et=x.get(Re).get(K);m.get(Re)!==et&&(i.uniformBlockBinding(Re,et,K.__bindingPointIndex),m.set(Re,et))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(true,true,true,true),i.clearColor(0,0,0,0),i.depthMask(true),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===true&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),y={},be=null,Ne={},_={},E=new WeakMap,R=[],M=null,c=false,P=null,w=null,k=null,Z=null,V=null,X=null,W=null,A=new xt(0,0,0),U=0,ee=false,re=null,ve=null,N=null,j=null,ue=null,Fe.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),a.reset(),u.reset(),d.reset()}return{buffers:{color:a,depth:u,stencil:d},enable:dt,disable:Qe,bindFramebuffer:Mt,drawBuffers:ie,useProgram:Jt,setBlending:Ge,setMaterial:zt,setFlipSided:yt,setCullFace:B,setLineWidth:D,setPolygonOffset:te,setScissorTest:Ee,activeTexture:ye,bindTexture:Te,unbindTexture:Ye,compressedTexImage2D:Be,compressedTexImage3D:Ve,texImage2D:se,texImage3D:pe,updateUBOMapping:Rt,uniformBlockBinding:Le,texStorage2D:Y,texStorage3D:ge,texSubImage2D:$e,texSubImage3D:rt,compressedTexSubImage2D:Me,compressedTexSubImage3D:lt,scissor:Oe,viewport:St,reset:Ce}}function N1(i,e,t,n,s,r,l){let a=s.isWebGL2,u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?false:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap,x,y=new WeakMap,_=false;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(B,D){return _?new OffscreenCanvas(B,D):Hr("canvas")}function R(B,D,te,Ee){let ye=1;if((B.width>Ee||B.height>Ee)&&(ye=Ee/Math.max(B.width,B.height)),ye<1||D===true)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap){let Te=D?ia:Math.floor,Ye=Te(ye*B.width),Be=Te(ye*B.height);x===void 0&&(x=E(Ye,Be));let Ve=te?E(Ye,Be):x;return Ve.width=Ye,Ve.height=Be,Ve.getContext("2d").drawImage(B,0,0,Ye,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Ye+"x"+Be+")."),Ve}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),B;return B}function M(B){return Xl(B.width)&&Xl(B.height)}function c(B){return a?false:B.wrapS!==ti||B.wrapT!==ti||B.minFilter!==un&&B.minFilter!==qn}function P(B,D){return B.generateMipmaps&&D&&B.minFilter!==un&&B.minFilter!==qn}function w(B){i.generateMipmap(B)}function k(B,D,te,Ee,ye=false){if(a===false)return D;if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Te=D;if(D===i.RED&&(te===i.FLOAT&&(Te=i.R32F),te===i.HALF_FLOAT&&(Te=i.R16F),te===i.UNSIGNED_BYTE&&(Te=i.R8)),D===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(Te=i.R8UI),te===i.UNSIGNED_SHORT&&(Te=i.R16UI),te===i.UNSIGNED_INT&&(Te=i.R32UI),te===i.BYTE&&(Te=i.R8I),te===i.SHORT&&(Te=i.R16I),te===i.INT&&(Te=i.R32I)),D===i.RG&&(te===i.FLOAT&&(Te=i.RG32F),te===i.HALF_FLOAT&&(Te=i.RG16F),te===i.UNSIGNED_BYTE&&(Te=i.RG8)),D===i.RGBA){let Ye=ye?Qo:Ht.getTransfer(Ee);te===i.FLOAT&&(Te=i.RGBA32F),te===i.HALF_FLOAT&&(Te=i.RGBA16F),te===i.UNSIGNED_BYTE&&(Te=Ye===Wt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(Te=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(Te=i.RGB5_A1)}return(Te===i.R16F||Te===i.R32F||Te===i.RG16F||Te===i.RG32F||Te===i.RGBA16F||Te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function Z(B,D,te){return P(B,te)===true||B.isFramebufferTexture&&B.minFilter!==un&&B.minFilter!==qn?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function V(B){return B===un||B===xh||B===il?i.NEAREST:i.LINEAR}function X(B){let D=B.target;D.removeEventListener("dispose",X),A(D),D.isVideoTexture&&m.delete(D)}function W(B){let D=B.target;D.removeEventListener("dispose",W),ee(D)}function A(B){let D=n.get(B);if(D.__webglInit===void 0)return;let te=B.source,Ee=y.get(te);if(Ee){let ye=Ee[D.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&U(B),Object.keys(Ee).length===0&&y.delete(te)}n.remove(B)}function U(B){let D=n.get(B);i.deleteTexture(D.__webglTexture);let te=B.source,Ee=y.get(te);delete Ee[D.__cacheKey],l.memory.textures--}function ee(B){let D=B.texture,te=n.get(B),Ee=n.get(D);if(Ee.__webglTexture!==void 0&&(i.deleteTexture(Ee.__webglTexture),l.memory.textures--),B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(te.__webglFramebuffer[ye]))for(let Te=0;Te<te.__webglFramebuffer[ye].length;Te++)i.deleteFramebuffer(te.__webglFramebuffer[ye][Te]);else i.deleteFramebuffer(te.__webglFramebuffer[ye]);te.__webglDepthbuffer&&i.deleteRenderbuffer(te.__webglDepthbuffer[ye])}else{if(Array.isArray(te.__webglFramebuffer))for(let ye=0;ye<te.__webglFramebuffer.length;ye++)i.deleteFramebuffer(te.__webglFramebuffer[ye]);else i.deleteFramebuffer(te.__webglFramebuffer);if(te.__webglDepthbuffer&&i.deleteRenderbuffer(te.__webglDepthbuffer),te.__webglMultisampledFramebuffer&&i.deleteFramebuffer(te.__webglMultisampledFramebuffer),te.__webglColorRenderbuffer)for(let ye=0;ye<te.__webglColorRenderbuffer.length;ye++)te.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(te.__webglColorRenderbuffer[ye]);te.__webglDepthRenderbuffer&&i.deleteRenderbuffer(te.__webglDepthRenderbuffer)}if(B.isWebGLMultipleRenderTargets)for(let ye=0,Te=D.length;ye<Te;ye++){let Ye=n.get(D[ye]);Ye.__webglTexture&&(i.deleteTexture(Ye.__webglTexture),l.memory.textures--),n.remove(D[ye])}n.remove(D),n.remove(B)}let re=0;function ve(){re=0}function N(){let B=re;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),re+=1,B}function j(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function ue(B,D){let te=n.get(B);if(B.isVideoTexture&&zt(B),B.isRenderTargetTexture===false&&B.version>0&&te.__version!==B.version){let Ee=B.image;if(Ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===false)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(te,B,D);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+D)}function b(B,D){let te=n.get(B);if(B.version>0&&te.__version!==B.version){Fe(te,B,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+D)}function q(B,D){let te=n.get(B);if(B.version>0&&te.__version!==B.version){Fe(te,B,D);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+D)}function ne(B,D){let te=n.get(B);if(B.version>0&&te.__version!==B.version){We(te,B,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+D)}let _e={[us]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Gl]:i.MIRRORED_REPEAT},be={[un]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[il]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[gd]:i.LINEAR_MIPMAP_NEAREST,[Br]:i.LINEAR_MIPMAP_LINEAR},Ne={[Rd]:i.NEVER,[Ud]:i.ALWAYS,[Pd]:i.LESS,[nf]:i.LEQUAL,[Cd]:i.EQUAL,[Dd]:i.GEQUAL,[Id]:i.GREATER,[Ld]:i.NOTEQUAL};function le(B,D,te){if(te?(i.texParameteri(B,i.TEXTURE_WRAP_S,_e[D.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,_e[D.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,_e[D.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,be[D.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,be[D.minFilter])):(i.texParameteri(B,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(B,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(D.wrapS!==ti||D.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(B,i.TEXTURE_MAG_FILTER,V(D.magFilter)),i.texParameteri(B,i.TEXTURE_MIN_FILTER,V(D.minFilter)),D.minFilter!==un&&D.minFilter!==qn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ne[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===true){let Ee=e.get("EXT_texture_filter_anisotropic");if(D.magFilter===un||D.minFilter!==il&&D.minFilter!==Br||D.type===Vi&&e.has("OES_texture_float_linear")===false||a===false&&D.type===zr&&e.has("OES_texture_half_float_linear")===false)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(B,Ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function de(B,D){let te=false;B.__webglInit===void 0&&(B.__webglInit=true,D.addEventListener("dispose",X));let Ee=D.source,ye=y.get(Ee);ye===void 0&&(ye={},y.set(Ee,ye));let Te=j(D);if(Te!==B.__cacheKey){ye[Te]===void 0&&(ye[Te]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,te=true),ye[Te].usedTimes++;let Ye=ye[B.__cacheKey];Ye!==void 0&&(ye[B.__cacheKey].usedTimes--,Ye.usedTimes===0&&U(D)),B.__cacheKey=Te,B.__webglTexture=ye[Te].texture}return te}function Fe(B,D,te){let Ee=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Ee=i.TEXTURE_3D);let ye=de(B,D),Te=D.source;t.bindTexture(Ee,B.__webglTexture,i.TEXTURE0+te);let Ye=n.get(Te);if(Te.version!==Ye.__version||ye===true){t.activeTexture(i.TEXTURE0+te);let Be=Ht.getPrimaries(Ht.workingColorSpace),Ve=D.colorSpace===Dn?null:Ht.getPrimaries(D.colorSpace),$e=D.colorSpace===Dn||Be===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let rt=c(D)&&M(D.image)===false,Me=R(D.image,rt,false,s.maxTextureSize);Me=yt(D,Me);let lt=M(Me)||a,Y=r.convert(D.format,D.colorSpace),ge=r.convert(D.type),se=k(D.internalFormat,Y,ge,D.colorSpace,D.isVideoTexture);le(Ee,D,lt);let pe,Oe=D.mipmaps,St=a&&D.isVideoTexture!==true&&se!==ef,Rt=Ye.__version===void 0||ye===true,Le=Z(D,Me,lt);if(D.isDepthTexture)se=i.DEPTH_COMPONENT,a?D.type===Vi?se=i.DEPTH_COMPONENT32F:D.type===Gi?se=i.DEPTH_COMPONENT24:D.type===ls?se=i.DEPTH24_STENCIL8:se=i.DEPTH_COMPONENT16:D.type===Vi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===cs&&se===i.DEPTH_COMPONENT&&D.type!==Dc&&D.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=Gi,ge=r.convert(D.type)),D.format===sr&&se===i.DEPTH_COMPONENT&&(se=i.DEPTH_STENCIL,D.type!==ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=ls,ge=r.convert(D.type))),Rt&&(St?t.texStorage2D(i.TEXTURE_2D,1,se,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,se,Me.width,Me.height,0,Y,ge,null));else if(D.isDataTexture)if(Oe.length>0&&lt){St&&Rt&&t.texStorage2D(i.TEXTURE_2D,Le,se,Oe[0].width,Oe[0].height);for(let Ce=0,K=Oe.length;Ce<K;Ce++)pe=Oe[Ce],St?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,Y,ge,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,se,pe.width,pe.height,0,Y,ge,pe.data);D.generateMipmaps=false}else St?(Rt&&t.texStorage2D(i.TEXTURE_2D,Le,se,Me.width,Me.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Y,ge,Me.data)):t.texImage2D(i.TEXTURE_2D,0,se,Me.width,Me.height,0,Y,ge,Me.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){St&&Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,se,Oe[0].width,Oe[0].height,Me.depth);for(let Ce=0,K=Oe.length;Ce<K;Ce++)pe=Oe[Ce],D.format!==Bn?Y!==null?St?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,Me.depth,Y,pe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,se,pe.width,pe.height,Me.depth,0,pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,Me.depth,Y,ge,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,se,pe.width,pe.height,Me.depth,0,Y,ge,pe.data)}else{St&&Rt&&t.texStorage2D(i.TEXTURE_2D,Le,se,Oe[0].width,Oe[0].height);for(let Ce=0,K=Oe.length;Ce<K;Ce++)pe=Oe[Ce],D.format!==Bn?Y!==null?St?t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,Y,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,se,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,Y,ge,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,se,pe.width,pe.height,0,Y,ge,pe.data)}else if(D.isDataArrayTexture)St?(Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,se,Me.width,Me.height,Me.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Y,ge,Me.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Me.width,Me.height,Me.depth,0,Y,ge,Me.data);else if(D.isData3DTexture)St?(Rt&&t.texStorage3D(i.TEXTURE_3D,Le,se,Me.width,Me.height,Me.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Y,ge,Me.data)):t.texImage3D(i.TEXTURE_3D,0,se,Me.width,Me.height,Me.depth,0,Y,ge,Me.data);else if(D.isFramebufferTexture){if(Rt)if(St)t.texStorage2D(i.TEXTURE_2D,Le,se,Me.width,Me.height);else{let Ce=Me.width,K=Me.height;for(let Re=0;Re<Le;Re++)t.texImage2D(i.TEXTURE_2D,Re,se,Ce,K,0,Y,ge,null),Ce>>=1,K>>=1}}else if(Oe.length>0&&lt){St&&Rt&&t.texStorage2D(i.TEXTURE_2D,Le,se,Oe[0].width,Oe[0].height);for(let Ce=0,K=Oe.length;Ce<K;Ce++)pe=Oe[Ce],St?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Y,ge,pe):t.texImage2D(i.TEXTURE_2D,Ce,se,Y,ge,pe);D.generateMipmaps=false}else St?(Rt&&t.texStorage2D(i.TEXTURE_2D,Le,se,Me.width,Me.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,ge,Me)):t.texImage2D(i.TEXTURE_2D,0,se,Y,ge,Me);P(D,lt)&&w(Ee),Ye.__version=Te.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function We(B,D,te){if(D.image.length!==6)return;let Ee=de(B,D),ye=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+te);let Te=n.get(ye);if(ye.version!==Te.__version||Ee===true){t.activeTexture(i.TEXTURE0+te);let Ye=Ht.getPrimaries(Ht.workingColorSpace),Be=D.colorSpace===Dn?null:Ht.getPrimaries(D.colorSpace),Ve=D.colorSpace===Dn||Ye===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let $e=D.isCompressedTexture||D.image[0].isCompressedTexture,rt=D.image[0]&&D.image[0].isDataTexture,Me=[];for(let Ce=0;Ce<6;Ce++)!$e&&!rt?Me[Ce]=R(D.image[Ce],false,true,s.maxCubemapSize):Me[Ce]=rt?D.image[Ce].image:D.image[Ce],Me[Ce]=yt(D,Me[Ce]);let lt=Me[0],Y=M(lt)||a,ge=r.convert(D.format,D.colorSpace),se=r.convert(D.type),pe=k(D.internalFormat,ge,se,D.colorSpace),Oe=a&&D.isVideoTexture!==true,St=Te.__version===void 0||Ee===true,Rt=Z(D,lt,Y);le(i.TEXTURE_CUBE_MAP,D,Y);let Le;if($e){Oe&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,pe,lt.width,lt.height);for(let Ce=0;Ce<6;Ce++){Le=Me[Ce].mipmaps;for(let K=0;K<Le.length;K++){let Re=Le[K];D.format!==Bn?ge!==null?Oe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K,0,0,Re.width,Re.height,ge,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K,pe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K,0,0,Re.width,Re.height,ge,se,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K,pe,Re.width,Re.height,0,ge,se,Re.data)}}}else{Le=D.mipmaps,Oe&&St&&(Le.length>0&&Rt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,pe,Me[0].width,Me[0].height));for(let Ce=0;Ce<6;Ce++)if(rt){Oe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Me[Ce].width,Me[Ce].height,ge,se,Me[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,pe,Me[Ce].width,Me[Ce].height,0,ge,se,Me[Ce].data);for(let K=0;K<Le.length;K++){let Ae=Le[K].image[Ce].image;Oe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K+1,0,0,Ae.width,Ae.height,ge,se,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K+1,pe,Ae.width,Ae.height,0,ge,se,Ae.data)}}else{Oe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ge,se,Me[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,pe,ge,se,Me[Ce]);for(let K=0;K<Le.length;K++){let Re=Le[K];Oe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K+1,0,0,ge,se,Re.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,K+1,pe,ge,se,Re.image[Ce])}}}P(D,Y)&&w(i.TEXTURE_CUBE_MAP),Te.__version=ye.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function Xe(B,D,te,Ee,ye,Te){let Ye=r.convert(te.format,te.colorSpace),Be=r.convert(te.type),Ve=k(te.internalFormat,Ye,Be,te.colorSpace);if(!n.get(D).__hasExternalTextures){let rt=Math.max(1,D.width>>Te),Me=Math.max(1,D.height>>Te);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Te,Ve,rt,Me,D.depth,0,Ye,Be,null):t.texImage2D(ye,Te,Ve,rt,Me,0,Ye,Be,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Ge(D)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ye,n.get(te).__webglTexture,0,ot(D)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ye,n.get(te).__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(B,D,te){if(i.bindRenderbuffer(i.RENDERBUFFER,B),D.depthBuffer&&!D.stencilBuffer){let Ee=a===true?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(te||Ge(D)){let ye=D.depthTexture;ye&&ye.isDepthTexture&&(ye.type===Vi?Ee=i.DEPTH_COMPONENT32F:ye.type===Gi&&(Ee=i.DEPTH_COMPONENT24));let Te=ot(D);Ge(D)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Ee,D.width,D.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Ee,D.width,D.height)}else i.renderbufferStorage(i.RENDERBUFFER,Ee,D.width,D.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,B)}else if(D.depthBuffer&&D.stencilBuffer){let Ee=ot(D);te&&Ge(D)===false?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,i.DEPTH24_STENCIL8,D.width,D.height):Ge(D)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,i.DEPTH24_STENCIL8,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,B)}else{let Ee=D.isWebGLMultipleRenderTargets===true?D.texture:[D.texture];for(let ye=0;ye<Ee.length;ye++){let Te=Ee[ye],Ye=r.convert(Te.format,Te.colorSpace),Be=r.convert(Te.type),Ve=k(Te.internalFormat,Ye,Be,Te.colorSpace),$e=ot(D);te&&Ge(D)===false?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Ve,D.width,D.height):Ge(D)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,Ve,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=true),ue(D.depthTexture,0);let Ee=n.get(D.depthTexture).__webglTexture,ye=ot(D);if(D.depthTexture.format===cs)Ge(D)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(D.depthTexture.format===sr)Ge(D)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Qe(B){let D=n.get(B),te=B.isWebGLCubeRenderTarget===true;if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");dt(D.__webglFramebuffer,B)}else if(te){D.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Ee]),D.__webglDepthbuffer[Ee]=i.createRenderbuffer(),nt(D.__webglDepthbuffer[Ee],B,false)}else t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),nt(D.__webglDepthbuffer,B,false);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(B,D,te){let Ee=n.get(B);D!==void 0&&Xe(Ee.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Qe(B)}function ie(B){let D=B.texture,te=n.get(B),Ee=n.get(D);B.addEventListener("dispose",W),B.isWebGLMultipleRenderTargets!==true&&(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=D.version,l.memory.textures++);let ye=B.isWebGLCubeRenderTarget===true,Te=B.isWebGLMultipleRenderTargets===true,Ye=M(B)||a;if(ye){te.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(a&&D.mipmaps&&D.mipmaps.length>0){te.__webglFramebuffer[Be]=[];for(let Ve=0;Ve<D.mipmaps.length;Ve++)te.__webglFramebuffer[Be][Ve]=i.createFramebuffer()}else te.__webglFramebuffer[Be]=i.createFramebuffer()}else{if(a&&D.mipmaps&&D.mipmaps.length>0){te.__webglFramebuffer=[];for(let Be=0;Be<D.mipmaps.length;Be++)te.__webglFramebuffer[Be]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Te)if(s.drawBuffers){let Be=B.texture;for(let Ve=0,$e=Be.length;Ve<$e;Ve++){let rt=n.get(Be[Ve]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),l.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&B.samples>0&&Ge(B)===false){let Be=Te?D:[D];te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ve=0;Ve<Be.length;Ve++){let $e=Be[Ve];te.__webglColorRenderbuffer[Ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Ve]);let rt=r.convert($e.format,$e.colorSpace),Me=r.convert($e.type),lt=k($e.internalFormat,rt,Me,$e.colorSpace,B.isXRRenderTarget===true),Y=ot(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,lt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(te.__webglDepthRenderbuffer,B,true)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),le(i.TEXTURE_CUBE_MAP,D,Ye);for(let Be=0;Be<6;Be++)if(a&&D.mipmaps&&D.mipmaps.length>0)for(let Ve=0;Ve<D.mipmaps.length;Ve++)Xe(te.__webglFramebuffer[Be][Ve],B,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ve);else Xe(te.__webglFramebuffer[Be],B,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);P(D,Ye)&&w(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){let Be=B.texture;for(let Ve=0,$e=Be.length;Ve<$e;Ve++){let rt=Be[Ve],Me=n.get(rt);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),le(i.TEXTURE_2D,rt,Ye),Xe(te.__webglFramebuffer,B,rt,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,0),P(rt,Ye)&&w(i.TEXTURE_2D)}t.unbindTexture()}else{let Be=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(a?Be=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Be,Ee.__webglTexture),le(Be,D,Ye),a&&D.mipmaps&&D.mipmaps.length>0)for(let Ve=0;Ve<D.mipmaps.length;Ve++)Xe(te.__webglFramebuffer[Ve],B,D,i.COLOR_ATTACHMENT0,Be,Ve);else Xe(te.__webglFramebuffer,B,D,i.COLOR_ATTACHMENT0,Be,0);P(D,Ye)&&w(Be),t.unbindTexture()}B.depthBuffer&&Qe(B)}function Jt(B){let D=M(B)||a,te=B.isWebGLMultipleRenderTargets===true?B.texture:[B.texture];for(let Ee=0,ye=te.length;Ee<ye;Ee++){let Te=te[Ee];if(P(Te,D)){let Ye=B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Be=n.get(Te).__webglTexture;t.bindTexture(Ye,Be),w(Ye),t.unbindTexture()}}}function Ke(B){if(a&&B.samples>0&&Ge(B)===false){let D=B.isWebGLMultipleRenderTargets?B.texture:[B.texture],te=B.width,Ee=B.height,ye=i.COLOR_BUFFER_BIT,Te=[],Ye=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(B),Ve=B.isWebGLMultipleRenderTargets===true;if(Ve)for(let $e=0;$e<D.length;$e++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let $e=0;$e<D.length;$e++){Te.push(i.COLOR_ATTACHMENT0+$e),B.depthBuffer&&Te.push(Ye);let rt=Be.__ignoreDepthValues!==void 0?Be.__ignoreDepthValues:false;if(rt===false&&(B.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),Ve&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[$e]),rt===true&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ye]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ye])),Ve){let Me=n.get(D[$e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,te,Ee,0,0,te,Ee,ye,i.NEAREST),d&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ve)for(let $e=0;$e<D.length;$e++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,Be.__webglColorRenderbuffer[$e]);let rt=n.get(D[$e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}}function ot(B){return Math.min(s.maxSamples,B.samples)}function Ge(B){let D=n.get(B);return a&&B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===true&&D.__useRenderToTexture!==false}function zt(B){let D=l.render.frame;m.get(B)!==D&&(m.set(B,D),B.update())}function yt(B,D){let te=B.colorSpace,Ee=B.format,ye=B.type;return B.isCompressedTexture===true||B.isVideoTexture===true||B.format===Wl||te!==Li&&te!==Dn&&(Ht.getTransfer(te)===Wt?a===false?e.has("EXT_sRGB")===true&&Ee===Bn?(B.format=Wl,B.minFilter=qn,B.generateMipmaps=false):D=sa.sRGBToLinear(D):(Ee!==Bn||ye!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),D}this.allocateTextureUnit=N,this.resetTextureUnits=ve,this.setTexture2D=ue,this.setTexture2DArray=b,this.setTexture3D=q,this.setTextureCube=ne,this.rebindTextures=Mt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=Ge}function O1(i,e,t){let n=t.isWebGL2;function s(r,l=Dn){let a,u=Ht.getTransfer(l);if(r===qi)return i.UNSIGNED_BYTE;if(r===Ku)return i.UNSIGNED_SHORT_4_4_4_4;if(r===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(r===xd)return i.BYTE;if(r===_d)return i.SHORT;if(r===Dc)return i.UNSIGNED_SHORT;if(r===Zu)return i.INT;if(r===Gi)return i.UNSIGNED_INT;if(r===Vi)return i.FLOAT;if(r===zr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===yd)return i.ALPHA;if(r===Bn)return i.RGBA;if(r===vd)return i.LUMINANCE;if(r===Md)return i.LUMINANCE_ALPHA;if(r===cs)return i.DEPTH_COMPONENT;if(r===sr)return i.DEPTH_STENCIL;if(r===Wl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===bd)return i.RED;if(r===Ju)return i.RED_INTEGER;if(r===Ed)return i.RG;if(r===ju)return i.RG_INTEGER;if(r===Qu)return i.RGBA_INTEGER;if(r===sl||r===rl||r===ol||r===al)if(u===Wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===sl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===sl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===rl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ol)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===al)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_h||r===yh||r===vh||r===Mh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===_h)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ef)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bh||r===Eh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===bh)return u===Wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Eh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sh||r===Th||r===wh||r===Ah||r===Rh||r===Ph||r===Ch||r===Ih||r===Lh||r===Dh||r===Uh||r===Nh||r===Oh||r===Fh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Sh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Th)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ah)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ph)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ch)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ih)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Lh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Oh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fh)return u===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ll||r===Bh||r===zh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ll)return u===Wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sd||r===kh||r===Hh||r===Gh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===ll)return a.COMPRESSED_RED_RGTC1_EXT;if(r===kh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ls?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var sc=class extends wn{constructor(e=[]){super(),this.isArrayCamera=true,this.cameras=e}},Pe=class extends An{constructor(){super(),this.isGroup=true,this.type="Group"}},F1={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=false,this._hand.visible=false,this._hand.joints={},this._hand.inputState={pinching:false}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=false,this._targetRay.visible=false,this._targetRay.hasLinearVelocity=false,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=false,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=false,this._grip.visible=false,this._grip.hasLinearVelocity=false,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=false,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=false),this._grip!==null&&(this._grip.visible=false),this._hand!==null&&(this._hand.visible=false),this}update(e,t,n){let s=null,r=null,l=null,a=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=true;for(let R of e.hand.values()){let M=t.getJointPose(R,n),c=this._getHandJoint(d,R);M!==null&&(c.matrix.fromArray(M.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=true,c.jointRadius=M.radius),c.visible=M!==null}let m=d.joints["index-finger-tip"],x=d.joints["thumb-tip"],y=m.position.distanceTo(x.position),_=.02,E=.005;d.inputState.pinching&&y>_+E?(d.inputState.pinching=false,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&y<=_-E&&(d.inputState.pinching=true,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=true,r.linearVelocity?(u.hasLinearVelocity=true,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=false,r.angularVelocity?(u.hasAngularVelocity=true,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=false));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=true,s.linearVelocity?(a.hasLinearVelocity=true,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=false,s.angularVelocity?(a.hasAngularVelocity=true,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=false,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=false,n.visible=false,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rc=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,l=null,a="local-floor",u=1,d=null,m=null,x=null,y=null,_=null,E=null,R=t.getContextAttributes(),M=null,c=null,P=[],w=[],k=new Se,Z=null,V=new wn;V.layers.enable(1),V.viewport=new Kt;let X=new wn;X.layers.enable(2),X.viewport=new Kt;let W=[V,X],A=new sc;A.layers.enable(1),A.layers.enable(2);let U=null,ee=null;this.cameraAutoUpdate=true,this.enabled=false,this.isPresenting=false,this.getController=function(le){let de=P[le];return de===void 0&&(de=new Ur,P[le]=de),de.getTargetRaySpace()},this.getControllerGrip=function(le){let de=P[le];return de===void 0&&(de=new Ur,P[le]=de),de.getGripSpace()},this.getHand=function(le){let de=P[le];return de===void 0&&(de=new Ur,P[le]=de),de.getHandSpace()};function re(le){let de=w.indexOf(le.inputSource);if(de===-1)return;let Fe=P[de];Fe!==void 0&&(Fe.update(le.inputSource,le.frame,d||l),Fe.dispatchEvent({type:le.type,data:le.inputSource}))}function ve(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",ve),s.removeEventListener("inputsourceschange",N);for(let le=0;le<P.length;le++){let de=w[le];de!==null&&(w[le]=null,P[le].disconnect(de))}U=null,ee=null,e.setRenderTarget(M),_=null,y=null,x=null,s=null,c=null,Ne.stop(),n.isPresenting=false,e.setPixelRatio(Z),e.setSize(k.width,k.height,false),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===true&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===true&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(le){d=le},this.getBaseLayer=function(){return y!==null?y:_},this.getBinding=function(){return x},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",ve),s.addEventListener("inputsourceschange",N),R.xrCompatible!==true&&await t.makeXRCompatible(),Z=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0||e.capabilities.isWebGL2===false){let de={antialias:s.renderState.layers===void 0?R.antialias:true,alpha:true,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,false),c=new Di(_.framebufferWidth,_.framebufferHeight,{format:Bn,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil})}else{let de=null,Fe=null,We=null;R.depth&&(We=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=R.stencil?sr:cs,Fe=R.stencil?ls:Gi);let Xe={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:r};x=new XRWebGLBinding(s,t),y=x.createProjectionLayer(Xe),s.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,false),c=new Di(y.textureWidth,y.textureHeight,{format:Bn,type:qi,depthTexture:new fa(y.textureWidth,y.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0});let nt=e.properties.get(c);nt.__ignoreDepthValues=y.ignoreDepthValues}c.isXRRenderTarget=true,this.setFoveation(u),d=null,l=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=true,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(le){for(let de=0;de<le.removed.length;de++){let Fe=le.removed[de],We=w.indexOf(Fe);We>=0&&(w[We]=null,P[We].disconnect(Fe))}for(let de=0;de<le.added.length;de++){let Fe=le.added[de],We=w.indexOf(Fe);if(We===-1){for(let nt=0;nt<P.length;nt++)if(nt>=w.length){w.push(Fe),We=nt;break}else if(w[nt]===null){w[nt]=Fe,We=nt;break}if(We===-1)break}let Xe=P[We];Xe&&Xe.connect(Fe)}}let j=new G,ue=new G;function b(le,de,Fe){j.setFromMatrixPosition(de.matrixWorld),ue.setFromMatrixPosition(Fe.matrixWorld);let We=j.distanceTo(ue),Xe=de.projectionMatrix.elements,nt=Fe.projectionMatrix.elements,dt=Xe[14]/(Xe[10]-1),Qe=Xe[14]/(Xe[10]+1),Mt=(Xe[9]+1)/Xe[5],ie=(Xe[9]-1)/Xe[5],Jt=(Xe[8]-1)/Xe[0],Ke=(nt[8]+1)/nt[0],ot=dt*Jt,Ge=dt*Ke,zt=We/(-Jt+Ke),yt=zt*-Jt;de.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(yt),le.translateZ(zt),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert();let B=dt+zt,D=Qe+zt,te=ot-yt,Ee=Ge+(We-yt),ye=Mt*Qe/D*B,Te=ie*Qe/D*B;le.projectionMatrix.makePerspective(te,Ee,ye,Te,B,D),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}function q(le,de){de===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(de.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;A.near=X.near=V.near=le.near,A.far=X.far=V.far=le.far,(U!==A.near||ee!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,ee=A.far);let de=le.parent,Fe=A.cameras;q(A,de);for(let We=0;We<Fe.length;We++)q(Fe[We],de);Fe.length===2?b(A,V,X):A.projectionMatrix.copy(V.projectionMatrix),ne(le,A,de)};function ne(le,de,Fe){Fe===null?le.matrix.copy(de.matrixWorld):(le.matrix.copy(Fe.matrixWorld),le.matrix.invert(),le.matrix.multiply(de.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(true),le.projectionMatrix.copy(de.projectionMatrix),le.projectionMatrixInverse.copy(de.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=kr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(y===null&&_===null))return u},this.setFoveation=function(le){u=le,y!==null&&(y.fixedFoveation=le),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=le)};let _e=null;function be(le,de){if(m=de.getViewerPose(d||l),E=de,m!==null){let Fe=m.views;_!==null&&(e.setRenderTargetFramebuffer(c,_.framebuffer),e.setRenderTarget(c));let We=false;Fe.length!==A.cameras.length&&(A.cameras.length=0,We=true);for(let Xe=0;Xe<Fe.length;Xe++){let nt=Fe[Xe],dt=null;if(_!==null)dt=_.getViewport(nt);else{let Mt=x.getViewSubImage(y,nt);dt=Mt.viewport,Xe===0&&(e.setRenderTargetTextures(c,Mt.colorTexture,y.ignoreDepthValues?void 0:Mt.depthStencilTexture),e.setRenderTarget(c))}let Qe=W[Xe];Qe===void 0&&(Qe=new wn,Qe.layers.enable(Xe),Qe.viewport=new Kt,W[Xe]=Qe),Qe.matrix.fromArray(nt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(nt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(dt.x,dt.y,dt.width,dt.height),Xe===0&&(A.matrix.copy(Qe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),We===true&&A.cameras.push(Qe)}}for(let Fe=0;Fe<P.length;Fe++){let We=w[Fe],Xe=P[Fe];We!==null&&Xe!==void 0&&Xe.update(We,de,d||l)}_e&&_e(le,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),E=null}let Ne=new lf;Ne.setAnimationLoop(be),this.setAnimationLoop=function(le){_e=le},this.dispose=function(){}}};function B1(i,e){function t(M,c){M.matrixAutoUpdate===true&&M.updateMatrix(),c.value.copy(M.matrix)}function n(M,c){c.color.getRGB(M.fogColor.value,af(i)),c.isFog?(M.fogNear.value=c.near,M.fogFar.value=c.far):c.isFogExp2&&(M.fogDensity.value=c.density)}function s(M,c,P,w,k){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(M,c):c.isMeshToonMaterial?(r(M,c),x(M,c)):c.isMeshPhongMaterial?(r(M,c),m(M,c)):c.isMeshStandardMaterial?(r(M,c),y(M,c),c.isMeshPhysicalMaterial&&_(M,c,k)):c.isMeshMatcapMaterial?(r(M,c),E(M,c)):c.isMeshDepthMaterial?r(M,c):c.isMeshDistanceMaterial?(r(M,c),R(M,c)):c.isMeshNormalMaterial?r(M,c):c.isLineBasicMaterial?(l(M,c),c.isLineDashedMaterial&&a(M,c)):c.isPointsMaterial?u(M,c,P,w):c.isSpriteMaterial?d(M,c):c.isShadowMaterial?(M.color.value.copy(c.color),M.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=false)}function r(M,c){M.opacity.value=c.opacity,c.color&&M.diffuse.value.copy(c.color),c.emissive&&M.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(M.map.value=c.map,t(c.map,M.mapTransform)),c.alphaMap&&(M.alphaMap.value=c.alphaMap,t(c.alphaMap,M.alphaMapTransform)),c.bumpMap&&(M.bumpMap.value=c.bumpMap,t(c.bumpMap,M.bumpMapTransform),M.bumpScale.value=c.bumpScale,c.side===_n&&(M.bumpScale.value*=-1)),c.normalMap&&(M.normalMap.value=c.normalMap,t(c.normalMap,M.normalMapTransform),M.normalScale.value.copy(c.normalScale),c.side===_n&&M.normalScale.value.negate()),c.displacementMap&&(M.displacementMap.value=c.displacementMap,t(c.displacementMap,M.displacementMapTransform),M.displacementScale.value=c.displacementScale,M.displacementBias.value=c.displacementBias),c.emissiveMap&&(M.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,M.emissiveMapTransform)),c.specularMap&&(M.specularMap.value=c.specularMap,t(c.specularMap,M.specularMapTransform)),c.alphaTest>0&&(M.alphaTest.value=c.alphaTest);let P=e.get(c).envMap;if(P&&(M.envMap.value=P,M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===false?-1:1,M.reflectivity.value=c.reflectivity,M.ior.value=c.ior,M.refractionRatio.value=c.refractionRatio),c.lightMap){M.lightMap.value=c.lightMap;let w=i._useLegacyLights===true?Math.PI:1;M.lightMapIntensity.value=c.lightMapIntensity*w,t(c.lightMap,M.lightMapTransform)}c.aoMap&&(M.aoMap.value=c.aoMap,M.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,M.aoMapTransform))}function l(M,c){M.diffuse.value.copy(c.color),M.opacity.value=c.opacity,c.map&&(M.map.value=c.map,t(c.map,M.mapTransform))}function a(M,c){M.dashSize.value=c.dashSize,M.totalSize.value=c.dashSize+c.gapSize,M.scale.value=c.scale}function u(M,c,P,w){M.diffuse.value.copy(c.color),M.opacity.value=c.opacity,M.size.value=c.size*P,M.scale.value=w*.5,c.map&&(M.map.value=c.map,t(c.map,M.uvTransform)),c.alphaMap&&(M.alphaMap.value=c.alphaMap,t(c.alphaMap,M.alphaMapTransform)),c.alphaTest>0&&(M.alphaTest.value=c.alphaTest)}function d(M,c){M.diffuse.value.copy(c.color),M.opacity.value=c.opacity,M.rotation.value=c.rotation,c.map&&(M.map.value=c.map,t(c.map,M.mapTransform)),c.alphaMap&&(M.alphaMap.value=c.alphaMap,t(c.alphaMap,M.alphaMapTransform)),c.alphaTest>0&&(M.alphaTest.value=c.alphaTest)}function m(M,c){M.specular.value.copy(c.specular),M.shininess.value=Math.max(c.shininess,1e-4)}function x(M,c){c.gradientMap&&(M.gradientMap.value=c.gradientMap)}function y(M,c){M.metalness.value=c.metalness,c.metalnessMap&&(M.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,M.metalnessMapTransform)),M.roughness.value=c.roughness,c.roughnessMap&&(M.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,M.roughnessMapTransform)),e.get(c).envMap&&(M.envMapIntensity.value=c.envMapIntensity)}function _(M,c,P){M.ior.value=c.ior,c.sheen>0&&(M.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),M.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(M.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,M.sheenColorMapTransform)),c.sheenRoughnessMap&&(M.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,M.sheenRoughnessMapTransform))),c.clearcoat>0&&(M.clearcoat.value=c.clearcoat,M.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(M.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,M.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(M.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===_n&&M.clearcoatNormalScale.value.negate())),c.iridescence>0&&(M.iridescence.value=c.iridescence,M.iridescenceIOR.value=c.iridescenceIOR,M.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(M.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,M.iridescenceMapTransform)),c.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),c.transmission>0&&(M.transmission.value=c.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),c.transmissionMap&&(M.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,M.transmissionMapTransform)),M.thickness.value=c.thickness,c.thicknessMap&&(M.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=c.attenuationDistance,M.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(M.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(M.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=c.specularIntensity,M.specularColor.value.copy(c.specularColor),c.specularColorMap&&(M.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,M.specularColorMapTransform)),c.specularIntensityMap&&(M.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,c){c.matcap&&(M.matcap.value=c.matcap)}function R(M,c){let P=e.get(c).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z1(i,e,t,n){let s={},r={},l=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function u(P,w){let k=w.program;n.uniformBlockBinding(P,k)}function d(P,w){let k=s[P.id];k===void 0&&(E(P),k=m(P),s[P.id]=k,P.addEventListener("dispose",M));let Z=w.program;n.updateUBOMapping(P,Z);let V=e.render.frame;r[P.id]!==V&&(y(P),r[P.id]=V)}function m(P){let w=x();P.__bindingPointIndex=w;let k=i.createBuffer(),Z=P.__size,V=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,Z,V),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,k),k}function x(){for(let P=0;P<a;P++)if(l.indexOf(P)===-1)return l.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(P){let w=s[P.id],k=P.uniforms,Z=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let V=0,X=k.length;V<X;V++){let W=Array.isArray(k[V])?k[V]:[k[V]];for(let A=0,U=W.length;A<U;A++){let ee=W[A];if(_(ee,V,A,Z)===true){let re=ee.__offset,ve=Array.isArray(ee.value)?ee.value:[ee.value],N=0;for(let j=0;j<ve.length;j++){let ue=ve[j],b=R(ue);typeof ue=="number"||typeof ue=="boolean"?(ee.__data[0]=ue,i.bufferSubData(i.UNIFORM_BUFFER,re+N,ee.__data)):ue.isMatrix3?(ee.__data[0]=ue.elements[0],ee.__data[1]=ue.elements[1],ee.__data[2]=ue.elements[2],ee.__data[3]=0,ee.__data[4]=ue.elements[3],ee.__data[5]=ue.elements[4],ee.__data[6]=ue.elements[5],ee.__data[7]=0,ee.__data[8]=ue.elements[6],ee.__data[9]=ue.elements[7],ee.__data[10]=ue.elements[8],ee.__data[11]=0):(ue.toArray(ee.__data,N),N+=b.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,re,ee.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(P,w,k,Z){let V=P.value,X=w+"_"+k;if(Z[X]===void 0)return typeof V=="number"||typeof V=="boolean"?Z[X]=V:Z[X]=V.clone(),true;{let W=Z[X];if(typeof V=="number"||typeof V=="boolean"){if(W!==V)return Z[X]=V,true}else if(W.equals(V)===false)return W.copy(V),true}return false}function E(P){let w=P.uniforms,k=0,Z=16;for(let X=0,W=w.length;X<W;X++){let A=Array.isArray(w[X])?w[X]:[w[X]];for(let U=0,ee=A.length;U<ee;U++){let re=A[U],ve=Array.isArray(re.value)?re.value:[re.value];for(let N=0,j=ve.length;N<j;N++){let ue=ve[N],b=R(ue),q=k%Z;q!==0&&Z-q<b.boundary&&(k+=Z-q),re.__data=new Float32Array(b.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=k,k+=b.storage}}}let V=k%Z;return V>0&&(k+=Z-V),P.__size=k,P.__cache={},this}function R(P){let w={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(w.boundary=4,w.storage=4):P.isVector2?(w.boundary=8,w.storage=8):P.isVector3||P.isColor?(w.boundary=16,w.storage=12):P.isVector4?(w.boundary=16,w.storage=16):P.isMatrix3?(w.boundary=48,w.storage=48):P.isMatrix4?(w.boundary=64,w.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),w}function M(P){let w=P.target;w.removeEventListener("dispose",M);let k=l.indexOf(w.__bindingPointIndex);l.splice(k,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function c(){for(let P in s)i.deleteBuffer(s[P]);l=[],s={},r={}}return{bind:u,update:d,dispose:c}}var Xr=class{constructor(e={}){let{canvas:t=Kd(),context:n=null,depth:s=true,stencil:r=true,alpha:l=false,antialias:a=false,premultipliedAlpha:u=true,preserveDrawingBuffer:d=false,powerPreference:m="default",failIfMajorPerformanceCaveat:x=false}=e;this.isWebGLRenderer=true;let y;n!==null?y=n.getContextAttributes().alpha:y=l;let _=new Uint32Array(4),E=new Int32Array(4),R=null,M=null,c=[],P=[];this.domElement=t,this.debug={checkShaderErrors:true,onShaderError:null},this.autoClear=true,this.autoClearColor=true,this.autoClearDepth=true,this.autoClearStencil=true,this.sortObjects=true,this.clippingPlanes=[],this.localClippingEnabled=false,this._outputColorSpace=Zt,this._useLegacyLights=false,this.toneMapping=Xi,this.toneMappingExposure=1;let w=this,k=false,Z=0,V=0,X=null,W=-1,A=null,U=new Kt,ee=new Kt,re=null,ve=new xt(0),N=0,j=t.width,ue=t.height,b=1,q=null,ne=null,_e=new Kt(0,0,j,ue),be=new Kt(0,0,j,ue),Ne=false,le=new Wr,de=false,Fe=false,We=null,Xe=new Qt,nt=new Se,dt=new G,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:true};function Mt(){return X===null?b:1}let ie=n;function Jt(O,Q){for(let ae=0;ae<O.length;ae++){let he=O[ae],oe=t.getContext(he,Q);if(oe!==null)return oe}return null}try{let O={alpha:true,depth:s,stencil:r,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cc}`),t.addEventListener("webglcontextlost",Ce,false),t.addEventListener("webglcontextrestored",K,false),t.addEventListener("webglcontextcreationerror",Re,false),ie===null){let Q=["webgl2","webgl","experimental-webgl"];if(w.isWebGL1Renderer===true&&Q.shift(),ie=Jt(Q,O),ie===null)throw Jt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ie instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ie.getShaderPrecisionFormat===void 0&&(ie.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Ke,ot,Ge,zt,yt,B,D,te,Ee,ye,Te,Ye,Be,Ve,$e,rt,Me,lt,Y,ge,se,pe,Oe,St;function Rt(){Ke=new sg(ie),ot=new jm(ie,Ke,e),Ke.init(ot),pe=new O1(ie,Ke,ot),Ge=new U1(ie,Ke,ot),zt=new ag(ie),yt=new b1,B=new N1(ie,Ke,Ge,yt,ot,pe,zt),D=new eg(w),te=new ig(w),Ee=new mp(ie,ot),Oe=new $m(ie,Ke,Ee,ot),ye=new rg(ie,Ee,zt,Oe),Te=new ug(ie,ye,Ee,zt),Y=new hg(ie,ot,B),rt=new Qm(yt),Ye=new M1(w,D,te,Ke,ot,Oe,rt),Be=new B1(w,yt),Ve=new S1,$e=new C1(Ke,ot),lt=new Km(w,D,te,Ge,Te,y,u),Me=new D1(w,Te,ot),St=new z1(ie,zt,ot,Ge),ge=new Jm(ie,Ke,zt,ot),se=new og(ie,Ke,zt,ot),zt.programs=Ye.programs,w.capabilities=ot,w.extensions=Ke,w.properties=yt,w.renderLists=Ve,w.shadowMap=Me,w.state=Ge,w.info=zt}Rt();let Le=new rc(w,ie);this.xr=Le,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){let O=Ke.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Ke.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(O){O!==void 0&&(b=O,this.setSize(j,ue,false))},this.getSize=function(O){return O.set(j,ue)},this.setSize=function(O,Q,ae=true){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=O,ue=Q,t.width=Math.floor(O*b),t.height=Math.floor(Q*b),ae===true&&(t.style.width=O+"px",t.style.height=Q+"px"),this.setViewport(0,0,O,Q)},this.getDrawingBufferSize=function(O){return O.set(j*b,ue*b).floor()},this.setDrawingBufferSize=function(O,Q,ae){j=O,ue=Q,b=ae,t.width=Math.floor(O*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,O,Q)},this.getCurrentViewport=function(O){return O.copy(U)},this.getViewport=function(O){return O.copy(_e)},this.setViewport=function(O,Q,ae,he){O.isVector4?_e.set(O.x,O.y,O.z,O.w):_e.set(O,Q,ae,he),Ge.viewport(U.copy(_e).multiplyScalar(b).floor())},this.getScissor=function(O){return O.copy(be)},this.setScissor=function(O,Q,ae,he){O.isVector4?be.set(O.x,O.y,O.z,O.w):be.set(O,Q,ae,he),Ge.scissor(ee.copy(be).multiplyScalar(b).floor())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(O){Ge.setScissorTest(Ne=O)},this.setOpaqueSort=function(O){q=O},this.setTransparentSort=function(O){ne=O},this.getClearColor=function(O){return O.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(O=true,Q=true,ae=true){let he=0;if(O){let oe=false;if(X!==null){let He=X.texture.format;oe=He===Qu||He===ju||He===Ju}if(oe){let He=X.texture.type,Ze=He===qi||He===Gi||He===Dc||He===ls||He===Ku||He===$u,it=lt.getClearColor(),ct=lt.getClearAlpha(),Et=it.r,pt=it.g,ht=it.b;Ze?(_[0]=Et,_[1]=pt,_[2]=ht,_[3]=ct,ie.clearBufferuiv(ie.COLOR,0,_)):(E[0]=Et,E[1]=pt,E[2]=ht,E[3]=ct,ie.clearBufferiv(ie.COLOR,0,E))}else he|=ie.COLOR_BUFFER_BIT}Q&&(he|=ie.DEPTH_BUFFER_BIT),ae&&(he|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie.clear(he)},this.clearColor=function(){this.clear(true,false,false)},this.clearDepth=function(){this.clear(false,true,false)},this.clearStencil=function(){this.clear(false,false,true)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,false),t.removeEventListener("webglcontextrestored",K,false),t.removeEventListener("webglcontextcreationerror",Re,false),Ve.dispose(),$e.dispose(),yt.dispose(),D.dispose(),te.dispose(),Te.dispose(),Oe.dispose(),St.dispose(),Ye.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",mn),Le.removeEventListener("sessionend",bt),We&&(We.dispose(),We=null),gn.stop()};function Ce(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=true}function K(){console.log("THREE.WebGLRenderer: Context Restored."),k=false;let O=zt.autoReset,Q=Me.enabled,ae=Me.autoUpdate,he=Me.needsUpdate,oe=Me.type;Rt(),zt.autoReset=O,Me.enabled=Q,Me.autoUpdate=ae,Me.needsUpdate=he,Me.type=oe}function Re(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Ae(O){let Q=O.target;Q.removeEventListener("dispose",Ae),et(Q)}function et(O){Je(O),yt.remove(O)}function Je(O){let Q=yt.get(O).programs;Q!==void 0&&(Q.forEach(function(ae){Ye.releaseProgram(ae)}),O.isShaderMaterial&&Ye.releaseShaderCache(O))}this.renderBufferDirect=function(O,Q,ae,he,oe,He){Q===null&&(Q=Qe);let Ze=oe.isMesh&&oe.matrixWorld.determinant()<0,it=ka(O,Q,ae,he,oe);Ge.setMaterial(he,Ze);let ct=ae.index,Et=1;if(he.wireframe===true){if(ct=ye.getWireframeAttribute(ae),ct===void 0)return;Et=2}let pt=ae.drawRange,ht=ae.attributes.position,Ct=pt.start*Et,Mn=(pt.start+pt.count)*Et;He!==null&&(Ct=Math.max(Ct,He.start*Et),Mn=Math.min(Mn,(He.start+He.count)*Et)),ct!==null?(Ct=Math.max(Ct,0),Mn=Math.min(Mn,ct.count)):ht!=null&&(Ct=Math.max(Ct,0),Mn=Math.min(Mn,ht.count));let At=Mn-Ct;if(At<0||At===1/0)return;Oe.setup(oe,he,it,ae,ct);let $n,Gt=ge;if(ct!==null&&($n=Ee.get(ct),Gt=se,Gt.setIndex($n)),oe.isMesh)he.wireframe===true?(Ge.setLineWidth(he.wireframeLinewidth*Mt()),Gt.setMode(ie.LINES)):Gt.setMode(ie.TRIANGLES);else if(oe.isLine){let ut=he.linewidth;ut===void 0&&(ut=1),Ge.setLineWidth(ut*Mt()),oe.isLineSegments?Gt.setMode(ie.LINES):oe.isLineLoop?Gt.setMode(ie.LINE_LOOP):Gt.setMode(ie.LINE_STRIP)}else oe.isPoints?Gt.setMode(ie.POINTS):oe.isSprite&&Gt.setMode(ie.TRIANGLES);if(oe.isBatchedMesh)Gt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else if(oe.isInstancedMesh)Gt.renderInstances(Ct,At,oe.count);else if(ae.isInstancedBufferGeometry){let ut=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ms=Math.min(ae.instanceCount,ut);Gt.renderInstances(Ct,At,Ms)}else Gt.render(Ct,At)};function Dt(O,Q,ae){O.transparent===true&&O.side===vn&&O.forceSinglePass===false?(O.side=_n,O.needsUpdate=true,vs(O,Q,ae),O.side=Yi,O.needsUpdate=true,vs(O,Q,ae),O.side=vn):vs(O,Q,ae)}this.compile=function(O,Q,ae=null){ae===null&&(ae=O),M=$e.get(ae),M.init(),P.push(M),ae.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Q.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),O!==ae&&O.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Q.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),M.setupLights(w._useLegacyLights);let he=new Set;return O.traverse(function(oe){let He=oe.material;if(He)if(Array.isArray(He))for(let Ze=0;Ze<He.length;Ze++){let it=He[Ze];Dt(it,ae,oe),he.add(it)}else Dt(He,ae,oe),he.add(He)}),P.pop(),M=null,he},this.compileAsync=function(O,Q,ae=null){let he=this.compile(O,Q,ae);return new Promise(oe=>{function He(){if(he.forEach(function(Ze){yt.get(Ze).currentProgram.isReady()&&he.delete(Ze)}),he.size===0){oe(O);return}setTimeout(He,10)}Ke.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Ut=null;function tn(O){Ut&&Ut(O)}function mn(){gn.stop()}function bt(){gn.start()}let gn=new lf;gn.setAnimationLoop(tn),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(O){Ut=O,Le.setAnimationLoop(O),O===null?gn.stop():gn.start()},Le.addEventListener("sessionstart",mn),Le.addEventListener("sessionend",bt),this.render=function(O,Q){if(Q!==void 0&&Q.isCamera!==true){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===true)return;O.matrixWorldAutoUpdate===true&&O.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===true&&Q.updateMatrixWorld(),Le.enabled===true&&Le.isPresenting===true&&(Le.cameraAutoUpdate===true&&Le.updateCamera(Q),Q=Le.getCamera()),O.isScene===true&&O.onBeforeRender(w,O,Q,X),M=$e.get(O,P.length),M.init(),P.push(M),Xe.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),le.setFromProjectionMatrix(Xe),Fe=this.localClippingEnabled,de=rt.init(this.clippingPlanes,Fe),R=Ve.get(O,c.length),R.init(),c.push(R),kn(O,Q,0,w.sortObjects),R.finish(),w.sortObjects===true&&R.sort(q,ne),this.info.render.frame++,de===true&&rt.beginShadows();let ae=M.state.shadowsArray;if(Me.render(ae,O,Q),de===true&&rt.endShadows(),this.info.autoReset===true&&this.info.reset(),lt.render(R,O),M.setupLights(w._useLegacyLights),Q.isArrayCamera){let he=Q.cameras;for(let oe=0,He=he.length;oe<He;oe++){let Ze=he[oe];dr(R,O,Ze,Ze.viewport)}}else dr(R,O,Q);X!==null&&(B.updateMultisampleRenderTarget(X),B.updateRenderTargetMipmap(X)),O.isScene===true&&O.onAfterRender(w,O,Q),Oe.resetDefaultState(),W=-1,A=null,P.pop(),P.length>0?M=P[P.length-1]:M=null,c.pop(),c.length>0?R=c[c.length-1]:R=null};function kn(O,Q,ae,he){if(O.visible===false)return;if(O.layers.test(Q.layers)){if(O.isGroup)ae=O.renderOrder;else if(O.isLOD)O.autoUpdate===true&&O.update(Q);else if(O.isLight)M.pushLight(O),O.castShadow&&M.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||le.intersectsSprite(O)){he&&dt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Xe);let Ze=Te.update(O),it=O.material;it.visible&&R.push(O,Ze,it,ae,dt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||le.intersectsObject(O))){let Ze=Te.update(O),it=O.material;if(he&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),dt.copy(O.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),dt.copy(Ze.boundingSphere.center)),dt.applyMatrix4(O.matrixWorld).applyMatrix4(Xe)),Array.isArray(it)){let ct=Ze.groups;for(let Et=0,pt=ct.length;Et<pt;Et++){let ht=ct[Et],Ct=it[ht.materialIndex];Ct&&Ct.visible&&R.push(O,Ze,Ct,ae,dt.z,ht)}}else it.visible&&R.push(O,Ze,it,ae,dt.z,null)}}let He=O.children;for(let Ze=0,it=He.length;Ze<it;Ze++)kn(He[Ze],Q,ae,he)}function dr(O,Q,ae,he){let oe=O.opaque,He=O.transmissive,Ze=O.transparent;M.setupLightsView(ae),de===true&&rt.setGlobalState(w.clippingPlanes,ae),He.length>0&&ho(oe,He,Q,ae),he&&Ge.viewport(U.copy(he)),oe.length>0&&ys(oe,Q,ae),He.length>0&&ys(He,Q,ae),Ze.length>0&&ys(Ze,Q,ae),Ge.buffers.depth.setTest(true),Ge.buffers.depth.setMask(true),Ge.buffers.color.setMask(true),Ge.setPolygonOffset(false)}function ho(O,Q,ae,he){if((ae.isScene===true?ae.overrideMaterial:null)!==null)return;let He=ot.isWebGL2;We===null&&(We=new Di(1,1,{generateMipmaps:true,type:Ke.has("EXT_color_buffer_half_float")?zr:qi,minFilter:Br,samples:He?4:0})),w.getDrawingBufferSize(nt),He?We.setSize(nt.x,nt.y):We.setSize(ia(nt.x),ia(nt.y));let Ze=w.getRenderTarget();w.setRenderTarget(We),w.getClearColor(ve),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear();let it=w.toneMapping;w.toneMapping=Xi,ys(O,ae,he),B.updateMultisampleRenderTarget(We),B.updateRenderTargetMipmap(We);let ct=false;for(let Et=0,pt=Q.length;Et<pt;Et++){let ht=Q[Et],Ct=ht.object,Mn=ht.geometry,At=ht.material,$n=ht.group;if(At.side===vn&&Ct.layers.test(he.layers)){let Gt=At.side;At.side=_n,At.needsUpdate=true,uo(Ct,ae,he,Mn,At,$n),At.side=Gt,At.needsUpdate=true,ct=true}}ct===true&&(B.updateMultisampleRenderTarget(We),B.updateRenderTargetMipmap(We)),w.setRenderTarget(Ze),w.setClearColor(ve,N),w.toneMapping=it}function ys(O,Q,ae){let he=Q.isScene===true?Q.overrideMaterial:null;for(let oe=0,He=O.length;oe<He;oe++){let Ze=O[oe],it=Ze.object,ct=Ze.geometry,Et=he===null?Ze.material:he,pt=Ze.group;it.layers.test(ae.layers)&&uo(it,Q,ae,ct,Et,pt)}}function uo(O,Q,ae,he,oe,He){O.onBeforeRender(w,Q,ae,he,oe,He),O.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),oe.onBeforeRender(w,Q,ae,he,O,He),oe.transparent===true&&oe.side===vn&&oe.forceSinglePass===false?(oe.side=_n,oe.needsUpdate=true,w.renderBufferDirect(ae,Q,he,oe,O,He),oe.side=Yi,oe.needsUpdate=true,w.renderBufferDirect(ae,Q,he,oe,O,He),oe.side=vn):w.renderBufferDirect(ae,Q,he,oe,O,He),O.onAfterRender(w,Q,ae,he,oe,He)}function vs(O,Q,ae){Q.isScene!==true&&(Q=Qe);let he=yt.get(O),oe=M.state.lights,He=M.state.shadowsArray,Ze=oe.state.version,it=Ye.getParameters(O,oe.state,He,Q,ae),ct=Ye.getProgramCacheKey(it),Et=he.programs;he.environment=O.isMeshStandardMaterial?Q.environment:null,he.fog=Q.fog,he.envMap=(O.isMeshStandardMaterial?te:D).get(O.envMap||he.environment),Et===void 0&&(O.addEventListener("dispose",Ae),Et=new Map,he.programs=Et);let pt=Et.get(ct);if(pt!==void 0){if(he.currentProgram===pt&&he.lightsStateVersion===Ze)return fo(O,it),pt}else it.uniforms=Ye.getUniforms(O),O.onBuild(ae,it,w),O.onBeforeCompile(it,w),pt=Ye.acquireProgram(it,ct),Et.set(ct,pt),he.uniforms=it.uniforms;let ht=he.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===true)&&(ht.clippingPlanes=rt.uniform),fo(O,it),he.needsLights=Ha(O),he.lightsStateVersion=Ze,he.needsLights&&(ht.ambientLightColor.value=oe.state.ambient,ht.lightProbe.value=oe.state.probe,ht.directionalLights.value=oe.state.directional,ht.directionalLightShadows.value=oe.state.directionalShadow,ht.spotLights.value=oe.state.spot,ht.spotLightShadows.value=oe.state.spotShadow,ht.rectAreaLights.value=oe.state.rectArea,ht.ltc_1.value=oe.state.rectAreaLTC1,ht.ltc_2.value=oe.state.rectAreaLTC2,ht.pointLights.value=oe.state.point,ht.pointLightShadows.value=oe.state.pointShadow,ht.hemisphereLights.value=oe.state.hemi,ht.directionalShadowMap.value=oe.state.directionalShadowMap,ht.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ht.spotShadowMap.value=oe.state.spotShadowMap,ht.spotLightMatrix.value=oe.state.spotLightMatrix,ht.spotLightMap.value=oe.state.spotLightMap,ht.pointShadowMap.value=oe.state.pointShadowMap,ht.pointShadowMatrix.value=oe.state.pointShadowMatrix),he.currentProgram=pt,he.uniformsList=null,pt}function pr(O){if(O.uniformsList===null){let Q=O.currentProgram.getUniforms();O.uniformsList=tr.seqWithValue(Q.seq,O.uniforms)}return O.uniformsList}function fo(O,Q){let ae=yt.get(O);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function ka(O,Q,ae,he,oe){Q.isScene!==true&&(Q=Qe),B.resetTextureUnits();let He=Q.fog,Ze=he.isMeshStandardMaterial?Q.environment:null,it=X===null?w.outputColorSpace:X.isXRRenderTarget===true?X.texture.colorSpace:Li,ct=(he.isMeshStandardMaterial?te:D).get(he.envMap||Ze),Et=he.vertexColors===true&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pt=!!ae.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),ht=!!ae.morphAttributes.position,Ct=!!ae.morphAttributes.normal,Mn=!!ae.morphAttributes.color,At=Xi;he.toneMapped&&(X===null||X.isXRRenderTarget===true)&&(At=w.toneMapping);let $n=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Gt=$n!==void 0?$n.length:0,ut=yt.get(he),Ms=M.state.lights;if(de===true&&(Fe===true||O!==A)){let Pn=O===A&&he.id===W;rt.setState(he,O,Pn)}let Xt=false;he.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Ms.state.version||ut.outputColorSpace!==it||oe.isBatchedMesh&&ut.batching===false||!oe.isBatchedMesh&&ut.batching===true||oe.isInstancedMesh&&ut.instancing===false||!oe.isInstancedMesh&&ut.instancing===true||oe.isSkinnedMesh&&ut.skinning===false||!oe.isSkinnedMesh&&ut.skinning===true||oe.isInstancedMesh&&ut.instancingColor===true&&oe.instanceColor===null||oe.isInstancedMesh&&ut.instancingColor===false&&oe.instanceColor!==null||ut.envMap!==ct||he.fog===true&&ut.fog!==He||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==rt.numPlanes||ut.numIntersection!==rt.numIntersection)||ut.vertexAlphas!==Et||ut.vertexTangents!==pt||ut.morphTargets!==ht||ut.morphNormals!==Ct||ut.morphColors!==Mn||ut.toneMapping!==At||ot.isWebGL2===true&&ut.morphTargetsCount!==Gt)&&(Xt=true):(Xt=true,ut.__version=he.version);let oi=ut.currentProgram;Xt===true&&(oi=vs(he,Q,oe));let Ki=false,Rn=false,bi=false,an=oi.getUniforms(),Ei=ut.uniforms;if(Ge.useProgram(oi.program)&&(Ki=true,Rn=true,bi=true),he.id!==W&&(W=he.id,Rn=true),Ki||A!==O){an.setValue(ie,"projectionMatrix",O.projectionMatrix),an.setValue(ie,"viewMatrix",O.matrixWorldInverse);let Pn=an.map.cameraPosition;Pn!==void 0&&Pn.setValue(ie,dt.setFromMatrixPosition(O.matrixWorld)),ot.logarithmicDepthBuffer&&an.setValue(ie,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&an.setValue(ie,"isOrthographic",O.isOrthographicCamera===true),A!==O&&(A=O,Rn=true,bi=true)}if(oe.isSkinnedMesh){an.setOptional(ie,oe,"bindMatrix"),an.setOptional(ie,oe,"bindMatrixInverse");let Pn=oe.skeleton;Pn&&(ot.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),an.setValue(ie,"boneTexture",Pn.boneTexture,B)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}oe.isBatchedMesh&&(an.setOptional(ie,oe,"batchingTexture"),an.setValue(ie,"batchingTexture",oe._matricesTexture,B));let bs=ae.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0&&ot.isWebGL2===true)&&Y.update(oe,ae,oi),(Rn||ut.receiveShadow!==oe.receiveShadow)&&(ut.receiveShadow=oe.receiveShadow,an.setValue(ie,"receiveShadow",oe.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Ei.envMap.value=ct,Ei.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===false?-1:1),Rn&&(an.setValue(ie,"toneMappingExposure",w.toneMappingExposure),ut.needsLights&&mr(Ei,bi),He&&he.fog===true&&Be.refreshFogUniforms(Ei,He),Be.refreshMaterialUniforms(Ei,he,b,ue,We),tr.upload(ie,pr(ut),Ei,B)),he.isShaderMaterial&&he.uniformsNeedUpdate===true&&(tr.upload(ie,pr(ut),Ei,B),he.uniformsNeedUpdate=false),he.isSpriteMaterial&&an.setValue(ie,"center",oe.center),an.setValue(ie,"modelViewMatrix",oe.modelViewMatrix),an.setValue(ie,"normalMatrix",oe.normalMatrix),an.setValue(ie,"modelMatrix",oe.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Pn=he.uniformsGroups;for(let ai=0,Ni=Pn.length;ai<Ni;ai++)if(ot.isWebGL2){let Jn=Pn[ai];St.update(Jn,oi),St.bind(Jn,oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return oi}function mr(O,Q){O.ambientLightColor.needsUpdate=Q,O.lightProbe.needsUpdate=Q,O.directionalLights.needsUpdate=Q,O.directionalLightShadows.needsUpdate=Q,O.pointLights.needsUpdate=Q,O.pointLightShadows.needsUpdate=Q,O.spotLights.needsUpdate=Q,O.spotLightShadows.needsUpdate=Q,O.rectAreaLights.needsUpdate=Q,O.hemisphereLights.needsUpdate=Q}function Ha(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===true}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(O,Q,ae){yt.get(O.texture).__webglTexture=Q,yt.get(O.depthTexture).__webglTexture=ae;let he=yt.get(O);he.__hasExternalTextures=true,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=ae===void 0,he.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===true&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=false))},this.setRenderTargetFramebuffer=function(O,Q){let ae=yt.get(O);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(O,Q=0,ae=0){X=O,Z=Q,V=ae;let he=true,oe=null,He=false,Ze=false;if(O){let ct=yt.get(O);ct.__useDefaultFramebuffer!==void 0?(Ge.bindFramebuffer(ie.FRAMEBUFFER,null),he=false):ct.__webglFramebuffer===void 0?B.setupRenderTarget(O):ct.__hasExternalTextures&&B.rebindTextures(O,yt.get(O.texture).__webglTexture,yt.get(O.depthTexture).__webglTexture);let Et=O.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Ze=true);let pt=yt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(pt[Q])?oe=pt[Q][ae]:oe=pt[Q],He=true):ot.isWebGL2&&O.samples>0&&B.useMultisampledRTT(O)===false?oe=yt.get(O).__webglMultisampledFramebuffer:Array.isArray(pt)?oe=pt[ae]:oe=pt,U.copy(O.viewport),ee.copy(O.scissor),re=O.scissorTest}else U.copy(_e).multiplyScalar(b).floor(),ee.copy(be).multiplyScalar(b).floor(),re=Ne;if(Ge.bindFramebuffer(ie.FRAMEBUFFER,oe)&&ot.drawBuffers&&he&&Ge.drawBuffers(O,oe),Ge.viewport(U),Ge.scissor(ee),Ge.setScissorTest(re),He){let ct=yt.get(O.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct.__webglTexture,ae)}else if(Ze){let ct=yt.get(O.texture),Et=Q||0;ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ct.__webglTexture,ae||0,Et)}W=-1},this.readRenderTargetPixels=function(O,Q,ae,he,oe,He,Ze){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=yt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ze!==void 0&&(it=it[Ze]),it){Ge.bindFramebuffer(ie.FRAMEBUFFER,it);try{let ct=O.texture,Et=ct.format,pt=ct.type;if(Et!==Bn&&pe.convert(Et)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ht=pt===zr&&(Ke.has("EXT_color_buffer_half_float")||ot.isWebGL2&&Ke.has("EXT_color_buffer_float"));if(pt!==qi&&pe.convert(pt)!==ie.getParameter(ie.IMPLEMENTATION_COLOR_READ_TYPE)&&!(pt===Vi&&(ot.isWebGL2||Ke.has("OES_texture_float")||Ke.has("WEBGL_color_buffer_float")))&&!ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=O.width-he&&ae>=0&&ae<=O.height-oe&&ie.readPixels(Q,ae,he,oe,pe.convert(Et),pe.convert(pt),He)}finally{let ct=X!==null?yt.get(X).__webglFramebuffer:null;Ge.bindFramebuffer(ie.FRAMEBUFFER,ct)}}},this.copyFramebufferToTexture=function(O,Q,ae=0){let he=Math.pow(2,-ae),oe=Math.floor(Q.image.width*he),He=Math.floor(Q.image.height*he);B.setTexture2D(Q,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,ae,0,0,O.x,O.y,oe,He),Ge.unbindTexture()},this.copyTextureToTexture=function(O,Q,ae,he=0){let oe=Q.image.width,He=Q.image.height,Ze=pe.convert(ae.format),it=pe.convert(ae.type);B.setTexture2D(ae,0),ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,ae.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,ae.unpackAlignment),Q.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,he,O.x,O.y,oe,He,Ze,it,Q.image.data):Q.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,he,O.x,O.y,Q.mipmaps[0].width,Q.mipmaps[0].height,Ze,Q.mipmaps[0].data):ie.texSubImage2D(ie.TEXTURE_2D,he,O.x,O.y,Ze,it,Q.image),he===0&&ae.generateMipmaps&&ie.generateMipmap(ie.TEXTURE_2D),Ge.unbindTexture()},this.copyTextureToTexture3D=function(O,Q,ae,he,oe=0){if(w.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let He=O.max.x-O.min.x+1,Ze=O.max.y-O.min.y+1,it=O.max.z-O.min.z+1,ct=pe.convert(he.format),Et=pe.convert(he.type),pt;if(he.isData3DTexture)B.setTexture3D(he,0),pt=ie.TEXTURE_3D;else if(he.isDataArrayTexture||he.isCompressedArrayTexture)B.setTexture2DArray(he,0),pt=ie.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ie.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,he.flipY),ie.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),ie.pixelStorei(ie.UNPACK_ALIGNMENT,he.unpackAlignment);let ht=ie.getParameter(ie.UNPACK_ROW_LENGTH),Ct=ie.getParameter(ie.UNPACK_IMAGE_HEIGHT),Mn=ie.getParameter(ie.UNPACK_SKIP_PIXELS),At=ie.getParameter(ie.UNPACK_SKIP_ROWS),$n=ie.getParameter(ie.UNPACK_SKIP_IMAGES),Gt=ae.isCompressedTexture?ae.mipmaps[oe]:ae.image;ie.pixelStorei(ie.UNPACK_ROW_LENGTH,Gt.width),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Gt.height),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,O.min.x),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,O.min.y),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,O.min.z),ae.isDataTexture||ae.isData3DTexture?ie.texSubImage3D(pt,oe,Q.x,Q.y,Q.z,He,Ze,it,ct,Et,Gt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ie.compressedTexSubImage3D(pt,oe,Q.x,Q.y,Q.z,He,Ze,it,ct,Gt.data)):ie.texSubImage3D(pt,oe,Q.x,Q.y,Q.z,He,Ze,it,ct,Et,Gt),ie.pixelStorei(ie.UNPACK_ROW_LENGTH,ht),ie.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Ct),ie.pixelStorei(ie.UNPACK_SKIP_PIXELS,Mn),ie.pixelStorei(ie.UNPACK_SKIP_ROWS,At),ie.pixelStorei(ie.UNPACK_SKIP_IMAGES,$n),oe===0&&he.generateMipmaps&&ie.generateMipmap(pt),Ge.unbindTexture()},this.initTexture=function(O){O.isCubeTexture?B.setTextureCube(O,0):O.isData3DTexture?B.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?B.setTexture2DArray(O,0):B.setTexture2D(O,0),Ge.unbindTexture()},this.resetState=function(){Z=0,V=0,X=null,Ge.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nc?"display-p3":"srgb",t.unpackColorSpace=Ht.workingColorSpace===Da?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Zt?hs:tf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===hs?Zt:Li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},oc=class extends Xr{};oc.prototype.isWebGL1Renderer=true;var da=class i{constructor(e,t=1,n=1e3){this.isFog=true,this.name="",this.color=new xt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends An{constructor(){super(),this.isScene=true,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},pa=class{constructor(e,t){this.isInterleavedBuffer=true,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===true&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new G,qr=class i{constructor(e,t,n,s=false){this.isInterleavedBufferAttribute=true,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:true,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yr=class extends Ui{constructor(e){super(),this.isSpriteMaterial=true,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=true,this.transparent=true,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qs,Ar=new G,Ys=new G,Zs=new G,Ks=new Se,Rr=new Se,pf=new Qt,Go=new G,Pr=new G,Vo=new G,Lu=new Se,Ll=new Se,Du=new Se,ma=class extends An{constructor(e=new Yr){if(super(),this.isSprite=true,this.type="Sprite",qs===void 0){qs=new en;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pa(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new qr(n,3,0,false)),qs.setAttribute("uv",new qr(n,2,3,false))}this.geometry=qs,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===false&&Ys.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let l=this.center;Wo(Go.set(-.5,-.5,0),Zs,l,Ys,s,r),Wo(Pr.set(.5,-.5,0),Zs,l,Ys,s,r),Wo(Vo.set(.5,.5,0),Zs,l,Ys,s,r),Lu.set(0,0),Ll.set(1,0),Du.set(1,1);let a=e.ray.intersectTriangle(Go,Pr,Vo,false,Ar);if(a===null&&(Wo(Pr.set(-.5,.5,0),Zs,l,Ys,s,r),Ll.set(0,1),a=e.ray.intersectTriangle(Go,Vo,Pr,false,Ar),a===null))return;let u=e.ray.origin.distanceTo(Ar);u<e.near||u>e.far||t.push({distance:u,point:Ar.clone(),uv:as.getInterpolation(Ar,Go,Pr,Vo,Lu,Ll,Du,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wo(i,e,t,n,s,r){Ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Ks.x-s*Ks.y,Rr.y=s*Ks.x+r*Ks.y):Rr.copy(Ks),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(pf)}var ga=class extends Un{constructor(e=null,t=1,n=1,s,r,l,a,u,d=un,m=un,x,y){super(null,l,a,u,d,m,s,r,x,y),this.isDataTexture=true,this.image={data:e,width:t,height:n},this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}};var fs=class extends Un{constructor(e,t,n,s,r,l,a,u,d){super(e,t,n,s,r,l,a,u,d),this.isCanvasTexture=true,this.needsUpdate=true}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=false;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=true,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,l;t?l=t:l=e*n[r-1];let a=0,u=r-1,d;for(;a<=u;)if(s=Math.floor(a+(u-a)/2),d=n[s]-l,d<0)a=s+1;else if(d>0)u=s-1;else{u=s;break}if(s=u,n[s]===l)return s/(r-1);let m=n[s],y=n[s+1]-m,_=(l-m)/y;return(s+_)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let l=this.getPoint(s),a=this.getPoint(r),u=t||(l.isVector2?new Se:new G);return u.copy(a).sub(l).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new G,s=[],r=[],l=[],a=new G,u=new Qt;for(let _=0;_<=e;_++){let E=_/e;s[_]=this.getTangentAt(E,new G)}r[0]=new G,l[0]=new G;let d=Number.MAX_VALUE,m=Math.abs(s[0].x),x=Math.abs(s[0].y),y=Math.abs(s[0].z);m<=d&&(d=m,n.set(1,0,0)),x<=d&&(d=x,n.set(0,1,0)),y<=d&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),l[0].crossVectors(s[0],r[0]);for(let _=1;_<=e;_++){if(r[_]=r[_-1].clone(),l[_]=l[_-1].clone(),a.crossVectors(s[_-1],s[_]),a.length()>Number.EPSILON){a.normalize();let E=Math.acos(on(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(u.makeRotationAxis(a,E))}l[_].crossVectors(s[_],r[_])}if(t===true){let _=Math.acos(on(r[0].dot(r[e]),-1,1));_/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(_=-_);for(let E=1;E<=e;E++)r[E].applyMatrix4(u.makeRotationAxis(s[E],_*E)),l[E].crossVectors(s[E],r[E])}return{tangents:s,normals:r,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,l=Math.PI*2,a=false,u=0){super(),this.isEllipseCurve=true,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=l,this.aClockwise=a,this.aRotation=u}getPoint(e,t){let n=t||new Se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,l=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(l?r=0:r=s),this.aClockwise===true&&!l&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let m=Math.cos(this.aRotation),x=Math.sin(this.aRotation),y=u-this.aX,_=d-this.aY;u=y*m-_*x+this.aX,d=y*x+_*m+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ac=class extends Zr{constructor(e,t,n,s,r,l){super(e,t,n,n,s,r,l),this.isArcCurve=true,this.type="ArcCurve"}};function zc(){let i=0,e=0,t=0,n=0;function s(r,l,a,u){i=r,e=a,t=-3*r+3*l-2*a-u,n=2*r-2*l+a+u}return{initCatmullRom:function(r,l,a,u,d){s(l,a,d*(a-r),d*(u-l))},initNonuniformCatmullRom:function(r,l,a,u,d,m,x){let y=(l-r)/d-(a-r)/(d+m)+(a-l)/m,_=(a-l)/m-(u-l)/(m+x)+(u-a)/x;y*=m,_*=m,s(l,a,y,_)},calc:function(r){let l=r*r,a=l*r;return i+e*r+t*l+n*a}}}var Xo=new G,Dl=new zc,Ul=new zc,Nl=new zc,lc=class extends Zn{constructor(e=[],t=false,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=true,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,l=(r-(this.closed?0:1))*e,a=Math.floor(l),u=l-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:u===0&&a===r-1&&(a=r-2,u=1);let d,m;this.closed||a>0?d=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),d=Xo);let x=s[a%r],y=s[(a+1)%r];if(this.closed||a+2<r?m=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,E=Math.pow(d.distanceToSquared(x),_),R=Math.pow(x.distanceToSquared(y),_),M=Math.pow(y.distanceToSquared(m),_);R<1e-4&&(R=1),E<1e-4&&(E=R),M<1e-4&&(M=R),Dl.initNonuniformCatmullRom(d.x,x.x,y.x,m.x,E,R,M),Ul.initNonuniformCatmullRom(d.y,x.y,y.y,m.y,E,R,M),Nl.initNonuniformCatmullRom(d.z,x.z,y.z,m.z,E,R,M)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(d.x,x.x,y.x,m.x,this.tension),Ul.initCatmullRom(d.y,x.y,y.y,m.y,this.tension),Nl.initCatmullRom(d.z,x.z,y.z,m.z,this.tension));return n.set(Dl.calc(u),Ul.calc(u),Nl.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uu(i,e,t,n,s){let r=(n-e)*.5,l=(s-t)*.5,a=i*i,u=i*a;return(2*t-2*n+r+l)*u+(-3*t+3*n-2*r-l)*a+r*i+t}function k1(i,e){let t=1-i;return t*t*e}function H1(i,e){return 2*(1-i)*i*e}function G1(i,e){return i*i*e}function Nr(i,e,t,n){return k1(i,e)+H1(i,t)+G1(i,n)}function V1(i,e){let t=1-i;return t*t*t*e}function W1(i,e){let t=1-i;return 3*t*t*i*e}function X1(i,e){return 3*(1-i)*i*i*e}function q1(i,e){return i*i*i*e}function Or(i,e,t,n,s){return V1(i,e)+W1(i,t)+X1(i,n)+q1(i,s)}var xa=class extends Zn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=true,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,l=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,l.x,a.x),Or(e,s.y,r.y,l.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cc=class extends Zn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=true,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,l=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,l.x,a.x),Or(e,s.y,r.y,l.y,a.y),Or(e,s.z,r.z,l.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Zn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=true,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Zn{constructor(e=new G,t=new G){super(),this.isLineCurve3=true,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Zn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=true,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,l=this.v2;return n.set(Nr(e,s.x,r.x,l.x),Nr(e,s.y,r.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends Zn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=true,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,l=this.v2;return n.set(Nr(e,s.x,r.x,l.x),Nr(e,s.y,r.y,l.y),Nr(e,s.z,r.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=true,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,l=Math.floor(r),a=r-l,u=s[l===0?l:l-1],d=s[l],m=s[l>s.length-2?s.length-1:l+1],x=s[l>s.length-3?s.length-1:l+2];return n.set(Uu(a,u.x,d.x,m.x,x.x),Uu(a,u.y,d.y,m.y,x.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:lc,CubicBezierCurve:xa,CubicBezierCurve3:cc,EllipseCurve:Zr,LineCurve:_a,LineCurve3:hc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:uc,SplineCurve:va}),fc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=false}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===true?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let l=s[r]-n,a=this.curves[r],u=a.getLength(),d=u===0?0:1-l/u;return a.getPointAt(d,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=true,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let l=r[s],a=l.isEllipseCurve?e*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?e*l.points.length:e,u=l.getPoints(a);for(let d=0;d<u.length;d++){let m=u[d];n&&n.equals(m)||(t.push(m),n=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nu[s.type]().fromJSON(s))}return this}},Kr=class extends fc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,l){let a=new xa(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,l));return this.curves.push(a),this.currentPoint.set(r,l),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,l){let a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,s,r,l),this}absarc(e,t,n,s,r,l){return this.absellipse(e,t,n,n,s,r,l),this}ellipse(e,t,n,s,r,l,a,u){let d=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+d,t+m,n,s,r,l,a,u),this}absellipse(e,t,n,s,r,l,a,u){let d=new Zr(e,t,n,s,r,l,a,u);if(this.curves.length>0){let x=d.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(d);let m=d.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dc=class i extends en{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=on(s,0,Math.PI*2);let r=[],l=[],a=[],u=[],d=[],m=1/t,x=new G,y=new Se,_=new G,E=new G,R=new G,M=0,c=0;for(let P=0;P<=e.length-1;P++)switch(P){case 0:M=e[P+1].x-e[P].x,c=e[P+1].y-e[P].y,_.x=c*1,_.y=-M,_.z=c*0,R.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case e.length-1:u.push(R.x,R.y,R.z);break;default:M=e[P+1].x-e[P].x,c=e[P+1].y-e[P].y,_.x=c*1,_.y=-M,_.z=c*0,E.copy(_),_.x+=R.x,_.y+=R.y,_.z+=R.z,_.normalize(),u.push(_.x,_.y,_.z),R.copy(E)}for(let P=0;P<=t;P++){let w=n+P*m*s,k=Math.sin(w),Z=Math.cos(w);for(let V=0;V<=e.length-1;V++){x.x=e[V].x*k,x.y=e[V].y,x.z=e[V].x*Z,l.push(x.x,x.y,x.z),y.x=P/t,y.y=V/(e.length-1),a.push(y.x,y.y);let X=u[3*V+0]*k,W=u[3*V+1],A=u[3*V+0]*Z;d.push(X,W,A)}}for(let P=0;P<t;P++)for(let w=0;w<e.length-1;w++){let k=w+P*e.length,Z=k,V=k+e.length,X=k+e.length+1,W=k+1;r.push(Z,V,W),r.push(X,W,V)}this.setIndex(r),this.setAttribute("position",new It(l,3)),this.setAttribute("uv",new It(a,2)),this.setAttribute("normal",new It(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},$r=class i extends dc{constructor(e=1,t=1,n=4,s=8){let r=new Kr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Jr=class i extends en{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],l=[],a=[],u=[],d=new G,m=new Se;l.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let x=0,y=3;x<=t;x++,y+=3){let _=n+x/t*s;d.x=e*Math.cos(_),d.y=e*Math.sin(_),l.push(d.x,d.y,d.z),a.push(0,0,1),m.x=(l[y]/e+1)/2,m.y=(l[y+1]/e+1)/2,u.push(m.x,m.y)}for(let x=1;x<=t;x++)r.push(x,x+1,0);this.setIndex(r),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zi=class i extends en{constructor(e=1,t=1,n=1,s=32,r=1,l=false,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:l,thetaStart:a,thetaLength:u};let d=this;s=Math.floor(s),r=Math.floor(r);let m=[],x=[],y=[],_=[],E=0,R=[],M=n/2,c=0;P(),l===false&&(e>0&&w(true),t>0&&w(false)),this.setIndex(m),this.setAttribute("position",new It(x,3)),this.setAttribute("normal",new It(y,3)),this.setAttribute("uv",new It(_,2));function P(){let k=new G,Z=new G,V=0,X=(t-e)/n;for(let W=0;W<=r;W++){let A=[],U=W/r,ee=U*(t-e)+e;for(let re=0;re<=s;re++){let ve=re/s,N=ve*u+a,j=Math.sin(N),ue=Math.cos(N);Z.x=ee*j,Z.y=-U*n+M,Z.z=ee*ue,x.push(Z.x,Z.y,Z.z),k.set(j,X,ue).normalize(),y.push(k.x,k.y,k.z),_.push(ve,1-U),A.push(E++)}R.push(A)}for(let W=0;W<s;W++)for(let A=0;A<r;A++){let U=R[A][W],ee=R[A+1][W],re=R[A+1][W+1],ve=R[A][W+1];m.push(U,ee,ve),m.push(ee,re,ve),V+=6}d.addGroup(c,V,0),c+=V}function w(k){let Z=E,V=new Se,X=new G,W=0,A=k===true?e:t,U=k===true?1:-1;for(let re=1;re<=s;re++)x.push(0,M*U,0),y.push(0,U,0),_.push(.5,.5),E++;let ee=E;for(let re=0;re<=s;re++){let N=re/s*u+a,j=Math.cos(N),ue=Math.sin(N);X.x=A*ue,X.y=M*U,X.z=A*j,x.push(X.x,X.y,X.z),y.push(0,U,0),V.x=j*.5+.5,V.y=ue*.5*U+.5,_.push(V.x,V.y),E++}for(let re=0;re<s;re++){let ve=Z+re,N=ee+re;k===true?m.push(N,N+1,ve):m.push(N+1,N,ve),W+=3}d.addGroup(c,W,k===true?1:2),c+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class i extends Zi{constructor(e=1,t=1,n=32,s=1,r=false,l=0,a=Math.PI*2){super(0,e,t,n,s,r,l,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:l,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pc=class i extends en{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],l=[];a(s),d(n),m(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(l,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let w=new G,k=new G,Z=new G;for(let V=0;V<t.length;V+=3)_(t[V+0],w),_(t[V+1],k),_(t[V+2],Z),u(w,k,Z,P)}function u(P,w,k,Z){let V=Z+1,X=[];for(let W=0;W<=V;W++){X[W]=[];let A=P.clone().lerp(k,W/V),U=w.clone().lerp(k,W/V),ee=V-W;for(let re=0;re<=ee;re++)re===0&&W===V?X[W][re]=A:X[W][re]=A.clone().lerp(U,re/ee)}for(let W=0;W<V;W++)for(let A=0;A<2*(V-W)-1;A++){let U=Math.floor(A/2);A%2===0?(y(X[W][U+1]),y(X[W+1][U]),y(X[W][U])):(y(X[W][U+1]),y(X[W+1][U+1]),y(X[W+1][U]))}}function d(P){let w=new G;for(let k=0;k<r.length;k+=3)w.x=r[k+0],w.y=r[k+1],w.z=r[k+2],w.normalize().multiplyScalar(P),r[k+0]=w.x,r[k+1]=w.y,r[k+2]=w.z}function m(){let P=new G;for(let w=0;w<r.length;w+=3){P.x=r[w+0],P.y=r[w+1],P.z=r[w+2];let k=M(P)/2/Math.PI+.5,Z=c(P)/Math.PI+.5;l.push(k,1-Z)}E(),x()}function x(){for(let P=0;P<l.length;P+=6){let w=l[P+0],k=l[P+2],Z=l[P+4],V=Math.max(w,k,Z),X=Math.min(w,k,Z);V>.9&&X<.1&&(w<.2&&(l[P+0]+=1),k<.2&&(l[P+2]+=1),Z<.2&&(l[P+4]+=1))}}function y(P){r.push(P.x,P.y,P.z)}function _(P,w){let k=P*3;w.x=e[k+0],w.y=e[k+1],w.z=e[k+2]}function E(){let P=new G,w=new G,k=new G,Z=new G,V=new Se,X=new Se,W=new Se;for(let A=0,U=0;A<r.length;A+=9,U+=6){P.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),k.set(r[A+6],r[A+7],r[A+8]),V.set(l[U+0],l[U+1]),X.set(l[U+2],l[U+3]),W.set(l[U+4],l[U+5]),Z.copy(P).add(w).add(k).divideScalar(3);let ee=M(Z);R(V,U+0,P,ee),R(X,U+2,w,ee),R(W,U+4,k,ee)}}function R(P,w,k,Z){Z<0&&P.x===1&&(l[w]=P.x-1),k.x===0&&k.z===0&&(l[w]=Z/2/Math.PI+.5)}function M(P){return Math.atan2(P.z,-P.x)}function c(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var jr=class extends Kr{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Kr().fromJSON(s))}return this}},Y1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mf(i,0,s,t,true),l=[];if(!r||r.next===r.prev)return l;let a,u,d,m,x,y,_;if(n&&(r=j1(i,e,r,t)),i.length>80*t){a=d=i[0],u=m=i[1];for(let E=t;E<s;E+=t)x=i[E],y=i[E+1],x<a&&(a=x),y<u&&(u=y),x>d&&(d=x),y>m&&(m=y);_=Math.max(d-a,m-u),_=_!==0?32767/_:0}return Qr(r,l,t,a,u,_,0),l}};function mf(i,e,t,n,s){let r,l;if(s===cx(i,e,t,n)>0)for(r=e;r<t;r+=n)l=Ou(r,i[r],i[r+1],l);else for(r=t-n;r>=e;r-=n)l=Ou(r,i[r],i[r+1],l);return l&&Na(l,l.next)&&(to(l),l=l.next),l}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=false,!t.steiner&&(Na(t,t.next)||$t(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=true}else t=t.next;while(n||t!==e);return e}function Qr(i,e,t,n,s,r,l){if(!i)return;!l&&r&&ix(i,n,s,r);let a=i,u,d;for(;i.prev!==i.next;){if(u=i.prev,d=i.next,r?K1(i,n,s,r):Z1(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),to(i),i=d.next,a=d.next;continue}if(i=d,i===a){l?l===1?(i=$1(ds(i),e,t),Qr(i,e,t,n,s,r,2)):l===2&&J1(i,e,t,n,s,r):Qr(ds(i),e,t,n,s,r,1);break}}}function Z1(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return false;let s=e.x,r=t.x,l=n.x,a=e.y,u=t.y,d=n.y,m=s<r?s<l?s:l:r<l?r:l,x=a<u?a<d?a:d:u<d?u:d,y=s>r?s>l?s:l:r>l?r:l,_=a>u?a>d?a:d:u>d?u:d,E=n.next;for(;E!==e;){if(E.x>=m&&E.x<=y&&E.y>=x&&E.y<=_&&js(s,a,r,u,l,d,E.x,E.y)&&$t(E.prev,E,E.next)>=0)return false;E=E.next}return true}function K1(i,e,t,n){let s=i.prev,r=i,l=i.next;if($t(s,r,l)>=0)return false;let a=s.x,u=r.x,d=l.x,m=s.y,x=r.y,y=l.y,_=a<u?a<d?a:d:u<d?u:d,E=m<x?m<y?m:y:x<y?x:y,R=a>u?a>d?a:d:u>d?u:d,M=m>x?m>y?m:y:x>y?x:y,c=mc(_,E,e,t,n),P=mc(R,M,e,t,n),w=i.prevZ,k=i.nextZ;for(;w&&w.z>=c&&k&&k.z<=P;){if(w.x>=_&&w.x<=R&&w.y>=E&&w.y<=M&&w!==s&&w!==l&&js(a,m,u,x,d,y,w.x,w.y)&&$t(w.prev,w,w.next)>=0||(w=w.prevZ,k.x>=_&&k.x<=R&&k.y>=E&&k.y<=M&&k!==s&&k!==l&&js(a,m,u,x,d,y,k.x,k.y)&&$t(k.prev,k,k.next)>=0))return false;k=k.nextZ}for(;w&&w.z>=c;){if(w.x>=_&&w.x<=R&&w.y>=E&&w.y<=M&&w!==s&&w!==l&&js(a,m,u,x,d,y,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return false;w=w.prevZ}for(;k&&k.z<=P;){if(k.x>=_&&k.x<=R&&k.y>=E&&k.y<=M&&k!==s&&k!==l&&js(a,m,u,x,d,y,k.x,k.y)&&$t(k.prev,k,k.next)>=0)return false;k=k.nextZ}return true}function $1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Na(s,r)&&gf(s,n,n.next,r)&&eo(s,r)&&eo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),to(n),to(n.next),n=i=r),n=n.next}while(n!==i);return ds(n)}function J1(i,e,t,n,s,r){let l=i;do{let a=l.next.next;for(;a!==l.prev;){if(l.i!==a.i&&ox(l,a)){let u=xf(l,a);l=ds(l,l.next),u=ds(u,u.next),Qr(l,e,t,n,s,r,0),Qr(u,e,t,n,s,r,0);return}a=a.next}l=l.next}while(l!==i)}function j1(i,e,t,n){let s=[],r,l,a,u,d;for(r=0,l=e.length;r<l;r++)a=e[r]*n,u=r<l-1?e[r+1]*n:i.length,d=mf(i,a,u,n,false),d===d.next&&(d.steiner=true),s.push(rx(d));for(s.sort(Q1),r=0;r<s.length;r++)t=ex(s[r],t);return t}function Q1(i,e){return i.x-e.x}function ex(i,e){let t=tx(i,e);if(!t)return e;let n=xf(t,i);return ds(n,n.next),ds(t,t.next)}function tx(i,e){let t=e,n=-1/0,s,r=i.x,l=i.y;do{if(l<=t.y&&l>=t.next.y&&t.next.y!==t.y){let y=t.x+(l-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=r&&y>n&&(n=y,s=t.x<t.next.x?t:t.next,y===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,u=s.x,d=s.y,m=1/0,x;t=s;do r>=t.x&&t.x>=u&&r!==t.x&&js(l<d?r:n,l,u,d,l<d?n:r,l,t.x,t.y)&&(x=Math.abs(l-t.y)/(r-t.x),eo(t,i)&&(x<m||x===m&&(t.x>s.x||t.x===s.x&&nx(s,t)))&&(s=t,m=x)),t=t.next;while(t!==a);return s}function nx(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function ix(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sx(s)}function sx(i){let e,t,n,s,r,l,a,u,d=1;do{for(t=i,i=null,r=null,l=0;t;){for(l++,n=t,a=0,e=0;e<d&&(a++,n=n.nextZ,!!n);e++);for(u=d;a>0||u>0&&n;)a!==0&&(u===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,d*=2}while(l>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function js(i,e,t,n,s,r,l,a){return(s-l)*(e-a)>=(i-l)*(r-a)&&(i-l)*(n-a)>=(t-l)*(e-a)&&(t-l)*(r-a)>=(s-l)*(n-a)}function ox(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ax(i,e)&&(eo(i,e)&&eo(e,i)&&lx(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Na(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Na(i,e){return i.x===e.x&&i.y===e.y}function gf(i,e,t,n){let s=Yo($t(i,e,t)),r=Yo($t(i,e,n)),l=Yo($t(t,n,i)),a=Yo($t(t,n,e));return!!(s!==r&&l!==a||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||l===0&&qo(t,i,n)||a===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function ax(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gf(t,t.next,i,e))return true;t=t.next}while(t!==i);return false}function eo(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function lx(i,e){let t=i,n=false,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xf(i,e){let t=new gc(i.i,i.x,i.y),n=new gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ou(i,e,t,n){let s=new gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=false}function cx(i,e,t,n){let s=0;for(let r=e,l=t-n;r<t;r+=n)s+=(i[l]-i[r])*(i[r+1]+i[l+1]),l=r;return s}var Fr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fu(e),Bu(n,e);let l=e.length;t.forEach(Fu);for(let u=0;u<t.length;u++)s.push(l),l+=t[u].length,Bu(n,t[u]);let a=Y1.triangulate(n,s);for(let u=0;u<a.length;u+=3)r.push(a.slice(u,u+3));return r}};function Fu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ba=class i extends pc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ea=class i extends en{constructor(e=.5,t=1,n=32,s=1,r=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:l},n=Math.max(3,n),s=Math.max(1,s);let a=[],u=[],d=[],m=[],x=e,y=(t-e)/s,_=new G,E=new Se;for(let R=0;R<=s;R++){for(let M=0;M<=n;M++){let c=r+M/n*l;_.x=x*Math.cos(c),_.y=x*Math.sin(c),u.push(_.x,_.y,_.z),d.push(0,0,1),E.x=(_.x/t+1)/2,E.y=(_.y/t+1)/2,m.push(E.x,E.y)}x+=y}for(let R=0;R<s;R++){let M=R*(n+1);for(let c=0;c<n;c++){let P=c+M,w=P,k=P+n+1,Z=P+n+2,V=P+1;a.push(w,k,V),a.push(k,Z,V)}}this.setIndex(a),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Sa=class i extends en{constructor(e=new jr([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],l=[],a=0,u=0;if(Array.isArray(e)===false)d(e);else for(let m=0;m<e.length;m++)d(e[m]),this.addGroup(a,u,m),a+=u,u=0;this.setIndex(n),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(l,2));function d(m){let x=s.length/3,y=m.extractPoints(t),_=y.shape,E=y.holes;Fr.isClockWise(_)===false&&(_=_.reverse());for(let M=0,c=E.length;M<c;M++){let P=E[M];Fr.isClockWise(P)===true&&(E[M]=P.reverse())}let R=Fr.triangulateShape(_,E);for(let M=0,c=E.length;M<c;M++){let P=E[M];_=_.concat(P)}for(let M=0,c=_.length;M<c;M++){let P=_[M];s.push(P.x,P.y,0),r.push(0,0,1),l.push(P.x,P.y)}for(let M=0,c=R.length;M<c;M++){let P=R[M],w=P[0]+x,k=P[1]+x,Z=P[2]+x;n.push(w,k,Z),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let l=t[e.shapes[s]];n.push(l)}return new i(n,e.curveSegments)}};function hx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ps=class i extends en{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,l=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:l,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(l+a,Math.PI),d=0,m=[],x=new G,y=new G,_=[],E=[],R=[],M=[];for(let c=0;c<=n;c++){let P=[],w=c/n,k=0;c===0&&l===0?k=.5/t:c===n&&u===Math.PI&&(k=-.5/t);for(let Z=0;Z<=t;Z++){let V=Z/t;x.x=-e*Math.cos(s+V*r)*Math.sin(l+w*a),x.y=e*Math.cos(l+w*a),x.z=e*Math.sin(s+V*r)*Math.sin(l+w*a),E.push(x.x,x.y,x.z),y.copy(x).normalize(),R.push(y.x,y.y,y.z),M.push(V+k,1-w),P.push(d++)}m.push(P)}for(let c=0;c<n;c++)for(let P=0;P<t;P++){let w=m[c][P+1],k=m[c][P],Z=m[c+1][P],V=m[c+1][P+1];(c!==0||l>0)&&_.push(w,k,V),(c!==n-1||u<Math.PI)&&_.push(k,Z,V)}this.setIndex(_),this.setAttribute("position",new It(E,3)),this.setAttribute("normal",new It(R,3)),this.setAttribute("uv",new It(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var si=class i extends en{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let l=[],a=[],u=[],d=[],m=new G,x=new G,y=new G;for(let _=0;_<=n;_++)for(let E=0;E<=s;E++){let R=E/s*r,M=_/n*Math.PI*2;x.x=(e+t*Math.cos(M))*Math.cos(R),x.y=(e+t*Math.cos(M))*Math.sin(R),x.z=t*Math.sin(M),a.push(x.x,x.y,x.z),m.x=e*Math.cos(R),m.y=e*Math.sin(R),y.subVectors(x,m).normalize(),u.push(y.x,y.y,y.z),d.push(E/s),d.push(_/n)}for(let _=1;_<=n;_++)for(let E=1;E<=s;E++){let R=(s+1)*_+E-1,M=(s+1)*(_-1)+E-1,c=(s+1)*(_-1)+E,P=(s+1)*_+E;l.push(R,M,P),l.push(M,c,P)}this.setIndex(l),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _t=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=true,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},no=class extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=true,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ta=class extends Ui{constructor(e){super(),this.isMeshToonMaterial=true,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Zo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ux(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let l;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}l=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}l=n,n=0;break t}break n}for(;n<l;){let a=n+l>>>1;e<t[a]?l=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let l=0;l!==s;++l)t[l]=n[r+l];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends hr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,l=e+1,a=s[r],u=s[l];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,a=2*t-n;break;case Xh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Wh:l=e,u=2*n-t;break;case Xh:l=1,u=n+s[1]-s[0];break;default:l=e-1,u=t}let d=(n-t)*.5,m=this.valueSize;this._weightPrev=d/(t-a),this._weightNext=d/(u-n),this._offsetPrev=r*m,this._offsetNext=l*m}interpolate_(e,t,n,s){let r=this.resultBuffer,l=this.sampleValues,a=this.valueSize,u=e*a,d=u-a,m=this._offsetPrev,x=this._offsetNext,y=this._weightPrev,_=this._weightNext,E=(n-t)/(s-t),R=E*E,M=R*E,c=-y*M+2*y*R-y*E,P=(1+y)*M+(-1.5-2*y)*R+(-.5+y)*E+1,w=(-1-_)*M+(1.5+_)*R+.5*E,k=_*M-_*R;for(let Z=0;Z!==a;++Z)r[Z]=c*l[m+Z]+P*l[d+Z]+w*l[u+Z]+k*l[x+Z];return r}},_c=class extends hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,l=this.sampleValues,a=this.valueSize,u=e*a,d=u-a,m=(n-t)/(s-t),x=1-m;for(let y=0;y!==a;++y)r[y]=l[d+y]*x+l[u+y]*m;return r}},yc=class extends hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,l=s-1;for(;r!==s&&n[r]<e;)++r;for(;l!==-1&&n[l]>t;)--l;if(++l,r!==0||l!==s){r>=l&&(l=Math.max(l,1),r=l-1);let a=this.getValueSize();this.times=n.slice(r,l),this.values=this.values.slice(r*a,l*a)}return this}validate(){let e=true,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=false);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=false);let l=null;for(let a=0;a!==r;a++){let u=n[a];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,u),e=false;break}if(l!==null&&l>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,u,l),e=false;break}l=u}if(s!==void 0&&ux(s))for(let a=0,u=s.length;a!==u;++a){let d=s[a];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,d),e=false;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,l=1;for(let a=1;a<r;++a){let u=false,d=e[a],m=e[a+1];if(d!==m&&(a!==1||d!==e[0]))if(s)u=true;else{let x=a*n,y=x-n,_=x+n;for(let E=0;E!==n;++E){let R=t[x+E];if(R!==t[y+E]||R!==t[_+E]){u=true;break}}}if(u){if(a!==l){e[l]=e[a];let x=a*n,y=l*n;for(let _=0;_!==n;++_)t[y+_]=t[x+_]}++l}}if(r>0){e[l]=e[r];for(let a=r*n,u=l*n,d=0;d!==n;++d)t[u+d]=t[a+d];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=jo;var ms=class extends ri{};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Jo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends ri{};vc.prototype.ValueTypeName="color";var Mc=class extends ri{};Mc.prototype.ValueTypeName="number";var bc=class extends hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,l=this.sampleValues,a=this.valueSize,u=(n-t)/(s-t),d=e*a;for(let m=d+a;d!==m;d+=4)ni.slerpFlat(r,0,l,d-a,l,d,u);return r}},io=class extends ri{InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.DefaultInterpolation=jo;io.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ri{};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Jo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends ri{};Ec.prototype.ValueTypeName="vector";var zu={enabled:false,files:{},add:function(i,e){this.enabled!==false&&(this.files[i]=e)},get:function(i){if(this.enabled!==false)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sc=class{constructor(e,t,n){let s=this,r=false,l=0,a=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(m){a++,r===false&&s.onStart!==void 0&&s.onStart(m,l,a),r=true},this.itemEnd=function(m){l++,s.onProgress!==void 0&&s.onProgress(m,l,a),l===a&&(r=false,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,x){return d.push(m,x),this},this.removeHandler=function(m){let x=d.indexOf(m);return x!==-1&&d.splice(x,2),this},this.getHandler=function(m){for(let x=0,y=d.length;x<y;x+=2){let _=d[x],E=d[x+1];if(_.global&&(_.lastIndex=0),_.test(m))return E}return null}}},fx=new Sc,so=class{constructor(e){this.manager=e!==void 0?e:fx,this.crossOrigin="anonymous",this.withCredentials=false,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tc=class extends so{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,l=zu.get(e);if(l!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(l),r.manager.itemEnd(e)},0),l;let a=Hr("img");function u(){m(),zu.add(e,this),t&&t(this),r.manager.itemEnd(e)}function d(x){m(),s&&s(x),r.manager.itemError(e),r.manager.itemEnd(e)}function m(){a.removeEventListener("load",u,false),a.removeEventListener("error",d,false)}return a.addEventListener("load",u,false),a.addEventListener("error",d,false),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var wa=class extends so{constructor(e){super(e)}load(e,t,n,s){let r=new Un,l=new Tc(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(e,function(a){r.image=a,r.needsUpdate=true,t!==void 0&&t(r)},n,s),r}},ro=class extends An{constructor(e,t=1){super(),this.isLight=true,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Aa=class extends ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=true,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new Qt,ku=new G,Hu=new G,Ra=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=true,this.needsUpdate=false,this._frustum=new Wr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(false).object,delete e.camera.matrix,e}};var Gu=new Qt,Cr=new G,Fl=new G,wc=class extends Ra{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=true,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cr),Fl.copy(n.position),Fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fl),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu)}},Pa=class extends ro{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=true,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ac=class extends Ra{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=true}},oo=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=true,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class{constructor(e=true){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=false}start(){this.startTime=Vu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=true}stop(){this.getElapsedTime(),this.running=false,this.autoStart=false}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vu(){return(typeof performance>"u"?Date:performance).now()}var kc="\\[\\]\\.:\\/",dx=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",px="[^"+kc.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",Hc),gx=/(WCOD+)?/.source.replace("WCOD",px),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),yx=new RegExp("^"+mx+gx+xx+_x+"$"),vx=["material","materials","bones","map"],Rc=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(e){let t=yx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let l=0;l<r.length;l++){let a=r[l];if(a.name===t||a.uuid===t)return a;let u=n(a.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=true}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=true}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=true}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=true}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=true}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=true}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===d){d=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let l=e[s];if(l===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=r}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Rc;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sx=new Float32Array(1);var Ia=class{constructor(e,t,n=0,s=1/0){this.ray=new rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=true,n=[]){return Pc(e,this,n,t),n.sort(Wu),n}intersectObjects(e,t=true,n=[]){for(let s=0,r=e.length;s<r;s++)Pc(e[s],this,n,t);return n.sort(Wu),n}};function Wu(i,e){return i.distance-e.distance}function Pc(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===true){let s=i.children;for(let r=0,l=s.length;r<l;r++)Pc(s[r],e,t,true)}}var ao=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(on(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);var _f={type:"change"},Gc={type:"start"},yf={type:"end"},Oa=new rr,vf=new Fn,bx=Math.cos(70*sf.DEG2RAD),lo=class extends vi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=true,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=false,this.dampingFactor=.05,this.enableZoom=true,this.zoomSpeed=1,this.enableRotate=true,this.rotateSpeed=1,this.enablePan=true,this.panSpeed=1,this.screenSpacePanning=true,this.keyPanSpeed=7,this.zoomToCursor=false,this.autoRotate=false,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Y){Y.addEventListener("keydown",Te),this._domElementKeyEvents=Y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Te),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_f),n.update(),r=s.NONE},this.update=function(){let Y=new G,ge=new ni().setFromUnitVectors(e.up,new G(0,1,0)),se=ge.clone().invert(),pe=new G,Oe=new ni,St=new G,Rt=2*Math.PI;return function(Ce=null){let K=n.object.position;Y.copy(K).sub(n.target),Y.applyQuaternion(ge),a.setFromVector3(Y),n.autoRotate&&r===s.NONE&&ee(A(Ce)),n.enableDamping?(a.theta+=u.theta*n.dampingFactor,a.phi+=u.phi*n.dampingFactor):(a.theta+=u.theta,a.phi+=u.phi);let Re=n.minAzimuthAngle,Ae=n.maxAzimuthAngle;isFinite(Re)&&isFinite(Ae)&&(Re<-Math.PI?Re+=Rt:Re>Math.PI&&(Re-=Rt),Ae<-Math.PI?Ae+=Rt:Ae>Math.PI&&(Ae-=Rt),Re<=Ae?a.theta=Math.max(Re,Math.min(Ae,a.theta)):a.theta=a.theta>(Re+Ae)/2?Math.max(Re,a.theta):Math.min(Ae,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===true?n.target.addScaledVector(m,n.dampingFactor):n.target.add(m),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&V||n.object.isOrthographicCamera?a.radius=ne(a.radius):a.radius=ne(a.radius*d),Y.setFromSpherical(a),Y.applyQuaternion(se),K.copy(n.target).add(Y),n.object.lookAt(n.target),n.enableDamping===true?(u.theta*=1-n.dampingFactor,u.phi*=1-n.dampingFactor,m.multiplyScalar(1-n.dampingFactor)):(u.set(0,0,0),m.set(0,0,0));let et=false;if(n.zoomToCursor&&V){let Je=null;if(n.object.isPerspectiveCamera){let Dt=Y.length();Je=ne(Dt*d);let Ut=Dt-Je;n.object.position.addScaledVector(k,Ut),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Dt=new G(Z.x,Z.y,0);Dt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/d)),n.object.updateProjectionMatrix(),et=true;let Ut=new G(Z.x,Z.y,0);Ut.unproject(n.object),n.object.position.sub(Ut).add(Dt),n.object.updateMatrixWorld(),Je=Y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=false;Je!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Je).add(n.object.position):(Oa.origin.copy(n.object.position),Oa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Oa.direction))<bx?e.lookAt(n.target):(vf.setFromNormalAndCoplanarPoint(n.object.up,n.target),Oa.intersectPlane(vf,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/d)),n.object.updateProjectionMatrix(),et=true);return d=1,V=false,et||pe.distanceToSquared(n.object.position)>l||8*(1-Oe.dot(n.object.quaternion))>l||St.distanceToSquared(n.target)>0?(n.dispatchEvent(_f),pe.copy(n.object.position),Oe.copy(n.object.quaternion),St.copy(n.target),true):false}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ve),n.domElement.removeEventListener("pointerdown",yt),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("wheel",ye),n.domElement.removeEventListener("pointermove",B),n.domElement.removeEventListener("pointerup",D),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Te),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,l=1e-6,a=new ao,u=new ao,d=1,m=new G,x=new Se,y=new Se,_=new Se,E=new Se,R=new Se,M=new Se,c=new Se,P=new Se,w=new Se,k=new G,Z=new Se,V=false,X=[],W={};function A(Y){return Y!==null?2*Math.PI/60*n.autoRotateSpeed*Y:2*Math.PI/60/60*n.autoRotateSpeed}function U(Y){let ge=Math.abs(Y)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*ge)}function ee(Y){u.theta-=Y}function re(Y){u.phi-=Y}let ve=function(){let Y=new G;return function(se,pe){Y.setFromMatrixColumn(pe,0),Y.multiplyScalar(-se),m.add(Y)}}(),N=function(){let Y=new G;return function(se,pe){n.screenSpacePanning===true?Y.setFromMatrixColumn(pe,1):(Y.setFromMatrixColumn(pe,0),Y.crossVectors(n.object.up,Y)),Y.multiplyScalar(se),m.add(Y)}}(),j=function(){let Y=new G;return function(se,pe){let Oe=n.domElement;if(n.object.isPerspectiveCamera){let St=n.object.position;Y.copy(St).sub(n.target);let Rt=Y.length();Rt*=Math.tan(n.object.fov/2*Math.PI/180),ve(2*se*Rt/Oe.clientHeight,n.object.matrix),N(2*pe*Rt/Oe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(ve(se*(n.object.right-n.object.left)/n.object.zoom/Oe.clientWidth,n.object.matrix),N(pe*(n.object.top-n.object.bottom)/n.object.zoom/Oe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=false)}}();function ue(Y){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?d/=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=false)}function b(Y){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?d*=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=false)}function q(Y,ge){if(!n.zoomToCursor)return;V=true;let se=n.domElement.getBoundingClientRect(),pe=Y-se.left,Oe=ge-se.top,St=se.width,Rt=se.height;Z.x=pe/St*2-1,Z.y=-(Oe/Rt)*2+1,k.set(Z.x,Z.y,1).unproject(n.object).sub(n.object.position).normalize()}function ne(Y){return Math.max(n.minDistance,Math.min(n.maxDistance,Y))}function _e(Y){x.set(Y.clientX,Y.clientY)}function be(Y){q(Y.clientX,Y.clientX),c.set(Y.clientX,Y.clientY)}function Ne(Y){E.set(Y.clientX,Y.clientY)}function le(Y){y.set(Y.clientX,Y.clientY),_.subVectors(y,x).multiplyScalar(n.rotateSpeed);let ge=n.domElement;ee(2*Math.PI*_.x/ge.clientHeight),re(2*Math.PI*_.y/ge.clientHeight),x.copy(y),n.update()}function de(Y){P.set(Y.clientX,Y.clientY),w.subVectors(P,c),w.y>0?ue(U(w.y)):w.y<0&&b(U(w.y)),c.copy(P),n.update()}function Fe(Y){R.set(Y.clientX,Y.clientY),M.subVectors(R,E).multiplyScalar(n.panSpeed),j(M.x,M.y),E.copy(R),n.update()}function We(Y){q(Y.clientX,Y.clientY),Y.deltaY<0?b(U(Y.deltaY)):Y.deltaY>0&&ue(U(Y.deltaY)),n.update()}function Xe(Y){let ge=false;switch(Y.code){case n.keys.UP:Y.ctrlKey||Y.metaKey||Y.shiftKey?re(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):j(0,n.keyPanSpeed),ge=true;break;case n.keys.BOTTOM:Y.ctrlKey||Y.metaKey||Y.shiftKey?re(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):j(0,-n.keyPanSpeed),ge=true;break;case n.keys.LEFT:Y.ctrlKey||Y.metaKey||Y.shiftKey?ee(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):j(n.keyPanSpeed,0),ge=true;break;case n.keys.RIGHT:Y.ctrlKey||Y.metaKey||Y.shiftKey?ee(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):j(-n.keyPanSpeed,0),ge=true;break}ge&&(Y.preventDefault(),n.update())}function nt(Y){if(X.length===1)x.set(Y.pageX,Y.pageY);else{let ge=lt(Y),se=.5*(Y.pageX+ge.x),pe=.5*(Y.pageY+ge.y);x.set(se,pe)}}function dt(Y){if(X.length===1)E.set(Y.pageX,Y.pageY);else{let ge=lt(Y),se=.5*(Y.pageX+ge.x),pe=.5*(Y.pageY+ge.y);E.set(se,pe)}}function Qe(Y){let ge=lt(Y),se=Y.pageX-ge.x,pe=Y.pageY-ge.y,Oe=Math.sqrt(se*se+pe*pe);c.set(0,Oe)}function Mt(Y){n.enableZoom&&Qe(Y),n.enablePan&&dt(Y)}function ie(Y){n.enableZoom&&Qe(Y),n.enableRotate&&nt(Y)}function Jt(Y){if(X.length==1)y.set(Y.pageX,Y.pageY);else{let se=lt(Y),pe=.5*(Y.pageX+se.x),Oe=.5*(Y.pageY+se.y);y.set(pe,Oe)}_.subVectors(y,x).multiplyScalar(n.rotateSpeed);let ge=n.domElement;ee(2*Math.PI*_.x/ge.clientHeight),re(2*Math.PI*_.y/ge.clientHeight),x.copy(y)}function Ke(Y){if(X.length===1)R.set(Y.pageX,Y.pageY);else{let ge=lt(Y),se=.5*(Y.pageX+ge.x),pe=.5*(Y.pageY+ge.y);R.set(se,pe)}M.subVectors(R,E).multiplyScalar(n.panSpeed),j(M.x,M.y),E.copy(R)}function ot(Y){let ge=lt(Y),se=Y.pageX-ge.x,pe=Y.pageY-ge.y,Oe=Math.sqrt(se*se+pe*pe);P.set(0,Oe),w.set(0,Math.pow(P.y/c.y,n.zoomSpeed)),ue(w.y),c.copy(P);let St=(Y.pageX+ge.x)*.5,Rt=(Y.pageY+ge.y)*.5;q(St,Rt)}function Ge(Y){n.enableZoom&&ot(Y),n.enablePan&&Ke(Y)}function zt(Y){n.enableZoom&&ot(Y),n.enableRotate&&Jt(Y)}function yt(Y){n.enabled!==false&&(X.length===0&&(n.domElement.setPointerCapture(Y.pointerId),n.domElement.addEventListener("pointermove",B),n.domElement.addEventListener("pointerup",D)),$e(Y),Y.pointerType==="touch"?Ye(Y):te(Y))}function B(Y){n.enabled!==false&&(Y.pointerType==="touch"?Be(Y):Ee(Y))}function D(Y){rt(Y),X.length===0&&(n.domElement.releasePointerCapture(Y.pointerId),n.domElement.removeEventListener("pointermove",B),n.domElement.removeEventListener("pointerup",D)),n.dispatchEvent(yf),r=s.NONE}function te(Y){let ge;switch(Y.button){case 0:ge=n.mouseButtons.LEFT;break;case 1:ge=n.mouseButtons.MIDDLE;break;case 2:ge=n.mouseButtons.RIGHT;break;default:ge=-1}switch(ge){case xs.DOLLY:if(n.enableZoom===false)return;be(Y),r=s.DOLLY;break;case xs.ROTATE:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(n.enablePan===false)return;Ne(Y),r=s.PAN}else{if(n.enableRotate===false)return;_e(Y),r=s.ROTATE}break;case xs.PAN:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(n.enableRotate===false)return;_e(Y),r=s.ROTATE}else{if(n.enablePan===false)return;Ne(Y),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Gc)}function Ee(Y){switch(r){case s.ROTATE:if(n.enableRotate===false)return;le(Y);break;case s.DOLLY:if(n.enableZoom===false)return;de(Y);break;case s.PAN:if(n.enablePan===false)return;Fe(Y);break}}function ye(Y){n.enabled===false||n.enableZoom===false||r!==s.NONE||(Y.preventDefault(),n.dispatchEvent(Gc),We(Y),n.dispatchEvent(yf))}function Te(Y){n.enabled===false||n.enablePan===false||Xe(Y)}function Ye(Y){switch(Me(Y),X.length){case 1:switch(n.touches.ONE){case _s.ROTATE:if(n.enableRotate===false)return;nt(Y),r=s.TOUCH_ROTATE;break;case _s.PAN:if(n.enablePan===false)return;dt(Y),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case _s.DOLLY_PAN:if(n.enableZoom===false&&n.enablePan===false)return;Mt(Y),r=s.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(n.enableZoom===false&&n.enableRotate===false)return;ie(Y),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Gc)}function Be(Y){switch(Me(Y),r){case s.TOUCH_ROTATE:if(n.enableRotate===false)return;Jt(Y),n.update();break;case s.TOUCH_PAN:if(n.enablePan===false)return;Ke(Y),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===false&&n.enablePan===false)return;Ge(Y),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===false&&n.enableRotate===false)return;zt(Y),n.update();break;default:r=s.NONE}}function Ve(Y){n.enabled!==false&&Y.preventDefault()}function $e(Y){X.push(Y.pointerId)}function rt(Y){delete W[Y.pointerId];for(let ge=0;ge<X.length;ge++)if(X[ge]==Y.pointerId){X.splice(ge,1);return}}function Me(Y){let ge=W[Y.pointerId];ge===void 0&&(ge=new Se,W[Y.pointerId]=ge),ge.set(Y.pageX,Y.pageY)}function lt(Y){let ge=Y.pointerId===X[0]?X[1]:X[0];return W[ge]}n.domElement.addEventListener("contextmenu",Ve),n.domElement.addEventListener("pointerdown",yt),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("wheel",ye,{passive:false}),this.update()}};var co=new G;function Kn(i,e,t,n,s,r){let l=2*Math.PI*s/4,a=Math.max(r-2*s,0),u=Math.PI/4;co.copy(e),co[n]=0,co.normalize();let d=.5*l/(l+a),m=1-co.angleTo(i)/u;return Math.sign(co[t])===1?m*d:a/(l+a)+d+d*(1-m)}var Fa=class extends Yn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new G,u=new G,d=new G(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,x=this.attributes.normal.array,y=this.attributes.uv.array,_=m.length/6,E=new G,R=.5/s;for(let M=0,c=0;M<m.length;M+=3,c+=2)switch(a.fromArray(m,M),u.copy(a),u.x-=Math.sign(u.x)*R,u.y-=Math.sign(u.y)*R,u.z-=Math.sign(u.z)*R,u.normalize(),m[M+0]=d.x*Math.sign(a.x)+u.x*r,m[M+1]=d.y*Math.sign(a.y)+u.y*r,m[M+2]=d.z*Math.sign(a.z)+u.z*r,x[M+0]=u.x,x[M+1]=u.y,x[M+2]=u.z,Math.floor(M/_)){case 0:E.set(1,0,0),y[c+0]=Kn(E,u,"z","y",r,n),y[c+1]=1-Kn(E,u,"y","z",r,t);break;case 1:E.set(-1,0,0),y[c+0]=1-Kn(E,u,"z","y",r,n),y[c+1]=1-Kn(E,u,"y","z",r,t);break;case 2:E.set(0,1,0),y[c+0]=1-Kn(E,u,"x","z",r,e),y[c+1]=Kn(E,u,"z","x",r,n);break;case 3:E.set(0,-1,0),y[c+0]=1-Kn(E,u,"x","z",r,e),y[c+1]=1-Kn(E,u,"z","x",r,n);break;case 4:E.set(0,0,1),y[c+0]=1-Kn(E,u,"x","y",r,e),y[c+1]=1-Kn(E,u,"y","x",r,t);break;case 5:E.set(0,0,-1),y[c+0]=Kn(E,u,"x","y",r,e),y[c+1]=1-Kn(E,u,"y","x",r,t);break}}};function bf(i,e=false){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},l={},a=i[0].morphTargetsRelative,u=new en,d=0;for(let m=0;m<i.length;++m){let x=i[m],y=0;if(t!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in x.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(x.attributes[_]),y++}if(y!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(a!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in x.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;l[_]===void 0&&(l[_]=[]),l[_].push(x.morphAttributes[_])}if(e){let _;if(t)_=x.index.count;else if(x.attributes.position!==void 0)_=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;u.addGroup(d,_,m),d+=_}}if(t){let m=0,x=[];for(let y=0;y<i.length;++y){let _=i[y].index;for(let E=0;E<_.count;++E)x.push(_.getX(E)+m);m+=i[y].attributes.position.count}u.setIndex(x)}for(let m in r){let x=Mf(r[m]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;u.setAttribute(m,x)}for(let m in l){let x=l[m][0].length;if(x===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[m]=[];for(let y=0;y<x;++y){let _=[];for(let R=0;R<l[m].length;++R)_.push(l[m][R][y]);let E=Mf(_);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;u.morphAttributes[m].push(E)}}return u}function Mf(i){let e,t,n,s=-1,r=0;for(let d=0;d<i.length;++d){let m=i[d];if(m.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=m.array.constructor),e!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=m.normalized),n!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=m.gpuType),s!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.array.length}let l=new e(r),a=0;for(let d=0;d<i.length;++d)l.set(i[d].array,a),a+=i[d].array.length;let u=new fn(l,t,n);return s!==void 0&&(u.gpuType=s),u}var Ba=class extends cr{constructor(e=null){super();let t=new Yn;t.deleteAttribute("uv");let n=new _t({side:_n}),s=new _t,r=5;e!==null&&e._useLegacyLights===false&&(r=900);let l=new Pa(16777215,r,28,2);l.position.set(.418,16.199,.3),this.add(l);let a=new we(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let u=new we(t,s);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);let d=new we(t,s);d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),this.add(d);let m=new we(t,s);m.position.set(6.167,.857,7.803),m.rotation.set(0,.561,0),m.scale.set(3.927,6.285,3.687),this.add(m);let x=new we(t,s);x.position.set(-2.017,.018,6.124),x.rotation.set(0,.333,0),x.scale.set(2.002,4.566,2.064),this.add(x);let y=new we(t,s);y.position.set(2.291,-.756,-2.621),y.rotation.set(0,-.286,0),y.scale.set(1.546,1.552,1.496),this.add(y);let _=new we(t,s);_.position.set(-2.193,-.369,-5.547),_.rotation.set(0,.516,0),_.scale.set(3.875,3.487,2.986),this.add(_);let E=new we(t,fr(50));E.position.set(-16.116,14.37,8.208),E.scale.set(.1,2.428,2.739),this.add(E);let R=new we(t,fr(50));R.position.set(-16.109,18.021,-8.207),R.scale.set(.1,2.425,2.751),this.add(R);let M=new we(t,fr(17));M.position.set(14.904,12.198,-1.832),M.scale.set(.15,4.265,6.331),this.add(M);let c=new we(t,fr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let P=new we(t,fr(20));P.position.set(3.235,11.486,-12.541),P.scale.set(2.5,2,.1),this.add(P);let w=new we(t,fr(100));w.position.set(0,20,0),w.scale.set(1,.1,1),this.add(w)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fr(i){let e=new zn;return e.color.setScalar(i),e}var za=class{constructor(e,t={}){this.enabled=true;let n=t.defaultThickness!==void 0?t.defaultThickness:.003,s=new xt().fromArray(t.defaultColor!==void 0?t.defaultColor:[0,0,0]),r=t.defaultAlpha!==void 0?t.defaultAlpha:1,l=t.defaultKeepAlive!==void 0?t.defaultKeepAlive:false,a={},u=60,d={},m={},x={outlineThickness:{value:n},outlineColor:{value:s},outlineAlpha:{value:r}},y=["#include <common>","#include <uv_pars_vertex>","#include <displacementmap_pars_vertex>","#include <fog_pars_vertex>","#include <morphtarget_pars_vertex>","#include <skinning_pars_vertex>","#include <logdepthbuf_pars_vertex>","#include <clipping_planes_pars_vertex>","uniform float outlineThickness;","vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {","	float thickness = outlineThickness;","	const float ratio = 1.0;","	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );","	vec4 norm = normalize( pos - pos2 );","	return pos + norm * thickness * pos.w * ratio;","}","void main() {","	#include <uv_vertex>","	#include <beginnormal_vertex>","	#include <morphnormal_vertex>","	#include <skinbase_vertex>","	#include <skinnormal_vertex>","	#include <begin_vertex>","	#include <morphtarget_vertex>","	#include <skinning_vertex>","	#include <displacementmap_vertex>","	#include <project_vertex>","	vec3 outlineNormal = - objectNormal;","	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( transformed, 1.0 ) );","	#include <logdepthbuf_vertex>","	#include <clipping_planes_vertex>","	#include <fog_vertex>","}"].join(`
`),_=["#include <common>","#include <fog_pars_fragment>","#include <logdepthbuf_pars_fragment>","#include <clipping_planes_pars_fragment>","uniform vec3 outlineColor;","uniform float outlineAlpha;","void main() {","	#include <clipping_planes_fragment>","	#include <logdepthbuf_fragment>","	gl_FragColor = vec4( outlineColor, outlineAlpha );","	#include <tonemapping_fragment>","	#include <colorspace_fragment>","	#include <fog_fragment>","	#include <premultiplied_alpha_fragment>","}"].join(`
`);function E(){return new ii({type:"OutlineEffect",uniforms:Fc.merge([De.fog,De.displacementmap,x]),vertexShader:y,fragmentShader:_,side:_n})}function R(W){let A=a[W.uuid];return A===void 0&&(A={material:E(),used:true,keepAlive:l,count:0},a[W.uuid]=A),A.used=true,A.material}function M(W){let A=R(W);return d[A.uuid]=W,V(A,W),A}function c(W){let A=W.geometry,U=A!==void 0&&A.attributes.normal!==void 0;return W.isMesh===true&&W.material!==void 0&&U===true}function P(W){if(c(W)!==false){if(Array.isArray(W.material))for(let A=0,U=W.material.length;A<U;A++)W.material[A]=M(W.material[A]);else W.material=M(W.material);m[W.uuid]=W.onBeforeRender,W.onBeforeRender=k}}function w(W){if(c(W)!==false){if(Array.isArray(W.material))for(let A=0,U=W.material.length;A<U;A++)W.material[A]=d[W.material[A].uuid];else W.material=d[W.material.uuid];W.onBeforeRender=m[W.uuid]}}function k(W,A,U,ee,re){let ve=d[re.uuid];ve!==void 0&&Z(re,ve)}function Z(W,A){let U=A.userData.outlineParameters;W.uniforms.outlineAlpha.value=A.opacity,U!==void 0&&(U.thickness!==void 0&&(W.uniforms.outlineThickness.value=U.thickness),U.color!==void 0&&W.uniforms.outlineColor.value.fromArray(U.color),U.alpha!==void 0&&(W.uniforms.outlineAlpha.value=U.alpha)),A.displacementMap&&(W.uniforms.displacementMap.value=A.displacementMap,W.uniforms.displacementScale.value=A.displacementScale,W.uniforms.displacementBias.value=A.displacementBias)}function V(W,A){if(W.name==="invisible")return;let U=A.userData.outlineParameters;W.fog=A.fog,W.toneMapped=A.toneMapped,W.premultipliedAlpha=A.premultipliedAlpha,W.displacementMap=A.displacementMap,U!==void 0?(A.visible===false?W.visible=false:W.visible=U.visible!==void 0?U.visible:true,W.transparent=U.alpha!==void 0&&U.alpha<1?true:A.transparent,U.keepAlive!==void 0&&(a[A.uuid].keepAlive=U.keepAlive)):(W.transparent=A.transparent,W.visible=A.visible),(A.wireframe===true||A.depthTest===false)&&(W.visible=false),A.clippingPlanes&&(W.clipping=true,W.clippingPlanes=A.clippingPlanes,W.clipIntersection=A.clipIntersection,W.clipShadows=A.clipShadows),W.version=A.version}function X(){let W;W=Object.keys(d);for(let A=0,U=W.length;A<U;A++)d[W[A]]=void 0;W=Object.keys(m);for(let A=0,U=W.length;A<U;A++)m[W[A]]=void 0;W=Object.keys(a);for(let A=0,U=W.length;A<U;A++){let ee=W[A];a[ee].used===false?(a[ee].count++,a[ee].keepAlive===false&&a[ee].count>u&&delete a[ee]):(a[ee].used=false,a[ee].count=0)}}this.render=function(W,A){if(this.enabled===false){e.render(W,A);return}let U=e.autoClear;e.autoClear=this.autoClear,e.render(W,A),e.autoClear=U,this.renderOutline(W,A)},this.renderOutline=function(W,A){let U=e.autoClear,ee=W.matrixWorldAutoUpdate,re=W.background,ve=e.shadowMap.enabled;W.matrixWorldAutoUpdate=false,W.background=null,e.autoClear=false,e.shadowMap.enabled=false,W.traverse(P),e.render(W,A),W.traverse(w),X(),W.matrixWorldAutoUpdate=ee,W.background=re,e.autoClear=U,e.shadowMap.enabled=ve},this.autoClear=e.autoClear,this.domElement=e.domElement,this.shadowMap=e.shadowMap,this.clear=function(W,A,U){e.clear(W,A,U)},this.getPixelRatio=function(){return e.getPixelRatio()},this.setPixelRatio=function(W){e.setPixelRatio(W)},this.getSize=function(W){return e.getSize(W)},this.setSize=function(W,A,U){e.setSize(W,A,U)},this.setViewport=function(W,A,U,ee){e.setViewport(W,A,U,ee)},this.setScissor=function(W,A,U,ee){e.setScissor(W,A,U,ee)},this.setScissorTest=function(W){e.setScissorTest(W)},this.setRenderTarget=function(W){e.setRenderTarget(W)}}};try{await Promise.race([Promise.all(['800 100px "Barlow Condensed"',"600 20px Inter"].map(i=>document.fonts.load(i))),new Promise(i=>setTimeout(i,2500))])}catch{}{let b=function(o,h,p,g,f,v,S,T=j,L=true){let I=new we(new Yn(o,h,p),g);return I.position.set(f,v,S),I.castShadow=L,I.receiveShadow=true,T.add(I),I},q=function(o,h,p,g,f,v,S,T=j,L=20){let I=new we(new Zi(o,h,p,L),g);return I.position.set(f,v,S),I.castShadow=true,I.receiveShadow=true,T.add(I),I},ne=function(o,h,p=0,g=true){let f=new Pe;return f.position.set(s(o),0,r(h)),f.rotation.y=p,j.add(f),g&&ue.push(f),f},_e=function(o,h,p,g,f=true){return[ne((o+p)/2,(h+g)/2,0,f),l(p-o),l(g-h)]},Ge=function(o,h,p,g=1.6,f){let v={t:o,d:f||zt[o]||Object.entries(zt).find(([S])=>o.startsWith(S))?.[1]||"",v:new G(s(h),g,r(p))};return ot.push(v),v},yt=function(o,h,p,g,f,v){let S=l(f-p),T=l(v-g),L=document.createElement("canvas"),I=L.getContext("2d");L.width=1024,L.height=256,I.font='800 110px "Barlow Condensed", sans-serif';let C=I.measureText(o).width,z=Math.min(1,980/C);I.fillStyle="rgba(25,40,30,.8)",I.textAlign="center",I.textBaseline="middle",I.font=`800 ${110*z|0}px "Barlow Condensed", sans-serif`,I.fillText(o.toUpperCase(),512,h?95:128),h&&(I.font='600 64px "Barlow Condensed", sans-serif',I.fillText(h,512,195));let F=new fs(L);F.colorSpace=Zt,F.anisotropy=8;let H=Math.min(S*.8,6),$=H/4,J=new we(new vt(H,$),new zn({map:F,transparent:true,depthWrite:false,opacity:.85}));J.rotation.x=-Math.PI/2,T>S*1.4&&S<4&&(J.rotation.z=Math.PI/2),J.position.set(s((p+f)/2),.02,r((g+v)/2)),Ke.add(J)},D=function(o,h,p,g,f){let S=C=>(Math.sin(f*12.9898+C*78.233)*43758.5453%1+1)%1,T=g?(C,z)=>[z,C]:(C,z)=>[C,z],L=g?p:h,I=g?h:p;{let[C,z]=T(L/2-.2,-I/2+.2);for(let F=0;F<3;F++)b(.26,.008,.34,B.tray,C,.763+.005+F*.07,z,o),b(.26,.05,.008,B.tray,C,.763+.03+F*.07,z-.165,o),b(.21,.004+F*.006,.29,B.pap,C,.763+.012+F*.07,z,o,false);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([F,H])=>b(.01,.21,.01,B.tray,C+F*.12,.763+.105,z+H*.16,o,false))}{let[C,z]=T(-L/2+.22,-I/2+.16);for(let F=0;F<4;F++){let H=b(.05,.3,.26,B.bind[(F+Math.floor(S(1)*5))%5],C-.08+F*.055,.913,z,o);g&&(H.rotation.y=Math.PI/2)}}{let[C,z]=T(-L/2+.4,I/2-.22),F=b(.32,.012,.24,B.fold,C,.763+.007,z,o);F.rotation.y=S(2)-.5;let H=b(.3,.006,.22,B.pap,C+.02,.763+.016,z+.01,o,false);H.rotation.y=S(3)-.5}{let[C,z]=T(L/2-.25,I/2-.2);q(.04,.035,.1,B.mug,C,.763+.05,z,o,14);let[F,H]=T(L/2-.12,I/2-.32);q(.035,.035,.1,B.pen,F,.763+.05,H,o,12);for(let fe=0;fe<3;fe++)q(.004,.004,.14,B.bind[fe],F+(fe-1)*.012,.763+.12,H,o,5);let[$,J]=T(L/2-.42,I/2-.2);b(.08,.012,.14,c(2829617,.5),$,.763+.007,J,o)}},te=function(o,h,p,g,f=1,v=N.desk,S,T=true,L=["MES / ERP"]){let[I,C,z]=_e(o,h,p,g),F=S===void 0&&z>C,H=F?C:z;se(C,.035,z,v,0,.745,0,I,.012),se(C-.01,.012,z-.01,c(2829099,.6),0,.722,0,I,.005),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([$,J])=>se(.045,.72,.045,N.leg,$*(C/2-.05),.36,J*(z/2-.05),I,.01)),[-1,1].forEach($=>b(C-.1,.045,.045,N.leg,0,.12,$*(z/2-.05),I)),b(.045,.045,z-.1,N.leg,-(C/2-.05),.12,0,I),b(.045,.045,z-.1,N.leg,C/2-.05,.12,0,I);for(let $=0;$<f;$++){let J=new Pe;I.add(J);let fe=($-(f-1)/2)*(F?z/f:C/f);F?(J.position.z=fe,J.rotation.y=Math.PI/2):J.position.x=fe;let xe=-H/2+.06;b(.07,.05,.09,N.dark,0,.75,xe,J),q(.017,.017,.36,N.dark,0,.93,xe,J,10);let ze=b(.05,.03,.2,N.dark,.04,1.08,xe+.1,J);ze.rotation.y=.35,b(.05,.03,.16,N.dark,.02,1.06,xe+.24,J);let qe=xe+.33;b(.55,.34,.03,N.black,0,1.08,qe,J),b(.08,.08,.03,N.dark,0,1.08,qe-.025,J);let Lt=re(L[$%L.length]),Bt=new we(new vt(.52,.31),new _t({map:Lt,emissive:16777215,emissiveMap:Lt,emissiveIntensity:.5}));Bt.position.set(0,1.08,qe+.016),J.add(Bt),b(.42,.015,.14,N.dark,0,.765,qe+.3,J),T&&b(.06,.02,.1,c(2829617,.5),.3,.77,qe+.3,J)}return f&&T&&D(I,C,z,F,o+h),I},Ee=function(o,h,p,g,f,v,S,T){let L=new Pe;L.position.set(v,S,T),o.add(L);let I=.008;b(h,I,g,f,0,-p/2+I/2,0,L),b(h,p,I,f,0,0,-g/2+I/2,L),[-1,1].forEach(z=>{let F=b(I,p,g,f,z*(h/2-I/2),0,0,L)}),b(h,p*.45,I,f,0,-p/2+p*.225,g/2-I/2,L);let C=b(h,I,.04,f,0,-p/2+p*.45,g/2+.012,L);return C.rotation.x=-.5,L},ye=function(o,h,p,g,f,v,S,T){b(h,.008,g,f,v,S-p/2+.008/2,T,o),[-1,1].forEach(I=>{b(.008,p,g,f,v+I*(h/2-.008/2),S,T,o),b(h,p,.008,f,v,S,T+I*(g/2-.008/2),o)})},Be=function(o,h,p,g,f=.763){let v=new Pe;return v.position.set(h,f+.035,p),v.rotation.x=Math.PI/2,o.add(v),q(.1,.1,.012,c(1710878,.5),0,-.032,0,v,20),q(.1,.1,.012,c(1710878,.5),0,.032,0,v,20),q(.085,.085,.055,c(g,.4),0,0,0,v,20),v},Ve=function(o,h,p,g,f){let S=c(14212578,.25,.9),T=c(1710878,.5),L=c(13840175,.5);{let I=-g*(h/2-.2),C=-p/2+.2;for(let z=0;z<2;z++)b(.26,.008,.34,B.tray,I,.763+.005+z*.07,C,o),b(.26,.05,.008,B.tray,I,.763+.03+z*.07,C-.165,o),b(.21,.01,.29,B.pap,I,.763+.014+z*.07,C,o,false)}if(!f.noPlan){let I=new we(new vt(.42,.297),Ye);I.rotation.set(-Math.PI/2,0,g*.12),I.position.set(-g*(h/2-.42),.763+.003,.16),o.add(I)}{let I=g*(h/2-.18),C=.22,z=b(.2,.006,.025,S,I,.763+.004,C,o);z.rotation.y=.3;let F=new Pe;F.position.set(I-g*.02,.763+.012,C-.12),F.rotation.y=-.4,o.add(F),q(.012,.012,.09,L,0,0,0,F,8).rotation.z=Math.PI/2,q(.004,.004,.1,S,.09,0,0,F,6).rotation.z=Math.PI/2;let H=b(.22,.005,.02,S,I-g*.05,.763+.004,C+.1,o);H.rotation.y=-.15,b(.04,.012,.04,T,I-g*.11,.763+.007,C+.11,o)}(f.spools||[]).forEach((I,C)=>Be(o,-g*(h/2-.55)+C*g*0,-p/2+.25+C*0,I))},$e=function(o,h,p,g,f=1,v={}){let S=te(o,h,p,g,0,c(9409432,.6,.1)),T=l(p-o),L=l(g-h),I=c(13225168,.35,.6),C=-L/2+.04,z=c(2057158,.5),F=c(13840175,.5);[-1,1].forEach(qe=>b(.04,1.05,.04,I,qe*(T/2-.03),.76+.525,C,S)),[1,1.78].forEach(qe=>b(T-.04,.035,.035,I,0,qe,C,S)),b(T-.04,.035,.035,I,0,1,C+.26,S),[-1,1].forEach(qe=>b(.035,.035,.26,I,qe*(T/2-.03),1,C+.13,S)),[[z,-.08],[F,.2]].forEach(([qe,Lt],Bt)=>{let ft=-f*(T/2-.3)+f*Lt-f*.06;if(Ee(S,.22,.15,.24,qe,ft,1.06,C+.13),!Bt)for(let mt=0;mt<3;mt++){let Ot=new we(new vt(.2,.28),Te);Ot.position.set(ft+(mt-1)*.006,1.2-mt*.008,C+.06+mt*.05),Ot.rotation.set(-.32,(mt-1)*.04,0),S.add(Ot)}});let H=f*(T/2-.22);b(.08,.03,.1,N.dark,H,.78,C+.07,S),q(.018,.018,.42,N.dark,H,.99,C+.07,S,10);let $=b(.3,.035,.05,N.dark,H-f*.12,1.2,C+.15,S);$.rotation.y=f*.55;let J=b(.22,.035,.05,N.dark,H-f*.26,1.2,C+.3,S);J.rotation.y=-f*.4;let fe=new Pe;fe.position.set(H-f*.33,1.22,C+.38),S.add(fe),b(.55,.34,.03,N.black,0,0,0,fe),b(.06,.06,.04,N.dark,0,0,-.03,fe);let xe=re("MES CIMAG"),ze=new we(new vt(.52,.31),new _t({map:xe,emissive:16777215,emissiveMap:xe,emissiveIntensity:.5}));return ze.position.z=.016,fe.add(ze),b(.42,.015,.14,N.dark,0,.765,.1,S),Ae(S,0,L/2+.4,Math.min(T-.1,1.4),.7),v.noDeco||Ve(S,T,L,f,v),S},Me=function(o,h,p=0){let g=ne(o,h,p,false);for(let T=0;T<5;T++){let L=T*Math.PI*2/5,I=b(.3,.03,.045,rt.c,Math.cos(L)*.15,.07,-Math.sin(L)*.15,g);I.rotation.y=L,q(.022,.022,.03,rt.k,Math.cos(L)*.3,.025,-Math.sin(L)*.3,g,10)}q(.03,.03,.36,rt.k,0,.26,0,g,12);let f=new we(new si(.2,.01,6,28),rt.c);f.rotation.x=Math.PI/2,f.position.y=.24,g.add(f),[0,1,2].forEach(T=>{let L=b(.2,.012,.012,rt.c,0,.24,0,g);L.rotation.y=T*Math.PI/3});let v=se(.42,.035,.4,rt.g,0,.48,-.02,g,.015),S=new Pe;return S.position.set(0,.5,.19),S.rotation.x=.1,g.add(S),se(.4,.36,.035,rt.g,0,.27,0,S,.012),b(.06,.2,.03,rt.k,0,.04,-.005,S,false),b(.05,.025,.2,rt.k,0,-.06,-.1,S,false),g},lt=function(o,h,p=0,g=.54){let f=ne(o,h,p,false),v=c(1381912,.55,.1),S=c(14212578,.12,1),T=c(1776670,.7,0);for(let F=0;F<5;F++){let H=F*Math.PI*2/5,$=se(.3,.035,.05,v,Math.cos(H)*.15,.06,-Math.sin(H)*.15,f);$.rotation.y=H,$.rotation.z=0,q(.022,.022,.025,v,Math.cos(H)*.3,.013,-Math.sin(H)*.3,f,10)}q(.04,.045,.06,v,0,.07,0,f,14);let L=g-.32;q(.028,.028,L,v,0,.1+L/2,0,f,14),q(.014,.014,.22,S,0,g-.13,0,f,10);let I=new Pe;I.position.set(0,g,0),I.rotation.x=.22,f.add(I);let C=new we(new Zi(.19,.18,.06,24),T);C.scale.set(1.05,1,.9),C.castShadow=true,I.add(C);let z=new we(new Zi(.17,.17,.11,24,1,true,Math.PI*.62,Math.PI*.76),c(1776670,.7,0,{side:vn}));return z.position.set(0,.07,0),z.castShadow=true,I.add(z),se(.08,.02,.03,v,.12,-.05,0,I),f},ge=function(o,h,p,g,f){let v=ne(o,h,p,false),S=g===N.white,T=f==="Magasinier",L=S?c(16054007,.6):c(T?9344412:4091824,.75),I=S?c(2308445,.7):c(13119788,.65),C=c(2766160,.8),z=c(7031342,.7),F=c(2761760,.8),H=[c(15251606,.7),c(13011554,.7),c(9263675,.7)][(o+h)%3],$=[c(3811870,.85),c(1840916,.85),c(7031342,.85)][(o*3+h)%3],J=S?H:c(2964047,.7),fe=(ce,Ue,ke,st,gt,je,tt=v)=>{let at=new we(new $r(ce,Ue,6,14),ke);return at.position.set(st,gt,je),at.castShadow=true,tt.add(at),at},xe=(ce,Ue,ke,st,gt,je=v,tt=1,at=1,Tt=1)=>{let Cn=new we(new ps(ce,18,14),Ue);return Cn.position.set(ke,st,gt),Cn.scale.set(tt,at,Tt),Cn.castShadow=true,je.add(Cn),Cn};[-.085,.085].forEach(ce=>{se(.11,.075,.24,z,ce,.05,.035,v,.03),b(.115,.015,.25,F,ce,.008,.035,v),fe(.062,.6,C,ce,.44,0);let Ue=q(.064,.064,.025,Y.refl,ce,.2,0,v,14)}),fe(.165,.12,C,0,.86,0).scale.set(1,1,.7);let ze=new we(new Zi(.17,.2,.62,20),L);ze.position.y=1.08,ze.scale.z=.68,ze.castShadow=true,v.add(ze),xe(.17,L,0,1.36,0,v,1.05,.55,.7);let qe=xe(.175,I,0,1.38,0,v,1.06,.42,.72);b(.012,.5,.008,c(2237996,.5),0,1.12,.138,v,false),[1.24,1.12,1].forEach(ce=>q(.008,.008,.006,c(2237996,.5),.018,ce,.14,v,8).rotation.x=Math.PI/2);let Lt=b(.07,.035,.004,c(16777215,.4),-.08,1.3,.13,v,false);if(S||[-1,1].forEach(ce=>b(.09,.08,.008,L,ce*.09,1,.135,v,false)),!(S||T)){let ce=q(.19,.19,.05,c(4863012,.7),0,.82,0,v,20);ce.scale.z=.72,se(.09,.1,.05,c(9071172,.7),.14,.77,.08,v,.015)}let Bt=[];[-1,1].forEach(ce=>{let Ue=new Pe;Ue.position.set(ce*.21,1.36,0),Ue.rotation.set(-.12,0,ce*.08),v.add(Ue),xe(.06,I,0,0,0,Ue),fe(.052,.25,L,0,-.16,0,Ue);let ke=new Pe;ke.position.y=-.3,Ue.add(ke),fe(.047,.2,L,0,-.12,0,ke),xe(.05,J,0,-.27,0,ke,.9,1.15,.8),Bt.push(ke)}),q(.042,.048,.08,H,0,1.47,0,v,14);let ft=1.585;xe(.098,H,0,ft+.005,0,v,.9,1.06,.96),xe(.07,H,0,ft-.045,.025,v,1,.8,.95);let mt=c(16777215,.3),Ot=c(3877408,.3);[-1,1].forEach(ce=>{xe(.02,H,ce*.088,ft-.005,-.005,v,.5,1,.9),xe(.016,mt,ce*.032,ft+.008,.08,v,1,.75,.5),xe(.009,Ot,ce*.032,ft+.008,.087,v,1,1,.6);let Ue=b(.032,.007,.008,$,ce*.033,ft+.036,.087,v,false);Ue.rotation.z=-ce*.12}),xe(.014,H,0,ft-.012,.096,v,.9,1.1,1.25);let cn=new we(new si(.02,.0045,6,14,Math.PI),c(9059123,.6));cn.position.set(0,ft-.04,.087),cn.rotation.z=Math.PI,v.add(cn);let hn=Math.round(o*7+h*3)%4,Ft=new we(new ps(.104,24,16,0,Math.PI*2,0,Math.PI*.5),$);if(Ft.position.set(0,ft+.01,-.008),Ft.rotation.x=-.62,Ft.scale.set(.95,1,1),Ft.castShadow=true,v.add(Ft),xe(.094,$,0,ft-.01,-.045,v,.93,1,.8),hn===0){let ce=xe(.055,$,.02,ft+.085,.035,v,1.2,.4,.75);ce.rotation.z=-.3}else if(hn===1)fe(.028,.09,$,0,ft-.06,-.1).rotation.x=.4,xe(.022,c(13840175,.5),0,ft+.01,-.095);else if(hn===2)for(let ce=0;ce<9;ce++){let Ue=ce/9*Math.PI*2;xe(.04,$,Math.cos(Ue)*.07,ft+.05+Math.sin(ce)*.015,Math.sin(Ue)*.06-.01)}else xe(.04,$,0,ft+.05,-.09),xe(.05,$,0,ft+.075,0,v,1.1,.5,1.2);hn!==1&&(o+h)%5===0&&xe(.06,$,0,ft-.06,.05,v,1.05,.7,.7),!S&&!T&&b(.15,.035,.012,Y.glass,0,ft+.012,.098,v,false);let qt=Bt[0],me=Bt[1];if(qt.parent.rotation.x=-.55,me.parent.rotation.x=-.5,qt.rotation.x=-.9,me.rotation.x=-.9,S){let ce=se(.2,.14,.012,c(1710878,.4),0,-.27,.06,qt,.01);ce.rotation.x=1.2,Oe(.18,.12,pe(re("Qualité"),.6),0,-.262,.067,qt,0,-1.2+Math.PI/2*0)}else T?(se(.32,.2,.24,N.card,-.21+.21,1.05,.26,v,.01),qt.parent.rotation.x=-.75,me.parent.rotation.x=-.75,qt.rotation.x=-.6,me.rotation.x=-.6,b(.04,.1,.03,c(1710878,.5),0,-.3,.03,me)):(se(.17,.24,.012,c(7031342,.7),0,-.27,.05,qt,.008).rotation.x=1.1,b(.15,.2,.004,c(16448250,.8),0,-.262,.052,qt,false).rotation.x=1.1,q(.008,.008,.13,c(2057158,.5),0,-.3,.03,me,8));return f&&Ge(f,o,h,1.95),v},Rt=function(o,h,p,g,f,v,S,T){let L=v-f,I=(f+v)/2;se(h,g,.06,S,0,p+g/2,f,o,.02),[-1,1].forEach(C=>se(.08,g,L,S,C*(h/2-.04),p+g/2,I,o,.02)),se(h,.1,L,S,0,p+g-.05,I,o,.03),b(h,.08,.06,S,0,p+.04,v-.03,o)},Ce=function(o,h,p,g){q(.012,.012,.18,Le.dark,h,p+.09,g,o,8),[[3066993,.22],[16757504,.29],[15022389,.36]].forEach(([f,v],S)=>q(.045,.045,.065,new _t({color:f,emissive:f,emissiveIntensity:S===0?1.4:.15,roughness:.3}),h,p+v,g,o,16))},Ae=function(o,h,p,g,f,v=0){let S=new Pe;return S.position.set(h,0,p),S.rotation.y=v,o.add(S),b(g,.014,f,K,0,.007,0,S,false),[-1,1].forEach(T=>{b(g,.016,.035,Re,0,.008,T*(f/2-.017),S,false),b(.035,.016,f,Re,T*(g/2-.017),.008,0,S,false)}),S},et=function(o,h,p,g,f,v){let S=new Pe;S.position.set(h,p,g),S.rotation.y=f,o.add(S),se(.46,.62,.09,Le.dark,0,0,0,S,.02),Oe(.36,.27,pe(St(v)),0,.12,.046,S);for(let T=0;T<4;T++)for(let L=0;L<5;L++)b(.045,.03,.02,c(L===4?3832789:10133670,.5),-.13+L*.065,-.1-T*.045,.05,S,false);q(.03,.03,.03,Le.red,.17,-.25,.055,S,16).rotation.x=Math.PI/2,q(.025,.025,.03,Le.chrome,.17,-.15,.055,S,16).rotation.x=Math.PI/2,b(.06,.5,.06,Le.dark,0,-.55,-.02,S)},Je=function(o,h,p){let g=N.cnc;se(h,.86,p*.86,N.cncBase,0,.43,-p*.07,o,.04),b(h-.12,.08,p*.8,Le.dark,0,.04,-p*.05,o);let f=-p*.15+p*.35;se(h,.98,p*.7-.5,g,0,1.35,-p*.15-.25,o,.05),Rt(o,h,.86,.98,f-.48,f,g),b(h+.004,.02,p*.7+.004,Le.dark,0,1.85,-p*.15,o),b(h*.86,.78,.02,Le.inner,0,1.33,f-.42,o),b(h*.86,.02,.42,Le.inner,0,.96,f-.21,o);let v=q(.17,.17,.16,Le.chrome,-h*.3,1.32,f-.22,o,24);v.rotation.z=Math.PI/2;for(let I=0;I<3;I++){let C=b(.05,.06,.05,Le.dark,-h*.3+.09,1.32+Math.cos(I*2.09)*.1,f-.22+Math.sin(I*2.09)*.1,o)}let S=q(.045,.045,.32,c(12568012,.25,.9),-h*.3+.24,1.32,f-.22,o,16);S.rotation.z=Math.PI/2,b(.34,.42,.34,Le.dark,-h*.38-.03,1.32,f-.22,o);let T=q(.17,.17,.1,Le.inner,h*.02,1.5,f-.15,o,8);T.rotation.z=Math.PI/2,b(.08,.08,.2,Le.dark,h*.02,1.36,f-.15,o),b(.2,.18,.24,Le.inner,h*.28,1.22,f-.24,o);let L=q(.03,.02,.14,Le.chrome,h*.28-.16,1.29,f-.24,o,12);L.rotation.z=Math.PI/2,b(h*.8,.05,.03,Le.led,0,1.74,f-.05,o,false),b(h*.62,.74,.025,Le.glassD,-h*.1,1.33,f+.03,o,false),[[h*.21,0,.03,.8],[-h*.41,0,.03,.8],[-h*.1,.38,h*.62,.03],[-h*.1,-.38,h*.62,.03]].forEach(([I,C,z,F])=>b(z,F,.04,Le.dark,I,1.33+C,f+.035,o)),b(.04,.3,.05,Le.chrome,h*.18,1.33,f+.08,o),b(h*.66,.03,.04,Le.chrome,-h*.1,1.75,f+.02,o),b(h*.5,.18,.05,Le.dark,-h*.05,.6,p*.36+.005,o),b(.3,.02,.03,Le.chrome,-h*.05,.6,p*.36+.04,o),se(.5,.55,.45,g,h/2-.35,.28,-p/2+.15,o),b(.6,.8,.07,g,h/2-.33,1.47,f+.03,o),et(o,h/2-.33,1.5,f+.1,0,"TOUR CN · P0012"),Oe(.34,.22,pe(P(170,110,(I,C,z)=>{I.fillStyle="#d42a2a",I.fillRect(0,0,C,z),I.fillStyle="#fff",I.font="bold 26px sans-serif",I.fillText("ROSILIO",14,34),I.lineWidth=9,I.strokeStyle="#fff",I.beginPath(),I.moveTo(55,96),I.lineTo(55,50),I.lineTo(100,50),I.quadraticCurveTo(122,62,100,74),I.lineTo(70,74),I.lineTo(118,98),I.stroke()}),.15),h/2-.33,.98,f+.118,o),Oe(.36,.1,pe(P(192,56,(I,C,z)=>{I.fillStyle="#3f7db0",I.fillRect(0,0,C,z),I.fillStyle="#fff",I.font='italic 800 42px "Barlow Condensed",sans-serif',I.fillText("TCN-310",8,43)}),.1),-h*.2,.72,p*.36+.006,o),Ce(o,h/2-.15,1.84,-p*.35),Ae(o,0,p*.36+.27,Math.min(h*.8,1.8),.5)},Dt=function(o,h,p){let g=N.cu;se(h,.9,p*.9,g,0,.45,-p*.05,o,.04),b(h-.12,.08,p*.85,Le.dark,0,.04,-p*.03,o),se(h,1.12,p*.78-.56,g,0,1.46,-p*.11-.28,o,.05),Rt(o,h,.9,1.12,-p*.11+p*.39-.55,-p*.11+p*.39,g),b(h+.004,.02,p*.78+.004,Le.dark,0,2.01,-p*.11,o),se(.56,.4,.56,g,-.05,2.2,-p*.25,o,.04);let f=q(.12,.12,.22,Le.dark,-.05,2.5,-p*.25,o,20),v=-p*.11+p*.39;b(h*.86,.9,.02,Le.inner,0,1.45,v-.5,o),b(h*.86,.02,.5,Le.inner,0,.95,v-.25,o),b(h*.62,.07,.38,Le.chrome,0,1.02,v-.25,o),b(.24,.1,.14,Le.dark,0,1.11,v-.25,o),b(.12,.06,.1,c(11581632,.3,.9),0,1.19,v-.25,o),b(.24,.34,.26,Le.dark,0,1.67,v-.3,o),q(.06,.05,.14,Le.chrome,0,1.44,v-.27,o,16),q(.012,.008,.08,c(16766287,.3,.8),0,1.33,v-.27,o,8);let S=q(.24,.24,.08,Le.inner,-h*.33,1.62,v-.3,o,16);S.rotation.z=Math.PI/2,b(h*.8,.04,.03,Le.led,0,1.94,v-.05,o,false),b(h*.56,.78,.025,Le.glassD,-h*.06,1.47,v+.03,o,false),[[-h*.35,0,.06,.9],[h*.23,0,.06,.9],[-h*.06,.43,h*.6,.07],[-h*.06,-.43,h*.6,.07]].forEach(([T,L,I,C])=>b(I,C,.05,N.cuDoor,T,1.47+L,v+.035,o)),se(.2,1.1,.05,N.cuDoor,-h/2+.1,1.46,v+.03,o,.01),Oe(.9,.12,pe(P(512,64,(T,L,I)=>{T.fillStyle="#c8232b",T.fillRect(0,0,L,I),T.fillStyle="#fff",T.font='800 44px "Barlow Condensed",sans-serif',T.fillText("ROSILIO MACHINES",14,48)}),.15),-h/2+.1,1.46,v+.058,o,0,0).rotation.z=Math.PI/2,Oe(.3,.09,pe(P(192,56,(T,L,I)=>{T.fillStyle="#dedcd4",T.fillRect(0,0,L,I),T.fillStyle="#222",T.font='italic 800 44px "Barlow Condensed",sans-serif',T.fillText("C250",10,44)}),.1),-h*.25,.75,p*.4+.006,o),b(.04,.32,.05,Le.chrome,h*.2,1.47,v+.08,o),b(h*.5,.22,.05,Le.dark,-h*.08,.55,p*.4+.005,o),b(.3,.02,.03,Le.chrome,-h*.08,.55,p*.4+.04,o),et(o,h/2-.2,1.55,v+.12,-.4,"CU · OP20 FRAISAGE"),Ce(o,h/2-.15,2.02,-p*.4),Ae(o,0,p*.4+.27,Math.min(h*.85,1.8),.5)},tn=function(o,h,p){let g=ne(o,h,p,false);se(1.2,.8,.03,c(12172480,.4,.6),0,1.45,0,g,.01),Oe(1.16,.76,c(16514042,.3),0,1.45,.017,g,0),[["Réception J",2057158],["Inventaire",1223026],["Écarts stock",15026253]].forEach(([f,v],S)=>{b(.3,.04,.004,c(v,.5),-.38+S*.38,1.75,.02,g,false);for(let T=0;T<4;T++)b(.26-T%2*.06,.012,.003,c(10133670,.6),-.38+S*.38,1.65-T*.07,.02,g,false)}),b(.5,.02,.05,c(12172480,.4,.6),0,1.04,.03,g)},mn=function(o,h,p,g){let f=ne(o,h,p,false);b(.7,.42,.035,N.black,0,1.6,0,f),b(.1,.1,.03,N.dark,0,1.6,-.03,f),Oe(.66,.38,pe(re(g),.7),0,1.6,.019,f,0)},gn=function(o,h){let v=new Pe;v.position.y=h,o.add(v),b(.415,.09,.444,bt.black,0,.045,0,v),b(.415,.03,.444,bt.black,0,.555-.015,0,v),b(.415,.555,.015,bt.black,0,.555/2,-.444/2+.008,v),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([T,L])=>b(.028,.555,.028,bt.black,T*(.415/2-.014),.555/2,L*(.444/2-.014),v)),[-1,1].forEach(T=>b(.006,.555-.12,.444-.05,bt.glass,T*(.415/2-.003),.555/2+.03,0,v,false)),b(.415-.05,.555-.12,.006,bt.glass,0,.555/2+.03,.444/2-.003,v,false),b(.415-.05,.006,.444-.05,bt.glass,0,.555-.002,0,v,false),b(.02,.14,.025,bt.orange,.415/2-.04,.555*.55,.444/2+.012,v),[.15,.42].forEach(T=>b(.03,.04,.02,bt.orange,-.415/2+.02,T,.444/2+.008,v)),b(.26,.012,.24,bt.sheet,0,.17,0,v),b(.07,.05,.05,c(8030873,.5),.02,.2,.03,v),b(.06,.04,.05,c(3832789,.5),-.06,.195,-.04,v),b(.415-.06,.02,.02,Le.chrome,0,.44,0,v),b(.02,.02,.444-.08,Le.chrome,-.04,.44,0,v),b(.075,.09,.075,bt.orange,-.04,.4,.02,v),b(.05,.05,.006,bt.black,-.04,.405,.06,v),Oe(.09,.045,bt.lcd,-.415/2+.09,.045,.444/2+.001,v),q(.015,.015,.02,bt.orange,-.415/2+.17,.045,.444/2+.008,v,16).rotation.x=Math.PI/2;let S=q(.1,.1,.065,c(3046706,.6),.415/2+.06,.36,0,v,24);S.rotation.z=Math.PI/2,q(.035,.035,.07,bt.black,.415/2+.06,.36,0,v,12).rotation.z=Math.PI/2,b(.02,.08,.03,bt.black,.415/2+.02,.3,0,v)},kn=function(o,h,p,g){let f=N.stockeur,v=c(3882821,.5,.3),S=c(3114664,.45,.2);[-1,1].forEach(J=>b(.12,g-.1,p+.02,S,J*(h/2-.05),g/2,0,o)),b(h,.12,p,v,0,.06,0,o),se(h,g-.24,p,f,0,.12+(g-.24)/2,0,o,.03),b(h+.01,.12,p+.01,v,0,g-.06,0,o);for(let J=1;J<4;J++)b(.01,g-1.9,.005,v,-h/2+J*h/4,1.75+(g-1.9)/2-.1,p/2+.003,o,false);let T=1,L=h*.76,I=.5;b(L,I,.06,c(1382170,.8),0,T+I/2,p/2-.02,o),[-1,1].forEach(J=>b(.05,I+.12,.09,v,J*(L/2+.03),T+I/2,p/2,o)),b(L+.12,.06,.09,v,0,T+I+.06,p/2,o),b(L+.2,.045,.3,v,0,T-.02,p/2+.13,o),b(L*.95,.04,.55,c(11055288,.35,.8),0,T+.03,p/2+.05,o);let C=[2908074,2908074,9080985,14240299,2908074,9080985];for(let J=0;J<6;J++)ye(o,L*.95/6-.03,.14,.24,c(C[J],.6),-L*.95/2+(J+.5)*L*.95/6,T+.12,p/2+.12),ye(o,L*.95/6-.03,.1,.18,c(C[(J+2)%6],.6),-L*.95/2+(J+.5)*L*.95/6,T+.1,p/2-.12);b(L,.02,.02,Le.led,0,T+I-.02,p/2+.015,o,false);let z=new Pe;z.position.set(L/2+.3,1.42,p/2+.06),z.rotation.x=-.25,o.add(z),se(.34,.26,.05,v,0,0,0,z,.015),Oe(.29,.2,pe(P(192,128,(J,fe,xe)=>{J.fillStyle="#f4f6f8",J.fillRect(0,0,fe,xe),J.fillStyle="#2c5faa",J.fillRect(0,0,fe,22),J.fillStyle="#fff",J.font="bold 13px sans-serif",J.fillText("Prélèvement",8,15),J.fillStyle="#222",J.font="bold 26px sans-serif",J.fillText("Plateau 14",8,58),J.font="14px sans-serif",J.fillText("Réf. QL-2207 · Qté 12",8,84),J.fillStyle="#2e7d32",J.fillRect(8,96,80,24),J.fillStyle="#fff",J.fillText("Valider",20,113)}),.7),0,0,.026,z),q(.03,.03,.03,Le.red,-L/2-.3,1.42,p/2+.02,o,16).rotation.x=Math.PI/2,b(.1,.1,.02,c(16763904,.5),-L/2-.3,1.42,p/2+.005,o);let F=Math.min(1.7,h*.84),H=F*.5,$=g-.2-H/2-.08;b(F+.06,H+.06,.05,c(1118740,.5,.2),0,$,p/2+.02,o),Oe(F,H,pe(Ut(),.75),0,$,p/2+.046,o)},dr=function(o,h,p){let g=ne(o,h,p);g.scale.setScalar(.75),se(.62,.85,.46,c(1579291,.5,.3),0,.52,0,g,.03);for(let f=0;f<6;f++)b(.04,.1,.4,c(15887133,.45,.2),.315,.2+f*.12,0,g);b(.66,.04,.5,c(273,.7),0,.96,0,g),b(.03,.03,.5,c(15887133,.4),.34,.9,0,g),Oe(.3,.2,pe(P(192,128,(f,v,S)=>{f.fillStyle="#18191b",f.fillRect(0,0,v,S),f.fillStyle="#fff",f.textAlign="center",f.font='800 54px "Barlow Condensed",sans-serif',f.fillText("GISS",96,56),f.font='600 30px "Barlow Condensed",sans-serif',f.fillText("OUTILLAGE",96,100)}),.1),0,.6,-.231,g,Math.PI),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([f,v])=>q(.035,.035,.03,N.black,f*.26,.05,v*.18,g,10).rotation.x=Math.PI/2)},ho=function(o,h,p,g,f,v){let S=new Pe;S.position.set(h,p,g),S.rotation.y=f,o.add(S);let T=c(12830925,.3,.8),L=c(9080982,.25,.9),I=c(2829875,.4,.6),C=c(12093242,.35,.8);se(.32,.018,.16,T,0,.009,0,S,.004);for(let z of[-1,1])for(let F of[-1,1])q(.007,.007,.006,I,z*.14,.021,F*.06,S,10);if([-.09,.06].forEach(z=>{se(.04,.07,.09,T,z,.053,0,S,.006);let F=q(.026,.026,.044,L,z,.075,0,S,24);F.rotation.z=Math.PI/2,q(.009,.009,.046,I,z,.075,0,S,12).rotation.z=Math.PI/2,[-1,1].forEach(H=>q(.006,.006,.01,I,z,.093,H*.03,S,10))}),v){let z=q(.009,.009,.3,L,0,.075,0,S,14);z.rotation.z=Math.PI/2;let F=q(.045,.045,.018,C,.13,.075,0,S,28);F.rotation.z=Math.PI/2;for(let H=0;H<20;H++){let $=H/20*Math.PI*2;b(.018,.008,.008,C,.13,.075+Math.cos($)*.048,Math.sin($)*.048,S,false).rotation.x=$}q(.014,.014,.02,I,-.155,.075,0,S,6).rotation.z=Math.PI/2}return S},ys=function(o){return P(840,594,(h,p,g)=>{h.fillStyle="#fbfbf7",h.fillRect(0,0,p,g),h.strokeStyle="#1d2433",h.lineWidth=3,h.strokeRect(14,14,p-28,g-28),h.lineWidth=2.2;let f=(T,L,I,C)=>h.strokeRect(T,L,I,C),v=(T,L,I)=>{h.beginPath(),h.arc(T,L,I,0,7),h.stroke()};f(70,90,260,150),v(130,165,26),v(270,165,26),h.setLineDash([10,5,2,5]),h.strokeStyle="#c0392b",h.lineWidth=1.2,h.beginPath(),h.moveTo(60,165),h.lineTo(340,165),h.moveTo(130,80),h.lineTo(130,250),h.moveTo(270,80),h.lineTo(270,250),h.stroke(),h.setLineDash([]),h.strokeStyle="#1d2433",h.lineWidth=2.2,f(70,300,260,90),[[130,345],[270,345]].forEach(([T,L])=>{h.setLineDash([6,4]),h.beginPath(),h.moveTo(T-26,300),h.lineTo(T-26,390),h.moveTo(T+26,300),h.lineTo(T+26,390),h.stroke(),h.setLineDash([])}),f(400,90,90,150),v(445,120,8),v(445,210,8),h.beginPath(),h.moveTo(560,250),h.lineTo(700,200),h.lineTo(780,240),h.lineTo(640,290),h.closePath(),h.stroke(),h.beginPath(),h.moveTo(560,250),h.lineTo(560,320),h.lineTo(640,360),h.lineTo(780,310),h.lineTo(780,240),h.moveTo(640,290),h.lineTo(640,360),h.stroke(),h.beginPath(),h.ellipse(640,245,20,10,-.3,0,7),h.stroke(),h.beginPath(),h.ellipse(710,222,20,10,-.3,0,7),h.stroke(),h.fillStyle="#1d2433",h.font="16px Arial",h.lineWidth=1;let S=(T,L,I,C,z,F,H)=>{h.beginPath(),h.moveTo(T,L),h.lineTo(I,C),h.stroke(),h.fillText(z,F,H)};S(70,62,330,62,"120 ±0,1",170,56),S(42,90,42,240,"70",14,170),S(130,270,270,270,"65 H7",178,265),h.fillText("Ø24 H7",150,128),h.fillText("2× Ø8",455,112),h.fillText("Ra 1,6",250,290),h.lineWidth=2,f(p-330,g-150,316,136),[g-116,g-82,g-48].forEach(T=>{h.beginPath(),h.moveTo(p-330,T),h.lineTo(p-14,T),h.stroke()}),h.beginPath(),h.moveTo(p-180,g-116),h.lineTo(p-180,g-14),h.stroke(),h.font="bold 20px Arial",h.fillText(o?"SUPPORT DE PALIER":"ARBRE + PIGNON",p-320,g-124),h.font="15px Arial",h.fillText("IUT Évry · QLIO",p-320,g-92),h.fillText("Éch. 1:2",p-172,g-92),h.fillText("Mat. : AW 2017",p-320,g-58),h.fillText("Plan n° ASS"+(o+1)+"-0"+(3+o),p-172,g-58),h.fillText("Dessiné : BUT 1",p-320,g-24),h.fillText("Format A3",p-172,g-24)})},uo=function(o){return P(420,594,(h,p,g)=>{h.fillStyle="#fdfdfb",h.fillRect(0,0,p,g),h.fillStyle="#1f63c6",h.fillRect(0,0,p,64),h.fillStyle="#ffcc00",h.fillRect(0,64,p,6),h.fillStyle="#fff",h.font="bold 26px Arial",h.fillText("GAMME D'ASSEMBLAGE",16,30),h.font="15px Arial",h.fillText("Poste ASS"+(o+1)+" · "+(o?"Support de palier":"Arbre + pignon")+" · Ind. B",16,54);let f=o?[["10","Poser la platine sur le gabarit","Gabarit G2","1,0"],["20","Monter les 2 paliers","Clé 6 pans 5","1,5"],["30","Serrer à 8 N·m","Clé dynamo.","0,8"],["40","Insérer l’arbre graissé","Graisse","0,7"],["50","Contrôle jeu axial","Comparateur","1,2"],["60","Déclarer dans le MES","Douchette","0,3"]]:[["10","Contrôler les composants","Bon de kit","0,5"],["20","Emmancher le roulement","Presse 1 t","1,2"],["30","Monter le pignon + clavette","Maillet","0,9"],["40","Poser le circlip","Pince circlip","0,6"],["50","Vérifier la rotation","Visuel","0,4"],["60","Déclarer dans le MES","Douchette","0,3"]],v=88;h.fillStyle="#e8eef8",h.fillRect(10,v,p-20,30),h.fillStyle="#14213d",h.font="bold 14px Arial",h.fillText("Op.",16,v+20),h.fillText("Description",60,v+20),h.fillText("Outillage",246,v+20),h.fillText("min",372,v+20),f.forEach((T,L)=>{let I=v+30+L*66;h.strokeStyle="#c9d1dd",h.lineWidth=1,h.strokeRect(10,I,p-20,66),h.fillStyle="#1f63c6",h.font="bold 18px Arial",h.fillText(T[0],16,I+38),h.fillStyle="#14213d",h.font="14px Arial";let C=T[1].split(" "),z="",F=I+26;C.forEach(H=>{h.measureText(z+H).width>170&&(h.fillText(z,60,F),z="",F+=18),z+=H+" "}),h.fillText(z,60,F),h.fillStyle="#5b6472",h.fillText(T[2],246,I+38),h.fillStyle="#14213d",h.fillText(T[3],372,I+38),h.strokeStyle="#9aa3ad",h.strokeRect(232,I+48,12,12)});let S=v+30+6*66+14;h.fillStyle="#fdecea",h.fillRect(10,S,p-20,54),h.fillStyle="#c0392b",h.font="bold 15px Arial",h.fillText("⚠ Point clé qualité",18,S+22),h.fillStyle="#14213d",h.font="13px Arial",h.fillText(o?"Couple de serrage tracé au feutre":"Roulement en butée, sans jeu",18,S+42)})},vs=function(o,h,p,g){let f=c(9080982,.25,.9),v=c(2829875,.4,.6),S=c(12093242,.35,.8),T=q(.009,.009,.3,f,h,p+.009,g,o,14);T.rotation.z=Math.PI/2,q(.045,.045,.018,S,h+.22,p+.009,g+.06,o,28);for(let I=0;I<4;I++)q(.01,.01,.008,v,h-.15+I*.03,p+.004,g+.08,o,6),q(.004,.004,.03,f,h-.15+I*.03,p+.004,g+.12,o,8).rotation.z=Math.PI/2;let L=new we(new si(.024,.006,8,20),f);L.rotation.x=Math.PI/2,L.position.set(h+.1,p+.006,g-.06),o.add(L)},mr=function(o,h,p,g,f=0){let v=new Pe;v.position.set(h,p,g),v.rotation.y=f,o.add(v);let S=.8,T=1.2;return[-.35,-.175,0,.175,.35].forEach((L,I)=>b(I%4?.1:.145,.022,T,pr,L*S/.8,.133,0,v)),[-1,0,1].forEach(L=>b(S,.022,.145,ka,0,.111,L*(T/2-.0725),v)),[-1,0,1].forEach(L=>[-1,0,1].forEach(I=>b(L?.1:.145,.078,.145,fo,L*(S/2-.05-0),.061,I*(T/2-.0725),v))),[-1,0,1].forEach(L=>b(L?.1:.145,.022,T,pr,L*(S/2-.05),.011,0,v)),v},Ha=function(o,h,p,g,f){if(mr(o,h,p,g),f<.15)return;let v=.35+f*.7;b(.76,v,1.12,f>.6?N.card:c(12884579,.9),h,p+.144+v/2,g,o),f>.45&&b(.78,v+.02,1.14,N.film,h,p+.145+v/2,g,o,false)},O=function(o,h,p,g){let[f,v,S]=_e(o,h,p,g),T=3,L=v/T,I=[0,1.25,2.5];for(let C=0;C<=T;C++)[-1,1].forEach(z=>b(.08,3.2,.08,N.rack,-v/2+C*L,1.6,z*(S/2-.04),f));for(let C=0;C<=T;C++)for(let z=0;z<4;z++){let F=b(.03,.03,S,N.rack,-v/2+C*L,.5+z*.8,0,f)}I.slice(1).forEach(C=>[-1,1].forEach(z=>b(v,.12,.06,N.orange,0,C-.06,z*(S/2-.04),f))),I.forEach((C,z)=>{for(let F=0;F<T;F++)Ha(f,-v/2+(F+.5)*L,C,0,(F*7+z*3+o+h)%10/10)})},ae=function(o,h,p,g,f){let S=p-g/2+.05;b(.07,.05,.09,N.dark,h,.763-.01,S,o),q(.017,.017,.36,N.dark,h,.763+.17,S,o,10);let T=b(.05,.03,.18,N.dark,h+.03,.763+.32,S+.09,o);T.rotation.y=.35;let L=S+.24;b(.5,.31,.03,N.black,h,.763+.32,L,o);let I=re(f),C=new we(new vt(.47,.28),new _t({map:I,emissive:16777215,emissiveMap:I,emissiveIntensity:.5}));C.position.set(h,.763+.32,L+.016),o.add(C),b(.38,.015,.12,N.dark,h,.763+.008,L+.2,o),b(.06,.02,.09,c(2829617,.5),h+.24,.763+.01,L+.2,o)},he=function(o,h,p,g,f=.763){let v=new Pe;v.position.set(h,f,p),v.rotation.y=g,o.add(v);let S=c(2063336,.35,.1),T=c(13225168,.25,.8),L=c(1710878,.5,.2);b(.24,.01,.24,L,0,.005,0,v),se(.2,.12,.2,S,0,.07,0,v,.03),Oe(.14,.03,pe(P(128,28,(H,$,J)=>{H.fillStyle="#1f7be8",H.fillRect(0,0,$,J),H.fillStyle="#fff",H.font="bold 20px sans-serif",H.fillText("NIRYO",22,21)}),.2),0,.07,.101,v,0),q(.07,.08,.1,S,0,.18,0,v,20);let I=new Pe;I.position.y=.25,I.rotation.y=.4,v.add(I);let C=new Pe;C.position.set(0,.03,0),C.rotation.z=-.35,I.add(C),q(.055,.055,.09,S,0,0,0,C,16).rotation.x=Math.PI/2,q(.022,.022,.21,T,0,.12,0,C,12);let z=new Pe;z.position.set(0,.23,0),z.rotation.z=1.55,C.add(z),q(.045,.045,.08,S,0,0,0,z,16).rotation.x=Math.PI/2,se(.06,.08,.06,S,0,.06,0,z,.015),q(.018,.018,.16,T,0,.17,0,z,12);let F=new Pe;return F.position.set(0,.26,0),F.rotation.z=.5,z.add(F),se(.05,.06,.05,S,0,0,0,F,.01),b(.05,.04,.04,L,0,.05,0,F),[-1,1].forEach(H=>b(.012,.04,.035,L,H*.02,.09,0,F)),v},oe=function(o,h,p){let g=c(12172738,.35,.7),f=c(1842464,.7,.1),v=.62,S=.5,T=.82,L=.035;b(v,.03,S,f,h,T-.015,p,o),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([I,C])=>{b(L,T-.1,L,g,h+I*(v/2-L/2),(T-.1)/2+.08,p+C*(S/2-L/2),o),q(.03,.03,.025,N.dark,h+I*(v/2-.04),.03,p+C*(S/2-.04),o,12).rotation.x=Math.PI/2,b(.05,.02,.05,g,h+I*(v/2-.04),.065,p+C*(S/2-.04),o)}),[.12,.45].forEach(I=>{[-1,1].forEach(C=>b(v,L,L,g,h,I,p+C*(S/2-L/2),o)),[-1,1].forEach(C=>b(L,L,S,g,h+C*(v/2-L/2),I,p,o))}),b(v-.07,.015,S-.07,g,h,.45,p,o)},He=function(o,h,p,g,f){let v=new Pe;v.position.set(h,.763,p),v.rotation.y=g,o.add(v);let S=c(2829617,.4,.5);b(.33,.016,.23,S,0,.008,0,v),b(.27,.002,.1,c(1710878,.6),0,.017,-.03,v,false);let T=new Pe;T.position.set(0,.016,-.115),T.rotation.x=-.28,v.add(T),b(.33,.22,.01,S,0,.11,0,T),Oe(.3,.19,pe(re(f),.7),0,.11,.006,T,0),b(.06,.004,.08,c(2829617,.5),.24,.004,.02,v)},Ze=function(o,h,p=0){let g=ne(o,h,p,false),f=c(1447705,.55,.1),v=c(10473743,.85,0);for(let T=0;T<5;T++){let L=T*Math.PI*2/5+.3,I=se(.3,.035,.05,f,Math.cos(L)*.15,.07,-Math.sin(L)*.15,g);I.rotation.y=L;let C=q(.025,.025,.03,f,Math.cos(L)*.3,.025,-Math.sin(L)*.3,g,10);C.rotation.x=Math.PI/2}q(.03,.035,.32,f,0,.24,0,g,12),se(.22,.04,.2,f,0,.41,0,g),se(.48,.09,.46,v,0,.47,0,g,.035);let S=new Pe;S.position.set(0,.56,.21),S.rotation.x=-.12,g.add(S),se(.44,.58,.07,v,0,.32,0,S,.04),se(.06,.25,.04,f,0,.05,.03,S),[-1,1].forEach(T=>{let L=new we(new si(.12,.016,8,20,Math.PI*1.25),f);L.rotation.set(0,Math.PI/2,0),L.position.set(T*.27,.6,0),L.rotation.z=0,L.castShadow=true,g.add(L),se(.03,.14,.03,f,T*.27,.51,.06,g)})},ct=function(o,h,p,g="Cours"){let f=ne(o,h,p),v=c(13225168,.35,.6),S=c(7040626,.45,.4),T=c(1710878,.6);[-1,1].forEach(F=>{let H=F*.75;b(.07,1.5,.045,v,H,.85,-.06,f),b(.07,.05,.6,v,H,.1,-.06,f),[-1,1].forEach($=>{q(.04,.04,.03,T,H,.04,-.06+$*.28,f,12).rotation.z=Math.PI/2,b(.03,.04,.03,v,H,.08,-.06+$*.28,f)})}),b(1.5,.09,.035,v,0,.95,-.06,f),b(1.98,1.18,.08,S,0,1.72,0,f);let L=re(g,"#123"),I=new we(new vt(1.86,1.06),new _t({map:L,roughness:.2,emissive:16777215,emissiveMap:L,emissiveIntensity:.7}));I.position.set(0,1.72,.041),f.add(I),b(.5,.025,.06,T,0,1.115,.06,f),b(.5,.02,.36,S,1.05,1.05,.08,f),b(.04,.12,.04,v,.82,1,0,f);let C=new Pe;C.position.set(1.05,1.065,.1),f.add(C),b(.34,.015,.24,c(2763824,.4,.5),0,0,0,C);let z=b(.34,.22,.01,c(2763824,.4,.5),0,.11,-.12,C);return z.rotation.x=-.2,Oe(.31,.19,pe(re("Cours")),0,.115,-.105,C,0),f},pt=function(o,h,p,g,f,v,S){let T=ne(o,h,p),L=(z,F)=>P(2048,1024,(H,$,J)=>{H.scale(2,2),$/=2,J/=2,H.fillStyle="#fbfbfa",H.fillRect(0,0,$,J);let fe=F==="5S"?"#f26b1d":"#1f63c6";H.fillStyle=fe,H.fillRect(0,0,$,72),H.fillStyle="#fff",H.font='bold 46px "Barlow Condensed",sans-serif',H.fillText(z.toUpperCase(),24,52),H.font="20px sans-serif",H.fillText("BUT QLIO · IUT d’Évry",$-250,46),(Et[F]||(()=>{}))(H,$,J)}),I=L(g,f),C=S?L(v,S):null;return[-1,1].forEach(z=>{b(.04,1.9,.04,N.leg,z*.92,.95,0,T),b(.5,.03,.04,N.leg,z*.92,.03,0,T).rotation.y=Math.PI/2,[-1,1].forEach(F=>q(.03,.03,.03,N.dark,z*.92,.03,F*.23,T,10))}),se(1.84,1.04,.03,c(12172480,.4,.6),0,1.38,0,T,.01),b(.7,.025,.06,c(12172480,.4,.6),0,.85,.03,T),[2057158,15026253,1710878].forEach((z,F)=>q(.008,.008,.12,c(z,.5),-.1+F*.05,.875,.03,T,6).rotation.z=Math.PI/2),[1,-1].forEach(z=>{let F=new we(new vt(1.8,.9),z>0?new _t({map:I,roughness:.3}):C?new _t({map:C,roughness:.3}):Q);F.position.set(0,1.38,z*.017),z<0&&(F.rotation.y=Math.PI),T.add(F)}),T},Xt=function(o,h,p,g,f,v=4,S=28,T=56){let L=[],I=[];for(let J=0;J<=S;J++){let fe=J/S,xe=p+(g-p)*fe,[ze,qe]=f(fe);for(let Lt=0;Lt<T;Lt++){let Bt=Lt/T*Math.PI*2,ft=Math.cos(Bt),mt=Math.sin(Bt);L.push(o*ze*Math.sign(ft)*Math.pow(Math.abs(ft),2/v),xe,h*qe*Math.sign(mt)*Math.pow(Math.abs(mt),2/v))}}for(let J=0;J<S;J++)for(let fe=0;fe<T;fe++){let xe=J*T+fe,ze=J*T+(fe+1)%T,qe=xe+T,Lt=ze+T;I.push(xe,qe,ze,ze,qe,Lt)}let C=L.length/3,[z,F]=f(1);L.push(0,g+.012,0);for(let J=0;J<T;J++)I.push(C,S*T+(J+1)%T,S*T+J);let H=new en;H.setAttribute("position",new It(L,3));let $=new Float32Array(L.length/3*2);return H.setAttribute("uv",new fn($,2)),H.setIndex(I),H.computeVertexNormals(),H},oi=function(o,h){let p=new Pe;j.add(p);let g=.7,f=.5,v=c(15987954,.28,.05),S=c(12830667,.35,.5),T=c(1316120,.35,.2);se(g,.12,f,v,0,.075,0,p,.04),b(g-.03,.035,f-.03,T,0,.155,0,p),se(g-.02,.2,f-.01,v,0,.27,0,p,.05),[-1,1].forEach(F=>{se(g*.42,.24,.02,S,-g*.12,.22,F*(f/2+.002),p,.03);let H=new we(new si(.075,.012,10,36),Ms);H.position.set(-g*.12,.22,F*(f/2+.014)),p.add(H),q(.07,.07,.008,c(15330542,.3,.2),-g*.12,.22,F*(f/2+.012),p,30).rotation.x=Math.PI/2}),[-1,1].forEach(F=>b(.03,.02,.05,T,g/2+.002,.09,F*.12,p,false));let L=new _t({map:P(512,112,(F,H,$)=>{F.clearRect(0,0,H,$),F.fillStyle="#2b2d31",F.font='bold 92px "Barlow Condensed",Arial,sans-serif',F.textAlign="center",F.fillText("OMRON",H/2,92)}),transparent:true,roughness:.4});[[g/2+.012,.29,0,Math.PI/2,.26],[-g/2-.012,.29,0,-Math.PI/2,.22]].forEach(([F,H,$,J,fe])=>{let xe=new we(new vt(fe,fe*.22),L);xe.position.set(F,H,$),xe.rotation.y=J,p.add(xe)});{let F=new we(new vt(.26,.057),L);F.position.set(g*.47*.99+.006,.47,0),F.rotation.y=Math.PI/2,p.add(F)}[-1,1].forEach(F=>{let H=new we(new vt(.28,.062),L);H.position.set(g*.18,.27,F*(f/2-.003+.0105)),H.rotation.y=F>0?0:Math.PI,p.add(H)});let I=F=>{let H=1-.17*Math.exp(-Math.pow((F-.42)/.22,2)),$=F>.9?1-.06*Math.pow((F-.9)/.1,2):1;return[H*$*(F<.06?.97+F*.5:1),H*$]},C=new we(Xt(g*.47,f*.47,.37,1.06,I),v);C.castShadow=true,p.add(C);let z=new Pe;z.position.set(g*.47+.008,.905,0),z.rotation.z=.08,p.add(z),se(.022,.3,.3,T,0,0,0,z,.008),[-1,0,1].forEach(F=>q(.007,.007,.004,c(7041400,.4),.012,-.092,F*.035,z,10).rotation.z=Math.PI/2),se(.13,.012,.3,T,g*.47-.05,1.058,0,p,.005),b(.04,.004,.1,c(15921904,.6),g*.47-.05,1.068,-.08,p,false),Oe(.23,.15,pe(P(230,150,(F,H,$)=>{F.fillStyle="#e9f1f6",F.fillRect(0,0,H,$),F.fillStyle="#1f63c6",F.fillRect(0,0,H,22),F.fillStyle="#fff",F.font="bold 14px sans-serif",F.fillText("OMRON · Mission",8,16),F.fillStyle="#1a1a19",F.font="14px sans-serif",F.fillText("P12 → Magasin A3",10,52),[["#2e7d32",70],["#1f63c6",100],["#5b6578",130]].forEach(([J,fe],xe)=>{F.fillStyle=J,F.beginPath(),F.arc(H-40,fe-12,11,0,7),F.fill()}),F.fillStyle="#4cd964",F.fillRect(10,70,110,10),F.fillStyle="#c8ccd0",F.fillRect(10,90,150,6),F.fillRect(10,104,120,6)}),.55),.012,.015,0,z,Math.PI/2);{let F=c(9409947,.55),H=.4,$=.36,J=.13,fe=1.045,xe=.01,ze=-.1;b(H,xe,$,F,ze,fe+xe/2,0,p),[-1,1].forEach(qe=>{b(xe,J,$,F,ze+qe*(H/2-xe/2),fe+J/2,0,p),b(H,J,xe,F,ze,fe+J/2,qe*($/2-xe/2),p);for(let Lt=0;Lt<3;Lt++)b(.008,J*.8,.012,F,ze-.12+Lt*.12,fe+J*.45,qe*($/2+.004),p,false)}),[-1,1].forEach(qe=>b(H+.012,.012,.018,F,ze,fe+J,qe*($/2+.003),p)),b(xe*.8,J*.7,$-.02,F,ze,fe+J*.35,0,p,false)}return q(.028,.032,.03,c(13840175,.4),-g*.38,1.08,f*.3,p,18),q(.035,.035,.012,c(16763904,.5),-g*.38,1.065,f*.3,p,18),[-1,1].forEach(F=>{let H=q(.04,.045,.05,T,.03,.93,F*(f*.47+.015),p,18);H.rotation.x=Math.PI/2}),p.position.set(s(h),0,r(o)),ut.push({g:p,z:r(o),a:s(600),b:s(1020),t:Math.random(),ry:0}),p},bs=function(o){Ki=o,Rn=[0];for(let h=1;h<o.length;h++)Rn.push(Rn[h-1]+o[h].distanceTo(o[h-1]));bi=Rn[Rn.length-1]},Pn=function(o){o=(o%bi+bi)%bi;let h=1;for(;Rn[h]<o;)h++;let p=Ki[h-1],g=Ki[h],f=(o-Rn[h-1])/(Rn[h]-Rn[h-1]);return{x:p.x+(g.x-p.x)*f,z:p.y+(g.y-p.y)*f,h:Math.atan2(-(g.y-p.y),g.x-p.x)}},Ni=function(o,h,p,g=.03){let f=new zn({color:h});for(let v=0;v<o.length-1;v++){let S=new G(s(o[v][0]),g,r(o[v][1])),T=new G(s(o[v+1][0]),g,r(o[v+1][1])),L=S.distanceTo(T),I=T.clone().sub(S).normalize(),C=Math.atan2(I.x,I.z),z=p?.5:L,F=p?.3:L;for(let H=0;H<L-.01;H+=z){let $=Math.min(F,L-H),J=new we(new vt(.12,$),f);J.rotation.set(-Math.PI/2,0,C),J.position.copy(S).addScaledVector(I,H+$/2),ai.add(J)}if(v===o.length-2){let H=new we(new Ma(.2,.45,3),f);H.rotation.set(Math.PI/2,0,0);let $=new Pe;$.add(H),$.position.copy(T),$.rotation.y=C,$.position.y=g,ai.add($),H.rotation.x=Math.PI/2}}},Xc=function(){let o=innerWidth/innerHeight,h=Math.max(Ne+2,(be+2)/o)/2;Object.assign(Si,{left:-h*o,right:h*o,top:h,bottom:-h}),Si.updateProjectionMatrix()},Ef=function(o,h,p,g,f){let v=s((h+g)/2),S=r((p+f)/2),T=l(g-h),L=l(f-p),I=v-le,C=S-de,z=Math.hypot(I,C);z<1?(I=0,C=1):(I/=z,C/=z);let F={ACE:[.25,.97],Entrepôt:[0,-1],Prison:[0,-1,1.3,10],"Contrôle (CTRL)":[0,-1,1,7],Magasin:[-.45,-.89,.95,7.5],"Préparation des bruts":[-.55,-.83,.95,7.5],"Impression 3D":[-.8,-.6,.95,7]}[o];F&&(I=F[0],C=F[1]);let H=Math.max(1,innerWidth/innerHeight),$=Math.max(T*Math.abs(C)+L*Math.abs(I),(T*Math.abs(I)+L*Math.abs(C))*H*.75),J=F&&F[3]||Math.max(5,$*1.05+2.2),fe=F&&F[2]||.9;return[new G(v-I*J*Math.cos(fe),J*Math.sin(fe),S-C*J*Math.cos(fe)),new G(v,0,S)]},$i=function(o,h,p=1.4){bn={p0:jt.position.clone(),t0:ln.target.clone(),p1:o,t1:h,k:0,sp:p}},Sf=function(){if(Es(Ie.x,Ie.z))for(let o=.25;o<8;o+=.25)for(let h=0;h<16;h++){let p=h/16*Math.PI*2,g=Ie.x+Math.cos(p)*o,f=Ie.z+Math.sin(p)*o;if(!Es(g,f)&&Math.abs(g-le)<be/2-.4&&Math.abs(f-de)<Ne/2-.4){Ie.x=g,Ie.z=f;return}}},li=function(o){Vt=o,document.body.classList.toggle("walk",o==="walk"),["top","iso","walk"].forEach(p=>document.getElementById("m-"+p).classList.toggle("on",p===o)),ln.enabled=o==="iso",Gn.enabled=o==="top",Hn=o==="top"?Si:jt;let h=o==="walk";nt.children.forEach(p=>p.scale.y=h?1:.35),nt.children.forEach(p=>{p.position.y=p.geometry.parameters.height*p.scale.y/2+(p.geometry.parameters.height===1.1?h?1.65:.6:0)}),Qe.visible=h,o==="top"&&(Xc(),Si.position.set(le,40,de),Si.up.set(0,0,-1),Si.lookAt(le,0,de),Si.zoom=1,Si.updateProjectionMatrix(),Gn.target.set(le,0,de),Gn.update()),o==="iso"&&(jt.fov=50,jt.updateProjectionMatrix(),$i(new G(le-4,17,de+19),new G(le+.5,0,de-.5))),o==="walk"&&(Sf(),jt.fov=70,jt.updateProjectionMatrix(),bn=null)},Tf=function(){document.getElementById("lay").classList.toggle("show",Ct.visible)},Yc=function(o){if(!o||!o.isMeshStandardMaterial)return o;let h=nn.cache.get(o.uuid);return h||(h=new Ta({color:o.color.clone(),map:o.map,gradientMap:nn.grad,emissive:o.emissive.clone(),emissiveMap:o.emissiveMap,emissiveIntensity:o.emissiveIntensity,transparent:o.transparent,opacity:o.opacity,side:o.side,alphaTest:o.alphaTest,depthWrite:o.depthWrite}),h.color.offsetHSL(0,.08,.04),h.userData.outlineParameters={visible:!o.transparent&&o.side!==vn},nn.cache.set(o.uuid,h),h)},Zc=function(o){nn.on=o,document.getElementById("t-bd").classList.toggle("on",o),document.body.classList.toggle("bd",o),E.traverse(h=>{!h.isMesh||nn.bubbles===h.parent||(o?(nn.orig.has(h)||nn.orig.set(h,h.material),h.material=Array.isArray(h.material)?h.material.map(Yc):Yc(h.material),h.material.isMeshBasicMaterial&&(h.material.userData.outlineParameters={visible:false})):nn.orig.has(h)&&(h.material=nn.orig.get(h)))}),E.background.set(o?15986660:790034),E.fog.color.set(o?15986660:790034),_.toneMappingExposure=o?1.1:1,nn.bubbles.visible=o,o&&We.material.color.set(15130832),_.shadowMap.needsUpdate=true},Za=function(o,h,p,g){Wn.position.set(o,0,h),Wn.visible=true,ji.visible=false,Ji.visible=true;let f=256/188;Ji.scale.set(p*f,g*f,1);let v=.9;[[0,-g/2,p,0],[0,g/2,p,0],[-p/2,0,g,Math.PI/2],[p/2,0,g,Math.PI/2]].forEach(([S,T,L,I],C)=>{let z=nh[C];z.visible=true,z.position.set(S,v/2,T),z.rotation.set(0,I,0),z.scale.set(L,v,1)})},Ex=function(o,h,p=1){Wn.position.set(o,0,h),Wn.visible=true,Ji.visible=false,nh.forEach(g=>g.visible=false),ji.visible=true,ji.scale.set(p*2,p*2,1)},wf=function(){if(!Wn.visible)return;let o=.75+.25*Math.sin(_o.elapsedTime*2.2);Qc.opacity=o,eh.opacity=.3+.2*o,th.opacity=o},yr=function(o){typeof Rs=="function"&&Rs(),Nt.i=(o+ws.length)%ws.length,Nt.t=0;let h=ws[Nt.i];clearInterval(At.cyc);let p=Ct.visible;if(!!h.inf!==Ct.visible&&document.getElementById("t-inf").click(),h.inf&&h.lay&&infLayout(h.lay,!p),h.cyc){let f=0,v=["I","L","T","U"];infLayout(v[f++]),At.cyc=setInterval(()=>infLayout(v[f++%4]),3300)}Vt!=="iso"&&li("iso"),$i(h.v[0].clone(),h.v[1].clone(),.45);{let f=h.z&&jc(h.z);Nt.m=f?Math.min(4,Math.max(1.6,Math.min(l(f[4]-f[2]),l(f[5]-f[3]))*.45)):1.6}_r.querySelector("h2").textContent=h.t;{let f=document.getElementById("tph");h.ph?(f.src=h.ph,f.alt=h.t,f.hidden=false):f.hidden=true}_r.querySelector("p").textContent=h.x,_r.querySelector("small").textContent=`${String(Nt.i+1).padStart(2,"0")} · ${h.c}`,Af.forEach((f,v)=>{f.className=v===Nt.i?"on":v<Nt.i?"done":""});let g=h.z&&jc(h.z);g?Za(s((g[2]+g[4])/2),r((g[3]+g[5])/2),l(g[4]-g[2]),l(g[5]-g[3])):h.r?Za(s((h.r[0]+h.r[2])/2),r((h.r[1]+h.r[3])/2),l(h.r[2]-h.r[0]),l(h.r[3]-h.r[1])):Wn.visible=false},Rf=function(){Ja(),Nt.on=true,Nt.play=true,document.body.classList.add("touring"),document.getElementById("m-tour").classList.add("on"),yr(0),$a()},Ka=function(){clearInterval(At.cyc),Nt.on=false,Wn.visible=false,document.body.classList.remove("touring"),document.getElementById("m-tour").classList.remove("on")},Pf=function(o){wf(),Nt.on&&(Nt.play&&(Nt.t+=o,Nt.t>(ws[Nt.i].dur||Nt.dur)+(Nt.i===ws.length-1?10:0)&&yr(Nt.i+1)),_r.querySelector(".bar i").style.width=Math.min(100,Nt.t/Nt.dur*100)+"%")},mi=function(o,h,p,g,f,v){let S=new Pe;S.position.set(s(o),0,r(h)),vr.add(S),v(S);let T=new we(new ps(.75,10,8),new zn({visible:false}));T.position.y=.5,S.add(T);let L=new we(new si(.55,.06,8,32),new zn({color:3066993}));L.rotation.x=-Math.PI/2,L.position.y=.06,L.visible=false,S.add(L),pi.push({g:S,hb:T,ok:L,title:p,s:g,why:f,found:false})},rh=function(){Ka(),pi.forEach(o=>{o.found=false,o.ok.visible=false}),Object.assign(sn,{on:true,t0:performance.now(),miss:0,hint:0,found:0}),vr.visible=true,document.body.classList.add("gaming"),document.getElementById("m-game").classList.add("on"),mo.querySelector(".end").hidden=true,Qa(),Vt==="top"&&li("iso"),xo("10 anomalies 5S sont cachées","Cliquez sur ce qui ne va pas : désordre, saleté, danger… En balade, visez avec le point central.",true)},Ja=function(){sn.on=false,vr.visible=false,document.body.classList.remove("gaming"),document.getElementById("m-game").classList.remove("on")},Qa=function(){mo.querySelector(".n").textContent=`${sn.found} / ${pi.length}`,mo.querySelector(".t").textContent=oh(ja())},el=function(o,h){Ts.setFromCamera(new Se(o/innerWidth*2-1,-(h/innerHeight)*2+1),Hn);let p=Ts.intersectObjects(pi.filter(g=>!g.found).map(g=>g.hb),false)[0];if(p&&p.distance<(Vt==="walk"?9:80)){let g=pi.find(f=>f.hb===p.object);g.found=true,g.ok.visible=true,sn.found++,xo(`${g.title} · ${g.s}`,g.why,true),Qa(),sn.found===pi.length&&Df()}else sn.miss++,xo("Rien d’anormal ici","−10 points",false)},Df=function(){let o=Lf(),h=If();try{o>h&&localStorage.setItem("qlio5s",o)}catch{}let p=mo.querySelector(".end");p.hidden=false,p.querySelector("b").textContent=`${o} points`,p.querySelector("p").textContent=`Les 10 anomalies trouvées en ${oh(ja())}, ${sn.miss} clic(s) dans le vide, ${sn.hint} indice(s). `+(o>h?"Nouveau record sur cet appareil !":`Record sur cet appareil : ${h} points.`)},Uf=function(){sn.on&&sn.found<pi.length&&tl%15===0&&Qa()},lh=function(o,h){nl[o]&&(Qi={z:1},yn.querySelector("b").textContent=o+(h?" · "+h:""),yn.querySelector("p").textContent=nl[o],yn.hidden=false,yn.style.transform="",yn.style.left="14px",yn.style.bottom="124px",yn.style.top="auto")},Rs=function(){Qi=null,yn.hidden=true,gr.querySelectorAll(".on").forEach(o=>o.classList.remove("on")),br.querySelectorAll(".on").forEach(o=>o.classList.remove("on"))},Of=function(){br.style.display="none"},Ff=function(){let o=null,h=1e9,p=innerWidth/2,g=innerHeight/2;for(let f of ot){if(f.hide||(f.aiv&&ut[0]&&(f.v.x=ut[0].g.position.x,f.v.z=ut[0].g.position.z),gi.copy(f.v).project(Hn),gi.z>1))continue;let v=(gi.x+1)*p,S=(1-gi.y)*g,T=Vt==="walk"?Math.hypot(v-p,S-g)+Hn.position.distanceTo(f.v)*12:Math.hypot(v-Va,S-Wa);T<h&&(Vt!=="walk"||Hn.position.distanceTo(f.v)<7)&&(h=T,o=[f.t,v,S,f.d])}o&&h<(Vt==="walk"?160:50)?(As.innerHTML="<b></b>"+(o[3]?"<span></span>":""),As.firstChild.textContent=o[0],o[3]&&(As.lastChild.textContent=o[3]),As.style.transform=`translate(${o[1]|0}px,${(o[2]|0)-12}px) translate(-50%,-100%)`,As.style.opacity=1):As.style.opacity=0},ch=function(){let o=Math.min(_o.getDelta(),.05);if(At.t<1){At.t=Math.min(1,At.t+o/1.6);let p=At.t<.5?2*At.t*At.t:1-Math.pow(-2*At.t+2,2)/2;Object.values(At.MOD).forEach(g=>{let f=g.userData.p0,v=g.userData.p1;g.position.x=f[0]+(v[0]-f[0])*p,g.position.z=f[1]+(v[1]-f[1])*p,g.rotation.y=f[2]+(v[2]-f[2])*p;let S=Math.max(.001,f[3]+(v[3]-f[3])*p);g.scale.setScalar(S),g.visible=S>.01}),_.shadowMap.needsUpdate=true}if(Ss&&Ct.visible&&Mn.forEach((p,g)=>{p.rotation.y=(Math.sin(_o.elapsedTime*.35+g*1.6)*.5+.5)*Math.PI/2}),Ss&&(ut.forEach(p=>{p.d+=o*.7;let g=Pn(p.d);p.g.position.set(g.x,0,g.z);let f=g.h-p.ry;f=Math.atan2(Math.sin(f),Math.cos(f)),p.ry+=f*Math.min(1,o*4),p.g.rotation.y=p.ry}),Ms.emissiveIntensity=1+.8*Math.sin(_o.elapsedTime*4)),bn){bn.k=Math.min(1,bn.k+o*bn.sp);let p=bn.k<.5?4*bn.k**3:1-(-2*bn.k+2)**3/2;jt.position.lerpVectors(bn.p0,bn.p1,p),ln.target.lerpVectors(bn.t0,bn.t1,p),bn.k>=1&&(bn=null)}if(Vt==="walk"){let p=(Vn.KeyW||Vn.ArrowUp||fi.f?1:0)-(Vn.KeyS||Vn.ArrowDown||fi.b?1:0),g=(Vn.KeyD||fi.r?1:0)-(Vn.KeyA||fi.l?1:0);if(Ie.tyaw+=((Vn.ArrowLeft||fi.tl?1:0)-(Vn.ArrowRight||fi.tr?1:0))*o*1.6,(fi.tl||fi.tr)&&(Ie.goal=null,Oi.visible=false),Ie.goal)if(p||g)Ie.goal=null,Oi.visible=false;else{let J=Ie.goal.x-Ie.x,fe=Ie.goal.z-Ie.z,xe=Math.hypot(J,fe);if(xe<.35||(Ie.stuck=Math.hypot(Ie.vx,Ie.vz)<.05&&xe>.35?(Ie.stuck||0)+o:0)>1.5)Ie.goal=null,Oi.visible=false,Ie.stuck=0;else{Ie.tyaw=Math.atan2(-J,-fe);let ze=Ie.tyaw-Ie.yaw;ze=Math.atan2(Math.sin(ze),Math.cos(ze)),Ie.tyaw=Ie.yaw+ze,p=Math.abs(ze)<1.2?Math.min(1,xe):0}}Ie.push&&(p+=Math.sign(Ie.push)*1.2,Ie.push*=Math.pow(.02,o),Math.abs(Ie.push)<.05&&(Ie.push=0));let f=1-Math.pow(5e-4,o);Ie.yaw+=(Ie.tyaw-Ie.yaw)*Math.min(1,f*1.6),Ie.pitch+=(Ie.tpitch-Ie.pitch)*Math.min(1,f*1.6);let v=Vn.ShiftLeft||Vn.ShiftRight?3.4:1.7,S=Math.sin(Ie.yaw),T=Math.cos(Ie.yaw),L=(-S*p+T*g)*v,I=(-T*p-S*g)*v,C=1-Math.pow(.002,o);Ie.vx+=(L-Ie.vx)*C,Ie.vz+=(I-Ie.vz)*C;let z=Ie.vx*o,F=Ie.vz*o,H=Es(Ie.x,Ie.z);H||!Es(Ie.x+z,Ie.z)?Ie.x+=z:Ie.vx=0,H||!Es(Ie.x,Ie.z+F)?Ie.z+=F:Ie.vz=0;let $=Math.hypot(Ie.vx,Ie.vz);ah+=o*$*5.5,jt.position.set(Ie.x,1.65+Math.sin(ah)*.018*Math.min(1,$),Ie.z),jt.rotation.set(Ie.pitch,Ie.yaw,0,"YXZ")}else Vt==="iso"?ln.update():Gn.update();Pf(o),Uf(),Wc.uCut.value=0;{let p=Nt.on&&innerWidth>900&&Vt==="iso"?Math.min(260,innerWidth*.17):0;p!==yo&&(yo=p,p?jt.setViewOffset(innerWidth,innerHeight,-p,0,innerWidth,innerHeight):jt.clearViewOffset())}let h=Nt.on&&innerWidth<781&&Vt==="iso"?Math.round(innerHeight*.2):0;h!==window.__offY&&(window.__offY=h,h?jt.setViewOffset(innerWidth,innerHeight,0,h,innerWidth,innerHeight):yo||jt.clearViewOffset()),tl++&3||Ff(),Ss&&tl%20===0&&(_.shadowMap.needsUpdate=true),nn.on?nn.fx.render(E,Hn):_.render(E,Hn),Of(),requestAnimationFrame(ch)},i={floor:{src:null,repeat:[6,4]},wall:{src:null,repeat:[8,1]},cu:{src:null},cnc:{src:null},scie:{src:null},stockeur:{src:null},presse:{src:null},rack:{src:null},card:{src:null},tableVerte:{src:null},desk:{src:null}},e=44,t=552,n=390,s=o=>(o-t)/e,r=o=>(o-n)/e,l=o=>o/e,a=10,u=1095,d=22,m=760,x=window.NIV,y=x>1?.25:.75,_=new Xr({antialias:x<2,powerPreference:"default"});_.setPixelRatio(Math.min(devicePixelRatio,x>1?1:1.5)),_.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),window.coupure()}),_.setSize(innerWidth,innerHeight),_.shadowMap.enabled=x<2,_.shadowMap.autoUpdate=false,_.shadowMap.needsUpdate=true,_.shadowMap.type=Ic,_.toneMapping=Lc,_.toneMappingExposure=1,document.body.prepend(_.domElement);let E=new cr;E.background=new xt(790034),E.fog=new da(790034,45,90);let R=new lr(_);E.environment=R.fromScene(new Ba,.04).texture;let M={},c=(o,h=.7,p=0,g={})=>{let f=o+"|"+h+"|"+p+JSON.stringify(g);return M[f]||(M[f]=new _t({color:o,roughness:h,metalness:p,...g}))},P=(o,h,p,g)=>{let f=document.createElement("canvas"),v=o*h>=2e5?y:1;f.width=Math.round(o*v),f.height=Math.round(h*v);let S=f.getContext("2d");S.scale(v,v),p(S,o,h);let T=new fs(f);return T.colorSpace=Zt,T.anisotropy=4,v<1&&(T.onUpdate=()=>{T.onUpdate=null,f.width=f.height=1}),g&&(T.wrapS=T.wrapT=us,T.repeat.set(...g)),T},w=(o,h,p)=>{o.fillStyle="#a3a29c",o.fillRect(0,0,h,p);for(let g=0;g<60;g++){let f=Math.random()*h,v=Math.random()*p,S=40+Math.random()*160,T=Math.random()<.5?0:255,L=o.createRadialGradient(f,v,0,f,v,S);L.addColorStop(0,`rgba(${T},${T},${T},${.03+Math.random()*.05})`),L.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=L,o.fillRect(f-S,v-S,2*S,2*S)}for(let g=0;g<26e3;g++){let f=120+Math.random()*70|0;o.fillStyle=`rgba(${f},${f},${f-3},${.12+Math.random()*.15})`;let v=Math.random()*2.2+.6;o.fillRect(Math.random()*h,Math.random()*p,v,v)}o.lineWidth=1;for(let g=0;g<70;g++){o.strokeStyle=`rgba(${Math.random()<.5?70:230},${Math.random()<.5?70:230},70,.07)`,o.beginPath();let f=Math.random()*h,v=Math.random()*p,S=Math.random()*6.3,T=20+Math.random()*90;o.moveTo(f,v),o.quadraticCurveTo(f+Math.cos(S)*T/2+8,v+Math.sin(S)*T/2,f+Math.cos(S)*T,v+Math.sin(S)*T),o.stroke()}o.strokeStyle="rgba(55,55,52,.45)",o.lineWidth=3,o.strokeRect(0,0,h,p),o.strokeStyle="rgba(255,255,255,.12)",o.lineWidth=1,o.strokeRect(2,2,h-4,p-4)},k=P(1024,1024,w,[6,4]),Z=(()=>{let o=P(1024,1024,w,[6,4]);return o.colorSpace=Dn,o})(),V=P(512,256,(o,h,p)=>{o.fillStyle="#e7e5df",o.fillRect(0,0,h,p);for(let g=0;g<9e3;g++){let f=215+Math.random()*30|0;o.fillStyle=`rgba(${f},${f},${f-4},.2)`,o.fillRect(Math.random()*h,Math.random()*p,2,2)}o.fillStyle="rgba(0,0,0,.05)",o.fillRect(0,p*.86,h,p*.14),o.fillStyle="rgba(0,0,0,.12)",o.fillRect(0,p*.86,h,2);for(let g=0;g<h;g+=h/2)o.fillStyle="rgba(0,0,0,.06)",o.fillRect(g,0,2,p)},[8,1]),X=P(128,64,(o,h,p)=>{o.fillStyle="#c79a5b",o.fillRect(0,0,h,p);for(let g=0;g<40;g++){o.strokeStyle=`rgba(110,70,30,${.1+Math.random()*.2})`,o.beginPath();let f=Math.random()*p;o.moveTo(0,f),o.lineTo(h,f+Math.random()*6-3),o.stroke()}}),W=P(128,128,(o,h,p)=>{o.fillStyle="#b98d58",o.fillRect(0,0,h,p),o.fillStyle="#d8c39a",o.fillRect(0,p*.45,h,p*.1),o.fillStyle="rgba(0,0,0,.25)",o.fillRect(h*.1,p*.12,h*.3,p*.12)}),A={},U=null,ee=new Set,re=(o,h="#0d1b2e")=>ee.has(o)?U||(U=(null.colorSpace=Zt,null.anisotropy=8,null)):A[o]||(A[o]=P(1024,576,(p,g,f)=>{p.scale(2,2),g/=2,f/=2;let v=0;for(let fe of o)v=(v*31+fe.charCodeAt(0))%9973;let S=()=>(v=(v*9301+49297)%233280)/233280,T=v%3;p.fillStyle=h,p.fillRect(0,0,g,f),p.fillStyle="#0f2a47",p.fillRect(0,0,g,30),p.fillStyle="#ffcc00",p.fillRect(0,0,6,30),p.fillStyle="#fff",p.font="bold 18px sans-serif",p.fillText(o,14,21),p.fillStyle="#4cc38a",p.beginPath(),p.arc(g-16,15,5,0,7),p.fill(),p.fillStyle="#9fb0c8",p.font="12px sans-serif",p.fillText("EN LIGNE",g-82,19);let L=(fe,xe,ze,qe)=>{p.fillStyle="#132842",p.fillRect(fe,xe,ze,qe)},I=(fe,xe,ze,qe,Lt)=>{L(fe,xe,116,54),p.fillStyle="#9fb0c8",p.font="11px sans-serif",p.fillText(ze,fe+8,xe+16),p.fillStyle=Lt,p.font="bold 24px sans-serif",p.fillText(qe,fe+8,xe+44)},C=(fe,xe,ze,qe,Lt,Bt=28)=>{L(fe,xe,ze,qe),p.strokeStyle="#22406a",p.lineWidth=1;for(let mt=1;mt<4;mt++)p.beginPath(),p.moveTo(fe,xe+mt*qe/4),p.lineTo(fe+ze,xe+mt*qe/4),p.stroke();p.strokeStyle=Lt,p.lineWidth=2.5,p.beginPath();let ft=.5;for(let mt=0;mt<Bt;mt++){ft=Math.min(.9,Math.max(.1,ft+(S()-.48)*.25));let Ot=fe+6+mt*(ze-12)/(Bt-1),cn=xe+qe-8-ft*(qe-16);mt?p.lineTo(Ot,cn):p.moveTo(Ot,cn)}p.stroke(),p.strokeStyle="#e5484d",p.setLineDash([5,4]),p.lineWidth=1.5,p.beginPath(),p.moveTo(fe,xe+qe*.22),p.lineTo(fe+ze,xe+qe*.22),p.stroke(),p.setLineDash([])},z=(fe,xe,ze,qe,Lt)=>{L(fe-ze-10,xe-ze-14,2*ze+20,ze+44),p.lineWidth=10,p.strokeStyle="#22406a",p.beginPath(),p.arc(fe,xe+6,ze,Math.PI,0),p.stroke(),p.strokeStyle=qe>.75?"#4cc38a":"#ffb020",p.beginPath(),p.arc(fe,xe+6,ze,Math.PI,Math.PI*(1+qe)),p.stroke(),p.fillStyle="#fff",p.font="bold 18px sans-serif",p.fillText(Math.round(qe*100)+"%",fe-18,xe+4),p.fillStyle="#9fb0c8",p.font="11px sans-serif",p.fillText(Lt,fe-12,xe+24)},F=(fe,xe,ze,qe)=>{L(fe,xe,ze,qe);let Lt=7;for(let Bt=0;Bt<Lt;Bt++){let ft=.3+S()*.65;p.fillStyle=Bt===Lt-1?"#ffcc00":"#4ea1ff",p.fillRect(fe+10+Bt*(ze-20)/Lt,xe+qe-8-ft*(qe-20),(ze-20)/Lt-6,ft*(qe-20))}},H=(fe,xe,ze,qe)=>{L(fe,xe,ze,qe);let Lt=fe+8,Bt=xe+8,ft=ze-16,mt=qe-30,Ot=Math.min(ft/1085,mt/738),cn=Lt+(ft-1085*Ot)/2,hn=Bt+(mt-738*Ot)/2,Ft=(me,ce)=>[cn+(me-10)*Ot,hn+(ce-22)*Ot];p.fillStyle="#0b1626",p.fillRect(cn,hn,1085*Ot,738*Ot);let qt={"Préparation des bruts":"#ffcc00","Impression 3D":"#ffcc00",Production:"#f26b1d",Assemblage:"#f26b1d",Entrepôt:"#3073f4",ACE:"#12a972",Prison:"#e5484d","Contrôle (CTRL)":"#ffcc00",Magasin:"#3073f4"};(typeof Mt<"u"?Mt:[]).forEach(([me,ce,Ue,ke,st,gt])=>{let[je,tt]=Ft(Ue,ke),[at,Tt]=Ft(st,gt);p.globalAlpha=.32,p.fillStyle=qt[me]||"#4ea1ff",me==="ACE"?(p.beginPath(),[[500,352],[1090,352],[1090,745],[968,745],[881,712],[500,712]].forEach(([Cn,En],Ps)=>{let[hh,uh]=Ft(Cn,En);Ps?p.lineTo(hh,uh):p.moveTo(hh,uh)}),p.closePath(),p.fill(),p.globalAlpha=.9,p.strokeStyle=qt[me],p.lineWidth=1,p.stroke()):(p.fillRect(je,tt,at-je,Tt-tt),p.globalAlpha=.9,p.strokeStyle=qt[me]||"#4ea1ff",p.lineWidth=1,p.strokeRect(je,tt,at-je,Tt-tt)),p.globalAlpha=1}),p.fillStyle="#5b8def",[[709,58,1090,104],[709,160,1090,215],[709,270,1090,320]].forEach(([me,ce,Ue,ke])=>{let[st,gt]=Ft(me,ce),[je,tt]=Ft(Ue,ke);p.globalAlpha=.55,p.fillRect(st,gt,je-st,tt-gt),p.globalAlpha=1});{let[me,ce]=Ft(393,58),[Ue,ke]=Ft(483,126);p.fillStyle="#2f86a8",p.fillRect(me,ce,Ue-me,ke-ce)}{let[me,ce]=Ft(597,428),[Ue,ke]=Ft(643,668);p.fillStyle="#c98a4b",p.fillRect(me,ce,Ue-me,ke-ce)}p.strokeStyle="#4ea1ff",p.lineWidth=1.5,p.strokeRect(cn,hn,1085*Ot,738*Ot),p.setLineDash([3,3]),p.strokeStyle="#9fb0c8",p.lineWidth=1,p.beginPath(),[[1020,135],[700,135],[480,170],[255,200],[255,480],[480,440],[480,250],[700,240],[1020,240],[1055,188],[1020,135]].forEach(([me,ce],Ue)=>{let[ke,st]=Ft(me,ce);Ue?p.lineTo(ke,st):p.moveTo(ke,st)}),p.stroke(),p.setLineDash([]),[[700,135],[255,420]].forEach(([me,ce])=>{let[Ue,ke]=Ft(me,ce);p.fillStyle="#fff",p.beginPath(),p.arc(Ue,ke,3.5,0,7),p.fill(),p.strokeStyle="#4cc38a",p.lineWidth=1.5,p.beginPath(),p.arc(Ue,ke,6,0,7),p.stroke()}),p.fillStyle="#9fb0c8",p.font="11px sans-serif",p.fillText("Jumeau numérique · usine 4.0",fe+10,xe+qe-10)},$=Math.round(68+S()*25),J=(95+S()*4.8).toFixed(1);I(10,38,"TRS",$+" %","#ffb020"),I(134,38,"Qualité",J+" %","#4cc38a"),I(258,38,"OF en cours",String(3+Math.floor(S()*12)),"#fff"),I(382,38,"Alertes",String(Math.floor(S()*3)),"#e5484d"),T===0?(C(10,100,330,180,"#4ea1ff"),z(426,160,52,$/100,"TRS"),F(352,218,150,62)):T===1?(H(10,100,240,180),C(258,100,244,86,"#4cc38a"),F(258,194,244,86)):(F(10,100,240,86),C(10,194,240,86,"#ffb020"),z(380,170,62,J/100,"Qualité"))})),ve=(o,h,p=0)=>new _t({color:o,roughness:h,metalness:p}),N={floor:new _t({map:k,bumpMap:Z,bumpScale:.6,roughness:.48,metalness:0,envMapIntensity:.6}),wall:new _t({map:V,roughness:.92}),steel:c(10133670,.35,.8),dark:c(2763822,.5,.3),black:c(1381653,.5),desk:new _t({map:P(256,256,(o,h,p)=>{o.fillStyle="#d1a66a",o.fillRect(0,0,h,p);for(let g=0;g<70;g++){o.strokeStyle=`rgba(${150+Math.random()*40|0},${100+Math.random()*30|0},50,${.12+Math.random()*.18})`,o.lineWidth=1+Math.random()*2,o.beginPath();let f=Math.random()*p;o.moveTo(0,f),o.bezierCurveTo(h*.3,f+Math.random()*10-5,h*.6,f+Math.random()*10-5,h,f+Math.random()*8-4),o.stroke()}}),roughness:.6}),leg:c(12830925,.3,.85),blue:c(2056127,.45,.3),orange:c(15229979,.45,.3),wood:new _t({map:X,roughness:.85}),card:new _t({map:W,roughness:.9}),film:c(14674158,.15,0,{transparent:true,opacity:.35}),glass:c(12376038,.05,0,{transparent:true,opacity:.25}),yellow:c(15909376,.45,.2),cu:ve(14605524,.45,.1),cuDoor:ve(13116203,.4,.15),cnc:ve(15196360,.45,.1),cncBase:ve(4160944,.4,.25),scie:ve(2054824,.45,.25),stockeur:ve(15001317,.5,.1),presse:ve(2056127,.45,.3),rack:ve(2056127,.45,.3),tableVerte:ve(9427082,.6),green:c(7127658,.6),teal:c(1010539,.45,.3),white:c(16053490,.4),skin:c(14725519,.7)};{let o=new wa;for(let[h,p]of Object.entries(i))!p.src||!N[h]||o.load(p.src,g=>{g.colorSpace=Zt,g.anisotropy=8,p.repeat&&(g.wrapS=g.wrapT=us,g.repeat.set(...p.repeat));let f=N[h];f.map=g,f.color.set(16777215),f.needsUpdate=true})}let j=new Pe;E.add(j);let ue=[],be=l(u-a),Ne=l(m-d),le=s((a+u)/2),de=r((d+m)/2),Fe=new we(new vt(be,Ne),N.floor);Fe.rotation.x=-Math.PI/2,Fe.position.set(le,0,de),Fe.receiveShadow=true,j.add(Fe);let We=new we(new vt(120,120),c(1448481,.95));We.rotation.x=-Math.PI/2,We.position.y=-.02,E.add(We);let Xe=3.4,nt=new Pe;j.add(nt);let dt=[[le,r(d),be+.2,.2],[le,r(m),be+.2,.2],[s(a),de,.2,Ne],[s(u),de,.2,Ne]];dt.forEach(([o,h,p,g],f)=>{let v=b(p,Xe,g,N.wall,o,Xe/2,h,nt);if(f<2){let S=b(p-.6,1.1,.22,N.glass,o,2.2,h,nt,false)}});let Qe=new Pe;j.add(Qe);{let o=new we(new vt(be,Ne),c(13619405,.9,0,{side:vn,emissive:9079688}));o.rotation.x=Math.PI/2,o.position.set(le,Xe,de),Qe.add(o);for(let h=0;h<6;h++)for(let p=0;p<4;p++){let g=new we(new Yn(1.2,.04,.3),new _t({color:16777215,emissive:16777215,emissiveIntensity:1.4}));g.position.set(s(a)+be*(h+.5)/6,Xe-.03,r(d)+Ne*(p+.5)/4),Qe.add(g)}}b(1.8,2.2,.25,c(4025999,.4,.3),s(820),1.1,r(m),nt);let Mt=[["Préparation des bruts","8,4 m²",28,35,240,133],["Impression 3D","9,9 m²",28,143,197,255],["Production","35 m²",35,278,243,615],["Assemblage","12,3 m²",37,625,287,718],["Entrepôt","89,8 m²",500,45,1090,348],["ACE","108,2 m²",500,352,1090,712],["Prison","3,6 m²",870,45,980,105],["Contrôle (CTRL)","",258,58,392,114],["Magasin","",393,58,528,140]],ie=new Pe;j.add(ie);let Jt=c(16763904,.5);Mt.forEach(([o,h,p,g,f,v],S)=>{let T=l(f-p),L=l(v-g),I=s((p+f)/2),C=r((g+v)/2),z=o==="Prison"?14200906:o==="ACE"?8368266:9422746,F=new we(new vt(T,L),c(z,.5,0,{transparent:true,opacity:.28,depthWrite:false}));F.rotation.x=-Math.PI/2,F.position.set(I,.005+S*.001,C),F.receiveShadow=true,ie.add(F);let H=.06;o!=="ACE"&&[[I,C-L/2,T,H],[I,C+L/2,T,H],[I-T/2,C,H,L],[I+T/2,C,H,L]].forEach(([$,J,fe,xe])=>{let ze=new we(new vt(fe,xe),o==="Prison"?c(14039855,.5):Jt);ze.rotation.x=-Math.PI/2,ze.position.set($,.012,J),ie.add(ze)})});{let o=[[500,352],[1090,352],[1090,745],[968,745],[881,712],[500,712],[500,352]],h=new jr([[881,712],[1090,712],[1090,745],[968,745]].map(([g,f])=>new Se(s(g),-r(f)))),p=new we(new Sa(h),c(8368266,.5,0,{transparent:true,opacity:.28,depthWrite:false}));p.rotation.x=-Math.PI/2,p.position.y=.0115,ie.add(p);for(let g=0;g<o.length-1;g++){let f=s(o[g][0]),v=r(o[g][1]),S=s(o[g+1][0]),T=r(o[g+1][1]),L=Math.hypot(S-f,T-v),I=new we(new vt(L+.06,.06),Jt);I.rotation.set(-Math.PI/2,0,-Math.atan2(T-v,S-f)),I.position.set((f+S)/2,.012,(v+T)/2),ie.add(I)}}let Ke=new Pe;E.add(Ke);let ot=[],zt={Opérateur:"Produit sur son poste : suit la fiche de poste, saisit les quantités dans le MES.",Magasinier:"Réceptionne, range et prépare les composants pour les lignes.",Superviseur:"Pilote l’atelier en temps réel depuis la supervision (MES, indicateurs, planning).","Point qualité":"Revue PDCA par ligne : problèmes, causes, actions, suivi.",Flux:"Chemin physique des pièces entre les postes : sert à analyser et réduire les déplacements.",Prison:"Zone des pièces non conformes, bloquées en attente de décision qualité.",Contrôle:"Contrôle qualité des pièces : mesure, comparaison au plan, enregistrement.",Magasin:"Stockage des composants, servis automatiquement par le stockeur vertical.",Scie:"Débit des barres brutes à longueur avant usinage.","Imprimantes 3D":"Fabrication additive de prototypes, gabarits et outillages.",Presse:"Emboutissage, poinçonnage ou sertissage de pièces.","Centre d":"Usinage CNC 3 axes : fraisage et perçage des pièces.","Tour CNC":"Tournage CNC des pièces cylindriques.","Stockeur vertical":"Stockeur automatique : le bon plateau se présente devant l’opérateur, gain de place et de temps.",ASS:"Poste d’assemblage guidé par la réalité augmentée DIOTA : la gamme s’affiche sur le produit.",Palettiers:"Stockage sur 3 m de hauteur, géré par le logiciel d’entrepôt BEXT : emplacements et stock en temps réel.","Robot mobile":"Robot autonome Omron (AIV) : approvisionnement des postes, sans guidage au sol, navigation lidar.",Transpalette:"Transpalette électrique pour déplacer les palettes.",Supervision:"Poste de pilotage du MES CIMAG : lancement automatique des OF, suivi temps réel, TRS, planning.","Bureau prof":"Poste de l’enseignant.","Imprimante laser":"Impression des fiches de poste, OF et documents qualité.","Table haute":"Point de rencontre debout pour les réunions courtes.","Armoire haute":"Rangement du matériel pédagogique.","Tables 120":"Tables de travail des étudiants en projet.","Tablette tactile":"Consultation du MES et des instructions au poste.","Poste réception":"Contrôle du bon de livraison, saisie MES, étiquetage, puis rangement dans le Kardex.",Niryo:"Bras robotisé collaboratif 6 axes : initiation à la robotique et au pick & place.","Zone ACE":"Analytics Center of Excellence (Centre d’excellence analytique) : la cellule qui gère la gouvernance des données, les outils de BI et l’optimisation des performances.","Écran prof":"Tableau numérique interactif pour les cours et les débriefings.","Tableau 5S":"Méthode 5S : trier, ranger, nettoyer, standardiser, maintenir.",Ishikawa:"Diagramme cause-effet (5M) pour chercher l’origine d’un problème.",Cartographie:"Cartographie des processus de l’usine : pilotage, réalisation, support.","Tableaux Lean":"Management visuel : qualité, lean, logistique, indicateurs.","Tableaux MSP":"Maîtrise statistique des procédés, maintenance (TPM) et supply chain.",Sécurité:"Règles de sécurité et d’ergonomie de l’atelier.","Amélioration continue":"Suivi des chantiers d’amélioration continue.",Palettes:"Palettes Europe de composants en attente de réception.","Poste MES":"Poste de travail équipé d’un écran MES : ordres de fabrication, instructions, déclarations."},B={tray:c(2829617,.5),pap:c(16250866,.9),bind:[c(2057158,.5),c(13840175,.5),c(1223026,.5),c(15909376,.5),c(5989752,.5)],fold:c(15255666,.8),mug:c(16053490,.3),pen:c(1710878,.5)},Te=new _t({side:vn,roughness:.9,map:P(210,297,(o,h,p)=>{o.fillStyle="#fdfdfb",o.fillRect(0,0,h,p),o.fillStyle="#1f63c6",o.fillRect(0,0,h,34),o.fillStyle="#fff",o.font="bold 15px sans-serif",o.fillText("FICHE SUIVEUSE",12,23),o.fillStyle="#1a1a19",o.font="bold 12px sans-serif",o.fillText("OF n° 24-0137",12,54),o.font="11px sans-serif",o.fillText("Pièce : support moteur",12,72),o.strokeStyle="#777",o.lineWidth=1;for(let g=0;g<8;g++)o.strokeRect(10,88+g*22,h-20,22),o.strokeRect(h-40,88+g*22,30,22),o.fillStyle="#999",o.fillRect(16,96+g*22,90-g%3*15,5);o.fillStyle="#1a1a19",o.fillRect(12,p-34,90,22),o.fillStyle="#fff";for(let g=0;g<20;g++)o.fillRect(14+g*4.4,p-32,g%3?1.5:2.5,18)})}),Ye=new _t({roughness:.9,map:P(297,210,(o,h,p)=>{o.fillStyle="#f6f7f4",o.fillRect(0,0,h,p),o.strokeStyle="#1a1a19",o.lineWidth=1.5,o.strokeRect(6,6,h-12,p-12),o.strokeRect(h-110,p-40,104,34),o.font="9px sans-serif",o.fillStyle="#1a1a19",o.fillText("QLIO · Support moteur",h-106,p-26),o.fillText("Éch. 1:2  A3",h-106,p-12),o.lineWidth=2,o.strokeRect(30,40,110,70),o.beginPath(),o.arc(85,75,18,0,7),o.stroke(),o.strokeRect(170,40,60,70),o.setLineDash([4,3]),o.lineWidth=1,o.beginPath(),o.moveTo(200,30),o.lineTo(200,120),o.moveTo(20,75),o.lineTo(150,75),o.stroke(),o.setLineDash([]),o.strokeStyle="#1f63c6",[[30,125,140,125],[170,125,230,125],[245,40,245,110]].forEach(([g,f,v,S])=>{o.beginPath(),o.moveTo(g,f),o.lineTo(v,S),o.stroke()}),o.fillStyle="#1f63c6",o.fillText("110",78,138),o.fillText("60",192,138),o.fillText("70",250,78)})}),rt={g:c(9225791,.45,.05),k:c(1381912,.5,.2),c:c(14212578,.15,1)},Y={navy:c(2503242,.8),shoe:c(1513498,.6),knee:c(3884633,.7),glove:c(7041664,.7),refl:c(14672870,.25,.6,{emissive:6710886,emissiveIntensity:.35}),eye:c(1710878,.4),glass:c(3359061,.15,.3,{transparent:true,opacity:.6}),hair:c(3811870,.8)};N.hv=c(14086714,.6);let se=(o,h,p,g,f,v,S,T,L=.03)=>{let I=new we(new Fa(o,h,p,2,Math.min(L,o/2-.001,h/2-.001,p/2-.001)),g);return I.position.set(f,v,S),I.castShadow=I.receiveShadow=true,T.add(I),I},pe=(o,h=.9)=>new _t({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:h,roughness:.3}),Oe=(o,h,p,g,f,v,S,T=0,L=0)=>{let I=new we(new vt(o,h),p);return I.position.set(g,f,v),I.rotation.set(L,T,0),S.add(I),I},St=o=>P(256,192,(h,p,g)=>{h.fillStyle="#0b1220",h.fillRect(0,0,p,g),h.fillStyle="#1d2b45",h.fillRect(0,0,p,26),h.fillStyle="#9fd3ff",h.font="bold 16px monospace",h.fillText(o,8,18),h.font="13px monospace",["N10 G90 G54","N20 T01 M06","N30 S2400 M03","N40 G00 X0 Z2","N50 G01 Z-15 F120","N60 X42.5","N70 M30"].forEach((f,v)=>{h.fillStyle=v===3?"#ffcc00":"#7ee08a",h.fillText(f,8,48+v*19)}),h.fillStyle="#24324d",h.fillRect(170,36,78,148),h.fillStyle="#9fd3ff",h.font="11px monospace",["X  42.500","Y   0.000","Z -15.000","S  2400","F   120"].forEach((f,v)=>h.fillText(f,174,56+v*24))}),Le={paint:N.cnc,dark:c(3159098,.5,.3),inner:c(6120299,.6,.4),chrome:c(14014942,.18,1),red:c(13840175,.4),glassD:new no({color:13624302,roughness:.05,metalness:0,transparent:true,opacity:.22,clearcoat:1,depthWrite:false}),led:new _t({color:16777215,emissive:16777215,emissiveIntensity:1.6})},K=c(1776670,.95),Re=c(15909376,.5),Ut=()=>P(1024,512,(o,h,p)=>{o.fillStyle="#0f1724",o.fillRect(0,0,h,p),o.fillStyle="#ffcc00",o.fillRect(0,0,h,52),o.fillStyle="#111",o.font='bold 32px "Barlow Condensed",sans-serif',o.fillText("TABLEAU DE BORD ATELIER · MES CIMAG",20,37),o.font="bold 22px sans-serif",o.fillText("10:53",h-90,36),[["Postes occupés","6 / 8","#4ea1ff"],["Taux qualité","97,4 %","#4cc38a"],["TRS global","78 %","#ffb020"],["OF en cours","12","#ffffff"]].forEach(([f,v,S],T)=>{let L=20+T*250;o.fillStyle="#1b2638",o.fillRect(L,68,234,98),o.fillStyle="#9fb0c8",o.font="18px sans-serif",o.fillText(f,L+14,96),o.fillStyle=S,o.font="bold 44px sans-serif",o.fillText(v,L+14,150)}),[["Scie",1,82,99],["Impr. 3D",1,91,100],["Presse",0,0,0],["CU C250",1,74,96],["Tour TCN310",1,69,95],["Assemblage 1",1,85,98],["Assemblage 2",0,0,0],["Contrôle",1,88,100]].forEach(([f,v,S,T],L)=>{let I=20+L%4*250,C=184+Math.floor(L/4)*160;o.fillStyle="#1b2638",o.fillRect(I,C,234,144),o.fillStyle=v?"#4cc38a":"#5b6578",o.fillRect(I,C,8,144),o.fillStyle="#fff",o.font="bold 22px sans-serif",o.fillText(f,I+20,C+32),o.font="bold 15px sans-serif",o.fillStyle=v?"#4cc38a":"#8a94a6",o.fillText(v?"● OCCUPÉ":"○ LIBRE",I+20,C+56),v&&[["TRS",S,"#ffb020"],["Qualité",T,"#4cc38a"]].forEach(([z,F,H],$)=>{let J=C+78+$*32;o.fillStyle="#9fb0c8",o.font="15px sans-serif",o.fillText(z,I+20,J+12),o.fillStyle="#2a3850",o.fillRect(I+90,J,100,14),o.fillStyle=H,o.fillRect(I+90,J,F,14),o.fillStyle="#fff",o.font="bold 14px sans-serif",o.fillText(F+"%",I+196,J+12)})})});{let o=ne(88,478,Math.PI/2,false),h=.85,p=.425;q(.25,.28,.04,N.dark,0,.02,0,o,20),b(.06,1.55,.06,N.leg,0,.8,-.02,o),b(h+.04,p+.04,.04,c(1118740,.5,.2),0,1.75,0,o),Oe(h,p,pe(Ut(),.75),0,1.75,.021,o,0)}{let o=c(15909376,.45),h=c(1710878,.5);[[709,58],[709,102],[709,163],[709,212],[709,263],[709,312]].forEach(([p,g])=>{let f=ne(p,g,0,false);q(.1,.1,.02,h,0,.01,0,f,16);for(let v=0;v<5;v++)q(.075,.075,.2,v%2?h:o,0,.12+v*.2,0,f,16)})}mn(711,80,-Math.PI/2,"Picking · Allée 1"),tn(711,187,-Math.PI/2),mn(711,287,-Math.PI/2,"Stocks · Expéditions");let bt={black:c(1908257,.55,.35),orange:c(16410673,.45,.05),glass:new no({color:15397622,roughness:.04,transparent:true,opacity:.18,clearcoat:1,depthWrite:false}),sheet:c(2763306,.35,.6),lcd:pe(P(128,64,(o,h,p)=>{o.fillStyle="#111",o.fillRect(0,0,h,p),o.fillStyle="#fa6831",o.fillRect(0,0,h,12),o.fillStyle="#eee",o.font="bold 12px sans-serif",o.fillText("Impression 64 %",6,32),o.fillStyle="#fa6831",o.fillRect(6,42,74,7),o.fillStyle="#444",o.fillRect(80,42,40,7)}),.8)};dr(222,68,-Math.PI/2),[[155,182],[205,377],[205,510]].forEach(([o,h])=>dr(o+17,h,-Math.PI/2));{let[o,h,p]=_e(30,55,125,100),g=c(10133155,.5,.3),f=new Pe;f.position.set(h/2-.4,0,0),f.rotation.y=Math.PI/2,o.add(f);let v=c(9277846,.55,.25);b(.6,.82,.55,v,0,.45,0,f),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([z,F])=>b(.06,.06,.06,N.dark,z*.27,.03,F*.245,f)),b(.3,.42,.01,c(8027779,.5,.2),0,.5,.28,f),b(.66,.12,.6,g,0,.92,0,f);let S=q(.24,.26,.06,g,0,1.01,0,f,32);b(.55,.08,.22,g,.05,1.08,.05,f),b(.12,.1,.3,N.scie,-.05,1.16,.1,f),Oe(.18,.05,pe(P(128,36,(z,F,H)=>{z.fillStyle="#1f5aa8",z.fillRect(0,0,F,H),z.fillStyle="#fff",z.font="bold 22px sans-serif",z.fillText("JET",8,26),z.font="bold 14px sans-serif",z.fillText("MEMAC",56,25)}),.15),0,.78,.278,f);let T=new Pe;T.position.set(0,1.3,-.08),T.rotation.z=.35,f.add(T),b(.42,.16,.2,N.scie,0,0,0,T);let L=q(.2,.2,.07,N.scie,.05,.02,.12,T,32);L.rotation.x=Math.PI/2;let I=q(.11,.11,.3,N.scie,-.32,-.02,-.02,T,20);I.rotation.z=Math.PI/2,q(.015,.015,.4,N.steel,0,.3,0,T,8),b(.05,.14,.05,N.dark,0,.55,0,T);let C=q(.1,.1,.02,N.dark,.25,1,.34,f,20);C.rotation.x=Math.PI/2,b(h-.75,.04,.18,N.steel,-.4,.92,0,o);for(let z=0;z<5;z++){let F=q(.025,.025,.2,N.steel,-.1-z*.25,.95,0,o,10);F.rotation.x=Math.PI/2}[.05,-.85].forEach(z=>b(.05,.9,.05,N.steel,z,.45,0,o)),b(h-.7,.03,.03,c(12633288,.3,.8),-.45,.99,0,o),b(.25,1.1,.6,N.dark,-h/2-.2,.55,0,o),Ae(o,h/2-.4+.52,0,.42,.9)}$e(135,55,205,82),lt(180,100,Math.PI);{let o=te(40,158,82,232,0,c(9409432,.6,.1),void 0,false);[-.42,.42].forEach(h=>{let p=new Pe;p.position.set(0,0,h),p.rotation.y=Math.PI/2,o.add(p),gn(p,.763),gn(p,.763+.57)}),[[15887133,.12,-.12],[2057158,.12,.1],[1223026,-.15,0],[15658734,.3,.02]].forEach(([h,p,g])=>Be(o,p,g,h)),Ae(o,l(42)/2+.4,0,.7,1.4)}$e(98,168,155,196,1,{spools:[15887133]}),lt(120,218,Math.PI),$e(37,285,117,330,-1,{noPlan:true}),lt(75,350,Math.PI);{let o=ne(97,312,Math.PI/2),h=N.presse,p=c(9278361,.35,.85),g=c(14870250,.12,1),f=c(1710618,.6,.2),v=.763,S=new Pe;S.position.y=v,o.add(S),b(.2,.05,.46,h,0,.025,0,S),b(.06,.05,.12,f,0,.026,.17,S,false),se(.11,.44,.13,h,0,.27,-.15,S,.02),se(.11,.12,.3,h,0,.44,-.04,S,.05),se(.12,.14,.13,h,0,.41,.13,S,.015),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([z,F])=>{let H=q(.012,.012,.02,f,.065,.41+z*.045,.13+F*.04,S,6);H.rotation.z=Math.PI/2}),b(.045,.52,.045,p,0,.42,.13,S);for(let z=0;z<10;z++)b(.012,.01,.03,p,-.027,.2+z*.025,.13,S,false);let T=q(.025,.025,.2,g,.02,.41,.13,S,16);T.rotation.z=Math.PI/2;let L=q(.04,.04,.04,p,-.075,.41,.13,S,16);L.rotation.z=Math.PI/2;let I=new Pe;I.position.set(.12,.41,.13),I.rotation.set(0,0,.55),S.add(I),q(.012,.012,.32,g,0,.16,0,I,12),q(.02,.02,.08,f,0,.34,0,I,12);let C=q(.085,.085,.03,f,0,.065,.13,S,24);b(.17,.006,.025,c(819,.5),0,.081,.13,S,false),b(.025,.006,.17,c(819,.5),0,.081,.13,S,false)}$e(125,355,205,400),lt(183,422,Math.PI);{let o=ne(74,414,Math.PI/2);Dt(o,l(62),l(68))}{let o=ne(130,458,.5);b(.35,.95,.25,N.yellow,0,.48,0,o)}$e(125,488,205,533),lt(178,555,Math.PI);{let o=ne(71,563,Math.PI/2);Je(o,l(107),l(68))}ge(432,165,Math.PI,N.hv,"Opérateur 3"),ge(138,428,-Math.PI/2,N.hv,"Opérateur 2"),ge(133,572,-Math.PI/2,N.hv,"Opérateur 1"),[[70,673,152,716],[162,673,240,716]].forEach((o,h)=>{let[p,g,f]=_e(...o),v=c(13225168,.35,.6),S=c(3816770,.5,.3),T=c(14935527,.6),L=c(15330285,.55,.2),I=c(2057158,.5),C=f/2-.06;se(g,.035,f*.82,T,0,.9,-.05,p,.012),b(g,.02,.02,S,0,.89,-.05-f*.41,p),[-1,1].forEach(z=>{let F=z*(g/2-.15);b(.09,.86,.07,v,F,.45,-.05,p),b(.08,.04,f*.8,S,F,.02,-.05,p),b(.06,.04,f*.7,v,F,.86,-.05,p),b(.05,1.25,.05,S,z*(g/2-.03),1.5,C,p),b(.05,.05,.5,S,z*(g/2-.03),2.1,C-.23,p)}),b(g*.94,.012,.012,S,0,.4,-.05,p),b(.42,.16,.5,S,g/2-.45,.78,-.1,p),b(.4,.12,.01,c(2303530,.4,.2),g/2-.45,.78,-.355,p),b(g-.06,.62,.015,L,0,1.26,C,p);for(let z=0;z<18;z++)for(let F=0;F<6;F++)b(.008,.008,.002,S,-g/2+.1+z*(g-.2)/17,1+F*.1,C-.009,p,false);for(let z=0;z<5;z++)b(.008,.1,.008,S,-.35+z*.05,1.08,C-.03,p),b(.025,.025,.04,c(13840175,.5),-.35+z*.05,1.02,C-.03,p);for(let z=0;z<6;z++)b(.006,.16,.006,c(14212578,.3,.8),.15+z*.04,1.07,C-.03,p);[1.42,1.68].forEach(z=>{let F=new Pe;F.position.set(0,z,C-.17),F.rotation.x=-.18,p.add(F),b(g-.08,.012,.32,L,0,0,0,F),b(g-.08,.04,.012,L,0,.02,-.16,F);let H=Math.floor((g-.12)/.11);for(let $=0;$<H;$++){let J=-(H-1)*.055+$*.11;Ee(F,.1,.08,.26,I,J,.046,.01)}}),b(g-.08,.08,.06,L,0,1.93,C-.05,p);for(let z=0;z<4;z++)b(.05,.035,.005,S,-.4+z*.27,1.93,C-.082,p,false);b(g-.04,.05,.05,S,0,2.12,C-.45,p),b(g*.8,.03,.12,v,0,2.08,C-.45,p),b(g*.78,.005,.1,c(16777215,.3,0,{emissive:16777215,emissiveIntensity:.8}),0,2.064,C-.45,p,false),b(.4,.27,.025,N.black,-g/2+.35,1.25,C-.3,p),Oe(.37,.23,pe(re("OF MES")),-g/2+.35,1.25,C-.315,p,Math.PI),b(.025,.2,.025,S,-g/2+.35,1,C-.3,p),ho(p,-.05,.9175,-.2,.25,h===0),ho(p,.55,.9175,0,-.15,true),vs(p,-.6,.9175,-.15);{let z=new we(new vt(.42,.297),new _t({map:ys(h),roughness:.85}));z.rotation.set(-Math.PI/2,0,Math.PI+.08),z.position.set(.5,.9192,-.31),z.scale.setScalar(.88),z.receiveShadow=true,p.add(z);let F=new Pe;F.position.set(-.25,.9175,.1),F.rotation.y=Math.PI+.1,p.add(F),b(.25,.012,.16,c(2829617,.5,.2),0,.006,0,F);let H=new Pe;H.position.set(0,.012,.06),H.rotation.x=-1.05,F.add(H),b(.24,.33,.008,c(2829617,.5,.2),0,.165,0,H),b(.24,.025,.02,c(2829617,.5,.2),0,.012,.012,H);let $=new we(new vt(.21,.297),new _t({map:uo(h),roughness:.85}));$.position.set(0,.175,.0045),H.add($)}{let z=new Pe;z.position.set(.15,.9175,.22),z.rotation.y=Math.PI-.25,p.add(z);let F=c(1710878,.45,.2);b(.1,.012,.1,F,0,.006,0,z),q(.012,.012,.2,c(13225168,.3,.7),0,.11,0,z,10);let H=new Pe;H.position.set(0,.22,0),H.rotation.x=-.35,z.add(H),se(.3,.21,.012,F,0,0,0,H,.01);let $=re("GAMME RA"),J=new we(new vt(.28,.19),pe($,.8));J.position.z=.0065,H.add(J)}Ae(p,0,-f/2-.4,Math.min(g-.1,1.6),.7)});{let o=te(258,62,302,110,0,c(9409432,.6,.1),void 0,false),h=new Pe;h.scale.setScalar(.72),h.position.set(0,.763-.75*.72,-.02),o.add(h),Ae(o,0,l(48)/2+.4,.9,.6);let p=c(12896202,.35,.3),g=c(3816769,.5,.3),f=.75;b(.82,.05,.62,p,0,f+.025,.02,h),b(.56,.012,.42,c(10396584,.4,.6),.1,f+.056,.06,h);for(let C=0;C<7;C++)for(let z=0;z<5;z++)q(.006,.006,.002,g,-.14+C*.08,f+.063,-.1+z*.08,h,6);b(.2,.42,.14,p,-.24,f+.26,-.2,h);let v=b(.14,.5,.12,p,-.24,f+.66,-.24,h);v.rotation.x=.18;let S=b(.18,.16,.36,p,-.2,f+.94,-.08,h);S.rotation.x=-.35,b(.13,.08,.02,g,-.2,f+.86,.09,h);let T=new Pe;T.position.set(-.26,f+.3,.12),T.rotation.x=-.3,h.add(T),b(.3,.26,.04,g,0,0,0,T);let L=new we(new vt(.27,.21),new _t({map:re("Mesure 3D"),emissive:16777215,emissiveMap:re("Mesure 3D"),emissiveIntensity:.5}));L.position.z=.021,T.add(L),b(.12,.06,.1,p,.12,f+.09,.06,h),b(.03,.07,.04,c(14212578,.3,.8),.12,f+.155,.06,h);let I=new Pe;I.position.set(.22,f+.3,.12),I.rotation.z=.5,h.add(I),b(.22,.05,.06,g,0,0,0,I),b(.04,.12,.04,g,.06,-.07,0,I),q(.004,.004,.08,c(14212578,.3,.8),-.06,-.06,0,I,6),[-.07,0,.07].forEach(C=>q(.015,.015,.01,c(9075967,.3,.2,{emissive:5917951,emissiveIntensity:.8}),C,.026,0,I,10))}$e(303,62,347,110,1,{noDeco:true}),$e(347,62,391,110,-1,{noDeco:true}),lt(325,124,Math.PI),lt(280,124,Math.PI),lt(370,124,Math.PI);{let h=c(14212578,.25,.9),p=c(2763824,.85,.05),g=ne(369,86,0,false);b(.4,.1,.32,p,.28,.763+.05,-.22,g),b(.4,.004,.32,c(1842464,.35,.1),.28,.763+.102,-.22,g),b(.08,.03,.08,h,.2,.763+.12,-.24,g),b(.025,.36,.025,h,.2,.763+.32,-.26,g),b(.05,.04,.05,c(15909376,.45),.2,.763+.26,-.24,g),b(.06,.012,.012,h,.2,.763+.26,-.2,g),b(.04,.04,.06,c(10396584,.4,.7),.36,.763+.122,-.18,g),b(.17,.03,.1,c(3811868,.6),-.36,.763+.015,.2,g);for(let f=0;f<6;f++)b(.012,.008,.03,h,-.43+f*.025,.763+.034,.2,g)}{let h=c(14212578,.25,.9),p=ne(325,86,0,false),g=b(.25,.006,.022,h,-.33,.763+.004,.24,p);g.rotation.y=.2,b(.012,.006,.06,h,-.44,.763+.004,.25,p),b(.05,.012,.03,c(546,.6),-.3,.763+.009,.235,p);let f=new Pe;f.position.set(.33,.763+.01,.24),f.rotation.y=-.3,p.add(f),b(.06,.02,.012,c(2057158,.5),0,.01,0,f),q(.012,.012,.08,h,.06,.012,0,f,10).rotation.z=Math.PI/2,b(.08,.02,.08,c(2763824,.6),.36,.763+.01,-0,p),q(.008,.008,.18,h,.36,.763+.1,0,p,8),q(.025,.025,.012,h,.36,.763+.17,.03,p,16).rotation.x=Math.PI/2}{let o=ne(325,72,0,false);ye(o,.22,.12,.18,c(2057158,.5),-.12,.82,0),ye(o,.22,.12,.18,c(13840175,.5),.12,.82,0)}{let[o,h,p]=_e(393,58,483,126);kn(o,h,p,2.95)}te(483,62,527,140,1,N.tableVerte,void 0,true,["Réception · MES"]);{let o=ne(483.6,92,Math.PI/2,false),h=.004,p=P(900,700,(C,z,F)=>{C.fillStyle="#fff",C.fillRect(0,0,z,F),C.fillStyle="#1f63c6",C.fillRect(0,0,z,110),C.fillStyle="#ffcc00",C.fillRect(0,110,z,10),C.fillStyle="#fff",C.font="bold 62px Barlow Condensed, Arial Narrow, sans-serif",C.fillText("POSTE RÉCEPTION",30,78),[["1","Contrôle du bon de livraison","Quantités, références, état des colis"],["2","Contrôle qualité à réception","Échantillonnage, non-conformités → zone prison"],["3","Saisie de l’entrée dans le MES","Scan du code-barres, lot, date"],["4","Étiquetage","Étiquette Zebra sur chaque bac"],["5","Rangement Kardex","Le plateau se présente automatiquement"]].forEach(([$,J,fe],xe)=>{let ze=160+xe*104;C.fillStyle="#1f63c6",C.beginPath(),C.arc(70,ze+30,34,0,7),C.fill(),C.fillStyle="#fff",C.font="bold 40px Arial",C.fillText($,58,ze+44),C.fillStyle="#14213d",C.font="bold 34px Arial",C.fillText(J,124,ze+26),C.fillStyle="#5b6472",C.font="26px Arial",C.fillText(fe,124,ze+62)})}),g=new we(new vt(.9,.7),new _t({map:p,roughness:.6}));g.position.set(.12,1.62,h+.012),o.add(g),b(.94,.74,.01,c(14212578,.3,.8),.12,1.62,h+.004,o,false);let f=new Pe;f.position.set(.2,2.35,h+.03),o.add(f),b(.66,.4,.035,N.dark,0,0,0,f,false);let v=new we(new vt(.62,.35),pe(re("Réceptions du jour · 14 / 18 lignes"),.85));v.position.z=.019,f.add(v),b(.24,.32,.02,c(1710878,.5),-.6,1.45,h+.012,o,false),b(.21,.28,.004,c(16119280,.8),-.6,1.47,h+.024,o,false);let S=P(256,80,(C,z,F)=>{C.fillStyle="#ffcc00",C.fillRect(0,0,z,F),C.fillStyle="#111",C.font="bold 40px Arial",C.fillText("BL du jour",22,54)}),T=new we(new vt(.24,.075),new _t({map:S,roughness:.6}));T.position.set(-.6,1.665,h+.024),o.add(T);let L=P(256,256,(C,z,F)=>{C.fillStyle="#fff",C.beginPath(),C.arc(128,128,124,0,7),C.fill(),C.strokeStyle="#111",C.lineWidth=10,C.stroke();for(let H=0;H<12;H++){let $=H*Math.PI/6;C.lineWidth=H%3?4:9,C.beginPath(),C.moveTo(128+Math.cos($)*100,128+Math.sin($)*100),C.lineTo(128+Math.cos($)*116,128+Math.sin($)*116),C.stroke()}C.lineWidth=9,C.beginPath(),C.moveTo(128,128),C.lineTo(128+60*Math.cos(-.5),128+60*Math.sin(-.5)*-1),C.stroke(),C.lineWidth=5,C.beginPath(),C.moveTo(128,128),C.lineTo(128,40),C.stroke()}),I=new we(new Jr(.14,32),new _t({map:L,roughness:.5}));I.position.set(-.6,2.3,h+.02),o.add(I)}{let o=ne(505,101,0,false),h=.763;se(.2,.18,.26,c(2829617,.45,.2),-.12,h+.09,-.62,o,.03),b(.12,.004,.02,c(16119280,.8),-.12,h+.12,-.48,o,false),b(.11,.03,.003,c(16119280,.8),-.12,h+.105,-.488,o,false),b(.08,.02,.1,N.dark,.12,h+.01,-.55,o);{let f=new Pe;f.position.set(.12,h+.06,-.55),f.rotation.x=-.5,o.add(f),b(.035,.12,.04,c(16763904,.5),0,0,0,f),b(.06,.05,.07,c(1710878,.5),0,.08,.02,f)}let p=c(12094037,.85);ye(o,.34,.22,.28,p,.1,h+.11,0),[-1,1].forEach(f=>{let v=b(.34,.004,.13,p,.1,h+.25,f*.19,o,false);v.rotation.x=-f*.55});for(let f=0;f<4;f++)q(.03,.03,.06,c(10134445,.25,.9),.01+f*.06,h+.2,0,o,12);let g=b(.21,.003,.297,c(16316660,.8),-.15,h+.003,.1,o,false);g.rotation.y=.15,q(.025,.03,.05,c(13119788,.5),-.02,h+.025,.18,o,12),q(.012,.012,.05,N.dark,-.02,h+.07,.18,o,8)}lt(540,100,-Math.PI/2),lt(467,155,Math.PI);let pr=c(1842463,.75,.05),fo=c(1381912,.8,.05),ka=c(2303015,.75,.05);O(715,55,850,105),O(715,160,848,215),O(858,160,990,215),O(715,260,848,315),O(858,260,990,315),[[578,55,615,105],[625,58,660,105]].forEach(([o,h,p,g],f)=>{let[v,S,T]=_e(o,h,p,g);for(let L=0;L<(f?1:4);L++)mr(v,0,L*.145,0,L%2*.04);f&&(b(.7,.55,.5,N.card,0,.144+.275,-.28,v),b(.7,.4,.5,N.card,0,.144+.2,.28,v),b(.5,.3,.4,N.card,.02,.144+.55+.15,-.28,v))});{let[o,h,p]=_e(868,45,982,107),g=P(128,128,(T,L,I)=>{T.clearRect(0,0,L,I),T.strokeStyle="#d8dcdf",T.lineWidth=5;for(let C=0;C<=L;C+=32)T.beginPath(),T.moveTo(C,0),T.lineTo(C,I),T.stroke(),T.beginPath(),T.moveTo(0,C),T.lineTo(L,C),T.stroke()});g.wrapS=g.wrapT=us;let f=2.1,v=T=>{let L=g.clone();return L.repeat.set(T/.12,f/.12),L.needsUpdate=true,new _t({map:L,transparent:true,alphaTest:.4,side:vn,metalness:.6,roughness:.4})};[[0,p/2,h,0],[0,-p/2+.02,h,0],[-h/2,0,p,Math.PI/2],[h/2,0,p,Math.PI/2]].forEach(([T,L,I,C])=>{let z=new we(new vt(I,f),v(I));z.position.set(T,f/2+.05,L),z.rotation.y=C,z.castShadow=true,o.add(z)}),[[-h/2,-p/2],[h/2,-p/2],[-h/2,p/2],[h/2,p/2],[0,p/2],[-h/4,p/2],[h/4,p/2]].forEach(([T,L])=>b(.04,f+.05,.04,c(13159632,.35,.7),T,(f+.05)/2,L,o)),b(.3,.08,.03,c(13159632,.35,.7),.05,1.05,p/2+.02,o);let S=c(2052008,.45,.3);[-1,1].forEach(T=>[-1,1].forEach(L=>b(.05,2,.05,S,T*(h/2-.15),1,L*.25-.05,o))),[.35,.8,1.25,1.7].forEach((T,L)=>{b(h-.25,.03,.6,c(13081179,.8),0,T,-.05,o);for(let I=0;I<5;I++){let C=[2057158,12884579,15909376,13840175,9080985][(I+L)%5];{let z=.18+I*L%3*.06;Ee(o,.32,z,.4,c(C,.7),-h/2+.45+I*.42,T+.015+z/2,-.05)}}})}{let[o,h,p]=_e(1066,155,1090,205);b(h,2.2,p,N.dark,0,1.1,0,o)}{let o=ne(640,295),h=c(15906565,.38,.15),p=c(8357259,.65,.15),g=c(2303530,.5,.2),f=c(3817028,.45,.3),v=c(16777215,.3,0,{emissive:16777215,emissiveIntensity:.8});[-1,1].forEach(F=>{let H=F*.19;se(1.15,.06,.17,h,-.38,.06,H,o,.015),[-1,1].forEach(J=>b(1.1,.02,.012,h,-.38,.035,H+J*.08,o));let $=se(.14,.05,.17,h,-1,.05,H,o,.02);$.rotation.z=-.12,b(.3,.004,.08,f,-.75,.092,H,o,false),[-.92,-.74].forEach(J=>{let fe=q(.038,.038,.07,g,J,.04,H,o,14);fe.rotation.x=Math.PI/2})}),se(.1,.34,.6,h,.23,.22,0,o,.02);let S=se(.5,.44,.72,h,.53,.43,0,o,.07);se(.52,.24,.74,p,.54,.13,0,o,.06);let T=se(.18,.2,.74,p,.74,.14,0,o,.05);T.rotation.z=.35,[-1,1].forEach(F=>b(.012,.03,.11,v,.81,.24,F*.25,o,false)),se(.36,.03,.56,g,.55,.665,0,o,.012),b(.08,.01,.12,c(1710618,.3,.3),.66,.682,-.18,o,false),q(.025,.025,.015,c(13840175,.4),.68,.69,.24,o,14),se(.2,.62,.24,h,.38,.96,0,o,.06),se(.16,.3,.2,g,.37,.84,0,o,.03);let L=new Pe;L.position.set(.38,1.2,0),L.rotation.z=-.22,o.add(L),se(.07,.36,.08,g,0,.18,0,L,.025);let I=new Pe;I.position.y=.4,L.add(I),se(.1,.09,.2,f,0,0,0,I,.03),[-1,1].forEach(F=>{let H=new we(new si(.085,.022,10,24,Math.PI*1.2),f);H.position.set(0,.03,F*.15),H.rotation.set(0,Math.PI/2,F>0?-.5:Math.PI*1.3-.3),I.add(H)}),q(.035,.035,.05,c(13840175,.4),0,.07,0,I,16),q(.022,.022,.04,c(1223026,.4),.03,.06,.07,I,12);let C=new _t({map:P(512,80,(F,H,$)=>{F.clearRect(0,0,H,$),F.fillStyle="#1a1a1a",F.font="bold 58px Arial,sans-serif",F.fillText("JUNGHEINRICH",12,60)}),transparent:true});[-1,1].forEach(F=>{let H=new we(new vt(.34,.053),C);H.position.set(.55,.5,F*.362),H.rotation.y=F>0?0:Math.PI,o.add(H)});let z=new _t({map:P(64,256,(F,H,$)=>{F.fillStyle="#2a3a4a",F.fillRect(0,0,H,$),F.fillStyle="#5fd3c5",F.font="bold 30px Arial",F.save(),F.translate(44,230),F.rotate(-Math.PI/2),F.fillText("EJE 116",0,0),F.restore()})});[-1,1].forEach(F=>{let H=new we(new vt(.04,.2),z);H.position.set(.24,.95,F*.121),H.rotation.y=F>0?0:Math.PI,o.add(H)})}[[582,478,.04,.72],[582,509,-.03,.55]].forEach(([o,h,p,g])=>{let f=ne(o,h,p);mr(f,0,0,0);let v=[N.card,c(12884579,.9)];[[-.2,-.3,.38,.3,.5],[.2,-.3,.38,.3,.5],[-.2,.3,.38,.3,.5],[.2,.3,.38,.38,.5]].forEach(([S,T,L,I,C],z)=>b(L,I,C,v[z%2],S,.144+I/2,T,f)),b(.36,.22,.46,v[1],-.18,.144+.3+.11,-.12,f),g>.6&&b(.38,.2,.4,N.card,.18,.144+.38+.1,.2,f)}),ge(655,258,.8,c(2777e3,.7),"Magasinier");let Q=new _t({color:16251126,roughness:.25});{let o={PDCA:(f,v,S)=>{let T=["P","D","C","A"],L=["#1f63c6","#12a972","#f2c200","#e5484d"];for(let I=0;I<4;I++)f.fillStyle=L[I],f.beginPath(),f.moveTo(v,S),f.arc(v,S,44,I*Math.PI/2-Math.PI/2,(I+1)*Math.PI/2-Math.PI/2),f.fill();f.fillStyle="#fff",f.font="bold 22px sans-serif",[[14,-14],[14,24],[-28,24],[-28,-14]].forEach(([I,C],z)=>f.fillText(T[z],v+I,S+C))},Ishikawa:(f,v,S)=>{f.strokeStyle="#1a1a19",f.lineWidth=3,f.beginPath(),f.moveTo(v-60,S),f.lineTo(v+50,S);for(let T=0;T<3;T++)f.moveTo(v-50+T*32,S-36),f.lineTo(v-34+T*32,S),f.moveTo(v-50+T*32,S+36),f.lineTo(v-34+T*32,S);f.stroke(),f.fillStyle="#e5484d",f.fillRect(v+50,S-12,16,24)},Pareto:(f,v,S)=>{[60,42,26,16,10,6].forEach((T,L)=>{f.fillStyle="#1f63c6",f.fillRect(v-60+L*20,S+40-T,16,T)}),f.strokeStyle="#e5484d",f.lineWidth=3,f.beginPath(),[0,25,45,58,67,72].forEach((T,L)=>L?f.lineTo(v-52+L*20,S+30-T):f.moveTo(v-52,S+30)),f.stroke()},AMDEC:(f,v,S)=>{f.strokeStyle="#555",f.lineWidth=1.5;for(let T=0;T<5;T++)for(let L=0;L<4;L++)f.fillStyle=["#dfe8f7","#fff","#fff","#fde2e2"][L],f.fillRect(v-60+T*24,S-36+L*18,24,18),f.strokeRect(v-60+T*24,S-36+L*18,24,18)},"5S":(f,v,S)=>{["Trier","Ranger","Nettoyer","Standardiser","Respecter"].forEach((T,L)=>{f.fillStyle=["#e5484d","#f26b1d","#f2c200","#12a972","#1f63c6"][L],f.fillRect(v-64,S-44+L*18,14,14),f.fillStyle="#1a1a19",f.font="15px sans-serif",f.fillText(T,v-44,S-32+L*18)})},VSM:(f,v,S)=>{f.strokeStyle="#1a1a19",f.lineWidth=2;for(let T=0;T<3;T++)f.strokeRect(v-66+T*46,S-14,34,26),T<2&&(f.beginPath(),f.moveTo(v-30+T*46,S),f.lineTo(v-20+T*46,S),f.stroke());f.fillStyle="#f2c200",f.beginPath(),f.moveTo(v-50,S+40),f.lineTo(v-40,S+22),f.lineTo(v-30,S+40),f.fill(),f.strokeRect(v-66,S-44,132,16)},Kanban:(f,v,S)=>{["À faire","En cours","Fait"].forEach((T,L)=>{f.fillStyle="#1a1a19",f.font="bold 12px sans-serif",f.fillText(T,v-64+L*46,S-36);for(let I=0;I<3-L;I++)f.fillStyle=["#ffe27a","#9fd3ff","#b7f0c0"][L],f.fillRect(v-64+L*46,S-26+I*24,38,20)})},SMED:(f,v,S)=>{f.fillStyle="#e5484d",f.fillRect(v-64,S-28,128,18),f.fillStyle="#12a972",f.fillRect(v-64,S+6,50,18),f.fillStyle="#1f63c6",f.fillRect(v-12,S+6,30,18),f.fillStyle="#1a1a19",f.font="13px sans-serif",f.fillText("avant",v-64,S-34),f.fillText("après",v-64,S+40)},FIFO:(f,v,S)=>{for(let T=0;T<4;T++)f.fillStyle="#c49a63",f.fillRect(v-60+T*30,S-12,26,26);f.strokeStyle="#1a1a19",f.lineWidth=3,f.beginPath(),f.moveTo(v-66,S+30),f.lineTo(v+60,S+30),f.lineTo(v+50,S+22),f.stroke()},ABC:(f,v,S)=>{f.strokeStyle="#1a1a19",f.lineWidth=2,f.beginPath(),f.moveTo(v-60,S+40),f.lineTo(v-60,S-40),f.moveTo(v-60,S+40),f.lineTo(v+60,S+40),f.stroke(),f.strokeStyle="#1f63c6",f.lineWidth=3,f.beginPath(),f.moveTo(v-60,S+40),f.quadraticCurveTo(v-40,S-36,v+60,S-40),f.stroke(),f.fillStyle="#1a1a19",f.font="bold 14px sans-serif",f.fillText("A",v-44,S+34),f.fillText("B",v-6,S+34),f.fillText("C",v+34,S+34)},Flux:(f,v,S)=>{f.strokeStyle="#12a972",f.lineWidth=4,f.beginPath(),f.arc(v,S,36,0,Math.PI*1.6),f.stroke(),f.fillStyle="#12a972",f.beginPath(),f.moveTo(v+36,S-8),f.lineTo(v+46,S+8),f.lineTo(v+26,S+8),f.fill()},TRS:(f,v,S)=>{f.lineWidth=12,f.strokeStyle="#e3e5e7",f.beginPath(),f.arc(v,S+10,40,Math.PI,0),f.stroke(),f.strokeStyle="#12a972",f.beginPath(),f.arc(v,S+10,40,Math.PI,Math.PI*1.78),f.stroke(),f.fillStyle="#1a1a19",f.font="bold 18px sans-serif",f.fillText("78 %",v-22,S+8)},KPI:(f,v,S)=>{f.strokeStyle="#1f63c6",f.lineWidth=3,f.beginPath(),[20,10,16,2,-6,-14,-24].forEach((T,L)=>L?f.lineTo(v-60+L*20,S+T):f.moveTo(v-60,S+T)),f.stroke(),f.strokeStyle="#e5484d",f.setLineDash([5,4]),f.beginPath(),f.moveTo(v-60,S-10),f.lineTo(v+60,S-10),f.stroke(),f.setLineDash([])},QQOQCP:(f,v,S)=>{["Qui ?","Quoi ?","Où ?","Quand ?","Comment ?","Pourquoi ?"].forEach((T,L)=>{f.fillStyle="#1a1a19",f.font="14px sans-serif",f.fillText(T,v-60+L%2*66,S-26+Math.floor(L/2)*26)})}},h=[["QUALITÉ","#1f63c6",[["Roue de Deming","PDCA"],["Diagramme d’Ishikawa","Ishikawa"],["Pareto 80/20","Pareto"],["QQOQCP","QQOQCP"]]],["LEAN MANUFACTURING","#f26b1d",[["Les 5S","5S"],["Cartographie VSM","VSM"],["SMED","SMED"],["Kanban","Kanban"]]],["LOGISTIQUE","#12a972",[["FIFO","FIFO"],["Classement ABC","ABC"],["Flux tirés","Flux"],["AMDEC","AMDEC"]]],["PILOTAGE & INDICATEURS","#e5a400",[["TRS / OEE","TRS"],["Suivi des KPI","KPI"],["Kanban d’équipe","Kanban"],["PDCA au quotidien","PDCA"]]]],p=([f,v,S])=>P(2048,1024,(T,L,I)=>{T.scale(2,2),L/=2,I/=2,T.fillStyle="#fbfbfa",T.fillRect(0,0,L,I),T.fillStyle=v,T.fillRect(0,0,L,64),T.fillStyle="#fff",T.font='bold 40px "Barlow Condensed",sans-serif',T.fillText(f,24,46),S.forEach(([C,z],F)=>{let H=24+F*250,$=96;T.fillStyle="rgba(0,0,0,.12)",T.fillRect(H+5,$+5,226,380),T.fillStyle="#fff",T.fillRect(H,$,226,380),T.fillStyle=v,T.fillRect(H,$,226,44),T.fillStyle="#fff",T.font="bold 22px sans-serif",T.fillText(C,H+10,$+30,206),T.save(),T.translate(0,0),o[z](T,H+113,$+150),T.restore(),T.fillStyle="#c8ccd0";for(let J=0;J<7;J++)T.fillRect(H+16,$+246+J*15,194-J%3*40,4);T.fillStyle="#1a1a19",T.font="bold 14px sans-serif",T.fillText("BUT QLIO · IUT d’Évry",H+16,$+366)})}),g=(f,v,S,T,L=0)=>{let I=T.length,C=(v-f)/I,z=[];for(let F=0;F<I;F++){let H=ne(f+C*(F+.5),S,L),$=Math.min(2,l(C)-.12),J=p(T[F]);[-1,1].forEach(fe=>{b(.04,1.95,.04,N.leg,fe*($/2+.02),.975,0,H),b(.04,.03,.55,N.leg,fe*($/2+.02),.03,0,H),q(.03,.03,.03,N.dark,fe*($/2+.02),.03,.25,H,10),q(.03,.03,.03,N.dark,fe*($/2+.02),.03,-.25,H,10)}),b($+.04,1.04,.035,c(12172480,.4,.6),0,1.38,0,H),b($*.4,.025,.06,c(12172480,.4,.6),0,.85,.03,H),[1,-1].forEach(fe=>{let xe=new we(new vt($,1),fe>0?new _t({map:J,roughness:.35}):Q);xe.position.set(0,1.38,fe*.019),fe<0&&(xe.rotation.y=Math.PI),H.add(xe)}),z.push(H)}return z};g(600,990,348,h),o.SPC=(f,v,S)=>{f.strokeStyle="#e5484d",f.setLineDash([5,4]),f.lineWidth=1.5,[-30,30].forEach(T=>{f.beginPath(),f.moveTo(v-64,S+T),f.lineTo(v+64,S+T),f.stroke()}),f.setLineDash([]),f.strokeStyle="#1f63c6",f.lineWidth=2.5,f.beginPath(),[0,12,-8,18,-4,10,-20,6,2,-12].forEach((T,L)=>L?f.lineTo(v-60+L*13,S+T):f.moveTo(v-60,S+T)),f.stroke()},o.TPM=(f,v,S)=>{f.fillStyle="#1f63c6",f.fillRect(v-60,S+30,120,10);for(let T=0;T<5;T++)f.fillStyle=["#e5484d","#f26b1d","#f2c200","#12a972","#4ea1ff"][T],f.fillRect(v-56+T*24,S-30,16,60);f.fillStyle="#1a1a19",f.beginPath(),f.moveTo(v-66,S-30),f.lineTo(v,S-56),f.lineTo(v+66,S-30),f.fill()},o.MRP=(f,v,S)=>{f.strokeStyle="#1a1a19",f.lineWidth=2,f.strokeRect(v-20,S-46,40,20),[[-50,0],[0,0],[50,0]].forEach(([T])=>{f.strokeRect(v+T-18,S+10,36,18),f.beginPath(),f.moveTo(v,S-26),f.lineTo(v+T,S+10),f.stroke()})},o.SECU=(f,v,S)=>{f.fillStyle="#f2c200",f.beginPath(),f.moveTo(v,S-46),f.lineTo(v+50,S+38),f.lineTo(v-50,S+38),f.fill(),f.fillStyle="#1a1a19",f.font="bold 46px sans-serif",f.fillText("!",v-7,S+28)},o.EPI=(f,v,S)=>{[["#1f63c6",-40],["#1f63c6",0],["#1f63c6",40]].forEach(([T,L],I)=>{f.fillStyle=T,f.beginPath(),f.arc(v+L,S,18,0,7),f.fill(),f.fillStyle="#fff",f.font="bold 16px sans-serif",f.fillText(["👓","🧤","👞"][I]||"",v+L-9,S+6)})},o.Gantt=(f,v,S)=>{[[0,50,"#1f63c6"],[30,40,"#12a972"],[55,50,"#f26b1d"],[80,40,"#f2c200"]].forEach(([T,L,I],C)=>{f.fillStyle=I,f.fillRect(v-64+T,S-36+C*20,L,14)})},g(690,882,694,[["MAÎTRISE STATISTIQUE","#7b3fe4",[["Carte de contrôle","SPC"],["Capabilité Cp/Cpk","Pareto"],["Plan d’expériences","AMDEC"],["Analyse des causes","Ishikawa"]]],["MAINTENANCE & TPM","#e5484d",[["Les piliers TPM","TPM"],["TRS / OEE","TRS"],["SMED","SMED"],["Auto-maintenance","5S"]]],["SUPPLY CHAIN","#12a972",[["MRP / nomenclature","MRP"],["Kanban","Kanban"],["Flux tirés","Flux"],["Planning Gantt","Gantt"]]]],Math.PI);{let[f]=g(877.3,971.3,709.5,[["SÉCURITÉ & ERGONOMIE","#e5a400",[["Risques au poste","SECU"],["EPI obligatoires","EPI"],["Ergonomie","KPI"],["Arbre des causes","Ishikawa"]]]],Math.PI);f.rotation.y=Math.PI-Math.atan2(31,86.6)}g(968,1061,738,[["AMÉLIORATION CONTINUE","#0f6b6b",[["Roue PDCA","PDCA"],["Kaizen / 5S","5S"],["Suivi des KPI","KPI"],["Résolution de problèmes","Ishikawa"]]]],Math.PI)}[660,714.5,769,855.5,910,996.5].forEach(o=>te(o,358,o+52.5,385,0,N.tableVerte)),[[690,398],[870,398],[1012,398]].forEach(([o,h])=>lt(o,h,Math.PI)),[[838.5,881.75,"Niryo Ned · Robot 1"],[979.5,1022.75,"Niryo Ned · Robot 2"]].forEach(([o,h,p])=>{let g=ne(o,371.5,0,false),f=l(27);oe(g,0,0),he(g,0,-.04,Math.PI,.82);let v=ne(h,371.5,0,false);ae(v,-.2,0,f,p)});{let o=ne(698,371.5,0,false),h=.763,p=l(27),g=-p/2+.05;b(.07,.05,.09,N.dark,0,h-.01,g,o),q(.017,.017,.36,N.dark,0,h+.17,g,o,10);let f=b(.05,.03,.18,N.dark,.03,h+.32,g+.09,o);f.rotation.y=.35;let v=g+.24;b(.5,.31,.03,N.black,0,h+.32,v,o);let S=re("Étiquetage Zebra"),T=new we(new vt(.47,.28),new _t({map:S,emissive:16777215,emissiveMap:S,emissiveIntensity:.5}));T.position.set(0,h+.32,v+.016),o.add(T),b(.38,.015,.12,N.dark,0,h+.008,v+.2,o),b(.06,.02,.09,c(2829617,.5),.24,h+.01,v+.2,o),b(.18,.05,.18,c(2829617,.45,.3),.38,h+.025,-.05,o),b(.012,.004,.012,c(5153279,.3,0,{emissive:5153279,emissiveIntensity:1}),.32,h+.05,.04,o,false)}{let o=ne(674,368,0,false),h=.763,p=c(11843772,.4,.5),g=c(1908257,.55,.1);o.scale.setScalar(.75),o.position.y=h*.25,b(.27,.32,.48,p,.04,h+.16,0,o),b(.2,.3,.06,g,-.02,h+.15,.24,o),b(.08,.3,.06,g,-.12,h+.15,.21,o),b(.3,.035,.5,g,.03,h+.318,0,o),Oe(.06,.08,pe(re("ZEBRA","#1d4f91"),.8),-.12,h+.24,.242,o,0),b(.15,.012,.02,c(14212578,.3,.8),-.01,h+.17,.272,o),b(.005,.18,.28,c(2764083,.2,.3,{transparent:true,opacity:.55}),.177,h+.19,-.02,o,false);let f=q(.05,.05,.07,c(15887133,.5),.14,h+.2,-.05,o,16);f.rotation.z=Math.PI/2,b(.1,.002,.12,c(16777215,.8),-.01,h+.14,.33,o,false)}[[935,483],[1005,483],[935,535],[1005,535],[935,598],[1005,598]].forEach(([o,h],p)=>{let g=te(o,h,o+55,h+27,0,N.tableVerte);[-.3,.3].forEach((f,v)=>Me(o+27.5+f*44,h+13.5-22,Math.PI)),[-.3,.3].forEach((f,v)=>He(g,f,-.02,Math.PI,["VSM · ACE","Gantt projet","Analyse Pareto","Plan d’actions","KPI équipe","Simulation flux"][(p*2+v)%6]))});{let o=ne(1020,495,0,false);b(.25,.02,.18,N.black,0,.77,0,o)}{let o=te(597,428,643,668,0,c(13208139,.5,.05),void 0,false,["Supervision","MES CIMAG","Indicateurs","Planning OF"]),h=(v,S,T,L,I)=>{let C=new Pe;C.position.set(-.3,0,v),C.rotation.y=Math.PI/2,o.add(C);let z=new Pe;z.position.set(S,0,0),z.rotation.y=T,C.add(z),I&&(b(.07,.05,.09,N.dark,0,.75,-.04,z),q(.017,.017,.36,N.dark,0,.93,-.04,z,10)),b(.55,.34,.03,N.black,0,1.08,.04,z);let F=re(L),H=new we(new vt(.52,.31),new _t({map:F,emissive:16777215,emissiveMap:F,emissiveIntensity:.5}));return H.position.set(0,1.08,.056),z.add(H),C};h(-1.1,0,0,"MES CIMAG",true),b(.42,.015,.14,N.dark,.05,.765,-1.1,o).rotation.y=Math.PI/2;{let v=h(.1,0,0,"Supervision",false);h(.1,-.56,.3,"Indicateurs",false),h(.1,.56,-.3,"Planning OF",false);let S=new Pe;S.position.set(-.3,0,.1),o.add(S),b(.3,.015,.22,N.dark,-.02,.77,0,S),q(.025,.025,.3,N.dark,-.08,.92,0,S,12),b(.03,.04,1.5,N.dark,-.08,1.08,0,S),b(.42,.015,.14,N.dark,.08,.765,.1,o).rotation.y=Math.PI/2}let p=c(4018035,.45,.4);o.traverse(v=>{v.isMesh&&v.material===N.leg&&(v.material=p)}),He(o,.12,-.55,Math.PI/2,"Suivi OF"),[10215773,16765503,16752412,8377589,10215773,16765503].forEach((v,S)=>{let T=c(v,.15,0,{transparent:true,opacity:.75});ye(o,.26,.05,.34,T,-.3,.79+S*.06,-1.75)}),ye(o,.22,.13,.3,c(13840175,.5),-.28,.83,1),b(.21,.003,.29,c(16250866,.9),.2,.765,.55,o,false);let f=q(.17,.15,.62,c(1710878,.6),.2,.31,1.55,o,24);[-1.7,-.6,.5].forEach(v=>Me(657,548+v*44,Math.PI/2))}ge(662,540,-Math.PI/2,N.white,"Superviseur"),te(383,562,465,605,2,N.desk,0,true,["Cours QLIO","MES CIMAG"]),Ze(405,628,0),Ze(445,628,0);{let o=P(2048,1024,(g,f,v)=>{g.scale(2,2),f/=2,v/=2,g.fillStyle="#fbfbfa",g.fillRect(0,0,f,v),g.fillStyle="#0f6b6b",g.fillRect(0,0,f,64),g.fillStyle="#fff",g.font='bold 40px "Barlow Condensed",sans-serif',g.fillText("CARTOGRAPHIE DES PROCESSUS",24,46);let S=(L,I,C,z,F,H,$="#fff")=>{g.fillStyle=F,g.beginPath(),g.moveTo(L,I),g.lineTo(L+C-22,I),g.lineTo(L+C,I+z/2),g.lineTo(L+C-22,I+z),g.lineTo(L,I+z),g.lineTo(L+22,I+z/2),g.closePath(),g.fill(),g.fillStyle=$,g.font="bold 17px sans-serif",g.textAlign="center",g.fillText(H,L+C/2+6,I+z/2+6,C-40),g.textAlign="left"},T=(L,I,C,z,F)=>{g.strokeStyle=C,g.lineWidth=4,g.strokeRect(150,L,f-300,I),g.fillStyle=C,g.fillRect(150,L,f-300,30),g.fillStyle="#fff",g.font="bold 18px sans-serif",g.fillText(z,162,L+22),F.forEach((H,$)=>{let J=(f-340)/F.length;g.fillStyle="#fff",g.strokeStyle=C,g.lineWidth=2,g.fillRect(165+$*J,L+44,J-18,I-58),g.strokeRect(165+$*J,L+44,J-18,I-58),g.fillStyle="#1a1a19",g.font="15px sans-serif",g.textAlign="center",g.fillText(H,165+$*J+(J-18)/2,L+44+(I-58)/2+5,J-26),g.textAlign="left"})};T(84,110,"#7b3fe4","PROCESSUS DE MANAGEMENT",["Stratégie","Revue de direction","Amélioration continue","Audits"]),g.strokeStyle="#e5a400",g.lineWidth=4,g.strokeRect(150,212,f-300,150),g.fillStyle="#e5a400",g.fillRect(150,212,f-300,30),g.fillStyle="#fff",g.font="bold 18px sans-serif",g.fillText("PROCESSUS DE RÉALISATION",162,234),["Commande","Approvisionner","Produire","Contrôler","Livrer"].forEach((L,I)=>{let C=(f-330)/5;S(160+I*C,262,C-4,80,["#f26b1d","#3073f4","#e5484d","#12a972","#0f6b6b"][I],L)}),T(380,110,"#5b6578","PROCESSUS SUPPORT",["RH / Formation","Maintenance","Achats","Informatique / MES"]),[["EXIGENCES","CLIENTS",14],["SATISFACTION","CLIENTS",f-136]].forEach(([L,I,C])=>{g.fillStyle="#1f63c6",g.fillRect(C,180,122,190),g.fillStyle="#fff",g.font="bold 16px sans-serif",g.textAlign="center",g.fillText(L,C+61,265,116),g.fillText(I,C+61,288),g.textAlign="left"}),g.fillStyle="#1a1a19",g.font="bold 14px sans-serif",g.fillText("BUT QLIO · IUT d’Évry",24,v-12)}),h=ne(1039,348,0),p=Math.min(2,l(97.5)-.12);[-1,1].forEach(g=>{b(.04,1.95,.04,N.leg,g*(p/2+.02),.975,0,h),b(.04,.03,.55,N.leg,g*(p/2+.02),.03,0,h),q(.03,.03,.03,N.dark,g*(p/2+.02),.03,.25,h,10),q(.03,.03,.03,N.dark,g*(p/2+.02),.03,-.25,h,10)}),b(p+.04,1.04,.035,c(12172480,.4,.6),0,1.38,0,h),b(p*.4,.025,.06,c(12172480,.4,.6),0,.85,.03,h),[1,-1].forEach(g=>{let f=new we(new vt(p,1),g>0?new _t({map:o,roughness:.35}):Q);f.position.set(0,1.38,g*.019),g<0&&(f.rotation.y=Math.PI),h.add(f)})}{let o=[["LIGNE FEIGENBAUM","#2e7d32"],["LIGNE SHINGO","#e5a400"],["LIGNE ISHIKAWA","#1f63c6"],["LIGNE DEMING","#d32f2f"]],h=[["P","Planifier","#d32f2f"],["D","Déployer","#1f63c6"],["C","Contrôler","#2e7d32"],["A","Agir","#e5a400"]],p=([T,L],I)=>P(1600,1380,(C,z,F)=>{C.scale(2,2),z/=2,F/=2;let H=Bt=>(Math.sin(I*9.1+Bt*37.7)*4375.85%1+1)%1;C.fillStyle="#fbfbfa",C.fillRect(0,0,z,F),C.fillStyle=L,C.fillRect(24,14,330,44),C.fillStyle="#fff",C.font='bold 30px "Barlow Condensed",sans-serif',C.fillText(T,36,46),C.fillStyle="#1a1a19",C.font="bold 20px sans-serif",C.fillText("Point qualité · PDCA",z-250,44);let $=12,J=70,fe=(z-24)/2,xe=(F-82)/2;C.lineWidth=6,h.forEach(([Bt,ft,mt],Ot)=>{let cn=$+Ot%2*fe,hn=J+Math.floor(Ot/2)*xe;C.strokeStyle=mt,C.strokeRect(cn+6,hn+6,fe-12,xe-12),C.fillStyle=mt,C.font="bold 22px sans-serif",C.fillText(Bt+" · "+ft,cn+20,hn+36);for(let Ft=0;Ft<6;Ft++){let qt=cn+24+Ft%3*((fe-60)/3),me=hn+56+Math.floor(Ft/3)*130;if(!(H(Ot*10+Ft)<.25))if(H(Ot*7+Ft)<.35){C.fillStyle=["#fff59d","#ffcc80","#a5d6f7","#c5e1a5"][Ft%4],C.fillRect(qt,me,80,70),C.fillStyle="#555";for(let ce=0;ce<3;ce++)C.fillRect(qt+8,me+14+ce*16,60-ce*12,4)}else{if(C.fillStyle="#fff",C.fillRect(qt,me,100,105),C.strokeStyle="#9aa0a6",C.lineWidth=2,C.strokeRect(qt,me,100,105),C.fillStyle="#1f63c6",C.fillRect(qt,me,100,14),Ft%2){C.strokeStyle="#e5484d",C.lineWidth=3,C.beginPath();for(let ce=0;ce<7;ce++)C.lineTo(qt+8+ce*14,me+80-H(Ot+Ft+ce)*50);C.stroke()}else for(let ce=0;ce<5;ce++)C.fillStyle=ce%2?"#9aa0a6":"#4cc38a",C.fillRect(qt+10+ce*17,me+90-H(Ft+ce+Ot)*60,11,H(Ft+ce+Ot)*60);C.lineWidth=6}}});let ze=z/2,qe=J+xe,Lt=78;h.forEach(([Bt,,ft],mt)=>{let Ot=[Math.PI,1.5*Math.PI,.5*Math.PI,0][mt];C.fillStyle=ft,C.beginPath(),C.moveTo(ze,qe),C.arc(ze,qe,Lt,[Math.PI,1.5*Math.PI,0,.5*Math.PI][mt],[1.5*Math.PI,2*Math.PI,.5*Math.PI,Math.PI][mt]),C.fill(),C.fillStyle="#fff",C.font="bold 40px sans-serif",C.fillText(Bt,ze+[-1,1,-1,1][mt]*42-13,qe+[-1,-1,1,1][mt]*38+14)}),C.fillStyle="#fff",C.beginPath(),C.arc(ze,qe,22,0,7),C.fill()}),g=o.length,f=462,v=688,S=(v-f)/g;o.forEach((T,L)=>{let I=ne(f+S*(L+.5),694,Math.PI),C=Math.min(2,l(S)-.12),z=1;[-1,1].forEach(F=>{b(.04,1.95,.04,N.leg,F*(C/2+.02),.975,0,I),b(.04,.03,.55,N.leg,F*(C/2+.02),.03,0,I),q(.03,.03,.03,N.dark,F*(C/2+.02),.03,.25,I,10),q(.03,.03,.03,N.dark,F*(C/2+.02),.03,-.25,I,10)}),b(C+.04,1.04,.035,c(12172480,.4,.6),0,1.38,0,I),b(C*.4,.025,.06,c(12172480,.4,.6),0,.85,.03,I),[1,-1].forEach(F=>{let H=new we(new vt(C,1),F>0?new _t({map:p(T,L+1),roughness:.35}):Q);H.position.set(0,1.38,F*.019),F<0&&(H.rotation.y=Math.PI),I.add(H)})}),Ge("Point qualité",575,694,2.2)}{let o=ne(620,655,Math.PI/2,false),h=c(14672354,.45,.05),p=c(3422011,.5,.1),g=c(1447704,.5,.1),f=.765,v=.54,S=.5;b(v,.22,S,p,0,f+.11,0,o),[.06,.16].forEach(L=>b(v*.7,.006,.01,g,-.03,f+L,S/2+.002,o,false)),se(v,.2,S,h,0,f+.32,0,o,.02),b(v*.62,.05,S*.75,g,.07,f+.41,-.04,o),b(v*.66,.01,S*.8,g,.07,f+.39,-.05,o,false);let T=b(v*.42,.004,S*.5,c(16448250,.8),.08,f+.43,0,o,false);T.rotation.x=.12,se(.17,.08,S,h,-v/2+.085,f+.45,0,o,.015),b(.15,.05,.08,c(2829875,.4),-v/2+.09,f+.46,S/2-.03,o).rotation.x=-.5,Oe(.07,.025,pe(P(64,24,(L,I,C)=>{L.fillStyle="#8fb4c8",L.fillRect(0,0,I,C),L.fillStyle="#123",L.font="10px sans-serif",L.fillText("Prête",4,15)}),.6),-v/2+.065,f+.477,S/2-.012,o,0,-.5),q(.012,.012,.006,c(7323466,.4),-v/2+.07,f+.33,S/2+.003,o,14).rotation.x=Math.PI/2,b(.002,.36,S*.8,c(13225165,.5),v/2+.001,f+.2,0,o,false)}{let o=ne(498,620);q(.3,.3,.04,N.dark,0,1.08,0,o,32),q(.04,.04,1.06,N.leg,0,.53,0,o),q(.25,.25,.03,N.leg,0,.015,0,o)}let it=ct;it(410,694,Math.PI,"Écran prof 1"),it(990,725,Math.PI,"Écran prof 2"),it(553,205,-.85,"Écran prof 3");let Et={"5S":(o,h,p)=>{[["1","SEIRI","Trier","#e5484d"],["2","SEITON","Ranger","#f26b1d"],["3","SEISO","Nettoyer","#e5a400"],["4","SEIKETSU","Standardiser","#12a972"],["5","SHITSUKE","Respecter","#1f63c6"]].forEach(([f,v,S,T],L)=>{let I=24+L*198,C=96,z=182,F=390;o.fillStyle="#fff",o.fillRect(I,C,z,F),o.strokeStyle=T,o.lineWidth=4,o.strokeRect(I,C,z,F),o.fillStyle=T,o.fillRect(I,C,z,58),o.fillStyle="#fff",o.font="bold 40px sans-serif",o.fillText(f,I+12,C+43),o.font="bold 20px sans-serif",o.fillText(v,I+50,C+26),o.font="18px sans-serif",o.fillText(S,I+50,C+48);let H=I+z/2,$=C+170;if(o.strokeStyle="#1a1a19",o.lineWidth=5,o.fillStyle=T,L===0&&(o.strokeRect(H-45,$-30,90,80),o.beginPath(),o.moveTo(H-55,$-30),o.lineTo(H+55,$-30),o.stroke(),o.strokeStyle="#e5484d",o.lineWidth=8,o.beginPath(),o.moveTo(H-60,$-70),o.lineTo(H+60,$+70),o.moveTo(H+60,$-70),o.lineTo(H-60,$+70),o.stroke()),L===1&&(o.strokeRect(H-70,$-70,140,140),o.setLineDash([6,5]),o.lineWidth=3,o.strokeRect(H-50,$-50,18,90),o.beginPath(),o.arc(H+20,$-30,18,0,7),o.stroke(),o.strokeRect(H+5,$+5,50,14),o.setLineDash([]),o.fillRect(H-50,$-50,18,90)),L===2){o.beginPath(),o.moveTo(H-10,$-80),o.lineTo(H+10,$+20),o.stroke(),o.beginPath(),o.moveTo(H-30,$+20),o.lineTo(H+50,$+20),o.lineTo(H+60,$+70),o.lineTo(H-40,$+70),o.closePath(),o.fill(),o.stroke();for(let J=0;J<5;J++)o.beginPath(),o.moveTo(H-30+J*20,$+70),o.lineTo(H-34+J*20,$+86),o.stroke()}if(L===3){o.strokeRect(H-55,$-75,110,150);for(let J=0;J<4;J++)o.strokeStyle="#1a1a19",o.strokeRect(H-42,$-55+J*34,20,20),o.fillStyle="#c8ccd0",o.fillRect(H-12,$-48+J*34,50,7),o.strokeStyle=T,o.beginPath(),o.moveTo(H-40,$-45+J*34),o.lineTo(H-32,$-38+J*34),o.lineTo(H-20,$-58+J*34),o.stroke()}L===4&&(o.lineWidth=8,o.strokeStyle=T,o.beginPath(),o.arc(H,$,55,.3,Math.PI*1.7),o.stroke(),o.beginPath(),o.moveTo(H+55,$-38),o.lineTo(H+72,$-8),o.lineTo(H+38,$-8),o.closePath(),o.fill(),o.fillStyle="#1a1a19",o.font="bold 26px sans-serif",o.fillText("PDCA",H-34,$+10)),o.fillStyle="#c8ccd0";for(let J=0;J<5;J++)o.fillRect(I+16,C+280+J*18,z-32-J%2*40,6)})},Ishikawa:(o,h,p)=>{o.strokeStyle="#1a1a19",o.lineWidth=7,o.beginPath(),o.moveTo(60,300),o.lineTo(800,300),o.stroke(),o.fillStyle="#e5484d",o.beginPath(),o.moveTo(800,270),o.lineTo(830,300),o.lineTo(800,330),o.fill(),o.fillRect(834,240,160,120),o.fillStyle="#fff",o.font="bold 26px sans-serif",o.fillText("EFFET",870,286),o.font="18px sans-serif",o.fillText("Pièce non",866,314),o.fillText("conforme",866,336),[["Matière","#1f63c6"],["Méthode","#12a972"],["Machine","#f26b1d"],["Main-d’œuvre","#7b3fe4"],["Milieu","#e5a400"],["Mesure","#0f766e"]].forEach(([T,L],I)=>{let C=I<3,z=180+I%3*230,F=C?140:445;o.strokeStyle=L,o.lineWidth=5,o.beginPath(),o.moveTo(z,F),o.lineTo(z+120,300),o.stroke(),o.fillStyle=L,o.fillRect(z-70,C?F-50:F+6,150,44),o.fillStyle="#fff",o.font="bold 22px sans-serif",o.fillText(T,z-60,C?F-20:F+36),o.strokeStyle="#555",o.lineWidth=3;for(let H=1;H<3;H++){let $=z+H*40,J=F+(300-F)*H/3;o.beginPath(),o.moveTo($,J),o.lineTo($-70,J),o.stroke(),o.fillStyle="#c8ccd0",o.fillRect($-70,J-12,60,6)}})}},ht=new Pe;j.add(ht);{let o=j.children.length;pt(300,300,-Math.PI/2+.5,"Tableau 5S · Production","5S","Ishikawa · Analyse des causes","Ishikawa"),pt(380,365,-Math.PI/2-.45,"Ishikawa · Analyse des causes","Ishikawa","Tableau 5S · Production","5S"),pt(533,35,0,"Tableau 5S · Entrepôt","5S"),j.children.slice(o).filter(h=>h!==ht).forEach(h=>ht.add(h))}let Ct=new Pe;Ct.visible=false,j.add(Ct);let Mn=[],At={cur:"U",t:1},$n={U:["En U",30,3,6,8,37],I:["En ligne",30,3,6,14,34],L:["En L",30,3,6,11,33],T:["2 îlots",32,3,8,16,35]};{let o=j.children.length,h={x:387,y:393},p=new Pe;p.position.set(s(h.x),0,r(h.y)),p.rotation.y=-Math.PI/2,Ct.add(p);let g=(me,ce)=>[(me-1380)/1e3,(ce-1835)/1e3],f=c(1846090,.38,.55),v=c(2373209,.4,.5),S=c(1776670,.5,.2),T=c(14212578,.2,.9),L=new _t({map:P(512,400,(me,ce,Ue)=>{me.fillStyle="#b9bec4",me.fillRect(0,0,ce,Ue);for(let ke=0;ke<ce;ke+=7)me.fillStyle=`rgba(255,255,255,${.03+ke*37%11/200})`,me.fillRect(ke,0,3,Ue);me.fillStyle="#3a3f45";for(let ke=20;ke<ce-10;ke+=26)for(let st=20;st<Ue-10;st+=26)me.beginPath(),me.arc(ke,st,5,0,7),me.fill()}),roughness:.35,metalness:.75}),I=c(15922164,.6,.05),C=c(16777215,.3,0,{emissive:16777215,emissiveIntensity:1.2}),z=(me,ce,Ue)=>{q(.03,.03,.025,S,ce,.03,Ue,me,12).rotation.z=Math.PI/2,b(.04,.04,.04,v,ce,.07,Ue,me,false)};{let[me,ce]=g(-2100,-820),[Ue,ke]=g(4860,4490),st=new we(new vt(Ue-me,ke-ce),c(3120750,.6,0,{transparent:true,opacity:.16,depthWrite:false}));st.rotation.x=-Math.PI/2,st.position.set((me+Ue)/2,.012,(ce+ke)/2),p.add(st),[[me,(ce+ke)/2,.06,ke-ce],[Ue,(ce+ke)/2,.06,ke-ce],[(me+Ue)/2,ce,Ue-me,.06],[(me+Ue)/2,ke,Ue-me,.06]].forEach(([gt,je,tt,at])=>{let Tt=new we(new vt(tt,at),c(3120750,.5));Tt.rotation.x=-Math.PI/2,Tt.position.set(gt,.014,je),p.add(Tt)})}let F={},H=(me,ce,Ue,ke,st=0)=>(ce.position.set(Ue,ce.position.y,ke),ce.rotation.y=st,F[me]=ce,p.add(ce),ce),$=c(1447704,.42,.25),J=(me,ce,Ue,ke)=>{let je=new Pe;H(me,je,ce,Ue,ke),[-1,1].forEach(tt=>b(.81,.08,.04,f,0,.96,tt*(.63/2-.02),je)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([tt,at])=>{b(.04,.9,.04,f,tt*(.81/2-.05),.48,at*(.63/2-.05),je),z(je,tt*(.81/2-.05),at*(.63/2-.05))}),b(.81-.1,.04,.04,f,0,.25,0,je);for(let tt=0;tt<10;tt++){let at=q(.022,.022,.56,T,0,.985,0,je,10);at.rotation.x=Math.PI/2,at.position.x=-.81/2+.05+tt*(.81-.1)/9}return je},fe=Math.PI/2;[0,1,2].forEach(me=>{J("c"+me,.025+.81*me,-1.52,0),J("c"+(me+3),2.365,-.8+.81*me,fe),J("c"+(me+6),.025+.81*me,1.54,0)});let xe=(me,ce,Ue)=>{let ke=new Pe;H(me,ke,ce,Ue);let st=.63;[-1,1].forEach(tt=>{b(st,.08,.04,f,0,.96,tt*(st/2-.02),ke),b(.04,.08,st,f,tt*(st/2-.02),.96,0,ke)}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([tt,at])=>{b(.04,.9,.04,f,tt*(st/2-.05),.48,at*(st/2-.05),ke),z(ke,tt*(st/2-.05),at*(st/2-.05))}),b(st-.1,.04,.04,f,0,.25,0,ke),q(.06,.08,.06,S,0,.93,0,ke,20);let gt=new Pe;gt.position.y=.975,ke.add(gt),q(.29,.29,.02,$,0,0,0,gt,40);for(let tt=0;tt<9;tt++){let at=q(.02,.02,.5,T,0,.022,-.24+tt*.06,gt,10);at.rotation.z=Math.PI/2}let je=new we(new si(.29,.012,8,40),c(15909376,.5));je.rotation.x=Math.PI/2,je.position.y=.012,gt.add(je),Mn.push(gt)};xe("t0",2.365,-1.52),xe("t1",2.365,1.54);let ze=(me,ce)=>{let Ue=new Pe;Ue.position.y=1.007,F[me].add(Ue);let ke=770;se(ke/1e3,.02,590/1e3,L,0,0,0,Ue,.01),[-1,1].forEach(gt=>b(.02,.025,.14,S,gt*(ke/2e3-.02),.025,0,Ue));{let gt=c(1846090,.4,.5),je=c(13840175,.45),tt=c(10134445,.25,.9);[[-.3,-.16],[-.3,.16]].forEach(([at,Tt])=>{b(.06,.05,.06,gt,at,.035,Tt,Ue),b(.07,.012,.03,tt,at,.065,Tt,Ue)}),[[.3,-.18],[.3,.18]].forEach(([at,Tt],Cn)=>{b(.05,.02,.07,tt,at,.02,Tt,Ue),b(.012,.05,.012,tt,at,.05,Tt,Ue);let En=new Pe;En.position.set(at,.075,Tt),En.rotation.z=Cn?.5:-.5,Ue.add(En),b(.1,.012,.012,tt,0,0,0,En);let Ps=q(.012,.012,.05,je,.06,0,0,En,10);Ps.rotation.z=Math.PI/2})}if(ce){let gt=c(12107460,.3,.8),je=c(15909376,.5),tt=S;b(.5,.04,.04,gt,0,.035,-.08,Ue),b(.5,.04,.04,gt,0,.035,.12,Ue),b(.04,.04,.24,gt,-.2,.075,.02,Ue),b(.04,.04,.24,gt,.2,.075,.02,Ue),se(.16,.04,.24,je,-.05,.12,.02,Ue,.02),[[-.24,-.16],[.24,-.16],[-.24,.2],[.24,.2]].forEach(([at,Tt])=>{let Cn=q(.07,.07,.04,tt,at,.08,Tt,Ue,18);Cn.rotation.x=Math.PI/2})}};ze("c1",true),ze("c0",false),ze("c4",true),ze("c3",false),ze("c7",true),ze("c8",false);let qe=me=>P(512,330,(ce,Ue,ke)=>{ce.fillStyle="#0d1420",ce.fillRect(0,0,Ue,ke),ce.fillStyle="#ffcc00",ce.fillRect(0,0,Ue,40),ce.fillStyle="#111",ce.font="bold 24px Barlow Condensed,Arial",ce.fillText("INDICATEURS · POSTE P"+(me+1),14,29),[["Takt",600,"s"],["Cycle",[540,575,560][me],"s"],["OK 1er coup",[96,92,98][me],"%"],["TRS",[82,78,85][me],"%"]].forEach(([gt,je,tt],at)=>{let Tt=58+at*64;ce.fillStyle="#9fb0c8",ce.font="18px Inter,Arial",ce.fillText(gt,14,Tt+18),ce.fillStyle="#fff",ce.font="bold 30px Barlow Condensed,Arial",ce.fillText(je+" "+tt,14,Tt+50);let Cn=at<2?je/650:je/100,En=at===1?je<=600:je>=85;ce.fillStyle="#1f2a3c",ce.fillRect(170,Tt+14,320,26),ce.fillStyle=En?"#2fb36e":"#e8a020",ce.fillRect(170,Tt+14,320*Cn,26),at<2&&(ce.fillStyle="#ff5a4f",ce.fillRect(170+320*600/650,Tt+8,3,38))}),ce.fillStyle="#2fb36e",ce.beginPath(),ce.arc(Ue-26,20,9,0,7),ce.fill()}),Lt=re("OF MES"),Bt=re("GAMME RA"),ft=(me,ce,Ue,ke,st,gt)=>{let je=new Pe;H(me,je,ce,Ue,ke);let tt=.8;[-1,1].forEach(Tt=>{b(.045,1.755,.045,f,Tt*tt/2,.8775,0,je),b(.05,.04,.5,f,Tt*tt/2,.05,0,je),z(je,Tt*tt/2,.22),z(je,Tt*tt/2,-.22)}),b(tt+.05,.045,.045,f,0,1.755,0,je),b(tt-.04,.025,.06,v,0,1.73,.05,je),b(tt-.1,.006,.05,C,0,1.715,.05,je,false);let at=new Pe;at.position.set(0,1.12,.14),at.rotation.x=.35,je.add(at),b(.675,.015,.553*.6,$,0,0,0,at),b(.675,.04,.012,f,0,.02,.165,at);for(let Tt=0;Tt<4;Tt++)Ee(at,.14,.08,.2,[c(2057158,.5),c(13840175,.5),c(2057158,.5),c(15909376,.5)][Tt],-.24+Tt*.16,.045,0);b(.45,.02,.02,v,0,1.35,.05,je),b(.45,.02,.02,v,0,1.47,.05,je),[[-.2,st],[.2,qe(gt)]].forEach(([Tt,Cn])=>{let En=new Pe;En.position.set(Tt,1.5,.08),En.rotation.x=-.15,En.rotation.y=-Tt*.5,je.add(En),b(.36,.24,.025,S,0,0,0,En);let Ps=new we(new vt(.33,.21),pe(Cn,.8));Ps.position.z=.013,En.add(Ps)})};ft("p0",.835,-2.215,0,Lt,0),ft("p1",3.04,.01,-fe,Bt,1),ft("p2",.835,2.215,Math.PI,Bt,2);let mt=(me,ce,Ue)=>{let ke=new Pe;H(me,ke,ce,Ue);let st=.9,gt=1.107;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([je,tt])=>{b(.04,1.35,.04,f,je*(st/2-.02),.675,tt*(gt/2-.02),ke),z(ke,je*(st/2-.05),tt*(gt/2-.05))}),[.35,.75,1.15].forEach((je,tt)=>{let at=new Pe;at.position.set(0,je,0),at.rotation.z=-.16,ke.add(at),b(st-.04,.02,gt-.04,$,0,0,0,at);for(let Tt=0;Tt<4;Tt++)Ee(at,.28,.12,.24,[c(2057158,.5),c(13840175,.5),c(15909376,.5)][tt],0,.07,-gt/2+.16+Tt*.26)})};mt("r0",-2.93,-1.282),mt("r1",-2.93,.018),mt("r2",-2.93,1.318);let Ot=(me,ce,Ue,ke)=>{let st=new Pe;H(me,st,ce,Ue),se(1,.03,1,$,0,.975,0,st,.01),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([gt,je])=>{b(.04,.95,.04,f,gt*.46,.48,je*.46,st),z(st,gt*.46,je*.46)}),b(.92,.03,.92,v,0,.25,0,st),ke===0&&(b(.3,.004,.21,c(16316660,.8),-.15,.993,.1,st,false),se(.12,.1,.16,c(3817285,.5),.25,1.04,-.2,st,.02)),ke===1&&[[-.25,-.2],[.2,.15]].forEach(([gt,je])=>q(.12,.12,.06,c(2763824,.6),gt,1.02,je,st,22)),ke===2&&b(.4,.25,.3,c(12094037,.85),.1,1.115,0,st)};Ot("b0",-.98,-1.535,0),Ot("b1",-.98,.01,1),Ot("b2",-.98,1.555,2),[["o0",553,.835,-.935,Math.PI],["o1",600,1.77,.01,fe],["o2",559,.835,.955,0]].forEach(([me,ce,Ue,ke,st])=>{let gt=ge(ce,390,0,N.hv,null);gt.parent.remove(gt),H(me,gt,Ue,ke,st)});let cn={};Object.keys(F).forEach(me=>cn[me]=[F[me].position.x,F[me].position.z,F[me].rotation.y]);let hn={c0:[-2.43,-.2,0],c1:[-1.62,-.2,0],c2:[-.81,-.2,0],c3:[0,-.2,fe],c4:[.81,-.2,fe],c7:[1.62,-.2,0],c8:[2.43,-.2,0],p0:[-1.62,-.895,0],p1:[.81,-.895,0],p2:[1.62+0,-.895,0],o0:[-1.62,.385,Math.PI],o1:[.81,.385,Math.PI],o2:[1.62,.385,Math.PI],r0:[-1.5,-2,fe],r1:[-.1,-2,fe],r2:[2.6,-1.5,0],b0:[-2.2,1.6,0],b1:[-.6,1.6,0],b2:[1,1.6,0]};hn.p2=[2.43,-.895,0],hn.o2=[2.43,.385,Math.PI],hn.p1=[.81,-.895,0];let Ft={c0:[-2.6,-1.6,0],c1:[-1.79,-1.6,0],c2:[-.98,-1.6,0],c3:[-.17,-1.6,fe],c4:[.64,-1.6,fe],t0:[1.36,-1.6,0],c5:[1.36,-.88,fe],c7:[1.36,-.07,fe],c8:[1.36,.74,fe],p0:[-1.79,-2.295,0],p1:[.64,-2.295,0],p2:[2.055,-.07,-fe],o0:[-1.79,-1.015,Math.PI],o1:[.64,-1.015,Math.PI],o2:[.765,-.07,fe],r0:[-2.93,0,0],r1:[-2.93,1.3,0],r2:[2.9,1.6,0],b0:[-1.5,.4,0],b1:[-.3,.4,0],b2:[-.3,1.7,0]},qt={c0:[-2,-1.5,0],c1:[-1.19,-1.5,0],c2:[-.38,-1.5,0],c3:[-1.6,1.3,fe],c4:[-.79,1.3,fe],c6:[.02,1.3,0],c7:[.83,1.3,0],c8:[1.64,1.3,0],p0:[-1.19,-2.195,0],p1:[-.79,1.995,Math.PI],p2:[.83,1.995,Math.PI],o0:[-1.19,-.915,Math.PI],o1:[-.79,.715,0],o2:[.83,.715,0],r0:[2.95,-1.9,0],r1:[2.95,-.75,0],r2:[2.95,.4,0],b0:[.6,-.9,0],b1:[1.8,-.9,0],b2:[-2.5,-.2,0]};At.LAY={U:cn,I:hn,L:Ft,T:qt},At.MOD=F,j.children.slice(o).filter(me=>me!==Ct).forEach(me=>Ct.attach(me)),Object.values(At.MOD).forEach(me=>{me.userData.p0=[me.position.x,me.position.z,me.rotation.y,1],me.userData.p1=me.userData.p0.slice()}),Ct.traverse(me=>{let ce=ue.indexOf(me);ce>=0&&ue.splice(ce,1)})}let Gt=Ge("Lean Lab · ligne modulable",387,393,1.6,"Ligne d'assemblage Lean de véhicules pédagogiques, entièrement modulable (modules sur roulettes). Les étudiants y testent plusieurs configurations, relèvent les indicateurs de performance qu'ils ont eux-mêmes définis (temps de cycle, en-cours, TRS, qualité) et appliquent les principes du Lean manufacturing : flux pièce à pièce, équilibrage, 5S, standardisation.");Gt.hide=true;{let p=ne(800,600,0,true),g=c(1846090,.38,.55),f=c(1447704,.42,.25),v=c(15909376,.5);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([z,F])=>{b(.045,.93,.045,g,z*.76,.465,F*.41,p),q(.035,.035,.03,c(1776670,.5),z*.76,.02,F*.41,p,12)}),[-1,1].forEach(z=>{b(1.55,.045,.045,g,0,.3,z*.41,p),b(.045,.045,.8,g,z*.76,.3,0,p)}),se(1.62,.03,.92,f,0,.945,0,p,.01),b(1.4,.004,.04,v,0,.962,-.4,p,false),b(1.4,.004,.04,v,0,.962,.4,p,false),b(.04,.7,.04,g,.7,1.31,-.38,p);let S=b(.5,.03,.03,g,.47,1.64,-.38,p);q(.02,.02,.08,c(13840175,.4),.23,1.6,-.38,p,12);let T=new Pe;T.position.set(-.62,1.15,-.35),T.rotation.x=-.5,p.add(T),b(.26,.18,.02,c(1776670,.5),0,0,0,T);let L=new Pe;L.position.set(0,.962,0),L.rotation.y=Math.PI/2,p.add(L);let I=new Pe;I.position.set(1.75,0,-.2),I.rotation.y=.5,p.add(I);let C={mn:[-.36507686972618103,24637789465487003e-21,-.6860289573669434],mx:[.36450040340423584,.584604799747467,.7452222108840942],g:[{c:[.8,.75,.75],nv:4383,nt:9257,i32:false,o:0},{c:[.8,.8,.8],nv:2715,nt:5808,i32:false,o:81844},{c:[.35,.35,.35],nv:14808,nt:35418,i32:false,o:132984},{c:[.7,0,0],nv:13726,nt:29599,i32:false,o:434340},{c:[.8,.8,.95],nv:2805,nt:5978,i32:false,o:694292},{c:[.9,.9,.95],nv:5077,nt:11476,i32:false,o:746992},{c:[.95,.95,.95],nv:1520,nt:5247,i32:false,o:846312},{c:[.7,.7,.7],nv:367,nt:851,i32:false,o:886916},{c:[1,1,1],nv:1501,nt:3739,i32:false,o:894228},{c:[.25,.25,.25],nv:548,nt:1155,i32:false,o:925672},{c:[0,0,0],nv:13377,nt:27349,i32:false,o:935892},{c:[.85,.65,.15],nv:178,nt:256,i32:false,o:1180252},{c:[.15,.15,.15],nv:3856,nt:7726,i32:false,o:1182856},{c:[.25,0,.25],nv:419,nt:1066,i32:false,o:1252348},{c:[.3,.3,.3],nv:783,nt:1653,i32:false,o:1261260},{c:[.7,.6,.55],nv:89,nt:194,i32:false,o:1275880},{c:[.6,.6,.6],nv:133,nt:278,i32:false,o:1277580},{c:[.75,.2,.2],nv:157,nt:333,i32:false,o:1280048},{c:[.45,.45,.5],nv:109,nt:240,i32:false,o:1282992},{c:[1,0,0],nv:294,nt:505,i32:false,o:1285088},{c:[.1,.1,.1],nv:1380,nt:3046,i32:false,o:1289884},{c:[.9,.9,.9],nv:313,nt:632,i32:false,o:1316440},{c:[.05,.05,.05],nv:125,nt:263,i32:false,o:1322112},{c:[1,.1,.1],nv:168,nt:251,i32:false,o:1324444},{c:[0,.5,1],nv:95,nt:190,i32:false,o:1326960},{c:[.85,.85,.85],nv:116,nt:244,i32:false,o:1328672},{c:[.2,.2,.2],nv:175,nt:406,i32:false,o:1330832},{c:[.45,.15,.15],nv:344,nt:756,i32:false,o:1334320},{c:[.65,.7,.75],nv:94,nt:188,i32:false,o:1340920},{c:[.95,.9,.6],nv:124,nt:262,i32:false,o:1342612}]};Promise.resolve(window.VEHICULE_ESSAIS).then(z=>{let F=atob(z.trim()),H=new ArrayBuffer(F.length),$=new Uint8Array(H);for(let xe=0;xe<F.length;xe++)$[xe]=F.charCodeAt(xe);let J=C.mn,fe=C.mx;C.g.forEach(xe=>{let ze=new Uint16Array(H,xe.o,xe.nv*3),qe=new Float32Array(xe.nv*3);for(let me=0;me<xe.nv*3;me++){let ce=me%3;qe[me]=J[ce]+ze[me]/65535*(fe[ce]-J[ce])}let Lt=xe.o+(xe.nv*6+3&-4),Bt=xe.i32?new Uint32Array(H,Lt,xe.nt*3):new Uint16Array(H,Lt,xe.nt*3),ft=new en;ft.setAttribute("position",new fn(qe,3)),ft.setIndex(new fn(Bt.slice(),1)),ft.computeVertexNormals();let mt=xe.c,Ot=mt[0]+mt[1]+mt[2],cn=mt[0]>.5&&mt[1]<.3,hn=mt[2]>mt[0]+.2,Ft=cn?{color:13637660,roughness:.42,metalness:.05}:hn?{color:10467071,roughness:.5,metalness:.1}:Ot>1.9?{color:14278114,roughness:.3,metalness:.75}:Ot>1.2?{color:10133670,roughness:.4,metalness:.5}:Ot>.6?{color:2829359,roughness:.7,metalness:.05}:{color:1315862,roughness:.85,metalness:0},qt=new _t({...Ft,side:vn});[L,I].forEach(me=>{let ce=new we(ft,qt);ce.castShadow=true,ce.receiveShadow=true,me.add(ce)})}),_.shadowMap.needsUpdate=true}).catch(z=>console.warn("vehicule",z))}Ge("Véhicule · banc de test",800,600,1.9,"Véhicule pédagogique posé à hauteur d'homme sur un banc : support d'essais, de mesures et de contrôle pour les projets qualité et data de la zone ACE.");let ut=[],Ms=new _t({color:4054122,emissive:4054122,emissiveIntensity:1.6});oi(135,693),oi(240,693);let Ki=[[1020,135],[700,135],[480,170],[255,200],[255,480],[480,440],[480,250],[700,240],[1020,240],[1055,188],[1020,135]].map(([o,h])=>new Se(s(o),r(h))),Rn,bi,an=Ki,Ei=[[1020,135],[700,135],[480,170],[255,200],[255,226],[540,232],[700,240],[1020,240],[1055,188],[1020,135]].map(([o,h])=>new Se(s(o),r(h)));bs(an),ut.forEach((o,h)=>{o.d=h*bi/ut.length;let p=Pn(o.d);o.g.position.set(p.x,0,p.z),o.ry=p.h,o.g.rotation.y=p.h});let ai=new Pe;ai.visible=false,j.add(ai),Ni([[172,570],[340,125],[420,140]],15022389,false),Ni([[185,568],[355,138],[425,148]],15022389,false,.032),Ni([[190,552],[348,140],[425,142]],16750592,true,.034),Ni([[200,545],[362,128],[428,134]],9159498,true,.036),Ni([[372,115],[575,495]],9159498,true,.038),Ni([[188,570],[570,525]],16750592,true,.04),Ge("Flux physique Souche 2",262,335,.3),Ge("Flux Souche 1",385,540,.3),Mt.forEach(([o,h,p,g,f,v])=>{/CTRL|Magasin|Prison/.test(o)?Ge(o+(h?" · "+h:""),(p+f)/2,(g+v)/2,1.2):yt(o,h,p,g,f,v)}),[["Scie",78,78],["Imprimantes 3D Prusa CORE One",62,200],["Presse mécanique",97,312],["Centre d'usinage Rosilio C250",74,414],["Tour CNC Rosilio TCN310",71,563],["Stockeur vertical Kardex",438,92],["ASS1",111,694],["ASS2",201,694],["Palettiers 3 m",782,80],["Robot mobile Omron LD (AIV)",693,195],["Transpalette",640,295],["Supervision",620,548],["Bureau prof",424,583],["Imprimante laser A3",620,655],["Table haute",498,620],["Armoire haute",1078,180],["Tables 120×60",970,560],["Tablette tactile",1020,495],["Poste réception",505,101],["Niryo Ned · robot 1",860,371],["Niryo Ned · robot 2",1001,371],["Zone ACE · Analytics Center of Excellence",760,520],["Écran prof 1",410,694],["Écran prof 2",990,725],["Écran prof 3",553,205],["Tableau 5S / Ishikawa",300,300],["Ishikawa / 5S",380,365],["Tableau 5S · Entrepôt",533,35],["Cartographie des processus",1039,348],["Tableaux Lean & indicateurs",795,348],["Tableaux MSP · TPM · Supply",786,694],["Sécurité & ergonomie",924,709],["Amélioration continue",1014,738],["Palettes de composants",582,494],["Poste MES · préparation",170,68],["Poste MES · impression 3D",126,182],["Poste MES · presse",77,307],["Poste MES · usinage",165,377],["Poste MES · tournage",165,510]].forEach(([o,h,p])=>Ge(o,h,p,1.2));{let o=ot.find(h=>h.t.startsWith("Robot mobile"));o&&(o.aiv=1)}E.add(new Aa(15002879,9208436,.5));let Jn=new oo(16773340,2.1);Jn.position.set(-9,20,-8),Jn.castShadow=true,Object.assign(Jn.shadow.camera,{left:-15,right:15,top:11,bottom:-11,near:4,far:45}),Jn.shadow.mapSize.set(2048,2048),Jn.shadow.bias=-25e-5,Jn.shadow.normalBias=.06,Jn.shadow.radius=2,E.add(Jn);let Vc=new oo(13623551,.45);Vc.position.set(12,9,14),E.add(Vc);let Ga=[];j.updateMatrixWorld(true),ue.forEach(o=>{let h=new Mi().setFromObject(o);h.max.y>.3&&Ga.push(h)}),dt.forEach(([o,h,p,g])=>Ga.push(new Mi(new G(o-p/2,0,h-g/2),new G(o+p/2,3,h+g/2))));{let o=new Set([nt,Qe,ai,Ct,ht,...ut.map(g=>g.g)]),h=new Map,p=[];j.traverse(g=>{if(!g.isMesh)return;for(let S=g;S;S=S.parent)if(o.has(S))return;let f=g.material.uuid+(g.castShadow?"s":"");h.has(f)||h.set(f,{m:g.material,c:g.castShadow,g:[]});let v=g.geometry.index?g.geometry.toNonIndexed():g.geometry.clone();for(let S of Object.keys(v.attributes))["position","normal","uv"].includes(S)||v.deleteAttribute(S);v.applyMatrix4(g.matrixWorld),h.get(f).g.push(v),p.push(g)}),p.forEach(g=>g.parent.remove(g));for(let{m:g,c:f,g:v}of h.values()){let S=bf(v);if(!S)continue;let T=new we(S,g);T.castShadow=f,T.receiveShadow=true,g.transparent&&(T.renderOrder=1),j.add(T)}}let Wc={uCam:{value:new G},uTgt:{value:new G},uCut:{value:0},uMargin:{value:2.2},uR:{value:1.3}};{let o=new Set;E.traverse(h=>{if(!h.isMesh||h===Fe||h===We)return;(Array.isArray(h.material)?h.material:[h.material]).forEach(g=>{o.has(g)||!g.isMeshStandardMaterial&&!g.isMeshBasicMaterial||(o.add(g),g.onBeforeCompile=f=>{Object.assign(f.uniforms,Wc),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;uniform vec3 uCam,uTgt;uniform float uCut,uMargin,uR;`).replace("void main() {",`void main() {
  if(uCut>.5&&vWP.y>1.05){vec3 ab=uTgt-uCam;float L=length(ab);float t=dot(vWP-uCam,ab)/(L*L);float s=t*L;
   if(s>.2&&s<L-uMargin){float d=length(vWP-(uCam+ab*t));float r=uR*(.55+.45*smoothstep(0.,6.,s));
    if(d<r)discard;}}`)})})})}let Es=(o,h)=>Ga.some(p=>o>p.min.x-.28&&o<p.max.x+.28&&h>p.min.z-.28&&h<p.max.z+.28),jt=new wn(50,innerWidth/innerHeight,.05,200),Si=new ar(-1,1,1,-1,.1,200),Hn=jt,Vt="iso",ln=new lo(jt,_.domElement);ln.enableDamping=true,ln.dampingFactor=.07,ln.zoomToCursor=true,ln.zoomSpeed=1.2,ln.rotateSpeed=.7,ln.panSpeed=1,ln.screenSpacePanning=false,ln.maxPolarAngle=1.52,ln.minDistance=1.2,ln.maxDistance=45;let Gn=new lo(Si,_.domElement);Gn.enableRotate=false,Gn.enableDamping=true,Gn.dampingFactor=.08,Gn.zoomToCursor=true,Gn.screenSpacePanning=true,Gn.enabled=false,Gn.minZoom=.5,Gn.maxZoom=6;let Ie={x:s(800),z:r(610),yaw:0,pitch:-.05,tyaw:0,tpitch:-.05,vx:0,vz:0,push:0},bn=null;document.getElementById("m-top").onclick=()=>li("top"),document.getElementById("m-iso").onclick=()=>li("iso"),document.getElementById("m-walk").onclick=()=>li("walk"),document.getElementById("t-inf").onclick=o=>{let h=!Ct.visible;Ct.visible=h,ht.visible=!h,Gt.hide=!h,ot.filter(p=>/^Tableau 5S \/ Ishikawa|^Ishikawa \/ 5S/.test(p.t)).forEach(p=>p.hide=h),o.currentTarget.classList.toggle("on",h),Tf(),h&&infLayout(At.cur,true),bs(h?Ei:an),_.shadowMap.needsUpdate=true,h&&(Vt==="top"&&li("iso"),$i(new G(s(387)+6.5,7.5,r(393)+6.5),new G(s(387),.6,r(393))))},window.infLayout=function(o,h){if(!At.LAY[o])return;At.cur=o,At.t=0;let p=At.LAY[o];Object.entries(At.MOD).forEach(([f,v])=>{let S=v.userData;S.p0=[v.position.x,v.position.z,v.rotation.y,v.scale.x<.01?0:1];let T=p[f];S.p1=T?[T[0],T[1],T[2],1]:[v.position.x,v.position.z,v.rotation.y,0],h&&T&&(S.p0=[T[0],T[1],T[2],0],v.scale.setScalar(.001)),T&&S.p0[3]===0&&(S.p0[0]=T[0],S.p0[1]=T[1],S.p0[2]=T[2])}),document.querySelectorAll("#lay .lb button").forEach(f=>f.classList.toggle("on",f.dataset.k===o));let g=$n[o];document.getElementById("lkpi").innerHTML=`<tr><td>Temps de cycle véhicule</td><td>≈ ${g[1]} min</td></tr><tr><td>Opérateurs</td><td>${g[2]}</td></tr><tr><td>En-cours (plateaux)</td><td>${g[3]}</td></tr><tr><td>Déplacements / cycle</td><td>≈ ${g[4]} m</td></tr><tr><td>Surface au sol</td><td>≈ ${g[5]} m²</td></tr>`},document.querySelectorAll("#lay .lb button").forEach(o=>o.onclick=()=>infLayout(o.dataset.k)),infLayout("U");let qc=(o,h)=>{let p=document.getElementById(o);p.onclick=()=>{h.visible=!h.visible,p.classList.toggle("on",h.visible)}};qc("t-lab",Ke),qc("t-flux",ai);let Ss=true;document.getElementById("t-anim").onclick=o=>{Ss=!Ss,o.target.classList.toggle("on",Ss)};let nn={on:false,fx:new za(_,{defaultThickness:.0024,defaultColor:[.12,.12,.15],defaultAlpha:.9}),cache:new Map,orig:new Map,bubbles:new Pe};{let o=new Uint8Array([90,90,90,255,170,170,170,255,255,255,255,255]);nn.grad=new ga(o,3,1,Bn),nn.grad.minFilter=nn.grad.magFilter=un,nn.grad.needsUpdate=true;let h=(p,g,f,v)=>{let S=document.createElement("canvas");S.width=512,S.height=256;let T=S.getContext("2d");T.fillStyle="#fff",T.strokeStyle="#15161a",T.lineWidth=8,T.beginPath(),T.ellipse(256,110,236,92,0,0,7),T.fill(),T.stroke(),T.beginPath(),T.moveTo(200,190),T.lineTo(170,250),T.lineTo(250,196),T.fill(),T.stroke(),T.fillStyle="#fff",T.fillRect(196,180,60,14),T.fillStyle="#15161a",T.font='bold 46px "Barlow Condensed",sans-serif',T.textAlign="center",p.split(`
`).forEach((C,z,F)=>T.fillText(C,256,118+(z-(F.length-1)/2)*50));let L=new fs(S);L.colorSpace=Zt;let I=new ma(new Yr({map:L,depthTest:false}));I.scale.set(2.6,1.3,1),I.position.set(s(g),v,r(f)),I.renderOrder=20,nn.bubbles.add(I)};nn.bubbles.visible=false,E.add(nn.bubbles)}document.getElementById("t-bd").onclick=()=>Zc(!nn.on),Zc(true);let gr=document.getElementById("zl"),Kc={Entrepôt:"#3073f4",ACE:"#12a972",Prison:"#e5484d",Production:"#f26b1d",Assemblage:"#f26b1d","Contrôle (CTRL)":"#ffcc00",Magasin:"#3073f4"};Mt.forEach(([o,h,p,g,f,v])=>{let S=document.createElement("button"),T=document.createElement("i");T.style.setProperty("--c",Kc[o]||"#ffcc00"),S.style.setProperty("--c",Kc[o]||"#ffcc00"),S.append(T,{"Préparation des bruts":"Bruts","Contrôle (CTRL)":"Contrôle"}[o]||o),S.title=o,gr.append(S),S.onclick=()=>{gr.querySelectorAll(".on").forEach(z=>z.classList.remove("on")),S.classList.add("on"),lh(o,h);let L=s((p+f)/2),I=r((g+v)/2),C=Math.max(l(f-p),l(v-g));if(Vt==="walk"){let z=[[0,1],[1,0],[-1,0],[0,-1]].map(([F,H])=>[L+F*(l(f-p)/2+.9),I+H*(l(v-g)/2+.9)]).find(([F,H])=>!Es(F,H)&&Math.abs(F-le)<be/2-.4&&Math.abs(H-de)<Ne/2-.4)||[L,I];Ie.x=z[0],Ie.z=z[1],Ie.yaw=Ie.tyaw=Math.atan2(-(L-z[0]),-(I-z[1])),Ie.pitch=Ie.tpitch=-.15,Ie.vx=Ie.vz=0}else{Vt==="top"&&li("iso");let z=Ef(o,p,g,f,v);$i(z[0],z[1])}}});{let o=document.createElement("button"),h=document.createElement("i");o.style.setProperty("--c","#2f9e6e"),h.style.setProperty("--c","#2f9e6e");let p=document.createElement("em");p.className="new",p.textContent="NEW",o.append(h,"Lean Lab",p),o.title="Lean Lab · ligne d’assemblage modulable",gr.append(o),o.onclick=()=>{gr.querySelectorAll(".on").forEach(g=>g.classList.remove("on")),o.classList.add("on"),Ct.visible||document.getElementById("t-inf").click(),lh("Lean Lab","ligne modulable"),Vt==="walk"?(Ie.x=s(387)+3.2,Ie.z=r(393),Ie.yaw=Ie.tyaw=Math.PI/2,Ie.pitch=Ie.tpitch=-.2,Ie.vx=Ie.vz=0):(Vt==="top"&&li("iso"),$i(new G(s(387)+6.5,7.5,r(393)+6.5),new G(s(387),.6,r(393))))}}let Vn={};addEventListener("keydown",o=>{Vn[o.code]=1,Vt==="walk"&&/Arrow/.test(o.code)&&o.preventDefault()}),addEventListener("keyup",o=>Vn[o.code]=0);let ci=null,po=false,hi=_.domElement;document.addEventListener("pointerlockchange",()=>{po=document.pointerLockElement===hi,document.body.classList.toggle("locked",po)}),hi.addEventListener("pointerdown",o=>{if(Vt==="walk"){ci={x:o.clientX,y:o.clientY,x0:o.clientX,y0:o.clientY,t:performance.now()};try{hi.setPointerCapture(o.pointerId)}catch{}}});let $c=(o,h)=>{Ie.tyaw-=o*.0025,Ie.tpitch=Math.max(-1.2,Math.min(1.2,Ie.tpitch-h*.0025))};hi.addEventListener("pointermove",o=>{Vt==="walk"?po?$c(o.movementX,o.movementY):ci&&($c(o.clientX-ci.x,o.clientY-ci.y),ci={x:o.clientX,y:o.clientY}):(Va=o.clientX,Wa=o.clientY)}),addEventListener("pointerup",o=>{Vt==="walk"&&ci&&!sn.on&&Math.hypot(o.clientX-ci.x0,o.clientY-ci.y0)<7&&performance.now()-ci.t<500&&(Ts.setFromCamera(new Se(o.clientX/innerWidth*2-1,-(o.clientY/innerHeight)*2+1),Hn),Ts.ray.intersectPlane(Jc,ui)&&Math.hypot(ui.x-Ie.x,ui.z-Ie.z)<25&&(Ie.goal={x:ui.x,z:ui.z},Oi.position.set(ui.x,.03,ui.z),Oi.visible=true)),ci=null}),hi.addEventListener("wheel",o=>{Vt==="walk"&&(o.preventDefault(),Ie.push=(Ie.push||0)-Math.sign(o.deltaY)*.9)},{passive:false});let Ts=new Ia,Jc=new Fn(new G(0,1,0),0),ui=new G,Oi=new we(new Ea(.18,.26,32),new zn({color:16763904,transparent:true,opacity:.9,depthWrite:false}));Oi.rotation.x=-Math.PI/2,Oi.visible=false,E.add(Oi),hi.addEventListener("dblclick",o=>{if(Vt==="walk"||(Ts.setFromCamera(new Se(o.clientX/innerWidth*2-1,-(o.clientY/innerHeight)*2+1),Hn),!Ts.ray.intersectPlane(Jc,ui)))return;Vt==="top"&&li("iso");let h=jt.position.clone().sub(ln.target).setLength(Math.min(9,jt.position.distanceTo(ln.target)));$i(ui.clone().add(h),ui.clone())});let Va=-1e4,Wa=-1e4;hi.addEventListener("pointerleave",()=>{Va=Wa=-1e4});let fi={};document.querySelectorAll("#pad button").forEach(o=>{let h=o.dataset.k;o.onpointerdown=p=>{p.preventDefault(),p.stopPropagation(),fi[h]=1,o.classList.add("on");try{o.setPointerCapture(p.pointerId)}catch{}},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>{fi[h]=0,o.classList.remove("on")},o.oncontextmenu=p=>p.preventDefault()});let jc=o=>Mt.find(h=>h[0]===o),Xa=innerWidth<innerHeight?Math.min(1.7,1.1*innerHeight/innerWidth/1.3):1,xr=(o,h,p,g=-.35,f=.75)=>{p*=Xa;let v=new G(s(o),0,r(h));return[v.clone().add(new G(Math.sin(g)*Math.cos(f),Math.sin(f),Math.cos(g)*Math.cos(f)).multiplyScalar(p)),v]},di=(o,h,p,g=.8,f=0)=>xr(o,h,p,Math.atan2(s(552)-s(o),r(390)-r(h))+f,g),ws=[{c:"Accueil",t:"Bienvenue dans l'usine 4.0",x:"Un atelier école de 430 m², connecté de bout en bout. Suivons une commande, de son lancement numérique jusqu'au produit fini, et voyons ce qui en fait une usine 4.0… et déjà 5.0.",v:xr(552,390,24,-.2,.85)},{c:"4.0 · Pilotage",t:"Tout part du MES CIMAG",ph:"photos/supervision.jpg",r:[588,420,685,675],x:"La commande est saisie dans le MES CIMAG. Il crée les ordres de fabrication et les lance automatiquement sur les bons postes. Le superviseur suit tout en temps réel sur le triple écran : avancement des OF, TRS, alertes qualité.",v:di(620,548,8,.75)},{c:"4.0 · Logistique",t:"L'entrepôt piloté par BEXT",ph:"photos/entrepot.jpg",x:"Le logiciel de gestion d'entrepôt BEXT sait à chaque instant ce qui est en stock et à quel emplacement. Il génère les missions de préparation : plus de recherche à l'aveugle, chaque mouvement est scanné et tracé.",v:di(820,190,14,.8),z:"Entrepôt"},{c:"4.0 · Réception",t:"Réception et stockeur Kardex",x:"Chaque livraison est scannée, contrôlée puis enregistrée. Le stockeur vertical Kardex applique le principe « le produit vient à l'homme » : le bon plateau se présente à hauteur de travail. Moins de pas, moins de port de charge : c'est déjà de l'ergonomie 5.0.",v:di(455,100,7,.8),z:"Magasin"},{c:"4.0 · Logistique",t:"Les robots Omron s'occupent de l'approvisionnement",ph:"photos/omron.jpg",r:[690,118,1e3,152],x:"Les robots mobiles autonomes Omron LD livrent les bacs aux postes sans rail ni bande au sol. Ils se repèrent avec leur lidar, recalculent leur trajet et partagent les allées avec les opérateurs en toute sécurité. L'humain est libéré des tâches de transport.",v:xr(830,135,8,-1.45,.5)},{c:"4.0 · Fabrication",t:"Les OF arrivent sur les postes",ph:"photos/poste-mes.jpg",x:"Sur chaque poste, l'écran du MES CIMAG affiche l'ordre de fabrication du moment : instructions, plan, quantités. L'opérateur scanne, produit, déclare. C'est la fin du papier, et chaque pièce est tracée.",v:di(110,80,6.5,.85),z:"Préparation des bruts"},{c:"4.0 · Fabrication",t:"Machines connectées",ph:"photos/cu-c250.jpg",r:[36,380,112,600],x:"Le centre d'usinage Rosilio C250 et le tour TCN-310 sont pilotés par commande numérique. Leurs états remontent au MES : on calcule le TRS et on détecte les arrêts en direct.",v:di(74,480,8,.6),z:"Production"},{c:"4.0 · Fabrication",t:"Fabrication additive",ph:"photos/impression3d.jpg",x:"Les imprimantes 3D passent du fichier numérique à la pièce : prototypes, gabarits et outillages produits à la demande, sans stock ni délai fournisseur.",v:di(70,200,5.5,.8),z:"Impression 3D"},{c:"5.0 · Assemblage",t:"Assemblage en réalité augmentée DIOTA",ph:"photos/assemblage.jpg",x:"Au poste d'assemblage, la solution DIOTA superpose la gamme au produit réel en réalité augmentée : chaque étape, chaque vis, chaque couple de serrage s'affiche au bon endroit. L'opérateur est guidé, les erreurs sont évitées, et la formation devient immédiate.",v:di(160,690,6.5,.85),z:"Assemblage"},{c:"4.0 · Qualité",t:"Contrôle et traçabilité",ph:"photos/controle.jpg",x:"Le palpeur 3D mesure les pièces et les résultats sont enregistrés dans le MES. Toute pièce non conforme part en prison avec une alerte. La qualité est pilotée par la donnée.",v:di(325,86,6.5,.8),z:"Contrôle (CTRL)"},{c:"4.0 · Données",t:"ACE · Analytics Center of Excellence",ph:"photos/ace-niryo.jpg",x:"Les données du MES et de BEXT sont analysées ici : gouvernance des données, tableaux de bord de BI, optimisation des performances. Les cobots Niryo permettent aussi de s'initier à la robotique collaborative.",v:di(900,560,14,.95),z:"ACE"},{c:"5.0 · Humain",t:"Le point qualité et le lean",r:[520,640,630,735],ph:"photos/point-qualite.jpg",x:"Les tableaux PDCA, 5S et Ishikawa rappellent que la technologie ne remplace pas l'équipe : on y résout les problèmes ensemble, au plus près du terrain.",v:di(575,680,9,.8)},{c:"Lean · Aujourd’hui",t:"La zone centrale aujourd’hui",r:[275,245,499,541],x:"Au cœur de l’usine, la zone centrale accueille aujourd’hui les tableaux 5S et Ishikawa des projets d’amélioration continue. C’est ici que va s’installer la prochaine grande nouveauté de l’usine…",v:[new G(s(387)+6.5,7.5,r(393)+6.5),new G(s(387),.6,r(393))]},{c:"Lean · Nouveau",t:"Le Lean Lab arrive",r:[275,245,499,541],inf:1,lay:"U",x:"Une ligne d’assemblage Lean de véhicules pédagogiques prend place : modules sur roulettes, plateaux tournants, potences avec écrans MES / DIOTA et indicateurs. Les étudiants y appliquent les principes du Lean : flux pièce à pièce, équilibrage, 5S, standardisation.",v:[new G(s(387)+6.5,7.5,r(393)+6.5),new G(s(387),.6,r(393))]},{c:"Lean · Modulable",t:"Une ligne, plusieurs implantations",r:[275,245,499,541],inf:1,cyc:1,dur:14,x:"Tout est mobile : en quelques minutes, la ligne passe en ligne droite, en L, en 2 îlots ou en U. Pour chaque configuration, les étudiants mesurent les indicateurs qu’ils ont définis (temps de cycle, en-cours, déplacements, surface) et choisissent la meilleure.",v:[new G(s(387)+4,9.5,r(393)+5.5),new G(s(387),.4,r(393))]},{c:"Industrie 5.0",t:"L'humain au centre",x:"L'industrie 5.0 ajoute trois priorités au numérique. L'humain d'abord : réalité augmentée, cobots, stockeur ergonomique. La durabilité : moins de rebuts et de déplacements. La résilience : des données en temps réel pour réagir vite. C'est ce que les étudiants QLIO apprennent ici.",v:xr(552,390,22,.4,.8)},{c:"Fin de visite",t:"À vous de jouer",x:"Prenez les commandes : vue de dessus, vue 3/4 ou balade à hauteur d'homme pour explorer l'usine à votre rythme.",v:xr(552,390,24,.25,.85)}],qa=o=>{let h=document.createElement("canvas");h.width=h.height=256,o(h.getContext("2d"));let p=new fs(h);return p.colorSpace=Zt,p},Ya=o=>new zn({transparent:true,depthWrite:false,blending:Ko,side:vn,color:16763955,...o}),Qc=Ya({map:qa(o=>{o.shadowColor="#fff",o.shadowBlur=34,o.strokeStyle="#fff",o.lineWidth=10,o.beginPath(),o.roundRect(34,34,188,188,18),o.stroke(),o.shadowBlur=0,o.fillStyle="rgba(255,255,255,.24)",o.fill(),o.lineWidth=4,o.stroke()})}),eh=Ya({map:qa(o=>{let h=o.createLinearGradient(0,256,0,0);h.addColorStop(0,"rgba(255,255,255,.55)"),h.addColorStop(.12,"rgba(255,255,255,.28)"),h.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=h,o.fillRect(0,0,256,256)})}),th=Ya({map:qa(o=>{let h=o.createRadialGradient(128,128,0,128,128,128);h.addColorStop(0,"rgba(255,255,255,.55)"),h.addColorStop(.55,"rgba(255,255,255,.25)"),h.addColorStop(.8,"rgba(255,255,255,.6)"),h.addColorStop(.86,"rgba(255,255,255,.08)"),h.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=h,o.fillRect(0,0,256,256)})}),Wn=new Pe;Wn.visible=false,E.add(Wn);let Ji=new we(new vt(1,1),Qc);Ji.rotation.x=-Math.PI/2,Ji.position.y=.03,Ji.renderOrder=6,Wn.add(Ji);let nh=[0,1,2,3].map(()=>{let o=new we(new vt(1,1),eh);return o.renderOrder=6,o.visible=false,o}),ji=new we(new vt(1,1),th);ji.rotation.x=-Math.PI/2,ji.position.y=.035,ji.renderOrder=6,Wn.add(ji);let Af=ws.map((o,h)=>{let p=document.createElement("button");return p.title=o.t,p.setAttribute("aria-label","Étape "+(h+1)+" : "+o.t),p.onclick=()=>yr(h),document.getElementById("dots").append(p),p}),Nt={on:false,i:0,t:0,play:true,dur:11},_r=document.getElementById("tour"),$a=()=>{let o=document.getElementById("tr-play");o.textContent=Nt.play?"Pause":"Lecture",_r.querySelector(".bar i").style.animationPlayState=""};document.getElementById("m-tour").onclick=()=>Nt.on?Ka():Rf(),document.getElementById("tr-prev").onclick=()=>yr(Nt.i-1),document.getElementById("tr-next").onclick=()=>yr(Nt.i+1),document.getElementById("tr-play").onclick=()=>{Nt.play=!Nt.play,$a()},document.getElementById("tr-x").onclick=Ka,hi.addEventListener("pointerdown",()=>{Nt.on&&Nt.play&&(Nt.play=false,$a())});let vr=new Pe;vr.visible=false,E.add(vr);let pi=[],ih=c(12597547,.5),Cf=c(657928,.05,.2,{transparent:true,opacity:.85});mi(640,180,"Carton dans l’allée","Seiton · ranger","Un carton traîne au milieu de l'allée de circulation : risque de chute et l'AIV est bloqué.",o=>{b(.6,.45,.45,N.card,0,.23,0,o);let h=b(.4,.3,.35,N.card,.35,.15,.25,o);h.rotation.y=.6}),mi(925,328,"Palette qui dépasse du palettier","Seiton · ranger","Une palette dépasse dans l'allée au lieu d'être à son emplacement : elle gêne le passage et peut tomber.",o=>{let h=new Pe;o.add(h),h.rotation.y=.35,b(1,.14,.8,N.wood,0,.07,0,h),b(.9,.6,.7,N.card,0,.44,0,h)}),mi(212,468,"Opérateur sans EPI","Shitsuke · rigueur","Cet opérateur travaille en production sans gilet ni lunettes de protection : les équipements de protection individuelle sont obligatoires.",o=>{let h=c(11549256,.8),p=c(2831426,.8);[-.1,.1].forEach(v=>q(.07,.06,.82,p,v,.41,0,o,10));let g=new we(new $r(.2,.42,4,12),h);g.position.y=1.17,g.scale.z=.65,g.castShadow=true,o.add(g),[-.27,.27].forEach(v=>q(.05,.045,.6,h,v,1.13,0,o,10));let f=new we(new ps(.12,16,12),N.skin);f.position.y=1.6,o.add(f),o.rotation.y=-1.2}),mi(150,330,"Flaque d’huile","Seiso · nettoyer","Une fuite d'huile sous la presse n'a pas été nettoyée : risque de glissade et signe d'une machine à inspecter.",o=>{let h=new we(new Jr(.45,24),Cf);h.rotation.x=-Math.PI/2,h.position.y=.015,h.scale.set(1.3,.8,1),o.add(h)}),mi(118,462,"Clé oubliée au sol","Seiton · ranger","Un outil traîne par terre au lieu d'être sur son tableau d'outils : on perd du temps à le chercher et on risque de trébucher.",o=>{let h=q(.025,.025,.45,N.steel,0,.03,0,o,8);h.rotation.z=Math.PI/2,h.rotation.y=.5;let p=b(.1,.03,.08,N.steel,.21,.03,-.12,o);p.rotation.y=.5}),mi(870,690,"Extincteur au sol","Shitsuke · rigueur","L'extincteur est posé par terre, loin de son support : en cas d'incendie, personne ne le trouvera.",o=>{let h=q(.09,.09,.55,ih,0,.1,0,o,16);h.rotation.z=Math.PI/2,q(.03,.03,.1,N.black,.32,.1,0,o,8).rotation.z=Math.PI/2}),mi(345,610,"Poubelle qui déborde","Seiso · nettoyer","La poubelle déborde et des déchets traînent autour : le poste n'est pas propre.",o=>{q(.2,.17,.5,N.dark,0,.25,0,o,16);for(let h=0;h<7;h++){let p=new we(new ba(.07,0),N.white);p.position.set(Math.cos(h)*(.1+h*.05),h<3?.55:.05,Math.sin(h*2)*(.1+h*.04)),o.add(p)}}),mi(300,470,"Câble en travers du passage","Seiri · trier","Une rallonge traverse l'allée : risque de chute. Ce qui n'est pas utile au poste doit être retiré.",o=>{let h=q(.02,.02,3.2,c(16742912,.6),0,.02,0,o,6);h.rotation.z=Math.PI/2,h.rotation.y=.2}),mi(505,98,"Pièce non conforme mal placée","Seiri · trier","Une pièce marquée en rouge (non conforme) est restée au magasin au lieu d'être déposée dans le bac rouge.",o=>{b(.35,.25,.3,ih,0,.99,0,o),b(.2,.12,.01,N.white,0,1.02,.16,o)}),mi(770,445,"Chaise renversée","Seiton · ranger","Une chaise renversée au milieu de la zone ACE : chaque chose doit avoir sa place.",o=>{let h=new Pe;o.add(h),h.rotation.z=Math.PI/2,h.position.y=.24,b(.46,.07,.46,N.black,0,0,0,h),b(.44,.5,.05,N.black,0,.3,.22,h),q(.03,.03,.42,N.leg,0,-.24,0,h)});let sn={on:false,t0:0,miss:0,hint:0,found:0},mo=document.getElementById("game"),go=document.getElementById("toast"),sh=0,xo=(o,h,p)=>{go.innerHTML="";let g=document.createElement("b");g.textContent=o;let f=document.createElement("p");f.textContent=h,go.append(g,f),go.className=p?"show ok":"show",clearTimeout(sh),sh=setTimeout(()=>go.className="",p?5500:1800)},If=()=>{try{return+localStorage.getItem("qlio5s")||0}catch{return 0}},ja=()=>(performance.now()-sn.t0)/1e3|0,oh=o=>`${o/60|0}:${String(o%60).padStart(2,"0")}`,Lf=()=>Math.max(0,sn.found*100-sn.miss*10-sn.hint*50+(sn.found===pi.length?Math.max(0,300-ja()):0));document.getElementById("m-game").onclick=()=>sn.on?Ja():rh(),document.getElementById("g-x").onclick=Ja,document.getElementById("g-again").onclick=rh,document.getElementById("g-hint").onclick=()=>{let o=pi.find(p=>!p.found);if(!o||!sn.on)return;sn.hint++;let h=o.g.position;Vt==="walk"?xo("Indice","Regardez près de la flèche jaune.",true):$i(new G(h.x-3.5,7,h.z+6.5),h.clone(),.8),Za(h.x,h.z,1.4,1.4),setTimeout(()=>{Nt.on||(Wn.visible=false)},6e3)};let Mr=null;hi.addEventListener("pointerdown",o=>{Mr={x:o.clientX,y:o.clientY,l:po}}),hi.addEventListener("pointerup",o=>{!sn.on||!Mr||o.button>0||Math.hypot(o.clientX-Mr.x,o.clientY-Mr.y)>6||(Vt==="walk"?Mr.l?el(innerWidth/2,innerHeight/2):o.pointerType!=="mouse"&&el(o.clientX,o.clientY):el(o.clientX,o.clientY))}),addEventListener("resize",()=>{yo=-1,_.setSize(innerWidth,innerHeight),jt.aspect=innerWidth/innerHeight,jt.updateProjectionMatrix(),Xc()});let _o=new Ca,ah=0,tl=0,yo=0,As=document.getElementById("tip"),gi=new G,br=document.getElementById("hs"),yn=document.getElementById("pop"),Qi=null,nl={"Lean Lab":"Ligne d'assemblage Lean de véhicules pédagogiques, entièrement modulable (modules sur roulettes). Les étudiants y testent plusieurs configurations, relèvent les indicateurs de performance qu'ils ont eux-mêmes définis (temps de cycle, en-cours, TRS, qualité) et appliquent les principes du Lean manufacturing : flux pièce à pièce, équilibrage, 5S, standardisation.","Préparation des bruts":"Débit à la scie des barres brutes et préparation de la matière avant fabrication.","Impression 3D":"Fabrication additive (Prusa CORE One) : prototypes, gabarits et outillages.",Production:"Presse, centre d’usinage et tour CNC. Les OF sont lancés automatiquement par le MES CIMAG sur les postes.",Assemblage:"Postes ASS1 et ASS2, guidés par la réalité augmentée DIOTA.",Entrepôt:"Géré par le logiciel BEXT (stock et emplacements en temps réel). Palettiers, transpalette et robots Omron qui approvisionnent les postes.",ACE:"Analytics Center of Excellence : gouvernance des données, outils de BI, optimisation des performances. Robots Niryo, point qualité, supervision.",Prison:"Pièces non conformes bloquées en attente de décision qualité.","Contrôle (CTRL)":"Contrôle qualité des pièces : mesure, comparaison au plan, enregistrement.",Magasin:"Poste de réception et stockeur vertical Kardex : contrôle, saisie MES, étiquetage, rangement."},Nf=Mt.map(([o,h,p,g,f,v])=>({t:o+(h?" · "+h:""),d:nl[o]||"",v:new G(s(o==="ACE"?720:(p+f)/2),.15,r(o==="ACE"?560:o==="Entrepôt"?320:(g+v)/2))}));[].forEach(o=>{if(!o.d)return;let h=document.createElement("button");h.title=o.t,h.setAttribute("aria-label",o.t),h.onpointerdown=p=>p.stopPropagation(),h.onclick=p=>{if(p.stopPropagation(),Qi===o){Rs();return}Qi=o,yn.querySelector("b").textContent=o.t,yn.querySelector("p").textContent=o.d,yn.hidden=false,br.querySelectorAll(".on").forEach(g=>g.classList.remove("on")),h.classList.add("on")},o.hb=h,br.appendChild(h)}),yn.querySelector(".x").onclick=Rs,yn.onpointerdown=o=>o.stopPropagation(),addEventListener("keydown",o=>{o.key==="Escape"&&Rs()}),li("iso"),jt.position.set(le-4,17,de+19),ln.target.set(le+.5,0,de-.5),Xa>1&&jt.position.sub(ln.target).multiplyScalar(Xa).add(ln.target),bn=null,document.getElementById("load").remove(),window.__ready=true,window.__anom=()=>{let h=pi.find(p=>!p.found).g.position.clone();return h.y=.3,h.project(Hn),[(h.x+1)*innerWidth/2,(1-h.y)*innerHeight/2]},ch()}})();

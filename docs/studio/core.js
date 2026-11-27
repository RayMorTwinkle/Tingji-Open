(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.f8(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.t(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.cc(b)
return new t(c,this)}:function(){if(t===null)t=A.cc(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.cc(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dD(a,b){var t=u.U
return J.dn(t.a(a),t.a(b))},
cu(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
dE(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.cu(s))break;++b}return b},
dF(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.e(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.cu(r))break}return b},
a3(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aj.prototype
return J.aZ.prototype}if(typeof a=="string")return J.U.prototype
if(a==null)return J.ak.prototype
if(typeof a=="boolean")return J.aY.prototype
if(Array.isArray(a))return J.j.prototype
if(typeof a=="function")return J.V.prototype
if(typeof a=="object"){if(a instanceof A.f){return a}else{return J.aa.prototype}}if(!(a instanceof A.f))return J.N.prototype
return a},
d5(a){if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(!(a instanceof A.f))return J.N.prototype
return a},
aL(a){if(typeof a=="string")return J.U.prototype
if(a==null)return a
if(Array.isArray(a))return J.j.prototype
if(!(a instanceof A.f))return J.N.prototype
return a},
eX(a){if(typeof a=="number")return J.a8.prototype
if(typeof a=="string")return J.U.prototype
if(a==null)return a
if(!(a instanceof A.f))return J.N.prototype
return a},
R(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a3(a).C(a,b)},
ch(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string")if(b>>>0===b&&b<a.length)return a[b]
return J.aL(a).j(a,b)},
ci(a,b){return J.d5(a).O(a,b)},
dn(a,b){return J.eX(a).J(a,b)},
C(a){return J.a3(a).gm(a)},
dp(a){return J.aL(a).gq(a)},
dq(a){return J.aL(a).gK(a)},
cj(a){return J.d5(a).gu(a)},
aN(a){return J.aL(a).gk(a)},
dr(a){return J.a3(a).gD(a)},
ag(a){return J.a3(a).h(a)},
aW:function aW(){},
aY:function aY(){},
ak:function ak(){},
aa:function aa(){},
L:function L(){},
bw:function bw(){},
N:function N(){},
V:function V(){},
j:function j(a){this.$ti=a},
aX:function aX(){},
bo:function bo(a){this.$ti=a},
S:function S(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a8:function a8(){},
aj:function aj(){},
aZ:function aZ(){},
U:function U(){}},A={c_:function c_(){},
dv(a,b,c){if(u.O.b(a))return new A.aA(a,b.i("@<0>").B(c).i("aA<1,2>"))
return new A.T(a,b.i("@<0>").B(c).i("T<1,2>"))},
dG(a){return new A.am("Field '"+a+"' has not been initialized.")},
E(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
bz(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
ce(a){var t,s
for(t=$.u.length,s=0;s<t;++s)if(a===$.u[s])return!0
return!1},
O:function O(){},
ah:function ah(a,b){this.a=a
this.$ti=b},
T:function T(a,b){this.a=a
this.$ti=b},
aA:function aA(a,b){this.a=a
this.$ti=b},
az:function az(){},
D:function D(a,b){this.a=a
this.$ti=b},
am:function am(a){this.a=a},
by:function by(){},
m:function m(){},
Y:function Y(){},
z:function z(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aJ:function aJ(){},
d9(a){var t=A.d8(a)
if(t!=null)return t
return"minified:"+a},
c(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.ag(a)
return t},
b3(a){var t,s=$.cA
if(s==null)s=$.cA=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
b4(a){var t,s,r,q
if(a instanceof A.f)return A.r(A.bi(a),null)
t=J.a3(a)
if(t===B.m||t===B.o||u.o.b(a)){s=B.k(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.r(A.bi(a),null)},
cB(a){var t,s,r
if(a==null||typeof a=="number"||A.c9(a))return J.ag(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.I)return a.h(0)
if(a instanceof A.B)return a.a4(!0)
t=$.dm()
for(s=0;s<1;++s){r=t[s].aC(a)
if(r!=null)return r}return"Instance of '"+A.b4(a)+"'"},
n(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.a3(t,10)|55296)>>>0,t&1023|56320)}throw A.d(A.bx(a,0,1114111,null,null))},
e(a,b){if(a==null)J.aN(a)
throw A.d(A.cd(a,b))},
cd(a,b){var t,s="index"
if(!A.cY(b))return new A.H(!0,b,s,null)
t=J.aN(a)
if(b<0||b>=t)return A.cs(b,t,a,s)
return A.dK(b,s)},
d(a){return A.l(a,new Error())},
l(a,b){var t
if(a==null)a=new A.aw()
b.dartException=a
t=A.f9
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
f9(){return J.ag(this.dartException)},
aM(a,b){throw A.l(a,b==null?new Error():b)},
cg(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aM(A.em(a,b,c),t)},
em(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.ax("'"+t+"': Cannot "+p+" "+m+l+o)},
bY(a){throw A.d(A.ai(a))},
G(a){var t,s,r,q,p,o
a=A.f4(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.t([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.bC(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
bD(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
cF(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
c0(a,b){var t=b==null,s=t?null:b.method
return new A.b0(a,s,t?null:b.receiver)},
da(a){if(a==null)return new A.bu(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.a5(a,a.dartException)
return A.eQ(a)},
a5(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
eQ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.a3(s,16)&8191)===10)switch(r){case 438:return A.a5(a,A.c0(A.c(t)+" (Error "+r+")",null))
case 445:case 5007:A.c(t)
return A.a5(a,new A.ar())}}if(a instanceof TypeError){q=$.dc()
p=$.dd()
o=$.de()
n=$.df()
m=$.di()
l=$.dj()
k=$.dh()
$.dg()
j=$.dl()
i=$.dk()
h=q.v(t)
if(h!=null)return A.a5(a,A.c0(A.q(t),h))
else{h=p.v(t)
if(h!=null){h.method="call"
return A.a5(a,A.c0(A.q(t),h))}else if(o.v(t)!=null||n.v(t)!=null||m.v(t)!=null||l.v(t)!=null||k.v(t)!=null||n.v(t)!=null||j.v(t)!=null||i.v(t)!=null){A.q(t)
return A.a5(a,new A.ar())}}return A.a5(a,new A.b8(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.av()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.a5(a,new A.H(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.av()
return a},
d7(a){if(a==null)return J.C(a)
if(typeof a=="object")return A.b3(a)
return J.C(a)},
eW(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.n(0,a[t],a[s])}return b},
ev(a,b,c,d,e,f){u.Z.a(a)
switch(A.o(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.bE("Unsupported number of arguments for wrapped closure"))},
eR(a,b){var t=a.$identity
if(!!t)return t
t=A.eS(a,b)
a.$identity=t
return t},
eS(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.ev)},
dA(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.b6().constructor.prototype):Object.create(new A.a6(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.co(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.dw(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.co(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
dw(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.dt)}throw A.d("Error in functionType of tearoff")},
dx(a,b,c,d){var t=A.cn
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
co(a,b,c,d){if(c)return A.dz(a,b,d)
return A.dx(b.length,d,a,b)},
dy(a,b,c,d){var t=A.cn,s=A.du
switch(b?-1:a){case 0:throw A.d(new A.b5("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
dz(a,b,c){var t,s
if($.cl==null)$.cl=A.ck("interceptor")
if($.cm==null)$.cm=A.ck("receiver")
t=b.length
s=A.dy(t,c,a,b)
return s},
cc(a){return A.dA(a)},
dt(a,b){return A.aI(v.typeUniverse,A.bi(a.a),b)},
cn(a){return a.a},
du(a){return a.b},
ck(a){var t,s,r,q=new A.a6("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.bk("Field name "+a+" not found."))},
d6(a){return v.getIsolateTag(a)},
e_(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.e(b,t)
if(!J.R(s,b[t]))return!1}return!0},
eT(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
cv(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.d(A.cq("Illegal RegExp pattern ("+String(p)+")",a))},
eU(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
f4(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
f7(a,b,c){var t,s=b.ga1()
s.lastIndex=0
t=a.replace(s,A.eU(c))
return t},
eI(a){var t=a.j(0,0)
t.toString
return t},
d1(a){return a},
f6(a,b,c,d){var t,s,r,q,p,o,n
if(c==null)c=A.eH()
for(t=b.ap(0,a),t=new A.ay(t.a,t.b,t.c),s=u.F,r=0,q="";t.l();){p=t.d
if(p==null)p=s.a(p)
o=p.b
n=o.index
q=q+A.c(A.d1(B.c.A(a,r,n)))+A.c(c.$1(p))
r=n+o[0].length}t=q+A.c(A.d1(B.c.ad(a,r)))
return t.charCodeAt(0)==0?t:t},
aB:function aB(a,b){this.a=a
this.b=b},
aC:function aC(a,b,c){this.a=a
this.b=b
this.c=c},
aD:function aD(a){this.a=a},
au:function au(){},
bC:function bC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ar:function ar(){},
b0:function b0(a,b,c){this.a=a
this.b=b
this.c=c},
b8:function b8(a){this.a=a},
bu:function bu(a){this.a=a},
I:function I(){},
aQ:function aQ(){},
b7:function b7(){},
b6:function b6(){},
a6:function a6(a,b){this.a=a
this.b=b},
b5:function b5(a){this.a=a},
W:function W(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bs:function bs(a,b){this.a=a
this.b=b
this.c=null},
X:function X(a,b){this.a=a
this.$ti=b},
an:function an(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
B:function B(){},
ab:function ab(){},
ac:function ac(){},
ad:function ad(){},
b_:function b_(a,b){var _=this
_.a=a
_.b=b
_.e=_.c=null},
bg:function bg(a){this.b=a},
b9:function b9(a,b,c){this.a=a
this.b=b
this.c=c},
ay:function ay(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
c3(a,b){var t=b.c
return t==null?b.c=A.aG(a,"cr",[b.x]):t},
cD(a){var t=a.w
if(t===6||t===7)return A.cD(a.x)
return t===11||t===12},
dN(a){return a.as},
f3(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
bQ(a){return A.bM(v.typeUniverse,a,!1)},
a0(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a0(a0,t,a2,a3)
if(s===t)return a1
return A.cN(a0,s,!0)
case 7:t=a1.x
s=A.a0(a0,t,a2,a3)
if(s===t)return a1
return A.cM(a0,s,!0)
case 8:r=a1.y
q=A.ae(a0,r,a2,a3)
if(q===r)return a1
return A.aG(a0,a1.x,q)
case 9:p=a1.x
o=A.a0(a0,p,a2,a3)
n=a1.y
m=A.ae(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.c4(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.ae(a0,k,a2,a3)
if(j===k)return a1
return A.cO(a0,l,j)
case 11:i=a1.x
h=A.a0(a0,i,a2,a3)
g=a1.y
f=A.eN(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.cL(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.ae(a0,e,a2,a3)
p=a1.x
o=A.a0(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.c5(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.aP("Attempted to substitute unexpected RTI kind "+a))}},
ae(a,b,c,d){var t,s,r,q,p=b.length,o=A.bN(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a0(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
eO(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.bN(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a0(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
eN(a,b,c,d){var t,s=b.a,r=A.ae(a,s,c,d),q=b.b,p=A.ae(a,q,c,d),o=b.c,n=A.eO(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bc()
t.a=r
t.b=p
t.c=n
return t},
t(a,b){a[v.arrayRti]=b
return a},
d2(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.eZ(t)
return a.$S()}return null},
f_(a,b){var t
if(A.cD(b))if(a instanceof A.I){t=A.d2(a)
if(t!=null)return t}return A.bi(a)},
bi(a){if(a instanceof A.f)return A.aK(a)
if(Array.isArray(a))return A.Q(a)
return A.c8(J.a3(a))},
Q(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
aK(a){var t=a.$ti
return t!=null?t:A.c8(a)},
c8(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.et(a,t)},
et(a,b){var t=a instanceof A.I?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.e7(v.typeUniverse,t.name)
b.$ccache=s
return s},
eZ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.bM(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
eY(a){return A.a2(A.aK(a))},
cb(a){var t
if(a instanceof A.B)return A.eV(a.$r,a.N())
t=a instanceof A.I?A.d2(a):null
if(t!=null)return t
if(u.R.b(a))return J.dr(a).a
if(Array.isArray(a))return A.Q(a)
return A.bi(a)},
a2(a){var t=a.r
return t==null?a.r=new A.bL(a):t},
eV(a,b){var t,s,r=b,q=r.length
if(q===0)return u.e
if(0>=q)return A.e(r,0)
t=A.aI(v.typeUniverse,A.cb(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.e(r,s)
t=A.cQ(v.typeUniverse,t,A.cb(r[s]))}return A.aI(v.typeUniverse,t,a)},
fa(a){return A.a2(A.bM(v.typeUniverse,a,!1))},
es(a){var t=this
t.b=A.eM(t)
return t.b(a)},
eM(a){var t,s,r,q,p
if(a===u.K)return A.eB
if(A.a4(a))return A.eF
t=a.w
if(t===6)return A.eq
if(t===1)return A.d_
if(t===7)return A.ew
s=A.eL(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a4)){a.f="$i"+r
if(r==="y")return A.ez
if(a===u.m)return A.ey
return A.eE}}else if(t===10){q=A.eT(a.x,a.y)
p=q==null?A.d_:q
return p==null?A.c7(p):p}return A.eo},
eL(a){if(a.w===8){if(a===u.S)return A.cY
if(a===u.i||a===u.H)return A.eA
if(a===u.N)return A.eD
if(a===u.y)return A.c9}return null},
er(a){var t=this,s=A.en
if(A.a4(t))s=A.eg
else if(t===u.K)s=A.c7
else if(A.af(t)){s=A.ep
if(t===u.t)s=A.ed
else if(t===u.x)s=A.cU
else if(t===u.u)s=A.ea
else if(t===u.n)s=A.cT
else if(t===u.I)s=A.ec
else if(t===u.z)s=A.ef}else if(t===u.S)s=A.o
else if(t===u.N)s=A.q
else if(t===u.y)s=A.e9
else if(t===u.H)s=A.c6
else if(t===u.i)s=A.eb
else if(t===u.m)s=A.ee
t.a=s
return t.a(a)},
eo(a){var t=this
if(a==null)return A.af(t)
return A.f0(v.typeUniverse,A.f_(a,t),t)},
eq(a){if(a==null)return!0
return this.x.b(a)},
eE(a){var t,s=this
if(a==null)return A.af(s)
t=s.f
if(a instanceof A.f)return!!a[t]
return!!J.a3(a)[t]},
ez(a){var t,s=this
if(a==null)return A.af(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.f)return!!a[t]
return!!J.a3(a)[t]},
ey(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.f)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
cZ(a){if(typeof a=="object"){if(a instanceof A.f)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
en(a){var t=this
if(a==null){if(A.af(t))return a}else if(t.b(a))return a
throw A.l(A.cV(a,t),new Error())},
ep(a){var t=this
if(a==null||t.b(a))return a
throw A.l(A.cV(a,t),new Error())},
cV(a,b){return new A.aE("TypeError: "+A.cG(a,A.r(b,null)))},
cG(a,b){return A.aU(a)+": type '"+A.r(A.cb(a),null)+"' is not a subtype of type '"+b+"'"},
w(a,b){return new A.aE("TypeError: "+A.cG(a,b))},
ew(a){var t=this
return t.x.b(a)||A.c3(v.typeUniverse,t).b(a)},
eB(a){return a!=null},
c7(a){if(a!=null)return a
throw A.l(A.w(a,"Object"),new Error())},
eF(a){return!0},
eg(a){return a},
d_(a){return!1},
c9(a){return!0===a||!1===a},
e9(a){if(!0===a)return!0
if(!1===a)return!1
throw A.l(A.w(a,"bool"),new Error())},
ea(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.l(A.w(a,"bool?"),new Error())},
eb(a){if(typeof a=="number")return a
throw A.l(A.w(a,"double"),new Error())},
ec(a){if(typeof a=="number")return a
if(a==null)return a
throw A.l(A.w(a,"double?"),new Error())},
cY(a){return typeof a=="number"&&Math.floor(a)===a},
o(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.l(A.w(a,"int"),new Error())},
ed(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.l(A.w(a,"int?"),new Error())},
eA(a){return typeof a=="number"},
c6(a){if(typeof a=="number")return a
throw A.l(A.w(a,"num"),new Error())},
cT(a){if(typeof a=="number")return a
if(a==null)return a
throw A.l(A.w(a,"num?"),new Error())},
eD(a){return typeof a=="string"},
q(a){if(typeof a=="string")return a
throw A.l(A.w(a,"String"),new Error())},
cU(a){if(typeof a=="string")return a
if(a==null)return a
throw A.l(A.w(a,"String?"),new Error())},
ee(a){if(A.cZ(a))return a
throw A.l(A.w(a,"JSObject"),new Error())},
ef(a){if(a==null)return a
if(A.cZ(a))return a
throw A.l(A.w(a,"JSObject?"),new Error())},
d0(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.r(a[r],b)
return t},
eK(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.d0(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.r(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
cW(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.t([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.t(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.e(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.r(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.r(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.r(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.r(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.r(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
r(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.r(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.r(a.x,b)+">"
if(m===8){q=A.eP(a.x)
p=a.y
return p.length>0?q+("<"+A.d0(p,b)+">"):q}if(m===10)return A.eK(a,b)
if(m===11)return A.cW(a,b,null)
if(m===12)return A.cW(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.e(b,o)
return b[o]}return"?"},
eP(a){var t=A.d8(a)
if(t!=null)return t
return"minified:"+a},
e8(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
e7(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.bM(a,b,!1)
else if(typeof n=="number"){t=n
s=A.aH(a,5,"#")
r=A.bN(t)
for(q=0;q<t;++q)r[q]=s
p=A.aG(a,b,r)
o[b]=p
return p}else return n},
e6(a,b){return A.cR(a.tR,b)},
e5(a,b){return A.cR(a.eT,b)},
bM(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.cP(a,null,b,!1)
s.set(b,t)
return t},
aI(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.cP(a,b,c,!0)
r.set(c,s)
return s},
cQ(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.c4(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
cP(a,b,c,d){return A.dY(A.dS(a,b,c,d))},
P(a,b){b.a=A.er
b.b=A.es
return b},
aH(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.A(null,null)
t.w=b
t.as=c
s=A.P(a,t)
a.eC.set(c,s)
return s},
cN(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.e3(a,b,s,c)
a.eC.set(s,t)
return t},
e3(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a4(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.af(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.A(null,null)
r.w=6
r.x=b
r.as=c
return A.P(a,r)},
cM(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.e1(a,b,s,c)
a.eC.set(s,t)
return t},
e1(a,b,c,d){var t,s
if(d){t=b.w
if(A.a4(b)||b===u.K)return b
else if(t===1)return A.aG(a,"cr",[b])
else if(b===u.P||b===u.T)return u.Q}s=new A.A(null,null)
s.w=7
s.x=b
s.as=c
return A.P(a,s)},
e4(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.A(null,null)
t.w=13
t.x=b
t.as=r
s=A.P(a,t)
a.eC.set(r,s)
return s},
aF(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
e0(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
aG(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.aF(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.A(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.P(a,s)
a.eC.set(q,r)
return r},
c4(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.aF(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.A(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.P(a,p)
a.eC.set(r,o)
return o},
cO(a,b,c){var t,s,r="+"+(b+"("+A.aF(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.A(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.P(a,t)
a.eC.set(r,s)
return s},
cL(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.aF(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.aF(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.e0(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.A(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.P(a,q)
a.eC.set(s,p)
return p},
c5(a,b,c,d){var t,s=b.as+("<"+A.aF(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.e2(a,b,c,s,d)
a.eC.set(s,t)
return t},
e2(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.bN(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a0(a,b,s,0)
n=A.ae(a,c,s,0)
return A.c5(a,o,n,c!==n)}}m=new A.A(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.P(a,m)},
dS(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
dY(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.dU(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.cJ(a,s,m,l,!1)
else if(r===46)s=A.cJ(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.a_(a.u,a.e,l.pop()))
break
case 94:l.push(A.e4(a.u,l.pop()))
break
case 35:l.push(A.aH(a.u,5,"#"))
break
case 64:l.push(A.aH(a.u,2,"@"))
break
case 126:l.push(A.aH(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.dW(a,l)
break
case 38:A.dV(a,l)
break
case 63:q=a.u
l.push(A.cN(q,A.a_(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.cM(q,A.a_(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.dT(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.cK(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.dZ(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.a_(a.u,a.e,n)},
dU(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
cJ(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.e8(t,p.x)[q]
if(o==null)A.aM('No "'+q+'" in "'+A.dN(p)+'"')
d.push(A.aI(t,p,o))}else d.push(q)
return n},
dW(a,b){var t,s=a.u,r=A.cI(a,b),q=b.pop()
if(typeof q=="string")b.push(A.aG(s,q,r))
else{t=A.a_(s,a.e,q)
switch(t.w){case 11:b.push(A.c5(s,t,r,a.n))
break
default:b.push(A.c4(s,t,r))
break}}},
dT(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.cI(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.a_(q,a.e,p)
r=new A.bc()
r.a=t
r.b=o
r.c=n
b.push(A.cL(q,s,r))
return
case-4:b.push(A.cO(q,b.pop(),t))
return
default:throw A.d(A.aP("Unexpected state under `()`: "+A.c(p)))}},
dV(a,b){var t=b.pop()
if(0===t){b.push(A.aH(a.u,1,"0&"))
return}if(1===t){b.push(A.aH(a.u,4,"1&"))
return}throw A.d(A.aP("Unexpected extended operation "+A.c(t)))},
cI(a,b){var t=b.splice(a.p)
A.cK(a.u,a.e,t)
a.p=b.pop()
return t},
a_(a,b,c){if(typeof c=="string")return A.aG(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.dX(a,b,c)}else return c},
cK(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.a_(a,b,c[t])},
dZ(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.a_(a,b,c[t])},
dX(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.aP("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.aP("Bad index "+c+" for "+b.h(0)))},
f0(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.k(a,b,null,c,null)
s.set(c,t)}return t},
k(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a4(d))return!0
t=b.w
if(t===4)return!0
if(A.a4(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.k(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.k(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.k(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.k(a,b.x,c,d,e))return!1
return A.k(a,A.c3(a,b),c,d,e)}if(t===6)return A.k(a,q,c,d,e)&&A.k(a,b.x,c,d,e)
if(r===7){if(A.k(a,b,c,d.x,e))return!0
return A.k(a,b,c,A.c3(a,d),e)}if(r===6)return A.k(a,b,c,q,e)||A.k(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.J)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.k(a,k,c,j,e)||!A.k(a,j,e,k,c))return!1}return A.cX(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.cX(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.ex(a,b,c,d,e)}if(p&&r===10)return A.eC(a,b,c,d,e)
return!1},
cX(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.k(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.k(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.k(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.k(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.k(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
ex(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.aI(a,b,s[p])
return A.cS(a,q,null,c,d.y,e)}return A.cS(a,b.y,null,c,d.y,e)},
cS(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.k(a,b[t],d,e[t],f))return!1
return!0},
eC(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.k(a,s[t],c,r[t],e))return!1
return!0},
af(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a4(a))if(t!==6)s=t===7&&A.af(a.x)
return s},
a4(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
cR(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
bN(a){return a>0?new Array(a):v.typeUniverse.sEA},
A:function A(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bc:function bc(){this.c=this.b=this.a=null},
bL:function bL(a){this.a=a},
bb:function bb(){},
aE:function aE(a){this.a=a},
cy(a,b,c){return b.i("@<0>").B(c).i("cx<1,2>").a(A.eW(a,new A.W(b.i("@<0>").B(c).i("W<1,2>"))))},
dH(a,b){return new A.W(a.i("@<0>").B(b).i("W<1,2>"))},
cz(a){var t,s
if(A.ce(a))return"{...}"
t=new A.Z("")
try{s={}
B.a.t($.u,a)
t.a+="{"
s.a=!0
a.G(0,new A.bt(s,t))
t.a+="}"}finally{if(0>=$.u.length)return A.e($.u,-1)
$.u.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
v:function v(){},
p:function p(){},
bt:function bt(a,b){this.a=a
this.b=b},
eJ(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.da(s)
r=A.cq(String(t),null)
throw A.d(r)}r=A.bO(q)
return r},
bO(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bd(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.bO(a[t])
return a},
cw(a,b,c){return new A.al(a,b)},
el(a){return a.aF()},
dR(a,b){return new A.bf(a,[],A.d3())},
cH(a,b,c){var t,s,r=new A.Z("")
if(c==null)t=A.dR(r,b)
else t=new A.bH(c,0,r,[],A.d3())
t.E(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
bd:function bd(a,b){this.a=a
this.b=b
this.c=null},
be:function be(a){this.a=a},
aR:function aR(){},
aT:function aT(){},
bn:function bn(){},
bm:function bm(){},
al:function al(a,b){this.a=a
this.b=b},
b1:function b1(a,b){this.a=a
this.b=b},
bp:function bp(){},
br:function br(a,b){this.a=a
this.b=b},
bq:function bq(a){this.a=a},
bI:function bI(){},
bJ:function bJ(a,b){this.a=a
this.b=b},
bF:function bF(){},
bG:function bG(a,b){this.a=a
this.b=b},
bf:function bf(a,b,c){this.c=a
this.a=b
this.b=c},
bH:function bH(a,b,c,d,e){var _=this
_.f=a
_.a$=b
_.c=c
_.a=d
_.b=e},
bh:function bh(){},
c1(a,b,c){var t,s,r
if(a>4294967295)A.aM(A.bx(a,0,4294967295,"length",null))
t=A.t(new Array(a),c.i("j<0>"))
t.$flags=1
s=t
if(a!==0&&b!=null)for(t=s.length,r=0;r<t;++r)s[r]=b
return s},
dI(a,b,c){var t,s,r=A.t([],c.i("j<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bY)(a),++s)B.a.t(r,c.a(a[s]))
r.$flags=1
return r},
cC(a){return new A.b_(a,A.cv(a,!1,!0,!1,!1,""))},
cE(a,b,c){var t=J.cj(b)
if(!t.l())return a
if(c.length===0){do a+=A.c(t.gp())
while(t.l())}else{a+=A.c(t.gp())
while(t.l())a=a+c+A.c(t.gp())}return a},
dB(a,b,c){var t,s
for(t=0;t<3;++t){s=a[t]
if(s.b===b)return s}throw A.d(A.ds(b,"name","No enum value with that name"))},
aU(a){if(typeof a=="number"||A.c9(a)||a==null)return J.ag(a)
if(typeof a=="string")return JSON.stringify(a)
return A.cB(a)},
aP(a){return new A.aO(a)},
bk(a){return new A.H(!1,null,null,a)},
ds(a,b,c){return new A.H(!0,a,b,c)},
dK(a,b){return new A.as(null,null,!0,a,b,"Value not in range")},
bx(a,b,c,d,e){return new A.as(b,c,!0,a,d,"Invalid value")},
dL(a,b,c){if(0>a||a>c)throw A.d(A.bx(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.bx(b,a,c,"end",null))
return b}return c},
cs(a,b,c,d){return new A.aV(b,!0,a,d,"Index out of range")},
dQ(a){return new A.ax(a)},
ai(a){return new A.aS(a)},
cq(a,b){return new A.bl(a,b)},
dC(a,b,c){var t,s
if(A.ce(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.t([],u.s)
B.a.t($.u,a)
try{A.eG(a,t)}finally{if(0>=$.u.length)return A.e($.u,-1)
$.u.pop()}s=A.cE(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
ct(a,b,c){var t,s
if(A.ce(a))return b+"..."+c
t=new A.Z(b)
B.a.t($.u,a)
try{s=t
s.a=A.cE(s.a,a,", ")}finally{if(0>=$.u.length)return A.e($.u,-1)
$.u.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
eG(a,b){var t,s,r,q,p,o,n,m=a.gu(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.l())return
t=A.c(m.gp())
B.a.t(b,t)
l+=t.length+2;++k}if(!m.l()){if(k<=5)return
if(0>=b.length)return A.e(b,-1)
s=b.pop()
if(0>=b.length)return A.e(b,-1)
r=b.pop()}else{q=m.gp();++k
if(!m.l()){if(k<=4){B.a.t(b,A.c(q))
return}s=A.c(q)
if(0>=b.length)return A.e(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gp();++k
for(;m.l();q=p,p=o){o=m.gp();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.e(b,-1)
l-=b.pop().length+2;--k}B.a.t(b,"...")
return}}r=A.c(q)
s=A.c(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.e(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.t(b,n)
B.a.t(b,r)
B.a.t(b,s)},
c2(a,b,c,d){var t
if(B.d===c){t=B.b.gm(a)
b=J.C(b)
return A.bz(A.E(A.E($.bj(),t),b))}if(B.d===d){t=B.b.gm(a)
b=J.C(b)
c=J.C(c)
return A.bz(A.E(A.E(A.E($.bj(),t),b),c))}t=B.b.gm(a)
b=J.C(b)
c=J.C(c)
d=J.C(d)
d=A.bz(A.E(A.E(A.E(A.E($.bj(),t),b),c),d))
return d},
dJ(a){var t,s,r=$.bj()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.bY)(a),++s)r=A.E(r,J.C(a[s]))
return A.bz(r)},
ba:function ba(){},
i:function i(){},
aO:function aO(a){this.a=a},
aw:function aw(){},
H:function H(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
as:function as(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
aV:function aV(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ax:function ax(a){this.a=a},
aS:function aS(a){this.a=a},
b2:function b2(){},
av:function av(){},
bE:function bE(a){this.a=a},
bl:function bl(a,b){this.a=a
this.b=b},
h:function h(){},
aq:function aq(){},
f:function f(){},
Z:function Z(a){this.a=a},
f2(){var t,s,r="Attempting to rewrap a JS function.",q=v.G,p=new A.bS()
if(typeof p=="function")A.aM(A.bk(r))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.eh,p)
s=$.bZ()
t[s]=p
q.createTurnMatcher=t
p=new A.bT()
if(typeof p=="function")A.aM(A.bk(r))
t=function(a,b){return function(c,d,e,f){return a(b,c,d,e,f,arguments.length)}}(A.ej,p)
t[s]=p
q.exportTranscript=t},
bS:function bS(){},
bR:function bR(a){this.a=a},
bT:function bT(){},
ca(a,b){var t=new A.bP()
return A.c(t.$2(B.b.I(a,36e5),2))+":"+A.c(t.$2(B.b.R(B.b.I(a,6e4),60),2))+":"+A.c(t.$2(B.b.R(B.b.I(a,1000),60),2))+b+A.c(t.$2(B.b.R(a,1000),3))},
f5(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i
if(d===B.i){t=B.a.aw(c,b,new A.bV(),u.S)
s=A.t([],u.d)
for(r=c.length,q=u.N,p=u.X,o=0;o<c.length;c.length===r||(0,A.bY)(c),++o){n=A.dH(q,p)
m=c[o].a
n.n(0,"startMs",m[3])
n.n(0,"endMs",m[0])
n.n(0,"speaker",m[2])
n.n(0,"text",m[4])
l=m[5]
if(l!=null)n.n(0,"translation",l)
if(m[1])n.n(0,"needsReview",!0)
s.push(n)}return A.cH(A.cy(["schema","tingji.transcript.v1","title",a,"durationMs",t,"segments",s],q,u.K),null,"  ")}k=new A.bU()
j=new A.bW(k)
t=d===B.f?"# "+A.c(j.$1(a))+"\n\n":""
for(s=d===B.h,i=0;i<c.length;++i){r=c[i].a
if(s){t=t+(""+(i+1)+"\n")+(A.ca(r[3],",")+" --> "+A.ca(r[0],",")+"\n")+(A.c(k.$1(r[2]))+": "+A.c(k.$1(r[4]))+"\n")
r=r[5]
if(r!=null)t+=A.c(k.$1(r))+"\n"}else{t=t+("**"+A.c(j.$1(r[2]))+"** \xb7 "+A.ca(r[3],".")+"\n\n")+(A.c(j.$1(r[4]))+"\n")
r=r[5]
if(r!=null)t+="\n> "+A.c(j.$1(r))+"\n"}t+="\n"}return t.charCodeAt(0)==0?t:t},
M:function M(a,b){this.a=a
this.b=b},
bP:function bP(){},
bV:function bV(){},
bU:function bU(){},
bW:function bW(a){this.a=a},
bX:function bX(){},
dP(a){var t,s,r,q,p,o="start_ms",n=A.t([],u.w)
for(t=a.$ti,s=new A.z(a,a.gk(0),t.i("z<v.E>")),t=t.i("v.E");s.l();){r=s.d
if(r==null)r=t.a(r)
q=!1
if(A.o(r.j(0,o))>=0)if(A.o(r.j(0,"end_ms"))>A.c6(r.j(0,o)))q=r.j(0,"text")==null||B.c.a7(A.q(r.j(0,"text"))).length!==0
if(q){q=A.q(r.j(0,"id"))
p=A.o(r.j(0,o))
n.push(new A.aC(A.o(r.j(0,"end_ms")),q,p))}}B.a.ac(n,A.f1())
t=new A.bA(n)
t.b=u.L.a(A.c1(n.length*4,0,u.S))
n=n.length
if(n!==0)t.S(1,0,n)
return t},
ek(a,b){var t,s,r=u.W
r.a(a)
r.a(b)
t=B.b.J(a.c,b.c)
if(t!==0)return t
s=B.b.J(a.a,b.a)
return s!==0?s:B.c.J(a.b,b.b)},
bA:function bA(a){this.a=a
this.b=$},
bB:function bB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d8(a){return v.mangledGlobalNames[a]},
f8(a){throw A.l(new A.am("Field '"+a+"' has been assigned during initialization."),new Error())},
cf(){throw A.l(A.dG(""),new Error())},
eh(a,b,c){u.Z.a(a)
if(A.o(c)>=1)return a.$1(b)
return a.$0()},
ei(a,b,c,d){u.Z.a(a)
A.o(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
ej(a,b,c,d,e,f){u.Z.a(a)
A.o(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.c_.prototype={}
J.aW.prototype={
C(a,b){return a===b},
gm(a){return A.b3(a)},
h(a){return"Instance of '"+A.b4(a)+"'"},
gD(a){return A.a2(A.c8(this))}}
J.aY.prototype={
h(a){return String(a)},
gm(a){return a?519018:218159},
gD(a){return A.a2(u.y)},
$iF:1,
$ia1:1}
J.ak.prototype={
C(a,b){return null==b},
h(a){return"null"},
gm(a){return 0},
$iF:1}
J.aa.prototype={$ia9:1}
J.L.prototype={
gm(a){return 0},
h(a){return String(a)}}
J.bw.prototype={}
J.N.prototype={}
J.V.prototype={
h(a){var t=a[$.db()]
if(t==null)t=a[$.bZ()]
if(t==null)return this.ae(a)
return"JavaScript function for "+J.ag(t)},
$ia7:1}
J.j.prototype={
O(a,b){return new A.D(a,A.Q(a).i("@<1>").B(b).i("D<1,2>"))},
t(a,b){A.Q(a).c.a(b)
a.$flags&1&&A.cg(a,29)
a.push(b)},
aw(a,b,c,d){var t,s,r
d.a(b)
A.Q(a).B(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.d(A.ai(a))}return s},
ac(a,b){var t,s,r,q,p,o=A.Q(a)
o.i("b(1,1)?").a(b)
a.$flags&2&&A.cg(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.eu()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.aE()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.eR(b,2))
if(q>0)this.am(a,q)},
am(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
gq(a){return a.length===0},
gK(a){return a.length!==0},
h(a){return A.ct(a,"[","]")},
gu(a){return new J.S(a,a.length,A.Q(a).i("S<1>"))},
gm(a){return A.b3(a)},
gk(a){return a.length},
j(a,b){if(!(b>=0&&b<a.length))throw A.d(A.cd(a,b))
return a[b]},
n(a,b,c){A.Q(a).c.a(c)
a.$flags&2&&A.cg(a)
if(!(b>=0&&b<a.length))throw A.d(A.cd(a,b))
a[b]=c},
$im:1,
$ih:1,
$iy:1}
J.aX.prototype={
aC(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.b4(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bo.prototype={}
J.S.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.bY(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iK:1}
J.a8.prototype={
J(a,b){var t
A.c6(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gZ(b)
if(this.gZ(a)===t)return 0
if(this.gZ(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gZ(a){return a===0?1/a<0:a<0},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gm(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
R(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
I(a,b){return(a|0)===a?a/b|0:this.ao(a,b)},
ao(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.dQ("Result of truncating division is "+A.c(t)+": "+A.c(a)+" ~/ "+b))},
a3(a,b){var t
if(a>0)t=this.an(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
an(a,b){return b>31?0:a>>>b},
gD(a){return A.a2(u.H)},
$iJ:1,
$ix:1}
J.aj.prototype={
gD(a){return A.a2(u.S)},
$iF:1,
$ib:1}
J.aZ.prototype={
gD(a){return A.a2(u.i)},
$iF:1}
J.U.prototype={
A(a,b,c){return a.substring(b,A.dL(b,c,a.length))},
ad(a,b){return this.A(a,b,null)},
a7(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.e(q,0)
if(q.charCodeAt(0)===133){t=J.dE(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.e(q,s)
r=q.charCodeAt(s)===133?J.dF(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
ab(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.l)
for(t=a,s="";;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
aB(a,b,c){var t=b-a.length
if(t<=0)return a
return this.ab(c,t)+a},
J(a,b){var t
A.q(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
h(a){return a},
gm(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gD(a){return A.a2(u.N)},
gk(a){return a.length},
$iF:1,
$iJ:1,
$ibv:1,
$ia:1}
A.O.prototype={
gu(a){return new A.ah(J.cj(this.gF()),A.aK(this).i("ah<1,2>"))},
gk(a){return J.aN(this.gF())},
gq(a){return J.dp(this.gF())},
gK(a){return J.dq(this.gF())},
h(a){return J.ag(this.gF())}}
A.ah.prototype={
l(){return this.a.l()},
gp(){return this.$ti.y[1].a(this.a.gp())},
$iK:1}
A.T.prototype={
gF(){return this.a}}
A.aA.prototype={$im:1}
A.az.prototype={
j(a,b){return this.$ti.y[1].a(J.ch(this.a,b))},
$im:1,
$iy:1}
A.D.prototype={
O(a,b){return new A.D(this.a,this.$ti.i("@<1>").B(b).i("D<1,2>"))},
gF(){return this.a}}
A.am.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.by.prototype={}
A.m.prototype={}
A.Y.prototype={
gu(a){return new A.z(this,this.gk(0),A.aK(this).i("z<Y.E>"))},
gq(a){return this.a.gk(0)===0}}
A.z.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.gk(r)
if(s.b!==q)throw A.d(A.ai(r))
t=s.c
if(t>=q){s.d=null
return!1}s.d=r.P(0,t);++s.c
return!0},
$iK:1}
A.aJ.prototype={}
A.aB.prototype={$r:"+id,needsReview(1,2)",$s:1}
A.aC.prototype={$r:"+end,id,start(1,2,3)",$s:2}
A.aD.prototype={$r:"+endMs,needsReview,speaker,startMs,text,translation(1,2,3,4,5,6)",$s:3}
A.au.prototype={}
A.bC.prototype={
v(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.ar.prototype={
h(a){return"Null check operator used on a null value"}}
A.b0.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.b8.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.bu.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.I.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.d9(s==null?"unknown":s)+"'"},
$ia7:1,
gaD(){return this},
$C:"$1",
$R:1,
$D:null}
A.aQ.prototype={$C:"$2",$R:2}
A.b7.prototype={}
A.b6.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.d9(t)+"'"}}
A.a6.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.a6))return!1
return this.$_target===b.$_target&&this.a===b.a},
gm(a){return(A.d7(this.a)^A.b3(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.b4(this.a)+"'")}}
A.b5.prototype={
h(a){return"RuntimeError: "+this.a}}
A.W.prototype={
gk(a){return this.a},
gq(a){return this.a===0},
gH(){return new A.X(this,this.$ti.i("X<1>"))},
j(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.az(b)},
az(a){var t,s,r=this.d
if(r==null)return null
t=this.ak(r,a)
s=this.a6(t,a)
if(s<0)return null
return t[s].b},
n(a,b,c){var t,s,r,q,p,o,n=this,m=n.$ti
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.a0(t==null?n.b=n.W():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.a0(s==null?n.c=n.W():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.W()
q=J.C(b)&1073741823
p=r[q]
if(p==null)r[q]=[n.X(b,c)]
else{o=n.a6(p,b)
if(o>=0)p[o].b=c
else p.push(n.X(b,c))}}},
G(a,b){var t,s,r=this
r.$ti.i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.ai(r))
t=t.c}},
a0(a,b,c){var t,s=this.$ti
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.X(b,c)
else t.b=c},
X(a,b){var t=this,s=t.$ti,r=new A.bs(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
ak(a,b){return a[J.C(b)&1073741823]},
a6(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.R(a[s].a,b))return s
return-1},
h(a){return A.cz(this)},
W(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$icx:1}
A.bs.prototype={}
A.X.prototype={
gk(a){return this.a.a},
gq(a){return this.a.a===0},
gu(a){var t=this.a
return new A.an(t,t.r,t.e,this.$ti.i("an<1>"))}}
A.an.prototype={
gp(){return this.d},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.ai(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iK:1}
A.B.prototype={
h(a){return this.a4(!1)},
a4(a){var t,s,r,q,p,o=this.aj(),n=this.N(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.e(n,r)
p=n[r]
m=a?m+A.cB(p):m+A.c(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
aj(){var t,s=this.$s
while($.bK.length<=s)B.a.t($.bK,null)
t=$.bK[s]
if(t==null){t=this.af()
B.a.n($.bK,s,t)}return t},
af(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=A.t(new Array(m),u.f)
for(t=0;t<m;++t)l[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.n(l,r,s[t])}}l=A.dI(l,!1,u.K)
l.$flags=3
return l}}
A.ab.prototype={
N(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.ab&&this.$s===b.$s&&J.R(this.a,b.a)&&J.R(this.b,b.b)},
gm(a){return A.c2(this.$s,this.a,this.b,B.d)}}
A.ac.prototype={
N(){return[this.a,this.b,this.c]},
C(a,b){var t=this
if(b==null)return!1
return b instanceof A.ac&&t.$s===b.$s&&J.R(t.a,b.a)&&J.R(t.b,b.b)&&J.R(t.c,b.c)},
gm(a){var t=this
return A.c2(t.$s,t.a,t.b,t.c)}}
A.ad.prototype={
N(){return this.a},
C(a,b){if(b==null)return!1
return b instanceof A.ad&&this.$s===b.$s&&A.e_(this.a,b.a)},
gm(a){return A.c2(this.$s,A.dJ(this.a),B.d,B.d)}}
A.b_.prototype={
h(a){return"RegExp/"+this.a+"/"+this.b.flags},
ga1(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.cv(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
ap(a,b){return new A.b9(this,b,0)},
ai(a,b){var t,s=this.ga1()
if(s==null)s=A.c7(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.bg(t)},
$ibv:1,
$idM:1}
A.bg.prototype={
gav(){var t=this.b
return t.index+t[0].length},
j(a,b){var t=this.b
if(!(b<t.length))return A.e(t,b)
return t[b]},
$iap:1,
$iat:1}
A.b9.prototype={
gu(a){return new A.ay(this.a,this.b,this.c)}}
A.ay.prototype={
gp(){var t=this.d
return t==null?u.F.a(t):t},
l(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.ai(m,t)
if(q!=null){n.d=q
p=q.gav()
if(q.b.index===p){t=!1
if(r.b.unicode){r=n.c
o=r+1
if(o<s){if(!(r>=0&&r<s))return A.e(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(o>=0))return A.e(m,o)
t=m.charCodeAt(o)
t=t>=56320&&t<=57343}}}p=(t?p+1:p)+1}n.c=p
return!0}}n.b=n.d=null
return!1},
$iK:1}
A.A.prototype={
i(a){return A.aI(v.typeUniverse,this,a)},
B(a){return A.cQ(v.typeUniverse,this,a)}}
A.bc.prototype={}
A.bL.prototype={
h(a){return A.r(this.a,null)}}
A.bb.prototype={
h(a){return this.a}}
A.aE.prototype={}
A.v.prototype={
gu(a){return new A.z(this,this.gk(0),this.$ti.i("z<v.E>"))},
P(a,b){return this.$ti.y[1].a(J.ch(this.a,b))},
gq(a){return J.aN(this.a)===0},
gK(a){return J.aN(this.a)!==0},
O(a,b){return new A.D(this,this.$ti.i("@<v.E>").B(b).i("D<1,2>"))},
h(a){return A.ct(this,"[","]")}}
A.p.prototype={
G(a,b){var t,s,r,q=A.aK(this)
q.i("~(p.K,p.V)").a(b)
for(t=this.gH(),t=t.gu(t),q=q.i("p.V");t.l();){s=t.gp()
r=this.j(0,s)
b.$2(s,r==null?q.a(r):r)}},
gk(a){var t=this.gH()
return t.gk(t)},
gq(a){var t=this.gH()
return t.gq(t)},
h(a){return A.cz(this)},
$iao:1}
A.bt.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.c(a)
s.a=(s.a+=t)+": "
t=A.c(b)
s.a+=t},
$S:0}
A.bd.prototype={
j(a,b){var t,s=this.b
if(s==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.al(b):t}},
gk(a){return this.b==null?this.c.a:this.M().length},
gq(a){return this.gk(0)===0},
gH(){if(this.b==null){var t=this.c
return new A.X(t,t.$ti.i("X<1>"))}return new A.be(this)},
G(a,b){var t,s,r,q,p=this
u.B.a(b)
if(p.b==null)return p.c.G(0,b)
t=p.M()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.bO(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.d(A.ai(p))}},
M(){var t=u.Y.a(this.c)
if(t==null)t=this.c=A.t(Object.keys(this.a),u.s)
return t},
al(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.bO(this.a[a])
return this.b[a]=t}}
A.be.prototype={
gk(a){return this.a.gk(0)},
P(a,b){var t=this.a
if(t.b==null)t=t.gH().P(0,b)
else{t=t.M()
if(!(b<t.length))return A.e(t,b)
t=t[b]}return t},
gu(a){var t=this.a
if(t.b==null){t=t.gH()
t=t.gu(t)}else{t=t.M()
t=new J.S(t,t.length,A.Q(t).i("S<1>"))}return t}}
A.aR.prototype={}
A.aT.prototype={}
A.bn.prototype={
h(a){return"element"}}
A.bm.prototype={
ag(a,b,c){var t,s,r,q
for(t=a.length,s=b,r=null;s<c;++s){if(!(s<t))return A.e(a,s)
q=null
switch(a[s]){case"&":q="&amp;"
break
case'"':break
case"'":break
case"<":q="&lt;"
break
case">":q="&gt;"
break
case"/":break}if(q!=null){if(r==null)r=new A.Z("")
if(s>b)r.a+=B.c.A(a,b,s)
r.a+=q
b=s+1}}if(r==null)return null
if(c>b){t=B.c.A(a,b,c)
r.a+=t}t=r.a
return t.charCodeAt(0)==0?t:t}}
A.al.prototype={
h(a){var t=A.aU(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.b1.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.bp.prototype={
a5(a,b){var t=A.eJ(a,this.gaq().a)
return t},
ar(a,b){var t=this.gau()
t=A.cH(a,t.b,t.a)
return t},
gau(){return B.q},
gaq(){return B.p}}
A.br.prototype={}
A.bq.prototype={}
A.bI.prototype={
a_(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.c.A(a,s,r)
s=r+1
p=A.n(92)
t.a+=p
p=A.n(117)
t.a+=p
p=A.n(100)
t.a+=p
p=q>>>8&15
p=A.n(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.n(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.n(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.c.A(a,s,r)
s=r+1
p=A.n(92)
t.a+=p
switch(q){case 8:p=A.n(98)
t.a+=p
break
case 9:p=A.n(116)
t.a+=p
break
case 10:p=A.n(110)
t.a+=p
break
case 12:p=A.n(102)
t.a+=p
break
case 13:p=A.n(114)
t.a+=p
break
default:p=A.n(117)
t.a+=p
p=A.n(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.n(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.n(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.c.A(a,s,r)
s=r+1
p=A.n(92)
t.a+=p
p=A.n(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.c.A(a,s,n)},
T(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.d(new A.b1(a,null))}B.a.t(t,a)},
E(a){var t,s,r,q,p=this
if(p.a8(a))return
p.T(a)
try{t=p.b.$1(a)
if(!p.a8(t)){r=A.cw(a,null,p.ga2())
throw A.d(r)}r=p.a
if(0>=r.length)return A.e(r,-1)
r.pop()}catch(q){s=A.da(q)
r=A.cw(a,s,p.ga2())
throw A.d(r)}},
a8(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.n.h(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.a_(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.T(a)
r.a9(a)
t=r.a
if(0>=t.length)return A.e(t,-1)
t.pop()
return!0}else if(a instanceof A.p){r.T(a)
s=r.aa(a)
t=r.a
if(0>=t.length)return A.e(t,-1)
t.pop()
return s}else return!1},
a9(a){var t,s,r=this.c
r.a+="["
t=J.aL(a)
if(t.gK(a)){this.E(t.j(a,0))
for(s=1;s<t.gk(a);++s){r.a+=","
this.E(t.j(a,s))}}r.a+="]"},
aa(a){var t,s,r,q,p,o,n=this,m={}
if(a.gq(a)){n.c.a+="{}"
return!0}t=a.gk(a)*2
s=A.c1(t,null,u.X)
r=m.a=0
m.b=!0
a.G(0,new A.bJ(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.a_(A.q(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.e(s,o)
n.E(s[o])}q.a+="}"
return!0}}
A.bJ.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.n(t,s.a++,a)
B.a.n(t,s.a++,b)},
$S:0}
A.bF.prototype={
a9(a){var t,s=this,r=J.aL(a),q=r.gq(a),p=s.c,o=p.a
if(q)p.a=o+"[]"
else{p.a=o+"[\n"
s.L(++s.a$)
s.E(r.j(a,0))
for(t=1;t<r.gk(a);++t){p.a+=",\n"
s.L(s.a$)
s.E(r.j(a,t))}p.a+="\n"
s.L(--s.a$)
p.a+="]"}},
aa(a){var t,s,r,q,p,o,n=this,m={}
if(a.gq(a)){n.c.a+="{}"
return!0}t=a.gk(a)*2
s=A.c1(t,null,u.X)
r=m.a=0
m.b=!0
a.G(0,new A.bG(m,s))
if(!m.b)return!1
q=n.c
q.a+="{\n";++n.a$
for(p="";r<t;r+=2,p=",\n"){q.a+=p
n.L(n.a$)
q.a+='"'
n.a_(A.q(s[r]))
q.a+='": '
o=r+1
if(!(o<t))return A.e(s,o)
n.E(s[o])}q.a+="\n"
n.L(--n.a$)
q.a+="}"
return!0}}
A.bG.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.n(t,s.a++,a)
B.a.n(t,s.a++,b)},
$S:0}
A.bf.prototype={
ga2(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.bH.prototype={
L(a){var t,s,r
for(t=this.f,s=this.c,r=0;r<a;++r)s.a+=t}}
A.bh.prototype={}
A.ba.prototype={
h(a){return this.ah()},
$icp:1}
A.i.prototype={}
A.aO.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.aU(t)
return"Assertion failed"}}
A.aw.prototype={}
A.H.prototype={
gV(){return"Invalid argument"+(!this.a?"(s)":"")},
gU(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gV()+r+p
if(!t.a)return o
return o+t.gU()+": "+A.aU(t.gY())},
gY(){return this.b}}
A.as.prototype={
gY(){return A.cT(this.b)},
gV(){return"RangeError"},
gU(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.c(r):""
else if(r==null)t=": Not greater than or equal to "+A.c(s)
else if(r>s)t=": Not in inclusive range "+A.c(s)+".."+A.c(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.c(s)
return t}}
A.aV.prototype={
gY(){return A.o(this.b)},
gV(){return"RangeError"},
gU(){if(A.o(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.ax.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.aS.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.aU(t)+"."}}
A.b2.prototype={
h(a){return"Out of Memory"},
$ii:1}
A.av.prototype={
h(a){return"Stack Overflow"},
$ii:1}
A.bE.prototype={
h(a){return"Exception: "+this.a}}
A.bl.prototype={
h(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.c.A(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.h.prototype={
O(a,b){return A.dv(this,A.aK(this).i("h.E"),b)},
gk(a){var t,s=this.gu(this)
for(t=0;s.l();)++t
return t},
gq(a){return!this.gu(this).l()},
gK(a){return!this.gq(this)},
P(a,b){var t,s=this.gu(this)
for(t=b;s.l();){if(t===0)return s.gp();--t}throw A.d(A.cs(b,b-t,this,"index"))},
h(a){return A.dC(this,"(",")")}}
A.aq.prototype={
gm(a){return A.f.prototype.gm.call(this,0)},
h(a){return"null"}}
A.f.prototype={$if:1,
C(a,b){return this===b},
gm(a){return A.b3(this)},
h(a){return"Instance of '"+A.b4(this)+"'"},
gD(a){return A.eY(this)},
toString(){return this.h(this)}}
A.Z.prototype={
gk(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$idO:1}
A.bS.prototype={
$1(a){var t,s=new A.bR(A.dP(J.ci(u.j.a(B.e.a5(A.q(a),null)),u.a)))
if(typeof s=="function")A.aM(A.bk("Attempting to rewrap a JS function."))
t=function(b,c){return function(d,e){return b(c,d,e,arguments.length)}}(A.ei,s)
t[$.bZ()]=s
return t},
$S:4}
A.bR.prototype={
$2(a,b){var t=this.a.aA(A.o(a),A.o(b))
return B.e.ar(t==null?null:A.cy(["id",t.a,"needsReview",t.b],u.N,u.K),null)},
$S:1}
A.bT.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m,l
A.q(a)
A.o(b)
A.q(c)
A.q(d)
t=A.t([],u.E)
for(s=J.ci(u.j.a(B.e.a5(c,null)),u.a),r=s.$ti,s=new A.z(s,s.gk(0),r.i("z<v.E>")),r=r.i("v.E");s.l();){q=s.d
if(q==null)q=r.a(q)
p=A.o(q.j(0,"startMs"))
o=A.o(q.j(0,"endMs"))
n=A.q(q.j(0,"speaker"))
m=A.q(q.j(0,"text"))
l=A.cU(q.j(0,"translation"))
t.push(new A.aD([o,J.R(q.j(0,"needsReview"),!0),n,p,m,l]))}return A.f5(a,b,t,A.dB(B.r,d,u.A))},
$S:5}
A.M.prototype={
ah(){return"LiveFormat."+this.b}}
A.bP.prototype={
$2(a,b){return B.c.aB(B.b.h(a),b,"0")},
$S:1}
A.bV.prototype={
$2(a,b){var t
A.o(a)
t=u.v.a(b).a[0]
return t>a?t:a},
$S:6}
A.bU.prototype={
$1(a){var t,s=B.c.a7(a),r=A.cC("\\s+")
s=A.f7(s,r," ")
t=B.j.ag(s,0,s.length)
return t==null?s:t},
$S:2}
A.bW.prototype={
$1(a){return A.f6(this.a.$1(a),A.cC("[\\\\`*_{}\\[\\]()#!|~>]"),u.G.a(u.M.a(new A.bX())),null)},
$S:2}
A.bX.prototype={
$1(a){return"\\"+A.c(a.j(0,0))},
$S:3}
A.bA.prototype={
S(a,b,c){var t,s,r,q=this
if(c-b===1){t=q.b
t===$&&A.cf()
s=q.a
if(!(b<s.length))return A.e(s,b)
s=s[b].a
B.a.n(t,a,s)
return s}r=B.b.I(b+c,2)
t=q.b
t===$&&A.cf()
s=a*2
s=Math.max(q.S(s,b,r),q.S(s+1,r,c))
B.a.n(t,a,s)
return s},
aA(a,b){var t,s,r={}
if(a<0||b<=a||this.a.length===0)return null
r.a=null
r.b=r.c=0
r.d=!1
new A.bB(r,this,a,b).$3(1,0,this.a.length)
t=r.a
if(t==null)r=null
else{s=t.b
r=new A.aB(s,r.d||r.c*2<b-a)}return r}}
A.bB.prototype={
$3(a,b,c){var t,s,r,q,p,o,n=this,m=n.b,l=m.b
l===$&&A.cf()
if(!(a<l.length))return A.e(l,a)
t=n.c
if(l[a]>t){l=m.a
if(!(b<l.length))return A.e(l,b)
l=l[b].c>=n.d}else l=!0
if(l)return
if(c-b>1){s=B.b.I(b+c,2)
m=a*2
n.$3(m,b,s)
n.$3(m+1,s,c)
return}m=m.a
if(!(b<m.length))return A.e(m,b)
r=m[b]
m=n.d
l=r.a
q=r.c
p=Math.min(m,l)-Math.max(t,q)
o=Math.abs(t-q)+Math.abs(m-l)
m=n.a
l=m.c
if(!(p>l))t=p===l&&o<m.b
else t=!0
if(t){m.a=r
m.c=p
m.b=o
m.d=!1}else if(p===l&&o===m.b)m.d=!0},
$S:7};(function aliases(){var t=J.L.prototype
t.ae=t.h})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1
t(J,"eu","dD",8)
s(A,"eH","eI",3)
s(A,"d3","el",9)
t(A,"f1","ek",10)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.f,null)
r(A.f,[A.c_,J.aW,A.au,J.S,A.h,A.ah,A.i,A.by,A.z,A.B,A.bC,A.bu,A.I,A.p,A.bs,A.an,A.b_,A.bg,A.ay,A.A,A.bc,A.bL,A.v,A.aR,A.aT,A.bn,A.bI,A.bF,A.ba,A.b2,A.av,A.bE,A.bl,A.aq,A.Z,A.bA])
r(J.aW,[J.aY,J.ak,J.aa,J.a8,J.U])
r(J.aa,[J.L,J.j])
r(J.L,[J.bw,J.N,J.V])
s(J.aX,A.au)
s(J.bo,J.j)
r(J.a8,[J.aj,J.aZ])
r(A.h,[A.O,A.m,A.b9])
r(A.O,[A.T,A.aJ])
s(A.aA,A.T)
s(A.az,A.aJ)
s(A.D,A.az)
r(A.i,[A.am,A.aw,A.b0,A.b8,A.b5,A.bb,A.al,A.aO,A.H,A.ax,A.aS])
r(A.m,[A.Y,A.X])
r(A.B,[A.ab,A.ac,A.ad])
s(A.aB,A.ab)
s(A.aC,A.ac)
s(A.aD,A.ad)
s(A.ar,A.aw)
r(A.I,[A.aQ,A.b7,A.bS,A.bT,A.bU,A.bW,A.bX,A.bB])
r(A.b7,[A.b6,A.a6])
r(A.p,[A.W,A.bd])
s(A.aE,A.bb)
r(A.aQ,[A.bt,A.bJ,A.bG,A.bR,A.bP,A.bV])
s(A.be,A.Y)
r(A.aT,[A.bm,A.br,A.bq])
s(A.b1,A.al)
s(A.bp,A.aR)
s(A.bf,A.bI)
s(A.bh,A.bf)
s(A.bH,A.bh)
r(A.H,[A.as,A.aV])
s(A.M,A.ba)
t(A.aJ,A.v)
t(A.bh,A.bF)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",d4:"double",x:"num",a:"String",a1:"bool",aq:"Null",y:"List",f:"Object",ao:"Map",a9:"JSObject"},mangledNames:{},types:["~(f?,f?)","a(b,b)","a(a)","a(ap)","V(a)","a(a,b,a,a)","b(b,+endMs,needsReview,speaker,startMs,text,translation(b,a1,a,b,a,a?))","~(b,b,b)","b(@,@)","@(@)","b(+end,id,start(b,a,b),+end,id,start(b,a,b))"],arrayRti:Symbol("$ti"),rttc:{"2;id,needsReview":(a,b)=>c=>c instanceof A.aB&&a.b(c.a)&&b.b(c.b),"3;end,id,start":(a,b,c)=>d=>d instanceof A.aC&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"6;endMs,needsReview,speaker,startMs,text,translation":a=>b=>b instanceof A.aD&&A.f3(a,b.a)}}
A.e6(v.typeUniverse,JSON.parse('{"V":"L","bw":"L","N":"L","aY":{"a1":[],"F":[]},"ak":{"F":[]},"aa":{"a9":[]},"L":{"a9":[]},"j":{"y":["1"],"m":["1"],"a9":[],"h":["1"]},"aX":{"au":[]},"bo":{"j":["1"],"y":["1"],"m":["1"],"a9":[],"h":["1"]},"S":{"K":["1"]},"a8":{"x":[],"J":["x"]},"aj":{"b":[],"x":[],"J":["x"],"F":[]},"aZ":{"x":[],"J":["x"],"F":[]},"U":{"a":[],"J":["a"],"bv":[],"F":[]},"O":{"h":["2"]},"ah":{"K":["2"]},"T":{"O":["1","2"],"h":["2"],"h.E":"2"},"aA":{"T":["1","2"],"O":["1","2"],"m":["2"],"h":["2"],"h.E":"2"},"az":{"v":["2"],"y":["2"],"O":["1","2"],"m":["2"],"h":["2"]},"D":{"az":["1","2"],"v":["2"],"y":["2"],"O":["1","2"],"m":["2"],"h":["2"],"v.E":"2","h.E":"2"},"am":{"i":[]},"m":{"h":["1"]},"Y":{"m":["1"],"h":["1"]},"z":{"K":["1"]},"aB":{"ab":[],"B":[]},"aC":{"ac":[],"B":[]},"aD":{"ad":[],"B":[]},"ar":{"i":[]},"b0":{"i":[]},"b8":{"i":[]},"I":{"a7":[]},"aQ":{"a7":[]},"b7":{"a7":[]},"b6":{"a7":[]},"a6":{"a7":[]},"b5":{"i":[]},"W":{"p":["1","2"],"cx":["1","2"],"ao":["1","2"],"p.K":"1","p.V":"2"},"X":{"m":["1"],"h":["1"],"h.E":"1"},"an":{"K":["1"]},"ab":{"B":[]},"ac":{"B":[]},"ad":{"B":[]},"b_":{"dM":[],"bv":[]},"bg":{"at":[],"ap":[]},"b9":{"h":["at"],"h.E":"at"},"ay":{"K":["at"]},"bb":{"i":[]},"aE":{"i":[]},"p":{"ao":["1","2"]},"bd":{"p":["a","@"],"ao":["a","@"],"p.K":"a","p.V":"@"},"be":{"Y":["a"],"m":["a"],"h":["a"],"h.E":"a","Y.E":"a"},"al":{"i":[]},"b1":{"i":[]},"b":{"x":[],"J":["x"]},"y":{"m":["1"],"h":["1"]},"x":{"J":["x"]},"at":{"ap":[]},"a":{"J":["a"],"bv":[]},"ba":{"cp":[]},"aO":{"i":[]},"aw":{"i":[]},"H":{"i":[]},"as":{"i":[]},"aV":{"i":[]},"ax":{"i":[]},"aS":{"i":[]},"b2":{"i":[]},"av":{"i":[]},"Z":{"dO":[]},"M":{"cp":[]}}'))
A.e5(v.typeUniverse,JSON.parse('{"aJ":2,"aR":2,"aT":2}'))
var u=(function rtii(){var t=A.bQ
return{U:t("J<@>"),O:t("m<@>"),C:t("i"),Z:t("a7"),V:t("h<@>"),d:t("j<ao<a,f?>>"),f:t("j<f>"),w:t("j<+end,id,start(b,a,b)>"),E:t("j<+endMs,needsReview,speaker,startMs,text,translation(b,a1,a,b,a,a?)>"),s:t("j<a>"),b:t("j<@>"),T:t("ak"),m:t("a9"),g:t("V"),j:t("y<@>"),L:t("y<b>"),A:t("M"),a:t("ao<a,@>"),P:t("aq"),K:t("f"),J:t("fd"),e:t("+()"),W:t("+end,id,start(b,a,b)"),v:t("+endMs,needsReview,speaker,startMs,text,translation(b,a1,a,b,a,a?)"),F:t("at"),N:t("a"),M:t("a(ap)"),R:t("F"),o:t("N"),y:t("a1"),i:t("d4"),S:t("b"),Q:t("cr<aq>?"),z:t("a9?"),Y:t("y<@>?"),X:t("f?"),x:t("a?"),G:t("a(ap)?"),u:t("a1?"),I:t("d4?"),t:t("b?"),n:t("x?"),H:t("x"),B:t("~(a,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.m=J.aW.prototype
B.a=J.j.prototype
B.b=J.aj.prototype
B.n=J.a8.prototype
B.c=J.U.prototype
B.o=J.aa.prototype
B.u=new A.bn()
B.j=new A.bm()
B.k=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.e=new A.bp()
B.l=new A.b2()
B.d=new A.by()
B.p=new A.bq(null)
B.q=new A.br(null,null)
B.f=new A.M(0,"md")
B.h=new A.M(1,"srt")
B.i=new A.M(2,"json")
B.r=t([B.f,B.h,B.i],A.bQ("j<M>"))
B.t=A.fa("f")})();(function staticFields(){$.u=A.t([],u.f)
$.cA=null
$.cm=null
$.cl=null
$.bK=A.t([],A.bQ("j<y<f>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"fc","db",()=>A.d6("_$dart_dartClosure"))
t($,"fb","bZ",()=>A.d6("_$dart_dartClosure_dartJSInterop"))
t($,"fp","dm",()=>A.t([new J.aX()],A.bQ("j<au>")))
t($,"fe","dc",()=>A.G(A.bD({
toString:function(){return"$receiver$"}})))
t($,"ff","dd",()=>A.G(A.bD({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"fg","de",()=>A.G(A.bD(null)))
t($,"fh","df",()=>A.G(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"fk","di",()=>A.G(A.bD(void 0)))
t($,"fl","dj",()=>A.G(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"fj","dh",()=>A.G(A.cF(null)))
t($,"fi","dg",()=>A.G(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"fn","dl",()=>A.G(A.cF(void 0)))
t($,"fm","dk",()=>A.G(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"fo","bj",()=>A.d7(B.t))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}}()
hunkHelpers.setOrUpdateInterceptorsByTag({})
hunkHelpers.setOrUpdateLeafTags({})})()
Function.prototype.$0=function(){return this()}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.f2
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
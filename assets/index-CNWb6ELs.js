const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/HomePage-BwjCtbfB.js","assets/CodeBlock-DiozBwbS.js","assets/CodeBlock-BHsote2F.css","assets/ComponentGrid-OvUsBJBg.js","assets/ComponentGrid-CVi1sLVQ.css","assets/usePageMeta-h8YLXLSu.js","assets/HomePage-DGZFG3m3.css","assets/ComponentsOverview-BmiS1Bao.js","assets/PageHeader-CPLtE63O.js","assets/PageHeader-DyN4Qpos.css","assets/ComponentsOverview-CjL07Nzz.css","assets/ComponentPage-tzy9M3x9.js","assets/ComponentPage-DjSZnxX1.css","assets/ColorsPage-Ci5Fq5dr.js","assets/useCssVar-DWFWdGAB.js","assets/ColorsPage-QwFHKLxn.css","assets/TypographyPage-ZAXEpJ1C.js","assets/TokenValue-C0K768tP.js","assets/TokenValue-PpXv62mX.css","assets/TypographyPage-Dr8BWx-J.css","assets/SpacingPage-BD0bDs5B.js","assets/SpacingPage-ChIpvDMM.css","assets/RadiusPage-BpwSnyUB.js","assets/RadiusPage-Bi4fMK8u.css","assets/MotionPage-DpLXhjOl.js","assets/MotionPage-DzGmTf14.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();/**
* @vue/shared v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function oi(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Re={},jn=[],Xt=()=>{},Kl=()=>!1,Ls=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Fs=e=>e.startsWith("onUpdate:"),We=Object.assign,si=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},_c=Object.prototype.hasOwnProperty,Ve=(e,t)=>_c.call(e,t),ge=Array.isArray,Vn=e=>es(e)==="[object Map]",ws=e=>es(e)==="[object Set]",Di=e=>es(e)==="[object Date]",we=e=>typeof e=="function",Fe=e=>typeof e=="string",Ct=e=>typeof e=="symbol",ze=e=>e!==null&&typeof e=="object",Ql=e=>(ze(e)||we(e))&&we(e.then)&&we(e.catch),Yl=Object.prototype.toString,es=e=>Yl.call(e),wc=e=>es(e).slice(8,-1),Xl=e=>es(e)==="[object Object]",Ns=e=>Fe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,So=oi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Js=e=>{const t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},kc=/-\w/g,ht=Js(e=>e.replace(kc,t=>t.slice(1).toUpperCase())),xc=/\B([A-Z])/g,Dn=Js(e=>e.replace(xc,"-$1").toLowerCase()),Gs=Js(e=>e.charAt(0).toUpperCase()+e.slice(1)),va=Js(e=>e?`on${Gs(e)}`:""),Qt=(e,t)=>!Object.is(e,t),ga=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Zl=(e,t,n,o=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:o,value:n})},Cc=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Bc=e=>{const t=Fe(e)?Number(e):NaN;return isNaN(t)?e:t};let Ei;const Us=()=>Ei||(Ei=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function xe(e){if(ge(e)){const t={};for(let n=0;n<e.length;n++){const o=e[n],s=Fe(o)?Ic(o):xe(o);if(s)for(const a in s)t[a]=s[a]}return t}else if(Fe(e)||ze(e))return e}const $c=/;(?![^(]*\))/g,Vc=/:([^]+)/,Tc=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Ic(e){const t={};return e.replace(Tc,n=>n.startsWith("/*")?"":n).split($c).forEach(n=>{if(n){const o=n.split(Vc);o.length>1&&(t[o[0].trim()]=o[1].trim())}}),t}function oe(e){let t="";if(Fe(e))t=e;else if(ge(e))for(let n=0;n<e.length;n++){const o=oe(e[n]);o&&(t+=o+" ")}else if(ze(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}function Da(e){if(!e)return null;let{class:t,style:n}=e;return t&&!Fe(t)&&(e.class=oe(t)),n&&(e.style=xe(n)),e}const Sc="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",zc=oi(Sc);function er(e){return!!e||e===""}function Ac(e,t,n){if(e.length!==t.length)return!1;let o=!0;for(let s=0;o&&s<e.length;s++)o=Hs(e[s],t[s],n);return o}function Pi(e,t,n){if(e.size!==t.size)return!1;const o=Array.from(t),s=new Uint8Array(o.length);for(const a of e){let i=-1;for(let l=0;l<o.length;l++)if(!s[l]&&Hs(a,o[l],n)){i=l;break}if(i<0)return!1;s[i]=1}return!0}function Dc(e,t,n){let o=Vn(e),s=Vn(t);if(o||s||(o=ws(e),s=ws(t),o||s))return o&&s?Pi(e,t,n):!1;const a=Object.keys(e).length,i=Object.keys(t).length;if(a!==i)return!1;for(const l in e){const c=e.hasOwnProperty(l),u=t.hasOwnProperty(l);if(c&&!u||!c&&u||!Hs(e[l],t[l],n))return!1}return String(e)===String(t)}function Ri(e,t,n,o){n||(n=[new Map,new Map]);const[s,a]=n;if(s.has(e)||a.has(t))return s.get(e)===t&&a.get(t)===e;s.set(e,t),a.set(t,e);const i=o(e,t,n);return s.delete(e),a.delete(t),i}function Hs(e,t,n){if(e===t)return!0;let o=Di(e),s=Di(t);return o||s?o&&s?e.getTime()===t.getTime():!1:(o=Ct(e),s=Ct(t),o||s?e===t:(o=ge(e),s=ge(t),o||s?o&&s?Ri(e,t,n,Ac):!1:(o=ze(e),s=ze(t),o||s?!o||!s?!1:Ri(e,t,n,Dc):String(e)===String(t))))}const tr=e=>!!(e&&e.__v_isRef===!0),R=e=>Fe(e)?e:e==null?"":ge(e)||ze(e)&&(e.toString===Yl||!we(e.toString))?tr(e)?R(e.value):JSON.stringify(e,nr,2):String(e),nr=(e,t)=>tr(t)?nr(e,t.value):Vn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[o,s],a)=>(n[ha(o,a)+" =>"]=s,n),{})}:ws(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ha(n))}:Ct(t)?ha(t):ze(t)&&!ge(t)&&!Xl(t)?String(t):t,ha=(e,t="")=>{var n;return Ct(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Xe;class or{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Xe&&(Xe.active?(this.parent=Xe,this.index=(Xe.scopes||(Xe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const o=this.scopes.slice();for(t=0,n=o.length;t<n;t++)o[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}const o=this.effects.slice();for(t=0,n=o.length;t<n;t++)o[t].resume()}}run(t){if(this._active){const n=Xe;try{return Xe=this,t()}finally{Xe=n}}}on(){++this._on===1&&(this.prevScope=Xe,Xe=this)}off(){if(this._on>0&&--this._on===0){if(Xe===this)Xe=this.prevScope;else{let t=Xe;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,o;for(n=0,o=this.effects.length;n<o;n++)this.effects[n].stop();for(this.effects.length=0,n=0,o=this.cleanups.length;n<o;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(n=0,o=s.length;n<o;n++)s[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function sr(e){return new or(e)}function ar(){return Xe}function Ec(e,t=!1){Xe&&Xe.cleanups.push(e)}let Le;const ya=new WeakSet;class ir{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Xe&&(Xe.active?Xe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ya.has(this)&&(ya.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||rr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Oi(this),dr(this);const t=Le,n=Pt;Le=this,Pt=!0;try{return this.fn()}finally{cr(this),Le=t,Pt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)li(t);this.deps=this.depsTail=void 0,Oi(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ya.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ea(this)&&this.run()}get dirty(){return Ea(this)}}let lr=0,zo,Ao;function rr(e,t=!1){if(e.flags|=8,t){e.next=Ao,Ao=e;return}e.next=zo,zo=e}function ai(){lr++}function ii(){if(--lr>0)return;if(Ao){let t=Ao;for(Ao=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;zo;){let t=zo;for(zo=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=n}}if(e)throw e}function dr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function cr(e){let t,n=e.depsTail,o=n;for(;o;){const s=o.prevDep;o.version===-1?(o===n&&(n=s),li(o),Pc(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=s}e.deps=t,e.depsTail=n}function Ea(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ur(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function ur(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Lo)||(e.globalVersion=Lo,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ea(e))))return;e.flags|=2;const t=e.dep,n=Le,o=Pt;Le=e,Pt=!0;try{dr(e);const s=e.fn(e._value);(t.version===0||Qt(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{Le=n,Pt=o,cr(e),e.flags&=-3}}function li(e,t=!1){const{dep:n,prevSub:o,nextSub:s}=e;if(o&&(o.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=o,e.nextSub=void 0),n.subs===e&&(n.subs=o,!o&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)li(a,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Pc(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Pt=!0;const pr=[];function nn(){pr.push(Pt),Pt=!1}function on(){const e=pr.pop();Pt=e===void 0?!0:e}function Oi(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Le;Le=void 0;try{t()}finally{Le=n}}}let Lo=0,Rc=class{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}};class ri{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Le||!Pt||Le===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Le)n=this.activeLink=new Rc(Le,this),Le.deps?(n.prevDep=Le.depsTail,Le.depsTail.nextDep=n,Le.depsTail=n):Le.deps=Le.depsTail=n,mr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const o=n.nextDep;o.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=o),n.prevDep=Le.depsTail,n.nextDep=void 0,Le.depsTail.nextDep=n,Le.depsTail=n,Le.deps===n&&(Le.deps=o)}return n}trigger(t){this.version++,Lo++,this.notify(t)}notify(t){ai();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ii()}}}function mr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)mr(o)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const ks=new WeakMap,Kn=Symbol(""),Pa=Symbol(""),Fo=Symbol("");function lt(e,t,n){if(Pt&&Le){let o=ks.get(e);o||ks.set(e,o=new Map);let s=o.get(n);s||(o.set(n,s=new ri),s.map=o,s.key=n),s.track()}}function cn(e,t,n,o,s,a){const i=ks.get(e);if(!i){Lo++;return}const l=c=>{c&&c.trigger()};if(ai(),t==="clear")i.forEach(l);else{const c=ge(e),u=c&&Ns(n);if(c&&n==="length"){const p=Number(o);i.forEach((m,h)=>{(h==="length"||h===Fo||!Ct(h)&&h>=p)&&l(m)})}else switch((n!==void 0||i.has(void 0))&&l(i.get(n)),u&&l(i.get(Fo)),t){case"add":c?u&&l(i.get("length")):(l(i.get(Kn)),Vn(e)&&l(i.get(Pa)));break;case"delete":c||(l(i.get(Kn)),Vn(e)&&l(i.get(Pa)));break;case"set":Vn(e)&&l(i.get(Kn));break}}ii()}function Oc(e,t){const n=ks.get(e);return n&&n.get(t)}function so(e){const t=Be(e);return t===e||(lt(t,"iterate",Fo),xt(e))?t:sn(e)?Zt(e)?t.map(n=>Tn(It(n))):t.map(Tn):t.map(It)}function js(e){return lt(e=Be(e),"iterate",Fo),e}function jt(e,t){return sn(e)?Tn(Zt(e)?It(t):t):It(t)}const Lc={__proto__:null,[Symbol.iterator](){return ba(this,Symbol.iterator,e=>jt(this,e))},concat(...e){return so(this).concat(...e.map(t=>ge(t)?so(t):t))},entries(){return ba(this,"entries",e=>(e[1]=jt(this,e[1]),e))},every(e,t){return an(this,"every",e,t,void 0,arguments)},filter(e,t){return an(this,"filter",e,t,n=>n.map(o=>jt(this,o)),arguments)},find(e,t){return an(this,"find",e,t,n=>jt(this,n),arguments)},findIndex(e,t){return an(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return an(this,"findLast",e,t,n=>jt(this,n),arguments)},findLastIndex(e,t){return an(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return an(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ma(this,"includes",e)},indexOf(...e){return Ma(this,"indexOf",e)},join(e){return so(this).join(e)},lastIndexOf(...e){return Ma(this,"lastIndexOf",e)},map(e,t){return an(this,"map",e,t,void 0,arguments)},pop(){return ko(this,"pop")},push(...e){return ko(this,"push",e)},reduce(e,...t){return Fi(this,"reduce",e,t)},reduceRight(e,...t){return Fi(this,"reduceRight",e,t)},shift(){return ko(this,"shift")},some(e,t){return an(this,"some",e,t,void 0,arguments)},splice(...e){return ko(this,"splice",e)},toReversed(){return so(this).toReversed()},toSorted(e){return so(this).toSorted(e)},toSpliced(...e){return so(this).toSpliced(...e)},unshift(...e){return ko(this,"unshift",e)},values(){return ba(this,"values",e=>jt(this,e))}};function ba(e,t,n){const o=js(e),s=o[t],a=s.call(o);if(o!==e&&!xt(e)){if(a[Symbol.toStringTag]==="Array Iterator"){const i=Object.create(Object.getPrototypeOf(a));return i.next=()=>Li(a.next(),n),s!==fr[t]&&Object.defineProperties(i,{return:{get(){const l=a.return;return typeof l=="function"?l.bind(a):l}},throw:{get(){const l=a.throw;return typeof l=="function"?l.bind(a):l}}}),i}a._next=a.next,a.next=()=>Li(a._next(),n)}return a}function Li(e,t){return e.done||(e.value=t(e.value)),e}const fr=Array.prototype;function an(e,t,n,o,s,a){const i=js(e),l=i!==e&&!xt(e),c=i[t];if(c!==fr[t]){const m=c.apply(e,a);return l?It(m):m}let u=n;i!==e&&(l?u=function(m,h){return n.call(this,jt(e,m),h,e)}:n.length>2&&(u=function(m,h){return n.call(this,m,h,e)}));const p=c.call(i,u,o);return l&&s?s(p):p}function Fi(e,t,n,o){const s=js(e),a=s!==e&&!xt(e);let i=n,l=!1;s!==e&&(a?(l=o.length===0,i=function(u,p,m){return l&&(l=!1,u=jt(e,u)),n.call(this,u,jt(e,p),m,e)}):n.length>3&&(i=function(u,p,m){return n.call(this,u,p,m,e)}));const c=s[t](i,...o);return l?jt(e,c):c}function Ma(e,t,n){const o=Be(e);lt(o,"iterate",Fo);const s=o[t](...n);return(s===-1||s===!1)&&Ws(n[0])?(n[0]=Be(n[0]),o[t](...n)):s}function ko(e,t,n=[]){nn(),ai();const o=Be(e)[t].apply(e,n);return ii(),on(),o}const Fc=oi("__proto__,__v_isRef,__isVue"),vr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ct));function Nc(e){Ct(e)||(e=String(e));const t=Be(this);return lt(t,"has",e),t.hasOwnProperty(e)}class gr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,o){if(n==="__v_skip")return t.__v_skip;const s=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return a;if(n==="__v_raw")return o===(s?a?Yc:Mr:a?br:yr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(o)?t:void 0;const i=ge(t);if(!s){let c;if(i&&(c=Lc[n]))return c;if(n==="hasOwnProperty")return Nc}const l=Reflect.get(t,n,je(t)?t:o);if((Ct(n)?vr.has(n):Fc(n))||(s||lt(t,"get",n),a))return l;if(je(l)){const c=i&&Ns(n)?l:l.value;return s&&ze(c)?No(c):c}return ze(l)?s?No(l):En(l):l}}class hr extends gr{constructor(t=!1){super(!1,t)}set(t,n,o,s){let a=t[n];const i=ge(t)&&Ns(n);if(!this._isShallow){const u=sn(a);if(!xt(o)&&!sn(o)&&(a=Be(a),o=Be(o)),!i&&je(a)&&!je(o))return u||(a.value=o),!0}const l=i?Number(n)<t.length:Ve(t,n),c=Reflect.set(t,n,o,je(t)?t:s);return t===Be(s)&&c&&(l?Qt(o,a)&&cn(t,"set",n,o):cn(t,"add",n,o)),c}deleteProperty(t,n){const o=Ve(t,n);t[n];const s=Reflect.deleteProperty(t,n);return s&&o&&cn(t,"delete",n,void 0),s}has(t,n){const o=Reflect.has(t,n);return(!Ct(n)||!vr.has(n))&&lt(t,"has",n),o}ownKeys(t){return lt(t,"iterate",ge(t)?"length":Kn),Reflect.ownKeys(t)}}class Jc extends gr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Gc=new hr,Uc=new Jc,Hc=new hr(!0);const Ra=e=>e,us=e=>Reflect.getPrototypeOf(e);function jc(e,t,n){return function(...o){const s=this.__v_raw,a=Be(s),i=Vn(a),l=e==="entries"||e===Symbol.iterator&&i,c=e==="keys"&&i,u=s[e](...o),p=n?Ra:t?Tn:It;return!t&&lt(a,"iterate",c?Pa:Kn),We(Object.create(u),{next(){const{value:m,done:h}=u.next();return h?{value:m,done:h}:{value:l?[p(m[0]),p(m[1])]:p(m),done:h}}})}}function ps(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Wc(e,t){const n={get(s){const a=this.__v_raw,i=Be(a),l=Be(s);e||(Qt(s,l)&&lt(i,"get",s),lt(i,"get",l));const{has:c}=us(i),u=t?Ra:e?Tn:It;if(c.call(i,s))return u(a.get(s));if(c.call(i,l))return u(a.get(l));a!==i&&a.get(s)},get size(){const s=this.__v_raw;return!e&&lt(Be(s),"iterate",Kn),s.size},has(s){const a=this.__v_raw,i=Be(a),l=Be(s);return e||(Qt(s,l)&&lt(i,"has",s),lt(i,"has",l)),s===l?a.has(s):a.has(s)||a.has(l)},forEach(s,a){const i=this,l=i.__v_raw,c=Be(l),u=t?Ra:e?Tn:It;return!e&&lt(c,"iterate",Kn),l.forEach((p,m)=>s.call(a,u(p),u(m),i))}};return We(n,e?{add:ps("add"),set:ps("set"),delete:ps("delete"),clear:ps("clear")}:{add(s){const a=Be(this),i=us(a),l=Be(s),c=!t&&!xt(s)&&!sn(s)?l:s;return i.has.call(a,c)||Qt(s,c)&&i.has.call(a,s)||Qt(l,c)&&i.has.call(a,l)||(a.add(c),cn(a,"add",c,c)),this},set(s,a){!t&&!xt(a)&&!sn(a)&&(a=Be(a));const i=Be(this),{has:l,get:c}=us(i);let u=l.call(i,s);u||(s=Be(s),u=l.call(i,s));const p=c.call(i,s);return i.set(s,a),u?Qt(a,p)&&cn(i,"set",s,a):cn(i,"add",s,a),this},delete(s){const a=Be(this),{has:i,get:l}=us(a);let c=i.call(a,s);c||(s=Be(s),c=i.call(a,s)),l&&l.call(a,s);const u=a.delete(s);return c&&cn(a,"delete",s,void 0),u},clear(){const s=Be(this),a=s.size!==0,i=s.clear();return a&&cn(s,"clear",void 0,void 0),i}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=jc(s,e,t)}),n}function di(e,t){const n=Wc(e,t);return(o,s,a)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_isShallow"?t:s==="__v_raw"?o:Reflect.get(Ve(n,s)&&s in o?n:o,s,a)}const qc={get:di(!1,!1)},Kc={get:di(!1,!0)},Qc={get:di(!0,!1)};const yr=new WeakMap,br=new WeakMap,Mr=new WeakMap,Yc=new WeakMap;function Xc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function En(e){return sn(e)?e:ci(e,!1,Gc,qc,yr)}function _r(e){return ci(e,!1,Hc,Kc,br)}function No(e){return ci(e,!0,Uc,Qc,Mr)}function ci(e,t,n,o,s){if(!ze(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const a=s.get(e);if(a)return a;const i=Xc(wc(e));if(i===0)return e;const l=new Proxy(e,i===2?o:n);return s.set(e,l),l}function Zt(e){return sn(e)?Zt(e.__v_raw):!!(e&&e.__v_isReactive)}function sn(e){return!!(e&&e.__v_isReadonly)}function xt(e){return!!(e&&e.__v_isShallow)}function Ws(e){return e?!!e.__v_raw:!1}function Be(e){const t=e&&e.__v_raw;return t?Be(t):e}function qs(e){return!Ve(e,"__v_skip")&&Object.isExtensible(e)&&Zl(e,"__v_skip",!0),e}const It=e=>ze(e)?En(e):e,Tn=e=>ze(e)?No(e):e;function je(e){return e?e.__v_isRef===!0:!1}function A(e){return wr(e,!1)}function Zc(e){return wr(e,!0)}function wr(e,t){return je(e)?e:new eu(e,t)}class eu{constructor(t,n){this.dep=new ri,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Be(t),this._value=n?t:It(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,o=this.__v_isShallow||xt(t)||sn(t);t=o?t:Be(t),Qt(t,n)&&(this._rawValue=t,this._value=o?t:It(t),this.dep.trigger())}}function r(e){return je(e)?e.value:e}function At(e){return we(e)?e():r(e)}const tu={get:(e,t,n)=>t==="__v_raw"?e:r(Reflect.get(e,t,n)),set:(e,t,n,o)=>{const s=e[t];return je(s)&&!je(n)?(s.value=n,!0):Reflect.set(e,t,n,o)}};function kr(e){return Zt(e)?e:new Proxy(e,tu)}function nu(e){const t=ge(e)?new Array(e.length):{};for(const n in e)t[n]=su(e,n);return t}class ou{constructor(t,n,o){this._object=t,this._defaultValue=o,this.__v_isRef=!0,this._value=void 0,this._key=Ct(n)?n:String(n),this._raw=Be(t);let s=!0,a=t;if(!ge(t)||Ct(this._key)||!Ns(this._key))do s=!Ws(a)||xt(a);while(s&&(a=a.__v_raw));this._shallow=s}get value(){let t=this._object[this._key];return this._shallow&&(t=r(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&je(this._raw[this._key])){const n=this._object[this._key];if(je(n)){n.value=t;return}}this._object[this._key]=t}get dep(){return Oc(this._raw,this._key)}}function su(e,t,n){return new ou(e,t,n)}class au{constructor(t,n,o){this.fn=t,this.setter=n,this._value=void 0,this.dep=new ri(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Lo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=o}notify(){if(this.flags|=16,!(this.flags&8)&&Le!==this)return rr(this,!0),!0}get value(){const t=this.dep.track();return ur(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function iu(e,t,n=!1){let o,s;return we(e)?o=e:(o=e.get,s=e.set),new au(o,s,n)}const ms={},xs=new WeakMap;let Jn;function lu(e,t=!1,n=Jn){if(n){let o=xs.get(n);o||xs.set(n,o=[]),o.push(e)}}function ru(e,t,n=Re){const{immediate:o,deep:s,once:a,scheduler:i,augmentJob:l,call:c}=n,u=L=>s?L:xt(L)||s===!1||s===0?un(L,1):un(L);let p,m,h,b,x=!1,V=!1;if(je(e)?(m=()=>e.value,x=xt(e)):Zt(e)?(m=()=>u(e),x=!0):ge(e)?(V=!0,x=e.some(L=>Zt(L)||xt(L)),m=()=>e.map(L=>{if(je(L))return L.value;if(Zt(L))return u(L);if(we(L))return c?c(L,2):L()})):we(e)?t?m=c?()=>c(e,2):e:m=()=>{if(h){nn();try{h()}finally{on()}}const L=Jn;Jn=p;try{return c?c(e,3,[b]):e(b)}finally{Jn=L}}:m=Xt,t&&s){const L=m,K=s===!0?1/0:s;m=()=>un(L(),K)}const T=ar(),z=()=>{p.stop(),T&&T.active&&si(T.effects,p)};if(a&&t){const L=t;t=(...K)=>{try{return L(...K)}finally{z()}}}let D=V?new Array(e.length).fill(ms):ms;const P=L=>{if(!(!(p.flags&1)||!p.dirty&&!L))if(t){const K=p.run();if(L||s||x||(V?K.some((ce,Y)=>Qt(ce,D[Y])):Qt(K,D))){const ce=Jn;nn();try{h&&h(),Jn=p;const Y=[K,D===ms?void 0:V&&D[0]===ms?[]:D,b];D=K,c?c(t,3,Y):t(...Y)}finally{Jn=ce,on()}}}else p.run()};return l&&l(P),p=new ir(m),p.scheduler=i?()=>i(P,!1):P,b=L=>lu(L,!1,p),h=p.onStop=()=>{const L=xs.get(p);if(L){if(c)c(L,4);else for(const K of L)K();xs.delete(p)}},t?o?P(!0):D=p.run():i?i(P.bind(null,!0),!0):p.run(),z.pause=p.pause.bind(p),z.resume=p.resume.bind(p),z.stop=z,z}function un(e,t=1/0,n){if(t<=0||!ze(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,je(e))un(e.value,t,n);else if(ge(e))for(let o=0;o<e.length;o++)un(e[o],t,n);else if(ws(e)||Vn(e))e.forEach(o=>{un(o,t,n)});else if(Xl(e)){for(const o in e)un(e[o],t,n);for(const o of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,o)&&un(e[o],t,n)}return e}/**
* @vue/runtime-core v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ts(e,t,n,o){try{return o?e(...o):e()}catch(s){Ks(s,t,n)}}function St(e,t,n,o){if(we(e)){const s=ts(e,t,n,o);return s&&Ql(s)&&s.catch(a=>{Ks(a,t,n)}),s}if(ge(e)){const s=[];for(let a=0;a<e.length;a++)s.push(St(e[a],t,n,o));return s}}function Ks(e,t,n,o=!0){const s=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:i}=t&&t.appContext.config||Re;if(t){let l=t.parent;const c=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const p=l.ec;if(p){for(let m=0;m<p.length;m++)if(p[m](e,c,u)===!1)return}l=l.parent}if(a){nn(),ts(a,null,10,[e,c,u]),on();return}}du(e,n,s,o,i)}function du(e,t,n,o=!0,s=!1){if(s)throw e;console.error(e)}const vt=[];let zt=-1;const Wt=[];let Bn=null,lo=0;const xr=Promise.resolve();let Cs=null;function dt(e){const t=Cs||xr;return e?t.then(this?e.bind(this):e):t}function cu(e){let t=zt+1,n=vt.length;for(;t<n;){const o=t+n>>>1,s=vt[o],a=Jo(s);a<e||a===e&&s.flags&2?t=o+1:n=o}return t}function ui(e){if(!(e.flags&1)){const t=Jo(e),n=vt[vt.length-1];!n||!(e.flags&2)&&t>=Jo(n)?vt.push(e):vt.splice(cu(t),0,e),e.flags|=1,Cr()}}function Cr(){Cs||(Cs=xr.then(Vr))}function uu(e){if(!ge(e))Bn&&e.id===-1?Bn.splice(lo+1,0,e):e.flags&1||(Wt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Wt.push(e[t]);Cr()}function Br(e,t,n,o=zt+1){for(;o<vt.length;o++){const s=vt[o];if(s&&s.flags&2){if(e&&s.id!==e.uid||t!==void 0&&!(s.id>=t))continue;vt.splice(o,1),o=e?o-1:zt,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function $r(e,t,n=0){if(Wt.length){let o=Wt,s=0;if(t){o=[];for(let i=0;i<Wt.length;i++){const l=Wt[i];(l.i!==void 0?!l.i||l.i.uid<n:t.has(l))?Wt[s++]=l:o.push(l)}}const a=[...new Set(o)].sort((i,l)=>Jo(i)-Jo(l));if(Wt.length=s,Bn){for(let i=0;i<a.length;i++)Bn.push(a[i]);return}for(Bn=a,lo=0;lo<Bn.length;lo++){const i=Bn[lo];i.flags&4&&(i.flags&=-2),i.flags&8||i(),i.flags&=-2}Bn=null,lo=0}}let _a=!1;function pu(e,t){if(_a){e();return}const n=t===void 0?void 0:new Set(Wt);e(),_a=!0;try{Br(void 0,t),$r(void 0,n,t)}finally{_a=!1}}const Jo=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Vr(e){try{for(zt=0;zt<vt.length;zt++){const t=vt[zt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),ts(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;zt<vt.length;zt++){const t=vt[zt];t&&(t.flags&=-2)}zt=-1,vt.length=0,$r(),Cs=null,(vt.length||Wt.length)&&Vr()}}let st=null,Tr=null;function Bs(e){const t=st;return st=e,Tr=e&&e.type.__scopeId||null,t}function f(e,t=st,n){if(!t||e._n)return e;const o=(...s)=>{o._d&&Is(-1);const a=Bs(t),i=fn.length;let l;try{l=e(...s)}finally{for(let c=fn.length;c>i;c--)hi();Bs(a),o._d&&Is(1)}return l};return o._n=!0,o._c=!0,o._d=!0,o}function Pn(e,t){if(st===null)return e;const n=ta(st),o=e.dirs||(e.dirs=[]);for(let s=0;s<t.length;s++){let[a,i,l,c=Re]=t[s];a&&(we(a)&&(a={mounted:a,updated:a}),a.deep&&un(i),o.push({dir:a,instance:n,value:i,oldValue:void 0,arg:l,modifiers:c}))}return e}function Ln(e,t,n,o){const s=e.dirs,a=t&&t.dirs;for(let i=0;i<s.length;i++){const l=s[i];a&&(l.oldValue=a[i].value);let c=l.dir[o];c&&(nn(),St(c,n,8,[e.el,l,e,t]),on())}}function Rt(e,t){if(rt){let n=rt.provides;const o=rt.parent&&rt.parent.provides;o===n&&(n=rt.provides=Object.create(o)),n[e]=t}}function Ze(e,t,n=!1){const o=yo();if(o||Qn){let s=Qn?Qn._context.provides:o?o.parent==null||o.ce?o.vnode.appContext&&o.vnode.appContext.provides:o.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return n&&we(t)?t.call(o&&o.proxy):t}}function mu(){return!!(yo()||Qn)}const fu=Symbol.for("v-scx"),vu=()=>Ze(fu);function gu(e,t){return pi(e,null,t)}function Se(e,t,n){return pi(e,t,n)}function pi(e,t,n=Re){const{immediate:o,deep:s,flush:a,once:i}=n,l=We({},n),c=t&&o||!t&&a!=="post";let u;if(Wo){if(a==="sync"){const b=vu();u=b.__watcherHandles||(b.__watcherHandles=[])}else if(!c){const b=()=>{};return b.stop=Xt,b.resume=Xt,b.pause=Xt,b}}const p=rt;l.call=(b,x,V)=>St(b,p,x,V);let m=!1;a==="post"?l.scheduler=b=>{b.i=p,mt(b,p&&p.suspense)}:a!=="sync"&&(m=!0,l.scheduler=(b,x)=>{x?b():ui(b)}),l.augmentJob=b=>{t&&(b.flags|=4),m&&(b.flags|=2,p&&(b.id=p.uid,b.i=p))};const h=ru(e,t,l);return Wo&&(u?u.push(h):c&&h()),h}function hu(e,t,n){const o=this.proxy,s=Fe(e)?e.includes(".")?Ir(o,e):()=>o[e]:e.bind(o,o);let a;we(t)?a=t:(a=t.handler,n=t);const i=os(this),l=pi(s,a.bind(o),n);return i(),l}function Ir(e,t){const n=t.split(".");return()=>{let o=e;for(let s=0;s<n.length&&o;s++)o=o[n[s]];return o}}const kn=new WeakMap,Sr=Symbol("_vte"),Qs=e=>e.__isTeleport,Gn=e=>e&&(e.disabled||e.disabled===""),yu=e=>e&&(e.defer||e.defer===""),Ni=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ji=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Oa=(e,t)=>{const n=e&&e.to;return Fe(n)?t?t(n):null:n},bu={name:"Teleport",__isTeleport:!0,process(e,t,n,o,s,a,i,l,c,u){const{mc:p,pc:m,pbc:h,o:{insert:b,querySelector:x,createText:V,createComment:T,parentNode:z}}=u,D=Gn(t.props);let{dynamicChildren:P}=t;const L=(Y,X,G)=>{Y.shapeFlag&16&&p(Y.children,X,G,s,a,i,l,c)},K=(Y=t)=>{const X=Gn(Y.props),G=Y.target=Oa(Y.props,x),E=La(G,Y,V,b);G&&(i!=="svg"&&Ni(G)?i="svg":i!=="mathml"&&Ji(G)&&(i="mathml"),s&&s.isCE&&(s.ce._teleportTargets||(s.ce._teleportTargets=new Set)).add(G),X||(L(Y,G,E),Vo(Y,!1)))},ce=Y=>{const X=()=>{if(kn.get(Y)===X){if(kn.delete(Y),Gn(Y.props)){const G=z(Y.el)||n;L(Y,G,Y.anchor),Vo(Y,!0)}K(Y)}};kn.set(Y,X),mt(X,a)};if(e==null){const Y=t.el=V(""),X=t.anchor=V("");if(b(Y,n,o),b(X,n,o),yu(t.props)||a&&a.pendingBranch){ce(t);return}D&&(L(t,n,X),Vo(t,!0)),K()}else{t.el=e.el;const Y=t.anchor=e.anchor,X=kn.get(e);if(X){X.flags|=8,kn.delete(e),ce(t);return}t.targetStart=e.targetStart;const G=t.target=e.target,E=t.targetAnchor=e.targetAnchor,B=Gn(e.props),$=B?n:G,O=B?Y:E;if(i==="svg"||Ni(G)?i="svg":(i==="mathml"||Ji(G))&&(i="mathml"),P?(h(e.dynamicChildren,P,$,s,a,i,l),gi(e,t,!0)):c||m(e,t,$,O,s,a,i,l,!1),D)B?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):fs(t,n,Y,u,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const Z=Oa(t.props,x);Z&&(t.target=Z,fs(t,Z,null,u,0))}else B&&fs(t,G,E,u,1);Vo(t,D)}},remove(e,t,n,{um:o,o:{remove:s}},a){const{shapeFlag:i,children:l,anchor:c,targetStart:u,targetAnchor:p,target:m,props:h}=e,b=Gn(h),x=a||!b,V=kn.get(e);if(V&&(V.flags|=8,kn.delete(e)),m&&(s(u),s(p)),a&&s(c),!V&&(b||m)&&i&16)for(let T=0;T<l.length;T++){const z=l[T];o(z,t,n,x,!!z.dynamicChildren)}},move:fs,hydrate:Mu};function fs(e,t,n,{o:{insert:o},m:s},a=2){a===0&&(e.targetStart&&o(e.targetStart,t,n),o(e.targetAnchor,t,n),n=e.targetAnchor);const{el:i,anchor:l,shapeFlag:c,children:u,props:p}=e,m=a===2;if(m&&o(i,t,n),!kn.has(e)&&(!m||Gn(p))&&c&16)for(let h=0;h<u.length;h++)s(u[h],t,n,2);m&&o(l,t,n)}function Mu(e,t,n,o,s,a,{o:{nextSibling:i,parentNode:l,querySelector:c,insert:u,createText:p}},m){function h(T,z){let D=z;for(;D;){if(D&&D.nodeType===8){if(D.data==="teleport start anchor")t.targetStart=D;else if(D.data==="teleport anchor"){t.targetAnchor=D,T._lpa=t.targetAnchor&&i(t.targetAnchor);break}}D=i(D)}}function b(T,z){z.anchor=m(i(T),z,l(T),n,o,s,a)}const x=t.target=Oa(t.props,c),V=Gn(t.props);if(x){const T=x._lpa||x.firstChild;t.shapeFlag&16&&(V?(b(e,t),h(x,T),t.targetAnchor||La(x,t,p,u,l(e)===x?e:null)):(t.anchor=i(e),h(x,T),t.targetAnchor||La(x,t,p,u),m(T&&i(T),t,x,n,o,s,a))),Vo(t,V)}else V&&t.shapeFlag&16&&(b(e,t),t.targetStart=e,t.targetAnchor=i(e));return t.anchor&&i(t.anchor)}const hn=bu;function Vo(e,t){const n=e.ctx;if(n&&n.ut){let o,s;for(t?(o=e.el,s=e.anchor):(o=e.targetStart,s=e.targetAnchor);o&&o!==s;)o.nodeType===1&&o.setAttribute("data-v-owner",n.uid),o=o.nextSibling;n.ut()}}function La(e,t,n,o,s=null){const a=t.targetStart=n(""),i=t.targetAnchor=n("");return a[Sr]=i,e&&(o(a,e,s),o(i,e,s)),i}const Vt=Symbol("_leaveCb"),xo=Symbol("_enterCb");function zr(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return bn(()=>{e.isMounted=!0}),yt(()=>{e.isUnmounting=!0}),e}const $t=[Function,Array],Ar={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:$t,onEnter:$t,onAfterEnter:$t,onEnterCancelled:$t,onBeforeLeave:$t,onLeave:$t,onAfterLeave:$t,onLeaveCancelled:$t,onBeforeAppear:$t,onAppear:$t,onAfterAppear:$t,onAppearCancelled:$t},_u={name:"BaseTransition",props:Ar,setup(e,{slots:t}){const n=yo(),o=zr();return()=>{const s=t.default&&mi(t.default(),!0),a=s&&s.length?Dr(s):n.subTree?q():void 0;if(!a)return;const i=Be(e),{mode:l}=i;if(o.isLeaving)return wa(a);const c=$s(a);if(!c)return wa(a);let u=Go(c,i,o,n,m=>u=m);c.type!==nt&&In(c,u);let p=n.subTree&&$s(n.subTree);if(p&&p.type!==nt&&!Un(p,c)&&Uo(n.subTree)){let m=Go(p,i,o,n);if(In(p,m),l==="out-in"&&c.type!==nt)return o.isLeaving=!0,m.afterLeave=()=>{o.isLeaving=!1,n.job.flags&8||n.update(),delete m.afterLeave,p=void 0},wa(a);l==="in-out"&&c.type!==nt?m.delayLeave=(h,b,x)=>{const V=Er(o,p);V[String(p.key)]=p,h[Vt]=()=>{b(),h[Vt]=void 0,delete u.delayedLeave,p=void 0},u.delayedLeave=()=>{x(),delete u.delayedLeave,p=void 0}}:p=void 0}else p&&(p=void 0);return a}}};function Dr(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==nt){t=n;break}}return t}const wu=_u;function Er(e,t){const{leavingVNodes:n}=e;let o=n.get(t.type);return o||(o=Object.create(null),n.set(t.type,o)),o}function Go(e,t,n,o,s){const{appear:a,mode:i,persisted:l=!1,onBeforeEnter:c,onEnter:u,onAfterEnter:p,onEnterCancelled:m,onBeforeLeave:h,onLeave:b,onAfterLeave:x,onLeaveCancelled:V,onBeforeAppear:T,onAppear:z,onAfterAppear:D,onAppearCancelled:P}=t,L=String(e.key),K=Er(n,e),ce=(G,E)=>{G&&St(G,o,9,E)},Y=(G,E)=>{const B=E[1];ce(G,E),ge(G)?G.every($=>$.length<=1)&&B():G.length<=1&&B()},X={mode:i,persisted:l,beforeEnter(G){let E=c;if(!n.isMounted)if(a)E=T||c;else return;G[Vt]&&G[Vt](!0);const B=K[L];if(B&&Un(e,B)){let $=B.el[Vt];if(!$){const O=Uo(B);$=O&&O.el[Vt]}$&&$()}ce(E,[G])},enter(G){if(K[L]===e)return;let E=u,B=p,$=m;if(!n.isMounted)if(a)E=z||u,B=D||p,$=P||m;else return;let O=!1;G[xo]=ye=>{O||(O=!0,ye?ce($,[G]):ce(B,[G]),X.delayedLeave&&X.delayedLeave(),G[xo]=void 0)};const Z=G[xo].bind(null,!1);E?Y(E,[G,Z]):Z()},leave(G,E){const B=String(e.key);if(G[xo]&&G[xo](!0),n.isUnmounting)return E();ce(h,[G]);let $=!1;G[Vt]=Z=>{$||($=!0,E(),Z?ce(V,[G]):ce(x,[G]),G[Vt]=void 0,K[B]===e&&delete K[B])};const O=G[Vt].bind(null,!1);K[B]=e,b?Y(b,[G,O]):O()},clone(G){const E=Go(G,t,n,o,s);return s&&s(E),E}};return X}function wa(e){if(Ys(e))return e=zn(e),e.children=null,e}function $s(e){if(!Ys(e))return Qs(e.type)&&e.children?Dr(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&we(n.default))return n.default()}}function In(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;In(Qs(n.type)&&$s(n)||n,t)}else if(e.shapeFlag&128)e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback);else if(e.transition=t,e.type===re&&ge(e.children)){const n=jr(e.children,!1);n&&In(n,t)}}function mi(e,t=!1,n){let o=[],s=0;for(let a=0;a<e.length;a++){let i=e[a];const l=n==null?i.key:String(n)+String(i.key!=null?i.key:a);i.type===re?(i.patchFlag&128&&s++,o=o.concat(mi(i.children,t,l))):(t||i.type!==nt)&&o.push(l!=null?zn(i,{key:l}):i)}if(s>1)for(let a=0;a<o.length;a++)o[a].patchFlag=-2;return o}function Uo(e){if(e.component)return Uo(e.component.subTree);if(e.type===re){const t=ge(e.children)&&jr(e.children,!1);return t?Uo(t):void 0}if(e.type!==nt)return e}function C(e,t){return we(e)?We({name:e.name},t,{setup:e}):e}function ku(){const e=yo();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function Pr(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Gi(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Vs=new WeakMap;function Do(e,t,n,o,s=!1){if(ge(e)){e.forEach((V,T)=>Do(V,t&&(ge(t)?t[T]:t),n,o,s));return}if(co(o)&&!s){o.shapeFlag&512&&o.type.__asyncResolved&&o.component.subTree.component&&Do(e,t,n,o.component.subTree);return}const a=o.shapeFlag&4?ta(o.component):o.el,i=s?null:a,{i:l,r:c}=e,u=t&&t.r,p=l.refs===Re?l.refs={}:l.refs,m=l.setupState,h=Be(m),b=m===Re?Kl:V=>Gi(p,V)?!1:Ve(h,V),x=(V,T)=>!(T&&Gi(p,T));if(u!=null&&u!==c){if(Ui(t),Fe(u))p[u]=null,b(u)&&(m[u]=null);else if(je(u)){const V=t;x(u,V.k)&&(u.value=null),V.k&&(p[V.k]=null)}}if(we(c))ts(c,l,12,[i,p]);else{const V=Fe(c),T=je(c);if(V||T){const z=()=>{if(e.f){const D=V?b(c)?m[c]:p[c]:x()||!e.k?c.value:p[e.k];if(s)ge(D)&&si(D,a);else if(ge(D))D.includes(a)||D.push(a);else if(V)p[c]=[a],b(c)&&(m[c]=p[c]);else{const P=[a];x(c,e.k)&&(c.value=P),e.k&&(p[e.k]=P)}}else V?(p[c]=i,b(c)&&(m[c]=i)):T&&(x(c,e.k)&&(c.value=i),e.k&&(p[e.k]=i))};if(i){const D=()=>{z(),Vs.delete(e)};D.id=-1,Vs.set(e,D),mt(D,n)}else Ui(e),z()}}}function Ui(e){const t=Vs.get(e);t&&(t.flags|=8,Vs.delete(e))}Us().requestIdleCallback;Us().cancelIdleCallback;const co=e=>!!e.type.__asyncLoader,Ys=e=>e.type.__isKeepAlive;function xu(e,t){Rr(e,"a",t)}function Cu(e,t){Rr(e,"da",t)}function Rr(e,t,n=rt){const o=e.__wdc||(e.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(Xs(t,o,n),n){let s=n.parent;for(;s&&s.parent;)Ys(s.parent.vnode)&&Bu(o,t,n,s),s=s.parent}}function Bu(e,t,n,o){const s=Xs(t,e,o,!0);Lr(()=>{si(o[t],s)},n)}function Xs(e,t,n=rt,o=!1){if(n){const s=n[e]||(n[e]=[]),a=t.__weh||(t.__weh=(...i)=>{nn();const l=os(n),c=St(t,n,e,i);return l(),on(),c});return o?s.unshift(a):s.push(a),a}}const yn=e=>(t,n=rt)=>{(!Wo||e==="sp")&&Xs(e,(...o)=>t(...o),n)},$u=yn("bm"),bn=yn("m"),Vu=yn("bu"),Or=yn("u"),yt=yn("bum"),Lr=yn("um"),Tu=yn("sp"),Iu=yn("rtg"),Su=yn("rtc");function zu(e,t=rt){Xs("ec",e,t)}const Au="components",Fr=Symbol.for("v-ndc");function Zs(e){return Fe(e)?Du(Au,e,!1)||e:e||Fr}function Du(e,t,n=!0,o=!1){const s=st||rt;if(s){const a=s.type;{const l=vp(a,!1);if(l&&(l===t||l===ht(t)||l===Gs(ht(t))))return a}const i=Hi(s[e]||a[e],t)||Hi(s.appContext[e],t);return!i&&o?a:i}}function Hi(e,t){return e&&(e[t]||e[ht(t)]||e[Gs(ht(t))])}function Ce(e,t,n,o){let s;const a=n,i=ge(e);if(i||Fe(e)){const l=i&&Zt(e);let c=!1,u=!1;l&&(c=!xt(e),u=sn(e),e=js(e)),s=new Array(e.length);for(let p=0,m=e.length;p<m;p++)s[p]=t(c?u?Tn(It(e[p])):It(e[p]):e[p],p,void 0,a)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)s=[];else{s=new Array(e);for(let l=0;l<e;l++)s[l]=t(l+1,l,void 0,a)}else if(ze(e))if(e[Symbol.iterator])s=Array.from(e,(l,c)=>t(l,c,void 0,a));else{const l=Object.keys(e);s=new Array(l.length);for(let c=0,u=l.length;c<u;c++){const p=l[c];s[c]=t(e[p],p,c,a)}}else s=[];return s}function fz(e,t){for(let n=0;n<t.length;n++){const o=t[n];if(ge(o))for(let s=0;s<o.length;s++)e[o[s].name]=o[s].fn;else o&&(e[o.name]=o.key?(...s)=>{const a=o.fn(...s);return a&&(a.key=o.key),a}:o.fn)}return e}function le(e,t,n,o,s,a){if(n==null&&(n={}),st.ce||st.parent&&co(st.parent)&&st.parent.ce){const u=a!=null&&n.key==null?We({},n,{key:a}):n,p=Object.keys(u).length>0;return t!=="default"&&(u.name=t),g(),ke(re,null,[d("slot",u,o&&o())],p?-2:64)}let i=e[t];i&&i._c&&(i._d=!1);const l=fn.length;g();let c;try{const u=i&&Nr(i(n)),p=n.key||a||u&&u.key;c=ke(re,{key:(p&&!Ct(p)?p:`_${t}`)+(!u&&o?"_fb":"")},u||(o?o():[]),u&&e._===1?64:-2)}catch(u){for(let p=fn.length;p>l;p--)hi();throw u}finally{i&&i._c&&(i._d=!0)}return!s&&c.scopeId&&(c.slotScopeIds=[c.scopeId+"-s"]),c}function Nr(e){return e.some(t=>Sn(t)?!(t.type===nt||t.type===re&&!Nr(t.children)):!0)?e:null}const Fa=e=>e?ld(e)?ta(e):Fa(e.parent):null,Eo=We(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Fa(e.parent),$root:e=>Fa(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Gr(e),$forceUpdate:e=>e.f||(e.f=()=>{ui(e.update)}),$nextTick:e=>e.n||(e.n=dt.bind(e.proxy)),$watch:e=>hu.bind(e)}),ka=(e,t)=>e!==Re&&!e.__isScriptSetup&&Ve(e,t),Eu={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:o,data:s,props:a,accessCache:i,type:l,appContext:c}=e;if(t[0]!=="$"){const h=i[t];if(h!==void 0)switch(h){case 1:return o[t];case 2:return s[t];case 4:return n[t];case 3:return a[t]}else{if(ka(o,t))return i[t]=1,o[t];if(s!==Re&&Ve(s,t))return i[t]=2,s[t];if(Ve(a,t))return i[t]=3,a[t];if(n!==Re&&Ve(n,t))return i[t]=4,n[t];Na&&(i[t]=0)}}const u=Eo[t];let p,m;if(u)return t==="$attrs"&&lt(e.attrs,"get",""),u(e);if((p=l.__cssModules)&&(p=p[t]))return p;if(n!==Re&&Ve(n,t))return i[t]=4,n[t];if(m=c.config.globalProperties,Ve(m,t))return m[t]},set({_:e},t,n){const{data:o,setupState:s,ctx:a}=e;return ka(s,t)?(s[t]=n,!0):o!==Re&&Ve(o,t)?(o[t]=n,!0):Ve(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:o,appContext:s,props:a,type:i}},l){let c;return!!(n[l]||e!==Re&&l[0]!=="$"&&Ve(e,l)||ka(t,l)||Ve(a,l)||Ve(o,l)||Ve(Eo,l)||Ve(s.config.globalProperties,l)||(c=i.__cssModules)&&c[l])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ve(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Bt(){return Pu().slots}function Pu(e){const t=yo();return t.setupContext||(t.setupContext=dd(t))}function ji(e){return ge(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Na=!0;function Ru(e){const t=Gr(e),n=e.proxy,o=e.ctx;Na=!1,t.beforeCreate&&Wi(t.beforeCreate,e,"bc");const{data:s,computed:a,methods:i,watch:l,provide:c,inject:u,created:p,beforeMount:m,mounted:h,beforeUpdate:b,updated:x,activated:V,deactivated:T,beforeDestroy:z,beforeUnmount:D,destroyed:P,unmounted:L,render:K,renderTracked:ce,renderTriggered:Y,errorCaptured:X,serverPrefetch:G,expose:E,inheritAttrs:B,components:$,directives:O,filters:Z}=t;if(u&&Ou(u,o,null),i)for(const H in i){const ee=i[H];we(ee)&&(o[H]=ee.bind(n))}if(s){const H=s.call(n,n);ze(H)&&(e.data=En(H))}if(Na=!0,a)for(const H in a){const ee=a[H],se=we(ee)?ee.bind(n,n):we(ee.get)?ee.get.bind(n,n):Xt,me=!we(ee)&&we(ee.set)?ee.set.bind(n):Xt,Ae=w({get:se,set:me});Object.defineProperty(o,H,{enumerable:!0,configurable:!0,get:()=>Ae.value,set:pe=>Ae.value=pe})}if(l)for(const H in l)Jr(l[H],o,n,H);if(c){const H=we(c)?c.call(n):c;Reflect.ownKeys(H).forEach(ee=>{Rt(ee,H[ee])})}p&&Wi(p,e,"c");function N(H,ee){ge(ee)?ee.forEach(se=>H(se.bind(n))):ee&&H(ee.bind(n))}if(N($u,m),N(bn,h),N(Vu,b),N(Or,x),N(xu,V),N(Cu,T),N(zu,X),N(Su,ce),N(Iu,Y),N(yt,D),N(Lr,L),N(Tu,G),ge(E))if(E.length){const H=e.exposed||(e.exposed={});E.forEach(ee=>{Object.defineProperty(H,ee,{get:()=>n[ee],set:se=>n[ee]=se,enumerable:!0})})}else e.exposed||(e.exposed={});K&&e.render===Xt&&(e.render=K),B!=null&&(e.inheritAttrs=B),$&&(e.components=$),O&&(e.directives=O),G&&Pr(e)}function Ou(e,t,n=Xt){ge(e)&&(e=Ja(e));for(const o in e){const s=e[o];let a;ze(s)?"default"in s?a=Ze(s.from||o,s.default,!0):a=Ze(s.from||o):a=Ze(s),je(a)?Object.defineProperty(t,o,{enumerable:!0,configurable:!0,get:()=>a.value,set:i=>a.value=i}):t[o]=a}}function Wi(e,t,n){St(ge(e)?e.map(o=>o.bind(t.proxy)):e.bind(t.proxy),t,n)}function Jr(e,t,n,o){let s=o.includes(".")?Ir(n,o):()=>n[o];if(Fe(e)){const a=t[e];we(a)&&Se(s,a)}else if(we(e))Se(s,e.bind(n));else if(ze(e))if(ge(e))e.forEach(a=>Jr(a,t,n,o));else{const a=we(e.handler)?e.handler.bind(n):t[e.handler];we(a)&&Se(s,a,e)}}function Gr(e){const t=e.type,{mixins:n,extends:o}=t,{mixins:s,optionsCache:a,config:{optionMergeStrategies:i}}=e.appContext,l=a.get(t);let c;return l?c=l:!s.length&&!n&&!o?c=t:(c={},s.length&&s.forEach(u=>Ts(c,u,i,!0)),Ts(c,t,i)),ze(t)&&a.set(t,c),c}function Ts(e,t,n,o=!1){const{mixins:s,extends:a}=t;a&&Ts(e,a,n,!0),s&&s.forEach(i=>Ts(e,i,n,!0));for(const i in t)if(!(o&&i==="expose")){const l=Lu[i]||n&&n[i];e[i]=l?l(e[i],t[i]):t[i]}return e}const Lu={data:qi,props:Ki,emits:Ki,methods:To,computed:To,beforeCreate:pt,created:pt,beforeMount:pt,mounted:pt,beforeUpdate:pt,updated:pt,beforeDestroy:pt,beforeUnmount:pt,destroyed:pt,unmounted:pt,activated:pt,deactivated:pt,errorCaptured:pt,serverPrefetch:pt,components:To,directives:To,watch:Nu,provide:qi,inject:Fu};function qi(e,t){return t?e?function(){return We(we(e)?e.call(this,this):e,we(t)?t.call(this,this):t)}:t:e}function Fu(e,t){return To(Ja(e),Ja(t))}function Ja(e){if(ge(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function pt(e,t){return e?[...new Set([].concat(e,t))]:t}function To(e,t){return e?We(Object.create(null),e,t):t}function Ki(e,t){return e?ge(e)&&ge(t)?[...new Set([...e,...t])]:We(Object.create(null),ji(e),ji(t??{})):t}function Nu(e,t){if(!e)return t;if(!t)return e;const n=We(Object.create(null),e);for(const o in t)n[o]=pt(e[o],t[o]);return n}function Ur(){return{app:null,config:{isNativeTag:Kl,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ju=0;function Gu(e,t){return function(o,s=null){we(o)||(o=We({},o)),s!=null&&!ze(s)&&(s=null);const a=Ur(),i=new WeakSet,l=[];let c=!1;const u=a.app={_uid:Ju++,_component:o,_props:s,_container:null,_context:a,_instance:null,version:hp,get config(){return a.config},set config(p){},use(p,...m){return i.has(p)||(p&&we(p.install)?(i.add(p),p.install(u,...m)):we(p)&&(i.add(p),p(u,...m))),u},mixin(p){return a.mixins.includes(p)||a.mixins.push(p),u},component(p,m){return m?(a.components[p]=m,u):a.components[p]},directive(p,m){return m?(a.directives[p]=m,u):a.directives[p]},mount(p,m,h){if(!c){const b=u._ceVNode||d(o,s);return b.appContext=a,h===!0?h="svg":h===!1&&(h=void 0),e(b,p,h),c=!0,u._container=p,p.__vue_app__=u,ta(b.component)}},onUnmount(p){l.push(p)},unmount(){c&&(St(l,u._instance,16),e(null,u._container),delete u._container.__vue_app__)},provide(p,m){return a.provides[p]=m,u},runWithContext(p){const m=Qn;Qn=u;try{return p()}finally{Qn=m}}};return u}}let Qn=null;const Uu=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ht(t)}Modifiers`]||e[`${Dn(t)}Modifiers`];function Hu(e,t,...n){if(e.isUnmounted)return;const o=e.vnode.props||Re;let s=n;const a=t.startsWith("update:"),i=a&&Uu(o,t.slice(7));i&&(i.trim&&(s=n.map(p=>Fe(p)?p.trim():p)),i.number&&(s=s.map(Cc)));let l,c=o[l=va(t)]||o[l=va(ht(t))];!c&&a&&(c=o[l=va(Dn(t))]),c&&St(c,e,6,s);const u=o[l+"Once"];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[l])return;e.emitted[l]=!0,St(u,e,6,s)}}const ju=new WeakMap;function Hr(e,t,n=!1){const o=n?ju:t.emitsCache,s=o.get(e);if(s!==void 0)return s;const a=e.emits;let i={},l=!1;if(!we(e)){const c=u=>{const p=Hr(u,t,!0);p&&(l=!0,We(i,p))};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}return!a&&!l?(ze(e)&&o.set(e,null),null):(ge(a)?a.forEach(c=>i[c]=null):We(i,a),ze(e)&&o.set(e,i),i)}function ea(e,t){return!e||!Ls(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ve(e,t[0].toLowerCase()+t.slice(1))||Ve(e,Dn(t))||Ve(e,t))}function Qi(e){const{type:t,vnode:n,proxy:o,withProxy:s,propsOptions:[a],slots:i,attrs:l,emit:c,render:u,renderCache:p,props:m,data:h,setupState:b,ctx:x,inheritAttrs:V}=e,T=Bs(e);let z,D;try{if(n.shapeFlag&4){const L=s||o,K=L;z=qt(u.call(K,L,p,m,b,h,x)),D=l}else{const L=t;z=qt(L.length>1?L(m,{attrs:l,slots:i,emit:c}):L(m,null)),D=t.props?l:Wu(l)}}catch(L){fn.length=0,Ks(L,e,1),z=d(nt)}let P=z;if(D&&V!==!1){const L=Object.keys(D),{shapeFlag:K}=P;L.length&&K&7&&(a&&L.some(Fs)&&(D=qu(D,a)),P=zn(P,D,!1,!0))}if(n.dirs&&(P=zn(P,null,!1,!0),P.dirs=P.dirs?P.dirs.concat(n.dirs):n.dirs),n.transition){const L=Qs(P.type)&&$s(P)||P;In(L,n.transition)}return z=P,Bs(T),z}function jr(e,t=!0){let n;for(let o=0;o<e.length;o++){const s=e[o];if(Sn(s)){if(s.type!==nt||s.children==="v-if"){if(n)return;n=s}}else return}return n}const Wu=e=>{let t;for(const n in e)(n==="class"||n==="style"||Ls(n))&&((t||(t={}))[n]=e[n]);return t},qu=(e,t)=>{const n={};for(const o in e)(!Fs(o)||!(o.slice(9)in t))&&(n[o]=e[o]);return n};function Ku(e,t,n){const{props:o,children:s,component:a}=e,{props:i,children:l,patchFlag:c}=t,u=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return o?Yi(o,i,u):!!i;if(c&8){const p=t.dynamicProps;for(let m=0;m<p.length;m++){const h=p[m];if(Wr(i,o,h)&&!ea(u,h))return!0}}}else return(s||l)&&(!l||!l.$stable)?!0:o===i?!1:o?i?Yi(o,i,u):!0:!!i;return!1}function Yi(e,t,n){const o=Object.keys(t);if(o.length!==Object.keys(e).length)return!0;for(let s=0;s<o.length;s++){const a=o[s];if(!Ve(e,a)||Wr(t,e,a)&&!ea(n,a))return!0}return!1}function Wr(e,t,n){const o=e[n],s=t[n];return n==="style"&&ze(o)&&ze(s)?!Hs(o,s):o!==s}function Qu({vnode:e,parent:t,suspense:n},o){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.suspense.vnode.el=s.el=o,e=s),s===e)(e=t.vnode).el=o,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=o)}const qr={},Kr=()=>Object.create(qr),Qr=e=>Object.getPrototypeOf(e)===qr;function Yu(e,t,n,o=!1){const s={},a=Kr();e.propsDefaults=Object.create(null),Yr(e,t,s,a);for(const i in e.propsOptions[0])i in s||(s[i]=void 0);n?e.props=o?s:_r(s):e.type.props?e.props=s:e.props=a,e.attrs=a}function Xu(e,t,n,o){const{props:s,attrs:a,vnode:{patchFlag:i}}=e,l=Be(s),[c]=e.propsOptions;let u=!1;if((o||i>0)&&!(i&16)){if(i&8){const p=e.vnode.dynamicProps;for(let m=0;m<p.length;m++){let h=p[m];if(ea(e.emitsOptions,h))continue;const b=t[h];if(c)if(Ve(a,h))b!==a[h]&&(a[h]=b,u=!0);else{const x=ht(h);s[x]=Ga(c,l,x,b,e,!1)}else b!==a[h]&&(a[h]=b,u=!0)}}}else{Yr(e,t,s,a)&&(u=!0);let p;for(const m in l)(!t||!Ve(t,m)&&((p=Dn(m))===m||!Ve(t,p)))&&(c?n&&(n[m]!==void 0||n[p]!==void 0)&&(s[m]=Ga(c,l,m,void 0,e,!0)):delete s[m]);if(a!==l)for(const m in a)(!t||!Ve(t,m))&&(delete a[m],u=!0)}u&&cn(e.attrs,"set","")}function Yr(e,t,n,o){const[s,a]=e.propsOptions;let i=!1,l;if(t)for(let c in t){if(So(c))continue;const u=t[c];let p;s&&Ve(s,p=ht(c))?!a||!a.includes(p)?n[p]=u:(l||(l={}))[p]=u:ea(e.emitsOptions,c)||(!(c in o)||u!==o[c])&&(o[c]=u,i=!0)}if(a){const c=Be(n),u=l||Re;for(let p=0;p<a.length;p++){const m=a[p];n[m]=Ga(s,c,m,u[m],e,!Ve(u,m))}}return i}function Ga(e,t,n,o,s,a){const i=e[n];if(i!=null){const l=Ve(i,"default");if(l&&o===void 0){const c=i.default;if(i.type!==Function&&!i.skipFactory&&we(c)){const{propsDefaults:u}=s;if(n in u)o=u[n];else{const p=os(s);o=u[n]=c.call(null,t),p()}}else o=c;s.ce&&s.ce._setProp(n,o)}i[0]&&(a&&!l?o=!1:i[1]&&(o===""||o===Dn(n))&&(o=!0))}return o}const Zu=new WeakMap;function Xr(e,t,n=!1){const o=n?Zu:t.propsCache,s=o.get(e);if(s)return s;const a=e.props,i={},l=[];let c=!1;if(!we(e)){const p=m=>{c=!0;const[h,b]=Xr(m,t,!0);We(i,h),b&&l.push(...b)};!n&&t.mixins.length&&t.mixins.forEach(p),e.extends&&p(e.extends),e.mixins&&e.mixins.forEach(p)}if(!a&&!c)return ze(e)&&o.set(e,jn),jn;if(ge(a))for(let p=0;p<a.length;p++){const m=ht(a[p]);Xi(m)&&(i[m]=Re)}else if(a)for(const p in a){const m=ht(p);if(Xi(m)){const h=a[p],b=i[m]=ge(h)||we(h)?{type:h}:We({},h),x=b.type;let V=!1,T=!0;if(ge(x))for(let z=0;z<x.length;++z){const D=x[z],P=we(D)&&D.name;if(P==="Boolean"){V=!0;break}else P==="String"&&(T=!1)}else V=we(x)&&x.name==="Boolean";b[0]=V,b[1]=T,(V||Ve(b,"default"))&&l.push(m)}}const u=[i,l];return ze(e)&&o.set(e,u),u}function Xi(e){return e[0]!=="$"&&!So(e)}const fi=e=>e==="_"||e==="_ctx"||e==="$stable",vi=e=>ge(e)?e.map(qt):[qt(e)],ep=(e,t,n)=>{if(t._n)return t;const o=f((...s)=>vi(t(...s)),n);return o._c=!1,o},Zr=(e,t,n)=>{const o=e._ctx;for(const s in e){if(fi(s))continue;const a=e[s];if(we(a))t[s]=ep(s,a,o);else if(a!=null){const i=vi(a);t[s]=()=>i}}},ed=(e,t)=>{const n=vi(t);e.slots.default=()=>n},td=(e,t,n)=>{for(const o in t)(n||!fi(o))&&(e[o]=t[o])},tp=(e,t,n)=>{const o=e.slots=Kr();if(e.vnode.shapeFlag&32){const s=t._;s?(td(o,t,n),n&&Zl(o,"_",s,!0)):Zr(t,o)}else t&&ed(e,t)},np=(e,t,n)=>{const{vnode:o,slots:s}=e;let a=!0,i=Re;if(o.shapeFlag&32){const l=t._;l?n&&l===1?a=!1:td(s,t,n):(a=!t.$stable,Zr(t,s)),i=t}else t&&(ed(e,t),i={default:1});if(a)for(const l in s)!fi(l)&&i[l]==null&&delete s[l]},mt=lp;function op(e){return sp(e)}function sp(e,t){const n=Us();n.__VUE__=!0;const{insert:o,remove:s,patchProp:a,createElement:i,createText:l,createComment:c,setText:u,setElementText:p,parentNode:m,nextSibling:h,setScopeId:b=Xt,insertStaticContent:x}=e,V=(_,k,S,F=null,J=null,j=null,Q=void 0,ne=null,te=!!k.dynamicChildren)=>{if(_===k)return;_&&!Un(_,k)&&(F=U(_),pe(_,J,j,!0),_=null),k.patchFlag===-2&&(te=!1,k.dynamicChildren=null),k.dynamicChildren&&_&&_.dynamicChildren&&_.dynamicChildren.hasOnce&&(k.dynamicChildren===jn&&(k.dynamicChildren=[]),k.dynamicChildren.hasOnce=!0);const{type:W,ref:fe,shapeFlag:ie}=k;switch(W){case ns:T(_,k,S,F);break;case nt:z(_,k,S,F);break;case bs:_==null&&D(k,S,F,Q);break;case re:$(_,k,S,F,J,j,Q,ne,te);break;default:ie&1?K(_,k,S,F,J,j,Q,ne,te):ie&6?O(_,k,S,F,J,j,Q,ne,te):(ie&64||ie&128)&&W.process(_,k,S,F,J,j,Q,ne,te,ae)}fe!=null&&J?Do(fe,_&&_.ref,j,k||_,!k):fe==null&&_&&_.ref!=null&&Do(_.ref,null,j,_,!0)},T=(_,k,S,F)=>{if(_==null)o(k.el=l(k.children),S,F);else{const J=k.el=_.el;k.children!==_.children&&u(J,k.children)}},z=(_,k,S,F)=>{_==null?o(k.el=c(k.children||""),S,F):k.el=_.el},D=(_,k,S,F)=>{[_.el,_.anchor]=x(_.children,k,S,F,_.el,_.anchor)},P=({el:_,anchor:k},S,F)=>{let J;for(;_&&_!==k;)J=h(_),o(_,S,F),_=J;o(k,S,F)},L=({el:_,anchor:k})=>{let S;for(;_&&_!==k;)S=h(_),s(_),_=S;s(k)},K=(_,k,S,F,J,j,Q,ne,te)=>{if(k.type==="svg"?Q="svg":k.type==="math"&&(Q="mathml"),_==null)ce(k,S,F,J,j,Q,ne,te);else{const W=_.el&&_.el._isVueCE?_.el:null;try{W&&W._beginPatch(),G(_,k,J,j,Q,ne,te)}finally{W&&W._endPatch()}}},ce=(_,k,S,F,J,j,Q,ne)=>{let te,W;const{props:fe,shapeFlag:ie,transition:ve,dirs:be}=_;if(te=_.el=i(_.type,j,fe&&fe.is,fe),ie&8?p(te,_.children):ie&16&&X(_.children,te,null,F,J,xa(_,j),Q,ne),be&&Ln(_,null,F,"created"),Y(te,_,_.scopeId,Q,F),fe){for(const Pe in fe)Pe!=="value"&&!So(Pe)&&a(te,Pe,null,fe[Pe],j,F);"value"in fe&&a(te,"value",null,fe.value,j),(W=fe.onVnodeBeforeMount)&&Ut(W,F,_)}be&&Ln(_,null,F,"beforeMount");const $e=ap(J,ve);$e&&ve.beforeEnter(te),o(te,k,S),((W=fe&&fe.onVnodeMounted)||$e||be)&&mt(()=>{try{W&&Ut(W,F,_),$e&&ve.enter(te),be&&Ln(_,null,F,"mounted")}finally{}},J)},Y=(_,k,S,F,J)=>{if(S&&b(_,S),F)for(let j=0;j<F.length;j++)b(_,F[j]);if(J){let j=J.subTree;if(k===j||od(j.type)&&(j.ssContent===k||j.ssFallback===k)){const Q=J.vnode;Y(_,Q,Q.scopeId,Q.slotScopeIds,J.parent)}}},X=(_,k,S,F,J,j,Q,ne,te=0)=>{for(let W=te;W<_.length;W++){const fe=_[W]=ne?dn(_[W]):qt(_[W]);V(null,fe,k,S,F,J,j,Q,ne)}},G=(_,k,S,F,J,j,Q)=>{const ne=k.el=_.el;let{patchFlag:te,dynamicChildren:W,dirs:fe}=k;te|=_.patchFlag&16;const ie=_.props||Re,ve=k.props||Re;let be;if(S&&Fn(S,!1),(be=ve.onVnodeBeforeUpdate)&&Ut(be,S,k,_),fe&&Ln(k,_,S,"beforeUpdate"),S&&Fn(S,!0),W&&(!_.dynamicChildren||_.dynamicChildren.length!==W.length)&&(te=0,Q=!1,W=null),(ie.innerHTML&&ve.innerHTML==null||ie.textContent&&ve.textContent==null)&&p(ne,""),W?E(_.dynamicChildren,W,ne,S,F,xa(k,J),j):Q||ee(_,k,ne,null,S,F,xa(k,J),j,!1),te>0){if(te&16)B(ne,ie,ve,S,J);else if(te&2&&ie.class!==ve.class&&a(ne,"class",null,ve.class,J),te&4&&a(ne,"style",ie.style,ve.style,J),te&8){const $e=k.dynamicProps;for(let Pe=0;Pe<$e.length;Pe++){const De=$e[Pe],Qe=ie[De],ot=ve[De];(ot!==Qe||De==="value")&&a(ne,De,Qe,ot,J,S)}}te&1&&_.children!==k.children&&p(ne,k.children)}else!Q&&W==null&&B(ne,ie,ve,S,J);((be=ve.onVnodeUpdated)||fe)&&mt(()=>{be&&Ut(be,S,k,_),fe&&Ln(k,_,S,"updated")},F)},E=(_,k,S,F,J,j,Q)=>{for(let ne=0;ne<k.length;ne++){const te=_[ne],W=k[ne],fe=te.el||Ua(te),ie=fe&&(te.type===re||!Un(te,W)||te.shapeFlag&198)?m(fe):S;V(te,W,ie,null,F,J,j,Q,!0)}},B=(_,k,S,F,J)=>{if(k!==S){if(k!==Re)for(const j in k)!So(j)&&!(j in S)&&a(_,j,k[j],null,J,F);for(const j in S){if(So(j))continue;const Q=S[j],ne=k[j];Q!==ne&&j!=="value"&&a(_,j,ne,Q,J,F)}"value"in S&&a(_,"value",k.value,S.value,J)}},$=(_,k,S,F,J,j,Q,ne,te)=>{const W=k.el=_?_.el:l(""),fe=k.anchor=_?_.anchor:l("");let{patchFlag:ie,dynamicChildren:ve,slotScopeIds:be}=k;be&&(ne=ne?ne.concat(be):be),_==null?(o(W,S,F),o(fe,S,F),X(k.children||[],S,fe,J,j,Q,ne,te)):ie>0&&ie&64&&ve&&_.dynamicChildren&&_.dynamicChildren.length===ve.length?(E(_.dynamicChildren,ve,S,J,j,Q,ne),(k.key!=null||J&&k===J.subTree)&&gi(_,k,!0)):ee(_,k,S,fe,J,j,Q,ne,te)},O=(_,k,S,F,J,j,Q,ne,te)=>{k.slotScopeIds=ne,_==null?k.shapeFlag&512?J.ctx.activate(k,S,F,Q,te):Z(k,S,F,J,j,Q,te):ye(_,k,te)},Z=(_,k,S,F,J,j,Q)=>{const ne=_.component=up(_,F,J);if(Ys(_)&&(ne.ctx.renderer=ae),pp(ne,!1,Q),ne.asyncDep){if(J&&J.registerDep(ne,N,Q,j),!_.el){const te=ne.subTree=d(nt);z(null,te,k,S),_.placeholder=te.el}}else N(ne,_,k,S,J,j,Q)},ye=(_,k,S)=>{const F=k.component=_.component;if(Ku(_,k,S))if(F.asyncDep&&!F.asyncResolved){k.el=_.el,k.placeholder=_.placeholder,H(F,k,S);return}else F.next=k,F.update();else k.el=_.el,k.placeholder=_.placeholder,F.vnode=k},N=(_,k,S,F,J,j,Q)=>{const ne=()=>{if(_.isMounted){let{next:ie,bu:ve,u:be,parent:$e,vnode:Pe}=_;{const Jt=nd(_);if(Jt){ie&&(ie.el=Pe.el,H(_,ie,Q)),Jt.asyncDep.then(()=>{mt(()=>{_.isUnmounted||W()},J)});return}}let De=ie,Qe;Fn(_,!1),ie?(ie.el=Pe.el,H(_,ie,Q)):ie=Pe,ve&&ga(ve),(Qe=ie.props&&ie.props.onVnodeBeforeUpdate)&&Ut(Qe,$e,ie,Pe),Fn(_,!0);const ot=Qi(_),Nt=_.subTree;_.subTree=ot,V(Nt,ot,m(Nt.el),U(Nt),_,J,j),ie.el=ot.el,De===null&&Qu(_,ot.el),be&&mt(be,J),(Qe=ie.props&&ie.props.onVnodeUpdated)&&mt(()=>Ut(Qe,$e,ie,Pe),J)}else{let ie;const{el:ve,props:be}=k,{bm:$e,m:Pe,parent:De,root:Qe,type:ot}=_,Nt=co(k);Fn(_,!1),$e&&ga($e),!Nt&&(ie=be&&be.onVnodeBeforeMount)&&Ut(ie,De,k),Fn(_,!0);{Qe.ce&&Qe.ce._hasShadowRoot()&&Qe.ce._injectChildStyle(ot,_.parent?_.parent.type:void 0);const Jt=_.subTree=Qi(_);V(null,Jt,S,F,_,J,j),k.el=Jt.el}if(Pe&&mt(Pe,J),!Nt&&(ie=be&&be.onVnodeMounted)){const Jt=k;mt(()=>Ut(ie,De,Jt),J)}(k.shapeFlag&256||De&&co(De.vnode)&&De.vnode.shapeFlag&256)&&_.a&&mt(_.a,J),_.isMounted=!0,k=S=F=null}};_.scope.on();const te=_.effect=new ir(ne);_.scope.off();const W=_.update=te.run.bind(te),fe=_.job=te.runIfDirty.bind(te);fe.i=_,fe.id=_.uid,te.scheduler=()=>ui(fe),Fn(_,!0),W()},H=(_,k,S)=>{k.component=_;const F=_.vnode.props;_.vnode=k,_.next=null,Xu(_,k.props,F,S),np(_,k.children,S),nn(),Br(_),on()},ee=(_,k,S,F,J,j,Q,ne,te=!1)=>{const W=_&&_.children,fe=_?_.shapeFlag:0,ie=k.children,{patchFlag:ve,shapeFlag:be}=k;if(ve>0){if(ve&128){me(W,ie,S,F,J,j,Q,ne,te);return}else if(ve&256){se(W,ie,S,F,J,j,Q,ne,te);return}}be&8?(fe&16&&it(W,J,j),ie!==W&&p(S,ie)):fe&16?be&16?me(W,ie,S,F,J,j,Q,ne,te):it(W,J,j,!0):(fe&8&&p(S,""),be&16&&X(ie,S,F,J,j,Q,ne,te))},se=(_,k,S,F,J,j,Q,ne,te)=>{_=_||jn,k=k||jn;const W=_.length,fe=k.length,ie=Math.min(W,fe);let ve;for(ve=0;ve<ie;ve++){const be=k[ve]=te?dn(k[ve]):qt(k[ve]);V(_[ve],be,S,null,J,j,Q,ne,te)}W>fe?it(_,J,j,!0,!1,ie):X(k,S,F,J,j,Q,ne,te,ie)},me=(_,k,S,F,J,j,Q,ne,te)=>{let W=0;const fe=k.length;let ie=_.length-1,ve=fe-1;for(;W<=ie&&W<=ve;){const be=_[W],$e=k[W]=te?dn(k[W]):qt(k[W]);if(Un(be,$e))V(be,$e,S,null,J,j,Q,ne,te);else break;W++}for(;W<=ie&&W<=ve;){const be=_[ie],$e=k[ve]=te?dn(k[ve]):qt(k[ve]);if(Un(be,$e))V(be,$e,S,null,J,j,Q,ne,te);else break;ie--,ve--}if(W>ie){if(W<=ve){const be=ve+1,$e=be<fe?k[be].el:F;for(;W<=ve;)V(null,k[W]=te?dn(k[W]):qt(k[W]),S,$e,J,j,Q,ne,te),W++}}else if(W>ve)for(;W<=ie;)pe(_[W],J,j,!0),W++;else{const be=W,$e=W,Pe=new Map;for(W=$e;W<=ve;W++){const Mt=k[W]=te?dn(k[W]):qt(k[W]);Mt.key!=null&&Pe.set(Mt.key,W)}let De,Qe=0;const ot=ve-$e+1;let Nt=!1,Jt=0;const wo=new Array(ot);for(W=0;W<ot;W++)wo[W]=0;for(W=be;W<=ie;W++){const Mt=_[W];if(Qe>=ot){pe(Mt,J,j,!0);continue}let Gt;if(Mt.key!=null)Gt=Pe.get(Mt.key);else for(De=$e;De<=ve;De++)if(wo[De-$e]===0&&Un(Mt,k[De])){Gt=De;break}Gt===void 0?pe(Mt,J,j,!0):(wo[Gt-$e]=W+1,Gt>=Jt?Jt=Gt:Nt=!0,V(Mt,k[Gt],S,null,J,j,Q,ne,te),Qe++)}const Si=Nt?ip(wo):jn;for(De=Si.length-1,W=ot-1;W>=0;W--){const Mt=$e+W,Gt=k[Mt],zi=k[Mt+1],Ai=Mt+1<fe?zi.el||Ua(zi):F;wo[W]===0?V(null,Gt,S,Ai,J,j,Q,ne,te):Nt&&(De<0||W!==Si[De]?Ae(Gt,S,Ai,2):De--)}}},Ae=(_,k,S,F,J=null)=>{const{el:j,type:Q,transition:ne,children:te,shapeFlag:W}=_;if(W&6){Ae(_.component.subTree,k,S,F);return}if(W&128){_.suspense.move(k,S,F);return}if(W&64){Q.move(_,k,S,ae);return}if(Q===re){o(j,k,S);for(let ie=0;ie<te.length;ie++)Ae(te[ie],k,S,F);o(_.anchor,k,S);return}if(Q===bs){P(_,k,S);return}if(F!==2&&W&1&&ne)if(F===0)ne.persisted&&!j[Vt]?o(j,k,S):(ne.beforeEnter(j),o(j,k,S),mt(()=>ne.enter(j),J));else{const{leave:ie,delayLeave:ve,afterLeave:be}=ne,$e=()=>{_.ctx.isUnmounted?s(j):o(j,k,S)},Pe=()=>{const De=j._isLeaving||!!j[Vt];j._isLeaving&&j[Vt](!0),ne.persisted&&!De?$e():ie(j,()=>{$e(),be&&be()})};ve?ve(j,$e,Pe):Pe()}else o(j,k,S)},pe=(_,k,S,F=!1,J=!1)=>{const{type:j,props:Q,ref:ne,children:te,dynamicChildren:W,shapeFlag:fe,patchFlag:ie,dirs:ve,cacheIndex:be,memo:$e}=_;if((ie===-2||W&&W.hasOnce)&&(J=!1),ne!=null&&(nn(),Do(ne,null,S,_,!0),on()),be!=null&&(!_.ctx||_.ctx===k)&&(k.renderCache[be]=void 0),fe&256){k.ctx.deactivate(_);return}const Pe=fe&1&&ve,De=!co(_);let Qe;if(De&&(Qe=Q&&Q.onVnodeBeforeUnmount)&&Ut(Qe,k,_),fe&6)ut(_.component,S,F);else{if(fe&128){_.suspense.unmount(S,F);return}Pe&&Ln(_,null,k,"beforeUnmount"),fe&64?_.type.remove(_,k,S,ae,F):W&&!W.hasOnce&&(j!==re||ie>0&&ie&64)?it(W,k,S,!1,!0):(j===re&&ie&384||!J&&fe&16)&&it(te,k,S),F&&Oe(_)}const ot=$e!=null&&be==null;(De&&(Qe=Q&&Q.onVnodeUnmounted)||Pe||ot)&&mt(()=>{Qe&&Ut(Qe,k,_),Pe&&Ln(_,null,k,"unmounted"),ot&&(_.el=null)},S)},Oe=_=>{const{type:k,el:S,anchor:F,transition:J}=_,j=k===re;if(j&&!J){Ge(S,F);return}if(k===bs){L(_),J&&!J.persisted&&J.afterLeave&&J.afterLeave();return}const Q=j?Uo(_):_,ne=()=>{j?m(S)&&Ge(S,F):s(S),J&&!J.persisted&&J.afterLeave&&J.afterLeave()};if(Q&&Q.shapeFlag&1&&J&&!J.persisted){const{leave:te,delayLeave:W}=J,fe=Q.el,ie=()=>te(fe,ne);W?W(fe,ne,ie):ie()}else ne()},Ge=(_,k)=>{let S;for(;_!==k;)S=h(_),s(_),_=S;s(k)},ut=(_,k,S)=>{const{bum:F,scope:J,job:j,subTree:Q,um:ne,m:te,a:W}=_;Zi(te),Zi(W),F&&ga(F),J.stop(),j?(j.flags|=8,pe(Q,_,k,S)):_.vnode.el&&Q&&(Q.transition=_.vnode.transition,pe(Q,_,k,S)),ne&&mt(ne,k),mt(()=>{_.isUnmounted=!0},k)},it=(_,k,S,F=!1,J=!1,j=0)=>{for(let Q=j;Q<_.length;Q++)pe(_[Q],k,S,F,J)},U=_=>{if(_.shapeFlag&6)return U(_.component.subTree);if(_.shapeFlag&128)return _.suspense.next();const k=h(_.anchor||_.el),S=k&&k[Sr];return S?h(S):k},ue=(_,k,S)=>{const F=_&&k._vnode?void 0:_&&_.component?_.component.uid:cp();pu(()=>{_==null?k._vnode&&pe(k._vnode,null,null,!0):V(k._vnode||null,_,k,null,null,null,S),k._vnode=_},F)},ae={p:V,um:pe,m:Ae,r:Oe,mt:Z,mc:X,pc:ee,pbc:E,n:U,o:e};return{render:ue,hydrate:void 0,createApp:Gu(ue)}}function xa({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Fn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ap(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function gi(e,t,n=!1){const o=e.children,s=t.children;if(ge(o)&&ge(s))for(let a=0;a<o.length;a++){const i=o[a];let l=s[a];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=s[a]=dn(s[a]),l.el=i.el),!n&&l.patchFlag!==-2&&gi(i,l)),l.type===ns&&(l.patchFlag===-1&&(l=s[a]=dn(l)),l.el=i.el),l.type===nt&&!l.el&&(l.el=i.el)}}function ip(e){const t=e.slice(),n=[0];let o,s,a,i,l;const c=e.length;for(o=0;o<c;o++){const u=e[o];if(u!==0){if(s=n[n.length-1],e[s]<u){t[o]=s,n.push(o);continue}for(a=0,i=n.length-1;a<i;)l=a+i>>1,e[n[l]]<u?a=l+1:i=l;u<e[n[a]]&&(a>0&&(t[o]=n[a-1]),n[a]=o)}}for(a=n.length,i=n[a-1];a-- >0;)n[a]=i,i=t[i];return n}function nd(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:nd(t)}function Zi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ua(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?Ua(t.subTree):null}const od=e=>e.__isSuspense;function lp(e,t){t&&t.pendingBranch?ge(e)?t.effects.push(...e):t.effects.push(e):uu(e)}const re=Symbol.for("v-fgt"),ns=Symbol.for("v-txt"),nt=Symbol.for("v-cmt"),bs=Symbol.for("v-stc"),fn=[];let kt=null;function g(e=!1){fn.push(kt=e?null:[])}function hi(){fn.pop(),kt=fn[fn.length-1]||null}let Ho=1;function Is(e,t=!1){Ho+=e,e<0&&kt&&t&&(kt.hasOnce=!0)}function sd(e){return e.dynamicChildren=Ho>0?kt||jn:null,hi(),Ho>0&&kt&&kt.push(e),e}function y(e,t,n,o,s,a){return sd(v(e,t,n,o,s,a,!0))}function ke(e,t,n,o,s){return sd(d(e,t,n,o,s,!0))}function Sn(e){return e?e.__v_isVNode===!0:!1}function Un(e,t){return e.type===t.type&&e.key===t.key}const ad=({key:e})=>e??null,Ms=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Fe(e)||je(e)||we(e)?{i:st,r:e,k:t,f:!!n}:e:null);function v(e,t=null,n=null,o=0,s=null,a=e===re?0:1,i=!1,l=!1){const c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&ad(t),ref:t&&Ms(t),scopeId:Tr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:o,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:st};return l?(zs(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=Fe(n)?8:16),Ho>0&&!i&&kt&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&kt.push(c),c}const d=rp;function rp(e,t=null,n=null,o=0,s=null,a=!1){if((!e||e===Fr)&&(e=nt),Sn(e)){const l=zn(e,t,!0);return n&&zs(l,n),Ho>0&&!a&&kt&&(l.shapeFlag&6?kt[kt.indexOf(e)]=l:kt.push(l)),l.patchFlag=-2,l}if(gp(e)&&(e=e.__vccOpts),t){t=Ss(t);let{class:l,style:c}=t;l&&!Fe(l)&&(t.class=oe(l)),ze(c)&&(Ws(c)&&!ge(c)&&(c=We({},c)),t.style=xe(c))}const i=Fe(e)?1:od(e)?128:Qs(e)?64:ze(e)?4:we(e)?2:0;return v(e,t,n,o,s,i,a,!0)}function Ss(e){return e?Ws(e)||Qr(e)?We({},e):e:null}function zn(e,t,n=!1,o=!1){const{props:s,ref:a,patchFlag:i,children:l,transition:c}=e,u=t?yi(s||{},t):s,p={__v_isVNode:!0,__v_skip:!0,type:e.type,props:u,key:u&&ad(u),ref:t&&t.ref?n&&a?ge(a)?a.concat(Ms(t)):[a,Ms(t)]:Ms(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:l,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==re?i===-1?16:i|16:i,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&zn(e.ssContent),ssFallback:e.ssFallback&&zn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&o&&In(p,c.clone(p)),p}function M(e=" ",t=0){return d(ns,null,e,t)}function vz(e,t){const n=d(bs,null,e);return n.staticCount=t,n}function q(e="",t=!1){return t?(g(),ke(nt,null,e)):d(nt,null,e)}function qt(e){return e==null||typeof e=="boolean"?d(nt):ge(e)?d(re,null,e.slice()):Sn(e)?dn(e):d(ns,null,String(e))}function dn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:zn(e)}function zs(e,t){let n=0;const{shapeFlag:o}=e;if(t==null)t=null;else if(ge(t))n=16;else if(typeof t=="object")if(o&65){const s=t.default;s&&(s._c&&(s._d=!1),zs(e,s()),s._c&&(s._d=!0));return}else{n=32;const s=t._;!s&&!Qr(t)?t._ctx=st:s===3&&st&&(st.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(we(t)){if(o&65){zs(e,{default:t});return}t={default:t,_ctx:st},n=32}else t=String(t),o&64?(n=16,t=[M(t)]):n=8;e.children=t,e.shapeFlag|=n}function yi(...e){const t={};for(let n=0;n<e.length;n++){const o=e[n];for(const s in o)if(s==="class")t.class!==o.class&&(t.class=oe([t.class,o.class]));else if(s==="style")t.style=xe([t.style,o.style]);else if(Ls(s)){const a=t[s],i=o[s];i&&a!==i&&!(ge(a)&&a.includes(i))?t[s]=a?[].concat(a,i):i:i==null&&a==null&&!Fs(s)&&(t[s]=i)}else s!==""&&(t[s]=o[s])}return t}function Ut(e,t,n,o=null){St(e,t,7,[n,o])}const dp=Ur();let id=0;function cp(){return id}function up(e,t,n){const o=e.type,s=(t?t.appContext:e.appContext)||dp,a={uid:id++,vnode:e,type:o,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new or(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Xr(o,s),emitsOptions:Hr(o,s),emit:null,emitted:null,propsDefaults:Re,inheritAttrs:o.inheritAttrs,ctx:Re,data:Re,props:Re,attrs:Re,slots:Re,refs:Re,setupState:Re,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=Hu.bind(null,a),e.ce&&e.ce(a),a}let rt=null;const yo=()=>rt||st;let As,jo;{const e=Us(),t=(n,o)=>{let s;return(s=e[n])||(s=e[n]=[]),s.push(o),a=>{s.length>1?s.forEach(i=>i(a)):s[0](a)}};As=t("__VUE_INSTANCE_SETTERS__",n=>rt=n),jo=t("__VUE_SSR_SETTERS__",n=>Wo=n)}const os=e=>{const t=rt;return As(e),e.scope.on(),()=>{e.scope.off(),As(t)}},el=()=>{rt&&rt.scope.off(),As(null)};function ld(e){return e.vnode.shapeFlag&4}let Wo=!1;function pp(e,t=!1,n=!1){t&&jo(t);const{props:o,children:s}=e.vnode,a=ld(e);Yu(e,o,a,t),tp(e,s,n||t);const i=a?mp(e,t):void 0;return t&&jo(!1),i}function mp(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Eu);const{setup:o}=n;if(o){nn();const s=e.setupContext=o.length>1?dd(e):null,a=os(e),i=ts(o,e,0,[e.props,s]),l=Ql(i);if(on(),a(),(l||e.sp)&&!co(e)&&Pr(e),l){if(i.then(el,el),t)return i.then(c=>{jo(!0);try{tl(e,c,t)}finally{jo(!1)}}).catch(c=>{Ks(c,e,0)});e.asyncDep=i}else tl(e,i)}else rd(e)}function tl(e,t,n){we(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ze(t)&&(e.setupState=kr(t)),rd(e)}function rd(e,t,n){const o=e.type;e.render||(e.render=o.render||Xt);{const s=os(e);nn();try{Ru(e)}finally{on(),s()}}}const fp={get(e,t){return lt(e,"get",""),e[t]}};function dd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,fp),slots:e.slots,emit:e.emit,expose:t}}function ta(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(kr(qs(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Eo)return Eo[n](e)},has(t,n){return n in t||n in Eo}})):e.proxy}function vp(e,t=!0){return we(e)?e.displayName||e.name:e.name||t&&e.__name}function gp(e){return we(e)&&"__vccOpts"in e}const w=(e,t)=>iu(e,t,Wo);function et(e,t,n){try{Is(-1);const o=arguments.length;return o===2?ze(t)&&!ge(t)?Sn(t)?d(e,null,[t]):d(e,t):d(e,null,t):(o>3?n=Array.prototype.slice.call(arguments,2):o===3&&Sn(n)&&(n=[n]),d(e,t,n))}finally{Is(1)}}const hp="3.5.44";/**
* @vue/runtime-dom v3.5.44
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ha;const nl=typeof window<"u"&&window.trustedTypes;if(nl)try{Ha=nl.createPolicy("vue",{createHTML:e=>e})}catch{}const cd=Ha?e=>Ha.createHTML(e):e=>e,yp="http://www.w3.org/2000/svg",bp="http://www.w3.org/1998/Math/MathML",rn=typeof document<"u"?document:null,ol=rn&&rn.createElement("template"),Mp={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,o)=>{const s=t==="svg"?rn.createElementNS(yp,e):t==="mathml"?rn.createElementNS(bp,e):n?rn.createElement(e,{is:n}):rn.createElement(e);return e==="select"&&o&&o.multiple!=null&&s.setAttribute("multiple",o.multiple),s},createText:e=>rn.createTextNode(e),createComment:e=>rn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>rn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,o,s,a){const i=n?n.previousSibling:t.lastChild;if(s&&(s===a||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),n),!(s===a||!(s=s.nextSibling)););else{ol.innerHTML=cd(o==="svg"?`<svg>${e}</svg>`:o==="mathml"?`<math>${e}</math>`:e);const l=ol.content;if(o==="svg"||o==="mathml"){const c=l.firstChild;for(;c.firstChild;)l.appendChild(c.firstChild);l.removeChild(c)}t.insertBefore(l,n)}return[i?i.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Mn="transition",Co="animation",mo=Symbol("_vtc"),ud={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},pd=We({},Ar,ud),_p=e=>(e.displayName="Transition",e.props=pd,e),no=_p((e,{slots:t})=>et(wu,md(e),t)),Nn=(e,t=[])=>{ge(e)?e.forEach(n=>n(...t)):e&&e(...t)},sl=e=>e?ge(e)?e.some(t=>t.length>1):e.length>1:!1;function md(e){const t={};for(const $ in e)$ in ud||(t[$]=e[$]);if(e.css===!1)return t;const{name:n="v",type:o,duration:s,enterFromClass:a=`${n}-enter-from`,enterActiveClass:i=`${n}-enter-active`,enterToClass:l=`${n}-enter-to`,appearFromClass:c=a,appearActiveClass:u=i,appearToClass:p=l,leaveFromClass:m=`${n}-leave-from`,leaveActiveClass:h=`${n}-leave-active`,leaveToClass:b=`${n}-leave-to`}=e,x=wp(s),V=x&&x[0],T=x&&x[1],{onBeforeEnter:z,onEnter:D,onEnterCancelled:P,onLeave:L,onLeaveCancelled:K,onBeforeAppear:ce=z,onAppear:Y=D,onAppearCancelled:X=P}=t,G=($,O,Z,ye)=>{$._enterCancelled=ye,xn($,O?p:l),xn($,O?u:i),Z&&Z()},E=($,O)=>{$._isLeaving=!1,xn($,m),xn($,b),xn($,h),O&&O()},B=$=>(O,Z)=>{const ye=$?Y:D,N=()=>G(O,$,Z);Nn(ye,[O,N]),al(()=>{xn(O,$?c:a),Ht(O,$?p:l),sl(ye)||il(O,o,V,N)})};return We(t,{onBeforeEnter($){Nn(z,[$]),Ht($,a),Ht($,i)},onBeforeAppear($){Nn(ce,[$]),Ht($,c),Ht($,u)},onEnter:B(!1),onAppear:B(!0),onLeave($,O){$._isLeaving=!0;const Z=()=>E($,O);Ht($,m),$._enterCancelled?(Ht($,h),ja($)):(ja($),Ht($,h)),al(()=>{$._isLeaving&&(xn($,m),Ht($,b),sl(L)||il($,o,T,Z))}),Nn(L,[$,Z])},onEnterCancelled($){G($,!1,void 0,!0),Nn(P,[$])},onAppearCancelled($){G($,!0,void 0,!0),Nn(X,[$])},onLeaveCancelled($){E($),Nn(K,[$])}})}function wp(e){if(e==null)return null;if(ze(e))return[Ca(e.enter),Ca(e.leave)];{const t=Ca(e);return[t,t]}}function Ca(e){return Bc(e)}function Ht(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[mo]||(e[mo]=new Set)).add(t)}function xn(e,t){t.split(/\s+/).forEach(o=>o&&e.classList.remove(o));const n=e[mo];n&&(n.delete(t),n.size||(e[mo]=void 0))}function al(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let kp=0;function il(e,t,n,o){const s=e._endId=++kp,a=()=>{s===e._endId&&o()};if(n!=null)return setTimeout(a,n);const{type:i,timeout:l,propCount:c}=fd(e,t);if(!i)return o();const u=i+"end";let p=0;const m=()=>{e.removeEventListener(u,h),a()},h=b=>{b.target===e&&++p>=c&&m()};setTimeout(()=>{p<c&&m()},l+1),e.addEventListener(u,h)}function fd(e,t){const n=window.getComputedStyle(e),o=x=>(n[x]||"").split(", "),s=o(`${Mn}Delay`),a=o(`${Mn}Duration`),i=ll(s,a),l=o(`${Co}Delay`),c=o(`${Co}Duration`),u=ll(l,c);let p=null,m=0,h=0;t===Mn?i>0&&(p=Mn,m=i,h=a.length):t===Co?u>0&&(p=Co,m=u,h=c.length):(m=Math.max(i,u),p=m>0?i>u?Mn:Co:null,h=p?p===Mn?a.length:c.length:0);const b=p===Mn&&/\b(?:transform|all)(?:,|$)/.test(o(`${Mn}Property`).toString());return{type:p,timeout:m,propCount:h,hasTransform:b}}function ll(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,o)=>rl(n)+rl(e[o])))}function rl(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function ja(e){return(e?e.ownerDocument:document).body.offsetHeight}function xp(e,t,n){const o=e[mo];o&&(t=(t?[t,...o]:[...o]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ds=Symbol("_vod"),bi=Symbol("_vsh"),Rn={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ds]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Bo(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:o}){!t!=!n&&(o?t?(o.beforeEnter(e),Bo(e,!0),o.enter(e)):o.leave(e,()=>{Bo(e,!1)}):Bo(e,t))},beforeUnmount(e,{value:t}){Bo(e,t)}};function Bo(e,t){e.style.display=t?e[Ds]:"none",e[bi]=!t}const Cp=Symbol(""),Bp=/(?:^|;)\s*display\s*:/;function $p(e,t,n){const o=e.style,s=Fe(n);let a=!1;if(n&&!s){if(t)if(Fe(t))for(const i of t.split(";")){const l=i.slice(0,i.indexOf(":")).trim();n[l]==null&&Io(o,l,"")}else for(const i in t)n[i]==null&&Io(o,i,"");for(const i in n){i==="display"&&(a=!0);const l=n[i];l!=null?Tp(e,i,!Fe(t)&&t?t[i]:void 0,l)||Io(o,i,l):Io(o,i,"")}}else if(s){if(t!==n){const i=o[Cp];i&&(n+=";"+i),o.cssText=n,a=Bp.test(n)}}else t&&e.removeAttribute("style");Ds in e&&((!s||t!==n)&&(e[Ds]=a?o.display:""),e[bi]&&(o.display="none"))}const vs=/\s*!important$/;function Io(e,t,n){if(ge(n))n.forEach(o=>Io(e,t,o));else if(n==null&&(n=""),t.startsWith("--"))vs.test(n)?e.setProperty(t,n.replace(vs,""),"important"):e.setProperty(t,n);else{const o=Vp(e,t);vs.test(n)?e.setProperty(Dn(o),n.replace(vs,""),"important"):e[o]=n}}const dl=["Webkit","Moz","ms"],Ba={};function Vp(e,t){const n=Ba[t];if(n)return n;let o=ht(t);if(o!=="filter"&&o in e)return Ba[t]=o;o=Gs(o);for(let s=0;s<dl.length;s++){const a=dl[s]+o;if(a in e)return Ba[t]=a}return t}function Tp(e,t,n,o){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Fe(o)&&n===o}const cl="http://www.w3.org/1999/xlink";function ul(e,t,n,o,s,a=zc(t)){o&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(cl,t.slice(6,t.length)):e.setAttributeNS(cl,t,n):n==null||a&&!er(n)?e.removeAttribute(t):e.setAttribute(t,a?"":Ct(n)?String(n):n)}function pl(e,t,n,o,s){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?cd(n):n);return}const a=e.tagName;if(t==="value"&&a!=="PROGRESS"&&!a.includes("-")){const l=a==="OPTION"?e.getAttribute("value")||"":e.value,c=n==null?e.type==="checkbox"?"on":"":String(n);(l!==c||!("_value"in e))&&(e.value=c),n==null&&e.removeAttribute(t),e._value=n;return}let i=!1;if(n===""||n==null){const l=typeof e[t];l==="boolean"?n=er(n):n==null&&l==="string"?(n="",i=!0):l==="number"&&(n=0,i=!0)}try{e[t]=n}catch{}i&&e.removeAttribute(s||t)}function Ip(e,t,n,o){e.addEventListener(t,n,o)}function Sp(e,t,n,o){e.removeEventListener(t,n,o)}const ml=Symbol("_vei");function zp(e,t,n,o,s=null){const a=e[ml]||(e[ml]={}),i=a[t];if(o&&i)i.value=o;else{const[l,c]=Ep(t);if(o){const u=a[t]=Op(o,s);Ip(e,l,u,c)}else i&&(Sp(e,l,i,c),a[t]=void 0)}}const Ap=/(Once|Passive|Capture)$/,Dp=/^on:?(?:Once|Passive|Capture)$/;function Ep(e){let t,n;for(;(n=e.match(Ap))&&!Dp.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Dn(e.slice(2)),t]}let $a=0;const Pp=Promise.resolve(),Rp=()=>$a||(Pp.then(()=>$a=0),$a=Date.now());function Op(e,t){const n=o=>{if(!o._vts)o._vts=Date.now();else if(o._vts<=n.attached)return;const s=n.value;if(ge(s)){const a=o.stopImmediatePropagation;o.stopImmediatePropagation=()=>{a.call(o),o._stopped=!0};const i=s.slice(),l=[o];for(let c=0;c<i.length&&!o._stopped;c++){const u=i[c];u&&St(u,t,5,l)}}else St(s,t,5,[o])};return n.value=e,n.attached=Rp(),n}const fl=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Lp=(e,t,n,o,s,a)=>{const i=s==="svg";t==="class"?xp(e,o,i):t==="style"?$p(e,n,o):Ls(t)?Fs(t)||zp(e,t,n,o,a):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Fp(e,t,o,i))?(pl(e,t,o),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ul(e,t,o,i,a,t!=="value")):e._isVueCE&&(Np(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Fe(o)))?pl(e,ht(t),o,a,t):(t==="true-value"?e._trueValue=o:t==="false-value"&&(e._falseValue=o),ul(e,t,o,i))};function Fp(e,t,n,o){if(o)return!!(t==="innerHTML"||t==="textContent"||t in e&&fl(t)&&we(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return fl(t)&&Fe(n)?!1:t in e}function Np(e,t){const n=e._def.props;if(!n)return!1;const o=ht(t);return Array.isArray(n)?n.some(s=>ht(s)===o):Object.keys(n).some(s=>ht(s)===o)}const vd=new WeakMap,gd=new WeakMap,Es=Symbol("_moveCb"),vl=Symbol("_enterCb"),Wa=new WeakMap,Jp=e=>(delete e.props.mode,e),Gp=Jp({name:"TransitionGroup",props:We({},pd,{tag:String,moveClass:String}),setup(e,{slots:t}){const n=yo(),o=zr();let s,a,i,l;const c=()=>(l===void 0&&(l=s.length>0&&Qp(s[0].el,n.vnode.el,gl(e))),l);return Or(()=>{if(Wa.delete(n),!c()){s=[],i=void 0;return}const u=gl(e);s.forEach(Up);const p=i&&Kp(i,n.vnode.el);i=void 0,s.forEach(h=>Hp(h,p));const m=s.filter(jp);ja(n.vnode.el),m.forEach(h=>{const b=h.el,x=b.style;Ht(b,u),x.transform=x.webkitTransform=x.transitionDuration="";const V=b[Es]=T=>{T&&T.target!==b||(!T||T.propertyName.endsWith("transform"))&&(b.removeEventListener("transitionend",V),b[Es]=null,xn(b,u))};b.addEventListener("transitionend",V)}),s=[]}),()=>{const u=Be(e),p=md(u);let m=u.tag||re;if(s=[],l=void 0,a)for(let h=0;h<a.length;h++){const b=a[h];b.el&&b.el instanceof Element&&!b.el[bi]&&(s.push(b),In(b,Go(b,p,o,n)),vd.set(b,na(b.el)))}a=t.default?mi(t.default()):[];for(let h=0;h<a.length;h++){const b=a[h];b.key!=null&&In(b,Go(b,p,o,n))}return s.length&&(i=Wp(n),Wa.set(n,c)),d(m,null,a)}}}),hd=Gp;function Up(e){const t=e.el;t[Es]&&t[Es](),t[vl]&&t[vl]()}function gl(e){return e.moveClass||`${e.name||"v"}-move`}function Hp(e,t){gd.set(e,na(e.el,t))}function jp(e){const t=vd.get(e),n=gd.get(e),o=t.left-n.left,s=t.top-n.top;if(o||s){const a=e.el,i=a.style,l=a.getBoundingClientRect();let c=1,u=1;return a.offsetWidth&&(c=l.width/a.offsetWidth),a.offsetHeight&&(u=l.height/a.offsetHeight),(!Number.isFinite(c)||c===0)&&(c=1),(!Number.isFinite(u)||u===0)&&(u=1),Math.abs(c-1)<.01&&(c=1),Math.abs(u-1)<.01&&(u=1),i.transform=i.webkitTransform=`translate(${o/c}px,${s/u}px)`,i.transitionDuration="0s",e}}function na(e,t){const n=e.getBoundingClientRect();return{left:n.left-(t?t.left:0),top:n.top-(t?t.top:0)}}function Wp(e){let t;for(let n=e.parent;n;n=n.parent){const o=Wa.get(n);if(o){const s=qp(n.vnode.el,e.vnode.el);s&&(t||(t=[])).push(We(na(s),{item:s,willMove:o}))}}return t}function qp(e,t){const n=e.nodeType===1?e:e.parentNode;for(;t&&t.parentNode!==n;)t=t.parentNode;if(t&&t.nodeType===1)return t}function Kp(e,t){const n=e.find(o=>o.willMove()&&o.item.contains(t));return n&&na(n.item,n)}function Qp(e,t,n){const o=e.cloneNode(),s=e[mo];s&&s.forEach(l=>{l.split(/\s+/).forEach(c=>c&&o.classList.remove(c))}),n.split(/\s+/).forEach(l=>l&&o.classList.add(l)),o.style.display="none";const a=t.nodeType===1?t:t.parentNode;a.appendChild(o);const{hasTransform:i}=fd(o);return a.removeChild(o),i}const Yp=["ctrl","shift","alt","meta"],Xp={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Yp.some(n=>e[`${n}Key`]&&!t.includes(n))},vn=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),o=t.join(".");return n[o]||(n[o]=((s,...a)=>{for(let i=0;i<t.length;i++){const l=Xp[t[i]];if(l&&l(s,t))return}return e(s,...a)}))},Zp={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},em=(e,t)=>{const n=e._withKeys||(e._withKeys={}),o=t.join(".");return n[o]||(n[o]=(s=>{if(!("key"in s))return;const a=Dn(s.key);if(t.some(i=>i===a||Zp[i]===a))return e(s)}))},tm=We({patchProp:Lp},Mp);let hl;function nm(){return hl||(hl=op(tm))}const om=((...e)=>{const t=nm().createApp(...e),{mount:n}=t;return t.mount=o=>{const s=am(o);if(!s)return;const a=t._component;!we(a)&&!a.render&&!a.template&&(a.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const i=n(s,!1,sm(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),i},t});function sm(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function am(e){return Fe(e)?document.querySelector(e):e}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let yd;const oa=e=>yd=e,bd=Symbol();function qa(e){return e&&typeof e=="object"&&Object.prototype.toString.call(e)==="[object Object]"&&typeof e.toJSON!="function"}var Po;(function(e){e.direct="direct",e.patchObject="patch object",e.patchFunction="patch function"})(Po||(Po={}));function im(){const e=sr(!0),t=e.run(()=>A({}));let n=[],o=[];const s=qs({install(a){oa(s),s._a=a,a.provide(bd,s),a.config.globalProperties.$pinia=s,o.forEach(i=>n.push(i)),o=[]},use(a){return this._a?n.push(a):o.push(a),this},_p:n,_a:null,_e:e,_s:new Map,state:t});return s}const Md=()=>{};function yl(e,t,n,o=Md){e.push(t);const s=()=>{const a=e.indexOf(t);a>-1&&(e.splice(a,1),o())};return!n&&ar()&&Ec(s),s}function ao(e,...t){e.slice().forEach(n=>{n(...t)})}const lm=e=>e(),bl=Symbol(),Va=Symbol();function Ka(e,t){e instanceof Map&&t instanceof Map?t.forEach((n,o)=>e.set(o,n)):e instanceof Set&&t instanceof Set&&t.forEach(e.add,e);for(const n in t){if(!t.hasOwnProperty(n))continue;const o=t[n],s=e[n];qa(s)&&qa(o)&&e.hasOwnProperty(n)&&!je(o)&&!Zt(o)?e[n]=Ka(s,o):e[n]=o}return e}const rm=Symbol();function dm(e){return!qa(e)||!e.hasOwnProperty(rm)}const{assign:Cn}=Object;function cm(e){return!!(je(e)&&e.effect)}function um(e,t,n,o){const{state:s,actions:a,getters:i}=t,l=n.state.value[e];let c;function u(){l||(n.state.value[e]=s?s():{});const p=nu(n.state.value[e]);return Cn(p,a,Object.keys(i||{}).reduce((m,h)=>(m[h]=qs(w(()=>{oa(n);const b=n._s.get(e);return i[h].call(b,b)})),m),{}))}return c=_d(e,u,t,n,o,!0),c}function _d(e,t,n={},o,s,a){let i;const l=Cn({actions:{}},n),c={deep:!0};let u,p,m=[],h=[],b;const x=o.state.value[e];!a&&!x&&(o.state.value[e]={});let V;function T(X){let G;u=p=!1,typeof X=="function"?(X(o.state.value[e]),G={type:Po.patchFunction,storeId:e,events:b}):(Ka(o.state.value[e],X),G={type:Po.patchObject,payload:X,storeId:e,events:b});const E=V=Symbol();dt().then(()=>{V===E&&(u=!0)}),p=!0,ao(m,G,o.state.value[e])}const z=a?function(){const{state:G}=n,E=G?G():{};this.$patch(B=>{Cn(B,E)})}:Md;function D(){i.stop(),m=[],h=[],o._s.delete(e)}const P=(X,G="")=>{if(bl in X)return X[Va]=G,X;const E=function(){oa(o);const B=Array.from(arguments),$=[],O=[];function Z(H){$.push(H)}function ye(H){O.push(H)}ao(h,{args:B,name:E[Va],store:K,after:Z,onError:ye});let N;try{N=X.apply(this&&this.$id===e?this:K,B)}catch(H){throw ao(O,H),H}return N instanceof Promise?N.then(H=>(ao($,H),H)).catch(H=>(ao(O,H),Promise.reject(H))):(ao($,N),N)};return E[bl]=!0,E[Va]=G,E},L={_p:o,$id:e,$onAction:yl.bind(null,h),$patch:T,$reset:z,$subscribe(X,G={}){const E=yl(m,X,G.detached,()=>B()),B=i.run(()=>Se(()=>o.state.value[e],$=>{(G.flush==="sync"?p:u)&&X({storeId:e,type:Po.direct,events:b},$)},Cn({},c,G)));return E},$dispose:D},K=En(L);o._s.set(e,K);const Y=(o._a&&o._a.runWithContext||lm)(()=>o._e.run(()=>(i=sr()).run(()=>t({action:P}))));for(const X in Y){const G=Y[X];if(je(G)&&!cm(G)||Zt(G))a||(x&&dm(G)&&(je(G)?G.value=x[X]:Ka(G,x[X])),o.state.value[e][X]=G);else if(typeof G=="function"){const E=P(G,X);Y[X]=E,l.actions[X]=G}}return Cn(K,Y),Cn(Be(K),Y),Object.defineProperty(K,"$state",{get:()=>o.state.value[e],set:X=>{T(G=>{Cn(G,X)})}}),o._p.forEach(X=>{Cn(K,i.run(()=>X({store:K,app:o._a,pinia:o,options:l})))}),x&&a&&n.hydrate&&n.hydrate(K.$state,x),u=!0,p=!0,K}/*! #__NO_SIDE_EFFECTS__ */function pm(e,t,n){let o,s;const a=typeof t=="function";o=e,s=a?n:t;function i(l,c){const u=mu();return l=l||(u?Ze(bd,null):null),l&&oa(l),l=yd,l._s.has(o)||(a?_d(o,t,s,l):um(o,s,l)),l._s.get(o)}return i.$id=o,i}const mm="M",Mi="anemia-ui-theme",wd="0.6.0";function Me(e){return`${mm}${e}`}function _e(e,t){return Object.assign(e,{install:o=>{o.component(t,e)}})}/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gs={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=({size:e,strokeWidth:t=2,absoluteStrokeWidth:n,color:o,iconNode:s,name:a,class:i,...l},{slots:c})=>et("svg",{...gs,width:e||gs.width,height:e||gs.height,stroke:o||gs.stroke,"stroke-width":n?Number(t)*24/Number(e):t,class:["lucide",`lucide-${fm(a??"icon")}`],...l},[...s.map(u=>et(...u)),...c.default?[c.default()]:[]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=(e,t)=>(n,{slots:o})=>et(vm,{...n,iconNode:t,name:e},o);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=Ee("ArrowLeftIcon",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=Ee("ArrowRightIcon",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ym=Ee("CheckIcon",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=Ee("ChevronDownIcon",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=Ee("ChevronLeftIcon",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _m=Ee("ChevronRightIcon",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=Ee("ChevronUpIcon",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=Ee("CircleCheckIcon",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=Ee("CircleXIcon",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=Ee("CopyIcon",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=Ee("ExternalLinkIcon",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=Ee("EyeOffIcon",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=Ee("EyeIcon",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=Ee("GithubIcon",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=Ee("InboxIcon",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=Ee("InfoIcon",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=Ee("LinkIcon",[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",key:"1cjeqo"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",key:"19qd67"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=Ee("LoaderCircleIcon",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=Ee("MailIcon",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=Ee("MenuIcon",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=Ee("MinusIcon",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=Ee("MonitorIcon",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=Ee("MoonIcon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=Ee("SearchIcon",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=Ee("SunIcon",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=Ee("TriangleAlertIcon",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=Ee("UserRoundIcon",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=Ee("XIcon",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Um={"arrow-left":gm,"arrow-right":hm,check:ym,"chevron-down":bm,"chevron-left":Mm,"chevron-right":_m,"chevron-up":wm,close:Gm,copy:Cm,error:xm,"external-link":Bm,eye:Vm,"eye-off":$m,github:Tm,inbox:Im,info:Sm,link:zm,loader:Am,mail:Dm,menu:Em,minus:Pm,monitor:Rm,moon:Om,search:Lm,success:km,sun:Fm,user:Jm,warning:Nm},Hm=C({name:"MIcon",inheritAttrs:!1,__name:"Icon",props:{name:{},size:{default:"1em"},strokeWidth:{default:1.75},label:{default:void 0}},setup(e){const t=e,n=w(()=>Um[t.name]),o=w(()=>typeof t.size=="number"?`${t.size}px`:t.size);return(s,a)=>(g(),ke(Zs(n.value),yi({class:"m-icon",style:{width:o.value,height:o.value},"stroke-width":e.strokeWidth,"aria-hidden":e.label?void 0:"true","aria-label":e.label,role:e.label?"img":void 0,focusable:"false"},s.$attrs),null,16,["style","stroke-width","aria-hidden","aria-label","role"]))}}),de=(e,t)=>{const n=e.__vccOpts||e;for(const[o,s]of t)n[o]=s;return n},Te=de(Hm,[["__scopeId","data-v-bee244fe"]]),jm=["role"],Wm={key:0,class:"m-alert__icon","aria-hidden":"true"},qm={class:"m-alert__content"},Km={key:0,class:"m-alert__title"},Qm={key:1,class:"m-alert__description"},Ym=["aria-label"],Xm=C({name:"MAlert",__name:"Alert",props:{type:{default:"info"},title:{default:void 0},description:{default:void 0},closable:{type:Boolean,default:!1},showIcon:{type:Boolean,default:!0},closeLabel:{default:"关闭提示"}},emits:["close"],setup(e,{emit:t}){const n=e,o=t,s=Bt(),a=A(!0),i={info:"info",success:"success",warning:"warning",error:"error"},l=w(()=>n.type==="warning"||n.type==="error"?"alert":"status"),c=w(()=>[`m-alert--${n.type}`]),u=w(()=>!!n.title||!!s.title),p=w(()=>!!n.description||!!s.default);function m(h){a.value=!1,o("close",h)}return(h,b)=>a.value?(g(),y("div",{key:0,class:oe(["m-alert",c.value]),role:l.value},[e.showIcon?(g(),y("span",Wm,[le(h.$slots,"icon",{},()=>[d(Te,{name:i[e.type]},null,8,["name"])],!0)])):q("",!0),v("div",qm,[u.value?(g(),y("div",Km,[le(h.$slots,"title",{},()=>[M(R(e.title),1)],!0)])):q("",!0),p.value?(g(),y("div",Qm,[le(h.$slots,"default",{},()=>[M(R(e.description),1)],!0)])):q("",!0)]),e.closable?(g(),y("button",{key:1,type:"button",class:"m-alert__close","aria-label":e.closeLabel,onClick:m},[d(Te,{name:"close"})],8,Ym)):q("",!0)],10,jm)):q("",!0)}}),Zm=de(Xm,[["__scopeId","data-v-981682d3"]]),Dt=_e(Zm,Me("Alert")),ef=["aria-label","draggable"],tf={class:"m-avatar__fallback","aria-hidden":"true"},nf={key:0,class:"m-avatar__initials"},of=["src","draggable"],sf=C({name:"MAvatar",__name:"Avatar",props:{src:{default:void 0},alt:{default:void 0},name:{default:void 0},size:{default:"medium"},shape:{default:"circle"},draggable:{type:Boolean,default:!1}},emits:["error"],setup(e,{emit:t}){const n=e,o=t,s=A(!1),a=w(()=>!!n.src&&!s.value),i=w(()=>{const m=n.name?.trim();if(!m)return"";const h=m.split(/\s+/).filter(Boolean);return h.length>1?h.slice(0,2).map(b=>b.charAt(0)).join("").toUpperCase():/[\u3400-\u9fff]/.test(m)?m.slice(0,2):m.slice(0,2).toUpperCase()}),l=w(()=>n.alt??n.name??"头像"),c=w(()=>[`m-avatar--${n.size}`,`m-avatar--${n.shape}`]);Se(()=>n.src,()=>{s.value=!1});function u(m){s.value=!0,o("error",m)}function p(m){n.draggable||m.preventDefault()}return(m,h)=>(g(),y("span",{class:oe(["m-avatar",c.value]),role:"img","aria-label":l.value,draggable:e.draggable,onDragstart:p},[v("span",tf,[le(m.$slots,"fallback",{},()=>[i.value?(g(),y("span",nf,R(i.value),1)):(g(),ke(Te,{key:1,name:"user",class:"m-avatar__icon"}))],!0)]),a.value?(g(),y("img",{key:0,class:"m-avatar__image",src:e.src,alt:"",draggable:e.draggable,loading:"lazy",decoding:"async",onError:u,onDragstart:p},null,40,of)):q("",!0)],42,ef))}}),af=de(sf,[["__scopeId","data-v-1c0e1889"]]),Je=_e(af,Me("Avatar")),lf=["aria-label","aria-hidden"],rf=C({name:"MBadge",__name:"Badge",props:{count:{default:void 0},max:{default:99},dot:{type:Boolean,default:!1},color:{default:void 0},hidden:{type:Boolean,default:!1},showZero:{type:Boolean,default:!1},ariaLabel:{default:void 0}},setup(e){const t=e,n=Bt(),o=w(()=>{if(t.dot||t.count===void 0||!Number.isFinite(t.count))return"";const p=Math.max(0,Math.floor(t.count));if(p===0&&!t.showZero)return"";const m=Math.max(0,Math.floor(t.max));return p>m?`${m}+`:String(p)}),s=w(()=>!t.hidden&&(t.dot||o.value!=="")),a=w(()=>!!n.default),i=w(()=>({"m-badge--dot":t.dot,"m-badge--standalone":!a.value})),l=w(()=>t.color?{"--m-badge-custom-color":t.color}:void 0),c=w(()=>{if(t.ariaLabel)return t.ariaLabel;if(t.dot)return"有新内容"}),u=w(()=>!s.value||!c.value&&o.value===""?"true":void 0);return(p,m)=>(g(),y("span",{class:oe(["m-badge",i.value])},[le(p.$slots,"default",{},void 0,!0),s.value?(g(),y("span",{key:0,class:"m-badge__content",style:xe(l.value),"aria-label":c.value,"aria-hidden":u.value,role:"status"},[e.dot?q("",!0):(g(),y(re,{key:0},[M(R(o.value),1)],64))],12,lf)):q("",!0)],2))}}),df=de(rf,[["__scopeId","data-v-384604e7"]]),at=_e(df,Me("Badge")),kd=Symbol("m-breadcrumb"),cf=["aria-label"],uf={class:"m-breadcrumb__list"},pf=C({name:"MBreadcrumb",__name:"Breadcrumb",props:{separator:{default:"/"},ariaLabel:{default:"面包屑"}},setup(e){const t=e;return Rt(kd,{separator:w(()=>t.separator)}),(n,o)=>(g(),y("nav",{class:"m-breadcrumb","aria-label":e.ariaLabel},[v("ol",uf,[le(n.$slots,"default",{},void 0,!0)])],8,cf))}}),mf=de(pf,[["__scopeId","data-v-dc7258e5"]]),ff=["href","target","aria-current"],vf=["aria-current"],gf={key:2,class:"m-breadcrumb__separator","aria-hidden":"true"},hf=C({name:"MBreadcrumbItem",__name:"BreadcrumbItem",props:{href:{default:void 0},target:{default:void 0},current:{type:Boolean,default:!1},icon:{default:void 0}},setup(e){const t=Ze(kd,null),n=w(()=>t?.separator.value??"");return(o,s)=>(g(),y("li",{class:oe(["m-breadcrumb__item",{"is-current":e.current}])},[e.href?(g(),y("a",{key:0,class:"m-breadcrumb__link",href:e.href,target:e.target,"aria-current":e.current?"page":void 0},[e.icon?(g(),ke(Te,{key:0,name:e.icon,class:"m-breadcrumb__icon"},null,8,["name"])):q("",!0),le(o.$slots,"default",{},void 0,!0)],8,ff)):(g(),y("span",{key:1,class:"m-breadcrumb__text","aria-current":e.current?"page":void 0},[e.icon?(g(),ke(Te,{key:0,name:e.icon,class:"m-breadcrumb__icon"},null,8,["name"])):q("",!0),le(o.$slots,"default",{},void 0,!0)],8,vf)),n.value?(g(),y("span",gf,R(n.value),1)):q("",!0)],2))}}),yf=de(hf,[["__scopeId","data-v-9d38f0e8"]]),qo=_e(mf,Me("Breadcrumb")),_t=_e(yf,Me("BreadcrumbItem")),xd=Symbol("m-button-group"),bf=["type","disabled","aria-busy","aria-disabled"],Mf={key:2,class:"m-button__label"},_f=C({name:"MButton",__name:"Button",props:{type:{default:"primary"},size:{default:void 0},disabled:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},block:{type:Boolean,default:!1},round:{type:Boolean,default:!1},icon:{default:void 0},nativeType:{default:"button"}},emits:["click"],setup(e,{emit:t}){const n=e,o=t,s=Bt(),a=Ze(xd,null),i=w(()=>n.size??a?.size.value??"medium"),l=w(()=>n.disabled||n.loading),c=w(()=>(!!n.icon||!!s.icon)&&!s.default),u=w(()=>[`m-button--${n.type}`,`m-button--${i.value}`,{"m-button--block":n.block,"m-button--round":n.round,"m-button--icon-only":c.value,"is-loading":n.loading}]);function p(m){if(l.value){m.preventDefault();return}o("click",m)}return(m,h)=>(g(),y("button",{class:oe(["m-button",u.value]),type:e.nativeType,disabled:e.disabled||e.loading,"aria-busy":e.loading||void 0,"aria-disabled":e.disabled||e.loading||void 0,onClick:p},[e.loading?le(m.$slots,"loading",{},()=>[h[0]||(h[0]=v("span",{class:"m-button__spinner","aria-hidden":"true"},null,-1))],!0,0):m.$slots.icon||e.icon?le(m.$slots,"icon",{},()=>[e.icon?(g(),ke(Te,{key:0,name:e.icon,class:"m-button__icon"},null,8,["name"])):q("",!0)],!0,1):q("",!0),m.$slots.default?(g(),y("span",Mf,[le(m.$slots,"default",{},void 0,!0)])):q("",!0)],10,bf))}}),wf=de(_f,[["__scopeId","data-v-24a69be3"]]),kf=["aria-label"],xf=C({name:"MButtonGroup",__name:"ButtonGroup",props:{size:{default:"medium"},ariaLabel:{default:void 0}},setup(e){const t=e;return Rt(xd,{size:w(()=>t.size)}),(n,o)=>(g(),y("div",{class:"m-button-group",role:"group","aria-label":e.ariaLabel},[le(n.$slots,"default",{},void 0,!0)],8,kf))}}),Cf=de(xf,[["__scopeId","data-v-9eb1ae1c"]]),I=_e(wf,Me("Button")),_s=_e(Cf,Me("ButtonGroup")),Bf=["role","tabindex"],$f={key:0,class:"m-card__header"},Vf={class:"m-card__body"},Tf={key:1,class:"m-card__footer"},If=C({name:"MCard",__name:"Card",props:{hoverable:{type:Boolean,default:!1},clickable:{type:Boolean,default:!1},padding:{default:"medium"}},emits:["click"],setup(e,{emit:t}){const n=e,o=t,s=Bt(),a={none:"0",small:"var(--m-space-4)",medium:"var(--m-space-5)",large:"var(--m-space-6)"},i=w(()=>a[n.padding]??n.padding),l=w(()=>({"m-card--hoverable":n.hoverable||n.clickable,"m-card--clickable":n.clickable})),c=w(()=>({"--m-card-padding":i.value}));function u(h){const b=h.target;return b instanceof HTMLElement?!!b.closest("a, button, input, select, textarea, [data-no-card-click]"):!1}function p(h){u(h)||o("click",h)}function m(h){n.clickable&&(h.key!=="Enter"&&h.key!==" "||u(h)||(h.preventDefault(),o("click",h)))}return(h,b)=>(g(),y("div",{class:oe(["m-card",l.value]),style:xe(c.value),role:e.clickable?"button":void 0,tabindex:e.clickable?0:void 0,onClick:p,onKeydown:m},[r(s).header?(g(),y("div",$f,[le(h.$slots,"header",{},void 0,!0)])):q("",!0),v("div",Vf,[le(h.$slots,"default",{},void 0,!0)]),r(s).footer?(g(),y("div",Tf,[le(h.$slots,"footer",{},void 0,!0)])):q("",!0)],46,Bf))}}),Sf=de(If,[["__scopeId","data-v-a3d5bc1e"]]),gt=_e(Sf,Me("Card"));function ct(e){return`${e}-${ku()}`}const Cd=Symbol("MCheckboxGroupContext"),zf={class:"m-checkbox__control"},Af=["id","checked","disabled","name","value","aria-checked"],Df={class:"m-checkbox__box","aria-hidden":"true"},Ef={key:0,class:"m-checkbox__label"},Pf=C({name:"MCheckbox",__name:"Checkbox",props:{modelValue:{type:Boolean,default:!1},value:{default:void 0},label:{default:void 0},disabled:{type:Boolean,default:!1},indeterminate:{type:Boolean,default:!1},size:{default:"medium"},name:{default:void 0},id:{default:void 0}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=Ze(Cd,null),a=ct("m-checkbox"),i=A(null),l=w(()=>n.disabled||!!s?.disabled.value),c=w(()=>s?.size.value??n.size),u=w(()=>s?n.value!==void 0&&s.modelValue.value.includes(n.value):n.modelValue),p=w(()=>[`m-checkbox--${c.value}`,{"is-checked":u.value,"is-indeterminate":n.indeterminate,"is-disabled":l.value}]),m=w(()=>n.name??s?.name.value);gu(()=>{i.value&&(i.value.indeterminate=n.indeterminate)}),bn(()=>{i.value&&(i.value.indeterminate=n.indeterminate)});function h(b){const x=b.target.checked;s?n.value!==void 0&&s.toggle(n.value,x):o("update:modelValue",x),o("change",x,b)}return(b,x)=>(g(),y("label",{class:oe(["m-checkbox",p.value])},[v("span",zf,[v("input",{id:e.id??r(a),ref_key:"nativeRef",ref:i,class:"m-checkbox__native",type:"checkbox",checked:u.value,disabled:l.value,name:m.value,value:e.value,"aria-checked":e.indeterminate?"mixed":void 0,onChange:h},null,40,Af),v("span",Df,[e.indeterminate?(g(),ke(Te,{key:0,name:"minus",class:"m-checkbox__mark"})):u.value?(g(),ke(Te,{key:1,name:"check",class:"m-checkbox__mark"})):q("",!0)])]),e.label||b.$slots.default?(g(),y("span",Ef,[le(b.$slots,"default",{},()=>[M(R(e.label),1)],!0)])):q("",!0)],2))}}),Bd=de(Pf,[["__scopeId","data-v-62d96f2c"]]),Rf=["aria-label"],Of=C({name:"MCheckboxGroup",__name:"CheckboxGroup",props:{modelValue:{default:()=>[]},options:{default:()=>[]},disabled:{type:Boolean,default:!1},size:{default:"medium"},name:{default:void 0},ariaLabel:{default:void 0}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=w(()=>n.modelValue??[]);function a(i,l){if(n.disabled)return;const c=l?s.value.includes(i)?s.value:[...s.value,i]:s.value.filter(u=>u!==i);o("update:modelValue",c),o("change",c)}return Rt(Cd,{modelValue:s,disabled:w(()=>n.disabled),size:w(()=>n.size),name:w(()=>n.name),toggle:a}),(i,l)=>(g(),y("div",{class:"m-checkbox-group",role:"group","aria-label":e.ariaLabel},[le(i.$slots,"default",{},()=>[(g(!0),y(re,null,Ce(e.options,c=>(g(),ke(Bd,{key:c.value,value:c.value,label:c.label,disabled:c.disabled},null,8,["value","label","disabled"]))),128))],!0)],8,Rf))}}),Lf=de(Of,[["__scopeId","data-v-0bce2121"]]),Kt=_e(Bd,Me("Checkbox")),_i=_e(Lf,Me("CheckboxGroup"));function $d(e){const t=A(e.percent());let n=null;function o(){n!==null&&(clearTimeout(n),n=null)}function s(a){o(),t.value=a}return Se(e.percent,a=>{if(!(e.enabled?.()??!0)||a>=t.value){s(a);return}o();const i=Math.max(0,Math.floor(e.delay?.()??500));if(i===0){s(a);return}n=setTimeout(()=>{n=null,t.value=a},i)}),Se(()=>e.enabled?.()??!0,a=>{a||s(e.percent())}),yt(o),{trailPercent:t}}const Ff=["aria-valuenow","aria-valuetext","aria-label"],Nf={class:"m-circular-progress__svg",viewBox:"0 0 100 100","aria-hidden":"true"},Jf={key:0},Gf=["id"],Uf=["stop-color"],Hf=["stop-color"],jf=["stroke","stroke-width"],Wf=["stroke","stroke-width","stroke-dashoffset"],qf=["stroke","stroke-width","stroke-dashoffset"],Kf={key:0,class:"m-circular-progress__content"},hs=46,Qf=C({name:"MCircularProgress",__name:"CircularProgress",props:{percent:{},status:{default:"normal"},size:{default:"medium"},showInfo:{type:Boolean,default:!0},label:{default:"进度"},format:{type:Function,default:void 0},trackColor:{default:void 0},barColor:{default:void 0},gradient:{default:void 0},trail:{type:Boolean,default:!1},trailDelay:{default:500},trailColor:{default:void 0},strokeWidth:{default:void 0},contentColor:{default:void 0}},setup(e){const t=e,n=Bt(),o=ct("m-circular-progress-gradient"),s=2*Math.PI*hs,a=w(()=>Number.isFinite(t.percent)?Math.min(100,Math.max(0,t.percent)):0),i=w(()=>t.format?t.format(a.value):`${a.value}%`),{trailPercent:l}=$d({percent:()=>a.value,enabled:()=>t.trail,delay:()=>t.trailDelay}),c=w(()=>t.gradient),u=w(()=>c.value?`url(#${o})`:void 0),p=w(()=>u.value??t.barColor),m=w(()=>{if(c.value)return c.value.from;if(t.barColor&&!t.barColor.includes("gradient("))return t.barColor}),h=w(()=>t.trailColor??m.value),b=w(()=>s*(1-a.value/100)),x=w(()=>s*(1-l.value/100)),V=w(()=>[`m-circular-progress--${t.status}`,`m-circular-progress--${t.size}`,{"m-circular-progress--custom-trail":t.trail&&!!t.trailColor}]),T=w(()=>({"--m-circular-stroke-width":t.strokeWidth,"--m-circular-track-color":t.trackColor,"--m-circular-content-color":t.contentColor})),z=w(()=>t.strokeWidth),D=`${s} ${s}`,P=w(()=>t.showInfo||!!n.default);return(L,K)=>(g(),y("div",{class:oe(["m-circular-progress",V.value]),style:xe(T.value),role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":a.value,"aria-valuetext":i.value,"aria-label":e.label},[(g(),y("svg",Nf,[c.value?(g(),y("defs",Jf,[v("linearGradient",{id:r(o),x1:"0",y1:"0",x2:"100",y2:"100",gradientUnits:"userSpaceOnUse"},[v("stop",{offset:"0%","stop-color":c.value.from},null,8,Uf),v("stop",{offset:"100%","stop-color":c.value.to},null,8,Hf)],8,Gf)])):q("",!0),v("circle",{class:"m-circular-progress__track",cx:"50",cy:"50",r:hs,fill:"none",stroke:e.trackColor,"stroke-width":z.value},null,8,jf),e.trail?(g(),y("circle",{key:1,class:"m-circular-progress__trail",cx:"50",cy:"50",r:hs,fill:"none",stroke:h.value,"stroke-width":z.value,"stroke-dasharray":D,"stroke-dashoffset":x.value},null,8,Wf)):q("",!0),v("circle",{class:"m-circular-progress__bar",cx:"50",cy:"50",r:hs,fill:"none",stroke:p.value,"stroke-width":z.value,"stroke-dasharray":D,"stroke-dashoffset":b.value},null,8,qf)])),P.value?(g(),y("div",Kf,[le(L.$slots,"default",{percent:a.value},()=>[M(R(i.value),1)],!0)])):q("",!0)],14,Ff))}}),Yf=de(Qf,[["__scopeId","data-v-7df2c5d8"]]),en=_e(Yf,Me("CircularProgress")),Xf={class:"m-empty__icon","aria-hidden":"true"},Zf={key:0,class:"m-empty__title"},ev={key:1,class:"m-empty__description"},tv={key:2,class:"m-empty__extra"},nv={key:3,class:"m-empty__action"},ov=C({name:"MEmpty",__name:"Empty",props:{title:{default:"暂无数据"},description:{default:void 0},icon:{default:"inbox"},compact:{type:Boolean,default:!1}},setup(e){const t=e,n=Bt(),o=w(()=>({"m-empty--compact":t.compact}));return(s,a)=>(g(),y("div",{class:oe(["m-empty",o.value]),role:"status"},[v("span",Xf,[le(s.$slots,"icon",{},()=>[d(Te,{name:e.icon},null,8,["name"])],!0)]),e.title?(g(),y("p",Zf,R(e.title),1)):q("",!0),e.description?(g(),y("div",ev,R(e.description),1)):q("",!0),r(n).default?(g(),y("div",tv,[le(s.$slots,"default",{},void 0,!0)])):q("",!0),r(n).action?(g(),y("div",nv,[le(s.$slots,"action",{},void 0,!0)])):q("",!0)],2))}}),wi=de(ov,[["__scopeId","data-v-53dd21b7"]]),sv=["aria-busy"],av=["role","tabindex","aria-label"],iv=["aria-sort"],lv=["aria-label","onClick"],rv={class:"m-data-table__sort-label"},dv={key:0},cv=["colspan"],uv={key:0,class:"m-data-table__loading",role:"status"},pv=C({name:"MDataTable",__name:"DataTable",props:{columns:{},rows:{},rowKey:{default:void 0},caption:{default:void 0},captionVisible:{type:Boolean,default:!1},size:{default:"medium"},height:{default:void 0},maxHeight:{default:void 0},loading:{type:Boolean,default:!1},emptyText:{default:"暂无数据"},sort:{default:void 0},defaultSort:{default:void 0},layout:{default:"auto"}},emits:["update:sort","sort-change"],setup(e,{emit:t}){const n=e,o=t,s=A(n.defaultSort?{...n.defaultSort}:null),a=w(()=>n.sort!==void 0),i=w(()=>a.value?n.sort??null:s.value),l=w(()=>Math.max(n.columns.length,1));function c(N){if(!(N===void 0||N===""))return typeof N=="number"?`${N}px`:N}function u(N){if(typeof N=="number")return Number.isFinite(N)?N:null;if(typeof N=="string"){const H=N.trim();if(/^\d+(\.\d+)?px$/.test(H))return Number.parseFloat(H)}return null}const p=new Set;Se(()=>n.columns,N=>{for(const H of N)H.fixed&&u(H.width)===null&&!p.has(H.key)&&(p.add(H.key),console.warn(`[anemia-ui] MDataTable: column "${H.key}" is fixed but has no pixel width; it will not stick.`))},{immediate:!0});const m=w(()=>n.columns.some(N=>N.fixed&&u(N.width)!==null)),h=w(()=>n.layout==="fixed"||m.value),b=w(()=>{const N={};let H=0;for(const se of n.columns){const me=u(se.width);se.fixed==="left"&&me!==null&&(N[se.key]={left:H},H+=me)}let ee=0;for(let se=n.columns.length-1;se>=0;se-=1){const me=n.columns[se];if(me?.fixed==="right"){const Ae=u(me.width);Ae!==null&&(N[me.key]={...N[me.key]??{},right:ee},ee+=Ae)}}return N}),x=w(()=>{let N=0,H=!1;for(const ee of n.columns){const se=u(ee.width)??u(ee.minWidth);se!==null?(N+=se,H=!0):N+=120}return H?`${N}px`:void 0}),V=w(()=>x.value?{minWidth:x.value}:void 0),T=w(()=>{const N={},H=c(n.height),ee=c(n.maxHeight);return H?N.height=H:ee&&(N.maxHeight=ee),Object.keys(N).length>0?N:void 0}),z=w(()=>!!(c(n.height)||c(n.maxHeight)||m.value)),D=w(()=>[`m-data-table--${n.size}`,{"is-fixed-layout":h.value,"is-scrollable":z.value,"is-loading":n.loading}]);function P(N,H){return N[H]}function L(N){return N==null?"—":String(N)}function K(N){return N==null}function ce(N,H){if(!n.rowKey)return H;const ee=P(N,n.rowKey);return ee==null||ee===""?H:typeof ee=="string"||typeof ee=="number"?ee:String(ee)}function Y(N,H){return typeof N=="number"&&typeof H=="number"?N-H:typeof N=="boolean"&&typeof H=="boolean"?Number(N)-Number(H):String(N).localeCompare(String(H),"zh-Hans-CN",{numeric:!0})}const X=w(()=>{const N=i.value;if(!N)return n.rows;const H=n.columns.find(se=>se.key===N.key&&se.sortable);if(!H)return n.rows;const ee=N.order==="asc"?1:-1;return n.rows.map((se,me)=>({row:se,index:me})).sort((se,me)=>{const Ae=P(se.row,H.key),pe=P(me.row,H.key),Oe=Ae==null||Ae==="",Ge=pe==null||pe==="";if(Oe&&Ge)return se.index-me.index;if(Oe)return 1;if(Ge)return-1;const ut=Y(Ae,pe)*ee;return ut===0?se.index-me.index:ut}).map(se=>se.row)});function G(N){if(!N.sortable)return;const H=i.value;return!H||H.key!==N.key?"none":H.order==="asc"?"ascending":"descending"}function E(N){const H=i.value;return H?.key===N.key&&H.order==="asc"?"chevron-up":"chevron-down"}function B(N){const H=i.value;return!H||H.key!==N.key?`按「${N.title}」升序排序`:H.order==="asc"?`按「${N.title}」降序排序`:`取消「${N.title}」排序`}function $(N){if(!N.sortable)return;const H=i.value;let ee;!H||H.key!==N.key?ee={key:N.key,order:"asc"}:H.order==="asc"?ee={key:N.key,order:"desc"}:ee=null,a.value||(s.value=ee),o("update:sort",ee),o("sort-change",ee)}function O(N){const H={},ee=c(N.width),se=c(N.minWidth);ee&&(H.width=ee),se&&(H.minWidth=se),N.align&&(H.textAlign=N.align);const me=b.value[N.key];return me?.left!==void 0&&(H.left=`${me.left}px`),me?.right!==void 0&&(H.right=`${me.right}px`),Object.keys(H).length>0?H:void 0}function Z(N,H=!1){const ee=!!N.fixed&&u(N.width)!==null;return{"is-sortable":H&&!!N.sortable,"is-align-left":H&&N.align==="left","is-align-center":H&&N.align==="center","is-align-right":H&&N.align==="right","is-fixed":ee,"is-fixed-left":ee&&N.fixed==="left","is-fixed-right":ee&&N.fixed==="right"}}const ye={row:void 0,column:{key:"empty",title:""},value:void 0,index:-1};return(N,H)=>(g(),y("div",{class:oe(["m-data-table",D.value]),"aria-busy":e.loading?"true":void 0},[v("div",{class:"m-data-table__scroll",style:xe(T.value),role:z.value?"region":void 0,tabindex:z.value?0:void 0,"aria-label":z.value?e.caption??"数据表格":void 0},[v("table",{class:"m-data-table__table",style:xe(V.value)},[e.caption?(g(),y("caption",{key:0,class:oe(e.captionVisible?"m-data-table__caption":"m-sr-only")},R(e.caption),3)):q("",!0),v("thead",null,[v("tr",null,[(g(!0),y(re,null,Ce(e.columns,ee=>(g(),y("th",{key:ee.key,scope:"col",class:oe(Z(ee,!0)),style:xe(O(ee)),"aria-sort":G(ee)},[ee.sortable?(g(),y("button",{key:0,type:"button",class:"m-data-table__sort","aria-label":B(ee),onClick:se=>$(ee)},[v("span",rv,R(ee.title),1),d(Te,{class:oe(["m-data-table__sort-icon",{"is-active":i.value?.key===ee.key}]),name:E(ee),size:14},null,8,["class","name"])],8,lv)):(g(),y(re,{key:1},[M(R(ee.title),1)],64))],14,iv))),128))])]),v("tbody",null,[(g(!0),y(re,null,Ce(X.value,(ee,se)=>(g(),y("tr",{key:ce(ee,se)},[(g(!0),y(re,null,Ce(e.columns,me=>(g(),y("td",{key:me.key,class:oe(Z(me)),style:xe(O(me))},[N.$slots[me.key]?le(N.$slots,me.key,{row:ee,column:me,value:P(ee,me.key),index:se},void 0,!0,0):(g(),y("span",{key:1,class:oe({"m-data-table__muted":K(P(ee,me.key))})},R(L(P(ee,me.key))),3))],6))),128))]))),128)),X.value.length?q("",!0):(g(),y("tr",dv,[v("td",{class:"m-data-table__empty",colspan:l.value},[le(N.$slots,"empty",Da(Ss(ye)),()=>[d(wi,{compact:"",title:e.emptyText},null,8,["title"])],!0)],8,cv)]))])],4)],12,av),e.loading?(g(),y("div",uv,[le(N.$slots,"loading",Da(Ss(ye)),()=>[d(Te,{name:"loader",size:18,class:"m-data-table__spinner"}),H[0]||(H[0]=v("span",null,"加载中",-1))],!0)])):q("",!0)],10,sv))}}),mv=de(pv,[["__scopeId","data-v-96e27364"]]),ss=_e(mv,Me("DataTable")),Vd=Symbol("m-descriptions"),fv=C({name:"MDescriptions",__name:"Descriptions",props:{columns:{default:3},bordered:{type:Boolean,default:!1},layout:{default:"horizontal"},size:{default:"medium"},labelWidth:{default:void 0}},setup(e){const t=e,n=w(()=>{const a=Math.floor(t.columns);return Number.isFinite(a)?Math.max(1,a):1});Rt(Vd,{columns:n,layout:w(()=>t.layout),size:w(()=>t.size),bordered:w(()=>t.bordered)});const o=w(()=>({[`m-descriptions--${t.layout}`]:!0,[`m-descriptions--${t.size}`]:!0,"m-descriptions--bordered":t.bordered})),s=w(()=>({"--m-descriptions-columns":String(n.value),...t.labelWidth?{"--m-descriptions-label-width":t.labelWidth}:{}}));return(a,i)=>(g(),y("dl",{class:oe(["m-descriptions",o.value]),style:xe(s.value)},[le(a.$slots,"default",{},void 0,!0)],6))}}),vv=de(fv,[["__scopeId","data-v-d3f83af1"]]),gv={class:"m-descriptions__label"},hv={class:"m-descriptions__value"},yv=C({name:"MDescriptionsItem",__name:"DescriptionsItem",props:{label:{},span:{default:1}},setup(e){const t=e,n=Ze(Vd,null),o=w(()=>n?.columns.value??3),s=w(()=>n?.layout.value??"horizontal"),a=w(()=>n?.size.value??"medium"),i=w(()=>n?.bordered.value??!1),l=w(()=>{const p=Number.isFinite(t.span)?Math.floor(t.span):1;return Math.min(Math.max(p,1),o.value)}),c=w(()=>({[`m-descriptions__item--${s.value}`]:!0,[`m-descriptions__item--${a.value}`]:!0,"m-descriptions__item--bordered":i.value})),u=w(()=>({gridColumn:`span ${l.value}`}));return(p,m)=>(g(),y("div",{class:oe(["m-descriptions__item",c.value]),style:xe(u.value)},[v("dt",gv,R(e.label),1),v("dd",hv,[le(p.$slots,"default")])],6))}}),as=_e(vv,Me("Descriptions")),Ne=_e(yv,Me("DescriptionsItem")),bv=["aria-orientation"],Mv={class:"m-divider__content"},_v=C({name:"MDivider",__name:"Divider",props:{direction:{default:"horizontal"},contentPosition:{default:"center"}},setup(e){const t=e,n=Bt(),o=w(()=>!!n.default&&t.direction==="horizontal"),s=w(()=>[`m-divider--${t.direction}`,`m-divider--${t.contentPosition}`,{"has-content":o.value}]);return(a,i)=>(g(),y("div",{class:oe(["m-divider",s.value]),role:"separator","aria-orientation":e.direction==="vertical"?"vertical":"horizontal"},[o.value?(g(),y(re,{key:0},[i[0]||(i[0]=v("span",{class:"m-divider__line","aria-hidden":"true"},null,-1)),v("span",Mv,[le(a.$slots,"default",{},void 0,!0)]),i[1]||(i[1]=v("span",{class:"m-divider__line","aria-hidden":"true"},null,-1))],64)):q("",!0)],10,bv))}}),wv=de(_v,[["__scopeId","data-v-64da3a41"]]),tn=_e(wv,Me("Divider")),Tt=typeof window<"u"&&typeof document<"u",kv=["a[href]","area[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","iframe","object","embed","audio[controls]","video[controls]",'[contenteditable]:not([contenteditable="false"])','[tabindex]:not([tabindex="-1"])'].join(",");function xv(e){if(e.hidden||e.closest("[hidden]"))return!1;const t=window.getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"}function Td(e){return Array.from(e.querySelectorAll(kv)).filter(t=>t.tabIndex>=0&&xv(t))}function Cv(e){(Td(e)[0]??e).focus({preventScroll:!0})}function Bv(e,t){if(e.key!=="Tab")return;const n=Td(t);if(n.length===0){e.preventDefault(),t.focus({preventScroll:!0});return}const o=n[0],s=n[n.length-1],a=document.activeElement;if(e.shiftKey){(a===o||!t.contains(a))&&(e.preventDefault(),s.focus());return}(a===s||!t.contains(a))&&(e.preventDefault(),o.focus())}const Ml=1100,$v=10,Wn=[];let Ta=null,Ro=0,Id="",Sd="";function zd(){if(!Tt)return Ml;if(Ta===null){const e=window.getComputedStyle(document.documentElement).getPropertyValue("--m-z-index-overlay"),t=Number.parseInt(e.trim(),10);Number.isFinite(t)&&(Ta=t)}return Ta??Ml}function _l(){const e=zd();Wn.forEach((t,n)=>{t.zIndex.value=e+n*$v})}function Vv(){return Wn[Wn.length-1]}function Tv(){if(Tt){if(Ro===0){const e=document.body;Id=e.style.overflow,Sd=e.style.paddingRight;const t=window.innerWidth-document.documentElement.clientWidth;if(e.style.overflow="hidden",t>0){const n=Number.parseFloat(window.getComputedStyle(e).paddingRight)||0;e.style.paddingRight=`${n+t}px`}}Ro+=1}}function Iv(){Tt&&(Ro=Math.max(0,Ro-1),Ro===0&&(document.body.style.overflow=Id,document.body.style.paddingRight=Sd))}function oo(e){const t=A(zd());let n=null;function o(){return n!==null&&Vv()===n}function s(u){if(!(!n||!o())){if(u.key==="Escape"){u.preventDefault(),u.stopPropagation(),At(e.closeOnEscape)!==!1&&e.onDismiss?.("escape");return}n.trapFocus&&e.panel.value&&Bv(u,e.panel.value)}}function a(u){if(!n||!o()||u.button!==0||At(e.closeOnOutside)===!1)return;const p=u.target;!(p instanceof Node)||e.panel.value?.contains(p)||(e.ignore?.()??[]).some(h=>h?.contains(p))||e.onDismiss?.("outside")}function i(){const u=e.panel.value;if(!u)return;const p=e.initialFocus?.();if(p){p.focus({preventScroll:!0});return}if(u.hasAttribute("tabindex")){u.focus({preventScroll:!0});return}Cv(u)}function l(){if(n||!Tt)return;const u={zIndex:t,panel:e.panel,previouslyFocused:document.activeElement instanceof HTMLElement?document.activeElement:null,scrollLocked:!!At(e.lockScroll),trapFocus:!!At(e.trapFocus),restoreFocus:At(e.restoreFocus)!==!1};n=u,Wn.push(u),_l(),u.scrollLocked&&Tv(),document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",a,!0),(u.trapFocus||e.initialFocus)&&dt(()=>{n===u&&i()})}function c(){if(!n)return;const u=n;n=null,document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",a,!0);const p=Wn.indexOf(u),m=p!==-1&&p===Wn.length-1;if(p!==-1&&Wn.splice(p,1),_l(),u.scrollLocked&&Iv(),u.restoreFocus&&m){const h=u.previouslyFocused;h?.isConnected&&h.focus({preventScroll:!0})}}return Se(()=>e.open(),u=>{u?l():c()},{immediate:!0,flush:"post"}),bn(()=>{e.open()&&l()}),yt(c),{zIndex:No(t)}}const Sv=["id","aria-labelledby","aria-label"],zv=["id"],Av={class:"m-drawer__body"},Dv=C({name:"MDrawer",__name:"Drawer",props:{modelValue:{type:Boolean,default:!1},title:{default:void 0},placement:{default:"right"},size:{default:"medium"},closable:{type:Boolean,default:!0},maskClosable:{type:Boolean,default:!0},lockScroll:{type:Boolean,default:!0},hideMode:{default:"unmount"},showHeader:{type:Boolean,default:!0},showFooter:{type:Boolean,default:!0},showClose:{type:Boolean,default:!0},showHeaderDivider:{type:Boolean,default:!0},showFooterDivider:{type:Boolean,default:!0},showOverlay:{type:Boolean,default:!0},overlayColor:{default:void 0},overlayOpacity:{default:1},ariaLabel:{default:void 0},id:{default:void 0}},emits:["update:modelValue","close","opened","closed"],setup(e,{emit:t}){const n=e,o=t,s=Bt(),a=A(null),i=ct("m-drawer-title"),l=w(()=>n.hideMode==="display"||n.modelValue),c=w(()=>n.closable&&n.showClose),u=w(()=>n.showHeader&&!!(n.title||s.header||c.value)),p=w(()=>n.showFooter&&!!s.footer),m=w(()=>u.value&&!!n.title&&!s.header),h=w(()=>({backgroundColor:n.overlayColor,opacity:n.overlayOpacity})),{zIndex:b}=oo({open:()=>n.modelValue,panel:a,closeOnEscape:()=>n.closable,closeOnOutside:()=>n.maskClosable&&n.showOverlay,lockScroll:()=>n.lockScroll,trapFocus:!0,restoreFocus:!0,onDismiss:V=>x(V==="escape"?"escape":"mask")});function x(V,T){o("update:modelValue",!1),o("close",V,T)}return(V,T)=>(g(),ke(hn,{to:"body"},[d(no,{name:"m-drawer",onAfterEnter:T[1]||(T[1]=z=>o("opened")),onAfterLeave:T[2]||(T[2]=z=>o("closed"))},{default:f(()=>[l.value?Pn((g(),y("div",{key:0,class:oe(["m-drawer",`m-drawer--${e.placement}`]),style:xe({zIndex:r(b)})},[e.showOverlay?(g(),y("div",{key:0,class:"m-drawer__mask",style:xe(h.value),"aria-hidden":"true"},null,4)):q("",!0),v("div",{id:e.id,ref_key:"panelRef",ref:a,class:oe(["m-drawer__panel",[`m-drawer__panel--${e.placement}`,`m-drawer__panel--${e.size}`]]),role:"dialog","aria-modal":"true","aria-labelledby":m.value?r(i):void 0,"aria-label":m.value?void 0:e.ariaLabel??e.title,tabindex:"-1"},[u.value?(g(),y("header",{key:0,class:oe(["m-drawer__header",{"m-drawer__header--no-divider":!e.showHeaderDivider}])},[le(V.$slots,"header",{},()=>[v("h2",{id:r(i),class:"m-drawer__title"},R(e.title),9,zv)],!0),c.value?(g(),y("button",{key:0,type:"button",class:"m-drawer__close","aria-label":"关闭抽屉",onClick:T[0]||(T[0]=z=>x("close-button",z))},[d(Te,{name:"close",size:18})])):q("",!0)],2)):q("",!0),v("div",Av,[le(V.$slots,"default",{},void 0,!0)]),p.value?(g(),y("footer",{key:1,class:oe(["m-drawer__footer",{"m-drawer__footer--no-divider":!e.showFooterDivider}])},[le(V.$slots,"footer",{},void 0,!0)],2)):q("",!0)],10,Sv)],6)),[[Rn,e.hideMode==="display"?e.modelValue:!0]]):q("",!0)]),_:3})]))}}),Ev=de(Dv,[["__scopeId","data-v-0a680ca6"]]),to=_e(Ev,Me("Drawer")),Pv=8,Rv=8;function wl(e,t,n){return Math.min(Math.max(e,t),Math.max(t,n))}function is(e){const t=A({position:"fixed",top:"-9999px",left:"-9999px",visibility:"visible"}),n=A(At(e.placement)??"bottom"),o=e.offset??Pv,s=e.viewportPadding??Rv;let a=!1,i=!1;function l(){if(!Tt)return;const p=e.trigger.value,m=e.panel.value;if(!p||!m)return;const h=p.getBoundingClientRect(),b=window.innerWidth,x=window.innerHeight;if((h.width>0||h.height>0)&&(h.bottom<=0||h.top>=x||h.right<=0||h.left>=b)){t.value={...t.value,visibility:"hidden"},i||(i=!0,e.onReferenceHidden?.());return}i=!1;const z=!!At(e.matchWidth),D=z?Math.max(0,Math.min(h.width,b-s*2)):0;z&&D>0&&(m.style.width=`${Math.round(D)}px`);const P=z&&D>0?D:m.offsetWidth,L=m.offsetHeight;let K=At(e.placement)??"bottom";const ce={top:h.top>=L+o+s,bottom:x-h.bottom>=L+o+s,left:h.left>=P+o+s,right:b-h.right>=P+o+s},Y={top:"bottom",bottom:"top",left:"right",right:"left"};ce[K]||(K=Y[K]);const X=At(e.align)??"center";let G=0,E=0;K==="top"||K==="bottom"?(X==="start"?E=h.left:X==="end"?E=h.right-P:E=h.left+h.width/2-P/2,G=K==="top"?h.top-L-o:h.bottom+o):(X==="start"?G=h.top:X==="end"?G=h.bottom-L:G=h.top+h.height/2-L/2,E=K==="left"?h.left-P-o:h.right+o),E=wl(E,s,b-P-s),G=wl(G,s,x-L-s),n.value=K,t.value={position:"fixed",top:`${Math.round(G)}px`,left:`${Math.round(E)}px`,visibility:"visible",...z&&D>0?{width:`${Math.round(D)}px`}:{}}}function c(){!Tt||a||(a=!0,window.addEventListener("resize",l,{passive:!0}),window.addEventListener("scroll",l,!0))}function u(){!Tt||!a||(a=!1,window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0))}return Se(()=>e.open(),p=>{p?(t.value={position:"fixed",top:"-9999px",left:"-9999px",visibility:"visible"},c(),dt(l)):(u(),t.value={...t.value,visibility:"hidden"})},{immediate:!0}),Se(()=>[At(e.placement),At(e.align)],()=>{e.open()&&dt(l)}),yt(u),{style:t,actualPlacement:n,update:l}}const Ov=["aria-disabled","aria-expanded"],Lv=["aria-label"],Fv={key:0,class:"m-dropdown__empty"},Nv={key:0,class:"m-dropdown__divider",role:"separator"},Jv=["disabled","onClick"],Gv={class:"m-dropdown__label"},Uv=C({name:"MDropdown",__name:"Dropdown",props:{items:{default:()=>[]},placement:{default:"bottom"},align:{default:"start"},modelValue:{type:Boolean,default:void 0},trigger:{default:"click"},hideMode:{default:"unmount"},disabled:{type:Boolean,default:!1},minWidth:{default:200},closeOnSelect:{type:Boolean,default:!0},ariaLabel:{default:void 0}},emits:["select","update:modelValue","visible-change"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=A(null),i=A(null),l=A(!1),u=`${ct("m-dropdown")}-menu`,p=w(()=>o.trigger??"click"),m=w(()=>o.modelValue??l.value),h=w(()=>o.hideMode==="display"||m.value),{style:b,actualPlacement:x}=is({trigger:a,panel:i,open:()=>m.value,placement:()=>o.placement,align:()=>o.align,offset:6,onReferenceHidden:()=>L()}),{zIndex:V}=oo({open:()=>m.value,panel:i,ignore:()=>[a.value],closeOnEscape:!0,closeOnOutside:()=>p.value==="click",restoreFocus:!0,initialFocus:()=>z()??i.value,onDismiss:()=>L()});function T(){return Array.from(i.value?.querySelectorAll('[role="menuitem"]:not(:disabled)')??[])}function z(){return T()[0]??null}function D(E){E&&o.disabled||E!==m.value&&(o.modelValue===void 0&&(l.value=E),s("update:modelValue",E))}function P(){D(!0)}function L(){D(!1)}function K(){D(!m.value)}function ce(){p.value!=="manual"&&K()}function Y(E){E.disabled||(s("select",E.key,E),o.closeOnSelect?L():dt(()=>z()?.focus({preventScroll:!0})))}function X(E){const B=T();if(B.length===0)return;const $=(E+B.length)%B.length;B[$]?.focus({preventScroll:!0})}function G(E){const B=T(),$=B.indexOf(document.activeElement);switch(E.key){case"ArrowDown":E.preventDefault(),X($+1);break;case"ArrowUp":E.preventDefault(),X($-1);break;case"Home":E.preventDefault(),X(0);break;case"End":E.preventDefault(),X(B.length-1);break;case"Tab":E.preventDefault(),L();break}}return Se(m,E=>s("visible-change",E),{flush:"post"}),Se(()=>o.modelValue,E=>{E!==void 0&&(l.value=E)},{immediate:!0}),Se(()=>o.disabled,E=>{E&&L()}),t({open:P,close:L,toggle:K}),(E,B)=>(g(),y("span",{class:oe(["m-dropdown",{"is-open":m.value,"is-disabled":e.disabled}])},[v("span",{ref_key:"triggerRef",ref:a,class:"m-dropdown__trigger","aria-disabled":e.disabled||void 0,"aria-expanded":m.value,"aria-haspopup":"menu","aria-controls":u,onClick:ce},[le(E.$slots,"default",{},void 0,!0)],8,Ov),(g(),ke(hn,{to:"body"},[d(no,{name:"m-dropdown"},{default:f(()=>[h.value?Pn((g(),y("div",{key:0,id:u,ref_key:"menuRef",ref:i,class:oe(["m-dropdown__menu",`m-dropdown__menu--${r(x)}`]),style:xe({...r(b),minWidth:`${e.minWidth}px`,zIndex:r(V)}),role:"menu","aria-label":e.ariaLabel,tabindex:"-1",onKeydown:G},[e.items.length===0?(g(),y("div",Fv,[le(E.$slots,"empty",{},()=>[B[0]||(B[0]=M("暂无操作",-1))],!0)])):q("",!0),(g(!0),y(re,null,Ce(e.items,($,O)=>(g(),y(re,{key:$.key},[$.divided?(g(),y("div",Nv)):q("",!0),v("button",{type:"button",class:oe(["m-dropdown__item",{"is-danger":$.danger}]),role:"menuitem",disabled:$.disabled,tabindex:"-1",onClick:vn(Z=>Y($),["stop"])},[le(E.$slots,"item",{item:$,index:O},()=>[$.icon?(g(),ke(Te,{key:0,name:$.icon,class:"m-dropdown__icon"},null,8,["name"])):q("",!0),v("span",Gv,R($.label),1)],!0)],10,Jv)],64))),128))],46,Lv)),[[Rn,e.hideMode==="display"?m.value:!0]]):q("",!0)]),_:3})]))],2))}}),Hv=de(Uv,[["__scopeId","data-v-493c7a64"]]),bo=_e(Hv,Me("Dropdown")),fo=_e(wi,Me("Empty")),Ad=Symbol("MForm"),Dd=Symbol("MFormItem");function kl(e){return e?Array.isArray(e)?e:[e]:[]}const jv=["aria-label"],Wv=C({name:"MForm",__name:"Form",props:{model:{default:()=>({})},rules:{default:()=>({})},labelPosition:{default:"top"},labelWidth:{default:void 0},disabled:{type:Boolean,default:!1},showMessage:{type:Boolean,default:!0},ariaLabel:{default:void 0}},emits:["submit","validate"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=new Map,i={...o.model},l=w(()=>o.labelWidth?{"--m-form-label-width":o.labelWidth}:void 0);Rt(Ad,{model:w(()=>o.model),rules:w(()=>o.rules),disabled:w(()=>o.disabled),showMessage:w(()=>o.showMessage),registerField(b){a.set(b.prop,b)},unregisterField(b){a.delete(b)}});async function c(b){const x=a.get(b);if(!x)return!0;const V=await x.validate("submit");return s("validate",b,V,x.error()),V}async function u(){const b=Array.from(a.values());return(await Promise.all(b.map(async V=>{const T=await V.validate("submit");return s("validate",V.prop,T,V.error()),T}))).every(Boolean)}function p(){Object.assign(o.model,i);for(const b of a.values())b.reset()}function m(b){if(b){a.get(b)?.clearValidate();return}for(const x of a.values())x.clearValidate()}async function h(){s("submit",await u())}return t({validate:u,validateField:c,resetFields:p,clearValidate:m}),(b,x)=>(g(),y("form",{class:oe(["m-form",[`m-form--${e.labelPosition}`,{"is-disabled":e.disabled}]]),style:xe(l.value),novalidate:"","aria-label":e.ariaLabel,onSubmit:vn(h,["prevent"])},[le(b.$slots,"default",{},void 0,!0)],46,jv))}}),qv=de(Wv,[["__scopeId","data-v-8024c993"]]),Kv=["for"],Qv={key:0,class:"m-form-item__required","aria-hidden":"true"},Yv=["id"],Xv={key:1,class:"m-form-item__hint"},Zv=C({name:"MFormItem",__name:"FormItem",props:{prop:{default:void 0},label:{default:void 0},required:{type:Boolean,default:!1},rules:{default:void 0},error:{default:void 0},hint:{default:void 0},labelWidth:{default:void 0},for:{default:void 0},showMessage:{type:Boolean,default:!0},disabled:{type:Boolean,default:!1}},setup(e,{expose:t}){const n=e,o=Ze(Ad,null),s=ct("m-form-item"),a=w(()=>`${s}-error`),i=A(""),l=A(null),c=w(()=>[...kl(n.prop?o?.rules.value[n.prop]:void 0),...kl(n.rules)]),u=w(()=>n.required||c.value.some(B=>B.required===!0)),p=w(()=>n.error??i.value),m=w(()=>n.showMessage&&(o?.showMessage.value??!0)),h=w(()=>m.value&&p.value.length>0),b=w(()=>n.disabled||!!o?.disabled.value),x=w(()=>n.labelWidth?{width:n.labelWidth}:void 0);Rt(Dd,{disabled:b,error:p,errorId:a,validate:B=>P(B)});function V(B){return B==null||B===""||Array.isArray(B)&&B.length===0}function T(B){const $=o?.model.value;if($)return B.split(".").reduce((O,Z)=>{if(!(O===null||typeof O!="object"))return O[Z]},$)}function z(B,$){return $==="submit"||!B.trigger?!0:(Array.isArray(B.trigger)?B.trigger:[B.trigger]).includes($)}async function D(B,$){if(B.required&&V($))return B.message??"此项为必填项";if(!V($)){if(B.pattern&&typeof $=="string"&&!B.pattern.test($))return B.message??"格式不正确";if(typeof B.min=="number"||typeof B.max=="number"){const O=typeof $=="number"?$:typeof $=="string"||Array.isArray($)?$.length:void 0;if(O!==void 0){if(typeof B.min=="number"&&O<B.min)return B.message??(typeof $=="number"?`不能小于 ${B.min}`:`不能少于 ${B.min} 个字符`);if(typeof B.max=="number"&&O>B.max)return B.message??(typeof $=="number"?`不能大于 ${B.max}`:`不能超过 ${B.max} 个字符`)}}}if(B.validator)try{const O=await B.validator($,o?.model.value??{});if(O===!1)return B.message??"校验未通过";if(typeof O=="string"&&O.length>0)return O}catch(O){return O instanceof Error&&O.message?O.message:"校验未通过"}return null}async function P(B="submit"){if(!n.prop)return i.value="",!0;const $=c.value.filter(Z=>z(Z,B));if($.length===0)return i.value="",!0;const O=T(n.prop);for(const Z of $){const ye=await D(Z,O);if(ye)return i.value=ye,!1}return i.value="",!0}function L(){i.value=""}function K(){i.value=""}let ce=null;function Y(){if(!o||!n.prop)return;const B={prop:n.prop,validate:P,reset:L,clearValidate:K,error:()=>p.value};o.registerField(B),ce=n.prop}function X(){!o||!ce||(o.unregisterField(ce),ce=null)}Se(()=>n.prop,()=>{X(),Y()},{immediate:!0}),yt(X);function G(B){const $=B.relatedTarget;$ instanceof Node&&l.value?.contains($)||o&&n.prop&&P("blur")}function E(){!o||!n.prop||dt(()=>P("change"))}return t({validate:()=>P("submit"),reset:L,clearValidate:K}),(B,$)=>(g(),y("div",{class:oe(["m-form-item",{"is-error":!!p.value,"is-required":u.value,"is-disabled":b.value}])},[e.label||B.$slots.label?(g(),y("label",{key:0,class:"m-form-item__label",for:n.for,style:xe(x.value)},[le(B.$slots,"label",{},()=>[M(R(e.label),1)],!0),u.value?(g(),y("span",Qv,"*")):q("",!0)],12,Kv)):q("",!0),v("div",{ref_key:"contentRef",ref:l,class:"m-form-item__content",onFocusout:G,onInput:E,onChange:E},[le(B.$slots,"default",{},void 0,!0),h.value?(g(),y("p",{key:0,id:a.value,class:"m-form-item__error",role:"alert"},R(p.value),9,Yv)):e.hint?(g(),y("p",Xv,R(e.hint),1)):q("",!0)],544)],2))}}),eg=de(Zv,[["__scopeId","data-v-e7ce8d8c"]]),Ko=_e(qv,Me("Form")),mn=_e(eg,Me("FormItem")),tg=C({name:"MGrid",__name:"Grid",props:{columns:{default:void 0},minColumnWidth:{default:"220px"},gap:{default:4},rowGap:{default:void 0},dense:{type:Boolean,default:!1},as:{default:"div"}},setup(e){const t=e,n=w(()=>({"m-grid--dense":t.dense})),o=w(()=>({gridTemplateColumns:t.columns!==void 0?`repeat(${t.columns}, minmax(0, 1fr))`:`repeat(auto-fit, minmax(min(100%, ${t.minColumnWidth}), 1fr))`,gap:`var(--m-space-${t.gap})`,rowGap:`var(--m-space-${t.rowGap??t.gap})`}));return(s,a)=>(g(),ke(Zs(e.as),{class:oe(["m-grid",n.value]),style:xe(o.value)},{default:f(()=>[le(s.$slots,"default",{},void 0,!0)]),_:3},8,["class","style"]))}}),ng=de(tg,[["__scopeId","data-v-67ef1f89"]]),sa=_e(ng,Me("Grid")),Lt=_e(Te,Me("Icon"));function aa(e,t){const n=Ze(Dd,null);return{isDisabled:w(()=>!!e.disabled||!!n?.disabled.value),isError:w(()=>!!e.error||!!e.errorMessage||!!n?.error.value),describedBy:w(()=>e.errorMessage?t.value:n?.error.value?n.errorId.value:void 0)}}const og={key:0,class:"m-input__affix m-input__affix--prefix"},sg=["id","type","value","placeholder","disabled","readonly","maxlength","name","autocomplete","aria-label","aria-invalid","aria-describedby"],ag={key:1,class:"m-input__actions"},ig=["aria-label","aria-pressed"],lg=["id"],rg=C({name:"MInput",inheritAttrs:!1,__name:"Input",props:{modelValue:{default:""},type:{default:"text"},size:{default:"medium"},placeholder:{default:void 0},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},clearable:{type:Boolean,default:!1},error:{type:Boolean,default:!1},errorMessage:{default:void 0},prefixIcon:{default:void 0},suffixIcon:{default:void 0},maxlength:{default:void 0},name:{default:void 0},autocomplete:{default:void 0},id:{default:void 0},ariaLabel:{default:void 0}},emits:["update:modelValue","input","change","focus","blur","clear","search"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=Bt(),i=A(null),l=A(!1),c=ct("m-input"),u=w(()=>`${c}-error`),{isDisabled:p,isError:m,describedBy:h}=aa(o,u),b=w(()=>o.modelValue??""),x=w(()=>o.clearable&&b.value.length>0&&!p.value&&!o.readonly),V=w(()=>o.type==="password"&&!p.value),T=w(()=>o.type!=="password"?o.type:l.value?"text":"password"),z=w(()=>{if(o.prefixIcon)return o.prefixIcon;if(o.type==="search"&&!a.prefix)return"search"}),D=w(()=>x.value||V.value||!!o.suffixIcon||!!a.suffix),P=w(()=>[`m-input--${o.size}`,{"is-disabled":p.value,"is-readonly":o.readonly,"is-error":m.value}]);function L(B){const $=B.target;s("update:modelValue",$.value),s("input",$.value,B)}function K(B){const $=B.target;s("change",$.value,B)}function ce(B){B.key==="Enter"&&o.type==="search"&&s("search",b.value,B)}function Y(){i.value?.focus()}function X(B){if(p.value)return;const $=B.target;$ instanceof HTMLElement&&($===i.value||$.closest("button")||Y())}function G(){p.value||o.readonly||(s("update:modelValue",""),s("input",""),s("clear"),dt(()=>Y()))}function E(){const B=i.value,$=B?.selectionStart??null,O=B?.selectionEnd??null;l.value=!l.value,dt(()=>{B?.focus(),$!==null&&O!==null&&B?.setSelectionRange($,O)})}return t({focus:Y,blur:()=>i.value?.blur(),select:()=>i.value?.select()}),(B,$)=>(g(),y("div",{class:oe(["m-input",P.value])},[v("div",{class:"m-input__field",onClick:X},[B.$slots.prefix||z.value?(g(),y("span",og,[le(B.$slots,"prefix",{},()=>[z.value?(g(),ke(Te,{key:0,name:z.value},null,8,["name"])):q("",!0)],!0)])):q("",!0),v("input",yi({id:e.id??r(c),ref_key:"inputRef",ref:i,class:"m-input__control",type:T.value,value:b.value,placeholder:e.placeholder,disabled:r(p),readonly:e.readonly,maxlength:e.maxlength,name:e.name,autocomplete:e.autocomplete,"aria-label":e.ariaLabel,"aria-invalid":r(m)||void 0,"aria-describedby":r(h)},B.$attrs,{onInput:L,onChange:K,onKeydown:ce,onFocus:$[0]||($[0]=O=>s("focus",O)),onBlur:$[1]||($[1]=O=>s("blur",O))}),null,16,sg),D.value?(g(),y("span",ag,[x.value?(g(),y("button",{key:0,type:"button",class:"m-input__action","aria-label":"清空输入",onMousedown:$[2]||($[2]=vn(()=>{},["prevent"])),onClick:G},[d(Te,{name:"close"})],32)):q("",!0),V.value?(g(),y("button",{key:1,type:"button",class:"m-input__action","aria-label":l.value?"隐藏密码":"显示密码","aria-pressed":l.value,onMousedown:$[3]||($[3]=vn(()=>{},["prevent"])),onClick:E},[d(Te,{name:l.value?"eye-off":"eye"},null,8,["name"])],40,ig)):q("",!0),le(B.$slots,"suffix",{},()=>[e.suffixIcon?(g(),ke(Te,{key:0,name:e.suffixIcon,class:"m-input__suffix-icon"},null,8,["name"])):q("",!0)],!0)])):q("",!0)]),e.errorMessage?(g(),y("p",{key:0,id:u.value,class:"m-input__error"},R(e.errorMessage),9,lg)):q("",!0)],2))}}),dg=de(rg,[["__scopeId","data-v-6ce2d465"]]),He=_e(dg,Me("Input")),cg=["aria-busy"],ug=C({name:"MSkeleton",__name:"Skeleton",props:{loading:{type:Boolean,default:!0},variant:{default:"text"},rows:{default:3},width:{default:void 0},height:{default:void 0},animated:{type:Boolean,default:!0}},setup(e){const t=e,n=w(()=>Number.isFinite(t.rows)?Math.max(0,Math.floor(t.rows)):0),o=w(()=>t.variant==="text"?n.value:1),s=w(()=>[`m-skeleton--${t.variant}`,{"m-skeleton--animated":t.loading&&t.animated}]);function a(l){if(!(l===void 0||l===""))return typeof l=="number"?`${l}px`:l}const i=w(()=>{const l={},c=a(t.width),u=a(t.height);return c&&(l.width=c),u&&(l.height=u),Object.keys(l).length>0?l:void 0});return(l,c)=>(g(),y("div",{class:oe(["m-skeleton",s.value]),"aria-busy":e.loading?"true":void 0},[e.loading?(g(),y(re,{key:0},[c[0]||(c[0]=v("span",{class:"m-sr-only"},"加载中",-1)),(g(!0),y(re,null,Ce(o.value,u=>(g(),y("div",{key:u,class:oe(["m-skeleton__item",`m-skeleton__item--${e.variant}`]),style:xe(i.value),"aria-hidden":"true"},null,6))),128))],64)):le(l.$slots,"default",{},void 0,!0,1)],10,cg))}}),Ed=de(ug,[["__scopeId","data-v-8d9e305e"]]),pg=["aria-busy"],mg={key:0,class:"m-list__header"},fg={key:1,class:"m-list__items"},vg={key:2,class:"m-list__loading"},gg={key:3,class:"m-list__empty",role:"status"},hg={key:4,class:"m-list__footer"},yg=C({name:"MList",__name:"List",props:{bordered:{type:Boolean,default:!1},split:{type:Boolean,default:!0},loading:{type:Boolean,default:!1},emptyText:{default:"暂无数据"},size:{default:"medium"}},setup(e){const t=e,n=Bt(),o={small:{paddingY:"var(--m-space-2)",paddingX:"var(--m-space-3)",titleSize:"var(--m-font-size-sm)",descriptionSize:"var(--m-font-size-xs)"},medium:{paddingY:"var(--m-space-3)",paddingX:"var(--m-space-4)",titleSize:"var(--m-font-size-md)",descriptionSize:"var(--m-font-size-sm)"},large:{paddingY:"var(--m-space-4)",paddingX:"var(--m-space-5)",titleSize:"var(--m-font-size-lg)",descriptionSize:"var(--m-font-size-md)"}};function s(u){return u==null||u===!1||u===!0?!1:Array.isArray(u)?u.some(s):typeof u=="string"?u.trim().length>0:typeof u=="number"?!0:!Sn(u)||u.type===nt?!1:u.type===ns?typeof u.children=="string"?u.children.trim().length>0:!!u.children:u.type===re?s(u.children):!0}const a=w(()=>s(n.default?.())),i=w(()=>!t.loading&&a.value),l=w(()=>({[`m-list--${t.size}`]:!0,"m-list--bordered":t.bordered,"m-list--split":t.split})),c=w(()=>{const u=o[t.size];return{"--m-list-padding-y":u.paddingY,"--m-list-padding-x":u.paddingX,"--m-list-title-size":u.titleSize,"--m-list-description-size":u.descriptionSize,"--m-list-split":t.split?"1px":"0px","--m-list-bordered":t.bordered?"1px":"0px"}});return(u,p)=>(g(),y("div",{class:oe(["m-list",l.value]),style:xe(c.value),"aria-busy":e.loading?"true":void 0},[r(n).header?(g(),y("div",mg,[le(u.$slots,"header",{},void 0,!0)])):q("",!0),i.value?(g(),y("ul",fg,[le(u.$slots,"default",{},void 0,!0)])):q("",!0),e.loading?(g(),y("div",vg,[le(u.$slots,"loading",{},()=>[d(Ed,{rows:3})],!0),p[0]||(p[0]=v("span",{class:"m-sr-only"},"加载中",-1))])):a.value?q("",!0):(g(),y("div",gg,[le(u.$slots,"empty",{},()=>[d(wi,{compact:"",title:e.emptyText},null,8,["title"])],!0)])),r(n).footer?(g(),y("div",hg,[le(u.$slots,"footer",{},void 0,!0)])):q("",!0)],14,pg))}}),bg=de(yg,[["__scopeId","data-v-05419ed6"]]),Mg={class:"m-list__item"},_g={class:"m-list__item-main"},wg={key:0,class:"m-list__item-title"},kg={key:1,class:"m-list__item-description"},xg={key:2,class:"m-list__item-content"},Cg={key:0,class:"m-list__item-extra"},Bg=C({name:"MListItem",__name:"ListItem",props:{title:{default:void 0},description:{default:void 0}},setup(e){const t=Bt();return(n,o)=>(g(),y("li",Mg,[v("div",_g,[e.title||r(t).title?(g(),y("div",wg,[le(n.$slots,"title",{},()=>[M(R(e.title),1)],!0)])):q("",!0),e.description||r(t).description?(g(),y("div",kg,[le(n.$slots,"description",{},()=>[M(R(e.description),1)],!0)])):q("",!0),r(t).default?(g(),y("div",xg,[le(n.$slots,"default",{},void 0,!0)])):q("",!0)]),r(t).extra?(g(),y("div",Cg,[le(n.$slots,"extra",{},void 0,!0)])):q("",!0)]))}}),$g=de(Bg,[["__scopeId","data-v-203f2a9b"]]),ls=_e(bg,Me("List")),rs=_e($g,Me("ListItem"));function Qa(e){return typeof e=="string"?e:qs(e)}let xl=0;function Ya(e){return typeof e=="string"?e:(xl+=1,`rich:${xl}`)}const Xa=C({name:"MNoticeContent",props:{content:{type:[String,Object,Function],required:!0}},setup(e){return()=>{const t=e.content;return typeof t=="string"||Sn(t)?t:et(t)}}});function io(e,t){return e===void 0?t:Number.isFinite(e)?Math.max(0,Math.floor(e)):Number.POSITIVE_INFINITY}function Pd(e={}){const t=A([]),n=A(io(e.maxVisible,Number.POSITIVE_INFINITY)),o=new Map,s=new Map,a=e.getKey,i=e.onClose;let l=io(e.maxQueue,Number.POSITIVE_INFINITY),c=io(e.dedupeWindow,0),u=0;const p=w(()=>{const E=n.value,B=[];let $=0;for(const O of t.value){if(O.persistent){B.push(O);continue}$<E&&(B.push(O),$+=1)}return B}),m=w(()=>new Set(p.value.map(E=>E.id))),h=w(()=>{const E=m.value;return t.value.filter(B=>!E.has(B.id))});function b(E){const B=o.get(E);B!==void 0&&(clearTimeout(B),o.delete(E))}function x(E){for(const[B,$]of s)$.id===E&&s.delete(B)}function V(){const E=p.value,B=new Set(E.map($=>$.id));for(const[$,O]of o)B.has($)||(clearTimeout(O),o.delete($));for(const $ of E)$.persistent||$.duration<=0||o.has($.id)||o.set($.id,setTimeout(()=>z($.id),$.duration))}function T(E){b(E),V()}function z(E){const B=t.value.findIndex(O=>O.id===E);if(B===-1){b(E);return}b(E),x(E);const[$]=t.value.splice(B,1);V(),$&&i?.($)}function D(){for(;t.value.length>=l;){const E=m.value,B=t.value.find(O=>!O.persistent&&!E.has(O.id));if(B){z(B.id);continue}const $=t.value.find(O=>!O.persistent);if($){z($.id);continue}return!1}return!0}function P(E){if(E.persistent||E.priority!=="high"){t.value.push(E);return}const B=t.value.findIndex($=>!$.persistent&&$.priority!=="high");B===-1?t.value.push(E):t.value.splice(B,0,E)}function L(E){const B=Date.now(),$=a?.(E);if($&&c>0){const Z=s.get($);if(Z){const ye=t.value.find(N=>N.id===Z.id);if(ye&&B-Z.at<c)return Z.at=B,T(ye.id),ye.id;s.delete($)}}if(!D())return 0;const O=u+1;return u=O,P({...E,id:O,priority:E.priority??"normal"}),V(),$&&s.set($,{id:O,at:B}),O}function K(E){for(const B of[...t.value])!!B.persistent===E&&z(B.id)}function ce(){K(!1)}function Y(){K(!0)}function X(){for(const E of[...t.value])z(E.id)}function G(E){for(n.value=io(E.maxVisible,n.value),l=io(E.maxQueue,l),c=io(E.dedupeWindow,c);t.value.length>l;){const B=m.value,$=t.value.find(Z=>!Z.persistent&&!B.has(Z.id));if($){z($.id);continue}const O=t.value.find(Z=>!Z.persistent);if(O){z(O.id);continue}break}V()}return{items:t,visibleItems:p,queuedItems:h,push:L,remove:z,clear:ce,clearPersistent:Y,clearAll:X,configure:G}}const Ps=new Map,On=Pd({maxVisible:5,maxQueue:20,dedupeWindow:500,getKey:e=>`${e.type}\0${Ya(e.message)}`,onClose:e=>{const t=Ps.get(e.id);Ps.delete(e.id),t?.()}});let Rd=3e3;const Od=w(()=>On.visibleItems.value),Vg=w(()=>On.queuedItems.value);function ki(e){const t=typeof e=="string"?{message:e}:e,n=t.persistent??!1,o=On.push({type:t.type??"info",message:Qa(t.message),duration:n?0:t.duration??Rd,persistent:n,showIcon:t.showIcon??!0,priority:t.priority??"normal"});return o===0?0:(t.onClose&&!Ps.has(o)&&Ps.set(o,t.onClose),o)}function Rs(e){On.remove(e)}function Ld(){On.clear()}function Fd(){On.clearPersistent()}function Nd(){On.clearAll()}function Jd(e){On.configure({maxVisible:e.maxCount,maxQueue:e.maxQueue}),e.duration!==void 0&&(Rd=Math.max(0,Math.floor(e.duration)))}function Tg(){return()=>{}}const Ig={class:"m-message",role:"region","aria-label":"消息"},Sg=["role"],zg={class:"m-message__text"},Ag=C({name:"MMessage",__name:"Message",setup(e){const t={success:"success",info:"info",warning:"warning",error:"error"};let n=null;return bn(()=>{n=Tg()}),yt(()=>{n?.()}),(o,s)=>(g(),ke(hn,{to:"body"},[v("div",Ig,[d(hd,{name:"m-message-item",tag:"div",class:"m-message__list"},{default:f(()=>[(g(!0),y(re,null,Ce(r(Od),a=>(g(),y("div",{key:a.id,class:oe(["m-message__item",[`m-message__item--${a.type}`,{"m-message__item--no-icon":!a.showIcon}]]),role:a.type==="error"?"alert":"status"},[a.showIcon?(g(),ke(Te,{key:0,name:t[a.type],class:"m-message__icon"},null,8,["name"])):q("",!0),v("div",zg,[d(r(Xa),{content:a.message},null,8,["content"])])],10,Sg))),128))]),_:1})])]))}}),Dg=de(Ag,[["__scopeId","data-v-fdec718c"]]);function ia(e){return(t,n={})=>ki({...n,message:t,type:e})}const Gd=ia("success"),Ud=ia("info"),Hd=ia("warning"),jd=ia("error"),Ke={show:ki,success:Gd,info:Ud,warning:Hd,error:jd,close:Rs,destroy:Rs,clear:Ld,clearPersistent:Fd,clearAll:Nd,configure:Jd};function Wd(){return{messages:Od,queuedMessages:Vg,show:ki,success:Gd,info:Ud,warning:Hd,error:jd,close:Rs,destroy:Rs,clear:Ld,clearPersistent:Fd,clearAll:Nd,configure:Jd}}const qd=_e(Dg,Me("Message")),Eg=["id","aria-labelledby","aria-label"],Pg=["id"],Rg={class:"m-modal__body"},Og=C({name:"MModal",__name:"Modal",props:{modelValue:{type:Boolean,default:!1},title:{default:void 0},size:{default:"medium"},closable:{type:Boolean,default:!0},maskClosable:{type:Boolean,default:!0},lockScroll:{type:Boolean,default:!0},hideMode:{default:"unmount"},showHeader:{type:Boolean,default:!0},showFooter:{type:Boolean,default:!0},showClose:{type:Boolean,default:!0},showHeaderDivider:{type:Boolean,default:!0},showFooterDivider:{type:Boolean,default:!0},showOverlay:{type:Boolean,default:!0},overlayColor:{default:void 0},overlayOpacity:{default:1},ariaLabel:{default:void 0},id:{default:void 0}},emits:["update:modelValue","close","opened","closed"],setup(e,{emit:t}){const n=e,o=t,s=Bt(),a=A(null),i=ct("m-modal-title"),l=w(()=>n.hideMode==="display"||n.modelValue),c=w(()=>n.closable&&n.showClose),u=w(()=>n.showHeader&&!!(n.title||s.header||c.value)),p=w(()=>n.showFooter&&!!s.footer),m=w(()=>u.value&&!!n.title&&!s.header),h=w(()=>({backgroundColor:n.overlayColor,opacity:n.overlayOpacity})),{zIndex:b}=oo({open:()=>n.modelValue,panel:a,closeOnEscape:()=>n.closable,closeOnOutside:()=>n.maskClosable&&n.showOverlay,lockScroll:()=>n.lockScroll,trapFocus:!0,restoreFocus:!0,onDismiss:V=>x(V==="escape"?"escape":"mask")});function x(V,T){o("update:modelValue",!1),o("close",V,T)}return(V,T)=>(g(),ke(hn,{to:"body"},[d(no,{name:"m-modal",onAfterEnter:T[1]||(T[1]=z=>o("opened")),onAfterLeave:T[2]||(T[2]=z=>o("closed"))},{default:f(()=>[l.value?Pn((g(),y("div",{key:0,class:"m-modal",style:xe({zIndex:r(b)})},[e.showOverlay?(g(),y("div",{key:0,class:"m-modal__mask",style:xe(h.value),"aria-hidden":"true"},null,4)):q("",!0),v("div",{id:e.id,ref_key:"panelRef",ref:a,class:oe(["m-modal__panel",`m-modal__panel--${e.size}`]),role:"dialog","aria-modal":"true","aria-labelledby":m.value?r(i):void 0,"aria-label":m.value?void 0:e.ariaLabel??e.title,tabindex:"-1"},[u.value?(g(),y("header",{key:0,class:oe(["m-modal__header",{"m-modal__header--no-divider":!e.showHeaderDivider}])},[le(V.$slots,"header",{},()=>[v("h2",{id:r(i),class:"m-modal__title"},R(e.title),9,Pg)],!0),c.value?(g(),y("button",{key:0,type:"button",class:"m-modal__close","aria-label":"关闭对话框",onClick:T[0]||(T[0]=z=>x("close-button",z))},[d(Te,{name:"close",size:18})])):q("",!0)],2)):q("",!0),v("div",Rg,[le(V.$slots,"default",{},void 0,!0)]),p.value?(g(),y("footer",{key:1,class:oe(["m-modal__footer",{"m-modal__footer--no-divider":!e.showFooterDivider}])},[le(V.$slots,"footer",{},void 0,!0)],2)):q("",!0)],10,Eg)],4)),[[Rn,e.hideMode==="display"?e.modelValue:!0]]):q("",!0)]),_:3})]))}}),Lg=de(Og,[["__scopeId","data-v-761b08aa"]]),gn=_e(Lg,Me("Modal")),Fg={class:"m-number-input__field"},Ng=["id","value","placeholder","disabled","readonly","name","aria-label","aria-valuenow","aria-valuemin","aria-valuemax","aria-invalid","aria-describedby"],Jg={key:0,class:"m-number-input__controls"},Gg=["disabled"],Ug=["disabled"],Hg=["id"],jg=C({name:"MNumberInput",__name:"NumberInput",props:{modelValue:{default:null},min:{default:void 0},max:{default:void 0},step:{default:1},precision:{default:void 0},size:{default:"medium"},placeholder:{default:void 0},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},controls:{type:Boolean,default:!0},error:{type:Boolean,default:!1},errorMessage:{default:void 0},name:{default:void 0},id:{default:void 0},ariaLabel:{default:void 0}},emits:["update:modelValue","change","focus","blur"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=A(null),i=ct("m-number-input"),l=w(()=>`${i}-error`),c=A(!1),u=A(""),{isDisabled:p,isError:m,describedBy:h}=aa(o,l);function b(O){if(!Number.isFinite(O))return 0;const Z=String(O);if(Z.includes("e-"))return Number(Z.split("e-")[1]??0);const ye=Z.indexOf(".");return ye===-1?0:Z.length-ye-1}const x=w(()=>{const O=o.precision;return O!==void 0?Math.min(20,Math.max(0,Math.trunc(O))):Math.min(20,b(o.step))});function V(O){const Z=x.value;return Z<=0?Math.round(O):Number(O.toFixed(Z))}function T(O){let Z=O;return o.min!==void 0&&Z<o.min&&(Z=o.min),o.max!==void 0&&Z>o.max&&(Z=o.max),Z}function z(O){return V(T(O))}function D(O){return O==null||Number.isNaN(O)?"":x.value>0?O.toFixed(x.value):String(O)}const P=w(()=>c.value?u.value:D(o.modelValue)),L=w(()=>p.value||o.readonly?!1:o.modelValue===null||o.max===void 0||o.modelValue<o.max),K=w(()=>p.value||o.readonly?!1:o.modelValue===null||o.min===void 0||o.modelValue>o.min),ce=w(()=>[`m-number-input--${o.size}`,{"is-disabled":p.value,"is-readonly":o.readonly,"is-error":m.value}]);function Y(O){const Z=O.trim();if(Z===""||Z==="-"||Z==="."||Z==="-.")return null;const ye=Number(Z);return Number.isFinite(ye)?ye:null}function X(O){if(p.value||o.readonly)return;const Z=O.target;u.value=Z.value;const ye=Y(Z.value);if(ye===null){Z.value.trim()===""&&s("update:modelValue",null);return}s("update:modelValue",ye)}function G(O){c.value=!0,u.value=D(o.modelValue),s("focus",O)}function E(O){c.value=!1;const Z=Y(u.value),ye=Z===null?null:z(Z);ye!==o.modelValue&&s("update:modelValue",ye),s("change",ye,O)}function B(O){if(p.value||o.readonly)return;const Z=O===1?o.min??0:o.max??0,ye=o.modelValue??Z,N=z(ye+O*o.step);N!==o.modelValue&&(s("update:modelValue",N),c.value&&(u.value=D(N)))}function $(O){O.key==="ArrowUp"?(O.preventDefault(),B(1)):O.key==="ArrowDown"&&(O.preventDefault(),B(-1))}return t({focus:()=>a.value?.focus(),blur:()=>a.value?.blur(),select:()=>a.value?.select()}),(O,Z)=>(g(),y("div",{class:oe(["m-number-input",ce.value])},[v("div",Fg,[v("input",{id:e.id??r(i),ref_key:"inputRef",ref:a,class:"m-number-input__control",type:"text",inputmode:"decimal",autocomplete:"off",role:"spinbutton",value:P.value,placeholder:e.placeholder,disabled:r(p),readonly:e.readonly,name:e.name,"aria-label":e.ariaLabel,"aria-valuenow":e.modelValue??void 0,"aria-valuemin":e.min,"aria-valuemax":e.max,"aria-invalid":r(m)||void 0,"aria-describedby":r(h),onInput:X,onKeydown:$,onFocus:G,onBlur:E},null,40,Ng),e.controls?(g(),y("span",Jg,[v("button",{type:"button",class:"m-number-input__button","aria-label":"增加",disabled:!L.value,onMousedown:Z[0]||(Z[0]=vn(()=>{},["prevent"])),onClick:Z[1]||(Z[1]=ye=>B(1))},[d(Te,{name:"chevron-up",size:12})],40,Gg),v("button",{type:"button",class:"m-number-input__button","aria-label":"减少",disabled:!K.value,onMousedown:Z[2]||(Z[2]=vn(()=>{},["prevent"])),onClick:Z[3]||(Z[3]=ye=>B(-1))},[d(Te,{name:"chevron-down",size:12})],40,Ug)])):q("",!0)]),e.errorMessage?(g(),y("p",{key:0,id:l.value,class:"m-number-input__error"},R(e.errorMessage),9,Hg)):q("",!0)],2))}}),Wg=de(jg,[["__scopeId","data-v-80e6b5a9"]]),Yn=_e(Wg,Me("NumberInput")),qg=["aria-label"],Kg={key:0,class:"m-pagination__total"},Qg=["disabled"],Yg={key:0,class:"m-pagination__ellipsis","aria-hidden":"true"},Xg=["aria-label","aria-current","disabled","onClick"],Zg=["disabled"],eh=C({name:"MPagination",__name:"Pagination",props:{total:{},pageSize:{default:10},modelValue:{default:1},siblingCount:{default:1},showTotal:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},ariaLabel:{default:"分页"}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=w(()=>{const m=Math.floor(n.pageSize);return Number.isFinite(m)&&m>0?m:1}),a=w(()=>{const m=Math.floor(n.total);return Number.isFinite(m)&&m>0?m:0}),i=w(()=>Math.max(1,Math.ceil(a.value/s.value))),l=w(()=>{const m=Math.floor(n.modelValue),h=Number.isFinite(m)?m:1;return Math.min(Math.max(h,1),i.value)}),c=w(()=>{if(a.value===0)return[0,0];const m=(l.value-1)*s.value+1;return[m,Math.min(a.value,m+s.value-1)]}),u=w(()=>{const m=i.value,h=l.value,b=Math.max(0,Math.floor(n.siblingCount)||0),x=Math.max(2,h-b),V=Math.min(m-1,h+b),T=[1];x>2&&T.push("ellipsis");for(let z=x;z<=V;z+=1)T.push(z);return V<m-1&&T.push("ellipsis"),m>1&&T.push(m),T});function p(m){n.disabled||m===l.value||m<1||m>i.value||(o("update:modelValue",m),o("change",m))}return(m,h)=>(g(),y("nav",{class:oe(["m-pagination",{"is-disabled":e.disabled}]),"aria-label":e.ariaLabel},[e.showTotal?(g(),y("span",Kg,[le(m.$slots,"total",{total:a.value,pageCount:i.value,range:c.value},()=>[M(" 共 "+R(a.value)+" 条 ",1)],!0)])):q("",!0),v("button",{type:"button",class:"m-pagination__item m-pagination__item--prev","aria-label":"上一页",disabled:e.disabled||l.value<=1,onClick:h[0]||(h[0]=b=>p(l.value-1))},[d(Te,{name:"chevron-left",class:"m-pagination__icon"})],8,Qg),(g(!0),y(re,null,Ce(u.value,(b,x)=>(g(),y(re,{key:`${b}-${x}`},[b==="ellipsis"?(g(),y("span",Yg,"…")):(g(),y("button",{key:1,type:"button",class:oe(["m-pagination__item m-pagination__item--page",{"is-active":b===l.value}]),"aria-label":`第 ${b} 页`,"aria-current":b===l.value?"page":void 0,disabled:e.disabled,onClick:V=>p(b)},R(b),11,Xg))],64))),128)),v("button",{type:"button",class:"m-pagination__item m-pagination__item--next","aria-label":"下一页",disabled:e.disabled||l.value>=i.value,onClick:h[1]||(h[1]=b=>p(l.value+1))},[d(Te,{name:"chevron-right",class:"m-pagination__icon"})],8,Zg)],10,qg))}}),th=de(eh,[["__scopeId","data-v-dd4c2b96"]]),ds=_e(th,Me("Pagination")),nh={class:"m-popover"},oh=["aria-expanded","aria-controls"],sh=["id","aria-label","aria-labelledby"],ah={key:0,class:"m-popover__arrow","aria-hidden":"true"},ih={key:1,class:"m-popover__header"},lh=["id"],rh={class:"m-popover__body"},dh={key:2,class:"m-popover__footer"},ch=C({name:"MPopover",__name:"Popover",props:{modelValue:{type:Boolean,default:void 0},trigger:{default:"click"},placement:{default:"bottom"},title:{default:void 0},width:{default:280},offset:{default:8},hideMode:{default:"unmount"},disabled:{type:Boolean,default:!1},closeOnOutside:{type:Boolean,default:!0},showArrow:{type:Boolean,default:!0},ariaLabel:{default:void 0}},emits:["update:modelValue","open","close"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=A(null),i=A(null),l=A(!1),c=ct("m-popover"),u=w(()=>`${c}-title`),p=w(()=>`${c}-panel`),m=w(()=>o.trigger??"click"),h=w(()=>o.modelValue??l.value),b=w(()=>o.hideMode==="display"||h.value),x=w(()=>({width:typeof o.width=="number"?`${o.width}px`:o.width})),{style:V,actualPlacement:T}=is({trigger:a,panel:i,open:()=>h.value,placement:()=>o.placement,offset:o.offset,onReferenceHidden:()=>ce()});let z=null;const{zIndex:D}=oo({open:()=>h.value,panel:i,ignore:()=>[a.value],closeOnEscape:!0,closeOnOutside:()=>m.value==="click"&&o.closeOnOutside,restoreFocus:!0,onDismiss:()=>ce()});function P(){z!==null&&(clearTimeout(z),z=null)}function L(B,$=!1){o.disabled&&B||(B&&P(),B!==h.value&&(o.modelValue===void 0&&(l.value=B),s("update:modelValue",B),B&&$&&dt(()=>i.value?.focus({preventScroll:!0}))))}function K(){L(!0)}function ce(){L(!1)}function Y(B=!1){L(!h.value,B)}function X(B){m.value==="click"&&Y(B.detail===0)}function G(){m.value==="hover"&&(P(),L(!0))}function E(){m.value==="hover"&&(P(),z=setTimeout(()=>{z=null,ce()},120))}return Se(h,B=>{P(),s(B?"open":"close")},{flush:"post"}),Se(()=>o.modelValue,B=>{P(),B!==void 0&&(l.value=B)},{immediate:!0}),Se(()=>o.disabled,B=>{B&&ce()}),Se(m,()=>ce()),yt(P),t({open:K,close:ce,toggle:Y}),(B,$)=>(g(),y("span",nh,[v("span",{ref_key:"triggerRef",ref:a,class:"m-popover__trigger","aria-expanded":h.value,"aria-controls":p.value,"aria-haspopup":"dialog",onClick:X,onMouseenter:G,onMouseleave:E},[le(B.$slots,"trigger",{},void 0,!0)],40,oh),(g(),ke(hn,{to:"body"},[d(no,{name:"m-popover"},{default:f(()=>[b.value?Pn((g(),y("div",{key:0,id:p.value,ref_key:"panelRef",ref:i,class:oe(["m-popover__panel",`m-popover__panel--${r(T)}`]),style:xe({...r(V),...x.value,zIndex:r(D)}),role:"dialog","aria-label":e.title?void 0:e.ariaLabel,"aria-labelledby":e.title?u.value:void 0,tabindex:"-1",onMouseenter:G,onMouseleave:E},[e.showArrow?(g(),y("span",ah)):q("",!0),e.title||B.$slots.title?(g(),y("header",ih,[v("h3",{id:u.value,class:"m-popover__title"},[le(B.$slots,"title",{},()=>[M(R(e.title),1)],!0)],8,lh)])):q("",!0),v("div",rh,[le(B.$slots,"default",{},void 0,!0)]),B.$slots.footer?(g(),y("footer",dh,[le(B.$slots,"footer",{},void 0,!0)])):q("",!0)],46,sh)),[[Rn,e.hideMode==="display"?h.value:!0]]):q("",!0)]),_:3})]))]))}}),uh=de(ch,[["__scopeId","data-v-161dd02e"]]),vo=_e(uh,Me("Popover")),ph=["aria-valuenow","aria-valuetext","aria-label"],mh={key:0,class:"m-progress__info"},fh=C({name:"MProgress",__name:"Progress",props:{percent:{},status:{default:"normal"},size:{default:"medium"},showInfo:{type:Boolean,default:!0},label:{default:"进度"},format:{type:Function,default:void 0},trackColor:{default:void 0},barColor:{default:void 0},gradient:{default:void 0},trail:{type:Boolean,default:!1},trailDelay:{default:500},trailColor:{default:void 0},contentAlign:{default:"center"},contentColor:{default:void 0}},setup(e){const t=e,n=Bt(),o=w(()=>Number.isFinite(t.percent)?Math.min(100,Math.max(0,t.percent)):0),s=w(()=>t.format?t.format(o.value):`${o.value}%`),{trailPercent:a}=$d({percent:()=>o.value,enabled:()=>t.trail,delay:()=>t.trailDelay}),i=w(()=>[`m-progress--${t.status}`,`m-progress--${t.size}`,{"m-progress--with-content":!!n.content,"m-progress--custom-trail":t.trail&&!!t.trailColor}]),l=w(()=>t.gradient),c=w(()=>{const V=l.value;return V?`linear-gradient(90deg, ${V.from}, ${V.to})`:t.barColor}),u=w(()=>{const V=l.value;if(V)return V.from;if(t.barColor&&!t.barColor.includes("gradient("))return t.barColor}),p=w(()=>({backgroundColor:t.trackColor})),m=w(()=>({width:`${o.value}%`,background:c.value})),h=w(()=>({width:`${a.value}%`,backgroundColor:t.trailColor??u.value})),b=w(()=>({color:t.contentColor})),x=w(()=>`m-progress__content--${t.contentAlign}`);return(V,T)=>(g(),y("div",{class:oe(["m-progress",i.value]),role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":o.value,"aria-valuetext":s.value,"aria-label":e.label},[v("div",{class:"m-progress__track",style:xe(p.value)},[e.trail?(g(),y("div",{key:0,class:"m-progress__trail",style:xe(h.value),"aria-hidden":"true"},null,4)):q("",!0),v("div",{class:"m-progress__bar",style:xe(m.value)},null,4),V.$slots.content?(g(),y("div",{key:1,class:oe(["m-progress__content",x.value]),style:xe(b.value)},[le(V.$slots,"content",{percent:o.value},void 0,!0)],6)):q("",!0)],4),e.showInfo?(g(),y("div",mh,[le(V.$slots,"info",{percent:o.value},()=>[M(R(s.value),1)],!0)])):q("",!0)],10,ph))}}),vh=de(fh,[["__scopeId","data-v-3312c29f"]]),bt=_e(vh,Me("Progress")),Kd=Symbol("m-radio-group"),gh={class:"m-radio__control"},hh=["id","name","value","checked","disabled"],yh={key:0,class:"m-radio__label"},bh=C({name:"MRadio",__name:"Radio",props:{modelValue:{default:null},value:{default:void 0},label:{default:void 0},disabled:{type:Boolean,default:!1},size:{default:"medium"},name:{default:void 0},id:{default:void 0}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=Ze(Kd,null),a=ct("m-radio"),i=w(()=>n.disabled||!!s?.disabled.value),l=w(()=>s?.size.value??n.size),c=w(()=>n.name??s?.name.value),u=w(()=>n.value===void 0?!1:s?s.modelValue.value===n.value:n.modelValue===n.value),p=w(()=>[`m-radio--${l.value}`,{"is-checked":u.value,"is-disabled":i.value}]);function m(h){!h.target.checked||i.value||n.value===void 0||(s?s.select(n.value):o("update:modelValue",n.value),o("change",n.value,h))}return(h,b)=>(g(),y("label",{class:oe(["m-radio",p.value])},[v("span",gh,[v("input",{id:e.id??r(a),class:"m-radio__native",type:"radio",name:c.value,value:e.value,checked:u.value,disabled:i.value,onChange:m},null,40,hh),b[0]||(b[0]=v("span",{class:"m-radio__box","aria-hidden":"true"},[v("span",{class:"m-radio__dot"})],-1))]),e.label||h.$slots.default?(g(),y("span",yh,[le(h.$slots,"default",{},()=>[M(R(e.label),1)],!0)])):q("",!0)],2))}}),Qd=de(bh,[["__scopeId","data-v-3271672b"]]),Mh=["aria-label"],_h=C({name:"MRadioGroup",__name:"RadioGroup",props:{modelValue:{default:null},options:{default:()=>[]},disabled:{type:Boolean,default:!1},size:{default:"medium"},name:{default:void 0},direction:{default:"vertical"},ariaLabel:{default:void 0}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=ct("m-radio-group"),a=w(()=>n.modelValue??null);function i(l){n.disabled||(o("update:modelValue",l),o("change",l))}return Rt(Kd,{modelValue:a,disabled:w(()=>n.disabled),size:w(()=>n.size),name:w(()=>n.name??s),select:i}),(l,c)=>(g(),y("div",{class:oe(["m-radio-group",`m-radio-group--${e.direction}`]),role:"radiogroup","aria-label":e.ariaLabel},[le(l.$slots,"default",{},()=>[(g(!0),y(re,null,Ce(e.options,u=>(g(),ke(Qd,{key:u.value,value:u.value,label:u.label,disabled:u.disabled},null,8,["value","label","disabled"]))),128))],!0)],10,Mh))}}),wh=de(_h,[["__scopeId","data-v-da8aa3c7"]]),pn=_e(Qd,Me("Radio")),Qo=_e(wh,Me("RadioGroup")),kh=["aria-label"],xh=["aria-checked","aria-disabled","name","tabindex","disabled","onClick","onKeydown"],Ch={class:"m-segmented-control__label"},Bh=C({name:"MSegmentedControl",__name:"SegmentedControl",props:{modelValue:{default:null},options:{default:()=>[]},size:{default:"medium"},disabled:{type:Boolean,default:!1},ariaLabel:{default:void 0},name:{default:void 0}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=A([]),a=w(()=>n.options.findIndex(x=>x.value===n.modelValue&&!x.disabled&&!n.disabled)),i=w(()=>n.options.findIndex(x=>!x.disabled&&!n.disabled)),l=w(()=>a.value===-1?i.value:a.value),c=w(()=>[`m-segmented-control--${n.size}`,{"is-disabled":n.disabled}]);function u(x,V){x instanceof HTMLButtonElement&&(s.value[V]=x)}function p(x){return n.disabled||!!x.disabled}function m(x){p(x)||x.value!==n.modelValue&&(o("update:modelValue",x.value),o("change",x.value,x))}async function h(x){await dt(),s.value[x]?.focus()}function b(x,V){if(!["ArrowRight","ArrowDown","ArrowLeft","ArrowUp","Home","End"].includes(x.key))return;const z=n.options.map((P,L)=>({option:P,index:L})).filter(P=>!p(P.option));if(z.length===0)return;x.preventDefault();let D;if(x.key==="Home")D=z[0];else if(x.key==="End")D=z[z.length-1];else{const P=z.findIndex(Y=>Y.index===V),L=P===-1?0:P,ce=x.key==="ArrowRight"||x.key==="ArrowDown"?1:-1;D=z[(L+ce+z.length)%z.length]}D&&(m(D.option),h(D.index))}return(x,V)=>(g(),y("div",{class:oe(["m-segmented-control",c.value]),role:"radiogroup","aria-label":e.ariaLabel},[(g(!0),y(re,null,Ce(e.options,(T,z)=>(g(),y("button",{key:T.value,ref_for:!0,ref:D=>u(D,z),type:"button",class:oe(["m-segmented-control__option",{"is-selected":z===a.value,"is-disabled":p(T)}]),role:"radio","aria-checked":z===a.value,"aria-disabled":p(T)||void 0,name:e.name,tabindex:z===l.value?0:-1,disabled:p(T),onClick:D=>m(T),onKeydown:D=>b(D,z)},[T.icon?(g(),ke(Te,{key:0,name:T.icon,class:"m-segmented-control__icon"},null,8,["name"])):q("",!0),v("span",Ch,R(T.label),1)],42,xh))),128))],10,kh))}}),$h=de(Bh,[["__scopeId","data-v-c0577901"]]),Xn=_e($h,Me("SegmentedControl")),Vh={class:"m-select__trigger"},Th=["id","aria-expanded","aria-controls","aria-activedescendant","aria-label","aria-invalid","aria-describedby","disabled","name"],Ih=["id"],Sh=["id","aria-label"],zh={key:0,class:"m-select__empty"},Ah=["id","aria-selected","aria-disabled","onMousemove","onClick"],Dh={class:"m-select__option-label"},Eh=C({name:"MSelect",__name:"Select",props:{modelValue:{default:null},options:{default:()=>[]},placeholder:{default:"请选择"},size:{default:"medium"},disabled:{type:Boolean,default:!1},clearable:{type:Boolean,default:!1},error:{type:Boolean,default:!1},errorMessage:{default:void 0},emptyText:{default:"暂无选项"},hideMode:{default:"unmount"},ariaLabel:{default:void 0},id:{default:void 0},name:{default:void 0}},emits:["update:modelValue","change","clear","visible-change"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=ct("m-select"),i=A(null),l=A(null),c=A(null),u=A(!1),p=A(-1),m=w(()=>`${a}-panel`),h=w(()=>`${a}-error`),b=w(()=>o.options.find(pe=>pe.value===o.modelValue)??null),{isDisabled:x,isError:V,describedBy:T}=aa(o,h),z=w(()=>o.clearable&&o.modelValue!==null&&o.modelValue!==void 0&&!x.value),D=w(()=>[`m-select--${o.size}`,{"is-open":u.value,"is-disabled":x.value,"is-error":V.value}]),P=w(()=>o.hideMode==="display"||u.value),L=w(()=>u.value&&p.value>=0?Y(p.value):void 0),{style:K}=is({trigger:l,panel:c,open:()=>u.value,matchWidth:!0,placement:"bottom",onReferenceHidden:()=>O()}),{zIndex:ce}=oo({open:()=>u.value,panel:c,ignore:()=>[i.value],closeOnEscape:!0,closeOnOutside:!0,restoreFocus:!1,onDismiss:()=>O()});function Y(pe){return`${a}-option-${pe}`}function X(pe){const Oe=o.options[pe];!Oe||Oe.disabled||(p.value=pe)}function G(){return o.options.findIndex(pe=>!pe.disabled)}function E(){for(let pe=o.options.length-1;pe>=0;pe-=1)if(!o.options[pe]?.disabled)return pe;return-1}function B(){return o.options.findIndex(pe=>pe.value===o.modelValue&&!pe.disabled)}function $(pe=!1){if(x.value||u.value)return;u.value=!0;const Oe=B();p.value=Oe>=0?Oe:pe?E():G(),s("visible-change",!0)}function O(){u.value&&(u.value=!1,p.value=-1,s("visible-change",!1))}function Z(){u.value?O():$()}function ye(pe){const Oe=o.options.map((U,ue)=>({option:U,index:ue})).filter(U=>!U.option.disabled);if(Oe.length===0)return;const Ge=Oe.findIndex(U=>U.index===p.value),it=Oe[((Ge===-1?pe===1?-1:0:Ge)+pe+Oe.length)%Oe.length];p.value=it?.index??-1}function N(pe){pe.disabled||(s("update:modelValue",pe.value),s("change",pe.value,pe),O(),l.value?.focus({preventScroll:!0}))}function H(){const pe=o.options[p.value];pe&&N(pe)}function ee(){x.value||(s("update:modelValue",null),s("change",null,null),s("clear"),O(),l.value?.focus({preventScroll:!0}))}function se(pe){if(!x.value){if(!u.value){["ArrowDown","ArrowUp","Enter"," "].includes(pe.key)&&(pe.preventDefault(),$(pe.key==="ArrowUp"));return}switch(pe.key){case"ArrowDown":pe.preventDefault(),ye(1);break;case"ArrowUp":pe.preventDefault(),ye(-1);break;case"Home":{pe.preventDefault();const Oe=G();p.value=Oe;break}case"End":{pe.preventDefault(),p.value=E();break}case"Enter":case" ":pe.preventDefault(),H();break;case"Escape":pe.preventDefault(),O();break;case"Tab":O();break}}}function me(){l.value?.focus()}function Ae(){l.value?.blur()}return t({focus:me,blur:Ae,open:$,close:O}),(pe,Oe)=>(g(),y("div",{ref_key:"rootRef",ref:i,class:oe(["m-select",D.value])},[v("div",Vh,[v("button",{id:e.id??r(a),ref_key:"triggerRef",ref:l,type:"button",class:"m-select__control",role:"combobox","aria-haspopup":"listbox","aria-expanded":u.value,"aria-controls":m.value,"aria-activedescendant":L.value,"aria-label":e.ariaLabel,"aria-invalid":r(V)||void 0,"aria-describedby":r(T),disabled:r(x),name:e.name,onClick:Z,onKeydown:se},[v("span",{class:oe(["m-select__value",{"is-placeholder":!b.value}])},R(b.value?.label??e.placeholder),3),d(Te,{name:"chevron-down",class:oe(["m-select__arrow",{"is-open":u.value}])},null,8,["class"])],40,Th),z.value?(g(),y("button",{key:0,type:"button",class:"m-select__clear","aria-label":"清空选择",onMousedown:Oe[0]||(Oe[0]=vn(()=>{},["prevent"])),onClick:vn(ee,["stop"])},[d(Te,{name:"close"})],32)):q("",!0)]),e.errorMessage?(g(),y("p",{key:0,id:h.value,class:"m-select__error"},R(e.errorMessage),9,Ih)):q("",!0),(g(),ke(hn,{to:"body"},[d(no,{name:"m-select-panel"},{default:f(()=>[P.value?Pn((g(),y("div",{key:0,id:m.value,ref_key:"panelRef",ref:c,class:"m-select__panel",style:xe({...r(K),zIndex:r(ce)}),role:"listbox","aria-label":e.ariaLabel},[e.options.length===0?(g(),y("div",zh,R(e.emptyText),1)):(g(!0),y(re,{key:1},Ce(e.options,(Ge,ut)=>(g(),y("div",{id:Y(ut),key:Ge.value,class:oe(["m-select__option",{"is-active":ut===p.value,"is-selected":Ge.value===e.modelValue,"is-disabled":Ge.disabled}]),role:"option","aria-selected":Ge.value===e.modelValue,"aria-disabled":Ge.disabled||void 0,onMousemove:it=>X(ut),onClick:it=>N(Ge)},[v("span",Dh,R(Ge.label),1),Ge.value===e.modelValue?(g(),ke(Te,{key:0,name:"check",class:"m-select__check","aria-hidden":"true"})):q("",!0)],42,Ah))),128))],12,Sh)),[[Rn,e.hideMode==="display"?u.value:!0]]):q("",!0)]),_:1})]))],2))}}),Ph=de(Eh,[["__scopeId","data-v-7376e330"]]),Yt=_e(Ph,Me("Select")),uo=_e(Ed,Me("Skeleton")),Rh=C({name:"MStack",__name:"Stack",props:{direction:{default:"column"},gap:{default:3},align:{default:"stretch"},justify:{default:"start"},wrap:{type:Boolean,default:!1},inline:{type:Boolean,default:!1},as:{default:"div"}},setup(e){const t=e,n=w(()=>[`m-stack--${t.direction}`,`m-stack--align-${t.align}`,`m-stack--justify-${t.justify}`,{"m-stack--wrap":t.wrap,"m-stack--inline":t.inline}]),o=w(()=>({gap:`var(--m-space-${t.gap})`}));return(s,a)=>(g(),ke(Zs(e.as),{class:oe(["m-stack",n.value]),style:xe(o.value)},{default:f(()=>[le(s.$slots,"default",{},void 0,!0)]),_:3},8,["class","style"]))}}),Oh=de(Rh,[["__scopeId","data-v-a1f529c1"]]),Os=_e(Oh,Me("Stack")),Lh=["id","disabled","aria-checked"],Fh={key:0,class:"m-switch__label"},Nh=C({name:"MSwitch",__name:"Switch",props:{modelValue:{type:[Boolean,String,Number],default:!1},activeValue:{type:[Boolean,String,Number],default:!0},inactiveValue:{type:[Boolean,String,Number],default:!1},disabled:{type:Boolean,default:!1},size:{default:"medium"},label:{default:void 0},id:{default:void 0}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=w(()=>n.modelValue===n.activeValue),a=w(()=>[`m-switch--${n.size}`,{"is-checked":s.value,"is-disabled":n.disabled}]);function i(){if(n.disabled)return;const l=s.value?n.inactiveValue:n.activeValue;o("update:modelValue",l),o("change",l)}return(l,c)=>(g(),y("button",{id:e.id,type:"button",role:"switch",class:oe(["m-switch",a.value]),disabled:e.disabled,"aria-checked":s.value,onClick:i},[c[0]||(c[0]=v("span",{class:"m-switch__track","aria-hidden":"true"},[v("span",{class:"m-switch__thumb"})],-1)),e.label||l.$slots.default?(g(),y("span",Fh,[le(l.$slots,"default",{},()=>[M(R(e.label),1)],!0)])):q("",!0)],10,Lh))}}),Jh=de(Nh,[["__scopeId","data-v-aa4d9c47"]]),Ot=_e(Jh,Me("Switch")),Gh={key:1},Uh={key:1},Hh=["colspan"],jh=C({name:"MTable",__name:"Table",props:{columns:{},rows:{},rowKey:{default:void 0},caption:{default:void 0},captionVisible:{type:Boolean,default:!1},size:{default:"medium"},layout:{default:"auto"},minWidth:{default:void 0},rowHeader:{type:Boolean,default:!1},emptyText:{default:"暂无数据"}},setup(e){const t=e,n=w(()=>Math.max(t.columns.length,1)),o={row:void 0,column:{key:"empty",title:""},value:void 0,index:-1};function s(m){if(!(m===void 0||m===""))return typeof m=="number"?`${m}px`:m}const a=w(()=>{const m=s(t.minWidth);return m?{minWidth:m}:void 0});function i(m){const h=s(m.width),b=s(m.minWidth),x={};return h&&(x.width=h),b&&(x.minWidth=b),m.align&&(x.textAlign=m.align),Object.keys(x).length>0?x:void 0}function l(m,h){return m[h]}function c(m,h){if(!t.rowKey)return h;const b=l(m,t.rowKey);return b==null||b===""?h:typeof b=="string"||typeof b=="number"?b:String(b)}function u(m){return m==null?"—":String(m)}function p(m){return m==null}return(m,h)=>(g(),y("div",{class:oe(["m-table",[`m-table--${e.size}`,{"m-table--fixed":e.layout==="fixed"}]])},[v("table",{class:"m-table__table",style:xe(a.value)},[e.caption?(g(),y("caption",{key:0,class:oe(e.captionVisible?"m-table__caption":"m-sr-only")},R(e.caption),3)):q("",!0),e.columns.length?(g(),y("thead",Gh,[v("tr",null,[(g(!0),y(re,null,Ce(e.columns,b=>(g(),y("th",{key:b.key,scope:"col",style:xe(i(b))},R(b.title),5))),128))])])):q("",!0),v("tbody",null,[e.columns.length?(g(!0),y(re,{key:0},Ce(e.rows,(b,x)=>(g(),y("tr",{key:c(b,x)},[(g(!0),y(re,null,Ce(e.columns,(V,T)=>(g(),y(re,{key:V.key},[e.rowHeader&&T===0?(g(),y("th",{key:0,scope:"row",style:xe(i(V))},[m.$slots[V.key]?le(m.$slots,V.key,{row:b,column:V,value:l(b,V.key),index:x},void 0,!0,0):(g(),y(re,{key:1},[M(R(u(l(b,V.key))),1)],64))],4)):(g(),y("td",{key:1,style:xe(i(V))},[m.$slots[V.key]?le(m.$slots,V.key,{row:b,column:V,value:l(b,V.key),index:x},void 0,!0,0):(g(),y("span",{key:1,class:oe({"m-table__muted":p(l(b,V.key))})},R(u(l(b,V.key))),3))],4))],64))),128))]))),128)):q("",!0),!e.columns.length||!e.rows.length?(g(),y("tr",Uh,[v("td",{class:"m-table__empty",colspan:n.value},[le(m.$slots,"empty",Da(Ss(o)),()=>[M(R(e.emptyText),1)],!0)],8,Hh)])):q("",!0)])],4)],2))}}),Wh=de(jh,[["__scopeId","data-v-26749841"]]),Mo=_e(Wh,Me("Table")),qh=["aria-label"],Kh=["id","aria-selected","aria-controls","tabindex","disabled","onClick","onKeydown"],Qh=["id","aria-labelledby"],Yh=C({name:"MTabs",__name:"Tabs",props:{modelValue:{default:null},items:{default:()=>[]},size:{default:"medium"},ariaLabel:{default:void 0},keepAlive:{type:Boolean,default:!1}},emits:["update:modelValue","change"],setup(e,{emit:t}){const n=e,o=t,s=ct("m-tabs"),a=A(null),i=w(()=>n.items.find(T=>!T.disabled)?.key??null),l=w(()=>{const T=n.modelValue;return T!=null&&n.items.some(z=>z.key===T&&!z.disabled)?T:i.value}),c=w(()=>[`m-tabs--${n.size}`]);function u(T){return n.items[T]?.key===l.value}function p(T){return`${s}-tab-${T}`}function m(T){return`${s}-panel-${T}`}function h(){return Array.from(a.value?.querySelectorAll('[role="tab"]')??[])}async function b(T){await dt(),h()[T]?.focus()}function x(T,z){T.disabled||(T.key!==l.value&&(o("update:modelValue",T.key),o("change",T.key,T)),b(z))}function V(T,z){if(!["ArrowRight","ArrowLeft","Home","End"].includes(T.key))return;const P=n.items.map((K,ce)=>({item:K,index:ce})).filter(K=>!K.item.disabled);if(P.length===0)return;T.preventDefault();let L;if(T.key==="Home")L=P[0];else if(T.key==="End")L=P[P.length-1];else{const K=P.findIndex(X=>X.index===z),ce=K===-1?0:K,Y=T.key==="ArrowRight"?1:-1;L=P[(ce+Y+P.length)%P.length]}L&&x(L.item,L.index)}return(T,z)=>(g(),y("div",{class:oe(["m-tabs",c.value])},[v("div",{ref_key:"tablistRef",ref:a,class:"m-tabs__list",role:"tablist","aria-label":e.ariaLabel},[(g(!0),y(re,null,Ce(e.items,(D,P)=>(g(),y("button",{id:p(P),key:D.key,type:"button",role:"tab",class:oe(["m-tabs__tab",{"is-active":u(P)}]),"aria-selected":u(P),"aria-controls":T.$slots.panel?m(P):void 0,tabindex:u(P)?0:-1,disabled:D.disabled,onClick:L=>x(D,P),onKeydown:L=>V(L,P)},R(D.label),43,Kh))),128))],8,qh),(g(!0),y(re,null,Ce(e.items,(D,P)=>(g(),y(re,{key:`panel-${D.key}`},[T.$slots.panel&&(e.keepAlive||u(P))?Pn((g(),y("div",{key:0,id:m(P),class:"m-tabs__panel",role:"tabpanel","aria-labelledby":p(P),tabindex:"0"},[le(T.$slots,"panel",{item:D,index:P,active:u(P)},void 0,!0)],8,Qh)),[[Rn,e.keepAlive?u(P):!0]]):q("",!0)],64))),128))],2))}}),Xh=de(Yh,[["__scopeId","data-v-d02fde87"]]),Yo=_e(Xh,Me("Tabs")),Zh={class:"m-tag__label"},ey=["aria-label"],ty=C({name:"MTag",__name:"Tag",props:{type:{default:"default"},size:{default:"medium"},closable:{type:Boolean,default:!1},color:{default:void 0},closeLabel:{default:"移除标签"}},emits:["close"],setup(e,{emit:t}){const n=e,o=t,s=w(()=>[`m-tag--${n.type}`,`m-tag--${n.size}`,{"m-tag--custom":!!n.color}]),a=w(()=>{if(n.color)return{"--m-tag-custom-color":n.color,"--m-tag-custom-bg":`color-mix(in srgb, ${n.color} 12%, var(--m-color-bg-container))`,"--m-tag-custom-border":`color-mix(in srgb, ${n.color} 28%, transparent)`}});function i(l){o("close",l)}return(l,c)=>(g(),y("span",{class:oe(["m-tag",s.value]),style:xe(a.value)},[v("span",Zh,[le(l.$slots,"default",{},void 0,!0)]),e.closable?(g(),y("button",{key:0,type:"button",class:"m-tag__close","aria-label":e.closeLabel,onClick:vn(i,["stop"])},[d(Te,{name:"close"})],8,ey)):q("",!0)],6))}}),ny=de(ty,[["__scopeId","data-v-ec55770c"]]),qe=_e(ny,Me("Tag")),oy=["id","value","rows","placeholder","disabled","readonly","maxlength","name","aria-label","aria-invalid","aria-describedby"],sy={key:0,class:"m-textarea__footer"},ay={class:"m-textarea__count"},iy=["id"],ly=C({name:"MTextarea",__name:"Textarea",props:{modelValue:{default:""},size:{default:"medium"},placeholder:{default:void 0},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},rows:{default:3},maxlength:{default:void 0},showCount:{type:Boolean,default:!1},resize:{default:"vertical"},error:{type:Boolean,default:!1},errorMessage:{default:void 0},name:{default:void 0},id:{default:void 0},ariaLabel:{default:void 0}},emits:["update:modelValue","input","change","focus","blur"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=A(null),i=ct("m-textarea"),l=w(()=>`${i}-error`),c=w(()=>o.modelValue??""),u=w(()=>c.value.length),{isDisabled:p,isError:m,describedBy:h}=aa(o,l),b=w(()=>[`m-textarea--${o.size}`,{"is-disabled":p.value,"is-readonly":o.readonly,"is-error":m.value}]);function x(T){if(p.value||o.readonly)return;const z=T.target;s("update:modelValue",z.value),s("input",z.value,T)}function V(T){s("change",T.target.value,T)}return t({focus:()=>a.value?.focus(),blur:()=>a.value?.blur(),select:()=>a.value?.select()}),(T,z)=>(g(),y("div",{class:oe(["m-textarea",b.value])},[v("textarea",{id:e.id??r(i),ref_key:"textareaRef",ref:a,class:"m-textarea__control",value:c.value,rows:e.rows,placeholder:e.placeholder,disabled:r(p),readonly:e.readonly,maxlength:e.maxlength,name:e.name,"aria-label":e.ariaLabel,"aria-invalid":r(m)||void 0,"aria-describedby":r(h),style:xe({resize:e.resize}),onInput:x,onChange:V,onFocus:z[0]||(z[0]=D=>s("focus",D)),onBlur:z[1]||(z[1]=D=>s("blur",D))},null,44,oy),e.showCount?(g(),y("div",sy,[v("span",ay,[M(R(u.value),1),e.maxlength!==void 0?(g(),y(re,{key:0},[M(" / "+R(e.maxlength),1)],64)):q("",!0)])])):q("",!0),e.errorMessage?(g(),y("p",{key:1,id:l.value,class:"m-textarea__error"},R(e.errorMessage),9,iy)):q("",!0)],2))}}),ry=de(ly,[["__scopeId","data-v-1d8dd982"]]),Zn=_e(ry,Me("Textarea")),dy=C({name:"MText",__name:"Text",props:{variant:{default:"body"},tone:{default:void 0},as:{default:void 0},block:{type:Boolean,default:!1},link:{type:Boolean,default:!1},href:{default:void 0},target:{default:void 0},rel:{default:void 0},ellipsis:{type:Boolean,default:!1},lines:{default:1}},setup(e){const t=e,n=w(()=>t.as??(t.link?"a":t.block?"p":"span")),o=w(()=>n.value==="a"),s=w(()=>t.link||o.value&&!!t.href),a=w(()=>t.ellipsis&&t.lines>1),i=w(()=>Math.max(1,Math.floor(t.lines))),l=w(()=>[`m-text--${t.variant}`,t.tone?`m-text--${t.tone}`:void 0,{"m-text--block":t.block,"m-text--link":s.value,"m-text--ellipsis":t.ellipsis&&!a.value,"m-text--clamp":a.value}]),c=w(()=>a.value?{"--m-text-lines":String(i.value)}:void 0),u=w(()=>{if(o.value)return t.rel?t.rel:t.target==="_blank"?"noopener noreferrer":void 0});return(p,m)=>(g(),ke(Zs(n.value),{class:oe(["m-text",l.value]),style:xe(c.value),href:o.value?e.href:void 0,target:o.value?e.target:void 0,rel:u.value},{default:f(()=>[le(p.$slots,"default",{},void 0,!0)]),_:3},8,["class","style","href","target","rel"]))}}),cy=de(dy,[["__scopeId","data-v-8f90176f"]]),wt=_e(cy,Me("Text")),_o=Pd({maxVisible:5,maxQueue:20,dedupeWindow:500,getKey:e=>`${e.type}\0${Ya(e.title??"")}\0${Ya(e.message)}`});let Yd=3e3;const Xd=w(()=>_o.visibleItems.value),uy=w(()=>_o.queuedItems.value);function xi(e){const t=typeof e=="string"?{message:e}:e;return _o.push({type:t.type??"info",title:t.title===void 0?void 0:Qa(t.title),message:Qa(t.message),duration:t.duration??Yd,closable:t.closable??!1,showIcon:t.showIcon??!0,priority:t.priority??"normal"})}function Ci(e){_o.remove(e)}function Zd(){_o.clear()}function ec(e){_o.configure({maxVisible:e.maxCount,maxQueue:e.maxQueue}),e.duration!==void 0&&(Yd=Math.max(0,Math.floor(e.duration)))}function py(){return()=>{}}const my={class:"m-toast",role:"region","aria-label":"通知"},fy=["role"],vy={class:"m-toast__content"},gy={key:0,class:"m-toast__title"},hy={class:"m-toast__message"},yy=["onClick"],by=C({name:"MToast",__name:"Toast",setup(e){const t={success:"success",info:"info",warning:"warning",error:"error"};let n=null;return bn(()=>{n=py()}),yt(()=>{n?.()}),(o,s)=>(g(),ke(hn,{to:"body"},[v("div",my,[d(hd,{name:"m-toast-item",tag:"div",class:"m-toast__list"},{default:f(()=>[(g(!0),y(re,null,Ce(r(Xd),a=>(g(),y("div",{key:a.id,class:oe(["m-toast__item",[`m-toast__item--${a.type}`,{"m-toast__item--no-icon":!a.showIcon}]]),role:a.type==="error"?"alert":"status"},[a.showIcon?(g(),ke(Te,{key:0,name:t[a.type],class:"m-toast__icon"},null,8,["name"])):q("",!0),v("div",vy,[a.title?(g(),y("div",gy,[d(r(Xa),{content:a.title},null,8,["content"])])):q("",!0),v("div",hy,[d(r(Xa),{content:a.message},null,8,["content"])])]),a.closable?(g(),y("button",{key:1,type:"button",class:"m-toast__close","aria-label":"关闭通知",onClick:i=>r(Ci)(a.id)},[d(Te,{name:"close"})],8,yy)):q("",!0)],10,fy))),128))]),_:1})])]))}}),My=de(by,[["__scopeId","data-v-462f21da"]]);function la(e){return(t,n={})=>xi({...n,message:t,type:e})}const tc=la("success"),nc=la("info"),oc=la("warning"),sc=la("error"),tt={show:xi,success:tc,info:nc,warning:oc,error:sc,close:Ci,clear:Zd,configure:ec};function ac(){return{toasts:Xd,queuedToasts:uy,show:xi,success:tc,info:nc,warning:oc,error:sc,close:Ci,clear:Zd,configure:ec}}const ic=_e(My,Me("Toast")),_y={class:"m-tooltip"},wy=["aria-describedby"],ky=["id"],xy=C({name:"MTooltip",__name:"Tooltip",props:{modelValue:{type:Boolean,default:void 0},content:{default:void 0},trigger:{default:"hover"},placement:{default:"top"},offset:{default:8},delay:{default:120},hideMode:{default:"unmount"},disabled:{type:Boolean,default:!1},maxWidth:{default:240}},emits:["update:modelValue","open","close"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=A(null),i=A(null),l=A(!1),c=ct("m-tooltip"),u=w(()=>o.trigger??"hover"),p=w(()=>o.modelValue??l.value),m=w(()=>o.hideMode==="display"||p.value);let h=null;const b=w(()=>({maxWidth:typeof o.maxWidth=="number"?`${o.maxWidth}px`:o.maxWidth})),{style:x,actualPlacement:V}=is({trigger:a,panel:i,open:()=>p.value,placement:()=>o.placement,offset:o.offset,onReferenceHidden:()=>L()}),{zIndex:T}=oo({open:()=>p.value,panel:i,ignore:()=>[a.value],closeOnEscape:!0,closeOnOutside:()=>u.value==="click",restoreFocus:!1,onDismiss:()=>L()});function z(){h!==null&&(clearTimeout(h),h=null)}function D(B){B&&o.disabled||B!==p.value&&(o.modelValue===void 0&&(l.value=B),s("update:modelValue",B))}function P(){o.disabled||(z(),u.value==="hover"&&o.delay>0?h=setTimeout(()=>{h=null,D(!0)},o.delay):D(!0))}function L(){z(),D(!1)}function K(){D(!p.value)}function ce(){u.value==="hover"&&P()}function Y(){u.value==="hover"&&L()}function X(){u.value==="hover"&&P()}function G(B){if(u.value!=="hover")return;const $=B.relatedTarget;$ instanceof Node&&a.value?.contains($)||L()}function E(){u.value==="click"&&K()}return Se(p,B=>{z(),s(B?"open":"close")},{flush:"post"}),Se(()=>o.modelValue,B=>{z(),B!==void 0&&(l.value=B)},{immediate:!0}),Se(()=>o.disabled,B=>{B&&L()}),Se(u,()=>L()),yt(z),t({show:P,hide:L,toggle:K}),(B,$)=>(g(),y("span",_y,[v("span",{ref_key:"triggerRef",ref:a,class:"m-tooltip__trigger","aria-describedby":p.value?r(c):void 0,onMouseenter:ce,onMouseleave:Y,onFocusin:X,onFocusout:G,onClick:E},[le(B.$slots,"default",{},void 0,!0)],40,wy),(g(),ke(hn,{to:"body"},[d(no,{name:"m-tooltip"},{default:f(()=>[m.value?Pn((g(),y("div",{key:0,id:r(c),ref_key:"panelRef",ref:i,class:oe(["m-tooltip__panel",`m-tooltip__panel--${r(V)}`]),style:xe({...r(x),...b.value,zIndex:r(T)}),role:"tooltip"},[le(B.$slots,"content",{},()=>[M(R(e.content),1)],!0)],14,ky)),[[Rn,e.hideMode==="display"?p.value:!0]]):q("",!0)]),_:3})]))]))}}),Cy=de(xy,[["__scopeId","data-v-8cfc18d9"]]),Et=_e(Cy,Me("Tooltip")),By=["id"],$y=C({name:"MTooltipGroup",__name:"TooltipGroup",props:{selector:{default:"[data-tooltip]"},placement:{default:"top"},offset:{default:8},delay:{default:120},hideMode:{default:"unmount"},disabled:{type:Boolean,default:!1},maxWidth:{default:260}},emits:["open","close"],setup(e,{expose:t,emit:n}){const o=e,s=n,a=A(null),i=A(null),l=A(null),c=A(null),u=A(!1),p=ct("m-tooltip-group"),m=w(()=>o.hideMode==="display"||u.value),h=w(()=>({maxWidth:typeof o.maxWidth=="number"?`${o.maxWidth}px`:o.maxWidth}));let b=null,x=null;const{style:V,actualPlacement:T,update:z}=is({trigger:i,panel:l,open:()=>u.value,placement:()=>o.placement,offset:o.offset,onReferenceHidden:()=>B()}),{zIndex:D}=oo({open:()=>u.value,panel:l,closeOnEscape:!0,closeOnOutside:!1,restoreFocus:!1,onDismiss:()=>B()});function P(){b!==null&&(clearTimeout(b),b=null)}function L(){x!==null&&(clearTimeout(x),x=null)}function K(se){if(!(se instanceof Element)||!a.value)return null;try{const me=se.closest(o.selector);return!me||!a.value.contains(me)?null:me}catch{return null}}function ce(){c.value?.removeAttribute("aria-describedby")}function Y(se){se.setAttribute("aria-describedby",p)}function X(se){c.value!==se&&(ce(),c.value=se,i.value=se,u.value&&(Y(se),dt(z)))}function G(se){o.disabled||!se.isConnected||c.value!==se||(u.value=!0,Y(se),s("open",se))}function E(se,me=!1){if(!o.disabled&&(P(),L(),X(se),!u.value)){if(me||o.delay<=0){G(se);return}b=setTimeout(()=>{b=null,G(se)},o.delay)}}function B(){P(),L(),ce(),u.value&&(u.value=!1,s("close",c.value))}function $(){P(),L(),x=setTimeout(()=>{x=null,B()},80)}function O(se){const me=K(se.target);me&&E(me)}function Z(se){const me=K(se.target);if(!me||me!==c.value)return;const Ae=se.relatedTarget;Ae instanceof Node&&(me.contains(Ae)||l.value?.contains(Ae)||K(Ae)!==null)||$()}function ye(se){const me=K(se.target);me&&E(me,!0)}function N(se){const me=K(se.target);if(!me||me!==c.value)return;const Ae=se.relatedTarget;Ae instanceof Node&&(me.contains(Ae)||l.value?.contains(Ae))||$()}function H(){L()}function ee(){$()}return Se(()=>o.disabled,se=>{se&&B()}),Se(()=>o.selector,()=>B()),yt(()=>{P(),L(),ce()}),t({hide:B}),(se,me)=>(g(),y("span",{ref_key:"wrapperRef",ref:a,class:"m-tooltip-group",onMouseover:O,onMouseout:Z,onFocusin:ye,onFocusout:N},[le(se.$slots,"default",{},void 0,!0),(g(),ke(hn,{to:"body"},[d(no,{name:"m-tooltip-group"},{default:f(()=>[m.value?Pn((g(),y("div",{key:0,id:r(p),ref_key:"panelRef",ref:l,class:oe(["m-tooltip-group__panel",`m-tooltip-group__panel--${r(T)}`]),style:xe({...r(V),...h.value,zIndex:r(D)}),role:"tooltip",onMouseenter:H,onMouseleave:ee},[le(se.$slots,"content",{target:c.value},()=>[M(R(c.value?.dataset.tooltip),1)],!0)],46,By)),[[Rn,e.hideMode==="display"?u.value:!0]]):q("",!0)]),_:3})]))],544))}}),Vy=de($y,[["__scopeId","data-v-ceef8ccd"]]),Bi=_e(Vy,Me("TooltipGroup")),Ty=[Lt,I,_s,He,Zn,Yn,Kt,_i,pn,Qo,Ot,Xn,Yt,wt,qe,at,tn,Je,Dt,ic,qd,fo,uo,bt,en,Yo,ds,qo,_t,gt,Os,sa,Mo,ss,as,Ne,ls,rs,gn,to,Et,Bi,vo,bo,Ko,mn],Iy="(prefers-color-scheme: dark)",Cl="m-theme-transition",Sy=220,An=A("system"),ra=A(!1),Bl=A(!1),Xo=w(()=>An.value==="system"?ra.value?"dark":"light":An.value);let Hn=null,ys=null,$l=!1;function $i(e){return e==="light"||e==="dark"||e==="system"}function zy(){if(!Tt)return null;try{const e=window.localStorage.getItem(Mi);return $i(e)?e:null}catch{return null}}function Ay(e){if(Tt)try{window.localStorage.setItem(Mi,e)}catch{}}function Dy(){return!Tt||typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Vl(e,t){if(!Tt)return;const n=document.documentElement;t&&!Dy()&&(n.classList.add(Cl),ys!==null&&window.clearTimeout(ys),ys=window.setTimeout(()=>{n.classList.remove(Cl),ys=null},Sy)),n.dataset.theme=e,n.style.colorScheme=e}function Tl(e){ra.value=e.matches}function Ey(e){if(e.key===Mi){if(e.newValue===null){An.value="system";return}$i(e.newValue)&&(An.value=e.newValue)}}function cs(){if(Bl.value||!Tt)return;Bl.value=!0;const e=zy();An.value=e??"system",typeof window.matchMedia=="function"&&(Hn=window.matchMedia(Iy),ra.value=Hn.matches,typeof Hn.addEventListener=="function"?Hn.addEventListener("change",Tl):Hn.addListener(Tl)),$l||(window.addEventListener("storage",Ey),$l=!0),Vl(Xo.value,!1),Se(Xo,(t,n)=>{n!==void 0&&Vl(t,!0)},{flush:"post"})}function lc(e){if(!$i(e))throw new TypeError(`Invalid theme mode: ${String(e)}`);cs(),e==="system"&&Hn!==null&&(ra.value=Hn.matches),An.value=e,Ay(e)}function Py(){return cs(),An.value}function Ry(){cs();const e=Xo.value==="dark"?"light":"dark";return lc(e),e}function Oy(){return cs(),{theme:No(An),resolvedTheme:Xo,isDark:w(()=>Xo.value==="dark"),setTheme:lc,getTheme:Py,toggleTheme:Ry}}const Ly={version:wd,install(e){for(const t of Ty)e.use(t);cs()}};/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const ro=typeof document<"u";function rc(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function Fy(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&rc(e.default)}const Ie=Object.assign;function Ia(e,t){const n={};for(const o in t){const s=t[o];n[o]=Ft(s)?s.map(e):e(s)}return n}const Oo=()=>{},Ft=Array.isArray;function Il(e,t){const n={};for(const o in e)n[o]=o in t?t[o]:e[o];return n}const dc=/#/g,Ny=/&/g,Jy=/\//g,Gy=/=/g,Uy=/\?/g,cc=/\+/g,Hy=/%5B/g,jy=/%5D/g,uc=/%5E/g,Wy=/%60/g,pc=/%7B/g,qy=/%7C/g,mc=/%7D/g,Ky=/%20/g;function Vi(e){return e==null?"":encodeURI(""+e).replace(qy,"|").replace(Hy,"[").replace(jy,"]")}function Qy(e){return Vi(e).replace(pc,"{").replace(mc,"}").replace(uc,"^")}function Za(e){return Vi(e).replace(cc,"%2B").replace(Ky,"+").replace(dc,"%23").replace(Ny,"%26").replace(Wy,"`").replace(pc,"{").replace(mc,"}").replace(uc,"^")}function Yy(e){return Za(e).replace(Gy,"%3D")}function Xy(e){return Vi(e).replace(dc,"%23").replace(Uy,"%3F")}function Zy(e){return Xy(e).replace(Jy,"%2F")}function Zo(e){if(e==null)return null;try{return decodeURIComponent(""+e)}catch{}return""+e}const eb=/\/$/,tb=e=>e.replace(eb,"");function Sa(e,t,n="/"){let o,s={},a="",i="";const l=t.indexOf("#");let c=t.indexOf("?");return c=l>=0&&c>l?-1:c,c>=0&&(o=t.slice(0,c),a=t.slice(c,l>0?l:t.length),s=e(a.slice(1))),l>=0&&(o=o||t.slice(0,l),i=t.slice(l,t.length)),o=ab(o??t,n),{fullPath:o+a+i,path:o,query:s,hash:Zo(i)}}function nb(e,t){const n=t.query?e(t.query):"";return t.path+(n&&"?")+n+(t.hash||"")}function Sl(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function ob(e,t,n){const o=t.matched.length-1,s=n.matched.length-1;return o>-1&&o===s&&go(t.matched[o],n.matched[s])&&fc(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function go(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function fc(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!sb(e[n],t[n]))return!1;return!0}function sb(e,t){return Ft(e)?zl(e,t):Ft(t)?zl(t,e):e?.valueOf()===t?.valueOf()}function zl(e,t){return Ft(t)?e.length===t.length&&e.every((n,o)=>n===t[o]):e.length===1&&e[0]===t}function ab(e,t){if(e.startsWith("/"))return e;if(!e)return t;const n=t.split("/"),o=e.split("/"),s=o[o.length-1];(s===".."||s===".")&&o.push("");let a=n.length-1,i,l;for(i=0;i<o.length;i++)if(l=o[i],l!==".")if(l==="..")a>1&&a--;else break;return n.slice(0,a).join("/")+"/"+o.slice(i).join("/")}const _n={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let ei=(function(e){return e.pop="pop",e.push="push",e})({}),za=(function(e){return e.back="back",e.forward="forward",e.unknown="",e})({});function ib(e){if(!e)if(ro){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),tb(e)}const lb=/^[^#]+#/;function rb(e,t){return e.replace(lb,"#")+t}function db(e,t){const n=document.documentElement.getBoundingClientRect(),o=e.getBoundingClientRect();return{behavior:t.behavior,left:o.left-n.left-(t.left||0),top:o.top-n.top-(t.top||0)}}const da=()=>({left:window.scrollX,top:window.scrollY});function cb(e){let t;if("el"in e){const n=e.el,o=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?o?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;t=db(s,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Al(e,t){return(history.state?history.state.position-t:-1)+e}const ti=new Map;function ub(e,t){ti.set(e,t)}function pb(e){const t=ti.get(e);return ti.delete(e),t}function mb(e){return typeof e=="string"||e&&typeof e=="object"}function vc(e){return typeof e=="string"||typeof e=="symbol"}let Ue=(function(e){return e[e.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",e[e.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",e[e.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",e[e.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",e[e.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",e})({});const gc=Symbol("");Ue.MATCHER_NOT_FOUND+"",Ue.NAVIGATION_GUARD_REDIRECT+"",Ue.NAVIGATION_ABORTED+"",Ue.NAVIGATION_CANCELLED+"",Ue.NAVIGATION_DUPLICATED+"";function ho(e,t){return Ie(new Error,{type:e,[gc]:!0},t)}function ln(e,t){return e instanceof Error&&gc in e&&(t==null||!!(e.type&t))}const fb=["params","query","hash"];function vb(e){if(typeof e=="string")return e;if(e.path!=null)return e.path;const t={};for(const n of fb)n in e&&(t[n]=e[n]);return JSON.stringify(t,null,2)}function gb(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let o=0;o<n.length;++o){const s=n[o].replace(cc," "),a=s.indexOf("="),i=Zo(a<0?s:s.slice(0,a)),l=a<0?null:Zo(s.slice(a+1));if(i in t){let c=t[i];Ft(c)||(c=t[i]=[c]),c.push(l)}else t[i]=l}return t}function Dl(e){let t="";for(let n in e){const o=e[n];if(n=Yy(n),o==null){o!==void 0&&(t+=(t.length?"&":"")+n);continue}(Ft(o)?o.map(s=>s&&Za(s)):[o&&Za(o)]).forEach(s=>{s!==void 0&&(t+=(t.length?"&":"")+n,s!=null&&(t+="="+s))})}return t}function hb(e){const t={};for(const n in e){const o=e[n];o!==void 0&&(t[n]=Ft(o)?o.map(s=>s==null?null:""+s):o==null?o:""+o)}return t}const yb=Symbol(""),El=Symbol(""),ca=Symbol(""),Ti=Symbol(""),ni=Symbol("");function $o(){let e=[];function t(o){return e.push(o),()=>{const s=e.indexOf(o);s>-1&&e.splice(s,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function $n(e,t,n,o,s,a=i=>i()){const i=o&&(o.enterCallbacks[s]=o.enterCallbacks[s]||[]);return()=>new Promise((l,c)=>{const u=h=>{h===!1?c(ho(Ue.NAVIGATION_ABORTED,{from:n,to:t})):h instanceof Error?c(h):mb(h)?c(ho(Ue.NAVIGATION_GUARD_REDIRECT,{from:t,to:h})):(i&&o.enterCallbacks[s]===i&&typeof h=="function"&&i.push(h),l())},p=a(()=>e.call(o&&o.instances[s],t,n,u));let m=Promise.resolve(p);e.length<3&&(m=m.then(u)),m.catch(h=>c(h))})}function Aa(e,t,n,o,s=a=>a()){const a=[];for(const i of e)for(const l in i.components){let c=i.components[l];if(!(t!=="beforeRouteEnter"&&!i.instances[l]))if(rc(c)){const u=(c.__vccOpts||c)[t];u&&a.push($n(u,n,o,i,l,s))}else{let u=c();a.push(()=>u.then(p=>{if(!p)throw new Error(`Couldn't resolve component "${l}" at "${i.path}"`);const m=Fy(p)?p.default:p;i.mods[l]=p,i.components[l]=m;const h=(m.__vccOpts||m)[t];return h&&$n(h,n,o,i,l,s)()}))}}return a}function bb(e,t){const n=[],o=[],s=[],a=Math.max(t.matched.length,e.matched.length);for(let i=0;i<a;i++){const l=t.matched[i];l&&(e.matched.find(u=>go(u,l))?o.push(l):n.push(l));const c=e.matched[i];c&&(t.matched.find(u=>go(u,c))||s.push(c))}return[n,o,s]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Mb=()=>location.protocol+"//"+location.host;function hc(e,t){const{pathname:n,search:o,hash:s}=t,a=e.indexOf("#");if(a>-1){let i=s.includes(e.slice(a))?e.slice(a).length:1,l=s.slice(i);return l[0]!=="/"&&(l="/"+l),Sl(l,"")}return Sl(n,e)+o+s}function _b(e,t,n,o){let s=[],a=[],i=null;const l=({state:h})=>{const b=hc(e,location),x=n.value,V=t.value;let T=0;if(h){if(n.value=b,t.value=h,i&&i===x){i=null;return}T=V?h.position-V.position:0}else o(b);s.forEach(z=>{z(n.value,x,{delta:T,type:ei.pop,direction:T?T>0?za.forward:za.back:za.unknown})})};function c(){i=n.value}function u(h){s.push(h);const b=()=>{const x=s.indexOf(h);x>-1&&s.splice(x,1)};return a.push(b),b}function p(){if(document.visibilityState==="hidden"){const{history:h}=window;if(!h.state)return;h.replaceState(Ie({},h.state,{scroll:da()}),"")}}function m(){for(const h of a)h();a=[],window.removeEventListener("popstate",l),window.removeEventListener("pagehide",p),document.removeEventListener("visibilitychange",p)}return window.addEventListener("popstate",l),window.addEventListener("pagehide",p),document.addEventListener("visibilitychange",p),{pauseListeners:c,listen:u,destroy:m}}function Pl(e,t,n,o=!1,s=!1){return{back:e,current:t,forward:n,replaced:o,position:window.history.length,scroll:s?da():null}}function wb(e){const{history:t,location:n}=window,o={value:hc(e,n)},s={value:t.state};s.value||a(o.value,{back:null,current:o.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(c,u,p){const m=e.indexOf("#"),h=m>-1?(n.host&&document.querySelector("base")?e:e.slice(m))+c:Mb()+e+c;try{t[p?"replaceState":"pushState"](u,"",h),s.value=u}catch(b){console.error(b),n[p?"replace":"assign"](h)}}function i(c,u){a(c,Ie({},t.state,Pl(s.value.back,c,s.value.forward,!0),u,{position:s.value.position}),!0),o.value=c}function l(c,u){const p=Ie({},s.value,t.state,{forward:c,scroll:da()});a(p.current,p,!0),a(c,Ie({},Pl(o.value,c,null),{position:p.position+1},u),!1),o.value=c}return{location:o,state:s,push:l,replace:i}}function kb(e){e=ib(e);const t=wb(e),n=_b(e,t.state,t.location,t.replace);function o(a,i=!0){i||n.pauseListeners(),history.go(a)}const s=Ie({location:"",base:e,go:o,createHref:rb.bind(null,e)},t,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>t.state.value}),s}let qn=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.Group=2]="Group",e})({});var Ye=(function(e){return e[e.Static=0]="Static",e[e.Param=1]="Param",e[e.ParamRegExp=2]="ParamRegExp",e[e.ParamRegExpEnd=3]="ParamRegExpEnd",e[e.EscapeNext=4]="EscapeNext",e})(Ye||{});const xb={type:qn.Static,value:""},Cb=/[a-zA-Z0-9_]/;function Bb(e){if(!e)return[[]];if(e==="/")return[[xb]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(b){throw new Error(`ERR (${n})/"${u}": ${b}`)}let n=Ye.Static,o=n;const s=[];let a;function i(){a&&s.push(a),a=[]}let l=0,c,u="",p="";function m(){u&&(n===Ye.Static?a.push({type:qn.Static,value:u}):n===Ye.Param||n===Ye.ParamRegExp||n===Ye.ParamRegExpEnd?(a.length>1&&(c==="*"||c==="+")&&t(`A repeatable param (${u}) must be alone in its segment. eg: '/:ids+.`),a.push({type:qn.Param,value:u,regexp:p,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):t("Invalid state to consume buffer"),u="")}function h(){u+=c}for(;l<e.length;){if(c=e[l++],c==="\\"&&n!==Ye.ParamRegExp){o=n,n=Ye.EscapeNext;continue}switch(n){case Ye.Static:c==="/"?(u&&m(),i()):c===":"?(m(),n=Ye.Param):h();break;case Ye.EscapeNext:h(),n=o;break;case Ye.Param:c==="("?n=Ye.ParamRegExp:Cb.test(c)?h():(m(),n=Ye.Static,c!=="*"&&c!=="?"&&c!=="+"&&l--);break;case Ye.ParamRegExp:c===")"?p[p.length-1]=="\\"?p=p.slice(0,-1)+c:n=Ye.ParamRegExpEnd:p+=c;break;case Ye.ParamRegExpEnd:m(),n=Ye.Static,c!=="*"&&c!=="?"&&c!=="+"&&l--,p="";break;default:t("Unknown state");break}}return n===Ye.ParamRegExp&&t(`Unfinished custom RegExp for param "${u}"`),m(),i(),s}const Rl="[^/]+?",$b={sensitive:!1,strict:!1,start:!0,end:!0};var ft=(function(e){return e[e._multiplier=10]="_multiplier",e[e.Root=90]="Root",e[e.Segment=40]="Segment",e[e.SubSegment=30]="SubSegment",e[e.Static=40]="Static",e[e.Dynamic=20]="Dynamic",e[e.BonusCustomRegExp=10]="BonusCustomRegExp",e[e.BonusWildcard=-50]="BonusWildcard",e[e.BonusRepeatable=-20]="BonusRepeatable",e[e.BonusOptional=-8]="BonusOptional",e[e.BonusStrict=.7000000000000001]="BonusStrict",e[e.BonusCaseSensitive=.25]="BonusCaseSensitive",e})(ft||{});const Vb=/[.+*?^${}()[\]/\\]/g;function Tb(e,t){const n=Ie({},$b,t),o=[];let s=n.start?"^":"";const a=[];for(const u of e){const p=u.length?[]:[ft.Root];n.strict&&!u.length&&(s+="/");for(let m=0;m<u.length;m++){const h=u[m];let b=ft.Segment+(n.sensitive?ft.BonusCaseSensitive:0);if(h.type===qn.Static)m||(s+="/"),s+=h.value.replace(Vb,"\\$&"),b+=ft.Static;else if(h.type===qn.Param){const{value:x,repeatable:V,optional:T,regexp:z}=h;a.push({name:x,repeatable:V,optional:T});const D=z||Rl;if(D!==Rl){b+=ft.BonusCustomRegExp;try{`${D}`}catch(L){throw new Error(`Invalid custom RegExp for param "${x}" (${D}): `+L.message)}}let P=V?`((?:${D})(?:/(?:${D}))*)`:`(${D})`;m||(P=T&&u.length<2?`(?:/${P})`:"/"+P),T&&(P+="?"),s+=P,b+=ft.Dynamic,T&&(b+=ft.BonusOptional),V&&(b+=ft.BonusRepeatable),D===".*"&&(b+=ft.BonusWildcard)}p.push(b)}o.push(p)}if(n.strict&&n.end){const u=o.length-1;o[u][o[u].length-1]+=ft.BonusStrict}n.strict||(s+="/?"),n.end?s+="$":n.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const i=new RegExp(s,n.sensitive?"":"i");function l(u){const p=u.match(i),m={};if(!p)return null;for(let h=1;h<p.length;h++){const b=p[h]||"",x=a[h-1];m[x.name]=b&&x.repeatable?b.split("/"):b}return m}function c(u){let p="",m=!1;for(const h of e){(!m||!p.endsWith("/"))&&(p+="/"),m=!1;for(const b of h)if(b.type===qn.Static)p+=b.value;else if(b.type===qn.Param){const{value:x,repeatable:V,optional:T}=b,z=x in u?u[x]:"";if(Ft(z)&&!V)throw new Error(`Provided param "${x}" is an array but it is not repeatable (* or + modifiers)`);const D=Ft(z)?z.join("/"):z;if(!D)if(T)h.length<2&&(p.endsWith("/")?p=p.slice(0,-1):m=!0);else throw new Error(`Missing required param "${x}"`);p+=D}}return p||"/"}return{re:i,score:o,keys:a,parse:l,stringify:c}}function Ib(e,t){let n=0;for(;n<e.length&&n<t.length;){const o=t[n]-e[n];if(o)return o;n++}return e.length<t.length?e.length===1&&e[0]===ft.Static+ft.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===ft.Static+ft.Segment?1:-1:0}function yc(e,t){let n=0;const o=e.score,s=t.score;for(;n<o.length&&n<s.length;){const a=Ib(o[n],s[n]);if(a)return a;n++}if(Math.abs(s.length-o.length)===1){if(Ol(o))return 1;if(Ol(s))return-1}return s.length-o.length}function Ol(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Sb={strict:!1,end:!0,sensitive:!1};function zb(e,t,n){const o=Tb(Bb(e.path),n),s=Ie(o,{record:e,parent:t,children:[],alias:[]});return t&&!s.record.aliasOf==!t.record.aliasOf&&t.children.push(s),s}function Ab(e,t){const n=[],o=new Map;t=Il(Sb,t);function s(m){return o.get(m)}function a(m,h,b){const x=!b,V=Fl(m);V.aliasOf=b&&b.record;const T=Il(t,m),z=[V];if("alias"in m){const L=typeof m.alias=="string"?[m.alias]:m.alias;for(const K of L)z.push(Fl(Ie({},V,{components:b?b.record.components:V.components,path:K,aliasOf:b?b.record:V})))}let D,P;for(const L of z){const{path:K}=L;if(h&&K[0]!=="/"){const ce=h.record.path,Y=ce[ce.length-1]==="/"?"":"/";L.path=h.record.path+(K&&Y+K)}if(D=zb(L,h,T),b?b.alias.push(D):(P=P||D,P!==D&&P.alias.push(D),x&&m.name&&!Nl(D)&&i(m.name)),bc(D)&&c(D),V.children){const ce=V.children;for(let Y=0;Y<ce.length;Y++)a(ce[Y],D,b&&b.children[Y])}b=b||D}return P?()=>{i(P)}:Oo}function i(m){if(vc(m)){const h=o.get(m);h&&(o.delete(m),n.splice(n.indexOf(h),1),h.children.forEach(i),h.alias.forEach(i))}else{const h=n.indexOf(m);h>-1&&(n.splice(h,1),m.record.name&&o.delete(m.record.name),m.children.forEach(i),m.alias.forEach(i))}}function l(){return n}function c(m){const h=Pb(m,n);n.splice(h,0,m),m.record.name&&!Nl(m)&&o.set(m.record.name,m)}function u(m,h){let b,x={},V,T;if("name"in m&&m.name){if(b=o.get(m.name),!b)throw ho(Ue.MATCHER_NOT_FOUND,{location:m});T=b.record.name,x=Ie(Ll(h.params,b.keys.filter(P=>!P.optional).concat(b.parent?b.parent.keys.filter(P=>P.optional):[]).map(P=>P.name)),m.params&&Ll(m.params,b.keys.map(P=>P.name))),V=b.stringify(x)}else if(m.path!=null)V=m.path,b=n.find(P=>P.re.test(V)),b&&(x=b.parse(V),T=b.record.name);else{if(b=h.name?o.get(h.name):n.find(P=>P.re.test(h.path)),!b)throw ho(Ue.MATCHER_NOT_FOUND,{location:m,currentLocation:h});T=b.record.name,x=Ie({},h.params,m.params),V=b.stringify(x)}const z=[];let D=b;for(;D;)z.unshift(D.record),D=D.parent;return{name:T,path:V,params:x,matched:z,meta:Eb(z)}}e.forEach(m=>a(m));function p(){n.length=0,o.clear()}return{addRoute:a,resolve:u,removeRoute:i,clearRoutes:p,getRoutes:l,getRecordMatcher:s}}function Ll(e,t){const n={};for(const o of t)o in e&&(n[o]=e[o]);return n}function Fl(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Db(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Db(e){const t={},n=e.props||!1;if("component"in e)t.default=n;else for(const o in e.components)t[o]=typeof n=="object"?n[o]:n;return t}function Nl(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Eb(e){return e.reduce((t,n)=>Ie(t,n.meta),{})}function Pb(e,t){let n=0,o=t.length;for(;n!==o;){const a=n+o>>1;yc(e,t[a])<0?o=a:n=a+1}const s=Rb(e);return s&&(o=t.lastIndexOf(s,o-1)),o}function Rb(e){let t=e;for(;t=t.parent;)if(bc(t)&&yc(e,t)===0)return t}function bc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Jl(e){const t=Ze(ca),n=Ze(Ti),o=w(()=>{const c=r(e.to);return t.resolve(c)}),s=w(()=>{const{matched:c}=o.value,{length:u}=c,p=c[u-1],m=n.matched;if(!p||!m.length)return-1;const h=m.findIndex(go.bind(null,p));if(h>-1)return h;const b=Gl(c[u-2]);return u>1&&Gl(p)===b&&m[m.length-1].path!==b?m.findIndex(go.bind(null,c[u-2])):h}),a=w(()=>s.value>-1&&Nb(n.params,o.value.params)),i=w(()=>s.value>-1&&s.value===n.matched.length-1&&fc(n.params,o.value.params));function l(c={}){if(Fb(c)){const u=t[r(e.replace)?"replace":"push"](r(e.to)).catch(Oo);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>u),u}return Promise.resolve()}return{route:o,href:w(()=>o.value.href),isActive:a,isExactActive:i,navigate:l}}function Ob(e){return e.length===1?e[0]:e}const Lb=C({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Jl,setup(e,{slots:t}){const n=En(Jl(e)),{options:o}=Ze(ca),s=w(()=>({[Ul(e.activeClass,o.linkActiveClass,"router-link-active")]:n.isActive,[Ul(e.exactActiveClass,o.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const a=t.default&&Ob(t.default(n));return e.custom?a:et("a",{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},a)}}}),po=Lb;function Fb(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function Nb(e,t){for(const n in t){const o=t[n],s=e[n];if(typeof o=="string"){if(o!==s)return!1}else if(!Ft(s)||s.length!==o.length||o.some((a,i)=>a.valueOf()!==s[i].valueOf()))return!1}return!0}function Gl(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Ul=(e,t,n)=>e??t??n,Jb=C({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){const o=Ze(ni),s=w(()=>e.route||o.value),a=Ze(El,0),i=w(()=>{let u=r(a);const{matched:p}=s.value;let m;for(;(m=p[u])&&!m.components;)u++;return u}),l=w(()=>s.value.matched[i.value]);Rt(El,w(()=>i.value+1)),Rt(yb,l),Rt(ni,s);const c=A();return Se(()=>[c.value,l.value,e.name],([u,p,m],[h,b,x])=>{p&&(p.instances[m]=u,b&&b!==p&&u&&u===h&&(p.leaveGuards.size||(p.leaveGuards=b.leaveGuards),p.updateGuards.size||(p.updateGuards=b.updateGuards))),u&&p&&(!b||!go(p,b)||!h)&&(p.enterCallbacks[m]||[]).forEach(V=>V(u))},{flush:"post"}),()=>{const u=s.value,p=e.name,m=l.value,h=m&&m.components[p];if(!h)return Hl(n.default,{Component:h,route:u});const b=m.props[p],x=b?b===!0?u.params:typeof b=="function"?b(u):b:null,T=et(h,Ie({},x,t,{onVnodeUnmounted:z=>{z.component.isUnmounted&&(m.instances[p]=null)},ref:c}));return Hl(n.default,{Component:T,route:u})||T}}});function Hl(e,t){if(!e)return null;const n=e(t);return n.length===1?n[0]:n}const Mc=Jb;function Gb(e){const t=Ab(e.routes,e),n=e.parseQuery||gb,o=e.stringifyQuery||Dl,s=e.history,a=$o(),i=$o(),l=$o(),c=Zc(_n);let u=_n;ro&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const p=Ia.bind(null,U=>""+U),m=Ia.bind(null,Zy),h=Ia.bind(null,Zo);function b(U,ue){let ae,he;return vc(U)?(ae=t.getRecordMatcher(U),he=ue):he=U,t.addRoute(he,ae)}function x(U){const ue=t.getRecordMatcher(U);ue&&t.removeRoute(ue)}function V(){return t.getRoutes().map(U=>U.record)}function T(U){return!!t.getRecordMatcher(U)}function z(U,ue){if(ue=Ie({},ue||c.value),typeof U=="string"){const F=Sa(n,U,ue.path),J=t.resolve({path:F.path},ue),j=s.createHref(F.fullPath);return Ie(F,J,{params:h(J.params),hash:Zo(F.hash),redirectedFrom:void 0,href:j})}let ae;if(U.path!=null)ae=Ie({},U,{path:Sa(n,U.path,ue.path).path});else{const F=Ie({},U.params);for(const J in F)F[J]==null&&delete F[J];ae=Ie({},U,{params:m(F)}),ue.params=m(ue.params)}const he=t.resolve(ae,ue),_=U.hash||"";he.params=p(h(he.params));const k=nb(o,Ie({},U,{hash:Qy(_),path:he.path})),S=s.createHref(k);return Ie({fullPath:k,hash:_,query:o===Dl?hb(U.query):U.query||{}},he,{redirectedFrom:void 0,href:S})}function D(U){return typeof U=="string"?Sa(n,U,c.value.path):Ie({},U)}function P(U,ue){if(u!==U)return ho(Ue.NAVIGATION_CANCELLED,{from:ue,to:U})}function L(U){return Y(U)}function K(U){return L(Ie(D(U),{replace:!0}))}function ce(U,ue){const ae=U.matched[U.matched.length-1];if(ae&&ae.redirect){const{redirect:he}=ae;let _=typeof he=="function"?he(U,ue):he;return typeof _=="string"&&(_=_.includes("?")||_.includes("#")?_=D(_):{path:_},_.params={}),Ie({query:U.query,hash:U.hash,params:_.path!=null?{}:U.params},_)}}function Y(U,ue){const ae=u=z(U),he=c.value,_=U.state,k=U.force,S=U.replace===!0,F=ce(ae,he);if(F)return Y(Ie(D(F),{state:typeof F=="object"?Ie({},_,F.state):_,force:k,replace:S}),ue||ae);const J=ae;J.redirectedFrom=ue;let j;return!k&&ob(o,he,ae)&&(j=ho(Ue.NAVIGATION_DUPLICATED,{to:J,from:he}),Ae(he,he,!0,!1)),(j?Promise.resolve(j):E(J,he)).catch(Q=>ln(Q)?ln(Q,Ue.NAVIGATION_GUARD_REDIRECT)?Q:me(Q):ee(Q,J,he)).then(Q=>{if(Q){if(ln(Q,Ue.NAVIGATION_GUARD_REDIRECT))return Y(Ie({replace:S},D(Q.to),{state:typeof Q.to=="object"?Ie({},_,Q.to.state):_,force:k}),ue||J)}else Q=$(J,he,!0,S,_);return B(J,he,Q),Q})}function X(U,ue){const ae=P(U,ue);return ae?Promise.reject(ae):Promise.resolve()}function G(U){const ue=Ge.values().next().value;return ue&&typeof ue.runWithContext=="function"?ue.runWithContext(U):U()}function E(U,ue){let ae;const[he,_,k]=bb(U,ue);ae=Aa(he.reverse(),"beforeRouteLeave",U,ue);for(const F of he)F.leaveGuards.forEach(J=>{ae.push($n(J,U,ue))});const S=X.bind(null,U,ue);return ae.push(S),it(ae).then(()=>{ae=[];for(const F of a.list())ae.push($n(F,U,ue));return ae.push(S),it(ae)}).then(()=>{ae=Aa(_,"beforeRouteUpdate",U,ue);for(const F of _)F.updateGuards.forEach(J=>{ae.push($n(J,U,ue))});return ae.push(S),it(ae)}).then(()=>{ae=[];for(const F of k)if(F.beforeEnter)if(Ft(F.beforeEnter))for(const J of F.beforeEnter)ae.push($n(J,U,ue));else ae.push($n(F.beforeEnter,U,ue));return ae.push(S),it(ae)}).then(()=>(U.matched.forEach(F=>F.enterCallbacks={}),ae=Aa(k,"beforeRouteEnter",U,ue,G),ae.push(S),it(ae))).then(()=>{ae=[];for(const F of i.list())ae.push($n(F,U,ue));return ae.push(S),it(ae)}).catch(F=>ln(F,Ue.NAVIGATION_CANCELLED)?F:Promise.reject(F))}function B(U,ue,ae){l.list().forEach(he=>G(()=>he(U,ue,ae)))}function $(U,ue,ae,he,_){const k=P(U,ue);if(k)return k;const S=ue===_n,F=ro?history.state:{};ae&&(he||S?s.replace(U.fullPath,Ie({scroll:S&&F&&F.scroll},_)):s.push(U.fullPath,_)),c.value=U,Ae(U,ue,ae,S),me()}let O;function Z(){O||(O=s.listen((U,ue,ae)=>{if(!ut.listening)return;const he=z(U),_=ce(he,ut.currentRoute.value);if(_){Y(Ie(_,{replace:!0,force:!0}),he).catch(Oo);return}u=he;const k=c.value;ro&&ub(Al(k.fullPath,ae.delta),da()),E(he,k).catch(S=>ln(S,Ue.NAVIGATION_ABORTED|Ue.NAVIGATION_CANCELLED)?S:ln(S,Ue.NAVIGATION_GUARD_REDIRECT)?(Y(Ie(D(S.to),{force:!0}),he).then(F=>{ln(F,Ue.NAVIGATION_ABORTED|Ue.NAVIGATION_DUPLICATED)&&!ae.delta&&ae.type===ei.pop&&s.go(-1,!1)}).catch(Oo),Promise.reject()):(ae.delta&&s.go(-ae.delta,!1),ee(S,he,k))).then(S=>{S=S||$(he,k,!1),S&&(ae.delta&&!ln(S,Ue.NAVIGATION_CANCELLED)?s.go(-ae.delta,!1):ae.type===ei.pop&&ln(S,Ue.NAVIGATION_ABORTED|Ue.NAVIGATION_DUPLICATED)&&s.go(-1,!1)),B(he,k,S)}).catch(Oo)}))}let ye=$o(),N=$o(),H;function ee(U,ue,ae){me(U);const he=N.list();return he.length?he.forEach(_=>_(U,ue,ae)):console.error(U),Promise.reject(U)}function se(){return H&&c.value!==_n?Promise.resolve():new Promise((U,ue)=>{ye.add([U,ue])})}function me(U){return H||(H=!U,Z(),ye.list().forEach(([ue,ae])=>U?ae(U):ue()),ye.reset()),U}function Ae(U,ue,ae,he){const{scrollBehavior:_}=e;if(!ro||!_)return Promise.resolve();const k=!ae&&pb(Al(U.fullPath,0))||(he||!ae)&&history.state&&history.state.scroll||null;return dt().then(()=>_(U,ue,k)).then(S=>S&&cb(S)).catch(S=>ee(S,U,ue))}const pe=U=>s.go(U);let Oe;const Ge=new Set,ut={currentRoute:c,listening:!0,addRoute:b,removeRoute:x,clearRoutes:t.clearRoutes,hasRoute:T,getRoutes:V,resolve:z,options:e,push:L,replace:K,go:pe,back:()=>pe(-1),forward:()=>pe(1),beforeEach:a.add,beforeResolve:i.add,afterEach:l.add,onError:N.add,isReady:se,install(U){U.component("RouterLink",po),U.component("RouterView",Mc),U.config.globalProperties.$router=ut,Object.defineProperty(U.config.globalProperties,"$route",{enumerable:!0,get:()=>r(c)}),ro&&!Oe&&c.value===_n&&(Oe=!0,L(s.location).catch(he=>{}));const ue={};for(const he in _n)Object.defineProperty(ue,he,{get:()=>c.value[he],enumerable:!0});U.provide(ca,ut),U.provide(Ti,_r(ue)),U.provide(ni,c);const ae=U.unmount;Ge.add(U),U.unmount=function(){Ge.delete(U),Ge.size<1&&(u=_n,O&&O(),O=null,c.value=_n,Oe=!1,H=!1),ae()}}};function it(U){return U.reduce((ue,ae)=>ue.then(()=>G(ae)),Promise.resolve())}return ut}function gz(){return Ze(ca)}function ua(e){return Ze(Ti)}const eo={name:"Anemia UI",shortName:"Anemia",tagline:"安静、克制、为长期而生的 Vue 3 组件库",description:"一套从设计 Token、主题系统到组件 API 全部自行设计的 Vue 3 组件库。优先保证一致性、可维护性与类型安全。",version:wd,github:"https://gitee.com/AnemiaMiRo/anemia-ui",npm:"anemia-ui"},pa=pm("docs",()=>{const e=A(!1),t=A(""),n=A([]);function o(){e.value=!e.value}function s(){e.value=!0}function a(){e.value=!1}function i(l){n.value=[l,...n.value.filter(c=>c!==l)].slice(0,5)}return{sidebarOpen:e,searchQuery:t,recentPaths:n,toggleSidebar:o,openSidebar:s,closeSidebar:a,recordVisit:i}}),Ub={class:"theme-toggle",role:"group","aria-label":"主题模式"},Hb=["title","aria-label","aria-pressed","onClick"],jb=C({__name:"ThemeToggle",setup(e){const{theme:t,setTheme:n}=Oy(),o=[{mode:"light",icon:"sun",label:"白天模式"},{mode:"dark",icon:"moon",label:"黑夜模式"},{mode:"system",icon:"monitor",label:"跟随系统"}];return(s,a)=>(g(),y("div",Ub,[(g(),y(re,null,Ce(o,i=>v("button",{key:i.mode,type:"button",class:oe(["theme-toggle__button",{"is-active":r(t)===i.mode}]),title:i.label,"aria-label":i.label,"aria-pressed":r(t)===i.mode,onClick:l=>r(n)(i.mode)},[d(r(Lt),{name:i.icon,size:15},null,8,["name"])],10,Hb)),64))]))}}),Wb=de(jb,[["__scopeId","data-v-02b90950"]]),qb={class:"app-header"},Kb={class:"app-header__inner"},Qb=["aria-expanded"],Yb={class:"brand__version"},Xb={class:"primary-nav","aria-label":"主导航"},Zb={class:"header-actions"},eM=["href"],tM=C({__name:"AppHeader",setup(e){const t=ua(),n=pa(),o=w(()=>t.path.startsWith("/components")),s=w(()=>t.path.startsWith("/design"));return(a,i)=>(g(),y("header",qb,[v("div",Kb,[v("button",{type:"button",class:"app-header__menu","aria-label":"打开导航","aria-expanded":r(n).sidebarOpen,onClick:i[0]||(i[0]=l=>r(n).toggleSidebar())},[d(r(Lt),{name:"menu",size:20})],8,Qb),d(r(po),{to:"/",class:"brand","aria-label":"Anemia UI 首页"},{default:f(()=>[i[1]||(i[1]=v("span",{class:"brand__mark","aria-hidden":"true"},"A",-1)),i[2]||(i[2]=v("span",{class:"brand__name"},[M("Anemia"),v("span",null,"UI")],-1)),v("span",Yb,"v"+R(r(eo).version),1)]),_:1}),v("nav",Xb,[d(r(po),{to:"/components",class:oe(["primary-nav__link",{"is-active":o.value}])},{default:f(()=>[...i[3]||(i[3]=[M(" 组件文档 ",-1)])]),_:1},8,["class"]),d(r(po),{to:"/design/colors",class:oe(["primary-nav__link",{"is-active":s.value}])},{default:f(()=>[...i[4]||(i[4]=[M(" 设计规范 ",-1)])]),_:1},8,["class"])]),v("div",Zb,[v("a",{href:r(eo).github,class:"icon-link",target:"_blank",rel:"noopener noreferrer","aria-label":"GitHub 仓库",title:"GitHub"},[d(r(Lt),{name:"github",size:18})],8,eM),d(Wb)])])]))}}),nM=de(tM,[["__scopeId","data-v-15ced153"]]),ma=[{id:"basic",title:"基础控件",english:"Basic Controls",description:"直接接收输入或触发操作的基础交互元素。"},{id:"display",title:"展示元素",english:"Display",description:"以文本、状态、身份、分类与分隔表达信息，不承载主要输入。"},{id:"feedback",title:"反馈提示",english:"Feedback",description:"向用户传达系统状态、结果或需要关注的信息。"},{id:"navigation",title:"导航与切换",english:"Navigation",description:"在视图、面板或页面层级之间切换。"},{id:"container",title:"容器与布局",english:"Containers & Layout",description:"组织内容结构，承载其他组件。"},{id:"data",title:"数据展示",english:"Data Display",description:"以结构化方式呈现数据集合或记录。"},{id:"overlay",title:"浮层与交互",english:"Overlays",description:"需要浮层、遮罩、焦点限制或关闭语义的交互。"},{id:"form",title:"表单与复合",english:"Forms & Composite",description:"需要表单上下文、校验或跨组件状态协作的复合组件。"}],hz=Object.fromEntries(ma.map(e=>[e.id,e])),oM={class:"demo-stack",style:{"max-width":"560px"}},sM={class:"demo-hint"},aM=C({__name:"Closable",setup(e){const t=A(!0),n=A(0);function o(){t.value=!1,n.value+=1}function s(){t.value=!0}return(a,i)=>(g(),y("div",oM,[t.value?(g(),ke(r(Dt),{key:0,type:"info",title:"可关闭提示",closable:"",onClose:o},{default:f(()=>[...i[0]||(i[0]=[M(" 关闭后组件会隐藏自身，并通过 close 事件通知父级。 ",-1)])]),_:1})):(g(),ke(r(I),{key:1,size:"small",type:"outline",onClick:s},{default:f(()=>[...i[1]||(i[1]=[M("重新显示",-1)])]),_:1})),v("p",sM,"已关闭 "+R(n.value)+" 次。",1)]))}}),iM=`<script setup lang="ts">
import { MAlert, MButton } from 'anemia-ui'
import { ref } from 'vue'

const visible = ref(true)
const closedCount = ref(0)

function close(): void {
  visible.value = false
  closedCount.value += 1
}

function restore(): void {
  visible.value = true
}
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert v-if="visible" type="info" title="可关闭提示" closable @close="close">
      关闭后组件会隐藏自身，并通过 close 事件通知父级。
    </MAlert>
    <MButton v-else size="small" type="outline" @click="restore">重新显示</MButton>
    <p class="demo-hint">已关闭 {{ closedCount }} 次。</p>
  </div>
</template>
`,lM=`<script setup>
import { MAlert, MButton } from 'anemia-ui'
import { ref } from 'vue'
const visible = ref(true)
const closedCount = ref(0)
function close() {
  visible.value = false
  closedCount.value += 1
}
function restore() {
  visible.value = true
}
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert v-if="visible" type="info" title="可关闭提示" closable @close="close">
      关闭后组件会隐藏自身，并通过 close 事件通知父级。
    </MAlert>
    <MButton v-else size="small" type="outline" @click="restore">重新显示</MButton>
    <p class="demo-hint">已关闭 {{ closedCount }} 次。</p>
  </div>
</template>
`,rM={class:"demo-stack",style:{"max-width":"560px"}},dM=C({__name:"Slots",setup(e){return(t,n)=>(g(),y("div",rM,[d(r(Dt),{type:"info"},{icon:f(()=>[d(r(Lt),{name:"info",size:18})]),title:f(()=>[...n[0]||(n[0]=[M("自定义图标与标题",-1)])]),default:f(()=>[n[1]||(n[1]=v("p",null,"默认插槽可以承载富文本内容，例如链接、列表或表单说明。",-1)),n[2]||(n[2]=v("ul",{class:"alert-list"},[v("li",null,"图标来自统一的 MIcon 接口。"),v("li",null,"标题与描述均可以通过插槽覆盖。")],-1))]),_:1}),d(r(Dt),{type:"warning",title:"使用默认图标"},{default:f(()=>[...n[3]||(n[3]=[M(" 不传 ",-1),v("code",null,"#icon",-1),M(" 时，组件会根据 type 自动选择图标。 ",-1)])]),_:1})]))}}),cM=de(dM,[["__scopeId","data-v-0f6ffcf0"]]),uM=`<script setup lang="ts">
import { MAlert, MIcon } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert type="info">
      <template #icon>
        <MIcon name="info" :size="18" />
      </template>
      <template #title>自定义图标与标题</template>
      <p>默认插槽可以承载富文本内容，例如链接、列表或表单说明。</p>
      <ul class="alert-list">
        <li>图标来自统一的 MIcon 接口。</li>
        <li>标题与描述均可以通过插槽覆盖。</li>
      </ul>
    </MAlert>
    <MAlert type="warning" title="使用默认图标">
      不传 <code>#icon</code> 时，组件会根据 type 自动选择图标。
    </MAlert>
  </div>
</template>

<style scoped>
.alert-list {
  margin: 8px 0 0;
  padding-left: 18px;
  list-style: disc;
  color: var(--m-color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}

.alert-list li + li {
  margin-top: 2px;
}
</style>
`,pM=`<script setup>
import { MAlert, MIcon } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert type="info">
      <template #icon>
        <MIcon name="info" :size="18" />
      </template>
      <template #title>自定义图标与标题</template>
      <p>默认插槽可以承载富文本内容，例如链接、列表或表单说明。</p>
      <ul class="alert-list">
        <li>图标来自统一的 MIcon 接口。</li>
        <li>标题与描述均可以通过插槽覆盖。</li>
      </ul>
    </MAlert>
    <MAlert type="warning" title="使用默认图标">
      不传 <code>#icon</code> 时，组件会根据 type 自动选择图标。
    </MAlert>
  </div>
</template>

<style scoped>
.alert-list {
  margin: 8px 0 0;
  padding-left: 18px;
  list-style: disc;
  color: var(--m-color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}

.alert-list li + li {
  margin-top: 2px;
}
</style>
`,mM={class:"demo-stack",style:{"max-width":"560px"}},fM=C({__name:"TitleDesc",setup(e){return(t,n)=>(g(),y("div",mM,[d(r(Dt),{type:"success",title:"发布完成",description:"v0.1.0 已构建完成，可以前往 npm 查看产物。"}),d(r(Dt),{type:"info",title:"无图标提示",description:"通过 showIcon 关闭图标，适合紧凑的说明区域。","show-icon":!1}),d(r(Dt),{type:"warning",title:"仅标题"})]))}}),vM=`<script setup lang="ts">
import { MAlert } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert
      type="success"
      title="发布完成"
      description="v0.1.0 已构建完成，可以前往 npm 查看产物。"
    />
    <MAlert
      type="info"
      title="无图标提示"
      description="通过 showIcon 关闭图标，适合紧凑的说明区域。"
      :show-icon="false"
    />
    <MAlert type="warning" title="仅标题" />
  </div>
</template>
`,gM=`<script setup>
import { MAlert } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert
      type="success"
      title="发布完成"
      description="v0.1.0 已构建完成，可以前往 npm 查看产物。"
    />
    <MAlert
      type="info"
      title="无图标提示"
      description="通过 showIcon 关闭图标，适合紧凑的说明区域。"
      :show-icon="false"
    />
    <MAlert type="warning" title="仅标题" />
  </div>
</template>
`,hM={class:"demo-stack",style:{"max-width":"560px"}},yM=C({__name:"Types",setup(e){return(t,n)=>(g(),y("div",hM,[d(r(Dt),{type:"info",title:"信息提示"},{default:f(()=>[...n[0]||(n[0]=[M("这里是补充说明，用于解释当前上下文。",-1)])]),_:1}),d(r(Dt),{type:"success",title:"保存成功"},{default:f(()=>[...n[1]||(n[1]=[M("你的修改已经同步到设计系统。",-1)])]),_:1}),d(r(Dt),{type:"warning",title:"需要注意"},{default:f(()=>[...n[2]||(n[2]=[M("部分 Token 将在下个版本重命名。",-1)])]),_:1}),d(r(Dt),{type:"error",title:"构建失败"},{default:f(()=>[...n[3]||(n[3]=[M("请检查 TypeScript 类型错误后重试。",-1)])]),_:1})]))}}),bM=`<script setup lang="ts">
import { MAlert } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert type="info" title="信息提示">这里是补充说明，用于解释当前上下文。</MAlert>
    <MAlert type="success" title="保存成功">你的修改已经同步到设计系统。</MAlert>
    <MAlert type="warning" title="需要注意">部分 Token 将在下个版本重命名。</MAlert>
    <MAlert type="error" title="构建失败">请检查 TypeScript 类型错误后重试。</MAlert>
  </div>
</template>
`,MM=`<script setup>
import { MAlert } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MAlert type="info" title="信息提示">这里是补充说明，用于解释当前上下文。</MAlert>
    <MAlert type="success" title="保存成功">你的修改已经同步到设计系统。</MAlert>
    <MAlert type="warning" title="需要注意">部分 Token 将在下个版本重命名。</MAlert>
    <MAlert type="error" title="构建失败">请检查 TypeScript 类型错误后重试。</MAlert>
  </div>
</template>
`,_M={name:"alert",category:"feedback",title:"Alert 提示框",summary:"用克制的色块与图标展示信息、成功、警告或错误提示。",description:"提示框用于传递与当前上下文相关的反馈。信息与成功使用 status 语义，警告与错误使用 alert 语义；颜色只是辅助，标题文本需要清楚说明发生了什么。",status:"stable",since:"0.1.0",keywords:["alert","提示","警告","错误","反馈"],sections:[{id:"types",title:"提示类型",description:"四种类型共享布局与排版，仅语义色与图标变化。",demo:yM,code:bM,codeJs:MM},{id:"title-description",title:"标题与描述",description:"title 与 description 提供常见组合；showIcon 可关闭图标以适应紧凑区域。",demo:fM,code:vM,codeJs:gM},{id:"closable",title:"可关闭提示",description:"closable 显示关闭按钮，点击后组件隐藏自身并触发 close 事件；父级可以用 v-if 重新显示。",demo:aM,code:iM,codeJs:lM},{id:"slots",title:"自定义内容",description:"icon、title 与默认插槽可以组合出富内容提示，同时保留统一的容器样式。",demo:cM,code:uM,codeJs:pM}],api:[{id:"alert-api",title:"MAlert",props:[{name:"type",type:"'info' | 'success' | 'warning' | 'error'",defaultValue:"'info'",description:"提示语义与配色。"},{name:"title",type:"string",defaultValue:"—",description:"标题文本；#title 插槽优先。"},{name:"description",type:"string",defaultValue:"—",description:"描述文本；默认插槽优先。"},{name:"closable",type:"boolean",defaultValue:"false",description:"显示关闭按钮。"},{name:"showIcon",type:"boolean",defaultValue:"true",description:"是否显示语义图标。"},{name:"closeLabel",type:"string",defaultValue:"'关闭提示'",description:"关闭按钮的无障碍标签。"}],events:[{name:"close",type:"(event: MouseEvent) => void",description:"点击关闭按钮时触发。"}],slots:[{name:"default",type:"—",description:"正文内容，优先于 description。"},{name:"title",type:"—",description:"自定义标题，优先于 title。"},{name:"icon",type:"—",description:"自定义前置图标。"}]}],notes:['warning 与 error 使用 role="alert"，info 与 success 使用 role="status"。',"关闭状态保存在组件内部；需要重新显示时请销毁并重建组件（例如切换 key 或 v-if）。","错误提示应说明原因与下一步操作，避免只写「出错了」。","图标默认来自统一 MIcon 注册表，不要混用其他图标库。"]},wM={class:"demo-stack"},kM={class:"demo-row"},xM={class:"demo-hint"},CM=C({__name:"Fallback",setup(e){const t=A(0);function n(){t.value+=1}return(o,s)=>(g(),y("div",wM,[v("div",kM,[d(r(Je),{src:"/avatars/not-found.svg",name:"林安",size:"large",onError:n}),d(r(Je),{src:"/avatars/not-found.svg",name:"Anemia UI",onError:n}),d(r(Je),{src:"/avatars/not-found.svg",onError:n},{fallback:f(()=>[d(r(Lt),{name:"user",size:18})]),_:1})]),v("p",xM,"图片加载失败次数："+R(t.value)+"，失败后回退到文字或占位内容。",1)]))}}),BM=`<script setup lang="ts">
import { MAvatar, MIcon } from 'anemia-ui'
import { ref } from 'vue'

const failures = ref(0)

function handleError(): void {
  failures.value += 1
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MAvatar src="/avatars/not-found.svg" name="林安" size="large" @error="handleError" />
      <MAvatar src="/avatars/not-found.svg" name="Anemia UI" @error="handleError" />
      <MAvatar src="/avatars/not-found.svg" @error="handleError">
        <template #fallback>
          <MIcon name="user" :size="18" />
        </template>
      </MAvatar>
    </div>
    <p class="demo-hint">图片加载失败次数：{{ failures }}，失败后回退到文字或占位内容。</p>
  </div>
</template>
`,$M=`<script setup>
import { MAvatar, MIcon } from 'anemia-ui'
import { ref } from 'vue'
const failures = ref(0)
function handleError() {
  failures.value += 1
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MAvatar src="/avatars/not-found.svg" name="林安" size="large" @error="handleError" />
      <MAvatar src="/avatars/not-found.svg" name="Anemia UI" @error="handleError" />
      <MAvatar src="/avatars/not-found.svg" @error="handleError">
        <template #fallback>
          <MIcon name="user" :size="18" />
        </template>
      </MAvatar>
    </div>
    <p class="demo-hint">图片加载失败次数：{{ failures }}，失败后回退到文字或占位内容。</p>
  </div>
</template>
`;function jl(e){return`/anemia-ui-docs/${e.replace(/^\/+/,"")}`}const VM={class:"demo-row"},TM=C({__name:"Image",setup(e){const t=jl("/avatars/avatar-1.webp"),n=jl("/avatars/avatar-2.webp");return(o,s)=>(g(),y("div",VM,[d(r(Je),{src:r(t),alt:"林安的头像",size:"large"},null,8,["src"]),d(r(Je),{src:r(n),alt:"Alex 的头像",size:"medium"},null,8,["src"]),d(r(Je),{src:r(t),alt:"林安的头像",shape:"rounded"},null,8,["src"])]))}}),IM=`<script setup lang="ts">
import { MAvatar } from 'anemia-ui'

const avatar1 = '/avatars/avatar-1.webp'
const avatar2 = '/avatars/avatar-2.webp'
<\/script>

<template>
  <div class="demo-row">
    <MAvatar :src="avatar1" alt="林安的头像" size="large" />
    <MAvatar :src="avatar2" alt="Alex 的头像" size="medium" />
    <MAvatar :src="avatar1" alt="林安的头像" shape="rounded" />
  </div>
</template>
`,SM=`<script setup>
import { MAvatar } from 'anemia-ui'
const avatar1 = '/avatars/avatar-1.webp'
const avatar2 = '/avatars/avatar-2.webp'
<\/script>

<template>
  <div class="demo-row">
    <MAvatar :src="avatar1" alt="林安的头像" size="large" />
    <MAvatar :src="avatar2" alt="Alex 的头像" size="medium" />
    <MAvatar :src="avatar1" alt="林安的头像" shape="rounded" />
  </div>
</template>
`,zM={class:"demo-stack"},AM={class:"demo-row"},DM={class:"demo-row"},EM=C({__name:"Sizes",setup(e){return(t,n)=>(g(),y("div",zM,[v("div",AM,[d(r(Je),{name:"S",size:"small"}),d(r(Je),{name:"M",size:"medium"}),d(r(Je),{name:"L",size:"large"})]),v("div",DM,[d(r(Je),{name:"Circle",shape:"circle",size:"large"}),d(r(Je),{name:"Rounded",shape:"rounded",size:"large"})])]))}}),PM=`<script setup lang="ts">
import { MAvatar } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MAvatar name="S" size="small" />
      <MAvatar name="M" size="medium" />
      <MAvatar name="L" size="large" />
    </div>
    <div class="demo-row">
      <MAvatar name="Circle" shape="circle" size="large" />
      <MAvatar name="Rounded" shape="rounded" size="large" />
    </div>
  </div>
</template>
`,RM=`<script setup>
import { MAvatar } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MAvatar name="S" size="small" />
      <MAvatar name="M" size="medium" />
      <MAvatar name="L" size="large" />
    </div>
    <div class="demo-row">
      <MAvatar name="Circle" shape="circle" size="large" />
      <MAvatar name="Rounded" shape="rounded" size="large" />
    </div>
  </div>
</template>
`,OM={class:"demo-row"},LM=C({__name:"Text",setup(e){return(t,n)=>(g(),y("div",OM,[d(r(Je),{name:"Anemia UI",size:"large"}),d(r(Je),{name:"张三"}),d(r(Je),{name:"Li Hua"}),d(r(Je),{name:"林安",shape:"rounded"}),d(r(Je))]))}}),FM=`<script setup lang="ts">
import { MAvatar } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MAvatar name="Anemia UI" size="large" />
    <MAvatar name="张三" />
    <MAvatar name="Li Hua" />
    <MAvatar name="林安" shape="rounded" />
    <MAvatar />
  </div>
</template>
`,NM=`<script setup>
import { MAvatar } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MAvatar name="Anemia UI" size="large" />
    <MAvatar name="张三" />
    <MAvatar name="Li Hua" />
    <MAvatar name="林安" shape="rounded" />
    <MAvatar />
  </div>
</template>
`,JM={name:"avatar",category:"display",title:"Avatar 头像",summary:"展示用户或实体形象，支持图片、文字缩写、占位与加载失败回退。",description:"头像用最小的视觉面积表达身份。图片加载失败时会自动回退到文字缩写或图标；图片本身使用 object-fit: cover，并保留统一的形状与尺寸。",status:"stable",since:"0.1.0",keywords:["avatar","头像","用户","图片","fallback"],sections:[{id:"image",title:"图片头像",description:"传入 src 与 alt；alt 会作为整个头像的无障碍名称。",demo:TM,code:IM,codeJs:SM},{id:"text",title:"文字头像",description:"name 会生成文字缩写：中文取前两个字，英文按空格取首字母；不提供内容时显示占位图标。",demo:LM,code:FM,codeJs:NM},{id:"sizes",title:"尺寸与形状",description:"三档尺寸与圆形、圆角矩形两种形状，均可与 Badge 组合使用。",demo:EM,code:PM,codeJs:RM},{id:"fallback",title:"加载失败回退",description:"图片加载失败时触发 error 事件并回退到 name 缩写；#fallback 插槽可以完全自定义占位内容。",demo:CM,code:BM,codeJs:$M}],api:[{id:"avatar-api",title:"MAvatar",props:[{name:"src",type:"string",defaultValue:"—",description:"图片地址。加载失败时自动回退。"},{name:"alt",type:"string",defaultValue:"—",description:"无障碍名称；缺省时依次使用 name 与「头像」。"},{name:"name",type:"string",defaultValue:"—",description:"用于生成文字缩写与回退名称。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"头像尺寸，对应 28px / 36px / 48px。"},{name:"shape",type:"'circle' | 'rounded'",defaultValue:"'circle'",description:"头像形状。"},{name:"draggable",type:"boolean",defaultValue:"false",description:"是否允许拖拽头像图片。默认禁止，避免长按后拖出图片虚影；同时取消 dragstart 默认行为。"}],events:[{name:"error",type:"(event: Event) => void",description:"图片加载失败时触发。"}],slots:[{name:"fallback",type:"—",description:"自定义图片缺失时的占位内容。"}]}],notes:['根元素使用 role="img" 与 aria-label，图片自身 alt 为空，避免重复朗读。','图片使用 loading="lazy" 与 decoding="async"，长列表中可以减少初始加载成本。',"更换 src 后会自动重置失败状态，重新尝试加载。",'图片默认不可拖拽：draggable 为 false 时图片带有 draggable="false"，dragstart 也会被取消，避免长按拖出虚影。',"头像整体设置了 user-select: none 与 -webkit-user-drag: none，文本缩写同样不会被误选中。","文字缩写只是视觉占位，不应作为业务身份的唯一标识。"]},GM={class:"demo-row"},UM=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",GM,[d(r(at),{count:5}),d(r(at),{count:12,color:"#0f766e"}),d(r(at),{count:3},{default:f(()=>[d(r(Je),{name:"Anemia UI"})]),_:1}),d(r(at),{count:8},{default:f(()=>[d(r(Je),{name:"林安",size:"large"})]),_:1})]))}}),HM=`<script setup lang="ts">
import { MAvatar, MBadge } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MBadge :count="5" />
    <MBadge :count="12" color="#0f766e" />
    <MBadge :count="3">
      <MAvatar name="Anemia UI" />
    </MBadge>
    <MBadge :count="8">
      <MAvatar name="林安" size="large" />
    </MBadge>
  </div>
</template>
`,jM=`<script setup>
import { MAvatar, MBadge } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MBadge :count="5" />
    <MBadge :count="12" color="#0f766e" />
    <MBadge :count="3">
      <MAvatar name="Anemia UI" />
    </MBadge>
    <MBadge :count="8">
      <MAvatar name="林安" size="large" />
    </MBadge>
  </div>
</template>
`,WM={class:"demo-row"},qM=C({__name:"Dot",setup(e){return(t,n)=>(g(),y("div",WM,[d(r(at),{dot:"","aria-label":"有新内容"},{default:f(()=>[d(r(Je),{name:"Anemia UI"})]),_:1}),d(r(at),{dot:"",color:"#0f766e","aria-label":"在线"},{default:f(()=>[d(r(Je),{name:"林安"})]),_:1}),d(r(at),{dot:"","aria-label":"待处理"}),d(r(at),{dot:"",color:"#e0a030","aria-label":"处理中"})]))}}),KM=`<script setup lang="ts">
import { MAvatar, MBadge } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MBadge dot aria-label="有新内容">
      <MAvatar name="Anemia UI" />
    </MBadge>
    <MBadge dot color="#0f766e" aria-label="在线">
      <MAvatar name="林安" />
    </MBadge>
    <MBadge dot aria-label="待处理" />
    <MBadge dot color="#e0a030" aria-label="处理中" />
  </div>
</template>
`,QM=`<script setup>
import { MAvatar, MBadge } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MBadge dot aria-label="有新内容">
      <MAvatar name="Anemia UI" />
    </MBadge>
    <MBadge dot color="#0f766e" aria-label="在线">
      <MAvatar name="林安" />
    </MBadge>
    <MBadge dot aria-label="待处理" />
    <MBadge dot color="#e0a030" aria-label="处理中" />
  </div>
</template>
`,YM={class:"demo-stack"},XM={class:"demo-row"},ZM=C({__name:"Hidden",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",YM,[d(r(Ot),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),label:"隐藏徽标"},null,8,["modelValue"]),v("div",XM,[d(r(at),{count:8,hidden:!!t.value},{default:f(()=>[d(r(Je),{name:"Anemia UI"})]),_:1},8,["hidden"]),d(r(at),{count:99,hidden:!!t.value,color:"#7c3aed"},{default:f(()=>[d(r(Je),{name:"林安"})]),_:1},8,["hidden"])]),o[1]||(o[1]=v("p",{class:"demo-hint"},"hidden 为 true 时只渲染默认插槽内容。",-1))]))}}),e1=`<script setup lang="ts">
import { MAvatar, MBadge, MSwitch, type SwitchValue } from 'anemia-ui'
import { ref } from 'vue'

const hidden = ref<SwitchValue>(false)
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="hidden" label="隐藏徽标" />
    <div class="demo-row">
      <MBadge :count="8" :hidden="Boolean(hidden)">
        <MAvatar name="Anemia UI" />
      </MBadge>
      <MBadge :count="99" :hidden="Boolean(hidden)" color="#7c3aed">
        <MAvatar name="林安" />
      </MBadge>
    </div>
    <p class="demo-hint">hidden 为 true 时只渲染默认插槽内容。</p>
  </div>
</template>
`,t1=`<script setup>
import { MAvatar, MBadge, MSwitch } from 'anemia-ui'
import { ref } from 'vue'
const hidden = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="hidden" label="隐藏徽标" />
    <div class="demo-row">
      <MBadge :count="8" :hidden="Boolean(hidden)">
        <MAvatar name="Anemia UI" />
      </MBadge>
      <MBadge :count="99" :hidden="Boolean(hidden)" color="#7c3aed">
        <MAvatar name="林安" />
      </MBadge>
    </div>
    <p class="demo-hint">hidden 为 true 时只渲染默认插槽内容。</p>
  </div>
</template>
`,n1={class:"demo-row"},o1=C({__name:"Max",setup(e){return(t,n)=>(g(),y("div",n1,[d(r(at),{count:8,max:9}),d(r(at),{count:120,max:99}),d(r(at),{count:120,max:9}),d(r(at),{count:0,"show-zero":""})]))}}),s1=`<script setup lang="ts">
import { MBadge } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MBadge :count="8" :max="9" />
    <MBadge :count="120" :max="99" />
    <MBadge :count="120" :max="9" />
    <MBadge :count="0" show-zero />
  </div>
</template>
`,a1=`<script setup>
import { MBadge } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MBadge :count="8" :max="9" />
    <MBadge :count="120" :max="99" />
    <MBadge :count="120" :max="9" />
    <MBadge :count="0" show-zero />
  </div>
</template>
`,i1={name:"badge",category:"display",title:"Badge 徽标",summary:"在头像或图标上展示数字、红点或自定义状态标记。",description:"徽标用于提示未读数量或状态。数字徽标会限制最大展示值，小红点用于无法量化的提醒；两者都可以包裹默认插槽，也可以独立使用。",status:"stable",since:"0.1.0",keywords:["badge","徽标","红点","未读","count"],sections:[{id:"basic",title:"基础用法",description:"有默认插槽时，徽标定位在内容右上角；没有插槽时独立渲染。",demo:UM,code:HM,codeJs:jM},{id:"max",title:"最大值",description:"超过 max 时显示 `${max}+`；count 为 0 时默认隐藏，可通过 showZero 显示。",demo:o1,code:s1,codeJs:a1},{id:"dot",title:"小红点",description:"dot 忽略 count，仅展示状态点；需要为没有文本的状态点提供 ariaLabel。",demo:qM,code:KM,codeJs:QM},{id:"hidden",title:"隐藏与自定义颜色",description:"hidden 完全隐藏徽标但保留默认插槽内容；color 修改徽标底色。",demo:ZM,code:e1,codeJs:t1}],api:[{id:"badge-api",title:"MBadge",props:[{name:"count",type:"number",defaultValue:"—",description:"数字徽标的值。"},{name:"max",type:"number",defaultValue:"99",description:"最大展示值，超出时显示 `${max}+`。"},{name:"dot",type:"boolean",defaultValue:"false",description:"显示为状态点，忽略 count。"},{name:"color",type:"string",defaultValue:"—",description:"自定义徽标背景色。"},{name:"hidden",type:"boolean",defaultValue:"false",description:"隐藏徽标内容，保留默认插槽。"},{name:"showZero",type:"boolean",defaultValue:"false",description:"count 为 0 时仍然展示。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"徽标的无障碍描述；dot 模式建议提供。"}],events:[],slots:[{name:"default",type:"—",description:"被徽标标记的内容。"}]}],notes:["count 为 0 且未设置 showZero 时不会渲染徽标内容。","dot 模式没有可见文本，应通过 ariaLabel 说明含义。","自定义 color 时文字颜色使用 on-danger Token，请选择对比度足够的背景。","包裹内容时徽标绝对定位在右上角，父容器不应设置 overflow: hidden，否则可能被裁剪。"]},l1={class:"demo-stack"},r1=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",l1,[d(r(qo),null,{default:f(()=>[d(r(_t),{href:"/"},{default:f(()=>[...n[0]||(n[0]=[M("首页",-1)])]),_:1}),d(r(_t),{href:"/components"},{default:f(()=>[...n[1]||(n[1]=[M("组件",-1)])]),_:1}),d(r(_t),{current:""},{default:f(()=>[...n[2]||(n[2]=[M("面包屑",-1)])]),_:1})]),_:1}),n[3]||(n[3]=v("p",{class:"demo-hint"}," 当前页需要显式设置 current，组件不会根据「最后一项」猜测；分隔符由每个子项渲染。 ",-1))]))}}),d1=`<script setup lang="ts">
import { MBreadcrumb, MBreadcrumbItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MBreadcrumb>
      <MBreadcrumbItem href="/">首页</MBreadcrumbItem>
      <MBreadcrumbItem href="/components">组件</MBreadcrumbItem>
      <MBreadcrumbItem current>面包屑</MBreadcrumbItem>
    </MBreadcrumb>
    <p class="demo-hint">
      当前页需要显式设置 current，组件不会根据「最后一项」猜测；分隔符由每个子项渲染。
    </p>
  </div>
</template>
`,c1=`<script setup>
import { MBreadcrumb, MBreadcrumbItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MBreadcrumb>
      <MBreadcrumbItem href="/">首页</MBreadcrumbItem>
      <MBreadcrumbItem href="/components">组件</MBreadcrumbItem>
      <MBreadcrumbItem current>面包屑</MBreadcrumbItem>
    </MBreadcrumb>
    <p class="demo-hint">
      当前页需要显式设置 current，组件不会根据「最后一项」猜测；分隔符由每个子项渲染。
    </p>
  </div>
</template>
`,u1={class:"demo-stack"},p1=C({__name:"Separator",setup(e){return(t,n)=>(g(),y("div",u1,[d(r(qo),{separator:">"},{default:f(()=>[d(r(_t),{href:"/"},{default:f(()=>[...n[0]||(n[0]=[M("首页",-1)])]),_:1}),d(r(_t),{href:"/components"},{default:f(()=>[...n[1]||(n[1]=[M("组件",-1)])]),_:1}),d(r(_t),{current:""},{default:f(()=>[...n[2]||(n[2]=[M("面包屑",-1)])]),_:1})]),_:1}),d(r(qo),{separator:"·"},{default:f(()=>[d(r(_t),{href:"/"},{default:f(()=>[...n[3]||(n[3]=[M("文档",-1)])]),_:1}),d(r(_t),{href:"/design/colors"},{default:f(()=>[...n[4]||(n[4]=[M("设计",-1)])]),_:1}),d(r(_t),{current:""},{default:f(()=>[...n[5]||(n[5]=[M("颜色",-1)])]),_:1})]),_:1}),n[6]||(n[6]=v("p",{class:"demo-hint"}," separator 通过 provide / inject 下发给子项，默认是「/」；最后一项的分隔符由 CSS 隐藏。 ",-1))]))}}),m1=`<script setup lang="ts">
import { MBreadcrumb, MBreadcrumbItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MBreadcrumb separator=">">
      <MBreadcrumbItem href="/">首页</MBreadcrumbItem>
      <MBreadcrumbItem href="/components">组件</MBreadcrumbItem>
      <MBreadcrumbItem current>面包屑</MBreadcrumbItem>
    </MBreadcrumb>

    <MBreadcrumb separator="·">
      <MBreadcrumbItem href="/">文档</MBreadcrumbItem>
      <MBreadcrumbItem href="/design/colors">设计</MBreadcrumbItem>
      <MBreadcrumbItem current>颜色</MBreadcrumbItem>
    </MBreadcrumb>

    <p class="demo-hint">
      separator 通过 provide / inject 下发给子项，默认是「/」；最后一项的分隔符由 CSS 隐藏。
    </p>
  </div>
</template>
`,f1=`<script setup>
import { MBreadcrumb, MBreadcrumbItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MBreadcrumb separator=">">
      <MBreadcrumbItem href="/">首页</MBreadcrumbItem>
      <MBreadcrumbItem href="/components">组件</MBreadcrumbItem>
      <MBreadcrumbItem current>面包屑</MBreadcrumbItem>
    </MBreadcrumb>

    <MBreadcrumb separator="·">
      <MBreadcrumbItem href="/">文档</MBreadcrumbItem>
      <MBreadcrumbItem href="/design/colors">设计</MBreadcrumbItem>
      <MBreadcrumbItem current>颜色</MBreadcrumbItem>
    </MBreadcrumb>

    <p class="demo-hint">
      separator 通过 provide / inject 下发给子项，默认是「/」；最后一项的分隔符由 CSS 隐藏。
    </p>
  </div>
</template>
`,v1={class:"demo-stack"},g1=C({__name:"WithIcon",setup(e){return(t,n)=>(g(),y("div",v1,[d(r(qo),null,{default:f(()=>[d(r(_t),{href:"/",icon:"monitor"},{default:f(()=>[...n[0]||(n[0]=[M("工作台",-1)])]),_:1}),d(r(_t),{href:"/components",icon:"user"},{default:f(()=>[...n[1]||(n[1]=[M("成员",-1)])]),_:1}),d(r(_t),{icon:"info",current:""},{default:f(()=>[...n[2]||(n[2]=[M("详情",-1)])]),_:1})]),_:1}),n[3]||(n[3]=v("p",{class:"demo-hint"},'icon 取自统一图标注册表，并以 aria-hidden="true" 渲染，只承担装饰作用。',-1))]))}}),h1=`<script setup lang="ts">
import { MBreadcrumb, MBreadcrumbItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MBreadcrumb>
      <MBreadcrumbItem href="/" icon="monitor">工作台</MBreadcrumbItem>
      <MBreadcrumbItem href="/components" icon="user">成员</MBreadcrumbItem>
      <MBreadcrumbItem icon="info" current>详情</MBreadcrumbItem>
    </MBreadcrumb>
    <p class="demo-hint">icon 取自统一图标注册表，并以 aria-hidden="true" 渲染，只承担装饰作用。</p>
  </div>
</template>
`,y1=`<script setup>
import { MBreadcrumb, MBreadcrumbItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MBreadcrumb>
      <MBreadcrumbItem href="/" icon="monitor">工作台</MBreadcrumbItem>
      <MBreadcrumbItem href="/components" icon="user">成员</MBreadcrumbItem>
      <MBreadcrumbItem icon="info" current>详情</MBreadcrumbItem>
    </MBreadcrumb>
    <p class="demo-hint">icon 取自统一图标注册表，并以 aria-hidden="true" 渲染，只承担装饰作用。</p>
  </div>
</template>
`,b1={name:"breadcrumb",category:"navigation",title:"Breadcrumb 面包屑",summary:"用 nav > ol > li 表达页面层级，分隔符可配置，当前页通过 aria-current 声明。",description:"Breadcrumb 负责路径导航的语义与间距，不负责判断当前页：请显式给当前项设置 current。分隔符由每个 BreadcrumbItem 渲染，最后一项的分隔符通过 CSS 隐藏，因此子项换行时也不会出现多余的分隔符。",status:"stable",since:"0.6.0",keywords:["breadcrumb","面包屑","路径","导航","层级"],sections:[{id:"basic",title:"基础用法",description:"当前页显式声明 current；有 href 的中间层级渲染为原生链接。",demo:r1,code:d1,codeJs:c1},{id:"icon",title:"带图标",description:"icon 取自统一图标注册表，以 MIcon 渲染并保持装饰性（aria-hidden）。",demo:g1,code:h1,codeJs:y1},{id:"separator",title:"自定义分隔符",description:"separator 通过 provide / inject 下发给每个子项，默认是「/」。",demo:p1,code:m1,codeJs:f1}],api:[{id:"breadcrumb-api",title:"MBreadcrumb",props:[{name:"separator",type:"string",defaultValue:"'/'",description:"分隔符文本，渲染在每个 BreadcrumbItem 之后。"},{name:"ariaLabel",type:"string",defaultValue:"'面包屑'",description:"nav 的无障碍名称。"}],events:[],slots:[{name:"default",type:"—",description:"BreadcrumbItem 列表。"}]},{id:"breadcrumb-item-api",title:"MBreadcrumbItem",props:[{name:"href",type:"string",defaultValue:"—",description:"提供时渲染原生 a 元素；省略时渲染 span。"},{name:"target",type:"string",defaultValue:"—",description:"原样传给原生 a 元素的 target。"},{name:"current",type:"boolean",defaultValue:"false",description:'标记当前页；为 true 时输出 aria-current="page"。'},{name:"icon",type:"IconName",defaultValue:"—",description:"装饰性前置图标，取自统一图标注册表。"}],events:[],slots:[{name:"default",type:"—",description:"面包屑项的文案或内容。"}]}],notes:["Breadcrumb 不猜测当前页：必须由使用方在对应 BreadcrumbItem 上显式设置 current，否则不会输出 aria-current。","最后一项的分隔符由 CSS :last-child 隐藏；所有子项都会渲染分隔符，因此可以直接使用 flex-wrap 换行。","有 href 时渲染原生 a 并原样透传 target；没有 href 时渲染 span，仍可承载 current 语义。","不提供禁用语义：路径中不可用的层级应从面包屑中移除，而不是渲染成禁用项。",'图标通过 MIcon 渲染并带 aria-hidden="true"，装饰性图标不会被辅助技术朗读。',"长路径在窄屏下换行，不产生页面级横向滚动。"]},M1=C({__name:"Basic",setup(e){return(t,n)=>(g(),y(re,null,[d(r(I),null,{default:f(()=>[...n[0]||(n[0]=[M("主要按钮",-1)])]),_:1}),d(r(I),{type:"secondary"},{default:f(()=>[...n[1]||(n[1]=[M("次要按钮",-1)])]),_:1}),d(r(I),{type:"outline"},{default:f(()=>[...n[2]||(n[2]=[M("描边按钮",-1)])]),_:1})],64))}}),_1=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <MButton>主要按钮</MButton>
  <MButton type="secondary">次要按钮</MButton>
  <MButton type="outline">描边按钮</MButton>
</template>
`,w1=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <MButton>主要按钮</MButton>
  <MButton type="secondary">次要按钮</MButton>
  <MButton type="outline">描边按钮</MButton>
</template>
`,k1={class:"custom-button-demo demo-stack"},x1={class:"demo-row"},C1=C({__name:"CustomClass",setup(e){return(t,n)=>(g(),y("div",k1,[v("div",x1,[d(r(I),{class:"brand-button"},{default:f(()=>[...n[0]||(n[0]=[M("品牌主按钮",-1)])]),_:1}),d(r(I),{class:"brand-button",round:""},{default:f(()=>[...n[1]||(n[1]=[M("胶囊品牌按钮",-1)])]),_:1}),d(r(I),{class:"quiet-button",type:"outline"},{default:f(()=>[...n[2]||(n[2]=[M("安静描边按钮",-1)])]),_:1})]),n[3]||(n[3]=v("p",{class:"demo-hint"}," class 会落在原生 button 上。通过局部选择器覆盖 --m-button-* 变量与形状，不需要 !important，也不会影响点击、加载与键盘行为。 ",-1))]))}}),B1=de(C1,[["__scopeId","data-v-e733cc35"]]),$1=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="custom-button-demo demo-stack">
    <div class="demo-row">
      <MButton class="brand-button">品牌主按钮</MButton>
      <MButton class="brand-button" round>胶囊品牌按钮</MButton>
      <MButton class="quiet-button" type="outline">安静描边按钮</MButton>
    </div>
    <p class="demo-hint">
      class 会落在原生 button 上。通过局部选择器覆盖 --m-button-* 变量与形状，不需要
      !important，也不会影响点击、加载与键盘行为。
    </p>
  </div>
</template>

<style scoped lang="scss">
.custom-button-demo {
  :deep(.brand-button) {
    --m-button-bg: var(--m-color-primary-soft);
    --m-button-fg: var(--m-color-primary);
    --m-button-hover-bg: var(--m-color-primary-soft);
    --m-button-hover-fg: var(--m-color-primary);
    --m-button-active-bg: var(--m-color-primary-soft);
    --m-button-border: transparent;

    border-radius: var(--m-radius-full);
    letter-spacing: 0.04em;
  }

  :deep(.quiet-button) {
    --m-button-border: var(--m-color-divider);
    --m-button-fg: var(--m-color-text-secondary);
    --m-button-hover-bg: transparent;
    --m-button-hover-fg: var(--m-color-text-primary);

    font-size: var(--m-font-size-sm);
    letter-spacing: 0.02em;
  }
}
</style>
`,V1=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="custom-button-demo demo-stack">
    <div class="demo-row">
      <MButton class="brand-button">品牌主按钮</MButton>
      <MButton class="brand-button" round>胶囊品牌按钮</MButton>
      <MButton class="quiet-button" type="outline">安静描边按钮</MButton>
    </div>
    <p class="demo-hint">
      class 会落在原生 button 上。通过局部选择器覆盖 --m-button-* 变量与形状，不需要
      !important，也不会影响点击、加载与键盘行为。
    </p>
  </div>
</template>

<style scoped lang="scss">
.custom-button-demo {
  :deep(.brand-button) {
    --m-button-bg: var(--m-color-primary-soft);
    --m-button-fg: var(--m-color-primary);
    --m-button-hover-bg: var(--m-color-primary-soft);
    --m-button-hover-fg: var(--m-color-primary);
    --m-button-active-bg: var(--m-color-primary-soft);
    --m-button-border: transparent;

    border-radius: var(--m-radius-full);
    letter-spacing: 0.04em;
  }

  :deep(.quiet-button) {
    --m-button-border: var(--m-color-divider);
    --m-button-fg: var(--m-color-text-secondary);
    --m-button-hover-bg: transparent;
    --m-button-hover-fg: var(--m-color-text-primary);

    font-size: var(--m-font-size-sm);
    letter-spacing: 0.02em;
  }
}
</style>
`,T1={class:"demo-stack"},I1={class:"demo-row"},S1=C({__name:"Dashed",setup(e){return(t,n)=>(g(),y("div",T1,[v("div",I1,[d(r(I),{type:"dashed"},{default:f(()=>[...n[0]||(n[0]=[M("虚线按钮",-1)])]),_:1}),d(r(I),{type:"dashed",size:"small"},{default:f(()=>[...n[1]||(n[1]=[M("Small",-1)])]),_:1}),d(r(I),{type:"dashed",icon:"copy"},{default:f(()=>[...n[2]||(n[2]=[M("复制",-1)])]),_:1}),d(r(I),{type:"dashed",disabled:""},{default:f(()=>[...n[3]||(n[3]=[M("禁用",-1)])]),_:1})]),n[4]||(n[4]=v("p",{class:"demo-hint"}," 虚线按钮适合“添加”“上传”等尚未确定的占位操作；它与 outline 共享背景、hover 与焦点规则，只改变边框样式。 ",-1))]))}}),z1=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="dashed">虚线按钮</MButton>
      <MButton type="dashed" size="small">Small</MButton>
      <MButton type="dashed" icon="copy">复制</MButton>
      <MButton type="dashed" disabled>禁用</MButton>
    </div>
    <p class="demo-hint">
      虚线按钮适合“添加”“上传”等尚未确定的占位操作；它与 outline 共享背景、hover
      与焦点规则，只改变边框样式。
    </p>
  </div>
</template>
`,A1=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="dashed">虚线按钮</MButton>
      <MButton type="dashed" size="small">Small</MButton>
      <MButton type="dashed" icon="copy">复制</MButton>
      <MButton type="dashed" disabled>禁用</MButton>
    </div>
    <p class="demo-hint">
      虚线按钮适合“添加”“上传”等尚未确定的占位操作；它与 outline 共享背景、hover
      与焦点规则，只改变边框样式。
    </p>
  </div>
</template>
`,D1={class:"demo-stack"},E1={class:"demo-row"},P1=C({__name:"Ghost",setup(e){return(t,n)=>(g(),y("div",D1,[v("div",E1,[d(r(I),{type:"ghost"},{default:f(()=>[...n[0]||(n[0]=[M("无边框按钮",-1)])]),_:1}),d(r(I),{type:"ghost",icon:"copy","aria-label":"复制"}),d(r(I),{type:"ghost",round:""},{default:f(()=>[...n[1]||(n[1]=[M("胶囊无边框",-1)])]),_:1}),d(r(I),{type:"ghost",disabled:""},{default:f(()=>[...n[2]||(n[2]=[M("禁用",-1)])]),_:1})]),n[3]||(n[3]=v("p",{class:"demo-hint"}," 无边框模式移除背景与边框，只保留文字与 hover 背景，适合工具栏、行内操作和次级导航。 ",-1))]))}}),R1=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="ghost">无边框按钮</MButton>
      <MButton type="ghost" icon="copy" aria-label="复制" />
      <MButton type="ghost" round>胶囊无边框</MButton>
      <MButton type="ghost" disabled>禁用</MButton>
    </div>
    <p class="demo-hint">
      无边框模式移除背景与边框，只保留文字与 hover 背景，适合工具栏、行内操作和次级导航。
    </p>
  </div>
</template>
`,O1=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="ghost">无边框按钮</MButton>
      <MButton type="ghost" icon="copy" aria-label="复制" />
      <MButton type="ghost" round>胶囊无边框</MButton>
      <MButton type="ghost" disabled>禁用</MButton>
    </div>
    <p class="demo-hint">
      无边框模式移除背景与边框，只保留文字与 hover 背景，适合工具栏、行内操作和次级导航。
    </p>
  </div>
</template>
`,L1={class:"demo-stack"},F1=C({__name:"Group",setup(e){return(t,n)=>(g(),y("div",L1,[d(r(_s),{"aria-label":"视图切换"},{default:f(()=>[d(r(I),{type:"outline"},{default:f(()=>[...n[0]||(n[0]=[M("列表",-1)])]),_:1}),d(r(I),{type:"outline"},{default:f(()=>[...n[1]||(n[1]=[M("网格",-1)])]),_:1}),d(r(I),{type:"outline"},{default:f(()=>[...n[2]||(n[2]=[M("时间线",-1)])]),_:1})]),_:1}),d(r(_s),{size:"small","aria-label":"分页"},{default:f(()=>[d(r(I),{type:"outline"},{default:f(()=>[...n[3]||(n[3]=[M("上一页",-1)])]),_:1}),d(r(I),{type:"outline"},{default:f(()=>[...n[4]||(n[4]=[M("下一页",-1)])]),_:1})]),_:1}),d(r(_s),{"aria-label":"快捷操作"},{default:f(()=>[d(r(I),{type:"secondary",icon:"copy","aria-label":"复制"}),d(r(I),{type:"secondary",icon:"check","aria-label":"标记完成"}),d(r(I),{type:"secondary",icon:"close","aria-label":"删除"})]),_:1}),n[5]||(n[5]=v("p",{class:"demo-hint"},' MButtonGroup 负责共享尺寸、合并相邻边框并提供 role="group"；每个按钮仍可单独设置 size、type 与图标。 ',-1))]))}}),N1=`<script setup lang="ts">
import { MButton, MButtonGroup } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MButtonGroup aria-label="视图切换">
      <MButton type="outline">列表</MButton>
      <MButton type="outline">网格</MButton>
      <MButton type="outline">时间线</MButton>
    </MButtonGroup>

    <MButtonGroup size="small" aria-label="分页">
      <MButton type="outline">上一页</MButton>
      <MButton type="outline">下一页</MButton>
    </MButtonGroup>

    <MButtonGroup aria-label="快捷操作">
      <MButton type="secondary" icon="copy" aria-label="复制" />
      <MButton type="secondary" icon="check" aria-label="标记完成" />
      <MButton type="secondary" icon="close" aria-label="删除" />
    </MButtonGroup>

    <p class="demo-hint">
      MButtonGroup 负责共享尺寸、合并相邻边框并提供 role="group"；每个按钮仍可单独设置 size、type
      与图标。
    </p>
  </div>
</template>
`,J1=`<script setup>
import { MButton, MButtonGroup } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MButtonGroup aria-label="视图切换">
      <MButton type="outline">列表</MButton>
      <MButton type="outline">网格</MButton>
      <MButton type="outline">时间线</MButton>
    </MButtonGroup>

    <MButtonGroup size="small" aria-label="分页">
      <MButton type="outline">上一页</MButton>
      <MButton type="outline">下一页</MButton>
    </MButtonGroup>

    <MButtonGroup aria-label="快捷操作">
      <MButton type="secondary" icon="copy" aria-label="复制" />
      <MButton type="secondary" icon="check" aria-label="标记完成" />
      <MButton type="secondary" icon="close" aria-label="删除" />
    </MButtonGroup>

    <p class="demo-hint">
      MButtonGroup 负责共享尺寸、合并相邻边框并提供 role="group"；每个按钮仍可单独设置 size、type
      与图标。
    </p>
  </div>
</template>
`,G1=C({__name:"Icons",setup(e){return(t,n)=>(g(),y(re,null,[d(r(I),{icon:"search","aria-label":"搜索"}),d(r(I),{icon:"copy"},{default:f(()=>[...n[0]||(n[0]=[M("复制内容",-1)])]),_:1}),d(r(I),{type:"outline",icon:"arrow-right"},{default:f(()=>[...n[1]||(n[1]=[M("下一步",-1)])]),_:1}),d(r(I),{type:"ghost",icon:"check"},{default:f(()=>[...n[2]||(n[2]=[M("已完成",-1)])]),_:1}),d(r(I),null,{icon:f(()=>[d(r(Lt),{name:"github",size:16})]),default:f(()=>[n[3]||(n[3]=M(" GitHub ",-1))]),_:1})],64))}}),U1=`<script setup lang="ts">
import { MButton, MIcon } from 'anemia-ui'
<\/script>

<template>
  <MButton icon="search" aria-label="搜索" />
  <MButton icon="copy">复制内容</MButton>
  <MButton type="outline" icon="arrow-right">下一步</MButton>
  <MButton type="ghost" icon="check">已完成</MButton>
  <MButton>
    <template #icon>
      <MIcon name="github" :size="16" />
    </template>
    GitHub
  </MButton>
</template>
`,H1=`<script setup>
import { MButton, MIcon } from 'anemia-ui'
<\/script>

<template>
  <MButton icon="search" aria-label="搜索" />
  <MButton icon="copy">复制内容</MButton>
  <MButton type="outline" icon="arrow-right">下一步</MButton>
  <MButton type="ghost" icon="check">已完成</MButton>
  <MButton>
    <template #icon>
      <MIcon name="github" :size="16" />
    </template>
    GitHub
  </MButton>
</template>
`,j1={class:"demo-stack"},W1={class:"demo-row"},q1={class:"demo-row"},K1=C({__name:"Outline",setup(e){return(t,n)=>(g(),y("div",j1,[v("div",W1,[d(r(I),{type:"outline"},{default:f(()=>[...n[0]||(n[0]=[M("默认描边",-1)])]),_:1}),d(r(I),{type:"outline",size:"small"},{default:f(()=>[...n[1]||(n[1]=[M("Small",-1)])]),_:1}),d(r(I),{type:"outline",size:"large"},{default:f(()=>[...n[2]||(n[2]=[M("Large",-1)])]),_:1}),d(r(I),{type:"outline",disabled:""},{default:f(()=>[...n[3]||(n[3]=[M("禁用",-1)])]),_:1})]),v("div",q1,[d(r(I),{type:"outline",icon:"copy"},{default:f(()=>[...n[4]||(n[4]=[M("复制",-1)])]),_:1}),d(r(I),{type:"outline",round:""},{default:f(()=>[...n[5]||(n[5]=[M("胶囊描边",-1)])]),_:1}),d(r(I),{type:"outline",loading:""},{default:f(()=>[...n[6]||(n[6]=[M("处理中",-1)])]),_:1})]),n[7]||(n[7]=v("p",{class:"demo-hint"}," 线框模式只保留 1px 边框与文字；hover / focus / disabled 与实心按钮共享同一套状态规则。 ",-1))]))}}),Q1=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="outline">默认描边</MButton>
      <MButton type="outline" size="small">Small</MButton>
      <MButton type="outline" size="large">Large</MButton>
      <MButton type="outline" disabled>禁用</MButton>
    </div>
    <div class="demo-row">
      <MButton type="outline" icon="copy">复制</MButton>
      <MButton type="outline" round>胶囊描边</MButton>
      <MButton type="outline" loading>处理中</MButton>
    </div>
    <p class="demo-hint">
      线框模式只保留 1px 边框与文字；hover / focus / disabled 与实心按钮共享同一套状态规则。
    </p>
  </div>
</template>
`,Y1=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="outline">默认描边</MButton>
      <MButton type="outline" size="small">Small</MButton>
      <MButton type="outline" size="large">Large</MButton>
      <MButton type="outline" disabled>禁用</MButton>
    </div>
    <div class="demo-row">
      <MButton type="outline" icon="copy">复制</MButton>
      <MButton type="outline" round>胶囊描边</MButton>
      <MButton type="outline" loading>处理中</MButton>
    </div>
    <p class="demo-hint">
      线框模式只保留 1px 边框与文字；hover / focus / disabled 与实心按钮共享同一套状态规则。
    </p>
  </div>
</template>
`,X1=C({__name:"Sizes",setup(e){return(t,n)=>(g(),y(re,null,[d(r(I),{size:"small"},{default:f(()=>[...n[0]||(n[0]=[M("Small",-1)])]),_:1}),d(r(I),{size:"medium"},{default:f(()=>[...n[1]||(n[1]=[M("Medium",-1)])]),_:1}),d(r(I),{size:"large"},{default:f(()=>[...n[2]||(n[2]=[M("Large",-1)])]),_:1})],64))}}),Z1=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <MButton size="small">Small</MButton>
  <MButton size="medium">Medium</MButton>
  <MButton size="large">Large</MButton>
</template>
`,e0=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <MButton size="small">Small</MButton>
  <MButton size="medium">Medium</MButton>
  <MButton size="large">Large</MButton>
</template>
`,t0={class:"demo-stack",style:{"max-width":"520px"}},n0={class:"demo-row"},o0={class:"demo-row"},s0=C({__name:"States",setup(e){return(t,n)=>(g(),y("div",t0,[v("div",n0,[d(r(I),{disabled:""},{default:f(()=>[...n[0]||(n[0]=[M("禁用按钮",-1)])]),_:1}),d(r(I),{type:"outline",disabled:""},{default:f(()=>[...n[1]||(n[1]=[M("禁用描边",-1)])]),_:1}),d(r(I),{loading:""},{default:f(()=>[...n[2]||(n[2]=[M("加载中",-1)])]),_:1}),d(r(I),{type:"secondary",loading:""},{default:f(()=>[...n[3]||(n[3]=[M("处理中",-1)])]),_:1})]),d(r(I),{block:""},{default:f(()=>[...n[4]||(n[4]=[M("Block 按钮",-1)])]),_:1}),v("div",o0,[d(r(I),{round:""},{default:f(()=>[...n[5]||(n[5]=[M("圆角按钮",-1)])]),_:1}),d(r(I),{round:"",type:"outline",size:"small"},{default:f(()=>[...n[6]||(n[6]=[M("Small pill",-1)])]),_:1})])]))}}),a0=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 520px">
    <div class="demo-row">
      <MButton disabled>禁用按钮</MButton>
      <MButton type="outline" disabled>禁用描边</MButton>
      <MButton loading>加载中</MButton>
      <MButton type="secondary" loading>处理中</MButton>
    </div>
    <MButton block>Block 按钮</MButton>
    <div class="demo-row">
      <MButton round>圆角按钮</MButton>
      <MButton round type="outline" size="small">Small pill</MButton>
    </div>
  </div>
</template>
`,i0=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 520px">
    <div class="demo-row">
      <MButton disabled>禁用按钮</MButton>
      <MButton type="outline" disabled>禁用描边</MButton>
      <MButton loading>加载中</MButton>
      <MButton type="secondary" loading>处理中</MButton>
    </div>
    <MButton block>Block 按钮</MButton>
    <div class="demo-row">
      <MButton round>圆角按钮</MButton>
      <MButton round type="outline" size="small">Small pill</MButton>
    </div>
  </div>
</template>
`,l0={class:"demo-stack"},r0={class:"demo-row"},d0=C({__name:"TextButton",setup(e){return(t,n)=>(g(),y("div",l0,[v("div",r0,[d(r(I),{type:"text"},{default:f(()=>[...n[0]||(n[0]=[M("文本按钮",-1)])]),_:1}),d(r(I),{type:"text",icon:"arrow-right"},{default:f(()=>[...n[1]||(n[1]=[M("继续",-1)])]),_:1}),d(r(I),{type:"text",round:""},{default:f(()=>[...n[2]||(n[2]=[M("返回",-1)])]),_:1}),d(r(I),{type:"text",disabled:""},{default:f(()=>[...n[3]||(n[3]=[M("禁用",-1)])]),_:1})]),n[4]||(n[4]=v("p",{class:"demo-hint"}," 文本按钮使用品牌色文字与更紧凑的横向内边距，视觉权重最低，适合表格行内操作与辅助入口。 ",-1))]))}}),c0=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="text">文本按钮</MButton>
      <MButton type="text" icon="arrow-right">继续</MButton>
      <MButton type="text" round>返回</MButton>
      <MButton type="text" disabled>禁用</MButton>
    </div>
    <p class="demo-hint">
      文本按钮使用品牌色文字与更紧凑的横向内边距，视觉权重最低，适合表格行内操作与辅助入口。
    </p>
  </div>
</template>
`,u0=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="text">文本按钮</MButton>
      <MButton type="text" icon="arrow-right">继续</MButton>
      <MButton type="text" round>返回</MButton>
      <MButton type="text" disabled>禁用</MButton>
    </div>
    <p class="demo-hint">
      文本按钮使用品牌色文字与更紧凑的横向内边距，视觉权重最低，适合表格行内操作与辅助入口。
    </p>
  </div>
</template>
`,p0=C({__name:"Types",setup(e){return(t,n)=>(g(),y(re,null,[d(r(I),{type:"primary"},{default:f(()=>[...n[0]||(n[0]=[M("Primary",-1)])]),_:1}),d(r(I),{type:"secondary"},{default:f(()=>[...n[1]||(n[1]=[M("Secondary",-1)])]),_:1}),d(r(I),{type:"outline"},{default:f(()=>[...n[2]||(n[2]=[M("Outline",-1)])]),_:1}),d(r(I),{type:"ghost"},{default:f(()=>[...n[3]||(n[3]=[M("Ghost",-1)])]),_:1}),d(r(I),{type:"dashed"},{default:f(()=>[...n[4]||(n[4]=[M("Dashed",-1)])]),_:1}),d(r(I),{type:"text"},{default:f(()=>[...n[5]||(n[5]=[M("Text",-1)])]),_:1}),d(r(I),{type:"danger"},{default:f(()=>[...n[6]||(n[6]=[M("Danger",-1)])]),_:1})],64))}}),m0=`<script setup lang="ts">
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <MButton type="primary">Primary</MButton>
  <MButton type="secondary">Secondary</MButton>
  <MButton type="outline">Outline</MButton>
  <MButton type="ghost">Ghost</MButton>
  <MButton type="dashed">Dashed</MButton>
  <MButton type="text">Text</MButton>
  <MButton type="danger">Danger</MButton>
</template>
`,f0=`<script setup>
import { MButton } from 'anemia-ui'
<\/script>

<template>
  <MButton type="primary">Primary</MButton>
  <MButton type="secondary">Secondary</MButton>
  <MButton type="outline">Outline</MButton>
  <MButton type="ghost">Ghost</MButton>
  <MButton type="dashed">Dashed</MButton>
  <MButton type="text">Text</MButton>
  <MButton type="danger">Danger</MButton>
</template>
`,v0={name:"button",category:"basic",title:"Button 按钮",summary:"触发一次操作，提供七种视觉类型、三种尺寸、按钮组以及完整的加载与禁用反馈。",description:"按钮是操作入口，而不是装饰元素。Anemia UI 的按钮使用统一的高度、圆角与状态 Token，视觉层级由类型决定：主操作使用 primary，次操作用 secondary 或 outline，低权重操作用 ghost 或 text，需要提示“尚未确定 / 可添加”时使用 dashed。按钮保留稳定的类名与 CSS Variables，因此可以在不改变交互语义的前提下继续扩展品牌样式。",status:"stable",since:"0.1.0",keywords:["button","按钮","ButtonGroup","操作","提交","虚线","文本","按钮组"],sections:[{id:"basic",title:"基础用法",description:"默认使用 primary 类型；同一区域内应只有一个主要操作。",demo:M1,code:_1,codeJs:w1},{id:"types",title:"按钮类型",description:"七种类型共享尺寸、焦点、禁用与加载状态。danger 用于不可逆操作，不应用于普通强调。",demo:p0,code:m0,codeJs:f0},{id:"outline",title:"线框模式",description:"outline 使用透明背景与 1px 强边框，适合次级操作；尺寸、图标、圆角、加载与禁用状态与其他类型完全一致。",demo:K1,code:Q1,codeJs:Y1},{id:"ghost",title:"无边框模式",description:"ghost 移除背景与边框，只保留文字和 hover 背景，适合工具栏、行内操作和低权重入口。",demo:P1,code:R1,codeJs:O1},{id:"dashed",title:"虚线按钮",description:"dashed 与 outline 共享布局和状态，仅把边框改为虚线，常用于“添加”“上传”等占位操作。",demo:S1,code:z1,codeJs:A1},{id:"text",title:"文本按钮",description:"text 使用品牌色文字与更紧凑的横向内边距，视觉权重最低，适合表格行内操作与辅助入口。",demo:d0,code:c0,codeJs:u0},{id:"group",title:"按钮组",description:'MButtonGroup 共享尺寸、合并相邻边框并提供 role="group"；单个按钮仍可覆盖 size、type 与图标。',demo:F1,code:N1,codeJs:J1},{id:"custom-class",title:"自定义 class 与样式钩子",description:"class 直接落在原生 button 上；通过覆盖 --m-button-* 变量或局部选择器即可扩展品牌样式，无需 !important。",demo:B1,code:$1,codeJs:V1},{id:"sizes",title:"尺寸",description:"尺寸统一使用 small / medium / large，对应 28px / 36px / 44px 的控件高度。",demo:X1,code:Z1,codeJs:e0},{id:"states",title:"状态",description:"禁用与加载状态都会阻止交互；loading 通过 disabled 与 aria-busy 同时向视觉和辅助技术反馈。",demo:s0,code:a0,codeJs:i0},{id:"icons",title:"图标与图标按钮",description:"图标来自统一的 MIcon 注册表，可以通过 icon 属性或 #icon 插槽传入。只有图标的按钮必须提供 aria-label。",demo:G1,code:U1,codeJs:H1}],api:[{id:"button-api",title:"MButton",props:[{name:"type",type:"'primary' | 'secondary' | 'outline' | 'ghost' | 'text' | 'dashed' | 'danger'",defaultValue:"'primary'",description:"视觉类型。原生提交行为请使用 nativeType。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"按钮尺寸；在 MButtonGroup 内可省略，由按钮组统一提供。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用状态，阻止点击与键盘激活。"},{name:"loading",type:"boolean",defaultValue:"false",description:"加载状态，显示指示器并阻止点击。"},{name:"block",type:"boolean",defaultValue:"false",description:"占满父容器宽度。"},{name:"round",type:"boolean",defaultValue:"false",description:"使用胶囊形圆角。"},{name:"icon",type:"IconName",defaultValue:"—",description:"统一图标注册表中的图标名。#icon 插槽优先。"},{name:"nativeType",type:"'button' | 'submit' | 'reset'",defaultValue:"'button'",description:"原生 button 元素的 type 属性。"}],events:[{name:"click",type:"(event: MouseEvent) => void",description:"按钮被激活时触发；禁用或加载状态不会触发。"}],slots:[{name:"default",type:"—",description:"按钮文本内容。"},{name:"icon",type:"—",description:"自定义图标，优先于 icon 属性。"},{name:"loading",type:"—",description:"自定义加载指示器。"}]},{id:"button-group-api",title:"MButtonGroup",props:[{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"为组内按钮提供默认尺寸；单个按钮的 size 优先。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"按钮组的可访问名称，输出为 aria-label。"}],slots:[{name:"default",type:"—",description:"一组 MButton。"}]}],notes:['type 控制视觉类型，原生提交行为使用 nativeType="submit"。',"outline / ghost / dashed / text 与实心按钮共享尺寸、焦点、disabled 与 loading 行为。",'MButtonGroup 负责共享尺寸、合并相邻边框并提供 role="group"；组内按钮仍可单独覆盖 size。',"class 会落到原生 button 上；--m-button-bg、--m-button-fg、--m-button-border、--m-button-hover-bg 等是稳定的样式钩子，不需要 !important。","纯图标按钮必须提供 aria-label，否则屏幕阅读器无法识别用途。","loading 与 disabled 都会阻止 click 事件，避免重复提交。","按钮使用原生 <button> 元素，因此自动支持 Enter / Space 键。","按钮文字默认 user-select: none，避免双击或拖拽时误选中标签文本；需要可选中的内容请放在按钮外的正文区域。",'单独引入组件时，全量引入使用 import "anemia-ui/style.css"，按需引入使用 import "anemia-ui/components/button/style.css"。']},g0=C({__name:"Basic",setup(e){return(t,n)=>(g(),ke(r(gt),{style:{"max-width":"460px"}},{header:f(()=>[...n[0]||(n[0]=[v("h3",{class:"card-title"},"组件设计原则",-1)])]),footer:f(()=>[d(r(I),{size:"small",type:"outline"},{default:f(()=>[...n[1]||(n[1]=[M("查看设计规范",-1)])]),_:1})]),default:f(()=>[n[2]||(n[2]=v("p",{class:"card-copy"}," 组件优先复用 Design Token，不引入孤立颜色或尺寸。视觉层级由排版与留白建立，而不是依赖阴影和装饰。 ",-1))]),_:1}))}}),h0=de(g0,[["__scopeId","data-v-fdaea78b"]]),y0=`<script setup lang="ts">
import { MButton, MCard } from 'anemia-ui'
<\/script>

<template>
  <MCard style="max-width: 460px">
    <template #header>
      <h3 class="card-title">组件设计原则</h3>
    </template>
    <p class="card-copy">
      组件优先复用 Design
      Token，不引入孤立颜色或尺寸。视觉层级由排版与留白建立，而不是依赖阴影和装饰。
    </p>
    <template #footer>
      <MButton size="small" type="outline">查看设计规范</MButton>
    </template>
  </MCard>
</template>

<style scoped>
.card-title {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: 15px;
  font-weight: 600;
}

.card-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}
</style>
`,b0=`<script setup>
import { MButton, MCard } from 'anemia-ui'
<\/script>

<template>
  <MCard style="max-width: 460px">
    <template #header>
      <h3 class="card-title">组件设计原则</h3>
    </template>
    <p class="card-copy">
      组件优先复用 Design
      Token，不引入孤立颜色或尺寸。视觉层级由排版与留白建立，而不是依赖阴影和装饰。
    </p>
    <template #footer>
      <MButton size="small" type="outline">查看设计规范</MButton>
    </template>
  </MCard>
</template>

<style scoped>
.card-title {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: 15px;
  font-weight: 600;
}

.card-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}
</style>
`,M0={class:"demo-stack",style:{"max-width":"460px"}},_0={class:"demo-hint"},w0=C({__name:"Clickable",setup(e){const t=A(0);return(n,o)=>(g(),y("div",M0,[d(r(gt),{clickable:"",onClick:o[0]||(o[0]=s=>t.value+=1)},{default:f(()=>[...o[1]||(o[1]=[v("h3",{class:"card-title"},"可点击卡片",-1),v("p",{class:"card-copy"},"支持鼠标点击、Enter 与 Space，激活时给出明确焦点反馈。",-1)])]),_:1}),v("p",_0,"点击次数："+R(t.value),1)]))}}),k0=de(w0,[["__scopeId","data-v-f4d19064"]]),x0=`<script setup lang="ts">
import { MCard } from 'anemia-ui'
import { ref } from 'vue'

const clicks = ref(0)
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MCard clickable @click="clicks += 1">
      <h3 class="card-title">可点击卡片</h3>
      <p class="card-copy">支持鼠标点击、Enter 与 Space，激活时给出明确焦点反馈。</p>
    </MCard>
    <p class="demo-hint">点击次数：{{ clicks }}</p>
  </div>
</template>

<style scoped>
.card-title {
  margin: 0 0 8px;
  color: var(--m-color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.card-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}
</style>
`,C0=`<script setup>
import { MCard } from 'anemia-ui'
import { ref } from 'vue'
const clicks = ref(0)
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MCard clickable @click="clicks += 1">
      <h3 class="card-title">可点击卡片</h3>
      <p class="card-copy">支持鼠标点击、Enter 与 Space，激活时给出明确焦点反馈。</p>
    </MCard>
    <p class="demo-hint">点击次数：{{ clicks }}</p>
  </div>
</template>

<style scoped>
.card-title {
  margin: 0 0 8px;
  color: var(--m-color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.card-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}
</style>
`,B0={class:"demo-grid"},$0=C({__name:"Hover",setup(e){return(t,n)=>(g(),y("div",B0,[d(r(gt),{hoverable:""},{default:f(()=>[...n[0]||(n[0]=[v("h3",{class:"card-title"},"Hoverable",-1),v("p",{class:"card-copy"},"鼠标悬停时边框加深，并出现克制的阴影与位移动画。",-1)])]),_:1}),d(r(gt),null,{default:f(()=>[...n[1]||(n[1]=[v("h3",{class:"card-title"},"Default",-1),v("p",{class:"card-copy"},"默认卡片保持静止，适合不需要交互暗示的内容。",-1)])]),_:1})]))}}),V0=de($0,[["__scopeId","data-v-acd4b470"]]),T0=`<script setup lang="ts">
import { MCard } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-grid">
    <MCard hoverable>
      <h3 class="card-title">Hoverable</h3>
      <p class="card-copy">鼠标悬停时边框加深，并出现克制的阴影与位移动画。</p>
    </MCard>
    <MCard>
      <h3 class="card-title">Default</h3>
      <p class="card-copy">默认卡片保持静止，适合不需要交互暗示的内容。</p>
    </MCard>
  </div>
</template>

<style scoped>
.card-title {
  margin: 0 0 8px;
  color: var(--m-color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.card-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}
</style>
`,I0=`<script setup>
import { MCard } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-grid">
    <MCard hoverable>
      <h3 class="card-title">Hoverable</h3>
      <p class="card-copy">鼠标悬停时边框加深，并出现克制的阴影与位移动画。</p>
    </MCard>
    <MCard>
      <h3 class="card-title">Default</h3>
      <p class="card-copy">默认卡片保持静止，适合不需要交互暗示的内容。</p>
    </MCard>
  </div>
</template>

<style scoped>
.card-title {
  margin: 0 0 8px;
  color: var(--m-color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.card-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}
</style>
`,S0={class:"demo-grid"},z0=C({__name:"Padding",setup(e){return(t,n)=>(g(),y("div",S0,[d(r(gt),{padding:"none"},{default:f(()=>[...n[0]||(n[0]=[v("div",{class:"padded-block"},"padding:none",-1)])]),_:1}),d(r(gt),{padding:"small"},{default:f(()=>[...n[1]||(n[1]=[v("div",{class:"padded-block"},"padding:small",-1)])]),_:1}),d(r(gt),{padding:"large"},{default:f(()=>[...n[2]||(n[2]=[v("div",{class:"padded-block"},"padding:large",-1)])]),_:1}),d(r(gt),{padding:"32px"},{default:f(()=>[...n[3]||(n[3]=[v("div",{class:"padded-block"},"padding:32px",-1)])]),_:1})]))}}),A0=de(z0,[["__scopeId","data-v-bcebb117"]]),D0=`<script setup lang="ts">
import { MCard } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-grid">
    <MCard padding="none">
      <div class="padded-block">padding:none</div>
    </MCard>
    <MCard padding="small">
      <div class="padded-block">padding:small</div>
    </MCard>
    <MCard padding="large">
      <div class="padded-block">padding:large</div>
    </MCard>
    <MCard padding="32px">
      <div class="padded-block">padding:32px</div>
    </MCard>
  </div>
</template>

<style scoped>
.padded-block {
  padding: 20px;
  border-radius: var(--m-radius-sm);
  background-color: var(--m-color-bg-muted);
  color: var(--m-color-text-secondary);
  font-size: 12.5px;
  text-align: center;
}
</style>
`,E0=`<script setup>
import { MCard } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-grid">
    <MCard padding="none">
      <div class="padded-block">padding:none</div>
    </MCard>
    <MCard padding="small">
      <div class="padded-block">padding:small</div>
    </MCard>
    <MCard padding="large">
      <div class="padded-block">padding:large</div>
    </MCard>
    <MCard padding="32px">
      <div class="padded-block">padding:32px</div>
    </MCard>
  </div>
</template>

<style scoped>
.padded-block {
  padding: 20px;
  border-radius: var(--m-radius-sm);
  background-color: var(--m-color-bg-muted);
  color: var(--m-color-text-secondary);
  font-size: 12.5px;
  text-align: center;
}
</style>
`,P0={name:"card",category:"container",title:"Card 卡片",summary:"将相关信息组织为一个可操作的容器，支持头部、内容与底部插槽。",description:"卡片是信息容器，不是默认的页面布局单位。Anemia UI 的卡片以边框和留白建立层级，阴影只在悬停或需要强调时出现；可点击卡片会补齐键盘与焦点语义。",status:"stable",since:"0.1.0",keywords:["card","卡片","容器","面板"],sections:[{id:"basic",title:"基础用法",description:"header、default 与 footer 三个插槽分别承载标题、内容与操作。",demo:h0,code:y0,codeJs:b0},{id:"hover",title:"悬停状态",description:"hoverable 在悬停时轻微抬升卡片并加深边框，不改变布局尺寸。",demo:V0,code:T0,codeJs:I0},{id:"clickable",title:"可点击卡片",description:'clickable 添加 role="button"、tabindex 与 Enter / Space 激活，同时提供焦点环。',demo:k0,code:x0,codeJs:C0},{id:"padding",title:"自定义内边距",description:'padding 支持 none / small / medium / large 预设，也接受任意 CSS 长度，如 "32px"。',demo:A0,code:D0,codeJs:E0}],api:[{id:"card-api",title:"MCard",props:[{name:"hoverable",type:"boolean",defaultValue:"false",description:"悬停时显示边框、阴影与轻微位移。"},{name:"clickable",type:"boolean",defaultValue:"false",description:"添加可点击与键盘激活语义，自动包含悬停效果。"},{name:"padding",type:"'none' | 'small' | 'medium' | 'large' | string",defaultValue:"'medium'",description:"内边距预设或任意 CSS 长度。"}],events:[{name:"click",type:"(event: MouseEvent | KeyboardEvent) => void",description:"卡片被点击或通过 Enter / Space 激活时触发。"}],slots:[{name:"header",type:"—",description:"卡片头部，通常放标题与操作。"},{name:"default",type:"—",description:"卡片主体内容。"},{name:"footer",type:"—",description:"卡片底部，自动添加分割线。"}]}],notes:["clickable 会为卡片添加按钮语义；卡片内部如包含链接或按钮，交互仍会被正确隔离。","不要嵌套可点击卡片，避免出现两个重叠的激活区域。",'自定义 padding 传入字符串时请包含单位，例如 "32px"。',"卡片不设置 overflow: hidden，便于 Badge 等元素溢出显示；需要裁剪时由使用方处理。"]},R0={class:"demo-stack"},O0={class:"demo-hint"},L0=C({__name:"Basic",setup(e){const t=A(!0),n=A(!1);return(o,s)=>(g(),y("div",R0,[d(r(Kt),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),label:"接收产品更新"},null,8,["modelValue"]),d(r(Kt),{modelValue:n.value,"onUpdate:modelValue":s[1]||(s[1]=a=>n.value=a)},{default:f(()=>[...s[2]||(s[2]=[M("订阅设计周刊",-1)])]),_:1},8,["modelValue"]),v("p",O0,"updates："+R(t.value)+" · newsletter："+R(n.value),1)]))}}),F0=`<script setup lang="ts">
import { MCheckbox } from 'anemia-ui'
import { ref } from 'vue'

const updates = ref(true)
const newsletter = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MCheckbox v-model="updates" label="接收产品更新" />
    <MCheckbox v-model="newsletter">订阅设计周刊</MCheckbox>
    <p class="demo-hint">updates：{{ updates }} · newsletter：{{ newsletter }}</p>
  </div>
</template>
`,N0=`<script setup>
import { MCheckbox } from 'anemia-ui'
import { ref } from 'vue'
const updates = ref(true)
const newsletter = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MCheckbox v-model="updates" label="接收产品更新" />
    <MCheckbox v-model="newsletter">订阅设计周刊</MCheckbox>
    <p class="demo-hint">updates：{{ updates }} · newsletter：{{ newsletter }}</p>
  </div>
</template>
`,J0={class:"demo-stack"},G0={class:"demo-hint"},U0=C({__name:"Group",setup(e){const t=[{label:"设计",value:"design"},{label:"前端",value:"frontend"},{label:"组件库",value:"library"},{label:"文档",value:"docs"}],n=A(["design","library"]);return(o,s)=>(g(),y("div",J0,[d(r(_i),{modelValue:n.value,"onUpdate:modelValue":s[0]||(s[0]=a=>n.value=a),options:t,"aria-label":"关注方向"},null,8,["modelValue"]),v("p",G0,"已选择："+R(n.value.length?n.value.join("、"):"暂无"),1)]))}}),H0=`<script setup lang="ts">
import { MCheckboxGroup, type CheckboxOption } from 'anemia-ui'
import { ref } from 'vue'

const options: CheckboxOption[] = [
  { label: '设计', value: 'design' },
  { label: '前端', value: 'frontend' },
  { label: '组件库', value: 'library' },
  { label: '文档', value: 'docs' },
]

const selected = ref<(string | number)[]>(['design', 'library'])
<\/script>

<template>
  <div class="demo-stack">
    <MCheckboxGroup v-model="selected" :options="options" aria-label="关注方向" />
    <p class="demo-hint">已选择：{{ selected.length ? selected.join('、') : '暂无' }}</p>
  </div>
</template>
`,j0=`<script setup>
import { MCheckboxGroup } from 'anemia-ui'
import { ref } from 'vue'
const options = [
  { label: '设计', value: 'design' },
  { label: '前端', value: 'frontend' },
  { label: '组件库', value: 'library' },
  { label: '文档', value: 'docs' },
]
const selected = ref(['design', 'library'])
<\/script>

<template>
  <div class="demo-stack">
    <MCheckboxGroup v-model="selected" :options="options" aria-label="关注方向" />
    <p class="demo-hint">已选择：{{ selected.length ? selected.join('、') : '暂无' }}</p>
  </div>
</template>
`,W0={class:"demo-stack"},q0={class:"demo-hint"},K0=C({__name:"Indeterminate",setup(e){const t=["读取","编辑","发布"],n=t.map(l=>({label:l,value:l})),o=A(["读取"]),s=w(()=>o.value.length===t.length),a=w(()=>o.value.length>0&&!s.value);function i(l){o.value=l?[...t]:[]}return(l,c)=>(g(),y("div",W0,[d(r(Kt),{"model-value":s.value,indeterminate:a.value,"onUpdate:modelValue":i},{default:f(()=>[...c[1]||(c[1]=[M(" 全部权限 ",-1)])]),_:1},8,["model-value","indeterminate"]),d(r(tn)),d(r(_i),{modelValue:o.value,"onUpdate:modelValue":c[0]||(c[0]=u=>o.value=u),options:r(n),"aria-label":"权限"},null,8,["modelValue","options"]),v("p",q0,"已选择 "+R(o.value.length)+" / "+R(t.length)+" 项",1)]))}}),Q0=`<script setup lang="ts">
import { MCheckbox, MCheckboxGroup, MDivider, type CheckboxValue } from 'anemia-ui'
import { computed, ref } from 'vue'

const permissions = ['读取', '编辑', '发布']
const options = permissions.map((permission) => ({ label: permission, value: permission }))
const selected = ref<CheckboxValue[]>(['读取'])

const allChecked = computed(() => selected.value.length === permissions.length)
const indeterminate = computed(() => selected.value.length > 0 && !allChecked.value)

function toggleAll(checked: boolean): void {
  selected.value = checked ? [...permissions] : []
}
<\/script>

<template>
  <div class="demo-stack">
    <MCheckbox
      :model-value="allChecked"
      :indeterminate="indeterminate"
      @update:model-value="toggleAll"
    >
      全部权限
    </MCheckbox>
    <MDivider />
    <MCheckboxGroup v-model="selected" :options="options" aria-label="权限" />
    <p class="demo-hint">已选择 {{ selected.length }} / {{ permissions.length }} 项</p>
  </div>
</template>
`,Y0=`<script setup>
import { MCheckbox, MCheckboxGroup, MDivider } from 'anemia-ui'
import { computed, ref } from 'vue'
const permissions = ['读取', '编辑', '发布']
const options = permissions.map((permission) => ({ label: permission, value: permission }))
const selected = ref(['读取'])
const allChecked = computed(() => selected.value.length === permissions.length)
const indeterminate = computed(() => selected.value.length > 0 && !allChecked.value)
function toggleAll(checked) {
  selected.value = checked ? [...permissions] : []
}
<\/script>

<template>
  <div class="demo-stack">
    <MCheckbox
      :model-value="allChecked"
      :indeterminate="indeterminate"
      @update:model-value="toggleAll"
    >
      全部权限
    </MCheckbox>
    <MDivider />
    <MCheckboxGroup v-model="selected" :options="options" aria-label="权限" />
    <p class="demo-hint">已选择 {{ selected.length }} / {{ permissions.length }} 项</p>
  </div>
</template>
`,X0={class:"demo-stack"},Z0={class:"demo-row"},e_={class:"demo-row"},t_=C({__name:"SizesDisabled",setup(e){const t=A(!0),n=A(!0),o=A(!0);return(s,a)=>(g(),y("div",X0,[v("div",Z0,[d(r(Kt),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),size:"small",label:"Small"},null,8,["modelValue"]),d(r(Kt),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),size:"medium",label:"Medium"},null,8,["modelValue"]),d(r(Kt),{modelValue:o.value,"onUpdate:modelValue":a[2]||(a[2]=i=>o.value=i),size:"large",label:"Large"},null,8,["modelValue"])]),v("div",e_,[d(r(Kt),{"model-value":!0,disabled:"",label:"禁用选中"}),d(r(Kt),{"model-value":!1,disabled:"",label:"禁用未选"}),d(r(Kt),{"model-value":!1,indeterminate:"",disabled:"",label:"禁用半选"})])]))}}),n_=`<script setup lang="ts">
import { MCheckbox } from 'anemia-ui'
import { ref } from 'vue'

const small = ref(true)
const medium = ref(true)
const large = ref(true)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MCheckbox v-model="small" size="small" label="Small" />
      <MCheckbox v-model="medium" size="medium" label="Medium" />
      <MCheckbox v-model="large" size="large" label="Large" />
    </div>
    <div class="demo-row">
      <MCheckbox :model-value="true" disabled label="禁用选中" />
      <MCheckbox :model-value="false" disabled label="禁用未选" />
      <MCheckbox :model-value="false" indeterminate disabled label="禁用半选" />
    </div>
  </div>
</template>
`,o_=`<script setup>
import { MCheckbox } from 'anemia-ui'
import { ref } from 'vue'
const small = ref(true)
const medium = ref(true)
const large = ref(true)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MCheckbox v-model="small" size="small" label="Small" />
      <MCheckbox v-model="medium" size="medium" label="Medium" />
      <MCheckbox v-model="large" size="large" label="Large" />
    </div>
    <div class="demo-row">
      <MCheckbox :model-value="true" disabled label="禁用选中" />
      <MCheckbox :model-value="false" disabled label="禁用未选" />
      <MCheckbox :model-value="false" indeterminate disabled label="禁用半选" />
    </div>
  </div>
</template>
`,s_={name:"checkbox",category:"basic",title:"Checkbox 复选框",summary:"独立复选框与复选框组，支持半选、尺寸、禁用以及原生表单语义。",description:'复选框用于在多个选项中做多选。组件保留原生 input[type="checkbox"] 的语义与键盘行为，将视觉层独立出来；复选框组负责数组值的增删与顺序维护。',status:"stable",since:"0.1.0",keywords:["checkbox","复选框","多选","group","半选"],sections:[{id:"basic",title:"基础用法",description:"独立使用时通过 v-model 绑定布尔值。",demo:L0,code:F0,codeJs:N0},{id:"group",title:"复选框组",description:"MCheckboxGroup 维护一个数组；通过 options 快速渲染，或在默认插槽中放置带 value 的 MCheckbox。",demo:U0,code:H0,codeJs:j0},{id:"indeterminate",title:"半选状态",description:'indeterminate 仅控制视觉与 aria-checked="mixed"，不会改变绑定值；常用于「全选」的派生状态。',demo:K0,code:Q0,codeJs:Y0},{id:"sizes-disabled",title:"尺寸与禁用",description:"尺寸统一为 small / medium / large；禁用状态阻止指针与键盘交互。",demo:t_,code:n_,codeJs:o_}],api:[{id:"checkbox-api",title:"MCheckbox",props:[{name:"modelValue",type:"boolean",defaultValue:"false",description:"独立复选框的选中状态；在组内会被忽略。"},{name:"value",type:"string | number",defaultValue:"—",description:"在 MCheckboxGroup 中标识当前选项，组内必填。"},{name:"label",type:"string",defaultValue:"—",description:"可见标签文本；默认插槽优先。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用状态；组内会继承组的 disabled。"},{name:"indeterminate",type:"boolean",defaultValue:"false",description:"半选视觉状态，不改变绑定值。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"复选框尺寸；组内使用组的尺寸。"},{name:"name",type:"string",defaultValue:"—",description:"原生表单字段名。"},{name:"id",type:"string",defaultValue:"—",description:"原生 input id，缺省时自动生成。"}],events:[{name:"update:modelValue",type:"(value: boolean) => void",description:"独立复选框状态变化；组内由组统一更新数组。"},{name:"change",type:"(value: boolean, event: Event) => void",description:"选中状态变化时触发。"}],slots:[{name:"default",type:"—",description:"自定义标签内容。"}]},{id:"checkbox-group-api",title:"MCheckboxGroup",props:[{name:"modelValue",type:"(string | number)[]",defaultValue:"[]",description:"已选中值的数组。"},{name:"options",type:"CheckboxOption[]",defaultValue:"[]",description:"便捷渲染选项，每项包含 label / value / disabled。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用整个组，并向下传递。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"组内复选框尺寸。"},{name:"name",type:"string",defaultValue:"—",description:"组内原生 input 的 name。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"组的无障碍名称。"}],events:[{name:"update:modelValue",type:"(value: (string | number)[]) => void",description:"选中项变化时触发，用于 v-model。"},{name:"change",type:"(value: (string | number)[]) => void",description:"选中项变化时触发。"}],slots:[{name:"default",type:"—",description:"自定义组内复选框。"}]}],notes:["在组内必须为每个 MCheckbox 提供唯一的 value，否则无法加入选中数组。","组内不要给子复选框绑定 v-model；选中状态由组的 modelValue 派生。","indeterminate 是纯视觉状态，父级应通过已选项数量自行计算。","原生 input 保留了表单提交与键盘切换能力，视觉层不会拦截焦点。",'组容器使用 role="group"，请通过 ariaLabel 提供分组名称。']},a_={class:"demo-row"},i_=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",a_,[d(r(en),{percent:36}),d(r(en),{percent:72,status:"success"}),d(r(en),{percent:100,status:"success",size:"large"})]))}}),l_=`<script setup lang="ts">
import { MCircularProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MCircularProgress :percent="36" />
    <MCircularProgress :percent="72" status="success" />
    <MCircularProgress :percent="100" status="success" size="large" />
  </div>
</template>
`,r_=`<script setup>
import { MCircularProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MCircularProgress :percent="36" />
    <MCircularProgress :percent="72" status="success" />
    <MCircularProgress :percent="100" status="success" size="large" />
  </div>
</template>
`,d_={class:"demo-row"},c_=C({__name:"Colors",setup(e){return(t,n)=>(g(),y("div",d_,[d(r(en),{percent:68,gradient:{from:"#6366f1",to:"#ec4899"},"track-color":"#f3e8ff"}),d(r(en),{percent:52,"bar-color":"#0ea5e9","track-color":"#e0f2fe","stroke-width":8}),d(r(en),{percent:84,status:"warning",size:"large"})]))}}),u_=`<script setup lang="ts">
import { MCircularProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MCircularProgress
      :percent="68"
      :gradient="{ from: '#6366f1', to: '#ec4899' }"
      :track-color="'#f3e8ff'"
    />
    <MCircularProgress :percent="52" bar-color="#0ea5e9" track-color="#e0f2fe" :stroke-width="8" />
    <MCircularProgress :percent="84" status="warning" size="large" />
  </div>
</template>
`,p_=`<script setup>
import { MCircularProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MCircularProgress
      :percent="68"
      :gradient="{ from: '#6366f1', to: '#ec4899' }"
      :track-color="'#f3e8ff'"
    />
    <MCircularProgress :percent="52" bar-color="#0ea5e9" track-color="#e0f2fe" :stroke-width="8" />
    <MCircularProgress :percent="84" status="warning" size="large" />
  </div>
</template>
`,m_={class:"demo-row"},f_=C({__name:"Slot",setup(e){return(t,n)=>(g(),y("div",m_,[d(r(en),{percent:82,size:"large",gradient:{from:"#0ea5e9",to:"#22c55e"}},{default:f(()=>[...n[0]||(n[0]=[v("span",{class:"demo-circular-value"},[M("82"),v("small",null,"分")],-1)])]),_:1}),d(r(en),{percent:100,size:"large",status:"success"},{default:f(()=>[...n[1]||(n[1]=[v("span",{class:"demo-circular-value"},"完成",-1)])]),_:1})]))}}),v_=de(f_,[["__scopeId","data-v-e313fd03"]]),g_=`<script setup lang="ts">
import { MCircularProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MCircularProgress :percent="82" size="large" :gradient="{ from: '#0ea5e9', to: '#22c55e' }">
      <span class="demo-circular-value">82<small>分</small></span>
    </MCircularProgress>

    <MCircularProgress :percent="100" size="large" status="success">
      <span class="demo-circular-value">完成</span>
    </MCircularProgress>
  </div>
</template>

<style scoped>
.demo-circular-value {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  font-size: 20px;
  font-weight: 600;
}

.demo-circular-value small {
  font-size: 12px;
  font-weight: 500;
}
</style>
`,h_=`<script setup>
import { MCircularProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MCircularProgress :percent="82" size="large" :gradient="{ from: '#0ea5e9', to: '#22c55e' }">
      <span class="demo-circular-value">82<small>分</small></span>
    </MCircularProgress>

    <MCircularProgress :percent="100" size="large" status="success">
      <span class="demo-circular-value">完成</span>
    </MCircularProgress>
  </div>
</template>

<style scoped>
.demo-circular-value {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  font-size: 20px;
  font-weight: 600;
}

.demo-circular-value small {
  font-size: 12px;
  font-weight: 500;
}
</style>
`,y_={class:"demo-stack"},b_={class:"demo-row"},M_={class:"demo-row"},__={class:"demo-hint"},w_=C({__name:"Trail",setup(e){const t=A(90);function n(){t.value=Math.max(0,t.value-24)}function o(){t.value=Math.min(100,t.value+10)}return(s,a)=>(g(),y("div",y_,[v("div",b_,[d(r(I),{size:"small",type:"outline",onClick:n},{default:f(()=>[...a[0]||(a[0]=[M("减少 24%",-1)])]),_:1}),d(r(I),{size:"small",onClick:o},{default:f(()=>[...a[1]||(a[1]=[M("增加 10%",-1)])]),_:1})]),v("div",M_,[d(r(en),{percent:t.value,trail:"","trail-delay":700,size:"large",gradient:{from:"#8b5cf6",to:"#f97316"}},null,8,["percent"]),v("p",__," 当前 "+R(t.value)+"%。减少时外圈残留的拖影会等待 700ms 后再对齐，连续减少会重新计时。 ",1)])]))}}),k_=`<script setup lang="ts">
import { ref } from 'vue'

import { MButton, MCircularProgress } from 'anemia-ui'

const percent = ref(90)

function decrease(): void {
  percent.value = Math.max(0, percent.value - 24)
}

function increase(): void {
  percent.value = Math.min(100, percent.value + 10)
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" type="outline" @click="decrease">减少 24%</MButton>
      <MButton size="small" @click="increase">增加 10%</MButton>
    </div>

    <div class="demo-row">
      <MCircularProgress
        :percent="percent"
        trail
        :trail-delay="700"
        size="large"
        :gradient="{ from: '#8b5cf6', to: '#f97316' }"
      />
      <p class="demo-hint">
        当前 {{ percent }}%。减少时外圈残留的拖影会等待 700ms 后再对齐，连续减少会重新计时。
      </p>
    </div>
  </div>
</template>
`,x_=`<script setup>
import { ref } from 'vue'
import { MButton, MCircularProgress } from 'anemia-ui'
const percent = ref(90)
function decrease() {
  percent.value = Math.max(0, percent.value - 24)
}
function increase() {
  percent.value = Math.min(100, percent.value + 10)
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" type="outline" @click="decrease">减少 24%</MButton>
      <MButton size="small" @click="increase">增加 10%</MButton>
    </div>

    <div class="demo-row">
      <MCircularProgress
        :percent="percent"
        trail
        :trail-delay="700"
        size="large"
        :gradient="{ from: '#8b5cf6', to: '#f97316' }"
      />
      <p class="demo-hint">
        当前 {{ percent }}%。减少时外圈残留的拖影会等待 700ms 后再对齐，连续减少会重新计时。
      </p>
    </div>
  </div>
</template>
`,C_={name:"circular-progress",category:"feedback",title:"CircularProgress 圆形进度条",summary:"用圆环表达任务完成度，支持自定义颜色、中心插槽与减少时的拖影效果。",description:"圆形进度条适合仪表盘、上传与资源占用等空间有限、需要强调单一数值的场景。percent 超出 0–100 会被夹取，圆环与中心文案始终使用同一个值；中心区域默认为百分比，也可以通过默认插槽完全自定义。",status:"stable",since:"0.7.0",keywords:["circular progress","圆形进度条","环形进度条","进度","百分比","反馈"],sections:[{id:"basic",title:"基础用法",description:"percent 为必填的 0–100 数值；中心默认显示百分比，label 提供无障碍名称。",demo:i_,code:l_,codeJs:r_},{id:"colors",title:"颜色与渐变",description:"barColor / trackColor 接受任意 CSS 颜色；gradient 提供 from / to 两段渐变的便捷写法，优先于 barColor。",demo:c_,code:u_,codeJs:p_},{id:"slot",title:"中心插槽",description:"默认插槽替换中心内容，插槽参数 percent 为夹取后的值；showInfo 为 false 时只隐藏默认百分比。",demo:v_,code:g_,codeJs:h_},{id:"trail",title:"拖影",description:"trail 开启残影：进度减少时残留圆环停留在旧值，等待 trailDelay 毫秒后再对齐；连续减少会重新计时。",demo:w_,code:k_,codeJs:x_}],api:[{id:"circular-progress-api",title:"MCircularProgress",props:[{name:"percent",type:"number",defaultValue:"—",description:"完成百分比，必填；超出 0–100 会被夹取。"},{name:"status",type:"'normal' | 'success' | 'warning' | 'error'",defaultValue:"'normal'",description:"圆环颜色状态。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"直径档位，对应 56px / 80px / 112px。"},{name:"showInfo",type:"boolean",defaultValue:"true",description:"是否显示中心默认百分比；默认插槽存在时仍会渲染插槽内容。"},{name:"label",type:"string",defaultValue:"'进度'",description:"进度条的 aria-label。"},{name:"format",type:"(percent: number) => string",defaultValue:"—",description:"自定义中心默认文案，参数为夹取后的值。"},{name:"trackColor",type:"string",defaultValue:"—",description:"轨道颜色，接受任意 CSS 颜色。"},{name:"barColor",type:"string",defaultValue:"—",description:"进度圆环颜色，接受任意 CSS 颜色。"},{name:"gradient",type:"{ from: string; to: string }",defaultValue:"—",description:"两段渐变色，优先于 barColor；通过 SVG linearGradient 渲染。"},{name:"trail",type:"boolean",defaultValue:"false",description:"开启进度减少时的残留圆环。"},{name:"trailDelay",type:"number",defaultValue:"500",description:"拖影对齐前的等待时间（ms），连续减少会防抖并重新计时。"},{name:"trailColor",type:"string",defaultValue:"—",description:"拖影颜色；未设置时使用进度圆环颜色的弱化版本。"},{name:"strokeWidth",type:"number",defaultValue:"6",description:"圆环线宽，单位为 viewBox 刻度。"},{name:"contentColor",type:"string",defaultValue:"—",description:"中心内容的文字颜色。"}],events:[],slots:[{name:"default",type:"{ percent: number }",description:"自定义中心内容；percent 为夹取后的值。"}]}],notes:["percent 超出 0–100 会被夹取；圆环、中心默认文案与 aria-valuenow 始终使用夹取后的值。",'根节点带有 role="progressbar"、aria-valuemin="0"、aria-valuemax="100"、aria-valuenow、aria-valuetext 与 aria-label。',"status 只改变颜色，不改变语义；warning / error 仍应配合说明文字，不能只依赖颜色传达状态。","gradient 使用 SVG linearGradient 渲染，只接受 from / to 两个颜色；需要更复杂的渐变或图案时，可隐藏默认圆环并通过插槽或自定义 SVG 组合实现。","trail 是纯视觉反馈：减少进度时残留圆环会等待 trailDelay 毫秒后对齐；连续减少会重新计时（防抖）。","showInfo 为 false 只隐藏默认百分比，默认插槽仍会渲染；插槽参数 percent 为夹取后的值。","默认插槽只改变可见内容，aria-valuetext 仍由 percent / format 生成；读屏文案需要与可见内容不同时，请同步设置 format 或 label。","尺寸只改变直径，不改变线宽；需要更粗或更细的圆环时使用 strokeWidth。","所有颜色通过内联样式或 CSS 变量暴露，仍可使用 class 与 :deep() 覆盖样式。"]},B_={class:"demo-stack",style:{"max-width":"760px"}},$_={class:"demo-hint"},V_=C({__name:"Basic",setup(e){const t=[{key:"name",title:"订单",width:200,sortable:!0},{key:"owner",title:"负责人",width:120},{key:"amount",title:"金额",width:120,align:"right",sortable:!0},{key:"updatedAt",title:"更新时间",minWidth:160,sortable:!0}],n=[{id:"A-1001",name:"设计系统组件包",owner:"林安",amount:12800,updatedAt:"2026-02-18"},{id:"A-1002",name:"数据看板改版",owner:"Alex",amount:9600,updatedAt:"2026-02-17"},{id:"A-1003",name:"文档站性能优化",owner:"周宁",amount:4200,updatedAt:"2026-02-20"},{id:"A-1004",name:"主题系统升级",owner:"林安",amount:7600,updatedAt:"2026-02-15"},{id:"A-1005",name:"移动端导航重构",owner:"陈可",amount:15800,updatedAt:"2026-02-19"},{id:"A-1006",name:"表单校验能力",owner:"Alex",amount:5400,updatedAt:"2026-02-16"}],o=A({key:"updatedAt",order:"desc"});return(s,a)=>(g(),y("div",B_,[d(r(ss),{sort:o.value,"onUpdate:sort":a[0]||(a[0]=i=>o.value=i),columns:t,rows:n,"row-key":"id",caption:"订单列表"},null,8,["sort"]),v("p",$_," 当前排序："+R(o.value?`${o.value.key} · ${o.value.order==="asc"?"升序":"降序"}`:"未排序")+"； 点击可排序表头会在升序、降序与取消之间循环。 ",1)]))}}),T_=`<script setup lang="ts">
import type { DataTableColumn, DataTableSort } from 'anemia-ui'
import { MDataTable } from 'anemia-ui'
import { ref } from 'vue'

interface Order {
  id: string
  name: string
  owner: string
  amount: number
  updatedAt: string
}

const columns: DataTableColumn[] = [
  { key: 'name', title: '订单', width: 200, sortable: true },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'amount', title: '金额', width: 120, align: 'right', sortable: true },
  { key: 'updatedAt', title: '更新时间', minWidth: 160, sortable: true },
]

const rows: Order[] = [
  { id: 'A-1001', name: '设计系统组件包', owner: '林安', amount: 12800, updatedAt: '2026-02-18' },
  { id: 'A-1002', name: '数据看板改版', owner: 'Alex', amount: 9600, updatedAt: '2026-02-17' },
  { id: 'A-1003', name: '文档站性能优化', owner: '周宁', amount: 4200, updatedAt: '2026-02-20' },
  { id: 'A-1004', name: '主题系统升级', owner: '林安', amount: 7600, updatedAt: '2026-02-15' },
  { id: 'A-1005', name: '移动端导航重构', owner: '陈可', amount: 15800, updatedAt: '2026-02-19' },
  { id: 'A-1006', name: '表单校验能力', owner: 'Alex', amount: 5400, updatedAt: '2026-02-16' },
]

const sort = ref<DataTableSort | null>({ key: 'updatedAt', order: 'desc' })
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDataTable
      v-model:sort="sort"
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="订单列表"
    />
    <p class="demo-hint">
      当前排序：{{ sort ? \`\${sort.key} · \${sort.order === 'asc' ? '升序' : '降序'}\` : '未排序' }}；
      点击可排序表头会在升序、降序与取消之间循环。
    </p>
  </div>
</template>
`,I_=`<script setup>
import { MDataTable } from 'anemia-ui'
import { ref } from 'vue'
const columns = [
  { key: 'name', title: '订单', width: 200, sortable: true },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'amount', title: '金额', width: 120, align: 'right', sortable: true },
  { key: 'updatedAt', title: '更新时间', minWidth: 160, sortable: true },
]
const rows = [
  { id: 'A-1001', name: '设计系统组件包', owner: '林安', amount: 12800, updatedAt: '2026-02-18' },
  { id: 'A-1002', name: '数据看板改版', owner: 'Alex', amount: 9600, updatedAt: '2026-02-17' },
  { id: 'A-1003', name: '文档站性能优化', owner: '周宁', amount: 4200, updatedAt: '2026-02-20' },
  { id: 'A-1004', name: '主题系统升级', owner: '林安', amount: 7600, updatedAt: '2026-02-15' },
  { id: 'A-1005', name: '移动端导航重构', owner: '陈可', amount: 15800, updatedAt: '2026-02-19' },
  { id: 'A-1006', name: '表单校验能力', owner: 'Alex', amount: 5400, updatedAt: '2026-02-16' },
]
const sort = ref({ key: 'updatedAt', order: 'desc' })
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDataTable
      v-model:sort="sort"
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="订单列表"
    />
    <p class="demo-hint">
      当前排序：{{ sort ? \`\${sort.key} · \${sort.order === 'asc' ? '升序' : '降序'}\` : '未排序' }}；
      点击可排序表头会在升序、降序与取消之间循环。
    </p>
  </div>
</template>
`,S_={class:"demo-stack",style:{"max-width":"100%"}},z_=C({__name:"FixedColumns",setup(e){const t=[{key:"id",title:"编号",width:120,fixed:"left"},{key:"name",title:"任务",width:220},{key:"owner",title:"负责人",width:120},{key:"status",title:"状态",width:120},{key:"duration",title:"耗时",width:100,align:"right"},{key:"updatedAt",title:"更新时间",width:140},{key:"actions",title:"操作",width:120,fixed:"right"}],n=[{id:"T-001",name:"整理设计 Token 清单",owner:"林安",status:"进行中",duration:"6h",updatedAt:"2026-02-20"},{id:"T-002",name:"补齐表格排序测试",owner:"周宁",status:"已完成",duration:"3h",updatedAt:"2026-02-19"},{id:"T-003",name:"复核深色主题对比度",owner:"Alex",status:"进行中",duration:"4h",updatedAt:"2026-02-19"},{id:"T-004",name:"重写文档示例说明",owner:"陈可",status:"待开始",duration:"2h",updatedAt:"2026-02-18"},{id:"T-005",name:"移动端表格降级验证",owner:"林安",status:"进行中",duration:"5h",updatedAt:"2026-02-17"},{id:"T-006",name:"发布前构建检查",owner:"周宁",status:"待开始",duration:"1h",updatedAt:"2026-02-17"}];return(o,s)=>(g(),y("div",S_,[d(r(ss),{columns:t,rows:n,"row-key":"id",caption:"任务排期",height:320,"caption-visible":""},{actions:f(()=>[d(r(I),{size:"small",type:"outline"},{default:f(()=>[...s[0]||(s[0]=[M("查看",-1)])]),_:1})]),_:1}),s[1]||(s[1]=v("p",{class:"demo-hint"}," 固定列必须声明像素宽度。容器宽度不足时，横向滚动发生在表格内部，左右两列始终可见。 ",-1))]))}}),A_=`<script setup lang="ts">
import type { DataTableColumn } from 'anemia-ui'
import { MButton, MDataTable } from 'anemia-ui'

interface Task {
  id: string
  name: string
  owner: string
  status: string
  duration: string
  updatedAt: string
}

const columns: DataTableColumn[] = [
  { key: 'id', title: '编号', width: 120, fixed: 'left' },
  { key: 'name', title: '任务', width: 220 },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'status', title: '状态', width: 120 },
  { key: 'duration', title: '耗时', width: 100, align: 'right' },
  { key: 'updatedAt', title: '更新时间', width: 140 },
  { key: 'actions', title: '操作', width: 120, fixed: 'right' },
]

const rows: Task[] = [
  {
    id: 'T-001',
    name: '整理设计 Token 清单',
    owner: '林安',
    status: '进行中',
    duration: '6h',
    updatedAt: '2026-02-20',
  },
  {
    id: 'T-002',
    name: '补齐表格排序测试',
    owner: '周宁',
    status: '已完成',
    duration: '3h',
    updatedAt: '2026-02-19',
  },
  {
    id: 'T-003',
    name: '复核深色主题对比度',
    owner: 'Alex',
    status: '进行中',
    duration: '4h',
    updatedAt: '2026-02-19',
  },
  {
    id: 'T-004',
    name: '重写文档示例说明',
    owner: '陈可',
    status: '待开始',
    duration: '2h',
    updatedAt: '2026-02-18',
  },
  {
    id: 'T-005',
    name: '移动端表格降级验证',
    owner: '林安',
    status: '进行中',
    duration: '5h',
    updatedAt: '2026-02-17',
  },
  {
    id: 'T-006',
    name: '发布前构建检查',
    owner: '周宁',
    status: '待开始',
    duration: '1h',
    updatedAt: '2026-02-17',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 100%">
    <MDataTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="任务排期"
      :height="320"
      caption-visible
    >
      <template #actions>
        <MButton size="small" type="outline">查看</MButton>
      </template>
    </MDataTable>
    <p class="demo-hint">
      固定列必须声明像素宽度。容器宽度不足时，横向滚动发生在表格内部，左右两列始终可见。
    </p>
  </div>
</template>
`,D_=`<script setup>
import { MButton, MDataTable } from 'anemia-ui'
const columns = [
  { key: 'id', title: '编号', width: 120, fixed: 'left' },
  { key: 'name', title: '任务', width: 220 },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'status', title: '状态', width: 120 },
  { key: 'duration', title: '耗时', width: 100, align: 'right' },
  { key: 'updatedAt', title: '更新时间', width: 140 },
  { key: 'actions', title: '操作', width: 120, fixed: 'right' },
]
const rows = [
  {
    id: 'T-001',
    name: '整理设计 Token 清单',
    owner: '林安',
    status: '进行中',
    duration: '6h',
    updatedAt: '2026-02-20',
  },
  {
    id: 'T-002',
    name: '补齐表格排序测试',
    owner: '周宁',
    status: '已完成',
    duration: '3h',
    updatedAt: '2026-02-19',
  },
  {
    id: 'T-003',
    name: '复核深色主题对比度',
    owner: 'Alex',
    status: '进行中',
    duration: '4h',
    updatedAt: '2026-02-19',
  },
  {
    id: 'T-004',
    name: '重写文档示例说明',
    owner: '陈可',
    status: '待开始',
    duration: '2h',
    updatedAt: '2026-02-18',
  },
  {
    id: 'T-005',
    name: '移动端表格降级验证',
    owner: '林安',
    status: '进行中',
    duration: '5h',
    updatedAt: '2026-02-17',
  },
  {
    id: 'T-006',
    name: '发布前构建检查',
    owner: '周宁',
    status: '待开始',
    duration: '1h',
    updatedAt: '2026-02-17',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 100%">
    <MDataTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="任务排期"
      :height="320"
      caption-visible
    >
      <template #actions>
        <MButton size="small" type="outline">查看</MButton>
      </template>
    </MDataTable>
    <p class="demo-hint">
      固定列必须声明像素宽度。容器宽度不足时，横向滚动发生在表格内部，左右两列始终可见。
    </p>
  </div>
</template>
`,E_={class:"demo-stack",style:{"max-width":"100%"}},P_=C({__name:"LargeData",setup(e){const t=["林安","Alex","周宁","陈可"],n=Array.from({length:200},(s,a)=>({id:a+1,name:`批处理任务 ${String(a+1).padStart(3,"0")}`,owner:t[a%t.length]??"林安",progress:a*7%101,duration:a*13%240})),o=[{key:"id",title:"编号",width:90,align:"right",sortable:!0},{key:"name",title:"任务",minWidth:200,sortable:!0},{key:"owner",title:"负责人",width:120},{key:"progress",title:"进度",width:160},{key:"duration",title:"耗时（分钟）",width:140,align:"right",sortable:!0}];return(s,a)=>(g(),y("div",E_,[d(r(ss),{columns:o,rows:r(n),"row-key":"id",caption:"批处理任务（200 行）",height:360},{progress:f(({value:i})=>[d(r(bt),{percent:Number(i),size:"small","show-info":!1,label:"任务进度"},null,8,["percent"])]),_:1},8,["rows"]),a[0]||(a[0]=v("p",{class:"demo-hint"}," 200 行数据不做虚拟滚动：排序、固定表头与内部滚动仍然可用，用来说明 Phase 03 的性能边界。 ",-1))]))}}),R_=`<script setup lang="ts">
import type { DataTableColumn } from 'anemia-ui'
import { MDataTable, MProgress } from 'anemia-ui'

interface Job {
  id: number
  name: string
  owner: string
  progress: number
  duration: number
}

const owners = ['林安', 'Alex', '周宁', '陈可']

const rows: Job[] = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  name: \`批处理任务 \${String(index + 1).padStart(3, '0')}\`,
  owner: owners[index % owners.length] ?? '林安',
  progress: (index * 7) % 101,
  duration: (index * 13) % 240,
}))

const columns: DataTableColumn[] = [
  { key: 'id', title: '编号', width: 90, align: 'right', sortable: true },
  { key: 'name', title: '任务', minWidth: 200, sortable: true },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'progress', title: '进度', width: 160 },
  { key: 'duration', title: '耗时（分钟）', width: 140, align: 'right', sortable: true },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 100%">
    <MDataTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="批处理任务（200 行）"
      :height="360"
    >
      <template #progress="{ value }">
        <MProgress :percent="Number(value)" size="small" :show-info="false" label="任务进度" />
      </template>
    </MDataTable>
    <p class="demo-hint">
      200 行数据不做虚拟滚动：排序、固定表头与内部滚动仍然可用，用来说明 Phase 03 的性能边界。
    </p>
  </div>
</template>
`,O_=`<script setup>
import { MDataTable, MProgress } from 'anemia-ui'
const owners = ['林安', 'Alex', '周宁', '陈可']
const rows = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  name: \`批处理任务 \${String(index + 1).padStart(3, '0')}\`,
  owner: owners[index % owners.length] ?? '林安',
  progress: (index * 7) % 101,
  duration: (index * 13) % 240,
}))
const columns = [
  { key: 'id', title: '编号', width: 90, align: 'right', sortable: true },
  { key: 'name', title: '任务', minWidth: 200, sortable: true },
  { key: 'owner', title: '负责人', width: 120 },
  { key: 'progress', title: '进度', width: 160 },
  { key: 'duration', title: '耗时（分钟）', width: 140, align: 'right', sortable: true },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 100%">
    <MDataTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="批处理任务（200 行）"
      :height="360"
    >
      <template #progress="{ value }">
        <MProgress :percent="Number(value)" size="small" :show-info="false" label="任务进度" />
      </template>
    </MDataTable>
    <p class="demo-hint">
      200 行数据不做虚拟滚动：排序、固定表头与内部滚动仍然可用，用来说明 Phase 03 的性能边界。
    </p>
  </div>
</template>
`,L_={class:"demo-stack",style:{"max-width":"720px"}},F_={class:"demo-row"},N_=C({__name:"States",setup(e){const t=[{key:"name",title:"成员",width:160,sortable:!0},{key:"role",title:"角色",width:140},{key:"joinedAt",title:"加入时间",minWidth:160}],n=[{id:"m-1",name:"林安",role:"设计工程师",joinedAt:"2024-03-12"},{id:"m-2",name:"Alex",role:"前端工程师",joinedAt:"2024-05-08"},{id:"m-3",name:"周宁",role:"质量工程师",joinedAt:"2024-09-21"}],o=A(!1),s=A(!1);return(a,i)=>(g(),y("div",L_,[v("div",F_,[d(r(I),{size:"small",onClick:i[0]||(i[0]=l=>o.value=!o.value)},{default:f(()=>[M(R(o.value?"结束加载":"模拟加载"),1)]),_:1}),d(r(I),{size:"small",type:"outline",onClick:i[1]||(i[1]=l=>s.value=!s.value)},{default:f(()=>[M(R(s.value?"恢复数据":"清空数据"),1)]),_:1})]),d(r(ss),{columns:t,rows:s.value?[]:n,"row-key":"id",caption:"团队成员",loading:o.value,"empty-text":"没有匹配的成员"},null,8,["rows","loading"]),i[2]||(i[2]=v("p",{class:"demo-hint"},'加载与空数据共享同一套状态：aria-busy、role="status" 与整行空状态。',-1))]))}}),J_=`<script setup lang="ts">
import type { DataTableColumn } from 'anemia-ui'
import { MButton, MDataTable } from 'anemia-ui'
import { ref } from 'vue'

interface Member {
  id: string
  name: string
  role: string
  joinedAt: string
}

const columns: DataTableColumn[] = [
  { key: 'name', title: '成员', width: 160, sortable: true },
  { key: 'role', title: '角色', width: 140 },
  { key: 'joinedAt', title: '加入时间', minWidth: 160 },
]

const rows: Member[] = [
  { id: 'm-1', name: '林安', role: '设计工程师', joinedAt: '2024-03-12' },
  { id: 'm-2', name: 'Alex', role: '前端工程师', joinedAt: '2024-05-08' },
  { id: 'm-3', name: '周宁', role: '质量工程师', joinedAt: '2024-09-21' },
]

const loading = ref(false)
const cleared = ref(false)
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <div class="demo-row">
      <MButton size="small" @click="loading = !loading">
        {{ loading ? '结束加载' : '模拟加载' }}
      </MButton>
      <MButton size="small" type="outline" @click="cleared = !cleared">
        {{ cleared ? '恢复数据' : '清空数据' }}
      </MButton>
    </div>

    <MDataTable
      :columns="columns"
      :rows="cleared ? [] : rows"
      row-key="id"
      caption="团队成员"
      :loading="loading"
      empty-text="没有匹配的成员"
    />

    <p class="demo-hint">加载与空数据共享同一套状态：aria-busy、role="status" 与整行空状态。</p>
  </div>
</template>
`,G_=`<script setup>
import { MButton, MDataTable } from 'anemia-ui'
import { ref } from 'vue'
const columns = [
  { key: 'name', title: '成员', width: 160, sortable: true },
  { key: 'role', title: '角色', width: 140 },
  { key: 'joinedAt', title: '加入时间', minWidth: 160 },
]
const rows = [
  { id: 'm-1', name: '林安', role: '设计工程师', joinedAt: '2024-03-12' },
  { id: 'm-2', name: 'Alex', role: '前端工程师', joinedAt: '2024-05-08' },
  { id: 'm-3', name: '周宁', role: '质量工程师', joinedAt: '2024-09-21' },
]
const loading = ref(false)
const cleared = ref(false)
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <div class="demo-row">
      <MButton size="small" @click="loading = !loading">
        {{ loading ? '结束加载' : '模拟加载' }}
      </MButton>
      <MButton size="small" type="outline" @click="cleared = !cleared">
        {{ cleared ? '恢复数据' : '清空数据' }}
      </MButton>
    </div>

    <MDataTable
      :columns="columns"
      :rows="cleared ? [] : rows"
      row-key="id"
      caption="团队成员"
      :loading="loading"
      empty-text="没有匹配的成员"
    />

    <p class="demo-hint">加载与空数据共享同一套状态：aria-busy、role="status" 与整行空状态。</p>
  </div>
</template>
`,U_={name:"data-table",category:"data",title:"DataTable 数据表格",summary:"面向真实数据集的表格：排序、固定列、粘性表头、加载与空状态，并在 100+ 行时保持可用。",description:"DataTable 与轻量的 MTable 分工明确：MTable 只负责语义化展示，DataTable 负责排序、固定列、内部滚动与统一状态。它仍然不是 DataGrid——不提供虚拟滚动、行选择、树形数据、列显隐或列宽拖拽，这些能力留给后续阶段。",status:"stable",since:"0.6.0",keywords:["data-table","table","表格","排序","固定列","大数据"],sections:[{id:"basic",title:"基础用法",description:"columns 定义列，rows 提供数据。可排序列在表头渲染按钮，点击在升序、降序与取消之间循环；v-model:sort 可以读取或接管排序状态。",demo:V_,code:T_,codeJs:I_},{id:"fixed-columns",title:"固定列与粘性表头",description:"fixed 为 left / right 的列必须声明像素宽度。容器较窄时只在表格内部横向滚动，左右固定列与表头始终保持可见。",demo:z_,code:A_,codeJs:D_},{id:"large-data",title:"大数据边界",description:"200 行数据不做虚拟滚动：排序、粘性表头与内部滚动仍然可用。超过这个量级时应在业务层分页，而不是继续堆行数。",demo:P_,code:R_,codeJs:O_},{id:"states",title:"加载与空状态",description:"loading 显示覆盖层并设置 aria-busy；rows 为空时渲染整行空状态。empty 与 loading 插槽可以完全替换默认内容。",demo:N_,code:J_,codeJs:G_}],api:[{id:"data-table-api",title:"MDataTable",props:[{name:"columns",type:"readonly DataTableColumn[]",defaultValue:"—",description:"列定义，包含 key、title、width、minWidth、align、sortable、fixed。"},{name:"rows",type:"readonly T[]",defaultValue:"—",description:"行数据；每个字段通过列 key 读取。"},{name:"rowKey",type:"string",defaultValue:"—",description:"稳定行标识字段；缺省时回退到行索引。"},{name:"caption",type:"string",defaultValue:"—",description:"表格标题，默认视觉隐藏但仍提供给辅助技术。"},{name:"captionVisible",type:"boolean",defaultValue:"false",description:"是否显示 caption。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"单元格字号与内边距档位。"},{name:"height",type:"string | number",defaultValue:"—",description:"固定表体高度；设置后表头粘性、表体内部滚动。"},{name:"maxHeight",type:"string | number",defaultValue:"—",description:"表体最大高度；内容超出后才出现内部纵向滚动。"},{name:"loading",type:"boolean",defaultValue:"false",description:"显示加载覆盖层，并把容器标记为 aria-busy。"},{name:"emptyText",type:"string",defaultValue:"'暂无数据'",description:"默认空状态文案。"},{name:"sort",type:"DataTableSort | null",defaultValue:"—",description:"受控排序状态，配合 v-model:sort 使用；传入后组件不再自持状态。"},{name:"defaultSort",type:"DataTableSort",defaultValue:"—",description:"非受控模式下的初始排序。"},{name:"layout",type:"'auto' | 'fixed'",defaultValue:"'auto'",description:"列宽策略；存在固定列时强制使用 fixed。"}],events:[{name:"update:sort",type:"(sort: DataTableSort | null) => void",description:"排序状态变化时触发，用于 v-model:sort。"},{name:"sort-change",type:"(sort: DataTableSort | null) => void",description:"排序状态变化时触发；取消排序时参数为 null。"}],slots:[{name:"[column.key]",type:"{ row, column, value, index }",description:"按列 key 命名的单元格插槽，用于渲染组件或自定义内容。"},{name:"empty",type:"—",description:"替换默认空状态；仍位于语义化表格单元格内。"},{name:"loading",type:"—",description:"替换默认加载覆盖层内容。"}]},{id:"data-table-column",title:"DataTableColumn",props:[{name:"key",type:"string",defaultValue:"—",description:"字段名，同时作为单元格插槽名。"},{name:"title",type:"string",defaultValue:"—",description:"表头文案。"},{name:"width",type:"string | number",defaultValue:"—",description:"首选列宽；数字按像素处理。固定列必须使用像素宽度。"},{name:"minWidth",type:"string | number",defaultValue:"—",description:"最小列宽；窄屏时由内部滚动兜底。"},{name:"align",type:"'left' | 'center' | 'right'",defaultValue:"—",description:"单元格与表头对齐方式。"},{name:"sortable",type:"boolean",defaultValue:"false",description:"是否渲染排序按钮并输出 aria-sort。"},{name:"fixed",type:"'left' | 'right'",defaultValue:"—",description:"固定列方向；需要可解析为像素的 width，否则不固定并警告。"}],events:[],slots:[]},{id:"data-table-sort",title:"DataTableSort",props:[{name:"key",type:"string",defaultValue:"—",description:"参与排序的列 key。"},{name:"order",type:"'asc' | 'desc'",defaultValue:"—",description:"排序方向；取消排序时整个对象为 null。"}],events:[],slots:[]}],notes:["DataTable 与 MTable 分工：MTable 只做语义化展示；需要排序、固定列、粘性表头或大数据边界时使用 DataTable。不要在 MTable 上追加这些 Props。",'固定列必须声明像素宽度（例如 120 或 "120px"），偏移量按同侧固定列累加；无法解析宽度时该列不会固定，并在开发环境给出 console.warn。',"排序是稳定的：数字按数值比较，其它值按中文 localeCompare 比较，空值始终位于末尾，与升降序无关。","传入 sort 后组件进入受控模式：必须监听 update:sort 并写回，否则点击表头不会改变排序结果。","100–200 行是当前阶段的性能边界，不做虚拟滚动。更大数据量应在业务层分页或等待后续阶段的数据组件。",'滚动容器在需要横向或纵向滚动时可获得焦点（role="region"），键盘用户可以滚动表格；caption 同时作为该区域的可访问名称。',"可排序列的表头按钮带有可访问名称与 aria-sort 状态；请始终提供 caption，让屏幕阅读器知道当前是哪张表。","DataTable 不提供行选择、树形数据、列显隐、列宽拖拽与导出，这些不属于 Phase 03 的范围。"]},H_={class:"demo-stack",style:{"max-width":"760px"}},j_=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",H_,[d(r(as),{columns:3},{default:f(()=>[d(r(Ne),{label:"姓名"},{default:f(()=>[...n[0]||(n[0]=[M("张伟",-1)])]),_:1}),d(r(Ne),{label:"部门"},{default:f(()=>[...n[1]||(n[1]=[M("产品设计",-1)])]),_:1}),d(r(Ne),{label:"职位"},{default:f(()=>[...n[2]||(n[2]=[M("高级产品设计师",-1)])]),_:1}),d(r(Ne),{label:"邮箱"},{default:f(()=>[...n[3]||(n[3]=[M("zhangwei@example.com",-1)])]),_:1}),d(r(Ne),{label:"电话"},{default:f(()=>[...n[4]||(n[4]=[M("138 0000 0000",-1)])]),_:1}),d(r(Ne),{label:"城市"},{default:f(()=>[...n[5]||(n[5]=[M("上海",-1)])]),_:1})]),_:1}),n[6]||(n[6]=v("p",{class:"demo-hint"}," 每个字段由 MDescriptionsItem 提供 label，值放在默认插槽中；默认三列布局会随容器宽度自适应。 ",-1))]))}}),W_=`<script setup lang="ts">
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions :columns="3">
      <MDescriptionsItem label="姓名">张伟</MDescriptionsItem>
      <MDescriptionsItem label="部门">产品设计</MDescriptionsItem>
      <MDescriptionsItem label="职位">高级产品设计师</MDescriptionsItem>
      <MDescriptionsItem label="邮箱">zhangwei@example.com</MDescriptionsItem>
      <MDescriptionsItem label="电话">138 0000 0000</MDescriptionsItem>
      <MDescriptionsItem label="城市">上海</MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      每个字段由 MDescriptionsItem 提供 label，值放在默认插槽中；默认三列布局会随容器宽度自适应。
    </p>
  </div>
</template>
`,q_=`<script setup>
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions :columns="3">
      <MDescriptionsItem label="姓名">张伟</MDescriptionsItem>
      <MDescriptionsItem label="部门">产品设计</MDescriptionsItem>
      <MDescriptionsItem label="职位">高级产品设计师</MDescriptionsItem>
      <MDescriptionsItem label="邮箱">zhangwei@example.com</MDescriptionsItem>
      <MDescriptionsItem label="电话">138 0000 0000</MDescriptionsItem>
      <MDescriptionsItem label="城市">上海</MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      每个字段由 MDescriptionsItem 提供 label，值放在默认插槽中；默认三列布局会随容器宽度自适应。
    </p>
  </div>
</template>
`,K_={class:"demo-stack",style:{"max-width":"760px"}},Q_=C({__name:"Bordered",setup(e){return(t,n)=>(g(),y("div",K_,[d(r(as),{bordered:"",columns:2,"label-width":"96px"},{default:f(()=>[d(r(Ne),{label:"订单号"},{default:f(()=>[...n[0]||(n[0]=[M("AUI-2026-0184",-1)])]),_:1}),d(r(Ne),{label:"下单时间"},{default:f(()=>[...n[1]||(n[1]=[M("2026-03-18 10:24",-1)])]),_:1}),d(r(Ne),{label:"客户"},{default:f(()=>[...n[2]||(n[2]=[M("上海青柚科技有限公司",-1)])]),_:1}),d(r(Ne),{label:"联系人"},{default:f(()=>[...n[3]||(n[3]=[M("李娜",-1)])]),_:1}),d(r(Ne),{label:"交付地址"},{default:f(()=>[...n[4]||(n[4]=[M(" 上海市徐汇区漕溪北路 88 号 12 层 ",-1)])]),_:1}),d(r(Ne),{label:"备注"},{default:f(()=>[...n[5]||(n[5]=[M(" 工作日 9:00–18:00 送达，请提前电话联系。 ",-1)])]),_:1})]),_:1}),n[6]||(n[6]=v("p",{class:"demo-hint"}," bordered 使用单线网格：容器负责右边与下边，单元格负责左边与上边，因此相邻单元格不会出现双线。 ",-1))]))}}),Y_=`<script setup lang="ts">
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions bordered :columns="2" label-width="96px">
      <MDescriptionsItem label="订单号">AUI-2026-0184</MDescriptionsItem>
      <MDescriptionsItem label="下单时间">2026-03-18 10:24</MDescriptionsItem>
      <MDescriptionsItem label="客户">上海青柚科技有限公司</MDescriptionsItem>
      <MDescriptionsItem label="联系人">李娜</MDescriptionsItem>
      <MDescriptionsItem label="交付地址"> 上海市徐汇区漕溪北路 88 号 12 层 </MDescriptionsItem>
      <MDescriptionsItem label="备注"> 工作日 9:00–18:00 送达，请提前电话联系。 </MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      bordered 使用单线网格：容器负责右边与下边，单元格负责左边与上边，因此相邻单元格不会出现双线。
    </p>
  </div>
</template>
`,X_=`<script setup>
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions bordered :columns="2" label-width="96px">
      <MDescriptionsItem label="订单号">AUI-2026-0184</MDescriptionsItem>
      <MDescriptionsItem label="下单时间">2026-03-18 10:24</MDescriptionsItem>
      <MDescriptionsItem label="客户">上海青柚科技有限公司</MDescriptionsItem>
      <MDescriptionsItem label="联系人">李娜</MDescriptionsItem>
      <MDescriptionsItem label="交付地址"> 上海市徐汇区漕溪北路 88 号 12 层 </MDescriptionsItem>
      <MDescriptionsItem label="备注"> 工作日 9:00–18:00 送达，请提前电话联系。 </MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      bordered 使用单线网格：容器负责右边与下边，单元格负责左边与上边，因此相邻单元格不会出现双线。
    </p>
  </div>
</template>
`,Z_={class:"demo-stack",style:{"max-width":"760px"}},ew=C({__name:"Span",setup(e){return(t,n)=>(g(),y("div",Z_,[d(r(as),{columns:3,"label-width":"120px"},{default:f(()=>[d(r(Ne),{label:"项目名称"},{default:f(()=>[...n[0]||(n[0]=[M("Anemia UI 文档站",-1)])]),_:1}),d(r(Ne),{label:"负责人"},{default:f(()=>[...n[1]||(n[1]=[M("陈晨",-1)])]),_:1}),d(r(Ne),{label:"阶段"},{default:f(()=>[...n[2]||(n[2]=[M("Phase 03",-1)])]),_:1}),d(r(Ne),{label:"范围",span:2},{default:f(()=>[...n[3]||(n[3]=[M(" 补全布局原语与结构化数据展示组件，并同步文档示例与 API 表格。 ",-1)])]),_:1}),d(r(Ne),{label:"状态"},{default:f(()=>[...n[4]||(n[4]=[M("进行中",-1)])]),_:1}),d(r(Ne),{label:"验收说明",span:3},{default:f(()=>[...n[5]||(n[5]=[M(" 所有组件通过 typecheck、lint、test 与构建；文档示例使用真实数据，不能只展示静态截图。 ",-1)])]),_:1})]),_:1}),n[6]||(n[6]=v("p",{class:"demo-hint"}," span 让某一项跨越多列，超出 columns 的值会被夹取；labelWidth 固定标签列宽度，让多行标签对齐。 ",-1))]))}}),tw=`<script setup lang="ts">
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions :columns="3" label-width="120px">
      <MDescriptionsItem label="项目名称">Anemia UI 文档站</MDescriptionsItem>
      <MDescriptionsItem label="负责人">陈晨</MDescriptionsItem>
      <MDescriptionsItem label="阶段">Phase 03</MDescriptionsItem>
      <MDescriptionsItem label="范围" :span="2">
        补全布局原语与结构化数据展示组件，并同步文档示例与 API 表格。
      </MDescriptionsItem>
      <MDescriptionsItem label="状态">进行中</MDescriptionsItem>
      <MDescriptionsItem label="验收说明" :span="3">
        所有组件通过 typecheck、lint、test 与构建；文档示例使用真实数据，不能只展示静态截图。
      </MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      span 让某一项跨越多列，超出 columns 的值会被夹取；labelWidth 固定标签列宽度，让多行标签对齐。
    </p>
  </div>
</template>
`,nw=`<script setup>
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions :columns="3" label-width="120px">
      <MDescriptionsItem label="项目名称">Anemia UI 文档站</MDescriptionsItem>
      <MDescriptionsItem label="负责人">陈晨</MDescriptionsItem>
      <MDescriptionsItem label="阶段">Phase 03</MDescriptionsItem>
      <MDescriptionsItem label="范围" :span="2">
        补全布局原语与结构化数据展示组件，并同步文档示例与 API 表格。
      </MDescriptionsItem>
      <MDescriptionsItem label="状态">进行中</MDescriptionsItem>
      <MDescriptionsItem label="验收说明" :span="3">
        所有组件通过 typecheck、lint、test 与构建；文档示例使用真实数据，不能只展示静态截图。
      </MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      span 让某一项跨越多列，超出 columns 的值会被夹取；labelWidth 固定标签列宽度，让多行标签对齐。
    </p>
  </div>
</template>
`,ow={class:"demo-stack",style:{"max-width":"760px"}},sw=C({__name:"Vertical",setup(e){return(t,n)=>(g(),y("div",ow,[d(r(as),{layout:"vertical",columns:3},{default:f(()=>[d(r(Ne),{label:"运行环境"},{default:f(()=>[...n[0]||(n[0]=[M("Node.js 20.19",-1)])]),_:1}),d(r(Ne),{label:"包管理器"},{default:f(()=>[...n[1]||(n[1]=[M("npm 10",-1)])]),_:1}),d(r(Ne),{label:"构建工具"},{default:f(()=>[...n[2]||(n[2]=[M("Vite 6",-1)])]),_:1}),d(r(Ne),{label:"组件库版本"},{default:f(()=>[...n[3]||(n[3]=[M("0.6.0",-1)])]),_:1}),d(r(Ne),{label:"主题"},{default:f(()=>[...n[4]||(n[4]=[M("Light / Dark / System",-1)])]),_:1}),d(r(Ne),{label:"目标浏览器"},{default:f(()=>[...n[5]||(n[5]=[M("现代常青浏览器",-1)])]),_:1})]),_:1}),n[6]||(n[6]=v("p",{class:"demo-hint"}," vertical 将标签放在值上方，适合字段名较长或需要突出字段值的场景；窄屏下会自动降为单列。 ",-1))]))}}),aw=`<script setup lang="ts">
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions layout="vertical" :columns="3">
      <MDescriptionsItem label="运行环境">Node.js 20.19</MDescriptionsItem>
      <MDescriptionsItem label="包管理器">npm 10</MDescriptionsItem>
      <MDescriptionsItem label="构建工具">Vite 6</MDescriptionsItem>
      <MDescriptionsItem label="组件库版本">0.6.0</MDescriptionsItem>
      <MDescriptionsItem label="主题">Light / Dark / System</MDescriptionsItem>
      <MDescriptionsItem label="目标浏览器">现代常青浏览器</MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      vertical 将标签放在值上方，适合字段名较长或需要突出字段值的场景；窄屏下会自动降为单列。
    </p>
  </div>
</template>
`,iw=`<script setup>
import { MDescriptions, MDescriptionsItem } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 760px">
    <MDescriptions layout="vertical" :columns="3">
      <MDescriptionsItem label="运行环境">Node.js 20.19</MDescriptionsItem>
      <MDescriptionsItem label="包管理器">npm 10</MDescriptionsItem>
      <MDescriptionsItem label="构建工具">Vite 6</MDescriptionsItem>
      <MDescriptionsItem label="组件库版本">0.6.0</MDescriptionsItem>
      <MDescriptionsItem label="主题">Light / Dark / System</MDescriptionsItem>
      <MDescriptionsItem label="目标浏览器">现代常青浏览器</MDescriptionsItem>
    </MDescriptions>
    <p class="demo-hint">
      vertical 将标签放在值上方，适合字段名较长或需要突出字段值的场景；窄屏下会自动降为单列。
    </p>
  </div>
</template>
`,lw={name:"descriptions",category:"data",title:"Descriptions 描述列表",summary:"以语义化的 dl / dt / dd 结构展示字段与值的对应关系，支持多列、边框、跨列与垂直布局。",description:"Descriptions 用于呈现对象的属性集合，例如用户资料、订单详情或部署信息。它只负责把「标签 — 值」组织成可读的网格，不承担表单或表格职责：值通过默认插槽自由组合组件与文本，需要编辑能力时应在业务侧组合表单控件。",status:"stable",since:"0.6.0",keywords:["descriptions","描述列表","详情","字段","定义列表"],sections:[{id:"basic",title:"基础用法",description:"columns 控制列数，每个 MDescriptionsItem 提供 label，值放在默认插槽中；六个字段按三列自动排布。",demo:j_,code:W_,codeJs:q_},{id:"bordered",title:"带边框",description:"bordered 绘制单线网格：容器负责右边与下边，单元格负责左边与上边，相邻单元格不会出现双线。",demo:Q_,code:Y_,codeJs:X_},{id:"span",title:"跨列与标签宽度",description:"span 让字段跨越多列，超过 columns 时自动夹取；labelWidth 固定标签列宽度，使多行标签保持对齐。",demo:ew,code:tw,codeJs:nw},{id:"vertical",title:"垂直布局",description:'layout="vertical" 将标签放在值上方，适合字段名较长或需要突出字段值的场景；窄屏下统一降为单列。',demo:sw,code:aw,codeJs:iw}],api:[{id:"descriptions-api",title:"MDescriptions",props:[{name:"columns",type:"number",defaultValue:"3",description:"网格列数；小于 1 的值按 1 处理。"},{name:"bordered",type:"boolean",defaultValue:"false",description:"绘制单线网格边框；标签单元格使用弱化背景。"},{name:"layout",type:"'horizontal' | 'vertical'",defaultValue:"'horizontal'",description:"标签与值同行（horizontal）或标签在上（vertical）。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"标签与值的字号、单元格内边距档位。"},{name:"labelWidth",type:"string",defaultValue:"—",description:'标签列固定宽度，接受任意 CSS 长度，如 "120px"。'}],events:[],slots:[{name:"default",type:"—",description:"MDescriptionsItem 列表，顺序决定网格中的位置。"}]},{id:"descriptions-item-api",title:"MDescriptionsItem",props:[{name:"label",type:"string",defaultValue:"—",description:"字段标签，必填，渲染为 dt。"},{name:"span",type:"number",defaultValue:"1",description:"跨列数；会夹取到父级 columns 范围内。"}],events:[],slots:[{name:"default",type:"—",description:"字段值，渲染为 dd；可包含文本或任意真实组件。"}]}],notes:["根节点使用原生 <dl>，每个条目由 <div> 包裹 <dt> 与 <dd>，辅助技术可以识别定义列表的语义。","窗口宽度不超过 640px 时降为单列；条目仍可设置 span，但不会导致页面横向溢出。","span 会被夹取到当前 columns 范围内：负值与 0 按 1 处理，小数向下取整，避免产生隐式网格列。","labelWidth 只影响水平布局的标签轨道；垂直布局中标签位于值上方，不需要固定宽度。","有边框模式的边框颜色来自 border Token，会随 Light / Dark 主题变化；不要再用额外包裹层叠加边框。","Descriptions 不提供 loading 或空状态。数据未就绪时请使用 MSkeleton，或由业务侧渲染 MEmpty。","值区域是默认插槽，不使用 value Prop；需要状态、链接或操作时直接放 MTag、MButton 等真实组件。"]},rw={class:"demo-stack",style:{"max-width":"560px"}},dw=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",rw,[n[1]||(n[1]=v("p",{class:"demo-hint"},"基础分割线用于分隔内容区块。",-1)),d(r(tn)),n[2]||(n[2]=v("p",{class:"demo-hint"},"带文字的分割线可以表达分组语义。",-1)),d(r(tn),null,{default:f(()=>[...n[0]||(n[0]=[M("或者",-1)])]),_:1}),n[3]||(n[3]=v("p",{class:"demo-hint"},"所有颜色都来自设计 Token，并自动适配双主题。",-1))]))}}),cw=`<script setup lang="ts">
import { MDivider } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <p class="demo-hint">基础分割线用于分隔内容区块。</p>
    <MDivider />
    <p class="demo-hint">带文字的分割线可以表达分组语义。</p>
    <MDivider>或者</MDivider>
    <p class="demo-hint">所有颜色都来自设计 Token，并自动适配双主题。</p>
  </div>
</template>
`,uw=`<script setup>
import { MDivider } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <p class="demo-hint">基础分割线用于分隔内容区块。</p>
    <MDivider />
    <p class="demo-hint">带文字的分割线可以表达分组语义。</p>
    <MDivider>或者</MDivider>
    <p class="demo-hint">所有颜色都来自设计 Token，并自动适配双主题。</p>
  </div>
</template>
`,pw={class:"demo-stack",style:{"max-width":"560px"}},mw=C({__name:"Positions",setup(e){return(t,n)=>(g(),y("div",pw,[d(r(tn),{"content-position":"left"},{default:f(()=>[...n[0]||(n[0]=[M("左侧标题",-1)])]),_:1}),d(r(tn),{"content-position":"center"},{default:f(()=>[...n[1]||(n[1]=[M("居中标题",-1)])]),_:1}),d(r(tn),{"content-position":"right"},{default:f(()=>[...n[2]||(n[2]=[M("右侧标题",-1)])]),_:1})]))}}),fw=`<script setup lang="ts">
import { MDivider } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MDivider content-position="left">左侧标题</MDivider>
    <MDivider content-position="center">居中标题</MDivider>
    <MDivider content-position="right">右侧标题</MDivider>
  </div>
</template>
`,vw=`<script setup>
import { MDivider } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MDivider content-position="left">左侧标题</MDivider>
    <MDivider content-position="center">居中标题</MDivider>
    <MDivider content-position="right">右侧标题</MDivider>
  </div>
</template>
`,gw={class:"demo-row",style:{height:"32px"}},hw=C({__name:"Vertical",setup(e){return(t,n)=>(g(),y("div",gw,[n[0]||(n[0]=v("span",null,"设计",-1)),d(r(tn),{direction:"vertical"}),n[1]||(n[1]=v("span",null,"开发",-1)),d(r(tn),{direction:"vertical"}),n[2]||(n[2]=v("span",null,"文档",-1)),d(r(tn),{direction:"vertical"}),n[3]||(n[3]=v("span",null,"测试",-1))]))}}),yw=`<script setup lang="ts">
import { MDivider } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row" style="height: 32px">
    <span>设计</span>
    <MDivider direction="vertical" />
    <span>开发</span>
    <MDivider direction="vertical" />
    <span>文档</span>
    <MDivider direction="vertical" />
    <span>测试</span>
  </div>
</template>
`,bw=`<script setup>
import { MDivider } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row" style="height: 32px">
    <span>设计</span>
    <MDivider direction="vertical" />
    <span>开发</span>
    <MDivider direction="vertical" />
    <span>文档</span>
    <MDivider direction="vertical" />
    <span>测试</span>
  </div>
</template>
`,Mw={name:"divider",category:"display",title:"Divider 分割线",summary:"以一条克制的线分隔内容，支持水平、垂直与带文字三种形态。",description:"分割线用于建立内容分组。优先使用留白和排版建立层级，只有在语义上确实需要分隔时才使用 Divider；不要用它装饰每一个区块。",status:"stable",since:"0.1.0",keywords:["divider","分割线","分隔","布局"],sections:[{id:"basic",title:"基础用法",description:"默认水平分割线占据整行；默认插槽可提供分组标题。",demo:dw,code:cw,codeJs:uw},{id:"positions",title:"文字位置",description:"contentPosition 控制文字在左、中、右三种位置，适用于不同层级的分组标题。",demo:mw,code:fw,codeJs:vw},{id:"vertical",title:"垂直分割线",description:"在横向排列的元信息之间使用垂直分割线，高度跟随当前行高。",demo:hw,code:yw,codeJs:bw}],api:[{id:"divider-api",title:"MDivider",props:[{name:"direction",type:"'horizontal' | 'vertical'",defaultValue:"'horizontal'",description:"分割线方向。"},{name:"contentPosition",type:"'left' | 'center' | 'right'",defaultValue:"'center'",description:"水平分割线中文字的位置；垂直模式忽略。"}],events:[],slots:[{name:"default",type:"—",description:"水平分割线中的文字或内容。"}]}],notes:["垂直分割线使用 1em 高度，适合与一行文本对齐；复杂布局请使用 CSS 边框。","垂直模式不会渲染默认插槽内容。",'元素带有 role="separator" 与 aria-orientation，辅助技术可以识别分隔关系。',"分割线颜色来自 divider Token，会随主题变化。"]},_w={class:"demo-stack"},ww={class:"demo-row"},kw=C({__name:"Basic",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",_w,[v("div",ww,[d(r(I),{onClick:o[0]||(o[0]=s=>t.value=!0)},{default:f(()=>[...o[4]||(o[4]=[M("打开抽屉",-1)])]),_:1})]),o[9]||(o[9]=v("p",{class:"demo-hint"},"按 Esc、点击关闭按钮或遮罩关闭；关闭后焦点回到触发按钮。",-1)),d(r(to),{modelValue:t.value,"onUpdate:modelValue":o[3]||(o[3]=s=>t.value=s),title:"项目设置"},{footer:f(()=>[d(r(I),{type:"ghost",onClick:o[1]||(o[1]=s=>t.value=!1)},{default:f(()=>[...o[5]||(o[5]=[M("取消",-1)])]),_:1}),d(r(I),{onClick:o[2]||(o[2]=s=>t.value=!1)},{default:f(()=>[...o[6]||(o[6]=[M("保存",-1)])]),_:1})]),default:f(()=>[o[7]||(o[7]=v("p",null,"抽屉用于承载与当前页面相关、但不需要打断整个流程的次级任务。",-1)),o[8]||(o[8]=v("p",null,"从右侧滑入，内容区独立滚动，页面滚动在打开期间被锁定。",-1))]),_:1},8,["modelValue"])]))}}),xw=`<script setup lang="ts">
import { MButton, MDrawer } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开抽屉</MButton>
    </div>
    <p class="demo-hint">按 Esc、点击关闭按钮或遮罩关闭；关闭后焦点回到触发按钮。</p>

    <MDrawer v-model="open" title="项目设置">
      <p>抽屉用于承载与当前页面相关、但不需要打断整个流程的次级任务。</p>
      <p>从右侧滑入，内容区独立滚动，页面滚动在打开期间被锁定。</p>
      <template #footer>
        <MButton type="ghost" @click="open = false">取消</MButton>
        <MButton @click="open = false">保存</MButton>
      </template>
    </MDrawer>
  </div>
</template>
`,Cw=`<script setup>
import { MButton, MDrawer } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开抽屉</MButton>
    </div>
    <p class="demo-hint">按 Esc、点击关闭按钮或遮罩关闭；关闭后焦点回到触发按钮。</p>

    <MDrawer v-model="open" title="项目设置">
      <p>抽屉用于承载与当前页面相关、但不需要打断整个流程的次级任务。</p>
      <p>从右侧滑入，内容区独立滚动，页面滚动在打开期间被锁定。</p>
      <template #footer>
        <MButton type="ghost" @click="open = false">取消</MButton>
        <MButton @click="open = false">保存</MButton>
      </template>
    </MDrawer>
  </div>
</template>
`,Bw={class:"demo-stack"},$w={class:"demo-row"},Vw={class:"drawer-row"},Tw={class:"drawer-row"},Iw={class:"demo-stack"},Sw=C({__name:"Custom",setup(e){const t=A(!1),n=A(!1);return(o,s)=>(g(),y("div",Bw,[v("div",$w,[d(r(I),{onClick:s[0]||(s[0]=a=>t.value=!0)},{default:f(()=>[...s[8]||(s[8]=[M("自定义页头页脚",-1)])]),_:1}),d(r(I),{type:"outline",onClick:s[1]||(s[1]=a=>n.value=!0)},{default:f(()=>[...s[9]||(s[9]=[M("隐藏页头页脚",-1)])]),_:1})]),d(r(to),{modelValue:t.value,"onUpdate:modelValue":s[5]||(s[5]=a=>t.value=a),"show-close":!1,"show-header-divider":!1,"show-footer-divider":!1,"overlay-color":"#0f172a","overlay-opacity":.36,"aria-label":"自定义抽屉"},{header:f(()=>[v("div",Vw,[s[11]||(s[11]=v("h2",{class:"drawer-heading"},"筛选条件",-1)),d(r(I),{size:"small",type:"ghost",onClick:s[2]||(s[2]=a=>t.value=!1)},{default:f(()=>[...s[10]||(s[10]=[M("收起",-1)])]),_:1})])]),footer:f(()=>[v("div",Tw,[d(r(I),{type:"ghost",onClick:s[3]||(s[3]=a=>t.value=!1)},{default:f(()=>[...s[12]||(s[12]=[M("重置",-1)])]),_:1}),d(r(I),{onClick:s[4]||(s[4]=a=>t.value=!1)},{default:f(()=>[...s[13]||(s[13]=[M("应用筛选",-1)])]),_:1})])]),default:f(()=>[s[14]||(s[14]=v("p",null,"抽屉同样支持隐藏页头、页脚与默认分割线，并完全通过插槽自定义内容。",-1)),s[15]||(s[15]=v("p",null,"遮罩颜色与透明度可以按需调整，适合需要更轻或更强的浮层对比度。",-1))]),_:1},8,["modelValue"]),d(r(to),{modelValue:n.value,"onUpdate:modelValue":s[7]||(s[7]=a=>n.value=a),"show-header":!1,"show-footer":!1,"aria-label":"完全自定义抽屉"},{default:f(()=>[v("div",Iw,[s[17]||(s[17]=v("h2",{class:"drawer-heading"},"完全自定义",-1)),s[18]||(s[18]=v("p",null,"showHeader 与 showFooter 为 false 时，抽屉只保留内容区域。",-1)),d(r(I),{onClick:s[6]||(s[6]=a=>n.value=!1)},{default:f(()=>[...s[16]||(s[16]=[M("关闭",-1)])]),_:1})])]),_:1},8,["modelValue"])]))}}),zw=de(Sw,[["__scopeId","data-v-18861428"]]),Aw=`<script setup lang="ts">
import { ref } from 'vue'

import { MButton, MDrawer } from 'anemia-ui'

const open = ref(false)
const bareOpen = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">自定义页头页脚</MButton>
      <MButton type="outline" @click="bareOpen = true">隐藏页头页脚</MButton>
    </div>

    <MDrawer
      v-model="open"
      :show-close="false"
      :show-header-divider="false"
      :show-footer-divider="false"
      overlay-color="#0f172a"
      :overlay-opacity="0.36"
      aria-label="自定义抽屉"
    >
      <template #header>
        <div class="drawer-row">
          <h2 class="drawer-heading">筛选条件</h2>
          <MButton size="small" type="ghost" @click="open = false">收起</MButton>
        </div>
      </template>

      <p>抽屉同样支持隐藏页头、页脚与默认分割线，并完全通过插槽自定义内容。</p>
      <p>遮罩颜色与透明度可以按需调整，适合需要更轻或更强的浮层对比度。</p>

      <template #footer>
        <div class="drawer-row">
          <MButton type="ghost" @click="open = false">重置</MButton>
          <MButton @click="open = false">应用筛选</MButton>
        </div>
      </template>
    </MDrawer>

    <MDrawer
      v-model="bareOpen"
      :show-header="false"
      :show-footer="false"
      aria-label="完全自定义抽屉"
    >
      <div class="demo-stack">
        <h2 class="drawer-heading">完全自定义</h2>
        <p>showHeader 与 showFooter 为 false 时，抽屉只保留内容区域。</p>
        <MButton @click="bareOpen = false">关闭</MButton>
      </div>
    </MDrawer>
  </div>
</template>

<style scoped>
.drawer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-3);
  width: 100%;
}

.drawer-heading {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: var(--m-font-size-lg);
  font-weight: var(--m-font-weight-semibold);
  line-height: var(--m-line-height-tight);
}
</style>
`,Dw=`<script setup>
import { ref } from 'vue'
import { MButton, MDrawer } from 'anemia-ui'
const open = ref(false)
const bareOpen = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">自定义页头页脚</MButton>
      <MButton type="outline" @click="bareOpen = true">隐藏页头页脚</MButton>
    </div>

    <MDrawer
      v-model="open"
      :show-close="false"
      :show-header-divider="false"
      :show-footer-divider="false"
      overlay-color="#0f172a"
      :overlay-opacity="0.36"
      aria-label="自定义抽屉"
    >
      <template #header>
        <div class="drawer-row">
          <h2 class="drawer-heading">筛选条件</h2>
          <MButton size="small" type="ghost" @click="open = false">收起</MButton>
        </div>
      </template>

      <p>抽屉同样支持隐藏页头、页脚与默认分割线，并完全通过插槽自定义内容。</p>
      <p>遮罩颜色与透明度可以按需调整，适合需要更轻或更强的浮层对比度。</p>

      <template #footer>
        <div class="drawer-row">
          <MButton type="ghost" @click="open = false">重置</MButton>
          <MButton @click="open = false">应用筛选</MButton>
        </div>
      </template>
    </MDrawer>

    <MDrawer
      v-model="bareOpen"
      :show-header="false"
      :show-footer="false"
      aria-label="完全自定义抽屉"
    >
      <div class="demo-stack">
        <h2 class="drawer-heading">完全自定义</h2>
        <p>showHeader 与 showFooter 为 false 时，抽屉只保留内容区域。</p>
        <MButton @click="bareOpen = false">关闭</MButton>
      </div>
    </MDrawer>
  </div>
</template>

<style scoped>
.drawer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-3);
  width: 100%;
}

.drawer-heading {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: var(--m-font-size-lg);
  font-weight: var(--m-font-weight-semibold);
  line-height: var(--m-line-height-tight);
}
</style>
`,Ew={class:"demo-stack"},Pw={class:"demo-row"},Rw=C({__name:"Locked",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",Ew,[v("div",Pw,[d(r(I),{onClick:o[0]||(o[0]=s=>t.value=!0)},{default:f(()=>[...o[3]||(o[3]=[M("打开不可关闭抽屉",-1)])]),_:1})]),d(r(to),{modelValue:t.value,"onUpdate:modelValue":o[2]||(o[2]=s=>t.value=s),title:"完成初始化",closable:!1,"mask-closable":!1,placement:"right"},{footer:f(()=>[d(r(I),{onClick:o[1]||(o[1]=s=>t.value=!1)},{default:f(()=>[...o[4]||(o[4]=[M("我已了解",-1)])]),_:1})]),default:f(()=>[o[5]||(o[5]=v("p",null,"closable 为 false 时隐藏关闭按钮并禁用 Esc；mask-closable 为 false 时点击遮罩不会关闭。",-1)),o[6]||(o[6]=v("p",null,"这种抽屉必须由业务在页脚提供明确的退出路径。",-1))]),_:1},8,["modelValue"])]))}}),Ow=`<script setup lang="ts">
import { MButton, MDrawer } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开不可关闭抽屉</MButton>
    </div>

    <MDrawer
      v-model="open"
      title="完成初始化"
      :closable="false"
      :mask-closable="false"
      placement="right"
    >
      <p>closable 为 false 时隐藏关闭按钮并禁用 Esc；mask-closable 为 false 时点击遮罩不会关闭。</p>
      <p>这种抽屉必须由业务在页脚提供明确的退出路径。</p>
      <template #footer>
        <MButton @click="open = false">我已了解</MButton>
      </template>
    </MDrawer>
  </div>
</template>
`,Lw=`<script setup>
import { MButton, MDrawer } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开不可关闭抽屉</MButton>
    </div>

    <MDrawer
      v-model="open"
      title="完成初始化"
      :closable="false"
      :mask-closable="false"
      placement="right"
    >
      <p>closable 为 false 时隐藏关闭按钮并禁用 Esc；mask-closable 为 false 时点击遮罩不会关闭。</p>
      <p>这种抽屉必须由业务在页脚提供明确的退出路径。</p>
      <template #footer>
        <MButton @click="open = false">我已了解</MButton>
      </template>
    </MDrawer>
  </div>
</template>
`,Fw={class:"demo-stack"},Nw={class:"demo-row"},Jw=C({__name:"Placements",setup(e){const t=A(!1),n=A("right"),o=["left","right","top","bottom"];function s(a){n.value=a,t.value=!0}return(a,i)=>(g(),y("div",Fw,[v("div",Nw,[(g(),y(re,null,Ce(o,l=>d(r(I),{key:l,type:"outline",onClick:c=>s(l)},{default:f(()=>[M(R(l),1)]),_:2},1032,["onClick"])),64))]),d(r(to),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),placement:n.value,title:`${n.value} 抽屉`},{default:f(()=>[...i[1]||(i[1]=[v("p",null,"placement 支持 left / right / top / bottom，动画方向与出现边缘保持一致。",-1)])]),_:1},8,["modelValue","placement","title"])]))}}),Gw=`<script setup lang="ts">
import { MButton, MDrawer, type DrawerPlacement } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
const placement = ref<DrawerPlacement>('right')
const placements: DrawerPlacement[] = ['left', 'right', 'top', 'bottom']

function show(value: DrawerPlacement): void {
  placement.value = value
  open.value = true
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton v-for="item in placements" :key="item" type="outline" @click="show(item)">
        {{ item }}
      </MButton>
    </div>

    <MDrawer v-model="open" :placement="placement" :title="\`\${placement} 抽屉\`">
      <p>placement 支持 left / right / top / bottom，动画方向与出现边缘保持一致。</p>
    </MDrawer>
  </div>
</template>
`,Uw=`<script setup>
import { MButton, MDrawer } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
const placement = ref('right')
const placements = ['left', 'right', 'top', 'bottom']
function show(value) {
  placement.value = value
  open.value = true
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton v-for="item in placements" :key="item" type="outline" @click="show(item)">
        {{ item }}
      </MButton>
    </div>

    <MDrawer v-model="open" :placement="placement" :title="\`\${placement} 抽屉\`">
      <p>placement 支持 left / right / top / bottom，动画方向与出现边缘保持一致。</p>
    </MDrawer>
  </div>
</template>
`,Hw={class:"demo-stack"},jw={class:"demo-row"},Ww=C({__name:"Sizes",setup(e){const t=A(!1),n=A("medium"),o=["small","medium","large"];function s(a){n.value=a,t.value=!0}return(a,i)=>(g(),y("div",Hw,[v("div",jw,[(g(),y(re,null,Ce(o,l=>d(r(I),{key:l,type:"outline",onClick:c=>s(l)},{default:f(()=>[M(R(l),1)]),_:2},1032,["onClick"])),64))]),d(r(to),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),size:n.value,title:`${n.value} 抽屉`},{default:f(()=>[...i[1]||(i[1]=[v("p",null,"small / medium / large 控制面板宽度；上下方向按同一档位换算高度。",-1),v("p",null,"移动端会以 100vw 为上限，避免面板超出视口。",-1)])]),_:1},8,["modelValue","size","title"])]))}}),qw=`<script setup lang="ts">
import { MButton, MDrawer, type DrawerSize } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
const size = ref<DrawerSize>('medium')
const sizes: DrawerSize[] = ['small', 'medium', 'large']

function show(value: DrawerSize): void {
  size.value = value
  open.value = true
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton v-for="item in sizes" :key="item" type="outline" @click="show(item)">
        {{ item }}
      </MButton>
    </div>

    <MDrawer v-model="open" :size="size" :title="\`\${size} 抽屉\`">
      <p>small / medium / large 控制面板宽度；上下方向按同一档位换算高度。</p>
      <p>移动端会以 100vw 为上限，避免面板超出视口。</p>
    </MDrawer>
  </div>
</template>
`,Kw=`<script setup>
import { MButton, MDrawer } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
const size = ref('medium')
const sizes = ['small', 'medium', 'large']
function show(value) {
  size.value = value
  open.value = true
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton v-for="item in sizes" :key="item" type="outline" @click="show(item)">
        {{ item }}
      </MButton>
    </div>

    <MDrawer v-model="open" :size="size" :title="\`\${size} 抽屉\`">
      <p>small / medium / large 控制面板宽度；上下方向按同一档位换算高度。</p>
      <p>移动端会以 100vw 为上限，避免面板超出视口。</p>
    </MDrawer>
  </div>
</template>
`,Qw={name:"drawer",category:"overlay",title:"Drawer 抽屉",summary:"从视口边缘滑入的次级面板，复用统一的浮层层级、焦点与滚动管理。",description:"抽屉用于承载与当前页面相关、但不需要打断整个流程的次级任务。它和 Modal 共用 useOverlay：层级栈、Escape 归属、滚动锁定、焦点陷阱与归还都由同一套基础设施保证。",status:"stable",since:"0.3.0",keywords:["drawer","抽屉","侧边栏","浮层","overlay","面板"],sections:[{id:"basic",title:"基础用法",description:"默认从右侧滑入；v-model 控制显隐，页脚插槽放置主要操作。",demo:kw,code:xw,codeJs:Cw},{id:"placements",title:"出现方向",description:"placement 支持 left / right / top / bottom，动画方向与出现边缘一致。",demo:Jw,code:Gw,codeJs:Uw},{id:"sizes",title:"尺寸",description:"small / medium / large 控制面板宽度；上下方向按同一档位换算高度。",demo:Ww,code:qw,codeJs:Kw},{id:"locked",title:"受控关闭",description:"closable 控制关闭按钮与 Esc，maskClosable 控制遮罩；关闭时必须由业务提供明确退出路径。",demo:Rw,code:Ow,codeJs:Lw},{id:"custom",title:"自定义页头页脚与遮罩",description:"showHeader / showFooter / showClose 与两个分割线开关控制默认结构，header / footer 插槽负责内容；overlayColor 与 overlayOpacity 可动态调整遮罩。",demo:zw,code:Aw,codeJs:Dw}],api:[{id:"drawer-api",title:"MDrawer",props:[{name:"modelValue",type:"boolean",defaultValue:"false",description:"抽屉是否可见，用于 v-model。"},{name:"title",type:"string",defaultValue:"—",description:"标题文本；提供 header 插槽时不渲染。"},{name:"placement",type:"'left' | 'right' | 'top' | 'bottom'",defaultValue:"'right'",description:"抽屉出现的方向。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"侧边宽度档位；上下方向换算为高度。"},{name:"closable",type:"boolean",defaultValue:"true",description:"显示关闭按钮，并允许 Esc 关闭。"},{name:"maskClosable",type:"boolean",defaultValue:"true",description:"允许按下遮罩关闭。"},{name:"lockScroll",type:"boolean",defaultValue:"true",description:"打开时锁定 body 滚动，关闭时恢复。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留抽屉并切换 display:none；unmount 销毁子树。"},{name:"showHeader",type:"boolean",defaultValue:"true",description:"是否渲染页头区域；header 插槽存在时负责页头内容。"},{name:"showFooter",type:"boolean",defaultValue:"true",description:"是否渲染 footer 插槽；没有 footer 插槽时页脚本身不会出现。"},{name:"showClose",type:"boolean",defaultValue:"true",description:"是否渲染内置关闭按钮；closable 仍单独控制 Esc。"},{name:"showHeaderDivider",type:"boolean",defaultValue:"true",description:"是否显示页头下方的默认分割线。"},{name:"showFooterDivider",type:"boolean",defaultValue:"true",description:"是否显示页脚上方的默认分割线。"},{name:"showOverlay",type:"boolean",defaultValue:"true",description:"是否渲染遮罩层。"},{name:"overlayColor",type:"string",defaultValue:"—",description:"遮罩颜色，接受任意 CSS 颜色；未设置时使用主题 overlay Token。"},{name:"overlayOpacity",type:"number",defaultValue:"1",description:"遮罩透明度（0–1），可与 overlayColor 组合动态修改。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"没有 title 或使用自定义 header 时的无障碍名称。"},{name:"id",type:"string",defaultValue:"—",description:"抽屉面板 id。"}],events:[{name:"update:modelValue",type:"(value: boolean) => void",description:"请求关闭时触发，用于 v-model。"},{name:"close",type:"(reason: 'close-button' | 'mask' | 'escape', nativeEvent?: Event) => void",description:"关闭请求的来源说明。"},{name:"opened",type:"() => void",description:"进入过渡结束后触发。"},{name:"closed",type:"() => void",description:"离开过渡结束后触发。"}],slots:[{name:"default",type:"—",description:"抽屉正文。"},{name:"header",type:"—",description:"自定义头部；提供时请同时提供 ariaLabel。"},{name:"footer",type:"—",description:"页脚操作区。"}]}],notes:["抽屉通过 Teleport 渲染到 body，不受父级 overflow 或 transform 裁剪。","与 Modal 共用 Overlay 基础设施：嵌套时只有最上层响应 Esc 与外部点击。","打开时焦点进入面板并限制 Tab 循环，关闭后归还焦点；body 滚动使用引用计数恢复。","closable 为 false 时必须自行提供关闭入口，否则键盘用户无法退出。","showClose 只隐藏内置关闭按钮，closable 仍控制 Esc；showHeader / showFooter 为 false 时页头页脚不渲染。","showHeaderDivider / showFooterDivider 只关闭默认分割线；需要保留结构但去掉线条时使用它们。","overlayColor 与 overlayOpacity 是响应式 props，可在打开过程中动态修改；showOverlay 为 false 时完全不渲染遮罩。","关闭动画拉长到慢速时长并配合标准缓动，抽屉不会在滑出时突然消失。","自定义 header 时默认标题不再渲染，请通过 ariaLabel 提供可访问名称。","抽屉适合次级任务；需要用户集中决策、且必须打断当前流程时优先使用 Modal。",'hide-mode="display" 适合需要保留表单输入或滚动位置的抽屉；默认 unmount 会销毁内部状态。']},Yw={class:"demo-stack"},Xw={class:"demo-hint"},Zw=C({__name:"Basic",setup(e){const t=A("尚未选择"),n=[{key:"edit",label:"编辑",icon:"link"},{key:"copy",label:"复制",icon:"copy"},{key:"share",label:"分享",icon:"external-link"}];function o(s,a){t.value=`${a.label}（${s}）`}return(s,a)=>(g(),y("div",Yw,[d(r(bo),{items:n,"aria-label":"更多操作",onSelect:o},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...a[0]||(a[0]=[M("更多操作",-1)])]),_:1})]),_:1}),v("p",Xw,"最近选择："+R(t.value),1)]))}}),ek=`<script setup lang="ts">
import { MButton, MDropdown, type DropdownItem } from 'anemia-ui'
import { ref } from 'vue'

const last = ref('尚未选择')
const items: DropdownItem[] = [
  { key: 'edit', label: '编辑', icon: 'link' },
  { key: 'copy', label: '复制', icon: 'copy' },
  { key: 'share', label: '分享', icon: 'external-link' },
]

function handleSelect(key: string, item: DropdownItem): void {
  last.value = \`\${item.label}（\${key}）\`
}
<\/script>

<template>
  <div class="demo-stack">
    <MDropdown :items="items" aria-label="更多操作" @select="handleSelect">
      <MButton size="small">更多操作</MButton>
    </MDropdown>
    <p class="demo-hint">最近选择：{{ last }}</p>
  </div>
</template>
`,tk=`<script setup>
import { MButton, MDropdown } from 'anemia-ui'
import { ref } from 'vue'
const last = ref('尚未选择')
const items = [
  { key: 'edit', label: '编辑', icon: 'link' },
  { key: 'copy', label: '复制', icon: 'copy' },
  { key: 'share', label: '分享', icon: 'external-link' },
]
function handleSelect(key, item) {
  last.value = \`\${item.label}（\${key}）\`
}
<\/script>

<template>
  <div class="demo-stack">
    <MDropdown :items="items" aria-label="更多操作" @select="handleSelect">
      <MButton size="small">更多操作</MButton>
    </MDropdown>
    <p class="demo-hint">最近选择：{{ last }}</p>
  </div>
</template>
`,nk={class:"demo-stack"},ok={class:"demo-hint"},sk=C({__name:"Controlled",setup(e){const t=A(!1),n=A("尚未选择"),o=[{key:"edit",label:"编辑"},{key:"copy",label:"复制"}];function s(a,i){n.value=`${i.label}（${a}）`}return(a,i)=>(g(),y("div",nk,[d(r(bo),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),trigger:"manual",items:o,"aria-label":"受控菜单",onSelect:s},{default:f(()=>[d(r(I),{type:"outline",size:"small"},{default:f(()=>[...i[2]||(i[2]=[M("菜单触发器",-1)])]),_:1})]),_:1},8,["modelValue"]),d(r(I),{size:"small",onClick:i[1]||(i[1]=l=>t.value=!t.value)},{default:f(()=>[M(R(t.value?"关闭菜单":"打开菜单"),1)]),_:1}),v("p",ok,"最近选择："+R(n.value)+'。trigger="manual" 时触发器点击不会自动开关。',1)]))}}),ak=`<script setup lang="ts">
import { MButton, MDropdown, type DropdownItem } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
const last = ref('尚未选择')
const items: DropdownItem[] = [
  { key: 'edit', label: '编辑' },
  { key: 'copy', label: '复制' },
]

function handleSelect(key: string, item: DropdownItem): void {
  last.value = \`\${item.label}（\${key}）\`
}
<\/script>

<template>
  <div class="demo-stack">
    <MDropdown
      v-model="open"
      trigger="manual"
      :items="items"
      aria-label="受控菜单"
      @select="handleSelect"
    >
      <MButton type="outline" size="small">菜单触发器</MButton>
    </MDropdown>

    <MButton size="small" @click="open = !open">
      {{ open ? '关闭菜单' : '打开菜单' }}
    </MButton>

    <p class="demo-hint">最近选择：{{ last }}。trigger="manual" 时触发器点击不会自动开关。</p>
  </div>
</template>
`,ik=`<script setup>
import { MButton, MDropdown } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
const last = ref('尚未选择')
const items = [
  { key: 'edit', label: '编辑' },
  { key: 'copy', label: '复制' },
]
function handleSelect(key, item) {
  last.value = \`\${item.label}（\${key}）\`
}
<\/script>

<template>
  <div class="demo-stack">
    <MDropdown
      v-model="open"
      trigger="manual"
      :items="items"
      aria-label="受控菜单"
      @select="handleSelect"
    >
      <MButton type="outline" size="small">菜单触发器</MButton>
    </MDropdown>

    <MButton size="small" @click="open = !open">
      {{ open ? '关闭菜单' : '打开菜单' }}
    </MButton>

    <p class="demo-hint">最近选择：{{ last }}。trigger="manual" 时触发器点击不会自动开关。</p>
  </div>
</template>
`,lk={class:"demo-stack"},rk={class:"custom-item"},dk={class:"custom-item__body"},ck={class:"custom-item__label"},uk={class:"custom-item__hint"},pk={class:"demo-hint"},mk=C({__name:"CustomItems",setup(e){const t=A("尚未选择"),n={edit:"修改当前记录",copy:"复制到剪贴板",share:"发送给协作者"},o=[{key:"edit",label:"编辑",icon:"link"},{key:"copy",label:"复制",icon:"copy"},{key:"share",label:"分享",icon:"external-link"}];function s(i){return n[i]??""}function a(i,l){t.value=`${l.label}（${i}）`}return(i,l)=>(g(),y("div",lk,[d(r(bo),{items:o,"aria-label":"更多操作",onSelect:a},{item:f(({item:c})=>[v("span",rk,[d(r(Lt),{name:c.icon??"link"},null,8,["name"]),v("span",dk,[v("span",ck,R(c.label),1),v("span",uk,R(s(c.key)),1)])])]),default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...l[0]||(l[0]=[M("更多操作",-1)])]),_:1})]),_:1}),v("p",pk,"最近选择："+R(t.value),1)]))}}),fk=de(mk,[["__scopeId","data-v-e92440b1"]]),vk=`<script setup lang="ts">
import { MButton, MDropdown, MIcon, type DropdownItem } from 'anemia-ui'
import { ref } from 'vue'

const last = ref('尚未选择')
const hints: Record<string, string> = {
  edit: '修改当前记录',
  copy: '复制到剪贴板',
  share: '发送给协作者',
}
const items: DropdownItem[] = [
  { key: 'edit', label: '编辑', icon: 'link' },
  { key: 'copy', label: '复制', icon: 'copy' },
  { key: 'share', label: '分享', icon: 'external-link' },
]

function hintFor(key: string): string {
  return hints[key] ?? ''
}

function handleSelect(key: string, item: DropdownItem): void {
  last.value = \`\${item.label}（\${key}）\`
}
<\/script>

<template>
  <div class="demo-stack">
    <MDropdown :items="items" aria-label="更多操作" @select="handleSelect">
      <MButton size="small">更多操作</MButton>

      <template #item="{ item }">
        <span class="custom-item">
          <MIcon :name="item.icon ?? 'link'" />
          <span class="custom-item__body">
            <span class="custom-item__label">{{ item.label }}</span>
            <span class="custom-item__hint">{{ hintFor(item.key) }}</span>
          </span>
        </span>
      </template>
    </MDropdown>

    <p class="demo-hint">最近选择：{{ last }}</p>
  </div>
</template>

<style scoped>
.custom-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  width: 100%;
  text-align: left;
}

.custom-item__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.custom-item__label {
  font-weight: 500;
}

.custom-item__hint {
  overflow: hidden;
  color: var(--m-color-text-tertiary);
  font-size: var(--m-font-size-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
`,gk=`<script setup>
import { MButton, MDropdown, MIcon } from 'anemia-ui'
import { ref } from 'vue'
const last = ref('尚未选择')
const hints = {
  edit: '修改当前记录',
  copy: '复制到剪贴板',
  share: '发送给协作者',
}
const items = [
  { key: 'edit', label: '编辑', icon: 'link' },
  { key: 'copy', label: '复制', icon: 'copy' },
  { key: 'share', label: '分享', icon: 'external-link' },
]
function hintFor(key) {
  return hints[key] ?? ''
}
function handleSelect(key, item) {
  last.value = \`\${item.label}（\${key}）\`
}
<\/script>

<template>
  <div class="demo-stack">
    <MDropdown :items="items" aria-label="更多操作" @select="handleSelect">
      <MButton size="small">更多操作</MButton>

      <template #item="{ item }">
        <span class="custom-item">
          <MIcon :name="item.icon ?? 'link'" />
          <span class="custom-item__body">
            <span class="custom-item__label">{{ item.label }}</span>
            <span class="custom-item__hint">{{ hintFor(item.key) }}</span>
          </span>
        </span>
      </template>
    </MDropdown>

    <p class="demo-hint">最近选择：{{ last }}</p>
  </div>
</template>

<style scoped>
.custom-item {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  width: 100%;
  text-align: left;
}

.custom-item__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.custom-item__label {
  font-weight: 500;
}

.custom-item__hint {
  overflow: hidden;
  color: var(--m-color-text-tertiary);
  font-size: var(--m-font-size-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
`,hk=C({__name:"Divided",setup(e){const t=[{key:"archive",label:"归档",icon:"check"},{key:"move",label:"移动",icon:"arrow-right",divided:!0},{key:"delete",label:"删除",icon:"close",danger:!0,divided:!0}];return(n,o)=>(g(),ke(r(bo),{items:t,"aria-label":"记录操作"},{default:f(()=>[d(r(I),{size:"small",type:"outline"},{default:f(()=>[...o[0]||(o[0]=[M("记录操作",-1)])]),_:1})]),_:1}))}}),yk=`<script setup lang="ts">
import { MButton, MDropdown, type DropdownItem } from 'anemia-ui'

const items: DropdownItem[] = [
  { key: 'archive', label: '归档', icon: 'check' },
  { key: 'move', label: '移动', icon: 'arrow-right', divided: true },
  { key: 'delete', label: '删除', icon: 'close', danger: true, divided: true },
]
<\/script>

<template>
  <MDropdown :items="items" aria-label="记录操作">
    <MButton size="small" type="outline">记录操作</MButton>
  </MDropdown>
</template>
`,bk=`<script setup>
import { MButton, MDropdown } from 'anemia-ui'
const items = [
  { key: 'archive', label: '归档', icon: 'check' },
  { key: 'move', label: '移动', icon: 'arrow-right', divided: true },
  { key: 'delete', label: '删除', icon: 'close', danger: true, divided: true },
]
<\/script>

<template>
  <MDropdown :items="items" aria-label="记录操作">
    <MButton size="small" type="outline">记录操作</MButton>
  </MDropdown>
</template>
`,Mk=C({__name:"Placement",setup(e){const t=[{key:"top-1",label:"置顶"},{key:"top-2",label:"标为已读"}];return(n,o)=>(g(),ke(r(bo),{items:t,placement:"top","aria-label":"向上展开"},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...o[0]||(o[0]=[M("向上展开",-1)])]),_:1})]),_:1}))}}),_k=`<script setup lang="ts">
import { MButton, MDropdown, type DropdownItem } from 'anemia-ui'

const items: DropdownItem[] = [
  { key: 'top-1', label: '置顶' },
  { key: 'top-2', label: '标为已读' },
]
<\/script>

<template>
  <MDropdown :items="items" placement="top" aria-label="向上展开">
    <MButton size="small">向上展开</MButton>
  </MDropdown>
</template>
`,wk=`<script setup>
import { MButton, MDropdown } from 'anemia-ui'
const items = [
  { key: 'top-1', label: '置顶' },
  { key: 'top-2', label: '标为已读' },
]
<\/script>

<template>
  <MDropdown :items="items" placement="top" aria-label="向上展开">
    <MButton size="small">向上展开</MButton>
  </MDropdown>
</template>
`,kk={name:"dropdown",category:"overlay",title:"Dropdown 下拉菜单",summary:"由触发器展开的操作菜单，支持键盘导航、自定义菜单项、受控模式与焦点归还。",description:"Dropdown 是菜单按钮模式：展开后焦点进入第一个可用菜单项，方向键、Home / End 在菜单内移动，Enter / Space 触发原生按钮行为。菜单关闭后焦点回到触发器，Tab 会直接关闭菜单而不是进入页面末尾。菜单项内容可以通过 item 插槽完全自定义。",status:"stable",since:"0.4.0",keywords:["dropdown","菜单","操作","menu","下拉"],sections:[{id:"basic",title:"基础用法",description:"items 描述菜单项，select 事件返回 key 与完整菜单项。",demo:Zw,code:ek,codeJs:tk},{id:"custom-items",title:"自定义菜单项",description:"item 插槽替换菜单项内部内容，外层 button、焦点与键盘行为保持不变。",demo:fk,code:vk,codeJs:gk},{id:"controlled",title:"受控菜单",description:'trigger="manual" 关闭自动开关；v-model 让外部状态成为唯一事实来源。',demo:sk,code:ak,codeJs:ik},{id:"divided",title:"分隔线与危险项",description:"divided 在菜单项上方加分隔线，danger 使用危险色表达破坏性操作。",demo:hk,code:yk,codeJs:bk},{id:"placement",title:"向上展开",description:'placement="top" 适用于靠近视口底部的触发器；align 控制水平对齐。',demo:Mk,code:_k,codeJs:wk}],api:[{id:"dropdown-api",title:"MDropdown",props:[{name:"items",type:"DropdownItem[]",defaultValue:"[]",description:"菜单项，每项包含 key / label / icon / disabled / danger / divided。"},{name:"modelValue",type:"boolean",defaultValue:"—",description:"受控开关；配合 v-model 使用。"},{name:"trigger",type:"'click' | 'manual'",defaultValue:"'click'",description:"触发方式；manual 禁用触发器点击。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留菜单并切换 display:none；unmount 销毁菜单。"},{name:"align",type:"'start' | 'center' | 'end'",defaultValue:"'start'",description:"菜单相对触发器的水平对齐方式。"},{name:"placement",type:"'top' | 'bottom'",defaultValue:"'bottom'",description:"菜单出现方向。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用整个菜单。"},{name:"minWidth",type:"number",defaultValue:"200",description:"菜单最小宽度（px）。"},{name:"closeOnSelect",type:"boolean",defaultValue:"true",description:"选择菜单项后是否自动关闭。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"菜单的无障碍名称。"}],events:[{name:"select",type:"(key: string, item: DropdownItem) => void",description:"选择可用菜单项时触发。"},{name:"update:modelValue",type:"(open: boolean) => void",description:"请求切换菜单；受控时由父级写回 modelValue 后才会真正打开或关闭。"},{name:"visible-change",type:"(open: boolean) => void",description:"菜单实际打开或关闭后触发；受控父级拒绝更新时不会触发。"}],slots:[{name:"default",type:"—",description:"触发器内容。"},{name:"item",type:"{ item: DropdownItem; index: number }",description:"自定义每个菜单项内部内容；外层按钮与键盘行为保留。"},{name:"empty",type:"—",description:"items 为空时的内容。"}]}],notes:["菜单项使用原生 button，Enter / Space 的激活行为由浏览器保证；item 插槽只替换内容，不改变外层语义。","展开后焦点进入第一个可用项；方向键循环移动，Home / End 跳到首尾。","Tab 会关闭菜单并把焦点还给触发器，避免焦点进入 body 末尾的 Teleport 容器。","禁用的菜单项不可聚焦、不可选择；divided 只影响视觉分隔。","菜单默认与触发器起始边对齐；触发器容器很宽时不会再按整块容器居中。","触发器离开视口后菜单会自动收起，不会停留在屏幕边缘。",'trigger="manual" 适合由选中项、路由或外部按钮控制的场景；不响应外部点击，仍可用 Escape、v-model 或实例的 open / close / toggle。',"受控模式下 update:modelValue 只表达请求；visible-change 反映父级接受后的真实菜单状态。",'hide-mode="display" 会保留菜单 DOM 与内部状态；默认 unmount 更节省 DOM。',"当前不支持子菜单、多级菜单与复选菜单。"]},xk={class:"demo-stack",style:{"max-width":"460px"}},Ck=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",xk,[d(r(fo)),d(r(fo),{title:"没有匹配的组件",description:"尝试调整筛选条件，或换一个关键词重新搜索。"})]))}}),Bk=`<script setup lang="ts">
import { MEmpty } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MEmpty />
    <MEmpty title="没有匹配的组件" description="尝试调整筛选条件，或换一个关键词重新搜索。" />
  </div>
</template>
`,$k=`<script setup>
import { MEmpty } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MEmpty />
    <MEmpty title="没有匹配的组件" description="尝试调整筛选条件，或换一个关键词重新搜索。" />
  </div>
</template>
`,Vk={class:"demo-stack",style:{"max-width":"460px"}},Tk={class:"demo-hint"},Ik=C({__name:"Action",setup(e){const t=A(0);function n(){t.value+=1}return(o,s)=>(g(),y("div",Vk,[d(r(fo),{icon:"error",title:"加载失败",description:"网络连接中断，请检查网络后重试。"},{action:f(()=>[d(r(I),{size:"small",type:"outline",onClick:n},{default:f(()=>[...s[0]||(s[0]=[M("重试",-1)])]),_:1})]),_:1}),v("p",Tk,"已重试 "+R(t.value)+" 次。",1)]))}}),Sk=`<script setup lang="ts">
import { MButton, MEmpty } from 'anemia-ui'
import { ref } from 'vue'

const retries = ref(0)

function retry(): void {
  retries.value += 1
}
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MEmpty icon="error" title="加载失败" description="网络连接中断，请检查网络后重试。">
      <template #action>
        <MButton size="small" type="outline" @click="retry">重试</MButton>
      </template>
    </MEmpty>
    <p class="demo-hint">已重试 {{ retries }} 次。</p>
  </div>
</template>
`,zk=`<script setup>
import { MButton, MEmpty } from 'anemia-ui'
import { ref } from 'vue'
const retries = ref(0)
function retry() {
  retries.value += 1
}
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MEmpty icon="error" title="加载失败" description="网络连接中断，请检查网络后重试。">
      <template #action>
        <MButton size="small" type="outline" @click="retry">重试</MButton>
      </template>
    </MEmpty>
    <p class="demo-hint">已重试 {{ retries }} 次。</p>
  </div>
</template>
`,Ak=C({__name:"Compact",setup(e){return(t,n)=>(g(),ke(r(gt),{style:{"max-width":"460px"}},{header:f(()=>[...n[0]||(n[0]=[v("p",{class:"compact-title"},"最近活动",-1)])]),default:f(()=>[d(r(fo),{compact:"",title:"暂无活动记录",description:"成员完成操作后，记录会显示在这里。"})]),_:1}))}}),Dk=de(Ak,[["__scopeId","data-v-e88fe883"]]),Ek=`<script setup lang="ts">
import { MCard, MEmpty } from 'anemia-ui'
<\/script>

<template>
  <MCard style="max-width: 460px">
    <template #header>
      <p class="compact-title">最近活动</p>
    </template>
    <MEmpty compact title="暂无活动记录" description="成员完成操作后，记录会显示在这里。" />
  </MCard>
</template>

<style scoped>
.compact-title {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: 15px;
  font-weight: 600;
}
</style>
`,Pk=`<script setup>
import { MCard, MEmpty } from 'anemia-ui'
<\/script>

<template>
  <MCard style="max-width: 460px">
    <template #header>
      <p class="compact-title">最近活动</p>
    </template>
    <MEmpty compact title="暂无活动记录" description="成员完成操作后，记录会显示在这里。" />
  </MCard>
</template>

<style scoped>
.compact-title {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: 15px;
  font-weight: 600;
}
</style>
`,Rk={name:"empty",category:"feedback",title:"Empty 空状态",summary:"用统一图标、标题与描述表达「暂无数据」，并为加载失败提供恢复入口。",description:'空状态是界面必须认真设计的一种状态：它告诉用户为什么这里是空的，以及接下来可以做什么。MEmpty 统一了图标、标题、描述与操作区的位置；错误状态通过 icon="error" 与 #action 插槽表达重试，而不是另造一套组件。',status:"stable",since:"0.6.0",keywords:["empty","空状态","暂无数据","空结果","错误","反馈"],sections:[{id:"basic",title:"基础用法",description:"默认展示「暂无数据」与 inbox 图标；title 与 description 用于说明具体场景。",demo:Ck,code:Bk,codeJs:$k},{id:"action",title:"加载失败与重试",description:'错误状态使用 icon="error"，并通过 #action 插槽提供重试按钮；只展示错误而不给出恢复路径是不可用的状态。',demo:Ik,code:Sk,codeJs:zk},{id:"compact",title:"紧凑用法",description:"compact 收紧内边距与图标尺寸，适合放进 Card、表格单元格或弹层内部。",demo:Dk,code:Ek,codeJs:Pk}],api:[{id:"empty-api",title:"MEmpty",props:[{name:"title",type:"string",defaultValue:"'暂无数据'",description:"主标题，说明当前没有什么。"},{name:"description",type:"string",defaultValue:"—",description:"补充说明，例如空状态的原因或下一步操作。"},{name:"icon",type:"IconName",defaultValue:"'inbox'",description:"图标名称，来自统一 MIcon 注册表。"},{name:"compact",type:"boolean",defaultValue:"false",description:"收紧内边距与图标尺寸，用于 Card 或表格内部。"}],events:[],slots:[{name:"icon",type:"—",description:"替换默认图标；容器已设置 aria-hidden。"},{name:"default",type:"—",description:"description 下方的额外说明内容。"},{name:"action",type:"—",description:"操作区，例如重试或创建按钮。"}]}],notes:['根节点使用 role="status"，状态出现或更新时辅助技术可以感知；图标本身是装饰，已设置 aria-hidden="true"。','空结果使用 MEmpty；加载失败使用 MEmpty + icon="error" + #action 提供重试。不要只显示错误图标而不给恢复路径。',"标题需要说明「没有什么」，描述补充原因或下一步；避免所有页面都只写「暂无数据」。","compact 适合 Card、表格单元格、弹层等紧凑区域；MList 与 MDataTable 的内置空状态已经采用紧凑形态。","组件不内置按钮，避免与业务操作耦合；所有操作通过 #action 插槽传入，按钮文案应明确（例如「重试」「新建项目」）。","表单字段的校验错误属于字段级反馈，应使用 Form 的错误提示，而不是 MEmpty。"]},Ok={class:"demo-stack"},Lk={class:"demo-row"},Fk={class:"demo-hint"},Nk=C({__name:"Basic",setup(e){const t=En({name:"",email:""}),n={name:[{required:!0,message:"请输入姓名",trigger:"blur"}],email:[{required:!0,message:"请输入邮箱",trigger:"blur"},{pattern:/^[^@\s]+@[^@\s]+\.[^@\s]+$/,message:"邮箱格式不正确",trigger:"blur"}]},o=A(null),s=A("");function a(i){s.value=i?"校验通过，可以提交。":"请先修正表单中的错误。"}return(i,l)=>(g(),y("div",Ok,[d(r(Ko),{ref_key:"formRef",ref:o,model:t,rules:n,"aria-label":"账户信息",onSubmit:a},{default:f(()=>[d(r(mn),{prop:"name",label:"姓名",for:"form-name"},{default:f(()=>[d(r(He),{id:"form-name",modelValue:t.name,"onUpdate:modelValue":l[0]||(l[0]=c=>t.name=c),placeholder:"请输入姓名"},null,8,["modelValue"])]),_:1}),d(r(mn),{prop:"email",label:"邮箱",for:"form-email",hint:"用于接收通知"},{default:f(()=>[d(r(He),{id:"form-email",modelValue:t.email,"onUpdate:modelValue":l[1]||(l[1]=c=>t.email=c),placeholder:"name@example.com"},null,8,["modelValue"])]),_:1}),v("div",Lk,[d(r(I),{type:"primary","native-type":"submit"},{default:f(()=>[...l[3]||(l[3]=[M("提交",-1)])]),_:1}),d(r(I),{type:"ghost",onClick:l[2]||(l[2]=c=>o.value?.resetFields())},{default:f(()=>[...l[4]||(l[4]=[M("重置",-1)])]),_:1})])]),_:1},8,["model"]),v("p",Fk,R(s.value),1)]))}}),Jk=`<script setup lang="ts">
import { MButton, MForm, MFormItem, MInput, type FormExpose, type FormRules } from 'anemia-ui'
import { reactive, ref } from 'vue'

const model = reactive({ name: '', email: '' })
const rules: FormRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { pattern: /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/, message: '邮箱格式不正确', trigger: 'blur' },
  ],
}
const formRef = ref<FormExpose | null>(null)
const result = ref('')

function handleSubmit(valid: boolean): void {
  result.value = valid ? '校验通过，可以提交。' : '请先修正表单中的错误。'
}
<\/script>

<template>
  <div class="demo-stack">
    <MForm ref="formRef" :model="model" :rules="rules" aria-label="账户信息" @submit="handleSubmit">
      <MFormItem prop="name" label="姓名" for="form-name">
        <MInput id="form-name" v-model="model.name" placeholder="请输入姓名" />
      </MFormItem>

      <MFormItem prop="email" label="邮箱" for="form-email" hint="用于接收通知">
        <MInput id="form-email" v-model="model.email" placeholder="name@example.com" />
      </MFormItem>

      <div class="demo-row">
        <MButton type="primary" native-type="submit">提交</MButton>
        <MButton type="ghost" @click="formRef?.resetFields()">重置</MButton>
      </div>
    </MForm>

    <p class="demo-hint">{{ result }}</p>
  </div>
</template>
`,Gk=`<script setup>
import { MButton, MForm, MFormItem, MInput } from 'anemia-ui'
import { reactive, ref } from 'vue'
const model = reactive({ name: '', email: '' })
const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { pattern: /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/, message: '邮箱格式不正确', trigger: 'blur' },
  ],
}
const formRef = ref(null)
const result = ref('')
function handleSubmit(valid) {
  result.value = valid ? '校验通过，可以提交。' : '请先修正表单中的错误。'
}
<\/script>

<template>
  <div class="demo-stack">
    <MForm ref="formRef" :model="model" :rules="rules" aria-label="账户信息" @submit="handleSubmit">
      <MFormItem prop="name" label="姓名" for="form-name">
        <MInput id="form-name" v-model="model.name" placeholder="请输入姓名" />
      </MFormItem>

      <MFormItem prop="email" label="邮箱" for="form-email" hint="用于接收通知">
        <MInput id="form-email" v-model="model.email" placeholder="name@example.com" />
      </MFormItem>

      <div class="demo-row">
        <MButton type="primary" native-type="submit">提交</MButton>
        <MButton type="ghost" @click="formRef?.resetFields()">重置</MButton>
      </div>
    </MForm>

    <p class="demo-hint">{{ result }}</p>
  </div>
</template>
`,Uk={class:"demo-stack"},Hk=C({__name:"Layout",setup(e){const t=En({company:"",contact:""});return(n,o)=>(g(),y("div",Uk,[d(r(Ko),{model:t,"label-position":"left","label-width":"88px","aria-label":"右侧标签表单"},{default:f(()=>[d(r(mn),{prop:"company",label:"公司",for:"form-company"},{default:f(()=>[d(r(He),{id:"form-company",modelValue:t.company,"onUpdate:modelValue":o[0]||(o[0]=s=>t.company=s),placeholder:"公司名称"},null,8,["modelValue"])]),_:1}),d(r(mn),{prop:"contact",label:"联系人",for:"form-contact",hint:"用于紧急联系"},{default:f(()=>[d(r(He),{id:"form-contact",modelValue:t.contact,"onUpdate:modelValue":o[1]||(o[1]=s=>t.contact=s),placeholder:"联系人姓名"},null,8,["modelValue"])]),_:1})]),_:1},8,["model"]),d(r(Ko),{model:t,"label-position":"top",disabled:"","aria-label":"禁用表单"},{default:f(()=>[d(r(mn),{label:"公司"},{default:f(()=>[d(r(He),{"model-value":t.company,placeholder:"整张表单被禁用"},null,8,["model-value"])]),_:1}),d(r(mn),{label:"联系人"},{default:f(()=>[d(r(I),{disabled:""},{default:f(()=>[...o[2]||(o[2]=[M("不可点击",-1)])]),_:1})]),_:1})]),_:1},8,["model"])]))}}),jk=`<script setup lang="ts">
import { MButton, MForm, MFormItem, MInput } from 'anemia-ui'
import { reactive } from 'vue'

const model = reactive({ company: '', contact: '' })
<\/script>

<template>
  <div class="demo-stack">
    <MForm :model="model" label-position="left" label-width="88px" aria-label="右侧标签表单">
      <MFormItem prop="company" label="公司" for="form-company">
        <MInput id="form-company" v-model="model.company" placeholder="公司名称" />
      </MFormItem>
      <MFormItem prop="contact" label="联系人" for="form-contact" hint="用于紧急联系">
        <MInput id="form-contact" v-model="model.contact" placeholder="联系人姓名" />
      </MFormItem>
    </MForm>

    <MForm :model="model" label-position="top" disabled aria-label="禁用表单">
      <MFormItem label="公司">
        <MInput :model-value="model.company" placeholder="整张表单被禁用" />
      </MFormItem>
      <MFormItem label="联系人">
        <MButton disabled>不可点击</MButton>
      </MFormItem>
    </MForm>
  </div>
</template>
`,Wk=`<script setup>
import { MButton, MForm, MFormItem, MInput } from 'anemia-ui'
import { reactive } from 'vue'
const model = reactive({ company: '', contact: '' })
<\/script>

<template>
  <div class="demo-stack">
    <MForm :model="model" label-position="left" label-width="88px" aria-label="右侧标签表单">
      <MFormItem prop="company" label="公司" for="form-company">
        <MInput id="form-company" v-model="model.company" placeholder="公司名称" />
      </MFormItem>
      <MFormItem prop="contact" label="联系人" for="form-contact" hint="用于紧急联系">
        <MInput id="form-contact" v-model="model.contact" placeholder="联系人姓名" />
      </MFormItem>
    </MForm>

    <MForm :model="model" label-position="top" disabled aria-label="禁用表单">
      <MFormItem label="公司">
        <MInput :model-value="model.company" placeholder="整张表单被禁用" />
      </MFormItem>
      <MFormItem label="联系人">
        <MButton disabled>不可点击</MButton>
      </MFormItem>
    </MForm>
  </div>
</template>
`,qk={class:"demo-stack"},Kk={class:"demo-hint"},Qk=C({__name:"Validation",setup(e){const t=En({username:"",age:null}),n={username:[{required:!0,message:"请输入用户名",trigger:"blur"},{min:3,max:12,message:"用户名需要 3–12 个字符",trigger:"blur"}],age:[{validator:i=>typeof i=="number"&&i>=18?!0:"必须年满 18 岁",trigger:["blur","change"]}]},o=A(null),s=A("");async function a(){const i=await o.value?.validate();s.value=i?"全部字段校验通过。":"仍有字段未通过校验。"}return(i,l)=>(g(),y("div",qk,[d(r(Ko),{ref_key:"formRef",ref:o,model:t,rules:n,"aria-label":"注册信息"},{default:f(()=>[d(r(mn),{prop:"username",label:"用户名",for:"form-username"},{default:f(()=>[d(r(He),{id:"form-username",modelValue:t.username,"onUpdate:modelValue":l[0]||(l[0]=c=>t.username=c),placeholder:"3–12 个字符"},null,8,["modelValue"])]),_:1}),d(r(mn),{prop:"age",label:"年龄",for:"form-age"},{default:f(()=>[d(r(Yn),{id:"form-age",modelValue:t.age,"onUpdate:modelValue":l[1]||(l[1]=c=>t.age=c),min:0,"aria-label":"年龄"},null,8,["modelValue"])]),_:1}),d(r(I),{type:"primary",onClick:a},{default:f(()=>[...l[2]||(l[2]=[M("校验表单",-1)])]),_:1})]),_:1},8,["model"]),v("p",Kk,R(s.value),1)]))}}),Yk=`<script setup lang="ts">
import {
  MButton,
  MForm,
  MFormItem,
  MInput,
  MNumberInput,
  type FormExpose,
  type FormRules,
} from 'anemia-ui'
import { reactive, ref } from 'vue'

const model = reactive<{ username: string; age: number | null }>({ username: '', age: null })
const rules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 12, message: '用户名需要 3–12 个字符', trigger: 'blur' },
  ],
  age: [
    {
      validator: (value) => (typeof value === 'number' && value >= 18 ? true : '必须年满 18 岁'),
      trigger: ['blur', 'change'],
    },
  ],
}
const formRef = ref<FormExpose | null>(null)
const result = ref('')

async function validate(): Promise<void> {
  const valid = await formRef.value?.validate()
  result.value = valid ? '全部字段校验通过。' : '仍有字段未通过校验。'
}
<\/script>

<template>
  <div class="demo-stack">
    <MForm ref="formRef" :model="model" :rules="rules" aria-label="注册信息">
      <MFormItem prop="username" label="用户名" for="form-username">
        <MInput id="form-username" v-model="model.username" placeholder="3–12 个字符" />
      </MFormItem>

      <MFormItem prop="age" label="年龄" for="form-age">
        <MNumberInput id="form-age" v-model="model.age" :min="0" aria-label="年龄" />
      </MFormItem>

      <MButton type="primary" @click="validate">校验表单</MButton>
    </MForm>

    <p class="demo-hint">{{ result }}</p>
  </div>
</template>
`,Xk=`<script setup>
import { MButton, MForm, MFormItem, MInput, MNumberInput } from 'anemia-ui'
import { reactive, ref } from 'vue'
const model = reactive({ username: '', age: null })
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 12, message: '用户名需要 3–12 个字符', trigger: 'blur' },
  ],
  age: [
    {
      validator: (value) => (typeof value === 'number' && value >= 18 ? true : '必须年满 18 岁'),
      trigger: ['blur', 'change'],
    },
  ],
}
const formRef = ref(null)
const result = ref('')
async function validate() {
  const valid = await formRef.value?.validate()
  result.value = valid ? '全部字段校验通过。' : '仍有字段未通过校验。'
}
<\/script>

<template>
  <div class="demo-stack">
    <MForm ref="formRef" :model="model" :rules="rules" aria-label="注册信息">
      <MFormItem prop="username" label="用户名" for="form-username">
        <MInput id="form-username" v-model="model.username" placeholder="3–12 个字符" />
      </MFormItem>

      <MFormItem prop="age" label="年龄" for="form-age">
        <MNumberInput id="form-age" v-model="model.age" :min="0" aria-label="年龄" />
      </MFormItem>

      <MButton type="primary" @click="validate">校验表单</MButton>
    </MForm>

    <p class="demo-hint">{{ result }}</p>
  </div>
</template>
`,Zk={name:"form",category:"form",title:"Form 表单",summary:"表单上下文、字段布局与同步 / 异步校验，错误通过 aria-describedby 关联到控件。",description:"MForm 提供模型、规则、禁用状态与校验入口，MFormItem 负责标签、错误展示与字段注册。MInput、MTextarea、MNumberInput 与 MSelect 会自动读取 FormItem 上下文，继承禁用与错误状态，并把错误描述关联到原生控件。",status:"stable",since:"0.4.0",keywords:["form","表单","校验","formitem","rules"],sections:[{id:"basic",title:"基础用法",description:"model 持有数据，rules 按 prop 声明规则，提交时由 Form 统一校验。",demo:Nk,code:Jk,codeJs:Gk},{id:"validation",title:"校验与错误",description:"支持 required、pattern、min / max、同步与异步 validator，以及字段级规则。",demo:Qk,code:Yk,codeJs:Xk},{id:"layout",title:"布局与禁用",description:"labelPosition 支持 top / left / right，labelWidth 控制标签宽度；disabled 向下传递。",demo:Hk,code:jk,codeJs:Wk}],api:[{id:"form-api",title:"MForm",props:[{name:"model",type:"Record<string, unknown>",defaultValue:"{}",description:"表单数据对象；字段通过 FormItem 的 prop 取值。"},{name:"rules",type:"FormRules",defaultValue:"{}",description:"按 prop 声明的校验规则。"},{name:"labelPosition",type:"'top' | 'left' | 'right'",defaultValue:"'top'",description:"标签位置；left / right 使用 labelWidth 控制列宽。"},{name:"labelWidth",type:"string",defaultValue:"96px",description:"left / right 布局下的标签宽度，可传任意 CSS 长度。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用表单内的输入类控件。"},{name:"showMessage",type:"boolean",defaultValue:"true",description:"为 false 时隐藏所有字段错误，但仍执行校验。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"form 元素的无障碍名称。"}],events:[{name:"submit",type:"(valid: boolean) => void",description:"原生提交被拦截后触发，参数为整体校验结果。"},{name:"validate",type:"(prop: string, valid: boolean, message: string) => void",description:"每个字段完成校验时触发。"}],slots:[{name:"default",type:"—",description:"FormItem 列表。"}]},{id:"form-item-api",title:"MFormItem",props:[{name:"prop",type:"string",defaultValue:"—",description:"对应 model 的字段名，支持点路径；省略时不自动校验。"},{name:"label",type:"string",defaultValue:"—",description:"字段标签。"},{name:"required",type:"boolean",defaultValue:"false",description:"仅用于显示必填星号；实际校验仍由规则决定。"},{name:"rules",type:"FormRule | FormRule[]",defaultValue:"—",description:"字段级规则，会与表单级同名字段规则合并。"},{name:"error",type:"string",defaultValue:"—",description:"外部控制的错误文本，优先级高于内部校验。"},{name:"hint",type:"string",defaultValue:"—",description:"没有错误时显示的帮助文本。"},{name:"labelWidth",type:"string",defaultValue:"—",description:"覆盖当前字段的标签宽度。"},{name:"for",type:"string",defaultValue:"—",description:"label 的 for 属性，应与控件 id 一致。"},{name:"showMessage",type:"boolean",defaultValue:"true",description:"为 false 时隐藏当前字段的错误。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用当前字段的输入类控件。"}],slots:[{name:"default",type:"—",description:"字段控件。"},{name:"label",type:"—",description:"自定义标签内容。"}]},{id:"form-rule-api",title:"FormRule",props:[{name:"required",type:"boolean",defaultValue:"false",description:"空值校验；空字符串、null、undefined 与空数组都会失败。"},{name:"message",type:"string",defaultValue:"—",description:"规则失败时的错误文本；省略时使用内置默认文案。"},{name:"pattern",type:"RegExp",defaultValue:"—",description:"字符串正则校验；空值会跳过该规则。"},{name:"min",type:"number",defaultValue:"—",description:"数字最小值，或字符串 / 数组的最小长度。"},{name:"max",type:"number",defaultValue:"—",description:"数字最大值，或字符串 / 数组的最大长度。"},{name:"validator",type:"(value, model) => boolean | string | void | Promise<...>",defaultValue:"—",description:"自定义校验；返回 false 使用 message，返回字符串则作为错误文本。"},{name:"trigger",type:"'blur' | 'change' | 'submit' | FormTrigger[]",defaultValue:"—",description:"限定触发时机；省略时在 blur / change / submit 都执行。"}]}],notes:["字段校验依赖 model 中的值；FormItem 省略 prop 时只负责展示，不会自动校验。","MInput、MTextarea、MNumberInput 与 MSelect 会自动继承 FormItem 的错误、禁用与 aria-describedby；显式传入的 props 优先。","blur 校验监听容器的 focusout，change 校验监听 input / change 事件并在下一个 tick 读取最新 model。","resetFields() 恢复挂载时的浅拷贝初始值，并清空所有错误；嵌套对象不会深拷贝。","validate() 返回 Promise<boolean>，不会抛出异常；异步 validator 抛错时按失败处理。","FormItem 的 label 不会自动生成控件 id，请通过 for 与控件 id 手动关联。"]},ex={class:"demo-stack",style:{"max-width":"720px"}},tx={class:"demo-field"},nx={class:"demo-row"},ox={class:"demo-hint"},sx=C({__name:"Basic",setup(e){const t=[{title:"自动适配",tag:"auto-fit",description:"默认按 220px 的最小列宽计算列数，容器变窄时减少列，而不是压缩内容。"},{title:"固定列",tag:"columns",description:"传入 columns 后使用 repeat(N, minmax(0, 1fr))，列数不随容器变化。"},{title:"独立行距",tag:"row-gap",description:"row-gap 可以单独覆盖行间距，适合卡片高度不一致的内容集合。"},{title:"密集填充",tag:"dense",description:"dense 让后续较矮的项目回填前面的空位，适合不规则卡片流。"}];return(n,o)=>(g(),y("div",ex,[o[0]||(o[0]=v("p",{class:"demo-hint"}," 默认 min-column-width 为 220px：容器宽度变化时列数自动增减，卡片始终保持可读宽度。 ",-1)),d(r(sa),null,{default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(gt),{key:s.title,padding:"medium"},{default:f(()=>[v("div",tx,[v("div",nx,[v("strong",null,R(s.title),1),d(r(qe),{size:"small",type:"info"},{default:f(()=>[M(R(s.tag),1)]),_:2},1024)]),v("p",ox,R(s.description),1)])]),_:2},1024)),64))]),_:1})]))}}),ax=`<script setup lang="ts">
import { MCard, MGrid, MTag } from 'anemia-ui'

interface GridFeature {
  title: string
  tag: string
  description: string
}

const features: GridFeature[] = [
  {
    title: '自动适配',
    tag: 'auto-fit',
    description: '默认按 220px 的最小列宽计算列数，容器变窄时减少列，而不是压缩内容。',
  },
  {
    title: '固定列',
    tag: 'columns',
    description: '传入 columns 后使用 repeat(N, minmax(0, 1fr))，列数不随容器变化。',
  },
  {
    title: '独立行距',
    tag: 'row-gap',
    description: 'row-gap 可以单独覆盖行间距，适合卡片高度不一致的内容集合。',
  },
  {
    title: '密集填充',
    tag: 'dense',
    description: 'dense 让后续较矮的项目回填前面的空位，适合不规则卡片流。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">
      默认 min-column-width 为 220px：容器宽度变化时列数自动增减，卡片始终保持可读宽度。
    </p>
    <MGrid>
      <MCard v-for="feature in features" :key="feature.title" padding="medium">
        <div class="demo-field">
          <div class="demo-row">
            <strong>{{ feature.title }}</strong>
            <MTag size="small" type="info">{{ feature.tag }}</MTag>
          </div>
          <p class="demo-hint">{{ feature.description }}</p>
        </div>
      </MCard>
    </MGrid>
  </div>
</template>
`,ix=`<script setup>
import { MCard, MGrid, MTag } from 'anemia-ui'
const features = [
  {
    title: '自动适配',
    tag: 'auto-fit',
    description: '默认按 220px 的最小列宽计算列数，容器变窄时减少列，而不是压缩内容。',
  },
  {
    title: '固定列',
    tag: 'columns',
    description: '传入 columns 后使用 repeat(N, minmax(0, 1fr))，列数不随容器变化。',
  },
  {
    title: '独立行距',
    tag: 'row-gap',
    description: 'row-gap 可以单独覆盖行间距，适合卡片高度不一致的内容集合。',
  },
  {
    title: '密集填充',
    tag: 'dense',
    description: 'dense 让后续较矮的项目回填前面的空位，适合不规则卡片流。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">
      默认 min-column-width 为 220px：容器宽度变化时列数自动增减，卡片始终保持可读宽度。
    </p>
    <MGrid>
      <MCard v-for="feature in features" :key="feature.title" padding="medium">
        <div class="demo-field">
          <div class="demo-row">
            <strong>{{ feature.title }}</strong>
            <MTag size="small" type="info">{{ feature.tag }}</MTag>
          </div>
          <p class="demo-hint">{{ feature.description }}</p>
        </div>
      </MCard>
    </MGrid>
  </div>
</template>
`,lx={class:"demo-stack",style:{"max-width":"720px"}},rx={class:"demo-field"},dx={class:"demo-label"},cx={class:"demo-hint"},ux=C({__name:"Fixed",setup(e){const t=[{title:"间距刻度",value:"4px",description:"所有间距从 4px 基准派生，step 4 为 16px。"},{title:"圆角",value:"10px",description:"md 预设，卡片与控件共用同一组圆角 Token。"},{title:"主题",value:"3",description:"light / dark / system 三种模式，颜色全部来自变量。"}];return(n,o)=>(g(),y("div",lx,[o[0]||(o[0]=v("p",{class:"demo-hint"},' :columns="3" 固定三列，每列使用 minmax(0, 1fr) 均分剩余空间，窄屏下也不会撑出容器。 ',-1)),d(r(sa),{columns:3,gap:3},{default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(gt),{key:s.title,padding:"medium"},{default:f(()=>[v("div",rx,[v("span",dx,R(s.title),1),v("strong",null,R(s.value),1),v("p",cx,R(s.description),1)])]),_:2},1024)),64))]),_:1})]))}}),px=`<script setup lang="ts">
import { MCard, MGrid } from 'anemia-ui'

const tokens = [
  {
    title: '间距刻度',
    value: '4px',
    description: '所有间距从 4px 基准派生，step 4 为 16px。',
  },
  {
    title: '圆角',
    value: '10px',
    description: 'md 预设，卡片与控件共用同一组圆角 Token。',
  },
  {
    title: '主题',
    value: '3',
    description: 'light / dark / system 三种模式，颜色全部来自变量。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">
      :columns="3" 固定三列，每列使用 minmax(0, 1fr) 均分剩余空间，窄屏下也不会撑出容器。
    </p>
    <MGrid :columns="3" :gap="3">
      <MCard v-for="token in tokens" :key="token.title" padding="medium">
        <div class="demo-field">
          <span class="demo-label">{{ token.title }}</span>
          <strong>{{ token.value }}</strong>
          <p class="demo-hint">{{ token.description }}</p>
        </div>
      </MCard>
    </MGrid>
  </div>
</template>
`,mx=`<script setup>
import { MCard, MGrid } from 'anemia-ui'
const tokens = [
  {
    title: '间距刻度',
    value: '4px',
    description: '所有间距从 4px 基准派生，step 4 为 16px。',
  },
  {
    title: '圆角',
    value: '10px',
    description: 'md 预设，卡片与控件共用同一组圆角 Token。',
  },
  {
    title: '主题',
    value: '3',
    description: 'light / dark / system 三种模式，颜色全部来自变量。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">
      :columns="3" 固定三列，每列使用 minmax(0, 1fr) 均分剩余空间，窄屏下也不会撑出容器。
    </p>
    <MGrid :columns="3" :gap="3">
      <MCard v-for="token in tokens" :key="token.title" padding="medium">
        <div class="demo-field">
          <span class="demo-label">{{ token.title }}</span>
          <strong>{{ token.value }}</strong>
          <p class="demo-hint">{{ token.description }}</p>
        </div>
      </MCard>
    </MGrid>
  </div>
</template>
`,fx={class:"demo-stack",style:{"max-width":"720px"}},vx={class:"demo-field"},gx={class:"demo-hint"},hx=C({__name:"Gap",setup(e){const t=[{title:"间距",description:"gap 使用 4px 刻度，同一组组件不应出现手写的 13px、18px 间距。"},{title:"行距",description:"row-gap 单独覆盖行间距；这张卡片有三行文字，用来拉开与下一行的距离。"},{title:"对齐",description:"网格只负责轨道尺寸，子项内部的对齐仍然交给 MStack 或自身样式。"},{title:"断点",description:"min-column-width 决定列数变化的时机，组件不提供断点 Props。"},{title:"溢出",description:"自动模式使用 min(100%, 180px)，容器再窄也只会减少列数，不会撑出横向滚动。"},{title:"卡片",description:"卡片高度可以不同，行距保持稳定，不会因为内容多少而跳动。"}];return(n,o)=>(g(),y("div",fx,[o[0]||(o[0]=v("p",{class:"demo-hint"},':gap="2" 让列间距为 8px，:row-gap="8" 单独把行间距拉到 32px。',-1)),d(r(sa),{"min-column-width":"180px",gap:2,"row-gap":8},{default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(gt),{key:s.title,padding:"medium"},{default:f(()=>[v("div",vx,[v("strong",null,R(s.title),1),v("p",gx,R(s.description),1)])]),_:2},1024)),64))]),_:1})]))}}),yx=`<script setup lang="ts">
import { MCard, MGrid } from 'anemia-ui'

const topics = [
  {
    title: '间距',
    description: 'gap 使用 4px 刻度，同一组组件不应出现手写的 13px、18px 间距。',
  },
  {
    title: '行距',
    description: 'row-gap 单独覆盖行间距；这张卡片有三行文字，用来拉开与下一行的距离。',
  },
  {
    title: '对齐',
    description: '网格只负责轨道尺寸，子项内部的对齐仍然交给 MStack 或自身样式。',
  },
  {
    title: '断点',
    description: 'min-column-width 决定列数变化的时机，组件不提供断点 Props。',
  },
  {
    title: '溢出',
    description: '自动模式使用 min(100%, 180px)，容器再窄也只会减少列数，不会撑出横向滚动。',
  },
  {
    title: '卡片',
    description: '卡片高度可以不同，行距保持稳定，不会因为内容多少而跳动。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">:gap="2" 让列间距为 8px，:row-gap="8" 单独把行间距拉到 32px。</p>
    <MGrid min-column-width="180px" :gap="2" :row-gap="8">
      <MCard v-for="topic in topics" :key="topic.title" padding="medium">
        <div class="demo-field">
          <strong>{{ topic.title }}</strong>
          <p class="demo-hint">{{ topic.description }}</p>
        </div>
      </MCard>
    </MGrid>
  </div>
</template>
`,bx=`<script setup>
import { MCard, MGrid } from 'anemia-ui'
const topics = [
  {
    title: '间距',
    description: 'gap 使用 4px 刻度，同一组组件不应出现手写的 13px、18px 间距。',
  },
  {
    title: '行距',
    description: 'row-gap 单独覆盖行间距；这张卡片有三行文字，用来拉开与下一行的距离。',
  },
  {
    title: '对齐',
    description: '网格只负责轨道尺寸，子项内部的对齐仍然交给 MStack 或自身样式。',
  },
  {
    title: '断点',
    description: 'min-column-width 决定列数变化的时机，组件不提供断点 Props。',
  },
  {
    title: '溢出',
    description: '自动模式使用 min(100%, 180px)，容器再窄也只会减少列数，不会撑出横向滚动。',
  },
  {
    title: '卡片',
    description: '卡片高度可以不同，行距保持稳定，不会因为内容多少而跳动。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">:gap="2" 让列间距为 8px，:row-gap="8" 单独把行间距拉到 32px。</p>
    <MGrid min-column-width="180px" :gap="2" :row-gap="8">
      <MCard v-for="topic in topics" :key="topic.title" padding="medium">
        <div class="demo-field">
          <strong>{{ topic.title }}</strong>
          <p class="demo-hint">{{ topic.description }}</p>
        </div>
      </MCard>
    </MGrid>
  </div>
</template>
`,Mx={name:"grid",category:"container",title:"Grid 网格布局",summary:"按固定列数或最小列宽自动排布二维内容，不做栅格系统。",description:"Grid 是布局原语：省略 columns 时用 auto-fit 与 minmax() 根据容器宽度自动决定列数，传入 columns 时固定列数。它不内置断点或栅格类名，间距复用 4px 刻度，具体布局策略交给使用方。",status:"stable",since:"0.6.0",keywords:["grid","网格","布局","auto-fit","列"],sections:[{id:"basic",title:"自动适配",description:"默认 minColumnWidth 为 220px，容器变宽时列数自动增加，变窄时自动减少。",demo:sx,code:ax,codeJs:ix},{id:"fixed",title:"固定列数",description:"columns 固定列数并使用 repeat(N, minmax(0, 1fr))，列宽等分且不会撑出容器。",demo:ux,code:px,codeJs:mx},{id:"gap",title:"间距与行距",description:"gap 同时控制行列间距，rowGap 可单独放大行距，适合高度不一致的卡片内容。",demo:hx,code:yx,codeJs:bx}],api:[{id:"grid-api",title:"MGrid",props:[{name:"columns",type:"number",defaultValue:"—",description:"固定列数；省略时按 minColumnWidth 自动适配。"},{name:"minColumnWidth",type:"string",defaultValue:"'220px'",description:"自动模式下的最小列宽，可传任意 CSS 长度。"},{name:"gap",type:"GridGap",defaultValue:"4",description:"行与列的间距，复用 4px 间距刻度。"},{name:"rowGap",type:"GridGap",defaultValue:"—",description:"行间距；未设置时与 gap 相同。"},{name:"dense",type:"boolean",defaultValue:"false",description:"启用 grid-auto-flow: dense，让后续项目回填前面的空位。"},{name:"as",type:"string",defaultValue:"'div'",description:"根节点标签，如 section；组件不添加 role。"}],events:[],slots:[{name:"default",type:"—",description:"网格项目，通常是卡片或内容块。"}]}],notes:["MGrid 是布局原语，不提供响应式断点 Props；列数变化由 auto-fit 与 minmax() 完成，复杂断点交给使用方 CSS。","自动模式使用 minmax(min(100%, minColumnWidth), 1fr)，默认 220px 在 390px 视口下会降为单列；min(100%, …) 保证任何取值都不会产生页面级横向溢出。","固定列模式不会随视口降级：390px 下仍保持 N 列，列被压窄时内容可能拥挤，建议配合媒体查询或改用自动模式。","minColumnWidth 建议 160px–240px：卡片网格常用 220px，紧凑标签 160px；低于 120px 会失去可读性。","rowGap 未设置时与 gap 一致；卡片高度不一致时用 rowGap 单独放大行距。","dense 只改变自动填充顺序，可能让视觉顺序与 DOM 阅读顺序不一致；仅在项目高度差异明显且阅读顺序不敏感时使用。","MGrid 不承载语义，也不添加 role；需要 section、nav 等标签时用 as 指定。"]},_x={class:"demo-stack"},wx={class:"demo-hint"},kx=C({__name:"Basic",setup(e){const t=A(""),n=A("anemia@example.com");return(o,s)=>(g(),y("div",_x,[d(r(He),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),placeholder:"请输入组件名称","aria-label":"组件名称",clearable:""},null,8,["modelValue"]),d(r(He),{modelValue:n.value,"onUpdate:modelValue":s[1]||(s[1]=a=>n.value=a),type:"email",placeholder:"邮箱地址","aria-label":"邮箱地址",clearable:""},null,8,["modelValue"]),v("p",wx,"name："+R(t.value||"（空）")+" · email："+R(n.value),1)]))}}),xx=`<script setup lang="ts">
import { MInput } from 'anemia-ui'
import { ref } from 'vue'

const name = ref('')
const email = ref('anemia@example.com')
<\/script>

<template>
  <div class="demo-stack">
    <MInput v-model="name" placeholder="请输入组件名称" aria-label="组件名称" clearable />
    <MInput v-model="email" type="email" placeholder="邮箱地址" aria-label="邮箱地址" clearable />
    <p class="demo-hint">name：{{ name || '（空）' }} · email：{{ email }}</p>
  </div>
</template>
`,Cx=`<script setup>
import { MInput } from 'anemia-ui'
import { ref } from 'vue'
const name = ref('')
const email = ref('anemia@example.com')
<\/script>

<template>
  <div class="demo-stack">
    <MInput v-model="name" placeholder="请输入组件名称" aria-label="组件名称" clearable />
    <MInput v-model="email" type="email" placeholder="邮箱地址" aria-label="邮箱地址" clearable />
    <p class="demo-hint">name：{{ name || '（空）' }} · email：{{ email }}</p>
  </div>
</template>
`,Bx={class:"demo-stack"},$x=C({__name:"Icons",setup(e){const t=A("anemia"),n=A("");return(o,s)=>(g(),y("div",Bx,[d(r(He),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),"prefix-icon":"user",placeholder:"用户名","aria-label":"用户名",clearable:""},null,8,["modelValue"]),d(r(He),{modelValue:n.value,"onUpdate:modelValue":s[1]||(s[1]=a=>n.value=a),"suffix-icon":"mail",placeholder:"邮箱域名","aria-label":"邮箱域名"},null,8,["modelValue"]),d(r(He),{modelValue:n.value,"onUpdate:modelValue":s[2]||(s[2]=a=>n.value=a),placeholder:"自定义前后缀","aria-label":"自定义前后缀示例"},{prefix:f(()=>[d(r(Lt),{name:"search",size:16})]),suffix:f(()=>[...s[3]||(s[3]=[v("span",{class:"demo-suffix"},"必填",-1)])]),_:1},8,["modelValue"])]))}}),Vx=de($x,[["__scopeId","data-v-5df69c7f"]]),Tx=`<script setup lang="ts">
import { MIcon, MInput } from 'anemia-ui'
import { ref } from 'vue'

const username = ref('anemia')
const domain = ref('')
<\/script>

<template>
  <div class="demo-stack">
    <MInput
      v-model="username"
      prefix-icon="user"
      placeholder="用户名"
      aria-label="用户名"
      clearable
    />
    <MInput v-model="domain" suffix-icon="mail" placeholder="邮箱域名" aria-label="邮箱域名" />
    <MInput v-model="domain" placeholder="自定义前后缀" aria-label="自定义前后缀示例">
      <template #prefix>
        <MIcon name="search" :size="16" />
      </template>
      <template #suffix>
        <span class="demo-suffix">必填</span>
      </template>
    </MInput>
  </div>
</template>

<style scoped>
.demo-suffix {
  color: var(--m-color-text-tertiary);
  font-size: 12px;
  white-space: nowrap;
}
</style>
`,Ix=`<script setup>
import { MIcon, MInput } from 'anemia-ui'
import { ref } from 'vue'
const username = ref('anemia')
const domain = ref('')
<\/script>

<template>
  <div class="demo-stack">
    <MInput
      v-model="username"
      prefix-icon="user"
      placeholder="用户名"
      aria-label="用户名"
      clearable
    />
    <MInput v-model="domain" suffix-icon="mail" placeholder="邮箱域名" aria-label="邮箱域名" />
    <MInput v-model="domain" placeholder="自定义前后缀" aria-label="自定义前后缀示例">
      <template #prefix>
        <MIcon name="search" :size="16" />
      </template>
      <template #suffix>
        <span class="demo-suffix">必填</span>
      </template>
    </MInput>
  </div>
</template>

<style scoped>
.demo-suffix {
  color: var(--m-color-text-tertiary);
  font-size: 12px;
  white-space: nowrap;
}
</style>
`,Sx={class:"demo-stack"},zx=C({__name:"Password",setup(e){const t=A("anemia-ui");return(n,o)=>(g(),y("div",Sx,[d(r(He),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),type:"password",placeholder:"请输入密码",clearable:"","aria-label":"密码"},null,8,["modelValue"]),o[1]||(o[1]=v("p",{class:"demo-hint"},"右侧眼睛按钮由组件内部实现，无需额外属性。",-1))]))}}),Ax=`<script setup lang="ts">
import { MInput } from 'anemia-ui'
import { ref } from 'vue'

const password = ref('anemia-ui')
<\/script>

<template>
  <div class="demo-stack">
    <MInput
      v-model="password"
      type="password"
      placeholder="请输入密码"
      clearable
      aria-label="密码"
    />
    <p class="demo-hint">右侧眼睛按钮由组件内部实现，无需额外属性。</p>
  </div>
</template>
`,Dx=`<script setup>
import { MInput } from 'anemia-ui'
import { ref } from 'vue'
const password = ref('anemia-ui')
<\/script>

<template>
  <div class="demo-stack">
    <MInput
      v-model="password"
      type="password"
      placeholder="请输入密码"
      clearable
      aria-label="密码"
    />
    <p class="demo-hint">右侧眼睛按钮由组件内部实现，无需额外属性。</p>
  </div>
</template>
`,Ex={class:"demo-stack"},Px={class:"demo-hint"},Rx=C({__name:"Search",setup(e){const t=A(""),n=A("");function o(s){n.value=s}return(s,a)=>(g(),y("div",Ex,[d(r(He),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),type:"search",placeholder:"搜索组件…","aria-label":"搜索组件",clearable:"",onSearch:o},null,8,["modelValue"]),v("p",Px,R(n.value?`按 Enter 搜索：${n.value}`:"输入关键词后按 Enter 触发 search 事件"),1)]))}}),Ox=`<script setup lang="ts">
import { MInput } from 'anemia-ui'
import { ref } from 'vue'

const keyword = ref('')
const searched = ref('')

function handleSearch(value: string): void {
  searched.value = value
}
<\/script>

<template>
  <div class="demo-stack">
    <MInput
      v-model="keyword"
      type="search"
      placeholder="搜索组件…"
      aria-label="搜索组件"
      clearable
      @search="handleSearch"
    />
    <p class="demo-hint">
      {{ searched ? \`按 Enter 搜索：\${searched}\` : '输入关键词后按 Enter 触发 search 事件' }}
    </p>
  </div>
</template>
`,Lx=`<script setup>
import { MInput } from 'anemia-ui'
import { ref } from 'vue'
const keyword = ref('')
const searched = ref('')
function handleSearch(value) {
  searched.value = value
}
<\/script>

<template>
  <div class="demo-stack">
    <MInput
      v-model="keyword"
      type="search"
      placeholder="搜索组件…"
      aria-label="搜索组件"
      clearable
      @search="handleSearch"
    />
    <p class="demo-hint">
      {{ searched ? \`按 Enter 搜索：\${searched}\` : '输入关键词后按 Enter 触发 search 事件' }}
    </p>
  </div>
</template>
`,Fx={class:"demo-grid"},Nx={class:"demo-field"},Jx={class:"demo-field"},Gx={class:"demo-field"},Ux={class:"demo-field"},Hx={class:"demo-field"},jx={class:"demo-field"},Wx=C({__name:"States",setup(e){const t=A("Small"),n=A("Medium"),o=A("Large");return(s,a)=>(g(),y("div",Fx,[v("div",Nx,[a[3]||(a[3]=v("span",{class:"demo-label"},"small",-1)),d(r(He),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),size:"small",placeholder:"Small input","aria-label":"Small 尺寸示例"},null,8,["modelValue"])]),v("div",Jx,[a[4]||(a[4]=v("span",{class:"demo-label"},"medium",-1)),d(r(He),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),size:"medium",placeholder:"Medium input","aria-label":"Medium 尺寸示例"},null,8,["modelValue"])]),v("div",Gx,[a[5]||(a[5]=v("span",{class:"demo-label"},"large",-1)),d(r(He),{modelValue:o.value,"onUpdate:modelValue":a[2]||(a[2]=i=>o.value=i),size:"large",placeholder:"Large input","aria-label":"Large 尺寸示例"},null,8,["modelValue"])]),v("div",Ux,[a[6]||(a[6]=v("span",{class:"demo-label"},"disabled",-1)),d(r(He),{"model-value":"不可编辑",disabled:"","aria-label":"禁用示例"})]),v("div",Hx,[a[7]||(a[7]=v("span",{class:"demo-label"},"readonly",-1)),d(r(He),{"model-value":"只读内容",readonly:"","aria-label":"只读示例"})]),v("div",jx,[a[8]||(a[8]=v("span",{class:"demo-label"},"error",-1)),d(r(He),{"model-value":"invalid@",error:"","error-message":"请输入有效的邮箱地址","aria-label":"错误状态示例",clearable:""})])]))}}),qx=`<script setup lang="ts">
import { MInput } from 'anemia-ui'
import { ref } from 'vue'

const small = ref('Small')
const medium = ref('Medium')
const large = ref('Large')
<\/script>

<template>
  <div class="demo-grid">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MInput v-model="small" size="small" placeholder="Small input" aria-label="Small 尺寸示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">medium</span>
      <MInput
        v-model="medium"
        size="medium"
        placeholder="Medium input"
        aria-label="Medium 尺寸示例"
      />
    </div>
    <div class="demo-field">
      <span class="demo-label">large</span>
      <MInput v-model="large" size="large" placeholder="Large input" aria-label="Large 尺寸示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">disabled</span>
      <MInput model-value="不可编辑" disabled aria-label="禁用示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">readonly</span>
      <MInput model-value="只读内容" readonly aria-label="只读示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">error</span>
      <MInput
        model-value="invalid@"
        error
        error-message="请输入有效的邮箱地址"
        aria-label="错误状态示例"
        clearable
      />
    </div>
  </div>
</template>
`,Kx=`<script setup>
import { MInput } from 'anemia-ui'
import { ref } from 'vue'
const small = ref('Small')
const medium = ref('Medium')
const large = ref('Large')
<\/script>

<template>
  <div class="demo-grid">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MInput v-model="small" size="small" placeholder="Small input" aria-label="Small 尺寸示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">medium</span>
      <MInput
        v-model="medium"
        size="medium"
        placeholder="Medium input"
        aria-label="Medium 尺寸示例"
      />
    </div>
    <div class="demo-field">
      <span class="demo-label">large</span>
      <MInput v-model="large" size="large" placeholder="Large input" aria-label="Large 尺寸示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">disabled</span>
      <MInput model-value="不可编辑" disabled aria-label="禁用示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">readonly</span>
      <MInput model-value="只读内容" readonly aria-label="只读示例" />
    </div>
    <div class="demo-field">
      <span class="demo-label">error</span>
      <MInput
        model-value="invalid@"
        error
        error-message="请输入有效的邮箱地址"
        aria-label="错误状态示例"
        clearable
      />
    </div>
  </div>
</template>
`,Qx={name:"input",category:"basic",title:"Input 输入框",summary:"支持文本、密码、搜索、前后缀图标、清除与错误状态，并遵循 v-model 规范。",description:"输入框负责收集单行文本。组件在原生 input 之上提供统一的尺寸、状态与可访问性处理；表单语义、键盘行为与输入事件仍然来自原生元素，避免重新实现一套输入行为。",status:"stable",since:"0.1.0",keywords:["input","输入框","搜索","密码","表单"],sections:[{id:"basic",title:"基础用法",description:"通过 v-model 双向绑定字符串值；clearable 在有内容时显示清除按钮。",demo:kx,code:xx,codeJs:Cx},{id:"password",title:"密码输入",description:'type="password" 时自动提供显示/隐藏密码按钮，切换后仍保持光标位置与焦点。',demo:zx,code:Ax,codeJs:Dx},{id:"search",title:"搜索输入",description:'type="search" 会自动显示搜索图标；在输入框中按 Enter 触发 search 事件。',demo:Rx,code:Ox,codeJs:Lx},{id:"icons",title:"图标与前后缀",description:"prefixIcon / suffixIcon 来自统一图标注册表；需要任意内容时使用 #prefix 与 #suffix 插槽。",demo:Vx,code:Tx,codeJs:Ix},{id:"states",title:"尺寸与状态",description:"三种尺寸、禁用、只读与错误状态共享同一套 Token；错误信息通过 errorMessage 提供无障碍描述。",demo:Wx,code:qx,codeJs:Kx}],api:[{id:"input-api",title:"MInput",props:[{name:"modelValue",type:"string",defaultValue:"''",description:"绑定值，使用 v-model 更新。始终为字符串。"},{name:"type",type:"'text' | 'password' | 'search' | 'email' | 'tel' | 'url'",defaultValue:"'text'",description:"原生输入类型。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"输入框尺寸，对应 28px / 36px / 44px。"},{name:"placeholder",type:"string",defaultValue:"—",description:"占位文本。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用输入。"},{name:"readonly",type:"boolean",defaultValue:"false",description:"只读状态，保留焦点与选择能力。"},{name:"clearable",type:"boolean",defaultValue:"false",description:"显示清除按钮。清除后会重新聚焦输入框。"},{name:"error",type:"boolean",defaultValue:"false",description:"错误视觉状态，同时设置 aria-invalid。"},{name:"errorMessage",type:"string",defaultValue:"—",description:"错误描述文本，会与输入框建立 aria-describedby 关联。"},{name:"prefixIcon",type:"IconName",defaultValue:"—",description:"前置图标。#prefix 插槽优先。"},{name:"suffixIcon",type:"IconName",defaultValue:"—",description:"后置图标。#suffix 插槽优先。"},{name:"maxlength",type:"number",defaultValue:"—",description:"最大输入长度。"},{name:"name",type:"string",defaultValue:"—",description:"原生表单字段名。"},{name:"autocomplete",type:"string",defaultValue:"—",description:"原生 autocomplete 提示。"},{name:"id",type:"string",defaultValue:"—",description:"输入框 id，缺省时自动生成。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"在没有可见 label 时提供无障碍名称。"}],events:[{name:"update:modelValue",type:"(value: string) => void",description:"输入值变化时触发，用于 v-model。"},{name:"input",type:"(value: string, event?: Event) => void",description:"原生 input 事件；清除按钮触发时 event 为空。"},{name:"change",type:"(value: string, event: Event) => void",description:"原生 change 事件。"},{name:"focus",type:"(event: FocusEvent) => void",description:"输入框获得焦点。"},{name:"blur",type:"(event: FocusEvent) => void",description:"输入框失去焦点。"},{name:"clear",type:"() => void",description:"用户点击清除按钮。"},{name:"search",type:"(value: string, event: KeyboardEvent) => void",description:'type="search" 时按 Enter 触发。'}],slots:[{name:"prefix",type:"—",description:"自定义前置内容，替代 prefixIcon。"},{name:"suffix",type:"—",description:"自定义后置内容，替代 suffixIcon。"}]}],notes:["modelValue 始终是字符串；需要数字时由使用方自行转换。","组件将未声明的属性透传给原生 <input>，因此 class 会落在输入元素而不是外层容器。","清除按钮会触发 update:modelValue、input 与 clear；input 事件没有原生 Event 参数。","search 只在按 Enter 时触发，输入过程中不会触发。","组件暴露 focus() / blur() / select() 方法，可通过模板 ref 调用。"]},Yx=C({__name:"Basic",setup(e){const t=[{id:"0.7.0",title:"0.7.0 — 高级与复合组件",description:"日期选择、级联选择与虚拟滚动进入规划，DataTable 继续保持与轻表格的职责分离。",status:"规划中",type:"info"},{id:"0.6.0",title:"0.6.0 — 布局与数据展示",description:"新增 Stack、Grid、DataTable、Pagination、Breadcrumb 等组件，100+ 行数据可用。",status:"已发布",type:"success"},{id:"0.5.0",title:"0.5.0 — 扩展性修订",description:"补齐浮层受控模式、两种隐藏模式与多目标 TooltipGroup。",status:"已发布",type:"default"}];return(n,o)=>(g(),ke(r(ls),null,{header:f(()=>[...o[0]||(o[0]=[v("span",{class:"demo-hint"},"组件发布记录",-1)])]),footer:f(()=>[M("共 "+R(t.length)+" 条记录，按版本时间倒序排列。",1)]),default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(rs),{key:s.id,title:s.title,description:s.description},{extra:f(()=>[d(r(qe),{type:s.type,size:"small"},{default:f(()=>[M(R(s.status),1)]),_:2},1032,["type"])]),_:2},1032,["title","description"])),64))]),_:1}))}}),Xx=`<script setup lang="ts">
import type { TagType } from 'anemia-ui'
import { MList, MListItem, MTag } from 'anemia-ui'

interface Release {
  id: string
  title: string
  description: string
  status: string
  type: TagType
}

const releases: Release[] = [
  {
    id: '0.7.0',
    title: '0.7.0 — 高级与复合组件',
    description: '日期选择、级联选择与虚拟滚动进入规划，DataTable 继续保持与轻表格的职责分离。',
    status: '规划中',
    type: 'info',
  },
  {
    id: '0.6.0',
    title: '0.6.0 — 布局与数据展示',
    description: '新增 Stack、Grid、DataTable、Pagination、Breadcrumb 等组件，100+ 行数据可用。',
    status: '已发布',
    type: 'success',
  },
  {
    id: '0.5.0',
    title: '0.5.0 — 扩展性修订',
    description: '补齐浮层受控模式、两种隐藏模式与多目标 TooltipGroup。',
    status: '已发布',
    type: 'default',
  },
]
<\/script>

<template>
  <MList>
    <template #header>
      <span class="demo-hint">组件发布记录</span>
    </template>

    <MListItem
      v-for="release in releases"
      :key="release.id"
      :title="release.title"
      :description="release.description"
    >
      <template #extra>
        <MTag :type="release.type" size="small">{{ release.status }}</MTag>
      </template>
    </MListItem>

    <template #footer>共 {{ releases.length }} 条记录，按版本时间倒序排列。</template>
  </MList>
</template>
`,Zx=`<script setup>
import { MList, MListItem, MTag } from 'anemia-ui'
const releases = [
  {
    id: '0.7.0',
    title: '0.7.0 — 高级与复合组件',
    description: '日期选择、级联选择与虚拟滚动进入规划，DataTable 继续保持与轻表格的职责分离。',
    status: '规划中',
    type: 'info',
  },
  {
    id: '0.6.0',
    title: '0.6.0 — 布局与数据展示',
    description: '新增 Stack、Grid、DataTable、Pagination、Breadcrumb 等组件，100+ 行数据可用。',
    status: '已发布',
    type: 'success',
  },
  {
    id: '0.5.0',
    title: '0.5.0 — 扩展性修订',
    description: '补齐浮层受控模式、两种隐藏模式与多目标 TooltipGroup。',
    status: '已发布',
    type: 'default',
  },
]
<\/script>

<template>
  <MList>
    <template #header>
      <span class="demo-hint">组件发布记录</span>
    </template>

    <MListItem
      v-for="release in releases"
      :key="release.id"
      :title="release.title"
      :description="release.description"
    >
      <template #extra>
        <MTag :type="release.type" size="small">{{ release.status }}</MTag>
      </template>
    </MListItem>

    <template #footer>共 {{ releases.length }} 条记录，按版本时间倒序排列。</template>
  </MList>
</template>
`,eC={class:"demo-stack",style:{"max-width":"560px"}},tC=C({__name:"Bordered",setup(e){const t=[{id:"research",title:"需求梳理",description:"确认 Descriptions 的列数、标签宽度与边框模式，不引入额外 Props。"},{id:"design",title:"视觉评审",description:"统一列表条目的间距、分割线与标题层级，确保浅色与深色主题一致。"},{id:"implement",title:"实现与测试",description:"覆盖空内容判定、加载状态、跨列夹取与窄屏降级。"},{id:"docs",title:"文档与示例",description:"示例使用真实数据，API 表格与源码保持同步。"}];return(n,o)=>(g(),y("div",eC,[d(r(ls),{bordered:"",split:!1,size:"large"},{footer:f(()=>[...o[0]||(o[0]=[M("阶段任务按顺序推进，全部完成后统一验收。",-1)])]),default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(rs),{key:s.id,title:s.title,description:s.description},null,8,["title","description"])),64))]),_:1}),o[1]||(o[1]=v("p",{class:"demo-hint"},' bordered 为整个列表添加边框与圆角，split="false" 关闭条目之间的分割线； 两者可以独立使用。尺寸只改变内边距与字号，不改变结构。 ',-1))]))}}),nC=`<script setup lang="ts">
import { MList, MListItem } from 'anemia-ui'

const milestones = [
  {
    id: 'research',
    title: '需求梳理',
    description: '确认 Descriptions 的列数、标签宽度与边框模式，不引入额外 Props。',
  },
  {
    id: 'design',
    title: '视觉评审',
    description: '统一列表条目的间距、分割线与标题层级，确保浅色与深色主题一致。',
  },
  {
    id: 'implement',
    title: '实现与测试',
    description: '覆盖空内容判定、加载状态、跨列夹取与窄屏降级。',
  },
  {
    id: 'docs',
    title: '文档与示例',
    description: '示例使用真实数据，API 表格与源码保持同步。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MList bordered :split="false" size="large">
      <MListItem
        v-for="milestone in milestones"
        :key="milestone.id"
        :title="milestone.title"
        :description="milestone.description"
      />

      <template #footer>阶段任务按顺序推进，全部完成后统一验收。</template>
    </MList>

    <p class="demo-hint">
      bordered 为整个列表添加边框与圆角，split="false" 关闭条目之间的分割线；
      两者可以独立使用。尺寸只改变内边距与字号，不改变结构。
    </p>
  </div>
</template>
`,oC=`<script setup>
import { MList, MListItem } from 'anemia-ui'
const milestones = [
  {
    id: 'research',
    title: '需求梳理',
    description: '确认 Descriptions 的列数、标签宽度与边框模式，不引入额外 Props。',
  },
  {
    id: 'design',
    title: '视觉评审',
    description: '统一列表条目的间距、分割线与标题层级，确保浅色与深色主题一致。',
  },
  {
    id: 'implement',
    title: '实现与测试',
    description: '覆盖空内容判定、加载状态、跨列夹取与窄屏降级。',
  },
  {
    id: 'docs',
    title: '文档与示例',
    description: '示例使用真实数据，API 表格与源码保持同步。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MList bordered :split="false" size="large">
      <MListItem
        v-for="milestone in milestones"
        :key="milestone.id"
        :title="milestone.title"
        :description="milestone.description"
      />

      <template #footer>阶段任务按顺序推进，全部完成后统一验收。</template>
    </MList>

    <p class="demo-hint">
      bordered 为整个列表添加边框与圆角，split="false" 关闭条目之间的分割线；
      两者可以独立使用。尺寸只改变内边距与字号，不改变结构。
    </p>
  </div>
</template>
`,sC={class:"demo-stack",style:{"max-width":"560px"}},aC=C({__name:"Empty",setup(e){const t=[];return(n,o)=>(g(),y("div",sC,[d(r(ls),{"empty-text":"暂无未读通知"},{empty:f(()=>[d(r(fo),{title:"没有未读通知",description:"所有消息都已处理完毕，可以稍后再来。"},{action:f(()=>[d(r(I),{size:"small",type:"outline"},{default:f(()=>[...o[0]||(o[0]=[M("刷新",-1)])]),_:1})]),_:1})]),default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(rs),{key:s.id,title:s.title,description:s.description},null,8,["title","description"])),64))]),_:1}),o[1]||(o[1]=v("p",{class:"demo-hint"}," 空数组经过 v-for 后不会产生任何条目，MList 会识别默认插槽为空并渲染 empty 状态； 上面的 #empty 插槽替换了默认的紧凑空状态。 ",-1))]))}}),iC=`<script setup lang="ts">
import { MButton, MEmpty, MList, MListItem } from 'anemia-ui'

interface Notification {
  id: string
  title: string
  description: string
}

const notifications: Notification[] = []
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MList empty-text="暂无未读通知">
      <MListItem
        v-for="notification in notifications"
        :key="notification.id"
        :title="notification.title"
        :description="notification.description"
      />

      <template #empty>
        <MEmpty title="没有未读通知" description="所有消息都已处理完毕，可以稍后再来。">
          <template #action>
            <MButton size="small" type="outline">刷新</MButton>
          </template>
        </MEmpty>
      </template>
    </MList>

    <p class="demo-hint">
      空数组经过 v-for 后不会产生任何条目，MList 会识别默认插槽为空并渲染 empty 状态； 上面的 #empty
      插槽替换了默认的紧凑空状态。
    </p>
  </div>
</template>
`,lC=`<script setup>
import { MButton, MEmpty, MList, MListItem } from 'anemia-ui'
const notifications = []
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MList empty-text="暂无未读通知">
      <MListItem
        v-for="notification in notifications"
        :key="notification.id"
        :title="notification.title"
        :description="notification.description"
      />

      <template #empty>
        <MEmpty title="没有未读通知" description="所有消息都已处理完毕，可以稍后再来。">
          <template #action>
            <MButton size="small" type="outline">刷新</MButton>
          </template>
        </MEmpty>
      </template>
    </MList>

    <p class="demo-hint">
      空数组经过 v-for 后不会产生任何条目，MList 会识别默认插槽为空并渲染 empty 状态； 上面的 #empty
      插槽替换了默认的紧凑空状态。
    </p>
  </div>
</template>
`,rC={class:"demo-stack",style:{"max-width":"560px"}},dC=C({__name:"Loading",setup(e){const t=A(!0),n=[{id:"sync",title:"同步组件清单",description:"从 registry 生成侧边栏与搜索索引。"},{id:"build",title:"构建文档站",description:"校验示例源码与 API 表格是否一致。"},{id:"deploy",title:"发布预览环境",description:"生成可访问的预览链接并通知设计团队。"}];return(o,s)=>(g(),y("div",rC,[d(r(Ot),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),label:"显示加载状态"},null,8,["modelValue"]),d(r(ls),{loading:!!t.value},{default:f(()=>[(g(),y(re,null,Ce(n,a=>d(r(rs),{key:a.id,title:a.title,description:a.description},null,8,["title","description"])),64))]),_:1},8,["loading"]),s[1]||(s[1]=v("p",{class:"demo-hint"},' loading 时根节点标记 aria-busy="true"，默认使用 MSkeleton 占位并保留视觉隐藏的「加载中」文案； #loading 插槽可以替换占位内容。 ',-1))]))}}),cC=`<script setup lang="ts">
import type { SwitchValue } from 'anemia-ui'
import { MList, MListItem, MSwitch } from 'anemia-ui'
import { ref } from 'vue'

const loading = ref<SwitchValue>(true)

const tasks = [
  { id: 'sync', title: '同步组件清单', description: '从 registry 生成侧边栏与搜索索引。' },
  { id: 'build', title: '构建文档站', description: '校验示例源码与 API 表格是否一致。' },
  { id: 'deploy', title: '发布预览环境', description: '生成可访问的预览链接并通知设计团队。' },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MSwitch v-model="loading" label="显示加载状态" />

    <MList :loading="Boolean(loading)">
      <MListItem
        v-for="task in tasks"
        :key="task.id"
        :title="task.title"
        :description="task.description"
      />
    </MList>

    <p class="demo-hint">
      loading 时根节点标记 aria-busy="true"，默认使用 MSkeleton 占位并保留视觉隐藏的「加载中」文案；
      #loading 插槽可以替换占位内容。
    </p>
  </div>
</template>
`,uC=`<script setup>
import { MList, MListItem, MSwitch } from 'anemia-ui'
import { ref } from 'vue'
const loading = ref(true)
const tasks = [
  { id: 'sync', title: '同步组件清单', description: '从 registry 生成侧边栏与搜索索引。' },
  { id: 'build', title: '构建文档站', description: '校验示例源码与 API 表格是否一致。' },
  { id: 'deploy', title: '发布预览环境', description: '生成可访问的预览链接并通知设计团队。' },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <MSwitch v-model="loading" label="显示加载状态" />

    <MList :loading="Boolean(loading)">
      <MListItem
        v-for="task in tasks"
        :key="task.id"
        :title="task.title"
        :description="task.description"
      />
    </MList>

    <p class="demo-hint">
      loading 时根节点标记 aria-busy="true"，默认使用 MSkeleton 占位并保留视觉隐藏的「加载中」文案；
      #loading 插槽可以替换占位内容。
    </p>
  </div>
</template>
`,pC={name:"list",category:"data",title:"List 列表",summary:"以语义化 ul / li 展示一组结构化条目，支持标题、描述、附加操作、加载与空状态。",description:"List 是内容列表，不是数据表格：每个条目可以自由组合标题、描述、主体内容与右侧附加操作。条目通过默认插槽由使用方渲染，组件不维护数据源，也不提供选择、排序或虚拟滚动；这些能力应由业务侧组合或等待后续的数据组件。",status:"stable",since:"0.6.0",keywords:["list","列表","条目","加载","空状态"],sections:[{id:"basic",title:"基础用法",description:"header / footer 插槽承载列表级信息，默认插槽中的 MListItem 通过 title、description 与 extra 插槽表达条目内容。",demo:Yx,code:Xx,codeJs:Zx},{id:"loading",title:"加载状态",description:'loading 时根节点标记 aria-busy="true"，默认用 MSkeleton 替换条目并保留视觉隐藏的「加载中」文案；#loading 插槽可替换占位内容。',demo:dC,code:cC,codeJs:uC},{id:"empty",title:"空状态",description:'默认插槽没有可渲染内容时显示空状态：角色为 role="status"，默认渲染紧凑的 MEmpty。#empty 插槽可以替换为自定义内容。',demo:aC,code:iC,codeJs:lC},{id:"bordered",title:"边框与分割线",description:'bordered 为整个列表添加边框与圆角，split="false" 关闭条目之间的分割线；两者可以独立使用。',demo:tC,code:nC,codeJs:oC}],api:[{id:"list-api",title:"MList",props:[{name:"bordered",type:"boolean",defaultValue:"false",description:"为整个列表添加边框与圆角。"},{name:"split",type:"boolean",defaultValue:"true",description:"在相邻条目之间显示分割线。"},{name:"loading",type:"boolean",defaultValue:"false",description:"显示加载状态并隐藏条目；根节点设置 aria-busy。"},{name:"emptyText",type:"string",defaultValue:"'暂无数据'",description:"默认空状态文案；#empty 插槽存在时忽略。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"条目内边距与标题 / 描述字号档位。"}],events:[],slots:[{name:"default",type:"—",description:"列表条目，通常是由 v-for 渲染的 MListItem。"},{name:"header",type:"—",description:"列表头部，无论加载或空状态都会渲染。"},{name:"footer",type:"—",description:"列表底部，无论加载或空状态都会渲染。"},{name:"empty",type:"—",description:'替换默认的紧凑空状态；容器仍提供 role="status"。'},{name:"loading",type:"—",description:"替换默认的 MSkeleton 占位内容。"}]},{id:"list-item-api",title:"MListItem",props:[{name:"title",type:"string",defaultValue:"—",description:"条目标题；title 插槽优先。"},{name:"description",type:"string",defaultValue:"—",description:"条目描述；description 插槽优先。"}],events:[],slots:[{name:"default",type:"—",description:"条目主体内容，位于标题与描述下方。"},{name:"title",type:"—",description:"自定义标题内容，可用于徽标或链接。"},{name:"description",type:"—",description:"自定义描述内容。"},{name:"extra",type:"—",description:"条目右侧附加区域，适合状态 Tag 或操作按钮。"}]}],notes:["List 不使用 data / items Prop，条目完全由默认插槽决定。空内容判定会递归展开 Fragment（v-for），忽略注释 vnode 与纯空白文本，因此空数组会正确进入空状态。","空状态依赖插槽中真实存在的 vnode。如果一个自定义组件内部通过 v-if 渲染为空，List 无法感知其最终输出，仍会把它当作有内容。","loading 会替换条目而不是把条目变灰；需要保留数据时不要设置 loading，或使用 #loading 插槽自行组合。","header 与 footer 在加载和空状态下仍然渲染，适合放筛选条件、统计信息或分页入口。",'空状态容器带有 role="status"，默认的 MEmpty 也提供状态语义；使用 #empty 时可以把操作按钮放在这里，但按钮仍需自己的可访问名称。',"尺寸、分割线与边框通过根节点 CSS 变量（--m-list-padding-y、--m-list-padding-x、--m-list-split、--m-list-bordered）传给条目，可用 :deep() 或自定义变量做样式扩展。","分割线只出现在相邻 MListItem 之间，第一项与最后一项不会多出外边框；需要整体外框时使用 bordered。","List 不提供选择、拖拽、虚拟滚动或行操作，条目内的交互请使用真实按钮 / 链接并保证可访问名称。"]},mC={class:"demo-row"},fC=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",mC,[d(r(I),{size:"small",onClick:n[0]||(n[0]=o=>r(Ke).success("已同步"))},{default:f(()=>[...n[4]||(n[4]=[M("成功",-1)])]),_:1}),d(r(I),{size:"small",onClick:n[1]||(n[1]=o=>r(Ke).info("正在刷新"))},{default:f(()=>[...n[5]||(n[5]=[M("信息",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:n[2]||(n[2]=o=>r(Ke).warning("部分字段未保存"))},{default:f(()=>[...n[6]||(n[6]=[M(" 警告 ",-1)])]),_:1}),d(r(I),{size:"small",type:"danger",onClick:n[3]||(n[3]=o=>r(Ke).error("同步失败"))},{default:f(()=>[...n[7]||(n[7]=[M("错误",-1)])]),_:1})]))}}),vC=`<script setup lang="ts">
import { MButton, message } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="message.success('已同步')">成功</MButton>
    <MButton size="small" @click="message.info('正在刷新')">信息</MButton>
    <MButton size="small" type="outline" @click="message.warning('部分字段未保存')"> 警告 </MButton>
    <MButton size="small" type="danger" @click="message.error('同步失败')">错误</MButton>
  </div>
</template>
`,gC=`<script setup>
import { MButton, message } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="message.success('已同步')">成功</MButton>
    <MButton size="small" @click="message.info('正在刷新')">信息</MButton>
    <MButton size="small" type="outline" @click="message.warning('部分字段未保存')"> 警告 </MButton>
    <MButton size="small" type="danger" @click="message.error('同步失败')">错误</MButton>
  </div>
</template>
`,hC={class:"demo-row"},yC=C({__name:"Duration",setup(e){function t(){Ke.show({type:"warning",message:"这条消息不会自动关闭",persistent:!0})}return(n,o)=>(g(),y("div",hC,[d(r(I),{size:"small",onClick:t},{default:f(()=>[...o[3]||(o[3]=[M("常驻消息",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:o[0]||(o[0]=s=>r(Ke).info("1.5 秒后关闭",{duration:1500}))},{default:f(()=>[...o[4]||(o[4]=[M(" 自定义时长 ",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:o[1]||(o[1]=s=>r(Ke).clear())},{default:f(()=>[...o[5]||(o[5]=[M("清除普通",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:o[2]||(o[2]=s=>r(Ke).clearPersistent())},{default:f(()=>[...o[6]||(o[6]=[M("清除常驻",-1)])]),_:1})]))}}),bC=`<script setup lang="ts">
import { MButton, message } from 'anemia-ui'

function persistent(): void {
  message.show({ type: 'warning', message: '这条消息不会自动关闭', persistent: true })
}
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="persistent">常驻消息</MButton>
    <MButton size="small" type="outline" @click="message.info('1.5 秒后关闭', { duration: 1500 })">
      自定义时长
    </MButton>
    <MButton size="small" type="ghost" @click="message.clear()">清除普通</MButton>
    <MButton size="small" type="ghost" @click="message.clearPersistent()">清除常驻</MButton>
  </div>
</template>
`,MC=`<script setup>
import { MButton, message } from 'anemia-ui'
function persistent() {
  message.show({ type: 'warning', message: '这条消息不会自动关闭', persistent: true })
}
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="persistent">常驻消息</MButton>
    <MButton size="small" type="outline" @click="message.info('1.5 秒后关闭', { duration: 1500 })">
      自定义时长
    </MButton>
    <MButton size="small" type="ghost" @click="message.clear()">清除普通</MButton>
    <MButton size="small" type="ghost" @click="message.clearPersistent()">清除常驻</MButton>
  </div>
</template>
`,_C={class:"demo-stack"},wC={class:"demo-row"},kC={class:"demo-hint"},xC=C({__name:"Limits",setup(e){const{messages:t,queuedMessages:n}=Wd(),o=w(()=>t.value.filter(l=>!l.persistent).length);function s(){for(let l=0;l<10;l+=1)Ke.info(`并发消息 ${l+1}`,{duration:1800+l*400})}function a(){for(let l=0;l<25;l+=1)Ke.info(`边界消息 ${l+1}`,{duration:0})}function i(){Ke.error("紧急：同步失败，请立即检查",{duration:0,priority:"high"})}return(l,c)=>(g(),y("div",_C,[v("div",wC,[d(r(I),{size:"small",onClick:s},{default:f(()=>[...c[1]||(c[1]=[M("连续触发 10 条",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:a},{default:f(()=>[...c[2]||(c[2]=[M("生成 25 条边界消息",-1)])]),_:1}),d(r(I),{size:"small",type:"danger",onClick:i},{default:f(()=>[...c[3]||(c[3]=[M("紧急错误插队",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:c[0]||(c[0]=u=>r(Ke).clear())},{default:f(()=>[...c[4]||(c[4]=[M("清空普通消息",-1)])]),_:1})]),v("p",kC," 当前显示 "+R(o.value)+" 条，等待 "+R(r(n).length)+" 条。默认最多同时显示 5 条，队列上限 20 条；每条关闭后才补充下一条。紧急错误通过 priority: 'high' 插队。 ",1)]))}}),CC=`<script setup lang="ts">
import { computed } from 'vue'

import { MButton, message, useMessage } from 'anemia-ui'

const { messages, queuedMessages } = useMessage()
const visibleCount = computed(() => messages.value.filter((item) => !item.persistent).length)

function burst(): void {
  for (let index = 0; index < 10; index += 1) {
    // 递增时长便于观察“走一条、进一条”；等待中的消息不会开始倒计时。
    message.info(\`并发消息 \${index + 1}\`, { duration: 1800 + index * 400 })
  }
}

function flood(): void {
  for (let index = 0; index < 25; index += 1) {
    message.info(\`边界消息 \${index + 1}\`, { duration: 0 })
  }
}

function urgent(): void {
  message.error('紧急：同步失败，请立即检查', { duration: 0, priority: 'high' })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="burst">连续触发 10 条</MButton>
      <MButton size="small" type="outline" @click="flood">生成 25 条边界消息</MButton>
      <MButton size="small" type="danger" @click="urgent">紧急错误插队</MButton>
      <MButton size="small" type="ghost" @click="message.clear()">清空普通消息</MButton>
    </div>
    <p class="demo-hint">
      当前显示 {{ visibleCount }} 条，等待 {{ queuedMessages.length }} 条。默认最多同时显示 5
      条，队列上限 20 条；每条关闭后才补充下一条。紧急错误通过 priority: 'high' 插队。
    </p>
  </div>
</template>
`,BC=`<script setup>
import { computed } from 'vue'
import { MButton, message, useMessage } from 'anemia-ui'
const { messages, queuedMessages } = useMessage()
const visibleCount = computed(() => messages.value.filter((item) => !item.persistent).length)
function burst() {
  for (let index = 0; index < 10; index += 1) {
    // 递增时长便于观察“走一条、进一条”；等待中的消息不会开始倒计时。
    message.info(\`并发消息 \${index + 1}\`, { duration: 1800 + index * 400 })
  }
}
function flood() {
  for (let index = 0; index < 25; index += 1) {
    message.info(\`边界消息 \${index + 1}\`, { duration: 0 })
  }
}
function urgent() {
  message.error('紧急：同步失败，请立即检查', { duration: 0, priority: 'high' })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="burst">连续触发 10 条</MButton>
      <MButton size="small" type="outline" @click="flood">生成 25 条边界消息</MButton>
      <MButton size="small" type="danger" @click="urgent">紧急错误插队</MButton>
      <MButton size="small" type="ghost" @click="message.clear()">清空普通消息</MButton>
    </div>
    <p class="demo-hint">
      当前显示 {{ visibleCount }} 条，等待 {{ queuedMessages.length }} 条。默认最多同时显示 5
      条，队列上限 20 条；每条关闭后才补充下一条。紧急错误通过 priority: 'high' 插队。
    </p>
  </div>
</template>
`,$C={class:"demo-stack"},VC={class:"demo-row"},TC={class:"demo-hint"},IC=C({__name:"Persistent",setup(e){const{messages:t}=Wd(),n=w(()=>t.value.filter(l=>l.persistent).length),o=w(()=>[...t.value].reverse().find(l=>l.persistent));let s=0;function a(){s+=1,Ke.show({type:"warning",message:`网络已断开，恢复后将自动提示（${s}）`,persistent:!0})}function i(){o.value&&Ke.destroy(o.value.id)}return(l,c)=>(g(),y("div",$C,[v("div",VC,[d(r(I),{size:"small",onClick:a},{default:f(()=>[...c[1]||(c[1]=[M("新增常驻消息",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:i},{default:f(()=>[...c[2]||(c[2]=[M("关闭最近一条常驻",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:c[0]||(c[0]=u=>r(Ke).clearPersistent())},{default:f(()=>[...c[3]||(c[3]=[M(" 清除全部常驻 ",-1)])]),_:1})]),v("p",TC," 当前常驻消息："+R(n.value)+" 条。常驻消息不占用普通消息的 5 个名额，也不会自动消失。 ",1)]))}}),SC=`<script setup lang="ts">
import { computed } from 'vue'

import { MButton, message, useMessage } from 'anemia-ui'

const { messages } = useMessage()
const persistentCount = computed(() => messages.value.filter((item) => item.persistent).length)
const lastPersistent = computed(() => [...messages.value].reverse().find((item) => item.persistent))

let sequence = 0

function addPersistent(): void {
  sequence += 1
  message.show({
    type: 'warning',
    message: \`网络已断开，恢复后将自动提示（\${sequence}）\`,
    persistent: true,
  })
}

function destroyLast(): void {
  if (lastPersistent.value) {
    message.destroy(lastPersistent.value.id)
  }
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="addPersistent">新增常驻消息</MButton>
      <MButton size="small" type="outline" @click="destroyLast">关闭最近一条常驻</MButton>
      <MButton size="small" type="ghost" @click="message.clearPersistent()"> 清除全部常驻 </MButton>
    </div>
    <p class="demo-hint">
      当前常驻消息：{{ persistentCount }} 条。常驻消息不占用普通消息的 5 个名额，也不会自动消失。
    </p>
  </div>
</template>
`,zC=`<script setup>
import { computed } from 'vue'
import { MButton, message, useMessage } from 'anemia-ui'
const { messages } = useMessage()
const persistentCount = computed(() => messages.value.filter((item) => item.persistent).length)
const lastPersistent = computed(() => [...messages.value].reverse().find((item) => item.persistent))
let sequence = 0
function addPersistent() {
  sequence += 1
  message.show({
    type: 'warning',
    message: \`网络已断开，恢复后将自动提示（\${sequence}）\`,
    persistent: true,
  })
}
function destroyLast() {
  if (lastPersistent.value) {
    message.destroy(lastPersistent.value.id)
  }
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="addPersistent">新增常驻消息</MButton>
      <MButton size="small" type="outline" @click="destroyLast">关闭最近一条常驻</MButton>
      <MButton size="small" type="ghost" @click="message.clearPersistent()"> 清除全部常驻 </MButton>
    </div>
    <p class="demo-hint">
      当前常驻消息：{{ persistentCount }} 条。常驻消息不占用普通消息的 5 个名额，也不会自动消失。
    </p>
  </div>
</template>
`,AC={class:"demo-stack"},DC={class:"demo-row"},EC=C({__name:"Rich",setup(e){const t=C({name:"LinkContent",setup(){return()=>et("span",[et("strong","发布完成"),et("span"," · 已同步到 3 个环境")])}});function n(){Ke.success(et("span",[et("strong","保存成功")," · 刚刚"]))}function o(){Ke.show({message:t,showIcon:!1,duration:4e3})}return(s,a)=>(g(),y("div",AC,[v("div",DC,[d(r(I),{size:"small",onClick:n},{default:f(()=>[...a[0]||(a[0]=[M("h() 渲染内容",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:o},{default:f(()=>[...a[1]||(a[1]=[M("组件内容 + 隐藏图标",-1)])]),_:1})]),a[2]||(a[2]=v("p",{class:"demo-hint"}," message 支持纯文本、VNode 或组件；HTML 字符串会按文本显示，不会被解析。showIcon 为 false 时隐藏状态图标，适合纯文字确认。 ",-1))]))}}),PC=`<script setup lang="ts">
import { defineComponent, h } from 'vue'

import { MButton, message } from 'anemia-ui'

const LinkContent = defineComponent({
  name: 'LinkContent',
  setup() {
    return () => h('span', [h('strong', '发布完成'), h('span', ' · 已同步到 3 个环境')])
  },
})

function showVNode(): void {
  message.success(h('span', [h('strong', '保存成功'), ' · 刚刚']))
}

function showComponent(): void {
  message.show({ message: LinkContent, showIcon: false, duration: 4000 })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="showVNode">h() 渲染内容</MButton>
      <MButton size="small" type="outline" @click="showComponent">组件内容 + 隐藏图标</MButton>
    </div>
    <p class="demo-hint">
      message 支持纯文本、VNode 或组件；HTML 字符串会按文本显示，不会被解析。showIcon 为 false
      时隐藏状态图标，适合纯文字确认。
    </p>
  </div>
</template>
`,RC=`<script setup>
import { defineComponent, h } from 'vue'
import { MButton, message } from 'anemia-ui'
const LinkContent = defineComponent({
  name: 'LinkContent',
  setup() {
    return () => h('span', [h('strong', '发布完成'), h('span', ' · 已同步到 3 个环境')])
  },
})
function showVNode() {
  message.success(h('span', [h('strong', '保存成功'), ' · 刚刚']))
}
function showComponent() {
  message.show({ message: LinkContent, showIcon: false, duration: 4000 })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="showVNode">h() 渲染内容</MButton>
      <MButton size="small" type="outline" @click="showComponent">组件内容 + 隐藏图标</MButton>
    </div>
    <p class="demo-hint">
      message 支持纯文本、VNode 或组件；HTML 字符串会按文本显示，不会被解析。showIcon 为 false
      时隐藏状态图标，适合纯文字确认。
    </p>
  </div>
</template>
`,OC={class:"demo-stack"},LC=C({__name:"Types",setup(e){function t(){Ke.success("校验通过"),Ke.info("已刷新缓存"),Ke.warning("请求被限流"),Ke.error("无法连接到服务器")}return(n,o)=>(g(),y("div",OC,[d(r(I),{size:"small",onClick:t},{default:f(()=>[...o[0]||(o[0]=[M("连续显示四种类型",-1)])]),_:1}),o[1]||(o[1]=v("p",{class:"demo-hint"}," 500ms 内相同类型、相同内容的消息只保留一条；最多同时显示 5 条，其余消息排队等待，每条关闭后才补充下一条。 ",-1))]))}}),FC=`<script setup lang="ts">
import { MButton, message } from 'anemia-ui'

function showAll(): void {
  message.success('校验通过')
  message.info('已刷新缓存')
  message.warning('请求被限流')
  message.error('无法连接到服务器')
}
<\/script>

<template>
  <div class="demo-stack">
    <MButton size="small" @click="showAll">连续显示四种类型</MButton>
    <p class="demo-hint">
      500ms 内相同类型、相同内容的消息只保留一条；最多同时显示 5
      条，其余消息排队等待，每条关闭后才补充下一条。
    </p>
  </div>
</template>
`,NC=`<script setup>
import { MButton, message } from 'anemia-ui'
function showAll() {
  message.success('校验通过')
  message.info('已刷新缓存')
  message.warning('请求被限流')
  message.error('无法连接到服务器')
}
<\/script>

<template>
  <div class="demo-stack">
    <MButton size="small" @click="showAll">连续显示四种类型</MButton>
    <p class="demo-hint">
      500ms 内相同类型、相同内容的消息只保留一条；最多同时显示 5
      条，其余消息排队等待，每条关闭后才补充下一条。
    </p>
  </div>
</template>
`,JC={name:"message",category:"feedback",title:"Message 消息",summary:"顶部居中的短状态提示，通过命令式 API 触发，适合确认与轻量结果反馈。",description:"Message 与 Toast 共用同一套队列与计时基础设施，但视觉与定位不同：Message 是顶部居中的单行提示，只承载短文本。它默认最多同时显示 5 条，其余消息进入等待队列；每关闭一条才补充下一条，等待期间不会开始倒计时。500ms 内相同类型、相同内容的消息会被合并，常驻消息则不占用普通消息的展示名额。它的定位是“确认已经发生的事”，而不是承载可操作内容。",status:"stable",since:"0.4.0",keywords:["message","消息","提示","顶部","反馈"],sections:[{id:"basic",title:"基础用法",description:"在应用外壳挂载一次 <MMessage />，然后调用 message.success() 等方法。",demo:fC,code:vC,codeJs:gC},{id:"types",title:"四种类型",description:"success / info / warning / error 使用不同图标与语义角色；短时间重复触发会合并为一条。",demo:LC,code:FC,codeJs:NC},{id:"limits",title:"队列与优先级",description:'默认最多同时显示 5 条，其余消息排队等待；每关闭或自动消失一条，下一条才进入展示区。内存队列上限 20 条。priority: "high" 可让错误、警告等紧急消息插到普通等待消息之前；展示区已满时，原本第 5 条普通消息退回等待队列，不会被丢弃。',demo:xC,code:CC,codeJs:BC},{id:"persistent",title:"常驻消息",description:"persistent: true 的消息不会自动消失，也不占用普通消息的 5 个展示名额；必须通过 destroy(id) 或 clearPersistent() 手动清除。",demo:IC,code:SC,codeJs:zC},{id:"duration",title:"时长与清除",description:"duration 控制自动关闭时间；message.clear() 只清空普通消息，clearPersistent() 清空常驻消息。",demo:yC,code:bC,codeJs:MC},{id:"rich",title:"富内容与图标",description:"message 支持纯文本、VNode（h() 的结果）或组件；HTML 字符串会按文本显示。showIcon 为 false 时隐藏左侧状态图标。",demo:EC,code:PC,codeJs:RC}],api:[{id:"message-host-api",title:"MMessage",props:[]},{id:"message-options",title:"MessageOptions",props:[{name:"type",type:"'success' | 'info' | 'warning' | 'error'",defaultValue:"'info'",description:"消息类型，决定图标、语义角色与颜色。"},{name:"message",type:"NoticeContent",defaultValue:"—",description:"纯文本、VNode（h() 的结果）或组件；HTML 字符串会按文本显示，不会被解析。"},{name:"duration",type:"number",defaultValue:"3000",description:"自动关闭时间（ms）。0 表示不自动关闭，但仍计入普通消息展示名额；等待中的消息进入展示区后才开始计时。"},{name:"persistent",type:"boolean",defaultValue:"false",description:"设为 true 后不自动关闭，也不占用普通消息的 5 个名额。"},{name:"showIcon",type:"boolean",defaultValue:"true",description:"显示左侧状态图标；关闭后只保留文本或自定义内容。"},{name:"priority",type:"'normal' | 'high'",defaultValue:"'normal'",description:"high 会插到普通等待消息之前；展示区已满时，原本第 5 条普通消息退回等待队列，稍后再显示。"},{name:"onClose",type:"() => void",defaultValue:"—",description:"消息从队列移除时调用一次，包含自动关闭、手动关闭与清除。"}]},{id:"message-api",title:"message / useMessage",props:[{name:"message.show",type:"(options: MessageOptions | string) => number",defaultValue:"—",description:"入队一条消息并返回 id；字符串等价于 { message }。队列已满且全是常驻消息时返回 0。"},{name:"message.success",type:"(content: NoticeContent, options?: MessageShortcutOptions) => number",defaultValue:"—",description:"成功消息；info / warning / error 签名相同，内容支持 VNode 或组件。"},{name:"message.destroy",type:"(id: number) => void",defaultValue:"—",description:"关闭指定消息；message.close 是同一方法的别名。"},{name:"message.clear",type:"() => void",defaultValue:"—",description:"立即清空所有普通消息（含等待中）并取消对应计时器，保留常驻消息。"},{name:"message.clearPersistent",type:"() => void",defaultValue:"—",description:"立即清空所有常驻消息。"},{name:"message.clearAll",type:"() => void",defaultValue:"—",description:"同时清空普通消息与常驻消息。"},{name:"message.configure",type:"(options: MessageConfig) => void",defaultValue:"—",description:"全局调整 maxCount（默认 5）、maxQueue（默认 20）与默认 duration（默认 3000）。"},{name:"useMessage().messages",type:"ComputedRef<MessageItem[]>",defaultValue:"—",description:"当前显示在页面上的消息，包含常驻消息，不包含等待中的普通消息。"},{name:"useMessage().queuedMessages",type:"ComputedRef<MessageItem[]>",defaultValue:"—",description:"正在等待展示名额的普通消息；它们的自动关闭计时尚未开始。"},{name:"useMessage",type:"() => UseMessageReturn",defaultValue:"—",description:"返回响应式 messages、queuedMessages 与同一组快捷方法。"}]}],notes:["必须在应用外壳挂载一次 <MMessage />；与 Toast 是两个独立队列，可以同时使用。","默认最多同时显示 5 条，其余普通消息进入等待队列；每关闭或自动消失一条，下一条才进入展示区。","等待中的消息不会开始倒计时，进入展示区后才按 duration 计时，因此不会还没显示就过期。","内存队列上限为 20 条（含显示中与等待中）；达到上限时优先移除最早的等待消息，若没有等待消息则移除最早的显示消息。",'priority: "high" 会插到普通等待消息之前；展示区已满时，原本第 5 条普通消息退回等待队列，稍后继续显示。',"500ms 内相同类型、相同内容的消息只保留一条，并刷新它的倒计时，避免狂点造成消息堆积。","常驻消息（persistent: true）不占用普通消息的 5 个名额，必须使用 message.destroy(id) 或 message.clearPersistent() 手动清理。","message.clear() 清空所有普通消息（含等待中）；需要同时清理常驻消息时使用 message.clearAll()。","队列已满且全部是常驻消息时，新消息会被丢弃，并在开发环境控制台给出警告。","message 支持纯文本、VNode（h() 的结果）或组件；HTML 字符串始终按文本渲染，避免 XSS。","showIcon 为 false 时隐藏状态图标，类型对应的语义色与 role 仍然保留。",'error 使用 role="alert"，其余使用 role="status"；顶部居中定位在小屏幕上仍会限制在视口内。',"消息移动、进入与离开都使用 transform / opacity 过渡，并遵循 prefers-reduced-motion。"]},GC={class:"demo-stack"},UC={class:"demo-row"},HC=C({__name:"Basic",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",GC,[v("div",UC,[d(r(I),{onClick:o[0]||(o[0]=s=>t.value=!0)},{default:f(()=>[...o[2]||(o[2]=[M("打开对话框",-1)])]),_:1})]),o[4]||(o[4]=v("p",{class:"demo-hint"},"按 Esc、点击关闭按钮或遮罩都可以关闭；关闭后焦点会回到触发按钮。",-1)),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":o[1]||(o[1]=s=>t.value=s),title:"发布更新"},{default:f(()=>[...o[3]||(o[3]=[v("p",null,"对话框会锁定页面滚动，把键盘焦点限制在面板内，并在关闭时归还焦点。",-1),v("p",null,"按 Esc 或点击右上角关闭按钮即可关闭。",-1)])]),_:1},8,["modelValue"])]))}}),jC=`<script setup lang="ts">
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开对话框</MButton>
    </div>
    <p class="demo-hint">按 Esc、点击关闭按钮或遮罩都可以关闭；关闭后焦点会回到触发按钮。</p>

    <MModal v-model="open" title="发布更新">
      <p>对话框会锁定页面滚动，把键盘焦点限制在面板内，并在关闭时归还焦点。</p>
      <p>按 Esc 或点击右上角关闭按钮即可关闭。</p>
    </MModal>
  </div>
</template>
`,WC=`<script setup>
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开对话框</MButton>
    </div>
    <p class="demo-hint">按 Esc、点击关闭按钮或遮罩都可以关闭；关闭后焦点会回到触发按钮。</p>

    <MModal v-model="open" title="发布更新">
      <p>对话框会锁定页面滚动，把键盘焦点限制在面板内，并在关闭时归还焦点。</p>
      <p>按 Esc 或点击右上角关闭按钮即可关闭。</p>
    </MModal>
  </div>
</template>
`,qC={class:"demo-stack"},KC={class:"demo-row"},QC={class:"chrome-row"},YC={class:"chrome-row"},XC={class:"demo-row"},ZC={class:"demo-stack"},e2=C({__name:"Chrome",setup(e){const t=A(!1),n=A(!1);return(o,s)=>(g(),y("div",qC,[v("div",KC,[d(r(I),{onClick:s[0]||(s[0]=a=>t.value=!0)},{default:f(()=>[...s[8]||(s[8]=[M("自定义页头页脚",-1)])]),_:1}),d(r(I),{type:"outline",onClick:s[1]||(s[1]=a=>n.value=!0)},{default:f(()=>[...s[9]||(s[9]=[M("隐藏页头页脚",-1)])]),_:1})]),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":s[5]||(s[5]=a=>t.value=a),"show-close":!1,"show-header-divider":!1,"show-footer-divider":!1,"aria-label":"自定义页头页脚"},{header:f(()=>[v("div",QC,[s[11]||(s[11]=v("h2",{class:"chrome-heading"},"发布到生产环境",-1)),d(r(I),{size:"small",type:"ghost",onClick:s[2]||(s[2]=a=>t.value=!1)},{default:f(()=>[...s[10]||(s[10]=[M("稍后再说",-1)])]),_:1})])]),footer:f(()=>[v("div",YC,[s[14]||(s[14]=v("span",{class:"demo-hint"},"建议保留明确的取消与确认操作。",-1)),v("div",XC,[d(r(I),{type:"ghost",onClick:s[3]||(s[3]=a=>t.value=!1)},{default:f(()=>[...s[12]||(s[12]=[M("取消",-1)])]),_:1}),d(r(I),{onClick:s[4]||(s[4]=a=>t.value=!1)},{default:f(()=>[...s[13]||(s[13]=[M("发布",-1)])]),_:1})])])]),default:f(()=>[s[15]||(s[15]=v("p",null,"页头与页脚的内容完全由插槽决定，默认分割线已经关闭。",-1)),s[16]||(s[16]=v("p",null,"关闭按钮也可以隐藏，由业务在自定义页头里提供退出路径。",-1))]),_:1},8,["modelValue"]),d(r(gn),{modelValue:n.value,"onUpdate:modelValue":s[7]||(s[7]=a=>n.value=a),"show-header":!1,"show-footer":!1,"aria-label":"完全自定义内容"},{default:f(()=>[v("div",ZC,[s[18]||(s[18]=v("h2",{class:"chrome-heading"},"完全自定义",-1)),s[19]||(s[19]=v("p",null,"showHeader 与 showFooter 为 false 时，组件只保留内容区域。",-1)),d(r(I),{onClick:s[6]||(s[6]=a=>n.value=!1)},{default:f(()=>[...s[17]||(s[17]=[M("关闭",-1)])]),_:1})])]),_:1},8,["modelValue"])]))}}),t2=de(e2,[["__scopeId","data-v-f08b3de4"]]),n2=`<script setup lang="ts">
import { ref } from 'vue'

import { MButton, MModal } from 'anemia-ui'

const customOpen = ref(false)
const bareOpen = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="customOpen = true">自定义页头页脚</MButton>
      <MButton type="outline" @click="bareOpen = true">隐藏页头页脚</MButton>
    </div>

    <MModal
      v-model="customOpen"
      :show-close="false"
      :show-header-divider="false"
      :show-footer-divider="false"
      aria-label="自定义页头页脚"
    >
      <template #header>
        <div class="chrome-row">
          <h2 class="chrome-heading">发布到生产环境</h2>
          <MButton size="small" type="ghost" @click="customOpen = false">稍后再说</MButton>
        </div>
      </template>

      <p>页头与页脚的内容完全由插槽决定，默认分割线已经关闭。</p>
      <p>关闭按钮也可以隐藏，由业务在自定义页头里提供退出路径。</p>

      <template #footer>
        <div class="chrome-row">
          <span class="demo-hint">建议保留明确的取消与确认操作。</span>
          <div class="demo-row">
            <MButton type="ghost" @click="customOpen = false">取消</MButton>
            <MButton @click="customOpen = false">发布</MButton>
          </div>
        </div>
      </template>
    </MModal>

    <MModal
      v-model="bareOpen"
      :show-header="false"
      :show-footer="false"
      aria-label="完全自定义内容"
    >
      <div class="demo-stack">
        <h2 class="chrome-heading">完全自定义</h2>
        <p>showHeader 与 showFooter 为 false 时，组件只保留内容区域。</p>
        <MButton @click="bareOpen = false">关闭</MButton>
      </div>
    </MModal>
  </div>
</template>

<style scoped>
.chrome-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-3);
  width: 100%;
}

.chrome-heading {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: var(--m-font-size-lg);
  font-weight: var(--m-font-weight-semibold);
  line-height: var(--m-line-height-tight);
}
</style>
`,o2=`<script setup>
import { ref } from 'vue'
import { MButton, MModal } from 'anemia-ui'
const customOpen = ref(false)
const bareOpen = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="customOpen = true">自定义页头页脚</MButton>
      <MButton type="outline" @click="bareOpen = true">隐藏页头页脚</MButton>
    </div>

    <MModal
      v-model="customOpen"
      :show-close="false"
      :show-header-divider="false"
      :show-footer-divider="false"
      aria-label="自定义页头页脚"
    >
      <template #header>
        <div class="chrome-row">
          <h2 class="chrome-heading">发布到生产环境</h2>
          <MButton size="small" type="ghost" @click="customOpen = false">稍后再说</MButton>
        </div>
      </template>

      <p>页头与页脚的内容完全由插槽决定，默认分割线已经关闭。</p>
      <p>关闭按钮也可以隐藏，由业务在自定义页头里提供退出路径。</p>

      <template #footer>
        <div class="chrome-row">
          <span class="demo-hint">建议保留明确的取消与确认操作。</span>
          <div class="demo-row">
            <MButton type="ghost" @click="customOpen = false">取消</MButton>
            <MButton @click="customOpen = false">发布</MButton>
          </div>
        </div>
      </template>
    </MModal>

    <MModal
      v-model="bareOpen"
      :show-header="false"
      :show-footer="false"
      aria-label="完全自定义内容"
    >
      <div class="demo-stack">
        <h2 class="chrome-heading">完全自定义</h2>
        <p>showHeader 与 showFooter 为 false 时，组件只保留内容区域。</p>
        <MButton @click="bareOpen = false">关闭</MButton>
      </div>
    </MModal>
  </div>
</template>

<style scoped>
.chrome-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--m-space-3);
  width: 100%;
}

.chrome-heading {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: var(--m-font-size-lg);
  font-weight: var(--m-font-weight-semibold);
  line-height: var(--m-line-height-tight);
}
</style>
`,s2={class:"demo-stack"},a2={class:"demo-row"},i2=C({__name:"Footer",setup(e){const t=A(!1);function n(){t.value=!1}return(o,s)=>(g(),y("div",s2,[v("div",a2,[d(r(I),{type:"danger",onClick:s[0]||(s[0]=a=>t.value=!0)},{default:f(()=>[...s[3]||(s[3]=[M("删除项目",-1)])]),_:1})]),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":s[2]||(s[2]=a=>t.value=a),title:"确认删除"},{footer:f(()=>[d(r(I),{type:"ghost",onClick:s[1]||(s[1]=a=>t.value=!1)},{default:f(()=>[...s[4]||(s[4]=[M("取消",-1)])]),_:1}),d(r(I),{type:"danger",onClick:n},{default:f(()=>[...s[5]||(s[5]=[M("删除",-1)])]),_:1})]),default:f(()=>[s[6]||(s[6]=v("p",null,"删除后无法恢复，确定继续吗？",-1)),s[7]||(s[7]=v("p",null,"建议把主要操作放在页脚右侧，并使用明确的动词。",-1))]),_:1},8,["modelValue"])]))}}),l2=`<script setup lang="ts">
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)

function confirm(): void {
  open.value = false
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="danger" @click="open = true">删除项目</MButton>
    </div>

    <MModal v-model="open" title="确认删除">
      <p>删除后无法恢复，确定继续吗？</p>
      <p>建议把主要操作放在页脚右侧，并使用明确的动词。</p>
      <template #footer>
        <MButton type="ghost" @click="open = false">取消</MButton>
        <MButton type="danger" @click="confirm">删除</MButton>
      </template>
    </MModal>
  </div>
</template>
`,r2=`<script setup>
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
function confirm() {
  open.value = false
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton type="danger" @click="open = true">删除项目</MButton>
    </div>

    <MModal v-model="open" title="确认删除">
      <p>删除后无法恢复，确定继续吗？</p>
      <p>建议把主要操作放在页脚右侧，并使用明确的动词。</p>
      <template #footer>
        <MButton type="ghost" @click="open = false">取消</MButton>
        <MButton type="danger" @click="confirm">删除</MButton>
      </template>
    </MModal>
  </div>
</template>
`,d2={class:"demo-stack"},c2=C({__name:"HideMode",setup(e){const t=A(!1),n=A("");return(o,s)=>(g(),y("div",d2,[d(r(I),{size:"small",onClick:s[0]||(s[0]=a=>t.value=!0)},{default:f(()=>[...s[4]||(s[4]=[M("打开并输入",-1)])]),_:1}),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":s[3]||(s[3]=a=>t.value=a),"hide-mode":"display",title:"保留内部状态"},{footer:f(()=>[d(r(I),{size:"small",onClick:s[2]||(s[2]=a=>t.value=!1)},{default:f(()=>[...s[5]||(s[5]=[M("关闭",-1)])]),_:1})]),default:f(()=>[s[6]||(s[6]=v("p",{class:"demo-hint"},"关闭后再次打开，下面的输入内容仍然保留。",-1)),d(r(He),{modelValue:n.value,"onUpdate:modelValue":s[1]||(s[1]=a=>n.value=a),placeholder:"输入一些内容后关闭对话框"},null,8,["modelValue"])]),_:1},8,["modelValue"])]))}}),u2=`<script setup lang="ts">
import { MButton, MInput, MModal } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
const draft = ref('')
<\/script>

<template>
  <div class="demo-stack">
    <MButton size="small" @click="open = true">打开并输入</MButton>

    <MModal v-model="open" hide-mode="display" title="保留内部状态">
      <p class="demo-hint">关闭后再次打开，下面的输入内容仍然保留。</p>
      <MInput v-model="draft" placeholder="输入一些内容后关闭对话框" />
      <template #footer>
        <MButton size="small" @click="open = false">关闭</MButton>
      </template>
    </MModal>
  </div>
</template>
`,p2=`<script setup>
import { MButton, MInput, MModal } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
const draft = ref('')
<\/script>

<template>
  <div class="demo-stack">
    <MButton size="small" @click="open = true">打开并输入</MButton>

    <MModal v-model="open" hide-mode="display" title="保留内部状态">
      <p class="demo-hint">关闭后再次打开，下面的输入内容仍然保留。</p>
      <MInput v-model="draft" placeholder="输入一些内容后关闭对话框" />
      <template #footer>
        <MButton size="small" @click="open = false">关闭</MButton>
      </template>
    </MModal>
  </div>
</template>
`,m2={class:"demo-stack"},f2={class:"demo-row"},v2=C({__name:"Locked",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",m2,[v("div",f2,[d(r(I),{onClick:o[0]||(o[0]=s=>t.value=!0)},{default:f(()=>[...o[3]||(o[3]=[M("打开不可关闭对话框",-1)])]),_:1})]),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":o[2]||(o[2]=s=>t.value=s),title:"完成初始化",closable:!1,"mask-closable":!1},{footer:f(()=>[d(r(I),{onClick:o[1]||(o[1]=s=>t.value=!1)},{default:f(()=>[...o[4]||(o[4]=[M("我已了解",-1)])]),_:1})]),default:f(()=>[o[5]||(o[5]=v("p",null,"closable 为 false 时隐藏关闭按钮并禁用 Esc；mask-closable 为 false 时点击遮罩不会关闭。",-1)),o[6]||(o[6]=v("p",null,"这种对话框需要用户明确完成页脚中的操作，因此必须自行提供退出路径。",-1))]),_:1},8,["modelValue"])]))}}),g2=`<script setup lang="ts">
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开不可关闭对话框</MButton>
    </div>

    <MModal v-model="open" title="完成初始化" :closable="false" :mask-closable="false">
      <p>closable 为 false 时隐藏关闭按钮并禁用 Esc；mask-closable 为 false 时点击遮罩不会关闭。</p>
      <p>这种对话框需要用户明确完成页脚中的操作，因此必须自行提供退出路径。</p>
      <template #footer>
        <MButton @click="open = false">我已了解</MButton>
      </template>
    </MModal>
  </div>
</template>
`,h2=`<script setup>
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton @click="open = true">打开不可关闭对话框</MButton>
    </div>

    <MModal v-model="open" title="完成初始化" :closable="false" :mask-closable="false">
      <p>closable 为 false 时隐藏关闭按钮并禁用 Esc；mask-closable 为 false 时点击遮罩不会关闭。</p>
      <p>这种对话框需要用户明确完成页脚中的操作，因此必须自行提供退出路径。</p>
      <template #footer>
        <MButton @click="open = false">我已了解</MButton>
      </template>
    </MModal>
  </div>
</template>
`,y2={class:"demo-stack"},b2={class:"demo-row"},M2=C({__name:"Overlay",setup(e){const t=A(!1),n=A("soft"),o={soft:{color:"#0f172a",opacity:.32,overlay:!0},strong:{color:"#1d4ed8",opacity:.6,overlay:!0},none:{overlay:!1}};return(s,a)=>(g(),y("div",y2,[v("div",b2,[d(r(I),{size:"small",type:"outline",onClick:a[0]||(a[0]=i=>n.value="soft")},{default:f(()=>[...a[5]||(a[5]=[M("柔和",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:a[1]||(a[1]=i=>n.value="strong")},{default:f(()=>[...a[6]||(a[6]=[M("强对比",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:a[2]||(a[2]=i=>n.value="none")},{default:f(()=>[...a[7]||(a[7]=[M("无遮罩",-1)])]),_:1}),d(r(I),{size:"small",onClick:a[3]||(a[3]=i=>t.value=!0)},{default:f(()=>[...a[8]||(a[8]=[M("打开对话框",-1)])]),_:1})]),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":a[4]||(a[4]=i=>t.value=i),title:"自定义遮罩","show-overlay":o[n.value].overlay,"overlay-color":o[n.value].color,"overlay-opacity":o[n.value].opacity},{default:f(()=>[...a[9]||(a[9]=[v("p",null,"遮罩颜色与透明度都是响应式 props，可以在打开或关闭过程中动态修改。",-1),v("p",null,"设置 showOverlay 为 false 可以完全移除遮罩。",-1)])]),_:1},8,["modelValue","show-overlay","overlay-color","overlay-opacity"])]))}}),_2=`<script setup lang="ts">
import { ref } from 'vue'

import { MButton, MModal } from 'anemia-ui'

type OverlayPreset = 'soft' | 'strong' | 'none'

const open = ref(false)
const preset = ref<OverlayPreset>('soft')

const presets: Record<OverlayPreset, { color?: string; opacity?: number; overlay: boolean }> = {
  soft: { color: '#0f172a', opacity: 0.32, overlay: true },
  strong: { color: '#1d4ed8', opacity: 0.6, overlay: true },
  none: { overlay: false },
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" type="outline" @click="preset = 'soft'">柔和</MButton>
      <MButton size="small" type="outline" @click="preset = 'strong'">强对比</MButton>
      <MButton size="small" type="outline" @click="preset = 'none'">无遮罩</MButton>
      <MButton size="small" @click="open = true">打开对话框</MButton>
    </div>

    <MModal
      v-model="open"
      title="自定义遮罩"
      :show-overlay="presets[preset].overlay"
      :overlay-color="presets[preset].color"
      :overlay-opacity="presets[preset].opacity"
    >
      <p>遮罩颜色与透明度都是响应式 props，可以在打开或关闭过程中动态修改。</p>
      <p>设置 showOverlay 为 false 可以完全移除遮罩。</p>
    </MModal>
  </div>
</template>
`,w2=`<script setup>
import { ref } from 'vue'
import { MButton, MModal } from 'anemia-ui'
const open = ref(false)
const preset = ref('soft')
const presets = {
  soft: { color: '#0f172a', opacity: 0.32, overlay: true },
  strong: { color: '#1d4ed8', opacity: 0.6, overlay: true },
  none: { overlay: false },
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" type="outline" @click="preset = 'soft'">柔和</MButton>
      <MButton size="small" type="outline" @click="preset = 'strong'">强对比</MButton>
      <MButton size="small" type="outline" @click="preset = 'none'">无遮罩</MButton>
      <MButton size="small" @click="open = true">打开对话框</MButton>
    </div>

    <MModal
      v-model="open"
      title="自定义遮罩"
      :show-overlay="presets[preset].overlay"
      :overlay-color="presets[preset].color"
      :overlay-opacity="presets[preset].opacity"
    >
      <p>遮罩颜色与透明度都是响应式 props，可以在打开或关闭过程中动态修改。</p>
      <p>设置 showOverlay 为 false 可以完全移除遮罩。</p>
    </MModal>
  </div>
</template>
`,k2={class:"demo-stack"},x2={class:"demo-row"},C2=C({__name:"Sizes",setup(e){const t=A(!1),n=A("medium"),o=["small","medium","large"];function s(a){n.value=a,t.value=!0}return(a,i)=>(g(),y("div",k2,[v("div",x2,[(g(),y(re,null,Ce(o,l=>d(r(I),{key:l,type:"outline",onClick:c=>s(l)},{default:f(()=>[M(R(l),1)]),_:2},1032,["onClick"])),64))]),d(r(gn),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),size:n.value,title:`${n.value} 对话框`},{default:f(()=>[...i[1]||(i[1]=[v("p",null,"尺寸只影响面板的最大宽度，移动端仍然保持 100% 宽度与安全边距。",-1)])]),_:1},8,["modelValue","size","title"])]))}}),B2=`<script setup lang="ts">
import { MButton, MModal, type ModalSize } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
const size = ref<ModalSize>('medium')
const sizes: ModalSize[] = ['small', 'medium', 'large']

function show(value: ModalSize): void {
  size.value = value
  open.value = true
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton v-for="item in sizes" :key="item" type="outline" @click="show(item)">
        {{ item }}
      </MButton>
    </div>

    <MModal v-model="open" :size="size" :title="\`\${size} 对话框\`">
      <p>尺寸只影响面板的最大宽度，移动端仍然保持 100% 宽度与安全边距。</p>
    </MModal>
  </div>
</template>
`,$2=`<script setup>
import { MButton, MModal } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
const size = ref('medium')
const sizes = ['small', 'medium', 'large']
function show(value) {
  size.value = value
  open.value = true
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton v-for="item in sizes" :key="item" type="outline" @click="show(item)">
        {{ item }}
      </MButton>
    </div>

    <MModal v-model="open" :size="size" :title="\`\${size} 对话框\`">
      <p>尺寸只影响面板的最大宽度，移动端仍然保持 100% 宽度与安全边距。</p>
    </MModal>
  </div>
</template>
`,V2={name:"modal",category:"overlay",title:"Modal 对话框",summary:"带遮罩的模态对话框，内置焦点限制、焦点归还、滚动锁定与层级管理。",description:"对话框用于承载需要用户专注处理的短流程。MModal 由统一的 Overlay 基础设施驱动：所有浮层共享层级栈、Escape 归属、滚动锁定与焦点管理，因此嵌套对话框时只有最上层响应关闭操作。",status:"stable",since:"0.2.0",keywords:["modal","dialog","对话框","弹窗","焦点","overlay"],sections:[{id:"basic",title:"基础用法",description:"v-model 控制显隐；默认支持 Esc、关闭按钮与遮罩关闭，并把焦点归还给触发元素。",demo:HC,code:jC,codeJs:WC},{id:"footer",title:"页脚操作",description:"footer 插槽用于放置取消与确认操作，建议主要操作位于右侧并使用动词。",demo:i2,code:l2,codeJs:r2},{id:"sizes",title:"尺寸",description:"small / medium / large 只改变面板最大宽度，移动端始终保持安全边距。",demo:C2,code:B2,codeJs:$2},{id:"locked",title:"受控关闭",description:"closable 控制关闭按钮与 Esc，maskClosable 控制遮罩；关闭时必须由业务提供明确的退出路径。",demo:v2,code:g2,codeJs:h2},{id:"hide-mode",title:"保留内部状态",description:'hide-mode="display" 关闭后保留 DOM 与表单状态；默认 unmount 会销毁内容并在下次打开时重建。',demo:c2,code:u2,codeJs:p2},{id:"chrome",title:"自定义页头页脚",description:"showHeader / showFooter 控制默认页头页脚，showClose 单独控制内置关闭按钮；showHeaderDivider / showFooterDivider 控制默认分割线，插槽负责内容排版。",demo:t2,code:n2,codeJs:o2},{id:"overlay",title:"遮罩层",description:"overlayColor 与 overlayOpacity 是响应式 props，可在打开过程中动态修改；showOverlay 为 false 时完全移除遮罩。",demo:M2,code:_2,codeJs:w2}],api:[{id:"modal-api",title:"MModal",props:[{name:"modelValue",type:"boolean",defaultValue:"false",description:"对话框是否可见，用于 v-model。"},{name:"title",type:"string",defaultValue:"—",description:"标题文本；默认插槽 header 存在时不渲染。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"面板最大宽度档位。"},{name:"closable",type:"boolean",defaultValue:"true",description:"显示关闭按钮，并允许 Esc 关闭。"},{name:"maskClosable",type:"boolean",defaultValue:"true",description:"允许按下遮罩关闭。"},{name:"lockScroll",type:"boolean",defaultValue:"true",description:"打开时锁定 body 滚动，关闭时恢复。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留对话框并切换 display:none；unmount 销毁子树。"},{name:"showHeader",type:"boolean",defaultValue:"true",description:"是否渲染页头区域；header 插槽存在时负责页头内容。"},{name:"showFooter",type:"boolean",defaultValue:"true",description:"是否渲染 footer 插槽；没有 footer 插槽时页脚本身不会出现。"},{name:"showClose",type:"boolean",defaultValue:"true",description:"是否渲染内置关闭按钮；closable 仍单独控制 Esc。"},{name:"showHeaderDivider",type:"boolean",defaultValue:"true",description:"是否显示页头下方的默认分割线。"},{name:"showFooterDivider",type:"boolean",defaultValue:"true",description:"是否显示页脚上方的默认分割线。"},{name:"showOverlay",type:"boolean",defaultValue:"true",description:"是否渲染遮罩层。"},{name:"overlayColor",type:"string",defaultValue:"—",description:"遮罩颜色，接受任意 CSS 颜色；未设置时使用主题 overlay Token。"},{name:"overlayOpacity",type:"number",defaultValue:"1",description:"遮罩透明度（0–1），可与 overlayColor 组合动态修改。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"没有 title 或使用自定义 header 时的无障碍名称。"},{name:"id",type:"string",defaultValue:"—",description:"对话框面板 id。"}],events:[{name:"update:modelValue",type:"(value: boolean) => void",description:"请求关闭时触发，用于 v-model。"},{name:"close",type:"(reason: 'close-button' | 'mask' | 'escape', nativeEvent?: Event) => void",description:"关闭请求的来源说明。"},{name:"opened",type:"() => void",description:"进入过渡结束后触发。"},{name:"closed",type:"() => void",description:"离开过渡结束后触发。"}],slots:[{name:"default",type:"—",description:"对话框正文。"},{name:"header",type:"—",description:"自定义头部；提供时请同时提供 ariaLabel。"},{name:"footer",type:"—",description:"页脚操作区。"}]}],notes:["对话框通过 Teleport 渲染到 body，因此不会受到父级 overflow 或 transform 的裁剪。","组件是受控的：收到关闭请求时只发出 update:modelValue 与 close，是否关闭由父级决定。","打开时焦点进入面板，Tab / Shift+Tab 被限制在面板内；关闭后焦点归还给打开前的元素。","同一时间只有最上层的 Overlay 响应 Esc 与外部点击，嵌套对话框不会被一次关闭两个。","closable 为 false 时必须自行提供关闭入口，否则键盘用户无法退出。","showClose 只隐藏内置关闭按钮，closable 仍控制 Esc；需要完全自定义关闭操作时同时设置两者。","showHeader / showFooter 为 false 时页头页脚不渲染；隐藏页头后 aria-label 会回退到 title，避免对话框失去可访问名称。","showHeaderDivider / showFooterDivider 只关闭默认分割线，不会影响插槽内容；需要在页头内自定义分割线时自行添加。","overlayColor 与 overlayOpacity 都是响应式 props，可以在打开过程中动态修改；showOverlay 为 false 时完全不渲染遮罩。","进入与离开使用不同的时长和缓动：关闭时的淡出更慢、位移更柔，避免对话框突然消失。","自定义 header 时默认标题不再渲染，请通过 ariaLabel 提供可访问名称。",'hide-mode="display" 适合需要保留表单输入或滚动位置的对话框；默认 unmount 会销毁内部状态。']},T2={class:"demo-stack"},I2={class:"demo-hint"},S2=C({__name:"Basic",setup(e){const t=A(1);return(n,o)=>(g(),y("div",T2,[d(r(Yn),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),min:1,max:20,"aria-label":"商品数量",placeholder:"请输入数量"},null,8,["modelValue"]),v("p",I2,"当前数量："+R(t.value??"空")+"。达到上下限后对应按钮会被禁用。",1)]))}}),z2=`<script setup lang="ts">
import { MNumberInput } from 'anemia-ui'
import { ref } from 'vue'

const quantity = ref<number | null>(1)
<\/script>

<template>
  <div class="demo-stack">
    <MNumberInput
      v-model="quantity"
      :min="1"
      :max="20"
      aria-label="商品数量"
      placeholder="请输入数量"
    />
    <p class="demo-hint">当前数量：{{ quantity ?? '空' }}。达到上下限后对应按钮会被禁用。</p>
  </div>
</template>
`,A2=`<script setup>
import { MNumberInput } from 'anemia-ui'
import { ref } from 'vue'
const quantity = ref(1)
<\/script>

<template>
  <div class="demo-stack">
    <MNumberInput
      v-model="quantity"
      :min="1"
      :max="20"
      aria-label="商品数量"
      placeholder="请输入数量"
    />
    <p class="demo-hint">当前数量：{{ quantity ?? '空' }}。达到上下限后对应按钮会被禁用。</p>
  </div>
</template>
`,D2={class:"demo-stack"},E2={class:"demo-hint"},P2=C({__name:"Precision",setup(e){const t=A(9.9);return(n,o)=>(g(),y("div",D2,[d(r(Yn),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),min:0,step:.01,precision:2,"aria-label":"价格",placeholder:"0.00"},null,8,["modelValue"]),v("p",E2," 当前价格："+R(t.value??"空")+"。步进与展示都按两位小数处理，避免浮点误差。 ",1)]))}}),R2=`<script setup lang="ts">
import { MNumberInput } from 'anemia-ui'
import { ref } from 'vue'

const price = ref<number | null>(9.9)
<\/script>

<template>
  <div class="demo-stack">
    <MNumberInput
      v-model="price"
      :min="0"
      :step="0.01"
      :precision="2"
      aria-label="价格"
      placeholder="0.00"
    />
    <p class="demo-hint">
      当前价格：{{ price ?? '空' }}。步进与展示都按两位小数处理，避免浮点误差。
    </p>
  </div>
</template>
`,O2=`<script setup>
import { MNumberInput } from 'anemia-ui'
import { ref } from 'vue'
const price = ref(9.9)
<\/script>

<template>
  <div class="demo-stack">
    <MNumberInput
      v-model="price"
      :min="0"
      :step="0.01"
      :precision="2"
      aria-label="价格"
      placeholder="0.00"
    />
    <p class="demo-hint">
      当前价格：{{ price ?? '空' }}。步进与展示都按两位小数处理，避免浮点误差。
    </p>
  </div>
</template>
`,L2={class:"demo-stack"},F2=C({__name:"States",setup(e){const t=A(30),n=A(3),o=A(5);return(s,a)=>(g(),y("div",L2,[d(r(Yn),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),max:10,"error-message":"数量不能超过 10","aria-label":"错误示例"},null,8,["modelValue"]),d(r(Yn),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),disabled:"","aria-label":"禁用示例"},null,8,["modelValue"]),d(r(Yn),{modelValue:o.value,"onUpdate:modelValue":a[2]||(a[2]=i=>o.value=i),readonly:"","aria-label":"只读示例"},null,8,["modelValue"])]))}}),N2=`<script setup lang="ts">
import { MNumberInput } from 'anemia-ui'
import { ref } from 'vue'

const invalid = ref<number | null>(30)
const disabled = ref<number | null>(3)
const readonly = ref<number | null>(5)
<\/script>

<template>
  <div class="demo-stack">
    <MNumberInput
      v-model="invalid"
      :max="10"
      error-message="数量不能超过 10"
      aria-label="错误示例"
    />

    <MNumberInput v-model="disabled" disabled aria-label="禁用示例" />

    <MNumberInput v-model="readonly" readonly aria-label="只读示例" />
  </div>
</template>
`,J2=`<script setup>
import { MNumberInput } from 'anemia-ui'
import { ref } from 'vue'
const invalid = ref(30)
const disabled = ref(3)
const readonly = ref(5)
<\/script>

<template>
  <div class="demo-stack">
    <MNumberInput
      v-model="invalid"
      :max="10"
      error-message="数量不能超过 10"
      aria-label="错误示例"
    />

    <MNumberInput v-model="disabled" disabled aria-label="禁用示例" />

    <MNumberInput v-model="readonly" readonly aria-label="只读示例" />
  </div>
</template>
`,G2={name:"number-input",category:"basic",title:"NumberInput 数字输入",summary:"输入数字，支持步进、上下限、精度、键盘调整、错误状态与空值。",description:'数字输入用于收集数值。组件在文本输入之上提供数值解析、步进、范围限制与精度处理，并通过 role="spinbutton" 暴露可访问的数值语义；空值使用 null 表示。',status:"stable",since:"0.3.0",keywords:["number","number-input","数字","步进","spinbutton","表单"],sections:[{id:"basic",title:"基础用法",description:"v-model 绑定 number | null，通过 min / max 限制范围。",demo:S2,code:z2,codeJs:A2},{id:"precision",title:"步进与精度",description:"precision 省略时从 step 推导；步进与失焦都按精度取整，避免浮点误差。",demo:P2,code:R2,codeJs:O2},{id:"states",title:"错误、禁用与只读",description:"errorMessage 同时设置 aria-invalid 与 aria-describedby；禁用阻止交互，只读仍可聚焦与复制。",demo:F2,code:N2,codeJs:J2}],api:[{id:"number-input-api",title:"MNumberInput",props:[{name:"modelValue",type:"number | null",defaultValue:"null",description:"绑定的数值；null 表示空值。"},{name:"min",type:"number",defaultValue:"—",description:"允许的最小值，失焦与步进时生效。"},{name:"max",type:"number",defaultValue:"—",description:"允许的最大值，失焦与步进时生效。"},{name:"step",type:"number",defaultValue:"1",description:"按钮与方向键的步进值。"},{name:"precision",type:"number",defaultValue:"从 step 推导",description:"展示与取整的小数位数，最大 20。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"尺寸档位。"},{name:"placeholder",type:"string",defaultValue:"—",description:"占位文本。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用状态，阻止输入、步进与 v-model 更新。"},{name:"readonly",type:"boolean",defaultValue:"false",description:"只读状态，允许聚焦与复制但不接受修改。"},{name:"controls",type:"boolean",defaultValue:"true",description:"是否显示增加 / 减少按钮。"},{name:"error",type:"boolean",defaultValue:"false",description:"错误视觉状态。"},{name:"errorMessage",type:"string",defaultValue:"—",description:"错误说明，同时用于 aria-describedby。"},{name:"name",type:"string",defaultValue:"—",description:"原生表单字段名。"},{name:"id",type:"string",defaultValue:"—",description:"原生 input id，缺省时自动生成。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"没有可见标签时的无障碍名称。"}],events:[{name:"update:modelValue",type:"(value: number | null) => void",description:"输入、步进或清空时触发，用于 v-model。"},{name:"change",type:"(value: number | null, nativeEvent?: Event) => void",description:"失焦并完成规范化后触发。"},{name:"focus",type:"(nativeEvent: FocusEvent) => void",description:"聚焦时触发。"},{name:"blur",type:"(nativeEvent: FocusEvent) => void",description:"失焦时触发。"}]}],notes:["空值统一使用 null，而不是空字符串或 0；父级需要自己决定空值的业务含义。","输入过程中允许中间态（例如负号、小数点），失焦时才会取整并夹取到 min / max。","precision 省略时由 step 的小数位推导，例如 step=0.01 对应两位小数。",'role="spinbutton" 与 aria-valuenow / min / max 由组件提供；没有可见标签时请传 ariaLabel。',"当前不提供千分位、本地化数字格式或长按连续步进；这些属于后续输入增强。"]},U2={class:"demo-stack"},H2={class:"demo-hint"},j2=C({__name:"Basic",setup(e){const t=A(1);return(n,o)=>(g(),y("div",U2,[d(r(ds),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),total:120},null,8,["modelValue"]),v("p",H2," 当前第 "+R(t.value)+" 页。页码按钮是原生 button，可用 Tab 聚焦、Enter / Space 切换。 ",1)]))}}),W2=`<script setup lang="ts">
import { MPagination } from 'anemia-ui'
import { ref } from 'vue'

const page = ref(1)
<\/script>

<template>
  <div class="demo-stack">
    <MPagination v-model="page" :total="120" />
    <p class="demo-hint">
      当前第 {{ page }} 页。页码按钮是原生 button，可用 Tab 聚焦、Enter / Space 切换。
    </p>
  </div>
</template>
`,q2=`<script setup>
import { MPagination } from 'anemia-ui'
import { ref } from 'vue'
const page = ref(1)
<\/script>

<template>
  <div class="demo-stack">
    <MPagination v-model="page" :total="120" />
    <p class="demo-hint">
      当前第 {{ page }} 页。页码按钮是原生 button，可用 Tab 聚焦、Enter / Space 切换。
    </p>
  </div>
</template>
`,K2={class:"demo-stack"},Q2={class:"demo-field"},Y2=120,X2=C({__name:"Composition",setup(e){const t=A(1),n=A(10),o=[{label:"10 条 / 页",value:10},{label:"20 条 / 页",value:20},{label:"50 条 / 页",value:50}];function s(){t.value=1}return(a,i)=>(g(),y("div",K2,[v("div",Q2,[i[2]||(i[2]=v("span",{class:"demo-label"},"每页条数",-1)),d(r(Yt),{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=l=>n.value=l),options:o,"aria-label":"每页条数",onChange:s},null,8,["modelValue"])]),d(r(ds),{modelValue:t.value,"onUpdate:modelValue":i[1]||(i[1]=l=>t.value=l),total:Y2,"page-size":n.value},null,8,["modelValue","page-size"]),i[3]||(i[3]=v("p",{class:"demo-hint"}," Pagination 刻意不内置每页条数选择，避免导航组件依赖浮层；使用方用 MSelect 与 page-size 组合，并在每页条数变化时把页码重置到第 1 页。 ",-1))]))}}),Z2=`<script setup lang="ts">
import { MPagination, MSelect } from 'anemia-ui'
import { ref } from 'vue'

const total = 120
const page = ref(1)
const pageSize = ref(10)
const pageSizeOptions = [
  { label: '10 条 / 页', value: 10 },
  { label: '20 条 / 页', value: 20 },
  { label: '50 条 / 页', value: 50 },
]

function handlePageSizeChange(): void {
  page.value = 1
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">每页条数</span>
      <MSelect
        v-model="pageSize"
        :options="pageSizeOptions"
        aria-label="每页条数"
        @change="handlePageSizeChange"
      />
    </div>

    <MPagination v-model="page" :total="total" :page-size="pageSize" />

    <p class="demo-hint">
      Pagination 刻意不内置每页条数选择，避免导航组件依赖浮层；使用方用 MSelect 与 page-size
      组合，并在每页条数变化时把页码重置到第 1 页。
    </p>
  </div>
</template>
`,eB=`<script setup>
import { MPagination, MSelect } from 'anemia-ui'
import { ref } from 'vue'
const total = 120
const page = ref(1)
const pageSize = ref(10)
const pageSizeOptions = [
  { label: '10 条 / 页', value: 10 },
  { label: '20 条 / 页', value: 20 },
  { label: '50 条 / 页', value: 50 },
]
function handlePageSizeChange() {
  page.value = 1
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">每页条数</span>
      <MSelect
        v-model="pageSize"
        :options="pageSizeOptions"
        aria-label="每页条数"
        @change="handlePageSizeChange"
      />
    </div>

    <MPagination v-model="page" :total="total" :page-size="pageSize" />

    <p class="demo-hint">
      Pagination 刻意不内置每页条数选择，避免导航组件依赖浮层；使用方用 MSelect 与 page-size
      组合，并在每页条数变化时把页码重置到第 1 页。
    </p>
  </div>
</template>
`,tB={class:"demo-stack"},nB=C({__name:"Disabled",setup(e){const t=A(3);return(n,o)=>(g(),y("div",tB,[d(r(ds),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),total:120,disabled:""},null,8,["modelValue"]),o[1]||(o[1]=v("p",{class:"demo-hint"}," disabled 会禁用上一页、下一页与全部页码按钮，根容器同时带上 is-disabled；当前页仍保留视觉标记。 ",-1))]))}}),oB=`<script setup lang="ts">
import { MPagination } from 'anemia-ui'
import { ref } from 'vue'

const page = ref(3)
<\/script>

<template>
  <div class="demo-stack">
    <MPagination v-model="page" :total="120" disabled />
    <p class="demo-hint">
      disabled 会禁用上一页、下一页与全部页码按钮，根容器同时带上
      is-disabled；当前页仍保留视觉标记。
    </p>
  </div>
</template>
`,sB=`<script setup>
import { MPagination } from 'anemia-ui'
import { ref } from 'vue'
const page = ref(3)
<\/script>

<template>
  <div class="demo-stack">
    <MPagination v-model="page" :total="120" disabled />
    <p class="demo-hint">
      disabled 会禁用上一页、下一页与全部页码按钮，根容器同时带上
      is-disabled；当前页仍保留视觉标记。
    </p>
  </div>
</template>
`,aB={class:"demo-stack"},iB=C({__name:"Total",setup(e){const t=A(1);return(n,o)=>(g(),y("div",aB,[d(r(ds),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),total:120,"show-total":""},{total:f(({total:s,pageCount:a,range:i})=>[M(" 第 "+R(i[0])+"–"+R(i[1])+" 条 / 共 "+R(s)+" 条 · 共 "+R(a)+" 页 ",1)]),_:1},8,["modelValue"]),o[1]||(o[1]=v("p",{class:"demo-hint"}," show-total 渲染总数摘要，默认文案为「共 120 条」；#total 作用域插槽可获得 total、pageCount 与当前页的 range。 ",-1))]))}}),lB=`<script setup lang="ts">
import { MPagination } from 'anemia-ui'
import { ref } from 'vue'

const page = ref(1)
<\/script>

<template>
  <div class="demo-stack">
    <MPagination v-model="page" :total="120" show-total>
      <template #total="{ total, pageCount, range }">
        第 {{ range[0] }}–{{ range[1] }} 条 / 共 {{ total }} 条 · 共 {{ pageCount }} 页
      </template>
    </MPagination>
    <p class="demo-hint">
      show-total 渲染总数摘要，默认文案为「共 120 条」；#total 作用域插槽可获得 total、pageCount
      与当前页的 range。
    </p>
  </div>
</template>
`,rB=`<script setup>
import { MPagination } from 'anemia-ui'
import { ref } from 'vue'
const page = ref(1)
<\/script>

<template>
  <div class="demo-stack">
    <MPagination v-model="page" :total="120" show-total>
      <template #total="{ total, pageCount, range }">
        第 {{ range[0] }}–{{ range[1] }} 条 / 共 {{ total }} 条 · 共 {{ pageCount }} 页
      </template>
    </MPagination>
    <p class="demo-hint">
      show-total 渲染总数摘要，默认文案为「共 120 条」；#total 作用域插槽可获得 total、pageCount
      与当前页的 range。
    </p>
  </div>
</template>
`,dB={name:"pagination",category:"navigation",title:"Pagination 分页",summary:"在分页数据之间导航，页码按需省略，提供总数摘要插槽与完整的键盘可达性。",description:"Pagination 只负责页码导航：根据 total 与 pageSize 计算总页数，用 v-model 绑定当前页，超出范围的页码只做视觉夹取。组件刻意不内置每页条数选择，避免导航组件依赖浮层基础设施；需要时请与 MSelect 组合，见下方示例。",status:"stable",since:"0.6.0",keywords:["pagination","分页","页码","翻页","导航"],sections:[{id:"basic",title:"基础用法",description:"提供 total 并用 v-model 绑定当前页；页码按钮点击后会触发 change。",demo:j2,code:W2,codeJs:q2},{id:"total",title:"总数摘要",description:"show-total 渲染默认摘要；#total 作用域插槽可获得 total、pageCount 与 range，用于自定义文案。",demo:iB,code:lB,codeJs:rB},{id:"composition",title:"与 Select 组合",description:"每页条数选择不是 Pagination 的职责；用 MSelect 绑定 pageSize，并在变化时重置页码。",demo:X2,code:Z2,codeJs:eB},{id:"disabled",title:"禁用状态",description:"disabled 会禁用全部按钮并给根容器加上 is-disabled，但仍保留当前页的视觉标记。",demo:nB,code:oB,codeJs:sB}],api:[{id:"pagination-api",title:"MPagination",props:[{name:"total",type:"number",defaultValue:"—",description:"数据总数，用于计算总页数。"},{name:"pageSize",type:"number",defaultValue:"10",description:"每页条数；组件不会渲染每页条数选择器。"},{name:"modelValue",type:"number",defaultValue:"1",description:"当前页，1 基；用 v-model 绑定。"},{name:"siblingCount",type:"number",defaultValue:"1",description:"当前页两侧各显示的页码数量。"},{name:"showTotal",type:"boolean",defaultValue:"false",description:"是否渲染总数摘要；可用 #total 插槽替换内容。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用上一页、下一页与全部页码按钮。"},{name:"ariaLabel",type:"string",defaultValue:"'分页'",description:"nav 的无障碍名称。"}],events:[{name:"update:modelValue",type:"(page: number) => void",description:"点击可用页码、上一页或下一页时触发，用于 v-model。"},{name:"change",type:"(page: number) => void",description:"页码变化时触发，与 update:modelValue 同时触发。"}],slots:[{name:"total",type:"{ total: number; pageCount: number; range: [number, number] }",description:"showTotal 为 true 时替换总数摘要，range 为当前页的首尾条目序号。"}]}],notes:["Pagination 不内置每页条数选择：需要时用 MSelect 与 pageSize 组合（见示例），避免导航组件依赖浮层与 Select。","modelValue 超出范围时只做视觉夹取，不会自动 emit 修正值；受控场景请在使用方保证页码合法。","当 total 为 0 时按 1 页渲染，避免出现空白的导航区域；总页数始终至少为 1。",'当前页按钮带 aria-current="page"，上一页、下一页与页码按钮都有可访问名称，可用 Tab 聚焦并用 Enter / Space 触发。',"根容器使用 flex-wrap: wrap，窄屏下换行而不是让页面产生横向滚动。","页码间隔大于 1 时插入省略号；省略号是 aria-hidden 的 span，不可聚焦。"]},cB={class:"demo-row",style:{"margin-top":"12px"}},uB=C({__name:"Basic",setup(e){return(t,n)=>(g(),ke(r(vo),{title:"筛选条件","aria-label":"筛选条件"},{trigger:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[0]||(n[0]=[M("打开筛选",-1)])]),_:1})]),default:f(()=>[n[3]||(n[3]=v("p",null,"当前只显示最近 7 天的记录。",-1)),v("div",cB,[d(r(qe),{size:"small"},{default:f(()=>[...n[1]||(n[1]=[M("近 7 天",-1)])]),_:1}),d(r(qe),{size:"small",type:"success"},{default:f(()=>[...n[2]||(n[2]=[M("已启用",-1)])]),_:1})])]),_:1}))}}),pB=`<script setup lang="ts">
import { MButton, MPopover, MTag } from 'anemia-ui'
<\/script>

<template>
  <MPopover title="筛选条件" aria-label="筛选条件">
    <template #trigger>
      <MButton size="small">打开筛选</MButton>
    </template>

    <p>当前只显示最近 7 天的记录。</p>
    <div class="demo-row" style="margin-top: 12px">
      <MTag size="small">近 7 天</MTag>
      <MTag size="small" type="success">已启用</MTag>
    </div>
  </MPopover>
</template>
`,mB=`<script setup>
import { MButton, MPopover, MTag } from 'anemia-ui'
<\/script>

<template>
  <MPopover title="筛选条件" aria-label="筛选条件">
    <template #trigger>
      <MButton size="small">打开筛选</MButton>
    </template>

    <p>当前只显示最近 7 天的记录。</p>
    <div class="demo-row" style="margin-top: 12px">
      <MTag size="small">近 7 天</MTag>
      <MTag size="small" type="success">已启用</MTag>
    </div>
  </MPopover>
</template>
`,fB=C({__name:"Hover",setup(e){return(t,n)=>(g(),ke(r(vo),{trigger:"hover",placement:"bottom",title:"悬停打开","aria-label":"悬停浮层"},{trigger:f(()=>[d(r(I),{size:"small",type:"ghost"},{default:f(()=>[...n[0]||(n[0]=[M("悬停查看",-1)])]),_:1})]),default:f(()=>[n[1]||(n[1]=v("p",null,"移入触发器打开，移出后短暂延迟关闭；移入浮层会保持打开。",-1))]),_:1}))}}),vB=`<script setup lang="ts">
import { MButton, MPopover } from 'anemia-ui'
<\/script>

<template>
  <MPopover trigger="hover" placement="bottom" title="悬停打开" aria-label="悬停浮层">
    <template #trigger>
      <MButton size="small" type="ghost">悬停查看</MButton>
    </template>
    <p>移入触发器打开，移出后短暂延迟关闭；移入浮层会保持打开。</p>
  </MPopover>
</template>
`,gB=`<script setup>
import { MButton, MPopover } from 'anemia-ui'
<\/script>

<template>
  <MPopover trigger="hover" placement="bottom" title="悬停打开" aria-label="悬停浮层">
    <template #trigger>
      <MButton size="small" type="ghost">悬停查看</MButton>
    </template>
    <p>移入触发器打开，移出后短暂延迟关闭；移入浮层会保持打开。</p>
  </MPopover>
</template>
`,hB={class:"demo-stack"},yB=C({__name:"Manual",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",hB,[d(r(vo),{modelValue:t.value,"onUpdate:modelValue":o[1]||(o[1]=s=>t.value=s),trigger:"manual",title:"受控气泡","hide-mode":"display"},{trigger:f(()=>[d(r(I),{type:"outline",size:"small"},{default:f(()=>[...o[3]||(o[3]=[M("触发器（不自动打开）",-1)])]),_:1})]),footer:f(()=>[d(r(I),{size:"small",onClick:o[0]||(o[0]=s=>t.value=!1)},{default:f(()=>[...o[4]||(o[4]=[M("知道了",-1)])]),_:1})]),default:f(()=>[o[5]||(o[5]=v("p",{class:"demo-hint"},"打开状态完全由外部按钮控制，Escape 仍会请求关闭。",-1))]),_:1},8,["modelValue"]),d(r(I),{size:"small",onClick:o[2]||(o[2]=s=>t.value=!t.value)},{default:f(()=>[M(R(t.value?"关闭气泡":"打开气泡"),1)]),_:1})]))}}),bB=`<script setup lang="ts">
import { MButton, MPopover } from 'anemia-ui'
import { ref } from 'vue'

const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MPopover v-model="open" trigger="manual" title="受控气泡" hide-mode="display">
      <template #trigger>
        <MButton type="outline" size="small">触发器（不自动打开）</MButton>
      </template>

      <p class="demo-hint">打开状态完全由外部按钮控制，Escape 仍会请求关闭。</p>

      <template #footer>
        <MButton size="small" @click="open = false">知道了</MButton>
      </template>
    </MPopover>

    <MButton size="small" @click="open = !open">
      {{ open ? '关闭气泡' : '打开气泡' }}
    </MButton>
  </div>
</template>
`,MB=`<script setup>
import { MButton, MPopover } from 'anemia-ui'
import { ref } from 'vue'
const open = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MPopover v-model="open" trigger="manual" title="受控气泡" hide-mode="display">
      <template #trigger>
        <MButton type="outline" size="small">触发器（不自动打开）</MButton>
      </template>

      <p class="demo-hint">打开状态完全由外部按钮控制，Escape 仍会请求关闭。</p>

      <template #footer>
        <MButton size="small" @click="open = false">知道了</MButton>
      </template>
    </MPopover>

    <MButton size="small" @click="open = !open">
      {{ open ? '关闭气泡' : '打开气泡' }}
    </MButton>
  </div>
</template>
`,_B={class:"demo-row"},wB=C({__name:"Placement",setup(e){return(t,n)=>(g(),y("div",_B,[d(r(vo),{placement:"top",title:"上方浮层",width:200,"aria-label":"上方浮层"},{trigger:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[0]||(n[0]=[M("top",-1)])]),_:1})]),default:f(()=>[n[1]||(n[1]=v("p",null,"优先出现在触发器上方，空间不足时自动翻转。",-1))]),_:1}),d(r(vo),{placement:"right",title:"右侧浮层",width:220,"aria-label":"右侧浮层"},{trigger:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[2]||(n[2]=[M("right",-1)])]),_:1})]),default:f(()=>[n[3]||(n[3]=v("p",null,"浮层会保持在视口内，并随滚动重新定位。",-1))]),_:1})]))}}),kB=`<script setup lang="ts">
import { MButton, MPopover } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MPopover placement="top" title="上方浮层" :width="200" aria-label="上方浮层">
      <template #trigger>
        <MButton size="small">top</MButton>
      </template>
      <p>优先出现在触发器上方，空间不足时自动翻转。</p>
    </MPopover>

    <MPopover placement="right" title="右侧浮层" :width="220" aria-label="右侧浮层">
      <template #trigger>
        <MButton size="small">right</MButton>
      </template>
      <p>浮层会保持在视口内，并随滚动重新定位。</p>
    </MPopover>
  </div>
</template>
`,xB=`<script setup>
import { MButton, MPopover } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MPopover placement="top" title="上方浮层" :width="200" aria-label="上方浮层">
      <template #trigger>
        <MButton size="small">top</MButton>
      </template>
      <p>优先出现在触发器上方，空间不足时自动翻转。</p>
    </MPopover>

    <MPopover placement="right" title="右侧浮层" :width="220" aria-label="右侧浮层">
      <template #trigger>
        <MButton size="small">right</MButton>
      </template>
      <p>浮层会保持在视口内，并随滚动重新定位。</p>
    </MPopover>
  </div>
</template>
`,CB={name:"popover",category:"overlay",title:"Popover 气泡卡片",summary:"承载交互内容的浮层卡片，支持点击、悬停或代码控制，并管理焦点与关闭行为。",description:"Popover 用于承载按钮、说明与轻量表单等交互内容。点击触发时由统一的 Overlay 管理 Escape、点击外部与焦点归还；键盘激活会把焦点移入面板，确保内容可继续操作。manual 模式适合由外部状态驱动的复杂交互。",status:"stable",since:"0.4.0",keywords:["popover","气泡","浮层","卡片","交互"],sections:[{id:"basic",title:"基础用法",description:"trigger 插槽定义触发器，默认插槽是浮层内容。",demo:uB,code:pB,codeJs:mB},{id:"placement",title:"出现方向",description:"placement 是期望方向，视口空间不足时会自动翻转。",demo:wB,code:kB,codeJs:xB},{id:"hover",title:"悬停触发",description:'trigger="hover" 时移入打开、移出后延迟关闭，移入浮层会保持打开。',demo:fB,code:vB,codeJs:gB},{id:"manual",title:"受控与页脚",description:'trigger="manual" 不绑定自动事件，v-model 控制开关；footer 插槽放置操作按钮。',demo:yB,code:bB,codeJs:MB}],api:[{id:"popover-api",title:"MPopover",props:[{name:"modelValue",type:"boolean",defaultValue:"—",description:"可选受控状态；不传时组件自行管理开关。"},{name:"trigger",type:"'click' | 'hover' | 'manual'",defaultValue:"'click'",description:"打开方式；manual 禁用全部自动事件。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留面板并切换 display:none；unmount 销毁面板。"},{name:"placement",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'bottom'",description:"期望出现方向，空间不足时自动翻转。"},{name:"title",type:"string",defaultValue:"—",description:"面板标题；title 插槽优先。"},{name:"width",type:"number | string",defaultValue:"280",description:"面板宽度；数字按 px 处理。"},{name:"offset",type:"number",defaultValue:"8",description:"触发器与面板之间的间距（px）。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用浮层。"},{name:"closeOnOutside",type:"boolean",defaultValue:"true",description:"点击面板外部时关闭。"},{name:"showArrow",type:"boolean",defaultValue:"true",description:"显示指向触发器的小箭头。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"没有 title 时的无障碍名称。"}],events:[{name:"update:modelValue",type:"(value: boolean) => void",description:"请求切换开关；受控时由父级写回 modelValue 后才会真正打开或关闭。"},{name:"open",type:"() => void",description:"面板实际打开后触发；受控父级拒绝更新时不会触发。"},{name:"close",type:"() => void",description:"面板实际关闭后触发；受控父级拒绝更新时不会触发。"}],slots:[{name:"trigger",type:"—",description:"触发器内容。"},{name:"default",type:"—",description:"面板内容。"},{name:"title",type:"—",description:"自定义标题。"},{name:"footer",type:"—",description:"面板底部操作区。"}]}],notes:["点击触发时，面板打开后可通过 Tab 访问内部内容；键盘激活会把焦点直接移入面板。","Escape 关闭面板并把焦点还给触发器；点击外部关闭不会强制移动焦点。",'trigger="manual" 不监听点击或悬停，适合由选中项、路由或外部按钮驱动的场景。',"受控模式下 update:modelValue 只表达请求；open / close 反映父级接受后的真实可见状态。",'hide-mode="display" 会保留面板 DOM 与内部状态，适合高频开关；默认 unmount 更节省 DOM。',"悬停模式只是便捷交互，触屏或键盘用户仍建议使用 click。","面板通过 Teleport 渲染到 body，并随滚动、窗口尺寸变化重新定位；触发器离开视口时自动关闭。","箭头位置基于翻转后的方向，不做逐像素偏移；需要复杂定位时请评估专用定位库。"]},BB={class:"demo-stack"},$B=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",BB,[d(r(bt),{percent:36,label:"上传进度"}),d(r(bt),{percent:72,label:"同步进度"}),d(r(bt),{percent:100,label:"构建进度"})]))}}),VB=`<script setup lang="ts">
import { MProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MProgress :percent="36" label="上传进度" />
    <MProgress :percent="72" label="同步进度" />
    <MProgress :percent="100" label="构建进度" />
  </div>
</template>
`,TB=`<script setup>
import { MProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MProgress :percent="36" label="上传进度" />
    <MProgress :percent="72" label="同步进度" />
    <MProgress :percent="100" label="构建进度" />
  </div>
</template>
`,IB={class:"demo-stack"},SB=C({__name:"Colors",setup(e){const t={from:"#3b82f6",to:"#22c55e"};return(n,o)=>(g(),y("div",IB,[d(r(bt),{percent:64,"track-color":"#e6eefc",gradient:t},{content:f(()=>[...o[0]||(o[0]=[v("span",null,"64% · 3.2 MB/s",-1)])]),_:1}),d(r(bt),{percent:48,"show-info":!1,"content-align":"left","track-color":"#f2f0ff","bar-color":"#7c3aed","content-color":"#ffffff"},{content:f(()=>[...o[1]||(o[1]=[M("靠左：自定义阶段名称",-1)])]),_:1}),d(r(bt),{percent:76,"show-info":!1,"content-align":"right","track-color":"#fdf1e7","bar-color":"#f59e0b","content-color":"#7c2d12"},{content:f(()=>[...o[2]||(o[2]=[M("靠右：76 / 100",-1)])]),_:1})]))}}),zB=`<script setup lang="ts">
import { MProgress } from 'anemia-ui'

const gradient = { from: '#3b82f6', to: '#22c55e' }
<\/script>

<template>
  <div class="demo-stack">
    <MProgress :percent="64" :track-color="'#e6eefc'" :gradient="gradient">
      <template #content>
        <span>64% · 3.2 MB/s</span>
      </template>
    </MProgress>

    <MProgress
      :percent="48"
      :show-info="false"
      content-align="left"
      track-color="#f2f0ff"
      bar-color="#7c3aed"
      content-color="#ffffff"
    >
      <template #content>靠左：自定义阶段名称</template>
    </MProgress>

    <MProgress
      :percent="76"
      :show-info="false"
      content-align="right"
      track-color="#fdf1e7"
      bar-color="#f59e0b"
      content-color="#7c2d12"
    >
      <template #content>靠右：76 / 100</template>
    </MProgress>
  </div>
</template>
`,AB=`<script setup>
import { MProgress } from 'anemia-ui'
const gradient = { from: '#3b82f6', to: '#22c55e' }
<\/script>

<template>
  <div class="demo-stack">
    <MProgress :percent="64" :track-color="'#e6eefc'" :gradient="gradient">
      <template #content>
        <span>64% · 3.2 MB/s</span>
      </template>
    </MProgress>

    <MProgress
      :percent="48"
      :show-info="false"
      content-align="left"
      track-color="#f2f0ff"
      bar-color="#7c3aed"
      content-color="#ffffff"
    >
      <template #content>靠左：自定义阶段名称</template>
    </MProgress>

    <MProgress
      :percent="76"
      :show-info="false"
      content-align="right"
      track-color="#fdf1e7"
      bar-color="#f59e0b"
      content-color="#7c2d12"
    >
      <template #content>靠右：76 / 100</template>
    </MProgress>
  </div>
</template>
`,DB={class:"demo-stack"},EB={class:"demo-label"},PB=C({__name:"Status",setup(e){const t=[{status:"normal",percent:40,label:"进行中"},{status:"success",percent:100,label:"已完成"},{status:"warning",percent:65,label:"需要注意"},{status:"error",percent:28,label:"已中断"}];return(n,o)=>(g(),y("div",DB,[(g(),y(re,null,Ce(t,s=>v("div",{key:s.status,class:"demo-field"},[v("span",EB,R(s.label),1),d(r(bt),{percent:s.percent,status:s.status},null,8,["percent","status"])])),64))]))}}),RB=`<script setup lang="ts">
import { MProgress, type ProgressStatus } from 'anemia-ui'

const items: { status: ProgressStatus; percent: number; label: string }[] = [
  { status: 'normal', percent: 40, label: '进行中' },
  { status: 'success', percent: 100, label: '已完成' },
  { status: 'warning', percent: 65, label: '需要注意' },
  { status: 'error', percent: 28, label: '已中断' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div v-for="item in items" :key="item.status" class="demo-field">
      <span class="demo-label">{{ item.label }}</span>
      <MProgress :percent="item.percent" :status="item.status" />
    </div>
  </div>
</template>
`,OB=`<script setup>
import { MProgress } from 'anemia-ui'
const items = [
  { status: 'normal', percent: 40, label: '进行中' },
  { status: 'success', percent: 100, label: '已完成' },
  { status: 'warning', percent: 65, label: '需要注意' },
  { status: 'error', percent: 28, label: '已中断' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div v-for="item in items" :key="item.status" class="demo-field">
      <span class="demo-label">{{ item.label }}</span>
      <MProgress :percent="item.percent" :status="item.status" />
    </div>
  </div>
</template>
`,LB={class:"demo-stack"},FB={class:"demo-field"},NB={class:"demo-field"},JB={class:"demo-field"},GB={class:"demo-field"},UB=C({__name:"Sizes",setup(e){return(t,n)=>(g(),y("div",LB,[v("div",FB,[n[0]||(n[0]=v("span",{class:"demo-label"},"Small",-1)),d(r(bt),{size:"small",percent:30})]),v("div",NB,[n[1]||(n[1]=v("span",{class:"demo-label"},"Medium",-1)),d(r(bt),{size:"medium",percent:55})]),v("div",JB,[n[2]||(n[2]=v("span",{class:"demo-label"},"Large",-1)),d(r(bt),{size:"large",percent:80})]),v("div",GB,[n[3]||(n[3]=v("span",{class:"demo-label"},"隐藏右侧信息",-1)),d(r(bt),{size:"medium",percent:60,"show-info":!1})])]))}}),HB=`<script setup lang="ts">
import { MProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">Small</span>
      <MProgress size="small" :percent="30" />
    </div>

    <div class="demo-field">
      <span class="demo-label">Medium</span>
      <MProgress size="medium" :percent="55" />
    </div>

    <div class="demo-field">
      <span class="demo-label">Large</span>
      <MProgress size="large" :percent="80" />
    </div>

    <div class="demo-field">
      <span class="demo-label">隐藏右侧信息</span>
      <MProgress size="medium" :percent="60" :show-info="false" />
    </div>
  </div>
</template>
`,jB=`<script setup>
import { MProgress } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">Small</span>
      <MProgress size="small" :percent="30" />
    </div>

    <div class="demo-field">
      <span class="demo-label">Medium</span>
      <MProgress size="medium" :percent="55" />
    </div>

    <div class="demo-field">
      <span class="demo-label">Large</span>
      <MProgress size="large" :percent="80" />
    </div>

    <div class="demo-field">
      <span class="demo-label">隐藏右侧信息</span>
      <MProgress size="medium" :percent="60" :show-info="false" />
    </div>
  </div>
</template>
`,WB={class:"demo-stack"},qB={class:"demo-row"},KB={class:"demo-hint"},QB=C({__name:"Trail",setup(e){const t=A(78);function n(){t.value=Math.max(0,t.value-18)}function o(){t.value=Math.min(100,t.value+12)}return(s,a)=>(g(),y("div",WB,[v("div",qB,[d(r(I),{size:"small",type:"outline",onClick:n},{default:f(()=>[...a[0]||(a[0]=[M("减少 18%",-1)])]),_:1}),d(r(I),{size:"small",onClick:o},{default:f(()=>[...a[1]||(a[1]=[M("增加 12%",-1)])]),_:1})]),d(r(bt),{percent:t.value,trail:"","trail-delay":700,size:"large",gradient:{from:"#6366f1",to:"#14b8a6"}},null,8,["percent"]),v("p",KB," 当前 "+R(t.value)+"%。减少进度时残留的拖影会停留在原位置，等待 700ms 后对齐；连续减少会重新计时（防抖），进度增加时拖影立即跟上。 ",1)]))}}),YB=`<script setup lang="ts">
import { ref } from 'vue'

import { MButton, MProgress } from 'anemia-ui'

const percent = ref(78)

function decrease(): void {
  percent.value = Math.max(0, percent.value - 18)
}

function increase(): void {
  percent.value = Math.min(100, percent.value + 12)
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" type="outline" @click="decrease">减少 18%</MButton>
      <MButton size="small" @click="increase">增加 12%</MButton>
    </div>

    <MProgress
      :percent="percent"
      trail
      :trail-delay="700"
      size="large"
      :gradient="{ from: '#6366f1', to: '#14b8a6' }"
    />

    <p class="demo-hint">
      当前 {{ percent }}%。减少进度时残留的拖影会停留在原位置，等待 700ms
      后对齐；连续减少会重新计时（防抖），进度增加时拖影立即跟上。
    </p>
  </div>
</template>
`,XB=`<script setup>
import { ref } from 'vue'
import { MButton, MProgress } from 'anemia-ui'
const percent = ref(78)
function decrease() {
  percent.value = Math.max(0, percent.value - 18)
}
function increase() {
  percent.value = Math.min(100, percent.value + 12)
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" type="outline" @click="decrease">减少 18%</MButton>
      <MButton size="small" @click="increase">增加 12%</MButton>
    </div>

    <MProgress
      :percent="percent"
      trail
      :trail-delay="700"
      size="large"
      :gradient="{ from: '#6366f1', to: '#14b8a6' }"
    />

    <p class="demo-hint">
      当前 {{ percent }}%。减少进度时残留的拖影会停留在原位置，等待 700ms
      后对齐；连续减少会重新计时（防抖），进度增加时拖影立即跟上。
    </p>
  </div>
</template>
`,ZB={name:"progress",category:"feedback",title:"Progress 进度条",summary:"用线性进度条展示任务完成百分比，支持状态、尺寸、自定义颜色、内部插槽与拖影。",description:"进度条用于表达一个正在进行的任务完成了多少。percent 超出 0–100 会被夹取，视觉宽度与 aria-valuenow 始终一致；status 只影响颜色，不会自动改变语义，因此警告与错误仍需要配合文字说明。轨道、进度条与拖影颜色都可以自定义，content 插槽可以在轨道内部展示百分比或详细进度。",status:"stable",since:"0.6.0",keywords:["progress","进度条","进度","百分比","加载","反馈"],sections:[{id:"basic",title:"基础用法",description:"percent 为必填的 0–100 数值；label 提供无障碍名称，默认显示在右侧的百分比。",demo:$B,code:VB,codeJs:TB},{id:"status",title:"状态",description:"normal / success / warning / error 只改变进度条颜色；进行中、已完成、需注意与已中断仍需要文字说明。",demo:PB,code:RB,codeJs:OB},{id:"sizes",title:"尺寸与信息",description:"small / medium / large 对应 4 / 6 / 8px 的轨道高度；showInfo 为 false 时隐藏右侧文案。",demo:UB,code:HB,codeJs:jB},{id:"colors",title:"颜色与内部插槽",description:"trackColor / barColor 接受任意 CSS 颜色，gradient 提供两段渐变；content 插槽渲染在轨道内部，由 contentAlign 控制靠左、居中或靠右。",demo:SB,code:zB,codeJs:AB},{id:"trail",title:"拖影",description:"trail 开启残影：进度减少时残留进度条停留在旧值，等待 trailDelay 毫秒后再对齐；连续减少会重新计时。",demo:QB,code:YB,codeJs:XB}],api:[{id:"progress-api",title:"MProgress",props:[{name:"percent",type:"number",defaultValue:"—",description:"完成百分比，必填；超出 0–100 会被夹取。"},{name:"status",type:"'normal' | 'success' | 'warning' | 'error'",defaultValue:"'normal'",description:"进度条颜色状态。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"轨道高度，对应 4 / 6 / 8px。"},{name:"showInfo",type:"boolean",defaultValue:"true",description:"是否显示右侧文案；无障碍值仍然保留。"},{name:"label",type:"string",defaultValue:"'进度'",description:"进度条的 aria-label。"},{name:"format",type:"(percent: number) => string",defaultValue:"—",description:"自定义右侧文案，默认 `${percent}%`；参数为夹取后的值。"},{name:"trackColor",type:"string",defaultValue:"—",description:"轨道底色，接受任意 CSS 颜色。"},{name:"barColor",type:"string",defaultValue:"—",description:"进度条颜色，接受任意 CSS 颜色或渐变（如 linear-gradient(...)）。"},{name:"gradient",type:"{ from: string; to: string }",defaultValue:"—",description:"两段线性渐变，优先于 barColor；方向从左到右。"},{name:"trail",type:"boolean",defaultValue:"false",description:"开启进度减少时的残留进度条（拖影）。"},{name:"trailDelay",type:"number",defaultValue:"500",description:"拖影对齐前的等待时间（ms），连续减少会防抖并重新计时。"},{name:"trailColor",type:"string",defaultValue:"—",description:"拖影颜色；未设置时使用进度条颜色的弱化版本。"},{name:"contentAlign",type:"'left' | 'center' | 'right'",defaultValue:"'center'",description:"content 插槽在轨道内部的水平对齐方式。"},{name:"contentColor",type:"string",defaultValue:"—",description:"content 插槽的文字颜色。"}],events:[],slots:[{name:"info",type:"{ percent: number }",description:"自定义右侧文案，优先于 format；percent 为夹取后的值。它只改变可见文本，aria-valuetext 仍由 percent / format 决定。"},{name:"content",type:"{ percent: number }",description:"渲染在轨道内部的自定义内容，由 contentAlign 控制对齐；percent 为夹取后的值。使用该插槽时轨道会自动增高，可通过 --m-progress-content-height 覆盖。"}]}],notes:["percent 超出 0–100 会被夹取，视觉宽度与 aria-valuenow 始终使用夹取后的值；组件不会触发任何事件。",'根节点带有 role="progressbar"、aria-valuemin="0"、aria-valuemax="100"、aria-valuenow、aria-valuetext 与 aria-label。',"label 默认为「进度」；页面同时出现多个进度条时，请传入「上传进度」「构建进度」等可区分的名称。","status 只改变颜色，不改变语义；warning / error 仍应配合说明文字，不能只依赖颜色传达状态。","showInfo 为 false 只隐藏右侧文案，aria-valuetext 仍然提供可读的值；需要不同单位时使用 format，或同时用 #info 插槽替换可见文本。","#info 插槽只改变可见文案，aria-valuetext 仍由 percent / format 生成；读屏文案需要与可见文案不同时，请同步设置 format 或 label。","轨道高度为 4 / 6 / 8px；宽度过渡遵循 prefers-reduced-motion: reduce，开启减少动效时会取消过渡。","barColor 接受任意 CSS 颜色或渐变；gradient 是两段渐变的便捷写法，优先于 barColor。","trail 是纯视觉反馈：进度减少时残留进度条会等待 trailDelay 毫秒后对齐；连续减少会重新计时（防抖），进度增加时拖影立即跟上。","#content 插槽渲染在轨道内部，contentAlign 控制靠左 / 居中 / 靠右；使用插槽后轨道会自动增高，可用 --m-progress-content-height 覆盖。","#content 与 #info 都只改变可见内容，aria-valuetext 仍由 percent / format 生成。","#info 与 #content 是两处独立插槽：info 在轨道右侧，content 在轨道内部。","MProgress 只提供线性进度；圆形进度使用 MCircularProgress。"]},e$={class:"demo-stack"},t$={class:"demo-hint"},n$=C({__name:"Basic",setup(e){const t=A("standard");return(n,o)=>(g(),y("div",e$,[d(r(Qo),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),"aria-label":"套餐选择"},{default:f(()=>[d(r(pn),{value:"standard",label:"Standard · 基础功能"}),d(r(pn),{value:"pro",label:"Pro · 团队协作"}),d(r(pn),{value:"team",label:"Team · 完整权限"})]),_:1},8,["modelValue"]),v("p",t$,"当前选择："+R(t.value),1)]))}}),o$=`<script setup lang="ts">
import { MRadio, MRadioGroup, type RadioValue } from 'anemia-ui'
import { ref } from 'vue'

const plan = ref<RadioValue>('standard')
<\/script>

<template>
  <div class="demo-stack">
    <MRadioGroup v-model="plan" aria-label="套餐选择">
      <MRadio value="standard" label="Standard · 基础功能" />
      <MRadio value="pro" label="Pro · 团队协作" />
      <MRadio value="team" label="Team · 完整权限" />
    </MRadioGroup>
    <p class="demo-hint">当前选择：{{ plan }}</p>
  </div>
</template>
`,s$=`<script setup>
import { MRadio, MRadioGroup } from 'anemia-ui'
import { ref } from 'vue'
const plan = ref('standard')
<\/script>

<template>
  <div class="demo-stack">
    <MRadioGroup v-model="plan" aria-label="套餐选择">
      <MRadio value="standard" label="Standard · 基础功能" />
      <MRadio value="pro" label="Pro · 团队协作" />
      <MRadio value="team" label="Team · 完整权限" />
    </MRadioGroup>
    <p class="demo-hint">当前选择：{{ plan }}</p>
  </div>
</template>
`,a$={class:"demo-stack"},i$={class:"demo-hint"},l$=C({__name:"Options",setup(e){const t=A("weekly"),n=[{label:"每天",value:"daily"},{label:"每周",value:"weekly"},{label:"每月",value:"monthly"}];return(o,s)=>(g(),y("div",a$,[d(r(Qo),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),options:n,direction:"horizontal","aria-label":"更新频率"},null,8,["modelValue"]),v("p",i$,"选择结果："+R(t.value),1)]))}}),r$=`<script setup lang="ts">
import { MRadioGroup, type RadioOption, type RadioValue } from 'anemia-ui'
import { ref } from 'vue'

const frequency = ref<RadioValue>('weekly')
const options: RadioOption[] = [
  { label: '每天', value: 'daily' },
  { label: '每周', value: 'weekly' },
  { label: '每月', value: 'monthly' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MRadioGroup
      v-model="frequency"
      :options="options"
      direction="horizontal"
      aria-label="更新频率"
    />
    <p class="demo-hint">选择结果：{{ frequency }}</p>
  </div>
</template>
`,d$=`<script setup>
import { MRadioGroup } from 'anemia-ui'
import { ref } from 'vue'
const frequency = ref('weekly')
const options = [
  { label: '每天', value: 'daily' },
  { label: '每周', value: 'weekly' },
  { label: '每月', value: 'monthly' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MRadioGroup
      v-model="frequency"
      :options="options"
      direction="horizontal"
      aria-label="更新频率"
    />
    <p class="demo-hint">选择结果：{{ frequency }}</p>
  </div>
</template>
`,c$={class:"demo-stack"},u$={class:"demo-field"},p$={class:"demo-field"},m$=C({__name:"States",setup(e){const t=A("medium"),n=A("design");return(o,s)=>(g(),y("div",c$,[v("div",u$,[s[2]||(s[2]=v("span",{class:"demo-label"},"尺寸：small",-1)),d(r(Qo),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),size:"small",direction:"horizontal","aria-label":"组件尺寸"},{default:f(()=>[d(r(pn),{value:"small",label:"Small"}),d(r(pn),{value:"medium",label:"Medium"}),d(r(pn),{value:"large",label:"Large"})]),_:1},8,["modelValue"])]),v("div",p$,[s[3]||(s[3]=v("span",{class:"demo-label"},"禁用整组",-1)),d(r(Qo),{modelValue:n.value,"onUpdate:modelValue":s[1]||(s[1]=a=>n.value=a),disabled:"",direction:"horizontal","aria-label":"禁用示例"},{default:f(()=>[d(r(pn),{value:"design",label:"设计"}),d(r(pn),{value:"code",label:"开发"})]),_:1},8,["modelValue"])])]))}}),f$=`<script setup lang="ts">
import { MRadio, MRadioGroup, type RadioValue } from 'anemia-ui'
import { ref } from 'vue'

const size = ref<RadioValue>('medium')
const locked = ref<RadioValue>('design')
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">尺寸：small</span>
      <MRadioGroup v-model="size" size="small" direction="horizontal" aria-label="组件尺寸">
        <MRadio value="small" label="Small" />
        <MRadio value="medium" label="Medium" />
        <MRadio value="large" label="Large" />
      </MRadioGroup>
    </div>

    <div class="demo-field">
      <span class="demo-label">禁用整组</span>
      <MRadioGroup v-model="locked" disabled direction="horizontal" aria-label="禁用示例">
        <MRadio value="design" label="设计" />
        <MRadio value="code" label="开发" />
      </MRadioGroup>
    </div>
  </div>
</template>
`,v$=`<script setup>
import { MRadio, MRadioGroup } from 'anemia-ui'
import { ref } from 'vue'
const size = ref('medium')
const locked = ref('design')
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">尺寸：small</span>
      <MRadioGroup v-model="size" size="small" direction="horizontal" aria-label="组件尺寸">
        <MRadio value="small" label="Small" />
        <MRadio value="medium" label="Medium" />
        <MRadio value="large" label="Large" />
      </MRadioGroup>
    </div>

    <div class="demo-field">
      <span class="demo-label">禁用整组</span>
      <MRadioGroup v-model="locked" disabled direction="horizontal" aria-label="禁用示例">
        <MRadio value="design" label="设计" />
        <MRadio value="code" label="开发" />
      </MRadioGroup>
    </div>
  </div>
</template>
`,g$={name:"radio",category:"basic",title:"Radio 单选框",summary:"原生语义的单选按钮与单选组，共享名称、键盘方向键、尺寸与禁用状态。",description:'单选框用于在一组互斥选项中选择一个值。MRadio 保留原生 input[type="radio"] 的语义与键盘行为，MRadioGroup 负责提供共享 name、组级禁用与尺寸，并维护单一选中值。',status:"stable",since:"0.2.0",keywords:["radio","单选框","单选","group","选项"],sections:[{id:"basic",title:"基础用法",description:"在 MRadioGroup 中放置带 value 的 MRadio，通过 v-model 绑定选中值。",demo:n$,code:o$,codeJs:s$},{id:"options",title:"options 快速渲染",description:"选项较多时可传入 options，direction 控制纵向或横向排列。",demo:l$,code:r$,codeJs:d$},{id:"states",title:"尺寸与禁用",description:"size 会向下传递给组内选项；disabled 会同时禁用键盘与指针交互，并保留可读的视觉状态。",demo:m$,code:f$,codeJs:v$}],api:[{id:"radio-api",title:"MRadio",props:[{name:"modelValue",type:"string | number | null",defaultValue:"null",description:"独立使用时的选中值；在 MRadioGroup 内会被忽略。"},{name:"value",type:"string | number",defaultValue:"—",description:"当前选项的值；在组内必填。"},{name:"label",type:"string",defaultValue:"—",description:"可见标签文本；默认插槽优先。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用状态；组内会继承组的 disabled。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"单选框尺寸；组内使用组的尺寸。"},{name:"name",type:"string",defaultValue:"—",description:"原生 name；组内由组统一提供。"},{name:"id",type:"string",defaultValue:"—",description:"原生 input id，缺省时自动生成。"}],events:[{name:"update:modelValue",type:"(value: RadioValue) => void",description:"独立使用时的选中值变化；组内由组统一更新。"},{name:"change",type:"(value: RadioValue, nativeEvent: Event) => void",description:"选中该选项时触发。"}],slots:[{name:"default",type:"—",description:"自定义标签内容。"}]},{id:"radio-group-api",title:"MRadioGroup",props:[{name:"modelValue",type:"string | number | null",defaultValue:"null",description:"当前选中的值。"},{name:"options",type:"RadioOption[]",defaultValue:"[]",description:"便捷渲染选项，每项包含 label / value / disabled。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用整个组，并向下传递。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"组内单选框尺寸。"},{name:"name",type:"string",defaultValue:"自动生成",description:"组内原生 radio 的共享 name，用于浏览器方向键切换。"},{name:"direction",type:"'vertical' | 'horizontal'",defaultValue:"'vertical'",description:"排列方向。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"组的无障碍名称。"}],events:[{name:"update:modelValue",type:"(value: RadioValue) => void",description:"选中项变化时触发，用于 v-model。"},{name:"change",type:"(value: RadioValue) => void",description:"选中项变化时触发。"}],slots:[{name:"default",type:"—",description:"自定义组内单选框。"}]}],notes:["组内必须为每个 MRadio 提供唯一的 value，否则无法与组的选中值比较。","组内不要给子单选框绑定 v-model；选中状态由组的 modelValue 派生。","组内所有原生 radio 共享同一个 name，因此浏览器会提供方向键切换与唯一选中语义。",'组容器使用 role="radiogroup"，请通过 ariaLabel 提供分组名称。','独立使用时同时绑定 modelValue 与 value，例如 <MRadio v-model="picked" value="a" />。']},h$={class:"demo-stack"},y$={class:"demo-hint"},b$=C({__name:"Basic",setup(e){const t=A("day"),n=[{label:"日",value:"day"},{label:"周",value:"week"},{label:"月",value:"month"}];return(o,s)=>(g(),y("div",h$,[d(r(Xn),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),options:n,"aria-label":"统计周期"},null,8,["modelValue"]),v("p",y$,"当前视图："+R(t.value)+"。方向键可切换，Home / End 跳到首尾。",1)]))}}),M$=`<script setup lang="ts">
import { MSegmentedControl, type SegmentedControlValue } from 'anemia-ui'
import { ref } from 'vue'

const view = ref<SegmentedControlValue>('day')
const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSegmentedControl v-model="view" :options="options" aria-label="统计周期" />
    <p class="demo-hint">当前视图：{{ view }}。方向键可切换，Home / End 跳到首尾。</p>
  </div>
</template>
`,_$=`<script setup>
import { MSegmentedControl } from 'anemia-ui'
import { ref } from 'vue'
const view = ref('day')
const options = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSegmentedControl v-model="view" :options="options" aria-label="统计周期" />
    <p class="demo-hint">当前视图：{{ view }}。方向键可切换，Home / End 跳到首尾。</p>
  </div>
</template>
`,w$={class:"demo-stack"},k$=C({__name:"Disabled",setup(e){const t=A("edit"),n=A("view"),o=[{label:"编辑",value:"edit"},{label:"预览",value:"preview"},{label:"导出",value:"export",disabled:!0}];return(s,a)=>(g(),y("div",w$,[d(r(Xn),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),options:o,"aria-label":"编辑模式"},null,8,["modelValue"]),a[2]||(a[2]=v("p",{class:"demo-hint"},"「导出」被禁用，键盘导航会自动跳过它。",-1)),d(r(Xn),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),options:o.slice(0,2),disabled:"","aria-label":"只读模式"},null,8,["modelValue","options"]),a[3]||(a[3]=v("p",{class:"demo-hint"},"整组禁用后所有选项都不可操作。",-1))]))}}),x$=`<script setup lang="ts">
import { MSegmentedControl } from 'anemia-ui'
import { ref } from 'vue'

const mode = ref('edit')
const locked = ref('view')
const options = [
  { label: '编辑', value: 'edit' },
  { label: '预览', value: 'preview' },
  { label: '导出', value: 'export', disabled: true },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSegmentedControl v-model="mode" :options="options" aria-label="编辑模式" />
    <p class="demo-hint">「导出」被禁用，键盘导航会自动跳过它。</p>

    <MSegmentedControl
      v-model="locked"
      :options="options.slice(0, 2)"
      disabled
      aria-label="只读模式"
    />
    <p class="demo-hint">整组禁用后所有选项都不可操作。</p>
  </div>
</template>
`,C$=`<script setup>
import { MSegmentedControl } from 'anemia-ui'
import { ref } from 'vue'
const mode = ref('edit')
const locked = ref('view')
const options = [
  { label: '编辑', value: 'edit' },
  { label: '预览', value: 'preview' },
  { label: '导出', value: 'export', disabled: true },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSegmentedControl v-model="mode" :options="options" aria-label="编辑模式" />
    <p class="demo-hint">「导出」被禁用，键盘导航会自动跳过它。</p>

    <MSegmentedControl
      v-model="locked"
      :options="options.slice(0, 2)"
      disabled
      aria-label="只读模式"
    />
    <p class="demo-hint">整组禁用后所有选项都不可操作。</p>
  </div>
</template>
`,B$={class:"demo-stack"},$$={class:"demo-field"},V$={class:"demo-field"},T$={class:"demo-field"},I$=C({__name:"Sizes",setup(e){const t=A("list"),n=A("list"),o=A("list"),s=[{label:"列表",value:"list"},{label:"卡片",value:"grid"}];return(a,i)=>(g(),y("div",B$,[v("div",$$,[i[3]||(i[3]=v("span",{class:"demo-label"},"small",-1)),d(r(Xn),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),options:s,size:"small","aria-label":"小尺寸视图"},null,8,["modelValue"])]),v("div",V$,[i[4]||(i[4]=v("span",{class:"demo-label"},"medium",-1)),d(r(Xn),{modelValue:n.value,"onUpdate:modelValue":i[1]||(i[1]=l=>n.value=l),options:s,"aria-label":"中尺寸视图"},null,8,["modelValue"])]),v("div",T$,[i[5]||(i[5]=v("span",{class:"demo-label"},"large",-1)),d(r(Xn),{modelValue:o.value,"onUpdate:modelValue":i[2]||(i[2]=l=>o.value=l),options:s,size:"large","aria-label":"大尺寸视图"},null,8,["modelValue"])])]))}}),S$=`<script setup lang="ts">
import { MSegmentedControl } from 'anemia-ui'
import { ref } from 'vue'

const small = ref('list')
const medium = ref('list')
const large = ref('list')
const options = [
  { label: '列表', value: 'list' },
  { label: '卡片', value: 'grid' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MSegmentedControl v-model="small" :options="options" size="small" aria-label="小尺寸视图" />
    </div>
    <div class="demo-field">
      <span class="demo-label">medium</span>
      <MSegmentedControl v-model="medium" :options="options" aria-label="中尺寸视图" />
    </div>
    <div class="demo-field">
      <span class="demo-label">large</span>
      <MSegmentedControl v-model="large" :options="options" size="large" aria-label="大尺寸视图" />
    </div>
  </div>
</template>
`,z$=`<script setup>
import { MSegmentedControl } from 'anemia-ui'
import { ref } from 'vue'
const small = ref('list')
const medium = ref('list')
const large = ref('list')
const options = [
  { label: '列表', value: 'list' },
  { label: '卡片', value: 'grid' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MSegmentedControl v-model="small" :options="options" size="small" aria-label="小尺寸视图" />
    </div>
    <div class="demo-field">
      <span class="demo-label">medium</span>
      <MSegmentedControl v-model="medium" :options="options" aria-label="中尺寸视图" />
    </div>
    <div class="demo-field">
      <span class="demo-label">large</span>
      <MSegmentedControl v-model="large" :options="options" size="large" aria-label="大尺寸视图" />
    </div>
  </div>
</template>
`,A$={name:"segmented-control",category:"basic",title:"SegmentedControl 分段控制器",summary:"在少量互斥选项之间切换，使用 radiogroup 语义并提供方向键导航。",description:'分段控制器适合 2–5 个短标签之间的单选切换。它使用 role="radiogroup" / role="radio" 语义，选中项可通过方向键、Home 与 End 切换；与 Tabs 不同，它表达的是选择一个值，而不是切换内容面板。',status:"stable",since:"0.4.0",keywords:["segmented","分段","切换","单选","radiogroup"],sections:[{id:"basic",title:"基础用法",description:"options 描述选项，v-model 绑定当前值。",demo:b$,code:M$,codeJs:_$},{id:"sizes",title:"尺寸",description:"尺寸只改变高度、字号与内边距，不改变键盘与选中行为。",demo:I$,code:S$,codeJs:z$},{id:"disabled",title:"禁用选项",description:"单个选项或整组都可以禁用，键盘导航会跳过禁用选项。",demo:k$,code:x$,codeJs:C$}],api:[{id:"segmented-control-api",title:"MSegmentedControl",props:[{name:"modelValue",type:"string | number | null",defaultValue:"null",description:"当前选中的值；为 null 时没有选中项。"},{name:"options",type:"SegmentedControlOption[]",defaultValue:"[]",description:"选项列表，每项包含 label / value / disabled / icon。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"控件尺寸。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用整组控件。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"radiogroup 的无障碍名称。"},{name:"name",type:"string",defaultValue:"—",description:"传递给原生按钮的 name。"}],events:[{name:"update:modelValue",type:"(value: SegmentedControlValue) => void",description:"点击或键盘切换时触发，用于 v-model。"},{name:"change",type:"(value: SegmentedControlValue, option: SegmentedControlOption) => void",description:"选中项变化时触发。"}]}],notes:["适合 2–5 个短标签；选项更多或文案更长时使用 Select 或 Tabs。","如果 modelValue 不在 options 中，控件不会自行改写父级状态；请保证值合法。","方向键采用自动激活：移动焦点即改变选中值，与原生单选组一致。","整组禁用时所有选项都不可聚焦；单个禁用选项会被键盘导航跳过。","分段控制器只表达“选择一个值”，不负责切换面板内容。"]},D$={class:"demo-stack"},E$={class:"demo-hint"},P$=C({__name:"Basic",setup(e){const t=A(null),n=[{label:"北京",value:"beijing"},{label:"上海",value:"shanghai"},{label:"广州",value:"guangzhou"},{label:"深圳",value:"shenzhen"}];return(o,s)=>(g(),y("div",D$,[d(r(Yt),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),options:n,"aria-label":"城市",placeholder:"请选择城市"},null,8,["modelValue"]),v("p",E$,"当前城市："+R(t.value??"未选择")+"。点击或按 Enter / 方向键打开。",1)]))}}),R$=`<script setup lang="ts">
import { MSelect, type SelectValue } from 'anemia-ui'
import { ref } from 'vue'

const city = ref<SelectValue | null>(null)
const options = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '深圳', value: 'shenzhen' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSelect v-model="city" :options="options" aria-label="城市" placeholder="请选择城市" />
    <p class="demo-hint">当前城市：{{ city ?? '未选择' }}。点击或按 Enter / 方向键打开。</p>
  </div>
</template>
`,O$=`<script setup>
import { MSelect } from 'anemia-ui'
import { ref } from 'vue'
const city = ref(null)
const options = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '深圳', value: 'shenzhen' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSelect v-model="city" :options="options" aria-label="城市" placeholder="请选择城市" />
    <p class="demo-hint">当前城市：{{ city ?? '未选择' }}。点击或按 Enter / 方向键打开。</p>
  </div>
</template>
`,L$={class:"demo-stack"},F$={class:"demo-field"},N$={class:"demo-field"},J$={class:"demo-field"},G$=C({__name:"Sizes",setup(e){const t=A("beijing"),n=A("beijing"),o=A("beijing"),s=[{label:"北京",value:"beijing"},{label:"上海",value:"shanghai"}];return(a,i)=>(g(),y("div",L$,[v("div",F$,[i[3]||(i[3]=v("span",{class:"demo-label"},"small",-1)),d(r(Yt),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),options:s,size:"small","aria-label":"小尺寸城市"},null,8,["modelValue"])]),v("div",N$,[i[4]||(i[4]=v("span",{class:"demo-label"},"medium",-1)),d(r(Yt),{modelValue:n.value,"onUpdate:modelValue":i[1]||(i[1]=l=>n.value=l),options:s,"aria-label":"中尺寸城市"},null,8,["modelValue"])]),v("div",J$,[i[5]||(i[5]=v("span",{class:"demo-label"},"large",-1)),d(r(Yt),{modelValue:o.value,"onUpdate:modelValue":i[2]||(i[2]=l=>o.value=l),options:s,size:"large","aria-label":"大尺寸城市"},null,8,["modelValue"])])]))}}),U$=`<script setup lang="ts">
import { MSelect } from 'anemia-ui'
import { ref } from 'vue'

const small = ref('beijing')
const medium = ref('beijing')
const large = ref('beijing')
const options = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MSelect v-model="small" :options="options" size="small" aria-label="小尺寸城市" />
    </div>
    <div class="demo-field">
      <span class="demo-label">medium</span>
      <MSelect v-model="medium" :options="options" aria-label="中尺寸城市" />
    </div>
    <div class="demo-field">
      <span class="demo-label">large</span>
      <MSelect v-model="large" :options="options" size="large" aria-label="大尺寸城市" />
    </div>
  </div>
</template>
`,H$=`<script setup>
import { MSelect } from 'anemia-ui'
import { ref } from 'vue'
const small = ref('beijing')
const medium = ref('beijing')
const large = ref('beijing')
const options = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MSelect v-model="small" :options="options" size="small" aria-label="小尺寸城市" />
    </div>
    <div class="demo-field">
      <span class="demo-label">medium</span>
      <MSelect v-model="medium" :options="options" aria-label="中尺寸城市" />
    </div>
    <div class="demo-field">
      <span class="demo-label">large</span>
      <MSelect v-model="large" :options="options" size="large" aria-label="大尺寸城市" />
    </div>
  </div>
</template>
`,j$={class:"demo-stack"},W$=C({__name:"States",setup(e){const t=A("shanghai"),n=A(null),o=A("beijing"),s=[{label:"北京",value:"beijing"},{label:"上海",value:"shanghai"},{label:"广州",value:"guangzhou",disabled:!0}];return(a,i)=>(g(),y("div",j$,[d(r(Yt),{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=l=>t.value=l),options:s,clearable:"","aria-label":"可清空城市"},null,8,["modelValue"]),i[4]||(i[4]=v("p",{class:"demo-hint"},"clearable 会在有值时提供清空按钮。",-1)),d(r(Yt),{modelValue:o.value,"onUpdate:modelValue":i[1]||(i[1]=l=>o.value=l),options:s,disabled:"","aria-label":"禁用城市"},null,8,["modelValue"]),d(r(Yt),{modelValue:t.value,"onUpdate:modelValue":i[2]||(i[2]=l=>t.value=l),options:s,error:"","error-message":"城市服务暂不可用","aria-label":"错误城市"},null,8,["modelValue"]),d(r(Yt),{modelValue:n.value,"onUpdate:modelValue":i[3]||(i[3]=l=>n.value=l),options:[],"empty-text":"没有可用城市","aria-label":"空城市"},null,8,["modelValue"])]))}}),q$=`<script setup lang="ts">
import { MSelect } from 'anemia-ui'
import { ref } from 'vue'

const city = ref('shanghai')
const empty = ref<string | null>(null)
const disabled = ref('beijing')
const options = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou', disabled: true },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSelect v-model="city" :options="options" clearable aria-label="可清空城市" />
    <p class="demo-hint">clearable 会在有值时提供清空按钮。</p>

    <MSelect v-model="disabled" :options="options" disabled aria-label="禁用城市" />

    <MSelect
      v-model="city"
      :options="options"
      error
      error-message="城市服务暂不可用"
      aria-label="错误城市"
    />

    <MSelect v-model="empty" :options="[]" empty-text="没有可用城市" aria-label="空城市" />
  </div>
</template>
`,K$=`<script setup>
import { MSelect } from 'anemia-ui'
import { ref } from 'vue'
const city = ref('shanghai')
const empty = ref(null)
const disabled = ref('beijing')
const options = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou', disabled: true },
]
<\/script>

<template>
  <div class="demo-stack">
    <MSelect v-model="city" :options="options" clearable aria-label="可清空城市" />
    <p class="demo-hint">clearable 会在有值时提供清空按钮。</p>

    <MSelect v-model="disabled" :options="options" disabled aria-label="禁用城市" />

    <MSelect
      v-model="city"
      :options="options"
      error
      error-message="城市服务暂不可用"
      aria-label="错误城市"
    />

    <MSelect v-model="empty" :options="[]" empty-text="没有可用城市" aria-label="空城市" />
  </div>
</template>
`,Q$={name:"select",category:"basic",title:"Select 选择器",summary:"从一组选项中选择单个值，提供 combobox / listbox 语义与完整键盘操作。",description:"MSelect 是基础单选选择器：触发器持有焦点，选项通过 aria-activedescendant 标记当前项。浮层复用统一定位与 Overlay 基础设施，支持点击外部、Escape 关闭，并在空间不足时自动翻转。",status:"stable",since:"0.4.0",keywords:["select","选择","下拉","combobox","listbox"],sections:[{id:"basic",title:"基础用法",description:"options 描述选项，v-model 绑定选中值，未选择时显示 placeholder。",demo:P$,code:R$,codeJs:O$},{id:"sizes",title:"尺寸",description:"尺寸影响触发器高度与选项行高，不影响浮层定位逻辑。",demo:G$,code:U$,codeJs:H$},{id:"states",title:"清空、禁用与错误",description:"clearable 提供清空按钮；disabled、error 与空列表都有明确状态。",demo:W$,code:q$,codeJs:K$}],api:[{id:"select-api",title:"MSelect",props:[{name:"modelValue",type:"string | number | null",defaultValue:"null",description:"当前选中的值；null 表示未选择。"},{name:"options",type:"SelectOption[]",defaultValue:"[]",description:"选项列表，每项包含 label / value / disabled。"},{name:"placeholder",type:"string",defaultValue:"'请选择'",description:"未选择时的提示文本。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"触发器与选项尺寸。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用选择器。"},{name:"clearable",type:"boolean",defaultValue:"false",description:"有值时显示清空按钮。"},{name:"error",type:"boolean",defaultValue:"false",description:"错误边框；通常与 errorMessage 一起使用。"},{name:"errorMessage",type:"string",defaultValue:"—",description:"错误描述，同时作为 aria-describedby 的目标。"},{name:"emptyText",type:"string",defaultValue:"'暂无选项'",description:"options 为空时的占位文本。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留 listbox 并切换 display:none；unmount 销毁列表。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"combobox 与 listbox 的无障碍名称。"},{name:"id",type:"string",defaultValue:"—",description:"触发器的 id。"},{name:"name",type:"string",defaultValue:"—",description:"表单字段名。"}],events:[{name:"update:modelValue",type:"(value: SelectValue | null) => void",description:"选择或清空时触发，用于 v-model。"},{name:"change",type:"(value: SelectValue | null, option: SelectOption | null) => void",description:"选中值变化时触发；清空时 option 为 null。"},{name:"clear",type:"() => void",description:"点击清空按钮时触发。"},{name:"visible-change",type:"(open: boolean) => void",description:"浮层打开或关闭时触发。"}]}],notes:["当前只支持基础单选；搜索、分组、多选与虚拟滚动不在本阶段范围内。","触发器持有焦点，选项不可单独聚焦；方向键、Home / End、Enter / Space 与 Escape 均可用。","浮层通过 Teleport 渲染到 body，并与触发器等宽；滚动时重新定位，触发器离开视口时自动关闭。",'hide-mode="display" 会保留 listbox DOM；默认 unmount 更节省 DOM，两者键盘与 aria 行为一致。',"在 MFormItem 内会自动继承错误状态与 aria-describedby，显式传入的 props 优先。","选项值必须唯一；禁用选项会被鼠标与键盘跳过。"]},Y$={class:"demo-stack",style:{"max-width":"460px"}},X$=C({__name:"Basic",setup(e){const t=A(!0);function n(){t.value=!t.value}return(o,s)=>(g(),y("div",Y$,[d(r(I),{size:"small",type:"outline",onClick:n},{default:f(()=>[M(R(t.value?"加载完成":"重新加载"),1)]),_:1}),d(r(uo),{loading:t.value,rows:4},{default:f(()=>[d(r(gt),null,{header:f(()=>[...s[0]||(s[0]=[v("p",{class:"loaded-title"},"季度报告",-1)])]),default:f(()=>[s[1]||(s[1]=v("p",{class:"loaded-copy"},"所有数据已同步完成，可以开始查看与分析。",-1))]),_:1})]),_:1},8,["loading"])]))}}),Z$=de(X$,[["__scopeId","data-v-32c3f9b3"]]),eV=`<script setup lang="ts">
import { MButton, MCard, MSkeleton } from 'anemia-ui'
import { ref } from 'vue'

const loading = ref(true)

function toggle(): void {
  loading.value = !loading.value
}
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MButton size="small" type="outline" @click="toggle">
      {{ loading ? '加载完成' : '重新加载' }}
    </MButton>

    <MSkeleton :loading="loading" :rows="4">
      <MCard>
        <template #header>
          <p class="loaded-title">季度报告</p>
        </template>
        <p class="loaded-copy">所有数据已同步完成，可以开始查看与分析。</p>
      </MCard>
    </MSkeleton>
  </div>
</template>

<style scoped>
.loaded-title {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: 15px;
  font-weight: 600;
}

.loaded-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}
</style>
`,tV=`<script setup>
import { MButton, MCard, MSkeleton } from 'anemia-ui'
import { ref } from 'vue'
const loading = ref(true)
function toggle() {
  loading.value = !loading.value
}
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MButton size="small" type="outline" @click="toggle">
      {{ loading ? '加载完成' : '重新加载' }}
    </MButton>

    <MSkeleton :loading="loading" :rows="4">
      <MCard>
        <template #header>
          <p class="loaded-title">季度报告</p>
        </template>
        <p class="loaded-copy">所有数据已同步完成，可以开始查看与分析。</p>
      </MCard>
    </MSkeleton>
  </div>
</template>

<style scoped>
.loaded-title {
  margin: 0;
  color: var(--m-color-text-primary);
  font-size: 15px;
  font-weight: 600;
}

.loaded-copy {
  margin: 0;
  color: var(--m-color-text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}
</style>
`,nV={class:"demo-stack",style:{"max-width":"460px"}},oV={class:"demo-field"},sV={class:"demo-field"},aV={class:"demo-field"},iV=C({__name:"Variations",setup(e){return(t,n)=>(g(),y("div",nV,[v("div",oV,[n[0]||(n[0]=v("span",{class:"demo-label"},"多行文本",-1)),d(r(uo),{variant:"text",rows:4})]),v("div",sV,[n[1]||(n[1]=v("span",{class:"demo-label"},"矩形",-1)),d(r(uo),{variant:"rect",width:"100%",height:"96px"})]),v("div",aV,[n[2]||(n[2]=v("span",{class:"demo-label"},"圆形头像",-1)),d(r(uo),{variant:"circle",width:"48px",height:"48px"})])]))}}),lV=`<script setup lang="ts">
import { MSkeleton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <div class="demo-field">
      <span class="demo-label">多行文本</span>
      <MSkeleton variant="text" :rows="4" />
    </div>

    <div class="demo-field">
      <span class="demo-label">矩形</span>
      <MSkeleton variant="rect" width="100%" height="96px" />
    </div>

    <div class="demo-field">
      <span class="demo-label">圆形头像</span>
      <MSkeleton variant="circle" width="48px" height="48px" />
    </div>
  </div>
</template>
`,rV=`<script setup>
import { MSkeleton } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <div class="demo-field">
      <span class="demo-label">多行文本</span>
      <MSkeleton variant="text" :rows="4" />
    </div>

    <div class="demo-field">
      <span class="demo-label">矩形</span>
      <MSkeleton variant="rect" width="100%" height="96px" />
    </div>

    <div class="demo-field">
      <span class="demo-label">圆形头像</span>
      <MSkeleton variant="circle" width="48px" height="48px" />
    </div>
  </div>
</template>
`,dV={class:"demo-stack",style:{"max-width":"460px"}},cV=C({__name:"Animated",setup(e){const t=A(!0);return(n,o)=>(g(),y("div",dV,[d(r(I),{size:"small",type:"outline",onClick:o[0]||(o[0]=s=>t.value=!t.value)},{default:f(()=>[M(R(t.value?"关闭动画":"开启动画"),1)]),_:1}),d(r(uo),{animated:t.value,rows:3},null,8,["animated"]),o[1]||(o[1]=v("p",{class:"demo-hint"},"系统开启 prefers-reduced-motion 时，微光动画会自动停止。",-1))]))}}),uV=`<script setup lang="ts">
import { MButton, MSkeleton } from 'anemia-ui'
import { ref } from 'vue'

const animated = ref(true)
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MButton size="small" type="outline" @click="animated = !animated">
      {{ animated ? '关闭动画' : '开启动画' }}
    </MButton>

    <MSkeleton :animated="animated" :rows="3" />

    <p class="demo-hint">系统开启 prefers-reduced-motion 时，微光动画会自动停止。</p>
  </div>
</template>
`,pV=`<script setup>
import { MButton, MSkeleton } from 'anemia-ui'
import { ref } from 'vue'
const animated = ref(true)
<\/script>

<template>
  <div class="demo-stack" style="max-width: 460px">
    <MButton size="small" type="outline" @click="animated = !animated">
      {{ animated ? '关闭动画' : '开启动画' }}
    </MButton>

    <MSkeleton :animated="animated" :rows="3" />

    <p class="demo-hint">系统开启 prefers-reduced-motion 时，微光动画会自动停止。</p>
  </div>
</template>
`,mV={name:"skeleton",category:"feedback",title:"Skeleton 骨架屏",summary:"在内容加载期间展示结构占位，加载完成后平滑切换为真实内容。",description:"骨架屏用低对比度的占位块预示即将出现的内容结构，减少加载期间的空白与布局跳动。MSkeleton 只负责占位形态：loading 为 true 时渲染骨架，为 false 时渲染默认插槽中的真实内容；具体进度请使用 MProgress。",status:"stable",since:"0.6.0",keywords:["skeleton","骨架屏","加载","占位","loading","反馈"],sections:[{id:"basic",title:"基础用法",description:"loading 默认是 true；切换为 false 时只渲染默认插槽内容，骨架块会完全移除。",demo:Z$,code:eV,codeJs:tV},{id:"variations",title:"形态",description:"text 按 rows 渲染多行文本占位；rect 与 circle 始终是单个块，由 width / height 控制尺寸。",demo:iV,code:lV,codeJs:rV},{id:"animated",title:"动画开关",description:"animated 控制微光位移动画；系统开启 prefers-reduced-motion: reduce 时动画会自动停止。",demo:cV,code:uV,codeJs:pV}],api:[{id:"skeleton-api",title:"MSkeleton",props:[{name:"loading",type:"boolean",defaultValue:"true",description:"为 true 时渲染骨架，为 false 时渲染默认插槽内容。"},{name:"variant",type:"'text' | 'rect' | 'circle'",defaultValue:"'text'",description:"占位形态。"},{name:"rows",type:"number",defaultValue:"3",description:"text 模式的行数；rect 与 circle 忽略此属性。"},{name:"width",type:"string | number",defaultValue:"—",description:"占位块宽度，任意 CSS 长度；数字按 px 处理。"},{name:"height",type:"string | number",defaultValue:"—",description:"占位块高度，任意 CSS 长度；数字按 px 处理。"},{name:"animated",type:"boolean",defaultValue:"true",description:"是否显示微光位移动画。"}],events:[],slots:[{name:"default",type:"—",description:"loading 为 false 时显示的真实内容。"}]}],notes:["loading 默认是 true；为 false 时骨架块完全移除，只渲染默认插槽，不会保留占位高度。",'占位块设置了 aria-hidden="true"，根节点在加载时带 aria-busy="true" 与视觉隐藏的「加载中」文案，读屏不会逐块朗读装饰元素。',"微光动画遵循 prefers-reduced-motion: reduce，系统要求减少动效时会直接停止。","rows 只对 text 生效；rect / circle 始终渲染一个块，尺寸由 width / height 决定，数字按 px 处理。","骨架结构应尽量贴近真实内容的高度与分栏，避免加载完成后出现明显布局跳动。","骨架屏表达「正在加载」，不表达进度；真实百分比或步骤进度请使用 MProgress。"]},fV={class:"demo-stack",style:{"max-width":"560px"}},vV={class:"demo-field"},gV={class:"demo-hint"},hV=C({__name:"Basic",setup(e){const t=[{title:"安装",description:"在业务项目中安装 anemia-ui，并引入全量样式。"},{title:"注册",description:"按需注册组件，或使用 app.use(AnemiaUI) 全量安装。"},{title:"组合",description:"用 MStack 组织一维内容，子项间距来自 4px 刻度。"}];return(n,o)=>(g(),y("div",fV,[o[0]||(o[0]=v("p",{class:"demo-hint"},' 默认 direction="column"、align="stretch"，这里把 gap 从默认的 3 调整为 4。 ',-1)),d(r(Os),{gap:4},{default:f(()=>[(g(),y(re,null,Ce(t,s=>d(r(gt),{key:s.title,padding:"medium"},{default:f(()=>[v("div",vV,[v("strong",null,R(s.title),1),v("p",gV,R(s.description),1)])]),_:2},1024)),64))]),_:1})]))}}),yV=`<script setup lang="ts">
import { MCard, MStack } from 'anemia-ui'

const steps = [
  {
    title: '安装',
    description: '在业务项目中安装 anemia-ui，并引入全量样式。',
  },
  {
    title: '注册',
    description: '按需注册组件，或使用 app.use(AnemiaUI) 全量安装。',
  },
  {
    title: '组合',
    description: '用 MStack 组织一维内容，子项间距来自 4px 刻度。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <p class="demo-hint">
      默认 direction="column"、align="stretch"，这里把 gap 从默认的 3 调整为 4。
    </p>
    <MStack :gap="4">
      <MCard v-for="step in steps" :key="step.title" padding="medium">
        <div class="demo-field">
          <strong>{{ step.title }}</strong>
          <p class="demo-hint">{{ step.description }}</p>
        </div>
      </MCard>
    </MStack>
  </div>
</template>
`,bV=`<script setup>
import { MCard, MStack } from 'anemia-ui'
const steps = [
  {
    title: '安装',
    description: '在业务项目中安装 anemia-ui，并引入全量样式。',
  },
  {
    title: '注册',
    description: '按需注册组件，或使用 app.use(AnemiaUI) 全量安装。',
  },
  {
    title: '组合',
    description: '用 MStack 组织一维内容，子项间距来自 4px 刻度。',
  },
]
<\/script>

<template>
  <div class="demo-stack" style="max-width: 560px">
    <p class="demo-hint">
      默认 direction="column"、align="stretch"，这里把 gap 从默认的 3 调整为 4。
    </p>
    <MStack :gap="4">
      <MCard v-for="step in steps" :key="step.title" padding="medium">
        <div class="demo-field">
          <strong>{{ step.title }}</strong>
          <p class="demo-hint">{{ step.description }}</p>
        </div>
      </MCard>
    </MStack>
  </div>
</template>
`,MV={class:"demo-stack",style:{"max-width":"720px"}},_V={class:"demo-row"},wV=C({__name:"Direction",setup(e){return(t,n)=>(g(),y("div",MV,[n[5]||(n[5]=v("p",{class:"demo-hint"},' direction="row" + justify="between" + align="center"：标题与操作分列两端，gap 保证最小间距。 ',-1)),d(r(Os),{direction:"row",gap:3,align:"center",justify:"between",wrap:""},{default:f(()=>[v("div",_V,[n[1]||(n[1]=v("strong",null,"布局原语",-1)),d(r(qe),{size:"small",type:"info"},{default:f(()=>[...n[0]||(n[0]=[M("MStack",-1)])]),_:1})]),d(r(I),{size:"small",type:"secondary"},{default:f(()=>[...n[2]||(n[2]=[M("查看 API",-1)])]),_:1})]),_:1}),n[6]||(n[6]=v("p",{class:"demo-hint"},' wrap 让操作在窄屏换行，justify="end" 将按钮组靠右，align="center" 保持垂直居中。 ',-1)),d(r(Os),{direction:"row",gap:2,align:"center",justify:"end",wrap:""},{default:f(()=>[d(r(I),{size:"small",type:"text"},{default:f(()=>[...n[3]||(n[3]=[M("取消",-1)])]),_:1}),d(r(I),{size:"small"},{default:f(()=>[...n[4]||(n[4]=[M("保存",-1)])]),_:1})]),_:1})]))}}),kV=`<script setup lang="ts">
import { MButton, MStack, MTag } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">
      direction="row" + justify="between" + align="center"：标题与操作分列两端，gap 保证最小间距。
    </p>
    <MStack direction="row" :gap="3" align="center" justify="between" wrap>
      <div class="demo-row">
        <strong>布局原语</strong>
        <MTag size="small" type="info">MStack</MTag>
      </div>
      <MButton size="small" type="secondary">查看 API</MButton>
    </MStack>

    <p class="demo-hint">
      wrap 让操作在窄屏换行，justify="end" 将按钮组靠右，align="center" 保持垂直居中。
    </p>
    <MStack direction="row" :gap="2" align="center" justify="end" wrap>
      <MButton size="small" type="text">取消</MButton>
      <MButton size="small">保存</MButton>
    </MStack>
  </div>
</template>
`,xV=`<script setup>
import { MButton, MStack, MTag } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack" style="max-width: 720px">
    <p class="demo-hint">
      direction="row" + justify="between" + align="center"：标题与操作分列两端，gap 保证最小间距。
    </p>
    <MStack direction="row" :gap="3" align="center" justify="between" wrap>
      <div class="demo-row">
        <strong>布局原语</strong>
        <MTag size="small" type="info">MStack</MTag>
      </div>
      <MButton size="small" type="secondary">查看 API</MButton>
    </MStack>

    <p class="demo-hint">
      wrap 让操作在窄屏换行，justify="end" 将按钮组靠右，align="center" 保持垂直居中。
    </p>
    <MStack direction="row" :gap="2" align="center" justify="end" wrap>
      <MButton size="small" type="text">取消</MButton>
      <MButton size="small">保存</MButton>
    </MStack>
  </div>
</template>
`,CV={name:"stack",category:"container",title:"Stack 堆叠布局",summary:"用一维 flex 排列子项，只表达方向、间距与对齐，不引入语义。",description:"Stack 是布局原语：默认纵向堆叠，可切换为横向排列，并通过 gap、align、justify、wrap 描述子项之间的关系。它不渲染 role，也不包裹额外结构，语义标签由 as 指定。",status:"stable",since:"0.6.0",keywords:["stack","堆叠","布局","flex","间距"],sections:[{id:"basic",title:"基础用法",description:"默认纵向排列，gap 使用 4px 间距刻度，子项按文档流依次堆叠。",demo:hV,code:yV,codeJs:bV},{id:"direction",title:"水平排列与换行",description:'direction="row" 切换为水平排列，配合 align、justify、wrap 控制对齐、分布与换行。',demo:wV,code:kV,codeJs:xV}],api:[{id:"stack-api",title:"MStack",props:[{name:"direction",type:"'row' | 'column'",defaultValue:"'column'",description:"主轴方向。"},{name:"gap",type:"StackGap",defaultValue:"3",description:"子项间距，映射为 --m-space-<gap>。"},{name:"align",type:"'start' | 'center' | 'end' | 'stretch' | 'baseline'",defaultValue:"'stretch'",description:"交叉轴对齐方式。"},{name:"justify",type:"'start' | 'center' | 'end' | 'between' | 'around'",defaultValue:"'start'",description:"主轴分布方式。"},{name:"wrap",type:"boolean",defaultValue:"false",description:"允许子项换行。"},{name:"inline",type:"boolean",defaultValue:"false",description:"渲染 inline-flex 而不是 flex。"},{name:"as",type:"string",defaultValue:"'div'",description:"根节点标签，如 nav 或 ul；组件不添加 role。"}],events:[],slots:[{name:"default",type:"—",description:"按主轴方向排列的子项。"}]}],notes:["MStack 不添加 role，也不包裹额外 DOM；需要 nav、ul 等语义结构时用 as 指定标签。","gap 映射为内联 gap: var(--m-space-<n>)，只接受 4px 刻度的数值；不要传 7 这类没有 Token 的步进。",'direction="row" 默认不换行；窄屏下请设置 wrap，否则子项会被压缩或溢出。',"align 默认 stretch，子项会撑满交叉轴；希望子项保持自身高度时改为 start 或 center。","布局组件不处理子项的 min-width，长文本仍应在子项内设置 min-width: 0 并允许换行。","MStack 只负责一维排列；二维网格请使用 MGrid。"]},BV={class:"demo-stack"},$V={class:"demo-hint"},VV=C({__name:"Basic",setup(e){const t=A(!0);return(n,o)=>(g(),y("div",BV,[d(r(Ot),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),label:"启用通知"},null,8,["modelValue"]),v("p",$V,"当前状态："+R(t.value?"开启":"关闭"),1)]))}}),TV=`<script setup lang="ts">
import { MSwitch, type SwitchValue } from 'anemia-ui'
import { ref } from 'vue'

const enabled = ref<SwitchValue>(true)
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="enabled" label="启用通知" />
    <p class="demo-hint">当前状态：{{ enabled ? '开启' : '关闭' }}</p>
  </div>
</template>
`,IV=`<script setup>
import { MSwitch } from 'anemia-ui'
import { ref } from 'vue'
const enabled = ref(true)
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="enabled" label="启用通知" />
    <p class="demo-hint">当前状态：{{ enabled ? '开启' : '关闭' }}</p>
  </div>
</template>
`,SV={class:"demo-stack"},zV=C({__name:"Disabled",setup(e){return(t,n)=>(g(),y("div",SV,[d(r(Ot),{"model-value":!0,disabled:"",label:"已开启但禁用"}),d(r(Ot),{"model-value":!1,disabled:"",label:"已关闭但禁用"}),d(r(Ot),{"model-value":!1,label:"作为对照的可用开关"})]))}}),AV=`<script setup lang="ts">
import { MSwitch } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch :model-value="true" disabled label="已开启但禁用" />
    <MSwitch :model-value="false" disabled label="已关闭但禁用" />
    <MSwitch :model-value="false" label="作为对照的可用开关" />
  </div>
</template>
`,DV=`<script setup>
import { MSwitch } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch :model-value="true" disabled label="已开启但禁用" />
    <MSwitch :model-value="false" disabled label="已关闭但禁用" />
    <MSwitch :model-value="false" label="作为对照的可用开关" />
  </div>
</template>
`,EV={class:"demo-stack"},PV=C({__name:"Sizes",setup(e){const t=A(!0),n=A(!0),o=A(!0);return(s,a)=>(g(),y("div",EV,[d(r(Ot),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),size:"small",label:"Small"},null,8,["modelValue"]),d(r(Ot),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),size:"medium",label:"Medium"},null,8,["modelValue"]),d(r(Ot),{modelValue:o.value,"onUpdate:modelValue":a[2]||(a[2]=i=>o.value=i),size:"large",label:"Large"},null,8,["modelValue"])]))}}),RV=`<script setup lang="ts">
import { MSwitch, type SwitchValue } from 'anemia-ui'
import { ref } from 'vue'

const small = ref<SwitchValue>(true)
const medium = ref<SwitchValue>(true)
const large = ref<SwitchValue>(true)
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="small" size="small" label="Small" />
    <MSwitch v-model="medium" size="medium" label="Medium" />
    <MSwitch v-model="large" size="large" label="Large" />
  </div>
</template>
`,OV=`<script setup>
import { MSwitch } from 'anemia-ui'
import { ref } from 'vue'
const small = ref(true)
const medium = ref(true)
const large = ref(true)
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="small" size="small" label="Small" />
    <MSwitch v-model="medium" size="medium" label="Medium" />
    <MSwitch v-model="large" size="large" label="Large" />
  </div>
</template>
`,LV={class:"demo-stack"},FV={class:"demo-hint"},NV=C({__name:"Values",setup(e){const t=A("light");return(n,o)=>(g(),y("div",LV,[d(r(Ot),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),"active-value":"dark","inactive-value":"light",label:"夜间模式"},null,8,["modelValue"]),v("p",FV,"v-model 值："+R(t.value),1)]))}}),JV=`<script setup lang="ts">
import { MSwitch, type SwitchValue } from 'anemia-ui'
import { ref } from 'vue'

const mode = ref<SwitchValue>('light')
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="mode" active-value="dark" inactive-value="light" label="夜间模式" />
    <p class="demo-hint">v-model 值：{{ mode }}</p>
  </div>
</template>
`,GV=`<script setup>
import { MSwitch } from 'anemia-ui'
import { ref } from 'vue'
const mode = ref('light')
<\/script>

<template>
  <div class="demo-stack">
    <MSwitch v-model="mode" active-value="dark" inactive-value="light" label="夜间模式" />
    <p class="demo-hint">v-model 值：{{ mode }}</p>
  </div>
</template>
`,UV={name:"switch",category:"basic",title:"Switch 开关",summary:"在开启与关闭之间切换，支持自定义值、三种尺寸与平滑动画。",description:'开关用于立即生效的二元设置，例如启用通知、切换模式。它使用原生 button 与 role="switch"，语义与键盘行为符合无障碍预期；需要提交表单的二元选项应使用复选框。',status:"stable",since:"0.1.0",keywords:["switch","开关","toggle","状态"],sections:[{id:"basic",title:"基础用法",description:"默认绑定布尔值；label 同时作为可见标签与无障碍名称。",demo:VV,code:TV,codeJs:IV},{id:"values",title:"自定义值",description:"通过 activeValue / inactiveValue 绑定字符串或数字，适合直接映射业务枚举。",demo:NV,code:JV,codeJs:GV},{id:"sizes",title:"尺寸",description:"小、中、大三档尺寸共享同一套轨道与滑块比例。",demo:PV,code:RV,codeJs:OV},{id:"disabled",title:"禁用状态",description:"禁用时保留状态展示，但阻止鼠标与键盘切换。",demo:zV,code:AV,codeJs:DV}],api:[{id:"switch-api",title:"MSwitch",props:[{name:"modelValue",type:"boolean | string | number",defaultValue:"false",description:"当前值，与 activeValue 比较得出开关状态。"},{name:"activeValue",type:"boolean | string | number",defaultValue:"true",description:"开启时写入的值。"},{name:"inactiveValue",type:"boolean | string | number",defaultValue:"false",description:"关闭时写入的值。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用状态。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"开关尺寸。"},{name:"label",type:"string",defaultValue:"—",description:"可见标签；默认插槽优先。"},{name:"id",type:"string",defaultValue:"—",description:"button 元素的 id。"}],events:[{name:"update:modelValue",type:"(value: boolean | string | number) => void",description:"切换时触发，值为 activeValue 或 inactiveValue。"},{name:"change",type:"(value: boolean | string | number) => void",description:"切换时触发。"}],slots:[{name:"default",type:"—",description:"自定义可见标签内容。"}]}],notes:["使用自定义值时，v-model 变量的类型应覆盖 string | number | boolean。","没有可见标签时请通过 aria-label 提供开关用途。",'组件渲染为 role="switch" 的 button，原生支持 Space / Enter。',"开关用于立即生效的设置；需要随表单一起提交时请使用 Checkbox。","过渡动画会遵循 prefers-reduced-motion 设置。"]},HV=C({__name:"Basic",setup(e){const t=[{key:"name",title:"组件",width:150,minWidth:120},{key:"owner",title:"维护者",width:110},{key:"status",title:"状态",width:90,align:"center"},{key:"description",title:"说明",minWidth:220}],n=[{name:"Button",owner:"Core",status:"Stable",description:"操作入口，支持多种类型与加载状态。"},{name:"Input",owner:"Core",status:"Stable",description:"文本输入，保留原生 input 语义。"},{name:"Table",owner:"Data",status:"Stable",description:"轻量结构化数据展示，不承担排序与分页。"}];return(o,s)=>(g(),ke(r(Mo),{caption:"基础组件维护状态",columns:t,rows:n,"row-key":"name","row-header":"",layout:"fixed","min-width":620}))}}),jV=`<script setup lang="ts">
import type { TableColumn } from 'anemia-ui'
import { MTable } from 'anemia-ui'

interface Row {
  name: string
  owner: string
  status: string
  description: string
}

const columns: TableColumn[] = [
  { key: 'name', title: '组件', width: 150, minWidth: 120 },
  { key: 'owner', title: '维护者', width: 110 },
  { key: 'status', title: '状态', width: 90, align: 'center' },
  { key: 'description', title: '说明', minWidth: 220 },
]

const rows: Row[] = [
  {
    name: 'Button',
    owner: 'Core',
    status: 'Stable',
    description: '操作入口，支持多种类型与加载状态。',
  },
  {
    name: 'Input',
    owner: 'Core',
    status: 'Stable',
    description: '文本输入，保留原生 input 语义。',
  },
  {
    name: 'Table',
    owner: 'Data',
    status: 'Stable',
    description: '轻量结构化数据展示，不承担排序与分页。',
  },
]
<\/script>

<template>
  <MTable
    caption="基础组件维护状态"
    :columns="columns"
    :rows="rows"
    row-key="name"
    row-header
    layout="fixed"
    :min-width="620"
  />
</template>
`,WV=`<script setup>
import { MTable } from 'anemia-ui'
const columns = [
  { key: 'name', title: '组件', width: 150, minWidth: 120 },
  { key: 'owner', title: '维护者', width: 110 },
  { key: 'status', title: '状态', width: 90, align: 'center' },
  { key: 'description', title: '说明', minWidth: 220 },
]
const rows = [
  {
    name: 'Button',
    owner: 'Core',
    status: 'Stable',
    description: '操作入口，支持多种类型与加载状态。',
  },
  {
    name: 'Input',
    owner: 'Core',
    status: 'Stable',
    description: '文本输入，保留原生 input 语义。',
  },
  {
    name: 'Table',
    owner: 'Data',
    status: 'Stable',
    description: '轻量结构化数据展示，不承担排序与分页。',
  },
]
<\/script>

<template>
  <MTable
    caption="基础组件维护状态"
    :columns="columns"
    :rows="rows"
    row-key="name"
    row-header
    layout="fixed"
    :min-width="620"
  />
</template>
`,qV=C({__name:"CustomCells",setup(e){const t=[{key:"name",title:"组件",width:150,minWidth:120},{key:"status",title:"状态",width:100,align:"center"},{key:"updated",title:"更新时间",width:120},{key:"action",title:"操作",width:100,align:"right"}],n=[{name:"Button",status:"稳定",type:"success",updated:"2026-11-02"},{name:"Table",status:"新增",type:"primary",updated:"2026-11-02"},{name:"Card",status:"观察中",type:"warning",updated:"2026-10-28"}];return(o,s)=>(g(),ke(r(Mo),{caption:"使用单元格插槽渲染状态与操作",columns:t,rows:n,"row-key":"name","row-header":"",layout:"fixed","min-width":600},{status:f(({row:a})=>[d(r(qe),{type:a.type,size:"small"},{default:f(()=>[M(R(a.status),1)]),_:2},1032,["type"])]),action:f(({row:a})=>[d(r(I),{size:"small",type:"ghost","aria-label":`查看 ${a.name} 文档`},{default:f(()=>[...s[0]||(s[0]=[M(" 查看 ",-1)])]),_:1},8,["aria-label"])]),_:1}))}}),KV=`<script setup lang="ts">
import type { TableColumn, TagType } from 'anemia-ui'
import { MButton, MTable, MTag } from 'anemia-ui'

interface Row {
  name: string
  status: string
  type: TagType
  updated: string
}

const columns: TableColumn[] = [
  { key: 'name', title: '组件', width: 150, minWidth: 120 },
  { key: 'status', title: '状态', width: 100, align: 'center' },
  { key: 'updated', title: '更新时间', width: 120 },
  { key: 'action', title: '操作', width: 100, align: 'right' },
]

const rows: Row[] = [
  { name: 'Button', status: '稳定', type: 'success', updated: '2026-11-02' },
  { name: 'Table', status: '新增', type: 'primary', updated: '2026-11-02' },
  { name: 'Card', status: '观察中', type: 'warning', updated: '2026-10-28' },
]
<\/script>

<template>
  <MTable
    caption="使用单元格插槽渲染状态与操作"
    :columns="columns"
    :rows="rows"
    row-key="name"
    row-header
    layout="fixed"
    :min-width="600"
  >
    <template #status="{ row }">
      <MTag :type="row.type" size="small">{{ row.status }}</MTag>
    </template>
    <template #action="{ row }">
      <MButton size="small" type="ghost" :aria-label="\`查看 \${row.name} 文档\`"> 查看 </MButton>
    </template>
  </MTable>
</template>
`,QV=`<script setup>
import { MButton, MTable, MTag } from 'anemia-ui'
const columns = [
  { key: 'name', title: '组件', width: 150, minWidth: 120 },
  { key: 'status', title: '状态', width: 100, align: 'center' },
  { key: 'updated', title: '更新时间', width: 120 },
  { key: 'action', title: '操作', width: 100, align: 'right' },
]
const rows = [
  { name: 'Button', status: '稳定', type: 'success', updated: '2026-11-02' },
  { name: 'Table', status: '新增', type: 'primary', updated: '2026-11-02' },
  { name: 'Card', status: '观察中', type: 'warning', updated: '2026-10-28' },
]
<\/script>

<template>
  <MTable
    caption="使用单元格插槽渲染状态与操作"
    :columns="columns"
    :rows="rows"
    row-key="name"
    row-header
    layout="fixed"
    :min-width="600"
  >
    <template #status="{ row }">
      <MTag :type="row.type" size="small">{{ row.status }}</MTag>
    </template>
    <template #action="{ row }">
      <MButton size="small" type="ghost" :aria-label="\`查看 \${row.name} 文档\`"> 查看 </MButton>
    </template>
  </MTable>
</template>
`,YV=C({__name:"Empty",setup(e){const t=[{key:"name",title:"组件",width:160,minWidth:120},{key:"owner",title:"维护者",width:120},{key:"status",title:"状态",width:100,align:"center"}],n=[];return(o,s)=>(g(),ke(r(Mo),{caption:"空表格",columns:t,rows:n,"row-key":"name","row-header":"",layout:"fixed","min-width":480},{empty:f(()=>[...s[0]||(s[0]=[v("span",{class:"empty-state"},"还没有组件记录，新的组件会出现在这里。",-1)])]),_:1}))}}),XV=de(YV,[["__scopeId","data-v-61525b9c"]]),ZV=`<script setup lang="ts">
import type { TableColumn } from 'anemia-ui'
import { MTable } from 'anemia-ui'

const columns: TableColumn[] = [
  { key: 'name', title: '组件', width: 160, minWidth: 120 },
  { key: 'owner', title: '维护者', width: 120 },
  { key: 'status', title: '状态', width: 100, align: 'center' },
]

const rows: { name: string; owner: string; status: string }[] = []
<\/script>

<template>
  <MTable
    caption="空表格"
    :columns="columns"
    :rows="rows"
    row-key="name"
    row-header
    layout="fixed"
    :min-width="480"
  >
    <template #empty>
      <span class="empty-state">还没有组件记录，新的组件会出现在这里。</span>
    </template>
  </MTable>
</template>

<style scoped>
.empty-state {
  color: var(--m-color-text-tertiary);
  font-size: 12px;
}
</style>
`,eT=`<script setup>
import { MTable } from 'anemia-ui'
const columns = [
  { key: 'name', title: '组件', width: 160, minWidth: 120 },
  { key: 'owner', title: '维护者', width: 120 },
  { key: 'status', title: '状态', width: 100, align: 'center' },
]
const rows = []
<\/script>

<template>
  <MTable
    caption="空表格"
    :columns="columns"
    :rows="rows"
    row-key="name"
    row-header
    layout="fixed"
    :min-width="480"
  >
    <template #empty>
      <span class="empty-state">还没有组件记录，新的组件会出现在这里。</span>
    </template>
  </MTable>
</template>

<style scoped>
.empty-state {
  color: var(--m-color-text-tertiary);
  font-size: 12px;
}
</style>
`,tT={class:"table-overflow-demo"},nT={class:"long-value"},oT={class:"long-value"},sT=C({__name:"Overflow",setup(e){const t=[{key:"token",title:"变量",width:190,minWidth:160},{key:"value",title:"长值",minWidth:260},{key:"note",title:"说明",width:130}],n=[{token:"--m-font-family-base",value:'-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", sans-serif',note:"字体族"},{token:"--m-docs-color-mix",value:"color-mix(in srgb, var(--m-color-primary) 12%, var(--m-color-bg-container))",note:"超长无空格 token"}];return(o,s)=>(g(),y("div",tT,[d(r(Mo),{caption:"长内容换行示例",columns:t,rows:n,"row-key":"token","row-header":"",layout:"fixed","min-width":640},{token:f(({row:a})=>[v("code",nT,R(a.token),1)]),value:f(({row:a})=>[v("code",oT,R(a.value),1)]),_:1}),s[0]||(s[0]=v("p",{class:"demo-hint"}," 单元格允许在任意位置换行；窄屏时表格在自身容器内横向滚动，不会撑破页面。 ",-1))]))}}),aT=de(sT,[["__scopeId","data-v-8fe4753b"]]),iT=`<script setup lang="ts">
import type { TableColumn } from 'anemia-ui'
import { MTable } from 'anemia-ui'

const columns: TableColumn[] = [
  { key: 'token', title: '变量', width: 190, minWidth: 160 },
  { key: 'value', title: '长值', minWidth: 260 },
  { key: 'note', title: '说明', width: 130 },
]

const rows = [
  {
    token: '--m-font-family-base',
    value:
      '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", sans-serif',
    note: '字体族',
  },
  {
    token: '--m-docs-color-mix',
    value: 'color-mix(in srgb, var(--m-color-primary) 12%, var(--m-color-bg-container))',
    note: '超长无空格 token',
  },
]
<\/script>

<template>
  <div class="table-overflow-demo">
    <MTable
      caption="长内容换行示例"
      :columns="columns"
      :rows="rows"
      row-key="token"
      row-header
      layout="fixed"
      :min-width="640"
    >
      <template #token="{ row }">
        <code class="long-value">{{ row.token }}</code>
      </template>
      <template #value="{ row }">
        <code class="long-value">{{ row.value }}</code>
      </template>
    </MTable>
    <p class="demo-hint">
      单元格允许在任意位置换行；窄屏时表格在自身容器内横向滚动，不会撑破页面。
    </p>
  </div>
</template>

<style scoped>
.table-overflow-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.long-value {
  font-family: var(--docs-mono);
  font-size: 11.5px;
  overflow-wrap: anywhere;
  white-space: normal;
}
</style>
`,lT=`<script setup>
import { MTable } from 'anemia-ui'
const columns = [
  { key: 'token', title: '变量', width: 190, minWidth: 160 },
  { key: 'value', title: '长值', minWidth: 260 },
  { key: 'note', title: '说明', width: 130 },
]
const rows = [
  {
    token: '--m-font-family-base',
    value:
      '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", sans-serif',
    note: '字体族',
  },
  {
    token: '--m-docs-color-mix',
    value: 'color-mix(in srgb, var(--m-color-primary) 12%, var(--m-color-bg-container))',
    note: '超长无空格 token',
  },
]
<\/script>

<template>
  <div class="table-overflow-demo">
    <MTable
      caption="长内容换行示例"
      :columns="columns"
      :rows="rows"
      row-key="token"
      row-header
      layout="fixed"
      :min-width="640"
    >
      <template #token="{ row }">
        <code class="long-value">{{ row.token }}</code>
      </template>
      <template #value="{ row }">
        <code class="long-value">{{ row.value }}</code>
      </template>
    </MTable>
    <p class="demo-hint">
      单元格允许在任意位置换行；窄屏时表格在自身容器内横向滚动，不会撑破页面。
    </p>
  </div>
</template>

<style scoped>
.table-overflow-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.long-value {
  font-family: var(--docs-mono);
  font-size: 11.5px;
  overflow-wrap: anywhere;
  white-space: normal;
}
</style>
`,rT={class:"table-size-demo"},dT={class:"demo-row"},cT=C({__name:"Sizes",setup(e){const t=["small","medium","large"],n=A("medium"),o=[{key:"name",title:"Token",width:160,minWidth:130},{key:"value",title:"值",width:100,align:"right"},{key:"usage",title:"用途",minWidth:220}],s=[{name:"--m-space-2",value:"8px",usage:"紧凑元素之间的间距"},{name:"--m-space-4",value:"16px",usage:"常规容器内边距"},{name:"--m-radius-md",value:"10px",usage:"按钮、输入框的默认圆角"}];return(a,i)=>(g(),y("div",rT,[v("div",dT,[(g(),y(re,null,Ce(t,l=>d(r(I),{key:l,size:"small",type:n.value===l?"primary":"outline",onClick:c=>n.value=l},{default:f(()=>[M(R(l),1)]),_:2},1032,["type","onClick"])),64))]),d(r(Mo),{caption:"不同尺寸的轻表格",columns:o,rows:s,"row-key":"name","row-header":"",size:n.value,layout:"fixed","min-width":540},null,8,["size"])]))}}),uT=de(cT,[["__scopeId","data-v-48d8a029"]]),pT=`<script setup lang="ts">
import type { ComponentSize, TableColumn } from 'anemia-ui'
import { MButton, MTable } from 'anemia-ui'
import { ref } from 'vue'

const sizes: ComponentSize[] = ['small', 'medium', 'large']
const size = ref<ComponentSize>('medium')

const columns: TableColumn[] = [
  { key: 'name', title: 'Token', width: 160, minWidth: 130 },
  { key: 'value', title: '值', width: 100, align: 'right' },
  { key: 'usage', title: '用途', minWidth: 220 },
]

const rows = [
  { name: '--m-space-2', value: '8px', usage: '紧凑元素之间的间距' },
  { name: '--m-space-4', value: '16px', usage: '常规容器内边距' },
  { name: '--m-radius-md', value: '10px', usage: '按钮、输入框的默认圆角' },
]
<\/script>

<template>
  <div class="table-size-demo">
    <div class="demo-row">
      <MButton
        v-for="option in sizes"
        :key="option"
        size="small"
        :type="size === option ? 'primary' : 'outline'"
        @click="size = option"
      >
        {{ option }}
      </MButton>
    </div>

    <MTable
      caption="不同尺寸的轻表格"
      :columns="columns"
      :rows="rows"
      row-key="name"
      row-header
      :size="size"
      layout="fixed"
      :min-width="540"
    />
  </div>
</template>

<style scoped>
.table-size-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
</style>
`,mT=`<script setup>
import { MButton, MTable } from 'anemia-ui'
import { ref } from 'vue'
const sizes = ['small', 'medium', 'large']
const size = ref('medium')
const columns = [
  { key: 'name', title: 'Token', width: 160, minWidth: 130 },
  { key: 'value', title: '值', width: 100, align: 'right' },
  { key: 'usage', title: '用途', minWidth: 220 },
]
const rows = [
  { name: '--m-space-2', value: '8px', usage: '紧凑元素之间的间距' },
  { name: '--m-space-4', value: '16px', usage: '常规容器内边距' },
  { name: '--m-radius-md', value: '10px', usage: '按钮、输入框的默认圆角' },
]
<\/script>

<template>
  <div class="table-size-demo">
    <div class="demo-row">
      <MButton
        v-for="option in sizes"
        :key="option"
        size="small"
        :type="size === option ? 'primary' : 'outline'"
        @click="size = option"
      >
        {{ option }}
      </MButton>
    </div>

    <MTable
      caption="不同尺寸的轻表格"
      :columns="columns"
      :rows="rows"
      row-key="name"
      row-header
      :size="size"
      layout="fixed"
      :min-width="540"
    />
  </div>
</template>

<style scoped>
.table-size-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
</style>
`,fT={name:"table",category:"data",title:"Table 轻表格",summary:"以原生表格语义展示结构化数据，支持响应式滚动、列插槽、空状态与三种尺寸。",description:"Table 是轻量展示组件，只负责把数据排成可读的表格，不提供排序、分页、选择或虚拟滚动。复杂数据能力由后续的数据组件承担，避免基础表格变成难以维护的 DataGrid。",status:"stable",since:"0.1.0",keywords:["table","表格","轻表格","数据展示","列表"],sections:[{id:"basic",title:"基础用法",description:"columns 定义列，rows 提供数据。rowKey 指定稳定行标识；caption 默认只提供给屏幕阅读器。",demo:HV,code:jV,codeJs:WV},{id:"custom-cells",title:"单元格插槽",description:"以列的 key 作为插槽名，可以在单元格中渲染 MIcon、MTag、MButton 等真实组件，而不是把 HTML 字符串塞进数据。",demo:qV,code:KV,codeJs:QV},{id:"sizes",title:"尺寸",description:"small / medium / large 统一控制字号与单元格内边距；数据密度变化时保持同一套视觉语言。",demo:uT,code:pT,codeJs:mT},{id:"empty",title:"空状态",description:"rows 为空时仍保留表头语义，并渲染整行空状态。empty 插槽可以替换默认文案。",demo:XV,code:ZV,codeJs:eT},{id:"overflow",title:"长内容与溢出",description:"单元格默认允许换行，长 Token 与字体栈不会覆盖相邻列。设置 minWidth 后，窄屏只在表格内部横向滚动。",demo:aT,code:iT,codeJs:lT}],api:[{id:"table-api",title:"MTable",props:[{name:"columns",type:"readonly TableColumn[]",defaultValue:"—",description:"列定义，包含 key、title、width、minWidth、align。"},{name:"rows",type:"readonly T[]",defaultValue:"—",description:"行数据；每个字段通过列 key 读取。"},{name:"rowKey",type:"string",defaultValue:"—",description:"稳定行标识字段；缺省时回退到行索引。"},{name:"caption",type:"string",defaultValue:"—",description:"表格标题，默认视觉隐藏但仍提供给辅助技术。"},{name:"captionVisible",type:"boolean",defaultValue:"false",description:"是否显示 caption。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"单元格字号与内边距档位。"},{name:"layout",type:"'auto' | 'fixed'",defaultValue:"'auto'",description:"列宽策略；数据文档建议 fixed，配合列宽保持稳定。"},{name:"minWidth",type:"string | number",defaultValue:"—",description:"表格最小宽度；窄容器中触发内部横向滚动。"},{name:"rowHeader",type:"boolean",defaultValue:"false",description:'是否把第一列渲染为 th scope="row"。'},{name:"emptyText",type:"string",defaultValue:"'暂无数据'",description:"默认空状态文案。"}],events:[],slots:[{name:"[column.key]",type:"{ row, column, value, index }",description:"按列 key 命名的单元格插槽，用于渲染组件或自定义内容。"},{name:"empty",type:"—",description:"替换默认空状态；仍位于语义化表格单元格内。"}]}],notes:["轻表格不提供排序、分页、行选择、固定列或虚拟滚动。需要这些能力时应新增独立的数据组件，而不是继续给 MTable 堆 Props。","数据保持纯对象；状态、操作按钮等 UI 使用以列 key 命名的插槽渲染。","为可读性设置 caption；即使视觉隐藏，它仍是表格的可访问名称。","长文本默认在单元格内换行。不要给数据单元格设置 white-space: nowrap；需要单行省略时应提供明确 title 或可展开方式。","窄屏优先在表格容器内横向滚动，不要让表格撑破页面。使用 minWidth 控制最小可读宽度。","rowKey 应使用稳定且唯一的字符串或数字；0 与 false 会参与 key，空字符串回退到行索引。","Table 不应用于页面布局。布局请使用 CSS Grid / Flex；不要把表格当作网格系统。"]},vT={class:"demo-stack"},gT={class:"demo-hint"},hT=C({__name:"Basic",setup(e){const t=A("overview"),n=[{key:"overview",label:"概览"},{key:"activity",label:"动态"},{key:"settings",label:"设置"}];return(o,s)=>(g(),y("div",vT,[d(r(Yo),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),items:n,"aria-label":"项目视图"},{panel:f(({item:a})=>[v("p",gT,R(a.label)+" 面板，当前 key："+R(t.value)+"。",1)]),_:1},8,["modelValue"])]))}}),yT=`<script setup lang="ts">
import { MTabs, type TabItem, type TabKey } from 'anemia-ui'
import { ref } from 'vue'

const active = ref<TabKey>('overview')
const items: TabItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MTabs v-model="active" :items="items" aria-label="项目视图">
      <template #panel="{ item }">
        <p class="demo-hint">{{ item.label }} 面板，当前 key：{{ active }}。</p>
      </template>
    </MTabs>
  </div>
</template>
`,bT=`<script setup>
import { MTabs } from 'anemia-ui'
import { ref } from 'vue'
const active = ref('overview')
const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'settings', label: '设置' },
]
<\/script>

<template>
  <div class="demo-stack">
    <MTabs v-model="active" :items="items" aria-label="项目视图">
      <template #panel="{ item }">
        <p class="demo-hint">{{ item.label }} 面板，当前 key：{{ active }}。</p>
      </template>
    </MTabs>
  </div>
</template>
`,MT={class:"demo-stack"},_T={class:"demo-hint"},wT=C({__name:"Disabled",setup(e){const t=A("overview"),n=[{key:"overview",label:"概览"},{key:"activity",label:"动态"},{key:"billing",label:"账单（暂不可用）",disabled:!0}];return(o,s)=>(g(),y("div",MT,[d(r(Yo),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),items:n,"aria-label":"项目视图"},{panel:f(({item:a})=>[v("p",_T,R(a.label)+" 面板",1)]),_:1},8,["modelValue"]),s[1]||(s[1]=v("p",{class:"demo-hint"},"禁用的标签无法聚焦或选中，键盘导航会自动跳过。",-1))]))}}),kT=`<script setup lang="ts">
import { MTabs, type TabItem, type TabKey } from 'anemia-ui'
import { ref } from 'vue'

const active = ref<TabKey>('overview')
const items: TabItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'billing', label: '账单（暂不可用）', disabled: true },
]
<\/script>

<template>
  <div class="demo-stack">
    <MTabs v-model="active" :items="items" aria-label="项目视图">
      <template #panel="{ item }">
        <p class="demo-hint">{{ item.label }} 面板</p>
      </template>
    </MTabs>
    <p class="demo-hint">禁用的标签无法聚焦或选中，键盘导航会自动跳过。</p>
  </div>
</template>
`,xT=`<script setup>
import { MTabs } from 'anemia-ui'
import { ref } from 'vue'
const active = ref('overview')
const items = [
  { key: 'overview', label: '概览' },
  { key: 'activity', label: '动态' },
  { key: 'billing', label: '账单（暂不可用）', disabled: true },
]
<\/script>

<template>
  <div class="demo-stack">
    <MTabs v-model="active" :items="items" aria-label="项目视图">
      <template #panel="{ item }">
        <p class="demo-hint">{{ item.label }} 面板</p>
      </template>
    </MTabs>
    <p class="demo-hint">禁用的标签无法聚焦或选中，键盘导航会自动跳过。</p>
  </div>
</template>
`,CT={class:"demo-stack"},BT={class:"demo-field"},$T={class:"demo-hint"},VT={class:"demo-field"},TT={class:"demo-hint"},IT=C({__name:"Sizes",setup(e){const t=A("one"),n=A("one"),o=[{key:"one",label:"Small"},{key:"two",label:"Large"}];return(s,a)=>(g(),y("div",CT,[v("div",BT,[a[2]||(a[2]=v("span",{class:"demo-label"},'size="small"',-1)),d(r(Yo),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),items:o,size:"small","aria-label":"小尺寸标签页"},{panel:f(({item:i})=>[v("p",$T,R(i.label)+" 面板",1)]),_:1},8,["modelValue"])]),v("div",VT,[a[3]||(a[3]=v("span",{class:"demo-label"},'size="large"',-1)),d(r(Yo),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),items:o,size:"large","aria-label":"大尺寸标签页"},{panel:f(({item:i})=>[v("p",TT,R(i.label)+" 面板",1)]),_:1},8,["modelValue"])])]))}}),ST=`<script setup lang="ts">
import { MTabs, type TabItem, type TabKey } from 'anemia-ui'
import { ref } from 'vue'

const smallActive = ref<TabKey>('one')
const largeActive = ref<TabKey>('one')
const items: TabItem[] = [
  { key: 'one', label: 'Small' },
  { key: 'two', label: 'Large' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">size="small"</span>
      <MTabs v-model="smallActive" :items="items" size="small" aria-label="小尺寸标签页">
        <template #panel="{ item }">
          <p class="demo-hint">{{ item.label }} 面板</p>
        </template>
      </MTabs>
    </div>

    <div class="demo-field">
      <span class="demo-label">size="large"</span>
      <MTabs v-model="largeActive" :items="items" size="large" aria-label="大尺寸标签页">
        <template #panel="{ item }">
          <p class="demo-hint">{{ item.label }} 面板</p>
        </template>
      </MTabs>
    </div>
  </div>
</template>
`,zT=`<script setup>
import { MTabs } from 'anemia-ui'
import { ref } from 'vue'
const smallActive = ref('one')
const largeActive = ref('one')
const items = [
  { key: 'one', label: 'Small' },
  { key: 'two', label: 'Large' },
]
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">size="small"</span>
      <MTabs v-model="smallActive" :items="items" size="small" aria-label="小尺寸标签页">
        <template #panel="{ item }">
          <p class="demo-hint">{{ item.label }} 面板</p>
        </template>
      </MTabs>
    </div>

    <div class="demo-field">
      <span class="demo-label">size="large"</span>
      <MTabs v-model="largeActive" :items="items" size="large" aria-label="大尺寸标签页">
        <template #panel="{ item }">
          <p class="demo-hint">{{ item.label }} 面板</p>
        </template>
      </MTabs>
    </div>
  </div>
</template>
`,AT={name:"tabs",category:"navigation",title:"Tabs 标签页",summary:"在同一区域内的多个视图之间切换，提供 tablist / tab / tabpanel 语义与键盘导航。",description:"标签页用于在并列视图之间切换，而不是用来表达步骤进度。MTabs 负责 tablist、方向键导航、选中状态与面板语义；面板内容通过 panel 插槽按当前项渲染。",status:"stable",since:"0.3.0",keywords:["tabs","标签页","切换","tablist","导航"],sections:[{id:"basic",title:"基础用法",description:"items 描述标签，panel 插槽根据当前项渲染面板内容。",demo:hT,code:yT,codeJs:bT},{id:"sizes",title:"尺寸",description:"尺寸只影响标签的字号与内边距，不改变键盘与语义行为。",demo:IT,code:ST,codeJs:zT},{id:"disabled",title:"禁用标签",description:"禁用的标签不可聚焦、不可选中，方向键与 Home / End 会自动跳过。",demo:wT,code:kT,codeJs:xT}],api:[{id:"tabs-api",title:"MTabs",props:[{name:"modelValue",type:"string | number | null",defaultValue:"null",description:"当前激活标签的 key；为 null 时回退到第一个可用标签。"},{name:"items",type:"TabItem[]",defaultValue:"[]",description:"标签定义，每项包含 key / label / disabled。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"标签字号与内边距档位。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"tablist 的无障碍名称。"},{name:"keepAlive",type:"boolean",defaultValue:"false",description:"为 true 时保留非激活面板（v-show 隐藏），而不是卸载。"}],events:[{name:"update:modelValue",type:"(key: TabKey) => void",description:"点击或键盘切换标签时触发，用于 v-model。"},{name:"change",type:"(key: TabKey, item: TabItem) => void",description:"激活标签变化时触发。"}],slots:[{name:"panel",type:"{ item: TabItem; index: number; active: boolean }",description:'面板内容；提供后会渲染 role="tabpanel" 容器。'}]}],notes:["items 中的 key 必须唯一；禁用项不会被聚焦或选中。","不提供 panel 插槽时，组件只渲染 tablist，面板由使用方自行渲染；此时不会输出 aria-controls。","键盘支持 ArrowLeft / ArrowRight 循环切换、Home / End 跳到首尾，并采用自动激活。","keepAlive 只影响挂载策略，不改变当前激活项或键盘行为。","标签页表达并列视图，不用于步骤条或页面主导航。"]},DT={class:"demo-stack"},ET={class:"demo-row"},PT={key:0,class:"demo-hint"},RT=C({__name:"Closable",setup(e){const t=A(["设计系统","Vue 3","TypeScript"]);function n(o){t.value=t.value.filter(s=>s!==o)}return(o,s)=>(g(),y("div",DT,[v("div",ET,[(g(!0),y(re,null,Ce(t.value,a=>(g(),ke(r(qe),{key:a,type:"primary",closable:"",onClose:i=>n(a)},{default:f(()=>[M(R(a),1)]),_:2},1032,["onClose"]))),128)),t.value.length===0?(g(),y("span",PT,"所有标签已移除。")):q("",!0)]),t.value.length===0?(g(),ke(r(I),{key:0,size:"small",onClick:s[0]||(s[0]=a=>t.value=["设计系统","Vue 3","TypeScript"])},{default:f(()=>[...s[1]||(s[1]=[M(" 重置示例 ",-1)])]),_:1})):q("",!0)]))}}),OT=`<script setup lang="ts">
import { MButton, MTag } from 'anemia-ui'
import { ref } from 'vue'

const tags = ref(['设计系统', 'Vue 3', 'TypeScript'])

function removeTag(tag: string): void {
  tags.value = tags.value.filter((item) => item !== tag)
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MTag v-for="tag in tags" :key="tag" type="primary" closable @close="removeTag(tag)">
        {{ tag }}
      </MTag>
      <span v-if="tags.length === 0" class="demo-hint">所有标签已移除。</span>
    </div>
    <MButton
      v-if="tags.length === 0"
      size="small"
      @click="tags = ['设计系统', 'Vue 3', 'TypeScript']"
    >
      重置示例
    </MButton>
  </div>
</template>
`,LT=`<script setup>
import { MButton, MTag } from 'anemia-ui'
import { ref } from 'vue'
const tags = ref(['设计系统', 'Vue 3', 'TypeScript'])
function removeTag(tag) {
  tags.value = tags.value.filter((item) => item !== tag)
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MTag v-for="tag in tags" :key="tag" type="primary" closable @close="removeTag(tag)">
        {{ tag }}
      </MTag>
      <span v-if="tags.length === 0" class="demo-hint">所有标签已移除。</span>
    </div>
    <MButton
      v-if="tags.length === 0"
      size="small"
      @click="tags = ['设计系统', 'Vue 3', 'TypeScript']"
    >
      重置示例
    </MButton>
  </div>
</template>
`,FT=C({__name:"CustomColor",setup(e){return(t,n)=>(g(),y(re,null,[d(r(qe),{color:"#0f766e"},{default:f(()=>[...n[0]||(n[0]=[M("Teal",-1)])]),_:1}),d(r(qe),{color:"#b45309"},{default:f(()=>[...n[1]||(n[1]=[M("Amber",-1)])]),_:1}),d(r(qe),{color:"#7c3aed"},{default:f(()=>[...n[2]||(n[2]=[M("Violet",-1)])]),_:1}),d(r(qe),{color:"#be123c",size:"large"},{default:f(()=>[...n[3]||(n[3]=[M("Rose",-1)])]),_:1})],64))}}),NT=`<script setup lang="ts">
import { MTag } from 'anemia-ui'
<\/script>

<template>
  <MTag color="#0f766e">Teal</MTag>
  <MTag color="#b45309">Amber</MTag>
  <MTag color="#7c3aed">Violet</MTag>
  <MTag color="#be123c" size="large">Rose</MTag>
</template>
`,JT=`<script setup>
import { MTag } from 'anemia-ui'
<\/script>

<template>
  <MTag color="#0f766e">Teal</MTag>
  <MTag color="#b45309">Amber</MTag>
  <MTag color="#7c3aed">Violet</MTag>
  <MTag color="#be123c" size="large">Rose</MTag>
</template>
`,GT=C({__name:"Sizes",setup(e){return(t,n)=>(g(),y(re,null,[d(r(qe),{size:"small",type:"primary"},{default:f(()=>[...n[0]||(n[0]=[M("Small",-1)])]),_:1}),d(r(qe),{size:"medium",type:"primary"},{default:f(()=>[...n[1]||(n[1]=[M("Medium",-1)])]),_:1}),d(r(qe),{size:"large",type:"primary"},{default:f(()=>[...n[2]||(n[2]=[M("Large",-1)])]),_:1})],64))}}),UT=`<script setup lang="ts">
import { MTag } from 'anemia-ui'
<\/script>

<template>
  <MTag size="small" type="primary">Small</MTag>
  <MTag size="medium" type="primary">Medium</MTag>
  <MTag size="large" type="primary">Large</MTag>
</template>
`,HT=`<script setup>
import { MTag } from 'anemia-ui'
<\/script>

<template>
  <MTag size="small" type="primary">Small</MTag>
  <MTag size="medium" type="primary">Medium</MTag>
  <MTag size="large" type="primary">Large</MTag>
</template>
`,jT=C({__name:"Types",setup(e){return(t,n)=>(g(),y(re,null,[d(r(qe),null,{default:f(()=>[...n[0]||(n[0]=[M("Default",-1)])]),_:1}),d(r(qe),{type:"primary"},{default:f(()=>[...n[1]||(n[1]=[M("Primary",-1)])]),_:1}),d(r(qe),{type:"success"},{default:f(()=>[...n[2]||(n[2]=[M("Success",-1)])]),_:1}),d(r(qe),{type:"warning"},{default:f(()=>[...n[3]||(n[3]=[M("Warning",-1)])]),_:1}),d(r(qe),{type:"danger"},{default:f(()=>[...n[4]||(n[4]=[M("Danger",-1)])]),_:1}),d(r(qe),{type:"info"},{default:f(()=>[...n[5]||(n[5]=[M("Info",-1)])]),_:1})],64))}}),WT=`<script setup lang="ts">
import { MTag } from 'anemia-ui'
<\/script>

<template>
  <MTag>Default</MTag>
  <MTag type="primary">Primary</MTag>
  <MTag type="success">Success</MTag>
  <MTag type="warning">Warning</MTag>
  <MTag type="danger">Danger</MTag>
  <MTag type="info">Info</MTag>
</template>
`,qT=`<script setup>
import { MTag } from 'anemia-ui'
<\/script>

<template>
  <MTag>Default</MTag>
  <MTag type="primary">Primary</MTag>
  <MTag type="success">Success</MTag>
  <MTag type="warning">Warning</MTag>
  <MTag type="danger">Danger</MTag>
  <MTag type="info">Info</MTag>
</template>
`,KT={name:"tag",category:"display",title:"Tag 标签",summary:"用紧凑的标签表达分类、状态或可移除的筛选项。",description:"标签用于表达短文本元信息。语义状态应优先使用内置类型，让颜色与对比度跟随主题；color 仅作为产品自定义标签的受控扩展，不应替代状态类型。",status:"stable",since:"0.1.0",keywords:["tag","标签","状态","分类","筛选项"],sections:[{id:"types",title:"标签类型",description:"default 用于中性分类；success / warning / danger / info 表达状态。",demo:jT,code:WT,codeJs:qT},{id:"sizes",title:"尺寸",description:"三种尺寸分别适配紧凑列表、常规内容与标题区域。",demo:GT,code:UT,codeJs:HT},{id:"closable",title:"可关闭标签",description:"closable 只负责触发 close 事件，是否移除由父级决定；这避免组件与业务状态重复。",demo:RT,code:OT,codeJs:LT},{id:"custom-color",title:"自定义颜色",description:"color 接受任意 CSS 颜色，组件据此派生柔和的背景与边框；请确保前景对比度符合可读性要求。",demo:FT,code:NT,codeJs:JT}],api:[{id:"tag-api",title:"MTag",props:[{name:"type",type:"'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",defaultValue:"'default'",description:"语义类型，决定前景与柔和背景。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"标签尺寸。"},{name:"closable",type:"boolean",defaultValue:"false",description:"显示关闭按钮。"},{name:"color",type:"string",defaultValue:"—",description:"自定义 CSS 颜色，派生背景与边框。"},{name:"closeLabel",type:"string",defaultValue:"'移除标签'",description:"关闭按钮的无障碍标签。"}],events:[{name:"close",type:"(event: MouseEvent) => void",description:"点击关闭按钮时触发；组件自身不会移除。"}],slots:[{name:"default",type:"—",description:"标签内容。"}]}],notes:["closable 仅触发 close 事件，父级需要通过 v-if 或数组过滤移除标签。","自定义 color 派生背景使用 color-mix()，需要现代浏览器支持。","自定义颜色时请确认文字与背景对比度，组件不会自动计算可读性。","标签内容应保持短小；长文本会被省略而不是换行。"]},QT={class:"demo-stack"},YT={class:"demo-hint"},XT=C({__name:"Basic",setup(e){const t=A("");return(n,o)=>(g(),y("div",QT,[d(r(Zn),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),"aria-label":"个人简介",placeholder:"介绍一下你自己…",rows:4,maxlength:80,"show-count":""},null,8,["modelValue"]),v("p",YT,"已输入 "+R(t.value.length)+" 个字符，内容完全由父级状态控制。",1)]))}}),ZT=`<script setup lang="ts">
import { MTextarea } from 'anemia-ui'
import { ref } from 'vue'

const bio = ref('')
<\/script>

<template>
  <div class="demo-stack">
    <MTextarea
      v-model="bio"
      aria-label="个人简介"
      placeholder="介绍一下你自己…"
      :rows="4"
      :maxlength="80"
      show-count
    />
    <p class="demo-hint">已输入 {{ bio.length }} 个字符，内容完全由父级状态控制。</p>
  </div>
</template>
`,eI=`<script setup>
import { MTextarea } from 'anemia-ui'
import { ref } from 'vue'
const bio = ref('')
<\/script>

<template>
  <div class="demo-stack">
    <MTextarea
      v-model="bio"
      aria-label="个人简介"
      placeholder="介绍一下你自己…"
      :rows="4"
      :maxlength="80"
      show-count
    />
    <p class="demo-hint">已输入 {{ bio.length }} 个字符，内容完全由父级状态控制。</p>
  </div>
</template>
`,tI={class:"demo-stack"},nI={class:"demo-field"},oI={class:"demo-field"},sI=C({__name:"Sizes",setup(e){const t=A("small 尺寸、两行高度"),n=A("large 尺寸、四行高度，适合较长的说明文字。");return(o,s)=>(g(),y("div",tI,[v("div",nI,[s[2]||(s[2]=v("span",{class:"demo-label"},"small",-1)),d(r(Zn),{modelValue:t.value,"onUpdate:modelValue":s[0]||(s[0]=a=>t.value=a),size:"small",rows:2,"aria-label":"小尺寸文本域"},null,8,["modelValue"])]),v("div",oI,[s[3]||(s[3]=v("span",{class:"demo-label"},"large",-1)),d(r(Zn),{modelValue:n.value,"onUpdate:modelValue":s[1]||(s[1]=a=>n.value=a),size:"large",rows:4,"aria-label":"大尺寸文本域"},null,8,["modelValue"])])]))}}),aI=`<script setup lang="ts">
import { MTextarea } from 'anemia-ui'
import { ref } from 'vue'

const compact = ref('small 尺寸、两行高度')
const roomy = ref('large 尺寸、四行高度，适合较长的说明文字。')
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MTextarea v-model="compact" size="small" :rows="2" aria-label="小尺寸文本域" />
    </div>

    <div class="demo-field">
      <span class="demo-label">large</span>
      <MTextarea v-model="roomy" size="large" :rows="4" aria-label="大尺寸文本域" />
    </div>
  </div>
</template>
`,iI=`<script setup>
import { MTextarea } from 'anemia-ui'
import { ref } from 'vue'
const compact = ref('small 尺寸、两行高度')
const roomy = ref('large 尺寸、四行高度，适合较长的说明文字。')
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <span class="demo-label">small</span>
      <MTextarea v-model="compact" size="small" :rows="2" aria-label="小尺寸文本域" />
    </div>

    <div class="demo-field">
      <span class="demo-label">large</span>
      <MTextarea v-model="roomy" size="large" :rows="4" aria-label="大尺寸文本域" />
    </div>
  </div>
</template>
`,lI={class:"demo-stack"},rI=C({__name:"States",setup(e){const t=A("内容过短"),n=A("不可编辑的内容"),o=A("只读内容，仍可聚焦与复制");return(s,a)=>(g(),y("div",lI,[d(r(Zn),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=i=>t.value=i),"error-message":"至少输入 20 个字符","aria-label":"错误示例",rows:3},null,8,["modelValue"]),d(r(Zn),{modelValue:n.value,"onUpdate:modelValue":a[1]||(a[1]=i=>n.value=i),disabled:"","aria-label":"禁用示例",rows:2},null,8,["modelValue"]),d(r(Zn),{modelValue:o.value,"onUpdate:modelValue":a[2]||(a[2]=i=>o.value=i),readonly:"","aria-label":"只读示例",rows:2},null,8,["modelValue"])]))}}),dI=`<script setup lang="ts">
import { MTextarea } from 'anemia-ui'
import { ref } from 'vue'

const message = ref('内容过短')
const disabled = ref('不可编辑的内容')
const readonly = ref('只读内容，仍可聚焦与复制')
<\/script>

<template>
  <div class="demo-stack">
    <MTextarea
      v-model="message"
      error-message="至少输入 20 个字符"
      aria-label="错误示例"
      :rows="3"
    />

    <MTextarea v-model="disabled" disabled aria-label="禁用示例" :rows="2" />

    <MTextarea v-model="readonly" readonly aria-label="只读示例" :rows="2" />
  </div>
</template>
`,cI=`<script setup>
import { MTextarea } from 'anemia-ui'
import { ref } from 'vue'
const message = ref('内容过短')
const disabled = ref('不可编辑的内容')
const readonly = ref('只读内容，仍可聚焦与复制')
<\/script>

<template>
  <div class="demo-stack">
    <MTextarea
      v-model="message"
      error-message="至少输入 20 个字符"
      aria-label="错误示例"
      :rows="3"
    />

    <MTextarea v-model="disabled" disabled aria-label="禁用示例" :rows="2" />

    <MTextarea v-model="readonly" readonly aria-label="只读示例" :rows="2" />
  </div>
</template>
`,uI={name:"textarea",category:"basic",title:"Textarea 文本域",summary:"多行文本输入，支持尺寸、行数、字数统计、错误说明与原生 resize。",description:"文本域用于输入较长的文本。MTextarea 直接渲染原生 textarea，统一了尺寸、错误提示、字符计数与禁用/只读状态，值始终是字符串。",status:"stable",since:"0.2.0",keywords:["textarea","文本域","多行输入","字数","resize"],sections:[{id:"basic",title:"基础用法",description:"v-model 绑定字符串；rows 控制初始高度，show-count 显示实时字数。",demo:XT,code:ZT,codeJs:eI},{id:"sizes",title:"尺寸",description:"尺寸统一为 small / medium / large，只影响字号、内边距与最小高度。",demo:sI,code:aI,codeJs:iI},{id:"states",title:"错误、禁用与只读",description:"errorMessage 会同时设置 aria-invalid 与 aria-describedby；禁用阻止交互，只读仍可聚焦与复制。",demo:rI,code:dI,codeJs:cI}],api:[{id:"textarea-api",title:"MTextarea",props:[{name:"modelValue",type:"string",defaultValue:"''",description:"绑定的文本值，始终是字符串。"},{name:"size",type:"'small' | 'medium' | 'large'",defaultValue:"'medium'",description:"字号、内边距与最小高度档位。"},{name:"placeholder",type:"string",defaultValue:"—",description:"占位文本。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用状态，阻止输入与 v-model 更新。"},{name:"readonly",type:"boolean",defaultValue:"false",description:"只读状态，允许聚焦与复制但不接受修改。"},{name:"rows",type:"number",defaultValue:"3",description:"原生 rows，决定初始可见行数。"},{name:"maxlength",type:"number",defaultValue:"—",description:"原生最大字符数。"},{name:"showCount",type:"boolean",defaultValue:"false",description:"显示字符计数，设置 maxlength 时同时显示上限。"},{name:"resize",type:"'none' | 'vertical' | 'horizontal' | 'both'",defaultValue:"'vertical'",description:"浏览器原生 resize 行为。"},{name:"error",type:"boolean",defaultValue:"false",description:"错误视觉状态。"},{name:"errorMessage",type:"string",defaultValue:"—",description:"错误说明，同时用于 aria-describedby。"},{name:"name",type:"string",defaultValue:"—",description:"原生表单字段名。"},{name:"id",type:"string",defaultValue:"—",description:"原生 textarea id，缺省时自动生成。"},{name:"ariaLabel",type:"string",defaultValue:"—",description:"没有可见标签时的无障碍名称。"}],events:[{name:"update:modelValue",type:"(value: string) => void",description:"输入时触发，用于 v-model。"},{name:"input",type:"(value: string, nativeEvent: Event) => void",description:"原生 input 事件。"},{name:"change",type:"(value: string, nativeEvent: Event) => void",description:"原生 change 事件。"},{name:"focus",type:"(nativeEvent: FocusEvent) => void",description:"聚焦时触发。"},{name:"blur",type:"(nativeEvent: FocusEvent) => void",description:"失焦时触发。"}]}],notes:["v-model 只接受字符串，不做数字或富文本转换。","showCount 统计的是字符串 UTF-16 长度，与原生 maxlength 的计算方式一致。","错误说明通过 aria-describedby 关联，仅设置 error 而不提供 errorMessage 时没有可读的错误文本。","需要自由调整宽高时使用 resize；none 适合固定布局，vertical 是默认的稳妥选择。","多行文本的溢出由原生 textarea 处理，不需要额外的滚动容器。"]},pI={class:"demo-stack text-links"},mI=C({__name:"Link",setup(e){return(t,n)=>(g(),y("div",pI,[d(r(wt),null,{default:f(()=>[n[2]||(n[2]=M(" 这是一段正文，其中包含 ",-1)),d(r(wt),{link:"",href:"https://example.com",target:"_blank"},{default:f(()=>[...n[0]||(n[0]=[M("外部链接",-1)])]),_:1}),n[3]||(n[3]=M(" 与 ",-1)),d(r(wt),{link:"",href:"#api"},{default:f(()=>[...n[1]||(n[1]=[M("文档锚点",-1)])]),_:1}),n[4]||(n[4]=M(" 。 ",-1))]),_:1}),d(r(wt),{as:"p",block:""},{default:f(()=>[...n[5]||(n[5]=[M(" 使用 block 渲染为独立段落，默认标签会从 span 切换为 p，保留语义与布局。 ",-1)])]),_:1}),d(r(wt),{as:"a",href:"https://example.com",target:"_blank",block:""},{default:f(()=>[...n[6]||(n[6]=[M(' 直接使用 as="a" 也可以获得链接样式与安全的 rel。 ',-1)])]),_:1})]))}}),fI=de(mI,[["__scopeId","data-v-d5be57b1"]]),vI=`<script setup lang="ts">
import { MText } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack text-links">
    <MText>
      这是一段正文，其中包含
      <MText link href="https://example.com" target="_blank">外部链接</MText>
      与
      <MText link href="#api">文档锚点</MText>
      。
    </MText>

    <MText as="p" block>
      使用 block 渲染为独立段落，默认标签会从 span 切换为 p，保留语义与布局。
    </MText>

    <MText as="a" href="https://example.com" target="_blank" block>
      直接使用 as="a" 也可以获得链接样式与安全的 rel。
    </MText>
  </div>
</template>

<style scoped>
.text-links {
  gap: 14px;
}
</style>
`,gI=`<script setup>
import { MText } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack text-links">
    <MText>
      这是一段正文，其中包含
      <MText link href="https://example.com" target="_blank">外部链接</MText>
      与
      <MText link href="#api">文档锚点</MText>
      。
    </MText>

    <MText as="p" block>
      使用 block 渲染为独立段落，默认标签会从 span 切换为 p，保留语义与布局。
    </MText>

    <MText as="a" href="https://example.com" target="_blank" block>
      直接使用 as="a" 也可以获得链接样式与安全的 rel。
    </MText>
  </div>
</template>

<style scoped>
.text-links {
  gap: 14px;
}
</style>
`,hI={class:"demo-stack text-ellipsis"},yI={class:"text-ellipsis__box"},bI={class:"text-ellipsis__box"},Wl="Anemia UI 的文本组件保持轻量，却覆盖标题、正文、描述、链接与截断等常见场景。当容器宽度有限时，可以通过 ellipsis 控制单行省略，或通过 lines 指定多行截断。",MI=C({__name:"Ellipsis",setup(e){return(t,n)=>(g(),y("div",hI,[v("div",yI,[d(r(wt),{block:"",ellipsis:""},{default:f(()=>[M(R(Wl))]),_:1})]),v("div",bI,[d(r(wt),{block:"",ellipsis:"",lines:2},{default:f(()=>[M(R(Wl))]),_:1})]),d(r(wt),{link:"",ellipsis:"",href:"#api",class:"text-ellipsis__inline"},{default:f(()=>[...n[0]||(n[0]=[M(" 单行内联链接也会在容器边界处省略 ",-1)])]),_:1})]))}}),_I=de(MI,[["__scopeId","data-v-29e9fa7e"]]),wI=`<script setup lang="ts">
import { MText } from 'anemia-ui'

const longText =
  'Anemia UI 的文本组件保持轻量，却覆盖标题、正文、描述、链接与截断等常见场景。' +
  '当容器宽度有限时，可以通过 ellipsis 控制单行省略，或通过 lines 指定多行截断。'
<\/script>

<template>
  <div class="demo-stack text-ellipsis">
    <div class="text-ellipsis__box">
      <MText block ellipsis>{{ longText }}</MText>
    </div>

    <div class="text-ellipsis__box">
      <MText block ellipsis :lines="2">{{ longText }}</MText>
    </div>

    <MText link ellipsis href="#api" class="text-ellipsis__inline">
      单行内联链接也会在容器边界处省略
    </MText>
  </div>
</template>

<style scoped>
.text-ellipsis {
  gap: 12px;
}

.text-ellipsis__box {
  max-width: 420px;
  padding: 12px 14px;
  border: 1px solid var(--m-color-border);
  border-radius: var(--m-radius-md);
  background-color: var(--m-color-bg-container);
}

.text-ellipsis__inline {
  max-width: 280px;
}
</style>
`,kI=`<script setup>
import { MText } from 'anemia-ui'
const longText =
  'Anemia UI 的文本组件保持轻量，却覆盖标题、正文、描述、链接与截断等常见场景。' +
  '当容器宽度有限时，可以通过 ellipsis 控制单行省略，或通过 lines 指定多行截断。'
<\/script>

<template>
  <div class="demo-stack text-ellipsis">
    <div class="text-ellipsis__box">
      <MText block ellipsis>{{ longText }}</MText>
    </div>

    <div class="text-ellipsis__box">
      <MText block ellipsis :lines="2">{{ longText }}</MText>
    </div>

    <MText link ellipsis href="#api" class="text-ellipsis__inline">
      单行内联链接也会在容器边界处省略
    </MText>
  </div>
</template>

<style scoped>
.text-ellipsis {
  gap: 12px;
}

.text-ellipsis__box {
  max-width: 420px;
  padding: 12px 14px;
  border: 1px solid var(--m-color-border);
  border-radius: var(--m-radius-md);
  background-color: var(--m-color-bg-container);
}

.text-ellipsis__inline {
  max-width: 280px;
}
</style>
`,xI={class:"demo-stack text-variants"},CI=C({__name:"Variants",setup(e){return(t,n)=>(g(),y("div",xI,[d(r(wt),{variant:"title"},{default:f(()=>[...n[0]||(n[0]=[M("标题 Title",-1)])]),_:1}),d(r(wt),{variant:"subtitle"},{default:f(()=>[...n[1]||(n[1]=[M("副标题 Subtitle",-1)])]),_:1}),d(r(wt),{variant:"body"},{default:f(()=>[...n[2]||(n[2]=[M(" 正文用于承载段落内容。MText 负责排版语义，不引入额外的间距或容器。 ",-1)])]),_:1}),d(r(wt),{variant:"description"},{default:f(()=>[...n[3]||(n[3]=[M(" 描述文字适合辅助说明、表单项提示与次要信息，默认使用次级文字色。 ",-1)])]),_:1})]))}}),BI=de(CI,[["__scopeId","data-v-5826dca7"]]),$I=`<script setup lang="ts">
import { MText } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack text-variants">
    <MText variant="title">标题 Title</MText>
    <MText variant="subtitle">副标题 Subtitle</MText>
    <MText variant="body">
      正文用于承载段落内容。MText 负责排版语义，不引入额外的间距或容器。
    </MText>
    <MText variant="description">
      描述文字适合辅助说明、表单项提示与次要信息，默认使用次级文字色。
    </MText>
  </div>
</template>

<style scoped>
.text-variants {
  gap: 10px;
}
</style>
`,VI=`<script setup>
import { MText } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack text-variants">
    <MText variant="title">标题 Title</MText>
    <MText variant="subtitle">副标题 Subtitle</MText>
    <MText variant="body">
      正文用于承载段落内容。MText 负责排版语义，不引入额外的间距或容器。
    </MText>
    <MText variant="description">
      描述文字适合辅助说明、表单项提示与次要信息，默认使用次级文字色。
    </MText>
  </div>
</template>

<style scoped>
.text-variants {
  gap: 10px;
}
</style>
`,TI={name:"text",category:"display",title:"Text 文本",summary:"轻量的排版文本组件，覆盖标题、副标题、正文、描述、链接与截断。",description:"MText 用来替代分散的 span、p 与 a 标签：variant 决定排版层级，tone 调整语义颜色，block 与 as 控制布局和语义，ellipsis / lines 处理溢出。它不包裹额外容器，也不强制外边距。",status:"stable",since:"0.5.0",keywords:["text","文本","标题","正文","链接","省略","typography"],sections:[{id:"variants",title:"排版层级",description:"variant 提供标题、副标题、正文与描述四种层级；tone 可覆盖语义颜色。",demo:BI,code:$I,codeJs:VI},{id:"link",title:"链接与布局",description:"link 或 href 生成链接样式；block 切换为块级，as 可保留标题等语义标签。",demo:fI,code:vI,codeJs:gI},{id:"ellipsis",title:"单行与多行省略",description:"ellipsis 默认单行省略，lines 大于 1 时使用多行 clamp；需要容器提供宽度约束。",demo:_I,code:wI,codeJs:kI}],api:[{id:"text-api",title:"MText",props:[{name:"variant",type:"'title' | 'subtitle' | 'body' | 'description' | 'custom'",defaultValue:"'body'",description:"排版层级；custom 移除内置字号、字重与颜色。"},{name:"tone",type:"'primary' | 'secondary' | 'tertiary' | 'danger' | 'success' | 'warning' | 'inherit'",defaultValue:"—",description:"语义颜色，覆盖 variant 的默认颜色。"},{name:"as",type:"string",defaultValue:"—",description:"渲染标签；默认链接为 a、块级为 p、其余为 span。"},{name:"block",type:"boolean",defaultValue:"false",description:"使用块级布局，默认标签变为 p。"},{name:"link",type:"boolean",defaultValue:"false",description:"应用链接样式；默认标签变为 a。"},{name:"href",type:"string",defaultValue:"—",description:"链接地址。"},{name:"target",type:"string",defaultValue:"—",description:"链接 target。"},{name:"rel",type:"string",defaultValue:"—",description:'链接 rel；target="_blank" 时默认 noopener noreferrer。'},{name:"ellipsis",type:"boolean",defaultValue:"false",description:"开启溢出省略。"},{name:"lines",type:"number",defaultValue:"1",description:"省略的最大行数；大于 1 时使用多行 clamp。"}],slots:[{name:"default",type:"—",description:"文本内容，可包含行内元素。"}]}],notes:["MText 不包裹额外容器，也不提供默认外边距；排版间距应交给父级布局。","省略需要宽度约束：块级文本受限父容器宽度，内联文本需设置 max-width 或所在容器宽度。","多行省略基于 -webkit-line-clamp，现代浏览器一致；降级时仍会隐藏溢出内容。","链接默认使用 a 标签；若通过 as 改为其他标签，请自行保证可访问性与键盘行为。",'variant="custom" 只保留基础重置，适合完全由使用方接管字体的场景；可通过 class、CSS Variables 或 :deep() 继续扩展，不需要 !important。']},II={class:"demo-row"},SI=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",II,[d(r(I),{size:"small",onClick:n[0]||(n[0]=o=>r(tt).success("保存成功"))},{default:f(()=>[...n[4]||(n[4]=[M("成功",-1)])]),_:1}),d(r(I),{size:"small",onClick:n[1]||(n[1]=o=>r(tt).info("已加入队列"))},{default:f(()=>[...n[5]||(n[5]=[M("信息",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:n[2]||(n[2]=o=>r(tt).warning("网络较慢"))},{default:f(()=>[...n[6]||(n[6]=[M("警告",-1)])]),_:1}),d(r(I),{size:"small",type:"danger",onClick:n[3]||(n[3]=o=>r(tt).error("保存失败"))},{default:f(()=>[...n[7]||(n[7]=[M("错误",-1)])]),_:1})]))}}),zI=`<script setup lang="ts">
import { MButton, toast } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="toast.success('保存成功')">成功</MButton>
    <MButton size="small" @click="toast.info('已加入队列')">信息</MButton>
    <MButton size="small" type="outline" @click="toast.warning('网络较慢')">警告</MButton>
    <MButton size="small" type="danger" @click="toast.error('保存失败')">错误</MButton>
  </div>
</template>
`,AI=`<script setup>
import { MButton, toast } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="toast.success('保存成功')">成功</MButton>
    <MButton size="small" @click="toast.info('已加入队列')">信息</MButton>
    <MButton size="small" type="outline" @click="toast.warning('网络较慢')">警告</MButton>
    <MButton size="small" type="danger" @click="toast.error('保存失败')">错误</MButton>
  </div>
</template>
`,DI={class:"demo-stack"},EI={class:"demo-row"},PI={class:"demo-hint"},RI=C({__name:"Configure",setup(e){const{toasts:t,queuedToasts:n}=ac();function o(){tt.configure({maxCount:2,maxQueue:5,duration:6e3}),tt.info("已切换为紧凑配置：最多 2 条，队列 5 条，默认 6 秒")}function s(){tt.configure({maxCount:5,maxQueue:20,duration:3e3}),tt.info("已恢复默认配置")}return yt(()=>{tt.configure({maxCount:5,maxQueue:20,duration:3e3})}),(a,i)=>(g(),y("div",DI,[v("div",EI,[d(r(I),{size:"small",onClick:o},{default:f(()=>[...i[1]||(i[1]=[M("应用紧凑配置",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:s},{default:f(()=>[...i[2]||(i[2]=[M("恢复默认",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:i[0]||(i[0]=l=>r(tt).clear())},{default:f(()=>[...i[3]||(i[3]=[M("全部清除",-1)])]),_:1})]),v("p",PI," 当前显示 "+R(r(t).length)+" 条，等待 "+R(r(n).length)+" 条。configure 会同时调整 最大显示数量、内存队列上限与默认显示时长，之后入队的通知立即生效。 ",1)]))}}),OI=`<script setup lang="ts">
import { onBeforeUnmount } from 'vue'

import { MButton, toast, useToast } from 'anemia-ui'

const { toasts, queuedToasts } = useToast()

function applyCompact(): void {
  toast.configure({ maxCount: 2, maxQueue: 5, duration: 6000 })
  toast.info('已切换为紧凑配置：最多 2 条，队列 5 条，默认 6 秒')
}

function reset(): void {
  toast.configure({ maxCount: 5, maxQueue: 20, duration: 3000 })
  toast.info('已恢复默认配置')
}

// Keep the documentation site on the library defaults after leaving the page.
onBeforeUnmount(() => {
  toast.configure({ maxCount: 5, maxQueue: 20, duration: 3000 })
})
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="applyCompact">应用紧凑配置</MButton>
      <MButton size="small" type="outline" @click="reset">恢复默认</MButton>
      <MButton size="small" type="ghost" @click="toast.clear()">全部清除</MButton>
    </div>
    <p class="demo-hint">
      当前显示 {{ toasts.length }} 条，等待 {{ queuedToasts.length }} 条。configure 会同时调整
      最大显示数量、内存队列上限与默认显示时长，之后入队的通知立即生效。
    </p>
  </div>
</template>
`,LI=`<script setup>
import { onBeforeUnmount } from 'vue'
import { MButton, toast, useToast } from 'anemia-ui'
const { toasts, queuedToasts } = useToast()
function applyCompact() {
  toast.configure({ maxCount: 2, maxQueue: 5, duration: 6000 })
  toast.info('已切换为紧凑配置：最多 2 条，队列 5 条，默认 6 秒')
}
function reset() {
  toast.configure({ maxCount: 5, maxQueue: 20, duration: 3000 })
  toast.info('已恢复默认配置')
}
// Keep the documentation site on the library defaults after leaving the page.
onBeforeUnmount(() => {
  toast.configure({ maxCount: 5, maxQueue: 20, duration: 3000 })
})
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="applyCompact">应用紧凑配置</MButton>
      <MButton size="small" type="outline" @click="reset">恢复默认</MButton>
      <MButton size="small" type="ghost" @click="toast.clear()">全部清除</MButton>
    </div>
    <p class="demo-hint">
      当前显示 {{ toasts.length }} 条，等待 {{ queuedToasts.length }} 条。configure 会同时调整
      最大显示数量、内存队列上限与默认显示时长，之后入队的通知立即生效。
    </p>
  </div>
</template>
`,FI={class:"demo-row"},NI=C({__name:"Durations",setup(e){function t(){tt.warning("请检查网络连接后重试",{title:"连接已断开",duration:0,closable:!0})}return(n,o)=>(g(),y("div",FI,[d(r(I),{size:"small",onClick:t},{default:f(()=>[...o[2]||(o[2]=[M("常驻通知",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:o[0]||(o[0]=s=>r(tt).info("3 秒后自动关闭"))},{default:f(()=>[...o[3]||(o[3]=[M(" 自动关闭 ",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:o[1]||(o[1]=s=>r(tt).clear())},{default:f(()=>[...o[4]||(o[4]=[M("全部清除",-1)])]),_:1})]))}}),JI=`<script setup lang="ts">
import { MButton, toast } from 'anemia-ui'

function persistent(): void {
  toast.warning('请检查网络连接后重试', {
    title: '连接已断开',
    duration: 0,
    closable: true,
  })
}
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="persistent">常驻通知</MButton>
    <MButton size="small" type="outline" @click="toast.info('3 秒后自动关闭')"> 自动关闭 </MButton>
    <MButton size="small" type="ghost" @click="toast.clear()">全部清除</MButton>
  </div>
</template>
`,GI=`<script setup>
import { MButton, toast } from 'anemia-ui'
function persistent() {
  toast.warning('请检查网络连接后重试', {
    title: '连接已断开',
    duration: 0,
    closable: true,
  })
}
<\/script>

<template>
  <div class="demo-row">
    <MButton size="small" @click="persistent">常驻通知</MButton>
    <MButton size="small" type="outline" @click="toast.info('3 秒后自动关闭')"> 自动关闭 </MButton>
    <MButton size="small" type="ghost" @click="toast.clear()">全部清除</MButton>
  </div>
</template>
`,UI={class:"demo-stack"},HI={class:"demo-row"},jI={class:"demo-hint"},WI=C({__name:"Queue",setup(e){const{toasts:t,queuedToasts:n}=ac(),o=w(()=>t.value.length);function s(){for(let i=0;i<10;i+=1)tt.info(`并发通知 ${i+1}`,{duration:1800+i*400})}function a(){tt.error("紧急：保存失败，请重试",{title:"需要立即处理",duration:0,closable:!0,priority:"high"})}return(i,l)=>(g(),y("div",UI,[v("div",HI,[d(r(I),{size:"small",onClick:s},{default:f(()=>[...l[1]||(l[1]=[M("连续触发 10 条",-1)])]),_:1}),d(r(I),{size:"small",type:"danger",onClick:a},{default:f(()=>[...l[2]||(l[2]=[M("紧急错误插队",-1)])]),_:1}),d(r(I),{size:"small",type:"ghost",onClick:l[0]||(l[0]=c=>r(tt).clear())},{default:f(()=>[...l[3]||(l[3]=[M("全部清除",-1)])]),_:1})]),v("p",jI," 当前显示 "+R(o.value)+" 条，等待 "+R(r(n).length)+" 条。默认最多同时显示 5 条，队列上限 20 条；每条关闭后才补充下一条。 ",1)]))}}),qI=`<script setup lang="ts">
import { computed } from 'vue'

import { MButton, toast, useToast } from 'anemia-ui'

const { toasts, queuedToasts } = useToast()
const visibleCount = computed(() => toasts.value.length)

function burst(): void {
  for (let index = 0; index < 10; index += 1) {
    // 递增时长便于观察“走一条、进一条”；等待中的通知不会开始倒计时。
    toast.info(\`并发通知 \${index + 1}\`, { duration: 1800 + index * 400 })
  }
}

function urgent(): void {
  toast.error('紧急：保存失败，请重试', {
    title: '需要立即处理',
    duration: 0,
    closable: true,
    priority: 'high',
  })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="burst">连续触发 10 条</MButton>
      <MButton size="small" type="danger" @click="urgent">紧急错误插队</MButton>
      <MButton size="small" type="ghost" @click="toast.clear()">全部清除</MButton>
    </div>
    <p class="demo-hint">
      当前显示 {{ visibleCount }} 条，等待 {{ queuedToasts.length }} 条。默认最多同时显示 5
      条，队列上限 20 条；每条关闭后才补充下一条。
    </p>
  </div>
</template>
`,KI=`<script setup>
import { computed } from 'vue'
import { MButton, toast, useToast } from 'anemia-ui'
const { toasts, queuedToasts } = useToast()
const visibleCount = computed(() => toasts.value.length)
function burst() {
  for (let index = 0; index < 10; index += 1) {
    // 递增时长便于观察“走一条、进一条”；等待中的通知不会开始倒计时。
    toast.info(\`并发通知 \${index + 1}\`, { duration: 1800 + index * 400 })
  }
}
function urgent() {
  toast.error('紧急：保存失败，请重试', {
    title: '需要立即处理',
    duration: 0,
    closable: true,
    priority: 'high',
  })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="burst">连续触发 10 条</MButton>
      <MButton size="small" type="danger" @click="urgent">紧急错误插队</MButton>
      <MButton size="small" type="ghost" @click="toast.clear()">全部清除</MButton>
    </div>
    <p class="demo-hint">
      当前显示 {{ visibleCount }} 条，等待 {{ queuedToasts.length }} 条。默认最多同时显示 5
      条，队列上限 20 条；每条关闭后才补充下一条。
    </p>
  </div>
</template>
`,QI={class:"demo-stack"},YI={class:"demo-row"},XI=C({__name:"Rich",setup(e){const t=C({name:"StatusContent",setup(){return()=>et("span",[et("strong","同步完成"),et("span"," · 3 个文件已更新")])}});function n(){tt.success(et("span",[et("strong","部署成功")," · 用时 1 分 12 秒"]),{title:et("span","构建 #128")})}function o(){tt.show({message:t,showIcon:!1,duration:4e3,closable:!0})}return(s,a)=>(g(),y("div",QI,[v("div",YI,[d(r(I),{size:"small",onClick:n},{default:f(()=>[...a[0]||(a[0]=[M("h() 渲染内容",-1)])]),_:1}),d(r(I),{size:"small",type:"outline",onClick:o},{default:f(()=>[...a[1]||(a[1]=[M("组件内容 + 隐藏图标",-1)])]),_:1})]),a[2]||(a[2]=v("p",{class:"demo-hint"}," message 与 title 都支持纯文本、VNode（h() 的结果）或组件；字符串不会被解析成 HTML。 showIcon 为 false 时隐藏左侧状态图标。 ",-1))]))}}),ZI=`<script setup lang="ts">
import { defineComponent, h } from 'vue'

import { MButton, toast } from 'anemia-ui'

const StatusContent = defineComponent({
  name: 'StatusContent',
  setup() {
    return () => h('span', [h('strong', '同步完成'), h('span', ' · 3 个文件已更新')])
  },
})

function showVNode(): void {
  toast.success(h('span', [h('strong', '部署成功'), ' · 用时 1 分 12 秒']), {
    title: h('span', '构建 #128'),
  })
}

function showComponent(): void {
  toast.show({
    message: StatusContent,
    showIcon: false,
    duration: 4000,
    closable: true,
  })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="showVNode">h() 渲染内容</MButton>
      <MButton size="small" type="outline" @click="showComponent">组件内容 + 隐藏图标</MButton>
    </div>
    <p class="demo-hint">
      message 与 title 都支持纯文本、VNode（h() 的结果）或组件；字符串不会被解析成 HTML。 showIcon
      为 false 时隐藏左侧状态图标。
    </p>
  </div>
</template>
`,eS=`<script setup>
import { defineComponent, h } from 'vue'
import { MButton, toast } from 'anemia-ui'
const StatusContent = defineComponent({
  name: 'StatusContent',
  setup() {
    return () => h('span', [h('strong', '同步完成'), h('span', ' · 3 个文件已更新')])
  },
})
function showVNode() {
  toast.success(h('span', [h('strong', '部署成功'), ' · 用时 1 分 12 秒']), {
    title: h('span', '构建 #128'),
  })
}
function showComponent() {
  toast.show({
    message: StatusContent,
    showIcon: false,
    duration: 4000,
    closable: true,
  })
}
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MButton size="small" @click="showVNode">h() 渲染内容</MButton>
      <MButton size="small" type="outline" @click="showComponent">组件内容 + 隐藏图标</MButton>
    </div>
    <p class="demo-hint">
      message 与 title 都支持纯文本、VNode（h() 的结果）或组件；字符串不会被解析成 HTML。 showIcon
      为 false 时隐藏左侧状态图标。
    </p>
  </div>
</template>
`,tS={name:"toast",category:"feedback",title:"Toast 通知",summary:"右上角堆叠的轻量操作反馈，通过命令式 API 触发，支持类型、富内容、图标开关与自动关闭。",description:"Toast 用于反馈一次操作的结果，不打断当前任务。队列由模块级 store 管理，toast() / useToast() 负责入队，<MToast /> 负责渲染；两者共享同一份状态，因此在应用外壳挂载一次即可。message 与 title 支持纯文本、VNode 或组件，便于承载高度自定义的内容。相同类型、相同标题与内容在 500ms 内只保留一条；默认最多同时显示 5 条，其余通知等待，每关闭一条才补充下一条。toast.configure() 可以调整最大显示数量、内存队列上限与默认时长。",status:"stable",since:"0.4.0",keywords:["toast","通知","反馈","命令式","message"],sections:[{id:"basic",title:"基础用法",description:"先挂载一次 <MToast />，之后在任意位置调用 toast.success() 等方法。",demo:SI,code:zI,codeJs:AI},{id:"queue",title:"队列与优先级",description:'默认最多同时显示 5 条，其余通知等待；每关闭或自动消失一条，下一条才进入。内存队列上限 20 条。priority: "high" 可让错误等紧急通知插到普通等待通知之前。',demo:WI,code:qI,codeJs:KI},{id:"durations",title:"时长与关闭",description:"duration 为 0 时保持常驻，closable 显示关闭按钮；toast.clear() 清空队列。",demo:NI,code:JI,codeJs:GI},{id:"rich",title:"富内容与图标",description:"message 与 title 支持纯文本、VNode（h() 的结果）或组件；字符串不会被解析成 HTML。showIcon 为 false 时隐藏状态图标。",demo:XI,code:ZI,codeJs:eS},{id:"configure",title:"全局配置",description:"toast.configure() 调整最大显示数量、内存队列上限与默认显示时长；对之后入队的通知立即生效，已在队列中的通知保持原有参数。",demo:RI,code:OI,codeJs:LI}],api:[{id:"toast-host-api",title:"MToast",props:[]},{id:"toast-options",title:"ToastOptions",props:[{name:"type",type:"'success' | 'info' | 'warning' | 'error'",defaultValue:"'info'",description:"通知类型，决定图标、语义角色与强调色。"},{name:"title",type:"NoticeContent",defaultValue:"—",description:"可选的加粗首行，支持纯文本、VNode 或组件。"},{name:"message",type:"NoticeContent",defaultValue:"—",description:"通知正文，支持纯文本、VNode（h() 的结果）或组件；HTML 字符串会按文本显示，不会被解析。"},{name:"duration",type:"number",defaultValue:"3000",description:"自动关闭时间（ms）。0 表示不自动关闭；等待中的通知进入展示区后才开始计时。"},{name:"closable",type:"boolean",defaultValue:"false",description:"显示关闭按钮。"},{name:"showIcon",type:"boolean",defaultValue:"true",description:"显示左侧状态图标；关闭后只保留内容与可选的关闭按钮。"},{name:"priority",type:"'normal' | 'high'",defaultValue:"'normal'",description:"high 会插到普通等待通知之前；展示区已满时，原本第 5 条普通通知退回等待队列，稍后再显示。"}]},{id:"toast-config",title:"ToastConfig",props:[{name:"maxCount",type:"number",defaultValue:"5",description:"最多同时显示的通知数量。"},{name:"maxQueue",type:"number",defaultValue:"20",description:"内存中保留的通知总数（含显示中与等待中）。"},{name:"duration",type:"number",defaultValue:"3000",description:"新通知的默认自动关闭时长（ms），已在队列中的通知不受影响。"}]},{id:"toast-api",title:"toast / useToast",props:[{name:"toast.show",type:"(options: ToastOptions | string) => number",defaultValue:"—",description:"入队一条通知，返回 id。字符串等价于 { message }。"},{name:"toast.success",type:"(message: NoticeContent, options?: ToastShortcutOptions) => number",defaultValue:"—",description:"成功通知；info / warning / error 签名相同，内容支持 VNode 或组件。"},{name:"toast.close",type:"(id: number) => void",defaultValue:"—",description:"关闭指定通知。"},{name:"toast.clear",type:"() => void",defaultValue:"—",description:"清空所有通知并取消计时器。"},{name:"toast.configure",type:"(options: ToastConfig) => void",defaultValue:"—",description:"调整 maxCount（默认 5）、maxQueue（默认 20）与默认 duration（默认 3000）。"},{name:"useToast().toasts",type:"ComputedRef<ToastItem[]>",defaultValue:"—",description:"当前显示在页面上的通知，不包含等待中的通知。"},{name:"useToast().queuedToasts",type:"ComputedRef<ToastItem[]>",defaultValue:"—",description:"正在等待展示名额的通知；它们的自动关闭计时尚未开始。"},{name:"useToast",type:"() => UseToastReturn",defaultValue:"—",description:"返回响应式 toasts、queuedToasts 与同一组快捷方法，适合模板内渲染计数。"}]}],notes:["必须在应用外壳挂载一次 <MToast />；库不会自动创建第二个 Vue 应用，以免丢失 router、主题与依赖注入上下文。","默认最多同时显示 5 条，其余通知进入等待队列；每关闭或自动消失一条，下一条才进入展示区。","等待中的通知不会开始倒计时，进入展示区后才按 duration 计时，因此不会还没显示就过期。","内存队列上限为 20 条（含显示中与等待中）；达到上限时优先移除最早的等待通知，若没有等待通知则移除最早的显示通知。",'priority: "high" 会插到普通等待通知之前；展示区已满时，原本第 5 条普通通知退回等待队列，稍后继续显示。',"500ms 内相同类型、相同标题与内容的通知只保留一条，并刷新倒计时，避免重复点击造成堆积。","duration 为 0 的通知不会自动关闭，但仍占用一个普通展示名额，建议同时开启 closable。",'非 error 类型使用 role="status"，error 使用 role="alert"，避免重复播报。',"message 与 title 支持纯文本、VNode（h() 的结果）或组件；HTML 字符串始终按文本渲染，避免 XSS。","showIcon 为 false 时隐藏状态图标，但类型对应的语义色、role 与边框强调仍然保留。","toast.configure() 只影响之后入队的通知：maxCount 控制同时展示数量，maxQueue 控制内存上限，duration 控制新的默认时长。","Toast 与 Message 是两套独立队列：Toast 承载可关闭的富内容，Message 只做顶部短确认。"]},nS={class:"demo-stack"},oS={class:"demo-row"},sS=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",nS,[v("div",oS,[d(r(Et),{content:"复制当前链接"},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[0]||(n[0]=[M("复制链接",-1)])]),_:1})]),_:1}),d(r(Et),{content:"打开设置面板"},{default:f(()=>[d(r(I),{size:"small",type:"ghost"},{default:f(()=>[...n[1]||(n[1]=[M("设置",-1)])]),_:1})]),_:1})]),n[2]||(n[2]=v("p",{class:"demo-hint"},"悬停或聚焦触发器后显示；Escape 可关闭。",-1))]))}}),aS=`<script setup lang="ts">
import { MButton, MTooltip } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MTooltip content="复制当前链接">
        <MButton size="small">复制链接</MButton>
      </MTooltip>

      <MTooltip content="打开设置面板">
        <MButton size="small" type="ghost">设置</MButton>
      </MTooltip>
    </div>
    <p class="demo-hint">悬停或聚焦触发器后显示；Escape 可关闭。</p>
  </div>
</template>
`,iS=`<script setup>
import { MButton, MTooltip } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <MTooltip content="复制当前链接">
        <MButton size="small">复制链接</MButton>
      </MTooltip>

      <MTooltip content="打开设置面板">
        <MButton size="small" type="ghost">设置</MButton>
      </MTooltip>
    </div>
    <p class="demo-hint">悬停或聚焦触发器后显示；Escape 可关闭。</p>
  </div>
</template>
`,lS={class:"demo-row"},rS=C({__name:"Delayed",setup(e){return(t,n)=>(g(),y("div",lS,[d(r(Et),{content:"立即出现",delay:0},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[0]||(n[0]=[M("delay 0",-1)])]),_:1})]),_:1}),d(r(Et),{content:"等待 600ms 后出现",delay:600},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[1]||(n[1]=[M("delay 600",-1)])]),_:1})]),_:1}),d(r(Et),{content:"较长的说明文字，会自动换行并保持在视口内。","max-width":180},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[2]||(n[2]=[M("限制宽度",-1)])]),_:1})]),_:1})]))}}),dS=`<script setup lang="ts">
import { MButton, MTooltip } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltip content="立即出现" :delay="0">
      <MButton size="small">delay 0</MButton>
    </MTooltip>
    <MTooltip content="等待 600ms 后出现" :delay="600">
      <MButton size="small">delay 600</MButton>
    </MTooltip>
    <MTooltip content="较长的说明文字，会自动换行并保持在视口内。" :max-width="180">
      <MButton size="small">限制宽度</MButton>
    </MTooltip>
  </div>
</template>
`,cS=`<script setup>
import { MButton, MTooltip } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltip content="立即出现" :delay="0">
      <MButton size="small">delay 0</MButton>
    </MTooltip>
    <MTooltip content="等待 600ms 后出现" :delay="600">
      <MButton size="small">delay 600</MButton>
    </MTooltip>
    <MTooltip content="较长的说明文字，会自动换行并保持在视口内。" :max-width="180">
      <MButton size="small">限制宽度</MButton>
    </MTooltip>
  </div>
</template>
`,uS={class:"demo-stack"},pS=C({__name:"Manual",setup(e){const t=A(!1);return(n,o)=>(g(),y("div",uS,[d(r(Et),{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=s=>t.value=s),trigger:"manual","hide-mode":"display",placement:"bottom",content:"由按钮控制的提示内容"},{default:f(()=>[d(r(I),{type:"outline",size:"small"},{default:f(()=>[...o[2]||(o[2]=[M("查看提示",-1)])]),_:1})]),_:1},8,["modelValue"]),d(r(I),{size:"small",onClick:o[1]||(o[1]=s=>t.value=!t.value)},{default:f(()=>[M(R(t.value?"关闭提示":"打开提示"),1)]),_:1}),o[3]||(o[3]=v("p",{class:"demo-hint"},'trigger="manual" 不绑定任何自动事件，v-model 完全由代码控制。',-1))]))}}),mS=`<script setup lang="ts">
import { MButton, MTooltip } from 'anemia-ui'
import { ref } from 'vue'

const visible = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MTooltip
      v-model="visible"
      trigger="manual"
      hide-mode="display"
      placement="bottom"
      content="由按钮控制的提示内容"
    >
      <MButton type="outline" size="small">查看提示</MButton>
    </MTooltip>

    <MButton size="small" @click="visible = !visible">
      {{ visible ? '关闭提示' : '打开提示' }}
    </MButton>

    <p class="demo-hint">trigger="manual" 不绑定任何自动事件，v-model 完全由代码控制。</p>
  </div>
</template>
`,fS=`<script setup>
import { MButton, MTooltip } from 'anemia-ui'
import { ref } from 'vue'
const visible = ref(false)
<\/script>

<template>
  <div class="demo-stack">
    <MTooltip
      v-model="visible"
      trigger="manual"
      hide-mode="display"
      placement="bottom"
      content="由按钮控制的提示内容"
    >
      <MButton type="outline" size="small">查看提示</MButton>
    </MTooltip>

    <MButton size="small" @click="visible = !visible">
      {{ visible ? '关闭提示' : '打开提示' }}
    </MButton>

    <p class="demo-hint">trigger="manual" 不绑定任何自动事件，v-model 完全由代码控制。</p>
  </div>
</template>
`,vS={class:"demo-row"},gS=C({__name:"Placements",setup(e){return(t,n)=>(g(),y("div",vS,[d(r(Et),{content:"上方提示",placement:"top"},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[0]||(n[0]=[M("top",-1)])]),_:1})]),_:1}),d(r(Et),{content:"下方提示",placement:"bottom"},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[1]||(n[1]=[M("bottom",-1)])]),_:1})]),_:1}),d(r(Et),{content:"左侧提示",placement:"left"},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[2]||(n[2]=[M("left",-1)])]),_:1})]),_:1}),d(r(Et),{content:"右侧提示",placement:"right"},{default:f(()=>[d(r(I),{size:"small"},{default:f(()=>[...n[3]||(n[3]=[M("right",-1)])]),_:1})]),_:1})]))}}),hS=`<script setup lang="ts">
import { MButton, MTooltip } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltip content="上方提示" placement="top">
      <MButton size="small">top</MButton>
    </MTooltip>
    <MTooltip content="下方提示" placement="bottom">
      <MButton size="small">bottom</MButton>
    </MTooltip>
    <MTooltip content="左侧提示" placement="left">
      <MButton size="small">left</MButton>
    </MTooltip>
    <MTooltip content="右侧提示" placement="right">
      <MButton size="small">right</MButton>
    </MTooltip>
  </div>
</template>
`,yS=`<script setup>
import { MButton, MTooltip } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltip content="上方提示" placement="top">
      <MButton size="small">top</MButton>
    </MTooltip>
    <MTooltip content="下方提示" placement="bottom">
      <MButton size="small">bottom</MButton>
    </MTooltip>
    <MTooltip content="左侧提示" placement="left">
      <MButton size="small">left</MButton>
    </MTooltip>
    <MTooltip content="右侧提示" placement="right">
      <MButton size="small">right</MButton>
    </MTooltip>
  </div>
</template>
`,bS={name:"tooltip",category:"overlay",title:"Tooltip 文字提示",summary:"悬停、聚焦或代码控制时显示的简短说明，支持视口翻转、延迟与两种隐藏模式。",description:"Tooltip 只承载简短、非交互的说明文字。它通过统一的浮层定位与 Overlay 基础设施计算位置，在空间不足时自动翻转，并支持悬停、点击、键盘焦点与 manual 受控模式。",status:"stable",since:"0.4.0",keywords:["tooltip","提示","悬停","浮层","说明"],sections:[{id:"basic",title:"基础用法",description:"content 提供文字；默认插槽是触发器。",demo:sS,code:aS,codeJs:iS},{id:"placements",title:"出现方向",description:"placement 是期望方向；空间不足时会自动翻转到相反方向。",demo:gS,code:hS,codeJs:yS},{id:"delayed",title:"延迟与宽度",description:"delay 控制出现延迟，maxWidth 限制浮层宽度并自动换行。",demo:rS,code:dS,codeJs:cS},{id:"manual",title:"受控模式",description:'trigger="manual" 不绑定悬停或点击；用 v-model 或 expose 的 show / hide 控制，hide-mode 选择保留或销毁面板。',demo:pS,code:mS,codeJs:fS}],api:[{id:"tooltip-api",title:"MTooltip",props:[{name:"modelValue",type:"boolean",defaultValue:"—",description:"可选受控开关；manual 模式下通常配合 v-model 使用。"},{name:"content",type:"string",defaultValue:"—",description:"提示文字；content 插槽优先。"},{name:"trigger",type:"'hover' | 'click' | 'manual'",defaultValue:"'hover'",description:"打开方式；manual 禁用全部自动事件。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留面板并切换 display:none；unmount 销毁面板。"},{name:"placement",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'top'",description:"期望出现方向，空间不足时自动翻转。"},{name:"offset",type:"number",defaultValue:"8",description:"触发器与浮层之间的间距（px）。"},{name:"delay",type:"number",defaultValue:"120",description:"显示延迟（ms）。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用提示。"},{name:"maxWidth",type:"number | string",defaultValue:"240",description:"浮层最大宽度；数字按 px 处理。"}],events:[{name:"update:modelValue",type:"(value: boolean) => void",description:"请求切换开关；受控时由父级写回 modelValue 后才会真正显示或隐藏。"},{name:"open",type:"() => void",description:"面板实际显示后触发；受控父级拒绝更新时不会触发。"},{name:"close",type:"() => void",description:"面板实际隐藏后触发；受控父级拒绝更新时不会触发。"}],slots:[{name:"default",type:"—",description:"触发器内容。"},{name:"content",type:"—",description:"自定义提示内容，优先于 content。"}]}],notes:["Tooltip 只用于简短说明；需要按钮、表单等交互内容时使用 Popover。","浮层本身 pointer-events: none，不会拦截鼠标；悬停触发器或聚焦其内部元素时显示。",'trigger="click" 会在点击外部时关闭；trigger="manual" 完全由 v-model 或实例方法控制。','hide-mode="display" 会保留面板 DOM 并切换 display:none，适合高频开关或需要保留内部状态的场景；默认 unmount 更节省 DOM。',"通过 Teleport 渲染到 body；触发器离开视口时自动收起，滚动与窗口尺寸变化时重新定位。","Escape 会请求关闭当前提示，并阻止事件继续传播到下层浮层。","受控模式下 update:modelValue 只表达请求；open / close 反映父级接受后的真实可见状态。","触发器被禁用时，浏览器不会派发焦点事件，但仍可通过外层悬停显示提示。"]},MS={class:"demo-row"},_S=C({__name:"Basic",setup(e){return(t,n)=>(g(),y("div",MS,[d(r(Bi),null,{content:f(({target:o})=>[M(" 当前目标："+R(o?.getAttribute("data-tooltip")),1)]),default:f(()=>[(g(),y(re,null,Ce(["复制","分享","收藏"],o=>d(r(I),{key:o,size:"small","data-tooltip":o},{default:f(()=>[M(R(o),1)]),_:2},1032,["data-tooltip"])),64))]),_:1})]))}}),wS=de(_S,[["__scopeId","data-v-5888844b"]]),kS=`<script setup lang="ts">
import { MButton, MTooltipGroup } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltipGroup>
      <MButton
        v-for="label in ['复制', '分享', '收藏']"
        :key="label"
        size="small"
        :data-tooltip="label"
      >
        {{ label }}
      </MButton>

      <template #content="{ target }">
        当前目标：{{ target?.getAttribute('data-tooltip') }}
      </template>
    </MTooltipGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
`,xS=`<script setup>
import { MButton, MTooltipGroup } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltipGroup>
      <MButton
        v-for="label in ['复制', '分享', '收藏']"
        :key="label"
        size="small"
        :data-tooltip="label"
      >
        {{ label }}
      </MButton>

      <template #content="{ target }">
        当前目标：{{ target?.getAttribute('data-tooltip') }}
      </template>
    </MTooltipGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
`,CS={class:"demo-row"},BS={class:"rich-tip"},$S=C({__name:"RichContent",setup(e){return(t,n)=>(g(),y("div",CS,[d(r(Bi),{"max-width":300},{content:f(({target:o})=>[v("span",BS,[v("strong",null,R(o?.getAttribute("data-tooltip")),1),n[2]||(n[2]=v("span",null," 多个触发器共享同一个 Teleport 面板，插槽内容可以完全自定义，并通过 target 读取当前目标信息。 ",-1))])]),default:f(()=>[d(r(I),{size:"small","data-tooltip":"同步状态"},{icon:f(()=>[d(r(at),{type:"success",dot:""})]),default:f(()=>[n[0]||(n[0]=M(" 同步 ",-1))]),_:1}),d(r(I),{size:"small","data-tooltip":"离线缓存"},{icon:f(()=>[d(r(at),{type:"warning",dot:""})]),default:f(()=>[n[1]||(n[1]=M(" 离线 ",-1))]),_:1})]),_:1})]))}}),VS=de($S,[["__scopeId","data-v-246d0ab1"]]),TS=`<script setup lang="ts">
import { MBadge, MButton, MTooltipGroup } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltipGroup :max-width="300">
      <MButton size="small" data-tooltip="同步状态">
        同步
        <template #icon><MBadge type="success" dot /></template>
      </MButton>
      <MButton size="small" data-tooltip="离线缓存">
        离线
        <template #icon><MBadge type="warning" dot /></template>
      </MButton>

      <template #content="{ target }">
        <span class="rich-tip">
          <strong>{{ target?.getAttribute('data-tooltip') }}</strong>
          <span>
            多个触发器共享同一个 Teleport 面板，插槽内容可以完全自定义，并通过 target
            读取当前目标信息。
          </span>
        </span>
      </template>
    </MTooltipGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.rich-tip {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rich-tip strong {
  font-size: var(--m-font-size-sm);
}

.rich-tip span {
  color: var(--m-color-bg-container);
  font-size: var(--m-font-size-xs);
  line-height: var(--m-line-height-normal);
  opacity: 0.82;
}
</style>
`,IS=`<script setup>
import { MBadge, MButton, MTooltipGroup } from 'anemia-ui'
<\/script>

<template>
  <div class="demo-row">
    <MTooltipGroup :max-width="300">
      <MButton size="small" data-tooltip="同步状态">
        同步
        <template #icon><MBadge type="success" dot /></template>
      </MButton>
      <MButton size="small" data-tooltip="离线缓存">
        离线
        <template #icon><MBadge type="warning" dot /></template>
      </MButton>

      <template #content="{ target }">
        <span class="rich-tip">
          <strong>{{ target?.getAttribute('data-tooltip') }}</strong>
          <span>
            多个触发器共享同一个 Teleport 面板，插槽内容可以完全自定义，并通过 target
            读取当前目标信息。
          </span>
        </span>
      </template>
    </MTooltipGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.rich-tip {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rich-tip strong {
  font-size: var(--m-font-size-sm);
}

.rich-tip span {
  color: var(--m-color-bg-container);
  font-size: var(--m-font-size-xs);
  line-height: var(--m-line-height-normal);
  opacity: 0.82;
}
</style>
`,SS={name:"tooltip-group",category:"overlay",title:"TooltipGroup 多目标提示",summary:"多个触发目标共享一个提示面板，用插槽完全自定义内容，减少重复实例。",description:"TooltipGroup 适用于列表、工具栏或表格中大量相似目标的说明场景。它通过事件委托在一个容器内识别 selector 命中的目标，只创建一个 Teleport 面板，并把 aria-describedby 动态挂到当前目标上。内容完全由 content 插槽决定。",status:"stable",since:"0.5.0",keywords:["tooltip","提示","多目标","共享","group","插槽"],sections:[{id:"basic",title:"共享一个提示框",description:"默认插槽放置多个目标，selector 默认命中 [data-tooltip]，content 插槽接收当前 target。",demo:wS,code:kS,codeJs:xS},{id:"rich-content",title:"自定义内容",description:"面板内容可以是任意结构；target 可用于读取目标数据，所有目标仍然共用一个实例。",demo:VS,code:TS,codeJs:IS}],api:[{id:"tooltip-group-api",title:"MTooltipGroup",props:[{name:"selector",type:"string",defaultValue:"'[data-tooltip]'",description:"在默认插槽内查找目标的 CSS 选择器。"},{name:"placement",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'top'",description:"期望出现方向，空间不足时自动翻转。"},{name:"offset",type:"number",defaultValue:"8",description:"目标与面板之间的间距（px）。"},{name:"delay",type:"number",defaultValue:"120",description:"悬停显示延迟（ms）；焦点进入时立即显示。"},{name:"hideMode",type:"'display' | 'unmount'",defaultValue:"'unmount'",description:"display 保留面板并切换 display:none；unmount 销毁面板。"},{name:"disabled",type:"boolean",defaultValue:"false",description:"禁用整个提示组。"},{name:"maxWidth",type:"number | string",defaultValue:"260",description:"共享面板最大宽度；数字按 px 处理。"}],events:[{name:"open",type:"(target: HTMLElement) => void",description:"面板显示时触发，携带当前目标。"},{name:"close",type:"(target: HTMLElement | null) => void",description:"面板关闭时触发，携带关闭前的目标。"}],slots:[{name:"default",type:"—",description:"目标集合；selector 在这里查找。"},{name:"content",type:"{ target: HTMLElement | null }",description:"共享面板内容；target 为当前目标。"}]}],notes:["目标需要能被悬停或聚焦；原生 button、a 或带 tabindex 的元素都可以。","只创建一个面板实例；切换目标时复用同一个 DOM 节点，只更新内容和位置。","当前目标的 aria-describedby 指向共享面板，关闭或切换时会移除旧目标的关联。","默认 selector 为 [data-tooltip]；如果目标没有该属性，请显式传入自定义 selector。","面板默认 pointer-events: auto，便于在自定义内容中使用链接；不需要交互时保持简短文本即可。","共享内容无法同时显示两个目标；同一时间只跟随当前悬停或聚焦的目标。"]},zS=[v0,Qx,uI,G2,s_,g$,UV,A$,Q$,TI,KT,i1,Mw,JM,_M,Rk,mV,ZB,C_,tS,JC,AT,dB,b1,P0,CV,Mx,fT,U_,lw,pC,V2,Qw,bS,SS,CB,kk,Zk],Ii=ma.flatMap(e=>zS.filter(t=>t.category===e.id));ma.map(e=>({category:e,docs:Ii.filter(t=>t.category===e.id)})).filter(e=>e.docs.length>0);const AS=Object.fromEntries(Ii.map(e=>[e.name,e]));function yz(e){return AS[e]}const DS={class:"component-search__shortcut"},ES=C({__name:"ComponentSearch",setup(e){const t=pa(),n=A(null),o=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);async function s(){window.innerWidth<=980&&(t.openSidebar(),await dt()),n.value?.querySelector("input")?.focus()}function a(l){(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()==="k"&&(l.preventDefault(),s())}function i(){t.searchQuery&&(t.searchQuery="")}return bn(()=>window.addEventListener("keydown",a)),yt(()=>window.removeEventListener("keydown",a)),(l,c)=>(g(),y("div",{ref_key:"wrapper",ref:n,class:"component-search",onKeydown:em(i,["esc"])},[d(r(He),{modelValue:r(t).searchQuery,"onUpdate:modelValue":c[0]||(c[0]=u=>r(t).searchQuery=u),type:"search",size:"small",placeholder:"搜索组件或规范…","aria-label":"搜索组件或设计规范",clearable:""},{suffix:f(()=>[v("kbd",DS,R(r(o)?"⌘ K":"Ctrl K"),1)]),_:1},8,["modelValue"])],544))}}),PS=de(ES,[["__scopeId","data-v-e26ddc26"]]),RS={class:"sidebar-mobile-head"},OS={class:"sidebar-nav","aria-label":"文档导航"},LS={class:"sidebar-group__title"},FS={class:"sidebar-group__count"},NS={key:0,class:"sidebar-group"},JS={class:"sidebar-group__title"},GS={class:"sidebar-group__count"},US={key:1,class:"sidebar-empty"},HS={class:"sidebar-footer"},jS=C({__name:"AppSidebar",setup(e){const t=[{title:"色彩 Colors",path:"/design/colors",keywords:["颜色","主题","color","token"]},{title:"字体 Typography",path:"/design/typography",keywords:["字号","字重","font"]},{title:"间距 Spacing",path:"/design/spacing",keywords:["间距","space","4px"]},{title:"圆角 Radius",path:"/design/radius",keywords:["圆角","radius","border"]},{title:"动效 Motion",path:"/design/motion",keywords:["动画","过渡","transition"]}],n=ua(),o=pa(),s=w(()=>o.searchQuery.trim().toLowerCase());function a(m){return s.value?m.some(h=>h.toLowerCase().includes(s.value)):!0}const i=w(()=>Ii.filter(m=>a([m.title,m.summary,m.description,...m.keywords]))),l=w(()=>ma.map(m=>({category:m,docs:i.value.filter(h=>h.category===m.id)})).filter(m=>m.docs.length>0)),c=w(()=>t.filter(m=>a([m.title,...m.keywords]))),u=w(()=>i.value.length+c.value.length>0);function p(m){return n.path===m}return(m,h)=>(g(),y("aside",{class:oe(["app-sidebar",{"is-open":r(o).sidebarOpen}])},[v("div",RS,[h[3]||(h[3]=v("span",{class:"sidebar-mobile-head__title"},"文档导航",-1)),v("button",{type:"button",class:"sidebar-mobile-head__close","aria-label":"关闭导航",onClick:h[0]||(h[0]=b=>r(o).closeSidebar())},[d(r(Lt),{name:"close",size:18})])]),d(PS,{class:"app-sidebar__search"}),v("nav",OS,[(g(!0),y(re,null,Ce(l.value,b=>(g(),y("section",{key:b.category.id,class:"sidebar-group"},[v("p",LS,[M(R(b.category.title)+" ",1),v("span",FS,R(b.docs.length),1)]),v("ul",null,[(g(!0),y(re,null,Ce(b.docs,x=>(g(),y("li",{key:x.name},[d(r(po),{to:`/components/${x.name}`,class:oe(["sidebar-link",{"is-active":p(`/components/${x.name}`)}]),"aria-current":p(`/components/${x.name}`)?"page":void 0,onClick:h[1]||(h[1]=V=>r(o).closeSidebar())},{default:f(()=>[v("span",null,R(x.title),1)]),_:2},1032,["to","class","aria-current"])]))),128))])]))),128)),c.value.length?(g(),y("section",NS,[v("p",JS,[h[4]||(h[4]=M(" 设计规范 ",-1)),v("span",GS,R(c.value.length),1)]),v("ul",null,[(g(!0),y(re,null,Ce(c.value,b=>(g(),y("li",{key:b.path},[d(r(po),{to:b.path,class:oe(["sidebar-link",{"is-active":p(b.path)}]),"aria-current":p(b.path)?"page":void 0,onClick:h[2]||(h[2]=x=>r(o).closeSidebar())},{default:f(()=>[v("span",null,R(b.title),1)]),_:2},1032,["to","class","aria-current"])]))),128))])])):q("",!0),u.value?q("",!0):(g(),y("p",US,"没有匹配的内容，试试「按钮」或「主题」。"))]),v("div",HS,[v("p",null,R(r(eo).name)+" v"+R(r(eo).version),1),h[5]||(h[5]=v("p",null,"Phase 02 · 扩展性修订",-1))])],2))}}),WS=de(jS,[["__scopeId","data-v-8d976987"]]),qS={key:0,class:"doc-toc","aria-label":"本页目录"},KS={class:"doc-toc__list"},QS=["href"],YS={class:"doc-toc__top",href:"#doc-main"},XS=C({__name:"DocToc",setup(e){const t=ua(),n=A([]),o=A("");let s=0;function a(){const u=Array.from(document.querySelectorAll(".docs-main h2[id]"));n.value=u.map(p=>({id:p.id,text:(p.textContent??"").replace(/\s+/g," ").trim()})),i()}function i(){if(n.value.length===0){o.value="";return}const u=200;let p=n.value[0]?.id??"";for(const m of n.value){const h=document.getElementById(m.id);h&&h.getBoundingClientRect().top<=u&&(p=m.id)}o.value=p}function l(){s===0&&(s=window.requestAnimationFrame(()=>{s=0,i()}))}async function c(){await dt(),await new Promise(u=>window.requestAnimationFrame(()=>u())),a()}return Se(()=>t.fullPath,()=>{c()}),bn(()=>{window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("resize",l),c()}),yt(()=>{window.removeEventListener("scroll",l),window.removeEventListener("resize",l),s!==0&&window.cancelAnimationFrame(s)}),(u,p)=>n.value.length>1?(g(),y("nav",qS,[p[1]||(p[1]=v("p",{class:"doc-toc__title"},"本页目录",-1)),v("ul",KS,[(g(!0),y(re,null,Ce(n.value,m=>(g(),y("li",{key:m.id},[v("a",{href:`#${m.id}`,class:oe(["doc-toc__link",{"is-active":o.value===m.id}])},R(m.text),11,QS)]))),128))]),v("a",YS,[d(r(Lt),{name:"arrow-left",size:13,class:"doc-toc__top-icon"}),p[0]||(p[0]=M(" 回到顶部 ",-1))])])):q("",!0)}}),ZS=de(XS,[["__scopeId","data-v-c03e6fc0"]]),ez={class:"docs-shell"},tz={id:"doc-main",class:"docs-main",tabindex:"-1"},nz={key:1,class:"docs-toc"},oz={class:"docs-footer"},sz={class:"docs-footer__inner"},az={class:"docs-footer__meta"},iz=["href"],lz=C({__name:"DocsLayout",setup(e){const t=ua(),n=pa(),o=w(()=>t.name==="component"||String(t.name??"").startsWith("design-"));function s(i){typeof window>"u"||(window.innerWidth<=980?document.body.style.overflow=i?"hidden":"":document.body.style.overflow="")}function a(){window.innerWidth>980&&(n.closeSidebar(),s(!1))}return Se(()=>n.sidebarOpen,i=>s(i)),Se(()=>t.fullPath,i=>{n.closeSidebar(),s(!1),n.recordVisit(i)}),bn(()=>window.addEventListener("resize",a)),yt(()=>{window.removeEventListener("resize",a),document.body.style.overflow=""}),(i,l)=>(g(),y("div",ez,[d(nM),v("div",{class:oe(["docs-body",{"docs-body--with-toc":o.value}])},[d(WS),r(n).sidebarOpen?(g(),y("div",{key:0,class:"docs-backdrop","aria-hidden":"true",onClick:l[0]||(l[0]=c=>r(n).closeSidebar())})):q("",!0),v("main",tz,[d(r(Mc))]),o.value?(g(),y("aside",nz,[d(ZS)])):q("",!0)],2),v("footer",oz,[v("div",sz,[v("span",null,"© 2026 "+R(r(eo).name)+" · MIT License",1),v("span",az,R(r(eo).version)+" · Layout & Data Display",1),v("a",{href:r(eo).github,target:"_blank",rel:"noopener noreferrer"},"GitHub",8,iz)])]),d(r(ic)),d(r(qd))]))}}),rz=de(lz,[["__scopeId","data-v-7ba31987"]]),dz=C({__name:"App",setup(e){return(t,n)=>(g(),y(re,null,[n[0]||(n[0]=v("a",{class:"skip-link",href:"#doc-main"},"跳到正文",-1)),d(rz)],64))}}),cz="modulepreload",uz=function(e){return"/anemia-ui-docs/"+e},ql={},wn=function(t,n,o){let s=Promise.resolve();if(n&&n.length>0){let i=function(u){return Promise.all(u.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=i(n.map(u=>{if(u=uz(u),u in ql)return;ql[u]=!0;const p=u.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${m}`))return;const h=document.createElement("link");if(h.rel=p?"stylesheet":cz,p||(h.as="script"),h.crossOrigin="",h.href=u,c&&h.setAttribute("nonce",c),document.head.appendChild(h),p)return new Promise((b,x)=>{h.addEventListener("load",b),h.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return s.then(i=>{for(const l of i||[])l.status==="rejected"&&a(l.reason);return t().catch(a)})},pz=Gb({history:kb("/anemia-ui-docs/"),routes:[{path:"/",name:"home",component:()=>wn(()=>import("./HomePage-BwjCtbfB.js"),__vite__mapDeps([0,1,2,3,4,5,6]))},{path:"/components",name:"components",component:()=>wn(()=>import("./ComponentsOverview-BmiS1Bao.js"),__vite__mapDeps([7,3,4,8,9,5,10]))},{path:"/components/:name",name:"component",component:()=>wn(()=>import("./ComponentPage-tzy9M3x9.js"),__vite__mapDeps([11,1,2,8,9,5,12])),props:!0},{path:"/design/colors",name:"design-colors",component:()=>wn(()=>import("./ColorsPage-Ci5Fq5dr.js"),__vite__mapDeps([13,14,8,9,5,15]))},{path:"/design/typography",name:"design-typography",component:()=>wn(()=>import("./TypographyPage-ZAXEpJ1C.js"),__vite__mapDeps([16,17,14,18,8,9,5,19]))},{path:"/design/spacing",name:"design-spacing",component:()=>wn(()=>import("./SpacingPage-BD0bDs5B.js"),__vite__mapDeps([20,17,14,18,8,9,5,21]))},{path:"/design/radius",name:"design-radius",component:()=>wn(()=>import("./RadiusPage-BpwSnyUB.js"),__vite__mapDeps([22,17,14,18,8,9,5,23]))},{path:"/design/motion",name:"design-motion",component:()=>wn(()=>import("./MotionPage-DpLXhjOl.js"),__vite__mapDeps([24,17,14,18,8,9,5,25]))},{path:"/:pathMatch(.*)*",redirect:"/"}],scrollBehavior(e,t,n){return n||(e.hash?{el:e.hash,top:88,behavior:"smooth"}:{top:0})}}),fa=om(dz);fa.use(im());fa.use(pz);fa.use(Ly);fa.mount("#app");export{Mo as A,w as B,le as C,oe as D,ua as E,re as F,q as G,Zs as H,yz as I,Se as J,yt as K,xe as L,at as M,yi as N,vz as O,bn as P,gu as Q,po as R,At as S,wd as V,de as _,v as a,d as b,y as c,C as d,Je as e,qe as f,M as g,He as h,Ot as i,I as j,gz as k,Ty as l,Ce as m,Lt as n,g as o,Ii as p,Dt as q,A as r,eo as s,R as t,r as u,ke as v,f as w,gt as x,hz as y,fz as z};

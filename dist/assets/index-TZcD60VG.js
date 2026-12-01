var iw=Object.defineProperty;var kf=n=>{throw TypeError(n)};var sw=(n,e,t)=>e in n?iw(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Bn=(n,e,t)=>sw(n,typeof e!="symbol"?e+"":e,t),Xu=(n,e,t)=>e.has(n)||kf("Cannot "+t);var M=(n,e,t)=>(Xu(n,e,"read from private field"),t?t.call(n):e.get(n)),Be=(n,e,t)=>e.has(n)?kf("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),De=(n,e,t,r)=>(Xu(n,e,"write to private field"),r?r.call(n,t):e.set(n,t),t),we=(n,e,t)=>(Xu(n,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Qm=!1;var uu=Array.isArray,ow=Array.prototype.indexOf,rl=Array.prototype.includes,hu=Array.from,Ym=Object.defineProperty,Bs=Object.getOwnPropertyDescriptor,aw=Object.getOwnPropertyDescriptors,lw=Object.prototype,cw=Array.prototype,Jm=Object.getPrototypeOf,Nf=Object.isExtensible;function Ra(n){return typeof n=="function"}const wd=()=>{};function uw(n){for(var e=0;e<n.length;e++)n[e]()}function Xm(){var n,e,t=new Promise((r,i)=>{n=r,e=i});return{promise:t,resolve:n,reject:e}}function hw(n,e,t=!1){return n===void 0?t?e():e:n}function Df(n,e){if(Array.isArray(n))return n;if(e===void 0||!(Symbol.iterator in n))return Array.from(n);const t=[];for(const r of n)if(t.push(r),t.length===e)break;return t}const Qn=2,$o=4,du=8,Ed=1<<24,Vr=16,Ur=32,as=64,Sh=128,Td=256,Lr=512,An=1024,Dt=2048,wr=4096,rr=8192,Gn=16384,ta=32768,Oc=1<<25,ls=65536,Vc=1<<17,Zm=1<<18,na=1<<19,dw=1<<20,ei=1<<25,Mc=1<<21,bo=1<<22,es=1<<23,So=Symbol("$state"),eg=Symbol("component"),fw=Symbol("legacy props"),pw=Symbol(""),_c=Symbol("attributes"),Rh=Symbol("class"),Ch=Symbol("style"),Va=Symbol("text"),vc=Symbol("form reset"),bl=new class extends Error{constructor(){super(...arguments);Bn(this,"name","StaleReactionError");Bn(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Hm;const fu=!!((Hm=globalThis.document)!=null&&Hm.contentType)&&globalThis.document.contentType.includes("xml"),mw=1,gw=2,tg=4,_w=8,vw=16,yw=1,ww=2,ng={},un=Symbol("uninitialized"),rg="http://www.w3.org/1999/xhtml",Ew="http://www.w3.org/2000/svg",Tw="@attach";function Iw(){console.warn("https://svelte.dev/e/derived_inert")}function Aw(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function bw(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}let ig=!1;function sg(n){return n===this.v}function Sw(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function og(n){return!Sw(n,this.v)}function ag(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Rw(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function Cw(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Pw(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function kw(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Nw(n){throw new Error("https://svelte.dev/e/effect_orphan")}function Dw(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Ow(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Vw(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Mw(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function xw(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let Lw=!1;function Fw(n){let e=n.p;for(;e!==null&&e.c===null;)e=e.p;return(e==null?void 0:e.c)??null}function Uw(n,e){return n===null&&ag(),n.c??(n.c=new Map(Fw(n)||void 0))}let Kn=null;function qo(n){Kn=n}function $w(n){return Uw(Kn).get(n)}function Id(n,e=!1,t){Kn={p:Kn,i:!1,c:null,e:null,s:n,x:null,r:rt,l:null}}function Ad(n){var e=Kn,t=e.e;if(t!==null){e.e=null;for(var r of t)Dg(r)}return e.i=!0,Kn=e.p,lg(n)}function lg(n={}){return Ym(n,eg,{value:!0}),n}function cg(){return!0}let Ms=[];function ug(){var n=Ms;Ms=[],uw(n)}function ti(n){if(Ms.length===0&&!Ga){var e=Ms;queueMicrotask(()=>{e===Ms&&ug()})}Ms.push(n)}function qw(){for(;Ms.length>0;)ug()}const zw=-7169;function Jt(n,e){n.f=n.f&zw|e}function bd(n){(n.f&Lr)!==0||n.deps===null?Jt(n,An):Jt(n,wr)}function hg(n,e){(n.f&Dt)!==0?e.set(n,Dt):(n.f&wr)!==0&&e.get(n)!==Dt&&e.set(n,wr),Jt(n,An)}function Bw(n,e){if(e){const t=document.body;n.autofocus=!0,ti(()=>{document.activeElement===t&&n.focus()})}}let Of=!1;function jw(){Of||(Of=!0,document.addEventListener("reset",n=>{Promise.resolve().then(()=>{var e;if(!n.defaultPrevented)for(const t of n.target.elements)(e=t[vc])==null||e.call(t)})},{capture:!0}))}function ra(n){var e=Oe,t=rt;kr(null),di(null);try{return n()}finally{kr(e),di(t)}}function Sd(n,e,t,r=t){n.addEventListener(e,()=>ra(t));const i=n[vc];i?n[vc]=()=>{i(),r(!0)}:n[vc]=()=>r(!0),jw()}function dg(n,e,t,r){const i=pu;var s=n.filter(T=>!T.settled),a=e.map(i);if(t.length===0&&s.length===0){r(a);return}var l=rt,c=Ww(),h=s.length===1?s[0].promise:s.length>1?Promise.all(s.map(T=>T.promise)):null;function p(T){if((l.f&Gn)===0){c();try{r([...a,...T])}catch(w){Zr(w,l)}xc()}}var m=fg();if(t.length===0){h.then(()=>p([])).finally(m);return}function g(){Promise.all(t.map(T=>Hw(T))).then(p).catch(T=>Zr(T,l)).finally(m)}h?h.then(()=>{if((l.f&Gn)!==0){m();return}c(),g(),xc()}):g()}function Ww(){var n=rt,e=Oe,t=Kn,r=le;return function(s=!0){di(n),kr(e),qo(t),s&&(n.f&Gn)===0&&(r==null||r.activate(),r==null||r.apply())}}function xc(n=!0){di(null),kr(null),qo(null),n&&(le==null||le.deactivate())}function fg(){var n=rt,e=n.b,t=le,r=!!(e!=null&&e.is_rendered());return e==null||e.update_pending_count(1,t),t.increment(r,n),()=>{e==null||e.update_pending_count(-1,t),t.decrement(r,n)}}function pu(n){var e=Qn|Dt;return rt!==null&&(rt.f|=na),{ctx:Kn,deps:null,effects:null,equals:sg,f:e,fn:n,reactions:null,rv:0,v:un,wv:0,parent:rt,ac:null}}const Ma=Symbol("obsolete");function Hw(n,e,t){let r=rt;r===null&&Rw();var i=void 0,s=Gs(un),a=!Oe,l=new Set;return lE(()=>{var T,w;var c=rt,h=Xm();i=h.promise;try{Promise.resolve(n()).then(h.resolve,D=>{D!==bl&&h.reject(D)}).finally(xc)}catch(D){h.reject(D),xc()}var p=le;if(a){if((c.f&ta)!==0)var m=fg();if((T=r.b)!=null&&T.is_rendered())(w=p.async_deriveds.get(c))==null||w.reject(Ma);else for(const D of l.values())D.reject(Ma);l.add(h),p.async_deriveds.set(c,h)}const g=(D,S=void 0)=>{m==null||m(),l.delete(h),S!==Ma&&(p.activate(),S?(s.f|=es,zo(s,S)):((s.f&es)!==0&&(s.f^=es),zo(s,D)),p.deactivate())};h.promise.then(g,D=>g(null,D||"unknown"))}),mu(()=>{for(const c of l)c.reject(Ma)}),new Promise(c=>{function h(p){function m(){p===i?c(s):h(i)}p.then(m,m)}h(i)})}function On(n){const e=pu(n);return Fg(e),e}function Gw(n){const e=pu(n);return e.equals=og,e}function Kw(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)xn(e[t])}}function Rd(n){var e,t=rt,r=n.parent;if(!cs&&r!==null&&n.v!==un&&(r.f&(Gn|rr))!==0)return Iw(),n.v;di(r);try{Kw(n),e=zg(n)}finally{di(t)}return e}function pg(n){var e=Rd(n);if(!n.equals(e)&&(n.wv=$g(),(!(le!=null&&le.is_fork)||n.deps===null)&&(le!==null?(le.capture(n,e,!0),ts==null||ts.capture(n,e,!0)):n.v=e,n.deps===null))){Jt(n,An);return}cs||(Mn!==null?(kd()||le!=null&&le.is_fork)&&Mn.set(n,e):bd(n))}function Qw(n){var e;if(n.effects!==null)for(const t of n.effects)(t.teardown||t.ac)&&((e=t.teardown)==null||e.call(t),t.ac!==null&&ra(()=>{t.ac.abort(bl),t.ac=null}),t.fn!==null&&(t.teardown=wd),il(t,0),Dd(t))}function mg(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&Bo(e)}let Zu=null,fo=null,le=null,ts=null,Mn=null,Ph=null,Ga=!1,eh=!1,Ka=null,yc=null;var Vf=0;let Yw=1;var Vo,Mo,xo,wi,Lo,Ei,El,Qr,Yr,Fo,Us,We,kh,gg,Nh,xa,Dh,_g,vg,yg,yo,Jw,La;const au=class au{constructor(){Be(this,We);Bn(this,"id",Yw++);Bn(this,"started",!1);Bn(this,"linked",!0);Bn(this,"prev",null);Bn(this,"next",null);Bn(this,"async_deriveds",new Map);Bn(this,"current",new Map);Bn(this,"previous",new Map);Be(this,Vo,new Set);Be(this,Mo,new Set);Be(this,xo,0);Be(this,wi,new Map);Be(this,Lo,null);Be(this,Ei,[]);Be(this,El,[]);Be(this,Qr,new Map);Be(this,Yr,new Map);Be(this,Fo,new Set);Bn(this,"is_fork",!1);Be(this,Us,!1);fo===null?Zu=fo=this:(fo.next=this,this.prev=fo),fo=this}skip_effect(e){M(this,Yr).has(e)||M(this,Yr).set(e,{d:[],m:[]}),M(this,Fo).delete(e)}unskip_effect(e,t=r=>this.schedule(r)){var r=M(this,Yr).get(e);if(r){M(this,Yr).delete(e);for(var i of r.d)Jt(i,Dt),t(i);for(i of r.m)Jt(i,wr),t(i)}M(this,Fo).add(e)}capture(e,t,r=!1){e.v!==un&&!this.previous.has(e)&&this.previous.set(e,e.v),(e.f&es)===0&&(this.current.set(e,[t,r]),Mn==null||Mn.set(e,t)),this.is_fork||(e.v=t)}activate(){le=this}deactivate(){le=null,Mn=null}flush(){try{eh=!0,le=this,we(this,We,xa).call(this)}finally{Vf=0,Ph=null,Ka=null,yc=null,eh=!1,le=null,Mn=null,ni.clear()}}discard(){var e;for(const t of M(this,Mo))t(this);M(this,Mo).clear();for(const t of this.async_deriveds.values())t.reject(Ma);we(this,We,La).call(this),(e=M(this,Lo))==null||e.resolve()}register_created_effect(e){M(this,El).push(e)}increment(e,t){if(De(this,xo,M(this,xo)+1),e){let r=M(this,wi).get(t)??0;M(this,wi).set(t,r+1)}}decrement(e,t){if(De(this,xo,M(this,xo)-1),e){let r=M(this,wi).get(t)??0;r===1?M(this,wi).delete(t):M(this,wi).set(t,r-1)}M(this,Us)||(De(this,Us,!0),ti(()=>{De(this,Us,!1),this.linked&&this.flush()}))}transfer_reactions(e){for(const[t,r]of e)this.add_dirty_reaction(t,r);e.clear()}add_dirty_reaction(e,t){(t===Dt||M(this,Qr).get(e)!==Dt)&&M(this,Qr).set(e,t)}oncommit(e){M(this,Vo).add(e)}ondiscard(e){M(this,Mo).add(e)}settled(){return(M(this,Lo)??De(this,Lo,Xm())).promise}static ensure(){if(le===null){const e=le=new au;!eh&&!Ga&&ti(()=>{e.started||e.flush()})}return le}apply(){{Mn=null;return}}schedule(e){var t;if(Ph=e,(t=e.b)!=null&&t.is_pending&&(e.f&($o|du|Ed))!==0&&(e.f&ta)===0){e.b.defer_effect(e);return}M(this,Ei).push(e)}};Vo=new WeakMap,Mo=new WeakMap,xo=new WeakMap,wi=new WeakMap,Lo=new WeakMap,Ei=new WeakMap,El=new WeakMap,Qr=new WeakMap,Yr=new WeakMap,Fo=new WeakMap,Us=new WeakMap,We=new WeakSet,kh=function(){if(this.is_fork)return!0;for(const e of M(this,wi).keys())if(!we(this,We,gg).call(this,e))return!0;return!1},gg=function(e){for(var t=e;t!==null;t=t.parent)if(M(this,Yr).has(t))return!0;return!1},Nh=function(){var e=[];for(const s of M(this,Ei))if(!((s.f&Gn)!==0||(s.f&(Dt|wr))===0)){for(var t=s,r=!1;t.parent!==null;){t=t.parent;var i=t.f;if((i&(as|Ur))!==0){if((i&An)===0){r=!0;break}t.f^=An}}r||e.push(t)}return De(this,Ei,[]),e},xa=function(){var l,c,h,p;this.started=!0;for(const[m,g]of M(this,Qr))Jt(m,g),this.schedule(m);this.apply();for(var e=Ka=[],t=[],r=yc=[];M(this,Ei).length>0;){Vf++>1e3&&(we(this,We,La).call(this),Zw());for(const m of we(this,We,Nh).call(this))try{we(this,We,Dh).call(this,m,e,t)}catch(g){throw Tg(m),we(this,We,kh).call(this)||this.discard(),g}}if(le=null,r.length>0){var i=au.ensure();for(const m of r)i.schedule(m)}if(Ka=null,yc=null,we(this,We,kh).call(this)){we(this,We,yo).call(this,t),we(this,We,yo).call(this,e);for(const[m,g]of M(this,Yr))Eg(m,g);r.length>0&&we(l=le,We,xa).call(l);return}const s=we(this,We,_g).call(this);if(s){we(this,We,yo).call(this,t),we(this,We,yo).call(this,e),we(c=s,We,yg).call(c,this);return}M(this,Qr).clear();for(const m of M(this,Vo))m(this);M(this,Vo).clear(),ts=this,Mf(t),Mf(e),ts=null,(h=M(this,Lo))==null||h.resolve();var a=le;M(this,xo)===0&&(M(this,Ei).length===0||a!==null)&&we(this,We,La).call(this),a!==null&&(ni.clear(),we(p=a,We,xa).call(p))},Dh=function(e,t,r){e.f^=An;for(var i=e.first;i!==null;){var s=i.f,a=(s&(Ur|as))!==0,l=a&&(s&An)!==0,c=l||(s&rr)!==0||M(this,Yr).has(i);if(!c&&i.fn!==null){a?i.f^=An:(s&$o)!==0?t.push(i):Rl(i)&&((s&Vr)!==0&&this.add_dirty_reaction(i,wr),Bo(i));var h=i.first;if(h!==null){i=h;continue}}for(;i!==null;){var p=i.next;if(p!==null){i=p;break}i=i.parent}}},_g=function(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&we(this,We,vg).call(this,e))return e;return null},vg=function(e){for(const[t,[,r]]of this.current)if(!r&&e.current.has(t))return!0;return!1},yg=function(e){var r;for(const[i,s]of e.current)!this.previous.has(i)&&e.previous.has(i)&&this.previous.set(i,e.previous.get(i)),this.current.set(i,s);for(const[i,s]of e.async_deriveds){const a=this.async_deriveds.get(i);a&&s.promise.then(a.resolve).catch(a.reject)}e.async_deriveds.clear(),this.transfer_reactions(M(e,Qr));const t=i=>{var s=i.reactions;if(s!==null&&!((i.f&Qn)!==0&&(i.f&(Dt|wr))===0))for(const c of s){var a=c.f;if((a&Qn)!==0)t(c);else{var l=c;a&(bo|Vr)&&!this.async_deriveds.has(l)&&(M(this,Qr).delete(l),Jt(l,Dt),this.schedule(l))}}};for(const i of this.current.keys())t(i);this.oncommit(()=>e.discard()),we(r=e,We,La).call(r),le=this,we(this,We,xa).call(this)},yo=function(e){for(var t=0;t<e.length;t+=1)hg(e[t],M(this,Qr))},Jw=function(){var m,g;for(let T=Zu;T!==null;T=T.next){var e=T.id<this.id,t=[];for(const[w,[D,S]]of this.current){if(T.current.has(w)){var r=T.current.get(w)[0];if(e&&D!==r)T.current.set(w,[D,S]);else continue}t.push(w)}if(e)for(const[w,D]of this.async_deriveds){const S=T.async_deriveds.get(w);S&&D.promise.then(S.resolve).catch(S.reject)}var i=[...T.current.keys()].filter(w=>!T.current.get(w)[1]);if(!(!T.started||i.length===0)){var s=i.filter(w=>!this.current.has(w));if(s.length===0)e&&T.discard();else if(t.length>0){if(e)for(const w of M(this,Fo))T.unskip_effect(w,D=>{var S;(D.f&(Vr|bo))!==0?T.schedule(D):we(S=T,We,yo).call(S,[D])});T.activate();var a=new Set,l=new Map;for(var c of t)wg(c,s,a,l);l=new Map;var h=[...T.current].filter(([w,D])=>{const S=this.current.get(w);return S?S[0]!==D[0]||S[1]!==D[1]:!0}).map(([w])=>w);if(h.length>0)for(const w of M(this,El))(w.f&(Gn|rr|Vc))===0&&Cd(w,h,l)&&((w.f&(bo|Vr))!==0?(Jt(w,Dt),T.schedule(w)):T.add_dirty_reaction(w,Dt));if(M(T,Ei).length>0&&!M(T,Us)){T.apply();for(var p of we(m=T,We,Nh).call(m))we(g=T,We,Dh).call(g,p,[],[])}T.deactivate()}}}},La=function(){if(this.linked){var e=this.prev,t=this.next;e===null?Zu=t:e.next=t,t===null?fo=e:t.prev=e,this.linked=!1}};let Hs=au;function Xw(n){var e=Ga,t=ts;ts=null,Ga=!0;try{for(var r;;){if(qw(),le===null)return r;le.flush()}}finally{Ga=e,ts=t}}function Zw(){try{Dw()}catch(n){Zr(n,Ph)}}let Dr=null;function Mf(n){var e=n.length;if(e!==0){for(var t=0;t<e;){var r=n[t++];if((r.f&(Gn|rr))===0&&Rl(r)&&(Dr=new Set,Bo(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Mg(r),(Dr==null?void 0:Dr.size)>0)){ni.clear();for(const i of Dr){if((i.f&(Gn|rr))!==0)continue;const s=[i];let a=i.parent;for(;a!==null;)Dr.has(a)&&(Dr.delete(a),s.push(a)),a=a.parent;for(let l=s.length-1;l>=0;l--){const c=s[l];(c.f&(Gn|rr))===0&&Bo(c)}}Dr.clear()}}Dr=null}}function wg(n,e,t,r){if(!t.has(n)&&(t.add(n),n.reactions!==null))for(const i of n.reactions){const s=i.f;(s&Qn)!==0?wg(i,e,t,r):(s&(bo|Vr))!==0&&(s&Dt)===0&&Cd(i,e,r)&&(Jt(i,Dt),Pd(i))}}function Cd(n,e,t){const r=t.get(n);if(r!==void 0)return r;if(n.deps!==null)for(const i of n.deps){if(rl.call(e,i))return!0;if((i.f&Qn)!==0&&Cd(i,e,t))return t.set(i,!0),!0}return t.set(n,!1),!1}function Pd(n){le.schedule(n)}function Eg(n,e){if(!((n.f&Ur)!==0&&(n.f&An)!==0)){(n.f&Dt)!==0?e.d.push(n):(n.f&wr)!==0&&e.m.push(n),Jt(n,An);for(var t=n.first;t!==null;)Eg(t,e),t=t.next}}function Tg(n){Jt(n,An);for(var e=n.first;e!==null;)Tg(e),e=e.next}let Lc=new Set;const ni=new Map;let Ig=!1;function Gs(n,e){var t={f:0,v:n,reactions:null,equals:sg,rv:0,wv:0};return t}function te(n,e){const t=Gs(n);return Fg(t),t}function eE(n,e=!1,t=!0){const r=Gs(n);return e||(r.equals=og),r}function N(n,e,t=!1){Oe!==null&&(!Mr||(Oe.f&Vc)!==0)&&cg()&&(Oe.f&(Qn|Vr|bo|Vc))!==0&&(ri===null||!ri.has(n))&&Mw();let r=t?_r(e):e;return zo(n,r,yc)}var Vs=null,Oh=0;function zo(n,e,t=null){if(!n.equals(e)){cs?ni.set(n,e):ni.has(n)||ni.set(n,n.v);var r=Hs.ensure();if(r.capture(n,e),(n.f&Qn)!==0){const i=n;(n.f&Dt)!==0&&Rd(i),Mn===null&&bd(i)}n.wv=$g(),Vs=null,Oh=0,Ag(n,Dt,t),Vs=null,rt!==null&&(rt.f&An)!==0&&(rt.f&(Ur|as))===0&&(Ir===null?hE([n]):Ir.push(n)),!r.is_fork&&Lc.size>0&&!Ig&&tE()}return e}function tE(){Ig=!1;for(const n of Lc){(n.f&An)!==0&&Jt(n,wr);let e;try{e=Rl(n)}catch{e=!0}e&&Bo(n)}Lc.clear()}function Qa(n){N(n,n.v+1)}function Ag(n,e,t){var r=n.reactions;if(r!==null){var i=r.length;if(Oh+=i,Oh>1e5&&Vs===null&&(Vs=new Set),Vs!==null){if(Vs.has(n))return;Vs.add(n)}for(var s=0;s<i;s++){var a=r[s],l=a.f,c=(l&Dt)===0;if(c&&Jt(a,e),(l&Vc)!==0)Lc.add(a);else if((l&Qn)!==0){var h=a;Mn==null||Mn.delete(h),Ag(h,wr,t)}else if(c){var p=a;(l&Vr)!==0&&Dr!==null&&Dr.add(p),t!==null?t.push(p):Pd(p)}}}}function _r(n){if(typeof n!="object"||n===null||So in n||eg in n)return n;const e=Jm(n);if(e!==lw&&e!==cw)return n;var t=new Map,r=uu(n),i=te(0),s=Ws,a=l=>{if(Ws===s)return l();var c=Oe,h=Ws;kr(null),Uf(s);var p=l();return kr(c),Uf(h),p};return r&&t.set("length",te(n.length)),new Proxy(n,{defineProperty(l,c,h){(!("value"in h)||h.configurable===!1||h.enumerable===!1||h.writable===!1)&&Ow();var p=t.get(c);return p===void 0?a(()=>{var m=te(h.value);return t.set(c,m),m}):N(p,h.value,!0),!0},deleteProperty(l,c){var h=t.get(c);if(h===void 0){if(c in l){const p=a(()=>te(un));t.set(c,p),Qa(i)}}else N(h,un),Qa(i);return!0},get(l,c,h){var T;if(c===So)return n;var p=t.get(c),m=c in l;if(p===void 0&&(!m||(T=Bs(l,c))!=null&&T.writable)&&(p=a(()=>{var w=_r(m?l[c]:un),D=te(w);return D}),t.set(c,p)),p!==void 0){var g=d(p);return g===un?void 0:g}return Reflect.get(l,c,h)},getOwnPropertyDescriptor(l,c){var g;(g=this.has)==null||g.call(this,l,c);var h=Reflect.getOwnPropertyDescriptor(l,c),p=t.get(c);if(p!==void 0){var m=d(p);if(m===un)return;if(h&&"value"in h)h.value=m;else return{enumerable:!0,configurable:!0,value:m,writable:!0}}return h},has(l,c){var g;if(c===So)return!0;var h=t.get(c),p=h!==void 0&&h.v!==un||Reflect.has(l,c);if(h!==void 0||(rt!==null||Oe!==null)&&(!p||(g=Bs(l,c))!=null&&g.writable)){h===void 0&&(h=a(()=>{var T=p?_r(l[c]):un,w=te(T);return w}),t.set(c,h));var m=d(h);if(m===un)return!1}return p},set(l,c,h,p){var B;var m=t.get(c),g=c in l;if(r&&c==="length")for(var T=h;T<m.v;T+=1){var w=t.get(T+"");w!==void 0?N(w,un):T in l&&(w=a(()=>te(un)),t.set(T+"",w))}if(m===void 0)(!g||(B=Bs(l,c))!=null&&B.writable)&&(m=a(()=>te(void 0)),N(m,_r(h)),t.set(c,m));else{g=m.v!==un;var D=a(()=>_r(h));N(m,D)}var S=Reflect.getOwnPropertyDescriptor(l,c);if(S!=null&&S.set&&S.set.call(p,h),!g){if(r&&typeof c=="string"){var L=t.get("length"),$=Number(c);Number.isInteger($)&&$>=L.v&&N(L,$+1)}Qa(i)}return!0},ownKeys(l){d(i);var c=Reflect.ownKeys(l).filter(m=>{var g=t.get(m);return g===void 0||g.v!==un});for(var[h,p]of t)p.v!==un&&!(h in l)&&c.push(h);return c},setPrototypeOf(){Vw()}})}function xf(n){try{if(n!==null&&typeof n=="object"&&So in n)return n[So]}catch{}return n}function bg(n,e){return Object.is(xf(n),xf(e))}var Lf,Sg,Rg,Cg,Pg;function nE(){if(Lf===void 0){Lf=window,Sg=document,Rg=/Firefox/.test(navigator.userAgent);var n=Element.prototype,e=Node.prototype,t=Text.prototype;Cg=Bs(e,"firstChild").get,Pg=Bs(e,"nextSibling").get,Nf(n)&&(n[Rh]=void 0,n[_c]=null,n[Ch]=void 0,n.__e=void 0),Nf(t)&&(t[Va]=void 0)}}function Fr(n=""){return document.createTextNode(n)}function Ks(n){return Cg.call(n)}function Sl(n){return Pg.call(n)}function I(n,e){return Ks(n)}function er(n,e=!1){{var t=Ks(n);return t instanceof Comment&&t.data===""?Sl(t):t}}function J(n,e=!1){return Ks(n)}function y(n,e=1,t=!1){let r=n;for(;e--;)r=Sl(r);return r}function rE(n){n.textContent=""}function kg(){return!1}function Ng(n,e,t){return e==null||e===rg?t?document.createElement(n,{is:t}):document.createElement(n):t?document.createElementNS(e,n,{is:t}):document.createElementNS(e,n)}function iE(n){var e=rt;if(e===null)return Oe.f|=es,n;if((e.f&ta)===0&&(e.f&$o)===0)throw n;Zr(n,e)}function Zr(n,e){if(n===ng)throw n;if(!(e!==null&&(e.f&Gn)!==0)){for(;e!==null;){if((e.f&Sh)!==0&&(e.f&(Gn|Oc))===0){if((e.f&ta)===0)throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function sE(n){rt===null&&(Oe===null&&Nw(),kw()),cs&&Pw()}function oE(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function pi(n,e){var t=rt;t!==null&&(t.f&rr)!==0&&(n|=rr);var r={ctx:Kn,deps:null,nodes:null,f:n|Dt|Lr,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null};le==null||le.register_created_effect(r);var i=r;if((n&$o)!==0)Ka!==null?Ka.push(r):Hs.ensure().schedule(r);else if(e!==null){try{Bo(r)}catch(a){throw xn(r),a}i.deps===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&na)===0&&(i=i.first,(n&Vr)!==0&&(n&ls)!==0&&i!==null&&(i.f|=ls))}if(i!==null&&(i.parent=t,t!==null&&oE(i,t),Oe!==null&&(Oe.f&Qn)!==0&&(n&as)===0)){var s=Oe;(s.effects??(s.effects=[])).push(i)}return r}function kd(){return Oe!==null&&!Mr}function mu(n){const e=pi(du,null);return Jt(e,An),e.teardown=n,e}function Vh(n){sE();var e=rt.f,t=!Oe&&(e&Ur)!==0&&Kn!==null&&!Kn.i;if(t){var r=Kn;(r.e??(r.e=[])).push(n)}else return Dg(n)}function Dg(n){return pi($o|dw,n)}function aE(n){Hs.ensure();const e=pi(as|na,n);return(t={})=>new Promise(r=>{t.outro?js(e,()=>{xn(e),r(void 0)}):(xn(e),r(void 0))})}function gu(n){return pi($o,n)}function lE(n){return pi(bo|na,n)}function Nd(n,e=0){return pi(du|e,n)}function fe(n,e=[],t=[],r=[]){dg(r,e,t,i=>{pi(du,()=>{n(...i.map(d))})})}function ia(n,e=0){var t=pi(Vr|e,n);return t}function Og(n,e=0){var t=pi(Ed|e,n);return t}function nr(n){return pi(Ur|na,n)}function Vg(n){var e=n.teardown;if(e!==null){const t=cs,r=Oe;Ff(!0),kr(null);try{e.call(null)}catch(i){Zr(i,n.parent)}finally{Ff(t),kr(r)}}}function Dd(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){const i=t.ac;i!==null&&ra(()=>{i.abort(bl)});var r=t.next;(t.f&as)!==0?t.parent=null:xn(t,e),t=r}}function cE(n){for(var e=n.first;e!==null;){var t=e.next;(e.f&Ur)===0&&xn(e),e=t}}function xn(n,e=!0){var t=!1;(e||(n.f&Zm)!==0)&&n.nodes!==null&&n.nodes.end!==null&&(uE(n.nodes.start,n.nodes.end),t=!0),n.f|=Oc,Dd(n,e&&!t),il(n,0);var r=n.nodes&&n.nodes.t;if(r!==null)for(const s of r)s.stop();Vg(n),n.f^=Oc,n.f|=Gn;var i=n.parent;i!==null&&i.first!==null&&Mg(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.fn=n.nodes=n.ac=n.b=null}function uE(n,e){for(;n!==null;){var t=n===e?null:Sl(n);n.remove(),n=t}}function Mg(n){var e=n.parent,t=n.prev,r=n.next;t!==null&&(t.next=r),r!==null&&(r.prev=t),e!==null&&(e.first===n&&(e.first=r),e.last===n&&(e.last=t))}function js(n,e,t=!0){var r=[];n.f|=Td,xg(n,r,!0);var i=()=>{t&&xn(n),e&&e()},s=r.length;if(s>0){var a=()=>--s||i();for(var l of r)l.out(a)}else i()}function xg(n,e,t){if((n.f&rr)===0){n.f^=rr;var r=n.nodes&&n.nodes.t;if(r!==null)for(const l of r)(l.is_global||t)&&e.push(l);for(var i=n.first;i!==null;){var s=i.next;if((i.f&as)===0){var a=(i.f&ls)!==0||(i.f&Ur)!==0&&(n.f&Vr)!==0;xg(i,e,a?t:!1)}i=s}}}function Fc(n){n.f&=~Td,Lg(n,!0)}function Lg(n,e){if((n.f&Td)===0&&(n.f&rr)!==0){n.f^=rr,(n.f&An)===0&&(Jt(n,Dt),Hs.ensure().schedule(n));for(var t=n.first;t!==null;){var r=t.next,i=(t.f&ls)!==0||(t.f&Ur)!==0;Lg(t,i?e:!1),t=r}var s=n.nodes&&n.nodes.t;if(s!==null)for(const a of s)(a.is_global||e)&&a.in()}}function Od(n,e){if(n.nodes)for(var t=n.nodes.start,r=n.nodes.end;t!==null;){var i=t===r?null:Sl(t);e.append(t),t=i}}let cs=!1;function Ff(n){cs=n}let Oe=null,Mr=!1;function kr(n){Oe=n}let rt=null;function di(n){rt=n}let ri=null;function Fg(n){Oe!==null&&((Oe.f&Mc)!==0||(Oe.f&Qn)!==0)&&(ri??(ri=new Set)).add(n)}let cr=null,vr=0,Ir=null;function hE(n){Ir=n}let Ug=1,xs=0,Ws=xs;function Uf(n){Ws=n}function $g(){return++Ug}function Rl(n){var e=n.f;if((e&Dt)!==0)return!0;if((e&wr)!==0){for(var t=n.deps,r=t.length,i=0;i<r;i++){var s=t[i];if(Rl(s)&&pg(s),s.wv>n.wv)return!0}(e&Lr)!==0&&Mn===null&&Jt(n,An)}return!1}function qg(n,e,t=!0){var r=n.reactions;if(r!==null&&!(ri!==null&&ri.has(n)))for(var i=0;i<r.length;i++){var s=r[i];(s.f&Qn)!==0?qg(s,e,!1):e===s&&(t?Jt(s,Dt):(s.f&An)!==0&&Jt(s,wr),Pd(s))}}function zg(n){var e=cr,t=vr,r=Ir,i=Oe,s=ri,a=Kn,l=Mr,c=Ws,h=n.f;cr=null,vr=0,Ir=null,Oe=(h&(Ur|as))===0?n:null,ri=null,qo(n.ctx),Mr=!1,Ws=++xs,n.ac!==null&&(ra(()=>{n.ac.abort(bl)}),n.ac=null);try{n.f|=Mc;var p=n.fn,m=p();n.f|=ta;var g=$f(n);if(cg()&&Ir!==null&&!Mr&&g!==null&&(n.f&(Qn|wr|Dt))===0)for(var T=0;T<Ir.length;T++)qg(Ir[T],n);if(i!==null&&i!==n){if(xs++,i.deps!==null)for(let w=0;w<t;w+=1)i.deps[w].rv=xs;if(e!==null)for(const w of e)w.rv=xs;Ir!==null&&(r===null?r=Ir:r.push(...Ir))}return(n.f&es)!==0&&(n.f^=es),m}catch(w){return $f(n),iE(w)}finally{n.f^=Mc,cr=e,vr=t,Ir=r,Oe=i,ri=s,qo(a),Mr=l,Ws=c}}function $f(n){var i;var e=n.deps,t=le==null?void 0:le.is_fork;if(cr!==null){var r;if(t||il(n,vr),e!==null&&vr>0)for(e.length=vr+cr.length,r=0;r<cr.length;r++)e[vr+r]=cr[r];else n.deps=e=cr;if(kd()&&(n.f&Lr)!==0)for(r=vr;r<e.length;r++)((i=e[r]).reactions??(i.reactions=[])).push(n)}else!t&&e!==null&&vr<e.length&&(il(n,vr),e.length=vr);return e}function dE(n,e){let t=e.reactions;if(t!==null){var r=ow.call(t,n);if(r!==-1){var i=t.length-1;i===0?t=e.reactions=null:(t[r]=t[i],t.pop())}}if(t===null&&(e.f&Qn)!==0&&(cr===null||!rl.call(cr,e))){var s=e;(s.f&Lr)!==0&&(s.f^=Lr),s.v!==un&&bd(s),s.ac!==null&&ra(()=>{s.ac.abort(bl),s.ac=null,Jt(s,Dt)}),Qw(s),il(s,0)}}function il(n,e){var t=n.deps;if(t!==null)for(var r=e;r<t.length;r++)dE(n,t[r])}function Bo(n){var e=n.f;if((e&Gn)===0){Jt(n,An);var t=rt;rt=n;try{(e&(Vr|Ed))!==0?cE(n):Dd(n),Vg(n);var r=zg(n);n.teardown=typeof r=="function"?r:null,n.wv=Ug;var i;Qm&&Lw&&(n.f&Dt)!==0&&n.deps}finally{rt=t}}}async function fE(){await Promise.resolve(),Xw()}function d(n){var e=n.f,t=(e&Qn)!==0;if(Oe!==null&&!Mr){var r=rt!==null&&(rt.f&Gn)!==0;if(!r&&(ri===null||!ri.has(n))){var i=Oe.deps;if((Oe.f&Mc)!==0)n.rv<xs&&(n.rv=xs,cr===null&&i!==null&&i[vr]===n?vr++:cr===null?cr=[n]:cr.push(n));else{Oe.deps??(Oe.deps=[]),rl.call(Oe.deps,n)||Oe.deps.push(n);var s=n.reactions;s===null?n.reactions=[Oe]:rl.call(s,Oe)||s.push(Oe)}}}if(cs&&ni.has(n))return ni.get(n);if(t){var a=n;if(cs){var l=a.v;return((a.f&An)===0&&a.reactions!==null||jg(a))&&(l=Rd(a)),ni.set(a,l),l}var c=(a.f&Lr)===0&&!Mr&&Oe!==null&&(Oe.f&Lr)!==0,h=(a.f&ta)===0;Rl(a)&&(c&&(a.f|=Lr),pg(a)),c&&!h&&(mg(a),Bg(a))}if(Mn!=null&&Mn.has(n))return Mn.get(n);if((n.f&es)!==0)throw n.v;return n.v}function Bg(n){if(n.f|=Lr,n.deps!==null)for(const t of n.deps){var e=t.reactions;e===null?t.reactions=[n]:rl.call(e,n)||e.push(n),(t.f&Qn)!==0&&(t.f&Lr)===0&&(mg(t),Bg(t))}}function jg(n){if(n.v===un)return!0;if(n.deps===null)return!1;for(const e of n.deps)if(ni.has(e)||(e.f&Qn)!==0&&jg(e))return!0;return!1}function _u(n){var e=Mr;try{return Mr=!0,n()}finally{Mr=e}}function pE(n){return n.endsWith("capture")&&n!=="gotpointercapture"&&n!=="lostpointercapture"}const mE=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function gE(n){return mE.includes(n)}const _E={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function vE(n){return n=n.toLowerCase(),_E[n]??n}const yE=["touchstart","touchmove"];function wE(n){return yE.includes(n)}const Ls=Symbol("events"),Wg=new Set,Mh=new Set;function Hg(n,e,t,r={}){function i(s){if(r.capture||xh.call(e,s),!s.cancelBubble)return ra(()=>t==null?void 0:t.call(this,s))}return n.startsWith("pointer")||n.startsWith("touch")||n==="wheel"?(i.__removed=!1,ti(()=>{i.__removed||e.addEventListener(n,i,r)})):e.addEventListener(n,i,r),i}function po(n,e,t,r,i){var s={capture:r,passive:i},a=Hg(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&mu(()=>{a.__removed=!0,e.removeEventListener(n,a,s)})}function ne(n,e,t){(e[Ls]??(e[Ls]={}))[n]=t}function Gg(n){for(var e=0;e<n.length;e++)Wg.add(n[e]);for(var t of Mh)t(n)}let th=null,nh=!1;function xh(n){var D,S;var e=this,t=e.ownerDocument,r=n.type,i=((D=n.composedPath)==null?void 0:D.call(n))||[],s=i[0]||n.target;th=n,nh||(nh=!0,setTimeout(()=>{nh=!1,th=null}));var a=0,l=th===n&&n[Ls];if(l){var c=i.indexOf(l);if(c!==-1&&(e===document||e===window)){n[Ls]=e;return}var h=i.indexOf(e);if(h===-1)return;c<=h&&(a=c)}if(s=i[a]||n.target,s!==e){Ym(n,"currentTarget",{configurable:!0,get(){return s||t}});var p=Oe,m=rt;kr(null),di(null);try{for(var g,T=[];s!==null&&s!==e;){try{var w=(S=s[Ls])==null?void 0:S[r];w!=null&&(!s.disabled||n.target===s)&&w.call(s,n)}catch(L){g?T.push(L):g=L}if(n.cancelBubble)break;a++,s=a<i.length?i[a]:null}if(g){for(let L of T)queueMicrotask(()=>{throw L});throw g}}finally{n[Ls]=e,delete n.currentTarget,kr(p),di(m)}}}var Gm;const rh=((Gm=globalThis==null?void 0:globalThis.window)==null?void 0:Gm.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function EE(n){return(rh==null?void 0:rh.createHTML(n))??n}function Kg(n){var e=Ng("template");return e.innerHTML=EE(n.replaceAll("<!>","<!---->")),e.content}function jo(n,e){var t=rt;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function Q(n,e){var t=(e&yw)!==0,r=(e&ww)!==0,i,s=!n.startsWith("<!>");return()=>{i===void 0&&(i=Kg(s?n:"<!>"+n),t||(i=Ks(i)));var a=r||Rg?document.importNode(i,!0):i.cloneNode(!0);if(t){var l=Ks(a),c=a.lastChild;jo(l,c)}else jo(a,a);return a}}function TE(n,e,t="svg"){var r=!n.startsWith("<!>"),i=`<${t}>${r?n:"<!>"+n}</${t}>`,s;return()=>{if(!s){var a=Kg(i),l=Ks(a);s=Ks(l)}var c=s.cloneNode(!0);return jo(c,c),c}}function IE(n,e){return TE(n,e,"svg")}function AE(n=""){{var e=Fr(n+"");return jo(e,e),e}}function Qg(){var n=document.createDocumentFragment(),e=document.createComment(""),t=Fr();return n.append(e,t),jo(e,t),n}function G(n,e){n!==null&&n.before(e)}function bE(n){let e=0,t=Gs(0),r;return()=>{kd()&&(d(t),Nd(()=>(e===0&&(r=_u(()=>n(()=>Qa(t)))),e+=1,()=>{ti(()=>{e-=1,e===0&&(r==null||r(),r=void 0,Qa(t))})})))}}var SE=ls|na;function RE(n,e,t,r){new CE(n,e,t,r)}var Ar,yd,br,$s,Wn,pr,tr,mr,Jr,qs,Xi,Uo,Tl,Ti,lu,Je,PE,kE,Lh,Hi,NE,Fh,Fa,wc,Uh,$h;class CE{constructor(e,t,r,i){Be(this,Je);Bn(this,"parent");Bn(this,"is_pending",!1);Bn(this,"transform_error");Be(this,Ar);Be(this,yd,null);Be(this,br);Be(this,$s);Be(this,Wn);Be(this,pr,null);Be(this,tr,null);Be(this,mr,null);Be(this,Jr,null);Be(this,qs,0);Be(this,Xi,0);Be(this,Uo,!1);Be(this,Tl,new Map);Be(this,Ti,null);Be(this,lu,bE(()=>(De(this,Ti,Gs(M(this,qs))),()=>{De(this,Ti,null)})));var s;De(this,Ar,e),De(this,br,t),De(this,$s,a=>{var l=rt;l.b=this,l.f|=Sh,r(a)}),this.parent=rt.b,this.transform_error=i??((s=this.parent)==null?void 0:s.transform_error)??(a=>a),De(this,Wn,ia(()=>{we(this,Je,Fh).call(this)},SE))}defer_effect(e){hg(e,M(this,Tl))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!M(this,br).pending}update_pending_count(e,t){we(this,Je,Uh).call(this,e,t),De(this,qs,M(this,qs)+e),!(!M(this,Ti)||M(this,Uo))&&(De(this,Uo,!0),ti(()=>{De(this,Uo,!1),M(this,Ti)&&zo(M(this,Ti),M(this,qs))}))}get_effect_pending(){return M(this,lu).call(this),d(M(this,Ti))}error(e){if(e===ng||!M(this,br).onerror&&!M(this,br).failed)throw e;le!=null&&le.is_fork?(M(this,pr)&&le.skip_effect(M(this,pr)),M(this,tr)&&le.skip_effect(M(this,tr)),M(this,mr)&&le.skip_effect(M(this,mr)),le.oncommit(()=>{we(this,Je,Hi).call(this)||we(this,Je,$h).call(this,e)})):we(this,Je,$h).call(this,e)}}Ar=new WeakMap,yd=new WeakMap,br=new WeakMap,$s=new WeakMap,Wn=new WeakMap,pr=new WeakMap,tr=new WeakMap,mr=new WeakMap,Jr=new WeakMap,qs=new WeakMap,Xi=new WeakMap,Uo=new WeakMap,Tl=new WeakMap,Ti=new WeakMap,lu=new WeakMap,Je=new WeakSet,PE=function(){try{De(this,pr,nr(()=>M(this,$s).call(this,M(this,Ar))))}catch(e){this.error(e)}},kE=function(e){const t=M(this,br).failed,{reset:r,invoke_onerror:i}=we(this,Je,Lh).call(this,e);ti(i),t&&De(this,mr,nr(()=>{t(M(this,Ar),()=>e,()=>r)}))},Lh=function(e){var t=!1,r=!1;const i=()=>{if(!we(this,Je,Hi).call(this)){if(t){bw();return}t=!0,r&&xw(),M(this,mr)!==null&&js(M(this,mr),()=>{De(this,mr,null)}),we(this,Je,wc).call(this,()=>{we(this,Je,Fh).call(this)})}};return{reset:i,invoke_onerror:()=>{var a,l;if(!we(this,Je,Hi).call(this))try{r=!0,(l=(a=M(this,br)).onerror)==null||l.call(a,e,i),r=!1}catch(c){Zr(c,M(this,Wn)&&M(this,Wn).parent)}}}},Hi=function(){return(M(this,Wn).f&(Gn|Oc))!==0},NE=function(){const e=M(this,br).pending;e&&(this.is_pending=!0,De(this,tr,nr(()=>e(M(this,Ar)))),ti(()=>{if(!we(this,Je,Hi).call(this)){var t=De(this,Jr,document.createDocumentFragment()),r=Fr(),i=!1;if(t.append(r),De(this,pr,we(this,Je,wc).call(this,()=>{try{return nr(()=>M(this,$s).call(this,r))}catch(s){try{this.error(s),i=!0}catch(a){Zr(a,M(this,Wn).parent)}return null}})),M(this,pr)===null){De(this,Jr,null),i&&we(this,Je,Fa).call(this,le);return}M(this,Xi)===0&&(M(this,Ar).before(t),De(this,Jr,null),js(M(this,tr),()=>{De(this,tr,null)}),we(this,Je,Fa).call(this,le))}}))},Fh=function(){try{if(this.is_pending=this.has_pending_snippet(),De(this,Xi,0),De(this,qs,0),De(this,pr,nr(()=>{M(this,$s).call(this,M(this,Ar))})),M(this,Xi)>0){var e=De(this,Jr,document.createDocumentFragment());Od(M(this,pr),e);const t=M(this,br).pending;De(this,tr,nr(()=>t(M(this,Ar))))}else we(this,Je,Fa).call(this,le)}catch(t){this.error(t)}},Fa=function(e){this.is_pending=!1,e.transfer_reactions(M(this,Tl))},wc=function(e){var t=rt,r=Oe,i=Kn;di(M(this,Wn)),kr(M(this,Wn)),qo(M(this,Wn).ctx);try{return Hs.ensure(),e()}finally{di(t),kr(r),qo(i)}},Uh=function(e,t){var r;if(!this.has_pending_snippet()){this.parent&&we(r=this.parent,Je,Uh).call(r,e,t);return}De(this,Xi,M(this,Xi)+e),M(this,Xi)===0&&(we(this,Je,Fa).call(this,t),M(this,tr)&&js(M(this,tr),()=>{De(this,tr,null)}),M(this,Jr)&&(M(this,Ar).before(M(this,Jr)),De(this,Jr,null)))},$h=function(e){M(this,pr)&&(xn(M(this,pr)),De(this,pr,null)),M(this,tr)&&(xn(M(this,tr)),De(this,tr,null)),M(this,mr)&&(xn(M(this,mr)),De(this,mr,null));let t=M(this,br).failed;const r=i=>{if(we(this,Je,Hi).call(this))return;const{reset:s,invoke_onerror:a}=we(this,Je,Lh).call(this,i);a(),t&&!we(this,Je,Hi).call(this)&&De(this,mr,we(this,Je,wc).call(this,()=>{try{return nr(()=>{var l=rt;l.b=this,l.f|=Sh,t(M(this,Ar),()=>i,()=>s)})}catch(l){return Zr(l,M(this,Wn).parent),null}}))};ti(()=>{if(!we(this,Je,Hi).call(this)){var i;try{i=this.transform_error(e)}catch(s){Zr(s,M(this,Wn)&&M(this,Wn).parent);return}i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(r,s=>Zr(s,M(this,Wn)&&M(this,Wn).parent)):r(i)}})};function H(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[Va]??(n[Va]=n.nodeValue))&&(n[Va]=t,n.nodeValue=`${t}`)}function DE(n,e){return OE(n,e)}const sc=new Map;function OE(n,{target:e,anchor:t,props:r={},events:i,context:s,intro:a=!0,transformError:l}){nE();var c=void 0,h=aE(()=>{var p=t??e.appendChild(Fr());RE(p,{pending:()=>{}},T=>{Id({});var w=Kn;s&&(w.c=s),i&&(r.$$events=i),c=n(T,r)||lg(),Ad()},l);var m=new Set,g=T=>{for(var w=0;w<T.length;w++){var D=T[w];if(!m.has(D)){m.add(D);var S=wE(D);for(const B of[e,document]){var L=sc.get(B);L===void 0&&(L=new Map,sc.set(B,L));var $=L.get(D);$===void 0?(B.addEventListener(D,xh,{passive:S}),L.set(D,1)):L.set(D,$+1)}}}};return g(hu(Wg)),Mh.add(g),()=>{var S;for(var T of m)for(const L of[e,document]){var w=sc.get(L),D=w.get(T);--D==0?(L.removeEventListener(T,xh),w.delete(T),w.size===0&&sc.delete(L)):w.set(T,D)}Mh.delete(g),p!==t&&((S=p.parentNode)==null||S.removeChild(p))}});return VE.set(c,h),c}let VE=new WeakMap;var Or,Xr,gr,zs,Il,Al,cu;class Vd{constructor(e,t=!0){Bn(this,"anchor");Be(this,Or,new Map);Be(this,Xr,new Map);Be(this,gr,new Map);Be(this,zs,new Set);Be(this,Il,!0);Be(this,Al,e=>{if(M(this,Or).has(e)){var t=M(this,Or).get(e),r=M(this,Xr).get(t);if(r)Fc(r),M(this,zs).delete(t);else{var i=M(this,gr).get(t);i&&(Fc(i.effect),M(this,Xr).set(t,i.effect),M(this,gr).delete(t),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),r=i.effect)}for(const[s,a]of M(this,Or)){if(M(this,Or).delete(s),s===e)break;const l=M(this,gr).get(a);l&&(xn(l.effect),M(this,gr).delete(a))}for(const[s,a]of M(this,Xr)){if(s===t||M(this,zs).has(s))continue;const l=()=>{if(Array.from(M(this,Or).values()).includes(s)){var h=document.createDocumentFragment();Od(a,h),h.append(Fr()),M(this,gr).set(s,{effect:a,fragment:h})}else xn(a);M(this,zs).delete(s),M(this,Xr).delete(s)};M(this,Il)||!r?(M(this,zs).add(s),js(a,l,!1)):l()}}});Be(this,cu,e=>{M(this,Or).delete(e);const t=Array.from(M(this,Or).values());for(const[r,i]of M(this,gr))t.includes(r)||(xn(i.effect),M(this,gr).delete(r))});this.anchor=e,De(this,Il,t)}ensure(e,t){var r=le,i=kg();if(t&&!M(this,Xr).has(e)&&!M(this,gr).has(e))if(i){var s=document.createDocumentFragment(),a=Fr();s.append(a),M(this,gr).set(e,{effect:nr(()=>t(a)),fragment:s})}else M(this,Xr).set(e,nr(()=>t(this.anchor)));if(M(this,Or).set(r,e),i){for(const[l,c]of M(this,Xr))l===e?r.unskip_effect(c):r.skip_effect(c);for(const[l,c]of M(this,gr))l===e?r.unskip_effect(c.effect):r.skip_effect(c.effect);r.oncommit(M(this,Al)),r.ondiscard(M(this,cu))}else M(this,Al).call(this,r)}}Or=new WeakMap,Xr=new WeakMap,gr=new WeakMap,zs=new WeakMap,Il=new WeakMap,Al=new WeakMap,cu=new WeakMap;function de(n,e,t=!1){var r=new Vd(n),i=t?ls:0;function s(a,l){r.ensure(a,l)}ia(()=>{var a=!1;e((l,c=0)=>{a=!0,s(c,l)}),a||s(-1,null)},i)}function Ec(n,e){return e}function ME(n,e,t){for(var r=[],i=e.length,s,a=e.length,l=0;l<i;l++){let m=e[l];js(m,()=>{if(s){if(s.pending.delete(m),s.done.add(m),s.pending.size===0){var g=n.outrogroups;qh(n,hu(s.done)),g.delete(s),g.size===0&&(n.outrogroups=null)}}else a-=1},!1)}if(a===0){var c=r.length===0&&t!==null&&n.pending.size===0;if(c){var h=t,p=h.parentNode;rE(p),p.append(h),n.items.clear()}qh(n,e,!c)}else s={pending:new Set(e),done:new Set},(n.outrogroups??(n.outrogroups=new Set)).add(s)}function qh(n,e,t=!0){var r;if(n.pending.size>0){r=new Set;for(const a of n.pending.values())for(const l of a)r.add(n.items.get(l).e)}for(var i=0;i<e.length;i++){var s=e[i];if(r!=null&&r.has(s)){s.f|=ei;const a=document.createDocumentFragment();Od(s,a)}else xn(e[i],t)}}var qf;function Nr(n,e,t,r,i,s=null){var a=n,l=new Map,c=(e&tg)!==0;if(c){var h=n;a=h.appendChild(Fr())}var p=null,m=Gw(()=>{var $=t();return uu($)?$:$==null?[]:hu($)}),g=new Map,T=!0;function w($){if((L.effect.f&Gn)===0){L.pending.delete($);var B=d(m);L.fallback=p,xE(L,B,a,e,r),p!==null&&(B.length===0?(p.f&ei)===0?Fc(p):(p.f^=ei,Ua(p,null,a)):js(p,()=>{p=null}))}}function D($){L.pending.delete($)}var S=ia(()=>{for(var $=d(m),B=$.length,re=new Set,ve=le,Y=kg(),b=0;b<B;b+=1){var v=$[b],E=r(v,b),R=T?null:l.get(E);R?(R.v&&zo(R.v,v),R.i&&zo(R.i,b),Y&&ve.unskip_effect(R.e)):(R=LE(l,T?a:qf??(qf=Fr()),v,E,b,i,e,t),T||(R.e.f|=ei),l.set(E,R)),re.add(E)}if(B===0&&s&&!p&&(T?p=nr(()=>s(a)):(p=nr(()=>s(qf??(qf=Fr()))),p.f|=ei)),B>re.size&&Cw(),!T)if(g.set(ve,re),Y){for(const[C,P]of l)re.has(C)||ve.skip_effect(P.e);ve.oncommit(w),ve.ondiscard(D)}else w(ve);d(m)}),L={effect:S,items:l,pending:g,outrogroups:null,fallback:p};T=!1}function Ca(n){for(;n!==null&&(n.f&Ur)===0;)n=n.next;return n}function xE(n,e,t,r,i){var R,C,P,A,pt,pn,ir,Fn,mn;var s=(r&_w)!==0,a=e.length,l=n.items,c=Ca(n.effect.first),h,p=null,m,g=[],T=[],w,D,S,L;if(s)for(L=0;L<a;L+=1)w=e[L],D=i(w,L),S=l.get(D).e,(S.f&ei)===0&&((C=(R=S.nodes)==null?void 0:R.a)==null||C.measure(),(m??(m=new Set)).add(S));for(L=0;L<a;L+=1){if(w=e[L],D=i(w,L),S=l.get(D).e,n.outrogroups!==null)for(const W of n.outrogroups)W.pending.delete(S),W.done.delete(S);if((S.f&rr)!==0&&(Fc(S),s&&((A=(P=S.nodes)==null?void 0:P.a)==null||A.unfix(),(m??(m=new Set)).delete(S))),(S.f&ei)!==0)if(S.f^=ei,S===c)Ua(S,null,t);else{var $=p?p.next:c;S===n.effect.last&&(n.effect.last=S.prev),S.prev&&(S.prev.next=S.next),S.next&&(S.next.prev=S.prev),Bi(n,p,S),Bi(n,S,$),Ua(S,$,t),p=S,g=[],T=[],c=Ca(p.next);continue}if(S!==c){if(h!==void 0&&h.has(S)){if(g.length<T.length){var B=T[0],re;p=B.prev;var ve=g[0],Y=g[g.length-1];for(re=0;re<g.length;re+=1)Ua(g[re],B,t);for(re=0;re<T.length;re+=1)h.delete(T[re]);Bi(n,ve.prev,Y.next),Bi(n,p,ve),Bi(n,Y,B),c=B,p=Y,L-=1,g=[],T=[]}else h.delete(S),Ua(S,c,t),Bi(n,S.prev,S.next),Bi(n,S,p===null?n.effect.first:p.next),Bi(n,p,S),p=S;continue}for(g=[],T=[];c!==null&&c!==S;)(h??(h=new Set)).add(c),T.push(c),c=Ca(c.next);if(c===null)continue}(S.f&ei)===0&&g.push(S),p=S,c=Ca(S.next)}if(n.outrogroups!==null){for(const W of n.outrogroups)W.pending.size===0&&(qh(n,hu(W.done)),(pt=n.outrogroups)==null||pt.delete(W));n.outrogroups.size===0&&(n.outrogroups=null)}if(c!==null||h!==void 0){var b=[];if(h!==void 0)for(S of h)(S.f&rr)===0&&b.push(S);for(;c!==null;)(c.f&rr)===0&&c!==n.fallback&&b.push(c),c=Ca(c.next);var v=b.length;if(v>0){var E=(r&tg)!==0&&a===0?t:null;if(s){for(L=0;L<v;L+=1)(ir=(pn=b[L].nodes)==null?void 0:pn.a)==null||ir.measure();for(L=0;L<v;L+=1)(mn=(Fn=b[L].nodes)==null?void 0:Fn.a)==null||mn.fix()}ME(n,b,E)}}s&&ti(()=>{var W,Vt;if(m!==void 0)for(S of m)(Vt=(W=S.nodes)==null?void 0:W.a)==null||Vt.apply()})}function LE(n,e,t,r,i,s,a,l){var c=(a&mw)!==0?(a&vw)===0?eE(t,!1,!1):Gs(t):null,h=(a&gw)!==0?Gs(i):null;return{v:c,i:h,e:nr(()=>(s(e,c??t,h??i,l),()=>{n.delete(r)}))}}function Ua(n,e,t){if(n.nodes)for(var r=n.nodes.start,i=n.nodes.end,s=e&&(e.f&ei)===0?e.nodes.start:t;r!==null;){var a=Sl(r);if(s.before(r),r===i)return;r=a}}function Bi(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function FE(n,e,...t){var r=new Vd(n);ia(()=>{const i=e()??null;r.ensure(i,i&&(s=>i(s,...t)))},ls)}function UE(n,e,t,r,i,s){var a=null,l=n,c=new Vd(l,!1);ia(()=>{const h=e()||null;var p=Ew;if(h===null){c.ensure(null,null);return}return c.ensure(h,m=>{if(h){var g=ig;if(a=Ng(h,p),jo(a,a),r){var T=null,w=a.appendChild(Fr());r(a,w),T==null||T.remove()}rt.nodes.end=a,g||m.before(a)}}),()=>{}},ls),mu(()=>{})}function $E(n,e){var t;t=document.head.appendChild(Fr());try{ia(()=>{var r=nr(()=>e(t));r.f|=Zm,ig||(r.nodes===null?r.nodes={start:t,end:t,a:null,t:null}:r.nodes.end=t)})}finally{}}function qE(n,e){var t=void 0,r;Og(()=>{t!==(t=e())&&(r&&(xn(r),r=null),t&&(r=nr(()=>{gu(()=>t(n))})))})}function Yg(n){var e,t,r="";if(typeof n=="string"||typeof n=="number")r+=n;else if(typeof n=="object")if(Array.isArray(n)){var i=n.length;for(e=0;e<i;e++)n[e]&&(t=Yg(n[e]))&&(r&&(r+=" "),r+=t)}else for(t in n)n[t]&&(r&&(r+=" "),r+=t);return r}function zE(){for(var n,e,t=0,r="",i=arguments.length;t<i;t++)(n=arguments[t])&&(e=Yg(n))&&(r&&(r+=" "),r+=e);return r}function BE(n){return typeof n=="object"?zE(n):n??""}const zf=[...` 	
\r\f \v\uFEFF`];function jE(n,e,t){var r=n==null?"":""+n;if(e&&(r=r?r+" "+e:e),t){for(var i of Object.keys(t))if(t[i])r=r?r+" "+i:i;else if(r.length)for(var s=i.length,a=0;(a=r.indexOf(i,a))>=0;){var l=a+s;(a===0||zf.includes(r[a-1]))&&(l===r.length||zf.includes(r[l]))?r=(a===0?"":r.substring(0,a))+r.substring(l+1):a=l}}return r===""?null:r}function Bf(n,e=!1){var t=e?" !important;":";",r="";for(var i of Object.keys(n)){var s=n[i];s!=null&&s!==""&&(r+=" "+i+": "+s+t)}return r}function ih(n){return n[0]!=="-"||n[1]!=="-"?n.toLowerCase():n}function WE(n,e){if(e){var t="",r,i;if(Array.isArray(e)?(r=e[0],i=e[1]):r=e,n){n=String(n).replaceAll(/\/\*.*?\*\//g,"").trim();var s=!1,a=0,l=!1,c=[];r&&c.push(...Object.keys(r).map(ih)),i&&c.push(...Object.keys(i).map(ih));var h=0,p=-1;const D=n.length;for(var m=0;m<D;m++){var g=n[m];if(l?g==="/"&&n[m-1]==="*"&&(l=!1):s?s===g&&(s=!1):g==="/"&&n[m+1]==="*"?l=!0:g==='"'||g==="'"?s=g:g==="("?a++:g===")"&&a--,!l&&s===!1&&a===0){if(g===":"&&p===-1)p=m;else if(g===";"||m===D-1){if(p!==-1){var T=ih(n.substring(h,p).trim());if(!c.includes(T)){g!==";"&&m++;var w=n.substring(h,m).trim();t+=" "+w+";"}}h=m+1,p=-1}}}}return r&&(t+=Bf(r)),i&&(t+=Bf(i,!0)),t=t.trim(),t===""?null:t}return n==null?null:String(n)}function In(n,e,t,r,i,s){var a=n[Rh];if(a!==t||a===void 0){var l=jE(t,r,s);l==null?n.removeAttribute("class"):e?n.className=l:n.setAttribute("class",l),n[Rh]=t}else if(s&&i!==s)for(var c in s){var h=!!s[c];(i==null||h!==!!i[c])&&n.classList.toggle(c,h)}return s}function sh(n,e={},t,r){for(var i in t){var s=t[i];e[i]!==s&&(t[i]==null?n.style.removeProperty(i):n.style.setProperty(i,s,r))}}function Jg(n,e,t,r){var i=n[Ch];if(i!==e){var s=WE(e,r);s==null?n.removeAttribute("style"):n.style.cssText=s,n[Ch]=e}else r&&(Array.isArray(r)?(sh(n,t==null?void 0:t[0],r[0]),sh(n,t==null?void 0:t[1],r[1],"important")):sh(n,t,r));return r}function Xg(n,e){e?n.hasAttribute("selected")||n.setAttribute("selected",""):n.removeAttribute("selected")}function jf(n,e){var t=!("__defaultValue"in n);!t&&n.__defaultValue===e||(n.__defaultValue=e,Zg(n,!t||"__value"in n))}function Zg(n,e){var t=n.__defaultValue,r=n.multiple,i=r?t??[]:null;if(!(r&&!uu(i))){var s=n.selectedIndex,a=e&&r?new Set(n.selectedOptions):null;for(var l of n.options){var c=Ro(l);Xg(l,r?i.includes(c):bg(c,t))}if(e)if(a!==null)for(l of n.options){var h=a.has(l);l.selected!==h&&(l.selected=h)}else n.selectedIndex!==s&&(n.selectedIndex=s)}}function Uc(n,e,t=!1){if(n.multiple){if(e==null)return;if(!uu(e))return Aw();for(var r of n.options)r.selected=e.includes(Ro(r));return}for(r of n.options){var i=Ro(r);if(bg(i,e)){r.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function Tc(n){var e=new MutationObserver(t=>{t.every(HE)||("__defaultValue"in n&&Zg(n,!1),"__value"in n&&Uc(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),mu(()=>{e.disconnect()})}function oh(n,e,t=e){var r=new WeakSet,i=!0;Sd(n,"change",s=>{var a=s?"[selected]":":checked",l;if(n.multiple)l=[].map.call(n.querySelectorAll(a),Ro);else{var c=n.querySelector(a)??n.querySelector("option:not([disabled])");l=c&&Ro(c)}t(l),n.__value=l,le!==null&&r.add(le)}),gu(()=>{var s=e();if(n===document.activeElement){var a=le;if(r.has(a))return}if(Uc(n,s,i),i&&s===void 0){var l=n.querySelector(":checked");l!==null&&(s=Ro(l),t(s))}n.__value=s,i=!1})}function Ro(n){return"__value"in n?n.__value:n.value}function HE(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const Pa=Symbol("class"),ka=Symbol("style"),e_=Symbol("is custom element"),t_=Symbol("is html"),GE=fu?"input":"INPUT",KE=fu?"option":"OPTION",n_=fu?"select":"SELECT",QE=fu?"progress":"PROGRESS";function Qt(n,e,t,r){var i=r_(n),s=i[e];s!==(i[e]=t)&&(e==="loading"&&(n[pw]=t),t==null?n.removeAttribute(e):typeof t!="string"&&i_(n).has(e)?n[e]=t:n.setAttribute(e,t))}function YE(n,e,t,r,i=!1,s=!1){var a=r_(n),l=a[e_],c=!a[t_],h=e||{},p=n.nodeName===KE,m=n.nodeName===n_;try{for(var g in e)!(g in t)&&g[0]+g[1]!=="$$"&&(t[g]=null);t.class?t.class=BE(t.class):(r||t[Pa])&&(t.class=null),t[ka]&&(t.style??(t.style=null));var T=i_(n);if(n.nodeName===GE&&"type"in t&&("value"in t||"__value"in t)){var w=t.type;(w!==h.type||w===void 0&&n.hasAttribute("type"))&&(h.type=w,Qt(n,"type",w,s))}for(const Y in t){let b=t[Y];if(p&&Y==="value"&&b==null){n.value=n.__value="",h[Y]=b;continue}if(Y==="class"){var D=n.namespaceURI==="http://www.w3.org/1999/xhtml";In(n,D,b,r,e==null?void 0:e[Pa],t[Pa]),h[Y]=b,h[Pa]=t[Pa];continue}if(Y==="style"){Jg(n,b,e==null?void 0:e[ka],t[ka]),h[Y]=b,h[ka]=t[ka];continue}var S=h[Y];if(!(b===S&&!(b===void 0&&n.hasAttribute(Y)))){h[Y]=b;var L=Y[0]+Y[1];if(L!=="$$")if(L==="on"){const v={},E="$$"+Y;let R=Y.slice(2);var $=gE(R);if(pE(R)&&(R=R.slice(0,-7),v.capture=!0),!$&&S){if(b!=null)continue;n.removeEventListener(R,h[E],v),h[E]=null}if($)ne(R,n,b),Gg([R]);else if(b!=null){let C=function(P){h[Y].call(this,P)};var ve=C;h[E]=Hg(R,n,C,v)}}else if(Y==="style")Qt(n,Y,b);else if(Y==="autofocus")Bw(n,!!b);else if(!l&&(Y==="__value"||Y==="value"&&b!=null))n.__value=b,(S==null||n.value!==b||b===0&&n.nodeName===QE)&&(n.value=b);else if(Y==="selected"&&p)Xg(n,b);else{var B=Y;c||(B=vE(B));var re=B==="defaultValue"||B==="defaultChecked";if(m&&B==="defaultValue")continue;if(b==null&&!l&&!re)if(a[Y]=null,B==="value"||B==="checked"){let v=n;const E=e===void 0;if(B==="value"){let R=v.defaultValue;v.removeAttribute(B),v.defaultValue=R,v.value=v.__value=E?R:null}else{let R=v.defaultChecked;v.removeAttribute(B),v.defaultChecked=R,v.checked=E?R:!1}}else n.removeAttribute(Y);else re||(l||typeof b!="string")&&T.has(B)?(n[B]=b,B in a&&(a[B]=un)):typeof b!="function"&&Qt(n,B,b,s)}}}}finally{}return h}function Wf(n,e,t=[],r=[],i=[],s,a=!1,l=!1){dg(i,t,r,c=>{var h=void 0,p={},m=n.nodeName===n_,g=!1;if(Og(()=>{var w=e(...c.map(d)),D=YE(n,h,w,s,a,l);if(g&&m){var S=n;"defaultValue"in w&&jf(S,w.defaultValue),"value"in w&&Uc(S,w.value)}for(let $ of Object.getOwnPropertySymbols(p))w[$]||xn(p[$]);for(let $ of Object.getOwnPropertySymbols(w)){var L=w[$];$.description===Tw&&(!h||L!==h[$])&&(p[$]&&xn(p[$]),p[$]=nr(()=>qE(n,()=>L))),D[$]=L}h=D}),m){var T=n;gu(()=>{var w=h;"defaultValue"in w&&jf(T,w.defaultValue),Uc(T,w.value,!0),Tc(T)})}g=!0})}function r_(n){return n[_c]??(n[_c]={[e_]:n.nodeName.includes("-"),[t_]:n.namespaceURI===rg})}var Hf=new Map;function i_(n){var e=n.getAttribute("is")||n.nodeName,t=Hf.get(e);if(t)return t;Hf.set(e,t=new Set);for(var r,i=n,s=Element.prototype;s!==i;){r=aw(i);for(var a in r)r[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&t.add(a);i=Jm(i)}return t}function vt(n,e,t=e){var r=new WeakSet;Sd(n,"input",async i=>{var s=i?n.defaultValue:n.value;if(s=ah(n)?lh(s):s,t(s),le!==null&&r.add(le),await fE(),s!==(s=e())){var a=n.selectionStart,l=n.selectionEnd,c=n.value.length;if(n.value=s??"",l!==null){var h=n.value.length;a===l&&l===c&&h>c?(n.selectionStart=h,n.selectionEnd=h):(n.selectionStart=a,n.selectionEnd=Math.min(l,h))}}}),_u(e)==null&&n.value&&(t(ah(n)?lh(n.value):n.value),le!==null&&r.add(le)),Nd(()=>{var i=e();if(n===document.activeElement){var s=le;if(r.has(s))return}ah(n)&&i===lh(n.value)||n.type==="date"&&!i&&!n.value||i!==n.value&&(n.value=i??"")})}function oc(n,e,t=e){Sd(n,"change",r=>{var i=r?n.defaultChecked:n.checked;t(i)}),_u(e)==null&&t(n.checked),Nd(()=>{var r=e();n.checked=!!r})}function ah(n){var e=n.type;return e==="number"||e==="range"}function lh(n){return n===""?null:+n}const JE={get(n,e){if(!n.exclude.has(e))return n.props[e]},set(n,e){return!1},getOwnPropertyDescriptor(n,e){if(!n.exclude.has(e)&&e in n.props)return{enumerable:!0,configurable:!0,value:n.props[e]}},has(n,e){return n.exclude.has(e)?!1:e in n.props},ownKeys(n){return Reflect.ownKeys(n.props).filter(e=>!n.exclude.has(e))}};function Ut(n,e,t){return new Proxy({props:n,exclude:e},JE)}const XE={get(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(Ra(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r)return r[e]}},set(n,e,t){let r=n.props.length;for(;r--;){let i=n.props[r];Ra(i)&&(i=i());const s=Bs(i,e);if(s&&s.set)return s.set(t),!0}return!1},getOwnPropertyDescriptor(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(Ra(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r){const i=Bs(r,e);return i&&!i.configurable&&(i.configurable=!0),i}}},has(n,e){if(e===So||e===fw)return!1;for(let t of n.props)if(Ra(t)&&(t=t()),t!=null&&e in t)return!0;return!1},ownKeys(n){const e=[];for(let t of n.props)if(Ra(t)&&(t=t()),!!t){for(const r in t)e.includes(r)||e.push(r);for(const r of Object.getOwnPropertySymbols(t))e.includes(r)||e.push(r)}return e}};function qt(...n){return new Proxy({props:n},XE)}function yi(n,e,t,r){var i=void 0,s=()=>(i??(i=pu(r)),d(i)),a;a=n[e],a===void 0&&r!==void 0&&(a=s());var l;return l=()=>{var c=n[e];return c===void 0?s():c},l}function ZE(n){Kn===null&&ag(),Vh(()=>{const e=_u(n);if(typeof e=="function")return e})}const eT="modulepreload",tT=function(n){return"/"+n},Gf={},nT=function(e,t,r){let i=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=a(t.map(h=>{if(h=tT(h),h in Gf)return;Gf[h]=!0;const p=h.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${m}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":eT,p||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),p)return new Promise((T,w)=>{g.addEventListener("load",T),g.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function rT(n={}){const{immediate:e=!1,onNeedRefresh:t,onOfflineReady:r,onRegistered:i,onRegisteredSW:s,onRegisterError:a}=n;let l,c;const h=async(m=!0)=>{await c};async function p(){if("serviceWorker"in navigator){if(l=await nT(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/sw.js",{scope:"/",type:"classic"})).catch(m=>{a==null||a(m)}),!l)return;l.addEventListener("activated",m=>{(m.isUpdate||m.isExternal)&&window.location.reload()}),l.addEventListener("installed",m=>{m.isUpdate||r==null||r()}),l.register({immediate:e}).then(m=>{s?s("/sw.js",m):i==null||i(m)}).catch(m=>{a==null||a(m)})}}return c=p(),h}const iT="5";var Km;typeof window<"u"&&((Km=window.__svelte??(window.__svelte={})).v??(Km.v=new Set)).add(iT);/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ns={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function ch(n){return n!=null}function sT(n,e={}){var g,T;const t=e.attributeNames??{},r=w=>t[w]??w,i=n.size??n.width??Ns.width,s=n.size??n.height??Ns.height,a=((g=n.aliases)==null?void 0:g.filter(w=>typeof w=="string"&&w.trim()!=="").map(w=>`lucide-${w}`))??[],l=[...n.name?[`lucide-${n.name}`]:[],...a],c=((T=e.className)==null?void 0:T.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?zh(...c):zh("lucide",...l,...c),p=e.absoluteStrokeWidth?Number(e.strokeWidth??Ns["stroke-width"])*Number(n.size??n.width??Ns.width)/Number(e.size??e.width??Ns.width):e.strokeWidth??Ns["stroke-width"];return["svg",{...Object.entries(Ns).reduce((w,[D,S])=>(w[r(D)]=S,w),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&ch(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&ch(e.width)&&{[r("width")]:e.width},..."height"in e&&ch(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:p,...h&&{[r("class")]:h},[r("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},n.node.map(w=>{const[D,S,L]=w,$=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...S}:S;return L?[D,$,L]:[D,$]})]}/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=n=>{for(const e in n)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aT=Symbol("lucide-context"),lT=()=>$w(aT);var cT=new Set(["$$slots","$$events","$$legacy","color","size","width","height","strokeWidth","absoluteStrokeWidth","nonScalingStroke","iconNode","icon","class","children"]),uT=IE("<svg><!><!></svg>");function zt(n,e){Id(e,!0);const t=lT()??{},r=yi(e,"color",19,()=>t.color??"currentColor"),i=yi(e,"size",19,()=>t.size??24),s=yi(e,"width",19,i),a=yi(e,"height",19,i),l=yi(e,"strokeWidth",19,()=>t.strokeWidth??2),c=yi(e,"absoluteStrokeWidth",19,()=>t.absoluteStrokeWidth??!1),h=yi(e,"nonScalingStroke",19,()=>t.nonScalingStroke??!1),p=yi(e,"iconNode",19,()=>[]),m=yi(e,"icon",19,()=>({node:p(),aliases:[],size:24})),g=Ut(e,cT),T=On(()=>!!e.children||oT(g)),w=On(()=>sT(m(),{color:r(),width:s(),height:a(),strokeWidth:l(),absoluteStrokeWidth:c(),nonScalingStroke:h(),className:zh("lucide-icon",t.class),hasA11yProp:d(T),attributes:g})),D=On(()=>Df(d(w),3)),S=On(()=>d(D)[1]),L=On(()=>hw(d(D)[2],()=>[],!0)),$=On(()=>({...d(S),class:[...d(S).class.split(" "),e.class]}));var B=uT();Wf(B,()=>({...d($)}));var re=I(B);Nr(re,17,()=>d(L),Ec,(Y,b)=>{var v=On(()=>Df(d(b),2));let E=()=>d(v)[0],R=()=>d(v)[1];var C=Qg(),P=er(C);UE(P,E,!0,(A,pt)=>{Wf(A,()=>({...R()}))}),G(Y,C)});var ve=y(re);FE(ve,()=>e.children??wd),G(n,B),Ad()}const s_={name:"arrow-down-left",size:24,node:[["path",{d:"M17 7 7 17"}],["path",{d:"M17 17H7V7"}]]};s_.node;var hT=new Set(["$$slots","$$events","$$legacy"]);function ac(n,e){let t=Ut(e,hT);zt(n,qt(()=>t,{get icon(){return s_}}))}const o_={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]};o_.node;var dT=new Set(["$$slots","$$events","$$legacy"]);function Kf(n,e){let t=Ut(e,dT);zt(n,qt(()=>t,{get icon(){return o_}}))}const a_={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]};a_.node;var fT=new Set(["$$slots","$$events","$$legacy"]);function lc(n,e){let t=Ut(e,fT);zt(n,qt(()=>t,{get icon(){return a_}}))}const l_={name:"boxes",size:24,node:[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]};l_.node;var pT=new Set(["$$slots","$$events","$$legacy"]);function mo(n,e){let t=Ut(e,pT);zt(n,qt(()=>t,{get icon(){return l_}}))}const c_={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5"}]]};c_.node;var mT=new Set(["$$slots","$$events","$$legacy"]);function Na(n,e){let t=Ut(e,mT);zt(n,qt(()=>t,{get icon(){return c_}}))}const u_={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6"}]]};u_.node;var gT=new Set(["$$slots","$$events","$$legacy"]);function uh(n,e){let t=Ut(e,gT);zt(n,qt(()=>t,{get icon(){return u_}}))}const h_={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]],aliases:["alert-circle","circle-alert"]};h_.node;var _T=new Set(["$$slots","$$events","$$legacy"]);function hh(n,e){let t=Ut(e,_T);zt(n,qt(()=>t,{get icon(){return h_}}))}const d_={name:"clipboard-list",size:24,node:[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]]};d_.node;var vT=new Set(["$$slots","$$events","$$legacy"]);function Qf(n,e){let t=Ut(e,vT);zt(n,qt(()=>t,{get icon(){return d_}}))}const f_={name:"lock-keyhole",size:24,node:[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]};f_.node;var yT=new Set(["$$slots","$$events","$$legacy"]);function dh(n,e){let t=Ut(e,yT);zt(n,qt(()=>t,{get icon(){return f_}}))}const p_={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]]};p_.node;var wT=new Set(["$$slots","$$events","$$legacy"]);function fh(n,e){let t=Ut(e,wT);zt(n,qt(()=>t,{get icon(){return p_}}))}const m_={name:"minus",size:24,node:[["path",{d:"M5 12h14"}]]};m_.node;var ET=new Set(["$$slots","$$events","$$legacy"]);function Yf(n,e){let t=Ut(e,ET);zt(n,qt(()=>t,{get icon(){return m_}}))}const g_={name:"package-plus",size:24,node:[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]]};g_.node;var TT=new Set(["$$slots","$$events","$$legacy"]);function Da(n,e){let t=Ut(e,TT);zt(n,qt(()=>t,{get icon(){return g_}}))}const __={name:"plus",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]};__.node;var IT=new Set(["$$slots","$$events","$$legacy"]);function go(n,e){let t=Ut(e,IT);zt(n,qt(()=>t,{get icon(){return __}}))}const v_={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]};v_.node;var AT=new Set(["$$slots","$$events","$$legacy"]);function Oa(n,e){let t=Ut(e,AT);zt(n,qt(()=>t,{get icon(){return v_}}))}const y_={name:"settings-2",size:24,node:[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]};y_.node;var bT=new Set(["$$slots","$$events","$$legacy"]);function _o(n,e){let t=Ut(e,bT);zt(n,qt(()=>t,{get icon(){return y_}}))}const w_={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]};w_.node;var ST=new Set(["$$slots","$$events","$$legacy"]);function RT(n,e){let t=Ut(e,ST);zt(n,qt(()=>t,{get icon(){return w_}}))}const E_={name:"trash",size:24,node:[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],aliases:["trash-2"]};E_.node;var CT=new Set(["$$slots","$$events","$$legacy"]);function Ds(n,e){let t=Ut(e,CT);zt(n,qt(()=>t,{get icon(){return E_}}))}const T_={name:"upload",size:24,node:[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]]};T_.node;var PT=new Set(["$$slots","$$events","$$legacy"]);function kT(n,e){let t=Ut(e,PT);zt(n,qt(()=>t,{get icon(){return T_}}))}const I_={name:"user-round",size:24,node:[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]],aliases:["user-2"]};I_.node;var NT=new Set(["$$slots","$$events","$$legacy"]);function DT(n,e){let t=Ut(e,NT);zt(n,qt(()=>t,{get icon(){return I_}}))}const A_={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]]};A_.node;var OT=new Set(["$$slots","$$events","$$legacy"]);function VT(n,e){let t=Ut(e,OT);zt(n,qt(()=>t,{get icon(){return A_}}))}const b_={name:"warehouse",size:24,node:[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]]};b_.node;var MT=new Set(["$$slots","$$events","$$legacy"]);function vo(n,e){let t=Ut(e,MT);zt(n,qt(()=>t,{get icon(){return b_}}))}const S_={name:"wrench",size:24,node:[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]]};S_.node;var xT=new Set(["$$slots","$$events","$$legacy"]);function LT(n,e){let t=Ut(e,xT);zt(n,qt(()=>t,{get icon(){return S_}}))}const R_={name:"x",size:24,node:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]};R_.node;var FT=new Set(["$$slots","$$events","$$legacy"]);function ji(n,e){let t=Ut(e,FT);zt(n,qt(()=>t,{get icon(){return R_}}))}const UT=()=>{};var Jf={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C_=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},$T=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],l=n[t++],c=((i&7)<<18|(s&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Md={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,l=a?n[i+1]:0,c=i+2<n.length,h=c?n[i+2]:0,p=s>>2,m=(s&3)<<4|l>>4;let g=(l&15)<<2|h>>6,T=h&63;c||(T=64,a||(g=64)),r.push(t[p],t[m],t[g],t[T])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(C_(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):$T(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const h=i<n.length?t[n.charAt(i)]:64;++i;const m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||h==null||m==null)throw new qT;const g=s<<2|l>>4;if(r.push(g),h!==64){const T=l<<4&240|h>>2;if(r.push(T),m!==64){const w=h<<6&192|m;r.push(w)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class qT extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const zT=function(n){const e=C_(n);return Md.encodeByteArray(e,!0)},P_=function(n){return zT(n).replace(/\./g,"")},k_=function(n){try{return Md.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BT(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jT=()=>BT().__FIREBASE_DEFAULTS__,WT=()=>{if(typeof process>"u"||typeof Jf>"u")return;const n=Jf.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},HT=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&k_(n[1]);return e&&JSON.parse(e)},vu=()=>{try{return UT()||jT()||WT()||HT()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},GT=n=>{var e,t;return(t=(e=vu())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},N_=()=>{var n;return(n=vu())===null||n===void 0?void 0:n.config},D_=n=>{var e;return(e=vu())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bh{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sa(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function O_(n){return(await fetch(n,{credentials:"include"})).ok}const Ya={};function KT(){const n={prod:[],emulator:[]};for(const e of Object.keys(Ya))Ya[e]?n.emulator.push(e):n.prod.push(e);return n}function QT(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Xf=!1;function YT(n,e){if(typeof window>"u"||typeof document>"u"||!sa(window.location.host)||Ya[n]===e||Ya[n]||Xf)return;Ya[n]=e;function t(g){return`__firebase__banner__${g}`}const r="__firebase__banner",s=KT().prod.length>0;function a(){const g=document.getElementById(r);g&&g.remove()}function l(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function c(g,T){g.setAttribute("width","24"),g.setAttribute("id",T),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function h(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{Xf=!0,a()},g}function p(g,T){g.setAttribute("id",T),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function m(){const g=QT(r),T=t("text"),w=document.getElementById(T)||document.createElement("span"),D=t("learnmore"),S=document.getElementById(D)||document.createElement("a"),L=t("preprendIcon"),$=document.getElementById(L)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const B=g.element;l(B),p(S,D);const re=h();c($,L),B.append($,w,S,re),document.body.appendChild(B)}s?(w.innerText="Preview backend disconnected.",$.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):($.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,w.innerText="Preview backend running in this workspace."),w.setAttribute("id",T)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function JT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Yn())}function XT(){var n;const e=(n=vu())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function ZT(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function eI(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function tI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function nI(){const n=Yn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function rI(){return!XT()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function V_(){try{return typeof indexedDB=="object"}catch{return!1}}function iI(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sI="FirebaseError";class Oi extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=sI,Object.setPrototypeOf(this,Oi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,oa.prototype.create)}}class oa{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?oI(s,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new Oi(i,l,r)}}function oI(n,e){return n.replace(aI,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const aI=/\{\$([^}]+)}/g;function lI(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Qs(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(Zf(s)&&Zf(a)){if(!Qs(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function Zf(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cl(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function $a(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function qa(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function cI(n,e){const t=new uI(n,e);return t.subscribe.bind(t)}class uI{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");hI(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=ph),i.error===void 0&&(i.error=ph),i.complete===void 0&&(i.complete=ph);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function hI(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ph(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xt(n){return n&&n._delegate?n._delegate:n}class Pi{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Os="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dI{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Bh;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(pI(e))try{this.getOrInitializeService({instanceIdentifier:Os})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Os){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Os){return this.instances.has(e)}getOptions(e=Os){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:fI(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Os){return this.component?this.component.multipleInstances?e:Os:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function fI(n){return n===Os?void 0:n}function pI(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mI{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new dI(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var je;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(je||(je={}));const gI={debug:je.DEBUG,verbose:je.VERBOSE,info:je.INFO,warn:je.WARN,error:je.ERROR,silent:je.SILENT},_I=je.INFO,vI={[je.DEBUG]:"log",[je.VERBOSE]:"log",[je.INFO]:"info",[je.WARN]:"warn",[je.ERROR]:"error"},yI=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=vI[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class yu{constructor(e){this.name=e,this._logLevel=_I,this._logHandler=yI,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in je))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?gI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,je.DEBUG,...e),this._logHandler(this,je.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,je.VERBOSE,...e),this._logHandler(this,je.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,je.INFO,...e),this._logHandler(this,je.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,je.WARN,...e),this._logHandler(this,je.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,je.ERROR,...e),this._logHandler(this,je.ERROR,...e)}}const wI=(n,e)=>e.some(t=>n instanceof t);let ep,tp;function EI(){return ep||(ep=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function TI(){return tp||(tp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const M_=new WeakMap,jh=new WeakMap,x_=new WeakMap,mh=new WeakMap,xd=new WeakMap;function II(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(ns(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&M_.set(t,n)}).catch(()=>{}),xd.set(e,n),e}function AI(n){if(jh.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});jh.set(n,e)}let Wh={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return jh.get(n);if(e==="objectStoreNames")return n.objectStoreNames||x_.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ns(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function bI(n){Wh=n(Wh)}function SI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(gh(this),e,...t);return x_.set(r,e.sort?e.sort():[e]),ns(r)}:TI().includes(n)?function(...e){return n.apply(gh(this),e),ns(M_.get(this))}:function(...e){return ns(n.apply(gh(this),e))}}function RI(n){return typeof n=="function"?SI(n):(n instanceof IDBTransaction&&AI(n),wI(n,EI())?new Proxy(n,Wh):n)}function ns(n){if(n instanceof IDBRequest)return II(n);if(mh.has(n))return mh.get(n);const e=RI(n);return e!==n&&(mh.set(n,e),xd.set(e,n)),e}const gh=n=>xd.get(n);function CI(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),l=ns(a);return r&&a.addEventListener("upgradeneeded",c=>{r(ns(a.result),c.oldVersion,c.newVersion,ns(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),l}const PI=["get","getKey","getAll","getAllKeys","count"],kI=["put","add","delete","clear"],_h=new Map;function np(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(_h.get(e))return _h.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=kI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||PI.includes(t)))return;const s=async function(a,...l){const c=this.transaction(a,i?"readwrite":"readonly");let h=c.store;return r&&(h=h.index(l.shift())),(await Promise.all([h[t](...l),i&&c.done]))[0]};return _h.set(e,s),s}bI(n=>({...n,get:(e,t,r)=>np(e,t)||n.get(e,t,r),has:(e,t)=>!!np(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NI{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(DI(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function DI(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Hh="@firebase/app",rp="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ki=new yu("@firebase/app"),OI="@firebase/app-compat",VI="@firebase/analytics-compat",MI="@firebase/analytics",xI="@firebase/app-check-compat",LI="@firebase/app-check",FI="@firebase/auth",UI="@firebase/auth-compat",$I="@firebase/database",qI="@firebase/data-connect",zI="@firebase/database-compat",BI="@firebase/functions",jI="@firebase/functions-compat",WI="@firebase/installations",HI="@firebase/installations-compat",GI="@firebase/messaging",KI="@firebase/messaging-compat",QI="@firebase/performance",YI="@firebase/performance-compat",JI="@firebase/remote-config",XI="@firebase/remote-config-compat",ZI="@firebase/storage",eA="@firebase/storage-compat",tA="@firebase/firestore",nA="@firebase/ai",rA="@firebase/firestore-compat",iA="firebase",sA="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gh="[DEFAULT]",oA={[Hh]:"fire-core",[OI]:"fire-core-compat",[MI]:"fire-analytics",[VI]:"fire-analytics-compat",[LI]:"fire-app-check",[xI]:"fire-app-check-compat",[FI]:"fire-auth",[UI]:"fire-auth-compat",[$I]:"fire-rtdb",[qI]:"fire-data-connect",[zI]:"fire-rtdb-compat",[BI]:"fire-fn",[jI]:"fire-fn-compat",[WI]:"fire-iid",[HI]:"fire-iid-compat",[GI]:"fire-fcm",[KI]:"fire-fcm-compat",[QI]:"fire-perf",[YI]:"fire-perf-compat",[JI]:"fire-rc",[XI]:"fire-rc-compat",[ZI]:"fire-gcs",[eA]:"fire-gcs-compat",[tA]:"fire-fst",[rA]:"fire-fst-compat",[nA]:"fire-vertex","fire-js":"fire-js",[iA]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sl=new Map,aA=new Map,Kh=new Map;function ip(n,e){try{n.container.addComponent(e)}catch(t){ki.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function us(n){const e=n.name;if(Kh.has(e))return ki.debug(`There were multiple attempts to register component ${e}.`),!1;Kh.set(e,n);for(const t of sl.values())ip(t,n);for(const t of aA.values())ip(t,n);return!0}function Ld(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Rr(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lA={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},rs=new oa("app","Firebase",lA);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cA{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Pi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw rs.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aa=sA;function Fd(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Gh,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw rs.create("bad-app-name",{appName:String(i)});if(t||(t=N_()),!t)throw rs.create("no-options");const s=sl.get(i);if(s){if(Qs(t,s.options)&&Qs(r,s.config))return s;throw rs.create("duplicate-app",{appName:i})}const a=new mI(i);for(const c of Kh.values())a.addComponent(c);const l=new cA(t,r,a);return sl.set(i,l),l}function L_(n=Gh){const e=sl.get(n);if(!e&&n===Gh&&N_())return Fd();if(!e)throw rs.create("no-app",{appName:n});return e}function F_(){return Array.from(sl.values())}function Si(n,e,t){var r;let i=(r=oA[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ki.warn(l.join(" "));return}us(new Pi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uA="firebase-heartbeat-database",hA=1,ol="firebase-heartbeat-store";let vh=null;function U_(){return vh||(vh=CI(uA,hA,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ol)}catch(t){console.warn(t)}}}}).catch(n=>{throw rs.create("idb-open",{originalErrorMessage:n.message})})),vh}async function dA(n){try{const t=(await U_()).transaction(ol),r=await t.objectStore(ol).get($_(n));return await t.done,r}catch(e){if(e instanceof Oi)ki.warn(e.message);else{const t=rs.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ki.warn(t.message)}}}async function sp(n,e){try{const r=(await U_()).transaction(ol,"readwrite");await r.objectStore(ol).put(e,$_(n)),await r.done}catch(t){if(t instanceof Oi)ki.warn(t.message);else{const r=rs.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});ki.warn(r.message)}}}function $_(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fA=1024,pA=30;class mA{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new _A(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=op();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>pA){const a=vA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ki.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=op(),{heartbeatsToSend:r,unsentEntries:i}=gA(this._heartbeatsCache.heartbeats),s=P_(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return ki.warn(t),""}}}function op(){return new Date().toISOString().substring(0,10)}function gA(n,e=fA){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),ap(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),ap(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class _A{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return V_()?iI().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await dA(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return sp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return sp(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function ap(n){return P_(JSON.stringify({version:2,heartbeats:n})).length}function vA(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yA(n){us(new Pi("platform-logger",e=>new NI(e),"PRIVATE")),us(new Pi("heartbeat",e=>new mA(e),"PRIVATE")),Si(Hh,rp,n),Si(Hh,rp,"esm2017"),Si("fire-js","")}yA("");function Ud(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function q_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const wA=q_,z_=new oa("auth","Firebase",q_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $c=new yu("@firebase/auth");function EA(n,...e){$c.logLevel<=je.WARN&&$c.warn(`Auth (${aa}): ${n}`,...e)}function Ic(n,...e){$c.logLevel<=je.ERROR&&$c.error(`Auth (${aa}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $r(n,...e){throw $d(n,...e)}function ii(n,...e){return $d(n,...e)}function B_(n,e,t){const r=Object.assign(Object.assign({},wA()),{[e]:t});return new oa("auth","Firebase",r).create(e,{appName:n.name})}function Ri(n){return B_(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function $d(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return z_.create(n,...e)}function me(n,e,...t){if(!n)throw $d(e,...t)}function Ii(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Ic(e),new Error(e)}function Ni(n,e){n||Ii(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function TA(){return lp()==="http:"||lp()==="https:"}function lp(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IA(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(TA()||eI()||"connection"in navigator)?navigator.onLine:!0}function AA(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pl{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ni(t>e,"Short delay should be less than long delay!"),this.isMobile=JT()||tI()}get(){return IA()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qd(n,e){Ni(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j_{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ii("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ii("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ii("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bA={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SA=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],RA=new Pl(3e4,6e4);function Vi(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Mi(n,e,t,r,i={}){return W_(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});const l=Cl(Object.assign({key:n.config.apiKey},a)).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:c},s);return ZT()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&sa(n.emulatorConfig.host)&&(h.credentials="include"),j_.fetch()(await H_(n,n.config.apiHost,t,l),h)})}async function W_(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},bA),e);try{const i=new PA(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw cc(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const l=s.ok?a.errorMessage:a.error.message,[c,h]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw cc(n,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw cc(n,"email-already-in-use",a);if(c==="USER_DISABLED")throw cc(n,"user-disabled",a);const p=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw B_(n,p,h);$r(n,p)}}catch(i){if(i instanceof Oi)throw i;$r(n,"network-request-failed",{message:String(i)})}}async function kl(n,e,t,r,i={}){const s=await Mi(n,e,t,r,i);return"mfaPendingCredential"in s&&$r(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function H_(n,e,t,r){const i=`${e}${t}?${r}`,s=n,a=s.config.emulator?qd(n.config,i):`${n.config.apiScheme}://${i}`;return SA.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function CA(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class PA{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(ii(this.auth,"network-request-failed")),RA.get())})}}function cc(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const i=ii(n,e,r);return i.customData._tokenResponse=t,i}function cp(n){return n!==void 0&&n.enterprise!==void 0}class kA{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return CA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function NA(n,e){return Mi(n,"GET","/v2/recaptchaConfig",Vi(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function DA(n,e){return Mi(n,"POST","/v1/accounts:delete",e)}async function qc(n,e){return Mi(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ja(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function OA(n,e=!1){const t=Xt(n),r=await t.getIdToken(e),i=zd(r);me(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:Ja(yh(i.auth_time)),issuedAtTime:Ja(yh(i.iat)),expirationTime:Ja(yh(i.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function yh(n){return Number(n)*1e3}function zd(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ic("JWT malformed, contained fewer than 3 sections"),null;try{const i=k_(t);return i?JSON.parse(i):(Ic("Failed to decode base64 JWT payload"),null)}catch(i){return Ic("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function up(n){const e=zd(n);return me(e,"internal-error"),me(typeof e.exp<"u","internal-error"),me(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function al(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Oi&&VA(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function VA({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MA{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yh{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ja(this.lastLoginAt),this.creationTime=Ja(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zc(n){var e;const t=n.auth,r=await n.getIdToken(),i=await al(n,qc(t,{idToken:r}));me(i==null?void 0:i.users.length,t,"internal-error");const s=i.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?G_(s.providerUserInfo):[],l=LA(n.providerData,a),c=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(l!=null&&l.length),p=c?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new Yh(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(n,m)}async function xA(n){const e=Xt(n);await zc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function LA(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function G_(n){return n.map(e=>{var{providerId:t}=e,r=Ud(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FA(n,e){const t=await W_(n,{},async()=>{const r=Cl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await H_(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:r};return n.emulatorConfig&&sa(n.emulatorConfig.host)&&(c.credentials="include"),j_.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function UA(n,e){return Mi(n,"POST","/v2/accounts:revokeToken",Vi(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Co{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){me(e.idToken,"internal-error"),me(typeof e.idToken<"u","internal-error"),me(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):up(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){me(e.length!==0,"internal-error");const t=up(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(me(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:i,expiresIn:s}=await FA(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new Co;return r&&(me(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(me(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(me(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Co,this.toJSON())}_performRefresh(){return Ii("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wi(n,e){me(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class xr{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Ud(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new MA(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Yh(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await al(this,this.stsTokenManager.getToken(this.auth,e));return me(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return OA(this,e)}reload(){return xA(this)}_assign(e){this!==e&&(me(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new xr(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){me(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await zc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Rr(this.auth.app))return Promise.reject(Ri(this.auth));const e=await this.getIdToken();return await al(this,DA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,l,c,h,p;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(i=t.email)!==null&&i!==void 0?i:void 0,T=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,w=(a=t.photoURL)!==null&&a!==void 0?a:void 0,D=(l=t.tenantId)!==null&&l!==void 0?l:void 0,S=(c=t._redirectEventId)!==null&&c!==void 0?c:void 0,L=(h=t.createdAt)!==null&&h!==void 0?h:void 0,$=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:B,emailVerified:re,isAnonymous:ve,providerData:Y,stsTokenManager:b}=t;me(B&&b,e,"internal-error");const v=Co.fromJSON(this.name,b);me(typeof B=="string",e,"internal-error"),Wi(m,e.name),Wi(g,e.name),me(typeof re=="boolean",e,"internal-error"),me(typeof ve=="boolean",e,"internal-error"),Wi(T,e.name),Wi(w,e.name),Wi(D,e.name),Wi(S,e.name),Wi(L,e.name),Wi($,e.name);const E=new xr({uid:B,auth:e,email:g,emailVerified:re,displayName:m,isAnonymous:ve,photoURL:w,phoneNumber:T,tenantId:D,stsTokenManager:v,createdAt:L,lastLoginAt:$});return Y&&Array.isArray(Y)&&(E.providerData=Y.map(R=>Object.assign({},R))),S&&(E._redirectEventId=S),E}static async _fromIdTokenResponse(e,t,r=!1){const i=new Co;i.updateFromServerResponse(t);const s=new xr({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await zc(s),s}static async _fromGetAccountInfoResponse(e,t,r){const i=t.users[0];me(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?G_(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new Co;l.updateFromIdToken(r);const c=new xr({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Yh(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(c,h),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hp=new Map;function Ai(n){Ni(n instanceof Function,"Expected a class definition");let e=hp.get(n);return e?(Ni(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,hp.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}K_.type="NONE";const dp=K_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ac(n,e,t){return`firebase:${n}:${e}:${t}`}class Po{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=Ac(this.userKey,i.apiKey,s),this.fullPersistenceKey=Ac("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await qc(this.auth,{idToken:e}).catch(()=>{});return t?xr._fromGetAccountInfoResponse(this.auth,t,e):null}return xr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new Po(Ai(dp),e,r);const i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let s=i[0]||Ai(dp);const a=Ac(r,e.config.apiKey,e.name);let l=null;for(const h of t)try{const p=await h._get(a);if(p){let m;if(typeof p=="string"){const g=await qc(e,{idToken:p}).catch(()=>{});if(!g)break;m=await xr._fromGetAccountInfoResponse(e,g,p)}else m=xr._fromJSON(e,p);h!==s&&(l=m),s=h;break}}catch{}const c=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!c.length?new Po(s,e,r):(s=c[0],l&&await s._set(a,l.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new Po(s,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fp(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(X_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Q_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ev(e))return"Blackberry";if(tv(e))return"Webos";if(Y_(e))return"Safari";if((e.includes("chrome/")||J_(e))&&!e.includes("edge/"))return"Chrome";if(Z_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Q_(n=Yn()){return/firefox\//i.test(n)}function Y_(n=Yn()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function J_(n=Yn()){return/crios\//i.test(n)}function X_(n=Yn()){return/iemobile/i.test(n)}function Z_(n=Yn()){return/android/i.test(n)}function ev(n=Yn()){return/blackberry/i.test(n)}function tv(n=Yn()){return/webos/i.test(n)}function Bd(n=Yn()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function $A(n=Yn()){var e;return Bd(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function qA(){return nI()&&document.documentMode===10}function nv(n=Yn()){return Bd(n)||Z_(n)||tv(n)||ev(n)||/windows phone/i.test(n)||X_(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rv(n,e=[]){let t;switch(n){case"Browser":t=fp(Yn());break;case"Worker":t=`${fp(Yn())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${aa}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zA{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=s=>new Promise((a,l)=>{try{const c=e(s);a(c)}catch(c){l(c)}});r.onAbort=t,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BA(n,e={}){return Mi(n,"GET","/v2/passwordPolicy",Vi(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jA=6;class WA{constructor(e){var t,r,i,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:jA,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(t=c.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(s=c.containsUppercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(a=c.containsNumericCharacter)!==null&&a!==void 0?a:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HA{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new pp(this),this.idTokenSubscription=new pp(this),this.beforeStateQueue=new zA(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=z_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ai(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await Po.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await qc(this,{idToken:e}),r=await xr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Rr(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return me(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await zc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=AA()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Rr(this.app))return Promise.reject(Ri(this));const t=e?Xt(e):null;return t&&me(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&me(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Rr(this.app)?Promise.reject(Ri(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Rr(this.app)?Promise.reject(Ri(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ai(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await BA(this),t=new WA(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new oa("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await UA(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Ai(e)||this._popupRedirectResolver;me(t,this,"argument-error"),this.redirectPersistenceManager=await Po.create(this,[Ai(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(me(l,this,"internal-error"),l.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,r,i);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return me(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=rv(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Rr(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&EA(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function _s(n){return Xt(n)}class pp{constructor(e){this.auth=e,this.observer=null,this.addObserver=cI(t=>this.observer=t)}get next(){return me(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function GA(n){wu=n}function iv(n){return wu.loadJS(n)}function KA(){return wu.recaptchaEnterpriseScript}function QA(){return wu.gapiScript}function YA(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class JA{constructor(){this.enterprise=new XA}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class XA{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const ZA="recaptcha-enterprise",sv="NO_RECAPTCHA";class eb{constructor(e){this.type=ZA,this.auth=_s(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,l)=>{NA(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const h=new kA(c);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(c=>{l(c)})})}function i(s,a,l){const c=window.grecaptcha;cp(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(sv)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new JA().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(l=>{if(!t&&cp(window.grecaptcha))i(l,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=KA();c.length!==0&&(c+=l),iv(c).then(()=>{i(l,s,a)}).catch(h=>{a(h)})}}).catch(l=>{a(l)})})}}async function mp(n,e,t,r=!1,i=!1){const s=new eb(n);let a;if(i)a=sv;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,h=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Bc(n,e,t,r,i){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await mp(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await mp(n,e,t,t==="getOobCode");return r(n,l)}else return Promise.reject(a)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tb(n,e){const t=Ld(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(Qs(s,e??{}))return i;$r(i,"already-initialized")}return t.initialize({options:e})}function nb(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Ai);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function rb(n,e,t){const r=_s(n);me(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=ov(e),{host:a,port:l}=ib(e),c=l===null?"":`:${l}`,h={url:`${s}//${a}${c}/`},p=Object.freeze({host:a,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){me(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),me(Qs(h,r.config.emulator)&&Qs(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,sa(a)?(O_(`${s}//${a}${c}`),YT("Auth",!0)):sb()}function ov(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function ib(n){const e=ov(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:gp(r.substr(s.length+1))}}else{const[s,a]=r.split(":");return{host:s,port:gp(a)}}}function gp(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function sb(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jd{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ii("not implemented")}_getIdTokenResponse(e){return Ii("not implemented")}_linkToIdToken(e,t){return Ii("not implemented")}_getReauthenticationResolver(e){return Ii("not implemented")}}async function ob(n,e){return Mi(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ab(n,e){return kl(n,"POST","/v1/accounts:signInWithPassword",Vi(n,e))}async function lb(n,e){return Mi(n,"POST","/v1/accounts:sendOobCode",Vi(n,e))}async function cb(n,e){return lb(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ub(n,e){return kl(n,"POST","/v1/accounts:signInWithEmailLink",Vi(n,e))}async function hb(n,e){return kl(n,"POST","/v1/accounts:signInWithEmailLink",Vi(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ll extends jd{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new ll(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new ll(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bc(e,t,"signInWithPassword",ab);case"emailLink":return ub(e,{email:this._email,oobCode:this._password});default:$r(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bc(e,r,"signUpPassword",ob);case"emailLink":return hb(e,{idToken:t,email:this._email,oobCode:this._password});default:$r(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ko(n,e){return kl(n,"POST","/v1/accounts:signInWithIdp",Vi(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const db="http://localhost";class Ys extends jd{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ys(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):$r("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Ud(t,["providerId","signInMethod"]);if(!r||!i)return null;const a=new Ys(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return ko(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,ko(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,ko(e,t)}buildRequest(){const e={requestUri:db,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Cl(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fb(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function pb(n){const e=$a(qa(n)).link,t=e?$a(qa(e)).deep_link_id:null,r=$a(qa(n)).deep_link_id;return(r?$a(qa(r)).link:null)||r||t||e||n}class Wd{constructor(e){var t,r,i,s,a,l;const c=$a(qa(e)),h=(t=c.apiKey)!==null&&t!==void 0?t:null,p=(r=c.oobCode)!==null&&r!==void 0?r:null,m=fb((i=c.mode)!==null&&i!==void 0?i:null);me(h&&p&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=p,this.continueUrl=(s=c.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=c.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=c.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=pb(e);try{return new Wd(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class la{constructor(){this.providerId=la.PROVIDER_ID}static credential(e,t){return ll._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Wd.parseLink(t);return me(r,"argument-error"),ll._fromEmailAndCode(e,r.code,r.tenantId)}}la.PROVIDER_ID="password";la.EMAIL_PASSWORD_SIGN_IN_METHOD="password";la.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class av{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nl extends av{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi extends Nl{constructor(){super("facebook.com")}static credential(e){return Ys._fromParams({providerId:Gi.PROVIDER_ID,signInMethod:Gi.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gi.credentialFromTaggedObject(e)}static credentialFromError(e){return Gi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gi.credential(e.oauthAccessToken)}catch{return null}}}Gi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ki extends Nl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ys._fromParams({providerId:Ki.PROVIDER_ID,signInMethod:Ki.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Ki.credentialFromTaggedObject(e)}static credentialFromError(e){return Ki.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Ki.credential(t,r)}catch{return null}}}Ki.GOOGLE_SIGN_IN_METHOD="google.com";Ki.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qi extends Nl{constructor(){super("github.com")}static credential(e){return Ys._fromParams({providerId:Qi.PROVIDER_ID,signInMethod:Qi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qi.credentialFromTaggedObject(e)}static credentialFromError(e){return Qi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qi.credential(e.oauthAccessToken)}catch{return null}}}Qi.GITHUB_SIGN_IN_METHOD="github.com";Qi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yi extends Nl{constructor(){super("twitter.com")}static credential(e,t){return Ys._fromParams({providerId:Yi.PROVIDER_ID,signInMethod:Yi.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Yi.credentialFromTaggedObject(e)}static credentialFromError(e){return Yi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Yi.credential(t,r)}catch{return null}}}Yi.TWITTER_SIGN_IN_METHOD="twitter.com";Yi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mb(n,e){return kl(n,"POST","/v1/accounts:signUp",Vi(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Js{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){const s=await xr._fromIdTokenResponse(e,r,i),a=_p(r);return new Js({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const i=_p(r);return new Js({user:e,providerId:i,_tokenResponse:r,operationType:t})}}function _p(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jc extends Oi{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,jc.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new jc(e,t,r,i)}}function lv(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?jc._fromErrorAndOperation(n,s,e,r):s})}async function gb(n,e,t=!1){const r=await al(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Js._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _b(n,e,t=!1){const{auth:r}=n;if(Rr(r.app))return Promise.reject(Ri(r));const i="reauthenticate";try{const s=await al(n,lv(r,i,e,n),t);me(s.idToken,r,"internal-error");const a=zd(s.idToken);me(a,r,"internal-error");const{sub:l}=a;return me(n.uid===l,r,"user-mismatch"),Js._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&$r(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cv(n,e,t=!1){if(Rr(n.app))return Promise.reject(Ri(n));const r="signIn",i=await lv(n,r,e),s=await Js._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function vb(n,e){return cv(_s(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uv(n){const e=_s(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function yb(n,e,t){const r=_s(n);await Bc(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",cb)}async function wb(n,e,t){if(Rr(n.app))return Promise.reject(Ri(n));const r=_s(n),a=await Bc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",mb).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&uv(n),c}),l=await Js._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(l.user),l}function hv(n,e,t){return Rr(n.app)?Promise.reject(Ri(n)):vb(Xt(n),la.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&uv(n),r})}function Eb(n,e,t,r){return Xt(n).onIdTokenChanged(e,t,r)}function Tb(n,e,t){return Xt(n).beforeAuthStateChanged(e,t)}function Ib(n,e,t,r){return Xt(n).onAuthStateChanged(e,t,r)}function dv(n){return Xt(n).signOut()}async function Ab(n){return Xt(n).delete()}const Wc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fv{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Wc,"1"),this.storage.removeItem(Wc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bb=1e3,Sb=10;class pv extends fv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=nv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,c)=>{this.notifyListeners(a,c)});return}const r=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);qA()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Sb):i()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},bb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}pv.type="LOCAL";const Rb=pv;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mv extends fv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}mv.type="SESSION";const gv=mv;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cb(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eu{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const r=new Eu(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(a).map(async h=>h(t.origin,s)),c=await Cb(l);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Eu.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hd(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pb{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((l,c)=>{const h=Hd("",20);i.port1.start();const p=setTimeout(()=>{c(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(m){const g=m;if(g.data.eventId===h)switch(g.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(g.data.response);break;default:clearTimeout(p),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function si(){return window}function kb(n){si().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _v(){return typeof si().WorkerGlobalScope<"u"&&typeof si().importScripts=="function"}async function Nb(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Db(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Ob(){return _v()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vv="firebaseLocalStorageDb",Vb=1,Hc="firebaseLocalStorage",yv="fbase_key";class Dl{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Tu(n,e){return n.transaction([Hc],e?"readwrite":"readonly").objectStore(Hc)}function Mb(){const n=indexedDB.deleteDatabase(vv);return new Dl(n).toPromise()}function Jh(){const n=indexedDB.open(vv,Vb);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Hc,{keyPath:yv})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Hc)?e(r):(r.close(),await Mb(),e(await Jh()))})})}async function vp(n,e,t){const r=Tu(n,!0).put({[yv]:e,value:t});return new Dl(r).toPromise()}async function xb(n,e){const t=Tu(n,!1).get(e),r=await new Dl(t).toPromise();return r===void 0?null:r.value}function yp(n,e){const t=Tu(n,!0).delete(e);return new Dl(t).toPromise()}const Lb=800,Fb=3;class wv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Jh(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>Fb)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return _v()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Eu._getInstance(Ob()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Nb(),!this.activeServiceWorker)return;this.sender=new Pb(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Db()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Jh();return await vp(e,Wc,"1"),await yp(e,Wc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>vp(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>xb(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>yp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=Tu(i,!1).getAll();return new Dl(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Lb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}wv.type="LOCAL";const Ub=wv;new Pl(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $b(n,e){return e?Ai(e):(me(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gd extends jd{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ko(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ko(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ko(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function qb(n){return cv(n.auth,new Gd(n),n.bypassAuthState)}function zb(n){const{auth:e,user:t}=n;return me(t,e,"internal-error"),_b(t,new Gd(n),n.bypassAuthState)}async function Bb(n){const{auth:e,user:t}=n;return me(t,e,"internal-error"),gb(t,new Gd(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ev{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:l}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return qb;case"linkViaPopup":case"linkViaRedirect":return Bb;case"reauthViaPopup":case"reauthViaRedirect":return zb;default:$r(this.auth,"internal-error")}}resolve(e){Ni(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ni(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jb=new Pl(2e3,1e4);class Io extends Ev{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,Io.currentPopupAction&&Io.currentPopupAction.cancel(),Io.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return me(e,this.auth,"internal-error"),e}async onExecution(){Ni(this.filter.length===1,"Popup operations only handle one event");const e=Hd();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ii(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ii(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Io.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ii(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,jb.get())};e()}}Io.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wb="pendingRedirect",bc=new Map;class Hb extends Ev{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=bc.get(this.auth._key());if(!e){try{const r=await Gb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}bc.set(this.auth._key(),e)}return this.bypassAuthState||bc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Gb(n,e){const t=Yb(e),r=Qb(n);if(!await r._isAvailable())return!1;const i=await r._get(t)==="true";return await r._remove(t),i}function Kb(n,e){bc.set(n._key(),e)}function Qb(n){return Ai(n._redirectPersistence)}function Yb(n){return Ac(Wb,n.config.apiKey,n.name)}async function Jb(n,e,t=!1){if(Rr(n.app))return Promise.reject(Ri(n));const r=_s(n),i=$b(r,e),a=await new Hb(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xb=600*1e3;class Zb{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!e0(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Tv(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(ii(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Xb&&this.cachedEventUids.clear(),this.cachedEventUids.has(wp(e))}saveEventToCache(e){this.cachedEventUids.add(wp(e)),this.lastProcessedEventTime=Date.now()}}function wp(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Tv({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function e0(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Tv(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function t0(n,e={}){return Mi(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const n0=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,r0=/^https?/;async function i0(n){if(n.config.emulator)return;const{authorizedDomains:e}=await t0(n);for(const t of e)try{if(s0(t))return}catch{}$r(n,"unauthorized-domain")}function s0(n){const e=Qh(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!r0.test(t))return!1;if(n0.test(n))return r===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const o0=new Pl(3e4,6e4);function Ep(){const n=si().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function a0(n){return new Promise((e,t)=>{var r,i,s;function a(){Ep(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ep(),t(ii(n,"network-request-failed"))},timeout:o0.get()})}if(!((i=(r=si().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=si().gapi)===null||s===void 0)&&s.load)a();else{const l=YA("iframefcb");return si()[l]=()=>{gapi.load?a():t(ii(n,"network-request-failed"))},iv(`${QA()}?onload=${l}`).catch(c=>t(c))}}).catch(e=>{throw Sc=null,e})}let Sc=null;function l0(n){return Sc=Sc||a0(n),Sc}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const c0=new Pl(5e3,15e3),u0="__/auth/iframe",h0="emulator/auth/iframe",d0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},f0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function p0(n){const e=n.config;me(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?qd(e,h0):`https://${n.config.authDomain}/${u0}`,r={apiKey:e.apiKey,appName:n.name,v:aa},i=f0.get(n.config.apiHost);i&&(r.eid=i);const s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Cl(r).slice(1)}`}async function m0(n){const e=await l0(n),t=si().gapi;return me(t,n,"internal-error"),e.open({where:document.body,url:p0(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:d0,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const a=ii(n,"network-request-failed"),l=si().setTimeout(()=>{s(a)},c0.get());function c(){si().clearTimeout(l),i(r)}r.ping(c).then(c,()=>{s(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},_0=500,v0=600,y0="_blank",w0="http://localhost";class Tp{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function E0(n,e,t,r=_0,i=v0){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c=Object.assign(Object.assign({},g0),{width:r.toString(),height:i.toString(),top:s,left:a}),h=Yn().toLowerCase();t&&(l=J_(h)?y0:t),Q_(h)&&(e=e||w0,c.scrollbars="yes");const p=Object.entries(c).reduce((g,[T,w])=>`${g}${T}=${w},`,"");if($A(h)&&l!=="_self")return T0(e||"",l),new Tp(null);const m=window.open(e||"",l,p);me(m,n,"popup-blocked");try{m.focus()}catch{}return new Tp(m)}function T0(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I0="__/auth/handler",A0="emulator/auth/handler",b0=encodeURIComponent("fac");async function Ip(n,e,t,r,i,s){me(n.config.authDomain,n,"auth-domain-config-required"),me(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:aa,eventId:i};if(e instanceof av){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",lI(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,m]of Object.entries({}))a[p]=m}if(e instanceof Nl){const p=e.getScopes().filter(m=>m!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);const l=a;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const c=await n._getAppCheckToken(),h=c?`#${b0}=${encodeURIComponent(c)}`:"";return`${S0(n)}?${Cl(l).slice(1)}${h}`}function S0({config:n}){return n.emulator?qd(n,A0):`https://${n.authDomain}/${I0}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wh="webStorageSupport";class R0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=gv,this._completeRedirectFn=Jb,this._overrideRedirectResult=Kb}async _openPopup(e,t,r,i){var s;Ni((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await Ip(e,t,r,Qh(),i);return E0(e,a,Hd())}async _openRedirect(e,t,r,i){await this._originValidation(e);const s=await Ip(e,t,r,Qh(),i);return kb(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(Ni(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await m0(e),r=new Zb(e);return t.register("authEvent",i=>(me(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(wh,{type:wh},i=>{var s;const a=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[wh];a!==void 0&&t(!!a),$r(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=i0(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return nv()||Y_()||Bd()}}const C0=R0;var Ap="@firebase/auth",bp="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){me(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function k0(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function N0(n){us(new Pi("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;me(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:rv(n)},h=new HA(r,i,s,c);return nb(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),us(new Pi("auth-internal",e=>{const t=_s(e.getProvider("auth").getImmediate());return(r=>new P0(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Si(Ap,bp,k0(n)),Si(Ap,bp,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D0=300,O0=D_("authIdTokenMaxAge")||D0;let Sp=null;const V0=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>O0)return;const i=t==null?void 0:t.token;Sp!==i&&(Sp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Iv(n=L_()){const e=Ld(n,"auth");if(e.isInitialized())return e.getImmediate();const t=tb(n,{popupRedirectResolver:C0,persistence:[Ub,Rb,gv]}),r=D_("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const a=V0(s.toString());Tb(t,a,()=>a(t.currentUser)),Eb(t,l=>a(l))}}const i=GT("auth");return i&&rb(t,`http://${i}`),t}function M0(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}GA({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{const s=ii("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",M0().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});N0("Browser");var x0="firebase",L0="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Si(x0,L0,"app");var Rp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var is,Av;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,v){function E(){}E.prototype=v.prototype,b.D=v.prototype,b.prototype=new E,b.prototype.constructor=b,b.C=function(R,C,P){for(var A=Array(arguments.length-2),pt=2;pt<arguments.length;pt++)A[pt-2]=arguments[pt];return v.prototype[C].apply(R,A)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,v,E){E||(E=0);var R=Array(16);if(typeof v=="string")for(var C=0;16>C;++C)R[C]=v.charCodeAt(E++)|v.charCodeAt(E++)<<8|v.charCodeAt(E++)<<16|v.charCodeAt(E++)<<24;else for(C=0;16>C;++C)R[C]=v[E++]|v[E++]<<8|v[E++]<<16|v[E++]<<24;v=b.g[0],E=b.g[1],C=b.g[2];var P=b.g[3],A=v+(P^E&(C^P))+R[0]+3614090360&4294967295;v=E+(A<<7&4294967295|A>>>25),A=P+(C^v&(E^C))+R[1]+3905402710&4294967295,P=v+(A<<12&4294967295|A>>>20),A=C+(E^P&(v^E))+R[2]+606105819&4294967295,C=P+(A<<17&4294967295|A>>>15),A=E+(v^C&(P^v))+R[3]+3250441966&4294967295,E=C+(A<<22&4294967295|A>>>10),A=v+(P^E&(C^P))+R[4]+4118548399&4294967295,v=E+(A<<7&4294967295|A>>>25),A=P+(C^v&(E^C))+R[5]+1200080426&4294967295,P=v+(A<<12&4294967295|A>>>20),A=C+(E^P&(v^E))+R[6]+2821735955&4294967295,C=P+(A<<17&4294967295|A>>>15),A=E+(v^C&(P^v))+R[7]+4249261313&4294967295,E=C+(A<<22&4294967295|A>>>10),A=v+(P^E&(C^P))+R[8]+1770035416&4294967295,v=E+(A<<7&4294967295|A>>>25),A=P+(C^v&(E^C))+R[9]+2336552879&4294967295,P=v+(A<<12&4294967295|A>>>20),A=C+(E^P&(v^E))+R[10]+4294925233&4294967295,C=P+(A<<17&4294967295|A>>>15),A=E+(v^C&(P^v))+R[11]+2304563134&4294967295,E=C+(A<<22&4294967295|A>>>10),A=v+(P^E&(C^P))+R[12]+1804603682&4294967295,v=E+(A<<7&4294967295|A>>>25),A=P+(C^v&(E^C))+R[13]+4254626195&4294967295,P=v+(A<<12&4294967295|A>>>20),A=C+(E^P&(v^E))+R[14]+2792965006&4294967295,C=P+(A<<17&4294967295|A>>>15),A=E+(v^C&(P^v))+R[15]+1236535329&4294967295,E=C+(A<<22&4294967295|A>>>10),A=v+(C^P&(E^C))+R[1]+4129170786&4294967295,v=E+(A<<5&4294967295|A>>>27),A=P+(E^C&(v^E))+R[6]+3225465664&4294967295,P=v+(A<<9&4294967295|A>>>23),A=C+(v^E&(P^v))+R[11]+643717713&4294967295,C=P+(A<<14&4294967295|A>>>18),A=E+(P^v&(C^P))+R[0]+3921069994&4294967295,E=C+(A<<20&4294967295|A>>>12),A=v+(C^P&(E^C))+R[5]+3593408605&4294967295,v=E+(A<<5&4294967295|A>>>27),A=P+(E^C&(v^E))+R[10]+38016083&4294967295,P=v+(A<<9&4294967295|A>>>23),A=C+(v^E&(P^v))+R[15]+3634488961&4294967295,C=P+(A<<14&4294967295|A>>>18),A=E+(P^v&(C^P))+R[4]+3889429448&4294967295,E=C+(A<<20&4294967295|A>>>12),A=v+(C^P&(E^C))+R[9]+568446438&4294967295,v=E+(A<<5&4294967295|A>>>27),A=P+(E^C&(v^E))+R[14]+3275163606&4294967295,P=v+(A<<9&4294967295|A>>>23),A=C+(v^E&(P^v))+R[3]+4107603335&4294967295,C=P+(A<<14&4294967295|A>>>18),A=E+(P^v&(C^P))+R[8]+1163531501&4294967295,E=C+(A<<20&4294967295|A>>>12),A=v+(C^P&(E^C))+R[13]+2850285829&4294967295,v=E+(A<<5&4294967295|A>>>27),A=P+(E^C&(v^E))+R[2]+4243563512&4294967295,P=v+(A<<9&4294967295|A>>>23),A=C+(v^E&(P^v))+R[7]+1735328473&4294967295,C=P+(A<<14&4294967295|A>>>18),A=E+(P^v&(C^P))+R[12]+2368359562&4294967295,E=C+(A<<20&4294967295|A>>>12),A=v+(E^C^P)+R[5]+4294588738&4294967295,v=E+(A<<4&4294967295|A>>>28),A=P+(v^E^C)+R[8]+2272392833&4294967295,P=v+(A<<11&4294967295|A>>>21),A=C+(P^v^E)+R[11]+1839030562&4294967295,C=P+(A<<16&4294967295|A>>>16),A=E+(C^P^v)+R[14]+4259657740&4294967295,E=C+(A<<23&4294967295|A>>>9),A=v+(E^C^P)+R[1]+2763975236&4294967295,v=E+(A<<4&4294967295|A>>>28),A=P+(v^E^C)+R[4]+1272893353&4294967295,P=v+(A<<11&4294967295|A>>>21),A=C+(P^v^E)+R[7]+4139469664&4294967295,C=P+(A<<16&4294967295|A>>>16),A=E+(C^P^v)+R[10]+3200236656&4294967295,E=C+(A<<23&4294967295|A>>>9),A=v+(E^C^P)+R[13]+681279174&4294967295,v=E+(A<<4&4294967295|A>>>28),A=P+(v^E^C)+R[0]+3936430074&4294967295,P=v+(A<<11&4294967295|A>>>21),A=C+(P^v^E)+R[3]+3572445317&4294967295,C=P+(A<<16&4294967295|A>>>16),A=E+(C^P^v)+R[6]+76029189&4294967295,E=C+(A<<23&4294967295|A>>>9),A=v+(E^C^P)+R[9]+3654602809&4294967295,v=E+(A<<4&4294967295|A>>>28),A=P+(v^E^C)+R[12]+3873151461&4294967295,P=v+(A<<11&4294967295|A>>>21),A=C+(P^v^E)+R[15]+530742520&4294967295,C=P+(A<<16&4294967295|A>>>16),A=E+(C^P^v)+R[2]+3299628645&4294967295,E=C+(A<<23&4294967295|A>>>9),A=v+(C^(E|~P))+R[0]+4096336452&4294967295,v=E+(A<<6&4294967295|A>>>26),A=P+(E^(v|~C))+R[7]+1126891415&4294967295,P=v+(A<<10&4294967295|A>>>22),A=C+(v^(P|~E))+R[14]+2878612391&4294967295,C=P+(A<<15&4294967295|A>>>17),A=E+(P^(C|~v))+R[5]+4237533241&4294967295,E=C+(A<<21&4294967295|A>>>11),A=v+(C^(E|~P))+R[12]+1700485571&4294967295,v=E+(A<<6&4294967295|A>>>26),A=P+(E^(v|~C))+R[3]+2399980690&4294967295,P=v+(A<<10&4294967295|A>>>22),A=C+(v^(P|~E))+R[10]+4293915773&4294967295,C=P+(A<<15&4294967295|A>>>17),A=E+(P^(C|~v))+R[1]+2240044497&4294967295,E=C+(A<<21&4294967295|A>>>11),A=v+(C^(E|~P))+R[8]+1873313359&4294967295,v=E+(A<<6&4294967295|A>>>26),A=P+(E^(v|~C))+R[15]+4264355552&4294967295,P=v+(A<<10&4294967295|A>>>22),A=C+(v^(P|~E))+R[6]+2734768916&4294967295,C=P+(A<<15&4294967295|A>>>17),A=E+(P^(C|~v))+R[13]+1309151649&4294967295,E=C+(A<<21&4294967295|A>>>11),A=v+(C^(E|~P))+R[4]+4149444226&4294967295,v=E+(A<<6&4294967295|A>>>26),A=P+(E^(v|~C))+R[11]+3174756917&4294967295,P=v+(A<<10&4294967295|A>>>22),A=C+(v^(P|~E))+R[2]+718787259&4294967295,C=P+(A<<15&4294967295|A>>>17),A=E+(P^(C|~v))+R[9]+3951481745&4294967295,b.g[0]=b.g[0]+v&4294967295,b.g[1]=b.g[1]+(C+(A<<21&4294967295|A>>>11))&4294967295,b.g[2]=b.g[2]+C&4294967295,b.g[3]=b.g[3]+P&4294967295}r.prototype.u=function(b,v){v===void 0&&(v=b.length);for(var E=v-this.blockSize,R=this.B,C=this.h,P=0;P<v;){if(C==0)for(;P<=E;)i(this,b,P),P+=this.blockSize;if(typeof b=="string"){for(;P<v;)if(R[C++]=b.charCodeAt(P++),C==this.blockSize){i(this,R),C=0;break}}else for(;P<v;)if(R[C++]=b[P++],C==this.blockSize){i(this,R),C=0;break}}this.h=C,this.o+=v},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var v=1;v<b.length-8;++v)b[v]=0;var E=8*this.o;for(v=b.length-8;v<b.length;++v)b[v]=E&255,E/=256;for(this.u(b),b=Array(16),v=E=0;4>v;++v)for(var R=0;32>R;R+=8)b[E++]=this.g[v]>>>R&255;return b};function s(b,v){var E=l;return Object.prototype.hasOwnProperty.call(E,b)?E[b]:E[b]=v(b)}function a(b,v){this.h=v;for(var E=[],R=!0,C=b.length-1;0<=C;C--){var P=b[C]|0;R&&P==v||(E[C]=P,R=!1)}this.g=E}var l={};function c(b){return-128<=b&&128>b?s(b,function(v){return new a([v|0],0>v?-1:0)}):new a([b|0],0>b?-1:0)}function h(b){if(isNaN(b)||!isFinite(b))return m;if(0>b)return S(h(-b));for(var v=[],E=1,R=0;b>=E;R++)v[R]=b/E|0,E*=4294967296;return new a(v,0)}function p(b,v){if(b.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(b.charAt(0)=="-")return S(p(b.substring(1),v));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=h(Math.pow(v,8)),R=m,C=0;C<b.length;C+=8){var P=Math.min(8,b.length-C),A=parseInt(b.substring(C,C+P),v);8>P?(P=h(Math.pow(v,P)),R=R.j(P).add(h(A))):(R=R.j(E),R=R.add(h(A)))}return R}var m=c(0),g=c(1),T=c(16777216);n=a.prototype,n.m=function(){if(D(this))return-S(this).m();for(var b=0,v=1,E=0;E<this.g.length;E++){var R=this.i(E);b+=(0<=R?R:4294967296+R)*v,v*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(w(this))return"0";if(D(this))return"-"+S(this).toString(b);for(var v=h(Math.pow(b,6)),E=this,R="";;){var C=re(E,v).g;E=L(E,C.j(v));var P=((0<E.g.length?E.g[0]:E.h)>>>0).toString(b);if(E=C,w(E))return P+R;for(;6>P.length;)P="0"+P;R=P+R}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function w(b){if(b.h!=0)return!1;for(var v=0;v<b.g.length;v++)if(b.g[v]!=0)return!1;return!0}function D(b){return b.h==-1}n.l=function(b){return b=L(this,b),D(b)?-1:w(b)?0:1};function S(b){for(var v=b.g.length,E=[],R=0;R<v;R++)E[R]=~b.g[R];return new a(E,~b.h).add(g)}n.abs=function(){return D(this)?S(this):this},n.add=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],R=0,C=0;C<=v;C++){var P=R+(this.i(C)&65535)+(b.i(C)&65535),A=(P>>>16)+(this.i(C)>>>16)+(b.i(C)>>>16);R=A>>>16,P&=65535,A&=65535,E[C]=A<<16|P}return new a(E,E[E.length-1]&-2147483648?-1:0)};function L(b,v){return b.add(S(v))}n.j=function(b){if(w(this)||w(b))return m;if(D(this))return D(b)?S(this).j(S(b)):S(S(this).j(b));if(D(b))return S(this.j(S(b)));if(0>this.l(T)&&0>b.l(T))return h(this.m()*b.m());for(var v=this.g.length+b.g.length,E=[],R=0;R<2*v;R++)E[R]=0;for(R=0;R<this.g.length;R++)for(var C=0;C<b.g.length;C++){var P=this.i(R)>>>16,A=this.i(R)&65535,pt=b.i(C)>>>16,pn=b.i(C)&65535;E[2*R+2*C]+=A*pn,$(E,2*R+2*C),E[2*R+2*C+1]+=P*pn,$(E,2*R+2*C+1),E[2*R+2*C+1]+=A*pt,$(E,2*R+2*C+1),E[2*R+2*C+2]+=P*pt,$(E,2*R+2*C+2)}for(R=0;R<v;R++)E[R]=E[2*R+1]<<16|E[2*R];for(R=v;R<2*v;R++)E[R]=0;return new a(E,0)};function $(b,v){for(;(b[v]&65535)!=b[v];)b[v+1]+=b[v]>>>16,b[v]&=65535,v++}function B(b,v){this.g=b,this.h=v}function re(b,v){if(w(v))throw Error("division by zero");if(w(b))return new B(m,m);if(D(b))return v=re(S(b),v),new B(S(v.g),S(v.h));if(D(v))return v=re(b,S(v)),new B(S(v.g),v.h);if(30<b.g.length){if(D(b)||D(v))throw Error("slowDivide_ only works with positive integers.");for(var E=g,R=v;0>=R.l(b);)E=ve(E),R=ve(R);var C=Y(E,1),P=Y(R,1);for(R=Y(R,2),E=Y(E,2);!w(R);){var A=P.add(R);0>=A.l(b)&&(C=C.add(E),P=A),R=Y(R,1),E=Y(E,1)}return v=L(b,C.j(v)),new B(C,v)}for(C=m;0<=b.l(v);){for(E=Math.max(1,Math.floor(b.m()/v.m())),R=Math.ceil(Math.log(E)/Math.LN2),R=48>=R?1:Math.pow(2,R-48),P=h(E),A=P.j(v);D(A)||0<A.l(b);)E-=R,P=h(E),A=P.j(v);w(P)&&(P=g),C=C.add(P),b=L(b,A)}return new B(C,b)}n.A=function(b){return re(this,b).h},n.and=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],R=0;R<v;R++)E[R]=this.i(R)&b.i(R);return new a(E,this.h&b.h)},n.or=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],R=0;R<v;R++)E[R]=this.i(R)|b.i(R);return new a(E,this.h|b.h)},n.xor=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],R=0;R<v;R++)E[R]=this.i(R)^b.i(R);return new a(E,this.h^b.h)};function ve(b){for(var v=b.g.length+1,E=[],R=0;R<v;R++)E[R]=b.i(R)<<1|b.i(R-1)>>>31;return new a(E,b.h)}function Y(b,v){var E=v>>5;v%=32;for(var R=b.g.length-E,C=[],P=0;P<R;P++)C[P]=0<v?b.i(P+E)>>>v|b.i(P+E+1)<<32-v:b.i(P+E);return new a(C,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Av=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=p,is=a}).apply(typeof Rp<"u"?Rp:typeof self<"u"?self:typeof window<"u"?window:{});var uc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var bv,za,Sv,Rc,Xh,Rv,Cv,Pv;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,f){return o==Array.prototype||o==Object.prototype||(o[u]=f.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof uc=="object"&&uc];for(var u=0;u<o.length;++u){var f=o[u];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var f=r;o=o.split(".");for(var _=0;_<o.length-1;_++){var O=o[_];if(!(O in f))break e;f=f[O]}o=o[o.length-1],_=f[o],u=u(_),u!=_&&u!=null&&e(f,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var f=0,_=!1,O={next:function(){if(!_&&f<o.length){var V=f++;return{value:u(V,o[V]),done:!1}}return _=!0,{done:!0,value:void 0}}};return O[Symbol.iterator]=function(){return O},O}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,f){return f})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},l=this||self;function c(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function p(o,u,f){return o.call.apply(o.bind,arguments)}function m(o,u,f){if(!o)throw Error();if(2<arguments.length){var _=Array.prototype.slice.call(arguments,2);return function(){var O=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(O,_),o.apply(u,O)}}return function(){return o.apply(u,arguments)}}function g(o,u,f){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,g.apply(null,arguments)}function T(o,u){var f=Array.prototype.slice.call(arguments,1);return function(){var _=f.slice();return _.push.apply(_,arguments),o.apply(this,_)}}function w(o,u){function f(){}f.prototype=u.prototype,o.aa=u.prototype,o.prototype=new f,o.prototype.constructor=o,o.Qb=function(_,O,V){for(var z=Array(arguments.length-2),ze=2;ze<arguments.length;ze++)z[ze-2]=arguments[ze];return u.prototype[O].apply(_,z)}}function D(o){const u=o.length;if(0<u){const f=Array(u);for(let _=0;_<u;_++)f[_]=o[_];return f}return[]}function S(o,u){for(let f=1;f<arguments.length;f++){const _=arguments[f];if(c(_)){const O=o.length||0,V=_.length||0;o.length=O+V;for(let z=0;z<V;z++)o[O+z]=_[z]}else o.push(_)}}class L{constructor(u,f){this.i=u,this.j=f,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function $(o){return/^[\s\xa0]*$/.test(o)}function B(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function re(o){return re[" "](o),o}re[" "]=function(){};var ve=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function Y(o,u,f){for(const _ in o)u.call(f,o[_],_,o)}function b(o,u){for(const f in o)u.call(void 0,o[f],f,o)}function v(o){const u={};for(const f in o)u[f]=o[f];return u}const E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function R(o,u){let f,_;for(let O=1;O<arguments.length;O++){_=arguments[O];for(f in _)o[f]=_[f];for(let V=0;V<E.length;V++)f=E[V],Object.prototype.hasOwnProperty.call(_,f)&&(o[f]=_[f])}}function C(o){var u=1;o=o.split(":");const f=[];for(;0<u&&o.length;)f.push(o.shift()),u--;return o.length&&f.push(o.join(":")),f}function P(o){l.setTimeout(()=>{throw o},0)}function A(){var o=W;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class pt{constructor(){this.h=this.g=null}add(u,f){const _=pn.get();_.set(u,f),this.h?this.h.next=_:this.g=_,this.h=_}}var pn=new L(()=>new ir,o=>o.reset());class ir{constructor(){this.next=this.g=this.h=null}set(u,f){this.h=u,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Fn,mn=!1,W=new pt,Vt=()=>{const o=l.Promise.resolve(void 0);Fn=()=>{o.then(Xn)}};var Xn=()=>{for(var o;o=A();){try{o.h.call(o.g)}catch(f){P(f)}var u=pn;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}mn=!1};function Er(){this.s=this.s,this.C=this.C}Er.prototype.s=!1,Er.prototype.ma=function(){this.s||(this.s=!0,this.N())},Er.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function en(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}en.prototype.h=function(){this.defaultPrevented=!0};var vs=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const f=()=>{};l.addEventListener("test",f,u),l.removeEventListener("test",f,u)}catch{}return o})();function hr(o,u){if(en.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var f=this.type=o.type,_=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(ve){e:{try{re(u.nodeName);var O=!0;break e}catch{}O=!1}O||(u=null)}}else f=="mouseover"?u=o.fromElement:f=="mouseout"&&(u=o.toElement);this.relatedTarget=u,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:ys[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&hr.aa.h.call(this)}}w(hr,en);var ys={2:"touch",3:"pen",4:"mouse"};hr.prototype.h=function(){hr.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var sr="closure_listenable_"+(1e6*Math.random()|0),mi=0;function Li(o,u,f,_,O){this.listener=o,this.proxy=null,this.src=u,this.type=f,this.capture=!!_,this.ha=O,this.key=++mi,this.da=this.fa=!1}function Zn(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function dr(o){this.src=o,this.g={},this.h=0}dr.prototype.add=function(o,u,f,_,O){var V=o.toString();o=this.g[V],o||(o=this.g[V]=[],this.h++);var z=Fi(o,u,_,O);return-1<z?(u=o[z],f||(u.fa=!1)):(u=new Li(u,this.src,V,!!_,O),u.fa=f,o.push(u)),u};function Br(o,u){var f=u.type;if(f in o.g){var _=o.g[f],O=Array.prototype.indexOf.call(_,u,void 0),V;(V=0<=O)&&Array.prototype.splice.call(_,O,1),V&&(Zn(u),o.g[f].length==0&&(delete o.g[f],o.h--))}}function Fi(o,u,f,_){for(var O=0;O<o.length;++O){var V=o[O];if(!V.da&&V.listener==u&&V.capture==!!f&&V.ha==_)return O}return-1}var se="closure_lm_"+(1e6*Math.random()|0),gi={};function Un(o,u,f,_,O){if(Array.isArray(u)){for(var V=0;V<u.length;V++)Un(o,u[V],f,_,O);return null}return f=Ts(f),o&&o[sr]?o.K(u,f,h(_)?!!_.capture:!1,O):kn(o,u,f,!1,_,O)}function kn(o,u,f,_,O,V){if(!u)throw Error("Invalid event type");var z=h(O)?!!O.capture:!!O,ze=Ui(o);if(ze||(o[se]=ze=new dr(o)),f=ze.add(u,f,_,z,V),f.proxy)return f;if(_=ws(),f.proxy=_,_.src=o,_.listener=f,o.addEventListener)vs||(O=z),O===void 0&&(O=!1),o.addEventListener(u.toString(),_,O);else if(o.attachEvent)o.attachEvent(jr(u.toString()),_);else if(o.addListener&&o.removeListener)o.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return f}function ws(){function o(f){return u.call(o.src,o.listener,f)}const u=da;return o}function Es(o,u,f,_,O){if(Array.isArray(u))for(var V=0;V<u.length;V++)Es(o,u[V],f,_,O);else _=h(_)?!!_.capture:!!_,f=Ts(f),o&&o[sr]?(o=o.i,u=String(u).toString(),u in o.g&&(V=o.g[u],f=Fi(V,f,_,O),-1<f&&(Zn(V[f]),Array.prototype.splice.call(V,f,1),V.length==0&&(delete o.g[u],o.h--)))):o&&(o=Ui(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Fi(u,f,_,O)),(f=-1<o?u[o]:null)&&Sn(f))}function Sn(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[sr])Br(u.i,o);else{var f=o.type,_=o.proxy;u.removeEventListener?u.removeEventListener(f,_,o.capture):u.detachEvent?u.detachEvent(jr(f),_):u.addListener&&u.removeListener&&u.removeListener(_),(f=Ui(u))?(Br(f,o),f.h==0&&(f.src=null,u[se]=null)):Zn(o)}}}function jr(o){return o in gi?gi[o]:gi[o]="on"+o}function da(o,u){if(o.da)o=!0;else{u=new hr(u,this);var f=o.listener,_=o.ha||o.src;o.fa&&Sn(o),o=f.call(_,u)}return o}function Ui(o){return o=o[se],o instanceof dr?o:null}var $i="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ts(o){return typeof o=="function"?o:(o[$i]||(o[$i]=function(u){return o.handleEvent(u)}),o[$i])}function Bt(){Er.call(this),this.i=new dr(this),this.M=this,this.F=null}w(Bt,Er),Bt.prototype[sr]=!0,Bt.prototype.removeEventListener=function(o,u,f,_){Es(this,o,u,f,_)};function Nn(o,u){var f,_=o.F;if(_)for(f=[];_;_=_.F)f.push(_);if(o=o.M,_=u.type||u,typeof u=="string")u=new en(u,o);else if(u instanceof en)u.target=u.target||o;else{var O=u;u=new en(_,o),R(u,O)}if(O=!0,f)for(var V=f.length-1;0<=V;V--){var z=u.g=f[V];O=_i(z,_,!0,u)&&O}if(z=u.g=o,O=_i(z,_,!0,u)&&O,O=_i(z,_,!1,u)&&O,f)for(V=0;V<f.length;V++)z=u.g=f[V],O=_i(z,_,!1,u)&&O}Bt.prototype.N=function(){if(Bt.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var f=o.g[u],_=0;_<f.length;_++)Zn(f[_]);delete o.g[u],o.h--}}this.F=null},Bt.prototype.K=function(o,u,f,_){return this.i.add(String(o),u,!1,f,_)},Bt.prototype.L=function(o,u,f,_){return this.i.add(String(o),u,!0,f,_)};function _i(o,u,f,_){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var O=!0,V=0;V<u.length;++V){var z=u[V];if(z&&!z.da&&z.capture==f){var ze=z.listener,Ct=z.ha||z.src;z.fa&&Br(o.i,z),O=ze.call(Ct,_)!==!1&&O}}return O&&!_.defaultPrevented}function Is(o,u,f){if(typeof o=="function")f&&(o=g(o,f));else if(o&&typeof o.handleEvent=="function")o=g(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:l.setTimeout(o,u||0)}function As(o){o.g=Is(()=>{o.g=null,o.i&&(o.i=!1,As(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class zl extends Er{constructor(u,f){super(),this.m=u,this.l=f,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:As(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Wr(o){Er.call(this),this.h=o,this.g={}}w(Wr,Er);var Bl=[];function jl(o){Y(o.g,function(u,f){this.g.hasOwnProperty(f)&&Sn(u)},o),o.g={}}Wr.prototype.N=function(){Wr.aa.N.call(this),jl(this)},Wr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var fa=l.JSON.stringify,ju=l.JSON.parse,so=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function pa(){}pa.prototype.h=null;function ma(o){return o.h||(o.h=o.i())}function bs(){}var qi={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function oo(){en.call(this,"d")}w(oo,en);function ga(){en.call(this,"c")}w(ga,en);var Hr={},_a=null;function ao(){return _a=_a||new Bt}Hr.La="serverreachability";function Wl(o){en.call(this,Hr.La,o)}w(Wl,en);function Ss(o){const u=ao();Nn(u,new Wl(u))}Hr.STAT_EVENT="statevent";function Hl(o,u){en.call(this,Hr.STAT_EVENT,o),this.stat=u}w(Hl,en);function gn(o){const u=ao();Nn(u,new Hl(u,o))}Hr.Ma="timingevent";function Gl(o,u){en.call(this,Hr.Ma,o),this.size=u}w(Gl,en);function Rs(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},u)}function Cs(){this.g=!0}Cs.prototype.xa=function(){this.g=!1};function Kl(o,u,f,_,O,V){o.info(function(){if(o.g)if(V)for(var z="",ze=V.split("&"),Ct=0;Ct<ze.length;Ct++){var ae=ze[Ct].split("=");if(1<ae.length){var et=ae[0];ae=ae[1];var Ft=et.split("_");z=2<=Ft.length&&Ft[1]=="type"?z+(et+"="+ae+"&"):z+(et+"=redacted&")}}else z=null;else z=V;return"XMLHTTP REQ ("+_+") [attempt "+O+"]: "+u+`
`+f+`
`+z})}function Wu(o,u,f,_,O,V,z){o.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+O+"]: "+u+`
`+f+`
`+V+" "+z})}function Mt(o,u,f,_){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Gu(o,f)+(_?" "+_:"")})}function Hu(o,u){o.info(function(){return"TIMEOUT: "+u})}Cs.prototype.info=function(){};function Gu(o,u){if(!o.g)return u;if(!u)return null;try{var f=JSON.parse(u);if(f){for(o=0;o<f.length;o++)if(Array.isArray(f[o])){var _=f[o];if(!(2>_.length)){var O=_[1];if(Array.isArray(O)&&!(1>O.length)){var V=O[0];if(V!="noop"&&V!="stop"&&V!="close")for(var z=1;z<O.length;z++)O[z]=""}}}}return fa(f)}catch{return u}}var lo={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Ql={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Rn;function zi(){}w(zi,pa),zi.prototype.g=function(){return new XMLHttpRequest},zi.prototype.i=function(){return{}},Rn=new zi;function jt(o,u,f,_){this.j=o,this.i=u,this.l=f,this.R=_||1,this.U=new Wr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Yl}function Yl(){this.i=null,this.g="",this.h=!1}var Jl={},or={};function va(o,u,f){o.L=1,o.v=be(q(u)),o.m=f,o.P=!0,Xl(o,null)}function Xl(o,u){o.F=Date.now(),co(o),o.A=q(o.v);var f=o.A,_=o.R;Array.isArray(_)||(_=[String(_)]),Se(f.i,"t",_),o.C=0,f=o.j.J,o.h=new Yl,o.g=Rt(o.j,f?u:null,!o.m),0<o.O&&(o.M=new zl(g(o.Y,o,o.g),o.O)),u=o.U,f=o.g,_=o.ca;var O="readystatechange";Array.isArray(O)||(O&&(Bl[0]=O.toString()),O=Bl);for(var V=0;V<O.length;V++){var z=Un(f,O[V],_||u.handleEvent,!1,u.h||u);if(!z)break;u.g[z.key]=z}u=o.H?v(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),Ss(),Kl(o.i,o.u,o.A,o.l,o.R,o.m)}jt.prototype.ca=function(o){o=o.target;const u=this.M;u&&pe(o)==3?u.j():this.Y(o)},jt.prototype.Y=function(o){try{if(o==this.g)e:{const Ft=pe(this.g);var u=this.g.Ba();const an=this.g.Z();if(!(3>Ft)&&(Ft!=3||this.g&&(this.h.h||this.g.oa()||ut(this.g)))){this.J||Ft!=4||u==7||(u==8||0>=an?Ss(3):Ss(2)),uo(this);var f=this.g.Z();this.X=f;t:if(ya(this)){var _=ut(this.g);o="";var O=_.length,V=pe(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){vi(this),Ps(this);var z="";break t}this.h.i=new l.TextDecoder}for(u=0;u<O;u++)this.h.h=!0,o+=this.h.i.decode(_[u],{stream:!(V&&u==O-1)});_.length=0,this.h.g+=o,this.C=0,z=this.h.g}else z=this.g.oa();if(this.o=f==200,Wu(this.i,this.u,this.A,this.l,this.R,Ft,f),this.o){if(this.T&&!this.K){t:{if(this.g){var ze,Ct=this.g;if((ze=Ct.g?Ct.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!$(ze)){var ae=ze;break t}}ae=null}if(f=ae)Mt(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ea(this,f);else{this.o=!1,this.s=3,gn(12),vi(this),Ps(this);break e}}if(this.P){f=!0;let ht;for(;!this.J&&this.C<z.length;)if(ht=Ku(this,z),ht==or){Ft==4&&(this.s=4,gn(14),f=!1),Mt(this.i,this.l,null,"[Incomplete Response]");break}else if(ht==Jl){this.s=4,gn(15),Mt(this.i,this.l,z,"[Invalid Chunk]"),f=!1;break}else Mt(this.i,this.l,ht,null),Ea(this,ht);if(ya(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ft!=4||z.length!=0||this.h.h||(this.s=1,gn(16),f=!1),this.o=this.o&&f,!f)Mt(this.i,this.l,z,"[Invalid Chunked Response]"),vi(this),Ps(this);else if(0<z.length&&!this.W){this.W=!0;var et=this.j;et.g==this&&et.ba&&!et.M&&(et.j.info("Great, no buffering proxy detected. Bytes received: "+z.length),En(et),et.M=!0,gn(11))}}else Mt(this.i,this.l,z,null),Ea(this,z);Ft==4&&vi(this),this.o&&!this.J&&(Ft==4?on(this.j,this):(this.o=!1,co(this)))}else At(this.g),f==400&&0<z.indexOf("Unknown SID")?(this.s=3,gn(12)):(this.s=0,gn(13)),vi(this),Ps(this)}}}catch{}finally{}};function ya(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Ku(o,u){var f=o.C,_=u.indexOf(`
`,f);return _==-1?or:(f=Number(u.substring(f,_)),isNaN(f)?Jl:(_+=1,_+f>u.length?or:(u=u.slice(_,_+f),o.C=_+f,u)))}jt.prototype.cancel=function(){this.J=!0,vi(this)};function co(o){o.S=Date.now()+o.I,wa(o,o.I)}function wa(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Rs(g(o.ba,o),u)}function uo(o){o.B&&(l.clearTimeout(o.B),o.B=null)}jt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Hu(this.i,this.A),this.L!=2&&(Ss(),gn(17)),vi(this),this.s=2,Ps(this)):wa(this,this.S-o)};function Ps(o){o.j.G==0||o.J||on(o.j,o)}function vi(o){uo(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,jl(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Ea(o,u){try{var f=o.j;if(f.G!=0&&(f.g==o||ho(f.h,o))){if(!o.K&&ho(f.h,o)&&f.G==3){try{var _=f.Da.g.parse(u)}catch{_=null}if(Array.isArray(_)&&_.length==3){var O=_;if(O[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<o.F)bt(f),Ht(f);else break e;sn(f),gn(18)}}else f.za=O[1],0<f.za-f.T&&37500>O[2]&&f.F&&f.v==0&&!f.C&&(f.C=Rs(g(f.Za,f),6e3));if(1>=ec(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else Z(f,11)}else if((o.K||f.g==o)&&bt(f),!$(u))for(O=f.Da.g.parse(u),u=0;u<O.length;u++){let ae=O[u];if(f.T=ae[0],ae=ae[1],f.G==2)if(ae[0]=="c"){f.K=ae[1],f.ia=ae[2];const et=ae[3];et!=null&&(f.la=et,f.j.info("VER="+f.la));const Ft=ae[4];Ft!=null&&(f.Aa=Ft,f.j.info("SVER="+f.Aa));const an=ae[5];an!=null&&typeof an=="number"&&0<an&&(_=1.5*an,f.L=_,f.j.info("backChannelRequestTimeoutMs_="+_)),_=f;const ht=o.g;if(ht){const ln=ht.g?ht.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ln){var V=_.h;V.g||ln.indexOf("spdy")==-1&&ln.indexOf("quic")==-1&&ln.indexOf("h2")==-1||(V.j=V.l,V.g=new Set,V.h&&(Ia(V,V.h),V.h=null))}if(_.D){const Gr=ht.g?ht.g.getResponseHeader("X-HTTP-Session-Id"):null;Gr&&(_.ya=Gr,ue(_.I,_.D,Gr))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-o.F,f.j.info("Handshake RTT: "+f.R+"ms")),_=f;var z=o;if(_.qa=Nt(_,_.J?_.ia:null,_.W),z.K){Aa(_.h,z);var ze=z,Ct=_.L;Ct&&(ze.I=Ct),ze.B&&(uo(ze),co(ze)),_.g=z}else rn(_);0<f.i.length&&Ze(f)}else ae[0]!="stop"&&ae[0]!="close"||Z(f,7);else f.G==3&&(ae[0]=="stop"||ae[0]=="close"?ae[0]=="stop"?Z(f,7):vn(f):ae[0]!="noop"&&f.l&&f.l.ta(ae),f.v=0)}}Ss(4)}catch{}}var Qu=class{constructor(o,u){this.g=o,this.map=u}};function Zl(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ta(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function ec(o){return o.h?1:o.g?o.g.size:0}function ho(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function Ia(o,u){o.g?o.g.add(u):o.h=u}function Aa(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Zl.prototype.cancel=function(){if(this.i=tc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function tc(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const f of o.g.values())u=u.concat(f.D);return u}return D(o.i)}function Yu(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(c(o)){for(var u=[],f=o.length,_=0;_<f;_++)u.push(o[_]);return u}u=[],f=0;for(_ in o)u[f++]=o[_];return u}function Ju(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(c(o)||typeof o=="string"){var u=[];o=o.length;for(var f=0;f<o;f++)u.push(f);return u}u=[],f=0;for(const _ in o)u[f++]=_;return u}}}function k(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(c(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var f=Ju(o),_=Yu(o),O=_.length,V=0;V<O;V++)u.call(void 0,_[V],f&&f[V],o)}var U=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function K(o,u){if(o){o=o.split("&");for(var f=0;f<o.length;f++){var _=o[f].indexOf("="),O=null;if(0<=_){var V=o[f].substring(0,_);O=o[f].substring(_+1)}else V=o[f];u(V,O?decodeURIComponent(O.replace(/\+/g," ")):"")}}}function X(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof X){this.h=o.h,Ee(this,o.j),this.o=o.o,this.g=o.g,Pe(this,o.s),this.l=o.l;var u=o.i,f=new Pt;f.i=u.i,u.g&&(f.g=new Map(u.g),f.h=u.h),Ie(this,f),this.m=o.m}else o&&(u=String(o).match(U))?(this.h=!1,Ee(this,u[1]||"",!0),this.o=Te(u[2]||""),this.g=Te(u[3]||"",!0),Pe(this,u[4]),this.l=Te(u[5]||"",!0),Ie(this,u[6]||"",!0),this.m=Te(u[7]||"")):(this.h=!1,this.i=new Pt(null,this.h))}X.prototype.toString=function(){var o=[],u=this.j;u&&o.push(nt(u,ke,!0),":");var f=this.g;return(f||u=="file")&&(o.push("//"),(u=this.o)&&o.push(nt(u,ke,!0),"@"),o.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&o.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(nt(f,f.charAt(0)=="/"?Et:it,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",nt(f,$t)),o.join("")};function q(o){return new X(o)}function Ee(o,u,f){o.j=f?Te(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Pe(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Ie(o,u,f){u instanceof Pt?(o.i=u,Ae(o.i,o.h)):(f||(u=nt(u,Tt)),o.i=new Pt(u,o.h))}function ue(o,u,f){o.i.set(u,f)}function be(o){return ue(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Te(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function nt(o,u,f){return typeof o=="string"?(o=encodeURI(o).replace(u,$e),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function $e(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var ke=/[#\/\?@]/g,it=/[#\?:]/g,Et=/[#\?]/g,Tt=/[#\?@]/g,$t=/#/g;function Pt(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function It(o){o.g||(o.g=new Map,o.h=0,o.i&&K(o.i,function(u,f){o.add(decodeURIComponent(u.replace(/\+/g," ")),f)}))}n=Pt.prototype,n.add=function(o,u){It(this),this.i=null,o=qe(this,o);var f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(u),this.h+=1,this};function tn(o,u){It(o),u=qe(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function nn(o,u){return It(o),u=qe(o,u),o.g.has(u)}n.forEach=function(o,u){It(this),this.g.forEach(function(f,_){f.forEach(function(O){o.call(u,O,_,this)},this)},this)},n.na=function(){It(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),f=[];for(let _=0;_<u.length;_++){const O=o[_];for(let V=0;V<O.length;V++)f.push(u[_])}return f},n.V=function(o){It(this);let u=[];if(typeof o=="string")nn(this,o)&&(u=u.concat(this.g.get(qe(this,o))));else{o=Array.from(this.g.values());for(let f=0;f<o.length;f++)u=u.concat(o[f])}return u},n.set=function(o,u){return It(this),this.i=null,o=qe(this,o),nn(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Se(o,u,f){tn(o,u),0<f.length&&(o.i=null,o.g.set(qe(o,u),D(f)),o.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var f=0;f<u.length;f++){var _=u[f];const V=encodeURIComponent(String(_)),z=this.V(_);for(_=0;_<z.length;_++){var O=V;z[_]!==""&&(O+="="+encodeURIComponent(String(z[_]))),o.push(O)}}return this.i=o.join("&")};function qe(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Ae(o,u){u&&!o.j&&(It(o),o.i=null,o.g.forEach(function(f,_){var O=_.toLowerCase();_!=O&&(tn(this,_),Se(this,O,f))},o)),o.j=u}function ie(o,u){const f=new Cs;if(l.Image){const _=new Image;_.onload=T(Re,f,"TestLoadImage: loaded",!0,u,_),_.onerror=T(Re,f,"TestLoadImage: error",!1,u,_),_.onabort=T(Re,f,"TestLoadImage: abort",!1,u,_),_.ontimeout=T(Re,f,"TestLoadImage: timeout",!1,u,_),l.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=o}else u(!1)}function Ce(o,u){const f=new Cs,_=new AbortController,O=setTimeout(()=>{_.abort(),Re(f,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:_.signal}).then(V=>{clearTimeout(O),V.ok?Re(f,"TestPingServer: ok",!0,u):Re(f,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(O),Re(f,"TestPingServer: error",!1,u)})}function Re(o,u,f,_,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),_(f)}catch{}}function st(){this.g=new so}function at(o,u,f){const _=f||"";try{k(o,function(O,V){let z=O;h(O)&&(z=fa(O)),u.push(_+V+"="+encodeURIComponent(z))})}catch(O){throw u.push(_+"type="+encodeURIComponent("_badmap")),O}}function he(o){this.l=o.Ub||null,this.j=o.eb||!1}w(he,pa),he.prototype.g=function(){return new xe(this.l,this.j)},he.prototype.i=(function(o){return function(){return o}})({});function xe(o,u){Bt.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}w(xe,Bt),n=xe.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,_n(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||l).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,xt(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,_n(this)),this.g&&(this.readyState=3,_n(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;lt(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function lt(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?xt(this):_n(this),this.readyState==3&&lt(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,xt(this))},n.Qa=function(o){this.g&&(this.response=o,xt(this))},n.ga=function(){this.g&&xt(this)};function xt(o){o.readyState=4,o.l=null,o.j=null,o.v=null,_n(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var f=u.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=u.next();return o.join(`\r
`)};function _n(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(xe.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Tr(o){let u="";return Y(o,function(f,_){u+=_,u+=":",u+=f,u+=`\r
`}),u}function fr(o,u,f){e:{for(_ in f){var _=!1;break e}_=!0}_||(f=Tr(f),typeof o=="string"?f!=null&&encodeURIComponent(String(f)):ue(o,u,f))}function ct(o){Bt.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}w(ct,Bt);var dt=/^https?$/i,St=["POST","PUT"];n=ct.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,f,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Rn.g(),this.v=this.o?ma(this.o):ma(Rn),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(V){mt(this,V);return}if(o=f||"",f=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var O in _)f.set(O,_[O]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(const V of _.keys())f.set(V,_.get(V));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(f.keys()).find(V=>V.toLowerCase()=="content-type"),O=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(St,u,void 0))||_||O||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[V,z]of f)this.g.setRequestHeader(V,z);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ke(this),this.u=!0,this.g.send(o),this.u=!1}catch(V){mt(this,V)}};function mt(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,gt(o),Xe(o)}function gt(o){o.A||(o.A=!0,Nn(o,"complete"),Nn(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Nn(this,"complete"),Nn(this,"abort"),Xe(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xe(this,!0)),ct.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Le(this):this.bb())},n.bb=function(){Le(this)};function Le(o){if(o.h&&typeof a<"u"&&(!o.v[1]||pe(o)!=4||o.Z()!=2)){if(o.u&&pe(o)==4)Is(o.Ea,0,o);else if(Nn(o,"readystatechange"),pe(o)==4){o.h=!1;try{const z=o.Z();e:switch(z){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var f;if(!(f=u)){var _;if(_=z===0){var O=String(o.D).match(U)[1]||null;!O&&l.self&&l.self.location&&(O=l.self.location.protocol.slice(0,-1)),_=!dt.test(O?O.toLowerCase():"")}f=_}if(f)Nn(o,"complete"),Nn(o,"success");else{o.m=6;try{var V=2<pe(o)?o.g.statusText:""}catch{V=""}o.l=V+" ["+o.Z()+"]",gt(o)}}finally{Xe(o)}}}}function Xe(o,u){if(o.g){Ke(o);const f=o.g,_=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||Nn(o,"ready");try{f.onreadystatechange=_}catch{}}}function Ke(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function pe(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<pe(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),ju(u)}};function ut(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function At(o){const u={};o=(o.g&&2<=pe(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<o.length;_++){if($(o[_]))continue;var f=C(o[_]);const O=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const V=u[O]||[];u[O]=V,V.push(f)}b(u,function(_){return _.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function kt(o,u,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||u}function Wt(o){this.Aa=0,this.i=[],this.j=new Cs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=kt("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=kt("baseRetryDelayMs",5e3,o),this.cb=kt("retryDelaySeedMs",1e4,o),this.Wa=kt("forwardChannelMaxRetries",2,o),this.wa=kt("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Zl(o&&o.concurrentRequestLimit),this.Da=new st,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Wt.prototype,n.la=8,n.G=1,n.connect=function(o,u,f,_){gn(0),this.W=o,this.H=u||{},f&&_!==void 0&&(this.H.OSID=f,this.H.OAID=_),this.F=this.X,this.I=Nt(this,null,this.W),Ze(this)};function vn(o){if(yn(o),o.G==3){var u=o.U++,f=q(o.I);if(ue(f,"SID",o.K),ue(f,"RID",u),ue(f,"TYPE","terminate"),Lt(o,f),u=new jt(o,o.j,u),u.L=2,u.v=be(q(f)),f=!1,l.navigator&&l.navigator.sendBeacon)try{f=l.navigator.sendBeacon(u.v.toString(),"")}catch{}!f&&l.Image&&(new Image().src=u.v,f=!0),f||(u.g=Rt(u.j,null),u.g.ea(u.v)),u.F=Date.now(),co(u)}Ne(o)}function Ht(o){o.g&&(En(o),o.g.cancel(),o.g=null)}function yn(o){Ht(o),o.u&&(l.clearTimeout(o.u),o.u=null),bt(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function Ze(o){if(!Ta(o.h)&&!o.s){o.s=!0;var u=o.Ga;Fn||Vt(),mn||(Fn(),mn=!0),W.add(u,o),o.B=0}}function Fe(o,u){return ec(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Rs(g(o.Ga,o,u),$n(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const O=new jt(this,this.j,o);let V=this.o;if(this.S&&(V?(V=v(V),R(V,this.S)):V=this.S),this.m!==null||this.O||(O.H=V,V=null),this.P)e:{for(var u=0,f=0;f<this.i.length;f++){t:{var _=this.i[f];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(u+=_,4096<u){u=f;break e}if(u===4096||f===this.i.length-1){u=f+1;break e}}u=1e3}else u=1e3;u=Dn(this,O,u),f=q(this.I),ue(f,"RID",o),ue(f,"CVER",22),this.D&&ue(f,"X-HTTP-Session-Id",this.D),Lt(this,f),V&&(this.O?u="headers="+encodeURIComponent(String(Tr(V)))+"&"+u:this.m&&fr(f,this.m,V)),Ia(this.h,O),this.Ua&&ue(f,"TYPE","init"),this.P?(ue(f,"$req",u),ue(f,"SID","null"),O.T=!0,va(O,f,null)):va(O,f,u),this.G=2}}else this.G==3&&(o?wn(this,o):this.i.length==0||Ta(this.h)||wn(this))};function wn(o,u){var f;u?f=u.l:f=o.U++;const _=q(o.I);ue(_,"SID",o.K),ue(_,"RID",f),ue(_,"AID",o.T),Lt(o,_),o.m&&o.o&&fr(_,o.m,o.o),f=new jt(o,o.j,f,o.B+1),o.m===null&&(f.H=o.o),u&&(o.i=u.D.concat(o.i)),u=Dn(o,f,1e3),f.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Ia(o.h,f),va(f,_,u)}function Lt(o,u){o.H&&Y(o.H,function(f,_){ue(u,_,f)}),o.l&&k({},function(f,_){ue(u,_,f)})}function Dn(o,u,f){f=Math.min(o.i.length,f);var _=o.l?g(o.l.Na,o.l,o):null;e:{var O=o.i;let V=-1;for(;;){const z=["count="+f];V==-1?0<f?(V=O[0].g,z.push("ofs="+V)):V=0:z.push("ofs="+V);let ze=!0;for(let Ct=0;Ct<f;Ct++){let ae=O[Ct].g;const et=O[Ct].map;if(ae-=V,0>ae)V=Math.max(0,O[Ct].g-100),ze=!1;else try{at(et,z,"req"+ae+"_")}catch{_&&_(et)}}if(ze){_=z.join("&");break e}}}return o=o.i.splice(0,f),u.D=o,_}function rn(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;Fn||Vt(),mn||(Fn(),mn=!0),W.add(u,o),o.v=0}}function sn(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Rs(g(o.Fa,o),$n(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,He(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Rs(g(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,gn(10),Ht(this),He(this))};function En(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function He(o){o.g=new jt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=q(o.qa);ue(u,"RID","rpc"),ue(u,"SID",o.K),ue(u,"AID",o.T),ue(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ue(u,"TO",o.ja),ue(u,"TYPE","xmlhttp"),Lt(o,u),o.m&&o.o&&fr(u,o.m,o.o),o.L&&(o.g.I=o.L);var f=o.g;o=o.ia,f.L=1,f.v=be(q(u)),f.m=null,f.P=!0,Xl(f,o)}n.Za=function(){this.C!=null&&(this.C=null,Ht(this),sn(this),gn(19))};function bt(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function on(o,u){var f=null;if(o.g==u){bt(o),En(o),o.g=null;var _=2}else if(ho(o.h,u))f=u.D,Aa(o.h,u),_=1;else return;if(o.G!=0){if(u.o)if(_==1){f=u.m?u.m.length:0,u=Date.now()-u.F;var O=o.B;_=ao(),Nn(_,new Gl(_,f)),Ze(o)}else rn(o);else if(O=u.s,O==3||O==0&&0<u.X||!(_==1&&Fe(o,u)||_==2&&sn(o)))switch(f&&0<f.length&&(u=o.h,u.i=u.i.concat(f)),O){case 1:Z(o,5);break;case 4:Z(o,10);break;case 3:Z(o,6);break;default:Z(o,2)}}}function $n(o,u){let f=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(f*=2),f*u}function Z(o,u){if(o.j.info("Error code "+u),u==2){var f=g(o.fb,o),_=o.Xa;const O=!_;_=new X(_||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Ee(_,"https"),be(_),O?ie(_.toString(),f):Ce(_.toString(),f)}else gn(2);o.G=0,o.l&&o.l.sa(u),Ne(o),yn(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),gn(2)):(this.j.info("Failed to ping google.com"),gn(1))};function Ne(o){if(o.G=0,o.ka=[],o.l){const u=tc(o.h);(u.length!=0||o.i.length!=0)&&(S(o.ka,u),S(o.ka,o.i),o.h.i.length=0,D(o.i),o.i.length=0),o.l.ra()}}function Nt(o,u,f){var _=f instanceof X?q(f):new X(f);if(_.g!="")u&&(_.g=u+"."+_.g),Pe(_,_.s);else{var O=l.location;_=O.protocol,u=u?u+"."+O.hostname:O.hostname,O=+O.port;var V=new X(null);_&&Ee(V,_),u&&(V.g=u),O&&Pe(V,O),f&&(V.l=f),_=V}return f=o.D,u=o.ya,f&&u&&ue(_,f,u),ue(_,"VER",o.la),Lt(o,_),_}function Rt(o,u,f){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new ct(new he({eb:f})):new ct(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Gt(){}n=Gt.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Tn(){}Tn.prototype.g=function(o,u){return new ot(o,u)};function ot(o,u){Bt.call(this),this.g=new Wt(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!$(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!$(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Qe(this)}w(ot,Bt),ot.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},ot.prototype.close=function(){vn(this.g)},ot.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.u&&(f={},f.__data__=fa(o),o=f);u.i.push(new Qu(u.Ya++,o)),u.G==3&&Ze(u)},ot.prototype.N=function(){this.g.l=null,delete this.j,vn(this.g),delete this.g,ot.aa.N.call(this)};function Ue(o){oo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const f in u){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}w(Ue,oo);function Ge(){ga.call(this),this.status=1}w(Ge,ga);function Qe(o){this.g=o}w(Qe,Gt),Qe.prototype.ua=function(){Nn(this.g,"a")},Qe.prototype.ta=function(o){Nn(this.g,new Ue(o))},Qe.prototype.sa=function(o){Nn(this.g,new Ge)},Qe.prototype.ra=function(){Nn(this.g,"b")},Tn.prototype.createWebChannel=Tn.prototype.g,ot.prototype.send=ot.prototype.o,ot.prototype.open=ot.prototype.m,ot.prototype.close=ot.prototype.close,Pv=function(){return new Tn},Cv=function(){return ao()},Rv=Hr,Xh={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},lo.NO_ERROR=0,lo.TIMEOUT=8,lo.HTTP_ERROR=6,Rc=lo,Ql.COMPLETE="complete",Sv=Ql,bs.EventType=qi,qi.OPEN="a",qi.CLOSE="b",qi.ERROR="c",qi.MESSAGE="d",Bt.prototype.listen=Bt.prototype.K,za=bs,ct.prototype.listenOnce=ct.prototype.L,ct.prototype.getLastError=ct.prototype.Ka,ct.prototype.getLastErrorCode=ct.prototype.Ba,ct.prototype.getStatus=ct.prototype.Z,ct.prototype.getResponseJson=ct.prototype.Oa,ct.prototype.getResponseText=ct.prototype.oa,ct.prototype.send=ct.prototype.ea,ct.prototype.setWithCredentials=ct.prototype.Ha,bv=ct}).apply(typeof uc<"u"?uc:typeof self<"u"?self:typeof window<"u"?window:{});const Cp="@firebase/firestore",Pp="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}ar.UNAUTHENTICATED=new ar(null),ar.GOOGLE_CREDENTIALS=new ar("google-credentials-uid"),ar.FIRST_PARTY=new ar("first-party-uid"),ar.MOCK_USER=new ar("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ca="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xs=new yu("@firebase/firestore");function wo(){return Xs.logLevel}function ee(n,...e){if(Xs.logLevel<=je.DEBUG){const t=e.map(Kd);Xs.debug(`Firestore (${ca}): ${n}`,...t)}}function Di(n,...e){if(Xs.logLevel<=je.ERROR){const t=e.map(Kd);Xs.error(`Firestore (${ca}): ${n}`,...t)}}function Zs(n,...e){if(Xs.logLevel<=je.WARN){const t=e.map(Kd);Xs.warn(`Firestore (${ca}): ${n}`,...t)}}function Kd(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ce(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,kv(n,r,t)}function kv(n,e,t){let r=`FIRESTORE (${ca}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Di(r),new Error(r)}function wt(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||kv(e,i,r)}function Me(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const x={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class j extends Oi{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oi{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F0{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class U0{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(ar.UNAUTHENTICATED)))}shutdown(){}}class $0{constructor(e){this.t=e,this.currentUser=ar.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){wt(this.o===void 0,42304);let r=this.i;const i=c=>this.i!==r?(r=this.i,t(c)):Promise.resolve();let s=new oi;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new oi,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const c=s;e.enqueueRetryable((async()=>{await c.promise,await i(this.currentUser)}))},l=c=>{ee("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((c=>l(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(ee("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new oi)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(ee("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(wt(typeof r.accessToken=="string",31837,{l:r}),new F0(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return wt(e===null||typeof e=="string",2055,{h:e}),new ar(e)}}class q0{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=ar.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class z0{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new q0(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(ar.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class kp{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class B0{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Rr(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){wt(this.o===void 0,3512);const r=s=>{s.error!=null&&ee("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,ee("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};const i=s=>{ee("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):ee("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new kp(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(wt(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new kp(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j0(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nv(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=j0(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function Ve(n,e){return n<e?-1:n>e?1:0}function Zh(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return Ve(r,i);{const s=Nv(),a=W0(s.encode(Np(n,t)),s.encode(Np(e,t)));return a!==0?a:Ve(r,i)}}t+=r>65535?2:1}return Ve(n.length,e.length)}function Np(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function W0(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Ve(n[t],e[t]);return Ve(n.length,e.length)}function Wo(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dp="__name__";class Kr{constructor(e,t,r){t===void 0?t=0:t>e.length&&ce(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ce(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Kr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Kr?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=Kr.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return Ve(e.length,t.length)}static compareSegments(e,t){const r=Kr.isNumericId(e),i=Kr.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?Kr.extractNumericId(e).compare(Kr.extractNumericId(t)):Zh(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return is.fromString(e.substring(4,e.length-2))}}class ft extends Kr{construct(e,t,r){return new ft(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new j(x.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new ft(t)}static emptyPath(){return new ft([])}}const H0=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Hn extends Kr{construct(e,t,r){return new Hn(e,t,r)}static isValidIdentifier(e){return H0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Hn.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Dp}static keyField(){return new Hn([Dp])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new j(x.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new j(x.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new j(x.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(s(),i++)}if(s(),a)throw new j(x.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Hn(t)}static emptyPath(){return new Hn([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe{constructor(e){this.path=e}static fromPath(e){return new oe(ft.fromString(e))}static fromName(e){return new oe(ft.fromString(e).popFirst(5))}static empty(){return new oe(ft.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ft.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ft.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new oe(new ft(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dv(n,e,t){if(!t)throw new j(x.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function G0(n,e,t,r){if(e===!0&&r===!0)throw new j(x.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Op(n){if(!oe.isDocumentKey(n))throw new j(x.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Vp(n){if(oe.isDocumentKey(n))throw new j(x.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Ov(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Iu(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ce(12329,{type:typeof n})}function Ho(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new j(x.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Iu(n);throw new j(x.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function K0(n,e){if(e<=0)throw new j(x.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dn(n,e){const t={typeString:n};return e&&(t.value=e),t}function Ol(n,e){if(!Ov(n))throw new j(x.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new j(x.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mp=-62135596800,xp=1e6;class Ot{static now(){return Ot.fromMillis(Date.now())}static fromDate(e){return Ot.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*xp);return new Ot(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new j(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new j(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Mp)throw new j(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new j(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/xp}_compareTo(e){return this.seconds===e.seconds?Ve(this.nanoseconds,e.nanoseconds):Ve(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ot._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ol(e,Ot._jsonSchema))return new Ot(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Mp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ot._jsonSchemaVersion="firestore/timestamp/1.0",Ot._jsonSchema={type:dn("string",Ot._jsonSchemaVersion),seconds:dn("number"),nanoseconds:dn("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{static fromTimestamp(e){return new ge(e)}static min(){return new ge(new Ot(0,0))}static max(){return new ge(new Ot(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cl=-1;function Q0(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ge.fromTimestamp(r===1e9?new Ot(t+1,0):new Ot(t,r));return new hs(i,oe.empty(),e)}function Y0(n){return new hs(n.readTime,n.key,cl)}class hs{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new hs(ge.min(),oe.empty(),cl)}static max(){return new hs(ge.max(),oe.empty(),cl)}}function J0(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=oe.comparator(n.documentKey,e.documentKey),t!==0?t:Ve(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X0="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Z0{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Au(n){if(n.code!==x.FAILED_PRECONDITION||n.message!==X0)throw n;ee("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ce(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new F(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof F?t:F.resolve(t)}catch(t){return F.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):F.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):F.reject(t)}static resolve(e){return new F(((t,r)=>{t(e)}))}static reject(e){return new F(((t,r)=>{r(e)}))}static waitFor(e){return new F(((t,r)=>{let i=0,s=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++s,a&&s===i&&t()}),(c=>r(c)))})),a=!0,s===i&&t()}))}static or(e){let t=F.resolve(!1);for(const r of e)t=t.next((i=>i?F.resolve(i):r()));return t}static forEach(e,t){const r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new F(((r,i)=>{const s=e.length,a=new Array(s);let l=0;for(let c=0;c<s;c++){const h=c;t(e[h]).next((p=>{a[h]=p,++l,l===s&&r(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new F(((r,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}}function e1(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ua(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bu{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}bu.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const t1=-1;function Vl(n){return n==null}function Gc(n){return n===0&&1/n==-1/0}function n1(n){return typeof n=="number"&&Number.isInteger(n)&&!Gc(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vv="";function r1(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Lp(e)),e=i1(n.get(t),e);return Lp(e)}function i1(n,e){let t=e;const r=n.length;for(let i=0;i<r;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case Vv:t+="";break;default:t+=s}}return t}function Lp(n){return n+Vv+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fp(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function to(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function s1(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Mv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(e,t){this.comparator=e,this.root=t||Vn.EMPTY}insert(e,t){return new Zt(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Vn.BLACK,null,null))}remove(e){return new Zt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Vn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new hc(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new hc(this.root,e,this.comparator,!1)}getReverseIterator(){return new hc(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new hc(this.root,e,this.comparator,!0)}}class hc{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Vn{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??Vn.RED,this.left=i??Vn.EMPTY,this.right=s??Vn.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new Vn(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Vn.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return Vn.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Vn.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Vn.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ce(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ce(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ce(27949);return e+(this.isRed()?0:1)}}Vn.EMPTY=null,Vn.RED=!0,Vn.BLACK=!1;Vn.EMPTY=new class{constructor(){this.size=0}get key(){throw ce(57766)}get value(){throw ce(16141)}get color(){throw ce(16727)}get left(){throw ce(29726)}get right(){throw ce(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Vn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e){this.comparator=e,this.data=new Zt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Up(this.data.getIterator())}getIteratorFrom(e){return new Up(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof bn)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new bn(this.comparator);return t.data=e,t}}class Up{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pr{constructor(e){this.fields=e,e.sort(Hn.comparator)}static empty(){return new Pr([])}unionWith(e){let t=new bn(Hn.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Pr(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Wo(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xv extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ln{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new xv("Invalid base64 string: "+s):s}})(e);return new Ln(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new Ln(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ve(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ln.EMPTY_BYTE_STRING=new Ln("");const o1=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ds(n){if(wt(!!n,39018),typeof n=="string"){let e=0;const t=o1.exec(n);if(wt(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Yt(n.seconds),nanos:Yt(n.nanos)}}function Yt(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function fs(n){return typeof n=="string"?Ln.fromBase64String(n):Ln.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lv="server_timestamp",Fv="__type__",Uv="__previous_value__",$v="__local_write_time__";function Su(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Fv])===null||t===void 0?void 0:t.stringValue)===Lv}function Ru(n){const e=n.mapValue.fields[Uv];return Su(e)?Ru(e):e}function ul(n){const e=ds(n.mapValue.fields[$v].timestampValue);return new Ot(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a1{constructor(e,t,r,i,s,a,l,c,h,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=h,this.isUsingEmulator=p}}const Kc="(default)";class hl{constructor(e,t){this.projectId=e,this.database=t||Kc}static empty(){return new hl("","")}get isDefaultDatabase(){return this.database===Kc}isEqual(e){return e instanceof hl&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qv="__type__",l1="__max__",dc={mapValue:{}},zv="__vector__",Qc="value";function ps(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Su(n)?4:u1(n)?9007199254740991:c1(n)?10:11:ce(28295,{value:n})}function fi(n,e){if(n===e)return!0;const t=ps(n);if(t!==ps(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ul(n).isEqual(ul(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=ds(i.timestampValue),l=ds(s.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return fs(i.bytesValue).isEqual(fs(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Yt(i.geoPointValue.latitude)===Yt(s.geoPointValue.latitude)&&Yt(i.geoPointValue.longitude)===Yt(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Yt(i.integerValue)===Yt(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=Yt(i.doubleValue),l=Yt(s.doubleValue);return a===l?Gc(a)===Gc(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return Wo(n.arrayValue.values||[],e.arrayValue.values||[],fi);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},l=s.mapValue.fields||{};if(Fp(a)!==Fp(l))return!1;for(const c in a)if(a.hasOwnProperty(c)&&(l[c]===void 0||!fi(a[c],l[c])))return!1;return!0})(n,e);default:return ce(52216,{left:n})}}function dl(n,e){return(n.values||[]).find((t=>fi(t,e)))!==void 0}function Go(n,e){if(n===e)return 0;const t=ps(n),r=ps(e);if(t!==r)return Ve(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ve(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const l=Yt(s.integerValue||s.doubleValue),c=Yt(a.integerValue||a.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1})(n,e);case 3:return $p(n.timestampValue,e.timestampValue);case 4:return $p(ul(n),ul(e));case 5:return Zh(n.stringValue,e.stringValue);case 6:return(function(s,a){const l=fs(s),c=fs(a);return l.compareTo(c)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const l=s.split("/"),c=a.split("/");for(let h=0;h<l.length&&h<c.length;h++){const p=Ve(l[h],c[h]);if(p!==0)return p}return Ve(l.length,c.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const l=Ve(Yt(s.latitude),Yt(a.latitude));return l!==0?l:Ve(Yt(s.longitude),Yt(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return qp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var l,c,h,p;const m=s.fields||{},g=a.fields||{},T=(l=m[Qc])===null||l===void 0?void 0:l.arrayValue,w=(c=g[Qc])===null||c===void 0?void 0:c.arrayValue,D=Ve(((h=T==null?void 0:T.values)===null||h===void 0?void 0:h.length)||0,((p=w==null?void 0:w.values)===null||p===void 0?void 0:p.length)||0);return D!==0?D:qp(T,w)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===dc.mapValue&&a===dc.mapValue)return 0;if(s===dc.mapValue)return 1;if(a===dc.mapValue)return-1;const l=s.fields||{},c=Object.keys(l),h=a.fields||{},p=Object.keys(h);c.sort(),p.sort();for(let m=0;m<c.length&&m<p.length;++m){const g=Zh(c[m],p[m]);if(g!==0)return g;const T=Go(l[c[m]],h[p[m]]);if(T!==0)return T}return Ve(c.length,p.length)})(n.mapValue,e.mapValue);default:throw ce(23264,{le:t})}}function $p(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Ve(n,e);const t=ds(n),r=ds(e),i=Ve(t.seconds,r.seconds);return i!==0?i:Ve(t.nanos,r.nanos)}function qp(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=Go(t[i],r[i]);if(s)return s}return Ve(t.length,r.length)}function Ko(n){return ed(n)}function ed(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=ds(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return fs(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return oe.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(const s of t.values||[])i?i=!1:r+=",",r+=ed(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const a of r)s?s=!1:i+=",",i+=`${a}:${ed(t.fields[a])}`;return i+"}"})(n.mapValue):ce(61005,{value:n})}function Cc(n){switch(ps(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Ru(n);return e?16+Cc(e):16;case 5:return 2*n.stringValue.length;case 6:return fs(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Cc(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return to(r.fields,((s,a)=>{i+=s.length+Cc(a)})),i})(n.mapValue);default:throw ce(13486,{value:n})}}function Yc(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function td(n){return!!n&&"integerValue"in n}function Yd(n){return!!n&&"arrayValue"in n}function zp(n){return!!n&&"nullValue"in n}function Bp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Eh(n){return!!n&&"mapValue"in n}function c1(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[qv])===null||t===void 0?void 0:t.stringValue)===zv}function Xa(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return to(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Xa(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Xa(n.arrayValue.values[t]);return e}return Object.assign({},n)}function u1(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===l1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ur{constructor(e){this.value=e}static empty(){return new ur({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Eh(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Xa(t)}setAll(e){let t=Hn.emptyPath(),r={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){const c=this.getFieldsMap(t);this.applyChanges(c,r,i),r={},i=[],t=l.popLast()}a?r[l.lastSegment()]=Xa(a):i.push(l.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());Eh(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return fi(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Eh(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){to(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new ur(Xa(this.value))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pn{constructor(e,t,r,i,s,a,l){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=l}static newInvalidDocument(e){return new Pn(e,0,ge.min(),ge.min(),ge.min(),ur.empty(),0)}static newFoundDocument(e,t,r,i){return new Pn(e,1,t,ge.min(),r,i,0)}static newNoDocument(e,t){return new Pn(e,2,t,ge.min(),ge.min(),ur.empty(),0)}static newUnknownDocument(e,t){return new Pn(e,3,t,ge.min(),ge.min(),ur.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ge.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ur.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ur.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ge.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Pn&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Pn(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qo{constructor(e,t){this.position=e,this.inclusive=t}}function jp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){const s=e[i],a=n.position[i];if(s.field.isKeyField()?r=oe.comparator(oe.fromName(a.referenceValue),t.key):r=Go(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Wp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!fi(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fl{constructor(e,t="asc"){this.field=e,this.dir=t}}function h1(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bv{}class hn extends Bv{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new f1(e,t,r):t==="array-contains"?new g1(e,r):t==="in"?new _1(e,r):t==="not-in"?new v1(e,r):t==="array-contains-any"?new y1(e,r):new hn(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new p1(e,r):new m1(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Go(t,this.value)):t!==null&&ps(this.value)===ps(t)&&this.matchesComparison(Go(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ce(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class qr extends Bv{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new qr(e,t)}matches(e){return jv(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function jv(n){return n.op==="and"}function Wv(n){return d1(n)&&jv(n)}function d1(n){for(const e of n.filters)if(e instanceof qr)return!1;return!0}function nd(n){if(n instanceof hn)return n.field.canonicalString()+n.op.toString()+Ko(n.value);if(Wv(n))return n.filters.map((e=>nd(e))).join(",");{const e=n.filters.map((t=>nd(t))).join(",");return`${n.op}(${e})`}}function Hv(n,e){return n instanceof hn?(function(r,i){return i instanceof hn&&r.op===i.op&&r.field.isEqual(i.field)&&fi(r.value,i.value)})(n,e):n instanceof qr?(function(r,i){return i instanceof qr&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,l)=>s&&Hv(a,i.filters[l])),!0):!1})(n,e):void ce(19439)}function Gv(n){return n instanceof hn?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ko(t.value)}`})(n):n instanceof qr?(function(t){return t.op.toString()+" {"+t.getFilters().map(Gv).join(" ,")+"}"})(n):"Filter"}class f1 extends hn{constructor(e,t,r){super(e,t,r),this.key=oe.fromName(r.referenceValue)}matches(e){const t=oe.comparator(e.key,this.key);return this.matchesComparison(t)}}class p1 extends hn{constructor(e,t){super(e,"in",t),this.keys=Kv("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class m1 extends hn{constructor(e,t){super(e,"not-in",t),this.keys=Kv("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Kv(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>oe.fromName(r.referenceValue)))}class g1 extends hn{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Yd(t)&&dl(t.arrayValue,this.value)}}class _1 extends hn{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&dl(this.value.arrayValue,t)}}class v1 extends hn{constructor(e,t){super(e,"not-in",t)}matches(e){if(dl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!dl(this.value.arrayValue,t)}}class y1 extends hn{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Yd(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>dl(this.value.arrayValue,r)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w1{constructor(e,t=null,r=[],i=[],s=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=l,this.Pe=null}}function Hp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new w1(n,e,t,r,i,s,a)}function Jd(n){const e=Me(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>nd(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Vl(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Ko(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Ko(r))).join(",")),e.Pe=t}return e.Pe}function Xd(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!h1(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Hv(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Wp(n.startAt,e.startAt)&&Wp(n.endAt,e.endAt)}function rd(n){return oe.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class no{constructor(e,t=null,r=[],i=[],s=null,a="F",l=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=l,this.endAt=c,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function E1(n,e,t,r,i,s,a,l){return new no(n,e,t,r,i,s,a,l)}function Zd(n){return new no(n)}function Gp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function ef(n){return n.collectionGroup!==null}function No(n){const e=Me(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new bn(Hn.comparator);return a.filters.forEach((c=>{c.getFlattenedFilters().forEach((h=>{h.isInequality()&&(l=l.add(h.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new fl(s,r))})),t.has(Hn.keyField().canonicalString())||e.Te.push(new fl(Hn.keyField(),r))}return e.Te}function ai(n){const e=Me(n);return e.Ie||(e.Ie=Qv(e,No(n))),e.Ie}function T1(n){const e=Me(n);return e.de||(e.de=Qv(e,n.explicitOrderBy)),e.de}function Qv(n,e){if(n.limitType==="F")return Hp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new fl(i.field,s)}));const t=n.endAt?new Qo(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Qo(n.startAt.position,n.startAt.inclusive):null;return Hp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function id(n,e){const t=n.filters.concat([e]);return new no(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Jc(n,e,t){return new no(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Cu(n,e){return Xd(ai(n),ai(e))&&n.limitType===e.limitType}function Yv(n){return`${Jd(ai(n))}|lt:${n.limitType}`}function Eo(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Gv(i))).join(", ")}]`),Vl(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Ko(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Ko(i))).join(",")),`Target(${r})`})(ai(n))}; limitType=${n.limitType})`}function Pu(n,e){return e.isFoundDocument()&&(function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):oe.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(const s of No(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,l,c){const h=jp(a,l,c);return a.inclusive?h<=0:h<0})(r.startAt,No(r),i)||r.endAt&&!(function(a,l,c){const h=jp(a,l,c);return a.inclusive?h>=0:h>0})(r.endAt,No(r),i))})(n,e)}function I1(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Jv(n){return(e,t)=>{let r=!1;for(const i of No(n)){const s=A1(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function A1(n,e,t){const r=n.field.isKeyField()?oe.comparator(e.key,t.key):(function(s,a,l){const c=a.data.field(s),h=l.data.field(s);return c!==null&&h!==null?Go(c,h):ce(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ce(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ro{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){to(this.inner,((t,r)=>{for(const[i,s]of r)e(i,s)}))}isEmpty(){return Mv(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const b1=new Zt(oe.comparator);function ms(){return b1}const Xv=new Zt(oe.comparator);function Ba(...n){let e=Xv;for(const t of n)e=e.insert(t.key,t);return e}function S1(n){let e=Xv;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Fs(){return Za()}function Zv(){return Za()}function Za(){return new ro((n=>n.toString()),((n,e)=>n.isEqual(e)))}const R1=new bn(oe.comparator);function tt(...n){let e=R1;for(const t of n)e=e.add(t);return e}const C1=new bn(Ve);function P1(){return C1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tf(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Gc(e)?"-0":e}}function ey(n){return{integerValue:""+n}}function k1(n,e){return n1(e)?ey(e):tf(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ku{constructor(){this._=void 0}}function N1(n,e,t){return n instanceof pl?(function(i,s){const a={fields:{[Fv]:{stringValue:Lv},[$v]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Su(s)&&(s=Ru(s)),s&&(a.fields[Uv]=s),{mapValue:a}})(t,e):n instanceof ml?ty(n,e):n instanceof gl?ny(n,e):(function(i,s){const a=O1(i,s),l=Kp(a)+Kp(i.Ee);return td(a)&&td(i.Ee)?ey(l):tf(i.serializer,l)})(n,e)}function D1(n,e,t){return n instanceof ml?ty(n,e):n instanceof gl?ny(n,e):t}function O1(n,e){return n instanceof Xc?(function(r){return td(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}class pl extends ku{}class ml extends ku{constructor(e){super(),this.elements=e}}function ty(n,e){const t=ry(e);for(const r of n.elements)t.some((i=>fi(i,r)))||t.push(r);return{arrayValue:{values:t}}}class gl extends ku{constructor(e){super(),this.elements=e}}function ny(n,e){let t=ry(e);for(const r of n.elements)t=t.filter((i=>!fi(i,r)));return{arrayValue:{values:t}}}class Xc extends ku{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Kp(n){return Yt(n.integerValue||n.doubleValue)}function ry(n){return Yd(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V1{constructor(e,t){this.field=e,this.transform=t}}function M1(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof ml&&i instanceof ml||r instanceof gl&&i instanceof gl?Wo(r.elements,i.elements,fi):r instanceof Xc&&i instanceof Xc?fi(r.Ee,i.Ee):r instanceof pl&&i instanceof pl})(n.transform,e.transform)}class Cr{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Cr}static exists(e){return new Cr(void 0,e)}static updateTime(e){return new Cr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Pc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Nu{}function iy(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new nf(n.key,Cr.none()):new Ml(n.key,n.data,Cr.none());{const t=n.data,r=ur.empty();let i=new bn(Hn.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new io(n.key,r,new Pr(i.toArray()),Cr.none())}}function x1(n,e,t){n instanceof Ml?(function(i,s,a){const l=i.value.clone(),c=Yp(i.fieldTransforms,s,a.transformResults);l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof io?(function(i,s,a){if(!Pc(i.precondition,s))return void s.convertToUnknownDocument(a.version);const l=Yp(i.fieldTransforms,s,a.transformResults),c=s.data;c.setAll(sy(i)),c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function el(n,e,t,r){return n instanceof Ml?(function(s,a,l,c){if(!Pc(s.precondition,a))return l;const h=s.value.clone(),p=Jp(s.fieldTransforms,c,a);return h.setAll(p),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof io?(function(s,a,l,c){if(!Pc(s.precondition,a))return l;const h=Jp(s.fieldTransforms,c,a),p=a.data;return p.setAll(sy(s)),p.setAll(h),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(s,a,l){return Pc(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function Qp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Wo(r,i,((s,a)=>M1(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Ml extends Nu{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class io extends Nu{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function sy(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Yp(n,e,t){const r=new Map;wt(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const s=n[i],a=s.transform,l=e.data.field(s.field);r.set(s.field,D1(a,l,t[i]))}return r}function Jp(n,e,t){const r=new Map;for(const i of n){const s=i.transform,a=t.data.field(i.field);r.set(i.field,N1(s,a,e))}return r}class nf extends Nu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class oy extends Nu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L1{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&x1(s,e,r[i])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=el(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=el(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Zv();return this.mutations.forEach((i=>{const s=e.get(i.key),a=s.overlayedDocument;let l=this.applyToLocalView(a,s.mutatedFields);l=t.has(i.key)?null:l;const c=iy(a,l);c!==null&&r.set(i.key,c),a.isValidDocument()||a.convertToNoDocument(ge.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),tt())}isEqual(e){return this.batchId===e.batchId&&Wo(this.mutations,e.mutations,((t,r)=>Qp(t,r)))&&Wo(this.baseMutations,e.baseMutations,((t,r)=>Qp(t,r)))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F1{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U1{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $1{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cn,Ye;function q1(n){switch(n){case x.OK:return ce(64938);case x.CANCELLED:case x.UNKNOWN:case x.DEADLINE_EXCEEDED:case x.RESOURCE_EXHAUSTED:case x.INTERNAL:case x.UNAVAILABLE:case x.UNAUTHENTICATED:return!1;case x.INVALID_ARGUMENT:case x.NOT_FOUND:case x.ALREADY_EXISTS:case x.PERMISSION_DENIED:case x.FAILED_PRECONDITION:case x.ABORTED:case x.OUT_OF_RANGE:case x.UNIMPLEMENTED:case x.DATA_LOSS:return!0;default:return ce(15467,{code:n})}}function ay(n){if(n===void 0)return Di("GRPC error has no .code"),x.UNKNOWN;switch(n){case cn.OK:return x.OK;case cn.CANCELLED:return x.CANCELLED;case cn.UNKNOWN:return x.UNKNOWN;case cn.DEADLINE_EXCEEDED:return x.DEADLINE_EXCEEDED;case cn.RESOURCE_EXHAUSTED:return x.RESOURCE_EXHAUSTED;case cn.INTERNAL:return x.INTERNAL;case cn.UNAVAILABLE:return x.UNAVAILABLE;case cn.UNAUTHENTICATED:return x.UNAUTHENTICATED;case cn.INVALID_ARGUMENT:return x.INVALID_ARGUMENT;case cn.NOT_FOUND:return x.NOT_FOUND;case cn.ALREADY_EXISTS:return x.ALREADY_EXISTS;case cn.PERMISSION_DENIED:return x.PERMISSION_DENIED;case cn.FAILED_PRECONDITION:return x.FAILED_PRECONDITION;case cn.ABORTED:return x.ABORTED;case cn.OUT_OF_RANGE:return x.OUT_OF_RANGE;case cn.UNIMPLEMENTED:return x.UNIMPLEMENTED;case cn.DATA_LOSS:return x.DATA_LOSS;default:return ce(39323,{code:n})}}(Ye=cn||(cn={}))[Ye.OK=0]="OK",Ye[Ye.CANCELLED=1]="CANCELLED",Ye[Ye.UNKNOWN=2]="UNKNOWN",Ye[Ye.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ye[Ye.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ye[Ye.NOT_FOUND=5]="NOT_FOUND",Ye[Ye.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ye[Ye.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ye[Ye.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ye[Ye.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ye[Ye.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ye[Ye.ABORTED=10]="ABORTED",Ye[Ye.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ye[Ye.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ye[Ye.INTERNAL=13]="INTERNAL",Ye[Ye.UNAVAILABLE=14]="UNAVAILABLE",Ye[Ye.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z1=new is([4294967295,4294967295],0);function Xp(n){const e=Nv().encode(n),t=new Av;return t.update(e),new Uint8Array(t.digest())}function Zp(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new is([t,r],0),new is([i,s],0)]}class rf{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ja(`Invalid padding: ${t}`);if(r<0)throw new ja(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ja(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ja(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=is.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(is.fromNumber(r)));return i.compare(z1)===1&&(i=new is([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Xp(e),[r,i]=Zp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new rf(s,i,t);return r.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;const t=Xp(e),[r,i]=Zp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class ja extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Du{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const i=new Map;return i.set(e,xl.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Du(ge.min(),i,new Zt(Ve),ms(),tt())}}class xl{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new xl(r,t,tt(),tt(),tt())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kc{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}}class ly{constructor(e,t){this.targetId=e,this.De=t}}class cy{constructor(e,t,r=Ln.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}}class em{constructor(){this.ve=0,this.Ce=tm(),this.Fe=Ln.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=tt(),t=tt(),r=tt();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ce(38017,{changeType:s})}})),new xl(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=tm()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,wt(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class B1{constructor(e){this.We=e,this.Ge=new Map,this.ze=ms(),this.je=fc(),this.Je=fc(),this.He=new Zt(Ve)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:ce(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,r=e.De.count,i=this.st(t);if(i){const s=i.target;if(rd(s))if(r===0){const a=new oe(s.path);this.Xe(t,a,Pn.newNoDocument(a,ge.min()))}else wt(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const l=this._t(e),c=l?this.ut(l,e,a):1;if(c!==0){this.rt(t);const h=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t;let a,l;try{a=fs(r).toUint8Array()}catch(c){if(c instanceof xv)return Zs("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new rf(a,i,s)}catch(c){return Zs(c instanceof ja?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.fe===0?null:l}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let i=0;return r.forEach((s=>{const a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,s,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((s,a)=>{const l=this.st(a);if(l){if(s.current&&rd(l.target)){const c=new oe(l.target.path);this.Tt(c).has(a)||this.It(a,c)||this.Xe(a,c,Pn.newNoDocument(c,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=tt();this.Je.forEach(((s,a)=>{let l=!0;a.forEachWhile((c=>{const h=this.st(c);return!h||h.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));const i=new Du(e,t,this.He,this.ze,r);return this.ze=ms(),this.je=fc(),this.Je=fc(),this.He=new Zt(Ve),i}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new em,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new bn(Ve),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new bn(Ve),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||ee("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new em),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function fc(){return new Zt(oe.comparator)}function tm(){return new Zt(oe.comparator)}const j1={asc:"ASCENDING",desc:"DESCENDING"},W1={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},H1={and:"AND",or:"OR"};class G1{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function sd(n,e){return n.useProto3Json||Vl(e)?e:{value:e}}function Zc(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function uy(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function K1(n,e){return Zc(n,e.toTimestamp())}function Ci(n){return wt(!!n,49232),ge.fromTimestamp((function(t){const r=ds(t);return new Ot(r.seconds,r.nanos)})(n))}function sf(n,e){return od(n,e).canonicalString()}function od(n,e){const t=(function(i){return new ft(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function hy(n){const e=ft.fromString(n);return wt(_y(e),10190,{key:e.toString()}),e}function eu(n,e){return sf(n.databaseId,e.path)}function tl(n,e){const t=hy(e);if(t.get(1)!==n.databaseId.projectId)throw new j(x.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new j(x.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new oe(fy(t))}function dy(n,e){return sf(n.databaseId,e)}function Q1(n){const e=hy(n);return e.length===4?ft.emptyPath():fy(e)}function nm(n){return new ft(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function fy(n){return wt(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function rm(n,e,t){return{name:eu(n,e),fields:t.value.mapValue.fields}}function Y1(n,e){return"found"in e?(function(r,i){wt(!!i.found,43571),i.found.name,i.found.updateTime;const s=tl(r,i.found.name),a=Ci(i.found.updateTime),l=i.found.createTime?Ci(i.found.createTime):ge.min(),c=new ur({mapValue:{fields:i.found.fields}});return Pn.newFoundDocument(s,a,l,c)})(n,e):"missing"in e?(function(r,i){wt(!!i.missing,3894),wt(!!i.readTime,22933);const s=tl(r,i.missing),a=Ci(i.readTime);return Pn.newNoDocument(s,a)})(n,e):ce(7234,{result:e})}function J1(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ce(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,p){return h.useProto3Json?(wt(p===void 0||typeof p=="string",58123),Ln.fromBase64String(p||"")):(wt(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ln.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(h){const p=h.code===void 0?x.UNKNOWN:ay(h.code);return new j(p,h.message||"")})(a);t=new cy(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=tl(n,r.document.name),s=Ci(r.document.updateTime),a=r.document.createTime?Ci(r.document.createTime):ge.min(),l=new ur({mapValue:{fields:r.document.fields}}),c=Pn.newFoundDocument(i,s,a,l),h=r.targetIds||[],p=r.removedTargetIds||[];t=new kc(h,p,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=tl(n,r.document),s=r.readTime?Ci(r.readTime):ge.min(),a=Pn.newNoDocument(i,s),l=r.removedTargetIds||[];t=new kc([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=tl(n,r.document),s=r.removedTargetIds||[];t=new kc([],s,i,null)}else{if(!("filter"in e))return ce(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,a=new $1(i,s),l=r.targetId;t=new ly(l,a)}}return t}function X1(n,e){let t;if(e instanceof Ml)t={update:rm(n,e.key,e.value)};else if(e instanceof nf)t={delete:eu(n,e.key)};else if(e instanceof io)t={update:rm(n,e.key,e.data),updateMask:oS(e.fieldMask)};else{if(!(e instanceof oy))return ce(16599,{Rt:e.type});t={verify:eu(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const l=a.transform;if(l instanceof pl)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof ml)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof gl)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Xc)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw ce(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:K1(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ce(27497)})(n,e.precondition)),t}function Z1(n,e){return{documents:[dy(n,e.path)]}}function py(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=dy(n,i);const s=(function(h){if(h.length!==0)return gy(qr.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(h){if(h.length!==0)return h.map((p=>(function(g){return{field:Ji(g.field),direction:rS(g.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const l=sd(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function eS(n,e,t,r){const{Vt:i,parent:s}=py(n,e),a={},l=[];let c=0;return t.forEach((h=>{const p="aggregate_"+c++;a[p]=h.alias,h.aggregateType==="count"?l.push({alias:p,count:{}}):h.aggregateType==="avg"?l.push({alias:p,avg:{field:Ji(h.fieldPath)}}):h.aggregateType==="sum"&&l.push({alias:p,sum:{field:Ji(h.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:l,structuredQuery:i.structuredQuery},parent:i.parent},ft:a,parent:s}}function tS(n){let e=Q1(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let i=null;if(r>0){wt(r===1,65062);const p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=(function(m){const g=my(m);return g instanceof qr&&Wv(g)?g.getFilters():[g]})(t.where));let a=[];t.orderBy&&(a=(function(m){return m.map((g=>(function(w){return new fl(To(w.field),(function(S){switch(S){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(w.direction))})(g)))})(t.orderBy));let l=null;t.limit&&(l=(function(m){let g;return g=typeof m=="object"?m.value:m,Vl(g)?null:g})(t.limit));let c=null;t.startAt&&(c=(function(m){const g=!!m.before,T=m.values||[];return new Qo(T,g)})(t.startAt));let h=null;return t.endAt&&(h=(function(m){const g=!m.before,T=m.values||[];return new Qo(T,g)})(t.endAt)),E1(e,i,a,s,l,"F",c,h)}function nS(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ce(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function my(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=To(t.unaryFilter.field);return hn.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=To(t.unaryFilter.field);return hn.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=To(t.unaryFilter.field);return hn.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=To(t.unaryFilter.field);return hn.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ce(61313);default:return ce(60726)}})(n):n.fieldFilter!==void 0?(function(t){return hn.create(To(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ce(58110);default:return ce(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return qr.create(t.compositeFilter.filters.map((r=>my(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ce(1026)}})(t.compositeFilter.op))})(n):ce(30097,{filter:n})}function rS(n){return j1[n]}function iS(n){return W1[n]}function sS(n){return H1[n]}function Ji(n){return{fieldPath:n.canonicalString()}}function To(n){return Hn.fromServerFormat(n.fieldPath)}function gy(n){return n instanceof hn?(function(t){if(t.op==="=="){if(Bp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NAN"}};if(zp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Bp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NOT_NAN"}};if(zp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ji(t.field),op:iS(t.op),value:t.value}}})(n):n instanceof qr?(function(t){const r=t.getFilters().map((i=>gy(i)));return r.length===1?r[0]:{compositeFilter:{op:sS(t.op),filters:r}}})(n):ce(54877,{filter:n})}function oS(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function _y(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zi{constructor(e,t,r,i,s=ge.min(),a=ge.min(),l=Ln.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new Zi(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Zi(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Zi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Zi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aS{constructor(e){this.gt=e}}function lS(n){const e=tS({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Jc(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cS{constructor(){this.Dn=new uS}addToCollectionParentIndex(e,t){return this.Dn.add(t),F.resolve()}getCollectionParents(e,t){return F.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return F.resolve()}deleteFieldIndex(e,t){return F.resolve()}deleteAllFieldIndexes(e){return F.resolve()}createTargetIndexes(e,t){return F.resolve()}getDocumentsMatchingTarget(e,t){return F.resolve(null)}getIndexType(e,t){return F.resolve(0)}getFieldIndexes(e,t){return F.resolve([])}getNextCollectionGroupToUpdate(e){return F.resolve(null)}getMinOffset(e,t){return F.resolve(hs.min())}getMinOffsetFromCollectionGroup(e,t){return F.resolve(hs.min())}updateCollectionGroup(e,t,r){return F.resolve()}updateIndexEntries(e,t){return F.resolve()}}class uS{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new bn(ft.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new bn(ft.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const im={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},vy=41943040;class lr{static withCacheSize(e){return new lr(e,lr.DEFAULT_COLLECTION_PERCENTILE,lr.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */lr.DEFAULT_COLLECTION_PERCENTILE=10,lr.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,lr.DEFAULT=new lr(vy,lr.DEFAULT_COLLECTION_PERCENTILE,lr.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),lr.DISABLED=new lr(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yo{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Yo(0)}static ur(){return new Yo(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sm="LruGarbageCollector",yy=1048576;function om([n,e],[t,r]){const i=Ve(n,t);return i===0?Ve(e,r):i}class hS{constructor(e){this.Tr=e,this.buffer=new bn(om),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();om(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class dS{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){ee(sm,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ua(t)?ee(sm,"Ignoring IndexedDB error during garbage collection: ",t):await Au(t)}await this.Rr(3e5)}))}}class fS{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return F.resolve(bu.ue);const r=new hS(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(ee("LruGarbageCollector","Garbage collection skipped; disabled"),F.resolve(im)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(ee("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),im):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,l,c,h;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(ee("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,a=Date.now(),this.nthSequenceNumber(e,i)))).next((m=>(r=m,l=Date.now(),this.removeTargets(e,r,t)))).next((m=>(s=m,c=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(h=Date.now(),wo()<=je.DEBUG&&ee("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${s} targets in `+(c-l)+`ms
	Removed ${m} documents in `+(h-c)+`ms
Total Duration: ${h-p}ms`),F.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m}))))}}function pS(n,e){return new fS(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mS{constructor(){this.changes=new ro((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Pn.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?F.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gS{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _S{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&el(r.mutation,i,Pr.empty(),Ot.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,tt()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=tt()){const i=Fs();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=Ba();return s.forEach(((l,c)=>{a=a.insert(l,c.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=Fs();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,tt())))}populateOverlays(e,t,r){const i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,r,i){let s=ms();const a=Za(),l=(function(){return Za()})();return t.forEach(((c,h)=>{const p=r.get(h.key);i.has(h.key)&&(p===void 0||p.mutation instanceof io)?s=s.insert(h.key,h):p!==void 0?(a.set(h.key,p.mutation.getFieldMask()),el(p.mutation,h,p.mutation.getFieldMask(),Ot.now())):a.set(h.key,Pr.empty())})),this.recalculateAndSaveOverlays(e,s).next((c=>(c.forEach(((h,p)=>a.set(h,p))),t.forEach(((h,p)=>{var m;return l.set(h,new gS(p,(m=a.get(h))!==null&&m!==void 0?m:null))})),l)))}recalculateAndSaveOverlays(e,t){const r=Za();let i=new Zt(((a,l)=>a-l)),s=tt();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const l of a)l.keys().forEach((c=>{const h=t.get(c);if(h===null)return;let p=r.get(c)||Pr.empty();p=l.applyToLocalView(h,p),r.set(c,p);const m=(i.get(l.batchId)||tt()).add(c);i=i.insert(l.batchId,m)}))})).next((()=>{const a=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),h=c.key,p=c.value,m=Zv();p.forEach((g=>{if(!s.has(g)){const T=iy(t.get(g),r.get(g));T!==null&&m.set(g,T),s=s.add(g)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,m))}return F.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return oe.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):ef(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{const a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):F.resolve(Fs());let l=cl,c=s;return a.next((h=>F.forEach(h,((p,m)=>(l<m.largestBatchId&&(l=m.largestBatchId),s.get(p)?F.resolve():this.remoteDocumentCache.getEntry(e,p).next((g=>{c=c.insert(p,g)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,c,h,tt()))).next((p=>({batchId:l,changes:S1(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new oe(t)).next((r=>{let i=Ba();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){const s=t.collectionGroup;let a=Ba();return this.indexManager.getCollectionParents(e,s).next((l=>F.forEach(l,(c=>{const h=(function(m,g){return new no(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((p=>{p.forEach(((m,g)=>{a=a.insert(m,g)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((c,h)=>{const p=h.getKey();a.get(p)===null&&(a=a.insert(p,Pn.newInvalidDocument(p)))}));let l=Ba();return a.forEach(((c,h)=>{const p=s.get(c);p!==void 0&&el(p.mutation,h,Pr.empty(),Ot.now()),Pu(t,h)&&(l=l.insert(c,h))})),l}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vS{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return F.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Ci(i.createTime)}})(t)),F.resolve()}getNamedQuery(e,t){return F.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:lS(i.bundledQuery),readTime:Ci(i.readTime)}})(t)),F.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yS{constructor(){this.overlays=new Zt(oe.comparator),this.kr=new Map}getOverlay(e,t){return F.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Fs();return F.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),F.resolve()}removeOverlaysForBatchId(e,t,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),F.resolve()}getOverlaysForCollection(e,t,r){const i=Fs(),s=t.length+1,a=new oe(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){const c=l.getNext().value,h=c.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&c.largestBatchId>r&&i.set(c.getKey(),c)}return F.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Zt(((h,p)=>h-p));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let p=s.get(h.largestBatchId);p===null&&(p=Fs(),s=s.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}const l=Fs(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((h,p)=>l.set(h,p))),!(l.size()>=i)););return F.resolve(l)}wt(e,t,r){const i=this.overlays.get(r.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new F1(t,r));let s=this.kr.get(t);s===void 0&&(s=tt(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wS{constructor(){this.sessionToken=Ln.EMPTY_BYTE_STRING}getSessionToken(e){return F.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,F.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class of{constructor(){this.qr=new bn(Cn.Qr),this.$r=new bn(Cn.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new Cn(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new Cn(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new oe(new ft([])),r=new Cn(t,e),i=new Cn(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new oe(new ft([])),r=new Cn(t,e),i=new Cn(t,e+1);let s=tt();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){const t=new Cn(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Cn{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return oe.comparator(e.key,t.key)||Ve(e.Hr,t.Hr)}static Ur(e,t){return Ve(e.Hr,t.Hr)||oe.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ES{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new bn(Cn.Qr)}checkEmpty(e){return F.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new L1(s,t,r,i);this.mutationQueue.push(a);for(const l of i)this.Yr=this.Yr.add(new Cn(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return F.resolve(a)}lookupMutationBatch(e,t){return F.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,i=this.Xr(r),s=i<0?0:i;return F.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return F.resolve(this.mutationQueue.length===0?t1:this.er-1)}getAllMutationBatches(e){return F.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Cn(t,0),i=new Cn(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{const l=this.Zr(a.Hr);s.push(l)})),F.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new bn(Ve);return t.forEach((i=>{const s=new Cn(i,0),a=new Cn(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(l=>{r=r.add(l.Hr)}))})),F.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,i=r.length+1;let s=r;oe.isDocumentKey(s)||(s=s.child(""));const a=new Cn(new oe(s),0);let l=new bn(Ve);return this.Yr.forEachWhile((c=>{const h=c.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(l=l.add(c.Hr)),!0)}),a),F.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((r=>{const i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){wt(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return F.forEach(t.mutations,(i=>{const s=new Cn(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new Cn(t,0),i=this.Yr.firstAfterOrEqual(r);return F.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,F.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TS{constructor(e){this.ni=e,this.docs=(function(){return new Zt(oe.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return F.resolve(r?r.document.mutableCopy():Pn.newInvalidDocument(t))}getEntries(e,t){let r=ms();return t.forEach((i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():Pn.newInvalidDocument(i))})),F.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=ms();const a=t.path,l=new oe(a.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:h,value:{document:p}}=c.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||J0(Y0(p),r)<=0||(i.has(p.key)||Pu(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return F.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ce(9500)}ri(e,t){return F.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new IS(this)}getSize(e){return F.resolve(this.size)}}class IS extends mS{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),F.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AS{constructor(e){this.persistence=e,this.ii=new ro((t=>Jd(t)),Xd),this.lastRemoteSnapshotVersion=ge.min(),this.highestTargetId=0,this.si=0,this.oi=new of,this.targetCount=0,this._i=Yo.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),F.resolve()}getLastRemoteSnapshotVersion(e){return F.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return F.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),F.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),F.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Yo(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,F.resolve()}updateTargetData(e,t){return this.hr(t),F.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,F.resolve()}removeTargets(e,t,r){let i=0;const s=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&r.get(l.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),F.waitFor(s).next((()=>i))}getTargetCount(e){return F.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return F.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),F.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),F.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),F.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return F.resolve(r)}containsKey(e,t){return F.resolve(this.oi.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wy{constructor(e,t){this.ai={},this.overlays={},this.ui=new bu(0),this.ci=!1,this.ci=!0,this.li=new wS,this.referenceDelegate=e(this),this.hi=new AS(this),this.indexManager=new cS,this.remoteDocumentCache=(function(i){return new TS(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new aS(t),this.Ti=new vS(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new yS,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new ES(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){ee("MemoryPersistence","Starting transaction:",e);const i=new bS(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return F.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class bS extends Z0{constructor(e){super(),this.currentSequenceNumber=e}}class af{constructor(e){this.persistence=e,this.Ai=new of,this.Ri=null}static Vi(e){return new af(e)}get mi(){if(this.Ri)return this.Ri;throw ce(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),F.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),F.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),F.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return F.forEach(this.mi,(r=>{const i=oe.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,ge.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return F.or([()=>F.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class tu{constructor(e,t){this.persistence=e,this.gi=new ro((r=>r1(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=pS(this,t)}static Vi(e,t){return new tu(e,t)}Ii(){}di(e){return F.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return F.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?F.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(r++,s.removeEntry(a,ge.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),F.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),F.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),F.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),F.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Cc(e.data.value)),t}Sr(e,t,r){return F.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return F.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lf{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=tt(),i=tt();for(const s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new lf(e,t.fromCache,r,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SS{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RS{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return rI()?8:e1(Yn())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){const s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;const a=new SS;return this.ws(e,t,a).next((l=>{if(s.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(wo()<=je.DEBUG&&ee("QueryEngine","SDK will not create cache indexes for query:",Eo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),F.resolve()):(wo()<=je.DEBUG&&ee("QueryEngine","Query:",Eo(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(wo()<=je.DEBUG&&ee("QueryEngine","The SDK decides to create cache indexes for query:",Eo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ai(t))):F.resolve())}ps(e,t){if(Gp(t))return F.resolve(null);let r=ai(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=Jc(t,null,"F"),r=ai(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{const a=tt(...s);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,r).next((c=>{const h=this.bs(t,l);return this.Ds(t,h,a,c.readTime)?this.ps(e,Jc(t,null,"F")):this.vs(e,h,t,c)}))))})))))}ys(e,t,r,i){return Gp(t)||i.isEqual(ge.min())?F.resolve(null):this.gs.getDocuments(e,r).next((s=>{const a=this.bs(t,s);return this.Ds(t,a,r,i)?F.resolve(null):(wo()<=je.DEBUG&&ee("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Eo(t)),this.vs(e,a,t,Q0(i,cl)).next((l=>l)))}))}bs(e,t){let r=new bn(Jv(e));return t.forEach(((i,s)=>{Pu(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return wo()<=je.DEBUG&&ee("QueryEngine","Using full collection scan to execute query:",Eo(t)),this.gs.getDocumentsMatchingQuery(e,t,hs.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cf="LocalStore",CS=3e8;class PS{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Zt(Ve),this.Ms=new ro((s=>Jd(s)),Xd),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new _S(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function kS(n,e,t,r){return new PS(n,e,t,r)}async function Ey(n,e){const t=Me(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{const a=[],l=[];let c=tt();for(const h of i){a.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}for(const h of s){l.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}return t.localDocuments.getDocuments(r,c).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:l})))}))}))}function Ty(n){const e=Me(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function NS(n,e){const t=Me(n),r=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const l=[];e.targetChanges.forEach(((p,m)=>{const g=i.get(m);if(!g)return;l.push(t.hi.removeMatchingKeys(s,p.removedDocuments,m).next((()=>t.hi.addMatchingKeys(s,p.addedDocuments,m))));let T=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?T=T.withResumeToken(Ln.EMPTY_BYTE_STRING,ge.min()).withLastLimboFreeSnapshotVersion(ge.min()):p.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(p.resumeToken,r)),i=i.insert(m,T),(function(D,S,L){return D.resumeToken.approximateByteSize()===0||S.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=CS?!0:L.addedDocuments.size+L.modifiedDocuments.size+L.removedDocuments.size>0})(g,T,p)&&l.push(t.hi.updateTargetData(s,T))}));let c=ms(),h=tt();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))})),l.push(DS(s,a,e.documentUpdates).next((p=>{c=p.Ls,h=p.ks}))),!r.isEqual(ge.min())){const p=t.hi.getLastRemoteSnapshotVersion(s).next((m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));l.push(p)}return F.waitFor(l).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,c,h))).next((()=>c))})).then((s=>(t.Fs=i,s)))}function DS(n,e,t){let r=tt(),i=tt();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=ms();return t.forEach(((l,c)=>{const h=s.get(l);c.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(ge.min())?(e.removeEntry(l,c.readTime),a=a.insert(l,c)):!h.isValidDocument()||c.version.compareTo(h.version)>0||c.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(c),a=a.insert(l,c)):ee(cf,"Ignoring outdated watch update for ",l,". Current version:",h.version," Watch version:",c.version)})),{Ls:a,ks:i}}))}function OS(n,e){const t=Me(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,F.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new Zi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{const i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function ad(n,e,t){const r=Me(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!ua(a))throw a;ee(cf,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function am(n,e,t){const r=Me(n);let i=ge.min(),s=tt();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(c,h,p){const m=Me(c),g=m.Ms.get(p);return g!==void 0?F.resolve(m.Fs.get(g)):m.hi.getTargetData(h,p)})(r,a,ai(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next((c=>{s=c}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:ge.min(),t?s:tt()))).next((l=>(VS(r,I1(e),l),{documents:l,qs:s})))))}function VS(n,e,t){let r=n.xs.get(e)||ge.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}class lm{constructor(){this.activeTargetIds=P1()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class MS{constructor(){this.Fo=new lm,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new lm,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xS{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cm="ConnectivityMonitor";class um{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){ee(cm,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){ee(cm,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pc=null;function ld(){return pc===null?pc=(function(){return 268435456+Math.round(2147483648*Math.random())})():pc++,"0x"+pc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Th="RestConnection",LS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class FS{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Kc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){const a=ld(),l=this.Go(e,t.toUriEncodedString());ee(Th,`Sending RPC '${e}' ${a}:`,l,r);const c={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(c,i,s);const{host:h}=new URL(l),p=sa(h);return this.jo(e,l,c,r,p).then((m=>(ee(Th,`Received RPC '${e}' ${a}: `,m),m)),(m=>{throw Zs(Th,`RPC '${e}' ${a} failed with error: `,m,"url: ",l,"request:",r),m}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ca})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){const r=LS[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class US{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jn="WebChannelConnection";class $S extends FS{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){const a=ld();return new Promise(((l,c)=>{const h=new bv;h.setWithCredentials(!0),h.listenOnce(Sv.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Rc.NO_ERROR:const m=h.getResponseJson();ee(jn,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(m)),l(m);break;case Rc.TIMEOUT:ee(jn,`RPC '${e}' ${a} timed out`),c(new j(x.DEADLINE_EXCEEDED,"Request time out"));break;case Rc.HTTP_ERROR:const g=h.getStatus();if(ee(jn,`RPC '${e}' ${a} failed with status:`,g,"response text:",h.getResponseText()),g>0){let T=h.getResponseJson();Array.isArray(T)&&(T=T[0]);const w=T==null?void 0:T.error;if(w&&w.status&&w.message){const D=(function(L){const $=L.toLowerCase().replace(/_/g,"-");return Object.values(x).indexOf($)>=0?$:x.UNKNOWN})(w.status);c(new j(D,w.message))}else c(new j(x.UNKNOWN,"Server responded with status "+h.getStatus()))}else c(new j(x.UNAVAILABLE,"Connection failed."));break;default:ce(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{ee(jn,`RPC '${e}' ${a} completed.`)}}));const p=JSON.stringify(i);ee(jn,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",p,r,15)}))}P_(e,t,r){const i=ld(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Pv(),l=Cv(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(c.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(c.useFetchStreams=!0),this.zo(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;const p=s.join("");ee(jn,`Creating RPC '${e}' stream ${i}: ${p}`,c);const m=a.createWebChannel(p,c);this.T_(m);let g=!1,T=!1;const w=new US({Ho:S=>{T?ee(jn,`Not sending because RPC '${e}' stream ${i} is closed:`,S):(g||(ee(jn,`Opening RPC '${e}' stream ${i} transport.`),m.open(),g=!0),ee(jn,`RPC '${e}' stream ${i} sending:`,S),m.send(S))},Yo:()=>m.close()}),D=(S,L,$)=>{S.listen(L,(B=>{try{$(B)}catch(re){setTimeout((()=>{throw re}),0)}}))};return D(m,za.EventType.OPEN,(()=>{T||(ee(jn,`RPC '${e}' stream ${i} transport opened.`),w.s_())})),D(m,za.EventType.CLOSE,(()=>{T||(T=!0,ee(jn,`RPC '${e}' stream ${i} transport closed`),w.__(),this.I_(m))})),D(m,za.EventType.ERROR,(S=>{T||(T=!0,Zs(jn,`RPC '${e}' stream ${i} transport errored. Name:`,S.name,"Message:",S.message),w.__(new j(x.UNAVAILABLE,"The operation could not be completed")))})),D(m,za.EventType.MESSAGE,(S=>{var L;if(!T){const $=S.data[0];wt(!!$,16349);const B=$,re=(B==null?void 0:B.error)||((L=B[0])===null||L===void 0?void 0:L.error);if(re){ee(jn,`RPC '${e}' stream ${i} received error:`,re);const ve=re.status;let Y=(function(E){const R=cn[E];if(R!==void 0)return ay(R)})(ve),b=re.message;Y===void 0&&(Y=x.INTERNAL,b="Unknown error status: "+ve+" with message "+re.message),T=!0,w.__(new j(Y,b)),m.close()}else ee(jn,`RPC '${e}' stream ${i} received:`,$),w.a_($)}})),D(l,Rv.STAT_EVENT,(S=>{S.stat===Xh.PROXY?ee(jn,`RPC '${e}' stream ${i} detected buffering proxy`):S.stat===Xh.NOPROXY&&ee(jn,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{w.o_()}),0),w}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Ih(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ou(n){return new G1(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uf{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&ee("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hm="PersistentStream";class qS{constructor(e,t,r,i,s,a,l,c){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new uf(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===x.RESOURCE_EXHAUSTED?(Di(t.toString()),Di("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===x.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{const i=new j(x.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return ee(hm,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(ee(hm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class zS extends qS{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=J1(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ge.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?ge.min():a.readTime?Ci(a.readTime):ge.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=nm(this.serializer),t.addTarget=(function(s,a){let l;const c=a.target;if(l=rd(c)?{documents:Z1(s,c)}:{query:py(s,c).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=uy(s,a.resumeToken);const h=sd(s,a.expectedCount);h!==null&&(l.expectedCount=h)}else if(a.snapshotVersion.compareTo(ge.min())>0){l.readTime=Zc(s,a.snapshotVersion.toTimestamp());const h=sd(s,a.expectedCount);h!==null&&(l.expectedCount=h)}return l})(this.serializer,e);const r=nS(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=nm(this.serializer),t.removeTarget=e,this.k_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BS{}class jS extends BS{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new j(x.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,od(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new j(x.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,od(t,r),i,a,l,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new j(x.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class WS{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Di(t),this._a=!1):ee("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jo="RemoteStore";class HS{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Fl(this)&&(ee(Jo,"Restarting streams for network reachability change."),await(async function(c){const h=Me(c);h.Ia.add(4),await Ll(h),h.Aa.set("Unknown"),h.Ia.delete(4),await Vu(h)})(this))}))})),this.Aa=new WS(r,i)}}async function Vu(n){if(Fl(n))for(const e of n.da)await e(!0)}async function Ll(n){for(const e of n.da)await e(!1)}function Iy(n,e){const t=Me(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),pf(t)?ff(t):ha(t).x_()&&df(t,e))}function hf(n,e){const t=Me(n),r=ha(t);t.Ta.delete(e),r.x_()&&Ay(t,e),t.Ta.size===0&&(r.x_()?r.B_():Fl(t)&&t.Aa.set("Unknown"))}function df(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ge.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ha(n).H_(e)}function Ay(n,e){n.Ra.$e(e),ha(n).Y_(e)}function ff(n){n.Ra=new B1({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),ha(n).start(),n.Aa.aa()}function pf(n){return Fl(n)&&!ha(n).M_()&&n.Ta.size>0}function Fl(n){return Me(n).Ia.size===0}function by(n){n.Ra=void 0}async function GS(n){n.Aa.set("Online")}async function KS(n){n.Ta.forEach(((e,t)=>{df(n,e)}))}async function QS(n,e){by(n),pf(n)?(n.Aa.la(e),ff(n)):n.Aa.set("Unknown")}async function YS(n,e,t){if(n.Aa.set("Online"),e instanceof cy&&e.state===2&&e.cause)try{await(async function(i,s){const a=s.cause;for(const l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(r){ee(Jo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await dm(n,r)}else if(e instanceof kc?n.Ra.Ye(e):e instanceof ly?n.Ra.it(e):n.Ra.et(e),!t.isEqual(ge.min()))try{const r=await Ty(n.localStore);t.compareTo(r)>=0&&await(function(s,a){const l=s.Ra.Pt(a);return l.targetChanges.forEach(((c,h)=>{if(c.resumeToken.approximateByteSize()>0){const p=s.Ta.get(h);p&&s.Ta.set(h,p.withResumeToken(c.resumeToken,a))}})),l.targetMismatches.forEach(((c,h)=>{const p=s.Ta.get(c);if(!p)return;s.Ta.set(c,p.withResumeToken(Ln.EMPTY_BYTE_STRING,p.snapshotVersion)),Ay(s,c);const m=new Zi(p.target,c,h,p.sequenceNumber);df(s,m)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(r){ee(Jo,"Failed to raise snapshot:",r),await dm(n,r)}}async function dm(n,e,t){if(!ua(e))throw e;n.Ia.add(1),await Ll(n),n.Aa.set("Offline"),t||(t=()=>Ty(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{ee(Jo,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Vu(n)}))}async function fm(n,e){const t=Me(n);t.asyncQueue.verifyOperationInProgress(),ee(Jo,"RemoteStore received new credentials");const r=Fl(t);t.Ia.add(3),await Ll(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Vu(t)}async function JS(n,e){const t=Me(n);e?(t.Ia.delete(2),await Vu(t)):e||(t.Ia.add(2),await Ll(t),t.Aa.set("Unknown"))}function ha(n){return n.Va||(n.Va=(function(t,r,i){const s=Me(t);return s.ia(),new zS(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:GS.bind(null,n),e_:KS.bind(null,n),n_:QS.bind(null,n),J_:YS.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),pf(n)?ff(n):n.Aa.set("Unknown")):(await n.Va.stop(),by(n))}))),n.Va}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mf{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new oi,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){const a=Date.now()+r,l=new mf(e,t,a,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new j(x.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Sy(n,e){if(Di("AsyncQueue",`${e}: ${n}`),ua(n))return new j(x.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Do{static emptySet(e){return new Do(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||oe.comparator(t.key,r.key):(t,r)=>oe.comparator(t.key,r.key),this.keyedMap=Ba(),this.sortedSet=new Zt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Do)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Do;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pm{constructor(){this.fa=new Zt(oe.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):ce(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class Xo{constructor(e,t,r,i,s,a,l,c,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){const a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new Xo(e,t,Do.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Cu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XS{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class ZS{constructor(){this.queries=mm(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const i=Me(t),s=i.queries;i.queries=mm(),s.forEach(((a,l)=>{for(const c of l.wa)c.onError(r)}))})(this,new j(x.ABORTED,"Firestore shutting down"))}}function mm(){return new ro((n=>Yv(n)),Cu)}async function Ry(n,e){const t=Me(n);let r=3;const i=e.query;let s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new XS,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const l=Sy(a,`Initialization of query '${Eo(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&gf(t)}async function Cy(n,e){const t=Me(n),r=e.query;let i=3;const s=t.queries.get(r);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function eR(n,e){const t=Me(n);let r=!1;for(const i of e){const s=i.query,a=t.queries.get(s);if(a){for(const l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&gf(t)}function tR(n,e,t){const r=Me(n),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(t);r.queries.delete(e)}function gf(n){n.Da.forEach((e=>{e.next()}))}var cd,gm;(gm=cd||(cd={})).Fa="default",gm.Cache="cache";class Py{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new Xo(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Xo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==cd.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ky{constructor(e){this.key=e}}class Ny{constructor(e){this.key=e}}class nR{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=tt(),this.mutatedKeys=tt(),this.Xa=Jv(e),this.eu=new Do(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new pm,i=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,m)=>{const g=i.get(p),T=Pu(this.query,m)?m:null,w=!!g&&this.mutatedKeys.has(g.key),D=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let S=!1;g&&T?g.data.isEqual(T.data)?w!==D&&(r.track({type:3,doc:T}),S=!0):this.iu(g,T)||(r.track({type:2,doc:T}),S=!0,(c&&this.Xa(T,c)>0||h&&this.Xa(T,h)<0)&&(l=!0)):!g&&T?(r.track({type:0,doc:T}),S=!0):g&&!T&&(r.track({type:1,doc:g}),S=!0,(c||h)&&(l=!0)),S&&(T?(a=a.add(T),s=D?s.add(p):s.delete(p)):(a=a.delete(p),s=s.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{eu:a,ru:r,Ds:l,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((p,m)=>(function(T,w){const D=S=>{switch(S){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ce(20277,{At:S})}};return D(T)-D(w)})(p.type,m.type)||this.Xa(p.doc,m.doc))),this.su(r),i=i!=null&&i;const l=t&&!i?this.ou():[],c=this.Za.size===0&&this.current&&!i?1:0,h=c!==this.Ya;return this.Ya=c,a.length!==0||h?{snapshot:new Xo(this.query,e.eu,s,a,e.mutatedKeys,c===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new pm,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=tt(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new Ny(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new ky(r))})),t}uu(e){this.Ha=e.qs,this.Za=tt();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Xo.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const _f="SyncEngine";class rR{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class iR{constructor(e){this.key=e,this.lu=!1}}class sR{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new ro((l=>Yv(l)),Cu),this.Tu=new Map,this.Iu=new Set,this.du=new Zt(oe.comparator),this.Eu=new Map,this.Au=new of,this.Ru={},this.Vu=new Map,this.mu=Yo.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function oR(n,e,t=!0){const r=xy(n);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Dy(r,e,t,!0),i}async function aR(n,e){const t=xy(n);await Dy(t,e,!0,!1)}async function Dy(n,e,t,r){const i=await OS(n.localStore,ai(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let l;return r&&(l=await lR(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Iy(n.remoteStore,i),l}async function lR(n,e,t,r,i){n.gu=(m,g,T)=>(async function(D,S,L,$){let B=S.view.nu(L);B.Ds&&(B=await am(D.localStore,S.query,!1).then((({documents:b})=>S.view.nu(b,B))));const re=$&&$.targetChanges.get(S.targetId),ve=$&&$.targetMismatches.get(S.targetId)!=null,Y=S.view.applyChanges(B,D.isPrimaryClient,re,ve);return vm(D,S.targetId,Y._u),Y.snapshot})(n,m,g,T);const s=await am(n.localStore,e,!0),a=new nR(e,s.qs),l=a.nu(s.documents),c=xl.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(l,n.isPrimaryClient,c);vm(n,t,h._u);const p=new rR(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function cR(n,e,t){const r=Me(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!Cu(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await ad(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&hf(r.remoteStore,i.targetId),ud(r,i.targetId)})).catch(Au)):(ud(r,i.targetId),await ad(r.localStore,i.targetId,!0))}async function uR(n,e){const t=Me(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),hf(t.remoteStore,r.targetId))}async function Oy(n,e){const t=Me(n);try{const r=await NS(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const a=t.Eu.get(s);a&&(wt(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?wt(a.lu,14607):i.removedDocuments.size>0&&(wt(a.lu,42227),a.lu=!1))})),await My(t,r,e)}catch(r){await Au(r)}}function _m(n,e,t){const r=Me(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const i=[];r.Pu.forEach(((s,a)=>{const l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){const c=Me(a);c.onlineState=l;let h=!1;c.queries.forEach(((p,m)=>{for(const g of m.wa)g.va(l)&&(h=!0)})),h&&gf(c)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function hR(n,e,t){const r=Me(n);r.sharedClientState.updateQueryState(e,"rejected",t);const i=r.Eu.get(e),s=i&&i.key;if(s){let a=new Zt(oe.comparator);a=a.insert(s,Pn.newNoDocument(s,ge.min()));const l=tt().add(s),c=new Du(ge.min(),new Map,new Zt(Ve),a,l);await Oy(r,c),r.du=r.du.remove(s),r.Eu.delete(e),vf(r)}else await ad(r.localStore,e,!1).then((()=>ud(r,e,t))).catch(Au)}function ud(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||Vy(n,r)}))}function Vy(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(hf(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),vf(n))}function vm(n,e,t){for(const r of t)r instanceof ky?(n.Au.addReference(r.key,e),dR(n,r)):r instanceof Ny?(ee(_f,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Vy(n,r.key)):ce(19791,{yu:r})}function dR(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(ee(_f,"New document in limbo: "+t),n.Iu.add(r),vf(n))}function vf(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new oe(ft.fromString(e)),r=n.mu.next();n.Eu.set(r,new iR(t)),n.du=n.du.insert(t,r),Iy(n.remoteStore,new Zi(ai(Zd(t.path)),r,"TargetPurposeLimboResolution",bu.ue))}}async function My(n,e,t){const r=Me(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((l,c)=>{a.push(r.gu(c,e,t).then((h=>{var p;if((h||t)&&r.isPrimaryClient){const m=h?!h.fromCache:(p=t==null?void 0:t.targetChanges.get(c.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(c.targetId,m?"current":"not-current")}if(h){i.push(h);const m=lf.Es(c.targetId,h);s.push(m)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(c,h){const p=Me(c);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>F.forEach(h,(g=>F.forEach(g.Is,(T=>p.persistence.referenceDelegate.addReference(m,g.targetId,T))).next((()=>F.forEach(g.ds,(T=>p.persistence.referenceDelegate.removeReference(m,g.targetId,T)))))))))}catch(m){if(!ua(m))throw m;ee(cf,"Failed to update sequence numbers: "+m)}for(const m of h){const g=m.targetId;if(!m.fromCache){const T=p.Fs.get(g),w=T.snapshotVersion,D=T.withLastLimboFreeSnapshotVersion(w);p.Fs=p.Fs.insert(g,D)}}})(r.localStore,s))}async function fR(n,e){const t=Me(n);if(!t.currentUser.isEqual(e)){ee(_f,"User change. New user:",e.toKey());const r=await Ey(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((l=>{l.forEach((c=>{c.reject(new j(x.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await My(t,r.Bs)}}function pR(n,e){const t=Me(n),r=t.Eu.get(e);if(r&&r.lu)return tt().add(r.key);{let i=tt();const s=t.Tu.get(e);if(!s)return i;for(const a of s){const l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function xy(n){const e=Me(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Oy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=pR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=hR.bind(null,e),e.hu.J_=eR.bind(null,e.eventManager),e.hu.pu=tR.bind(null,e.eventManager),e}class nu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ou(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return kS(this.persistence,new RS,e.initialUser,this.serializer)}Du(e){return new wy(af.Vi,this.serializer)}bu(e){return new MS}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}nu.provider={build:()=>new nu};class mR extends nu{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){wt(this.persistence.referenceDelegate instanceof tu,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new dS(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?lr.withCacheSize(this.cacheSizeBytes):lr.DEFAULT;return new wy((r=>tu.Vi(r,t)),this.serializer)}}class hd{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>_m(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=fR.bind(null,this.syncEngine),await JS(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new ZS})()}createDatastore(e){const t=Ou(e.databaseInfo.databaseId),r=(function(s){return new $S(s)})(e.databaseInfo);return(function(s,a,l,c){return new jS(s,a,l,c)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,l){return new HS(r,i,s,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>_m(this.syncEngine,t,0)),(function(){return um.C()?new um:new xS})())}createSyncEngine(e,t){return(function(i,s,a,l,c,h,p){const m=new sR(i,s,a,l,c,h);return p&&(m.fu=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const s=Me(i);ee(Jo,"RemoteStore shutting down."),s.Ia.add(5),await Ll(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}hd.provider={build:()=>new hd};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ly{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Di("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gR{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new j(x.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(i,s){const a=Me(i),l={documents:s.map((m=>eu(a.serializer,m)))},c=await a.Jo("BatchGetDocuments",a.serializer.databaseId,ft.emptyPath(),l,s.length),h=new Map;c.forEach((m=>{const g=Y1(a.serializer,m);h.set(g.key.toString(),g)}));const p=[];return s.forEach((m=>{const g=h.get(m.toString());wt(!!g,55234,{key:m}),p.push(g)})),p})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new nf(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const i=oe.fromPath(r);this.mutations.push(new oy(i,this.precondition(i)))})),await(async function(r,i){const s=Me(r),a={writes:i.map((l=>X1(s.serializer,l)))};await s.Wo("Commit",s.serializer.databaseId,ft.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ce(50498,{Wu:e.constructor.name});t=ge.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new j(x.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ge.min())?Cr.exists(!1):Cr.updateTime(t):Cr.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ge.min()))throw new j(x.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Cr.updateTime(t)}return Cr.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _R{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new uf(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new gR(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Hu(i)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!Vl(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!q1(t)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gs="FirestoreClient";class vR{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=ar.UNAUTHENTICATED,this.clientId=Qd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{ee(gs,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(ee(gs,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new oi;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=Sy(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function Ah(n,e){n.asyncQueue.verifyOperationInProgress(),ee(gs,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Ey(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{Zs("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{ee("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{Zs("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function ym(n,e){n.asyncQueue.verifyOperationInProgress();const t=await yR(n);ee(gs,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>fm(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>fm(e.remoteStore,i))),n._onlineComponents=e}async function yR(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){ee(gs,"Using user provided OfflineComponentProvider");try{await Ah(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===x.FAILED_PRECONDITION||i.code===x.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Zs("Error using user provided cache. Falling back to memory cache: "+t),await Ah(n,new nu)}}else ee(gs,"Using default OfflineComponentProvider"),await Ah(n,new mR(void 0));return n._offlineComponents}async function Fy(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(ee(gs,"Using user provided OnlineComponentProvider"),await ym(n,n._uninitializedComponentsProvider._online)):(ee(gs,"Using default OnlineComponentProvider"),await ym(n,new hd))),n._onlineComponents}function Uy(n){return Fy(n).then((e=>e.datastore))}async function $y(n){const e=await Fy(n),t=e.eventManager;return t.onListen=oR.bind(null,e.syncEngine),t.onUnlisten=cR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=aR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=uR.bind(null,e.syncEngine),t}function wR(n,e,t={}){const r=new oi;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new Ly({next:g=>{p.Ou(),a.enqueueAndForget((()=>Cy(s,m)));const T=g.docs.has(l);!T&&g.fromCache?h.reject(new j(x.UNAVAILABLE,"Failed to get document because the client is offline.")):T&&g.fromCache&&c&&c.source==="server"?h.reject(new j(x.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(g)},error:g=>h.reject(g)}),m=new Py(Zd(l.path),p,{includeMetadataChanges:!0,ka:!0});return Ry(s,m)})(await $y(n),n.asyncQueue,e,t,r))),r.promise}function ER(n,e,t={}){const r=new oi;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new Ly({next:g=>{p.Ou(),a.enqueueAndForget((()=>Cy(s,m))),g.fromCache&&c.source==="server"?h.reject(new j(x.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(g)},error:g=>h.reject(g)}),m=new Py(l,p,{includeMetadataChanges:!0,ka:!0});return Ry(s,m)})(await $y(n),n.asyncQueue,e,t,r))),r.promise}function TR(n,e,t){const r=new oi;return n.asyncQueue.enqueueAndForget((async()=>{try{const i=await Uy(n);r.resolve((async function(a,l,c){var h;const p=Me(a),{request:m,ft:g,parent:T}=eS(p.serializer,T1(l),c);p.connection.Qo||delete m.parent;const w=(await p.Jo("RunAggregationQuery",p.serializer.databaseId,T,m,1)).filter((S=>!!S.result));wt(w.length===1,64727);const D=(h=w[0].result)===null||h===void 0?void 0:h.aggregateFields;return Object.keys(D).reduce(((S,L)=>(S[g[L]]=D[L],S)),{})})(i,e,t))}catch(i){r.reject(i)}})),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qy(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IR="firestore.googleapis.com",Em=!0;class Tm{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new j(x.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=IR,this.ssl=Em}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Em;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=vy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<yy)throw new j(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}G0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=qy((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new j(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new j(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new j(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class yf{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Tm({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new j(x.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new j(x.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Tm(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new U0;switch(r.type){case"firstParty":return new z0(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new j(x.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=wm.get(t);r&&(ee("ComponentProvider","Removing Datastore"),wm.delete(t),r.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xi{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new xi(this.firestore,e,this._query)}}class fn{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ss(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new fn(this.firestore,e,this._key)}toJSON(){return{type:fn._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ol(t,fn._jsonSchema))return new fn(e,r||null,new oe(ft.fromString(t.referencePath)))}}fn._jsonSchemaVersion="firestore/documentReference/1.0",fn._jsonSchema={type:dn("string",fn._jsonSchemaVersion),referencePath:dn("string")};class ss extends xi{constructor(e,t,r){super(e,t,Zd(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new fn(this.firestore,null,new oe(e))}withConverter(e){return new ss(this.firestore,e,this._path)}}function eo(n,e,...t){if(n=Xt(n),Dv("collection","path",e),n instanceof yf){const r=ft.fromString(e,...t);return Vp(r),new ss(n,null,r)}{if(!(n instanceof fn||n instanceof ss))throw new j(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ft.fromString(e,...t));return Vp(r),new ss(n.firestore,null,r)}}function yt(n,e,...t){if(n=Xt(n),arguments.length===1&&(e=Qd.newId()),Dv("doc","path",e),n instanceof yf){const r=ft.fromString(e,...t);return Op(r),new fn(n,null,new oe(r))}{if(!(n instanceof fn||n instanceof ss))throw new j(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ft.fromString(e,...t));return Op(r),new fn(n.firestore,n instanceof ss?n.converter:null,new oe(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Im="AsyncQueue";class Am{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new uf(this,"async_queue_retry"),this.oc=()=>{const r=Ih();r&&ee(Im,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=Ih();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Ih();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new oi;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!ua(e))throw e;ee(Im,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Di("INTERNAL UNHANDLED ERROR: ",bm(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=mf.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&ce(47125,{hc:bm(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function bm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Ul extends yf{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Am,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Am(e),this._firestoreClient=void 0,await e}}}function AR(n,e,t){t||(t=Kc);const r=Ld(n,"firestore");if(r.isInitialized(t)){const i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(Qs(s,e))return i;throw new j(x.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new j(x.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<yy)throw new j(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&sa(e.host)&&O_(e.host),r.initialize({options:e,instanceIdentifier:t})}function Mu(n){if(n._terminated)throw new j(x.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||bR(n),n._firestoreClient}function bR(n){var e,t,r;const i=n._freezeSettings(),s=(function(l,c,h,p){return new a1(l,c,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,qy(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new vR(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(l){const c=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(c),_online:c}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SR{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class RR{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr{constructor(e){this._byteString=e}static fromBase64String(e){try{return new yr(Ln.fromBase64String(e))}catch(t){throw new j(x.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new yr(Ln.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:yr._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ol(e,yr._jsonSchema))return yr.fromBase64String(e.bytes)}}yr._jsonSchemaVersion="firestore/bytes/1.0",yr._jsonSchema={type:dn("string",yr._jsonSchemaVersion),bytes:dn("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xu{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new j(x.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Hn(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lu{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class li{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new j(x.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new j(x.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ve(this._lat,e._lat)||Ve(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:li._jsonSchemaVersion}}static fromJSON(e){if(Ol(e,li._jsonSchema))return new li(e.latitude,e.longitude)}}li._jsonSchemaVersion="firestore/geoPoint/1.0",li._jsonSchema={type:dn("string",li._jsonSchemaVersion),latitude:dn("number"),longitude:dn("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ci{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:ci._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ol(e,ci._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new ci(e.vectorValues);throw new j(x.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ci._jsonSchemaVersion="firestore/vectorValue/1.0",ci._jsonSchema={type:dn("string",ci._jsonSchemaVersion),vectorValues:dn("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CR=/^__.*__$/;class PR{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new io(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ml(e,this.data,t,this.fieldTransforms)}}class zy{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new io(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function By(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ce(40011,{Ec:n})}}class wf{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new wf(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return ru(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(By(this.Ec)&&CR.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class kR{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Ou(e)}Dc(e,t,r,i=!1){return new wf({Ec:e,methodName:t,bc:r,path:Hn.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Ef(n){const e=n._freezeSettings(),t=Ou(n._databaseId);return new kR(n._databaseId,!!e.ignoreUndefinedProperties,t)}function NR(n,e,t,r,i,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);If("Data must be an object, but it was:",a,r);const l=Wy(r,a);let c,h;if(s.merge)c=new Pr(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){const p=[];for(const m of s.mergeFields){const g=dd(e,m,t);if(!a.contains(g))throw new j(x.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Gy(p,g)||p.push(g)}c=new Pr(p),h=a.fieldTransforms.filter((m=>c.covers(m.field)))}else c=null,h=a.fieldTransforms;return new PR(new ur(l),c,h)}class Fu extends Lu{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Fu}}class Tf extends Lu{_toFieldTransform(e){return new V1(e.path,new pl)}isEqual(e){return e instanceof Tf}}function DR(n,e,t,r){const i=n.Dc(1,e,t);If("Data must be an object, but it was:",i,r);const s=[],a=ur.empty();to(r,((c,h)=>{const p=Af(e,c,t);h=Xt(h);const m=i.gc(p);if(h instanceof Fu)s.push(p);else{const g=$l(h,m);g!=null&&(s.push(p),a.set(p,g))}}));const l=new Pr(s);return new zy(a,l,i.fieldTransforms)}function OR(n,e,t,r,i,s){const a=n.Dc(1,e,t),l=[dd(e,r,t)],c=[i];if(s.length%2!=0)throw new j(x.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<s.length;g+=2)l.push(dd(e,s[g])),c.push(s[g+1]);const h=[],p=ur.empty();for(let g=l.length-1;g>=0;--g)if(!Gy(h,l[g])){const T=l[g];let w=c[g];w=Xt(w);const D=a.gc(T);if(w instanceof Fu)h.push(T);else{const S=$l(w,D);S!=null&&(h.push(T),p.set(T,S))}}const m=new Pr(h);return new zy(p,m,a.fieldTransforms)}function jy(n,e,t,r=!1){return $l(t,n.Dc(r?4:3,e))}function $l(n,e){if(Hy(n=Xt(n)))return If("Unsupported field value:",e,n),Wy(n,e);if(n instanceof Lu)return(function(r,i){if(!By(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const l of r){let c=$l(l,i.yc(a));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Xt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return k1(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=Ot.fromDate(r);return{timestampValue:Zc(i.serializer,s)}}if(r instanceof Ot){const s=new Ot(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Zc(i.serializer,s)}}if(r instanceof li)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof yr)return{bytesValue:uy(i.serializer,r._byteString)};if(r instanceof fn){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:sf(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof ci)return(function(a,l){return{mapValue:{fields:{[qv]:{stringValue:zv},[Qc]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw l.wc("VectorValues must only contain numeric values.");return tf(l.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Iu(r)}`)})(n,e)}function Wy(n,e){const t={};return Mv(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):to(n,((r,i)=>{const s=$l(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Hy(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ot||n instanceof li||n instanceof yr||n instanceof fn||n instanceof Lu||n instanceof ci)}function If(n,e,t){if(!Hy(t)||!Ov(t)){const r=Iu(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function dd(n,e,t){if((e=Xt(e))instanceof xu)return e._internalPath;if(typeof e=="string")return Af(n,e);throw ru("Field path arguments must be of type string or ",n,!1,void 0,t)}const VR=new RegExp("[~\\*/\\[\\]]");function Af(n,e,t){if(e.search(VR)>=0)throw ru(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new xu(...e.split("."))._internalPath}catch{throw ru(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function ru(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(s||a)&&(c+=" (found",s&&(c+=` in field ${r}`),a&&(c+=` in document ${i}`),c+=")"),new j(x.INVALID_ARGUMENT,l+n+c)}function Gy(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _l{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new fn(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new MR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Uu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class MR extends _l{data(){return super.data()}}function Uu(n,e){return typeof e=="string"?Af(n,e):e instanceof xu?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xR(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new j(x.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class bf{}class $u extends bf{}function Zo(n,e,...t){let r=[];e instanceof bf&&r.push(e),r=r.concat(t),(function(s){const a=s.filter((c=>c instanceof Sf)).length,l=s.filter((c=>c instanceof qu)).length;if(a>1||a>0&&l>0)throw new j(x.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const i of r)n=i._apply(n);return n}class qu extends $u{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new qu(e,t,r)}_apply(e){const t=this._parse(e);return Qy(e._query,t),new xi(e.firestore,e.converter,id(e._query,t))}_parse(e){const t=Ef(e.firestore);return(function(s,a,l,c,h,p,m){let g;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new j(x.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Rm(m,p);const w=[];for(const D of m)w.push(Sm(c,s,D));g={arrayValue:{values:w}}}else g=Sm(c,s,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Rm(m,p),g=jy(l,a,m,p==="in"||p==="not-in");return hn.create(h,p,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Sr(n,e,t){const r=e,i=Uu("where",n);return qu._create(i,r,t)}class Sf extends bf{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Sf(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:qr.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i;const l=s.getFlattenedFilters();for(const c of l)Qy(a,c),a=id(a,c)})(e._query,t),new xi(e.firestore,e.converter,id(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Rf extends $u{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Rf(e,t)}_apply(e){const t=(function(i,s,a){if(i.startAt!==null)throw new j(x.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new j(x.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new fl(s,a)})(e._query,this._field,this._direction);return new xi(e.firestore,e.converter,(function(i,s){const a=i.explicitOrderBy.concat([s]);return new no(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function zu(n,e="asc"){const t=e,r=Uu("orderBy",n);return Rf._create(r,t)}class Cf extends $u{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Cf(e,t,r)}_apply(e){return new xi(e.firestore,e.converter,Jc(e._query,this._limit,this._limitType))}}function vl(n){return K0("limit",n),Cf._create("limit",n,"F")}class Pf extends $u{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new Pf(e,t,r)}_apply(e){const t=LR(e,this.type,this._docOrFields,this._inclusive);return new xi(e.firestore,e.converter,(function(i,s){return new no(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),i.limit,i.limitType,s,i.endAt)})(e._query,t))}}function Ky(...n){return Pf._create("startAfter",n,!1)}function LR(n,e,t,r){if(t[0]=Xt(t[0]),t[0]instanceof _l)return(function(s,a,l,c,h){if(!c)throw new j(x.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${l}().`);const p=[];for(const m of No(s))if(m.field.isKeyField())p.push(Yc(a,c.key));else{const g=c.data.field(m.field);if(Su(g))throw new j(x.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+m.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(g===null){const T=m.field.canonicalString();throw new j(x.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${T}' (used as the orderBy) does not exist.`)}p.push(g)}return new Qo(p,h)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{const i=Ef(n.firestore);return(function(a,l,c,h,p,m){const g=a.explicitOrderBy;if(p.length>g.length)throw new j(x.INVALID_ARGUMENT,`Too many arguments provided to ${h}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const T=[];for(let w=0;w<p.length;w++){const D=p[w];if(g[w].field.isKeyField()){if(typeof D!="string")throw new j(x.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${h}(), but got a ${typeof D}`);if(!ef(a)&&D.indexOf("/")!==-1)throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${h}() must be a plain document ID, but '${D}' contains a slash.`);const S=a.path.child(ft.fromString(D));if(!oe.isDocumentKey(S))throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${h}() must result in a valid document path, but '${S}' is not because it contains an odd number of segments.`);const L=new oe(S);T.push(Yc(l,L))}else{const S=jy(c,h,D);T.push(S)}}return new Qo(T,m)})(n._query,n.firestore._databaseId,i,e,t,r)}}function Sm(n,e,t){if(typeof(t=Xt(t))=="string"){if(t==="")throw new j(x.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!ef(e)&&t.indexOf("/")!==-1)throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(ft.fromString(t));if(!oe.isDocumentKey(r))throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Yc(n,new oe(r))}if(t instanceof fn)return Yc(n,t._key);throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Iu(t)}.`)}function Rm(n,e){if(!Array.isArray(n)||n.length===0)throw new j(x.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Qy(n,e){const t=(function(i,s){for(const a of i)for(const l of a.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new j(x.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new j(x.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Yy{convertValue(e,t="none"){switch(ps(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Yt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(fs(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ce(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return to(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Qc].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>Yt(a.doubleValue)));return new ci(s)}convertGeoPoint(e){return new li(Yt(e.latitude),Yt(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Ru(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ul(e));default:return null}}convertTimestamp(e){const t=ds(e);return new Ot(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=ft.fromString(e);wt(_y(r),9688,{name:e});const i=new hl(r.get(1),r.get(3)),s=new oe(r.popFirst(5));return i.isEqual(t)||Di(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FR(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class UR extends Yy{constructor(e){super(),this.firestore=e}convertBytes(e){return new yr(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new fn(this.firestore,null,t)}}function $R(){return new SR("count")}class Ao{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class os extends _l{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Nc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Uu("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new j(x.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=os._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}os._jsonSchemaVersion="firestore/documentSnapshot/1.0",os._jsonSchema={type:dn("string",os._jsonSchemaVersion),bundleSource:dn("string","DocumentSnapshot"),bundleName:dn("string"),bundle:dn("string")};class Nc extends os{data(e={}){return super.data(e)}}class Oo{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Ao(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Nc(this._firestore,this._userDataWriter,r.key,r,new Ao(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new j(x.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{const c=new Nc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Ao(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{const c=new Nc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Ao(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let h=-1,p=-1;return l.type!==0&&(h=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),p=a.indexOf(l.doc.key)),{type:qR(l.type),doc:c,oldIndex:h,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new j(x.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Oo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Qd.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function qR(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ce(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ui(n){n=Ho(n,fn);const e=Ho(n.firestore,Ul);return wR(Mu(e),n._key).then((t=>zR(e,n,t)))}Oo._jsonSchemaVersion="firestore/querySnapshot/1.0",Oo._jsonSchema={type:dn("string",Oo._jsonSchemaVersion),bundleSource:dn("string","QuerySnapshot"),bundleName:dn("string"),bundle:dn("string")};class Bu extends Yy{constructor(e){super(),this.firestore=e}convertBytes(e){return new yr(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new fn(this.firestore,null,t)}}function yl(n){n=Ho(n,xi);const e=Ho(n.firestore,Ul),t=Mu(e),r=new Bu(e);return xR(n._query),ER(t,n._query).then((i=>new Oo(e,r,n,i)))}function zR(n,e,t){const r=t.docs.get(e._key),i=new Bu(n);return new os(n,i,e._key,r,new Ao(t.hasPendingWrites,t.fromCache),e.converter)}function BR(n){return jR(n,{count:$R()})}function jR(n,e){const t=Ho(n.firestore,Ul),r=Mu(t),i=s1(e,((s,a)=>new U1(a,s.aggregateType,s._internalFieldPath)));return TR(r,n._query,i).then((s=>(function(l,c,h){const p=new Bu(l);return new RR(c,p,h)})(t,n,s)))}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WR={maxAttempts:5};function Wa(n,e){if((n=Xt(n)).firestore!==e)throw new j(x.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HR{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Ef(e)}get(e){const t=Wa(e,this._firestore),r=new UR(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ce(24041);const s=i[0];if(s.isFoundDocument())return new _l(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new _l(this._firestore,r,t._key,null,t.converter);throw ce(18433,{doc:s})}))}set(e,t,r){const i=Wa(e,this._firestore),s=FR(i.converter,t,r),a=NR(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){const s=Wa(e,this._firestore);let a;return a=typeof(t=Xt(t))=="string"||t instanceof xu?OR(this._dataReader,"Transaction.update",s._key,t,r,i):DR(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=Wa(e,this._firestore);return this._transaction.delete(t._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GR extends HR{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Wa(e,this._firestore),r=new Bu(this._firestore);return super.get(e).then((i=>new os(this._firestore,r,t._key,i._document,new Ao(!1,!1),t.converter)))}}function wl(n,e,t){n=Ho(n,Ul);const r=Object.assign(Object.assign({},WR),t);return(function(s){if(s.maxAttempts<1)throw new j(x.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,l){const c=new oi;return s.asyncQueue.enqueueAndForget((async()=>{const h=await Uy(s);new _R(s.asyncQueue,h,l,a,c).zu()})),c.promise})(Mu(n),(i=>e(new GR(n,i))),r)}function bi(){return new Tf("serverTimestamp")}(function(e,t=!0){(function(i){ca=i})(aa),us(new Pi("firestore",((r,{instanceIdentifier:i,options:s})=>{const a=r.getProvider("app").getImmediate(),l=new Ul(new $0(r.getProvider("auth-internal")),new B0(a,r.getProvider("app-check-internal")),(function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new j(x.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new hl(h.options.projectId,p)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),Si(Cp,Pp,e),Si(Cp,Pp,"esm2017")})();/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KR=new Map,QR={activated:!1,tokenObservers:[]};function zr(n){return KR.get(n)||Object.assign({},QR)}const Cm={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YR{constructor(e,t,r,i,s){if(this.operation=e,this.retryPolicy=t,this.getWaitDuration=r,this.lowerBound=i,this.upperBound=s,this.pending=null,this.nextErrorWaitInterval=i,i>s)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(e){this.stop();try{this.pending=new Bh,this.pending.promise.catch(t=>{}),await JR(this.getNextRun(e)),this.pending.resolve(),await this.pending.promise,this.pending=new Bh,this.pending.promise.catch(t=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(t){this.retryPolicy(t)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const t=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),t}}}function JR(n){return new Promise(e=>{setTimeout(e,n)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XR={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},iu=new oa("appCheck","AppCheck",XR);function Jy(n){if(!zr(n).activated)throw iu.create("use-before-activation",{appName:n.name})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZR="firebase-app-check-database",eC=1,fd="firebase-app-check-store";let mc=null;function tC(){return mc||(mc=new Promise((n,e)=>{try{const t=indexedDB.open(ZR,eC);t.onsuccess=r=>{n(r.target.result)},t.onerror=r=>{var i;e(iu.create("storage-open",{originalErrorMessage:(i=r.target.error)===null||i===void 0?void 0:i.message}))},t.onupgradeneeded=r=>{const i=r.target.result;switch(r.oldVersion){case 0:i.createObjectStore(fd,{keyPath:"compositeKey"})}}}catch(t){e(iu.create("storage-open",{originalErrorMessage:t==null?void 0:t.message}))}}),mc)}function nC(n,e){return rC(iC(n),e)}async function rC(n,e){const r=(await tC()).transaction(fd,"readwrite"),s=r.objectStore(fd).put({compositeKey:n,value:e});return new Promise((a,l)=>{s.onsuccess=c=>{a()},r.onerror=c=>{var h;l(iu.create("storage-set",{originalErrorMessage:(h=c.target.error)===null||h===void 0?void 0:h.message}))}})}function iC(n){return`${n.options.appId}-${n.name}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pd=new yu("@firebase/app-check");function Pm(n,e){return V_()?nC(n,e).catch(t=>{pd.warn(`Failed to write token to IndexedDB. Error: ${t}`)}):Promise.resolve()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sC={error:"UNKNOWN_ERROR"};function oC(n){return Md.encodeString(JSON.stringify(n),!1)}async function md(n,e=!1,t=!1){const r=n.app;Jy(r);const i=zr(r);let s=i.token,a;if(s&&!Ha(s)&&(i.token=void 0,s=void 0),!s){const h=await i.cachedTokenPromise;h&&(Ha(h)?s=h:await Pm(r,void 0))}if(!e&&s&&Ha(s))return{token:s.token};let l=!1;try{i.exchangeTokenPromise||(i.exchangeTokenPromise=i.provider.getToken().finally(()=>{i.exchangeTokenPromise=void 0}),l=!0),s=await zr(r).exchangeTokenPromise}catch(h){h.code==="appCheck/throttled"||h.code==="appCheck/initial-throttle"?pd.warn(h.message):t&&pd.error(h),a=h}let c;return s?a?Ha(s)?c={token:s.token,internalError:a}:c=Nm(a):(c={token:s.token},i.token=s,await Pm(r,s)):c=Nm(a),l&&uC(r,c),c}async function aC(n){const e=n.app;Jy(e);const{provider:t}=zr(e);{const{token:r}=await t.getToken();return{token:r}}}function lC(n,e,t,r){const{app:i}=n,s=zr(i),a={next:t,error:r,type:e};if(s.tokenObservers=[...s.tokenObservers,a],s.token&&Ha(s.token)){const l=s.token;Promise.resolve().then(()=>{t({token:l.token}),km(n)}).catch(()=>{})}s.cachedTokenPromise.then(()=>km(n))}function Xy(n,e){const t=zr(n),r=t.tokenObservers.filter(i=>i.next!==e);r.length===0&&t.tokenRefresher&&t.tokenRefresher.isRunning()&&t.tokenRefresher.stop(),t.tokenObservers=r}function km(n){const{app:e}=n,t=zr(e);let r=t.tokenRefresher;r||(r=cC(n),t.tokenRefresher=r),!r.isRunning()&&t.isTokenAutoRefreshEnabled&&r.start()}function cC(n){const{app:e}=n;return new YR(async()=>{const t=zr(e);let r;if(t.token?r=await md(n,!0):r=await md(n),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{const t=zr(e);if(t.token){let r=t.token.issuedAtTimeMillis+(t.token.expireTimeMillis-t.token.issuedAtTimeMillis)*.5+3e5;const i=t.token.expireTimeMillis-300*1e3;return r=Math.min(r,i),Math.max(0,r-Date.now())}else return 0},Cm.RETRIAL_MIN_WAIT,Cm.RETRIAL_MAX_WAIT)}function uC(n,e){const t=zr(n).tokenObservers;for(const r of t)try{r.type==="EXTERNAL"&&e.error!=null?r.error(e.error):r.next(e)}catch{}}function Ha(n){return n.expireTimeMillis-Date.now()>0}function Nm(n){return{token:oC(sC),error:n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hC{constructor(e,t){this.app=e,this.heartbeatServiceProvider=t}_delete(){const{tokenObservers:e}=zr(this.app);for(const t of e)Xy(this.app,t.next);return Promise.resolve()}}function dC(n,e){return new hC(n,e)}function fC(n){return{getToken:e=>md(n,e),getLimitedUseToken:()=>aC(n),addTokenListener:e=>lC(n,"INTERNAL",e),removeTokenListener:e=>Xy(n.app,e)}}const pC="@firebase/app-check",mC="0.10.1",gC="app-check",Dm="app-check-internal";function _C(){us(new Pi(gC,n=>{const e=n.getProvider("app").getImmediate(),t=n.getProvider("heartbeat");return dC(e,t)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((n,e,t)=>{n.getProvider(Dm).initialize()})),us(new Pi(Dm,n=>{const e=n.getProvider("app-check").getImmediate();return fC(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),Si(pC,mC)}_C();const Zy={apiKey:void 0,authDomain:void 0,projectId:void 0,appId:void 0,messagingSenderId:void 0},ew=Object.values(Zy).every(Boolean),ea=ew?F_().length?L_():Fd(Zy):null,su=ea?Iv(ea):null,Om=ea?AR(ea,{ignoreUndefinedProperties:!0}):null,Vm=ea?F_().find(n=>n.name==="employee-account-provisioning")??Fd(ea.options,"employee-account-provisioning"):null,Mm=Vm?Iv(Vm):null;function Jn(){if(!su||!Om)throw new Error("Configure as variáveis Firebase no arquivo .env antes de usar o sistema.");return{auth:su,db:Om}}function vC(){if(!Mm)throw new Error("Configure as variáveis Firebase no arquivo .env antes de cadastrar mantenedores.");return Mm}const ou="@staff.estoquearmazem.invalid";class yC extends Error{constructor(e){super(`A conta autenticou, mas falta autorizá-la como administradora. Crie admins/${e} com active: true.`),this.code="app/admin-profile-required",this.name="AdminProfileRequiredError"}}function hi(n){return n.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function ql(n){return(n==null?void 0:n.endsWith(ou))===!0}function nl(n){return`${hi(n)}${ou}`}async function Dc(n){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}function wC(n){const e=new Set,t=n.flatMap(r=>hi(r).split(/[^a-z0-9]+/)).filter(Boolean);for(const r of t)for(let i=2;i<=Math.min(r.length,20);i++)e.add(r.slice(0,i));return[...e].slice(0,300)}function gd(n){return Number.isFinite(n)&&n>=0&&n<=1e9&&Math.abs(n*1e3-Math.round(n*1e3))<1e-6}function EC(n){return`ITEM-${String(n).padStart(6,"0")}`}function _d(n){return/^ITEM-\d{6,}$/.test(n)}async function TC(n,e){const{auth:t}=Jn(),r=nl(n);try{return await hv(t,r,e)}catch(i){const s=i.code;throw s==="auth/invalid-credential"||s==="auth/user-not-found"||s==="auth/invalid-email"?new Error("Matrícula ou senha incorretos."):i}}async function IC(n,e){const{auth:t}=Jn();return(await hv(t,n,e)).user}async function AC(n){const{db:e}=Jn();if(ql(n.email)){const r=await ui(yt(e,"employeeAuth",n.uid));if(!r.exists()||r.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const i=await ui(yt(e,"employees",r.get("employeeId")));if(!i.exists()||i.get("active")!==!0||i.get("authUid")!==n.uid||i.get("loginEmail")!==n.email||nl(String(i.get("matricula")))!==n.email)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");return{role:"employee",employee:{id:i.id,...i.data()}}}const t=await ui(yt(e,"admins",n.uid));if(!t.exists()||t.get("active")!==!0)throw new yC(n.uid);return{role:"admin",employee:null}}async function xm(n,e){const{db:t}=Jn(),r=eo(t,"items"),i=hi(n);if(i){const a=i.split(/\s+/)[0].slice(0,20);return a.length<2?{items:[],cursor:void 0}:{items:(await yl(Zo(r,Sr("active","==",!0),Sr("searchTokens","array-contains",a),vl(40)))).docs.map(c=>({id:c.id,...c.data()})),cursor:void 0}}const s=await yl(Zo(r,Sr("active","==",!0),zu("name"),...e?[Ky(e)]:[],vl(40)));return{items:s.docs.map(a=>({id:a.id,...a.data()})),cursor:s.docs.at(-1)}}async function Lm(){const{db:n}=Jn();return(await yl(Zo(eo(n,"items"),zu("name"),vl(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function Fm(){const{db:n}=Jn();return(await yl(Zo(eo(n,"employees"),zu("name"),vl(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function bh(n,e){const{db:t,auth:r}=Jn(),i=eo(t,"stockMovements"),s=r.currentUser,a=ql((s==null?void 0:s.email)??null),l=[];if(a&&s){const h=await ui(yt(t,"employeeAuth",s.uid));if(!h.exists()||h.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");l.push(Sr("employeeId","==",h.get("employeeId")))}const c=await yl(Zo(i,...l,zu("createdAt","desc"),...e?[Ky(e)]:[],vl(100)));return{movements:c.docs.map(h=>({id:h.id,...h.data()})),cursor:c.docs.at(-1)}}async function bC(){const{db:n}=Jn(),e=eo(n,"items"),t=eo(n,"stockMovements"),r=new Date().getTimezoneOffset(),i=new Date(Date.now()-r*6e4),s=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())+r*6e4,a=[Sr("createdAt",">=",Ot.fromMillis(s))],l=async(D,S)=>(await BR(Zo(D,...S))).data().count,[c,h,p,m,g,T,w]=await Promise.all([l(e,[]),l(e,[Sr("active","==",!0)]),l(e,[Sr("active","==",!0),Sr("stockStatus","==","empty")]),l(e,[Sr("active","==",!0),Sr("stockStatus","==","low")]),l(t,a),l(t,[...a,Sr("movementType","==","entry")]),l(t,[...a,Sr("movementType","==","withdrawal")])]);return{data:{itemCount:c,activeItemCount:h,stockOutCount:p,lowStockCount:m,movementCount:g,todayEntries:T,todayWithdrawals:w}}}async function Um(n){const{auth:e,db:t}=Jn(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para movimentar o estoque.");if(!gd(n.quantity)||n.quantity<=0)throw new Error("Quantidade inválida.");const i=ql(r.email),s=yt(t,"employeeAuth",r.uid),a=i?await ui(s):void 0;if(i&&(!(a!=null&&a.exists())||a.get("active")!==!0))throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const l=i?String((a==null?void 0:a.get("employeeId"))??""):"",c=i?yt(t,"employees",l):void 0,h=yt(t,"items",n.itemId),p=`${r.uid}_${n.idempotencyKey}`,m=yt(t,"stockMovements",p),g=typeof n.reason=="string"?n.reason.trim().slice(0,250):"";return{data:{quantityAfter:await wl(t,async w=>{const[D,S,L]=await Promise.all([w.get(h),w.get(m),c?w.get(c):Promise.resolve(void 0)]);if(S.exists())return Number(S.get("quantityAfter"));if(!D.exists()||D.get("active")!==!0)throw new Error("Item indisponível.");const $=L==null?void 0:L.data();if(i){if(!$||$.authUid!==r.uid||$.active!==!0)throw new Error("Funcionário inativo.");if(n.movementType==="entry"&&$.canAdd!==!0)throw new Error("Sem permissão para adicionar materiais.");if(n.movementType==="withdrawal"&&$.canWithdraw!==!0)throw new Error("Sem permissão para retirar materiais.")}const B=Number(D.get("quantity")),re=B+(n.movementType==="entry"?n.quantity:-n.quantity);if(re<0)throw new Error("Estoque insuficiente para essa retirada.");const ve={itemId:n.itemId,itemNameSnapshot:D.get("name"),itemCode:D.get("code"),employeeId:i?l:r.uid,employeeNameSnapshot:i?String(($==null?void 0:$.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String(($==null?void 0:$.matricula)??""):"ADMIN",movementType:n.movementType,quantity:n.quantity,quantityBefore:B,quantityAfter:re,reason:g,createdAt:bi(),idempotencyKey:n.idempotencyKey};return w.update(h,{quantity:re,stockStatus:re<=0?"empty":re<=Number(D.get("minimumStock"))?"low":"normal",updatedAt:bi(),lastMovementId:p}),w.set(m,ve),re})}}}async function SC(n){const{auth:e,db:t}=Jn(),r=e.currentUser;if(!r)throw new Error("Entre com uma conta autorizada para cadastrar itens.");const i=ql(r.email),s=typeof n.name=="string"?n.name.trim():"",a=typeof n.code=="string"?n.code.trim():"",l=n.isUpdate===!0,c=Number(n.quantity),h=Number(n.minimumStock??0);if(!s||s.length>120||l&&(!a||a.length>64)||!gd(c)||!gd(h))throw new Error("Confira nome e quantidades do item.");const p=i?await ui(yt(t,"employeeAuth",r.uid)):void 0;if(i&&(!(p!=null&&p.exists())||p.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const m=i?String((p==null?void 0:p.get("employeeId"))??""):"",g=i?yt(t,"employees",m):void 0,T=Array.isArray(n.customFields)?n.customFields:[];if(T.length>30||T.some(v=>!v||typeof v!="object"||typeof v.label!="string"||!v.label.trim()||typeof v.value!="string"||!v.value.trim()))throw new Error("Cada informação adicional precisa de nome e valor (limite de 30 campos).");const w=Array.isArray(n.imageUrls)?n.imageUrls.map(v=>{if(typeof v!="string"||!v.startsWith("data:image/")&&(!v.startsWith("https://")||v.length>4096))throw new Error("Uma das imagens do item está em formato inválido.");return v}):typeof n.imageUrl=="string"&&n.imageUrl.startsWith("data:image/")?[n.imageUrl]:[],D=Array.isArray(n.imageObjectKeys)?n.imageObjectKeys.map(v=>{if(typeof v!="string"||v!==""&&!/^items\/[A-Za-z0-9_-]{1,128}\/[0-9a-f-]{36}\.webp$/i.test(v))throw new Error("A referência de armazenamento de uma imagem está inválida.");return v}):w.map(()=>"");if(D.length!==w.length||w.length>6||w.reduce((v,E)=>v+(E.startsWith("data:image/")?E.length:0),0)>450*1024)throw new Error("Cada item pode ter até 6 imagens, respeitando o limite total de armazenamento.");const S=typeof n.itemId=="string"&&n.itemId?n.itemId:crypto.randomUUID(),L=yt(t,"items",S),$=yt(t,"stockMovements",`item_created_${S}`),B=yt(t,"itemSequences","itemCode"),re=`initial_${S}`,ve=yt(t,"stockMovements",re),Y=await ui(L),b=Y.exists()?yt(t,"itemCodes",await Dc(hi(String(Y.get("code"))))):void 0;return l||await wl(t,async v=>{(await v.get(B)).exists()||v.set(B,{lastNumber:0})}),await wl(t,async v=>{const[E,R,C]=await Promise.all([v.get(L),g?v.get(g):Promise.resolve(void 0),l?Promise.resolve(void 0):v.get(B)]),P=R==null?void 0:R.data();if(i&&(!P||P.authUid!==r.uid||P.active!==!0))throw new Error("Funcionário inativo.");if(l&&!E.exists())throw new Error("Item não encontrado.");if(!l&&E.exists())throw new Error("Já existe um item com esse identificador.");if(E.exists()&&Number(E.get("quantity"))!==c)throw new Error("Altere o saldo por uma movimentação de estoque.");let A=a,pt=yt(t,"itemCodes",await Dc(hi(A))),pn;if(l){const W=await v.get(pt);if(W.exists()&&W.get("itemId")!==S)throw new Error("Já existe um item com esse código.")}else{if(!(C!=null&&C.exists()))throw new Error("Não foi possível reservar o próximo código do item.");let W=Number(C.get("lastNumber"))+1,Vt=0;for(;Vt<450&&(A=EC(W),pt=yt(t,"itemCodes",await Dc(hi(A))),!!(await v.get(pt)).exists());)W++,Vt++;if(Vt===450)throw new Error("Não foi possível encontrar um código sequencial disponível.");pn=W}const ir=b&&b.path!==pt.path?await v.get(b):void 0;pn!==void 0&&v.update(B,{lastNumber:pn});const Fn={name:s,code:A,description:String(n.description??"").slice(0,2e3),category:String(n.category??"").slice(0,80),itemType:["piece","component","tool","machine"].includes(String(n.itemType))?n.itemType:"piece",trackingMode:n.trackingMode==="asset"?"asset":"quantity",unit:String(n.unit??"UN").slice(0,20),quantity:c,minimumStock:h,stockStatus:c<=0?"empty":c<=h?"low":"normal",rackNumber:String(n.rackNumber??"").slice(0,20),shelfNumber:String(n.shelfNumber??"").slice(0,20),locationNote:String(n.locationNote??"").slice(0,100),imageUrl:"",imageUrls:w,imageObjectKeys:D,imageObjectKey:"",customFields:T.map(W=>({id:typeof W.id=="string"?W.id:crypto.randomUUID(),label:W.label.trim(),value:W.value.trim()})),active:n.active!==!1,searchTokens:wC([s,A,String(n.description??""),String(n.category??""),String(n.rackNumber??""),String(n.shelfNumber??""),String(n.locationNote??""),...T.flatMap(W=>[W.label,W.value])]),codeKey:pt.id,updatedAt:bi()},mn=i&&!E.exists()&&c>0;E.exists()||v.set($,{itemId:S,itemNameSnapshot:s,itemCode:A,employeeId:i?m:r.uid,employeeNameSnapshot:i?String((P==null?void 0:P.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((P==null?void 0:P.matricula)??""):"ADMIN",movementType:"item_created",quantity:c,quantityBefore:c,quantityAfter:c,unitSnapshot:String(n.unit??"UN").slice(0,20),reason:"Item cadastrado",createdAt:bi(),idempotencyKey:$.id}),v.set(L,{...Fn,...E.exists()?{}:{createdAt:bi()},...i&&!E.exists()?{createdByUid:r.uid}:{},...mn?{lastMovementId:re}:{}},{merge:!0}),v.set(pt,{itemId:S,..._d(A)?{generated:!0}:{}}),!E.exists()&&c>0&&v.set(ve,{itemId:S,itemNameSnapshot:s,itemCode:A,employeeId:i?m:r.uid,employeeNameSnapshot:i?String((P==null?void 0:P.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((P==null?void 0:P.matricula)??""):"ADMIN",movementType:"entry",quantity:c,quantityBefore:0,quantityAfter:c,reason:"Saldo inicial do cadastro",createdAt:bi(),idempotencyKey:re}),ir!=null&&ir.exists()&&b&&ir.get("itemId")===S&&!_d(String(E.get("code")))&&v.delete(b)}),{data:{itemId:S}}}async function RC(n){const{db:e}=Jn(),t=typeof n.name=="string"?n.name.trim():"",r=typeof n.matricula=="string"?n.matricula.trim():"",i=n.active!==!1;if(!t||t.length>120||!/^[a-zA-Z0-9._-]{2,32}$/.test(r))throw new Error("Confira nome e matrícula.");const s=typeof n.employeeId=="string"&&n.employeeId?n.employeeId:yt(eo(e,"employees")).id,a=yt(e,"employees",s),l=yt(e,"employeeLookup",hi(r)),h=(await ui(a)).data(),p=h!=null&&h.matricula?yt(e,"employeeLookup",hi(String(h.matricula))):void 0;let m=typeof(h==null?void 0:h.authUid)=="string"?h.authUid:"",g=typeof(h==null?void 0:h.loginEmail)=="string"?h.loginEmail:"",T=null;const w=vC();if(m&&g.endsWith(ou)&&g!==nl(r))throw new Error("A matrícula não pode ser alterada depois de criar o acesso. Desative este cadastro e crie outro para trocar a matrícula.");if(!m||!g.endsWith(ou)){const D=typeof n.password=="string"?n.password:"";if(D.length<6)throw new Error("Defina uma senha inicial com pelo menos 6 caracteres para o mantenedor.");const S=await ui(l);if(S.exists()&&S.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");const L=await wb(w,nl(r),D);T=L.user,m=L.user.uid,g=L.user.email??nl(r)}try{await wl(e,async D=>{const[S,L,$]=await Promise.all([D.get(a),D.get(l),p&&p.path!==l.path?D.get(p):Promise.resolve(void 0)]);if(L.exists()&&L.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");if(typeof n.employeeId=="string"&&!S.exists())throw new Error("Funcionário não encontrado.");const B={name:t,matricula:r,matriculaNormalized:hi(r),active:i,canAdd:n.canAdd===!0,canWithdraw:n.canWithdraw===!0,authUid:m,loginEmail:g,createdAt:S.exists()?S.get("createdAt"):bi(),updatedAt:bi()};D.set(a,B),D.set(yt(e,"employeeAuth",m),{employeeId:s,active:i}),h!=null&&h.authUid&&h.authUid!==m&&D.set(yt(e,"employeeAuth",String(h.authUid)),{employeeId:s,active:!1}),D.set(l,{employeeId:s,loginEmail:g}),$!=null&&$.exists()&&p&&p.path!==l.path&&D.delete(p)})}catch(D){if(T)try{await Ab(T)}catch(S){throw new AggregateError([D,S],"Não foi possível salvar o mantenedor nem remover a conta Auth criada.")}throw D}finally{w.currentUser&&await dv(w)}return{data:{employeeId:s}}}async function CC(n){try{const e=await createImageBitmap(n);return{source:e,width:e.width,height:e.height,close:()=>e.close()}}catch{const e=URL.createObjectURL(n),t=new Image;t.decoding="async",t.src=e;try{return await t.decode(),{source:t,width:t.naturalWidth,height:t.naturalHeight,close:()=>URL.revokeObjectURL(e)}}catch{throw URL.revokeObjectURL(e),new Error("Este navegador não conseguiu abrir a imagem. Tente selecionar uma foto JPG ou PNG.")}}}async function tw(n,e){const t=await CC(n);try{let r=Math.min(1,1e3/Math.max(t.width,t.height)),i=null;for(let g=0;g<12;g++){const T=document.createElement("canvas");T.width=Math.max(1,Math.round(t.width*r)),T.height=Math.max(1,Math.round(t.height*r));const w=T.getContext("2d");if(!w)throw new Error("Não foi possível preparar a imagem.");w.drawImage(t.source,0,0,T.width,T.height);const D=g<4?.72-g*.1:.4;if(i=await new Promise((S,L)=>T.toBlob($=>$?S($):L(new Error("Falha ao comprimir a imagem.")),"image/webp",D)),i.size<=250*1024)break;g>=3&&(r*=.8)}if(!i||i.size>250*1024)throw new Error("Não foi possível reduzir a imagem para o tamanho permitido.");if(i.type!=="image/webp")throw new Error("Este navegador não oferece suporte à compressão WebP. Atualize o navegador e tente novamente.");const s=await new Promise((g,T)=>{const w=new FileReader;w.onload=()=>typeof w.result=="string"?g(w.result):T(new Error("Falha ao ler a imagem.")),w.onerror=()=>T(new Error("Falha ao ler a imagem.")),w.readAsDataURL(i)}),{auth:a}=Jn(),l=a.currentUser;if(!l)throw new Error("Entre no sistema novamente para enviar imagens.");let c=await l.getIdToken();const h=crypto.randomUUID();let p=!1,m=0;for(;m<3;){let g;try{g=await fetch("/api/images/upload",{method:"POST",headers:{Authorization:`Bearer ${c}`,"Content-Type":"application/json"},body:JSON.stringify({itemId:e,uploadId:h,image:s})})}catch{if(m===2)throw new Error("Falha de conexão ao enviar a imagem. Verifique a internet e tente novamente.");await new Promise(w=>setTimeout(w,500*(m+1))),m++;continue}if(g.status===401&&!p){c=await l.getIdToken(!0),p=!0;continue}const T=await g.json().catch(()=>({}));if(g.ok){if(typeof T.imageUrl!="string"||typeof T.imageObjectKey!="string")throw new Error("O servidor não retornou uma referência válida para a imagem.");return{imageUrl:T.imageUrl,imageObjectKey:T.imageObjectKey}}if(g.status<500||m===2)throw new Error(T.error??`Falha ao enviar imagem (HTTP ${g.status}).`);await new Promise(w=>setTimeout(w,500*(m+1))),m++}throw new Error("Não foi possível enviar a imagem após novas tentativas.")}finally{t.close()}}async function PC(n,e){const t=await fetch(n);if(!t.ok)throw new Error("Não foi possível ler uma imagem antiga do item.");const r=await t.blob();if(!r.type.startsWith("image/"))throw new Error("Uma imagem antiga está em formato inválido.");return tw(r,e)}async function vd(n){if(!n.length)return;const{auth:e}=Jn(),t=e.currentUser;if(!t)throw new Error("Entre no sistema novamente para remover imagens.");const r=await t.getIdToken(),i=await fetch("/api/images/delete",{method:"POST",headers:{Authorization:`Bearer ${r}`,"Content-Type":"application/json"},body:JSON.stringify({objectKeys:n})}),s=await i.json();if(!i.ok)throw new Error(s.error??"Não foi possível remover imagens do R2.")}async function kC(n){const{auth:e,db:t}=Jn(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para excluir itens.");const i=yt(t,"items",n),s=yt(t,"stockMovements",`item_deleted_${n}`),a=ql(r.email),l=a?await ui(yt(t,"employeeAuth",r.uid)):void 0;if(a&&(!(l!=null&&l.exists())||l.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const c=a?String((l==null?void 0:l.get("employeeId"))??""):"",h=a?yt(t,"employees",c):void 0;let p=[];await wl(t,async m=>{const[g,T]=await Promise.all([m.get(i),h?m.get(h):Promise.resolve(void 0)]);if(!g.exists())throw new Error("Item não encontrado.");const w=g.get("imageObjectKeys");p=Array.isArray(w)?w.filter($=>typeof $=="string"&&$.length>0):[];const D=T==null?void 0:T.data();if(a&&(!D||D.authUid!==r.uid||D.active!==!0))throw new Error("Funcionário inativo.");const S=yt(t,"itemCodes",await Dc(hi(String(g.get("code"))))),L=await m.get(S);m.set(s,{itemId:n,itemNameSnapshot:String(g.get("name")),itemCode:String(g.get("code")),employeeId:a?c:r.uid,employeeNameSnapshot:a?String((D==null?void 0:D.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:a?String((D==null?void 0:D.matricula)??""):"ADMIN",movementType:"item_deleted",quantity:Number(g.get("quantity")),quantityBefore:Number(g.get("quantity")),quantityAfter:Number(g.get("quantity")),unitSnapshot:String(g.get("unit")??"UN"),reason:"Item excluído",createdAt:bi(),idempotencyKey:s.id}),L.exists()&&L.get("itemId")===n&&!_d(String(g.get("code")))&&m.delete(S),m.delete(i)});try{await vd(p)}catch(m){throw new Error(`A peça foi excluída, mas não foi possível remover todas as imagens do R2: ${m instanceof Error?m.message:"erro desconhecido"}`)}}async function NC(n){const{auth:e}=Jn();return yb(e,n)}async function $m(){const{auth:n}=Jn();return dv(n)}var DC=Q('<meta name="apple-mobile-web-app-title" content="Estoque"/> <meta name="theme-color" content="#f3f5f2"/>',1),OC=Q('<a target="_blank" rel="noreferrer">Abrir índices do Firestore</a>'),VC=Q('<a target="_blank" rel="noreferrer">Abrir regras do Firestore</a>'),MC=Q('<p>UID da conta: <code> </code>. No documento, adicione o campo booleano <code>active: true</code>.</p> <a target="_blank" rel="noreferrer">Autorizar esta conta ADM no Firestore</a>',1),xC=Q('<div class="firebase-error-actions"><!> <!> <!></div>'),qm=Q("<strong> </strong><small> </small>",1),LC=Q('<article class="movement-row"><span><!></span><div class="movement-copy"><strong> </strong><span> </span><small> </small></div><div><!></div></article>'),FC=Q('<div class="movement-list"></div>'),UC=Q('<main class="entry-screen"><section class="entry-content" role="status" aria-live="polite"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1>VERIFICANDO<br/>ACESSO</h1> <p class="entry-hint">Aguarde enquanto verificamos sua sessão.</p></section></main>'),$C=Q('<form class="access-form"><label for="email">E-MAIL</label> <div class="input-wrap"><!><input id="email" type="email" autocomplete="username" placeholder="nome@empresa.com" required=""/></div> <label for="password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="password" type="password" autocomplete="current-password" placeholder="Sua senha" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button> <button class="text-button reset-button" type="button">Recuperar senha</button></form>'),qC=Q('<form class="access-form"><label for="matricula">MATRÍCULA</label> <div class="input-wrap"><!><input id="matricula" inputmode="text" autocomplete="off" placeholder="Digite sua matrícula" required=""/></div> <label for="employee-password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="employee-password" type="password" autocomplete="current-password" placeholder="Senha do mantenedor" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button></form>'),gc=Q('<p class="form-message error-message" role="alert"> </p><!>',1),zC=Q('<p class="form-message success-message" role="status"> </p>'),BC=Q('<p class="form-message setup-message">Configure as variáveis Firebase do arquivo `.env` para conectar este sistema.</p>'),jC=Q('<main class="entry-screen"><button class="admin-shortcut" aria-label="Acesso administrativo" title="Acesso administrativo"><!></button> <section class="entry-content" aria-labelledby="page-title"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1 id="page-title"> </h1> <p class="entry-hint"> </p> <!> <!> <!> <!> <p class="connection-note"><span></span> ACESSO RESTRITO A USUÁRIOS AUTORIZADOS</p></section> <footer>ESTOQUE · OPERAÇÃO E MANUTENÇÃO</footer></main>'),zm=Q('<div class="inline-message error-message" role="alert"><!><span> </span><button aria-label="Fechar aviso"><!></button></div><!>',1),Bm=Q('<div class="inline-message success-message" role="status"><!> <button aria-label="Fechar aviso"><!></button></div>'),WC=Q('<tr><td><button class="table-link"> </button></td><td> </td><td> </td><td><span> </span></td></tr>'),HC=Q('<div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>DISPONÍVEL</th></tr></thead><tbody></tbody></table></div>'),GC=Q('<p class="empty-state">Nenhum item precisa de reposição.</p>'),KC=Q('<button class="quiet-button">Carregar movimentações <!></button>'),QC=Q('<section class="overview-page"><div class="metric-grid"><article class="metric"><p>TOTAL DE ITENS</p><strong> </strong><span>no catálogo</span><!></article> <article class="metric"><p>ITENS ATIVOS</p><strong> </strong><span>disponíveis para consulta</span><!></article> <article class="metric alert-metric"><p>SEM ESTOQUE</p><strong> </strong><span>reposição imediata</span><!></article> <article class="metric warn-metric"><p>ESTOQUE BAIXO</p><strong> </strong><span>no limite mínimo</span><!></article> <article class="metric"><p>MOVIMENTAÇÕES HOJE</p><strong> </strong><span>registradas no servidor</span><!></article> <article class="metric"><p>ENTRADAS HOJE</p><strong> </strong><span>materiais adicionados</span><!></article> <article class="metric"><p>RETIRADAS HOJE</p><strong> </strong><span>materiais retirados</span><!></article></div> <section class="content-section restock-section"><div class="section-heading"><div><p class="eyebrow">ATENÇÃO</p><h2>Reposição necessária</h2></div><button class="quiet-button">Ver todos <!></button></div> <!></section> <section class="content-section today-section"><div class="section-heading"><div><p class="eyebrow">ATIVIDADE</p><h2>Movimentações recentes</h2></div><button class="quiet-button">Abrir histórico <!></button></div> <!></section></section>'),jm=Q('<img alt="" loading="lazy"/>'),YC=Q('<span class="mini-placeholder"><!></span>'),JC=Q('<tr><td><div class="item-cell"><!><div><strong> </strong><small> </small></div></div></td><td> </td><td> </td><td> </td><td><span> </span></td><td><div class="row-actions"><button class="icon-action" aria-label="Adicionar ao estoque" title="Adicionar ao estoque"><!></button><button class="icon-action" aria-label="Retirar do estoque" title="Retirar do estoque"><!></button><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></td></tr>'),XC=Q('<tr><td colspan="6"><p class="empty-state">Nenhum item encontrado.</p></td></tr>'),ZC=Q('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">CATÁLOGO</p><h2>Materiais cadastrados</h2></div><button class="primary-action"><!> Novo item</button></div> <div class="toolbar"><div class="search-box"><!><input placeholder="Buscar por nome, código ou informação"/></div><label class="location-filter"><!><input placeholder="Estante ou prateleira"/></label></div> <div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>QUANTIDADE</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),eP=Q('<tr><td><strong> </strong></td><td> </td><td> </td><td> </td><td><span> </span></td><td><button class="icon-action" aria-label="Editar funcionário" title="Editar funcionário"><!></button></td></tr>'),tP=Q('<tr><td colspan="6"><p class="empty-state">Nenhum funcionário cadastrado.</p></td></tr>'),nP=Q('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">ACESSO INTERNO</p><h2>Cadastro de funcionários</h2></div><button class="primary-action"><!> Novo funcionário</button></div> <div class="table-scroll"><table><thead><tr><th>NOME</th><th>MATRÍCULA</th><th>ADICIONAR</th><th>RETIRAR</th><th>ACESSO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),rP=Q('<p class="empty-state">Nenhuma movimentação corresponde ao filtro.</p>'),Wm=Q('<button class="load-more"> <!></button>'),iP=Q('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">AUDITORIA</p><h2>Histórico imutável</h2></div></div> <div class="toolbar movement-filters"><div class="search-box"><!><input placeholder="Filtrar funcionário, matrícula, item ou código"/></div><select aria-label="Tipo de movimentação"><option>Todos os tipos</option><option>Entradas</option><option>Retiradas</option><option>Cadastros</option><option>Exclusões</option></select><label class="date-filter">DE<input type="date"/></label><label class="date-filter">ATÉ<input type="date"/></label><button class="quiet-button">Atualizar <!></button></div> <!> <!></section>'),sP=Q('<main class="admin-layout"><aside class="admin-rail"><a class="rail-brand" href="#inicio" aria-label="Controle de estoque"><!></a> <nav aria-label="Administração"><button title="Visão geral" aria-label="Visão geral"><!></button> <button title="Itens" aria-label="Itens"><!></button> <button title="Funcionários" aria-label="Funcionários"><!></button> <button title="Movimentações" aria-label="Movimentações"><!></button></nav> <button class="rail-logout" aria-label="Sair" title="Sair"><!></button></aside> <section class="admin-main"><header class="topbar"><div><p class="eyebrow">ARMAZÉM / ADMINISTRAÇÃO</p><h1> </h1></div> <div class="user-chip"><!><span>Administrador</span><button aria-label="Sair"><!></button></div></header> <!> <!> <!></section></main>'),oP=Q('<button type="button" class="zoom-image-trigger" aria-label="Ampliar imagem do item" title="Ampliar imagem"><img/><span><!> Ampliar</span></button>'),aP=Q('<div class="large-placeholder"><!></div>'),lP=Q('<button type="button"><img alt=""/></button>'),cP=Q('<div class="image-gallery" aria-label="Imagens do item"></div>'),uP=Q('<div class="fact-wide"><span>DESCRIÇÃO</span><strong> </strong></div>'),hP=Q('<div class="fact-wide"><span>LOCALIZAÇÃO COMPLEMENTAR</span><strong> </strong></div>'),dP=Q("<div><dt> </dt><dd> </dd></div>"),fP=Q('<section class="custom-fields"><p class="eyebrow">INFORMAÇÕES ADICIONAIS</p><dl></dl></section>'),pP=Q('<button type="button"><!> Retirar</button>'),mP=Q('<button type="button"><!> Adicionar</button>'),gP=Q('<p class="form-hint">Seu acesso não permite movimentações. Solicite a liberação ao administrador.</p>'),_P=Q("<span>→</span> após operação <strong> </strong>",1),vP=Q('<section class="detail-page"><button class="back-button"><!> VOLTAR À LISTA</button> <div class="detail-grid"><div><div class="detail-image"><!></div><!></div> <div class="detail-main"><div class="detail-title-row"><div><p class="eyebrow"> </p><h1> </h1></div><div class="detail-actions"><span> </span><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></div> <div class="detail-facts"><div class="quantity-fact"><span>DISPONÍVEL</span><strong> <small> </small></strong></div><div><span>ESTANTE</span><strong> </strong></div><div><span>PRATELEIRA</span><strong> </strong></div><div><span>TIPO</span><strong> </strong></div> <!> <!></div> <!> <form class="movement-panel"><div class="section-heading"><div><p class="eyebrow">MOVIMENTAÇÃO</p><h2>Registrar operação</h2></div></div> <div class="segmented"><!> <!></div> <!> <div class="movement-inputs"><label>QUANTIDADE<input type="number" min="0.001" step="0.001" required=""/></label><label>MOTIVO <span>(opcional)</span><input maxlength="250" placeholder="Ex.: manutenção preventiva"/></label></div> <p class="balance-preview">Saldo atual <strong> </strong><!></p> <button class="primary-action confirm-movement" type="submit"> <!></button></form></div></div></section>'),yP=Q('<div class="card-placeholder"><!></div>'),wP=Q(" <span> </span>",1),EP=Q('<button type="button" class="icon-action inventory-add-action" title="Adicionar ao estoque"><!></button>'),TP=Q('<div class="inventory-card-actions"><!> <button type="button" class="icon-action inventory-card-text-action" title="Editar item"><!><span>Editar</span></button> <button type="button" class="icon-action inventory-card-text-action inventory-delete-action" title="Excluir item"><!><span>Excluir</span></button></div>'),IP=Q('<div><button type="button" class="inventory-card"><div class="card-image"><!></div> <div class="card-body"><div class="card-heading"><span class="eyebrow"> </span><span></span></div><h2> </h2><p class="card-location"> </p><div class="card-footer"><strong><!></strong></div></div></button> <!></div>'),AP=Q('<div class="inventory-grid"></div>'),bP=Q('<div class="empty-stock"><!><p>Nenhum material encontrado.</p><span>Confira o código ou tente outro termo.</span></div>'),SP=Q('<section class="inventory-page"><div class="inventory-intro"><div><p class="eyebrow">CONSULTA RÁPIDA</p><h1>Encontre seu material.</h1></div><p> </p></div> <div class="search-box main-search"><!><input placeholder="Nome, código ou informação adicional" aria-label="Buscar materiais"/><kbd>↵</kbd></div> <div class="quick-filter-row"><label class="location-filter"><!><input placeholder="Filtrar por estante ou prateleira"/></label><span><span class="dot normal-dot"></span>Disponível <span class="dot low-dot"></span>Baixo <span class="dot empty-dot"></span>Zerado</span></div> <!> <!></section>'),RP=Q('<main class="stock-app"><header class="stock-header"><div class="stock-brand"><div class="brand-mark"><!></div><div><p class="eyebrow">ARMAZÉM · ESTOQUE</p><strong> </strong></div></div> <div class="stock-header-actions"><button type="button" class="primary-action"><!> Cadastrar peça</button> <div class="employee-chip"><span> </span><button title="Sair ou trocar funcionário" aria-label="Sair ou trocar funcionário"><!></button></div></div></header> <!> <!> <!></main>'),CP=Q('<p class="entry-hint">Aguarde enquanto confirmamos seu acesso.</p>'),PP=Q('<p class="form-message error-message" role="alert"> </p> <!> <button class="primary-button">VOLTAR AO LOGIN <span aria-hidden="true">↗</span></button>',1),kP=Q('<main class="entry-screen"><section class="entry-content"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1> </h1> <!></section></main>'),NP=Q('<div class="image-zoom-backdrop" role="presentation"><dialog open="" class="image-zoom-dialog" aria-modal="true" aria-label="Visualizar imagem do item"><header class="image-zoom-toolbar"><strong> </strong> <div><button type="button" aria-label="Diminuir zoom">−</button><span> </span><button type="button" aria-label="Aumentar zoom">+</button><button type="button" aria-label="Fechar imagem ampliada"><!></button></div></header> <div class="image-zoom-viewport"><img/></div></dialog></div>'),DP=Q('<label>Categoria<input maxlength="80"/></label>'),OP=Q("<option> </option>"),VP=Q('<div class="image-preview-card"><img class="upload-preview"/><button type="button" class="remove-image"><!> Remover</button></div>'),MP=Q('<div class="image-preview-card"><span class="selected-image-name"> </span><button type="button" class="remove-image"><!> Remover</button></div>'),xP=Q('<div class="image-actions"><!><!></div>'),LP=Q('<label class="check-label"><input type="checkbox"/> Item ativo</label>'),FP=Q('<div class="custom-row"><label>Nome do campo<input maxlength="60" placeholder="Ex.: Fabricante"/></label><label>Informação<input maxlength="250" placeholder="Valor"/></label><button type="button" class="remove-field" aria-label="Remover campo" title="Remover campo"><!></button></div>'),UP=Q('<p class="form-hint">Nenhuma informação adicional.</p>'),$P=Q('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog" aria-labelledby="item-dialog-title"><header class="dialog-header"><div><p class="eyebrow">CATÁLOGO DE ESTOQUE</p><h2 id="item-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label>Nome do item<input maxlength="120" required=""/></label><label>Código único<input maxlength="64"/></label><!><label>Tipo<select><option>Peça</option><option>Componente</option><option>Ferramenta</option><option>Máquina</option></select></label><label>Unidade<select required=""><option>Unidade</option><option>Metros</option><!></select></label><label> <input type="number" min="0" step="0.001" required=""/></label><label>Estante<input maxlength="20"/></label><label>Prateleira<input maxlength="20"/></label><label>Localização complementar<input maxlength="100"/></label><label class="wide-field">Descrição<textarea maxlength="2000" rows="3"></textarea></label><label class="wide-field upload-control"><span> </span><span class="upload-box"><!> <input type="file" accept="image/*" multiple=""/></span><!></label><!></div> <section class="custom-editor"><div class="section-heading"><div><p class="eyebrow">FLEXÍVEL POR ITEM</p><h3>Informações adicionais</h3></div><button type="button" class="add-field-button"><!> Adicionar campo</button></div> <!> <!></section> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),qP=Q('<label class="wide-field">Senha inicial do mantenedor<input type="password" minlength="6" autocomplete="new-password" required=""/><span class="form-hint">Necessária para criar o acesso deste mantenedor. Ele entrará com matrícula e senha.</span></label>'),zP=Q('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="employee-dialog-title"><header class="dialog-header"><div><p class="eyebrow">ACESSO INTERNO</p><h2 id="employee-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label class="wide-field">Nome completo<input maxlength="120" required=""/></label><label class="wide-field">Matrícula<input maxlength="32" required=""/></label> <!> <label class="check-label"><input type="checkbox"/> Acesso ativo</label><label class="check-label"><input type="checkbox"/> Pode adicionar materiais</label><label class="check-label"><input type="checkbox"/> Pode retirar materiais</label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),BP=Q('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="admin-movement-title"><header class="dialog-header"><div><p class="eyebrow">AJUSTE AUDITÁVEL</p><h2 id="admin-movement-title">Movimentar estoque</h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><p class="admin-movement-item"><strong> </strong><span> </span></p> <div class="segmented"><button type="button"><!> Retirar</button><button type="button"><!> Adicionar</button></div> <div class="form-grid admin-movement-fields"><label>Quantidade<input type="number" min="0.001" step="0.001" required=""/></label><label>Motivo<input maxlength="250" placeholder="Motivo do ajuste"/></label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),jP=Q("<!> <!> <!> <!> <!>",1);function WP(n,e){Id(e,!0);const t=k=>{var U=Qg(),K=er(U);{var X=q=>{var Ee=xC(),Pe=I(Ee);{var Ie=$e=>{var ke=OC();fe(()=>Qt(ke,"href",d(L))),G($e,ke)};de(Pe,$e=>{d(L)&&$e(Ie)})}var ue=y(Pe,2);{var be=$e=>{var ke=VC();fe(()=>Qt(ke,"href",d($))),G($e,ke)};de(ue,$e=>{d($)&&$e(be)})}var Te=y(ue,2);{var nt=$e=>{var ke=MC(),it=er(ke),Et=y(I(it)),Tt=J(Et,!0),$t=y(it,2);fe(()=>{H(Tt,d(re)),Qt($t,"href",d(B))}),G($e,ke)};de(Te,$e=>{d(B)&&$e(nt)})}G(q,Ee)};de(K,q=>{(d(L)||d($)||d(B))&&q(X)})}G(k,U)},r=(k,U=wd)=>{var K=FC();Nr(K,21,U,X=>X.id,(X,q)=>{var Ee=LC(),Pe=I(Ee);let Ie;var ue=I(Pe);{var be=ie=>{Da(ie,{size:18})},Te=ie=>{ac(ie,{size:18})},nt=ie=>{Da(ie,{size:18})},$e=ie=>{Ds(ie,{size:18})};de(ue,ie=>{d(q).movementType==="entry"?ie(be):d(q).movementType==="withdrawal"?ie(Te,1):d(q).movementType==="item_created"?ie(nt,2):ie($e,-1)})}var ke=y(Pe),it=I(ke),Et=J(it,!0),Tt=y(it),$t=J(Tt),Pt=y(Tt),It=J(Pt),tn=y(ke);let nn;var Se=I(tn);{var qe=ie=>{var Ce=qm(),Re=er(Ce),st=J(Re),at=y(Re),he=J(at);fe(()=>{H(st,`${d(q).movementType==="entry"?"+":"−"}${d(q).quantity??""}`),H(he,`${d(q).quantityBefore??""} → ${d(q).quantityAfter??""}`)}),G(ie,Ce)},Ae=ie=>{var Ce=qm(),Re=er(Ce),st=J(Re,!0),at=y(Re),he=J(at);fe(()=>{H(st,d(q).movementType==="item_created"?"CADASTRADO":"EXCLUÍDO"),H(he,`Saldo: ${d(q).quantity??""} ${d(q).unitSnapshot??""??""}`)}),G(ie,Ce)};de(Se,ie=>{d(q).movementType==="entry"||d(q).movementType==="withdrawal"?ie(qe):ie(Ae,-1)})}fe((ie,Ce)=>{Ie=In(Pe,1,"movement-icon",null,Ie,{"movement-in":d(q).movementType==="entry"||d(q).movementType==="item_created"}),H(Et,d(q).itemNameSnapshot),H($t,`${d(q).employeeNameSnapshot??""} · ${d(q).matriculaSnapshot??""} · ${d(q).itemCode??""}`),H(It,`${ie??""} · ${Ce??""}`),nn=In(tn,1,"movement-quantity",null,nn,{"entry-quantity":d(q).movementType==="entry"||d(q).movementType==="item_created"})},[()=>d(q).reason||Jl(d(q).movementType),()=>{var ie;return va((ie=d(q).createdAt)==null?void 0:ie.seconds)}]),G(X,Ee)}),G(k,K)},i=()=>({name:"",code:"",description:"",category:"",itemType:"piece",trackingMode:"quantity",unit:"UN",quantity:0,minimumStock:0,rackNumber:"",shelfNumber:"",locationNote:"",imageUrl:"",imageUrls:[],imageObjectKeys:[],imageObjectKey:"",customFields:[],active:!0});let s=te(null),a=te(null),l=te(null),c=te("overview"),h=te(!1),p=te(""),m=te(""),g=te(""),T=te(""),w=te(!1),D=te(!0),S=te(""),L=te(""),$=te(""),B=te(""),re=te(""),ve=te(""),Y=te(""),b=te(""),v=te(_r([])),E=te(void 0),R=te(!1),C=te(!1),P=te(_r([])),A=te(_r([])),pt=te(_r([])),pn=te(void 0),ir=te(!1),Fn=te(!1),mn=te(_r({itemCount:0,activeItemCount:0,stockOutCount:0,lowStockCount:0,movementCount:0,todayEntries:0,todayWithdrawals:0})),W=te(null),Vt=te("withdrawal"),Xn=te(1),Er=te(""),en=te(""),vs=te(""),hr=te(!1),ys=te(!1),sr=te(1),mi=te(!1),Li=te(!1),Zn=te(null),dr=te("entry"),Br=te(1),Fi=te(""),se=te(_r(i())),gi=te(""),Un=te(!1),kn=te(_r({name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0})),ws=te(""),Es=te(!0),Sn=te(_r([])),jr=te(0),da=te(""),Ui=te("all"),$i=te(""),Ts=te("");ZE(()=>{if(!su){N(D,!1);return}const k=Ib(su,async U=>{var X,q;if(N(s,U,!0),N(a,null),N(l,null),!U){N(a,null),N(l,null),N(v,[],!0),N(D,!1);return}N(D,!0),N(S,"");let K;try{K=await AC(U)}catch(Ee){Mt(Ee),Ee.code==="app/admin-profile-required"&&(N(re,U.uid,!0),N(B,Ql(U.uid),!0));try{await $m()}finally{N(D,!1)}return}try{N(a,K.role,!0),N(l,K.role==="employee"?K.employee:null,!0),(X=d(l))!=null&&X.canAdd&&!d(l).canWithdraw?N(Vt,"entry"):(q=d(l))!=null&&q.canWithdraw&&N(Vt,"withdrawal"),await Bt(),d(a)==="admin"&&await As()}catch(Ee){Mt(Ee)}finally{N(D,!1)}});return window.addEventListener("popstate",oo),()=>{k(),window.removeEventListener("popstate",oo)}}),Vh(()=>{const k=d(Y);if(!d(s)||!d(a)||d(W))return;const U=setTimeout(()=>Bt(k),250);return()=>clearTimeout(U)}),Vh(()=>{d(a)==="admin"&&(d(c)==="employees"&&zl(),d(c)==="movements"&&Wr())});async function Bt(k=d(Y)){try{if(N(E,void 0),N(R,!1),d(a)==="admin"){const U=await Lm();N(P,U,!0),N(v,k.trim()?_i(U,k):U.filter(K=>K.active),!0)}else{const U=await xm(k);N(v,k.trim()?_i(U.items,k):U.items,!0),N(E,U.cursor,!0),N(R,!!(U.cursor&&U.items.length===40),!0)}}catch(U){Mt(U)}}async function Nn(){if(!(!d(E)||d(C)||d(Y).trim())){N(C,!0);try{const k=await xm("",d(E));N(v,[...d(v),...k.items],!0),N(E,k.cursor,!0),N(R,!!(k.cursor&&k.items.length===40),!0)}catch(k){Mt(k)}finally{N(C,!1)}}}function _i(k,U){const X=Is(U).split(/\s+/).filter(Boolean);return k.filter(q=>{const Ee=Is([q.name,q.code,q.description,q.category,...q.customFields.flatMap(Ie=>[Ie.label,Ie.value])].join(" ")),Pe=`${q.rackNumber} ${q.shelfNumber}`.toLowerCase();return X.every(Ie=>Ee.includes(Ie)||Pe.includes(Ie))})}function Is(k){return k.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}async function As(){try{const[k,U,K,X]=await Promise.all([Lm(),Fm(),bh(),bC()]);N(P,k,!0),N(A,U,!0),N(pt,K.movements,!0),N(pn,K.cursor,!0),N(ir,K.movements.length===100),N(mn,X.data,!0),N(v,d(Y).trim()?_i(d(P),d(Y)):d(P).filter(q=>q.active),!0)}catch(k){Mt(k)}}async function zl(){try{N(A,await Fm(),!0)}catch(k){Mt(k)}}async function Wr(){N(pn,void 0);try{const k=await bh();N(pt,k.movements,!0),N(pn,k.cursor,!0),N(ir,k.movements.length===100)}catch(k){Mt(k)}}async function Bl(){if(!(!d(pn)||d(Fn))){N(Fn,!0);try{const k=await bh(void 0,d(pn));N(pt,[...d(pt),...k.movements],!0),N(pn,k.cursor,!0),N(ir,k.movements.length===100)}catch(k){Mt(k)}finally{N(Fn,!1)}}}async function jl(k){k.preventDefault(),N(w,!0),Rn();try{await TC(d(p).trim(),d(m)),N(p,""),N(m,"")}catch(U){Mt(U)}finally{N(w,!1)}}async function fa(k){k.preventDefault(),N(w,!0),Rn();try{await IC(d(g).trim(),d(T))}catch(U){Mt(U)}finally{N(w,!1)}}async function ju(){if(!d(g).trim()){N(S,"Informe o e-mail administrativo para recuperar a senha.");return}N(w,!0);try{await NC(d(g).trim()),N(ve,"Enviamos as instruções de recuperação para o e-mail.")}catch(k){Mt(k)}finally{N(w,!1)}}async function so(){await $m(),N(W,null),N(c,"overview"),Rn()}async function pa(k){if(k.preventDefault(),!(!d(W)||d(Xn)<=0)){if(d(Vt)==="withdrawal"&&d(Xn)>d(W).quantity){N(S,"Não há quantidade suficiente para essa retirada.");return}N(w,!0),Rn();try{const U=JSON.stringify([d(W).id,d(Vt),d(Xn),d(vs).trim()]);U!==d(en)&&(N(en,U,!0),N(Er,crypto.randomUUID(),!0));const K=await Um({itemId:d(W).id,movementType:d(Vt),quantity:d(Xn),reason:d(vs).trim(),idempotencyKey:d(Er)});N(Er,""),N(en,""),N(ve,d(Vt)==="entry"?"Entrada registrada.":"Retirada registrada.",!0),N(Xn,1),N(vs,""),await Bt(),N(W,{...d(W),quantity:K.data.quantityAfter},!0);const X=d(v).find(q=>{var Ee;return q.id===((Ee=d(W))==null?void 0:Ee.id)});X&&N(W,X,!0),d(a)==="admin"&&await Wr()}catch(U){Mt(U)}finally{N(w,!1)}}}function ma(){N(se,i(),!0),N(gi,crypto.randomUUID(),!0),N(Un,!1),N(Sn,[],!0),N(hr,!0)}function bs(k){var U,K,X,q;N(se,{name:k.name,code:k.code,description:k.description,category:k.category,itemType:k.itemType,trackingMode:k.trackingMode,unit:k.unit,quantity:k.quantity,minimumStock:k.minimumStock,rackNumber:k.rackNumber,shelfNumber:k.shelfNumber,locationNote:k.locationNote,imageUrl:k.imageUrl,imageUrls:(U=k.imageUrls)!=null&&U.length?[...k.imageUrls]:k.imageUrl?[k.imageUrl]:[],imageObjectKeys:((K=k.imageObjectKeys)==null?void 0:K.length)===(((X=k.imageUrls)==null?void 0:X.length)??0)?[...k.imageObjectKeys]:((q=k.imageUrls)!=null&&q.length?k.imageUrls:k.imageUrl?[k.imageUrl]:[]).map(()=>""),imageObjectKey:k.imageObjectKey,customFields:k.customFields.map(Ee=>({...Ee})),active:k.active},!0),N(gi,k.id,!0),N(Un,!0),N(Sn,[],!0),N(jr,0),N(W,null),N(hr,!0)}function qi(k){N(W,k,!0),N(jr,0),Rn(),window.history.pushState({inventoryItemId:k.id},"",`#item-${encodeURIComponent(k.id)}`)}function oo(k){var K,X;if((K=k.state)!=null&&K.imageZoom&&d(W)){N(ys,!0);return}N(ys,!1),N(sr,1);const U=(X=k.state)==null?void 0:X.inventoryItemId;if(typeof U=="string"){N(W,[...d(v),...d(P)].find(q=>q.id===U)??null,!0);return}N(W,null)}function ga(){!d(W)||!jt(d(W)).length||(N(sr,1),N(ys,!0),window.history.pushState({imageZoom:!0},"",`${window.location.pathname}${window.location.search}#zoom`))}function Hr(){d(ys)&&window.history.back()}function _a(k){N(sr,Math.min(4,Math.max(1,d(sr)+k)),!0)}function ao(){if(d(se).customFields.length>=30){N(S,"Limite de 30 informações adicionais por item.");return}d(se).customFields=[...d(se).customFields,{id:crypto.randomUUID(),label:"",value:""}]}async function Wl(k){if(k.preventDefault(),Rn(),d(se).customFields.some(q=>!q.label.trim()||!q.value.trim())){N(S,"Preencha o nome e o valor de cada informação adicional ou remova o campo vazio.");return}N(w,!0);const U=[...d(se).imageObjectKeys],K=[];let X=!1;try{if(d(se).imageUrls.length+d(Sn).length>6)throw new Error("Cada item pode ter até 6 imagens.");const q=[...d(se).imageUrls],Ee=[...d(se).imageObjectKeys];for(let be=0;be<q.length;be++)if(q[be].startsWith("data:image/")){const Te=await PC(q[be],d(gi));q[be]=Te.imageUrl,Ee[be]=Te.imageObjectKey,K.push(Te.imageObjectKey)}const Pe=[],Ie=[];for(const be of d(Sn)){const Te=await tw(be,d(gi));Pe.push(Te.imageUrl),Ie.push(Te.imageObjectKey),K.push(Te.imageObjectKey)}d(se).imageUrls=[...q,...Pe],d(se).imageObjectKeys=[...Ee,...Ie],await SC({...d(se),itemId:d(gi),isUpdate:d(Un)}),X=!0,N(hr,!1),N(ve,d(Un)?"Alterações do item salvas.":"Peça cadastrada com sucesso.",!0),d(a)==="admin"?await As():(N(Y,""),await Bt(""));const ue=U.filter(be=>be&&!d(se).imageObjectKeys.includes(be));await vd(ue)}catch(q){if(!X&&K.length)try{await vd(K)}catch{Mt(new Error("Não foi possível salvar o item nem limpar as imagens temporárias do R2."));return}X&&N(ve,""),Mt(X?new Error(`O item foi salvo, mas não foi possível limpar as imagens removidas do R2: ${q instanceof Error?q.message:"erro desconhecido"}`):q)}finally{N(w,!1)}}function Ss(k){d(se).imageUrls=d(se).imageUrls.filter((U,K)=>K!==k),d(se).imageObjectKeys=d(se).imageObjectKeys.filter((U,K)=>K!==k)}function Hl(k){N(Sn,d(Sn).filter((U,K)=>K!==k),!0)}async function gn(k){var U;if(window.confirm(`Excluir "${k.name}"? O histórico de movimentações será mantido.`)){N(w,!0),Rn();try{await kC(k.id),((U=d(W))==null?void 0:U.id)===k.id&&N(W,null),N(ve,"Peça excluída.")}catch(K){Mt(K)}finally{d(a)==="admin"?await As():await Bt(""),N(w,!1)}}}function Gl(){N(kn,{name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0},!0),N(ws,""),N(Es,!0),N(mi,!0)}function Rs(k){N(kn,{name:k.name,matricula:k.matricula,password:"",active:k.active,canAdd:k.canAdd,canWithdraw:k.canWithdraw},!0),N(ws,k.id,!0);const U=`${k.matricula.toLowerCase()}@staff.estoquearmazem.invalid`;N(Es,k.loginEmail!==U),N(mi,!0)}async function Cs(k){k.preventDefault(),N(w,!0),Rn();try{await RC({...d(kn),...d(ws)?{employeeId:d(ws)}:{}}),N(mi,!1),N(ve,"Cadastro do funcionário salvo."),await zl()}catch(U){Mt(U)}finally{N(w,!1)}}function Kl(k,U){N(Zn,k,!0),N(dr,U,!0),N(Br,1),N(Fi,""),Rn(),N(Li,!0)}async function Wu(k){if(k.preventDefault(),!!d(Zn)){if(d(dr)==="withdrawal"&&d(Br)>d(Zn).quantity){N(S,"Não há quantidade suficiente para essa retirada.");return}N(w,!0),Rn();try{await Um({itemId:d(Zn).id,movementType:d(dr),quantity:d(Br),reason:d(Fi).trim(),idempotencyKey:crypto.randomUUID()}),N(Li,!1),N(ve,"Movimentação administrativa registrada no histórico."),await As()}catch(U){Mt(U)}finally{N(w,!1)}}}function Mt(k){const U=k,K=U.message??"",X=U.code??"",q=X.replace(/^firestore\//,"").split("/").at(-1)??"",Ee=/index/i.test(K)&&/require|create it here/i.test(K),Pe=q==="permission-denied"||/missing or insufficient permissions/i.test(K);if(N(L,Gu(K)||(Ee?Hu():""),!0),N($,Pe?lo():"",!0),N(B,""),N(re,""),d(L)){N(S,"Esta consulta precisa de um índice do Firestore. Crie o índice pelo link abaixo.");return}const Ie={"auth/invalid-credential":"E-mail ou senha incorretos.","auth/network-request-failed":"Sem conexão com o servidor. Movimentações exigem conexão ativa.","permission-denied":"O Firestore bloqueou a operação. Mesmo com o perfil ADM ativo, as regras publicadas precisam permitir esta ação. Publique o arquivo firestore.rules no projeto Firebase usado pelo aplicativo.","failed-precondition":/index/i.test(K)?"Esta consulta precisa de um índice do Firestore. Abra a página de índices pelo link abaixo.":K},ue=Ie[X]??Ie[q]??(q?Ie[`auth/${q}`]:void 0);N(S,ue??(K||"Ocorreu um erro. Tente novamente."),!0)}function Hu(){return""}function Gu(k){const U=k.match(/https:\/\/console\.firebase\.google\.com\/[^\s"'<>]+/);if(!U)return"";const K=U[0].replace(/[),.;\]]+$/,"");try{const X=new URL(K);return X.hostname!=="console.firebase.google.com"||!X.pathname.includes("/firestore/indexes")?"":X.toString()}catch{return""}}function lo(){return""}function Ql(k){return""}function Rn(){N(S,""),N(L,""),N($,""),N(B,""),N(re,""),N(ve,"")}function zi(k){return k.rackNumber&&k.shelfNumber?`E-${k.rackNumber.padStart(2,"0")} / P-${k.shelfNumber.padStart(2,"0")}`:"LOCALIZAÇÃO NÃO CADASTRADA"}function jt(k){var U;return(U=k.imageUrls)!=null&&U.length?k.imageUrls:k.imageUrl?[k.imageUrl]:[]}function Yl(k){return{piece:"Peça",component:"Componente",tool:"Ferramenta",machine:"Máquina"}[k]}function Jl(k){return{entry:"Entrada",withdrawal:"Retirada",item_created:"Item cadastrado",item_deleted:"Item excluído"}[k]}function or(k){return k.quantity<=0?"empty":k.quantity<=k.minimumStock?"low":"normal"}function va(k){return k?new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short"}).format(new Date(k*1e3)):"Agora"}function Xl(k){var X;const U=(X=k.createdAt)!=null&&X.seconds?new Date(k.createdAt.seconds*1e3):new Date,K=`${U.getFullYear()}-${String(U.getMonth()+1).padStart(2,"0")}-${String(U.getDate()).padStart(2,"0")}`;return(!d($i)||K>=d($i))&&(!d(Ts)||K<=d(Ts))}let ya=On(()=>d(pt).filter(k=>Is(`${k.employeeNameSnapshot} ${k.matriculaSnapshot} ${k.itemNameSnapshot} ${k.itemCode} ${k.movementType}`).includes(Is(d(da)))&&(d(Ui)==="all"||k.movementType===d(Ui))&&Xl(k))),Ku=On(()=>d(mn).stockOutCount),co=On(()=>d(mn).lowStockCount);var wa=jP();$E("1n46o8q",k=>{var U=DC();gu(()=>{Sg.title="Controle de Estoque"}),G(k,U)});var uo=er(wa);{var Ps=k=>{var U=UC(),K=I(U),X=I(K),q=I(X);vo(q,{size:25,strokeWidth:1.8}),G(k,U)},vi=k=>{var U=jC(),K=I(U),X=I(K);{var q=Se=>{Kf(Se,{size:19})},Ee=Se=>{dh(Se,{size:19})};de(X,Se=>{d(h)?Se(q):Se(Ee,-1)})}var Pe=y(K,2),Ie=I(Pe),ue=I(Ie);vo(ue,{size:25,strokeWidth:1.8});var be=y(Ie,4),Te=J(be,!0),nt=y(be,2),$e=J(nt,!0),ke=y(nt,2);{var it=Se=>{var qe=$C(),Ae=y(I(qe),2),ie=I(Ae);DT(ie,{size:19});var Ce=y(ie),Re=y(Ae,4),st=I(Re);dh(st,{size:18});var at=y(st),he=y(Re,2),xe=I(he),lt=y(he,2);fe(()=>{he.disabled=d(w),H(xe,`${d(w)?"VALIDANDO...":"ENTRAR"} `)}),po("submit",qe,fa),vt(Ce,()=>d(g),xt=>N(g,xt)),vt(at,()=>d(T),xt=>N(T,xt)),ne("click",lt,ju),G(Se,qe)},Et=Se=>{var qe=qC(),Ae=y(I(qe),2),ie=I(Ae);Oa(ie,{size:19,"aria-hidden":"true"});var Ce=y(ie),Re=y(Ae,4),st=I(Re);dh(st,{size:18});var at=y(st),he=y(Re,2),xe=I(he);fe(lt=>{he.disabled=lt,H(xe,`${d(w)?"VALIDANDO...":"ACESSAR"} `)},[()=>d(w)||!d(p).trim()]),po("submit",qe,jl),vt(Ce,()=>d(p),lt=>N(p,lt)),vt(at,()=>d(m),lt=>N(m,lt)),G(Se,qe)};de(ke,Se=>{d(h)?Se(it):Se(Et,-1)})}var Tt=y(ke,2);{var $t=Se=>{var qe=gc(),Ae=er(qe),ie=J(Ae,!0),Ce=y(Ae);t(Ce),fe(()=>H(ie,d(S))),G(Se,qe)};de(Tt,Se=>{d(S)&&Se($t)})}var Pt=y(Tt,2);{var It=Se=>{var qe=zC(),Ae=J(qe,!0);fe(()=>H(Ae,d(ve))),G(Se,qe)};de(Pt,Se=>{d(ve)&&Se(It)})}var tn=y(Pt,2);{var nn=Se=>{var qe=BC();G(Se,qe)};de(tn,Se=>{ew||Se(nn)})}fe(()=>{H(Te,d(h)?`ACESSO
ADMINISTRATIVO`:`CONTROLE
DE ESTOQUE`),H($e,d(h)?"Entre com sua conta administrativa.":"Identifique-se para consultar os materiais.")}),ne("click",K,()=>{N(h,!d(h)),Rn()}),G(k,U)},Ea=k=>{var U=sP(),K=I(U),X=I(K),q=I(X);vo(q,{size:22});var Ee=y(X,2),Pe=I(Ee);let Ie;var ue=I(Pe);mo(ue,{size:20});var be=y(Pe,2);let Te;var nt=I(be);LT(nt,{size:20});var $e=y(be,2);let ke;var it=I($e);VT(it,{size:20});var Et=y($e,2);let Tt;var $t=I(Et);Qf($t,{size:20});var Pt=y(Ee,2),It=I(Pt);fh(It,{size:19});var tn=y(K,2),nn=I(tn),Se=I(nn),qe=y(I(Se)),Ae=J(qe,!0),ie=y(Se,2),Ce=I(ie);RT(Ce,{size:17});var Re=y(Ce,2),st=I(Re);fh(st,{size:17});var at=y(nn,2);{var he=dt=>{var St=zm(),mt=er(St),gt=I(mt);hh(gt,{size:18});var Le=y(gt),Xe=J(Le,!0),Ke=y(Le),pe=I(Ke);ji(pe,{size:17});var ut=y(mt);t(ut),fe(()=>H(Xe,d(S))),ne("click",Ke,Rn),G(dt,St)};de(at,dt=>{d(S)&&dt(he)})}var xe=y(at,2);{var lt=dt=>{var St=Bm(),mt=I(St);Na(mt,{size:18});var gt=y(mt,1,!0),Le=y(gt),Xe=I(Le);ji(Xe,{size:17}),fe(()=>H(gt,d(ve))),ne("click",Le,()=>N(ve,"")),G(dt,St)};de(xe,dt=>{d(ve)&&dt(lt)})}var xt=y(xe,2);{var _n=dt=>{var St=QC(),mt=I(St),gt=I(mt),Le=y(I(gt)),Xe=J(Le,!0),Ke=y(Le,2);mo(Ke,{size:20});var pe=y(gt,2),ut=y(I(pe)),At=J(ut,!0),kt=y(ut,2);vo(kt,{size:20});var Wt=y(pe,2),vn=y(I(Wt)),Ht=J(vn,!0),yn=y(vn,2);hh(yn,{size:20});var Ze=y(Wt,2),Fe=y(I(Ze)),wn=J(Fe,!0),Lt=y(Fe,2);ac(Lt,{size:20});var Dn=y(Ze,2),rn=y(I(Dn)),sn=J(rn,!0),En=y(rn,2);Qf(En,{size:20});var He=y(Dn,2),bt=y(I(He)),on=J(bt,!0),$n=y(bt,2);Da($n,{size:20});var Z=y(He,2),Ne=y(I(Z)),Nt=J(Ne,!0),Rt=y(Ne,2);ac(Rt,{size:20});var Gt=y(mt,2),Tn=I(Gt),ot=y(I(Tn)),Ue=y(I(ot));lc(Ue,{size:16});var Ge=y(Tn,2);{var Qe=ae=>{var et=HC(),Ft=I(et),an=y(I(Ft));Nr(an,21,()=>d(P).filter(ht=>ht.active&&ht.quantity<=ht.minimumStock).slice(0,10),ht=>ht.id,(ht,ln)=>{var Gr=WC(),nc=I(Gr),ba=I(nc),rc=J(ba,!0),ic=y(nc),ye=J(ic,!0),_e=y(ic),_t=J(_e,!0),Kt=y(_e),qn=I(Kt);let zn;var ks=J(qn);fe(Sa=>{H(rc,d(ln).name),H(ye,d(ln).code),H(_t,Sa),zn=In(qn,1,"",null,zn,{"danger-text":d(ln).quantity===0}),H(ks,`${d(ln).quantity??""} ${d(ln).unit??""}`)},[()=>zi(d(ln))]),ne("click",ba,()=>bs(d(ln))),G(ht,Gr)}),G(ae,et)},o=On(()=>d(P).filter(ae=>ae.active&&ae.quantity<=ae.minimumStock).length),u=ae=>{var et=GC();G(ae,et)};de(Ge,ae=>{d(o)?ae(Qe):ae(u,-1)})}var f=y(Gt,2),_=I(f),O=y(I(_)),V=y(I(O));lc(V,{size:16});var z=y(_,2);{var ze=ae=>{{let et=On(()=>d(pt).slice(0,5));r(ae,()=>d(et))}},Ct=ae=>{var et=KC(),Ft=y(I(et));lc(Ft,{size:16}),ne("click",et,Wr),G(ae,et)};de(z,ae=>{d(pt).length?ae(ze):ae(Ct,-1)})}fe(()=>{H(Xe,d(mn).itemCount),H(At,d(mn).activeItemCount),H(Ht,d(Ku)),H(wn,d(co)),H(sn,d(mn).movementCount),H(on,d(mn).todayEntries),H(Nt,d(mn).todayWithdrawals)}),ne("click",ot,()=>N(c,"items")),ne("click",O,()=>N(c,"movements")),G(dt,St)},Tr=dt=>{var St=ZC(),mt=I(St),gt=y(I(mt)),Le=I(gt);go(Le,{size:18});var Xe=y(mt,2),Ke=I(Xe),pe=I(Ke);Oa(pe,{size:19});var ut=y(pe),At=y(Ke),kt=I(At);_o(kt,{size:17});var Wt=y(kt),vn=y(Xe,2),Ht=I(vn),yn=y(I(Ht));Nr(yn,21,()=>d(P).filter(Ze=>(!d(Y).trim()||_i([Ze],d(Y)).length)&&(!d(b)||`${Ze.rackNumber} ${Ze.shelfNumber}`.toLowerCase().includes(d(b).toLowerCase()))),Ze=>Ze.id,(Ze,Fe)=>{var wn=JC(),Lt=I(wn),Dn=I(Lt),rn=I(Dn);{var sn=an=>{var ht=jm();fe(ln=>Qt(ht,"src",ln),[()=>jt(d(Fe))[0]]),G(an,ht)},En=On(()=>jt(d(Fe)).length),He=an=>{var ht=YC(),ln=I(ht);mo(ln,{size:18}),G(an,ht)};de(rn,an=>{d(En)?an(sn):an(He,-1)})}var bt=y(rn),on=I(bt),$n=J(on,!0),Z=y(on),Ne=J(Z,!0),Nt=y(Lt),Rt=J(Nt,!0),Gt=y(Nt),Tn=J(Gt,!0),ot=y(Gt),Ue=J(ot),Ge=y(ot),Qe=I(Ge);let o;var u=J(Qe,!0),f=y(Ge),_=I(f),O=I(_),V=I(O);Da(V,{size:17});var z=y(O),ze=I(z);ac(ze,{size:17});var Ct=y(z),ae=I(Ct);_o(ae,{size:18});var et=y(Ct),Ft=I(et);Ds(Ft,{size:17}),fe((an,ht,ln,Gr)=>{H($n,d(Fe).name),H(Ne,d(Fe).category||"Sem categoria"),H(Rt,d(Fe).code),H(Tn,an),H(Ue,`${d(Fe).quantity??""} ${d(Fe).unit??""}`),o=In(Qe,1,"status-pill",null,o,{"status-empty":ht,"status-low":ln}),H(u,Gr),et.disabled=d(w)},[()=>zi(d(Fe)),()=>or(d(Fe))==="empty",()=>or(d(Fe))==="low",()=>d(Fe).active?or(d(Fe))==="empty"?"SEM ESTOQUE":or(d(Fe))==="low"?"ESTOQUE BAIXO":"NORMAL":"INATIVO"]),ne("click",O,()=>Kl(d(Fe),"entry")),ne("click",z,()=>Kl(d(Fe),"withdrawal")),ne("click",Ct,()=>bs(d(Fe))),ne("click",et,()=>gn(d(Fe))),G(Ze,wn)},Ze=>{var Fe=XC();G(Ze,Fe)}),ne("click",gt,ma),vt(ut,()=>d(Y),Ze=>N(Y,Ze)),vt(Wt,()=>d(b),Ze=>N(b,Ze)),G(dt,St)},fr=dt=>{var St=nP(),mt=I(St),gt=y(I(mt)),Le=I(gt);go(Le,{size:18});var Xe=y(mt,2),Ke=I(Xe),pe=y(I(Ke));Nr(pe,21,()=>d(A),ut=>ut.id,(ut,At)=>{var kt=eP(),Wt=I(kt),vn=I(Wt),Ht=J(vn,!0),yn=y(Wt),Ze=J(yn,!0),Fe=y(yn),wn=J(Fe,!0),Lt=y(Fe),Dn=J(Lt,!0),rn=y(Lt),sn=I(rn);let En;var He=J(sn,!0),bt=y(rn),on=I(bt),$n=I(on);_o($n,{size:18}),fe(()=>{H(Ht,d(At).name),H(Ze,d(At).matricula),H(wn,d(At).canAdd?"Permitido":"Não permitido"),H(Dn,d(At).canWithdraw?"Permitido":"Não permitido"),En=In(sn,1,"status-pill",null,En,{"status-empty":!d(At).active}),H(He,d(At).active?"ATIVO":"DESATIVADO")}),ne("click",on,()=>Rs(d(At))),G(ut,kt)},ut=>{var At=tP();G(ut,At)}),ne("click",gt,Gl),G(dt,St)},ct=dt=>{var St=iP(),mt=y(I(St),2),gt=I(mt),Le=I(gt);Oa(Le,{size:19});var Xe=y(Le),Ke=y(gt),pe=I(Ke);pe.value=pe.__value="all";var ut=y(pe);ut.value=ut.__value="entry";var At=y(ut);At.value=At.__value="withdrawal";var kt=y(At);kt.value=kt.__value="item_created";var Wt=y(kt);Wt.value=Wt.__value="item_deleted",Tc(Ke);var vn=y(Ke),Ht=y(I(vn)),yn=y(vn),Ze=y(I(yn)),Fe=y(yn),wn=y(I(Fe));uh(wn,{size:16});var Lt=y(mt,2);{var Dn=He=>{r(He,()=>d(ya))},rn=He=>{var bt=rP();G(He,bt)};de(Lt,He=>{d(ya).length?He(Dn):He(rn,-1)})}var sn=y(Lt,2);{var En=He=>{var bt=Wm(),on=I(bt),$n=y(on);uh($n,{size:18}),fe(()=>{bt.disabled=d(Fn),H(on,`${d(Fn)?"CARREGANDO...":"CARREGAR MAIS MOVIMENTAÇÕES"} `)}),ne("click",bt,Bl),G(He,bt)};de(sn,He=>{d(ir)&&He(En)})}vt(Xe,()=>d(da),He=>N(da,He)),oh(Ke,()=>d(Ui),He=>N(Ui,He)),vt(Ht,()=>d($i),He=>N($i,He)),vt(Ze,()=>d(Ts),He=>N(Ts,He)),ne("click",Fe,Wr),G(dt,St)};de(xt,dt=>{d(c)==="overview"?dt(_n):d(c)==="items"?dt(Tr,1):d(c)==="employees"?dt(fr,2):dt(ct,-1)})}fe(()=>{Ie=In(Pe,1,"",null,Ie,{active:d(c)==="overview"}),Te=In(be,1,"",null,Te,{active:d(c)==="items"}),ke=In($e,1,"",null,ke,{active:d(c)==="employees"}),Tt=In(Et,1,"",null,Tt,{active:d(c)==="movements"}),H(Ae,d(c)==="overview"?"Visão geral":d(c)==="items"?"Itens do estoque":d(c)==="employees"?"Funcionários":"Movimentações")}),ne("click",Pe,()=>N(c,"overview")),ne("click",be,()=>N(c,"items")),ne("click",$e,()=>N(c,"employees")),ne("click",Et,()=>N(c,"movements")),ne("click",Pt,so),ne("click",Re,so),G(k,U)},Qu=k=>{var U=RP(),K=I(U),X=I(K),q=I(X),Ee=I(q);vo(Ee,{size:21});var Pe=y(q),Ie=y(I(Pe)),ue=J(Ie,!0),be=y(X,2),Te=I(be),nt=I(Te);go(nt,{size:18});var $e=y(Te,2),ke=I($e),it=J(ke),Et=y(ke),Tt=I(Et);fh(Tt,{size:18});var $t=y(K,2);{var Pt=Ae=>{var ie=zm(),Ce=er(ie),Re=I(Ce);hh(Re,{size:18});var st=y(Re),at=J(st,!0),he=y(st),xe=I(he);ji(xe,{size:17});var lt=y(Ce);t(lt),fe(()=>H(at,d(S))),ne("click",he,Rn),G(Ae,ie)};de($t,Ae=>{d(S)&&Ae(Pt)})}var It=y($t,2);{var tn=Ae=>{var ie=Bm(),Ce=I(ie);Na(Ce,{size:18});var Re=y(Ce,1,!0),st=y(Re),at=I(st);ji(at,{size:17}),fe(()=>H(Re,d(ve))),ne("click",st,()=>N(ve,"")),G(Ae,ie)};de(It,Ae=>{d(ve)&&Ae(tn)})}var nn=y(It,2);{var Se=Ae=>{var ie=vP(),Ce=I(ie),Re=I(Ce);Kf(Re,{size:18});var st=y(Ce,2),at=I(st),he=I(at),xe=I(he);{var lt=ye=>{var _e=oP(),_t=I(_e),Kt=y(_t),qn=I(Kt);Oa(qn,{size:16}),fe(zn=>{Qt(_t,"src",zn),Qt(_t,"alt",d(W).name)},[()=>jt(d(W))[d(jr)]??jt(d(W))[0]]),ne("click",_e,ga),G(ye,_e)},xt=On(()=>jt(d(W)).length),_n=ye=>{var _e=aP(),_t=I(_e);mo(_t,{size:44}),G(ye,_e)};de(xe,ye=>{d(xt)?ye(lt):ye(_n,-1)})}var Tr=y(he);{var fr=ye=>{var _e=cP();Nr(_e,21,()=>jt(d(W)),Ec,(_t,Kt,qn)=>{var zn=lP();Qt(zn,"aria-label",`Exibir imagem ${qn+1}`);let ks;var Sa=J(zn);fe(()=>{ks=In(zn,1,"",null,ks,{active:d(jr)===qn}),Qt(Sa,"src",d(Kt))}),ne("click",zn,()=>{N(jr,qn,!0),N(sr,1)}),G(_t,zn)}),G(ye,_e)},ct=On(()=>jt(d(W)).length>1);de(Tr,ye=>{d(ct)&&ye(fr)})}var dt=y(at,2),St=I(dt),mt=I(St),gt=I(mt),Le=J(gt),Xe=y(gt),Ke=J(Xe,!0),pe=y(mt),ut=I(pe);let At;var kt=J(ut,!0),Wt=y(ut),vn=I(Wt);_o(vn,{size:18});var Ht=y(Wt),yn=I(Ht);Ds(yn,{size:17});var Ze=y(St,2),Fe=I(Ze),wn=y(I(Fe)),Lt=I(wn),Dn=y(Lt),rn=J(Dn,!0),sn=y(Fe),En=y(I(sn)),He=J(En,!0),bt=y(sn),on=y(I(bt)),$n=J(on,!0),Z=y(bt),Ne=y(I(Z)),Nt=J(Ne,!0),Rt=y(Z,2);{var Gt=ye=>{var _e=uP(),_t=y(I(_e)),Kt=J(_t,!0);fe(()=>H(Kt,d(W).description)),G(ye,_e)};de(Rt,ye=>{d(W).description&&ye(Gt)})}var Tn=y(Rt,2);{var ot=ye=>{var _e=hP(),_t=y(I(_e)),Kt=J(_t,!0);fe(()=>H(Kt,d(W).locationNote)),G(ye,_e)};de(Tn,ye=>{d(W).locationNote&&ye(ot)})}var Ue=y(Ze,2);{var Ge=ye=>{var _e=fP(),_t=y(I(_e));Nr(_t,21,()=>d(W).customFields,Kt=>Kt.id,(Kt,qn)=>{var zn=dP(),ks=I(zn),Sa=J(ks,!0),nw=y(ks),rw=J(nw,!0);fe(()=>{H(Sa,d(qn).label),H(rw,d(qn).value)}),G(Kt,zn)}),G(ye,_e)};de(Ue,ye=>{d(W).customFields.length&&ye(Ge)})}var Qe=y(Ue,2),o=y(I(Qe),2),u=I(o);{var f=ye=>{var _e=pP();let _t;var Kt=I(_e);Yf(Kt,{size:17}),fe(()=>_t=In(_e,1,"",null,_t,{chosen:d(Vt)==="withdrawal"})),ne("click",_e,()=>N(Vt,"withdrawal")),G(ye,_e)};de(u,ye=>{var _e;(d(a)!=="employee"||(_e=d(l))!=null&&_e.canWithdraw)&&ye(f)})}var _=y(u,2);{var O=ye=>{var _e=mP();let _t;var Kt=I(_e);go(Kt,{size:17}),fe(()=>_t=In(_e,1,"",null,_t,{chosen:d(Vt)==="entry"})),ne("click",_e,()=>N(Vt,"entry")),G(ye,_e)};de(_,ye=>{var _e;(d(a)!=="employee"||(_e=d(l))!=null&&_e.canAdd)&&ye(O)})}var V=y(o,2);{var z=ye=>{var _e=gP();G(ye,_e)};de(V,ye=>{var _e,_t;d(a)==="employee"&&!((_e=d(l))!=null&&_e.canAdd)&&!((_t=d(l))!=null&&_t.canWithdraw)&&ye(z)})}var ze=y(V,2),Ct=I(ze),ae=y(I(Ct)),et=y(Ct),Ft=y(I(et),2),an=y(ze,2),ht=y(I(an)),ln=J(ht),Gr=y(ht);{var nc=ye=>{var _e=_P(),_t=y(er(_e),2),Kt=J(_t);fe(qn=>H(Kt,`${qn??""} ${d(W).unit??""}`),[()=>Math.max(0,d(W).quantity+(d(Vt)==="entry"?Number(d(Xn)):-Number(d(Xn))))]),G(ye,_e)};de(Gr,ye=>{d(Xn)>0&&ye(nc)})}var ba=y(an,2),rc=I(ba),ic=y(rc);lc(ic,{size:18}),fe((ye,_e,_t,Kt)=>{var qn,zn;H(Le,`${d(W).code??""} · ${(d(W).category||"MATERIAL")??""}`),H(Ke,d(W).name),At=In(ut,1,"status-pill",null,At,{"status-empty":ye,"status-low":_e}),H(kt,_t),Ht.disabled=d(w),H(Lt,d(W).quantity),H(rn,d(W).unit),H(He,d(W).rackNumber||"Não cadastrada"),H($n,d(W).shelfNumber||"Não cadastrada"),H(Nt,Kt),H(ln,`${d(W).quantity??""} ${d(W).unit??""}`),ba.disabled=d(w)||d(Xn)<1||d(a)==="employee"&&!((qn=d(l))!=null&&qn.canAdd)&&!((zn=d(l))!=null&&zn.canWithdraw)||d(Vt)==="withdrawal"&&d(Xn)>d(W).quantity,H(rc,`${d(w)?"REGISTRANDO...":d(Vt)==="entry"?"CONFIRMAR ENTRADA":"CONFIRMAR RETIRADA"} `)},[()=>or(d(W))==="empty",()=>or(d(W))==="low",()=>or(d(W))==="empty"?"SEM ESTOQUE":or(d(W))==="low"?"ESTOQUE BAIXO":"NORMAL",()=>Yl(d(W).itemType)]),ne("click",Ce,()=>{window.history.back(),Rn()}),ne("click",Wt,()=>bs(d(W))),ne("click",Ht,()=>gn(d(W))),po("submit",Qe,pa),vt(ae,()=>d(Xn),ye=>N(Xn,ye)),vt(Ft,()=>d(vs),ye=>N(vs,ye)),G(Ae,ie)},qe=Ae=>{var ie=SP(),Ce=I(ie),Re=y(I(Ce)),st=J(Re),at=y(Ce,2),he=I(at);Oa(he,{size:21});var xe=y(he),lt=y(at,2),xt=I(lt),_n=I(xt);_o(_n,{size:17});var Tr=y(_n),fr=y(lt,2);{var ct=Le=>{var Xe=AP();Nr(Xe,21,()=>d(v).filter(Ke=>!d(b)||`${Ke.rackNumber} ${Ke.shelfNumber}`.toLowerCase().includes(d(b).toLowerCase())),Ke=>Ke.id,(Ke,pe)=>{var ut=IP();let At;var kt=I(ut),Wt=I(kt),vn=I(Wt);{var Ht=Ue=>{var Ge=jm();fe(Qe=>Qt(Ge,"src",Qe),[()=>jt(d(pe))[0]]),G(Ue,Ge)},yn=On(()=>jt(d(pe)).length),Ze=Ue=>{var Ge=yP(),Qe=I(Ge);mo(Qe,{size:25}),G(Ue,Ge)};de(vn,Ue=>{d(yn)?Ue(Ht):Ue(Ze,-1)})}var Fe=y(Wt,2),wn=I(Fe),Lt=I(wn),Dn=J(Lt,!0),rn=y(Lt);let sn;var En=y(wn),He=J(En,!0),bt=y(En),on=J(bt,!0),$n=y(bt),Z=I($n);let Ne;var Nt=I(Z);{var Rt=Ue=>{var Ge=AE("SEM ESTOQUE");G(Ue,Ge)},Gt=Ue=>{var Ge=wP(),Qe=er(Ge),o=y(Qe),u=J(o,!0);fe(()=>{H(Qe,`${d(pe).quantity??""} `),H(u,d(pe).unit)}),G(Ue,Ge)};de(Nt,Ue=>{d(pe).quantity===0?Ue(Rt):Ue(Gt,-1)})}var Tn=y(kt,2);{var ot=Ue=>{var Ge=TP(),Qe=I(Ge);{var o=V=>{var z=EP(),ze=I(z);Da(ze,{size:19}),fe(()=>Qt(z,"aria-label",`Adicionar ${d(pe).name} ao estoque`)),ne("click",z,()=>{qi(d(pe)),N(Vt,"entry")}),G(V,z)};de(Qe,V=>{var z;(z=d(l))!=null&&z.canAdd&&V(o)})}var u=y(Qe,2),f=I(u);_o(f,{size:16});var _=y(u,2),O=I(_);Ds(O,{size:16}),fe(()=>{Qt(u,"aria-label",`Editar ${d(pe).name}`),Qt(_,"aria-label",`Excluir ${d(pe).name}`),_.disabled=d(w)}),ne("click",u,()=>bs(d(pe))),ne("click",_,()=>gn(d(pe))),G(Ue,Ge)};de(Tn,Ue=>{d(a)==="employee"&&Ue(ot)})}fe((Ue,Ge,Qe)=>{At=In(ut,1,"inventory-card-row",null,At,{"has-item-actions":d(a)==="employee"}),H(Dn,d(pe).code),sn=In(rn,1,"status-mark",null,sn,{"mark-empty":Ue,"mark-low":Ge}),H(He,d(pe).name),H(on,Qe),Ne=In(Z,1,"",null,Ne,{"danger-text":d(pe).quantity===0})},[()=>or(d(pe))==="empty",()=>or(d(pe))==="low",()=>zi(d(pe))]),ne("click",kt,()=>qi(d(pe))),G(Ke,ut)}),G(Le,Xe)},dt=Le=>{var Xe=bP(),Ke=I(Xe);mo(Ke,{size:27}),G(Le,Xe)};de(fr,Le=>{d(v).length?Le(ct):Le(dt,-1)})}var St=y(fr,2);{var mt=Le=>{var Xe=Wm(),Ke=I(Xe),pe=y(Ke);uh(pe,{size:18}),fe(()=>{Xe.disabled=d(C),H(Ke,`${d(C)?"CARREGANDO...":"CARREGAR MAIS ITENS"} `)}),ne("click",Xe,Nn),G(Le,Xe)},gt=On(()=>d(R)&&!d(Y).trim());de(St,Le=>{d(gt)&&Le(mt)})}fe(()=>H(st,`${d(v).length??""} ${d(v).length===1?"resultado":"resultados"}`)),vt(xe,()=>d(Y),Le=>N(Y,Le)),vt(Tr,()=>d(b),Le=>N(b,Le)),G(Ae,ie)};de(nn,Ae=>{d(W)?Ae(Se):Ae(qe,-1)})}fe(()=>{var Ae,ie;H(ue,d(W)?"Detalhes do item":"Consulta de materiais"),H(it,`${((Ae=d(l))==null?void 0:Ae.name)??"Funcionário"??""} · ${((ie=d(l))==null?void 0:ie.matricula)??""}`)}),ne("click",Te,ma),ne("click",Et,so),G(k,U)},Zl=k=>{var U=kP(),K=I(U),X=I(K),q=I(X);vo(q,{size:25,strokeWidth:1.8});var Ee=y(X,4),Pe=J(Ee,!0),Ie=y(Ee,2);{var ue=Te=>{var nt=CP();G(Te,nt)},be=Te=>{var nt=PP(),$e=er(nt),ke=J($e,!0),it=y($e,2);t(it);var Et=y(it,2);fe(()=>H(ke,d(S)||"Não foi possível validar seu perfil. Tente novamente.")),ne("click",Et,so),G(Te,nt)};de(Ie,Te=>{d(D)?Te(ue):Te(be,-1)})}fe(()=>{Qt(K,"role",d(D)?"status":void 0),H(Pe,d(D)?`VALIDANDO
ACESSO`:`NÃO FOI POSSÍVEL
ABRIR O PAINEL`)}),G(k,U)};de(uo,k=>{d(D)&&!d(s)?k(Ps):d(s)?d(a)==="admin"?k(Ea,2):d(a)==="employee"?k(Qu,3):k(Zl,-1):k(vi,1)})}var Ta=y(uo,2);{var ec=k=>{var U=NP(),K=I(U),X=I(K),q=I(X),Ee=J(q),Pe=y(q,2),Ie=I(Pe),ue=y(Ie),be=J(ue),Te=y(ue),nt=y(Te),$e=I(nt);ji($e,{size:20});var ke=y(X,2),it=I(ke);let Et;fe((Tt,$t,Pt)=>{H(Ee,`${d(W).name??""} · Imagem ${d(jr)+1} de ${Tt??""}`),Ie.disabled=d(sr)<=1,H(be,`${$t??""}%`),Te.disabled=d(sr)>=4,Qt(it,"src",Pt),Qt(it,"alt",d(W).name),Et=Jg(it,"",Et,{transform:`scale(${d(sr)})`})},[()=>jt(d(W)).length,()=>Math.round(d(sr)*100),()=>jt(d(W))[d(jr)]??jt(d(W))[0]]),ne("click",U,Tt=>{Tt.target===Tt.currentTarget&&Hr()}),ne("click",Ie,()=>_a(-.5)),ne("click",Te,()=>_a(.5)),ne("click",nt,Hr),G(k,U)};de(Ta,k=>{d(ys)&&d(W)&&k(ec)})}var ho=y(Ta,2);{var Ia=k=>{var U=$P(),K=I(U),X=I(K),q=I(X),Ee=y(I(q)),Pe=J(Ee,!0),Ie=y(q),ue=I(Ie);ji(ue,{size:20});var be=y(X,2),Te=I(be),nt=I(Te),$e=y(I(nt)),ke=y(nt),it=y(I(ke)),Et=y(ke);{var Tt=Z=>{var Ne=DP(),Nt=y(I(Ne));vt(Nt,()=>d(se).category,Rt=>d(se).category=Rt),G(Z,Ne)};de(Et,Z=>{d(Un)&&Z(Tt)})}var $t=y(Et),Pt=y(I($t)),It=I(Pt);It.value=It.__value="piece";var tn=y(It);tn.value=tn.__value="component";var nn=y(tn);nn.value=nn.__value="tool";var Se=y(nn);Se.value=Se.__value="machine",Tc(Pt);var qe=y($t),Ae=y(I(qe)),ie=I(Ae);ie.value=ie.__value="UN";var Ce=y(ie);Ce.value=Ce.__value="M";var Re=y(Ce);{var st=Z=>{var Ne=OP(),Nt=J(Ne,!0),Rt={};fe(()=>{H(Nt,d(se).unit),Rt!==(Rt=d(se).unit)&&(Ne.value=(Ne.__value=Rt)??"")}),G(Z,Ne)};de(Re,Z=>{d(se).unit!=="UN"&&d(se).unit!=="M"&&Z(st)})}Tc(Ae);var at=y(qe),he=I(at),xe=y(he),lt=y(at),xt=y(I(lt)),_n=y(lt),Tr=y(I(_n)),fr=y(_n),ct=y(I(fr)),dt=y(fr),St=y(I(dt)),mt=y(dt),gt=I(mt),Le=J(gt),Xe=y(gt),Ke=I(Xe);kT(Ke,{size:19});var pe=y(Ke,1,!0),ut=y(pe),At=y(Xe);{var kt=Z=>{var Ne=xP(),Nt=I(Ne);Nr(Nt,17,()=>d(se).imageUrls,Ec,(Gt,Tn,ot)=>{var Ue=VP(),Ge=I(Ue);Qt(Ge,"alt",`Imagem ${ot+1} do item`);var Qe=y(Ge),o=I(Qe);Ds(o,{size:16}),fe(()=>{Qt(Ge,"src",d(Tn)),Qe.disabled=d(w)}),ne("click",Qe,()=>Ss(ot)),G(Gt,Ue)});var Rt=y(Nt);Nr(Rt,17,()=>d(Sn),Ec,(Gt,Tn,ot)=>{var Ue=MP(),Ge=I(Ue),Qe=J(Ge,!0),o=y(Ge),u=I(o);Ds(u,{size:16}),fe(()=>{H(Qe,d(Tn).name),o.disabled=d(w)}),ne("click",o,()=>Hl(ot)),G(Gt,Ue)}),G(Z,Ne)};de(At,Z=>{(d(se).imageUrls.length||d(Sn).length)&&Z(kt)})}var Wt=y(mt);{var vn=Z=>{var Ne=LP(),Nt=I(Ne);oc(Nt,()=>d(se).active,Rt=>d(se).active=Rt),G(Z,Ne)};de(Wt,Z=>{(d(a)==="admin"||d(Un))&&Z(vn)})}var Ht=y(Te,2),yn=I(Ht),Ze=y(I(yn)),Fe=I(Ze);go(Fe,{size:16});var wn=y(yn,2);Nr(wn,19,()=>d(se).customFields,Z=>Z.id,(Z,Ne,Nt)=>{var Rt=FP(),Gt=I(Rt),Tn=y(I(Gt)),ot=y(Gt),Ue=y(I(ot)),Ge=y(ot),Qe=I(Ge);Ds(Qe,{size:17}),vt(Tn,()=>d(Ne).label,o=>d(Ne).label=o),vt(Ue,()=>d(Ne).value,o=>d(Ne).value=o),ne("click",Ge,()=>d(se).customFields=d(se).customFields.filter((o,u)=>u!==d(Nt))),G(Z,Rt)});var Lt=y(wn,2);{var Dn=Z=>{var Ne=UP();G(Z,Ne)};de(Lt,Z=>{d(se).customFields.length||Z(Dn)})}var rn=y(Ht,2);{var sn=Z=>{var Ne=gc(),Nt=er(Ne),Rt=J(Nt,!0),Gt=y(Nt);t(Gt),fe(()=>H(Rt,d(S))),G(Z,Ne)};de(rn,Z=>{d(S)&&Z(sn)})}var En=y(rn,2),He=I(En),bt=y(He),on=I(bt),$n=y(on);Na($n,{size:17}),fe(()=>{H(Pe,d(Un)?"Editar item":d(a)==="employee"?"Cadastrar peça":"Novo item"),it.required=d(Un),it.readOnly=!d(Un),Qt(it,"placeholder",d(Un)?"":"Gerado automaticamente ao salvar"),H(he,d(Un)?"Quantidade atual (movimentações)":"Quantidade inicial"),xe.disabled=d(Un),H(Le,`Imagens do item (${d(se).imageUrls.length+d(Sn).length}/6)`),H(pe,d(Sn).length?`${d(Sn).length} imagem(ns) selecionada(s)`:"Adicionar imagens"),ut.disabled=d(se).imageUrls.length+d(Sn).length>=6,bt.disabled=d(w),H(on,`${d(w)?"SALVANDO...":d(Un)?"SALVAR ALTERAÇÕES":d(a)==="employee"?"CADASTRAR PEÇA":"SALVAR ITEM"} `)}),ne("click",U,Z=>{Z.target===Z.currentTarget&&N(hr,!1)}),ne("click",Ie,()=>N(hr,!1)),po("submit",be,Wl),vt($e,()=>d(se).name,Z=>d(se).name=Z),vt(it,()=>d(se).code,Z=>d(se).code=Z),oh(Pt,()=>d(se).itemType,Z=>d(se).itemType=Z),oh(Ae,()=>d(se).unit,Z=>d(se).unit=Z),vt(xe,()=>d(se).quantity,Z=>d(se).quantity=Z),vt(xt,()=>d(se).rackNumber,Z=>d(se).rackNumber=Z),vt(Tr,()=>d(se).shelfNumber,Z=>d(se).shelfNumber=Z),vt(ct,()=>d(se).locationNote,Z=>d(se).locationNote=Z),vt(St,()=>d(se).description,Z=>d(se).description=Z),ne("change",ut,Z=>{const Ne=Array.from(Z.currentTarget.files??[]);N(Sn,[...d(Sn),...Ne].slice(0,6-d(se).imageUrls.length),!0),Z.currentTarget.value=""}),ne("click",Ze,ao),ne("click",He,()=>N(hr,!1)),G(k,U)};de(ho,k=>{d(hr)&&k(Ia)})}var Aa=y(ho,2);{var tc=k=>{var U=zP(),K=I(U),X=I(K),q=I(X),Ee=y(I(q)),Pe=J(Ee,!0),Ie=y(q),ue=I(Ie);ji(ue,{size:20});var be=y(X,2),Te=I(be),nt=I(Te),$e=y(I(nt)),ke=y(nt),it=y(I(ke)),Et=y(ke,2);{var Tt=he=>{var xe=qP(),lt=y(I(xe));vt(lt,()=>d(kn).password,xt=>d(kn).password=xt),G(he,xe)};de(Et,he=>{d(Es)&&he(Tt)})}var $t=y(Et,2),Pt=I($t),It=y($t),tn=I(It),nn=y(It),Se=I(nn),qe=y(Te,2);{var Ae=he=>{var xe=gc(),lt=er(xe),xt=J(lt,!0),_n=y(lt);t(_n),fe(()=>H(xt,d(S))),G(he,xe)};de(qe,he=>{d(S)&&he(Ae)})}var ie=y(qe,2),Ce=I(ie),Re=y(Ce),st=I(Re),at=y(st);Na(at,{size:17}),fe(()=>{H(Pe,d(ws)?"Editar funcionário":"Novo funcionário"),it.disabled=!d(Es),Re.disabled=d(w),H(st,`${d(w)?"SALVANDO...":"SALVAR FUNCIONÁRIO"} `)}),ne("click",U,he=>{he.target===he.currentTarget&&N(mi,!1)}),ne("click",Ie,()=>N(mi,!1)),po("submit",be,Cs),vt($e,()=>d(kn).name,he=>d(kn).name=he),vt(it,()=>d(kn).matricula,he=>d(kn).matricula=he),oc(Pt,()=>d(kn).active,he=>d(kn).active=he),oc(tn,()=>d(kn).canAdd,he=>d(kn).canAdd=he),oc(Se,()=>d(kn).canWithdraw,he=>d(kn).canWithdraw=he),ne("click",Ce,()=>N(mi,!1)),G(k,U)};de(Aa,k=>{d(mi)&&k(tc)})}var Yu=y(Aa,2);{var Ju=k=>{var U=BP(),K=I(U),X=I(K),q=y(I(X)),Ee=I(q);ji(Ee,{size:20});var Pe=y(X,2),Ie=I(Pe),ue=I(Ie),be=J(ue,!0),Te=y(ue),nt=J(Te),$e=y(Ie,2),ke=I($e);let it;var Et=I(ke);Yf(Et,{size:17});var Tt=y(ke);let $t;var Pt=I(Tt);go(Pt,{size:17});var It=y($e,2),tn=I(It),nn=y(I(tn)),Se=y(tn),qe=y(I(Se)),Ae=y(It,2);{var ie=xe=>{var lt=gc(),xt=er(lt),_n=J(xt,!0),Tr=y(xt);t(Tr),fe(()=>H(_n,d(S))),G(xe,lt)};de(Ae,xe=>{d(S)&&xe(ie)})}var Ce=y(Ae,2),Re=I(Ce),st=y(Re),at=I(st),he=y(at);Na(he,{size:17}),fe(()=>{H(be,d(Zn).name),H(nt,`${d(Zn).code??""} · saldo ${d(Zn).quantity??""} ${d(Zn).unit??""}`),it=In(ke,1,"",null,it,{chosen:d(dr)==="withdrawal"}),$t=In(Tt,1,"",null,$t,{chosen:d(dr)==="entry"}),st.disabled=d(w)||d(dr)==="withdrawal"&&d(Br)>d(Zn).quantity,H(at,`${d(w)?"REGISTRANDO...":"CONFIRMAR"} `)}),ne("click",U,xe=>{xe.target===xe.currentTarget&&N(Li,!1)}),ne("click",q,()=>N(Li,!1)),po("submit",Pe,Wu),ne("click",ke,()=>N(dr,"withdrawal")),ne("click",Tt,()=>N(dr,"entry")),vt(nn,()=>d(Br),xe=>N(Br,xe)),vt(qe,()=>d(Fi),xe=>N(Fi,xe)),ne("click",Re,()=>N(Li,!1)),G(k,U)};de(Yu,k=>{d(Li)&&d(Zn)&&k(Ju)})}G(n,wa),Ad()}Gg(["click","change"]);rT({immediate:!0});DE(WP,{target:document.getElementById("app")});

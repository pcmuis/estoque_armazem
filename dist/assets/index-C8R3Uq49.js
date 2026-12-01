var rw=Object.defineProperty;var Pf=n=>{throw TypeError(n)};var iw=(n,e,t)=>e in n?rw(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var qn=(n,e,t)=>iw(n,typeof e!="symbol"?e+"":e,t),Ju=(n,e,t)=>e.has(n)||Pf("Cannot "+t);var M=(n,e,t)=>(Ju(n,e,"read from private field"),t?t.call(n):e.get(n)),Be=(n,e,t)=>e.has(n)?Pf("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),Ne=(n,e,t,r)=>(Ju(n,e,"write to private field"),r?r.call(n,t):e.set(n,t),t),we=(n,e,t)=>(Ju(n,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Km=!1;var lu=Array.isArray,sw=Array.prototype.indexOf,rl=Array.prototype.includes,cu=Array.from,Qm=Object.defineProperty,Bs=Object.getOwnPropertyDescriptor,ow=Object.getOwnPropertyDescriptors,aw=Object.prototype,lw=Array.prototype,Ym=Object.getPrototypeOf,kf=Object.isExtensible;function Ra(n){return typeof n=="function"}const yd=()=>{};function cw(n){for(var e=0;e<n.length;e++)n[e]()}function Jm(){var n,e,t=new Promise((r,i)=>{n=r,e=i});return{promise:t,resolve:n,reject:e}}function uw(n,e,t=!1){return n===void 0?t?e():e:n}function Nf(n,e){if(Array.isArray(n))return n;if(e===void 0||!(Symbol.iterator in n))return Array.from(n);const t=[];for(const r of n)if(t.push(r),t.length===e)break;return t}const Gn=2,$o=4,uu=8,wd=1<<24,Or=16,Fr=32,as=64,bh=128,Ed=256,xr=512,Tn=1024,kt=2048,vr=4096,er=8192,Wn=16384,ta=32768,Nc=1<<25,ls=65536,Dc=1<<17,Xm=1<<18,na=1<<19,hw=1<<20,Zr=1<<25,Oc=1<<21,bo=1<<22,es=1<<23,So=Symbol("$state"),Zm=Symbol("component"),dw=Symbol("legacy props"),fw=Symbol(""),gc=Symbol("attributes"),Sh=Symbol("class"),Rh=Symbol("style"),Va=Symbol("text"),_c=Symbol("form reset"),Al=new class extends Error{constructor(){super(...arguments);qn(this,"name","StaleReactionError");qn(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Wm;const hu=!!((Wm=globalThis.document)!=null&&Wm.contentType)&&globalThis.document.contentType.includes("xml"),pw=1,mw=2,eg=4,gw=8,_w=16,vw=1,yw=2,tg={},un=Symbol("uninitialized"),ng="http://www.w3.org/1999/xhtml",ww="http://www.w3.org/2000/svg",Ew="@attach";function Tw(){console.warn("https://svelte.dev/e/derived_inert")}function Iw(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Aw(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}let rg=!1;function ig(n){return n===this.v}function bw(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function sg(n){return!bw(n,this.v)}function og(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Sw(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function Rw(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Cw(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Pw(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function kw(n){throw new Error("https://svelte.dev/e/effect_orphan")}function Nw(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Dw(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Ow(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Vw(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Mw(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let xw=!1;function Lw(n){let e=n.p;for(;e!==null&&e.c===null;)e=e.p;return(e==null?void 0:e.c)??null}function Fw(n,e){return n===null&&og(),n.c??(n.c=new Map(Lw(n)||void 0))}let Hn=null;function qo(n){Hn=n}function Uw(n){return Fw(Hn).get(n)}function Td(n,e=!1,t){Hn={p:Hn,i:!1,c:null,e:null,s:n,x:null,r:it,l:null}}function Id(n){var e=Hn,t=e.e;if(t!==null){e.e=null;for(var r of t)Ng(r)}return e.i=!0,Hn=e.p,ag(n)}function ag(n={}){return Qm(n,Zm,{value:!0}),n}function lg(){return!0}let Ms=[];function cg(){var n=Ms;Ms=[],cw(n)}function ei(n){if(Ms.length===0&&!Ga){var e=Ms;queueMicrotask(()=>{e===Ms&&cg()})}Ms.push(n)}function $w(){for(;Ms.length>0;)cg()}const qw=-7169;function Qt(n,e){n.f=n.f&qw|e}function Ad(n){(n.f&xr)!==0||n.deps===null?Qt(n,Tn):Qt(n,vr)}function ug(n,e){(n.f&kt)!==0?e.set(n,kt):(n.f&vr)!==0&&e.get(n)!==kt&&e.set(n,vr),Qt(n,Tn)}function zw(n,e){if(e){const t=document.body;n.autofocus=!0,ei(()=>{document.activeElement===t&&n.focus()})}}let Df=!1;function Bw(){Df||(Df=!0,document.addEventListener("reset",n=>{Promise.resolve().then(()=>{var e;if(!n.defaultPrevented)for(const t of n.target.elements)(e=t[_c])==null||e.call(t)})},{capture:!0}))}function ra(n){var e=De,t=it;Pr(null),hi(null);try{return n()}finally{Pr(e),hi(t)}}function bd(n,e,t,r=t){n.addEventListener(e,()=>ra(t));const i=n[_c];i?n[_c]=()=>{i(),r(!0)}:n[_c]=()=>r(!0),Bw()}function hg(n,e,t,r){const i=du;var s=n.filter(T=>!T.settled),a=e.map(i);if(t.length===0&&s.length===0){r(a);return}var l=it,c=jw(),h=s.length===1?s[0].promise:s.length>1?Promise.all(s.map(T=>T.promise)):null;function p(T){if((l.f&Wn)===0){c();try{r([...a,...T])}catch(E){Xr(E,l)}Vc()}}var m=dg();if(t.length===0){h.then(()=>p([])).finally(m);return}function g(){Promise.all(t.map(T=>Ww(T))).then(p).catch(T=>Xr(T,l)).finally(m)}h?h.then(()=>{if((l.f&Wn)!==0){m();return}c(),g(),Vc()}):g()}function jw(){var n=it,e=De,t=Hn,r=le;return function(s=!0){hi(n),Pr(e),qo(t),s&&(n.f&Wn)===0&&(r==null||r.activate(),r==null||r.apply())}}function Vc(n=!0){hi(null),Pr(null),qo(null),n&&(le==null||le.deactivate())}function dg(){var n=it,e=n.b,t=le,r=!!(e!=null&&e.is_rendered());return e==null||e.update_pending_count(1,t),t.increment(r,n),()=>{e==null||e.update_pending_count(-1,t),t.decrement(r,n)}}function du(n){var e=Gn|kt;return it!==null&&(it.f|=na),{ctx:Hn,deps:null,effects:null,equals:ig,f:e,fn:n,reactions:null,rv:0,v:un,wv:0,parent:it,ac:null}}const Ma=Symbol("obsolete");function Ww(n,e,t){let r=it;r===null&&Sw();var i=void 0,s=Gs(un),a=!De,l=new Set;return aE(()=>{var T,E;var c=it,h=Jm();i=h.promise;try{Promise.resolve(n()).then(h.resolve,N=>{N!==Al&&h.reject(N)}).finally(Vc)}catch(N){h.reject(N),Vc()}var p=le;if(a){if((c.f&ta)!==0)var m=dg();if((T=r.b)!=null&&T.is_rendered())(E=p.async_deriveds.get(c))==null||E.reject(Ma);else for(const N of l.values())N.reject(Ma);l.add(h),p.async_deriveds.set(c,h)}const g=(N,R=void 0)=>{m==null||m(),l.delete(h),R!==Ma&&(p.activate(),R?(s.f|=es,zo(s,R)):((s.f&es)!==0&&(s.f^=es),zo(s,N)),p.deactivate())};h.promise.then(g,N=>g(null,N||"unknown"))}),fu(()=>{for(const c of l)c.reject(Ma)}),new Promise(c=>{function h(p){function m(){p===i?c(s):h(i)}p.then(m,m)}h(i)})}function On(n){const e=du(n);return Lg(e),e}function Hw(n){const e=du(n);return e.equals=sg,e}function Gw(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)xn(e[t])}}function Sd(n){var e,t=it,r=n.parent;if(!cs&&r!==null&&n.v!==un&&(r.f&(Wn|er))!==0)return Tw(),n.v;hi(r);try{Gw(n),e=qg(n)}finally{hi(t)}return e}function fg(n){var e=Sd(n);if(!n.equals(e)&&(n.wv=Ug(),(!(le!=null&&le.is_fork)||n.deps===null)&&(le!==null?(le.capture(n,e,!0),ts==null||ts.capture(n,e,!0)):n.v=e,n.deps===null))){Qt(n,Tn);return}cs||(Mn!==null?(Pd()||le!=null&&le.is_fork)&&Mn.set(n,e):Ad(n))}function Kw(n){var e;if(n.effects!==null)for(const t of n.effects)(t.teardown||t.ac)&&((e=t.teardown)==null||e.call(t),t.ac!==null&&ra(()=>{t.ac.abort(Al),t.ac=null}),t.fn!==null&&(t.teardown=yd),il(t,0),Nd(t))}function pg(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&Bo(e)}let Xu=null,fo=null,le=null,ts=null,Mn=null,Ch=null,Ga=!1,Zu=!1,Ka=null,vc=null;var Of=0;let Qw=1;var Vo,Mo,xo,wi,Lo,Ei,wl,Kr,Qr,Fo,Us,We,Ph,mg,kh,xa,Nh,gg,_g,vg,yo,Yw,La;const su=class su{constructor(){Be(this,We);qn(this,"id",Qw++);qn(this,"started",!1);qn(this,"linked",!0);qn(this,"prev",null);qn(this,"next",null);qn(this,"async_deriveds",new Map);qn(this,"current",new Map);qn(this,"previous",new Map);Be(this,Vo,new Set);Be(this,Mo,new Set);Be(this,xo,0);Be(this,wi,new Map);Be(this,Lo,null);Be(this,Ei,[]);Be(this,wl,[]);Be(this,Kr,new Map);Be(this,Qr,new Map);Be(this,Fo,new Set);qn(this,"is_fork",!1);Be(this,Us,!1);fo===null?Xu=fo=this:(fo.next=this,this.prev=fo),fo=this}skip_effect(e){M(this,Qr).has(e)||M(this,Qr).set(e,{d:[],m:[]}),M(this,Fo).delete(e)}unskip_effect(e,t=r=>this.schedule(r)){var r=M(this,Qr).get(e);if(r){M(this,Qr).delete(e);for(var i of r.d)Qt(i,kt),t(i);for(i of r.m)Qt(i,vr),t(i)}M(this,Fo).add(e)}capture(e,t,r=!1){e.v!==un&&!this.previous.has(e)&&this.previous.set(e,e.v),(e.f&es)===0&&(this.current.set(e,[t,r]),Mn==null||Mn.set(e,t)),this.is_fork||(e.v=t)}activate(){le=this}deactivate(){le=null,Mn=null}flush(){try{Zu=!0,le=this,we(this,We,xa).call(this)}finally{Of=0,Ch=null,Ka=null,vc=null,Zu=!1,le=null,Mn=null,ti.clear()}}discard(){var e;for(const t of M(this,Mo))t(this);M(this,Mo).clear();for(const t of this.async_deriveds.values())t.reject(Ma);we(this,We,La).call(this),(e=M(this,Lo))==null||e.resolve()}register_created_effect(e){M(this,wl).push(e)}increment(e,t){if(Ne(this,xo,M(this,xo)+1),e){let r=M(this,wi).get(t)??0;M(this,wi).set(t,r+1)}}decrement(e,t){if(Ne(this,xo,M(this,xo)-1),e){let r=M(this,wi).get(t)??0;r===1?M(this,wi).delete(t):M(this,wi).set(t,r-1)}M(this,Us)||(Ne(this,Us,!0),ei(()=>{Ne(this,Us,!1),this.linked&&this.flush()}))}transfer_reactions(e){for(const[t,r]of e)this.add_dirty_reaction(t,r);e.clear()}add_dirty_reaction(e,t){(t===kt||M(this,Kr).get(e)!==kt)&&M(this,Kr).set(e,t)}oncommit(e){M(this,Vo).add(e)}ondiscard(e){M(this,Mo).add(e)}settled(){return(M(this,Lo)??Ne(this,Lo,Jm())).promise}static ensure(){if(le===null){const e=le=new su;!Zu&&!Ga&&ei(()=>{e.started||e.flush()})}return le}apply(){{Mn=null;return}}schedule(e){var t;if(Ch=e,(t=e.b)!=null&&t.is_pending&&(e.f&($o|uu|wd))!==0&&(e.f&ta)===0){e.b.defer_effect(e);return}M(this,Ei).push(e)}};Vo=new WeakMap,Mo=new WeakMap,xo=new WeakMap,wi=new WeakMap,Lo=new WeakMap,Ei=new WeakMap,wl=new WeakMap,Kr=new WeakMap,Qr=new WeakMap,Fo=new WeakMap,Us=new WeakMap,We=new WeakSet,Ph=function(){if(this.is_fork)return!0;for(const e of M(this,wi).keys())if(!we(this,We,mg).call(this,e))return!0;return!1},mg=function(e){for(var t=e;t!==null;t=t.parent)if(M(this,Qr).has(t))return!0;return!1},kh=function(){var e=[];for(const s of M(this,Ei))if(!((s.f&Wn)!==0||(s.f&(kt|vr))===0)){for(var t=s,r=!1;t.parent!==null;){t=t.parent;var i=t.f;if((i&(as|Fr))!==0){if((i&Tn)===0){r=!0;break}t.f^=Tn}}r||e.push(t)}return Ne(this,Ei,[]),e},xa=function(){var l,c,h,p;this.started=!0;for(const[m,g]of M(this,Kr))Qt(m,g),this.schedule(m);this.apply();for(var e=Ka=[],t=[],r=vc=[];M(this,Ei).length>0;){Of++>1e3&&(we(this,We,La).call(this),Xw());for(const m of we(this,We,kh).call(this))try{we(this,We,Nh).call(this,m,e,t)}catch(g){throw Eg(m),we(this,We,Ph).call(this)||this.discard(),g}}if(le=null,r.length>0){var i=su.ensure();for(const m of r)i.schedule(m)}if(Ka=null,vc=null,we(this,We,Ph).call(this)){we(this,We,yo).call(this,t),we(this,We,yo).call(this,e);for(const[m,g]of M(this,Qr))wg(m,g);r.length>0&&we(l=le,We,xa).call(l);return}const s=we(this,We,gg).call(this);if(s){we(this,We,yo).call(this,t),we(this,We,yo).call(this,e),we(c=s,We,vg).call(c,this);return}M(this,Kr).clear();for(const m of M(this,Vo))m(this);M(this,Vo).clear(),ts=this,Vf(t),Vf(e),ts=null,(h=M(this,Lo))==null||h.resolve();var a=le;M(this,xo)===0&&(M(this,Ei).length===0||a!==null)&&we(this,We,La).call(this),a!==null&&(ti.clear(),we(p=a,We,xa).call(p))},Nh=function(e,t,r){e.f^=Tn;for(var i=e.first;i!==null;){var s=i.f,a=(s&(Fr|as))!==0,l=a&&(s&Tn)!==0,c=l||(s&er)!==0||M(this,Qr).has(i);if(!c&&i.fn!==null){a?i.f^=Tn:(s&$o)!==0?t.push(i):Sl(i)&&((s&Or)!==0&&this.add_dirty_reaction(i,vr),Bo(i));var h=i.first;if(h!==null){i=h;continue}}for(;i!==null;){var p=i.next;if(p!==null){i=p;break}i=i.parent}}},gg=function(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&we(this,We,_g).call(this,e))return e;return null},_g=function(e){for(const[t,[,r]]of this.current)if(!r&&e.current.has(t))return!0;return!1},vg=function(e){var r;for(const[i,s]of e.current)!this.previous.has(i)&&e.previous.has(i)&&this.previous.set(i,e.previous.get(i)),this.current.set(i,s);for(const[i,s]of e.async_deriveds){const a=this.async_deriveds.get(i);a&&s.promise.then(a.resolve).catch(a.reject)}e.async_deriveds.clear(),this.transfer_reactions(M(e,Kr));const t=i=>{var s=i.reactions;if(s!==null&&!((i.f&Gn)!==0&&(i.f&(kt|vr))===0))for(const c of s){var a=c.f;if((a&Gn)!==0)t(c);else{var l=c;a&(bo|Or)&&!this.async_deriveds.has(l)&&(M(this,Kr).delete(l),Qt(l,kt),this.schedule(l))}}};for(const i of this.current.keys())t(i);this.oncommit(()=>e.discard()),we(r=e,We,La).call(r),le=this,we(this,We,xa).call(this)},yo=function(e){for(var t=0;t<e.length;t+=1)ug(e[t],M(this,Kr))},Yw=function(){var m,g;for(let T=Xu;T!==null;T=T.next){var e=T.id<this.id,t=[];for(const[E,[N,R]]of this.current){if(T.current.has(E)){var r=T.current.get(E)[0];if(e&&N!==r)T.current.set(E,[N,R]);else continue}t.push(E)}if(e)for(const[E,N]of this.async_deriveds){const R=T.async_deriveds.get(E);R&&N.promise.then(R.resolve).catch(R.reject)}var i=[...T.current.keys()].filter(E=>!T.current.get(E)[1]);if(!(!T.started||i.length===0)){var s=i.filter(E=>!this.current.has(E));if(s.length===0)e&&T.discard();else if(t.length>0){if(e)for(const E of M(this,Fo))T.unskip_effect(E,N=>{var R;(N.f&(Or|bo))!==0?T.schedule(N):we(R=T,We,yo).call(R,[N])});T.activate();var a=new Set,l=new Map;for(var c of t)yg(c,s,a,l);l=new Map;var h=[...T.current].filter(([E,N])=>{const R=this.current.get(E);return R?R[0]!==N[0]||R[1]!==N[1]:!0}).map(([E])=>E);if(h.length>0)for(const E of M(this,wl))(E.f&(Wn|er|Dc))===0&&Rd(E,h,l)&&((E.f&(bo|Or))!==0?(Qt(E,kt),T.schedule(E)):T.add_dirty_reaction(E,kt));if(M(T,Ei).length>0&&!M(T,Us)){T.apply();for(var p of we(m=T,We,kh).call(m))we(g=T,We,Nh).call(g,p,[],[])}T.deactivate()}}}},La=function(){if(this.linked){var e=this.prev,t=this.next;e===null?Xu=t:e.next=t,t===null?fo=e:t.prev=e,this.linked=!1}};let Hs=su;function Jw(n){var e=Ga,t=ts;ts=null,Ga=!0;try{for(var r;;){if($w(),le===null)return r;le.flush()}}finally{Ga=e,ts=t}}function Xw(){try{Nw()}catch(n){Xr(n,Ch)}}let Nr=null;function Vf(n){var e=n.length;if(e!==0){for(var t=0;t<e;){var r=n[t++];if((r.f&(Wn|er))===0&&Sl(r)&&(Nr=new Set,Bo(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Vg(r),(Nr==null?void 0:Nr.size)>0)){ti.clear();for(const i of Nr){if((i.f&(Wn|er))!==0)continue;const s=[i];let a=i.parent;for(;a!==null;)Nr.has(a)&&(Nr.delete(a),s.push(a)),a=a.parent;for(let l=s.length-1;l>=0;l--){const c=s[l];(c.f&(Wn|er))===0&&Bo(c)}}Nr.clear()}}Nr=null}}function yg(n,e,t,r){if(!t.has(n)&&(t.add(n),n.reactions!==null))for(const i of n.reactions){const s=i.f;(s&Gn)!==0?yg(i,e,t,r):(s&(bo|Or))!==0&&(s&kt)===0&&Rd(i,e,r)&&(Qt(i,kt),Cd(i))}}function Rd(n,e,t){const r=t.get(n);if(r!==void 0)return r;if(n.deps!==null)for(const i of n.deps){if(rl.call(e,i))return!0;if((i.f&Gn)!==0&&Rd(i,e,t))return t.set(i,!0),!0}return t.set(n,!1),!1}function Cd(n){le.schedule(n)}function wg(n,e){if(!((n.f&Fr)!==0&&(n.f&Tn)!==0)){(n.f&kt)!==0?e.d.push(n):(n.f&vr)!==0&&e.m.push(n),Qt(n,Tn);for(var t=n.first;t!==null;)wg(t,e),t=t.next}}function Eg(n){Qt(n,Tn);for(var e=n.first;e!==null;)Eg(e),e=e.next}let Mc=new Set;const ti=new Map;let Tg=!1;function Gs(n,e){var t={f:0,v:n,reactions:null,equals:ig,rv:0,wv:0};return t}function te(n,e){const t=Gs(n);return Lg(t),t}function Zw(n,e=!1,t=!0){const r=Gs(n);return e||(r.equals=sg),r}function k(n,e,t=!1){De!==null&&(!Vr||(De.f&Dc)!==0)&&lg()&&(De.f&(Gn|Or|bo|Dc))!==0&&(ni===null||!ni.has(n))&&Vw();let r=t?mr(e):e;return zo(n,r,vc)}var Vs=null,Dh=0;function zo(n,e,t=null){if(!n.equals(e)){cs?ti.set(n,e):ti.has(n)||ti.set(n,n.v);var r=Hs.ensure();if(r.capture(n,e),(n.f&Gn)!==0){const i=n;(n.f&kt)!==0&&Sd(i),Mn===null&&Ad(i)}n.wv=Ug(),Vs=null,Dh=0,Ig(n,kt,t),Vs=null,it!==null&&(it.f&Tn)!==0&&(it.f&(Fr|as))===0&&(Tr===null?uE([n]):Tr.push(n)),!r.is_fork&&Mc.size>0&&!Tg&&eE()}return e}function eE(){Tg=!1;for(const n of Mc){(n.f&Tn)!==0&&Qt(n,vr);let e;try{e=Sl(n)}catch{e=!0}e&&Bo(n)}Mc.clear()}function Qa(n){k(n,n.v+1)}function Ig(n,e,t){var r=n.reactions;if(r!==null){var i=r.length;if(Dh+=i,Dh>1e5&&Vs===null&&(Vs=new Set),Vs!==null){if(Vs.has(n))return;Vs.add(n)}for(var s=0;s<i;s++){var a=r[s],l=a.f,c=(l&kt)===0;if(c&&Qt(a,e),(l&Dc)!==0)Mc.add(a);else if((l&Gn)!==0){var h=a;Mn==null||Mn.delete(h),Ig(h,vr,t)}else if(c){var p=a;(l&Or)!==0&&Nr!==null&&Nr.add(p),t!==null?t.push(p):Cd(p)}}}}function mr(n){if(typeof n!="object"||n===null||So in n||Zm in n)return n;const e=Ym(n);if(e!==aw&&e!==lw)return n;var t=new Map,r=lu(n),i=te(0),s=Ws,a=l=>{if(Ws===s)return l();var c=De,h=Ws;Pr(null),Ff(s);var p=l();return Pr(c),Ff(h),p};return r&&t.set("length",te(n.length)),new Proxy(n,{defineProperty(l,c,h){(!("value"in h)||h.configurable===!1||h.enumerable===!1||h.writable===!1)&&Dw();var p=t.get(c);return p===void 0?a(()=>{var m=te(h.value);return t.set(c,m),m}):k(p,h.value,!0),!0},deleteProperty(l,c){var h=t.get(c);if(h===void 0){if(c in l){const p=a(()=>te(un));t.set(c,p),Qa(i)}}else k(h,un),Qa(i);return!0},get(l,c,h){var T;if(c===So)return n;var p=t.get(c),m=c in l;if(p===void 0&&(!m||(T=Bs(l,c))!=null&&T.writable)&&(p=a(()=>{var E=mr(m?l[c]:un),N=te(E);return N}),t.set(c,p)),p!==void 0){var g=d(p);return g===un?void 0:g}return Reflect.get(l,c,h)},getOwnPropertyDescriptor(l,c){var g;(g=this.has)==null||g.call(this,l,c);var h=Reflect.getOwnPropertyDescriptor(l,c),p=t.get(c);if(p!==void 0){var m=d(p);if(m===un)return;if(h&&"value"in h)h.value=m;else return{enumerable:!0,configurable:!0,value:m,writable:!0}}return h},has(l,c){var g;if(c===So)return!0;var h=t.get(c),p=h!==void 0&&h.v!==un||Reflect.has(l,c);if(h!==void 0||(it!==null||De!==null)&&(!p||(g=Bs(l,c))!=null&&g.writable)){h===void 0&&(h=a(()=>{var T=p?mr(l[c]):un,E=te(T);return E}),t.set(c,h));var m=d(h);if(m===un)return!1}return p},set(l,c,h,p){var B;var m=t.get(c),g=c in l;if(r&&c==="length")for(var T=h;T<m.v;T+=1){var E=t.get(T+"");E!==void 0?k(E,un):T in l&&(E=a(()=>te(un)),t.set(T+"",E))}if(m===void 0)(!g||(B=Bs(l,c))!=null&&B.writable)&&(m=a(()=>te(void 0)),k(m,mr(h)),t.set(c,m));else{g=m.v!==un;var N=a(()=>mr(h));k(m,N)}var R=Reflect.getOwnPropertyDescriptor(l,c);if(R!=null&&R.set&&R.set.call(p,h),!g){if(r&&typeof c=="string"){var L=t.get("length"),$=Number(c);Number.isInteger($)&&$>=L.v&&k(L,$+1)}Qa(i)}return!0},ownKeys(l){d(i);var c=Reflect.ownKeys(l).filter(m=>{var g=t.get(m);return g===void 0||g.v!==un});for(var[h,p]of t)p.v!==un&&!(h in l)&&c.push(h);return c},setPrototypeOf(){Ow()}})}function Mf(n){try{if(n!==null&&typeof n=="object"&&So in n)return n[So]}catch{}return n}function Ag(n,e){return Object.is(Mf(n),Mf(e))}var xf,bg,Sg,Rg,Cg;function tE(){if(xf===void 0){xf=window,bg=document,Sg=/Firefox/.test(navigator.userAgent);var n=Element.prototype,e=Node.prototype,t=Text.prototype;Rg=Bs(e,"firstChild").get,Cg=Bs(e,"nextSibling").get,kf(n)&&(n[Sh]=void 0,n[gc]=null,n[Rh]=void 0,n.__e=void 0),kf(t)&&(t[Va]=void 0)}}function Lr(n=""){return document.createTextNode(n)}function Ks(n){return Rg.call(n)}function bl(n){return Cg.call(n)}function I(n,e){return Ks(n)}function Jn(n,e=!1){{var t=Ks(n);return t instanceof Comment&&t.data===""?bl(t):t}}function Y(n,e=!1){return Ks(n)}function v(n,e=1,t=!1){let r=n;for(;e--;)r=bl(r);return r}function nE(n){n.textContent=""}function Pg(){return!1}function kg(n,e,t){return e==null||e===ng?t?document.createElement(n,{is:t}):document.createElement(n):t?document.createElementNS(e,n,{is:t}):document.createElementNS(e,n)}function rE(n){var e=it;if(e===null)return De.f|=es,n;if((e.f&ta)===0&&(e.f&$o)===0)throw n;Xr(n,e)}function Xr(n,e){if(n===tg)throw n;if(!(e!==null&&(e.f&Wn)!==0)){for(;e!==null;){if((e.f&bh)!==0&&(e.f&(Wn|Nc))===0){if((e.f&ta)===0)throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function iE(n){it===null&&(De===null&&kw(),Pw()),cs&&Cw()}function sE(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function fi(n,e){var t=it;t!==null&&(t.f&er)!==0&&(n|=er);var r={ctx:Hn,deps:null,nodes:null,f:n|kt|xr,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null};le==null||le.register_created_effect(r);var i=r;if((n&$o)!==0)Ka!==null?Ka.push(r):Hs.ensure().schedule(r);else if(e!==null){try{Bo(r)}catch(a){throw xn(r),a}i.deps===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&na)===0&&(i=i.first,(n&Or)!==0&&(n&ls)!==0&&i!==null&&(i.f|=ls))}if(i!==null&&(i.parent=t,t!==null&&sE(i,t),De!==null&&(De.f&Gn)!==0&&(n&as)===0)){var s=De;(s.effects??(s.effects=[])).push(i)}return r}function Pd(){return De!==null&&!Vr}function fu(n){const e=fi(uu,null);return Qt(e,Tn),e.teardown=n,e}function Oh(n){iE();var e=it.f,t=!De&&(e&Fr)!==0&&Hn!==null&&!Hn.i;if(t){var r=Hn;(r.e??(r.e=[])).push(n)}else return Ng(n)}function Ng(n){return fi($o|hw,n)}function oE(n){Hs.ensure();const e=fi(as|na,n);return(t={})=>new Promise(r=>{t.outro?js(e,()=>{xn(e),r(void 0)}):(xn(e),r(void 0))})}function pu(n){return fi($o,n)}function aE(n){return fi(bo|na,n)}function kd(n,e=0){return fi(uu|e,n)}function de(n,e=[],t=[],r=[]){hg(r,e,t,i=>{fi(uu,()=>{n(...i.map(d))})})}function ia(n,e=0){var t=fi(Or|e,n);return t}function Dg(n,e=0){var t=fi(wd|e,n);return t}function Zn(n){return fi(Fr|na,n)}function Og(n){var e=n.teardown;if(e!==null){const t=cs,r=De;Lf(!0),Pr(null);try{e.call(null)}catch(i){Xr(i,n.parent)}finally{Lf(t),Pr(r)}}}function Nd(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){const i=t.ac;i!==null&&ra(()=>{i.abort(Al)});var r=t.next;(t.f&as)!==0?t.parent=null:xn(t,e),t=r}}function lE(n){for(var e=n.first;e!==null;){var t=e.next;(e.f&Fr)===0&&xn(e),e=t}}function xn(n,e=!0){var t=!1;(e||(n.f&Xm)!==0)&&n.nodes!==null&&n.nodes.end!==null&&(cE(n.nodes.start,n.nodes.end),t=!0),n.f|=Nc,Nd(n,e&&!t),il(n,0);var r=n.nodes&&n.nodes.t;if(r!==null)for(const s of r)s.stop();Og(n),n.f^=Nc,n.f|=Wn;var i=n.parent;i!==null&&i.first!==null&&Vg(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.fn=n.nodes=n.ac=n.b=null}function cE(n,e){for(;n!==null;){var t=n===e?null:bl(n);n.remove(),n=t}}function Vg(n){var e=n.parent,t=n.prev,r=n.next;t!==null&&(t.next=r),r!==null&&(r.prev=t),e!==null&&(e.first===n&&(e.first=r),e.last===n&&(e.last=t))}function js(n,e,t=!0){var r=[];n.f|=Ed,Mg(n,r,!0);var i=()=>{t&&xn(n),e&&e()},s=r.length;if(s>0){var a=()=>--s||i();for(var l of r)l.out(a)}else i()}function Mg(n,e,t){if((n.f&er)===0){n.f^=er;var r=n.nodes&&n.nodes.t;if(r!==null)for(const l of r)(l.is_global||t)&&e.push(l);for(var i=n.first;i!==null;){var s=i.next;if((i.f&as)===0){var a=(i.f&ls)!==0||(i.f&Fr)!==0&&(n.f&Or)!==0;Mg(i,e,a?t:!1)}i=s}}}function xc(n){n.f&=~Ed,xg(n,!0)}function xg(n,e){if((n.f&Ed)===0&&(n.f&er)!==0){n.f^=er,(n.f&Tn)===0&&(Qt(n,kt),Hs.ensure().schedule(n));for(var t=n.first;t!==null;){var r=t.next,i=(t.f&ls)!==0||(t.f&Fr)!==0;xg(t,i?e:!1),t=r}var s=n.nodes&&n.nodes.t;if(s!==null)for(const a of s)(a.is_global||e)&&a.in()}}function Dd(n,e){if(n.nodes)for(var t=n.nodes.start,r=n.nodes.end;t!==null;){var i=t===r?null:bl(t);e.append(t),t=i}}let cs=!1;function Lf(n){cs=n}let De=null,Vr=!1;function Pr(n){De=n}let it=null;function hi(n){it=n}let ni=null;function Lg(n){De!==null&&((De.f&Oc)!==0||(De.f&Gn)!==0)&&(ni??(ni=new Set)).add(n)}let ar=null,gr=0,Tr=null;function uE(n){Tr=n}let Fg=1,xs=0,Ws=xs;function Ff(n){Ws=n}function Ug(){return++Fg}function Sl(n){var e=n.f;if((e&kt)!==0)return!0;if((e&vr)!==0){for(var t=n.deps,r=t.length,i=0;i<r;i++){var s=t[i];if(Sl(s)&&fg(s),s.wv>n.wv)return!0}(e&xr)!==0&&Mn===null&&Qt(n,Tn)}return!1}function $g(n,e,t=!0){var r=n.reactions;if(r!==null&&!(ni!==null&&ni.has(n)))for(var i=0;i<r.length;i++){var s=r[i];(s.f&Gn)!==0?$g(s,e,!1):e===s&&(t?Qt(s,kt):(s.f&Tn)!==0&&Qt(s,vr),Cd(s))}}function qg(n){var e=ar,t=gr,r=Tr,i=De,s=ni,a=Hn,l=Vr,c=Ws,h=n.f;ar=null,gr=0,Tr=null,De=(h&(Fr|as))===0?n:null,ni=null,qo(n.ctx),Vr=!1,Ws=++xs,n.ac!==null&&(ra(()=>{n.ac.abort(Al)}),n.ac=null);try{n.f|=Oc;var p=n.fn,m=p();n.f|=ta;var g=Uf(n);if(lg()&&Tr!==null&&!Vr&&g!==null&&(n.f&(Gn|vr|kt))===0)for(var T=0;T<Tr.length;T++)$g(Tr[T],n);if(i!==null&&i!==n){if(xs++,i.deps!==null)for(let E=0;E<t;E+=1)i.deps[E].rv=xs;if(e!==null)for(const E of e)E.rv=xs;Tr!==null&&(r===null?r=Tr:r.push(...Tr))}return(n.f&es)!==0&&(n.f^=es),m}catch(E){return Uf(n),rE(E)}finally{n.f^=Oc,ar=e,gr=t,Tr=r,De=i,ni=s,qo(a),Vr=l,Ws=c}}function Uf(n){var i;var e=n.deps,t=le==null?void 0:le.is_fork;if(ar!==null){var r;if(t||il(n,gr),e!==null&&gr>0)for(e.length=gr+ar.length,r=0;r<ar.length;r++)e[gr+r]=ar[r];else n.deps=e=ar;if(Pd()&&(n.f&xr)!==0)for(r=gr;r<e.length;r++)((i=e[r]).reactions??(i.reactions=[])).push(n)}else!t&&e!==null&&gr<e.length&&(il(n,gr),e.length=gr);return e}function hE(n,e){let t=e.reactions;if(t!==null){var r=sw.call(t,n);if(r!==-1){var i=t.length-1;i===0?t=e.reactions=null:(t[r]=t[i],t.pop())}}if(t===null&&(e.f&Gn)!==0&&(ar===null||!rl.call(ar,e))){var s=e;(s.f&xr)!==0&&(s.f^=xr),s.v!==un&&Ad(s),s.ac!==null&&ra(()=>{s.ac.abort(Al),s.ac=null,Qt(s,kt)}),Kw(s),il(s,0)}}function il(n,e){var t=n.deps;if(t!==null)for(var r=e;r<t.length;r++)hE(n,t[r])}function Bo(n){var e=n.f;if((e&Wn)===0){Qt(n,Tn);var t=it;it=n;try{(e&(Or|wd))!==0?lE(n):Nd(n),Og(n);var r=qg(n);n.teardown=typeof r=="function"?r:null,n.wv=Fg;var i;Km&&xw&&(n.f&kt)!==0&&n.deps}finally{it=t}}}async function dE(){await Promise.resolve(),Jw()}function d(n){var e=n.f,t=(e&Gn)!==0;if(De!==null&&!Vr){var r=it!==null&&(it.f&Wn)!==0;if(!r&&(ni===null||!ni.has(n))){var i=De.deps;if((De.f&Oc)!==0)n.rv<xs&&(n.rv=xs,ar===null&&i!==null&&i[gr]===n?gr++:ar===null?ar=[n]:ar.push(n));else{De.deps??(De.deps=[]),rl.call(De.deps,n)||De.deps.push(n);var s=n.reactions;s===null?n.reactions=[De]:rl.call(s,De)||s.push(De)}}}if(cs&&ti.has(n))return ti.get(n);if(t){var a=n;if(cs){var l=a.v;return((a.f&Tn)===0&&a.reactions!==null||Bg(a))&&(l=Sd(a)),ti.set(a,l),l}var c=(a.f&xr)===0&&!Vr&&De!==null&&(De.f&xr)!==0,h=(a.f&ta)===0;Sl(a)&&(c&&(a.f|=xr),fg(a)),c&&!h&&(pg(a),zg(a))}if(Mn!=null&&Mn.has(n))return Mn.get(n);if((n.f&es)!==0)throw n.v;return n.v}function zg(n){if(n.f|=xr,n.deps!==null)for(const t of n.deps){var e=t.reactions;e===null?t.reactions=[n]:rl.call(e,n)||e.push(n),(t.f&Gn)!==0&&(t.f&xr)===0&&(pg(t),zg(t))}}function Bg(n){if(n.v===un)return!0;if(n.deps===null)return!1;for(const e of n.deps)if(ti.has(e)||(e.f&Gn)!==0&&Bg(e))return!0;return!1}function mu(n){var e=Vr;try{return Vr=!0,n()}finally{Vr=e}}function fE(n){return n.endsWith("capture")&&n!=="gotpointercapture"&&n!=="lostpointercapture"}const pE=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function mE(n){return pE.includes(n)}const gE={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function _E(n){return n=n.toLowerCase(),gE[n]??n}const vE=["touchstart","touchmove"];function yE(n){return vE.includes(n)}const Ls=Symbol("events"),jg=new Set,Vh=new Set;function Wg(n,e,t,r={}){function i(s){if(r.capture||Mh.call(e,s),!s.cancelBubble)return ra(()=>t==null?void 0:t.call(this,s))}return n.startsWith("pointer")||n.startsWith("touch")||n==="wheel"?(i.__removed=!1,ei(()=>{i.__removed||e.addEventListener(n,i,r)})):e.addEventListener(n,i,r),i}function po(n,e,t,r,i){var s={capture:r,passive:i},a=Wg(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&fu(()=>{a.__removed=!0,e.removeEventListener(n,a,s)})}function ne(n,e,t){(e[Ls]??(e[Ls]={}))[n]=t}function Hg(n){for(var e=0;e<n.length;e++)jg.add(n[e]);for(var t of Vh)t(n)}let eh=null,th=!1;function Mh(n){var N,R;var e=this,t=e.ownerDocument,r=n.type,i=((N=n.composedPath)==null?void 0:N.call(n))||[],s=i[0]||n.target;eh=n,th||(th=!0,setTimeout(()=>{th=!1,eh=null}));var a=0,l=eh===n&&n[Ls];if(l){var c=i.indexOf(l);if(c!==-1&&(e===document||e===window)){n[Ls]=e;return}var h=i.indexOf(e);if(h===-1)return;c<=h&&(a=c)}if(s=i[a]||n.target,s!==e){Qm(n,"currentTarget",{configurable:!0,get(){return s||t}});var p=De,m=it;Pr(null),hi(null);try{for(var g,T=[];s!==null&&s!==e;){try{var E=(R=s[Ls])==null?void 0:R[r];E!=null&&(!s.disabled||n.target===s)&&E.call(s,n)}catch(L){g?T.push(L):g=L}if(n.cancelBubble)break;a++,s=a<i.length?i[a]:null}if(g){for(let L of T)queueMicrotask(()=>{throw L});throw g}}finally{n[Ls]=e,delete n.currentTarget,Pr(p),hi(m)}}}var Hm;const nh=((Hm=globalThis==null?void 0:globalThis.window)==null?void 0:Hm.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function wE(n){return(nh==null?void 0:nh.createHTML(n))??n}function Gg(n){var e=kg("template");return e.innerHTML=wE(n.replaceAll("<!>","<!---->")),e.content}function jo(n,e){var t=it;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function J(n,e){var t=(e&vw)!==0,r=(e&yw)!==0,i,s=!n.startsWith("<!>");return()=>{i===void 0&&(i=Gg(s?n:"<!>"+n),t||(i=Ks(i)));var a=r||Sg?document.importNode(i,!0):i.cloneNode(!0);if(t){var l=Ks(a),c=a.lastChild;jo(l,c)}else jo(a,a);return a}}function EE(n,e,t="svg"){var r=!n.startsWith("<!>"),i=`<${t}>${r?n:"<!>"+n}</${t}>`,s;return()=>{if(!s){var a=Gg(i),l=Ks(a);s=Ks(l)}var c=s.cloneNode(!0);return jo(c,c),c}}function TE(n,e){return EE(n,e,"svg")}function IE(n=""){{var e=Lr(n+"");return jo(e,e),e}}function Kg(){var n=document.createDocumentFragment(),e=document.createComment(""),t=Lr();return n.append(e,t),jo(e,t),n}function H(n,e){n!==null&&n.before(e)}function AE(n){let e=0,t=Gs(0),r;return()=>{Pd()&&(d(t),kd(()=>(e===0&&(r=mu(()=>n(()=>Qa(t)))),e+=1,()=>{ei(()=>{e-=1,e===0&&(r==null||r(),r=void 0,Qa(t))})})))}}var bE=ls|na;function SE(n,e,t,r){new RE(n,e,t,r)}var Ir,vd,Ar,$s,Bn,dr,Xn,fr,Yr,qs,Xi,Uo,El,Ti,ou,Xe,CE,PE,xh,Hi,kE,Lh,Fa,yc,Fh,Uh;class RE{constructor(e,t,r,i){Be(this,Xe);qn(this,"parent");qn(this,"is_pending",!1);qn(this,"transform_error");Be(this,Ir);Be(this,vd,null);Be(this,Ar);Be(this,$s);Be(this,Bn);Be(this,dr,null);Be(this,Xn,null);Be(this,fr,null);Be(this,Yr,null);Be(this,qs,0);Be(this,Xi,0);Be(this,Uo,!1);Be(this,El,new Map);Be(this,Ti,null);Be(this,ou,AE(()=>(Ne(this,Ti,Gs(M(this,qs))),()=>{Ne(this,Ti,null)})));var s;Ne(this,Ir,e),Ne(this,Ar,t),Ne(this,$s,a=>{var l=it;l.b=this,l.f|=bh,r(a)}),this.parent=it.b,this.transform_error=i??((s=this.parent)==null?void 0:s.transform_error)??(a=>a),Ne(this,Bn,ia(()=>{we(this,Xe,Lh).call(this)},bE))}defer_effect(e){ug(e,M(this,El))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!M(this,Ar).pending}update_pending_count(e,t){we(this,Xe,Fh).call(this,e,t),Ne(this,qs,M(this,qs)+e),!(!M(this,Ti)||M(this,Uo))&&(Ne(this,Uo,!0),ei(()=>{Ne(this,Uo,!1),M(this,Ti)&&zo(M(this,Ti),M(this,qs))}))}get_effect_pending(){return M(this,ou).call(this),d(M(this,Ti))}error(e){if(e===tg||!M(this,Ar).onerror&&!M(this,Ar).failed)throw e;le!=null&&le.is_fork?(M(this,dr)&&le.skip_effect(M(this,dr)),M(this,Xn)&&le.skip_effect(M(this,Xn)),M(this,fr)&&le.skip_effect(M(this,fr)),le.oncommit(()=>{we(this,Xe,Hi).call(this)||we(this,Xe,Uh).call(this,e)})):we(this,Xe,Uh).call(this,e)}}Ir=new WeakMap,vd=new WeakMap,Ar=new WeakMap,$s=new WeakMap,Bn=new WeakMap,dr=new WeakMap,Xn=new WeakMap,fr=new WeakMap,Yr=new WeakMap,qs=new WeakMap,Xi=new WeakMap,Uo=new WeakMap,El=new WeakMap,Ti=new WeakMap,ou=new WeakMap,Xe=new WeakSet,CE=function(){try{Ne(this,dr,Zn(()=>M(this,$s).call(this,M(this,Ir))))}catch(e){this.error(e)}},PE=function(e){const t=M(this,Ar).failed,{reset:r,invoke_onerror:i}=we(this,Xe,xh).call(this,e);ei(i),t&&Ne(this,fr,Zn(()=>{t(M(this,Ir),()=>e,()=>r)}))},xh=function(e){var t=!1,r=!1;const i=()=>{if(!we(this,Xe,Hi).call(this)){if(t){Aw();return}t=!0,r&&Mw(),M(this,fr)!==null&&js(M(this,fr),()=>{Ne(this,fr,null)}),we(this,Xe,yc).call(this,()=>{we(this,Xe,Lh).call(this)})}};return{reset:i,invoke_onerror:()=>{var a,l;if(!we(this,Xe,Hi).call(this))try{r=!0,(l=(a=M(this,Ar)).onerror)==null||l.call(a,e,i),r=!1}catch(c){Xr(c,M(this,Bn)&&M(this,Bn).parent)}}}},Hi=function(){return(M(this,Bn).f&(Wn|Nc))!==0},kE=function(){const e=M(this,Ar).pending;e&&(this.is_pending=!0,Ne(this,Xn,Zn(()=>e(M(this,Ir)))),ei(()=>{if(!we(this,Xe,Hi).call(this)){var t=Ne(this,Yr,document.createDocumentFragment()),r=Lr(),i=!1;if(t.append(r),Ne(this,dr,we(this,Xe,yc).call(this,()=>{try{return Zn(()=>M(this,$s).call(this,r))}catch(s){try{this.error(s),i=!0}catch(a){Xr(a,M(this,Bn).parent)}return null}})),M(this,dr)===null){Ne(this,Yr,null),i&&we(this,Xe,Fa).call(this,le);return}M(this,Xi)===0&&(M(this,Ir).before(t),Ne(this,Yr,null),js(M(this,Xn),()=>{Ne(this,Xn,null)}),we(this,Xe,Fa).call(this,le))}}))},Lh=function(){try{if(this.is_pending=this.has_pending_snippet(),Ne(this,Xi,0),Ne(this,qs,0),Ne(this,dr,Zn(()=>{M(this,$s).call(this,M(this,Ir))})),M(this,Xi)>0){var e=Ne(this,Yr,document.createDocumentFragment());Dd(M(this,dr),e);const t=M(this,Ar).pending;Ne(this,Xn,Zn(()=>t(M(this,Ir))))}else we(this,Xe,Fa).call(this,le)}catch(t){this.error(t)}},Fa=function(e){this.is_pending=!1,e.transfer_reactions(M(this,El))},yc=function(e){var t=it,r=De,i=Hn;hi(M(this,Bn)),Pr(M(this,Bn)),qo(M(this,Bn).ctx);try{return Hs.ensure(),e()}finally{hi(t),Pr(r),qo(i)}},Fh=function(e,t){var r;if(!this.has_pending_snippet()){this.parent&&we(r=this.parent,Xe,Fh).call(r,e,t);return}Ne(this,Xi,M(this,Xi)+e),M(this,Xi)===0&&(we(this,Xe,Fa).call(this,t),M(this,Xn)&&js(M(this,Xn),()=>{Ne(this,Xn,null)}),M(this,Yr)&&(M(this,Ir).before(M(this,Yr)),Ne(this,Yr,null)))},Uh=function(e){M(this,dr)&&(xn(M(this,dr)),Ne(this,dr,null)),M(this,Xn)&&(xn(M(this,Xn)),Ne(this,Xn,null)),M(this,fr)&&(xn(M(this,fr)),Ne(this,fr,null));let t=M(this,Ar).failed;const r=i=>{if(we(this,Xe,Hi).call(this))return;const{reset:s,invoke_onerror:a}=we(this,Xe,xh).call(this,i);a(),t&&!we(this,Xe,Hi).call(this)&&Ne(this,fr,we(this,Xe,yc).call(this,()=>{try{return Zn(()=>{var l=it;l.b=this,l.f|=bh,t(M(this,Ir),()=>i,()=>s)})}catch(l){return Xr(l,M(this,Bn).parent),null}}))};ei(()=>{if(!we(this,Xe,Hi).call(this)){var i;try{i=this.transform_error(e)}catch(s){Xr(s,M(this,Bn)&&M(this,Bn).parent);return}i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(r,s=>Xr(s,M(this,Bn)&&M(this,Bn).parent)):r(i)}})};function W(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[Va]??(n[Va]=n.nodeValue))&&(n[Va]=t,n.nodeValue=`${t}`)}function NE(n,e){return DE(n,e)}const ic=new Map;function DE(n,{target:e,anchor:t,props:r={},events:i,context:s,intro:a=!0,transformError:l}){tE();var c=void 0,h=oE(()=>{var p=t??e.appendChild(Lr());SE(p,{pending:()=>{}},T=>{Td({});var E=Hn;s&&(E.c=s),i&&(r.$$events=i),c=n(T,r)||ag(),Id()},l);var m=new Set,g=T=>{for(var E=0;E<T.length;E++){var N=T[E];if(!m.has(N)){m.add(N);var R=yE(N);for(const B of[e,document]){var L=ic.get(B);L===void 0&&(L=new Map,ic.set(B,L));var $=L.get(N);$===void 0?(B.addEventListener(N,Mh,{passive:R}),L.set(N,1)):L.set(N,$+1)}}}};return g(cu(jg)),Vh.add(g),()=>{var R;for(var T of m)for(const L of[e,document]){var E=ic.get(L),N=E.get(T);--N==0?(L.removeEventListener(T,Mh),E.delete(T),E.size===0&&ic.delete(L)):E.set(T,N)}Vh.delete(g),p!==t&&((R=p.parentNode)==null||R.removeChild(p))}});return OE.set(c,h),c}let OE=new WeakMap;var Dr,Jr,pr,zs,Tl,Il,au;class Od{constructor(e,t=!0){qn(this,"anchor");Be(this,Dr,new Map);Be(this,Jr,new Map);Be(this,pr,new Map);Be(this,zs,new Set);Be(this,Tl,!0);Be(this,Il,e=>{if(M(this,Dr).has(e)){var t=M(this,Dr).get(e),r=M(this,Jr).get(t);if(r)xc(r),M(this,zs).delete(t);else{var i=M(this,pr).get(t);i&&(xc(i.effect),M(this,Jr).set(t,i.effect),M(this,pr).delete(t),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),r=i.effect)}for(const[s,a]of M(this,Dr)){if(M(this,Dr).delete(s),s===e)break;const l=M(this,pr).get(a);l&&(xn(l.effect),M(this,pr).delete(a))}for(const[s,a]of M(this,Jr)){if(s===t||M(this,zs).has(s))continue;const l=()=>{if(Array.from(M(this,Dr).values()).includes(s)){var h=document.createDocumentFragment();Dd(a,h),h.append(Lr()),M(this,pr).set(s,{effect:a,fragment:h})}else xn(a);M(this,zs).delete(s),M(this,Jr).delete(s)};M(this,Tl)||!r?(M(this,zs).add(s),js(a,l,!1)):l()}}});Be(this,au,e=>{M(this,Dr).delete(e);const t=Array.from(M(this,Dr).values());for(const[r,i]of M(this,pr))t.includes(r)||(xn(i.effect),M(this,pr).delete(r))});this.anchor=e,Ne(this,Tl,t)}ensure(e,t){var r=le,i=Pg();if(t&&!M(this,Jr).has(e)&&!M(this,pr).has(e))if(i){var s=document.createDocumentFragment(),a=Lr();s.append(a),M(this,pr).set(e,{effect:Zn(()=>t(a)),fragment:s})}else M(this,Jr).set(e,Zn(()=>t(this.anchor)));if(M(this,Dr).set(r,e),i){for(const[l,c]of M(this,Jr))l===e?r.unskip_effect(c):r.skip_effect(c);for(const[l,c]of M(this,pr))l===e?r.unskip_effect(c.effect):r.skip_effect(c.effect);r.oncommit(M(this,Il)),r.ondiscard(M(this,au))}else M(this,Il).call(this,r)}}Dr=new WeakMap,Jr=new WeakMap,pr=new WeakMap,zs=new WeakMap,Tl=new WeakMap,Il=new WeakMap,au=new WeakMap;function fe(n,e,t=!1){var r=new Od(n),i=t?ls:0;function s(a,l){r.ensure(a,l)}ia(()=>{var a=!1;e((l,c=0)=>{a=!0,s(c,l)}),a||s(-1,null)},i)}function wc(n,e){return e}function VE(n,e,t){for(var r=[],i=e.length,s,a=e.length,l=0;l<i;l++){let m=e[l];js(m,()=>{if(s){if(s.pending.delete(m),s.done.add(m),s.pending.size===0){var g=n.outrogroups;$h(n,cu(s.done)),g.delete(s),g.size===0&&(n.outrogroups=null)}}else a-=1},!1)}if(a===0){var c=r.length===0&&t!==null&&n.pending.size===0;if(c){var h=t,p=h.parentNode;nE(p),p.append(h),n.items.clear()}$h(n,e,!c)}else s={pending:new Set(e),done:new Set},(n.outrogroups??(n.outrogroups=new Set)).add(s)}function $h(n,e,t=!0){var r;if(n.pending.size>0){r=new Set;for(const a of n.pending.values())for(const l of a)r.add(n.items.get(l).e)}for(var i=0;i<e.length;i++){var s=e[i];if(r!=null&&r.has(s)){s.f|=Zr;const a=document.createDocumentFragment();Dd(s,a)}else xn(e[i],t)}}var $f;function kr(n,e,t,r,i,s=null){var a=n,l=new Map,c=(e&eg)!==0;if(c){var h=n;a=h.appendChild(Lr())}var p=null,m=Hw(()=>{var $=t();return lu($)?$:$==null?[]:cu($)}),g=new Map,T=!0;function E($){if((L.effect.f&Wn)===0){L.pending.delete($);var B=d(m);L.fallback=p,ME(L,B,a,e,r),p!==null&&(B.length===0?(p.f&Zr)===0?xc(p):(p.f^=Zr,Ua(p,null,a)):js(p,()=>{p=null}))}}function N($){L.pending.delete($)}var R=ia(()=>{for(var $=d(m),B=$.length,re=new Set,ve=le,K=Pg(),b=0;b<B;b+=1){var w=$[b],y=r(w,b),A=T?null:l.get(y);A?(A.v&&zo(A.v,w),A.i&&zo(A.i,b),K&&ve.unskip_effect(A.e)):(A=xE(l,T?a:$f??($f=Lr()),w,y,b,i,e,t),T||(A.e.f|=Zr),l.set(y,A)),re.add(y)}if(B===0&&s&&!p&&(T?p=Zn(()=>s(a)):(p=Zn(()=>s($f??($f=Lr()))),p.f|=Zr)),B>re.size&&Rw(),!T)if(g.set(ve,re),K){for(const[C,D]of l)re.has(C)||ve.skip_effect(D.e);ve.oncommit(E),ve.ondiscard(N)}else E(ve);d(m)}),L={effect:R,items:l,pending:g,outrogroups:null,fallback:p};T=!1}function Ca(n){for(;n!==null&&(n.f&Fr)===0;)n=n.next;return n}function ME(n,e,t,r,i){var A,C,D,S,Me,Cn,pi,tr,Pn;var s=(r&gw)!==0,a=e.length,l=n.items,c=Ca(n.effect.first),h,p=null,m,g=[],T=[],E,N,R,L;if(s)for(L=0;L<a;L+=1)E=e[L],N=i(E,L),R=l.get(N).e,(R.f&Zr)===0&&((C=(A=R.nodes)==null?void 0:A.a)==null||C.measure(),(m??(m=new Set)).add(R));for(L=0;L<a;L+=1){if(E=e[L],N=i(E,L),R=l.get(N).e,n.outrogroups!==null)for(const Q of n.outrogroups)Q.pending.delete(R),Q.done.delete(R);if((R.f&er)!==0&&(xc(R),s&&((S=(D=R.nodes)==null?void 0:D.a)==null||S.unfix(),(m??(m=new Set)).delete(R))),(R.f&Zr)!==0)if(R.f^=Zr,R===c)Ua(R,null,t);else{var $=p?p.next:c;R===n.effect.last&&(n.effect.last=R.prev),R.prev&&(R.prev.next=R.next),R.next&&(R.next.prev=R.prev),Bi(n,p,R),Bi(n,R,$),Ua(R,$,t),p=R,g=[],T=[],c=Ca(p.next);continue}if(R!==c){if(h!==void 0&&h.has(R)){if(g.length<T.length){var B=T[0],re;p=B.prev;var ve=g[0],K=g[g.length-1];for(re=0;re<g.length;re+=1)Ua(g[re],B,t);for(re=0;re<T.length;re+=1)h.delete(T[re]);Bi(n,ve.prev,K.next),Bi(n,p,ve),Bi(n,K,B),c=B,p=K,L-=1,g=[],T=[]}else h.delete(R),Ua(R,c,t),Bi(n,R.prev,R.next),Bi(n,R,p===null?n.effect.first:p.next),Bi(n,p,R),p=R;continue}for(g=[],T=[];c!==null&&c!==R;)(h??(h=new Set)).add(c),T.push(c),c=Ca(c.next);if(c===null)continue}(R.f&Zr)===0&&g.push(R),p=R,c=Ca(R.next)}if(n.outrogroups!==null){for(const Q of n.outrogroups)Q.pending.size===0&&($h(n,cu(Q.done)),(Me=n.outrogroups)==null||Me.delete(Q));n.outrogroups.size===0&&(n.outrogroups=null)}if(c!==null||h!==void 0){var b=[];if(h!==void 0)for(R of h)(R.f&er)===0&&b.push(R);for(;c!==null;)(c.f&er)===0&&c!==n.fallback&&b.push(c),c=Ca(c.next);var w=b.length;if(w>0){var y=(r&eg)!==0&&a===0?t:null;if(s){for(L=0;L<w;L+=1)(pi=(Cn=b[L].nodes)==null?void 0:Cn.a)==null||pi.measure();for(L=0;L<w;L+=1)(Pn=(tr=b[L].nodes)==null?void 0:tr.a)==null||Pn.fix()}VE(n,b,y)}}s&&ei(()=>{var Q,Xt;if(m!==void 0)for(R of m)(Xt=(Q=R.nodes)==null?void 0:Q.a)==null||Xt.apply()})}function xE(n,e,t,r,i,s,a,l){var c=(a&pw)!==0?(a&_w)===0?Zw(t,!1,!1):Gs(t):null,h=(a&mw)!==0?Gs(i):null;return{v:c,i:h,e:Zn(()=>(s(e,c??t,h??i,l),()=>{n.delete(r)}))}}function Ua(n,e,t){if(n.nodes)for(var r=n.nodes.start,i=n.nodes.end,s=e&&(e.f&Zr)===0?e.nodes.start:t;r!==null;){var a=bl(r);if(s.before(r),r===i)return;r=a}}function Bi(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function LE(n,e,...t){var r=new Od(n);ia(()=>{const i=e()??null;r.ensure(i,i&&(s=>i(s,...t)))},ls)}function FE(n,e,t,r,i,s){var a=null,l=n,c=new Od(l,!1);ia(()=>{const h=e()||null;var p=ww;if(h===null){c.ensure(null,null);return}return c.ensure(h,m=>{if(h){var g=rg;if(a=kg(h,p),jo(a,a),r){var T=null,E=a.appendChild(Lr());r(a,E),T==null||T.remove()}it.nodes.end=a,g||m.before(a)}}),()=>{}},ls),fu(()=>{})}function UE(n,e){var t;t=document.head.appendChild(Lr());try{ia(()=>{var r=Zn(()=>e(t));r.f|=Xm,rg||(r.nodes===null?r.nodes={start:t,end:t,a:null,t:null}:r.nodes.end=t)})}finally{}}function $E(n,e){var t=void 0,r;Dg(()=>{t!==(t=e())&&(r&&(xn(r),r=null),t&&(r=Zn(()=>{pu(()=>t(n))})))})}function Qg(n){var e,t,r="";if(typeof n=="string"||typeof n=="number")r+=n;else if(typeof n=="object")if(Array.isArray(n)){var i=n.length;for(e=0;e<i;e++)n[e]&&(t=Qg(n[e]))&&(r&&(r+=" "),r+=t)}else for(t in n)n[t]&&(r&&(r+=" "),r+=t);return r}function qE(){for(var n,e,t=0,r="",i=arguments.length;t<i;t++)(n=arguments[t])&&(e=Qg(n))&&(r&&(r+=" "),r+=e);return r}function zE(n){return typeof n=="object"?qE(n):n??""}const qf=[...` 	
\r\f \v\uFEFF`];function BE(n,e,t){var r=n==null?"":""+n;if(e&&(r=r?r+" "+e:e),t){for(var i of Object.keys(t))if(t[i])r=r?r+" "+i:i;else if(r.length)for(var s=i.length,a=0;(a=r.indexOf(i,a))>=0;){var l=a+s;(a===0||qf.includes(r[a-1]))&&(l===r.length||qf.includes(r[l]))?r=(a===0?"":r.substring(0,a))+r.substring(l+1):a=l}}return r===""?null:r}function zf(n,e=!1){var t=e?" !important;":";",r="";for(var i of Object.keys(n)){var s=n[i];s!=null&&s!==""&&(r+=" "+i+": "+s+t)}return r}function rh(n){return n[0]!=="-"||n[1]!=="-"?n.toLowerCase():n}function jE(n,e){if(e){var t="",r,i;if(Array.isArray(e)?(r=e[0],i=e[1]):r=e,n){n=String(n).replaceAll(/\/\*.*?\*\//g,"").trim();var s=!1,a=0,l=!1,c=[];r&&c.push(...Object.keys(r).map(rh)),i&&c.push(...Object.keys(i).map(rh));var h=0,p=-1;const N=n.length;for(var m=0;m<N;m++){var g=n[m];if(l?g==="/"&&n[m-1]==="*"&&(l=!1):s?s===g&&(s=!1):g==="/"&&n[m+1]==="*"?l=!0:g==='"'||g==="'"?s=g:g==="("?a++:g===")"&&a--,!l&&s===!1&&a===0){if(g===":"&&p===-1)p=m;else if(g===";"||m===N-1){if(p!==-1){var T=rh(n.substring(h,p).trim());if(!c.includes(T)){g!==";"&&m++;var E=n.substring(h,m).trim();t+=" "+E+";"}}h=m+1,p=-1}}}}return r&&(t+=zf(r)),i&&(t+=zf(i,!0)),t=t.trim(),t===""?null:t}return n==null?null:String(n)}function En(n,e,t,r,i,s){var a=n[Sh];if(a!==t||a===void 0){var l=BE(t,r,s);l==null?n.removeAttribute("class"):e?n.className=l:n.setAttribute("class",l),n[Sh]=t}else if(s&&i!==s)for(var c in s){var h=!!s[c];(i==null||h!==!!i[c])&&n.classList.toggle(c,h)}return s}function ih(n,e={},t,r){for(var i in t){var s=t[i];e[i]!==s&&(t[i]==null?n.style.removeProperty(i):n.style.setProperty(i,s,r))}}function Yg(n,e,t,r){var i=n[Rh];if(i!==e){var s=jE(e,r);s==null?n.removeAttribute("style"):n.style.cssText=s,n[Rh]=e}else r&&(Array.isArray(r)?(ih(n,t==null?void 0:t[0],r[0]),ih(n,t==null?void 0:t[1],r[1],"important")):ih(n,t,r));return r}function Jg(n,e){e?n.hasAttribute("selected")||n.setAttribute("selected",""):n.removeAttribute("selected")}function Bf(n,e){var t=!("__defaultValue"in n);!t&&n.__defaultValue===e||(n.__defaultValue=e,Xg(n,!t||"__value"in n))}function Xg(n,e){var t=n.__defaultValue,r=n.multiple,i=r?t??[]:null;if(!(r&&!lu(i))){var s=n.selectedIndex,a=e&&r?new Set(n.selectedOptions):null;for(var l of n.options){var c=Ro(l);Jg(l,r?i.includes(c):Ag(c,t))}if(e)if(a!==null)for(l of n.options){var h=a.has(l);l.selected!==h&&(l.selected=h)}else n.selectedIndex!==s&&(n.selectedIndex=s)}}function Lc(n,e,t=!1){if(n.multiple){if(e==null)return;if(!lu(e))return Iw();for(var r of n.options)r.selected=e.includes(Ro(r));return}for(r of n.options){var i=Ro(r);if(Ag(i,e)){r.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function Ec(n){var e=new MutationObserver(t=>{t.every(WE)||("__defaultValue"in n&&Xg(n,!1),"__value"in n&&Lc(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),fu(()=>{e.disconnect()})}function sh(n,e,t=e){var r=new WeakSet,i=!0;bd(n,"change",s=>{var a=s?"[selected]":":checked",l;if(n.multiple)l=[].map.call(n.querySelectorAll(a),Ro);else{var c=n.querySelector(a)??n.querySelector("option:not([disabled])");l=c&&Ro(c)}t(l),n.__value=l,le!==null&&r.add(le)}),pu(()=>{var s=e();if(n===document.activeElement){var a=le;if(r.has(a))return}if(Lc(n,s,i),i&&s===void 0){var l=n.querySelector(":checked");l!==null&&(s=Ro(l),t(s))}n.__value=s,i=!1})}function Ro(n){return"__value"in n?n.__value:n.value}function WE(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const Pa=Symbol("class"),ka=Symbol("style"),Zg=Symbol("is custom element"),e_=Symbol("is html"),HE=hu?"input":"INPUT",GE=hu?"option":"OPTION",t_=hu?"select":"SELECT",KE=hu?"progress":"PROGRESS";function ln(n,e,t,r){var i=n_(n),s=i[e];s!==(i[e]=t)&&(e==="loading"&&(n[fw]=t),t==null?n.removeAttribute(e):typeof t!="string"&&r_(n).has(e)?n[e]=t:n.setAttribute(e,t))}function QE(n,e,t,r,i=!1,s=!1){var a=n_(n),l=a[Zg],c=!a[e_],h=e||{},p=n.nodeName===GE,m=n.nodeName===t_;try{for(var g in e)!(g in t)&&g[0]+g[1]!=="$$"&&(t[g]=null);t.class?t.class=zE(t.class):(r||t[Pa])&&(t.class=null),t[ka]&&(t.style??(t.style=null));var T=r_(n);if(n.nodeName===HE&&"type"in t&&("value"in t||"__value"in t)){var E=t.type;(E!==h.type||E===void 0&&n.hasAttribute("type"))&&(h.type=E,ln(n,"type",E,s))}for(const K in t){let b=t[K];if(p&&K==="value"&&b==null){n.value=n.__value="",h[K]=b;continue}if(K==="class"){var N=n.namespaceURI==="http://www.w3.org/1999/xhtml";En(n,N,b,r,e==null?void 0:e[Pa],t[Pa]),h[K]=b,h[Pa]=t[Pa];continue}if(K==="style"){Yg(n,b,e==null?void 0:e[ka],t[ka]),h[K]=b,h[ka]=t[ka];continue}var R=h[K];if(!(b===R&&!(b===void 0&&n.hasAttribute(K)))){h[K]=b;var L=K[0]+K[1];if(L!=="$$")if(L==="on"){const w={},y="$$"+K;let A=K.slice(2);var $=mE(A);if(fE(A)&&(A=A.slice(0,-7),w.capture=!0),!$&&R){if(b!=null)continue;n.removeEventListener(A,h[y],w),h[y]=null}if($)ne(A,n,b),Hg([A]);else if(b!=null){let C=function(D){h[K].call(this,D)};var ve=C;h[y]=Wg(A,n,C,w)}}else if(K==="style")ln(n,K,b);else if(K==="autofocus")zw(n,!!b);else if(!l&&(K==="__value"||K==="value"&&b!=null))n.__value=b,(R==null||n.value!==b||b===0&&n.nodeName===KE)&&(n.value=b);else if(K==="selected"&&p)Jg(n,b);else{var B=K;c||(B=_E(B));var re=B==="defaultValue"||B==="defaultChecked";if(m&&B==="defaultValue")continue;if(b==null&&!l&&!re)if(a[K]=null,B==="value"||B==="checked"){let w=n;const y=e===void 0;if(B==="value"){let A=w.defaultValue;w.removeAttribute(B),w.defaultValue=A,w.value=w.__value=y?A:null}else{let A=w.defaultChecked;w.removeAttribute(B),w.defaultChecked=A,w.checked=y?A:!1}}else n.removeAttribute(K);else re||(l||typeof b!="string")&&T.has(B)?(n[B]=b,B in a&&(a[B]=un)):typeof b!="function"&&ln(n,B,b,s)}}}}finally{}return h}function jf(n,e,t=[],r=[],i=[],s,a=!1,l=!1){hg(i,t,r,c=>{var h=void 0,p={},m=n.nodeName===t_,g=!1;if(Dg(()=>{var E=e(...c.map(d)),N=QE(n,h,E,s,a,l);if(g&&m){var R=n;"defaultValue"in E&&Bf(R,E.defaultValue),"value"in E&&Lc(R,E.value)}for(let $ of Object.getOwnPropertySymbols(p))E[$]||xn(p[$]);for(let $ of Object.getOwnPropertySymbols(E)){var L=E[$];$.description===Ew&&(!h||L!==h[$])&&(p[$]&&xn(p[$]),p[$]=Zn(()=>$E(n,()=>L))),N[$]=L}h=N}),m){var T=n;pu(()=>{var E=h;"defaultValue"in E&&Bf(T,E.defaultValue),Lc(T,E.value,!0),Ec(T)})}g=!0})}function n_(n){return n[gc]??(n[gc]={[Zg]:n.nodeName.includes("-"),[e_]:n.namespaceURI===ng})}var Wf=new Map;function r_(n){var e=n.getAttribute("is")||n.nodeName,t=Wf.get(e);if(t)return t;Wf.set(e,t=new Set);for(var r,i=n,s=Element.prototype;s!==i;){r=ow(i);for(var a in r)r[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&t.add(a);i=Ym(i)}return t}function vt(n,e,t=e){var r=new WeakSet;bd(n,"input",async i=>{var s=i?n.defaultValue:n.value;if(s=oh(n)?ah(s):s,t(s),le!==null&&r.add(le),await dE(),s!==(s=e())){var a=n.selectionStart,l=n.selectionEnd,c=n.value.length;if(n.value=s??"",l!==null){var h=n.value.length;a===l&&l===c&&h>c?(n.selectionStart=h,n.selectionEnd=h):(n.selectionStart=a,n.selectionEnd=Math.min(l,h))}}}),mu(e)==null&&n.value&&(t(oh(n)?ah(n.value):n.value),le!==null&&r.add(le)),kd(()=>{var i=e();if(n===document.activeElement){var s=le;if(r.has(s))return}oh(n)&&i===ah(n.value)||n.type==="date"&&!i&&!n.value||i!==n.value&&(n.value=i??"")})}function sc(n,e,t=e){bd(n,"change",r=>{var i=r?n.defaultChecked:n.checked;t(i)}),mu(e)==null&&t(n.checked),kd(()=>{var r=e();n.checked=!!r})}function oh(n){var e=n.type;return e==="number"||e==="range"}function ah(n){return n===""?null:+n}const YE={get(n,e){if(!n.exclude.has(e))return n.props[e]},set(n,e){return!1},getOwnPropertyDescriptor(n,e){if(!n.exclude.has(e)&&e in n.props)return{enumerable:!0,configurable:!0,value:n.props[e]}},has(n,e){return n.exclude.has(e)?!1:e in n.props},ownKeys(n){return Reflect.ownKeys(n.props).filter(e=>!n.exclude.has(e))}};function Lt(n,e,t){return new Proxy({props:n,exclude:e},YE)}const JE={get(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(Ra(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r)return r[e]}},set(n,e,t){let r=n.props.length;for(;r--;){let i=n.props[r];Ra(i)&&(i=i());const s=Bs(i,e);if(s&&s.set)return s.set(t),!0}return!1},getOwnPropertyDescriptor(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(Ra(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r){const i=Bs(r,e);return i&&!i.configurable&&(i.configurable=!0),i}}},has(n,e){if(e===So||e===dw)return!1;for(let t of n.props)if(Ra(t)&&(t=t()),t!=null&&e in t)return!0;return!1},ownKeys(n){const e=[];for(let t of n.props)if(Ra(t)&&(t=t()),!!t){for(const r in t)e.includes(r)||e.push(r);for(const r of Object.getOwnPropertySymbols(t))e.includes(r)||e.push(r)}return e}};function $t(...n){return new Proxy({props:n},JE)}function yi(n,e,t,r){var i=void 0,s=()=>(i??(i=du(r)),d(i)),a;a=n[e],a===void 0&&r!==void 0&&(a=s());var l;return l=()=>{var c=n[e];return c===void 0?s():c},l}function XE(n){Hn===null&&og(),Oh(()=>{const e=mu(n);if(typeof e=="function")return e})}const ZE="modulepreload",eT=function(n){return"/"+n},Hf={},tT=function(e,t,r){let i=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=a(t.map(h=>{if(h=eT(h),h in Hf)return;Hf[h]=!0;const p=h.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${m}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":ZE,p||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),p)return new Promise((T,E)=>{g.addEventListener("load",T),g.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function nT(n={}){const{immediate:e=!1,onNeedRefresh:t,onOfflineReady:r,onRegistered:i,onRegisteredSW:s,onRegisterError:a}=n;let l,c;const h=async(m=!0)=>{await c};async function p(){if("serviceWorker"in navigator){if(l=await tT(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/sw.js",{scope:"/",type:"classic"})).catch(m=>{a==null||a(m)}),!l)return;l.addEventListener("activated",m=>{(m.isUpdate||m.isExternal)&&window.location.reload()}),l.addEventListener("installed",m=>{m.isUpdate||r==null||r()}),l.register({immediate:e}).then(m=>{s?s("/sw.js",m):i==null||i(m)}).catch(m=>{a==null||a(m)})}}return c=p(),h}const rT="5";var Gm;typeof window<"u"&&((Gm=window.__svelte??(window.__svelte={})).v??(Gm.v=new Set)).add(rT);/**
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
 */const qh=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function lh(n){return n!=null}function iT(n,e={}){var g,T;const t=e.attributeNames??{},r=E=>t[E]??E,i=n.size??n.width??Ns.width,s=n.size??n.height??Ns.height,a=((g=n.aliases)==null?void 0:g.filter(E=>typeof E=="string"&&E.trim()!=="").map(E=>`lucide-${E}`))??[],l=[...n.name?[`lucide-${n.name}`]:[],...a],c=((T=e.className)==null?void 0:T.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?qh(...c):qh("lucide",...l,...c),p=e.absoluteStrokeWidth?Number(e.strokeWidth??Ns["stroke-width"])*Number(n.size??n.width??Ns.width)/Number(e.size??e.width??Ns.width):e.strokeWidth??Ns["stroke-width"];return["svg",{...Object.entries(Ns).reduce((E,[N,R])=>(E[r(N)]=R,E),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&lh(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&lh(e.width)&&{[r("width")]:e.width},..."height"in e&&lh(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:p,...h&&{[r("class")]:h},[r("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},n.node.map(E=>{const[N,R,L]=E,$=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...R}:R;return L?[N,$,L]:[N,$]})]}/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=n=>{for(const e in n)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=Symbol("lucide-context"),aT=()=>Uw(oT);var lT=new Set(["$$slots","$$events","$$legacy","color","size","width","height","strokeWidth","absoluteStrokeWidth","nonScalingStroke","iconNode","icon","class","children"]),cT=TE("<svg><!><!></svg>");function qt(n,e){Td(e,!0);const t=aT()??{},r=yi(e,"color",19,()=>t.color??"currentColor"),i=yi(e,"size",19,()=>t.size??24),s=yi(e,"width",19,i),a=yi(e,"height",19,i),l=yi(e,"strokeWidth",19,()=>t.strokeWidth??2),c=yi(e,"absoluteStrokeWidth",19,()=>t.absoluteStrokeWidth??!1),h=yi(e,"nonScalingStroke",19,()=>t.nonScalingStroke??!1),p=yi(e,"iconNode",19,()=>[]),m=yi(e,"icon",19,()=>({node:p(),aliases:[],size:24})),g=Lt(e,lT),T=On(()=>!!e.children||sT(g)),E=On(()=>iT(m(),{color:r(),width:s(),height:a(),strokeWidth:l(),absoluteStrokeWidth:c(),nonScalingStroke:h(),className:qh("lucide-icon",t.class),hasA11yProp:d(T),attributes:g})),N=On(()=>Nf(d(E),3)),R=On(()=>d(N)[1]),L=On(()=>uw(d(N)[2],()=>[],!0)),$=On(()=>({...d(R),class:[...d(R).class.split(" "),e.class]}));var B=cT();jf(B,()=>({...d($)}));var re=I(B);kr(re,17,()=>d(L),wc,(K,b)=>{var w=On(()=>Nf(d(b),2));let y=()=>d(w)[0],A=()=>d(w)[1];var C=Kg(),D=Jn(C);FE(D,y,!0,(S,Me)=>{jf(S,()=>({...A()}))}),H(K,C)});var ve=v(re);LE(ve,()=>e.children??yd),H(n,B),Id()}const i_={name:"arrow-down-left",size:24,node:[["path",{d:"M17 7 7 17"}],["path",{d:"M17 17H7V7"}]]};i_.node;var uT=new Set(["$$slots","$$events","$$legacy"]);function oc(n,e){let t=Lt(e,uT);qt(n,$t(()=>t,{get icon(){return i_}}))}const s_={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]};s_.node;var hT=new Set(["$$slots","$$events","$$legacy"]);function Gf(n,e){let t=Lt(e,hT);qt(n,$t(()=>t,{get icon(){return s_}}))}const o_={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]};o_.node;var dT=new Set(["$$slots","$$events","$$legacy"]);function ac(n,e){let t=Lt(e,dT);qt(n,$t(()=>t,{get icon(){return o_}}))}const a_={name:"boxes",size:24,node:[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]};a_.node;var fT=new Set(["$$slots","$$events","$$legacy"]);function mo(n,e){let t=Lt(e,fT);qt(n,$t(()=>t,{get icon(){return a_}}))}const l_={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5"}]]};l_.node;var pT=new Set(["$$slots","$$events","$$legacy"]);function Na(n,e){let t=Lt(e,pT);qt(n,$t(()=>t,{get icon(){return l_}}))}const c_={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6"}]]};c_.node;var mT=new Set(["$$slots","$$events","$$legacy"]);function ch(n,e){let t=Lt(e,mT);qt(n,$t(()=>t,{get icon(){return c_}}))}const u_={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]],aliases:["alert-circle","circle-alert"]};u_.node;var gT=new Set(["$$slots","$$events","$$legacy"]);function uh(n,e){let t=Lt(e,gT);qt(n,$t(()=>t,{get icon(){return u_}}))}const h_={name:"clipboard-list",size:24,node:[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]]};h_.node;var _T=new Set(["$$slots","$$events","$$legacy"]);function Kf(n,e){let t=Lt(e,_T);qt(n,$t(()=>t,{get icon(){return h_}}))}const d_={name:"lock-keyhole",size:24,node:[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]};d_.node;var vT=new Set(["$$slots","$$events","$$legacy"]);function hh(n,e){let t=Lt(e,vT);qt(n,$t(()=>t,{get icon(){return d_}}))}const f_={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]]};f_.node;var yT=new Set(["$$slots","$$events","$$legacy"]);function dh(n,e){let t=Lt(e,yT);qt(n,$t(()=>t,{get icon(){return f_}}))}const p_={name:"minus",size:24,node:[["path",{d:"M5 12h14"}]]};p_.node;var wT=new Set(["$$slots","$$events","$$legacy"]);function Qf(n,e){let t=Lt(e,wT);qt(n,$t(()=>t,{get icon(){return p_}}))}const m_={name:"package-plus",size:24,node:[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]]};m_.node;var ET=new Set(["$$slots","$$events","$$legacy"]);function Da(n,e){let t=Lt(e,ET);qt(n,$t(()=>t,{get icon(){return m_}}))}const g_={name:"plus",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]};g_.node;var TT=new Set(["$$slots","$$events","$$legacy"]);function go(n,e){let t=Lt(e,TT);qt(n,$t(()=>t,{get icon(){return g_}}))}const __={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]};__.node;var IT=new Set(["$$slots","$$events","$$legacy"]);function Oa(n,e){let t=Lt(e,IT);qt(n,$t(()=>t,{get icon(){return __}}))}const v_={name:"settings-2",size:24,node:[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]};v_.node;var AT=new Set(["$$slots","$$events","$$legacy"]);function _o(n,e){let t=Lt(e,AT);qt(n,$t(()=>t,{get icon(){return v_}}))}const y_={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]};y_.node;var bT=new Set(["$$slots","$$events","$$legacy"]);function ST(n,e){let t=Lt(e,bT);qt(n,$t(()=>t,{get icon(){return y_}}))}const w_={name:"trash",size:24,node:[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],aliases:["trash-2"]};w_.node;var RT=new Set(["$$slots","$$events","$$legacy"]);function Ds(n,e){let t=Lt(e,RT);qt(n,$t(()=>t,{get icon(){return w_}}))}const E_={name:"upload",size:24,node:[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]]};E_.node;var CT=new Set(["$$slots","$$events","$$legacy"]);function PT(n,e){let t=Lt(e,CT);qt(n,$t(()=>t,{get icon(){return E_}}))}const T_={name:"user-round",size:24,node:[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]],aliases:["user-2"]};T_.node;var kT=new Set(["$$slots","$$events","$$legacy"]);function NT(n,e){let t=Lt(e,kT);qt(n,$t(()=>t,{get icon(){return T_}}))}const I_={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]]};I_.node;var DT=new Set(["$$slots","$$events","$$legacy"]);function OT(n,e){let t=Lt(e,DT);qt(n,$t(()=>t,{get icon(){return I_}}))}const A_={name:"warehouse",size:24,node:[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]]};A_.node;var VT=new Set(["$$slots","$$events","$$legacy"]);function vo(n,e){let t=Lt(e,VT);qt(n,$t(()=>t,{get icon(){return A_}}))}const b_={name:"wrench",size:24,node:[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]]};b_.node;var MT=new Set(["$$slots","$$events","$$legacy"]);function xT(n,e){let t=Lt(e,MT);qt(n,$t(()=>t,{get icon(){return b_}}))}const S_={name:"x",size:24,node:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]};S_.node;var LT=new Set(["$$slots","$$events","$$legacy"]);function ji(n,e){let t=Lt(e,LT);qt(n,$t(()=>t,{get icon(){return S_}}))}const FT=()=>{};var Yf={};/**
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
 */const R_=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},UT=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],l=n[t++],c=((i&7)<<18|(s&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Vd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,l=a?n[i+1]:0,c=i+2<n.length,h=c?n[i+2]:0,p=s>>2,m=(s&3)<<4|l>>4;let g=(l&15)<<2|h>>6,T=h&63;c||(T=64,a||(g=64)),r.push(t[p],t[m],t[g],t[T])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(R_(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):UT(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const h=i<n.length?t[n.charAt(i)]:64;++i;const m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||h==null||m==null)throw new $T;const g=s<<2|l>>4;if(r.push(g),h!==64){const T=l<<4&240|h>>2;if(r.push(T),m!==64){const E=h<<6&192|m;r.push(E)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class $T extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const qT=function(n){const e=R_(n);return Vd.encodeByteArray(e,!0)},C_=function(n){return qT(n).replace(/\./g,"")},P_=function(n){try{return Vd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function zT(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const BT=()=>zT().__FIREBASE_DEFAULTS__,jT=()=>{if(typeof process>"u"||typeof Yf>"u")return;const n=Yf.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},WT=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&P_(n[1]);return e&&JSON.parse(e)},gu=()=>{try{return FT()||BT()||jT()||WT()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},HT=n=>{var e,t;return(t=(e=gu())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},k_=()=>{var n;return(n=gu())===null||n===void 0?void 0:n.config},N_=n=>{var e;return(e=gu())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class zh{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function sa(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function D_(n){return(await fetch(n,{credentials:"include"})).ok}const Ya={};function GT(){const n={prod:[],emulator:[]};for(const e of Object.keys(Ya))Ya[e]?n.emulator.push(e):n.prod.push(e);return n}function KT(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Jf=!1;function QT(n,e){if(typeof window>"u"||typeof document>"u"||!sa(window.location.host)||Ya[n]===e||Ya[n]||Jf)return;Ya[n]=e;function t(g){return`__firebase__banner__${g}`}const r="__firebase__banner",s=GT().prod.length>0;function a(){const g=document.getElementById(r);g&&g.remove()}function l(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function c(g,T){g.setAttribute("width","24"),g.setAttribute("id",T),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function h(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{Jf=!0,a()},g}function p(g,T){g.setAttribute("id",T),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function m(){const g=KT(r),T=t("text"),E=document.getElementById(T)||document.createElement("span"),N=t("learnmore"),R=document.getElementById(N)||document.createElement("a"),L=t("preprendIcon"),$=document.getElementById(L)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const B=g.element;l(B),p(R,N);const re=h();c($,L),B.append($,E,R,re),document.body.appendChild(B)}s?(E.innerText="Preview backend disconnected.",$.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,E.innerText="Preview backend running in this workspace."),E.setAttribute("id",T)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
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
 */function Kn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function YT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Kn())}function JT(){var n;const e=(n=gu())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function XT(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function ZT(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function eI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function tI(){const n=Kn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function nI(){return!JT()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function O_(){try{return typeof indexedDB=="object"}catch{return!1}}function rI(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}/**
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
 */const iI="FirebaseError";class Oi extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=iI,Object.setPrototypeOf(this,Oi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,oa.prototype.create)}}class oa{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?sI(s,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new Oi(i,l,r)}}function sI(n,e){return n.replace(oI,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const oI=/\{\$([^}]+)}/g;function aI(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Qs(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(Xf(s)&&Xf(a)){if(!Qs(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function Xf(n){return n!==null&&typeof n=="object"}/**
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
 */function Rl(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function $a(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function qa(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function lI(n,e){const t=new cI(n,e);return t.subscribe.bind(t)}class cI{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");uI(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=fh),i.error===void 0&&(i.error=fh),i.complete===void 0&&(i.complete=fh);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function uI(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function fh(){}/**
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
 */function Yt(n){return n&&n._delegate?n._delegate:n}class Pi{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */class hI{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new zh;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(fI(e))try{this.getOrInitializeService({instanceIdentifier:Os})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Os){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Os){return this.instances.has(e)}getOptions(e=Os){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:dI(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Os){return this.component?this.component.multipleInstances?e:Os:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function dI(n){return n===Os?void 0:n}function fI(n){return n.instantiationMode==="EAGER"}/**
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
 */class pI{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new hI(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var je;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(je||(je={}));const mI={debug:je.DEBUG,verbose:je.VERBOSE,info:je.INFO,warn:je.WARN,error:je.ERROR,silent:je.SILENT},gI=je.INFO,_I={[je.DEBUG]:"log",[je.VERBOSE]:"log",[je.INFO]:"info",[je.WARN]:"warn",[je.ERROR]:"error"},vI=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=_I[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class _u{constructor(e){this.name=e,this._logLevel=gI,this._logHandler=vI,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in je))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?mI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,je.DEBUG,...e),this._logHandler(this,je.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,je.VERBOSE,...e),this._logHandler(this,je.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,je.INFO,...e),this._logHandler(this,je.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,je.WARN,...e),this._logHandler(this,je.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,je.ERROR,...e),this._logHandler(this,je.ERROR,...e)}}const yI=(n,e)=>e.some(t=>n instanceof t);let Zf,ep;function wI(){return Zf||(Zf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function EI(){return ep||(ep=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const V_=new WeakMap,Bh=new WeakMap,M_=new WeakMap,ph=new WeakMap,Md=new WeakMap;function TI(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(ns(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&V_.set(t,n)}).catch(()=>{}),Md.set(e,n),e}function II(n){if(Bh.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Bh.set(n,e)}let jh={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Bh.get(n);if(e==="objectStoreNames")return n.objectStoreNames||M_.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ns(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function AI(n){jh=n(jh)}function bI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(mh(this),e,...t);return M_.set(r,e.sort?e.sort():[e]),ns(r)}:EI().includes(n)?function(...e){return n.apply(mh(this),e),ns(V_.get(this))}:function(...e){return ns(n.apply(mh(this),e))}}function SI(n){return typeof n=="function"?bI(n):(n instanceof IDBTransaction&&II(n),yI(n,wI())?new Proxy(n,jh):n)}function ns(n){if(n instanceof IDBRequest)return TI(n);if(ph.has(n))return ph.get(n);const e=SI(n);return e!==n&&(ph.set(n,e),Md.set(e,n)),e}const mh=n=>Md.get(n);function RI(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),l=ns(a);return r&&a.addEventListener("upgradeneeded",c=>{r(ns(a.result),c.oldVersion,c.newVersion,ns(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),l}const CI=["get","getKey","getAll","getAllKeys","count"],PI=["put","add","delete","clear"],gh=new Map;function tp(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(gh.get(e))return gh.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=PI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||CI.includes(t)))return;const s=async function(a,...l){const c=this.transaction(a,i?"readwrite":"readonly");let h=c.store;return r&&(h=h.index(l.shift())),(await Promise.all([h[t](...l),i&&c.done]))[0]};return gh.set(e,s),s}AI(n=>({...n,get:(e,t,r)=>tp(e,t)||n.get(e,t,r),has:(e,t)=>!!tp(e,t)||n.has(e,t)}));/**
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
 */class kI{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(NI(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function NI(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Wh="@firebase/app",np="0.13.2";/**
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
 */const ki=new _u("@firebase/app"),DI="@firebase/app-compat",OI="@firebase/analytics-compat",VI="@firebase/analytics",MI="@firebase/app-check-compat",xI="@firebase/app-check",LI="@firebase/auth",FI="@firebase/auth-compat",UI="@firebase/database",$I="@firebase/data-connect",qI="@firebase/database-compat",zI="@firebase/functions",BI="@firebase/functions-compat",jI="@firebase/installations",WI="@firebase/installations-compat",HI="@firebase/messaging",GI="@firebase/messaging-compat",KI="@firebase/performance",QI="@firebase/performance-compat",YI="@firebase/remote-config",JI="@firebase/remote-config-compat",XI="@firebase/storage",ZI="@firebase/storage-compat",eA="@firebase/firestore",tA="@firebase/ai",nA="@firebase/firestore-compat",rA="firebase",iA="11.10.0";/**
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
 */const Hh="[DEFAULT]",sA={[Wh]:"fire-core",[DI]:"fire-core-compat",[VI]:"fire-analytics",[OI]:"fire-analytics-compat",[xI]:"fire-app-check",[MI]:"fire-app-check-compat",[LI]:"fire-auth",[FI]:"fire-auth-compat",[UI]:"fire-rtdb",[$I]:"fire-data-connect",[qI]:"fire-rtdb-compat",[zI]:"fire-fn",[BI]:"fire-fn-compat",[jI]:"fire-iid",[WI]:"fire-iid-compat",[HI]:"fire-fcm",[GI]:"fire-fcm-compat",[KI]:"fire-perf",[QI]:"fire-perf-compat",[YI]:"fire-rc",[JI]:"fire-rc-compat",[XI]:"fire-gcs",[ZI]:"fire-gcs-compat",[eA]:"fire-fst",[nA]:"fire-fst-compat",[tA]:"fire-vertex","fire-js":"fire-js",[rA]:"fire-js-all"};/**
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
 */const sl=new Map,oA=new Map,Gh=new Map;function rp(n,e){try{n.container.addComponent(e)}catch(t){ki.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function us(n){const e=n.name;if(Gh.has(e))return ki.debug(`There were multiple attempts to register component ${e}.`),!1;Gh.set(e,n);for(const t of sl.values())rp(t,n);for(const t of oA.values())rp(t,n);return!0}function xd(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Sr(n){return n==null?!1:n.settings!==void 0}/**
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
 */const aA={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},rs=new oa("app","Firebase",aA);/**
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
 */class lA{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Pi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw rs.create("app-deleted",{appName:this._name})}}/**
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
 */const aa=iA;function Ld(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Hh,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw rs.create("bad-app-name",{appName:String(i)});if(t||(t=k_()),!t)throw rs.create("no-options");const s=sl.get(i);if(s){if(Qs(t,s.options)&&Qs(r,s.config))return s;throw rs.create("duplicate-app",{appName:i})}const a=new pI(i);for(const c of Gh.values())a.addComponent(c);const l=new lA(t,r,a);return sl.set(i,l),l}function x_(n=Hh){const e=sl.get(n);if(!e&&n===Hh&&k_())return Ld();if(!e)throw rs.create("no-app",{appName:n});return e}function L_(){return Array.from(sl.values())}function Si(n,e,t){var r;let i=(r=sA[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ki.warn(l.join(" "));return}us(new Pi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const cA="firebase-heartbeat-database",uA=1,ol="firebase-heartbeat-store";let _h=null;function F_(){return _h||(_h=RI(cA,uA,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ol)}catch(t){console.warn(t)}}}}).catch(n=>{throw rs.create("idb-open",{originalErrorMessage:n.message})})),_h}async function hA(n){try{const t=(await F_()).transaction(ol),r=await t.objectStore(ol).get(U_(n));return await t.done,r}catch(e){if(e instanceof Oi)ki.warn(e.message);else{const t=rs.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ki.warn(t.message)}}}async function ip(n,e){try{const r=(await F_()).transaction(ol,"readwrite");await r.objectStore(ol).put(e,U_(n)),await r.done}catch(t){if(t instanceof Oi)ki.warn(t.message);else{const r=rs.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});ki.warn(r.message)}}}function U_(n){return`${n.name}!${n.options.appId}`}/**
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
 */const dA=1024,fA=30;class pA{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new gA(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=sp();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>fA){const a=_A(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ki.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=sp(),{heartbeatsToSend:r,unsentEntries:i}=mA(this._heartbeatsCache.heartbeats),s=C_(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return ki.warn(t),""}}}function sp(){return new Date().toISOString().substring(0,10)}function mA(n,e=dA){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),op(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),op(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class gA{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return O_()?rI().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await hA(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return ip(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return ip(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function op(n){return C_(JSON.stringify({version:2,heartbeats:n})).length}function _A(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function vA(n){us(new Pi("platform-logger",e=>new kI(e),"PRIVATE")),us(new Pi("heartbeat",e=>new pA(e),"PRIVATE")),Si(Wh,np,n),Si(Wh,np,"esm2017"),Si("fire-js","")}vA("");function Fd(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function $_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const yA=$_,q_=new oa("auth","Firebase",$_());/**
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
 */const Fc=new _u("@firebase/auth");function wA(n,...e){Fc.logLevel<=je.WARN&&Fc.warn(`Auth (${aa}): ${n}`,...e)}function Tc(n,...e){Fc.logLevel<=je.ERROR&&Fc.error(`Auth (${aa}): ${n}`,...e)}/**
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
 */function Ur(n,...e){throw Ud(n,...e)}function ri(n,...e){return Ud(n,...e)}function z_(n,e,t){const r=Object.assign(Object.assign({},yA()),{[e]:t});return new oa("auth","Firebase",r).create(e,{appName:n.name})}function Ri(n){return z_(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Ud(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return q_.create(n,...e)}function me(n,e,...t){if(!n)throw Ud(e,...t)}function Ii(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Tc(e),new Error(e)}function Ni(n,e){n||Ii(e)}/**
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
 */function Kh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function EA(){return ap()==="http:"||ap()==="https:"}function ap(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function TA(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(EA()||ZT()||"connection"in navigator)?navigator.onLine:!0}function IA(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class Cl{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ni(t>e,"Short delay should be less than long delay!"),this.isMobile=YT()||eI()}get(){return TA()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function $d(n,e){Ni(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class B_{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ii("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ii("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ii("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const AA={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const bA=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],SA=new Cl(3e4,6e4);function Vi(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Mi(n,e,t,r,i={}){return j_(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});const l=Rl(Object.assign({key:n.config.apiKey},a)).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:c},s);return XT()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&sa(n.emulatorConfig.host)&&(h.credentials="include"),B_.fetch()(await W_(n,n.config.apiHost,t,l),h)})}async function j_(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},AA),e);try{const i=new CA(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw lc(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const l=s.ok?a.errorMessage:a.error.message,[c,h]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw lc(n,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw lc(n,"email-already-in-use",a);if(c==="USER_DISABLED")throw lc(n,"user-disabled",a);const p=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw z_(n,p,h);Ur(n,p)}}catch(i){if(i instanceof Oi)throw i;Ur(n,"network-request-failed",{message:String(i)})}}async function Pl(n,e,t,r,i={}){const s=await Mi(n,e,t,r,i);return"mfaPendingCredential"in s&&Ur(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function W_(n,e,t,r){const i=`${e}${t}?${r}`,s=n,a=s.config.emulator?$d(n.config,i):`${n.config.apiScheme}://${i}`;return bA.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function RA(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class CA{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(ri(this.auth,"network-request-failed")),SA.get())})}}function lc(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const i=ri(n,e,r);return i.customData._tokenResponse=t,i}function lp(n){return n!==void 0&&n.enterprise!==void 0}class PA{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return RA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function kA(n,e){return Mi(n,"GET","/v2/recaptchaConfig",Vi(n,e))}/**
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
 */async function NA(n,e){return Mi(n,"POST","/v1/accounts:delete",e)}async function Uc(n,e){return Mi(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ja(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function DA(n,e=!1){const t=Yt(n),r=await t.getIdToken(e),i=qd(r);me(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:Ja(vh(i.auth_time)),issuedAtTime:Ja(vh(i.iat)),expirationTime:Ja(vh(i.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function vh(n){return Number(n)*1e3}function qd(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Tc("JWT malformed, contained fewer than 3 sections"),null;try{const i=P_(t);return i?JSON.parse(i):(Tc("Failed to decode base64 JWT payload"),null)}catch(i){return Tc("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function cp(n){const e=qd(n);return me(e,"internal-error"),me(typeof e.exp<"u","internal-error"),me(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function al(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Oi&&OA(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function OA({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class VA{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Qh{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ja(this.lastLoginAt),this.creationTime=Ja(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function $c(n){var e;const t=n.auth,r=await n.getIdToken(),i=await al(n,Uc(t,{idToken:r}));me(i==null?void 0:i.users.length,t,"internal-error");const s=i.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?H_(s.providerUserInfo):[],l=xA(n.providerData,a),c=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(l!=null&&l.length),p=c?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new Qh(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(n,m)}async function MA(n){const e=Yt(n);await $c(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function xA(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function H_(n){return n.map(e=>{var{providerId:t}=e,r=Fd(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function LA(n,e){const t=await j_(n,{},async()=>{const r=Rl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await W_(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:r};return n.emulatorConfig&&sa(n.emulatorConfig.host)&&(c.credentials="include"),B_.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function FA(n,e){return Mi(n,"POST","/v2/accounts:revokeToken",Vi(n,e))}/**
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
 */class Co{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){me(e.idToken,"internal-error"),me(typeof e.idToken<"u","internal-error"),me(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):cp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){me(e.length!==0,"internal-error");const t=cp(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(me(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:i,expiresIn:s}=await LA(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new Co;return r&&(me(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(me(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(me(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Co,this.toJSON())}_performRefresh(){return Ii("not implemented")}}/**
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
 */function Wi(n,e){me(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Mr{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Fd(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new VA(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Qh(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await al(this,this.stsTokenManager.getToken(this.auth,e));return me(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return DA(this,e)}reload(){return MA(this)}_assign(e){this!==e&&(me(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Mr(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){me(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await $c(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Sr(this.auth.app))return Promise.reject(Ri(this.auth));const e=await this.getIdToken();return await al(this,NA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,l,c,h,p;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,g=(i=t.email)!==null&&i!==void 0?i:void 0,T=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,E=(a=t.photoURL)!==null&&a!==void 0?a:void 0,N=(l=t.tenantId)!==null&&l!==void 0?l:void 0,R=(c=t._redirectEventId)!==null&&c!==void 0?c:void 0,L=(h=t.createdAt)!==null&&h!==void 0?h:void 0,$=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:B,emailVerified:re,isAnonymous:ve,providerData:K,stsTokenManager:b}=t;me(B&&b,e,"internal-error");const w=Co.fromJSON(this.name,b);me(typeof B=="string",e,"internal-error"),Wi(m,e.name),Wi(g,e.name),me(typeof re=="boolean",e,"internal-error"),me(typeof ve=="boolean",e,"internal-error"),Wi(T,e.name),Wi(E,e.name),Wi(N,e.name),Wi(R,e.name),Wi(L,e.name),Wi($,e.name);const y=new Mr({uid:B,auth:e,email:g,emailVerified:re,displayName:m,isAnonymous:ve,photoURL:E,phoneNumber:T,tenantId:N,stsTokenManager:w,createdAt:L,lastLoginAt:$});return K&&Array.isArray(K)&&(y.providerData=K.map(A=>Object.assign({},A))),R&&(y._redirectEventId=R),y}static async _fromIdTokenResponse(e,t,r=!1){const i=new Co;i.updateFromServerResponse(t);const s=new Mr({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await $c(s),s}static async _fromGetAccountInfoResponse(e,t,r){const i=t.users[0];me(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?H_(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new Co;l.updateFromIdToken(r);const c=new Mr({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Qh(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(c,h),c}}/**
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
 */const up=new Map;function Ai(n){Ni(n instanceof Function,"Expected a class definition");let e=up.get(n);return e?(Ni(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,up.set(n,e),e)}/**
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
 */class G_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}G_.type="NONE";const hp=G_;/**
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
 */function Ic(n,e,t){return`firebase:${n}:${e}:${t}`}class Po{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=Ic(this.userKey,i.apiKey,s),this.fullPersistenceKey=Ic("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Uc(this.auth,{idToken:e}).catch(()=>{});return t?Mr._fromGetAccountInfoResponse(this.auth,t,e):null}return Mr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new Po(Ai(hp),e,r);const i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let s=i[0]||Ai(hp);const a=Ic(r,e.config.apiKey,e.name);let l=null;for(const h of t)try{const p=await h._get(a);if(p){let m;if(typeof p=="string"){const g=await Uc(e,{idToken:p}).catch(()=>{});if(!g)break;m=await Mr._fromGetAccountInfoResponse(e,g,p)}else m=Mr._fromJSON(e,p);h!==s&&(l=m),s=h;break}}catch{}const c=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!c.length?new Po(s,e,r):(s=c[0],l&&await s._set(a,l.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new Po(s,e,r))}}/**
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
 */function dp(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(J_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(K_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Z_(e))return"Blackberry";if(ev(e))return"Webos";if(Q_(e))return"Safari";if((e.includes("chrome/")||Y_(e))&&!e.includes("edge/"))return"Chrome";if(X_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function K_(n=Kn()){return/firefox\//i.test(n)}function Q_(n=Kn()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Y_(n=Kn()){return/crios\//i.test(n)}function J_(n=Kn()){return/iemobile/i.test(n)}function X_(n=Kn()){return/android/i.test(n)}function Z_(n=Kn()){return/blackberry/i.test(n)}function ev(n=Kn()){return/webos/i.test(n)}function zd(n=Kn()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function UA(n=Kn()){var e;return zd(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function $A(){return tI()&&document.documentMode===10}function tv(n=Kn()){return zd(n)||X_(n)||ev(n)||Z_(n)||/windows phone/i.test(n)||J_(n)}/**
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
 */function nv(n,e=[]){let t;switch(n){case"Browser":t=dp(Kn());break;case"Worker":t=`${dp(Kn())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${aa}/${r}`}/**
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
 */class qA{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=s=>new Promise((a,l)=>{try{const c=e(s);a(c)}catch(c){l(c)}});r.onAbort=t,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function zA(n,e={}){return Mi(n,"GET","/v2/passwordPolicy",Vi(n,e))}/**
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
 */const BA=6;class jA{constructor(e){var t,r,i,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:BA,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(t=c.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(s=c.containsUppercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(a=c.containsNumericCharacter)!==null&&a!==void 0?a:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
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
 */class WA{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new fp(this),this.idTokenSubscription=new fp(this),this.beforeStateQueue=new qA(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=q_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ai(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await Po.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Uc(this,{idToken:e}),r=await Mr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Sr(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return me(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await $c(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=IA()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Sr(this.app))return Promise.reject(Ri(this));const t=e?Yt(e):null;return t&&me(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&me(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Sr(this.app)?Promise.reject(Ri(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Sr(this.app)?Promise.reject(Ri(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ai(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await zA(this),t=new jA(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new oa("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await FA(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Ai(e)||this._popupRedirectResolver;me(t,this,"argument-error"),this.redirectPersistenceManager=await Po.create(this,[Ai(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(me(l,this,"internal-error"),l.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,r,i);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return me(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=nv(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Sr(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&wA(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function _s(n){return Yt(n)}class fp{constructor(e){this.auth=e,this.observer=null,this.addObserver=lI(t=>this.observer=t)}get next(){return me(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let vu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function HA(n){vu=n}function rv(n){return vu.loadJS(n)}function GA(){return vu.recaptchaEnterpriseScript}function KA(){return vu.gapiScript}function QA(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class YA{constructor(){this.enterprise=new JA}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class JA{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const XA="recaptcha-enterprise",iv="NO_RECAPTCHA";class ZA{constructor(e){this.type=XA,this.auth=_s(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,l)=>{kA(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const h=new PA(c);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(c=>{l(c)})})}function i(s,a,l){const c=window.grecaptcha;lp(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(iv)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new YA().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(l=>{if(!t&&lp(window.grecaptcha))i(l,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=GA();c.length!==0&&(c+=l),rv(c).then(()=>{i(l,s,a)}).catch(h=>{a(h)})}}).catch(l=>{a(l)})})}}async function pp(n,e,t,r=!1,i=!1){const s=new ZA(n);let a;if(i)a=iv;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,h=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function qc(n,e,t,r,i){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await pp(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await pp(n,e,t,t==="getOobCode");return r(n,l)}else return Promise.reject(a)})}/**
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
 */function eb(n,e){const t=xd(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(Qs(s,e??{}))return i;Ur(i,"already-initialized")}return t.initialize({options:e})}function tb(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Ai);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function nb(n,e,t){const r=_s(n);me(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=sv(e),{host:a,port:l}=rb(e),c=l===null?"":`:${l}`,h={url:`${s}//${a}${c}/`},p=Object.freeze({host:a,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){me(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),me(Qs(h,r.config.emulator)&&Qs(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,sa(a)?(D_(`${s}//${a}${c}`),QT("Auth",!0)):ib()}function sv(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function rb(n){const e=sv(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:mp(r.substr(s.length+1))}}else{const[s,a]=r.split(":");return{host:s,port:mp(a)}}}function mp(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function ib(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Bd{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ii("not implemented")}_getIdTokenResponse(e){return Ii("not implemented")}_linkToIdToken(e,t){return Ii("not implemented")}_getReauthenticationResolver(e){return Ii("not implemented")}}async function sb(n,e){return Mi(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function ob(n,e){return Pl(n,"POST","/v1/accounts:signInWithPassword",Vi(n,e))}async function ab(n,e){return Mi(n,"POST","/v1/accounts:sendOobCode",Vi(n,e))}async function lb(n,e){return ab(n,e)}/**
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
 */async function cb(n,e){return Pl(n,"POST","/v1/accounts:signInWithEmailLink",Vi(n,e))}async function ub(n,e){return Pl(n,"POST","/v1/accounts:signInWithEmailLink",Vi(n,e))}/**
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
 */class ll extends Bd{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new ll(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new ll(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qc(e,t,"signInWithPassword",ob);case"emailLink":return cb(e,{email:this._email,oobCode:this._password});default:Ur(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qc(e,r,"signUpPassword",sb);case"emailLink":return ub(e,{idToken:t,email:this._email,oobCode:this._password});default:Ur(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function ko(n,e){return Pl(n,"POST","/v1/accounts:signInWithIdp",Vi(n,e))}/**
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
 */const hb="http://localhost";class Ys extends Bd{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ys(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ur("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Fd(t,["providerId","signInMethod"]);if(!r||!i)return null;const a=new Ys(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return ko(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,ko(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,ko(e,t)}buildRequest(){const e={requestUri:hb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Rl(t)}return e}}/**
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
 */function db(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function fb(n){const e=$a(qa(n)).link,t=e?$a(qa(e)).deep_link_id:null,r=$a(qa(n)).deep_link_id;return(r?$a(qa(r)).link:null)||r||t||e||n}class jd{constructor(e){var t,r,i,s,a,l;const c=$a(qa(e)),h=(t=c.apiKey)!==null&&t!==void 0?t:null,p=(r=c.oobCode)!==null&&r!==void 0?r:null,m=db((i=c.mode)!==null&&i!==void 0?i:null);me(h&&p&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=p,this.continueUrl=(s=c.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=c.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=c.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=fb(e);try{return new jd(t)}catch{return null}}}/**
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
 */class la{constructor(){this.providerId=la.PROVIDER_ID}static credential(e,t){return ll._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=jd.parseLink(t);return me(r,"argument-error"),ll._fromEmailAndCode(e,r.code,r.tenantId)}}la.PROVIDER_ID="password";la.EMAIL_PASSWORD_SIGN_IN_METHOD="password";la.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class ov{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class kl extends ov{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Gi extends kl{constructor(){super("facebook.com")}static credential(e){return Ys._fromParams({providerId:Gi.PROVIDER_ID,signInMethod:Gi.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gi.credentialFromTaggedObject(e)}static credentialFromError(e){return Gi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gi.credential(e.oauthAccessToken)}catch{return null}}}Gi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gi.PROVIDER_ID="facebook.com";/**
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
 */class Ki extends kl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ys._fromParams({providerId:Ki.PROVIDER_ID,signInMethod:Ki.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Ki.credentialFromTaggedObject(e)}static credentialFromError(e){return Ki.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Ki.credential(t,r)}catch{return null}}}Ki.GOOGLE_SIGN_IN_METHOD="google.com";Ki.PROVIDER_ID="google.com";/**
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
 */class Qi extends kl{constructor(){super("github.com")}static credential(e){return Ys._fromParams({providerId:Qi.PROVIDER_ID,signInMethod:Qi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qi.credentialFromTaggedObject(e)}static credentialFromError(e){return Qi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qi.credential(e.oauthAccessToken)}catch{return null}}}Qi.GITHUB_SIGN_IN_METHOD="github.com";Qi.PROVIDER_ID="github.com";/**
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
 */class Yi extends kl{constructor(){super("twitter.com")}static credential(e,t){return Ys._fromParams({providerId:Yi.PROVIDER_ID,signInMethod:Yi.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Yi.credentialFromTaggedObject(e)}static credentialFromError(e){return Yi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Yi.credential(t,r)}catch{return null}}}Yi.TWITTER_SIGN_IN_METHOD="twitter.com";Yi.PROVIDER_ID="twitter.com";/**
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
 */async function pb(n,e){return Pl(n,"POST","/v1/accounts:signUp",Vi(n,e))}/**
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
 */class Js{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){const s=await Mr._fromIdTokenResponse(e,r,i),a=gp(r);return new Js({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const i=gp(r);return new Js({user:e,providerId:i,_tokenResponse:r,operationType:t})}}function gp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class zc extends Oi{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,zc.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new zc(e,t,r,i)}}function av(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?zc._fromErrorAndOperation(n,s,e,r):s})}async function mb(n,e,t=!1){const r=await al(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Js._forOperation(n,"link",r)}/**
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
 */async function gb(n,e,t=!1){const{auth:r}=n;if(Sr(r.app))return Promise.reject(Ri(r));const i="reauthenticate";try{const s=await al(n,av(r,i,e,n),t);me(s.idToken,r,"internal-error");const a=qd(s.idToken);me(a,r,"internal-error");const{sub:l}=a;return me(n.uid===l,r,"user-mismatch"),Js._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Ur(r,"user-mismatch"),s}}/**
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
 */async function lv(n,e,t=!1){if(Sr(n.app))return Promise.reject(Ri(n));const r="signIn",i=await av(n,r,e),s=await Js._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function _b(n,e){return lv(_s(n),e)}/**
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
 */async function cv(n){const e=_s(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function vb(n,e,t){const r=_s(n);await qc(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",lb)}async function yb(n,e,t){if(Sr(n.app))return Promise.reject(Ri(n));const r=_s(n),a=await qc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",pb).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&cv(n),c}),l=await Js._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(l.user),l}function uv(n,e,t){return Sr(n.app)?Promise.reject(Ri(n)):_b(Yt(n),la.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&cv(n),r})}function wb(n,e,t,r){return Yt(n).onIdTokenChanged(e,t,r)}function Eb(n,e,t){return Yt(n).beforeAuthStateChanged(e,t)}function Tb(n,e,t,r){return Yt(n).onAuthStateChanged(e,t,r)}function hv(n){return Yt(n).signOut()}async function Ib(n){return Yt(n).delete()}const Bc="__sak";/**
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
 */class dv{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Bc,"1"),this.storage.removeItem(Bc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const Ab=1e3,bb=10;class fv extends dv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=tv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,c)=>{this.notifyListeners(a,c)});return}const r=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);$A()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,bb):i()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Ab)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}fv.type="LOCAL";const Sb=fv;/**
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
 */class pv extends dv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}pv.type="SESSION";const mv=pv;/**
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
 */function Rb(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class yu{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const r=new yu(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(a).map(async h=>h(t.origin,s)),c=await Rb(l);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}yu.receivers=[];/**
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
 */function Wd(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class Cb{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((l,c)=>{const h=Wd("",20);i.port1.start();const p=setTimeout(()=>{c(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(m){const g=m;if(g.data.eventId===h)switch(g.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(g.data.response);break;default:clearTimeout(p),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function ii(){return window}function Pb(n){ii().location.href=n}/**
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
 */function gv(){return typeof ii().WorkerGlobalScope<"u"&&typeof ii().importScripts=="function"}async function kb(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Nb(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Db(){return gv()?self:null}/**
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
 */const _v="firebaseLocalStorageDb",Ob=1,jc="firebaseLocalStorage",vv="fbase_key";class Nl{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function wu(n,e){return n.transaction([jc],e?"readwrite":"readonly").objectStore(jc)}function Vb(){const n=indexedDB.deleteDatabase(_v);return new Nl(n).toPromise()}function Yh(){const n=indexedDB.open(_v,Ob);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(jc,{keyPath:vv})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(jc)?e(r):(r.close(),await Vb(),e(await Yh()))})})}async function _p(n,e,t){const r=wu(n,!0).put({[vv]:e,value:t});return new Nl(r).toPromise()}async function Mb(n,e){const t=wu(n,!1).get(e),r=await new Nl(t).toPromise();return r===void 0?null:r.value}function vp(n,e){const t=wu(n,!0).delete(e);return new Nl(t).toPromise()}const xb=800,Lb=3;class yv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Yh(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>Lb)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return gv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=yu._getInstance(Db()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await kb(),!this.activeServiceWorker)return;this.sender=new Cb(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Nb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Yh();return await _p(e,Bc,"1"),await vp(e,Bc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>_p(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>Mb(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>vp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=wu(i,!1).getAll();return new Nl(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),xb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}yv.type="LOCAL";const Fb=yv;new Cl(3e4,6e4);/**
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
 */function Ub(n,e){return e?Ai(e):(me(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Hd extends Bd{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ko(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ko(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ko(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function $b(n){return lv(n.auth,new Hd(n),n.bypassAuthState)}function qb(n){const{auth:e,user:t}=n;return me(t,e,"internal-error"),gb(t,new Hd(n),n.bypassAuthState)}async function zb(n){const{auth:e,user:t}=n;return me(t,e,"internal-error"),mb(t,new Hd(n),n.bypassAuthState)}/**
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
 */class wv{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:l}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return $b;case"linkViaPopup":case"linkViaRedirect":return zb;case"reauthViaPopup":case"reauthViaRedirect":return qb;default:Ur(this.auth,"internal-error")}}resolve(e){Ni(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ni(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Bb=new Cl(2e3,1e4);class Io extends wv{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,Io.currentPopupAction&&Io.currentPopupAction.cancel(),Io.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return me(e,this.auth,"internal-error"),e}async onExecution(){Ni(this.filter.length===1,"Popup operations only handle one event");const e=Wd();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ri(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ri(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Io.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ri(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Bb.get())};e()}}Io.currentPopupAction=null;/**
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
 */const jb="pendingRedirect",Ac=new Map;class Wb extends wv{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Ac.get(this.auth._key());if(!e){try{const r=await Hb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Ac.set(this.auth._key(),e)}return this.bypassAuthState||Ac.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Hb(n,e){const t=Qb(e),r=Kb(n);if(!await r._isAvailable())return!1;const i=await r._get(t)==="true";return await r._remove(t),i}function Gb(n,e){Ac.set(n._key(),e)}function Kb(n){return Ai(n._redirectPersistence)}function Qb(n){return Ic(jb,n.config.apiKey,n.name)}async function Yb(n,e,t=!1){if(Sr(n.app))return Promise.reject(Ri(n));const r=_s(n),i=Ub(r,e),a=await new Wb(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const Jb=600*1e3;class Xb{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Zb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Ev(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(ri(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Jb&&this.cachedEventUids.clear(),this.cachedEventUids.has(yp(e))}saveEventToCache(e){this.cachedEventUids.add(yp(e)),this.lastProcessedEventTime=Date.now()}}function yp(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ev({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Zb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ev(n);default:return!1}}/**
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
 */async function e0(n,e={}){return Mi(n,"GET","/v1/projects",e)}/**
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
 */const t0=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,n0=/^https?/;async function r0(n){if(n.config.emulator)return;const{authorizedDomains:e}=await e0(n);for(const t of e)try{if(i0(t))return}catch{}Ur(n,"unauthorized-domain")}function i0(n){const e=Kh(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!n0.test(t))return!1;if(t0.test(n))return r===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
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
 */const s0=new Cl(3e4,6e4);function wp(){const n=ii().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function o0(n){return new Promise((e,t)=>{var r,i,s;function a(){wp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{wp(),t(ri(n,"network-request-failed"))},timeout:s0.get()})}if(!((i=(r=ii().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=ii().gapi)===null||s===void 0)&&s.load)a();else{const l=QA("iframefcb");return ii()[l]=()=>{gapi.load?a():t(ri(n,"network-request-failed"))},rv(`${KA()}?onload=${l}`).catch(c=>t(c))}}).catch(e=>{throw bc=null,e})}let bc=null;function a0(n){return bc=bc||o0(n),bc}/**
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
 */const l0=new Cl(5e3,15e3),c0="__/auth/iframe",u0="emulator/auth/iframe",h0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},d0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function f0(n){const e=n.config;me(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?$d(e,u0):`https://${n.config.authDomain}/${c0}`,r={apiKey:e.apiKey,appName:n.name,v:aa},i=d0.get(n.config.apiHost);i&&(r.eid=i);const s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Rl(r).slice(1)}`}async function p0(n){const e=await a0(n),t=ii().gapi;return me(t,n,"internal-error"),e.open({where:document.body,url:f0(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:h0,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const a=ri(n,"network-request-failed"),l=ii().setTimeout(()=>{s(a)},l0.get());function c(){ii().clearTimeout(l),i(r)}r.ping(c).then(c,()=>{s(a)})}))}/**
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
 */const m0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},g0=500,_0=600,v0="_blank",y0="http://localhost";class Ep{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function w0(n,e,t,r=g0,i=_0){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c=Object.assign(Object.assign({},m0),{width:r.toString(),height:i.toString(),top:s,left:a}),h=Kn().toLowerCase();t&&(l=Y_(h)?v0:t),K_(h)&&(e=e||y0,c.scrollbars="yes");const p=Object.entries(c).reduce((g,[T,E])=>`${g}${T}=${E},`,"");if(UA(h)&&l!=="_self")return E0(e||"",l),new Ep(null);const m=window.open(e||"",l,p);me(m,n,"popup-blocked");try{m.focus()}catch{}return new Ep(m)}function E0(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const T0="__/auth/handler",I0="emulator/auth/handler",A0=encodeURIComponent("fac");async function Tp(n,e,t,r,i,s){me(n.config.authDomain,n,"auth-domain-config-required"),me(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:aa,eventId:i};if(e instanceof ov){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",aI(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,m]of Object.entries({}))a[p]=m}if(e instanceof kl){const p=e.getScopes().filter(m=>m!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);const l=a;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const c=await n._getAppCheckToken(),h=c?`#${A0}=${encodeURIComponent(c)}`:"";return`${b0(n)}?${Rl(l).slice(1)}${h}`}function b0({config:n}){return n.emulator?$d(n,I0):`https://${n.authDomain}/${T0}`}/**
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
 */const yh="webStorageSupport";class S0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=mv,this._completeRedirectFn=Yb,this._overrideRedirectResult=Gb}async _openPopup(e,t,r,i){var s;Ni((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await Tp(e,t,r,Kh(),i);return w0(e,a,Wd())}async _openRedirect(e,t,r,i){await this._originValidation(e);const s=await Tp(e,t,r,Kh(),i);return Pb(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(Ni(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await p0(e),r=new Xb(e);return t.register("authEvent",i=>(me(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(yh,{type:yh},i=>{var s;const a=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[yh];a!==void 0&&t(!!a),Ur(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=r0(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return tv()||Q_()||zd()}}const R0=S0;var Ip="@firebase/auth",Ap="1.10.8";/**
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
 */class C0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){me(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function P0(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function k0(n){us(new Pi("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;me(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:nv(n)},h=new WA(r,i,s,c);return tb(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),us(new Pi("auth-internal",e=>{const t=_s(e.getProvider("auth").getImmediate());return(r=>new C0(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Si(Ip,Ap,P0(n)),Si(Ip,Ap,"esm2017")}/**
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
 */const N0=300,D0=N_("authIdTokenMaxAge")||N0;let bp=null;const O0=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>D0)return;const i=t==null?void 0:t.token;bp!==i&&(bp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Tv(n=x_()){const e=xd(n,"auth");if(e.isInitialized())return e.getImmediate();const t=eb(n,{popupRedirectResolver:R0,persistence:[Fb,Sb,mv]}),r=N_("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const a=O0(s.toString());Eb(t,a,()=>a(t.currentUser)),wb(t,l=>a(l))}}const i=HT("auth");return i&&nb(t,`http://${i}`),t}function V0(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}HA({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{const s=ri("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",V0().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});k0("Browser");var M0="firebase",x0="11.10.0";/**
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
 */Si(M0,x0,"app");var Sp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var is,Iv;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,w){function y(){}y.prototype=w.prototype,b.D=w.prototype,b.prototype=new y,b.prototype.constructor=b,b.C=function(A,C,D){for(var S=Array(arguments.length-2),Me=2;Me<arguments.length;Me++)S[Me-2]=arguments[Me];return w.prototype[C].apply(A,S)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,w,y){y||(y=0);var A=Array(16);if(typeof w=="string")for(var C=0;16>C;++C)A[C]=w.charCodeAt(y++)|w.charCodeAt(y++)<<8|w.charCodeAt(y++)<<16|w.charCodeAt(y++)<<24;else for(C=0;16>C;++C)A[C]=w[y++]|w[y++]<<8|w[y++]<<16|w[y++]<<24;w=b.g[0],y=b.g[1],C=b.g[2];var D=b.g[3],S=w+(D^y&(C^D))+A[0]+3614090360&4294967295;w=y+(S<<7&4294967295|S>>>25),S=D+(C^w&(y^C))+A[1]+3905402710&4294967295,D=w+(S<<12&4294967295|S>>>20),S=C+(y^D&(w^y))+A[2]+606105819&4294967295,C=D+(S<<17&4294967295|S>>>15),S=y+(w^C&(D^w))+A[3]+3250441966&4294967295,y=C+(S<<22&4294967295|S>>>10),S=w+(D^y&(C^D))+A[4]+4118548399&4294967295,w=y+(S<<7&4294967295|S>>>25),S=D+(C^w&(y^C))+A[5]+1200080426&4294967295,D=w+(S<<12&4294967295|S>>>20),S=C+(y^D&(w^y))+A[6]+2821735955&4294967295,C=D+(S<<17&4294967295|S>>>15),S=y+(w^C&(D^w))+A[7]+4249261313&4294967295,y=C+(S<<22&4294967295|S>>>10),S=w+(D^y&(C^D))+A[8]+1770035416&4294967295,w=y+(S<<7&4294967295|S>>>25),S=D+(C^w&(y^C))+A[9]+2336552879&4294967295,D=w+(S<<12&4294967295|S>>>20),S=C+(y^D&(w^y))+A[10]+4294925233&4294967295,C=D+(S<<17&4294967295|S>>>15),S=y+(w^C&(D^w))+A[11]+2304563134&4294967295,y=C+(S<<22&4294967295|S>>>10),S=w+(D^y&(C^D))+A[12]+1804603682&4294967295,w=y+(S<<7&4294967295|S>>>25),S=D+(C^w&(y^C))+A[13]+4254626195&4294967295,D=w+(S<<12&4294967295|S>>>20),S=C+(y^D&(w^y))+A[14]+2792965006&4294967295,C=D+(S<<17&4294967295|S>>>15),S=y+(w^C&(D^w))+A[15]+1236535329&4294967295,y=C+(S<<22&4294967295|S>>>10),S=w+(C^D&(y^C))+A[1]+4129170786&4294967295,w=y+(S<<5&4294967295|S>>>27),S=D+(y^C&(w^y))+A[6]+3225465664&4294967295,D=w+(S<<9&4294967295|S>>>23),S=C+(w^y&(D^w))+A[11]+643717713&4294967295,C=D+(S<<14&4294967295|S>>>18),S=y+(D^w&(C^D))+A[0]+3921069994&4294967295,y=C+(S<<20&4294967295|S>>>12),S=w+(C^D&(y^C))+A[5]+3593408605&4294967295,w=y+(S<<5&4294967295|S>>>27),S=D+(y^C&(w^y))+A[10]+38016083&4294967295,D=w+(S<<9&4294967295|S>>>23),S=C+(w^y&(D^w))+A[15]+3634488961&4294967295,C=D+(S<<14&4294967295|S>>>18),S=y+(D^w&(C^D))+A[4]+3889429448&4294967295,y=C+(S<<20&4294967295|S>>>12),S=w+(C^D&(y^C))+A[9]+568446438&4294967295,w=y+(S<<5&4294967295|S>>>27),S=D+(y^C&(w^y))+A[14]+3275163606&4294967295,D=w+(S<<9&4294967295|S>>>23),S=C+(w^y&(D^w))+A[3]+4107603335&4294967295,C=D+(S<<14&4294967295|S>>>18),S=y+(D^w&(C^D))+A[8]+1163531501&4294967295,y=C+(S<<20&4294967295|S>>>12),S=w+(C^D&(y^C))+A[13]+2850285829&4294967295,w=y+(S<<5&4294967295|S>>>27),S=D+(y^C&(w^y))+A[2]+4243563512&4294967295,D=w+(S<<9&4294967295|S>>>23),S=C+(w^y&(D^w))+A[7]+1735328473&4294967295,C=D+(S<<14&4294967295|S>>>18),S=y+(D^w&(C^D))+A[12]+2368359562&4294967295,y=C+(S<<20&4294967295|S>>>12),S=w+(y^C^D)+A[5]+4294588738&4294967295,w=y+(S<<4&4294967295|S>>>28),S=D+(w^y^C)+A[8]+2272392833&4294967295,D=w+(S<<11&4294967295|S>>>21),S=C+(D^w^y)+A[11]+1839030562&4294967295,C=D+(S<<16&4294967295|S>>>16),S=y+(C^D^w)+A[14]+4259657740&4294967295,y=C+(S<<23&4294967295|S>>>9),S=w+(y^C^D)+A[1]+2763975236&4294967295,w=y+(S<<4&4294967295|S>>>28),S=D+(w^y^C)+A[4]+1272893353&4294967295,D=w+(S<<11&4294967295|S>>>21),S=C+(D^w^y)+A[7]+4139469664&4294967295,C=D+(S<<16&4294967295|S>>>16),S=y+(C^D^w)+A[10]+3200236656&4294967295,y=C+(S<<23&4294967295|S>>>9),S=w+(y^C^D)+A[13]+681279174&4294967295,w=y+(S<<4&4294967295|S>>>28),S=D+(w^y^C)+A[0]+3936430074&4294967295,D=w+(S<<11&4294967295|S>>>21),S=C+(D^w^y)+A[3]+3572445317&4294967295,C=D+(S<<16&4294967295|S>>>16),S=y+(C^D^w)+A[6]+76029189&4294967295,y=C+(S<<23&4294967295|S>>>9),S=w+(y^C^D)+A[9]+3654602809&4294967295,w=y+(S<<4&4294967295|S>>>28),S=D+(w^y^C)+A[12]+3873151461&4294967295,D=w+(S<<11&4294967295|S>>>21),S=C+(D^w^y)+A[15]+530742520&4294967295,C=D+(S<<16&4294967295|S>>>16),S=y+(C^D^w)+A[2]+3299628645&4294967295,y=C+(S<<23&4294967295|S>>>9),S=w+(C^(y|~D))+A[0]+4096336452&4294967295,w=y+(S<<6&4294967295|S>>>26),S=D+(y^(w|~C))+A[7]+1126891415&4294967295,D=w+(S<<10&4294967295|S>>>22),S=C+(w^(D|~y))+A[14]+2878612391&4294967295,C=D+(S<<15&4294967295|S>>>17),S=y+(D^(C|~w))+A[5]+4237533241&4294967295,y=C+(S<<21&4294967295|S>>>11),S=w+(C^(y|~D))+A[12]+1700485571&4294967295,w=y+(S<<6&4294967295|S>>>26),S=D+(y^(w|~C))+A[3]+2399980690&4294967295,D=w+(S<<10&4294967295|S>>>22),S=C+(w^(D|~y))+A[10]+4293915773&4294967295,C=D+(S<<15&4294967295|S>>>17),S=y+(D^(C|~w))+A[1]+2240044497&4294967295,y=C+(S<<21&4294967295|S>>>11),S=w+(C^(y|~D))+A[8]+1873313359&4294967295,w=y+(S<<6&4294967295|S>>>26),S=D+(y^(w|~C))+A[15]+4264355552&4294967295,D=w+(S<<10&4294967295|S>>>22),S=C+(w^(D|~y))+A[6]+2734768916&4294967295,C=D+(S<<15&4294967295|S>>>17),S=y+(D^(C|~w))+A[13]+1309151649&4294967295,y=C+(S<<21&4294967295|S>>>11),S=w+(C^(y|~D))+A[4]+4149444226&4294967295,w=y+(S<<6&4294967295|S>>>26),S=D+(y^(w|~C))+A[11]+3174756917&4294967295,D=w+(S<<10&4294967295|S>>>22),S=C+(w^(D|~y))+A[2]+718787259&4294967295,C=D+(S<<15&4294967295|S>>>17),S=y+(D^(C|~w))+A[9]+3951481745&4294967295,b.g[0]=b.g[0]+w&4294967295,b.g[1]=b.g[1]+(C+(S<<21&4294967295|S>>>11))&4294967295,b.g[2]=b.g[2]+C&4294967295,b.g[3]=b.g[3]+D&4294967295}r.prototype.u=function(b,w){w===void 0&&(w=b.length);for(var y=w-this.blockSize,A=this.B,C=this.h,D=0;D<w;){if(C==0)for(;D<=y;)i(this,b,D),D+=this.blockSize;if(typeof b=="string"){for(;D<w;)if(A[C++]=b.charCodeAt(D++),C==this.blockSize){i(this,A),C=0;break}}else for(;D<w;)if(A[C++]=b[D++],C==this.blockSize){i(this,A),C=0;break}}this.h=C,this.o+=w},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var w=1;w<b.length-8;++w)b[w]=0;var y=8*this.o;for(w=b.length-8;w<b.length;++w)b[w]=y&255,y/=256;for(this.u(b),b=Array(16),w=y=0;4>w;++w)for(var A=0;32>A;A+=8)b[y++]=this.g[w]>>>A&255;return b};function s(b,w){var y=l;return Object.prototype.hasOwnProperty.call(y,b)?y[b]:y[b]=w(b)}function a(b,w){this.h=w;for(var y=[],A=!0,C=b.length-1;0<=C;C--){var D=b[C]|0;A&&D==w||(y[C]=D,A=!1)}this.g=y}var l={};function c(b){return-128<=b&&128>b?s(b,function(w){return new a([w|0],0>w?-1:0)}):new a([b|0],0>b?-1:0)}function h(b){if(isNaN(b)||!isFinite(b))return m;if(0>b)return R(h(-b));for(var w=[],y=1,A=0;b>=y;A++)w[A]=b/y|0,y*=4294967296;return new a(w,0)}function p(b,w){if(b.length==0)throw Error("number format error: empty string");if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(b.charAt(0)=="-")return R(p(b.substring(1),w));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=h(Math.pow(w,8)),A=m,C=0;C<b.length;C+=8){var D=Math.min(8,b.length-C),S=parseInt(b.substring(C,C+D),w);8>D?(D=h(Math.pow(w,D)),A=A.j(D).add(h(S))):(A=A.j(y),A=A.add(h(S)))}return A}var m=c(0),g=c(1),T=c(16777216);n=a.prototype,n.m=function(){if(N(this))return-R(this).m();for(var b=0,w=1,y=0;y<this.g.length;y++){var A=this.i(y);b+=(0<=A?A:4294967296+A)*w,w*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(E(this))return"0";if(N(this))return"-"+R(this).toString(b);for(var w=h(Math.pow(b,6)),y=this,A="";;){var C=re(y,w).g;y=L(y,C.j(w));var D=((0<y.g.length?y.g[0]:y.h)>>>0).toString(b);if(y=C,E(y))return D+A;for(;6>D.length;)D="0"+D;A=D+A}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function E(b){if(b.h!=0)return!1;for(var w=0;w<b.g.length;w++)if(b.g[w]!=0)return!1;return!0}function N(b){return b.h==-1}n.l=function(b){return b=L(this,b),N(b)?-1:E(b)?0:1};function R(b){for(var w=b.g.length,y=[],A=0;A<w;A++)y[A]=~b.g[A];return new a(y,~b.h).add(g)}n.abs=function(){return N(this)?R(this):this},n.add=function(b){for(var w=Math.max(this.g.length,b.g.length),y=[],A=0,C=0;C<=w;C++){var D=A+(this.i(C)&65535)+(b.i(C)&65535),S=(D>>>16)+(this.i(C)>>>16)+(b.i(C)>>>16);A=S>>>16,D&=65535,S&=65535,y[C]=S<<16|D}return new a(y,y[y.length-1]&-2147483648?-1:0)};function L(b,w){return b.add(R(w))}n.j=function(b){if(E(this)||E(b))return m;if(N(this))return N(b)?R(this).j(R(b)):R(R(this).j(b));if(N(b))return R(this.j(R(b)));if(0>this.l(T)&&0>b.l(T))return h(this.m()*b.m());for(var w=this.g.length+b.g.length,y=[],A=0;A<2*w;A++)y[A]=0;for(A=0;A<this.g.length;A++)for(var C=0;C<b.g.length;C++){var D=this.i(A)>>>16,S=this.i(A)&65535,Me=b.i(C)>>>16,Cn=b.i(C)&65535;y[2*A+2*C]+=S*Cn,$(y,2*A+2*C),y[2*A+2*C+1]+=D*Cn,$(y,2*A+2*C+1),y[2*A+2*C+1]+=S*Me,$(y,2*A+2*C+1),y[2*A+2*C+2]+=D*Me,$(y,2*A+2*C+2)}for(A=0;A<w;A++)y[A]=y[2*A+1]<<16|y[2*A];for(A=w;A<2*w;A++)y[A]=0;return new a(y,0)};function $(b,w){for(;(b[w]&65535)!=b[w];)b[w+1]+=b[w]>>>16,b[w]&=65535,w++}function B(b,w){this.g=b,this.h=w}function re(b,w){if(E(w))throw Error("division by zero");if(E(b))return new B(m,m);if(N(b))return w=re(R(b),w),new B(R(w.g),R(w.h));if(N(w))return w=re(b,R(w)),new B(R(w.g),w.h);if(30<b.g.length){if(N(b)||N(w))throw Error("slowDivide_ only works with positive integers.");for(var y=g,A=w;0>=A.l(b);)y=ve(y),A=ve(A);var C=K(y,1),D=K(A,1);for(A=K(A,2),y=K(y,2);!E(A);){var S=D.add(A);0>=S.l(b)&&(C=C.add(y),D=S),A=K(A,1),y=K(y,1)}return w=L(b,C.j(w)),new B(C,w)}for(C=m;0<=b.l(w);){for(y=Math.max(1,Math.floor(b.m()/w.m())),A=Math.ceil(Math.log(y)/Math.LN2),A=48>=A?1:Math.pow(2,A-48),D=h(y),S=D.j(w);N(S)||0<S.l(b);)y-=A,D=h(y),S=D.j(w);E(D)&&(D=g),C=C.add(D),b=L(b,S)}return new B(C,b)}n.A=function(b){return re(this,b).h},n.and=function(b){for(var w=Math.max(this.g.length,b.g.length),y=[],A=0;A<w;A++)y[A]=this.i(A)&b.i(A);return new a(y,this.h&b.h)},n.or=function(b){for(var w=Math.max(this.g.length,b.g.length),y=[],A=0;A<w;A++)y[A]=this.i(A)|b.i(A);return new a(y,this.h|b.h)},n.xor=function(b){for(var w=Math.max(this.g.length,b.g.length),y=[],A=0;A<w;A++)y[A]=this.i(A)^b.i(A);return new a(y,this.h^b.h)};function ve(b){for(var w=b.g.length+1,y=[],A=0;A<w;A++)y[A]=b.i(A)<<1|b.i(A-1)>>>31;return new a(y,b.h)}function K(b,w){var y=w>>5;w%=32;for(var A=b.g.length-y,C=[],D=0;D<A;D++)C[D]=0<w?b.i(D+y)>>>w|b.i(D+y+1)<<32-w:b.i(D+y);return new a(C,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Iv=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=p,is=a}).apply(typeof Sp<"u"?Sp:typeof self<"u"?self:typeof window<"u"?window:{});var cc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Av,za,bv,Sc,Jh,Sv,Rv,Cv;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,f){return o==Array.prototype||o==Object.prototype||(o[u]=f.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof cc=="object"&&cc];for(var u=0;u<o.length;++u){var f=o[u];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var f=r;o=o.split(".");for(var _=0;_<o.length-1;_++){var O=o[_];if(!(O in f))break e;f=f[O]}o=o[o.length-1],_=f[o],u=u(_),u!=_&&u!=null&&e(f,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var f=0,_=!1,O={next:function(){if(!_&&f<o.length){var V=f++;return{value:u(V,o[V]),done:!1}}return _=!0,{done:!0,value:void 0}}};return O[Symbol.iterator]=function(){return O},O}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,f){return f})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},l=this||self;function c(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function p(o,u,f){return o.call.apply(o.bind,arguments)}function m(o,u,f){if(!o)throw Error();if(2<arguments.length){var _=Array.prototype.slice.call(arguments,2);return function(){var O=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(O,_),o.apply(u,O)}}return function(){return o.apply(u,arguments)}}function g(o,u,f){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,g.apply(null,arguments)}function T(o,u){var f=Array.prototype.slice.call(arguments,1);return function(){var _=f.slice();return _.push.apply(_,arguments),o.apply(this,_)}}function E(o,u){function f(){}f.prototype=u.prototype,o.aa=u.prototype,o.prototype=new f,o.prototype.constructor=o,o.Qb=function(_,O,V){for(var z=Array(arguments.length-2),ze=2;ze<arguments.length;ze++)z[ze-2]=arguments[ze];return u.prototype[O].apply(_,z)}}function N(o){const u=o.length;if(0<u){const f=Array(u);for(let _=0;_<u;_++)f[_]=o[_];return f}return[]}function R(o,u){for(let f=1;f<arguments.length;f++){const _=arguments[f];if(c(_)){const O=o.length||0,V=_.length||0;o.length=O+V;for(let z=0;z<V;z++)o[O+z]=_[z]}else o.push(_)}}class L{constructor(u,f){this.i=u,this.j=f,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function $(o){return/^[\s\xa0]*$/.test(o)}function B(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function re(o){return re[" "](o),o}re[" "]=function(){};var ve=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function K(o,u,f){for(const _ in o)u.call(f,o[_],_,o)}function b(o,u){for(const f in o)u.call(void 0,o[f],f,o)}function w(o){const u={};for(const f in o)u[f]=o[f];return u}const y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function A(o,u){let f,_;for(let O=1;O<arguments.length;O++){_=arguments[O];for(f in _)o[f]=_[f];for(let V=0;V<y.length;V++)f=y[V],Object.prototype.hasOwnProperty.call(_,f)&&(o[f]=_[f])}}function C(o){var u=1;o=o.split(":");const f=[];for(;0<u&&o.length;)f.push(o.shift()),u--;return o.length&&f.push(o.join(":")),f}function D(o){l.setTimeout(()=>{throw o},0)}function S(){var o=Q;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Me{constructor(){this.h=this.g=null}add(u,f){const _=Cn.get();_.set(u,f),this.h?this.h.next=_:this.g=_,this.h=_}}var Cn=new L(()=>new pi,o=>o.reset());class pi{constructor(){this.next=this.g=this.h=null}set(u,f){this.h=u,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let tr,Pn=!1,Q=new Me,Xt=()=>{const o=l.Promise.resolve(void 0);tr=()=>{o.then(nr)}};var nr=()=>{for(var o;o=S();){try{o.h.call(o.g)}catch(f){D(f)}var u=Cn;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}Pn=!1};function yr(){this.s=this.s,this.C=this.C}yr.prototype.s=!1,yr.prototype.ma=function(){this.s||(this.s=!0,this.N())},yr.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Zt(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}Zt.prototype.h=function(){this.defaultPrevented=!0};var vs=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const f=()=>{};l.addEventListener("test",f,u),l.removeEventListener("test",f,u)}catch{}return o})();function cr(o,u){if(Zt.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var f=this.type=o.type,_=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(ve){e:{try{re(u.nodeName);var O=!0;break e}catch{}O=!1}O||(u=null)}}else f=="mouseover"?u=o.fromElement:f=="mouseout"&&(u=o.toElement);this.relatedTarget=u,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:ys[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&cr.aa.h.call(this)}}E(cr,Zt);var ys={2:"touch",3:"pen",4:"mouse"};cr.prototype.h=function(){cr.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var rr="closure_listenable_"+(1e6*Math.random()|0),mi=0;function Li(o,u,f,_,O){this.listener=o,this.proxy=null,this.src=u,this.type=f,this.capture=!!_,this.ha=O,this.key=++mi,this.da=this.fa=!1}function Yn(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ur(o){this.src=o,this.g={},this.h=0}ur.prototype.add=function(o,u,f,_,O){var V=o.toString();o=this.g[V],o||(o=this.g[V]=[],this.h++);var z=Fi(o,u,_,O);return-1<z?(u=o[z],f||(u.fa=!1)):(u=new Li(u,this.src,V,!!_,O),u.fa=f,o.push(u)),u};function zr(o,u){var f=u.type;if(f in o.g){var _=o.g[f],O=Array.prototype.indexOf.call(_,u,void 0),V;(V=0<=O)&&Array.prototype.splice.call(_,O,1),V&&(Yn(u),o.g[f].length==0&&(delete o.g[f],o.h--))}}function Fi(o,u,f,_){for(var O=0;O<o.length;++O){var V=o[O];if(!V.da&&V.listener==u&&V.capture==!!f&&V.ha==_)return O}return-1}var se="closure_lm_"+(1e6*Math.random()|0),gi={};function wr(o,u,f,_,O){if(Array.isArray(u)){for(var V=0;V<u.length;V++)wr(o,u[V],f,_,O);return null}return f=Ts(f),o&&o[rr]?o.K(u,f,h(_)?!!_.capture:!1,O):kn(o,u,f,!1,_,O)}function kn(o,u,f,_,O,V){if(!u)throw Error("Invalid event type");var z=h(O)?!!O.capture:!!O,ze=Ui(o);if(ze||(o[se]=ze=new ur(o)),f=ze.add(u,f,_,z,V),f.proxy)return f;if(_=ws(),f.proxy=_,_.src=o,_.listener=f,o.addEventListener)vs||(O=z),O===void 0&&(O=!1),o.addEventListener(u.toString(),_,O);else if(o.attachEvent)o.attachEvent(Br(u.toString()),_);else if(o.addListener&&o.removeListener)o.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return f}function ws(){function o(f){return u.call(o.src,o.listener,f)}const u=da;return o}function Es(o,u,f,_,O){if(Array.isArray(u))for(var V=0;V<u.length;V++)Es(o,u[V],f,_,O);else _=h(_)?!!_.capture:!!_,f=Ts(f),o&&o[rr]?(o=o.i,u=String(u).toString(),u in o.g&&(V=o.g[u],f=Fi(V,f,_,O),-1<f&&(Yn(V[f]),Array.prototype.splice.call(V,f,1),V.length==0&&(delete o.g[u],o.h--)))):o&&(o=Ui(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Fi(u,f,_,O)),(f=-1<o?u[o]:null)&&An(f))}function An(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[rr])zr(u.i,o);else{var f=o.type,_=o.proxy;u.removeEventListener?u.removeEventListener(f,_,o.capture):u.detachEvent?u.detachEvent(Br(f),_):u.addListener&&u.removeListener&&u.removeListener(_),(f=Ui(u))?(zr(f,o),f.h==0&&(f.src=null,u[se]=null)):Yn(o)}}}function Br(o){return o in gi?gi[o]:gi[o]="on"+o}function da(o,u){if(o.da)o=!0;else{u=new cr(u,this);var f=o.listener,_=o.ha||o.src;o.fa&&An(o),o=f.call(_,u)}return o}function Ui(o){return o=o[se],o instanceof ur?o:null}var $i="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ts(o){return typeof o=="function"?o:(o[$i]||(o[$i]=function(u){return o.handleEvent(u)}),o[$i])}function zt(){yr.call(this),this.i=new ur(this),this.M=this,this.F=null}E(zt,yr),zt.prototype[rr]=!0,zt.prototype.removeEventListener=function(o,u,f,_){Es(this,o,u,f,_)};function Nn(o,u){var f,_=o.F;if(_)for(f=[];_;_=_.F)f.push(_);if(o=o.M,_=u.type||u,typeof u=="string")u=new Zt(u,o);else if(u instanceof Zt)u.target=u.target||o;else{var O=u;u=new Zt(_,o),A(u,O)}if(O=!0,f)for(var V=f.length-1;0<=V;V--){var z=u.g=f[V];O=_i(z,_,!0,u)&&O}if(z=u.g=o,O=_i(z,_,!0,u)&&O,O=_i(z,_,!1,u)&&O,f)for(V=0;V<f.length;V++)z=u.g=f[V],O=_i(z,_,!1,u)&&O}zt.prototype.N=function(){if(zt.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var f=o.g[u],_=0;_<f.length;_++)Yn(f[_]);delete o.g[u],o.h--}}this.F=null},zt.prototype.K=function(o,u,f,_){return this.i.add(String(o),u,!1,f,_)},zt.prototype.L=function(o,u,f,_){return this.i.add(String(o),u,!0,f,_)};function _i(o,u,f,_){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var O=!0,V=0;V<u.length;++V){var z=u[V];if(z&&!z.da&&z.capture==f){var ze=z.listener,St=z.ha||z.src;z.fa&&zr(o.i,z),O=ze.call(St,_)!==!1&&O}}return O&&!_.defaultPrevented}function Is(o,u,f){if(typeof o=="function")f&&(o=g(o,f));else if(o&&typeof o.handleEvent=="function")o=g(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:l.setTimeout(o,u||0)}function As(o){o.g=Is(()=>{o.g=null,o.i&&(o.i=!1,As(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class ql extends yr{constructor(u,f){super(),this.m=u,this.l=f,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:As(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function jr(o){yr.call(this),this.h=o,this.g={}}E(jr,yr);var zl=[];function Bl(o){K(o.g,function(u,f){this.g.hasOwnProperty(f)&&An(u)},o),o.g={}}jr.prototype.N=function(){jr.aa.N.call(this),Bl(this)},jr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var fa=l.JSON.stringify,Bu=l.JSON.parse,so=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function pa(){}pa.prototype.h=null;function ma(o){return o.h||(o.h=o.i())}function bs(){}var qi={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function oo(){Zt.call(this,"d")}E(oo,Zt);function ga(){Zt.call(this,"c")}E(ga,Zt);var Wr={},_a=null;function ao(){return _a=_a||new zt}Wr.La="serverreachability";function jl(o){Zt.call(this,Wr.La,o)}E(jl,Zt);function Ss(o){const u=ao();Nn(u,new jl(u))}Wr.STAT_EVENT="statevent";function Wl(o,u){Zt.call(this,Wr.STAT_EVENT,o),this.stat=u}E(Wl,Zt);function pn(o){const u=ao();Nn(u,new Wl(u,o))}Wr.Ma="timingevent";function Hl(o,u){Zt.call(this,Wr.Ma,o),this.size=u}E(Hl,Zt);function Rs(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},u)}function Cs(){this.g=!0}Cs.prototype.xa=function(){this.g=!1};function Gl(o,u,f,_,O,V){o.info(function(){if(o.g)if(V)for(var z="",ze=V.split("&"),St=0;St<ze.length;St++){var ae=ze[St].split("=");if(1<ae.length){var tt=ae[0];ae=ae[1];var xt=tt.split("_");z=2<=xt.length&&xt[1]=="type"?z+(tt+"="+ae+"&"):z+(tt+"=redacted&")}}else z=null;else z=V;return"XMLHTTP REQ ("+_+") [attempt "+O+"]: "+u+`
`+f+`
`+z})}function ju(o,u,f,_,O,V,z){o.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+O+"]: "+u+`
`+f+`
`+V+" "+z})}function Dt(o,u,f,_){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Hu(o,f)+(_?" "+_:"")})}function Wu(o,u){o.info(function(){return"TIMEOUT: "+u})}Cs.prototype.info=function(){};function Hu(o,u){if(!o.g)return u;if(!u)return null;try{var f=JSON.parse(u);if(f){for(o=0;o<f.length;o++)if(Array.isArray(f[o])){var _=f[o];if(!(2>_.length)){var O=_[1];if(Array.isArray(O)&&!(1>O.length)){var V=O[0];if(V!="noop"&&V!="stop"&&V!="close")for(var z=1;z<O.length;z++)O[z]=""}}}}return fa(f)}catch{return u}}var lo={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Kl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},bn;function zi(){}E(zi,pa),zi.prototype.g=function(){return new XMLHttpRequest},zi.prototype.i=function(){return{}},bn=new zi;function Bt(o,u,f,_){this.j=o,this.i=u,this.l=f,this.R=_||1,this.U=new jr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Ql}function Ql(){this.i=null,this.g="",this.h=!1}var Yl={},ir={};function va(o,u,f){o.L=1,o.v=be(q(u)),o.m=f,o.P=!0,Jl(o,null)}function Jl(o,u){o.F=Date.now(),co(o),o.A=q(o.v);var f=o.A,_=o.R;Array.isArray(_)||(_=[String(_)]),Se(f.i,"t",_),o.C=0,f=o.j.J,o.h=new Ql,o.g=Mt(o.j,f?u:null,!o.m),0<o.O&&(o.M=new ql(g(o.Y,o,o.g),o.O)),u=o.U,f=o.g,_=o.ca;var O="readystatechange";Array.isArray(O)||(O&&(zl[0]=O.toString()),O=zl);for(var V=0;V<O.length;V++){var z=wr(f,O[V],_||u.handleEvent,!1,u.h||u);if(!z)break;u.g[z.key]=z}u=o.H?w(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),Ss(),Gl(o.i,o.u,o.A,o.l,o.R,o.m)}Bt.prototype.ca=function(o){o=o.target;const u=this.M;u&&pe(o)==3?u.j():this.Y(o)},Bt.prototype.Y=function(o){try{if(o==this.g)e:{const xt=pe(this.g);var u=this.g.Ba();const on=this.g.Z();if(!(3>xt)&&(xt!=3||this.g&&(this.h.h||this.g.oa()||ut(this.g)))){this.J||xt!=4||u==7||(u==8||0>=on?Ss(3):Ss(2)),uo(this);var f=this.g.Z();this.X=f;t:if(ya(this)){var _=ut(this.g);o="";var O=_.length,V=pe(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){vi(this),Ps(this);var z="";break t}this.h.i=new l.TextDecoder}for(u=0;u<O;u++)this.h.h=!0,o+=this.h.i.decode(_[u],{stream:!(V&&u==O-1)});_.length=0,this.h.g+=o,this.C=0,z=this.h.g}else z=this.g.oa();if(this.o=f==200,ju(this.i,this.u,this.A,this.l,this.R,xt,f),this.o){if(this.T&&!this.K){t:{if(this.g){var ze,St=this.g;if((ze=St.g?St.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!$(ze)){var ae=ze;break t}}ae=null}if(f=ae)Dt(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ea(this,f);else{this.o=!1,this.s=3,pn(12),vi(this),Ps(this);break e}}if(this.P){f=!0;let ht;for(;!this.J&&this.C<z.length;)if(ht=Gu(this,z),ht==ir){xt==4&&(this.s=4,pn(14),f=!1),Dt(this.i,this.l,null,"[Incomplete Response]");break}else if(ht==Yl){this.s=4,pn(15),Dt(this.i,this.l,z,"[Invalid Chunk]"),f=!1;break}else Dt(this.i,this.l,ht,null),Ea(this,ht);if(ya(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xt!=4||z.length!=0||this.h.h||(this.s=1,pn(16),f=!1),this.o=this.o&&f,!f)Dt(this.i,this.l,z,"[Invalid Chunked Response]"),vi(this),Ps(this);else if(0<z.length&&!this.W){this.W=!0;var tt=this.j;tt.g==this&&tt.ba&&!tt.M&&(tt.j.info("Great, no buffering proxy detected. Bytes received: "+z.length),yn(tt),tt.M=!0,pn(11))}}else Dt(this.i,this.l,z,null),Ea(this,z);xt==4&&vi(this),this.o&&!this.J&&(xt==4?sn(this.j,this):(this.o=!1,co(this)))}else It(this.g),f==400&&0<z.indexOf("Unknown SID")?(this.s=3,pn(12)):(this.s=0,pn(13)),vi(this),Ps(this)}}}catch{}finally{}};function ya(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Gu(o,u){var f=o.C,_=u.indexOf(`
`,f);return _==-1?ir:(f=Number(u.substring(f,_)),isNaN(f)?Yl:(_+=1,_+f>u.length?ir:(u=u.slice(_,_+f),o.C=_+f,u)))}Bt.prototype.cancel=function(){this.J=!0,vi(this)};function co(o){o.S=Date.now()+o.I,wa(o,o.I)}function wa(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Rs(g(o.ba,o),u)}function uo(o){o.B&&(l.clearTimeout(o.B),o.B=null)}Bt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Wu(this.i,this.A),this.L!=2&&(Ss(),pn(17)),vi(this),this.s=2,Ps(this)):wa(this,this.S-o)};function Ps(o){o.j.G==0||o.J||sn(o.j,o)}function vi(o){uo(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,Bl(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Ea(o,u){try{var f=o.j;if(f.G!=0&&(f.g==o||ho(f.h,o))){if(!o.K&&ho(f.h,o)&&f.G==3){try{var _=f.Da.g.parse(u)}catch{_=null}if(Array.isArray(_)&&_.length==3){var O=_;if(O[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<o.F)At(f),Wt(f);else break e;rn(f),pn(18)}}else f.za=O[1],0<f.za-f.T&&37500>O[2]&&f.F&&f.v==0&&!f.C&&(f.C=Rs(g(f.Za,f),6e3));if(1>=Zl(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else ee(f,11)}else if((o.K||f.g==o)&&At(f),!$(u))for(O=f.Da.g.parse(u),u=0;u<O.length;u++){let ae=O[u];if(f.T=ae[0],ae=ae[1],f.G==2)if(ae[0]=="c"){f.K=ae[1],f.ia=ae[2];const tt=ae[3];tt!=null&&(f.la=tt,f.j.info("VER="+f.la));const xt=ae[4];xt!=null&&(f.Aa=xt,f.j.info("SVER="+f.Aa));const on=ae[5];on!=null&&typeof on=="number"&&0<on&&(_=1.5*on,f.L=_,f.j.info("backChannelRequestTimeoutMs_="+_)),_=f;const ht=o.g;if(ht){const an=ht.g?ht.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(an){var V=_.h;V.g||an.indexOf("spdy")==-1&&an.indexOf("quic")==-1&&an.indexOf("h2")==-1||(V.j=V.l,V.g=new Set,V.h&&(Ia(V,V.h),V.h=null))}if(_.D){const Hr=ht.g?ht.g.getResponseHeader("X-HTTP-Session-Id"):null;Hr&&(_.ya=Hr,ue(_.I,_.D,Hr))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-o.F,f.j.info("Handshake RTT: "+f.R+"ms")),_=f;var z=o;if(_.qa=Ut(_,_.J?_.ia:null,_.W),z.K){Aa(_.h,z);var ze=z,St=_.L;St&&(ze.I=St),ze.B&&(uo(ze),co(ze)),_.g=z}else nn(_);0<f.i.length&&et(f)}else ae[0]!="stop"&&ae[0]!="close"||ee(f,7);else f.G==3&&(ae[0]=="stop"||ae[0]=="close"?ae[0]=="stop"?ee(f,7):gn(f):ae[0]!="noop"&&f.l&&f.l.ta(ae),f.v=0)}}Ss(4)}catch{}}var Ku=class{constructor(o,u){this.g=o,this.map=u}};function Xl(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ta(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Zl(o){return o.h?1:o.g?o.g.size:0}function ho(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function Ia(o,u){o.g?o.g.add(u):o.h=u}function Aa(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Xl.prototype.cancel=function(){if(this.i=ec(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function ec(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const f of o.g.values())u=u.concat(f.D);return u}return N(o.i)}function Qu(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(c(o)){for(var u=[],f=o.length,_=0;_<f;_++)u.push(o[_]);return u}u=[],f=0;for(_ in o)u[f++]=o[_];return u}function Yu(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(c(o)||typeof o=="string"){var u=[];o=o.length;for(var f=0;f<o;f++)u.push(f);return u}u=[],f=0;for(const _ in o)u[f++]=_;return u}}}function P(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(c(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var f=Yu(o),_=Qu(o),O=_.length,V=0;V<O;V++)u.call(void 0,_[V],f&&f[V],o)}var U=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function G(o,u){if(o){o=o.split("&");for(var f=0;f<o.length;f++){var _=o[f].indexOf("="),O=null;if(0<=_){var V=o[f].substring(0,_);O=o[f].substring(_+1)}else V=o[f];u(V,O?decodeURIComponent(O.replace(/\+/g," ")):"")}}}function X(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof X){this.h=o.h,Ee(this,o.j),this.o=o.o,this.g=o.g,Pe(this,o.s),this.l=o.l;var u=o.i,f=new Ct;f.i=u.i,u.g&&(f.g=new Map(u.g),f.h=u.h),Ie(this,f),this.m=o.m}else o&&(u=String(o).match(U))?(this.h=!1,Ee(this,u[1]||"",!0),this.o=Te(u[2]||""),this.g=Te(u[3]||"",!0),Pe(this,u[4]),this.l=Te(u[5]||"",!0),Ie(this,u[6]||"",!0),this.m=Te(u[7]||"")):(this.h=!1,this.i=new Ct(null,this.h))}X.prototype.toString=function(){var o=[],u=this.j;u&&o.push(rt(u,ke,!0),":");var f=this.g;return(f||u=="file")&&(o.push("//"),(u=this.o)&&o.push(rt(u,ke,!0),"@"),o.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&o.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(rt(f,f.charAt(0)=="/"?wt:pt,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",rt(f,Ft)),o.join("")};function q(o){return new X(o)}function Ee(o,u,f){o.j=f?Te(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Pe(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Ie(o,u,f){u instanceof Ct?(o.i=u,Ae(o.i,o.h)):(f||(u=rt(u,Et)),o.i=new Ct(u,o.h))}function ue(o,u,f){o.i.set(u,f)}function be(o){return ue(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Te(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function rt(o,u,f){return typeof o=="string"?(o=encodeURI(o).replace(u,$e),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function $e(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var ke=/[#\/\?@]/g,pt=/[#\?:]/g,wt=/[#\?]/g,Et=/[#\?@]/g,Ft=/#/g;function Ct(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function Tt(o){o.g||(o.g=new Map,o.h=0,o.i&&G(o.i,function(u,f){o.add(decodeURIComponent(u.replace(/\+/g," ")),f)}))}n=Ct.prototype,n.add=function(o,u){Tt(this),this.i=null,o=qe(this,o);var f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(u),this.h+=1,this};function en(o,u){Tt(o),u=qe(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function tn(o,u){return Tt(o),u=qe(o,u),o.g.has(u)}n.forEach=function(o,u){Tt(this),this.g.forEach(function(f,_){f.forEach(function(O){o.call(u,O,_,this)},this)},this)},n.na=function(){Tt(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),f=[];for(let _=0;_<u.length;_++){const O=o[_];for(let V=0;V<O.length;V++)f.push(u[_])}return f},n.V=function(o){Tt(this);let u=[];if(typeof o=="string")tn(this,o)&&(u=u.concat(this.g.get(qe(this,o))));else{o=Array.from(this.g.values());for(let f=0;f<o.length;f++)u=u.concat(o[f])}return u},n.set=function(o,u){return Tt(this),this.i=null,o=qe(this,o),tn(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Se(o,u,f){en(o,u),0<f.length&&(o.i=null,o.g.set(qe(o,u),N(f)),o.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var f=0;f<u.length;f++){var _=u[f];const V=encodeURIComponent(String(_)),z=this.V(_);for(_=0;_<z.length;_++){var O=V;z[_]!==""&&(O+="="+encodeURIComponent(String(z[_]))),o.push(O)}}return this.i=o.join("&")};function qe(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Ae(o,u){u&&!o.j&&(Tt(o),o.i=null,o.g.forEach(function(f,_){var O=_.toLowerCase();_!=O&&(en(this,_),Se(this,O,f))},o)),o.j=u}function ie(o,u){const f=new Cs;if(l.Image){const _=new Image;_.onload=T(Re,f,"TestLoadImage: loaded",!0,u,_),_.onerror=T(Re,f,"TestLoadImage: error",!1,u,_),_.onabort=T(Re,f,"TestLoadImage: abort",!1,u,_),_.ontimeout=T(Re,f,"TestLoadImage: timeout",!1,u,_),l.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=o}else u(!1)}function Ce(o,u){const f=new Cs,_=new AbortController,O=setTimeout(()=>{_.abort(),Re(f,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:_.signal}).then(V=>{clearTimeout(O),V.ok?Re(f,"TestPingServer: ok",!0,u):Re(f,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(O),Re(f,"TestPingServer: error",!1,u)})}function Re(o,u,f,_,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),_(f)}catch{}}function st(){this.g=new so}function at(o,u,f){const _=f||"";try{P(o,function(O,V){let z=O;h(O)&&(z=fa(O)),u.push(_+V+"="+encodeURIComponent(z))})}catch(O){throw u.push(_+"type="+encodeURIComponent("_badmap")),O}}function he(o){this.l=o.Ub||null,this.j=o.eb||!1}E(he,pa),he.prototype.g=function(){return new xe(this.l,this.j)},he.prototype.i=(function(o){return function(){return o}})({});function xe(o,u){zt.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}E(xe,zt),n=xe.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,mn(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||l).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ot(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,mn(this)),this.g&&(this.readyState=3,mn(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;lt(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function lt(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Ot(this):mn(this),this.readyState==3&&lt(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Ot(this))},n.Qa=function(o){this.g&&(this.response=o,Ot(this))},n.ga=function(){this.g&&Ot(this)};function Ot(o){o.readyState=4,o.l=null,o.j=null,o.v=null,mn(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var f=u.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=u.next();return o.join(`\r
`)};function mn(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(xe.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Er(o){let u="";return K(o,function(f,_){u+=_,u+=":",u+=f,u+=`\r
`}),u}function hr(o,u,f){e:{for(_ in f){var _=!1;break e}_=!0}_||(f=Er(f),typeof o=="string"?f!=null&&encodeURIComponent(String(f)):ue(o,u,f))}function ct(o){zt.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}E(ct,zt);var dt=/^https?$/i,bt=["POST","PUT"];n=ct.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,f,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():bn.g(),this.v=this.o?ma(this.o):ma(bn),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(V){mt(this,V);return}if(o=f||"",f=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var O in _)f.set(O,_[O]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(const V of _.keys())f.set(V,_.get(V));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(f.keys()).find(V=>V.toLowerCase()=="content-type"),O=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(bt,u,void 0))||_||O||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[V,z]of f)this.g.setRequestHeader(V,z);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Qe(this),this.u=!0,this.g.send(o),this.u=!1}catch(V){mt(this,V)}};function mt(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,gt(o),Ze(o)}function gt(o){o.A||(o.A=!0,Nn(o,"complete"),Nn(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Nn(this,"complete"),Nn(this,"abort"),Ze(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ze(this,!0)),ct.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Le(this):this.bb())},n.bb=function(){Le(this)};function Le(o){if(o.h&&typeof a<"u"&&(!o.v[1]||pe(o)!=4||o.Z()!=2)){if(o.u&&pe(o)==4)Is(o.Ea,0,o);else if(Nn(o,"readystatechange"),pe(o)==4){o.h=!1;try{const z=o.Z();e:switch(z){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var f;if(!(f=u)){var _;if(_=z===0){var O=String(o.D).match(U)[1]||null;!O&&l.self&&l.self.location&&(O=l.self.location.protocol.slice(0,-1)),_=!dt.test(O?O.toLowerCase():"")}f=_}if(f)Nn(o,"complete"),Nn(o,"success");else{o.m=6;try{var V=2<pe(o)?o.g.statusText:""}catch{V=""}o.l=V+" ["+o.Z()+"]",gt(o)}}finally{Ze(o)}}}}function Ze(o,u){if(o.g){Qe(o);const f=o.g,_=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||Nn(o,"ready");try{f.onreadystatechange=_}catch{}}}function Qe(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function pe(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<pe(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),Bu(u)}};function ut(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function It(o){const u={};o=(o.g&&2<=pe(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<o.length;_++){if($(o[_]))continue;var f=C(o[_]);const O=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const V=u[O]||[];u[O]=V,V.push(f)}b(u,function(_){return _.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Pt(o,u,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||u}function jt(o){this.Aa=0,this.i=[],this.j=new Cs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Pt("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Pt("baseRetryDelayMs",5e3,o),this.cb=Pt("retryDelaySeedMs",1e4,o),this.Wa=Pt("forwardChannelMaxRetries",2,o),this.wa=Pt("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Xl(o&&o.concurrentRequestLimit),this.Da=new st,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=jt.prototype,n.la=8,n.G=1,n.connect=function(o,u,f,_){pn(0),this.W=o,this.H=u||{},f&&_!==void 0&&(this.H.OSID=f,this.H.OAID=_),this.F=this.X,this.I=Ut(this,null,this.W),et(this)};function gn(o){if(_n(o),o.G==3){var u=o.U++,f=q(o.I);if(ue(f,"SID",o.K),ue(f,"RID",u),ue(f,"TYPE","terminate"),Vt(o,f),u=new Bt(o,o.j,u),u.L=2,u.v=be(q(f)),f=!1,l.navigator&&l.navigator.sendBeacon)try{f=l.navigator.sendBeacon(u.v.toString(),"")}catch{}!f&&l.Image&&(new Image().src=u.v,f=!0),f||(u.g=Mt(u.j,null),u.g.ea(u.v)),u.F=Date.now(),co(u)}Ge(o)}function Wt(o){o.g&&(yn(o),o.g.cancel(),o.g=null)}function _n(o){Wt(o),o.u&&(l.clearTimeout(o.u),o.u=null),At(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function et(o){if(!Ta(o.h)&&!o.s){o.s=!0;var u=o.Ga;tr||Xt(),Pn||(tr(),Pn=!0),Q.add(u,o),o.B=0}}function Fe(o,u){return Zl(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Rs(g(o.Ga,o,u),Fn(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const O=new Bt(this,this.j,o);let V=this.o;if(this.S&&(V?(V=w(V),A(V,this.S)):V=this.S),this.m!==null||this.O||(O.H=V,V=null),this.P)e:{for(var u=0,f=0;f<this.i.length;f++){t:{var _=this.i[f];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(u+=_,4096<u){u=f;break e}if(u===4096||f===this.i.length-1){u=f+1;break e}}u=1e3}else u=1e3;u=Dn(this,O,u),f=q(this.I),ue(f,"RID",o),ue(f,"CVER",22),this.D&&ue(f,"X-HTTP-Session-Id",this.D),Vt(this,f),V&&(this.O?u="headers="+encodeURIComponent(String(Er(V)))+"&"+u:this.m&&hr(f,this.m,V)),Ia(this.h,O),this.Ua&&ue(f,"TYPE","init"),this.P?(ue(f,"$req",u),ue(f,"SID","null"),O.T=!0,va(O,f,null)):va(O,f,u),this.G=2}}else this.G==3&&(o?vn(this,o):this.i.length==0||Ta(this.h)||vn(this))};function vn(o,u){var f;u?f=u.l:f=o.U++;const _=q(o.I);ue(_,"SID",o.K),ue(_,"RID",f),ue(_,"AID",o.T),Vt(o,_),o.m&&o.o&&hr(_,o.m,o.o),f=new Bt(o,o.j,f,o.B+1),o.m===null&&(f.H=o.o),u&&(o.i=u.D.concat(o.i)),u=Dn(o,f,1e3),f.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Ia(o.h,f),va(f,_,u)}function Vt(o,u){o.H&&K(o.H,function(f,_){ue(u,_,f)}),o.l&&P({},function(f,_){ue(u,_,f)})}function Dn(o,u,f){f=Math.min(o.i.length,f);var _=o.l?g(o.l.Na,o.l,o):null;e:{var O=o.i;let V=-1;for(;;){const z=["count="+f];V==-1?0<f?(V=O[0].g,z.push("ofs="+V)):V=0:z.push("ofs="+V);let ze=!0;for(let St=0;St<f;St++){let ae=O[St].g;const tt=O[St].map;if(ae-=V,0>ae)V=Math.max(0,O[St].g-100),ze=!1;else try{at(tt,z,"req"+ae+"_")}catch{_&&_(tt)}}if(ze){_=z.join("&");break e}}}return o=o.i.splice(0,f),u.D=o,_}function nn(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;tr||Xt(),Pn||(tr(),Pn=!0),Q.add(u,o),o.v=0}}function rn(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Rs(g(o.Fa,o),Fn(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,He(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Rs(g(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,pn(10),Wt(this),He(this))};function yn(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function He(o){o.g=new Bt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=q(o.qa);ue(u,"RID","rpc"),ue(u,"SID",o.K),ue(u,"AID",o.T),ue(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ue(u,"TO",o.ja),ue(u,"TYPE","xmlhttp"),Vt(o,u),o.m&&o.o&&hr(u,o.m,o.o),o.L&&(o.g.I=o.L);var f=o.g;o=o.ia,f.L=1,f.v=be(q(u)),f.m=null,f.P=!0,Jl(f,o)}n.Za=function(){this.C!=null&&(this.C=null,Wt(this),rn(this),pn(19))};function At(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function sn(o,u){var f=null;if(o.g==u){At(o),yn(o),o.g=null;var _=2}else if(ho(o.h,u))f=u.D,Aa(o.h,u),_=1;else return;if(o.G!=0){if(u.o)if(_==1){f=u.m?u.m.length:0,u=Date.now()-u.F;var O=o.B;_=ao(),Nn(_,new Hl(_,f)),et(o)}else nn(o);else if(O=u.s,O==3||O==0&&0<u.X||!(_==1&&Fe(o,u)||_==2&&rn(o)))switch(f&&0<f.length&&(u=o.h,u.i=u.i.concat(f)),O){case 1:ee(o,5);break;case 4:ee(o,10);break;case 3:ee(o,6);break;default:ee(o,2)}}}function Fn(o,u){let f=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(f*=2),f*u}function ee(o,u){if(o.j.info("Error code "+u),u==2){var f=g(o.fb,o),_=o.Xa;const O=!_;_=new X(_||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Ee(_,"https"),be(_),O?ie(_.toString(),f):Ce(_.toString(),f)}else pn(2);o.G=0,o.l&&o.l.sa(u),Ge(o),_n(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),pn(2)):(this.j.info("Failed to ping google.com"),pn(1))};function Ge(o){if(o.G=0,o.ka=[],o.l){const u=ec(o.h);(u.length!=0||o.i.length!=0)&&(R(o.ka,u),R(o.ka,o.i),o.h.i.length=0,N(o.i),o.i.length=0),o.l.ra()}}function Ut(o,u,f){var _=f instanceof X?q(f):new X(f);if(_.g!="")u&&(_.g=u+"."+_.g),Pe(_,_.s);else{var O=l.location;_=O.protocol,u=u?u+"."+O.hostname:O.hostname,O=+O.port;var V=new X(null);_&&Ee(V,_),u&&(V.g=u),O&&Pe(V,O),f&&(V.l=f),_=V}return f=o.D,u=o.ya,f&&u&&ue(_,f,u),ue(_,"VER",o.la),Vt(o,_),_}function Mt(o,u,f){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new ct(new he({eb:f})):new ct(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ht(){}n=Ht.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function wn(){}wn.prototype.g=function(o,u){return new ot(o,u)};function ot(o,u){zt.call(this),this.g=new jt(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!$(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!$(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Ye(this)}E(ot,zt),ot.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},ot.prototype.close=function(){gn(this.g)},ot.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.u&&(f={},f.__data__=fa(o),o=f);u.i.push(new Ku(u.Ya++,o)),u.G==3&&et(u)},ot.prototype.N=function(){this.g.l=null,delete this.j,gn(this.g),delete this.g,ot.aa.N.call(this)};function Ue(o){oo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const f in u){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}E(Ue,oo);function Ke(){ga.call(this),this.status=1}E(Ke,ga);function Ye(o){this.g=o}E(Ye,Ht),Ye.prototype.ua=function(){Nn(this.g,"a")},Ye.prototype.ta=function(o){Nn(this.g,new Ue(o))},Ye.prototype.sa=function(o){Nn(this.g,new Ke)},Ye.prototype.ra=function(){Nn(this.g,"b")},wn.prototype.createWebChannel=wn.prototype.g,ot.prototype.send=ot.prototype.o,ot.prototype.open=ot.prototype.m,ot.prototype.close=ot.prototype.close,Cv=function(){return new wn},Rv=function(){return ao()},Sv=Wr,Jh={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},lo.NO_ERROR=0,lo.TIMEOUT=8,lo.HTTP_ERROR=6,Sc=lo,Kl.COMPLETE="complete",bv=Kl,bs.EventType=qi,qi.OPEN="a",qi.CLOSE="b",qi.ERROR="c",qi.MESSAGE="d",zt.prototype.listen=zt.prototype.K,za=bs,ct.prototype.listenOnce=ct.prototype.L,ct.prototype.getLastError=ct.prototype.Ka,ct.prototype.getLastErrorCode=ct.prototype.Ba,ct.prototype.getStatus=ct.prototype.Z,ct.prototype.getResponseJson=ct.prototype.Oa,ct.prototype.getResponseText=ct.prototype.oa,ct.prototype.send=ct.prototype.ea,ct.prototype.setWithCredentials=ct.prototype.Ha,Av=ct}).apply(typeof cc<"u"?cc:typeof self<"u"?self:typeof window<"u"?window:{});const Rp="@firebase/firestore",Cp="4.8.0";/**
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
 */class sr{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}sr.UNAUTHENTICATED=new sr(null),sr.GOOGLE_CREDENTIALS=new sr("google-credentials-uid"),sr.FIRST_PARTY=new sr("first-party-uid"),sr.MOCK_USER=new sr("mock-user");/**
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
 */const Xs=new _u("@firebase/firestore");function wo(){return Xs.logLevel}function Z(n,...e){if(Xs.logLevel<=je.DEBUG){const t=e.map(Gd);Xs.debug(`Firestore (${ca}): ${n}`,...t)}}function Di(n,...e){if(Xs.logLevel<=je.ERROR){const t=e.map(Gd);Xs.error(`Firestore (${ca}): ${n}`,...t)}}function Zs(n,...e){if(Xs.logLevel<=je.WARN){const t=e.map(Gd);Xs.warn(`Firestore (${ca}): ${n}`,...t)}}function Gd(n){if(typeof n=="string")return n;try{/**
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
 */function ce(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Pv(n,r,t)}function Pv(n,e,t){let r=`FIRESTORE (${ca}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Di(r),new Error(r)}function yt(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Pv(e,i,r)}function Ve(n,e){return n}/**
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
 */class si{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class L0{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class F0{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(sr.UNAUTHENTICATED)))}shutdown(){}}class U0{constructor(e){this.t=e,this.currentUser=sr.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){yt(this.o===void 0,42304);let r=this.i;const i=c=>this.i!==r?(r=this.i,t(c)):Promise.resolve();let s=new si;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new si,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const c=s;e.enqueueRetryable((async()=>{await c.promise,await i(this.currentUser)}))},l=c=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((c=>l(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new si)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(yt(typeof r.accessToken=="string",31837,{l:r}),new L0(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return yt(e===null||typeof e=="string",2055,{h:e}),new sr(e)}}class $0{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=sr.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class q0{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new $0(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(sr.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Pp{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class z0{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Sr(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){yt(this.o===void 0,3512);const r=s=>{s.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,Z("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};const i=s=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Pp(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(yt(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Pp(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function B0(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */function kv(){return new TextEncoder}/**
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
 */class Kd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=B0(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function Oe(n,e){return n<e?-1:n>e?1:0}function Xh(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return Oe(r,i);{const s=kv(),a=j0(s.encode(kp(n,t)),s.encode(kp(e,t)));return a!==0?a:Oe(r,i)}}t+=r>65535?2:1}return Oe(n.length,e.length)}function kp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function j0(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Oe(n[t],e[t]);return Oe(n.length,e.length)}function Wo(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */const Np="__name__";class Gr{constructor(e,t,r){t===void 0?t=0:t>e.length&&ce(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ce(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Gr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Gr?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=Gr.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return Oe(e.length,t.length)}static compareSegments(e,t){const r=Gr.isNumericId(e),i=Gr.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?Gr.extractNumericId(e).compare(Gr.extractNumericId(t)):Xh(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return is.fromString(e.substring(4,e.length-2))}}class ft extends Gr{construct(e,t,r){return new ft(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new j(x.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new ft(t)}static emptyPath(){return new ft([])}}const W0=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class jn extends Gr{construct(e,t,r){return new jn(e,t,r)}static isValidIdentifier(e){return W0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),jn.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Np}static keyField(){return new jn([Np])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new j(x.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new j(x.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new j(x.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(s(),i++)}if(s(),a)throw new j(x.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new jn(t)}static emptyPath(){return new jn([])}}/**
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
 */function Nv(n,e,t){if(!t)throw new j(x.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function H0(n,e,t,r){if(e===!0&&r===!0)throw new j(x.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Dp(n){if(!oe.isDocumentKey(n))throw new j(x.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Op(n){if(oe.isDocumentKey(n))throw new j(x.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Dv(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Eu(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ce(12329,{type:typeof n})}function Ho(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new j(x.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Eu(n);throw new j(x.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function G0(n,e){if(e<=0)throw new j(x.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function dn(n,e){const t={typeString:n};return e&&(t.value=e),t}function Dl(n,e){if(!Dv(n))throw new j(x.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new j(x.INVALID_ARGUMENT,t);return!0}/**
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
 */const Vp=-62135596800,Mp=1e6;class Nt{static now(){return Nt.fromMillis(Date.now())}static fromDate(e){return Nt.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Mp);return new Nt(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new j(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new j(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Vp)throw new j(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new j(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Mp}_compareTo(e){return this.seconds===e.seconds?Oe(this.nanoseconds,e.nanoseconds):Oe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Nt._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Dl(e,Nt._jsonSchema))return new Nt(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Vp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Nt._jsonSchemaVersion="firestore/timestamp/1.0",Nt._jsonSchema={type:dn("string",Nt._jsonSchemaVersion),seconds:dn("number"),nanoseconds:dn("number")};/**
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
 */class ge{static fromTimestamp(e){return new ge(e)}static min(){return new ge(new Nt(0,0))}static max(){return new ge(new Nt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const cl=-1;function K0(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ge.fromTimestamp(r===1e9?new Nt(t+1,0):new Nt(t,r));return new hs(i,oe.empty(),e)}function Q0(n){return new hs(n.readTime,n.key,cl)}class hs{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new hs(ge.min(),oe.empty(),cl)}static max(){return new hs(ge.max(),oe.empty(),cl)}}function Y0(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=oe.comparator(n.documentKey,e.documentKey),t!==0?t:Oe(n.largestBatchId,e.largestBatchId))}/**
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
 */const J0="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class X0{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function Tu(n){if(n.code!==x.FAILED_PRECONDITION||n.message!==J0)throw n;Z("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class F{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ce(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new F(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof F?t:F.resolve(t)}catch(t){return F.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):F.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):F.reject(t)}static resolve(e){return new F(((t,r)=>{t(e)}))}static reject(e){return new F(((t,r)=>{r(e)}))}static waitFor(e){return new F(((t,r)=>{let i=0,s=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++s,a&&s===i&&t()}),(c=>r(c)))})),a=!0,s===i&&t()}))}static or(e){let t=F.resolve(!1);for(const r of e)t=t.next((i=>i?F.resolve(i):r()));return t}static forEach(e,t){const r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new F(((r,i)=>{const s=e.length,a=new Array(s);let l=0;for(let c=0;c<s;c++){const h=c;t(e[h]).next((p=>{a[h]=p,++l,l===s&&r(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new F(((r,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}}function Z0(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ua(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Iu{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Iu.ue=-1;/**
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
 */const e1=-1;function Ol(n){return n==null}function Wc(n){return n===0&&1/n==-1/0}function t1(n){return typeof n=="number"&&Number.isInteger(n)&&!Wc(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const Ov="";function n1(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=xp(e)),e=r1(n.get(t),e);return xp(e)}function r1(n,e){let t=e;const r=n.length;for(let i=0;i<r;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case Ov:t+="";break;default:t+=s}}return t}function xp(n){return n+Ov+""}/**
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
 */function Lp(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function to(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function i1(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Vv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Jt{constructor(e,t){this.comparator=e,this.root=t||Vn.EMPTY}insert(e,t){return new Jt(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Vn.BLACK,null,null))}remove(e){return new Jt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Vn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new uc(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new uc(this.root,e,this.comparator,!1)}getReverseIterator(){return new uc(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new uc(this.root,e,this.comparator,!0)}}class uc{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Vn{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??Vn.RED,this.left=i??Vn.EMPTY,this.right=s??Vn.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new Vn(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Vn.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return Vn.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Vn.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Vn.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ce(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ce(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ce(27949);return e+(this.isRed()?0:1)}}Vn.EMPTY=null,Vn.RED=!0,Vn.BLACK=!1;Vn.EMPTY=new class{constructor(){this.size=0}get key(){throw ce(57766)}get value(){throw ce(16141)}get color(){throw ce(16727)}get left(){throw ce(29726)}get right(){throw ce(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Vn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class In{constructor(e){this.comparator=e,this.data=new Jt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Fp(this.data.getIterator())}getIteratorFrom(e){return new Fp(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof In)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new In(this.comparator);return t.data=e,t}}class Fp{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Cr{constructor(e){this.fields=e,e.sort(jn.comparator)}static empty(){return new Cr([])}unionWith(e){let t=new In(jn.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Cr(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Wo(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class Mv extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Ln{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Mv("Invalid base64 string: "+s):s}})(e);return new Ln(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new Ln(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Oe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ln.EMPTY_BYTE_STRING=new Ln("");const s1=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ds(n){if(yt(!!n,39018),typeof n=="string"){let e=0;const t=s1.exec(n);if(yt(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Kt(n.seconds),nanos:Kt(n.nanos)}}function Kt(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function fs(n){return typeof n=="string"?Ln.fromBase64String(n):Ln.fromUint8Array(n)}/**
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
 */const xv="server_timestamp",Lv="__type__",Fv="__previous_value__",Uv="__local_write_time__";function Au(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Lv])===null||t===void 0?void 0:t.stringValue)===xv}function bu(n){const e=n.mapValue.fields[Fv];return Au(e)?bu(e):e}function ul(n){const e=ds(n.mapValue.fields[Uv].timestampValue);return new Nt(e.seconds,e.nanos)}/**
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
 */class o1{constructor(e,t,r,i,s,a,l,c,h,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=h,this.isUsingEmulator=p}}const Hc="(default)";class hl{constructor(e,t){this.projectId=e,this.database=t||Hc}static empty(){return new hl("","")}get isDefaultDatabase(){return this.database===Hc}isEqual(e){return e instanceof hl&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const $v="__type__",a1="__max__",hc={mapValue:{}},qv="__vector__",Gc="value";function ps(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Au(n)?4:c1(n)?9007199254740991:l1(n)?10:11:ce(28295,{value:n})}function di(n,e){if(n===e)return!0;const t=ps(n);if(t!==ps(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ul(n).isEqual(ul(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=ds(i.timestampValue),l=ds(s.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return fs(i.bytesValue).isEqual(fs(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Kt(i.geoPointValue.latitude)===Kt(s.geoPointValue.latitude)&&Kt(i.geoPointValue.longitude)===Kt(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Kt(i.integerValue)===Kt(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=Kt(i.doubleValue),l=Kt(s.doubleValue);return a===l?Wc(a)===Wc(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return Wo(n.arrayValue.values||[],e.arrayValue.values||[],di);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},l=s.mapValue.fields||{};if(Lp(a)!==Lp(l))return!1;for(const c in a)if(a.hasOwnProperty(c)&&(l[c]===void 0||!di(a[c],l[c])))return!1;return!0})(n,e);default:return ce(52216,{left:n})}}function dl(n,e){return(n.values||[]).find((t=>di(t,e)))!==void 0}function Go(n,e){if(n===e)return 0;const t=ps(n),r=ps(e);if(t!==r)return Oe(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Oe(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const l=Kt(s.integerValue||s.doubleValue),c=Kt(a.integerValue||a.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1})(n,e);case 3:return Up(n.timestampValue,e.timestampValue);case 4:return Up(ul(n),ul(e));case 5:return Xh(n.stringValue,e.stringValue);case 6:return(function(s,a){const l=fs(s),c=fs(a);return l.compareTo(c)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const l=s.split("/"),c=a.split("/");for(let h=0;h<l.length&&h<c.length;h++){const p=Oe(l[h],c[h]);if(p!==0)return p}return Oe(l.length,c.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const l=Oe(Kt(s.latitude),Kt(a.latitude));return l!==0?l:Oe(Kt(s.longitude),Kt(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return $p(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var l,c,h,p;const m=s.fields||{},g=a.fields||{},T=(l=m[Gc])===null||l===void 0?void 0:l.arrayValue,E=(c=g[Gc])===null||c===void 0?void 0:c.arrayValue,N=Oe(((h=T==null?void 0:T.values)===null||h===void 0?void 0:h.length)||0,((p=E==null?void 0:E.values)===null||p===void 0?void 0:p.length)||0);return N!==0?N:$p(T,E)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===hc.mapValue&&a===hc.mapValue)return 0;if(s===hc.mapValue)return 1;if(a===hc.mapValue)return-1;const l=s.fields||{},c=Object.keys(l),h=a.fields||{},p=Object.keys(h);c.sort(),p.sort();for(let m=0;m<c.length&&m<p.length;++m){const g=Xh(c[m],p[m]);if(g!==0)return g;const T=Go(l[c[m]],h[p[m]]);if(T!==0)return T}return Oe(c.length,p.length)})(n.mapValue,e.mapValue);default:throw ce(23264,{le:t})}}function Up(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Oe(n,e);const t=ds(n),r=ds(e),i=Oe(t.seconds,r.seconds);return i!==0?i:Oe(t.nanos,r.nanos)}function $p(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=Go(t[i],r[i]);if(s)return s}return Oe(t.length,r.length)}function Ko(n){return Zh(n)}function Zh(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=ds(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return fs(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return oe.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(const s of t.values||[])i?i=!1:r+=",",r+=Zh(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const a of r)s?s=!1:i+=",",i+=`${a}:${Zh(t.fields[a])}`;return i+"}"})(n.mapValue):ce(61005,{value:n})}function Rc(n){switch(ps(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=bu(n);return e?16+Rc(e):16;case 5:return 2*n.stringValue.length;case 6:return fs(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Rc(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return to(r.fields,((s,a)=>{i+=s.length+Rc(a)})),i})(n.mapValue);default:throw ce(13486,{value:n})}}function Kc(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function ed(n){return!!n&&"integerValue"in n}function Qd(n){return!!n&&"arrayValue"in n}function qp(n){return!!n&&"nullValue"in n}function zp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function wh(n){return!!n&&"mapValue"in n}function l1(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[$v])===null||t===void 0?void 0:t.stringValue)===qv}function Xa(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return to(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Xa(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Xa(n.arrayValue.values[t]);return e}return Object.assign({},n)}function c1(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===a1}/**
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
 */class lr{constructor(e){this.value=e}static empty(){return new lr({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!wh(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Xa(t)}setAll(e){let t=jn.emptyPath(),r={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){const c=this.getFieldsMap(t);this.applyChanges(c,r,i),r={},i=[],t=l.popLast()}a?r[l.lastSegment()]=Xa(a):i.push(l.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());wh(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return di(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];wh(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){to(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new lr(Xa(this.value))}}/**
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
 */class Rn{constructor(e,t,r,i,s,a,l){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=l}static newInvalidDocument(e){return new Rn(e,0,ge.min(),ge.min(),ge.min(),lr.empty(),0)}static newFoundDocument(e,t,r,i){return new Rn(e,1,t,ge.min(),r,i,0)}static newNoDocument(e,t){return new Rn(e,2,t,ge.min(),ge.min(),lr.empty(),0)}static newUnknownDocument(e,t){return new Rn(e,3,t,ge.min(),ge.min(),lr.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ge.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lr.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lr.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ge.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Rn&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Rn(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Qo{constructor(e,t){this.position=e,this.inclusive=t}}function Bp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){const s=e[i],a=n.position[i];if(s.field.isKeyField()?r=oe.comparator(oe.fromName(a.referenceValue),t.key):r=Go(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function jp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!di(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class fl{constructor(e,t="asc"){this.field=e,this.dir=t}}function u1(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class zv{}class hn extends zv{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new d1(e,t,r):t==="array-contains"?new m1(e,r):t==="in"?new g1(e,r):t==="not-in"?new _1(e,r):t==="array-contains-any"?new v1(e,r):new hn(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new f1(e,r):new p1(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Go(t,this.value)):t!==null&&ps(this.value)===ps(t)&&this.matchesComparison(Go(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ce(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class $r extends zv{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new $r(e,t)}matches(e){return Bv(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Bv(n){return n.op==="and"}function jv(n){return h1(n)&&Bv(n)}function h1(n){for(const e of n.filters)if(e instanceof $r)return!1;return!0}function td(n){if(n instanceof hn)return n.field.canonicalString()+n.op.toString()+Ko(n.value);if(jv(n))return n.filters.map((e=>td(e))).join(",");{const e=n.filters.map((t=>td(t))).join(",");return`${n.op}(${e})`}}function Wv(n,e){return n instanceof hn?(function(r,i){return i instanceof hn&&r.op===i.op&&r.field.isEqual(i.field)&&di(r.value,i.value)})(n,e):n instanceof $r?(function(r,i){return i instanceof $r&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,l)=>s&&Wv(a,i.filters[l])),!0):!1})(n,e):void ce(19439)}function Hv(n){return n instanceof hn?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ko(t.value)}`})(n):n instanceof $r?(function(t){return t.op.toString()+" {"+t.getFilters().map(Hv).join(" ,")+"}"})(n):"Filter"}class d1 extends hn{constructor(e,t,r){super(e,t,r),this.key=oe.fromName(r.referenceValue)}matches(e){const t=oe.comparator(e.key,this.key);return this.matchesComparison(t)}}class f1 extends hn{constructor(e,t){super(e,"in",t),this.keys=Gv("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class p1 extends hn{constructor(e,t){super(e,"not-in",t),this.keys=Gv("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Gv(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>oe.fromName(r.referenceValue)))}class m1 extends hn{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Qd(t)&&dl(t.arrayValue,this.value)}}class g1 extends hn{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&dl(this.value.arrayValue,t)}}class _1 extends hn{constructor(e,t){super(e,"not-in",t)}matches(e){if(dl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!dl(this.value.arrayValue,t)}}class v1 extends hn{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Qd(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>dl(this.value.arrayValue,r)))}}/**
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
 */class y1{constructor(e,t=null,r=[],i=[],s=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=l,this.Pe=null}}function Wp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new y1(n,e,t,r,i,s,a)}function Yd(n){const e=Ve(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>td(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ol(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Ko(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Ko(r))).join(",")),e.Pe=t}return e.Pe}function Jd(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!u1(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Wv(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!jp(n.startAt,e.startAt)&&jp(n.endAt,e.endAt)}function nd(n){return oe.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class no{constructor(e,t=null,r=[],i=[],s=null,a="F",l=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=l,this.endAt=c,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function w1(n,e,t,r,i,s,a,l){return new no(n,e,t,r,i,s,a,l)}function Xd(n){return new no(n)}function Hp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Zd(n){return n.collectionGroup!==null}function No(n){const e=Ve(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new In(jn.comparator);return a.filters.forEach((c=>{c.getFlattenedFilters().forEach((h=>{h.isInequality()&&(l=l.add(h.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new fl(s,r))})),t.has(jn.keyField().canonicalString())||e.Te.push(new fl(jn.keyField(),r))}return e.Te}function oi(n){const e=Ve(n);return e.Ie||(e.Ie=Kv(e,No(n))),e.Ie}function E1(n){const e=Ve(n);return e.de||(e.de=Kv(e,n.explicitOrderBy)),e.de}function Kv(n,e){if(n.limitType==="F")return Wp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new fl(i.field,s)}));const t=n.endAt?new Qo(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Qo(n.startAt.position,n.startAt.inclusive):null;return Wp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function rd(n,e){const t=n.filters.concat([e]);return new no(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Qc(n,e,t){return new no(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Su(n,e){return Jd(oi(n),oi(e))&&n.limitType===e.limitType}function Qv(n){return`${Yd(oi(n))}|lt:${n.limitType}`}function Eo(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Hv(i))).join(", ")}]`),Ol(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Ko(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Ko(i))).join(",")),`Target(${r})`})(oi(n))}; limitType=${n.limitType})`}function Ru(n,e){return e.isFoundDocument()&&(function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):oe.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(const s of No(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,l,c){const h=Bp(a,l,c);return a.inclusive?h<=0:h<0})(r.startAt,No(r),i)||r.endAt&&!(function(a,l,c){const h=Bp(a,l,c);return a.inclusive?h>=0:h>0})(r.endAt,No(r),i))})(n,e)}function T1(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Yv(n){return(e,t)=>{let r=!1;for(const i of No(n)){const s=I1(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function I1(n,e,t){const r=n.field.isKeyField()?oe.comparator(e.key,t.key):(function(s,a,l){const c=a.data.field(s),h=l.data.field(s);return c!==null&&h!==null?Go(c,h):ce(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ce(19790,{direction:n.dir})}}/**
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
 */class ro{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){to(this.inner,((t,r)=>{for(const[i,s]of r)e(i,s)}))}isEmpty(){return Vv(this.inner)}size(){return this.innerSize}}/**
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
 */const A1=new Jt(oe.comparator);function ms(){return A1}const Jv=new Jt(oe.comparator);function Ba(...n){let e=Jv;for(const t of n)e=e.insert(t.key,t);return e}function b1(n){let e=Jv;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Fs(){return Za()}function Xv(){return Za()}function Za(){return new ro((n=>n.toString()),((n,e)=>n.isEqual(e)))}const S1=new In(oe.comparator);function nt(...n){let e=S1;for(const t of n)e=e.add(t);return e}const R1=new In(Oe);function C1(){return R1}/**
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
 */function ef(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Wc(e)?"-0":e}}function Zv(n){return{integerValue:""+n}}function P1(n,e){return t1(e)?Zv(e):ef(n,e)}/**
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
 */class Cu{constructor(){this._=void 0}}function k1(n,e,t){return n instanceof pl?(function(i,s){const a={fields:{[Lv]:{stringValue:xv},[Uv]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Au(s)&&(s=bu(s)),s&&(a.fields[Fv]=s),{mapValue:a}})(t,e):n instanceof ml?ey(n,e):n instanceof gl?ty(n,e):(function(i,s){const a=D1(i,s),l=Gp(a)+Gp(i.Ee);return ed(a)&&ed(i.Ee)?Zv(l):ef(i.serializer,l)})(n,e)}function N1(n,e,t){return n instanceof ml?ey(n,e):n instanceof gl?ty(n,e):t}function D1(n,e){return n instanceof Yc?(function(r){return ed(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}class pl extends Cu{}class ml extends Cu{constructor(e){super(),this.elements=e}}function ey(n,e){const t=ny(e);for(const r of n.elements)t.some((i=>di(i,r)))||t.push(r);return{arrayValue:{values:t}}}class gl extends Cu{constructor(e){super(),this.elements=e}}function ty(n,e){let t=ny(e);for(const r of n.elements)t=t.filter((i=>!di(i,r)));return{arrayValue:{values:t}}}class Yc extends Cu{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Gp(n){return Kt(n.integerValue||n.doubleValue)}function ny(n){return Qd(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class O1{constructor(e,t){this.field=e,this.transform=t}}function V1(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof ml&&i instanceof ml||r instanceof gl&&i instanceof gl?Wo(r.elements,i.elements,di):r instanceof Yc&&i instanceof Yc?di(r.Ee,i.Ee):r instanceof pl&&i instanceof pl})(n.transform,e.transform)}class Rr{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Rr}static exists(e){return new Rr(void 0,e)}static updateTime(e){return new Rr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Cc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Pu{}function ry(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new tf(n.key,Rr.none()):new Vl(n.key,n.data,Rr.none());{const t=n.data,r=lr.empty();let i=new In(jn.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new io(n.key,r,new Cr(i.toArray()),Rr.none())}}function M1(n,e,t){n instanceof Vl?(function(i,s,a){const l=i.value.clone(),c=Qp(i.fieldTransforms,s,a.transformResults);l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof io?(function(i,s,a){if(!Cc(i.precondition,s))return void s.convertToUnknownDocument(a.version);const l=Qp(i.fieldTransforms,s,a.transformResults),c=s.data;c.setAll(iy(i)),c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function el(n,e,t,r){return n instanceof Vl?(function(s,a,l,c){if(!Cc(s.precondition,a))return l;const h=s.value.clone(),p=Yp(s.fieldTransforms,c,a);return h.setAll(p),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof io?(function(s,a,l,c){if(!Cc(s.precondition,a))return l;const h=Yp(s.fieldTransforms,c,a),p=a.data;return p.setAll(iy(s)),p.setAll(h),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(s,a,l){return Cc(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function Kp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Wo(r,i,((s,a)=>V1(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Vl extends Pu{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class io extends Pu{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function iy(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Qp(n,e,t){const r=new Map;yt(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const s=n[i],a=s.transform,l=e.data.field(s.field);r.set(s.field,N1(a,l,t[i]))}return r}function Yp(n,e,t){const r=new Map;for(const i of n){const s=i.transform,a=t.data.field(i.field);r.set(i.field,k1(s,a,e))}return r}class tf extends Pu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class sy extends Pu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class x1{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&M1(s,e,r[i])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=el(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=el(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Xv();return this.mutations.forEach((i=>{const s=e.get(i.key),a=s.overlayedDocument;let l=this.applyToLocalView(a,s.mutatedFields);l=t.has(i.key)?null:l;const c=ry(a,l);c!==null&&r.set(i.key,c),a.isValidDocument()||a.convertToNoDocument(ge.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),nt())}isEqual(e){return this.batchId===e.batchId&&Wo(this.mutations,e.mutations,((t,r)=>Kp(t,r)))&&Wo(this.baseMutations,e.baseMutations,((t,r)=>Kp(t,r)))}}/**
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
 */class L1{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class F1{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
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
 */class U1{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var cn,Je;function $1(n){switch(n){case x.OK:return ce(64938);case x.CANCELLED:case x.UNKNOWN:case x.DEADLINE_EXCEEDED:case x.RESOURCE_EXHAUSTED:case x.INTERNAL:case x.UNAVAILABLE:case x.UNAUTHENTICATED:return!1;case x.INVALID_ARGUMENT:case x.NOT_FOUND:case x.ALREADY_EXISTS:case x.PERMISSION_DENIED:case x.FAILED_PRECONDITION:case x.ABORTED:case x.OUT_OF_RANGE:case x.UNIMPLEMENTED:case x.DATA_LOSS:return!0;default:return ce(15467,{code:n})}}function oy(n){if(n===void 0)return Di("GRPC error has no .code"),x.UNKNOWN;switch(n){case cn.OK:return x.OK;case cn.CANCELLED:return x.CANCELLED;case cn.UNKNOWN:return x.UNKNOWN;case cn.DEADLINE_EXCEEDED:return x.DEADLINE_EXCEEDED;case cn.RESOURCE_EXHAUSTED:return x.RESOURCE_EXHAUSTED;case cn.INTERNAL:return x.INTERNAL;case cn.UNAVAILABLE:return x.UNAVAILABLE;case cn.UNAUTHENTICATED:return x.UNAUTHENTICATED;case cn.INVALID_ARGUMENT:return x.INVALID_ARGUMENT;case cn.NOT_FOUND:return x.NOT_FOUND;case cn.ALREADY_EXISTS:return x.ALREADY_EXISTS;case cn.PERMISSION_DENIED:return x.PERMISSION_DENIED;case cn.FAILED_PRECONDITION:return x.FAILED_PRECONDITION;case cn.ABORTED:return x.ABORTED;case cn.OUT_OF_RANGE:return x.OUT_OF_RANGE;case cn.UNIMPLEMENTED:return x.UNIMPLEMENTED;case cn.DATA_LOSS:return x.DATA_LOSS;default:return ce(39323,{code:n})}}(Je=cn||(cn={}))[Je.OK=0]="OK",Je[Je.CANCELLED=1]="CANCELLED",Je[Je.UNKNOWN=2]="UNKNOWN",Je[Je.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Je[Je.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Je[Je.NOT_FOUND=5]="NOT_FOUND",Je[Je.ALREADY_EXISTS=6]="ALREADY_EXISTS",Je[Je.PERMISSION_DENIED=7]="PERMISSION_DENIED",Je[Je.UNAUTHENTICATED=16]="UNAUTHENTICATED",Je[Je.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Je[Je.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Je[Je.ABORTED=10]="ABORTED",Je[Je.OUT_OF_RANGE=11]="OUT_OF_RANGE",Je[Je.UNIMPLEMENTED=12]="UNIMPLEMENTED",Je[Je.INTERNAL=13]="INTERNAL",Je[Je.UNAVAILABLE=14]="UNAVAILABLE",Je[Je.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const q1=new is([4294967295,4294967295],0);function Jp(n){const e=kv().encode(n),t=new Iv;return t.update(e),new Uint8Array(t.digest())}function Xp(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new is([t,r],0),new is([i,s],0)]}class nf{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ja(`Invalid padding: ${t}`);if(r<0)throw new ja(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ja(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ja(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=is.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(is.fromNumber(r)));return i.compare(q1)===1&&(i=new is([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Jp(e),[r,i]=Xp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new nf(s,i,t);return r.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;const t=Jp(e),[r,i]=Xp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class ja extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class ku{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const i=new Map;return i.set(e,Ml.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new ku(ge.min(),i,new Jt(Oe),ms(),nt())}}class Ml{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Ml(r,t,nt(),nt(),nt())}}/**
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
 */class Pc{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}}class ay{constructor(e,t){this.targetId=e,this.De=t}}class ly{constructor(e,t,r=Ln.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}}class Zp{constructor(){this.ve=0,this.Ce=em(),this.Fe=Ln.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=nt(),t=nt(),r=nt();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ce(38017,{changeType:s})}})),new Ml(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=em()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,yt(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class z1{constructor(e){this.We=e,this.Ge=new Map,this.ze=ms(),this.je=dc(),this.Je=dc(),this.He=new Jt(Oe)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:ce(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,r=e.De.count,i=this.st(t);if(i){const s=i.target;if(nd(s))if(r===0){const a=new oe(s.path);this.Xe(t,a,Rn.newNoDocument(a,ge.min()))}else yt(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const l=this._t(e),c=l?this.ut(l,e,a):1;if(c!==0){this.rt(t);const h=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t;let a,l;try{a=fs(r).toUint8Array()}catch(c){if(c instanceof Mv)return Zs("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new nf(a,i,s)}catch(c){return Zs(c instanceof ja?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.fe===0?null:l}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let i=0;return r.forEach((s=>{const a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,s,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((s,a)=>{const l=this.st(a);if(l){if(s.current&&nd(l.target)){const c=new oe(l.target.path);this.Tt(c).has(a)||this.It(a,c)||this.Xe(a,c,Rn.newNoDocument(c,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=nt();this.Je.forEach(((s,a)=>{let l=!0;a.forEachWhile((c=>{const h=this.st(c);return!h||h.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));const i=new ku(e,t,this.He,this.ze,r);return this.ze=ms(),this.je=dc(),this.Je=dc(),this.He=new Jt(Oe),i}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Zp,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new In(Oe),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new In(Oe),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||Z("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Zp),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function dc(){return new Jt(oe.comparator)}function em(){return new Jt(oe.comparator)}const B1={asc:"ASCENDING",desc:"DESCENDING"},j1={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},W1={and:"AND",or:"OR"};class H1{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function id(n,e){return n.useProto3Json||Ol(e)?e:{value:e}}function Jc(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function cy(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function G1(n,e){return Jc(n,e.toTimestamp())}function Ci(n){return yt(!!n,49232),ge.fromTimestamp((function(t){const r=ds(t);return new Nt(r.seconds,r.nanos)})(n))}function rf(n,e){return sd(n,e).canonicalString()}function sd(n,e){const t=(function(i){return new ft(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function uy(n){const e=ft.fromString(n);return yt(gy(e),10190,{key:e.toString()}),e}function Xc(n,e){return rf(n.databaseId,e.path)}function tl(n,e){const t=uy(e);if(t.get(1)!==n.databaseId.projectId)throw new j(x.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new j(x.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new oe(dy(t))}function hy(n,e){return rf(n.databaseId,e)}function K1(n){const e=uy(n);return e.length===4?ft.emptyPath():dy(e)}function tm(n){return new ft(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function dy(n){return yt(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function nm(n,e,t){return{name:Xc(n,e),fields:t.value.mapValue.fields}}function Q1(n,e){return"found"in e?(function(r,i){yt(!!i.found,43571),i.found.name,i.found.updateTime;const s=tl(r,i.found.name),a=Ci(i.found.updateTime),l=i.found.createTime?Ci(i.found.createTime):ge.min(),c=new lr({mapValue:{fields:i.found.fields}});return Rn.newFoundDocument(s,a,l,c)})(n,e):"missing"in e?(function(r,i){yt(!!i.missing,3894),yt(!!i.readTime,22933);const s=tl(r,i.missing),a=Ci(i.readTime);return Rn.newNoDocument(s,a)})(n,e):ce(7234,{result:e})}function Y1(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ce(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,p){return h.useProto3Json?(yt(p===void 0||typeof p=="string",58123),Ln.fromBase64String(p||"")):(yt(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ln.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(h){const p=h.code===void 0?x.UNKNOWN:oy(h.code);return new j(p,h.message||"")})(a);t=new ly(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=tl(n,r.document.name),s=Ci(r.document.updateTime),a=r.document.createTime?Ci(r.document.createTime):ge.min(),l=new lr({mapValue:{fields:r.document.fields}}),c=Rn.newFoundDocument(i,s,a,l),h=r.targetIds||[],p=r.removedTargetIds||[];t=new Pc(h,p,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=tl(n,r.document),s=r.readTime?Ci(r.readTime):ge.min(),a=Rn.newNoDocument(i,s),l=r.removedTargetIds||[];t=new Pc([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=tl(n,r.document),s=r.removedTargetIds||[];t=new Pc([],s,i,null)}else{if(!("filter"in e))return ce(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,a=new U1(i,s),l=r.targetId;t=new ay(l,a)}}return t}function J1(n,e){let t;if(e instanceof Vl)t={update:nm(n,e.key,e.value)};else if(e instanceof tf)t={delete:Xc(n,e.key)};else if(e instanceof io)t={update:nm(n,e.key,e.data),updateMask:sS(e.fieldMask)};else{if(!(e instanceof sy))return ce(16599,{Rt:e.type});t={verify:Xc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const l=a.transform;if(l instanceof pl)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof ml)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof gl)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Yc)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw ce(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:G1(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ce(27497)})(n,e.precondition)),t}function X1(n,e){return{documents:[hy(n,e.path)]}}function fy(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=hy(n,i);const s=(function(h){if(h.length!==0)return my($r.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(h){if(h.length!==0)return h.map((p=>(function(g){return{field:Ji(g.field),direction:nS(g.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const l=id(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function Z1(n,e,t,r){const{Vt:i,parent:s}=fy(n,e),a={},l=[];let c=0;return t.forEach((h=>{const p="aggregate_"+c++;a[p]=h.alias,h.aggregateType==="count"?l.push({alias:p,count:{}}):h.aggregateType==="avg"?l.push({alias:p,avg:{field:Ji(h.fieldPath)}}):h.aggregateType==="sum"&&l.push({alias:p,sum:{field:Ji(h.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:l,structuredQuery:i.structuredQuery},parent:i.parent},ft:a,parent:s}}function eS(n){let e=K1(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let i=null;if(r>0){yt(r===1,65062);const p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=(function(m){const g=py(m);return g instanceof $r&&jv(g)?g.getFilters():[g]})(t.where));let a=[];t.orderBy&&(a=(function(m){return m.map((g=>(function(E){return new fl(To(E.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(E.direction))})(g)))})(t.orderBy));let l=null;t.limit&&(l=(function(m){let g;return g=typeof m=="object"?m.value:m,Ol(g)?null:g})(t.limit));let c=null;t.startAt&&(c=(function(m){const g=!!m.before,T=m.values||[];return new Qo(T,g)})(t.startAt));let h=null;return t.endAt&&(h=(function(m){const g=!m.before,T=m.values||[];return new Qo(T,g)})(t.endAt)),w1(e,i,a,s,l,"F",c,h)}function tS(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ce(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function py(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=To(t.unaryFilter.field);return hn.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=To(t.unaryFilter.field);return hn.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=To(t.unaryFilter.field);return hn.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=To(t.unaryFilter.field);return hn.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ce(61313);default:return ce(60726)}})(n):n.fieldFilter!==void 0?(function(t){return hn.create(To(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ce(58110);default:return ce(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return $r.create(t.compositeFilter.filters.map((r=>py(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ce(1026)}})(t.compositeFilter.op))})(n):ce(30097,{filter:n})}function nS(n){return B1[n]}function rS(n){return j1[n]}function iS(n){return W1[n]}function Ji(n){return{fieldPath:n.canonicalString()}}function To(n){return jn.fromServerFormat(n.fieldPath)}function my(n){return n instanceof hn?(function(t){if(t.op==="=="){if(zp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NAN"}};if(qp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(zp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NOT_NAN"}};if(qp(t.value))return{unaryFilter:{field:Ji(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ji(t.field),op:rS(t.op),value:t.value}}})(n):n instanceof $r?(function(t){const r=t.getFilters().map((i=>my(i)));return r.length===1?r[0]:{compositeFilter:{op:iS(t.op),filters:r}}})(n):ce(54877,{filter:n})}function sS(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function gy(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class oS{constructor(e){this.gt=e}}function aS(n){const e=eS({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Qc(e,e.limit,"L"):e}/**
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
 */class lS{constructor(){this.Dn=new cS}addToCollectionParentIndex(e,t){return this.Dn.add(t),F.resolve()}getCollectionParents(e,t){return F.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return F.resolve()}deleteFieldIndex(e,t){return F.resolve()}deleteAllFieldIndexes(e){return F.resolve()}createTargetIndexes(e,t){return F.resolve()}getDocumentsMatchingTarget(e,t){return F.resolve(null)}getIndexType(e,t){return F.resolve(0)}getFieldIndexes(e,t){return F.resolve([])}getNextCollectionGroupToUpdate(e){return F.resolve(null)}getMinOffset(e,t){return F.resolve(hs.min())}getMinOffsetFromCollectionGroup(e,t){return F.resolve(hs.min())}updateCollectionGroup(e,t,r){return F.resolve()}updateIndexEntries(e,t){return F.resolve()}}class cS{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new In(ft.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new In(ft.comparator)).toArray()}}/**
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
 */const rm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},_y=41943040;class or{static withCacheSize(e){return new or(e,or.DEFAULT_COLLECTION_PERCENTILE,or.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */or.DEFAULT_COLLECTION_PERCENTILE=10,or.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,or.DEFAULT=new or(_y,or.DEFAULT_COLLECTION_PERCENTILE,or.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),or.DISABLED=new or(-1,0,0);/**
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
 */const im="LruGarbageCollector",vy=1048576;function sm([n,e],[t,r]){const i=Oe(n,t);return i===0?Oe(e,r):i}class uS{constructor(e){this.Tr=e,this.buffer=new In(sm),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();sm(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class hS{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){Z(im,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ua(t)?Z(im,"Ignoring IndexedDB error during garbage collection: ",t):await Tu(t)}await this.Rr(3e5)}))}}class dS{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return F.resolve(Iu.ue);const r=new uS(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),F.resolve(rm)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),rm):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,l,c,h;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,a=Date.now(),this.nthSequenceNumber(e,i)))).next((m=>(r=m,l=Date.now(),this.removeTargets(e,r,t)))).next((m=>(s=m,c=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(h=Date.now(),wo()<=je.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${s} targets in `+(c-l)+`ms
	Removed ${m} documents in `+(h-c)+`ms
Total Duration: ${h-p}ms`),F.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m}))))}}function fS(n,e){return new dS(n,e)}/**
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
 */class pS{constructor(){this.changes=new ro((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Rn.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?F.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class mS{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class gS{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&el(r.mutation,i,Cr.empty(),Nt.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,nt()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=nt()){const i=Fs();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=Ba();return s.forEach(((l,c)=>{a=a.insert(l,c.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=Fs();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,nt())))}populateOverlays(e,t,r){const i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,r,i){let s=ms();const a=Za(),l=(function(){return Za()})();return t.forEach(((c,h)=>{const p=r.get(h.key);i.has(h.key)&&(p===void 0||p.mutation instanceof io)?s=s.insert(h.key,h):p!==void 0?(a.set(h.key,p.mutation.getFieldMask()),el(p.mutation,h,p.mutation.getFieldMask(),Nt.now())):a.set(h.key,Cr.empty())})),this.recalculateAndSaveOverlays(e,s).next((c=>(c.forEach(((h,p)=>a.set(h,p))),t.forEach(((h,p)=>{var m;return l.set(h,new mS(p,(m=a.get(h))!==null&&m!==void 0?m:null))})),l)))}recalculateAndSaveOverlays(e,t){const r=Za();let i=new Jt(((a,l)=>a-l)),s=nt();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const l of a)l.keys().forEach((c=>{const h=t.get(c);if(h===null)return;let p=r.get(c)||Cr.empty();p=l.applyToLocalView(h,p),r.set(c,p);const m=(i.get(l.batchId)||nt()).add(c);i=i.insert(l.batchId,m)}))})).next((()=>{const a=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),h=c.key,p=c.value,m=Xv();p.forEach((g=>{if(!s.has(g)){const T=ry(t.get(g),r.get(g));T!==null&&m.set(g,T),s=s.add(g)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,m))}return F.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return oe.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Zd(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{const a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):F.resolve(Fs());let l=cl,c=s;return a.next((h=>F.forEach(h,((p,m)=>(l<m.largestBatchId&&(l=m.largestBatchId),s.get(p)?F.resolve():this.remoteDocumentCache.getEntry(e,p).next((g=>{c=c.insert(p,g)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,c,h,nt()))).next((p=>({batchId:l,changes:b1(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new oe(t)).next((r=>{let i=Ba();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){const s=t.collectionGroup;let a=Ba();return this.indexManager.getCollectionParents(e,s).next((l=>F.forEach(l,(c=>{const h=(function(m,g){return new no(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((p=>{p.forEach(((m,g)=>{a=a.insert(m,g)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((c,h)=>{const p=h.getKey();a.get(p)===null&&(a=a.insert(p,Rn.newInvalidDocument(p)))}));let l=Ba();return a.forEach(((c,h)=>{const p=s.get(c);p!==void 0&&el(p.mutation,h,Cr.empty(),Nt.now()),Ru(t,h)&&(l=l.insert(c,h))})),l}))}}/**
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
 */class _S{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return F.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Ci(i.createTime)}})(t)),F.resolve()}getNamedQuery(e,t){return F.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:aS(i.bundledQuery),readTime:Ci(i.readTime)}})(t)),F.resolve()}}/**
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
 */class vS{constructor(){this.overlays=new Jt(oe.comparator),this.kr=new Map}getOverlay(e,t){return F.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Fs();return F.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),F.resolve()}removeOverlaysForBatchId(e,t,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),F.resolve()}getOverlaysForCollection(e,t,r){const i=Fs(),s=t.length+1,a=new oe(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){const c=l.getNext().value,h=c.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&c.largestBatchId>r&&i.set(c.getKey(),c)}return F.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Jt(((h,p)=>h-p));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let p=s.get(h.largestBatchId);p===null&&(p=Fs(),s=s.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}const l=Fs(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((h,p)=>l.set(h,p))),!(l.size()>=i)););return F.resolve(l)}wt(e,t,r){const i=this.overlays.get(r.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new L1(t,r));let s=this.kr.get(t);s===void 0&&(s=nt(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}}/**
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
 */class yS{constructor(){this.sessionToken=Ln.EMPTY_BYTE_STRING}getSessionToken(e){return F.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,F.resolve()}}/**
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
 */class sf{constructor(){this.qr=new In(Sn.Qr),this.$r=new In(Sn.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new Sn(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new Sn(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new oe(new ft([])),r=new Sn(t,e),i=new Sn(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new oe(new ft([])),r=new Sn(t,e),i=new Sn(t,e+1);let s=nt();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){const t=new Sn(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Sn{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return oe.comparator(e.key,t.key)||Oe(e.Hr,t.Hr)}static Ur(e,t){return Oe(e.Hr,t.Hr)||oe.comparator(e.key,t.key)}}/**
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
 */class wS{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new In(Sn.Qr)}checkEmpty(e){return F.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new x1(s,t,r,i);this.mutationQueue.push(a);for(const l of i)this.Yr=this.Yr.add(new Sn(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return F.resolve(a)}lookupMutationBatch(e,t){return F.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,i=this.Xr(r),s=i<0?0:i;return F.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return F.resolve(this.mutationQueue.length===0?e1:this.er-1)}getAllMutationBatches(e){return F.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Sn(t,0),i=new Sn(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{const l=this.Zr(a.Hr);s.push(l)})),F.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new In(Oe);return t.forEach((i=>{const s=new Sn(i,0),a=new Sn(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(l=>{r=r.add(l.Hr)}))})),F.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,i=r.length+1;let s=r;oe.isDocumentKey(s)||(s=s.child(""));const a=new Sn(new oe(s),0);let l=new In(Oe);return this.Yr.forEachWhile((c=>{const h=c.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(l=l.add(c.Hr)),!0)}),a),F.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((r=>{const i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){yt(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return F.forEach(t.mutations,(i=>{const s=new Sn(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new Sn(t,0),i=this.Yr.firstAfterOrEqual(r);return F.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,F.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class ES{constructor(e){this.ni=e,this.docs=(function(){return new Jt(oe.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return F.resolve(r?r.document.mutableCopy():Rn.newInvalidDocument(t))}getEntries(e,t){let r=ms();return t.forEach((i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():Rn.newInvalidDocument(i))})),F.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=ms();const a=t.path,l=new oe(a.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:h,value:{document:p}}=c.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||Y0(Q0(p),r)<=0||(i.has(p.key)||Ru(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return F.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ce(9500)}ri(e,t){return F.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new TS(this)}getSize(e){return F.resolve(this.size)}}class TS extends pS{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),F.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class IS{constructor(e){this.persistence=e,this.ii=new ro((t=>Yd(t)),Jd),this.lastRemoteSnapshotVersion=ge.min(),this.highestTargetId=0,this.si=0,this.oi=new sf,this.targetCount=0,this._i=Yo.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),F.resolve()}getLastRemoteSnapshotVersion(e){return F.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return F.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),F.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),F.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Yo(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,F.resolve()}updateTargetData(e,t){return this.hr(t),F.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,F.resolve()}removeTargets(e,t,r){let i=0;const s=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&r.get(l.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),F.waitFor(s).next((()=>i))}getTargetCount(e){return F.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return F.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),F.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),F.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),F.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return F.resolve(r)}containsKey(e,t){return F.resolve(this.oi.containsKey(t))}}/**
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
 */class yy{constructor(e,t){this.ai={},this.overlays={},this.ui=new Iu(0),this.ci=!1,this.ci=!0,this.li=new yS,this.referenceDelegate=e(this),this.hi=new IS(this),this.indexManager=new lS,this.remoteDocumentCache=(function(i){return new ES(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new oS(t),this.Ti=new _S(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new vS,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new wS(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){Z("MemoryPersistence","Starting transaction:",e);const i=new AS(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return F.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class AS extends X0{constructor(e){super(),this.currentSequenceNumber=e}}class of{constructor(e){this.persistence=e,this.Ai=new sf,this.Ri=null}static Vi(e){return new of(e)}get mi(){if(this.Ri)return this.Ri;throw ce(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),F.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),F.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),F.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return F.forEach(this.mi,(r=>{const i=oe.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,ge.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return F.or([()=>F.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Zc{constructor(e,t){this.persistence=e,this.gi=new ro((r=>n1(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=fS(this,t)}static Vi(e,t){return new Zc(e,t)}Ii(){}di(e){return F.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return F.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?F.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(r++,s.removeEntry(a,ge.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),F.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),F.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),F.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),F.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Rc(e.data.value)),t}Sr(e,t,r){return F.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return F.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class af{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=nt(),i=nt();for(const s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new af(e,t.fromCache,r,i)}}/**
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
 */class bS{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class SS{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return nI()?8:Z0(Kn())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){const s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;const a=new bS;return this.ws(e,t,a).next((l=>{if(s.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(wo()<=je.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",Eo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),F.resolve()):(wo()<=je.DEBUG&&Z("QueryEngine","Query:",Eo(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(wo()<=je.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",Eo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,oi(t))):F.resolve())}ps(e,t){if(Hp(t))return F.resolve(null);let r=oi(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=Qc(t,null,"F"),r=oi(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{const a=nt(...s);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,r).next((c=>{const h=this.bs(t,l);return this.Ds(t,h,a,c.readTime)?this.ps(e,Qc(t,null,"F")):this.vs(e,h,t,c)}))))})))))}ys(e,t,r,i){return Hp(t)||i.isEqual(ge.min())?F.resolve(null):this.gs.getDocuments(e,r).next((s=>{const a=this.bs(t,s);return this.Ds(t,a,r,i)?F.resolve(null):(wo()<=je.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Eo(t)),this.vs(e,a,t,K0(i,cl)).next((l=>l)))}))}bs(e,t){let r=new In(Yv(e));return t.forEach(((i,s)=>{Ru(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return wo()<=je.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",Eo(t)),this.gs.getDocumentsMatchingQuery(e,t,hs.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}}/**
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
 */const lf="LocalStore",RS=3e8;class CS{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Jt(Oe),this.Ms=new ro((s=>Yd(s)),Jd),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new gS(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function PS(n,e,t,r){return new CS(n,e,t,r)}async function wy(n,e){const t=Ve(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{const a=[],l=[];let c=nt();for(const h of i){a.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}for(const h of s){l.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}return t.localDocuments.getDocuments(r,c).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:l})))}))}))}function Ey(n){const e=Ve(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function kS(n,e){const t=Ve(n),r=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const l=[];e.targetChanges.forEach(((p,m)=>{const g=i.get(m);if(!g)return;l.push(t.hi.removeMatchingKeys(s,p.removedDocuments,m).next((()=>t.hi.addMatchingKeys(s,p.addedDocuments,m))));let T=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?T=T.withResumeToken(Ln.EMPTY_BYTE_STRING,ge.min()).withLastLimboFreeSnapshotVersion(ge.min()):p.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(p.resumeToken,r)),i=i.insert(m,T),(function(N,R,L){return N.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=RS?!0:L.addedDocuments.size+L.modifiedDocuments.size+L.removedDocuments.size>0})(g,T,p)&&l.push(t.hi.updateTargetData(s,T))}));let c=ms(),h=nt();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))})),l.push(NS(s,a,e.documentUpdates).next((p=>{c=p.Ls,h=p.ks}))),!r.isEqual(ge.min())){const p=t.hi.getLastRemoteSnapshotVersion(s).next((m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));l.push(p)}return F.waitFor(l).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,c,h))).next((()=>c))})).then((s=>(t.Fs=i,s)))}function NS(n,e,t){let r=nt(),i=nt();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=ms();return t.forEach(((l,c)=>{const h=s.get(l);c.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(ge.min())?(e.removeEntry(l,c.readTime),a=a.insert(l,c)):!h.isValidDocument()||c.version.compareTo(h.version)>0||c.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(c),a=a.insert(l,c)):Z(lf,"Ignoring outdated watch update for ",l,". Current version:",h.version," Watch version:",c.version)})),{Ls:a,ks:i}}))}function DS(n,e){const t=Ve(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,F.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new Zi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{const i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function od(n,e,t){const r=Ve(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!ua(a))throw a;Z(lf,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function om(n,e,t){const r=Ve(n);let i=ge.min(),s=nt();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(c,h,p){const m=Ve(c),g=m.Ms.get(p);return g!==void 0?F.resolve(m.Fs.get(g)):m.hi.getTargetData(h,p)})(r,a,oi(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next((c=>{s=c}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:ge.min(),t?s:nt()))).next((l=>(OS(r,T1(e),l),{documents:l,qs:s})))))}function OS(n,e,t){let r=n.xs.get(e)||ge.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}class am{constructor(){this.activeTargetIds=C1()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class VS{constructor(){this.Fo=new am,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new am,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class MS{xo(e){}shutdown(){}}/**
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
 */const lm="ConnectivityMonitor";class cm{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){Z(lm,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){Z(lm,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let fc=null;function ad(){return fc===null?fc=(function(){return 268435456+Math.round(2147483648*Math.random())})():fc++,"0x"+fc.toString(16)}/**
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
 */const Eh="RestConnection",xS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class LS{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Hc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){const a=ad(),l=this.Go(e,t.toUriEncodedString());Z(Eh,`Sending RPC '${e}' ${a}:`,l,r);const c={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(c,i,s);const{host:h}=new URL(l),p=sa(h);return this.jo(e,l,c,r,p).then((m=>(Z(Eh,`Received RPC '${e}' ${a}: `,m),m)),(m=>{throw Zs(Eh,`RPC '${e}' ${a} failed with error: `,m,"url: ",l,"request:",r),m}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ca})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){const r=xS[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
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
 */class FS{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const zn="WebChannelConnection";class US extends LS{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){const a=ad();return new Promise(((l,c)=>{const h=new Av;h.setWithCredentials(!0),h.listenOnce(bv.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Sc.NO_ERROR:const m=h.getResponseJson();Z(zn,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(m)),l(m);break;case Sc.TIMEOUT:Z(zn,`RPC '${e}' ${a} timed out`),c(new j(x.DEADLINE_EXCEEDED,"Request time out"));break;case Sc.HTTP_ERROR:const g=h.getStatus();if(Z(zn,`RPC '${e}' ${a} failed with status:`,g,"response text:",h.getResponseText()),g>0){let T=h.getResponseJson();Array.isArray(T)&&(T=T[0]);const E=T==null?void 0:T.error;if(E&&E.status&&E.message){const N=(function(L){const $=L.toLowerCase().replace(/_/g,"-");return Object.values(x).indexOf($)>=0?$:x.UNKNOWN})(E.status);c(new j(N,E.message))}else c(new j(x.UNKNOWN,"Server responded with status "+h.getStatus()))}else c(new j(x.UNAVAILABLE,"Connection failed."));break;default:ce(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{Z(zn,`RPC '${e}' ${a} completed.`)}}));const p=JSON.stringify(i);Z(zn,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",p,r,15)}))}P_(e,t,r){const i=ad(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Cv(),l=Rv(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(c.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(c.useFetchStreams=!0),this.zo(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;const p=s.join("");Z(zn,`Creating RPC '${e}' stream ${i}: ${p}`,c);const m=a.createWebChannel(p,c);this.T_(m);let g=!1,T=!1;const E=new FS({Ho:R=>{T?Z(zn,`Not sending because RPC '${e}' stream ${i} is closed:`,R):(g||(Z(zn,`Opening RPC '${e}' stream ${i} transport.`),m.open(),g=!0),Z(zn,`RPC '${e}' stream ${i} sending:`,R),m.send(R))},Yo:()=>m.close()}),N=(R,L,$)=>{R.listen(L,(B=>{try{$(B)}catch(re){setTimeout((()=>{throw re}),0)}}))};return N(m,za.EventType.OPEN,(()=>{T||(Z(zn,`RPC '${e}' stream ${i} transport opened.`),E.s_())})),N(m,za.EventType.CLOSE,(()=>{T||(T=!0,Z(zn,`RPC '${e}' stream ${i} transport closed`),E.__(),this.I_(m))})),N(m,za.EventType.ERROR,(R=>{T||(T=!0,Zs(zn,`RPC '${e}' stream ${i} transport errored. Name:`,R.name,"Message:",R.message),E.__(new j(x.UNAVAILABLE,"The operation could not be completed")))})),N(m,za.EventType.MESSAGE,(R=>{var L;if(!T){const $=R.data[0];yt(!!$,16349);const B=$,re=(B==null?void 0:B.error)||((L=B[0])===null||L===void 0?void 0:L.error);if(re){Z(zn,`RPC '${e}' stream ${i} received error:`,re);const ve=re.status;let K=(function(y){const A=cn[y];if(A!==void 0)return oy(A)})(ve),b=re.message;K===void 0&&(K=x.INTERNAL,b="Unknown error status: "+ve+" with message "+re.message),T=!0,E.__(new j(K,b)),m.close()}else Z(zn,`RPC '${e}' stream ${i} received:`,$),E.a_($)}})),N(l,Sv.STAT_EVENT,(R=>{R.stat===Jh.PROXY?Z(zn,`RPC '${e}' stream ${i} detected buffering proxy`):R.stat===Jh.NOPROXY&&Z(zn,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{E.o_()}),0),E}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Th(){return typeof document<"u"?document:null}/**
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
 */function Nu(n){return new H1(n,!0)}/**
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
 */class cf{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&Z("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const um="PersistentStream";class $S{constructor(e,t,r,i,s,a,l,c){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new cf(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===x.RESOURCE_EXHAUSTED?(Di(t.toString()),Di("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===x.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{const i=new j(x.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return Z(um,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(Z(um,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class qS extends $S{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=Y1(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ge.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?ge.min():a.readTime?Ci(a.readTime):ge.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=tm(this.serializer),t.addTarget=(function(s,a){let l;const c=a.target;if(l=nd(c)?{documents:X1(s,c)}:{query:fy(s,c).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=cy(s,a.resumeToken);const h=id(s,a.expectedCount);h!==null&&(l.expectedCount=h)}else if(a.snapshotVersion.compareTo(ge.min())>0){l.readTime=Jc(s,a.snapshotVersion.toTimestamp());const h=id(s,a.expectedCount);h!==null&&(l.expectedCount=h)}return l})(this.serializer,e);const r=tS(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=tm(this.serializer),t.removeTarget=e,this.k_(t)}}/**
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
 */class zS{}class BS extends zS{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new j(x.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,sd(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new j(x.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,sd(t,r),i,a,l,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new j(x.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class jS{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Di(t),this._a=!1):Z("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Jo="RemoteStore";class WS{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Ll(this)&&(Z(Jo,"Restarting streams for network reachability change."),await(async function(c){const h=Ve(c);h.Ia.add(4),await xl(h),h.Aa.set("Unknown"),h.Ia.delete(4),await Du(h)})(this))}))})),this.Aa=new jS(r,i)}}async function Du(n){if(Ll(n))for(const e of n.da)await e(!0)}async function xl(n){for(const e of n.da)await e(!1)}function Ty(n,e){const t=Ve(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),ff(t)?df(t):ha(t).x_()&&hf(t,e))}function uf(n,e){const t=Ve(n),r=ha(t);t.Ta.delete(e),r.x_()&&Iy(t,e),t.Ta.size===0&&(r.x_()?r.B_():Ll(t)&&t.Aa.set("Unknown"))}function hf(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ge.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ha(n).H_(e)}function Iy(n,e){n.Ra.$e(e),ha(n).Y_(e)}function df(n){n.Ra=new z1({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),ha(n).start(),n.Aa.aa()}function ff(n){return Ll(n)&&!ha(n).M_()&&n.Ta.size>0}function Ll(n){return Ve(n).Ia.size===0}function Ay(n){n.Ra=void 0}async function HS(n){n.Aa.set("Online")}async function GS(n){n.Ta.forEach(((e,t)=>{hf(n,e)}))}async function KS(n,e){Ay(n),ff(n)?(n.Aa.la(e),df(n)):n.Aa.set("Unknown")}async function QS(n,e,t){if(n.Aa.set("Online"),e instanceof ly&&e.state===2&&e.cause)try{await(async function(i,s){const a=s.cause;for(const l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(r){Z(Jo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await hm(n,r)}else if(e instanceof Pc?n.Ra.Ye(e):e instanceof ay?n.Ra.it(e):n.Ra.et(e),!t.isEqual(ge.min()))try{const r=await Ey(n.localStore);t.compareTo(r)>=0&&await(function(s,a){const l=s.Ra.Pt(a);return l.targetChanges.forEach(((c,h)=>{if(c.resumeToken.approximateByteSize()>0){const p=s.Ta.get(h);p&&s.Ta.set(h,p.withResumeToken(c.resumeToken,a))}})),l.targetMismatches.forEach(((c,h)=>{const p=s.Ta.get(c);if(!p)return;s.Ta.set(c,p.withResumeToken(Ln.EMPTY_BYTE_STRING,p.snapshotVersion)),Iy(s,c);const m=new Zi(p.target,c,h,p.sequenceNumber);hf(s,m)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(r){Z(Jo,"Failed to raise snapshot:",r),await hm(n,r)}}async function hm(n,e,t){if(!ua(e))throw e;n.Ia.add(1),await xl(n),n.Aa.set("Offline"),t||(t=()=>Ey(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{Z(Jo,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Du(n)}))}async function dm(n,e){const t=Ve(n);t.asyncQueue.verifyOperationInProgress(),Z(Jo,"RemoteStore received new credentials");const r=Ll(t);t.Ia.add(3),await xl(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Du(t)}async function YS(n,e){const t=Ve(n);e?(t.Ia.delete(2),await Du(t)):e||(t.Ia.add(2),await xl(t),t.Aa.set("Unknown"))}function ha(n){return n.Va||(n.Va=(function(t,r,i){const s=Ve(t);return s.ia(),new qS(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:HS.bind(null,n),e_:GS.bind(null,n),n_:KS.bind(null,n),J_:QS.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),ff(n)?df(n):n.Aa.set("Unknown")):(await n.Va.stop(),Ay(n))}))),n.Va}/**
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
 */class pf{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new si,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){const a=Date.now()+r,l=new pf(e,t,a,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new j(x.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function by(n,e){if(Di("AsyncQueue",`${e}: ${n}`),ua(n))return new j(x.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Do{static emptySet(e){return new Do(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||oe.comparator(t.key,r.key):(t,r)=>oe.comparator(t.key,r.key),this.keyedMap=Ba(),this.sortedSet=new Jt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Do)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */class fm{constructor(){this.fa=new Jt(oe.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):ce(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class Xo{constructor(e,t,r,i,s,a,l,c,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){const a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new Xo(e,t,Do.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Su(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class JS{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class XS{constructor(){this.queries=pm(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const i=Ve(t),s=i.queries;i.queries=pm(),s.forEach(((a,l)=>{for(const c of l.wa)c.onError(r)}))})(this,new j(x.ABORTED,"Firestore shutting down"))}}function pm(){return new ro((n=>Qv(n)),Su)}async function Sy(n,e){const t=Ve(n);let r=3;const i=e.query;let s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new JS,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const l=by(a,`Initialization of query '${Eo(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&mf(t)}async function Ry(n,e){const t=Ve(n),r=e.query;let i=3;const s=t.queries.get(r);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function ZS(n,e){const t=Ve(n);let r=!1;for(const i of e){const s=i.query,a=t.queries.get(s);if(a){for(const l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&mf(t)}function eR(n,e,t){const r=Ve(n),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(t);r.queries.delete(e)}function mf(n){n.Da.forEach((e=>{e.next()}))}var ld,mm;(mm=ld||(ld={})).Fa="default",mm.Cache="cache";class Cy{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new Xo(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Xo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==ld.Cache}}/**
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
 */class Py{constructor(e){this.key=e}}class ky{constructor(e){this.key=e}}class tR{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=nt(),this.mutatedKeys=nt(),this.Xa=Yv(e),this.eu=new Do(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new fm,i=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,m)=>{const g=i.get(p),T=Ru(this.query,m)?m:null,E=!!g&&this.mutatedKeys.has(g.key),N=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let R=!1;g&&T?g.data.isEqual(T.data)?E!==N&&(r.track({type:3,doc:T}),R=!0):this.iu(g,T)||(r.track({type:2,doc:T}),R=!0,(c&&this.Xa(T,c)>0||h&&this.Xa(T,h)<0)&&(l=!0)):!g&&T?(r.track({type:0,doc:T}),R=!0):g&&!T&&(r.track({type:1,doc:g}),R=!0,(c||h)&&(l=!0)),R&&(T?(a=a.add(T),s=N?s.add(p):s.delete(p)):(a=a.delete(p),s=s.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{eu:a,ru:r,Ds:l,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((p,m)=>(function(T,E){const N=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ce(20277,{At:R})}};return N(T)-N(E)})(p.type,m.type)||this.Xa(p.doc,m.doc))),this.su(r),i=i!=null&&i;const l=t&&!i?this.ou():[],c=this.Za.size===0&&this.current&&!i?1:0,h=c!==this.Ya;return this.Ya=c,a.length!==0||h?{snapshot:new Xo(this.query,e.eu,s,a,e.mutatedKeys,c===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new fm,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=nt(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new ky(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new Py(r))})),t}uu(e){this.Ha=e.qs,this.Za=nt();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Xo.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const gf="SyncEngine";class nR{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class rR{constructor(e){this.key=e,this.lu=!1}}class iR{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new ro((l=>Qv(l)),Su),this.Tu=new Map,this.Iu=new Set,this.du=new Jt(oe.comparator),this.Eu=new Map,this.Au=new sf,this.Ru={},this.Vu=new Map,this.mu=Yo.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function sR(n,e,t=!0){const r=My(n);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Ny(r,e,t,!0),i}async function oR(n,e){const t=My(n);await Ny(t,e,!0,!1)}async function Ny(n,e,t,r){const i=await DS(n.localStore,oi(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let l;return r&&(l=await aR(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Ty(n.remoteStore,i),l}async function aR(n,e,t,r,i){n.gu=(m,g,T)=>(async function(N,R,L,$){let B=R.view.nu(L);B.Ds&&(B=await om(N.localStore,R.query,!1).then((({documents:b})=>R.view.nu(b,B))));const re=$&&$.targetChanges.get(R.targetId),ve=$&&$.targetMismatches.get(R.targetId)!=null,K=R.view.applyChanges(B,N.isPrimaryClient,re,ve);return _m(N,R.targetId,K._u),K.snapshot})(n,m,g,T);const s=await om(n.localStore,e,!0),a=new tR(e,s.qs),l=a.nu(s.documents),c=Ml.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(l,n.isPrimaryClient,c);_m(n,t,h._u);const p=new nR(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function lR(n,e,t){const r=Ve(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!Su(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await od(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&uf(r.remoteStore,i.targetId),cd(r,i.targetId)})).catch(Tu)):(cd(r,i.targetId),await od(r.localStore,i.targetId,!0))}async function cR(n,e){const t=Ve(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),uf(t.remoteStore,r.targetId))}async function Dy(n,e){const t=Ve(n);try{const r=await kS(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const a=t.Eu.get(s);a&&(yt(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?yt(a.lu,14607):i.removedDocuments.size>0&&(yt(a.lu,42227),a.lu=!1))})),await Vy(t,r,e)}catch(r){await Tu(r)}}function gm(n,e,t){const r=Ve(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const i=[];r.Pu.forEach(((s,a)=>{const l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){const c=Ve(a);c.onlineState=l;let h=!1;c.queries.forEach(((p,m)=>{for(const g of m.wa)g.va(l)&&(h=!0)})),h&&mf(c)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function uR(n,e,t){const r=Ve(n);r.sharedClientState.updateQueryState(e,"rejected",t);const i=r.Eu.get(e),s=i&&i.key;if(s){let a=new Jt(oe.comparator);a=a.insert(s,Rn.newNoDocument(s,ge.min()));const l=nt().add(s),c=new ku(ge.min(),new Map,new Jt(Oe),a,l);await Dy(r,c),r.du=r.du.remove(s),r.Eu.delete(e),_f(r)}else await od(r.localStore,e,!1).then((()=>cd(r,e,t))).catch(Tu)}function cd(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||Oy(n,r)}))}function Oy(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(uf(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),_f(n))}function _m(n,e,t){for(const r of t)r instanceof Py?(n.Au.addReference(r.key,e),hR(n,r)):r instanceof ky?(Z(gf,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Oy(n,r.key)):ce(19791,{yu:r})}function hR(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(Z(gf,"New document in limbo: "+t),n.Iu.add(r),_f(n))}function _f(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new oe(ft.fromString(e)),r=n.mu.next();n.Eu.set(r,new rR(t)),n.du=n.du.insert(t,r),Ty(n.remoteStore,new Zi(oi(Xd(t.path)),r,"TargetPurposeLimboResolution",Iu.ue))}}async function Vy(n,e,t){const r=Ve(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((l,c)=>{a.push(r.gu(c,e,t).then((h=>{var p;if((h||t)&&r.isPrimaryClient){const m=h?!h.fromCache:(p=t==null?void 0:t.targetChanges.get(c.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(c.targetId,m?"current":"not-current")}if(h){i.push(h);const m=af.Es(c.targetId,h);s.push(m)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(c,h){const p=Ve(c);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>F.forEach(h,(g=>F.forEach(g.Is,(T=>p.persistence.referenceDelegate.addReference(m,g.targetId,T))).next((()=>F.forEach(g.ds,(T=>p.persistence.referenceDelegate.removeReference(m,g.targetId,T)))))))))}catch(m){if(!ua(m))throw m;Z(lf,"Failed to update sequence numbers: "+m)}for(const m of h){const g=m.targetId;if(!m.fromCache){const T=p.Fs.get(g),E=T.snapshotVersion,N=T.withLastLimboFreeSnapshotVersion(E);p.Fs=p.Fs.insert(g,N)}}})(r.localStore,s))}async function dR(n,e){const t=Ve(n);if(!t.currentUser.isEqual(e)){Z(gf,"User change. New user:",e.toKey());const r=await wy(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((l=>{l.forEach((c=>{c.reject(new j(x.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Vy(t,r.Bs)}}function fR(n,e){const t=Ve(n),r=t.Eu.get(e);if(r&&r.lu)return nt().add(r.key);{let i=nt();const s=t.Tu.get(e);if(!s)return i;for(const a of s){const l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function My(n){const e=Ve(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Dy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=fR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=uR.bind(null,e),e.hu.J_=ZS.bind(null,e.eventManager),e.hu.pu=eR.bind(null,e.eventManager),e}class eu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Nu(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return PS(this.persistence,new SS,e.initialUser,this.serializer)}Du(e){return new yy(of.Vi,this.serializer)}bu(e){return new VS}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}eu.provider={build:()=>new eu};class pR extends eu{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){yt(this.persistence.referenceDelegate instanceof Zc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new hS(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?or.withCacheSize(this.cacheSizeBytes):or.DEFAULT;return new yy((r=>Zc.Vi(r,t)),this.serializer)}}class ud{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>gm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=dR.bind(null,this.syncEngine),await YS(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new XS})()}createDatastore(e){const t=Nu(e.databaseInfo.databaseId),r=(function(s){return new US(s)})(e.databaseInfo);return(function(s,a,l,c){return new BS(s,a,l,c)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,l){return new WS(r,i,s,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>gm(this.syncEngine,t,0)),(function(){return cm.C()?new cm:new MS})())}createSyncEngine(e,t){return(function(i,s,a,l,c,h,p){const m=new iR(i,s,a,l,c,h);return p&&(m.fu=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const s=Ve(i);Z(Jo,"RemoteStore shutting down."),s.Ia.add(5),await xl(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}ud.provider={build:()=>new ud};/**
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
 */class xy{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Di("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class mR{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new j(x.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(i,s){const a=Ve(i),l={documents:s.map((m=>Xc(a.serializer,m)))},c=await a.Jo("BatchGetDocuments",a.serializer.databaseId,ft.emptyPath(),l,s.length),h=new Map;c.forEach((m=>{const g=Q1(a.serializer,m);h.set(g.key.toString(),g)}));const p=[];return s.forEach((m=>{const g=h.get(m.toString());yt(!!g,55234,{key:m}),p.push(g)})),p})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new tf(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const i=oe.fromPath(r);this.mutations.push(new sy(i,this.precondition(i)))})),await(async function(r,i){const s=Ve(r),a={writes:i.map((l=>J1(s.serializer,l)))};await s.Wo("Commit",s.serializer.databaseId,ft.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ce(50498,{Wu:e.constructor.name});t=ge.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new j(x.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ge.min())?Rr.exists(!1):Rr.updateTime(t):Rr.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ge.min()))throw new j(x.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Rr.updateTime(t)}return Rr.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class gR{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new cf(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new mR(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Hu(i)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!Ol(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!$1(t)}return!1}}/**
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
 */const gs="FirestoreClient";class _R{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=sr.UNAUTHENTICATED,this.clientId=Kd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{Z(gs,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(Z(gs,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new si;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=by(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function Ih(n,e){n.asyncQueue.verifyOperationInProgress(),Z(gs,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await wy(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{Zs("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{Z("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{Zs("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function vm(n,e){n.asyncQueue.verifyOperationInProgress();const t=await vR(n);Z(gs,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>dm(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>dm(e.remoteStore,i))),n._onlineComponents=e}async function vR(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Z(gs,"Using user provided OfflineComponentProvider");try{await Ih(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===x.FAILED_PRECONDITION||i.code===x.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Zs("Error using user provided cache. Falling back to memory cache: "+t),await Ih(n,new eu)}}else Z(gs,"Using default OfflineComponentProvider"),await Ih(n,new pR(void 0));return n._offlineComponents}async function Ly(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Z(gs,"Using user provided OnlineComponentProvider"),await vm(n,n._uninitializedComponentsProvider._online)):(Z(gs,"Using default OnlineComponentProvider"),await vm(n,new ud))),n._onlineComponents}function Fy(n){return Ly(n).then((e=>e.datastore))}async function Uy(n){const e=await Ly(n),t=e.eventManager;return t.onListen=sR.bind(null,e.syncEngine),t.onUnlisten=lR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=oR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=cR.bind(null,e.syncEngine),t}function yR(n,e,t={}){const r=new si;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new xy({next:g=>{p.Ou(),a.enqueueAndForget((()=>Ry(s,m)));const T=g.docs.has(l);!T&&g.fromCache?h.reject(new j(x.UNAVAILABLE,"Failed to get document because the client is offline.")):T&&g.fromCache&&c&&c.source==="server"?h.reject(new j(x.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(g)},error:g=>h.reject(g)}),m=new Cy(Xd(l.path),p,{includeMetadataChanges:!0,ka:!0});return Sy(s,m)})(await Uy(n),n.asyncQueue,e,t,r))),r.promise}function wR(n,e,t={}){const r=new si;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new xy({next:g=>{p.Ou(),a.enqueueAndForget((()=>Ry(s,m))),g.fromCache&&c.source==="server"?h.reject(new j(x.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(g)},error:g=>h.reject(g)}),m=new Cy(l,p,{includeMetadataChanges:!0,ka:!0});return Sy(s,m)})(await Uy(n),n.asyncQueue,e,t,r))),r.promise}function ER(n,e,t){const r=new si;return n.asyncQueue.enqueueAndForget((async()=>{try{const i=await Fy(n);r.resolve((async function(a,l,c){var h;const p=Ve(a),{request:m,ft:g,parent:T}=Z1(p.serializer,E1(l),c);p.connection.Qo||delete m.parent;const E=(await p.Jo("RunAggregationQuery",p.serializer.databaseId,T,m,1)).filter((R=>!!R.result));yt(E.length===1,64727);const N=(h=E[0].result)===null||h===void 0?void 0:h.aggregateFields;return Object.keys(N).reduce(((R,L)=>(R[g[L]]=N[L],R)),{})})(i,e,t))}catch(i){r.reject(i)}})),r.promise}/**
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
 */function $y(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const ym=new Map;/**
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
 */const TR="firestore.googleapis.com",wm=!0;class Em{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new j(x.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=TR,this.ssl=wm}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:wm;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=_y;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<vy)throw new j(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}H0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=$y((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new j(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new j(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new j(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class vf{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Em({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new j(x.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new j(x.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Em(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new F0;switch(r.type){case"firstParty":return new q0(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new j(x.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=ym.get(t);r&&(Z("ComponentProvider","Removing Datastore"),ym.delete(t),r.terminate())})(this),Promise.resolve()}}/**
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
 */class xi{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new xi(this.firestore,e,this._query)}}class fn{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ss(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new fn(this.firestore,e,this._key)}toJSON(){return{type:fn._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Dl(t,fn._jsonSchema))return new fn(e,r||null,new oe(ft.fromString(t.referencePath)))}}fn._jsonSchemaVersion="firestore/documentReference/1.0",fn._jsonSchema={type:dn("string",fn._jsonSchemaVersion),referencePath:dn("string")};class ss extends xi{constructor(e,t,r){super(e,t,Xd(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new fn(this.firestore,null,new oe(e))}withConverter(e){return new ss(this.firestore,e,this._path)}}function eo(n,e,...t){if(n=Yt(n),Nv("collection","path",e),n instanceof vf){const r=ft.fromString(e,...t);return Op(r),new ss(n,null,r)}{if(!(n instanceof fn||n instanceof ss))throw new j(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ft.fromString(e,...t));return Op(r),new ss(n.firestore,null,r)}}function Rt(n,e,...t){if(n=Yt(n),arguments.length===1&&(e=Kd.newId()),Nv("doc","path",e),n instanceof vf){const r=ft.fromString(e,...t);return Dp(r),new fn(n,null,new oe(r))}{if(!(n instanceof fn||n instanceof ss))throw new j(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ft.fromString(e,...t));return Dp(r),new fn(n.firestore,n instanceof ss?n.converter:null,new oe(r))}}/**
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
 */const Tm="AsyncQueue";class Im{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new cf(this,"async_queue_retry"),this.oc=()=>{const r=Th();r&&Z(Tm,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=Th();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Th();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new si;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!ua(e))throw e;Z(Tm,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Di("INTERNAL UNHANDLED ERROR: ",Am(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=pf.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&ce(47125,{hc:Am(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Am(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Fl extends vf{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Im,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Im(e),this._firestoreClient=void 0,await e}}}function IR(n,e,t){t||(t=Hc);const r=xd(n,"firestore");if(r.isInitialized(t)){const i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(Qs(s,e))return i;throw new j(x.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new j(x.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<vy)throw new j(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&sa(e.host)&&D_(e.host),r.initialize({options:e,instanceIdentifier:t})}function Ou(n){if(n._terminated)throw new j(x.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||AR(n),n._firestoreClient}function AR(n){var e,t,r;const i=n._freezeSettings(),s=(function(l,c,h,p){return new o1(l,c,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,$y(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new _R(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(l){const c=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(c),_online:c}})(n._componentsProvider))}/**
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
 */class bR{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class SR{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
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
 */class _r{constructor(e){this._byteString=e}static fromBase64String(e){try{return new _r(Ln.fromBase64String(e))}catch(t){throw new j(x.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new _r(Ln.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:_r._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Dl(e,_r._jsonSchema))return _r.fromBase64String(e.bytes)}}_r._jsonSchemaVersion="firestore/bytes/1.0",_r._jsonSchema={type:dn("string",_r._jsonSchemaVersion),bytes:dn("string")};/**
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
 */class Vu{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new j(x.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new jn(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Mu{constructor(e){this._methodName=e}}/**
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
 */class ai{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new j(x.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new j(x.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Oe(this._lat,e._lat)||Oe(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:ai._jsonSchemaVersion}}static fromJSON(e){if(Dl(e,ai._jsonSchema))return new ai(e.latitude,e.longitude)}}ai._jsonSchemaVersion="firestore/geoPoint/1.0",ai._jsonSchema={type:dn("string",ai._jsonSchemaVersion),latitude:dn("number"),longitude:dn("number")};/**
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
 */class li{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:li._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Dl(e,li._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new li(e.vectorValues);throw new j(x.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}li._jsonSchemaVersion="firestore/vectorValue/1.0",li._jsonSchema={type:dn("string",li._jsonSchemaVersion),vectorValues:dn("object")};/**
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
 */const RR=/^__.*__$/;class CR{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new io(e,this.data,this.fieldMask,t,this.fieldTransforms):new Vl(e,this.data,t,this.fieldTransforms)}}class qy{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new io(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function zy(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ce(40011,{Ec:n})}}class yf{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new yf(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return tu(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(zy(this.Ec)&&RR.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class PR{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Nu(e)}Dc(e,t,r,i=!1){return new yf({Ec:e,methodName:t,bc:r,path:jn.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function wf(n){const e=n._freezeSettings(),t=Nu(n._databaseId);return new PR(n._databaseId,!!e.ignoreUndefinedProperties,t)}function kR(n,e,t,r,i,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);Tf("Data must be an object, but it was:",a,r);const l=jy(r,a);let c,h;if(s.merge)c=new Cr(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){const p=[];for(const m of s.mergeFields){const g=hd(e,m,t);if(!a.contains(g))throw new j(x.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Hy(p,g)||p.push(g)}c=new Cr(p),h=a.fieldTransforms.filter((m=>c.covers(m.field)))}else c=null,h=a.fieldTransforms;return new CR(new lr(l),c,h)}class xu extends Mu{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof xu}}class Ef extends Mu{_toFieldTransform(e){return new O1(e.path,new pl)}isEqual(e){return e instanceof Ef}}function NR(n,e,t,r){const i=n.Dc(1,e,t);Tf("Data must be an object, but it was:",i,r);const s=[],a=lr.empty();to(r,((c,h)=>{const p=If(e,c,t);h=Yt(h);const m=i.gc(p);if(h instanceof xu)s.push(p);else{const g=Ul(h,m);g!=null&&(s.push(p),a.set(p,g))}}));const l=new Cr(s);return new qy(a,l,i.fieldTransforms)}function DR(n,e,t,r,i,s){const a=n.Dc(1,e,t),l=[hd(e,r,t)],c=[i];if(s.length%2!=0)throw new j(x.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<s.length;g+=2)l.push(hd(e,s[g])),c.push(s[g+1]);const h=[],p=lr.empty();for(let g=l.length-1;g>=0;--g)if(!Hy(h,l[g])){const T=l[g];let E=c[g];E=Yt(E);const N=a.gc(T);if(E instanceof xu)h.push(T);else{const R=Ul(E,N);R!=null&&(h.push(T),p.set(T,R))}}const m=new Cr(h);return new qy(p,m,a.fieldTransforms)}function By(n,e,t,r=!1){return Ul(t,n.Dc(r?4:3,e))}function Ul(n,e){if(Wy(n=Yt(n)))return Tf("Unsupported field value:",e,n),jy(n,e);if(n instanceof Mu)return(function(r,i){if(!zy(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const l of r){let c=Ul(l,i.yc(a));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Yt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return P1(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=Nt.fromDate(r);return{timestampValue:Jc(i.serializer,s)}}if(r instanceof Nt){const s=new Nt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Jc(i.serializer,s)}}if(r instanceof ai)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof _r)return{bytesValue:cy(i.serializer,r._byteString)};if(r instanceof fn){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:rf(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof li)return(function(a,l){return{mapValue:{fields:{[$v]:{stringValue:qv},[Gc]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw l.wc("VectorValues must only contain numeric values.");return ef(l.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Eu(r)}`)})(n,e)}function jy(n,e){const t={};return Vv(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):to(n,((r,i)=>{const s=Ul(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Wy(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Nt||n instanceof ai||n instanceof _r||n instanceof fn||n instanceof Mu||n instanceof li)}function Tf(n,e,t){if(!Wy(t)||!Dv(t)){const r=Eu(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function hd(n,e,t){if((e=Yt(e))instanceof Vu)return e._internalPath;if(typeof e=="string")return If(n,e);throw tu("Field path arguments must be of type string or ",n,!1,void 0,t)}const OR=new RegExp("[~\\*/\\[\\]]");function If(n,e,t){if(e.search(OR)>=0)throw tu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Vu(...e.split("."))._internalPath}catch{throw tu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function tu(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(s||a)&&(c+=" (found",s&&(c+=` in field ${r}`),a&&(c+=` in document ${i}`),c+=")"),new j(x.INVALID_ARGUMENT,l+n+c)}function Hy(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class _l{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new fn(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new VR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Lu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class VR extends _l{data(){return super.data()}}function Lu(n,e){return typeof e=="string"?If(n,e):e instanceof Vu?e._internalPath:e._delegate._internalPath}/**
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
 */function MR(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new j(x.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Af{}class Fu extends Af{}function Zo(n,e,...t){let r=[];e instanceof Af&&r.push(e),r=r.concat(t),(function(s){const a=s.filter((c=>c instanceof bf)).length,l=s.filter((c=>c instanceof Uu)).length;if(a>1||a>0&&l>0)throw new j(x.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const i of r)n=i._apply(n);return n}class Uu extends Fu{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Uu(e,t,r)}_apply(e){const t=this._parse(e);return Ky(e._query,t),new xi(e.firestore,e.converter,rd(e._query,t))}_parse(e){const t=wf(e.firestore);return(function(s,a,l,c,h,p,m){let g;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new j(x.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Sm(m,p);const E=[];for(const N of m)E.push(bm(c,s,N));g={arrayValue:{values:E}}}else g=bm(c,s,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Sm(m,p),g=By(l,a,m,p==="in"||p==="not-in");return hn.create(h,p,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function br(n,e,t){const r=e,i=Lu("where",n);return Uu._create(i,r,t)}class bf extends Af{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new bf(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:$r.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i;const l=s.getFlattenedFilters();for(const c of l)Ky(a,c),a=rd(a,c)})(e._query,t),new xi(e.firestore,e.converter,rd(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Sf extends Fu{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Sf(e,t)}_apply(e){const t=(function(i,s,a){if(i.startAt!==null)throw new j(x.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new j(x.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new fl(s,a)})(e._query,this._field,this._direction);return new xi(e.firestore,e.converter,(function(i,s){const a=i.explicitOrderBy.concat([s]);return new no(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function $u(n,e="asc"){const t=e,r=Lu("orderBy",n);return Sf._create(r,t)}class Rf extends Fu{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new Rf(e,t,r)}_apply(e){return new xi(e.firestore,e.converter,Qc(e._query,this._limit,this._limitType))}}function vl(n){return G0("limit",n),Rf._create("limit",n,"F")}class Cf extends Fu{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new Cf(e,t,r)}_apply(e){const t=xR(e,this.type,this._docOrFields,this._inclusive);return new xi(e.firestore,e.converter,(function(i,s){return new no(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),i.limit,i.limitType,s,i.endAt)})(e._query,t))}}function Gy(...n){return Cf._create("startAfter",n,!1)}function xR(n,e,t,r){if(t[0]=Yt(t[0]),t[0]instanceof _l)return(function(s,a,l,c,h){if(!c)throw new j(x.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${l}().`);const p=[];for(const m of No(s))if(m.field.isKeyField())p.push(Kc(a,c.key));else{const g=c.data.field(m.field);if(Au(g))throw new j(x.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+m.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(g===null){const T=m.field.canonicalString();throw new j(x.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${T}' (used as the orderBy) does not exist.`)}p.push(g)}return new Qo(p,h)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{const i=wf(n.firestore);return(function(a,l,c,h,p,m){const g=a.explicitOrderBy;if(p.length>g.length)throw new j(x.INVALID_ARGUMENT,`Too many arguments provided to ${h}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const T=[];for(let E=0;E<p.length;E++){const N=p[E];if(g[E].field.isKeyField()){if(typeof N!="string")throw new j(x.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${h}(), but got a ${typeof N}`);if(!Zd(a)&&N.indexOf("/")!==-1)throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${h}() must be a plain document ID, but '${N}' contains a slash.`);const R=a.path.child(ft.fromString(N));if(!oe.isDocumentKey(R))throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${h}() must result in a valid document path, but '${R}' is not because it contains an odd number of segments.`);const L=new oe(R);T.push(Kc(l,L))}else{const R=By(c,h,N);T.push(R)}}return new Qo(T,m)})(n._query,n.firestore._databaseId,i,e,t,r)}}function bm(n,e,t){if(typeof(t=Yt(t))=="string"){if(t==="")throw new j(x.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Zd(e)&&t.indexOf("/")!==-1)throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(ft.fromString(t));if(!oe.isDocumentKey(r))throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Kc(n,new oe(r))}if(t instanceof fn)return Kc(n,t._key);throw new j(x.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Eu(t)}.`)}function Sm(n,e){if(!Array.isArray(n)||n.length===0)throw new j(x.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Ky(n,e){const t=(function(i,s){for(const a of i)for(const l of a.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new j(x.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new j(x.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Qy{convertValue(e,t="none"){switch(ps(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Kt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(fs(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ce(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return to(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Gc].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>Kt(a.doubleValue)));return new li(s)}convertGeoPoint(e){return new ai(Kt(e.latitude),Kt(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=bu(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ul(e));default:return null}}convertTimestamp(e){const t=ds(e);return new Nt(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=ft.fromString(e);yt(gy(r),9688,{name:e});const i=new hl(r.get(1),r.get(3)),s=new oe(r.popFirst(5));return i.isEqual(t)||Di(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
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
 */function LR(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class FR extends Qy{constructor(e){super(),this.firestore=e}convertBytes(e){return new _r(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new fn(this.firestore,null,t)}}function UR(){return new bR("count")}class Ao{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class os extends _l{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new kc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Lu("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new j(x.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=os._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}os._jsonSchemaVersion="firestore/documentSnapshot/1.0",os._jsonSchema={type:dn("string",os._jsonSchemaVersion),bundleSource:dn("string","DocumentSnapshot"),bundleName:dn("string"),bundle:dn("string")};class kc extends os{data(e={}){return super.data(e)}}class Oo{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Ao(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new kc(this._firestore,this._userDataWriter,r.key,r,new Ao(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new j(x.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{const c=new kc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Ao(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{const c=new kc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Ao(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let h=-1,p=-1;return l.type!==0&&(h=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),p=a.indexOf(l.doc.key)),{type:$R(l.type),doc:c,oldIndex:h,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new j(x.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Oo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Kd.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function $R(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ce(61501,{type:n})}}/**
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
 */function ci(n){n=Ho(n,fn);const e=Ho(n.firestore,Fl);return yR(Ou(e),n._key).then((t=>qR(e,n,t)))}Oo._jsonSchemaVersion="firestore/querySnapshot/1.0",Oo._jsonSchema={type:dn("string",Oo._jsonSchemaVersion),bundleSource:dn("string","QuerySnapshot"),bundleName:dn("string"),bundle:dn("string")};class qu extends Qy{constructor(e){super(),this.firestore=e}convertBytes(e){return new _r(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new fn(this.firestore,null,t)}}function yl(n){n=Ho(n,xi);const e=Ho(n.firestore,Fl),t=Ou(e),r=new qu(e);return MR(n._query),wR(t,n._query).then((i=>new Oo(e,r,n,i)))}function qR(n,e,t){const r=t.docs.get(e._key),i=new qu(n);return new os(n,i,e._key,r,new Ao(t.hasPendingWrites,t.fromCache),e.converter)}function zR(n){return BR(n,{count:UR()})}function BR(n,e){const t=Ho(n.firestore,Fl),r=Ou(t),i=i1(e,((s,a)=>new F1(a,s.aggregateType,s._internalFieldPath)));return ER(r,n._query,i).then((s=>(function(l,c,h){const p=new qu(l);return new SR(c,p,h)})(t,n,s)))}/**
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
 */const jR={maxAttempts:5};function Wa(n,e){if((n=Yt(n)).firestore!==e)throw new j(x.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */class WR{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=wf(e)}get(e){const t=Wa(e,this._firestore),r=new FR(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ce(24041);const s=i[0];if(s.isFoundDocument())return new _l(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new _l(this._firestore,r,t._key,null,t.converter);throw ce(18433,{doc:s})}))}set(e,t,r){const i=Wa(e,this._firestore),s=LR(i.converter,t,r),a=kR(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){const s=Wa(e,this._firestore);let a;return a=typeof(t=Yt(t))=="string"||t instanceof Vu?DR(this._dataReader,"Transaction.update",s._key,t,r,i):NR(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=Wa(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */class HR extends WR{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Wa(e,this._firestore),r=new qu(this._firestore);return super.get(e).then((i=>new os(this._firestore,r,t._key,i._document,new Ao(!1,!1),t.converter)))}}function zu(n,e,t){n=Ho(n,Fl);const r=Object.assign(Object.assign({},jR),t);return(function(s){if(s.maxAttempts<1)throw new j(x.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,l){const c=new si;return s.asyncQueue.enqueueAndForget((async()=>{const h=await Fy(s);new gR(s.asyncQueue,h,l,a,c).zu()})),c.promise})(Ou(n),(i=>e(new HR(n,i))),r)}function bi(){return new Ef("serverTimestamp")}(function(e,t=!0){(function(i){ca=i})(aa),us(new Pi("firestore",((r,{instanceIdentifier:i,options:s})=>{const a=r.getProvider("app").getImmediate(),l=new Fl(new U0(r.getProvider("auth-internal")),new z0(a,r.getProvider("app-check-internal")),(function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new j(x.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new hl(h.options.projectId,p)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),Si(Rp,Cp,e),Si(Rp,Cp,"esm2017")})();/**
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
 */const GR=new Map,KR={activated:!1,tokenObservers:[]};function qr(n){return GR.get(n)||Object.assign({},KR)}const Rm={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3};/**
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
 */class QR{constructor(e,t,r,i,s){if(this.operation=e,this.retryPolicy=t,this.getWaitDuration=r,this.lowerBound=i,this.upperBound=s,this.pending=null,this.nextErrorWaitInterval=i,i>s)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(e){this.stop();try{this.pending=new zh,this.pending.promise.catch(t=>{}),await YR(this.getNextRun(e)),this.pending.resolve(),await this.pending.promise,this.pending=new zh,this.pending.promise.catch(t=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(t){this.retryPolicy(t)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const t=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),t}}}function YR(n){return new Promise(e=>{setTimeout(e,n)})}/**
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
 */const JR={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},nu=new oa("appCheck","AppCheck",JR);function Yy(n){if(!qr(n).activated)throw nu.create("use-before-activation",{appName:n.name})}/**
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
 */const XR="firebase-app-check-database",ZR=1,dd="firebase-app-check-store";let pc=null;function eC(){return pc||(pc=new Promise((n,e)=>{try{const t=indexedDB.open(XR,ZR);t.onsuccess=r=>{n(r.target.result)},t.onerror=r=>{var i;e(nu.create("storage-open",{originalErrorMessage:(i=r.target.error)===null||i===void 0?void 0:i.message}))},t.onupgradeneeded=r=>{const i=r.target.result;switch(r.oldVersion){case 0:i.createObjectStore(dd,{keyPath:"compositeKey"})}}}catch(t){e(nu.create("storage-open",{originalErrorMessage:t==null?void 0:t.message}))}}),pc)}function tC(n,e){return nC(rC(n),e)}async function nC(n,e){const r=(await eC()).transaction(dd,"readwrite"),s=r.objectStore(dd).put({compositeKey:n,value:e});return new Promise((a,l)=>{s.onsuccess=c=>{a()},r.onerror=c=>{var h;l(nu.create("storage-set",{originalErrorMessage:(h=c.target.error)===null||h===void 0?void 0:h.message}))}})}function rC(n){return`${n.options.appId}-${n.name}`}/**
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
 */const fd=new _u("@firebase/app-check");function Cm(n,e){return O_()?tC(n,e).catch(t=>{fd.warn(`Failed to write token to IndexedDB. Error: ${t}`)}):Promise.resolve()}/**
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
 */const iC={error:"UNKNOWN_ERROR"};function sC(n){return Vd.encodeString(JSON.stringify(n),!1)}async function pd(n,e=!1,t=!1){const r=n.app;Yy(r);const i=qr(r);let s=i.token,a;if(s&&!Ha(s)&&(i.token=void 0,s=void 0),!s){const h=await i.cachedTokenPromise;h&&(Ha(h)?s=h:await Cm(r,void 0))}if(!e&&s&&Ha(s))return{token:s.token};let l=!1;try{i.exchangeTokenPromise||(i.exchangeTokenPromise=i.provider.getToken().finally(()=>{i.exchangeTokenPromise=void 0}),l=!0),s=await qr(r).exchangeTokenPromise}catch(h){h.code==="appCheck/throttled"||h.code==="appCheck/initial-throttle"?fd.warn(h.message):t&&fd.error(h),a=h}let c;return s?a?Ha(s)?c={token:s.token,internalError:a}:c=km(a):(c={token:s.token},i.token=s,await Cm(r,s)):c=km(a),l&&cC(r,c),c}async function oC(n){const e=n.app;Yy(e);const{provider:t}=qr(e);{const{token:r}=await t.getToken();return{token:r}}}function aC(n,e,t,r){const{app:i}=n,s=qr(i),a={next:t,error:r,type:e};if(s.tokenObservers=[...s.tokenObservers,a],s.token&&Ha(s.token)){const l=s.token;Promise.resolve().then(()=>{t({token:l.token}),Pm(n)}).catch(()=>{})}s.cachedTokenPromise.then(()=>Pm(n))}function Jy(n,e){const t=qr(n),r=t.tokenObservers.filter(i=>i.next!==e);r.length===0&&t.tokenRefresher&&t.tokenRefresher.isRunning()&&t.tokenRefresher.stop(),t.tokenObservers=r}function Pm(n){const{app:e}=n,t=qr(e);let r=t.tokenRefresher;r||(r=lC(n),t.tokenRefresher=r),!r.isRunning()&&t.isTokenAutoRefreshEnabled&&r.start()}function lC(n){const{app:e}=n;return new QR(async()=>{const t=qr(e);let r;if(t.token?r=await pd(n,!0):r=await pd(n),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{const t=qr(e);if(t.token){let r=t.token.issuedAtTimeMillis+(t.token.expireTimeMillis-t.token.issuedAtTimeMillis)*.5+3e5;const i=t.token.expireTimeMillis-300*1e3;return r=Math.min(r,i),Math.max(0,r-Date.now())}else return 0},Rm.RETRIAL_MIN_WAIT,Rm.RETRIAL_MAX_WAIT)}function cC(n,e){const t=qr(n).tokenObservers;for(const r of t)try{r.type==="EXTERNAL"&&e.error!=null?r.error(e.error):r.next(e)}catch{}}function Ha(n){return n.expireTimeMillis-Date.now()>0}function km(n){return{token:sC(iC),error:n}}/**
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
 */class uC{constructor(e,t){this.app=e,this.heartbeatServiceProvider=t}_delete(){const{tokenObservers:e}=qr(this.app);for(const t of e)Jy(this.app,t.next);return Promise.resolve()}}function hC(n,e){return new uC(n,e)}function dC(n){return{getToken:e=>pd(n,e),getLimitedUseToken:()=>oC(n),addTokenListener:e=>aC(n,"INTERNAL",e),removeTokenListener:e=>Jy(n.app,e)}}const fC="@firebase/app-check",pC="0.10.1",mC="app-check",Nm="app-check-internal";function gC(){us(new Pi(mC,n=>{const e=n.getProvider("app").getImmediate(),t=n.getProvider("heartbeat");return hC(e,t)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((n,e,t)=>{n.getProvider(Nm).initialize()})),us(new Pi(Nm,n=>{const e=n.getProvider("app-check").getImmediate();return dC(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),Si(fC,pC)}gC();const Xy={apiKey:void 0,authDomain:void 0,projectId:void 0,appId:void 0,messagingSenderId:void 0},Zy=Object.values(Xy).every(Boolean),ea=Zy?L_().length?x_():Ld(Xy):null,ru=ea?Tv(ea):null,Dm=ea?IR(ea,{ignoreUndefinedProperties:!0}):null,Om=ea?L_().find(n=>n.name==="employee-account-provisioning")??Ld(ea.options,"employee-account-provisioning"):null,Vm=Om?Tv(Om):null;function Qn(){if(!ru||!Dm)throw new Error("Configure as variáveis Firebase no arquivo .env antes de usar o sistema.");return{auth:ru,db:Dm}}function _C(){if(!Vm)throw new Error("Configure as variáveis Firebase no arquivo .env antes de cadastrar mantenedores.");return Vm}const iu="@staff.estoquearmazem.invalid";class vC extends Error{constructor(e){super(`A conta autenticou, mas falta autorizá-la como administradora. Crie admins/${e} com active: true.`),this.code="app/admin-profile-required",this.name="AdminProfileRequiredError"}}function ui(n){return n.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function $l(n){return(n==null?void 0:n.endsWith(iu))===!0}function nl(n){return`${ui(n)}${iu}`}async function md(n){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}function yC(n){const e=new Set,t=n.flatMap(r=>ui(r).split(/[^a-z0-9]+/)).filter(Boolean);for(const r of t)for(let i=2;i<=Math.min(r.length,20);i++)e.add(r.slice(0,i));return[...e].slice(0,300)}function gd(n){return Number.isFinite(n)&&n>=0&&n<=1e9&&Math.abs(n*1e3-Math.round(n*1e3))<1e-6}async function wC(n,e){const{auth:t}=Qn(),r=nl(n);try{return await uv(t,r,e)}catch(i){const s=i.code;throw s==="auth/invalid-credential"||s==="auth/user-not-found"||s==="auth/invalid-email"?new Error("Matrícula ou senha incorretos."):i}}async function EC(n,e){const{auth:t}=Qn();return(await uv(t,n,e)).user}async function TC(n){const{db:e}=Qn();if($l(n.email)){const r=await ci(Rt(e,"employeeAuth",n.uid));if(!r.exists()||r.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const i=await ci(Rt(e,"employees",r.get("employeeId")));if(!i.exists()||i.get("active")!==!0||i.get("authUid")!==n.uid||i.get("loginEmail")!==n.email||nl(String(i.get("matricula")))!==n.email)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");return{role:"employee",employee:{id:i.id,...i.data()}}}const t=await ci(Rt(e,"admins",n.uid));if(!t.exists()||t.get("active")!==!0)throw new vC(n.uid);return{role:"admin",employee:null}}async function Mm(n,e){const{db:t}=Qn(),r=eo(t,"items"),i=ui(n);if(i){const a=i.split(/\s+/)[0].slice(0,20);return a.length<2?{items:[],cursor:void 0}:{items:(await yl(Zo(r,br("active","==",!0),br("searchTokens","array-contains",a),vl(40)))).docs.map(c=>({id:c.id,...c.data()})),cursor:void 0}}const s=await yl(Zo(r,br("active","==",!0),$u("name"),...e?[Gy(e)]:[],vl(40)));return{items:s.docs.map(a=>({id:a.id,...a.data()})),cursor:s.docs.at(-1)}}async function xm(){const{db:n}=Qn();return(await yl(Zo(eo(n,"items"),$u("name"),vl(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function Lm(){const{db:n}=Qn();return(await yl(Zo(eo(n,"employees"),$u("name"),vl(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function Ah(n,e){const{db:t,auth:r}=Qn(),i=eo(t,"stockMovements"),s=r.currentUser,a=$l((s==null?void 0:s.email)??null),l=[];if(a&&s){const h=await ci(Rt(t,"employeeAuth",s.uid));if(!h.exists()||h.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");l.push(br("employeeId","==",h.get("employeeId")))}const c=await yl(Zo(i,...l,$u("createdAt","desc"),...e?[Gy(e)]:[],vl(100)));return{movements:c.docs.map(h=>({id:h.id,...h.data()})),cursor:c.docs.at(-1)}}async function IC(){const{db:n}=Qn(),e=eo(n,"items"),t=eo(n,"stockMovements"),r=new Date().getTimezoneOffset(),i=new Date(Date.now()-r*6e4),s=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())+r*6e4,a=[br("createdAt",">=",Nt.fromMillis(s))],l=async(N,R)=>(await zR(Zo(N,...R))).data().count,[c,h,p,m,g,T,E]=await Promise.all([l(e,[]),l(e,[br("active","==",!0)]),l(e,[br("active","==",!0),br("stockStatus","==","empty")]),l(e,[br("active","==",!0),br("stockStatus","==","low")]),l(t,a),l(t,[...a,br("movementType","==","entry")]),l(t,[...a,br("movementType","==","withdrawal")])]);return{data:{itemCount:c,activeItemCount:h,stockOutCount:p,lowStockCount:m,movementCount:g,todayEntries:T,todayWithdrawals:E}}}async function Fm(n){const{auth:e,db:t}=Qn(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para movimentar o estoque.");if(!gd(n.quantity)||n.quantity<=0)throw new Error("Quantidade inválida.");const i=$l(r.email),s=Rt(t,"employeeAuth",r.uid),a=i?await ci(s):void 0;if(i&&(!(a!=null&&a.exists())||a.get("active")!==!0))throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const l=i?String((a==null?void 0:a.get("employeeId"))??""):"",c=i?Rt(t,"employees",l):void 0,h=Rt(t,"items",n.itemId),p=`${r.uid}_${n.idempotencyKey}`,m=Rt(t,"stockMovements",p),g=typeof n.reason=="string"?n.reason.trim().slice(0,250):"";return{data:{quantityAfter:await zu(t,async E=>{const[N,R,L]=await Promise.all([E.get(h),E.get(m),c?E.get(c):Promise.resolve(void 0)]);if(R.exists())return Number(R.get("quantityAfter"));if(!N.exists()||N.get("active")!==!0)throw new Error("Item indisponível.");const $=L==null?void 0:L.data();if(i){if(!$||$.authUid!==r.uid||$.active!==!0)throw new Error("Funcionário inativo.");if(n.movementType==="entry"&&$.canAdd!==!0)throw new Error("Sem permissão para adicionar materiais.");if(n.movementType==="withdrawal"&&$.canWithdraw!==!0)throw new Error("Sem permissão para retirar materiais.")}const B=Number(N.get("quantity")),re=B+(n.movementType==="entry"?n.quantity:-n.quantity);if(re<0)throw new Error("Estoque insuficiente para essa retirada.");const ve={itemId:n.itemId,itemNameSnapshot:N.get("name"),itemCode:N.get("code"),employeeId:i?l:r.uid,employeeNameSnapshot:i?String(($==null?void 0:$.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String(($==null?void 0:$.matricula)??""):"ADMIN",movementType:n.movementType,quantity:n.quantity,quantityBefore:B,quantityAfter:re,reason:g,createdAt:bi(),idempotencyKey:n.idempotencyKey};return E.update(h,{quantity:re,stockStatus:re<=0?"empty":re<=Number(N.get("minimumStock"))?"low":"normal",updatedAt:bi(),lastMovementId:p}),E.set(m,ve),re})}}}async function AC(n){const{auth:e,db:t}=Qn(),r=e.currentUser;if(!r)throw new Error("Entre com uma conta autorizada para cadastrar itens.");const i=$l(r.email),s=typeof n.name=="string"?n.name.trim():"",a=typeof n.code=="string"?n.code.trim():"",l=Number(n.quantity),c=Number(n.minimumStock??0);if(!s||s.length>120||!a||a.length>64||!gd(l)||!gd(c))throw new Error("Confira nome, código e quantidades do item.");const h=i?await ci(Rt(t,"employeeAuth",r.uid)):void 0;if(i&&(!(h!=null&&h.exists())||h.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const p=i?String((h==null?void 0:h.get("employeeId"))??""):"",m=i?Rt(t,"employees",p):void 0,g=Array.isArray(n.customFields)?n.customFields:[];if(g.length>30||g.some(y=>!y||typeof y!="object"||typeof y.label!="string"||!y.label.trim()||typeof y.value!="string"||!y.value.trim()))throw new Error("Cada informação adicional precisa de nome e valor (limite de 30 campos).");const T=Array.isArray(n.imageUrls)?n.imageUrls.map(y=>{if(typeof y!="string"||!y.startsWith("data:image/")&&(!y.startsWith("https://")||y.length>4096))throw new Error("Uma das imagens do item está em formato inválido.");return y}):typeof n.imageUrl=="string"&&n.imageUrl.startsWith("data:image/")?[n.imageUrl]:[],E=Array.isArray(n.imageObjectKeys)?n.imageObjectKeys.map(y=>{if(typeof y!="string"||y!==""&&!/^items\/[A-Za-z0-9_-]{1,128}\/[0-9a-f-]{36}\.webp$/i.test(y))throw new Error("A referência de armazenamento de uma imagem está inválida.");return y}):T.map(()=>"");if(E.length!==T.length||T.length>6||T.reduce((y,A)=>y+(A.startsWith("data:image/")?A.length:0),0)>450*1024)throw new Error("Cada item pode ter até 6 imagens, respeitando o limite total de armazenamento.");const N=typeof n.itemId=="string"&&n.itemId?n.itemId:crypto.randomUUID(),R=Rt(t,"items",N),L=Rt(t,"stockMovements",`item_created_${N}`),$=ui(a),B=Rt(t,"itemCodes",await md($)),re=`initial_${N}`,ve=Rt(t,"stockMovements",re),K=await ci(R),b=K.exists()?Rt(t,"itemCodes",await md(ui(String(K.get("code"))))):void 0;K.exists()&&ui(String(K.get("code")));const w={name:s,code:a,description:String(n.description??"").slice(0,2e3),category:String(n.category??"").slice(0,80),itemType:["piece","component","tool","machine"].includes(String(n.itemType))?n.itemType:"piece",trackingMode:n.trackingMode==="asset"?"asset":"quantity",unit:String(n.unit??"UN").slice(0,20),quantity:l,minimumStock:c,stockStatus:l<=0?"empty":l<=c?"low":"normal",rackNumber:String(n.rackNumber??"").slice(0,20),shelfNumber:String(n.shelfNumber??"").slice(0,20),locationNote:String(n.locationNote??"").slice(0,100),imageUrl:"",imageUrls:T,imageObjectKeys:E,imageObjectKey:"",customFields:g.map(y=>({id:typeof y.id=="string"?y.id:crypto.randomUUID(),label:y.label.trim(),value:y.value.trim()})),active:n.active!==!1,searchTokens:yC([s,a,String(n.description??""),String(n.category??""),String(n.rackNumber??""),String(n.shelfNumber??""),String(n.locationNote??""),...g.flatMap(y=>[y.label,y.value])]),codeKey:B.id,updatedAt:bi()};return await zu(t,async y=>{const[A,C,D]=await Promise.all([y.get(R),y.get(B),m?y.get(m):Promise.resolve(void 0)]),S=b&&b.path!==B.path?await y.get(b):void 0,Me=D==null?void 0:D.data();if(i&&(!Me||Me.authUid!==r.uid||Me.active!==!0))throw new Error("Funcionário inativo.");if(C.exists()&&C.get("itemId")!==N)throw new Error("Já existe um item com esse código.");if(n.isUpdate===!0&&!A.exists())throw new Error("Item não encontrado.");if(n.isUpdate!==!0&&A.exists())throw new Error("Já existe um item com esse identificador.");if(A.exists()&&Number(A.get("quantity"))!==l)throw new Error("Altere o saldo por uma movimentação de estoque.");const Cn=i&&!A.exists()&&l>0;A.exists()||y.set(L,{itemId:N,itemNameSnapshot:s,itemCode:a,employeeId:i?p:r.uid,employeeNameSnapshot:i?String((Me==null?void 0:Me.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((Me==null?void 0:Me.matricula)??""):"ADMIN",movementType:"item_created",quantity:l,quantityBefore:l,quantityAfter:l,unitSnapshot:String(n.unit??"UN").slice(0,20),reason:"Item cadastrado",createdAt:bi(),idempotencyKey:L.id}),y.set(R,{...w,...A.exists()?{}:{createdAt:bi()},...i&&!A.exists()?{createdByUid:r.uid}:{},...Cn?{lastMovementId:re}:{}},{merge:!0}),y.set(B,{itemId:N}),!A.exists()&&l>0&&y.set(ve,{itemId:N,itemNameSnapshot:s,itemCode:a,employeeId:i?p:r.uid,employeeNameSnapshot:i?String((Me==null?void 0:Me.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((Me==null?void 0:Me.matricula)??""):"ADMIN",movementType:"entry",quantity:l,quantityBefore:0,quantityAfter:l,reason:"Saldo inicial do cadastro",createdAt:bi(),idempotencyKey:re}),S!=null&&S.exists()&&b&&S.get("itemId")===N&&y.delete(b)}),{data:{itemId:N}}}async function bC(n){const{db:e}=Qn(),t=typeof n.name=="string"?n.name.trim():"",r=typeof n.matricula=="string"?n.matricula.trim():"",i=n.active!==!1;if(!t||t.length>120||!/^[a-zA-Z0-9._-]{2,32}$/.test(r))throw new Error("Confira nome e matrícula.");const s=typeof n.employeeId=="string"&&n.employeeId?n.employeeId:Rt(eo(e,"employees")).id,a=Rt(e,"employees",s),l=Rt(e,"employeeLookup",ui(r)),h=(await ci(a)).data(),p=h!=null&&h.matricula?Rt(e,"employeeLookup",ui(String(h.matricula))):void 0;let m=typeof(h==null?void 0:h.authUid)=="string"?h.authUid:"",g=typeof(h==null?void 0:h.loginEmail)=="string"?h.loginEmail:"",T=null;const E=_C();if(m&&g.endsWith(iu)&&g!==nl(r))throw new Error("A matrícula não pode ser alterada depois de criar o acesso. Desative este cadastro e crie outro para trocar a matrícula.");if(!m||!g.endsWith(iu)){const N=typeof n.password=="string"?n.password:"";if(N.length<6)throw new Error("Defina uma senha inicial com pelo menos 6 caracteres para o mantenedor.");const R=await ci(l);if(R.exists()&&R.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");const L=await yb(E,nl(r),N);T=L.user,m=L.user.uid,g=L.user.email??nl(r)}try{await zu(e,async N=>{const[R,L,$]=await Promise.all([N.get(a),N.get(l),p&&p.path!==l.path?N.get(p):Promise.resolve(void 0)]);if(L.exists()&&L.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");if(typeof n.employeeId=="string"&&!R.exists())throw new Error("Funcionário não encontrado.");const B={name:t,matricula:r,matriculaNormalized:ui(r),active:i,canAdd:n.canAdd===!0,canWithdraw:n.canWithdraw===!0,authUid:m,loginEmail:g,createdAt:R.exists()?R.get("createdAt"):bi(),updatedAt:bi()};N.set(a,B),N.set(Rt(e,"employeeAuth",m),{employeeId:s,active:i}),h!=null&&h.authUid&&h.authUid!==m&&N.set(Rt(e,"employeeAuth",String(h.authUid)),{employeeId:s,active:!1}),N.set(l,{employeeId:s,loginEmail:g}),$!=null&&$.exists()&&p&&p.path!==l.path&&N.delete(p)})}catch(N){if(T)try{await Ib(T)}catch(R){throw new AggregateError([N,R],"Não foi possível salvar o mantenedor nem remover a conta Auth criada.")}throw N}finally{E.currentUser&&await hv(E)}return{data:{employeeId:s}}}async function ew(n,e){const t=await createImageBitmap(n);try{let r=Math.min(1,1e3/Math.max(t.width,t.height)),i=null;for(let m=0;m<12;m++){const g=document.createElement("canvas");g.width=Math.max(1,Math.round(t.width*r)),g.height=Math.max(1,Math.round(t.height*r));const T=g.getContext("2d");if(!T)throw new Error("Não foi possível preparar a imagem.");T.drawImage(t,0,0,g.width,g.height);const E=m<4?.72-m*.1:.4;if(i=await new Promise((N,R)=>g.toBlob(L=>L?N(L):R(new Error("Falha ao comprimir a imagem.")),"image/webp",E)),i.size<=55*1024)break;m>=3&&(r*=.8)}if(!i||i.size>55*1024)throw new Error("Não foi possível reduzir a imagem para o tamanho permitido.");const s=await new Promise((m,g)=>{const T=new FileReader;T.onload=()=>typeof T.result=="string"?m(T.result):g(new Error("Falha ao ler a imagem.")),T.onerror=()=>g(new Error("Falha ao ler a imagem.")),T.readAsDataURL(i)}),{auth:a}=Qn(),l=a.currentUser;if(!l)throw new Error("Entre no sistema novamente para enviar imagens.");const c=await l.getIdToken(),h=await fetch("/api/images/upload",{method:"POST",headers:{Authorization:`Bearer ${c}`,"Content-Type":"application/json"},body:JSON.stringify({itemId:e,image:s})}),p=await h.json();if(!h.ok)throw new Error(p.error??"Não foi possível enviar a imagem para o R2.");if(typeof p.imageUrl!="string"||typeof p.imageObjectKey!="string")throw new Error("O servidor não retornou uma referência válida para a imagem.");return{imageUrl:p.imageUrl,imageObjectKey:p.imageObjectKey}}finally{t.close()}}async function SC(n,e){const t=await fetch(n);if(!t.ok)throw new Error("Não foi possível ler uma imagem antiga do item.");const r=await t.blob();if(!r.type.startsWith("image/"))throw new Error("Uma imagem antiga está em formato inválido.");return ew(r,e)}async function _d(n){if(!n.length)return;const{auth:e}=Qn(),t=e.currentUser;if(!t)throw new Error("Entre no sistema novamente para remover imagens.");const r=await t.getIdToken(),i=await fetch("/api/images/delete",{method:"POST",headers:{Authorization:`Bearer ${r}`,"Content-Type":"application/json"},body:JSON.stringify({objectKeys:n})}),s=await i.json();if(!i.ok)throw new Error(s.error??"Não foi possível remover imagens do R2.")}async function RC(n){const{auth:e,db:t}=Qn(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para excluir itens.");const i=Rt(t,"items",n),s=Rt(t,"stockMovements",`item_deleted_${n}`),a=$l(r.email),l=a?await ci(Rt(t,"employeeAuth",r.uid)):void 0;if(a&&(!(l!=null&&l.exists())||l.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const c=a?String((l==null?void 0:l.get("employeeId"))??""):"",h=a?Rt(t,"employees",c):void 0;let p=[];await zu(t,async m=>{const[g,T]=await Promise.all([m.get(i),h?m.get(h):Promise.resolve(void 0)]);if(!g.exists())throw new Error("Item não encontrado.");const E=g.get("imageObjectKeys");p=Array.isArray(E)?E.filter($=>typeof $=="string"&&$.length>0):[];const N=T==null?void 0:T.data();if(a&&(!N||N.authUid!==r.uid||N.active!==!0))throw new Error("Funcionário inativo.");const R=Rt(t,"itemCodes",await md(ui(String(g.get("code"))))),L=await m.get(R);m.set(s,{itemId:n,itemNameSnapshot:String(g.get("name")),itemCode:String(g.get("code")),employeeId:a?c:r.uid,employeeNameSnapshot:a?String((N==null?void 0:N.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:a?String((N==null?void 0:N.matricula)??""):"ADMIN",movementType:"item_deleted",quantity:Number(g.get("quantity")),quantityBefore:Number(g.get("quantity")),quantityAfter:Number(g.get("quantity")),unitSnapshot:String(g.get("unit")??"UN"),reason:"Item excluído",createdAt:bi(),idempotencyKey:s.id}),L.exists()&&L.get("itemId")===n&&m.delete(R),m.delete(i)});try{await _d(p)}catch(m){throw new Error(`A peça foi excluída, mas não foi possível remover todas as imagens do R2: ${m instanceof Error?m.message:"erro desconhecido"}`)}}async function CC(n){const{auth:e}=Qn();return vb(e,n)}async function Um(){const{auth:n}=Qn();return hv(n)}var PC=J('<meta name="apple-mobile-web-app-title" content="Estoque"/> <meta name="theme-color" content="#f3f5f2"/>',1),kC=J('<a target="_blank" rel="noreferrer">Abrir índices do Firestore</a>'),NC=J('<a target="_blank" rel="noreferrer">Abrir regras do Firestore</a>'),DC=J('<p>UID da conta: <code> </code>. No documento, adicione o campo booleano <code>active: true</code>.</p> <a target="_blank" rel="noreferrer">Autorizar esta conta ADM no Firestore</a>',1),OC=J('<div class="firebase-error-actions"><!> <!> <!></div>'),$m=J("<strong> </strong><small> </small>",1),VC=J('<article class="movement-row"><span><!></span><div class="movement-copy"><strong> </strong><span> </span><small> </small></div><div><!></div></article>'),MC=J('<div class="movement-list"></div>'),xC=J('<main class="entry-screen"><section class="entry-content" role="status" aria-live="polite"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1>VERIFICANDO<br/>ACESSO</h1> <p class="entry-hint">Aguarde enquanto verificamos sua sessão.</p></section></main>'),LC=J('<form class="access-form"><label for="email">E-MAIL</label> <div class="input-wrap"><!><input id="email" type="email" autocomplete="username" placeholder="nome@empresa.com" required=""/></div> <label for="password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="password" type="password" autocomplete="current-password" placeholder="Sua senha" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button> <button class="text-button reset-button" type="button">Recuperar senha</button></form>'),FC=J('<form class="access-form"><label for="matricula">MATRÍCULA</label> <div class="input-wrap"><!><input id="matricula" inputmode="text" autocomplete="off" placeholder="Digite sua matrícula" required=""/></div> <label for="employee-password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="employee-password" type="password" autocomplete="current-password" placeholder="Senha do mantenedor" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button></form>'),mc=J('<p class="form-message error-message" role="alert"> </p><!>',1),UC=J('<p class="form-message success-message" role="status"> </p>'),$C=J('<p class="form-message setup-message">Configure as variáveis Firebase do arquivo `.env` para conectar este sistema.</p>'),qC=J('<main class="entry-screen"><button class="admin-shortcut" aria-label="Acesso administrativo" title="Acesso administrativo"><!></button> <section class="entry-content" aria-labelledby="page-title"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1 id="page-title"> </h1> <p class="entry-hint"> </p> <!> <!> <!> <!> <p class="connection-note"><span></span> ACESSO RESTRITO A USUÁRIOS AUTORIZADOS</p></section> <footer>ESTOQUE · OPERAÇÃO E MANUTENÇÃO</footer></main>'),qm=J('<div class="inline-message error-message" role="alert"><!><span> </span><button aria-label="Fechar aviso"><!></button></div><!>',1),zm=J('<div class="inline-message success-message" role="status"><!> <button aria-label="Fechar aviso"><!></button></div>'),zC=J('<tr><td><button class="table-link"> </button></td><td> </td><td> </td><td><span> </span></td></tr>'),BC=J('<div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>DISPONÍVEL</th></tr></thead><tbody></tbody></table></div>'),jC=J('<p class="empty-state">Nenhum item precisa de reposição.</p>'),WC=J('<button class="quiet-button">Carregar movimentações <!></button>'),HC=J('<section class="overview-page"><div class="metric-grid"><article class="metric"><p>TOTAL DE ITENS</p><strong> </strong><span>no catálogo</span><!></article> <article class="metric"><p>ITENS ATIVOS</p><strong> </strong><span>disponíveis para consulta</span><!></article> <article class="metric alert-metric"><p>SEM ESTOQUE</p><strong> </strong><span>reposição imediata</span><!></article> <article class="metric warn-metric"><p>ESTOQUE BAIXO</p><strong> </strong><span>no limite mínimo</span><!></article> <article class="metric"><p>MOVIMENTAÇÕES HOJE</p><strong> </strong><span>registradas no servidor</span><!></article> <article class="metric"><p>ENTRADAS HOJE</p><strong> </strong><span>materiais adicionados</span><!></article> <article class="metric"><p>RETIRADAS HOJE</p><strong> </strong><span>materiais retirados</span><!></article></div> <section class="content-section restock-section"><div class="section-heading"><div><p class="eyebrow">ATENÇÃO</p><h2>Reposição necessária</h2></div><button class="quiet-button">Ver todos <!></button></div> <!></section> <section class="content-section today-section"><div class="section-heading"><div><p class="eyebrow">ATIVIDADE</p><h2>Movimentações recentes</h2></div><button class="quiet-button">Abrir histórico <!></button></div> <!></section></section>'),Bm=J('<img alt="" loading="lazy"/>'),GC=J('<span class="mini-placeholder"><!></span>'),KC=J('<tr><td><div class="item-cell"><!><div><strong> </strong><small> </small></div></div></td><td> </td><td> </td><td> </td><td><span> </span></td><td><div class="row-actions"><button class="icon-action" aria-label="Adicionar ao estoque" title="Adicionar ao estoque"><!></button><button class="icon-action" aria-label="Retirar do estoque" title="Retirar do estoque"><!></button><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></td></tr>'),QC=J('<tr><td colspan="6"><p class="empty-state">Nenhum item encontrado.</p></td></tr>'),YC=J('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">CATÁLOGO</p><h2>Materiais cadastrados</h2></div><button class="primary-action"><!> Novo item</button></div> <div class="toolbar"><div class="search-box"><!><input placeholder="Buscar por nome, código ou informação"/></div><label class="location-filter"><!><input placeholder="Estante ou prateleira"/></label></div> <div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>QUANTIDADE</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),JC=J('<tr><td><strong> </strong></td><td> </td><td> </td><td> </td><td><span> </span></td><td><button class="icon-action" aria-label="Editar funcionário" title="Editar funcionário"><!></button></td></tr>'),XC=J('<tr><td colspan="6"><p class="empty-state">Nenhum funcionário cadastrado.</p></td></tr>'),ZC=J('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">ACESSO INTERNO</p><h2>Cadastro de funcionários</h2></div><button class="primary-action"><!> Novo funcionário</button></div> <div class="table-scroll"><table><thead><tr><th>NOME</th><th>MATRÍCULA</th><th>ADICIONAR</th><th>RETIRAR</th><th>ACESSO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),eP=J('<p class="empty-state">Nenhuma movimentação corresponde ao filtro.</p>'),jm=J('<button class="load-more"> <!></button>'),tP=J('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">AUDITORIA</p><h2>Histórico imutável</h2></div></div> <div class="toolbar movement-filters"><div class="search-box"><!><input placeholder="Filtrar funcionário, matrícula, item ou código"/></div><select aria-label="Tipo de movimentação"><option>Todos os tipos</option><option>Entradas</option><option>Retiradas</option><option>Cadastros</option><option>Exclusões</option></select><label class="date-filter">DE<input type="date"/></label><label class="date-filter">ATÉ<input type="date"/></label><button class="quiet-button">Atualizar <!></button></div> <!> <!></section>'),nP=J('<main class="admin-layout"><aside class="admin-rail"><a class="rail-brand" href="#inicio" aria-label="Controle de estoque"><!></a> <nav aria-label="Administração"><button title="Visão geral" aria-label="Visão geral"><!></button> <button title="Itens" aria-label="Itens"><!></button> <button title="Funcionários" aria-label="Funcionários"><!></button> <button title="Movimentações" aria-label="Movimentações"><!></button></nav> <button class="rail-logout" aria-label="Sair" title="Sair"><!></button></aside> <section class="admin-main"><header class="topbar"><div><p class="eyebrow">ARMAZÉM / ADMINISTRAÇÃO</p><h1> </h1></div> <div class="user-chip"><!><span>Administrador</span><button aria-label="Sair"><!></button></div></header> <!> <!> <!></section></main>'),rP=J('<button type="button" class="zoom-image-trigger" aria-label="Ampliar imagem do item" title="Ampliar imagem"><img/><span><!> Ampliar</span></button>'),iP=J('<div class="large-placeholder"><!></div>'),sP=J('<button type="button"><img alt=""/></button>'),oP=J('<div class="image-gallery" aria-label="Imagens do item"></div>'),aP=J('<div class="fact-wide"><span>DESCRIÇÃO</span><strong> </strong></div>'),lP=J('<div class="fact-wide"><span>LOCALIZAÇÃO COMPLEMENTAR</span><strong> </strong></div>'),cP=J("<div><dt> </dt><dd> </dd></div>"),uP=J('<section class="custom-fields"><p class="eyebrow">INFORMAÇÕES ADICIONAIS</p><dl></dl></section>'),hP=J('<button type="button"><!> Retirar</button>'),dP=J('<button type="button"><!> Adicionar</button>'),fP=J('<p class="form-hint">Seu acesso não permite movimentações. Solicite a liberação ao administrador.</p>'),pP=J("<span>→</span> após operação <strong> </strong>",1),mP=J('<section class="detail-page"><button class="back-button"><!> VOLTAR À LISTA</button> <div class="detail-grid"><div><div class="detail-image"><!></div><!></div> <div class="detail-main"><div class="detail-title-row"><div><p class="eyebrow"> </p><h1> </h1></div><div class="detail-actions"><span> </span><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></div> <div class="detail-facts"><div class="quantity-fact"><span>DISPONÍVEL</span><strong> <small> </small></strong></div><div><span>ESTANTE</span><strong> </strong></div><div><span>PRATELEIRA</span><strong> </strong></div><div><span>TIPO</span><strong> </strong></div> <!> <!></div> <!> <form class="movement-panel"><div class="section-heading"><div><p class="eyebrow">MOVIMENTAÇÃO</p><h2>Registrar operação</h2></div></div> <div class="segmented"><!> <!></div> <!> <div class="movement-inputs"><label>QUANTIDADE<input type="number" min="0.001" step="0.001" required=""/></label><label>MOTIVO <span>(opcional)</span><input maxlength="250" placeholder="Ex.: manutenção preventiva"/></label></div> <p class="balance-preview">Saldo atual <strong> </strong><!></p> <button class="primary-action confirm-movement" type="submit"> <!></button></form></div></div></section>'),gP=J('<div class="card-placeholder"><!></div>'),_P=J(" <span> </span>",1),vP=J('<button type="button" class="icon-action inventory-add-action" title="Adicionar ao estoque"><!></button>'),yP=J('<div class="inventory-card-actions"><!> <button type="button" class="icon-action inventory-card-text-action" title="Editar item"><!><span>Editar</span></button> <button type="button" class="icon-action inventory-card-text-action inventory-delete-action" title="Excluir item"><!><span>Excluir</span></button></div>'),wP=J('<div><button type="button" class="inventory-card"><div class="card-image"><!></div> <div class="card-body"><div class="card-heading"><span class="eyebrow"> </span><span></span></div><h2> </h2><p class="card-location"> </p><div class="card-footer"><strong><!></strong></div></div></button> <!></div>'),EP=J('<div class="inventory-grid"></div>'),TP=J('<div class="empty-stock"><!><p>Nenhum material encontrado.</p><span>Confira o código ou tente outro termo.</span></div>'),IP=J('<section class="inventory-page"><div class="inventory-intro"><div><p class="eyebrow">CONSULTA RÁPIDA</p><h1>Encontre seu material.</h1></div><p> </p></div> <div class="search-box main-search"><!><input placeholder="Nome, código ou informação adicional" aria-label="Buscar materiais"/><kbd>↵</kbd></div> <div class="quick-filter-row"><label class="location-filter"><!><input placeholder="Filtrar por estante ou prateleira"/></label><span><span class="dot normal-dot"></span>Disponível <span class="dot low-dot"></span>Baixo <span class="dot empty-dot"></span>Zerado</span></div> <!> <!></section>'),AP=J('<main class="stock-app"><header class="stock-header"><div class="stock-brand"><div class="brand-mark"><!></div><div><p class="eyebrow">ARMAZÉM · ESTOQUE</p><strong> </strong></div></div> <div class="stock-header-actions"><button type="button" class="primary-action"><!> Cadastrar peça</button> <div class="employee-chip"><span> </span><button title="Sair ou trocar funcionário" aria-label="Sair ou trocar funcionário"><!></button></div></div></header> <!> <!> <!></main>'),bP=J('<p class="entry-hint">Aguarde enquanto confirmamos seu acesso.</p>'),SP=J('<p class="form-message error-message" role="alert"> </p> <!> <button class="primary-button">VOLTAR AO LOGIN <span aria-hidden="true">↗</span></button>',1),RP=J('<main class="entry-screen"><section class="entry-content"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1> </h1> <!></section></main>'),CP=J('<div class="image-zoom-backdrop" role="presentation"><dialog open="" class="image-zoom-dialog" aria-modal="true" aria-label="Visualizar imagem do item"><header class="image-zoom-toolbar"><strong> </strong> <div><button type="button" aria-label="Diminuir zoom">−</button><span> </span><button type="button" aria-label="Aumentar zoom">+</button><button type="button" aria-label="Fechar imagem ampliada"><!></button></div></header> <div class="image-zoom-viewport"><img/></div></dialog></div>'),PP=J("<option> </option>"),kP=J('<div class="image-preview-card"><img class="upload-preview"/><button type="button" class="remove-image"><!> Remover</button></div>'),NP=J('<div class="image-preview-card"><span class="selected-image-name"> </span><button type="button" class="remove-image"><!> Remover</button></div>'),DP=J('<div class="image-actions"><!><!></div>'),OP=J('<label class="check-label"><input type="checkbox"/> Item ativo</label>'),VP=J('<div class="custom-row"><label>Nome do campo<input maxlength="60" placeholder="Ex.: Fabricante"/></label><label>Informação<input maxlength="250" placeholder="Valor"/></label><button type="button" class="remove-field" aria-label="Remover campo" title="Remover campo"><!></button></div>'),MP=J('<p class="form-hint">Nenhuma informação adicional.</p>'),xP=J('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog" aria-labelledby="item-dialog-title"><header class="dialog-header"><div><p class="eyebrow">CATÁLOGO DE ESTOQUE</p><h2 id="item-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label>Nome do item<input maxlength="120" required=""/></label><label>Código único<input maxlength="64" required=""/></label><label>Categoria<input maxlength="80"/></label><label>Tipo<select><option>Peça</option><option>Componente</option><option>Ferramenta</option><option>Máquina</option></select></label><label>Unidade<select required=""><option>Unidade</option><option>Metros</option><!></select></label><label> <input type="number" min="0" step="0.001" required=""/></label><label>Estante<input maxlength="20"/></label><label>Prateleira<input maxlength="20"/></label><label>Localização complementar<input maxlength="100"/></label><label class="wide-field">Descrição<textarea maxlength="2000" rows="3"></textarea></label><label class="wide-field upload-control"><span> </span><span class="upload-box"><!> <input type="file" accept="image/*" multiple=""/></span><!></label><!></div> <section class="custom-editor"><div class="section-heading"><div><p class="eyebrow">FLEXÍVEL POR ITEM</p><h3>Informações adicionais</h3></div><button type="button" class="add-field-button"><!> Adicionar campo</button></div> <!> <!></section> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),LP=J('<label class="wide-field">Senha inicial do mantenedor<input type="password" minlength="6" autocomplete="new-password" required=""/><span class="form-hint">Necessária para criar o acesso deste mantenedor. Ele entrará com matrícula e senha.</span></label>'),FP=J('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="employee-dialog-title"><header class="dialog-header"><div><p class="eyebrow">ACESSO INTERNO</p><h2 id="employee-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label class="wide-field">Nome completo<input maxlength="120" required=""/></label><label class="wide-field">Matrícula<input maxlength="32" required=""/></label> <!> <label class="check-label"><input type="checkbox"/> Acesso ativo</label><label class="check-label"><input type="checkbox"/> Pode adicionar materiais</label><label class="check-label"><input type="checkbox"/> Pode retirar materiais</label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),UP=J('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="admin-movement-title"><header class="dialog-header"><div><p class="eyebrow">AJUSTE AUDITÁVEL</p><h2 id="admin-movement-title">Movimentar estoque</h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><p class="admin-movement-item"><strong> </strong><span> </span></p> <div class="segmented"><button type="button"><!> Retirar</button><button type="button"><!> Adicionar</button></div> <div class="form-grid admin-movement-fields"><label>Quantidade<input type="number" min="0.001" step="0.001" required=""/></label><label>Motivo<input maxlength="250" placeholder="Motivo do ajuste"/></label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),$P=J("<!> <!> <!> <!> <!>",1);function qP(n,e){Td(e,!0);const t=P=>{var U=Kg(),G=Jn(U);{var X=q=>{var Ee=OC(),Pe=I(Ee);{var Ie=$e=>{var ke=kC();de(()=>ln(ke,"href",d(L))),H($e,ke)};fe(Pe,$e=>{d(L)&&$e(Ie)})}var ue=v(Pe,2);{var be=$e=>{var ke=NC();de(()=>ln(ke,"href",d($))),H($e,ke)};fe(ue,$e=>{d($)&&$e(be)})}var Te=v(ue,2);{var rt=$e=>{var ke=DC(),pt=Jn(ke),wt=v(I(pt)),Et=Y(wt,!0),Ft=v(pt,2);de(()=>{W(Et,d(re)),ln(Ft,"href",d(B))}),H($e,ke)};fe(Te,$e=>{d(B)&&$e(rt)})}H(q,Ee)};fe(G,q=>{(d(L)||d($)||d(B))&&q(X)})}H(P,U)},r=(P,U=yd)=>{var G=MC();kr(G,21,U,X=>X.id,(X,q)=>{var Ee=VC(),Pe=I(Ee);let Ie;var ue=I(Pe);{var be=ie=>{Da(ie,{size:18})},Te=ie=>{oc(ie,{size:18})},rt=ie=>{Da(ie,{size:18})},$e=ie=>{Ds(ie,{size:18})};fe(ue,ie=>{d(q).movementType==="entry"?ie(be):d(q).movementType==="withdrawal"?ie(Te,1):d(q).movementType==="item_created"?ie(rt,2):ie($e,-1)})}var ke=v(Pe),pt=I(ke),wt=Y(pt,!0),Et=v(pt),Ft=Y(Et),Ct=v(Et),Tt=Y(Ct),en=v(ke);let tn;var Se=I(en);{var qe=ie=>{var Ce=$m(),Re=Jn(Ce),st=Y(Re),at=v(Re),he=Y(at);de(()=>{W(st,`${d(q).movementType==="entry"?"+":"−"}${d(q).quantity??""}`),W(he,`${d(q).quantityBefore??""} → ${d(q).quantityAfter??""}`)}),H(ie,Ce)},Ae=ie=>{var Ce=$m(),Re=Jn(Ce),st=Y(Re,!0),at=v(Re),he=Y(at);de(()=>{W(st,d(q).movementType==="item_created"?"CADASTRADO":"EXCLUÍDO"),W(he,`Saldo: ${d(q).quantity??""} ${d(q).unitSnapshot??""??""}`)}),H(ie,Ce)};fe(Se,ie=>{d(q).movementType==="entry"||d(q).movementType==="withdrawal"?ie(qe):ie(Ae,-1)})}de((ie,Ce)=>{Ie=En(Pe,1,"movement-icon",null,Ie,{"movement-in":d(q).movementType==="entry"||d(q).movementType==="item_created"}),W(wt,d(q).itemNameSnapshot),W(Ft,`${d(q).employeeNameSnapshot??""} · ${d(q).matriculaSnapshot??""} · ${d(q).itemCode??""}`),W(Tt,`${ie??""} · ${Ce??""}`),tn=En(en,1,"movement-quantity",null,tn,{"entry-quantity":d(q).movementType==="entry"||d(q).movementType==="item_created"})},[()=>d(q).reason||Yl(d(q).movementType),()=>{var ie;return va((ie=d(q).createdAt)==null?void 0:ie.seconds)}]),H(X,Ee)}),H(P,G)},i=()=>({name:"",code:"",description:"",category:"",itemType:"piece",trackingMode:"quantity",unit:"UN",quantity:0,minimumStock:0,rackNumber:"",shelfNumber:"",locationNote:"",imageUrl:"",imageUrls:[],imageObjectKeys:[],imageObjectKey:"",customFields:[],active:!0});let s=te(null),a=te(null),l=te(null),c=te("overview"),h=te(!1),p=te(""),m=te(""),g=te(""),T=te(""),E=te(!1),N=te(!0),R=te(""),L=te(""),$=te(""),B=te(""),re=te(""),ve=te(""),K=te(""),b=te(""),w=te(mr([])),y=te(void 0),A=te(!1),C=te(!1),D=te(mr([])),S=te(mr([])),Me=te(mr([])),Cn=te(void 0),pi=te(!1),tr=te(!1),Pn=te(mr({itemCount:0,activeItemCount:0,stockOutCount:0,lowStockCount:0,movementCount:0,todayEntries:0,todayWithdrawals:0})),Q=te(null),Xt=te("withdrawal"),nr=te(1),yr=te(""),Zt=te(""),vs=te(""),cr=te(!1),ys=te(!1),rr=te(1),mi=te(!1),Li=te(!1),Yn=te(null),ur=te("entry"),zr=te(1),Fi=te(""),se=te(mr(i())),gi=te(""),wr=te(!1),kn=te(mr({name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0})),ws=te(""),Es=te(!0),An=te(mr([])),Br=te(0),da=te(""),Ui=te("all"),$i=te(""),Ts=te("");XE(()=>{if(!ru){k(N,!1);return}const P=Tb(ru,async U=>{var X,q;if(k(s,U,!0),k(a,null),k(l,null),!U){k(a,null),k(l,null),k(w,[],!0),k(N,!1);return}k(N,!0),k(R,"");let G;try{G=await TC(U)}catch(Ee){Dt(Ee),Ee.code==="app/admin-profile-required"&&(k(re,U.uid,!0),k(B,Kl(U.uid),!0));try{await Um()}finally{k(N,!1)}return}try{k(a,G.role,!0),k(l,G.role==="employee"?G.employee:null,!0),(X=d(l))!=null&&X.canAdd&&!d(l).canWithdraw?k(Xt,"entry"):(q=d(l))!=null&&q.canWithdraw&&k(Xt,"withdrawal"),await zt(),d(a)==="admin"&&await As()}catch(Ee){Dt(Ee)}finally{k(N,!1)}});return window.addEventListener("popstate",oo),()=>{P(),window.removeEventListener("popstate",oo)}}),Oh(()=>{const P=d(K);if(!d(s)||!d(a)||d(Q))return;const U=setTimeout(()=>zt(P),250);return()=>clearTimeout(U)}),Oh(()=>{d(a)==="admin"&&(d(c)==="employees"&&ql(),d(c)==="movements"&&jr())});async function zt(P=d(K)){try{if(k(y,void 0),k(A,!1),d(a)==="admin"){const U=await xm();k(D,U,!0),k(w,P.trim()?_i(U,P):U.filter(G=>G.active),!0)}else{const U=await Mm(P);k(w,P.trim()?_i(U.items,P):U.items,!0),k(y,U.cursor,!0),k(A,!!(U.cursor&&U.items.length===40),!0)}}catch(U){Dt(U)}}async function Nn(){if(!(!d(y)||d(C)||d(K).trim())){k(C,!0);try{const P=await Mm("",d(y));k(w,[...d(w),...P.items],!0),k(y,P.cursor,!0),k(A,!!(P.cursor&&P.items.length===40),!0)}catch(P){Dt(P)}finally{k(C,!1)}}}function _i(P,U){const X=Is(U).split(/\s+/).filter(Boolean);return P.filter(q=>{const Ee=Is([q.name,q.code,q.description,q.category,...q.customFields.flatMap(Ie=>[Ie.label,Ie.value])].join(" ")),Pe=`${q.rackNumber} ${q.shelfNumber}`.toLowerCase();return X.every(Ie=>Ee.includes(Ie)||Pe.includes(Ie))})}function Is(P){return P.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}async function As(){try{const[P,U,G,X]=await Promise.all([xm(),Lm(),Ah(),IC()]);k(D,P,!0),k(S,U,!0),k(Me,G.movements,!0),k(Cn,G.cursor,!0),k(pi,G.movements.length===100),k(Pn,X.data,!0),k(w,d(K).trim()?_i(d(D),d(K)):d(D).filter(q=>q.active),!0)}catch(P){Dt(P)}}async function ql(){try{k(S,await Lm(),!0)}catch(P){Dt(P)}}async function jr(){k(Cn,void 0);try{const P=await Ah();k(Me,P.movements,!0),k(Cn,P.cursor,!0),k(pi,P.movements.length===100)}catch(P){Dt(P)}}async function zl(){if(!(!d(Cn)||d(tr))){k(tr,!0);try{const P=await Ah(void 0,d(Cn));k(Me,[...d(Me),...P.movements],!0),k(Cn,P.cursor,!0),k(pi,P.movements.length===100)}catch(P){Dt(P)}finally{k(tr,!1)}}}async function Bl(P){P.preventDefault(),k(E,!0),bn();try{await wC(d(p).trim(),d(m)),k(p,""),k(m,"")}catch(U){Dt(U)}finally{k(E,!1)}}async function fa(P){P.preventDefault(),k(E,!0),bn();try{await EC(d(g).trim(),d(T))}catch(U){Dt(U)}finally{k(E,!1)}}async function Bu(){if(!d(g).trim()){k(R,"Informe o e-mail administrativo para recuperar a senha.");return}k(E,!0);try{await CC(d(g).trim()),k(ve,"Enviamos as instruções de recuperação para o e-mail.")}catch(P){Dt(P)}finally{k(E,!1)}}async function so(){await Um(),k(Q,null),k(c,"overview"),bn()}async function pa(P){if(P.preventDefault(),!(!d(Q)||d(nr)<=0)){if(d(Xt)==="withdrawal"&&d(nr)>d(Q).quantity){k(R,"Não há quantidade suficiente para essa retirada.");return}k(E,!0),bn();try{const U=JSON.stringify([d(Q).id,d(Xt),d(nr),d(vs).trim()]);U!==d(Zt)&&(k(Zt,U,!0),k(yr,crypto.randomUUID(),!0));const G=await Fm({itemId:d(Q).id,movementType:d(Xt),quantity:d(nr),reason:d(vs).trim(),idempotencyKey:d(yr)});k(yr,""),k(Zt,""),k(ve,d(Xt)==="entry"?"Entrada registrada.":"Retirada registrada.",!0),k(nr,1),k(vs,""),await zt(),k(Q,{...d(Q),quantity:G.data.quantityAfter},!0);const X=d(w).find(q=>{var Ee;return q.id===((Ee=d(Q))==null?void 0:Ee.id)});X&&k(Q,X,!0),d(a)==="admin"&&await jr()}catch(U){Dt(U)}finally{k(E,!1)}}}function ma(){k(se,i(),!0),k(gi,crypto.randomUUID(),!0),k(wr,!1),k(An,[],!0),k(cr,!0)}function bs(P){var U,G,X,q;k(se,{name:P.name,code:P.code,description:P.description,category:P.category,itemType:P.itemType,trackingMode:P.trackingMode,unit:P.unit,quantity:P.quantity,minimumStock:P.minimumStock,rackNumber:P.rackNumber,shelfNumber:P.shelfNumber,locationNote:P.locationNote,imageUrl:P.imageUrl,imageUrls:(U=P.imageUrls)!=null&&U.length?[...P.imageUrls]:P.imageUrl?[P.imageUrl]:[],imageObjectKeys:((G=P.imageObjectKeys)==null?void 0:G.length)===(((X=P.imageUrls)==null?void 0:X.length)??0)?[...P.imageObjectKeys]:((q=P.imageUrls)!=null&&q.length?P.imageUrls:P.imageUrl?[P.imageUrl]:[]).map(()=>""),imageObjectKey:P.imageObjectKey,customFields:P.customFields.map(Ee=>({...Ee})),active:P.active},!0),k(gi,P.id,!0),k(wr,!0),k(An,[],!0),k(Br,0),k(Q,null),k(cr,!0)}function qi(P){k(Q,P,!0),k(Br,0),bn(),window.history.pushState({inventoryItemId:P.id},"",`#item-${encodeURIComponent(P.id)}`)}function oo(P){var G,X;if((G=P.state)!=null&&G.imageZoom&&d(Q)){k(ys,!0);return}k(ys,!1),k(rr,1);const U=(X=P.state)==null?void 0:X.inventoryItemId;if(typeof U=="string"){k(Q,[...d(w),...d(D)].find(q=>q.id===U)??null,!0);return}k(Q,null)}function ga(){!d(Q)||!Bt(d(Q)).length||(k(rr,1),k(ys,!0),window.history.pushState({imageZoom:!0},"",`${window.location.pathname}${window.location.search}#zoom`))}function Wr(){d(ys)&&window.history.back()}function _a(P){k(rr,Math.min(4,Math.max(1,d(rr)+P)),!0)}function ao(){if(d(se).customFields.length>=30){k(R,"Limite de 30 informações adicionais por item.");return}d(se).customFields=[...d(se).customFields,{id:crypto.randomUUID(),label:"",value:""}]}async function jl(P){if(P.preventDefault(),bn(),d(se).customFields.some(q=>!q.label.trim()||!q.value.trim())){k(R,"Preencha o nome e o valor de cada informação adicional ou remova o campo vazio.");return}k(E,!0);const U=[...d(se).imageObjectKeys],G=[];let X=!1;try{if(d(se).imageUrls.length+d(An).length>6)throw new Error("Cada item pode ter até 6 imagens.");const q=[...d(se).imageUrls],Ee=[...d(se).imageObjectKeys];for(let be=0;be<q.length;be++)if(q[be].startsWith("data:image/")){const Te=await SC(q[be],d(gi));q[be]=Te.imageUrl,Ee[be]=Te.imageObjectKey,G.push(Te.imageObjectKey)}const Pe=[],Ie=[];for(const be of d(An)){const Te=await ew(be,d(gi));Pe.push(Te.imageUrl),Ie.push(Te.imageObjectKey),G.push(Te.imageObjectKey)}d(se).imageUrls=[...q,...Pe],d(se).imageObjectKeys=[...Ee,...Ie],await AC({...d(se),itemId:d(gi),isUpdate:d(wr)}),X=!0,k(cr,!1),k(ve,d(wr)?"Alterações do item salvas.":"Peça cadastrada com sucesso.",!0),d(a)==="admin"?await As():(k(K,""),await zt(""));const ue=U.filter(be=>be&&!d(se).imageObjectKeys.includes(be));await _d(ue)}catch(q){if(!X&&G.length)try{await _d(G)}catch{Dt(new Error("Não foi possível salvar o item nem limpar as imagens temporárias do R2."));return}X&&k(ve,""),Dt(X?new Error(`O item foi salvo, mas não foi possível limpar as imagens removidas do R2: ${q instanceof Error?q.message:"erro desconhecido"}`):q)}finally{k(E,!1)}}function Ss(P){d(se).imageUrls=d(se).imageUrls.filter((U,G)=>G!==P),d(se).imageObjectKeys=d(se).imageObjectKeys.filter((U,G)=>G!==P)}function Wl(P){k(An,d(An).filter((U,G)=>G!==P),!0)}async function pn(P){var U;if(window.confirm(`Excluir "${P.name}"? O histórico de movimentações será mantido.`)){k(E,!0),bn();try{await RC(P.id),((U=d(Q))==null?void 0:U.id)===P.id&&k(Q,null),k(ve,"Peça excluída.")}catch(G){Dt(G)}finally{d(a)==="admin"?await As():await zt(""),k(E,!1)}}}function Hl(){k(kn,{name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0},!0),k(ws,""),k(Es,!0),k(mi,!0)}function Rs(P){k(kn,{name:P.name,matricula:P.matricula,password:"",active:P.active,canAdd:P.canAdd,canWithdraw:P.canWithdraw},!0),k(ws,P.id,!0);const U=`${P.matricula.toLowerCase()}@staff.estoquearmazem.invalid`;k(Es,P.loginEmail!==U),k(mi,!0)}async function Cs(P){P.preventDefault(),k(E,!0),bn();try{await bC({...d(kn),...d(ws)?{employeeId:d(ws)}:{}}),k(mi,!1),k(ve,"Cadastro do funcionário salvo."),await ql()}catch(U){Dt(U)}finally{k(E,!1)}}function Gl(P,U){k(Yn,P,!0),k(ur,U,!0),k(zr,1),k(Fi,""),bn(),k(Li,!0)}async function ju(P){if(P.preventDefault(),!!d(Yn)){if(d(ur)==="withdrawal"&&d(zr)>d(Yn).quantity){k(R,"Não há quantidade suficiente para essa retirada.");return}k(E,!0),bn();try{await Fm({itemId:d(Yn).id,movementType:d(ur),quantity:d(zr),reason:d(Fi).trim(),idempotencyKey:crypto.randomUUID()}),k(Li,!1),k(ve,"Movimentação administrativa registrada no histórico."),await As()}catch(U){Dt(U)}finally{k(E,!1)}}}function Dt(P){const U=P,G=U.message??"",X=U.code??"",q=X.replace(/^firestore\//,"").split("/").at(-1)??"",Ee=/index/i.test(G)&&/require|create it here/i.test(G),Pe=q==="permission-denied"||/missing or insufficient permissions/i.test(G);if(k(L,Hu(G)||(Ee?Wu():""),!0),k($,Pe?lo():"",!0),k(B,""),k(re,""),d(L)){k(R,"Esta consulta precisa de um índice do Firestore. Crie o índice pelo link abaixo.");return}const Ie={"auth/invalid-credential":"E-mail ou senha incorretos.","auth/network-request-failed":"Sem conexão com o servidor. Movimentações exigem conexão ativa.","permission-denied":"O Firestore bloqueou a operação. Mesmo com o perfil ADM ativo, as regras publicadas precisam permitir esta ação. Publique o arquivo firestore.rules no projeto Firebase usado pelo aplicativo.","failed-precondition":/index/i.test(G)?"Esta consulta precisa de um índice do Firestore. Abra a página de índices pelo link abaixo.":G},ue=Ie[X]??Ie[q]??(q?Ie[`auth/${q}`]:void 0);k(R,ue??(G||"Ocorreu um erro. Tente novamente."),!0)}function Wu(){return""}function Hu(P){const U=P.match(/https:\/\/console\.firebase\.google\.com\/[^\s"'<>]+/);if(!U)return"";const G=U[0].replace(/[),.;\]]+$/,"");try{const X=new URL(G);return X.hostname!=="console.firebase.google.com"||!X.pathname.includes("/firestore/indexes")?"":X.toString()}catch{return""}}function lo(){return""}function Kl(P){return""}function bn(){k(R,""),k(L,""),k($,""),k(B,""),k(re,""),k(ve,"")}function zi(P){return P.rackNumber&&P.shelfNumber?`E-${P.rackNumber.padStart(2,"0")} / P-${P.shelfNumber.padStart(2,"0")}`:"LOCALIZAÇÃO NÃO CADASTRADA"}function Bt(P){var U;return(U=P.imageUrls)!=null&&U.length?P.imageUrls:P.imageUrl?[P.imageUrl]:[]}function Ql(P){return{piece:"Peça",component:"Componente",tool:"Ferramenta",machine:"Máquina"}[P]}function Yl(P){return{entry:"Entrada",withdrawal:"Retirada",item_created:"Item cadastrado",item_deleted:"Item excluído"}[P]}function ir(P){return P.quantity<=0?"empty":P.quantity<=P.minimumStock?"low":"normal"}function va(P){return P?new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short"}).format(new Date(P*1e3)):"Agora"}function Jl(P){var X;const U=(X=P.createdAt)!=null&&X.seconds?new Date(P.createdAt.seconds*1e3):new Date,G=`${U.getFullYear()}-${String(U.getMonth()+1).padStart(2,"0")}-${String(U.getDate()).padStart(2,"0")}`;return(!d($i)||G>=d($i))&&(!d(Ts)||G<=d(Ts))}let ya=On(()=>d(Me).filter(P=>Is(`${P.employeeNameSnapshot} ${P.matriculaSnapshot} ${P.itemNameSnapshot} ${P.itemCode} ${P.movementType}`).includes(Is(d(da)))&&(d(Ui)==="all"||P.movementType===d(Ui))&&Jl(P))),Gu=On(()=>d(Pn).stockOutCount),co=On(()=>d(Pn).lowStockCount);var wa=$P();UE("1n46o8q",P=>{var U=PC();pu(()=>{bg.title="Controle de Estoque"}),H(P,U)});var uo=Jn(wa);{var Ps=P=>{var U=xC(),G=I(U),X=I(G),q=I(X);vo(q,{size:25,strokeWidth:1.8}),H(P,U)},vi=P=>{var U=qC(),G=I(U),X=I(G);{var q=Se=>{Gf(Se,{size:19})},Ee=Se=>{hh(Se,{size:19})};fe(X,Se=>{d(h)?Se(q):Se(Ee,-1)})}var Pe=v(G,2),Ie=I(Pe),ue=I(Ie);vo(ue,{size:25,strokeWidth:1.8});var be=v(Ie,4),Te=Y(be,!0),rt=v(be,2),$e=Y(rt,!0),ke=v(rt,2);{var pt=Se=>{var qe=LC(),Ae=v(I(qe),2),ie=I(Ae);NT(ie,{size:19});var Ce=v(ie),Re=v(Ae,4),st=I(Re);hh(st,{size:18});var at=v(st),he=v(Re,2),xe=I(he),lt=v(he,2);de(()=>{he.disabled=d(E),W(xe,`${d(E)?"VALIDANDO...":"ENTRAR"} `)}),po("submit",qe,fa),vt(Ce,()=>d(g),Ot=>k(g,Ot)),vt(at,()=>d(T),Ot=>k(T,Ot)),ne("click",lt,Bu),H(Se,qe)},wt=Se=>{var qe=FC(),Ae=v(I(qe),2),ie=I(Ae);Oa(ie,{size:19,"aria-hidden":"true"});var Ce=v(ie),Re=v(Ae,4),st=I(Re);hh(st,{size:18});var at=v(st),he=v(Re,2),xe=I(he);de(lt=>{he.disabled=lt,W(xe,`${d(E)?"VALIDANDO...":"ACESSAR"} `)},[()=>d(E)||!d(p).trim()]),po("submit",qe,Bl),vt(Ce,()=>d(p),lt=>k(p,lt)),vt(at,()=>d(m),lt=>k(m,lt)),H(Se,qe)};fe(ke,Se=>{d(h)?Se(pt):Se(wt,-1)})}var Et=v(ke,2);{var Ft=Se=>{var qe=mc(),Ae=Jn(qe),ie=Y(Ae,!0),Ce=v(Ae);t(Ce),de(()=>W(ie,d(R))),H(Se,qe)};fe(Et,Se=>{d(R)&&Se(Ft)})}var Ct=v(Et,2);{var Tt=Se=>{var qe=UC(),Ae=Y(qe,!0);de(()=>W(Ae,d(ve))),H(Se,qe)};fe(Ct,Se=>{d(ve)&&Se(Tt)})}var en=v(Ct,2);{var tn=Se=>{var qe=$C();H(Se,qe)};fe(en,Se=>{Zy||Se(tn)})}de(()=>{W(Te,d(h)?`ACESSO
ADMINISTRATIVO`:`CONTROLE
DE ESTOQUE`),W($e,d(h)?"Entre com sua conta administrativa.":"Identifique-se para consultar os materiais.")}),ne("click",G,()=>{k(h,!d(h)),bn()}),H(P,U)},Ea=P=>{var U=nP(),G=I(U),X=I(G),q=I(X);vo(q,{size:22});var Ee=v(X,2),Pe=I(Ee);let Ie;var ue=I(Pe);mo(ue,{size:20});var be=v(Pe,2);let Te;var rt=I(be);xT(rt,{size:20});var $e=v(be,2);let ke;var pt=I($e);OT(pt,{size:20});var wt=v($e,2);let Et;var Ft=I(wt);Kf(Ft,{size:20});var Ct=v(Ee,2),Tt=I(Ct);dh(Tt,{size:19});var en=v(G,2),tn=I(en),Se=I(tn),qe=v(I(Se)),Ae=Y(qe,!0),ie=v(Se,2),Ce=I(ie);ST(Ce,{size:17});var Re=v(Ce,2),st=I(Re);dh(st,{size:17});var at=v(tn,2);{var he=dt=>{var bt=qm(),mt=Jn(bt),gt=I(mt);uh(gt,{size:18});var Le=v(gt),Ze=Y(Le,!0),Qe=v(Le),pe=I(Qe);ji(pe,{size:17});var ut=v(mt);t(ut),de(()=>W(Ze,d(R))),ne("click",Qe,bn),H(dt,bt)};fe(at,dt=>{d(R)&&dt(he)})}var xe=v(at,2);{var lt=dt=>{var bt=zm(),mt=I(bt);Na(mt,{size:18});var gt=v(mt,1,!0),Le=v(gt),Ze=I(Le);ji(Ze,{size:17}),de(()=>W(gt,d(ve))),ne("click",Le,()=>k(ve,"")),H(dt,bt)};fe(xe,dt=>{d(ve)&&dt(lt)})}var Ot=v(xe,2);{var mn=dt=>{var bt=HC(),mt=I(bt),gt=I(mt),Le=v(I(gt)),Ze=Y(Le,!0),Qe=v(Le,2);mo(Qe,{size:20});var pe=v(gt,2),ut=v(I(pe)),It=Y(ut,!0),Pt=v(ut,2);vo(Pt,{size:20});var jt=v(pe,2),gn=v(I(jt)),Wt=Y(gn,!0),_n=v(gn,2);uh(_n,{size:20});var et=v(jt,2),Fe=v(I(et)),vn=Y(Fe,!0),Vt=v(Fe,2);oc(Vt,{size:20});var Dn=v(et,2),nn=v(I(Dn)),rn=Y(nn,!0),yn=v(nn,2);Kf(yn,{size:20});var He=v(Dn,2),At=v(I(He)),sn=Y(At,!0),Fn=v(At,2);Da(Fn,{size:20});var ee=v(He,2),Ge=v(I(ee)),Ut=Y(Ge,!0),Mt=v(Ge,2);oc(Mt,{size:20});var Ht=v(mt,2),wn=I(Ht),ot=v(I(wn)),Ue=v(I(ot));ac(Ue,{size:16});var Ke=v(wn,2);{var Ye=ae=>{var tt=BC(),xt=I(tt),on=v(I(xt));kr(on,21,()=>d(D).filter(ht=>ht.active&&ht.quantity<=ht.minimumStock).slice(0,10),ht=>ht.id,(ht,an)=>{var Hr=zC(),tc=I(Hr),ba=I(tc),nc=Y(ba,!0),rc=v(tc),ye=Y(rc,!0),_e=v(rc),_t=Y(_e,!0),Gt=v(_e),Un=I(Gt);let $n;var ks=Y(Un);de(Sa=>{W(nc,d(an).name),W(ye,d(an).code),W(_t,Sa),$n=En(Un,1,"",null,$n,{"danger-text":d(an).quantity===0}),W(ks,`${d(an).quantity??""} ${d(an).unit??""}`)},[()=>zi(d(an))]),ne("click",ba,()=>bs(d(an))),H(ht,Hr)}),H(ae,tt)},o=On(()=>d(D).filter(ae=>ae.active&&ae.quantity<=ae.minimumStock).length),u=ae=>{var tt=jC();H(ae,tt)};fe(Ke,ae=>{d(o)?ae(Ye):ae(u,-1)})}var f=v(Ht,2),_=I(f),O=v(I(_)),V=v(I(O));ac(V,{size:16});var z=v(_,2);{var ze=ae=>{{let tt=On(()=>d(Me).slice(0,5));r(ae,()=>d(tt))}},St=ae=>{var tt=WC(),xt=v(I(tt));ac(xt,{size:16}),ne("click",tt,jr),H(ae,tt)};fe(z,ae=>{d(Me).length?ae(ze):ae(St,-1)})}de(()=>{W(Ze,d(Pn).itemCount),W(It,d(Pn).activeItemCount),W(Wt,d(Gu)),W(vn,d(co)),W(rn,d(Pn).movementCount),W(sn,d(Pn).todayEntries),W(Ut,d(Pn).todayWithdrawals)}),ne("click",ot,()=>k(c,"items")),ne("click",O,()=>k(c,"movements")),H(dt,bt)},Er=dt=>{var bt=YC(),mt=I(bt),gt=v(I(mt)),Le=I(gt);go(Le,{size:18});var Ze=v(mt,2),Qe=I(Ze),pe=I(Qe);Oa(pe,{size:19});var ut=v(pe),It=v(Qe),Pt=I(It);_o(Pt,{size:17});var jt=v(Pt),gn=v(Ze,2),Wt=I(gn),_n=v(I(Wt));kr(_n,21,()=>d(D).filter(et=>(!d(K).trim()||_i([et],d(K)).length)&&(!d(b)||`${et.rackNumber} ${et.shelfNumber}`.toLowerCase().includes(d(b).toLowerCase()))),et=>et.id,(et,Fe)=>{var vn=KC(),Vt=I(vn),Dn=I(Vt),nn=I(Dn);{var rn=on=>{var ht=Bm();de(an=>ln(ht,"src",an),[()=>Bt(d(Fe))[0]]),H(on,ht)},yn=On(()=>Bt(d(Fe)).length),He=on=>{var ht=GC(),an=I(ht);mo(an,{size:18}),H(on,ht)};fe(nn,on=>{d(yn)?on(rn):on(He,-1)})}var At=v(nn),sn=I(At),Fn=Y(sn,!0),ee=v(sn),Ge=Y(ee,!0),Ut=v(Vt),Mt=Y(Ut,!0),Ht=v(Ut),wn=Y(Ht,!0),ot=v(Ht),Ue=Y(ot),Ke=v(ot),Ye=I(Ke);let o;var u=Y(Ye,!0),f=v(Ke),_=I(f),O=I(_),V=I(O);Da(V,{size:17});var z=v(O),ze=I(z);oc(ze,{size:17});var St=v(z),ae=I(St);_o(ae,{size:18});var tt=v(St),xt=I(tt);Ds(xt,{size:17}),de((on,ht,an,Hr)=>{W(Fn,d(Fe).name),W(Ge,d(Fe).category||"Sem categoria"),W(Mt,d(Fe).code),W(wn,on),W(Ue,`${d(Fe).quantity??""} ${d(Fe).unit??""}`),o=En(Ye,1,"status-pill",null,o,{"status-empty":ht,"status-low":an}),W(u,Hr),tt.disabled=d(E)},[()=>zi(d(Fe)),()=>ir(d(Fe))==="empty",()=>ir(d(Fe))==="low",()=>d(Fe).active?ir(d(Fe))==="empty"?"SEM ESTOQUE":ir(d(Fe))==="low"?"ESTOQUE BAIXO":"NORMAL":"INATIVO"]),ne("click",O,()=>Gl(d(Fe),"entry")),ne("click",z,()=>Gl(d(Fe),"withdrawal")),ne("click",St,()=>bs(d(Fe))),ne("click",tt,()=>pn(d(Fe))),H(et,vn)},et=>{var Fe=QC();H(et,Fe)}),ne("click",gt,ma),vt(ut,()=>d(K),et=>k(K,et)),vt(jt,()=>d(b),et=>k(b,et)),H(dt,bt)},hr=dt=>{var bt=ZC(),mt=I(bt),gt=v(I(mt)),Le=I(gt);go(Le,{size:18});var Ze=v(mt,2),Qe=I(Ze),pe=v(I(Qe));kr(pe,21,()=>d(S),ut=>ut.id,(ut,It)=>{var Pt=JC(),jt=I(Pt),gn=I(jt),Wt=Y(gn,!0),_n=v(jt),et=Y(_n,!0),Fe=v(_n),vn=Y(Fe,!0),Vt=v(Fe),Dn=Y(Vt,!0),nn=v(Vt),rn=I(nn);let yn;var He=Y(rn,!0),At=v(nn),sn=I(At),Fn=I(sn);_o(Fn,{size:18}),de(()=>{W(Wt,d(It).name),W(et,d(It).matricula),W(vn,d(It).canAdd?"Permitido":"Não permitido"),W(Dn,d(It).canWithdraw?"Permitido":"Não permitido"),yn=En(rn,1,"status-pill",null,yn,{"status-empty":!d(It).active}),W(He,d(It).active?"ATIVO":"DESATIVADO")}),ne("click",sn,()=>Rs(d(It))),H(ut,Pt)},ut=>{var It=XC();H(ut,It)}),ne("click",gt,Hl),H(dt,bt)},ct=dt=>{var bt=tP(),mt=v(I(bt),2),gt=I(mt),Le=I(gt);Oa(Le,{size:19});var Ze=v(Le),Qe=v(gt),pe=I(Qe);pe.value=pe.__value="all";var ut=v(pe);ut.value=ut.__value="entry";var It=v(ut);It.value=It.__value="withdrawal";var Pt=v(It);Pt.value=Pt.__value="item_created";var jt=v(Pt);jt.value=jt.__value="item_deleted",Ec(Qe);var gn=v(Qe),Wt=v(I(gn)),_n=v(gn),et=v(I(_n)),Fe=v(_n),vn=v(I(Fe));ch(vn,{size:16});var Vt=v(mt,2);{var Dn=He=>{r(He,()=>d(ya))},nn=He=>{var At=eP();H(He,At)};fe(Vt,He=>{d(ya).length?He(Dn):He(nn,-1)})}var rn=v(Vt,2);{var yn=He=>{var At=jm(),sn=I(At),Fn=v(sn);ch(Fn,{size:18}),de(()=>{At.disabled=d(tr),W(sn,`${d(tr)?"CARREGANDO...":"CARREGAR MAIS MOVIMENTAÇÕES"} `)}),ne("click",At,zl),H(He,At)};fe(rn,He=>{d(pi)&&He(yn)})}vt(Ze,()=>d(da),He=>k(da,He)),sh(Qe,()=>d(Ui),He=>k(Ui,He)),vt(Wt,()=>d($i),He=>k($i,He)),vt(et,()=>d(Ts),He=>k(Ts,He)),ne("click",Fe,jr),H(dt,bt)};fe(Ot,dt=>{d(c)==="overview"?dt(mn):d(c)==="items"?dt(Er,1):d(c)==="employees"?dt(hr,2):dt(ct,-1)})}de(()=>{Ie=En(Pe,1,"",null,Ie,{active:d(c)==="overview"}),Te=En(be,1,"",null,Te,{active:d(c)==="items"}),ke=En($e,1,"",null,ke,{active:d(c)==="employees"}),Et=En(wt,1,"",null,Et,{active:d(c)==="movements"}),W(Ae,d(c)==="overview"?"Visão geral":d(c)==="items"?"Itens do estoque":d(c)==="employees"?"Funcionários":"Movimentações")}),ne("click",Pe,()=>k(c,"overview")),ne("click",be,()=>k(c,"items")),ne("click",$e,()=>k(c,"employees")),ne("click",wt,()=>k(c,"movements")),ne("click",Ct,so),ne("click",Re,so),H(P,U)},Ku=P=>{var U=AP(),G=I(U),X=I(G),q=I(X),Ee=I(q);vo(Ee,{size:21});var Pe=v(q),Ie=v(I(Pe)),ue=Y(Ie,!0),be=v(X,2),Te=I(be),rt=I(Te);go(rt,{size:18});var $e=v(Te,2),ke=I($e),pt=Y(ke),wt=v(ke),Et=I(wt);dh(Et,{size:18});var Ft=v(G,2);{var Ct=Ae=>{var ie=qm(),Ce=Jn(ie),Re=I(Ce);uh(Re,{size:18});var st=v(Re),at=Y(st,!0),he=v(st),xe=I(he);ji(xe,{size:17});var lt=v(Ce);t(lt),de(()=>W(at,d(R))),ne("click",he,bn),H(Ae,ie)};fe(Ft,Ae=>{d(R)&&Ae(Ct)})}var Tt=v(Ft,2);{var en=Ae=>{var ie=zm(),Ce=I(ie);Na(Ce,{size:18});var Re=v(Ce,1,!0),st=v(Re),at=I(st);ji(at,{size:17}),de(()=>W(Re,d(ve))),ne("click",st,()=>k(ve,"")),H(Ae,ie)};fe(Tt,Ae=>{d(ve)&&Ae(en)})}var tn=v(Tt,2);{var Se=Ae=>{var ie=mP(),Ce=I(ie),Re=I(Ce);Gf(Re,{size:18});var st=v(Ce,2),at=I(st),he=I(at),xe=I(he);{var lt=ye=>{var _e=rP(),_t=I(_e),Gt=v(_t),Un=I(Gt);Oa(Un,{size:16}),de($n=>{ln(_t,"src",$n),ln(_t,"alt",d(Q).name)},[()=>Bt(d(Q))[d(Br)]??Bt(d(Q))[0]]),ne("click",_e,ga),H(ye,_e)},Ot=On(()=>Bt(d(Q)).length),mn=ye=>{var _e=iP(),_t=I(_e);mo(_t,{size:44}),H(ye,_e)};fe(xe,ye=>{d(Ot)?ye(lt):ye(mn,-1)})}var Er=v(he);{var hr=ye=>{var _e=oP();kr(_e,21,()=>Bt(d(Q)),wc,(_t,Gt,Un)=>{var $n=sP();ln($n,"aria-label",`Exibir imagem ${Un+1}`);let ks;var Sa=Y($n);de(()=>{ks=En($n,1,"",null,ks,{active:d(Br)===Un}),ln(Sa,"src",d(Gt))}),ne("click",$n,()=>{k(Br,Un,!0),k(rr,1)}),H(_t,$n)}),H(ye,_e)},ct=On(()=>Bt(d(Q)).length>1);fe(Er,ye=>{d(ct)&&ye(hr)})}var dt=v(at,2),bt=I(dt),mt=I(bt),gt=I(mt),Le=Y(gt),Ze=v(gt),Qe=Y(Ze,!0),pe=v(mt),ut=I(pe);let It;var Pt=Y(ut,!0),jt=v(ut),gn=I(jt);_o(gn,{size:18});var Wt=v(jt),_n=I(Wt);Ds(_n,{size:17});var et=v(bt,2),Fe=I(et),vn=v(I(Fe)),Vt=I(vn),Dn=v(Vt),nn=Y(Dn,!0),rn=v(Fe),yn=v(I(rn)),He=Y(yn,!0),At=v(rn),sn=v(I(At)),Fn=Y(sn,!0),ee=v(At),Ge=v(I(ee)),Ut=Y(Ge,!0),Mt=v(ee,2);{var Ht=ye=>{var _e=aP(),_t=v(I(_e)),Gt=Y(_t,!0);de(()=>W(Gt,d(Q).description)),H(ye,_e)};fe(Mt,ye=>{d(Q).description&&ye(Ht)})}var wn=v(Mt,2);{var ot=ye=>{var _e=lP(),_t=v(I(_e)),Gt=Y(_t,!0);de(()=>W(Gt,d(Q).locationNote)),H(ye,_e)};fe(wn,ye=>{d(Q).locationNote&&ye(ot)})}var Ue=v(et,2);{var Ke=ye=>{var _e=uP(),_t=v(I(_e));kr(_t,21,()=>d(Q).customFields,Gt=>Gt.id,(Gt,Un)=>{var $n=cP(),ks=I($n),Sa=Y(ks,!0),tw=v(ks),nw=Y(tw,!0);de(()=>{W(Sa,d(Un).label),W(nw,d(Un).value)}),H(Gt,$n)}),H(ye,_e)};fe(Ue,ye=>{d(Q).customFields.length&&ye(Ke)})}var Ye=v(Ue,2),o=v(I(Ye),2),u=I(o);{var f=ye=>{var _e=hP();let _t;var Gt=I(_e);Qf(Gt,{size:17}),de(()=>_t=En(_e,1,"",null,_t,{chosen:d(Xt)==="withdrawal"})),ne("click",_e,()=>k(Xt,"withdrawal")),H(ye,_e)};fe(u,ye=>{var _e;(d(a)!=="employee"||(_e=d(l))!=null&&_e.canWithdraw)&&ye(f)})}var _=v(u,2);{var O=ye=>{var _e=dP();let _t;var Gt=I(_e);go(Gt,{size:17}),de(()=>_t=En(_e,1,"",null,_t,{chosen:d(Xt)==="entry"})),ne("click",_e,()=>k(Xt,"entry")),H(ye,_e)};fe(_,ye=>{var _e;(d(a)!=="employee"||(_e=d(l))!=null&&_e.canAdd)&&ye(O)})}var V=v(o,2);{var z=ye=>{var _e=fP();H(ye,_e)};fe(V,ye=>{var _e,_t;d(a)==="employee"&&!((_e=d(l))!=null&&_e.canAdd)&&!((_t=d(l))!=null&&_t.canWithdraw)&&ye(z)})}var ze=v(V,2),St=I(ze),ae=v(I(St)),tt=v(St),xt=v(I(tt),2),on=v(ze,2),ht=v(I(on)),an=Y(ht),Hr=v(ht);{var tc=ye=>{var _e=pP(),_t=v(Jn(_e),2),Gt=Y(_t);de(Un=>W(Gt,`${Un??""} ${d(Q).unit??""}`),[()=>Math.max(0,d(Q).quantity+(d(Xt)==="entry"?Number(d(nr)):-Number(d(nr))))]),H(ye,_e)};fe(Hr,ye=>{d(nr)>0&&ye(tc)})}var ba=v(on,2),nc=I(ba),rc=v(nc);ac(rc,{size:18}),de((ye,_e,_t,Gt)=>{var Un,$n;W(Le,`${d(Q).code??""} · ${(d(Q).category||"MATERIAL")??""}`),W(Qe,d(Q).name),It=En(ut,1,"status-pill",null,It,{"status-empty":ye,"status-low":_e}),W(Pt,_t),Wt.disabled=d(E),W(Vt,d(Q).quantity),W(nn,d(Q).unit),W(He,d(Q).rackNumber||"Não cadastrada"),W(Fn,d(Q).shelfNumber||"Não cadastrada"),W(Ut,Gt),W(an,`${d(Q).quantity??""} ${d(Q).unit??""}`),ba.disabled=d(E)||d(nr)<1||d(a)==="employee"&&!((Un=d(l))!=null&&Un.canAdd)&&!(($n=d(l))!=null&&$n.canWithdraw)||d(Xt)==="withdrawal"&&d(nr)>d(Q).quantity,W(nc,`${d(E)?"REGISTRANDO...":d(Xt)==="entry"?"CONFIRMAR ENTRADA":"CONFIRMAR RETIRADA"} `)},[()=>ir(d(Q))==="empty",()=>ir(d(Q))==="low",()=>ir(d(Q))==="empty"?"SEM ESTOQUE":ir(d(Q))==="low"?"ESTOQUE BAIXO":"NORMAL",()=>Ql(d(Q).itemType)]),ne("click",Ce,()=>{window.history.back(),bn()}),ne("click",jt,()=>bs(d(Q))),ne("click",Wt,()=>pn(d(Q))),po("submit",Ye,pa),vt(ae,()=>d(nr),ye=>k(nr,ye)),vt(xt,()=>d(vs),ye=>k(vs,ye)),H(Ae,ie)},qe=Ae=>{var ie=IP(),Ce=I(ie),Re=v(I(Ce)),st=Y(Re),at=v(Ce,2),he=I(at);Oa(he,{size:21});var xe=v(he),lt=v(at,2),Ot=I(lt),mn=I(Ot);_o(mn,{size:17});var Er=v(mn),hr=v(lt,2);{var ct=Le=>{var Ze=EP();kr(Ze,21,()=>d(w).filter(Qe=>!d(b)||`${Qe.rackNumber} ${Qe.shelfNumber}`.toLowerCase().includes(d(b).toLowerCase())),Qe=>Qe.id,(Qe,pe)=>{var ut=wP();let It;var Pt=I(ut),jt=I(Pt),gn=I(jt);{var Wt=Ue=>{var Ke=Bm();de(Ye=>ln(Ke,"src",Ye),[()=>Bt(d(pe))[0]]),H(Ue,Ke)},_n=On(()=>Bt(d(pe)).length),et=Ue=>{var Ke=gP(),Ye=I(Ke);mo(Ye,{size:25}),H(Ue,Ke)};fe(gn,Ue=>{d(_n)?Ue(Wt):Ue(et,-1)})}var Fe=v(jt,2),vn=I(Fe),Vt=I(vn),Dn=Y(Vt,!0),nn=v(Vt);let rn;var yn=v(vn),He=Y(yn,!0),At=v(yn),sn=Y(At,!0),Fn=v(At),ee=I(Fn);let Ge;var Ut=I(ee);{var Mt=Ue=>{var Ke=IE("SEM ESTOQUE");H(Ue,Ke)},Ht=Ue=>{var Ke=_P(),Ye=Jn(Ke),o=v(Ye),u=Y(o,!0);de(()=>{W(Ye,`${d(pe).quantity??""} `),W(u,d(pe).unit)}),H(Ue,Ke)};fe(Ut,Ue=>{d(pe).quantity===0?Ue(Mt):Ue(Ht,-1)})}var wn=v(Pt,2);{var ot=Ue=>{var Ke=yP(),Ye=I(Ke);{var o=V=>{var z=vP(),ze=I(z);Da(ze,{size:19}),de(()=>ln(z,"aria-label",`Adicionar ${d(pe).name} ao estoque`)),ne("click",z,()=>{qi(d(pe)),k(Xt,"entry")}),H(V,z)};fe(Ye,V=>{var z;(z=d(l))!=null&&z.canAdd&&V(o)})}var u=v(Ye,2),f=I(u);_o(f,{size:16});var _=v(u,2),O=I(_);Ds(O,{size:16}),de(()=>{ln(u,"aria-label",`Editar ${d(pe).name}`),ln(_,"aria-label",`Excluir ${d(pe).name}`),_.disabled=d(E)}),ne("click",u,()=>bs(d(pe))),ne("click",_,()=>pn(d(pe))),H(Ue,Ke)};fe(wn,Ue=>{d(a)==="employee"&&Ue(ot)})}de((Ue,Ke,Ye)=>{It=En(ut,1,"inventory-card-row",null,It,{"has-item-actions":d(a)==="employee"}),W(Dn,d(pe).code),rn=En(nn,1,"status-mark",null,rn,{"mark-empty":Ue,"mark-low":Ke}),W(He,d(pe).name),W(sn,Ye),Ge=En(ee,1,"",null,Ge,{"danger-text":d(pe).quantity===0})},[()=>ir(d(pe))==="empty",()=>ir(d(pe))==="low",()=>zi(d(pe))]),ne("click",Pt,()=>qi(d(pe))),H(Qe,ut)}),H(Le,Ze)},dt=Le=>{var Ze=TP(),Qe=I(Ze);mo(Qe,{size:27}),H(Le,Ze)};fe(hr,Le=>{d(w).length?Le(ct):Le(dt,-1)})}var bt=v(hr,2);{var mt=Le=>{var Ze=jm(),Qe=I(Ze),pe=v(Qe);ch(pe,{size:18}),de(()=>{Ze.disabled=d(C),W(Qe,`${d(C)?"CARREGANDO...":"CARREGAR MAIS ITENS"} `)}),ne("click",Ze,Nn),H(Le,Ze)},gt=On(()=>d(A)&&!d(K).trim());fe(bt,Le=>{d(gt)&&Le(mt)})}de(()=>W(st,`${d(w).length??""} ${d(w).length===1?"resultado":"resultados"}`)),vt(xe,()=>d(K),Le=>k(K,Le)),vt(Er,()=>d(b),Le=>k(b,Le)),H(Ae,ie)};fe(tn,Ae=>{d(Q)?Ae(Se):Ae(qe,-1)})}de(()=>{var Ae,ie;W(ue,d(Q)?"Detalhes do item":"Consulta de materiais"),W(pt,`${((Ae=d(l))==null?void 0:Ae.name)??"Funcionário"??""} · ${((ie=d(l))==null?void 0:ie.matricula)??""}`)}),ne("click",Te,ma),ne("click",wt,so),H(P,U)},Xl=P=>{var U=RP(),G=I(U),X=I(G),q=I(X);vo(q,{size:25,strokeWidth:1.8});var Ee=v(X,4),Pe=Y(Ee,!0),Ie=v(Ee,2);{var ue=Te=>{var rt=bP();H(Te,rt)},be=Te=>{var rt=SP(),$e=Jn(rt),ke=Y($e,!0),pt=v($e,2);t(pt);var wt=v(pt,2);de(()=>W(ke,d(R)||"Não foi possível validar seu perfil. Tente novamente.")),ne("click",wt,so),H(Te,rt)};fe(Ie,Te=>{d(N)?Te(ue):Te(be,-1)})}de(()=>{ln(G,"role",d(N)?"status":void 0),W(Pe,d(N)?`VALIDANDO
ACESSO`:`NÃO FOI POSSÍVEL
ABRIR O PAINEL`)}),H(P,U)};fe(uo,P=>{d(N)&&!d(s)?P(Ps):d(s)?d(a)==="admin"?P(Ea,2):d(a)==="employee"?P(Ku,3):P(Xl,-1):P(vi,1)})}var Ta=v(uo,2);{var Zl=P=>{var U=CP(),G=I(U),X=I(G),q=I(X),Ee=Y(q),Pe=v(q,2),Ie=I(Pe),ue=v(Ie),be=Y(ue),Te=v(ue),rt=v(Te),$e=I(rt);ji($e,{size:20});var ke=v(X,2),pt=I(ke);let wt;de((Et,Ft,Ct)=>{W(Ee,`${d(Q).name??""} · Imagem ${d(Br)+1} de ${Et??""}`),Ie.disabled=d(rr)<=1,W(be,`${Ft??""}%`),Te.disabled=d(rr)>=4,ln(pt,"src",Ct),ln(pt,"alt",d(Q).name),wt=Yg(pt,"",wt,{transform:`scale(${d(rr)})`})},[()=>Bt(d(Q)).length,()=>Math.round(d(rr)*100),()=>Bt(d(Q))[d(Br)]??Bt(d(Q))[0]]),ne("click",U,Et=>{Et.target===Et.currentTarget&&Wr()}),ne("click",Ie,()=>_a(-.5)),ne("click",Te,()=>_a(.5)),ne("click",rt,Wr),H(P,U)};fe(Ta,P=>{d(ys)&&d(Q)&&P(Zl)})}var ho=v(Ta,2);{var Ia=P=>{var U=xP(),G=I(U),X=I(G),q=I(X),Ee=v(I(q)),Pe=Y(Ee,!0),Ie=v(q),ue=I(Ie);ji(ue,{size:20});var be=v(X,2),Te=I(be),rt=I(Te),$e=v(I(rt)),ke=v(rt),pt=v(I(ke)),wt=v(ke),Et=v(I(wt)),Ft=v(wt),Ct=v(I(Ft)),Tt=I(Ct);Tt.value=Tt.__value="piece";var en=v(Tt);en.value=en.__value="component";var tn=v(en);tn.value=tn.__value="tool";var Se=v(tn);Se.value=Se.__value="machine",Ec(Ct);var qe=v(Ft),Ae=v(I(qe)),ie=I(Ae);ie.value=ie.__value="UN";var Ce=v(ie);Ce.value=Ce.__value="M";var Re=v(Ce);{var st=ee=>{var Ge=PP(),Ut=Y(Ge,!0),Mt={};de(()=>{W(Ut,d(se).unit),Mt!==(Mt=d(se).unit)&&(Ge.value=(Ge.__value=Mt)??"")}),H(ee,Ge)};fe(Re,ee=>{d(se).unit!=="UN"&&d(se).unit!=="M"&&ee(st)})}Ec(Ae);var at=v(qe),he=I(at),xe=v(he),lt=v(at),Ot=v(I(lt)),mn=v(lt),Er=v(I(mn)),hr=v(mn),ct=v(I(hr)),dt=v(hr),bt=v(I(dt)),mt=v(dt),gt=I(mt),Le=Y(gt),Ze=v(gt),Qe=I(Ze);PT(Qe,{size:19});var pe=v(Qe,1,!0),ut=v(pe),It=v(Ze);{var Pt=ee=>{var Ge=DP(),Ut=I(Ge);kr(Ut,17,()=>d(se).imageUrls,wc,(Ht,wn,ot)=>{var Ue=kP(),Ke=I(Ue);ln(Ke,"alt",`Imagem ${ot+1} do item`);var Ye=v(Ke),o=I(Ye);Ds(o,{size:16}),de(()=>{ln(Ke,"src",d(wn)),Ye.disabled=d(E)}),ne("click",Ye,()=>Ss(ot)),H(Ht,Ue)});var Mt=v(Ut);kr(Mt,17,()=>d(An),wc,(Ht,wn,ot)=>{var Ue=NP(),Ke=I(Ue),Ye=Y(Ke,!0),o=v(Ke),u=I(o);Ds(u,{size:16}),de(()=>{W(Ye,d(wn).name),o.disabled=d(E)}),ne("click",o,()=>Wl(ot)),H(Ht,Ue)}),H(ee,Ge)};fe(It,ee=>{(d(se).imageUrls.length||d(An).length)&&ee(Pt)})}var jt=v(mt);{var gn=ee=>{var Ge=OP(),Ut=I(Ge);sc(Ut,()=>d(se).active,Mt=>d(se).active=Mt),H(ee,Ge)};fe(jt,ee=>{(d(a)==="admin"||d(wr))&&ee(gn)})}var Wt=v(Te,2),_n=I(Wt),et=v(I(_n)),Fe=I(et);go(Fe,{size:16});var vn=v(_n,2);kr(vn,19,()=>d(se).customFields,ee=>ee.id,(ee,Ge,Ut)=>{var Mt=VP(),Ht=I(Mt),wn=v(I(Ht)),ot=v(Ht),Ue=v(I(ot)),Ke=v(ot),Ye=I(Ke);Ds(Ye,{size:17}),vt(wn,()=>d(Ge).label,o=>d(Ge).label=o),vt(Ue,()=>d(Ge).value,o=>d(Ge).value=o),ne("click",Ke,()=>d(se).customFields=d(se).customFields.filter((o,u)=>u!==d(Ut))),H(ee,Mt)});var Vt=v(vn,2);{var Dn=ee=>{var Ge=MP();H(ee,Ge)};fe(Vt,ee=>{d(se).customFields.length||ee(Dn)})}var nn=v(Wt,2);{var rn=ee=>{var Ge=mc(),Ut=Jn(Ge),Mt=Y(Ut,!0),Ht=v(Ut);t(Ht),de(()=>W(Mt,d(R))),H(ee,Ge)};fe(nn,ee=>{d(R)&&ee(rn)})}var yn=v(nn,2),He=I(yn),At=v(He),sn=I(At),Fn=v(sn);Na(Fn,{size:17}),de(()=>{W(Pe,d(wr)?"Editar item":d(a)==="employee"?"Cadastrar peça":"Novo item"),W(he,d(wr)?"Quantidade atual (movimentações)":"Quantidade inicial"),xe.disabled=d(wr),W(Le,`Imagens do item (${d(se).imageUrls.length+d(An).length}/6)`),W(pe,d(An).length?`${d(An).length} imagem(ns) selecionada(s)`:"Adicionar imagens"),ut.disabled=d(se).imageUrls.length+d(An).length>=6,At.disabled=d(E),W(sn,`${d(E)?"SALVANDO...":d(wr)?"SALVAR ALTERAÇÕES":d(a)==="employee"?"CADASTRAR PEÇA":"SALVAR ITEM"} `)}),ne("click",U,ee=>{ee.target===ee.currentTarget&&k(cr,!1)}),ne("click",Ie,()=>k(cr,!1)),po("submit",be,jl),vt($e,()=>d(se).name,ee=>d(se).name=ee),vt(pt,()=>d(se).code,ee=>d(se).code=ee),vt(Et,()=>d(se).category,ee=>d(se).category=ee),sh(Ct,()=>d(se).itemType,ee=>d(se).itemType=ee),sh(Ae,()=>d(se).unit,ee=>d(se).unit=ee),vt(xe,()=>d(se).quantity,ee=>d(se).quantity=ee),vt(Ot,()=>d(se).rackNumber,ee=>d(se).rackNumber=ee),vt(Er,()=>d(se).shelfNumber,ee=>d(se).shelfNumber=ee),vt(ct,()=>d(se).locationNote,ee=>d(se).locationNote=ee),vt(bt,()=>d(se).description,ee=>d(se).description=ee),ne("change",ut,ee=>{const Ge=Array.from(ee.currentTarget.files??[]);k(An,[...d(An),...Ge].slice(0,6-d(se).imageUrls.length),!0),ee.currentTarget.value=""}),ne("click",et,ao),ne("click",He,()=>k(cr,!1)),H(P,U)};fe(ho,P=>{d(cr)&&P(Ia)})}var Aa=v(ho,2);{var ec=P=>{var U=FP(),G=I(U),X=I(G),q=I(X),Ee=v(I(q)),Pe=Y(Ee,!0),Ie=v(q),ue=I(Ie);ji(ue,{size:20});var be=v(X,2),Te=I(be),rt=I(Te),$e=v(I(rt)),ke=v(rt),pt=v(I(ke)),wt=v(ke,2);{var Et=he=>{var xe=LP(),lt=v(I(xe));vt(lt,()=>d(kn).password,Ot=>d(kn).password=Ot),H(he,xe)};fe(wt,he=>{d(Es)&&he(Et)})}var Ft=v(wt,2),Ct=I(Ft),Tt=v(Ft),en=I(Tt),tn=v(Tt),Se=I(tn),qe=v(Te,2);{var Ae=he=>{var xe=mc(),lt=Jn(xe),Ot=Y(lt,!0),mn=v(lt);t(mn),de(()=>W(Ot,d(R))),H(he,xe)};fe(qe,he=>{d(R)&&he(Ae)})}var ie=v(qe,2),Ce=I(ie),Re=v(Ce),st=I(Re),at=v(st);Na(at,{size:17}),de(()=>{W(Pe,d(ws)?"Editar funcionário":"Novo funcionário"),pt.disabled=!d(Es),Re.disabled=d(E),W(st,`${d(E)?"SALVANDO...":"SALVAR FUNCIONÁRIO"} `)}),ne("click",U,he=>{he.target===he.currentTarget&&k(mi,!1)}),ne("click",Ie,()=>k(mi,!1)),po("submit",be,Cs),vt($e,()=>d(kn).name,he=>d(kn).name=he),vt(pt,()=>d(kn).matricula,he=>d(kn).matricula=he),sc(Ct,()=>d(kn).active,he=>d(kn).active=he),sc(en,()=>d(kn).canAdd,he=>d(kn).canAdd=he),sc(Se,()=>d(kn).canWithdraw,he=>d(kn).canWithdraw=he),ne("click",Ce,()=>k(mi,!1)),H(P,U)};fe(Aa,P=>{d(mi)&&P(ec)})}var Qu=v(Aa,2);{var Yu=P=>{var U=UP(),G=I(U),X=I(G),q=v(I(X)),Ee=I(q);ji(Ee,{size:20});var Pe=v(X,2),Ie=I(Pe),ue=I(Ie),be=Y(ue,!0),Te=v(ue),rt=Y(Te),$e=v(Ie,2),ke=I($e);let pt;var wt=I(ke);Qf(wt,{size:17});var Et=v(ke);let Ft;var Ct=I(Et);go(Ct,{size:17});var Tt=v($e,2),en=I(Tt),tn=v(I(en)),Se=v(en),qe=v(I(Se)),Ae=v(Tt,2);{var ie=xe=>{var lt=mc(),Ot=Jn(lt),mn=Y(Ot,!0),Er=v(Ot);t(Er),de(()=>W(mn,d(R))),H(xe,lt)};fe(Ae,xe=>{d(R)&&xe(ie)})}var Ce=v(Ae,2),Re=I(Ce),st=v(Re),at=I(st),he=v(at);Na(he,{size:17}),de(()=>{W(be,d(Yn).name),W(rt,`${d(Yn).code??""} · saldo ${d(Yn).quantity??""} ${d(Yn).unit??""}`),pt=En(ke,1,"",null,pt,{chosen:d(ur)==="withdrawal"}),Ft=En(Et,1,"",null,Ft,{chosen:d(ur)==="entry"}),st.disabled=d(E)||d(ur)==="withdrawal"&&d(zr)>d(Yn).quantity,W(at,`${d(E)?"REGISTRANDO...":"CONFIRMAR"} `)}),ne("click",U,xe=>{xe.target===xe.currentTarget&&k(Li,!1)}),ne("click",q,()=>k(Li,!1)),po("submit",Pe,ju),ne("click",ke,()=>k(ur,"withdrawal")),ne("click",Et,()=>k(ur,"entry")),vt(tn,()=>d(zr),xe=>k(zr,xe)),vt(qe,()=>d(Fi),xe=>k(Fi,xe)),ne("click",Re,()=>k(Li,!1)),H(P,U)};fe(Qu,P=>{d(Li)&&d(Yn)&&P(Yu)})}H(n,wa),Id()}Hg(["click","change"]);nT({immediate:!0});NE(qP,{target:document.getElementById("app")});

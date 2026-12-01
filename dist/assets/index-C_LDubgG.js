var zy=Object.defineProperty;var _f=n=>{throw TypeError(n)};var jy=(n,e,t)=>e in n?zy(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var xn=(n,e,t)=>jy(n,typeof e!="symbol"?e+"":e,t),$u=(n,e,t)=>e.has(n)||_f("Cannot "+t);var V=(n,e,t)=>($u(n,e,"read from private field"),t?t.call(n):e.get(n)),Oe=(n,e,t)=>e.has(n)?_f("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),Ae=(n,e,t,r)=>($u(n,e,"write to private field"),r?r.call(n,t):e.set(n,t),t),_e=(n,e,t)=>($u(n,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const xm=!1;var eu=Array.isArray,Hy=Array.prototype.indexOf,el=Array.prototype.includes,tu=Array.from,Lm=Object.defineProperty,js=Object.getOwnPropertyDescriptor,Wy=Object.getOwnPropertyDescriptors,Gy=Object.prototype,Ky=Array.prototype,Fm=Object.getPrototypeOf,vf=Object.isExtensible;function Aa(n){return typeof n=="function"}const ad=()=>{};function Qy(n){for(var e=0;e<n.length;e++)n[e]()}function Um(){var n,e,t=new Promise((r,i)=>{n=r,e=i});return{promise:t,resolve:n,reject:e}}function Yy(n,e,t=!1){return n===void 0?t?e():e:n}function yf(n,e){if(Array.isArray(n))return n;if(e===void 0||!(Symbol.iterator in n))return Array.from(n);const t=[];for(const r of n)if(t.push(r),t.length===e)break;return t}const zn=2,Bo=4,nu=8,ld=1<<24,Mr=16,$r=32,ls=64,fh=128,cd=256,Fr=512,_n=1024,Tt=2048,hr=4096,Qn=8192,qn=16384,ra=32768,Ic=1<<25,cs=65536,Ac=1<<17,$m=1<<18,ia=1<<19,Jy=1<<20,Xr=1<<25,bc=1<<21,Ro=1<<22,ts=1<<23,Co=Symbol("$state"),qm=Symbol("component"),Xy=Symbol("legacy props"),Zy=Symbol(""),cc=Symbol("attributes"),ph=Symbol("class"),mh=Symbol("style"),Na=Symbol("text"),uc=Symbol("form reset"),El=new class extends Error{constructor(){super(...arguments);xn(this,"name","StaleReactionError");xn(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Om;const ru=!!((Om=globalThis.document)!=null&&Om.contentType)&&globalThis.document.contentType.includes("xml"),ew=1,tw=2,Bm=4,nw=8,rw=16,iw=1,sw=2,zm={},on=Symbol("uninitialized"),jm="http://www.w3.org/1999/xhtml",ow="http://www.w3.org/2000/svg",aw="@attach";function lw(){console.warn("https://svelte.dev/e/derived_inert")}function cw(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function uw(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}let Hm=!1;function Wm(n){return n===this.v}function hw(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function Gm(n){return!hw(n,this.v)}function Km(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function dw(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function fw(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function pw(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function mw(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function gw(n){throw new Error("https://svelte.dev/e/effect_orphan")}function _w(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function vw(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function yw(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function ww(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Ew(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let Tw=!1;function Iw(n){let e=n.p;for(;e!==null&&e.c===null;)e=e.p;return(e==null?void 0:e.c)??null}function Aw(n,e){return n===null&&Km(),n.c??(n.c=new Map(Iw(n)||void 0))}let Bn=null;function zo(n){Bn=n}function bw(n){return Aw(Bn).get(n)}function ud(n,e=!1,t){Bn={p:Bn,i:!1,c:null,e:null,s:n,x:null,r:Ze,l:null}}function hd(n){var e=Bn,t=e.e;if(t!==null){e.e=null;for(var r of t)yg(r)}return e.i=!0,Bn=e.p,Qm(n)}function Qm(n={}){return Lm(n,qm,{value:!0}),n}function Ym(){return!0}let xs=[];function Jm(){var n=xs;xs=[],Qy(n)}function Zr(n){if(xs.length===0&&!ja){var e=xs;queueMicrotask(()=>{e===xs&&Jm()})}xs.push(n)}function Sw(){for(;xs.length>0;)Jm()}const Rw=-7169;function Kt(n,e){n.f=n.f&Rw|e}function dd(n){(n.f&Fr)!==0||n.deps===null?Kt(n,_n):Kt(n,hr)}function Xm(n,e){(n.f&Tt)!==0?e.set(n,Tt):(n.f&hr)!==0&&e.get(n)!==Tt&&e.set(n,hr),Kt(n,_n)}function Cw(n,e){if(e){const t=document.body;n.autofocus=!0,Zr(()=>{document.activeElement===t&&n.focus()})}}let wf=!1;function Pw(){wf||(wf=!0,document.addEventListener("reset",n=>{Promise.resolve().then(()=>{var e;if(!n.defaultPrevented)for(const t of n.target.elements)(e=t[uc])==null||e.call(t)})},{capture:!0}))}function sa(n){var e=be,t=Ze;Tr(null),ci(null);try{return n()}finally{Tr(e),ci(t)}}function fd(n,e,t,r=t){n.addEventListener(e,()=>sa(t));const i=n[uc];i?n[uc]=()=>{i(),r(!0)}:n[uc]=()=>r(!0),Pw()}function Zm(n,e,t,r){const i=iu;var s=n.filter(b=>!b.settled),a=e.map(i);if(t.length===0&&s.length===0){r(a);return}var l=Ze,c=kw(),h=s.length===1?s[0].promise:s.length>1?Promise.all(s.map(b=>b.promise)):null;function p(b){if((l.f&qn)===0){c();try{r([...a,...b])}catch(E){Jr(E,l)}Sc()}}var g=eg();if(t.length===0){h.then(()=>p([])).finally(g);return}function _(){Promise.all(t.map(b=>Nw(b))).then(p).catch(b=>Jr(b,l)).finally(g)}h?h.then(()=>{if((l.f&qn)!==0){g();return}c(),_(),Sc()}):_()}function kw(){var n=Ze,e=be,t=Bn,r=oe;return function(s=!0){ci(n),Tr(e),zo(t),s&&(n.f&qn)===0&&(r==null||r.activate(),r==null||r.apply())}}function Sc(n=!0){ci(null),Tr(null),zo(null),n&&(oe==null||oe.deactivate())}function eg(){var n=Ze,e=n.b,t=oe,r=!!(e!=null&&e.is_rendered());return e==null||e.update_pending_count(1,t),t.increment(r,n),()=>{e==null||e.update_pending_count(-1,t),t.decrement(r,n)}}function iu(n){var e=zn|Tt;return Ze!==null&&(Ze.f|=ia),{ctx:Bn,deps:null,effects:null,equals:Wm,f:e,fn:n,reactions:null,rv:0,v:on,wv:0,parent:Ze,ac:null}}const Da=Symbol("obsolete");function Nw(n,e,t){let r=Ze;r===null&&dw();var i=void 0,s=Qs(on),a=!be,l=new Set;return Gw(()=>{var b,E;var c=Ze,h=Um();i=h.promise;try{Promise.resolve(n()).then(h.resolve,O=>{O!==El&&h.reject(O)}).finally(Sc)}catch(O){h.reject(O),Sc()}var p=oe;if(a){if((c.f&ra)!==0)var g=eg();if((b=r.b)!=null&&b.is_rendered())(E=p.async_deriveds.get(c))==null||E.reject(Da);else for(const O of l.values())O.reject(Da);l.add(h),p.async_deriveds.set(c,h)}const _=(O,R=void 0)=>{g==null||g(),l.delete(h),R!==Da&&(p.activate(),R?(s.f|=ts,jo(s,R)):((s.f&ts)!==0&&(s.f^=ts),jo(s,O)),p.deactivate())};h.promise.then(_,O=>_(null,O||"unknown"))}),su(()=>{for(const c of l)c.reject(Da)}),new Promise(c=>{function h(p){function g(){p===i?c(s):h(i)}p.then(g,g)}h(i)})}function Pn(n){const e=iu(n);return bg(e),e}function Dw(n){const e=iu(n);return e.equals=Gm,e}function Ow(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)Dn(e[t])}}function pd(n){var e,t=Ze,r=n.parent;if(!us&&r!==null&&n.v!==on&&(r.f&(qn|Qn))!==0)return lw(),n.v;ci(r);try{Ow(n),e=Pg(n)}finally{ci(t)}return e}function tg(n){var e=pd(n);if(!n.equals(e)&&(n.wv=Rg(),(!(oe!=null&&oe.is_fork)||n.deps===null)&&(oe!==null?(oe.capture(n,e,!0),ns==null||ns.capture(n,e,!0)):n.v=e,n.deps===null))){Kt(n,_n);return}us||(Nn!==null?(_d()||oe!=null&&oe.is_fork)&&Nn.set(n,e):dd(n))}function Vw(n){var e;if(n.effects!==null)for(const t of n.effects)(t.teardown||t.ac)&&((e=t.teardown)==null||e.call(t),t.ac!==null&&sa(()=>{t.ac.abort(El),t.ac=null}),t.fn!==null&&(t.teardown=ad),tl(t,0),yd(t))}function ng(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&Ho(e)}let qu=null,go=null,oe=null,ns=null,Nn=null,gh=null,ja=!1,Bu=!1,Ha=null,hc=null;var Ef=0;let Mw=1;var xo,Lo,Fo,Ii,Uo,Ai,_l,Gr,Kr,$o,$s,Me,_h,rg,vh,Oa,yh,ig,sg,og,Eo,xw,Va;const Jc=class Jc{constructor(){Oe(this,Me);xn(this,"id",Mw++);xn(this,"started",!1);xn(this,"linked",!0);xn(this,"prev",null);xn(this,"next",null);xn(this,"async_deriveds",new Map);xn(this,"current",new Map);xn(this,"previous",new Map);Oe(this,xo,new Set);Oe(this,Lo,new Set);Oe(this,Fo,0);Oe(this,Ii,new Map);Oe(this,Uo,null);Oe(this,Ai,[]);Oe(this,_l,[]);Oe(this,Gr,new Map);Oe(this,Kr,new Map);Oe(this,$o,new Set);xn(this,"is_fork",!1);Oe(this,$s,!1);go===null?qu=go=this:(go.next=this,this.prev=go),go=this}skip_effect(e){V(this,Kr).has(e)||V(this,Kr).set(e,{d:[],m:[]}),V(this,$o).delete(e)}unskip_effect(e,t=r=>this.schedule(r)){var r=V(this,Kr).get(e);if(r){V(this,Kr).delete(e);for(var i of r.d)Kt(i,Tt),t(i);for(i of r.m)Kt(i,hr),t(i)}V(this,$o).add(e)}capture(e,t,r=!1){e.v!==on&&!this.previous.has(e)&&this.previous.set(e,e.v),(e.f&ts)===0&&(this.current.set(e,[t,r]),Nn==null||Nn.set(e,t)),this.is_fork||(e.v=t)}activate(){oe=this}deactivate(){oe=null,Nn=null}flush(){try{Bu=!0,oe=this,_e(this,Me,Oa).call(this)}finally{Ef=0,gh=null,Ha=null,hc=null,Bu=!1,oe=null,Nn=null,ei.clear()}}discard(){var e;for(const t of V(this,Lo))t(this);V(this,Lo).clear();for(const t of this.async_deriveds.values())t.reject(Da);_e(this,Me,Va).call(this),(e=V(this,Uo))==null||e.resolve()}register_created_effect(e){V(this,_l).push(e)}increment(e,t){if(Ae(this,Fo,V(this,Fo)+1),e){let r=V(this,Ii).get(t)??0;V(this,Ii).set(t,r+1)}}decrement(e,t){if(Ae(this,Fo,V(this,Fo)-1),e){let r=V(this,Ii).get(t)??0;r===1?V(this,Ii).delete(t):V(this,Ii).set(t,r-1)}V(this,$s)||(Ae(this,$s,!0),Zr(()=>{Ae(this,$s,!1),this.linked&&this.flush()}))}transfer_reactions(e){for(const[t,r]of e)this.add_dirty_reaction(t,r);e.clear()}add_dirty_reaction(e,t){(t===Tt||V(this,Gr).get(e)!==Tt)&&V(this,Gr).set(e,t)}oncommit(e){V(this,xo).add(e)}ondiscard(e){V(this,Lo).add(e)}settled(){return(V(this,Uo)??Ae(this,Uo,Um())).promise}static ensure(){if(oe===null){const e=oe=new Jc;!Bu&&!ja&&Zr(()=>{e.started||e.flush()})}return oe}apply(){{Nn=null;return}}schedule(e){var t;if(gh=e,(t=e.b)!=null&&t.is_pending&&(e.f&(Bo|nu|ld))!==0&&(e.f&ra)===0){e.b.defer_effect(e);return}V(this,Ai).push(e)}};xo=new WeakMap,Lo=new WeakMap,Fo=new WeakMap,Ii=new WeakMap,Uo=new WeakMap,Ai=new WeakMap,_l=new WeakMap,Gr=new WeakMap,Kr=new WeakMap,$o=new WeakMap,$s=new WeakMap,Me=new WeakSet,_h=function(){if(this.is_fork)return!0;for(const e of V(this,Ii).keys())if(!_e(this,Me,rg).call(this,e))return!0;return!1},rg=function(e){for(var t=e;t!==null;t=t.parent)if(V(this,Kr).has(t))return!0;return!1},vh=function(){var e=[];for(const s of V(this,Ai))if(!((s.f&qn)!==0||(s.f&(Tt|hr))===0)){for(var t=s,r=!1;t.parent!==null;){t=t.parent;var i=t.f;if((i&(ls|$r))!==0){if((i&_n)===0){r=!0;break}t.f^=_n}}r||e.push(t)}return Ae(this,Ai,[]),e},Oa=function(){var l,c,h,p;this.started=!0;for(const[g,_]of V(this,Gr))Kt(g,_),this.schedule(g);this.apply();for(var e=Ha=[],t=[],r=hc=[];V(this,Ai).length>0;){Ef++>1e3&&(_e(this,Me,Va).call(this),Fw());for(const g of _e(this,Me,vh).call(this))try{_e(this,Me,yh).call(this,g,e,t)}catch(_){throw cg(g),_e(this,Me,_h).call(this)||this.discard(),_}}if(oe=null,r.length>0){var i=Jc.ensure();for(const g of r)i.schedule(g)}if(Ha=null,hc=null,_e(this,Me,_h).call(this)){_e(this,Me,Eo).call(this,t),_e(this,Me,Eo).call(this,e);for(const[g,_]of V(this,Kr))lg(g,_);r.length>0&&_e(l=oe,Me,Oa).call(l);return}const s=_e(this,Me,ig).call(this);if(s){_e(this,Me,Eo).call(this,t),_e(this,Me,Eo).call(this,e),_e(c=s,Me,og).call(c,this);return}V(this,Gr).clear();for(const g of V(this,xo))g(this);V(this,xo).clear(),ns=this,Tf(t),Tf(e),ns=null,(h=V(this,Uo))==null||h.resolve();var a=oe;V(this,Fo)===0&&(V(this,Ai).length===0||a!==null)&&_e(this,Me,Va).call(this),a!==null&&(ei.clear(),_e(p=a,Me,Oa).call(p))},yh=function(e,t,r){e.f^=_n;for(var i=e.first;i!==null;){var s=i.f,a=(s&($r|ls))!==0,l=a&&(s&_n)!==0,c=l||(s&Qn)!==0||V(this,Kr).has(i);if(!c&&i.fn!==null){a?i.f^=_n:(s&Bo)!==0?t.push(i):Il(i)&&((s&Mr)!==0&&this.add_dirty_reaction(i,hr),Ho(i));var h=i.first;if(h!==null){i=h;continue}}for(;i!==null;){var p=i.next;if(p!==null){i=p;break}i=i.parent}}},ig=function(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&_e(this,Me,sg).call(this,e))return e;return null},sg=function(e){for(const[t,[,r]]of this.current)if(!r&&e.current.has(t))return!0;return!1},og=function(e){var r;for(const[i,s]of e.current)!this.previous.has(i)&&e.previous.has(i)&&this.previous.set(i,e.previous.get(i)),this.current.set(i,s);for(const[i,s]of e.async_deriveds){const a=this.async_deriveds.get(i);a&&s.promise.then(a.resolve).catch(a.reject)}e.async_deriveds.clear(),this.transfer_reactions(V(e,Gr));const t=i=>{var s=i.reactions;if(s!==null&&!((i.f&zn)!==0&&(i.f&(Tt|hr))===0))for(const c of s){var a=c.f;if((a&zn)!==0)t(c);else{var l=c;a&(Ro|Mr)&&!this.async_deriveds.has(l)&&(V(this,Gr).delete(l),Kt(l,Tt),this.schedule(l))}}};for(const i of this.current.keys())t(i);this.oncommit(()=>e.discard()),_e(r=e,Me,Va).call(r),oe=this,_e(this,Me,Oa).call(this)},Eo=function(e){for(var t=0;t<e.length;t+=1)Xm(e[t],V(this,Gr))},xw=function(){var g,_;for(let b=qu;b!==null;b=b.next){var e=b.id<this.id,t=[];for(const[E,[O,R]]of this.current){if(b.current.has(E)){var r=b.current.get(E)[0];if(e&&O!==r)b.current.set(E,[O,R]);else continue}t.push(E)}if(e)for(const[E,O]of this.async_deriveds){const R=b.async_deriveds.get(E);R&&O.promise.then(R.resolve).catch(R.reject)}var i=[...b.current.keys()].filter(E=>!b.current.get(E)[1]);if(!(!b.started||i.length===0)){var s=i.filter(E=>!this.current.has(E));if(s.length===0)e&&b.discard();else if(t.length>0){if(e)for(const E of V(this,$o))b.unskip_effect(E,O=>{var R;(O.f&(Mr|Ro))!==0?b.schedule(O):_e(R=b,Me,Eo).call(R,[O])});b.activate();var a=new Set,l=new Map;for(var c of t)ag(c,s,a,l);l=new Map;var h=[...b.current].filter(([E,O])=>{const R=this.current.get(E);return R?R[0]!==O[0]||R[1]!==O[1]:!0}).map(([E])=>E);if(h.length>0)for(const E of V(this,_l))(E.f&(qn|Qn|Ac))===0&&md(E,h,l)&&((E.f&(Ro|Mr))!==0?(Kt(E,Tt),b.schedule(E)):b.add_dirty_reaction(E,Tt));if(V(b,Ai).length>0&&!V(b,$s)){b.apply();for(var p of _e(g=b,Me,vh).call(g))_e(_=b,Me,yh).call(_,p,[],[])}b.deactivate()}}}},Va=function(){if(this.linked){var e=this.prev,t=this.next;e===null?qu=t:e.next=t,t===null?go=e:t.prev=e,this.linked=!1}};let Ks=Jc;function Lw(n){var e=ja,t=ns;ns=null,ja=!0;try{for(var r;;){if(Sw(),oe===null)return r;oe.flush()}}finally{ja=e,ns=t}}function Fw(){try{_w()}catch(n){Jr(n,gh)}}let Or=null;function Tf(n){var e=n.length;if(e!==0){for(var t=0;t<e;){var r=n[t++];if((r.f&(qn|Qn))===0&&Il(r)&&(Or=new Set,Ho(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Tg(r),(Or==null?void 0:Or.size)>0)){ei.clear();for(const i of Or){if((i.f&(qn|Qn))!==0)continue;const s=[i];let a=i.parent;for(;a!==null;)Or.has(a)&&(Or.delete(a),s.push(a)),a=a.parent;for(let l=s.length-1;l>=0;l--){const c=s[l];(c.f&(qn|Qn))===0&&Ho(c)}}Or.clear()}}Or=null}}function ag(n,e,t,r){if(!t.has(n)&&(t.add(n),n.reactions!==null))for(const i of n.reactions){const s=i.f;(s&zn)!==0?ag(i,e,t,r):(s&(Ro|Mr))!==0&&(s&Tt)===0&&md(i,e,r)&&(Kt(i,Tt),gd(i))}}function md(n,e,t){const r=t.get(n);if(r!==void 0)return r;if(n.deps!==null)for(const i of n.deps){if(el.call(e,i))return!0;if((i.f&zn)!==0&&md(i,e,t))return t.set(i,!0),!0}return t.set(n,!1),!1}function gd(n){oe.schedule(n)}function lg(n,e){if(!((n.f&$r)!==0&&(n.f&_n)!==0)){(n.f&Tt)!==0?e.d.push(n):(n.f&hr)!==0&&e.m.push(n),Kt(n,_n);for(var t=n.first;t!==null;)lg(t,e),t=t.next}}function cg(n){Kt(n,_n);for(var e=n.first;e!==null;)cg(e),e=e.next}let Rc=new Set;const ei=new Map;let ug=!1;function Qs(n,e){var t={f:0,v:n,reactions:null,equals:Wm,rv:0,wv:0};return t}function ne(n,e){const t=Qs(n);return bg(t),t}function Uw(n,e=!1,t=!0){const r=Qs(n);return e||(r.equals=Gm),r}function P(n,e,t=!1){be!==null&&(!xr||(be.f&Ac)!==0)&&Ym()&&(be.f&(zn|Mr|Ro|Ac))!==0&&(ti===null||!ti.has(n))&&ww();let r=t?lr(e):e;return jo(n,r,hc)}var Ms=null,wh=0;function jo(n,e,t=null){if(!n.equals(e)){us?ei.set(n,e):ei.has(n)||ei.set(n,n.v);var r=Ks.ensure();if(r.capture(n,e),(n.f&zn)!==0){const i=n;(n.f&Tt)!==0&&pd(i),Nn===null&&dd(i)}n.wv=Rg(),Ms=null,wh=0,hg(n,Tt,t),Ms=null,Ze!==null&&(Ze.f&_n)!==0&&(Ze.f&($r|ls))===0&&(mr===null?Yw([n]):mr.push(n)),!r.is_fork&&Rc.size>0&&!ug&&$w()}return e}function $w(){ug=!1;for(const n of Rc){(n.f&_n)!==0&&Kt(n,hr);let e;try{e=Il(n)}catch{e=!0}e&&Ho(n)}Rc.clear()}function Wa(n){P(n,n.v+1)}function hg(n,e,t){var r=n.reactions;if(r!==null){var i=r.length;if(wh+=i,wh>1e5&&Ms===null&&(Ms=new Set),Ms!==null){if(Ms.has(n))return;Ms.add(n)}for(var s=0;s<i;s++){var a=r[s],l=a.f,c=(l&Tt)===0;if(c&&Kt(a,e),(l&Ac)!==0)Rc.add(a);else if((l&zn)!==0){var h=a;Nn==null||Nn.delete(h),hg(h,hr,t)}else if(c){var p=a;(l&Mr)!==0&&Or!==null&&Or.add(p),t!==null?t.push(p):gd(p)}}}}function lr(n){if(typeof n!="object"||n===null||Co in n||qm in n)return n;const e=Fm(n);if(e!==Gy&&e!==Ky)return n;var t=new Map,r=eu(n),i=ne(0),s=Ws,a=l=>{if(Ws===s)return l();var c=be,h=Ws;Tr(null),Sf(s);var p=l();return Tr(c),Sf(h),p};return r&&t.set("length",ne(n.length)),new Proxy(n,{defineProperty(l,c,h){(!("value"in h)||h.configurable===!1||h.enumerable===!1||h.writable===!1)&&vw();var p=t.get(c);return p===void 0?a(()=>{var g=ne(h.value);return t.set(c,g),g}):P(p,h.value,!0),!0},deleteProperty(l,c){var h=t.get(c);if(h===void 0){if(c in l){const p=a(()=>ne(on));t.set(c,p),Wa(i)}}else P(h,on),Wa(i);return!0},get(l,c,h){var b;if(c===Co)return n;var p=t.get(c),g=c in l;if(p===void 0&&(!g||(b=js(l,c))!=null&&b.writable)&&(p=a(()=>{var E=lr(g?l[c]:on),O=ne(E);return O}),t.set(c,p)),p!==void 0){var _=f(p);return _===on?void 0:_}return Reflect.get(l,c,h)},getOwnPropertyDescriptor(l,c){var _;(_=this.has)==null||_.call(this,l,c);var h=Reflect.getOwnPropertyDescriptor(l,c),p=t.get(c);if(p!==void 0){var g=f(p);if(g===on)return;if(h&&"value"in h)h.value=g;else return{enumerable:!0,configurable:!0,value:g,writable:!0}}return h},has(l,c){var _;if(c===Co)return!0;var h=t.get(c),p=h!==void 0&&h.v!==on||Reflect.has(l,c);if(h!==void 0||(Ze!==null||be!==null)&&(!p||(_=js(l,c))!=null&&_.writable)){h===void 0&&(h=a(()=>{var b=p?lr(l[c]):on,E=ne(b);return E}),t.set(c,h));var g=f(h);if(g===on)return!1}return p},set(l,c,h,p){var z;var g=t.get(c),_=c in l;if(r&&c==="length")for(var b=h;b<g.v;b+=1){var E=t.get(b+"");E!==void 0?P(E,on):b in l&&(E=a(()=>ne(on)),t.set(b+"",E))}if(g===void 0)(!_||(z=js(l,c))!=null&&z.writable)&&(g=a(()=>ne(void 0)),P(g,lr(h)),t.set(c,g));else{_=g.v!==on;var O=a(()=>lr(h));P(g,O)}var R=Reflect.getOwnPropertyDescriptor(l,c);if(R!=null&&R.set&&R.set.call(p,h),!_){if(r&&typeof c=="string"){var L=t.get("length"),$=Number(c);Number.isInteger($)&&$>=L.v&&P(L,$+1)}Wa(i)}return!0},ownKeys(l){f(i);var c=Reflect.ownKeys(l).filter(g=>{var _=t.get(g);return _===void 0||_.v!==on});for(var[h,p]of t)p.v!==on&&!(h in l)&&c.push(h);return c},setPrototypeOf(){yw()}})}function If(n){try{if(n!==null&&typeof n=="object"&&Co in n)return n[Co]}catch{}return n}function dg(n,e){return Object.is(If(n),If(e))}var Af,fg,pg,mg,gg;function qw(){if(Af===void 0){Af=window,fg=document,pg=/Firefox/.test(navigator.userAgent);var n=Element.prototype,e=Node.prototype,t=Text.prototype;mg=js(e,"firstChild").get,gg=js(e,"nextSibling").get,vf(n)&&(n[ph]=void 0,n[cc]=null,n[mh]=void 0,n.__e=void 0),vf(t)&&(t[Na]=void 0)}}function Ur(n=""){return document.createTextNode(n)}function Ys(n){return mg.call(n)}function Tl(n){return gg.call(n)}function A(n,e){return Ys(n)}function ir(n,e=!1){{var t=Ys(n);return t instanceof Comment&&t.data===""?Tl(t):t}}function Q(n,e=!1){return Ys(n)}function y(n,e=1,t=!1){let r=n;for(;e--;)r=Tl(r);return r}function Bw(n){n.textContent=""}function _g(){return!1}function vg(n,e,t){return e==null||e===jm?t?document.createElement(n,{is:t}):document.createElement(n):t?document.createElementNS(e,n,{is:t}):document.createElementNS(e,n)}function zw(n){var e=Ze;if(e===null)return be.f|=ts,n;if((e.f&ra)===0&&(e.f&Bo)===0)throw n;Jr(n,e)}function Jr(n,e){if(n===zm)throw n;if(!(e!==null&&(e.f&qn)!==0)){for(;e!==null;){if((e.f&fh)!==0&&(e.f&(qn|Ic))===0){if((e.f&ra)===0)throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function jw(n){Ze===null&&(be===null&&gw(),mw()),us&&pw()}function Hw(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function hi(n,e){var t=Ze;t!==null&&(t.f&Qn)!==0&&(n|=Qn);var r={ctx:Bn,deps:null,nodes:null,f:n|Tt|Fr,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null};oe==null||oe.register_created_effect(r);var i=r;if((n&Bo)!==0)Ha!==null?Ha.push(r):Ks.ensure().schedule(r);else if(e!==null){try{Ho(r)}catch(a){throw Dn(r),a}i.deps===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&ia)===0&&(i=i.first,(n&Mr)!==0&&(n&cs)!==0&&i!==null&&(i.f|=cs))}if(i!==null&&(i.parent=t,t!==null&&Hw(i,t),be!==null&&(be.f&zn)!==0&&(n&ls)===0)){var s=be;(s.effects??(s.effects=[])).push(i)}return r}function _d(){return be!==null&&!xr}function su(n){const e=hi(nu,null);return Kt(e,_n),e.teardown=n,e}function Eh(n){jw();var e=Ze.f,t=!be&&(e&$r)!==0&&Bn!==null&&!Bn.i;if(t){var r=Bn;(r.e??(r.e=[])).push(n)}else return yg(n)}function yg(n){return hi(Bo|Jy,n)}function Ww(n){Ks.ensure();const e=hi(ls|ia,n);return(t={})=>new Promise(r=>{t.outro?Hs(e,()=>{Dn(e),r(void 0)}):(Dn(e),r(void 0))})}function ou(n){return hi(Bo,n)}function Gw(n){return hi(Ro|ia,n)}function vd(n,e=0){return hi(nu|e,n)}function ve(n,e=[],t=[],r=[]){Zm(r,e,t,i=>{hi(nu,()=>{n(...i.map(f))})})}function oa(n,e=0){var t=hi(Mr|e,n);return t}function wg(n,e=0){var t=hi(ld|e,n);return t}function Kn(n){return hi($r|ia,n)}function Eg(n){var e=n.teardown;if(e!==null){const t=us,r=be;bf(!0),Tr(null);try{e.call(null)}catch(i){Jr(i,n.parent)}finally{bf(t),Tr(r)}}}function yd(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){const i=t.ac;i!==null&&sa(()=>{i.abort(El)});var r=t.next;(t.f&ls)!==0?t.parent=null:Dn(t,e),t=r}}function Kw(n){for(var e=n.first;e!==null;){var t=e.next;(e.f&$r)===0&&Dn(e),e=t}}function Dn(n,e=!0){var t=!1;(e||(n.f&$m)!==0)&&n.nodes!==null&&n.nodes.end!==null&&(Qw(n.nodes.start,n.nodes.end),t=!0),n.f|=Ic,yd(n,e&&!t),tl(n,0);var r=n.nodes&&n.nodes.t;if(r!==null)for(const s of r)s.stop();Eg(n),n.f^=Ic,n.f|=qn;var i=n.parent;i!==null&&i.first!==null&&Tg(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.fn=n.nodes=n.ac=n.b=null}function Qw(n,e){for(;n!==null;){var t=n===e?null:Tl(n);n.remove(),n=t}}function Tg(n){var e=n.parent,t=n.prev,r=n.next;t!==null&&(t.next=r),r!==null&&(r.prev=t),e!==null&&(e.first===n&&(e.first=r),e.last===n&&(e.last=t))}function Hs(n,e,t=!0){var r=[];n.f|=cd,Ig(n,r,!0);var i=()=>{t&&Dn(n),e&&e()},s=r.length;if(s>0){var a=()=>--s||i();for(var l of r)l.out(a)}else i()}function Ig(n,e,t){if((n.f&Qn)===0){n.f^=Qn;var r=n.nodes&&n.nodes.t;if(r!==null)for(const l of r)(l.is_global||t)&&e.push(l);for(var i=n.first;i!==null;){var s=i.next;if((i.f&ls)===0){var a=(i.f&cs)!==0||(i.f&$r)!==0&&(n.f&Mr)!==0;Ig(i,e,a?t:!1)}i=s}}}function Cc(n){n.f&=~cd,Ag(n,!0)}function Ag(n,e){if((n.f&cd)===0&&(n.f&Qn)!==0){n.f^=Qn,(n.f&_n)===0&&(Kt(n,Tt),Ks.ensure().schedule(n));for(var t=n.first;t!==null;){var r=t.next,i=(t.f&cs)!==0||(t.f&$r)!==0;Ag(t,i?e:!1),t=r}var s=n.nodes&&n.nodes.t;if(s!==null)for(const a of s)(a.is_global||e)&&a.in()}}function wd(n,e){if(n.nodes)for(var t=n.nodes.start,r=n.nodes.end;t!==null;){var i=t===r?null:Tl(t);e.append(t),t=i}}let us=!1;function bf(n){us=n}let be=null,xr=!1;function Tr(n){be=n}let Ze=null;function ci(n){Ze=n}let ti=null;function bg(n){be!==null&&((be.f&bc)!==0||(be.f&zn)!==0)&&(ti??(ti=new Set)).add(n)}let er=null,cr=0,mr=null;function Yw(n){mr=n}let Sg=1,Ls=0,Ws=Ls;function Sf(n){Ws=n}function Rg(){return++Sg}function Il(n){var e=n.f;if((e&Tt)!==0)return!0;if((e&hr)!==0){for(var t=n.deps,r=t.length,i=0;i<r;i++){var s=t[i];if(Il(s)&&tg(s),s.wv>n.wv)return!0}(e&Fr)!==0&&Nn===null&&Kt(n,_n)}return!1}function Cg(n,e,t=!0){var r=n.reactions;if(r!==null&&!(ti!==null&&ti.has(n)))for(var i=0;i<r.length;i++){var s=r[i];(s.f&zn)!==0?Cg(s,e,!1):e===s&&(t?Kt(s,Tt):(s.f&_n)!==0&&Kt(s,hr),gd(s))}}function Pg(n){var e=er,t=cr,r=mr,i=be,s=ti,a=Bn,l=xr,c=Ws,h=n.f;er=null,cr=0,mr=null,be=(h&($r|ls))===0?n:null,ti=null,zo(n.ctx),xr=!1,Ws=++Ls,n.ac!==null&&(sa(()=>{n.ac.abort(El)}),n.ac=null);try{n.f|=bc;var p=n.fn,g=p();n.f|=ra;var _=Rf(n);if(Ym()&&mr!==null&&!xr&&_!==null&&(n.f&(zn|hr|Tt))===0)for(var b=0;b<mr.length;b++)Cg(mr[b],n);if(i!==null&&i!==n){if(Ls++,i.deps!==null)for(let E=0;E<t;E+=1)i.deps[E].rv=Ls;if(e!==null)for(const E of e)E.rv=Ls;mr!==null&&(r===null?r=mr:r.push(...mr))}return(n.f&ts)!==0&&(n.f^=ts),g}catch(E){return Rf(n),zw(E)}finally{n.f^=bc,er=e,cr=t,mr=r,be=i,ti=s,zo(a),xr=l,Ws=c}}function Rf(n){var i;var e=n.deps,t=oe==null?void 0:oe.is_fork;if(er!==null){var r;if(t||tl(n,cr),e!==null&&cr>0)for(e.length=cr+er.length,r=0;r<er.length;r++)e[cr+r]=er[r];else n.deps=e=er;if(_d()&&(n.f&Fr)!==0)for(r=cr;r<e.length;r++)((i=e[r]).reactions??(i.reactions=[])).push(n)}else!t&&e!==null&&cr<e.length&&(tl(n,cr),e.length=cr);return e}function Jw(n,e){let t=e.reactions;if(t!==null){var r=Hy.call(t,n);if(r!==-1){var i=t.length-1;i===0?t=e.reactions=null:(t[r]=t[i],t.pop())}}if(t===null&&(e.f&zn)!==0&&(er===null||!el.call(er,e))){var s=e;(s.f&Fr)!==0&&(s.f^=Fr),s.v!==on&&dd(s),s.ac!==null&&sa(()=>{s.ac.abort(El),s.ac=null,Kt(s,Tt)}),Vw(s),tl(s,0)}}function tl(n,e){var t=n.deps;if(t!==null)for(var r=e;r<t.length;r++)Jw(n,t[r])}function Ho(n){var e=n.f;if((e&qn)===0){Kt(n,_n);var t=Ze;Ze=n;try{(e&(Mr|ld))!==0?Kw(n):yd(n),Eg(n);var r=Pg(n);n.teardown=typeof r=="function"?r:null,n.wv=Sg;var i;xm&&Tw&&(n.f&Tt)!==0&&n.deps}finally{Ze=t}}}async function Xw(){await Promise.resolve(),Lw()}function f(n){var e=n.f,t=(e&zn)!==0;if(be!==null&&!xr){var r=Ze!==null&&(Ze.f&qn)!==0;if(!r&&(ti===null||!ti.has(n))){var i=be.deps;if((be.f&bc)!==0)n.rv<Ls&&(n.rv=Ls,er===null&&i!==null&&i[cr]===n?cr++:er===null?er=[n]:er.push(n));else{be.deps??(be.deps=[]),el.call(be.deps,n)||be.deps.push(n);var s=n.reactions;s===null?n.reactions=[be]:el.call(s,be)||s.push(be)}}}if(us&&ei.has(n))return ei.get(n);if(t){var a=n;if(us){var l=a.v;return((a.f&_n)===0&&a.reactions!==null||Ng(a))&&(l=pd(a)),ei.set(a,l),l}var c=(a.f&Fr)===0&&!xr&&be!==null&&(be.f&Fr)!==0,h=(a.f&ra)===0;Il(a)&&(c&&(a.f|=Fr),tg(a)),c&&!h&&(ng(a),kg(a))}if(Nn!=null&&Nn.has(n))return Nn.get(n);if((n.f&ts)!==0)throw n.v;return n.v}function kg(n){if(n.f|=Fr,n.deps!==null)for(const t of n.deps){var e=t.reactions;e===null?t.reactions=[n]:el.call(e,n)||e.push(n),(t.f&zn)!==0&&(t.f&Fr)===0&&(ng(t),kg(t))}}function Ng(n){if(n.v===on)return!0;if(n.deps===null)return!1;for(const e of n.deps)if(ei.has(e)||(e.f&zn)!==0&&Ng(e))return!0;return!1}function au(n){var e=xr;try{return xr=!0,n()}finally{xr=e}}function Zw(n){return n.endsWith("capture")&&n!=="gotpointercapture"&&n!=="lostpointercapture"}const eE=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function tE(n){return eE.includes(n)}const nE={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function rE(n){return n=n.toLowerCase(),nE[n]??n}const iE=["touchstart","touchmove"];function sE(n){return iE.includes(n)}const Fs=Symbol("events"),Dg=new Set,Th=new Set;function Og(n,e,t,r={}){function i(s){if(r.capture||Ih.call(e,s),!s.cancelBubble)return sa(()=>t==null?void 0:t.call(this,s))}return n.startsWith("pointer")||n.startsWith("touch")||n==="wheel"?(i.__removed=!1,Zr(()=>{i.__removed||e.addEventListener(n,i,r)})):e.addEventListener(n,i,r),i}function _o(n,e,t,r,i){var s={capture:r,passive:i},a=Og(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&su(()=>{a.__removed=!0,e.removeEventListener(n,a,s)})}function se(n,e,t){(e[Fs]??(e[Fs]={}))[n]=t}function Vg(n){for(var e=0;e<n.length;e++)Dg.add(n[e]);for(var t of Th)t(n)}let zu=null,ju=!1;function Ih(n){var O,R;var e=this,t=e.ownerDocument,r=n.type,i=((O=n.composedPath)==null?void 0:O.call(n))||[],s=i[0]||n.target;zu=n,ju||(ju=!0,setTimeout(()=>{ju=!1,zu=null}));var a=0,l=zu===n&&n[Fs];if(l){var c=i.indexOf(l);if(c!==-1&&(e===document||e===window)){n[Fs]=e;return}var h=i.indexOf(e);if(h===-1)return;c<=h&&(a=c)}if(s=i[a]||n.target,s!==e){Lm(n,"currentTarget",{configurable:!0,get(){return s||t}});var p=be,g=Ze;Tr(null),ci(null);try{for(var _,b=[];s!==null&&s!==e;){try{var E=(R=s[Fs])==null?void 0:R[r];E!=null&&(!s.disabled||n.target===s)&&E.call(s,n)}catch(L){_?b.push(L):_=L}if(n.cancelBubble)break;a++,s=a<i.length?i[a]:null}if(_){for(let L of b)queueMicrotask(()=>{throw L});throw _}}finally{n[Fs]=e,delete n.currentTarget,Tr(p),ci(g)}}}var Vm;const Hu=((Vm=globalThis==null?void 0:globalThis.window)==null?void 0:Vm.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function oE(n){return(Hu==null?void 0:Hu.createHTML(n))??n}function Mg(n){var e=vg("template");return e.innerHTML=oE(n.replaceAll("<!>","<!---->")),e.content}function Wo(n,e){var t=Ze;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function K(n,e){var t=(e&iw)!==0,r=(e&sw)!==0,i,s=!n.startsWith("<!>");return()=>{i===void 0&&(i=Mg(s?n:"<!>"+n),t||(i=Ys(i)));var a=r||pg?document.importNode(i,!0):i.cloneNode(!0);if(t){var l=Ys(a),c=a.lastChild;Wo(l,c)}else Wo(a,a);return a}}function aE(n,e,t="svg"){var r=!n.startsWith("<!>"),i=`<${t}>${r?n:"<!>"+n}</${t}>`,s;return()=>{if(!s){var a=Mg(i),l=Ys(a);s=Ys(l)}var c=s.cloneNode(!0);return Wo(c,c),c}}function lE(n,e){return aE(n,e,"svg")}function cE(n=""){{var e=Ur(n+"");return Wo(e,e),e}}function xg(){var n=document.createDocumentFragment(),e=document.createComment(""),t=Ur();return n.append(e,t),Wo(e,t),n}function H(n,e){n!==null&&n.before(e)}function uE(n){let e=0,t=Qs(0),r;return()=>{_d()&&(f(t),vd(()=>(e===0&&(r=au(()=>n(()=>Wa(t)))),e+=1,()=>{Zr(()=>{e-=1,e===0&&(r==null||r(),r=void 0,Wa(t))})})))}}var hE=cs|ia;function dE(n,e,t,r){new fE(n,e,t,r)}var gr,od,_r,qs,Un,sr,Gn,or,Qr,Bs,Zi,qo,vl,bi,Xc,qe,pE,mE,Ah,Gi,gE,bh,Ma,dc,Sh,Rh;class fE{constructor(e,t,r,i){Oe(this,qe);xn(this,"parent");xn(this,"is_pending",!1);xn(this,"transform_error");Oe(this,gr);Oe(this,od,null);Oe(this,_r);Oe(this,qs);Oe(this,Un);Oe(this,sr,null);Oe(this,Gn,null);Oe(this,or,null);Oe(this,Qr,null);Oe(this,Bs,0);Oe(this,Zi,0);Oe(this,qo,!1);Oe(this,vl,new Map);Oe(this,bi,null);Oe(this,Xc,uE(()=>(Ae(this,bi,Qs(V(this,Bs))),()=>{Ae(this,bi,null)})));var s;Ae(this,gr,e),Ae(this,_r,t),Ae(this,qs,a=>{var l=Ze;l.b=this,l.f|=fh,r(a)}),this.parent=Ze.b,this.transform_error=i??((s=this.parent)==null?void 0:s.transform_error)??(a=>a),Ae(this,Un,oa(()=>{_e(this,qe,bh).call(this)},hE))}defer_effect(e){Xm(e,V(this,vl))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!V(this,_r).pending}update_pending_count(e,t){_e(this,qe,Sh).call(this,e,t),Ae(this,Bs,V(this,Bs)+e),!(!V(this,bi)||V(this,qo))&&(Ae(this,qo,!0),Zr(()=>{Ae(this,qo,!1),V(this,bi)&&jo(V(this,bi),V(this,Bs))}))}get_effect_pending(){return V(this,Xc).call(this),f(V(this,bi))}error(e){if(e===zm||!V(this,_r).onerror&&!V(this,_r).failed)throw e;oe!=null&&oe.is_fork?(V(this,sr)&&oe.skip_effect(V(this,sr)),V(this,Gn)&&oe.skip_effect(V(this,Gn)),V(this,or)&&oe.skip_effect(V(this,or)),oe.oncommit(()=>{_e(this,qe,Gi).call(this)||_e(this,qe,Rh).call(this,e)})):_e(this,qe,Rh).call(this,e)}}gr=new WeakMap,od=new WeakMap,_r=new WeakMap,qs=new WeakMap,Un=new WeakMap,sr=new WeakMap,Gn=new WeakMap,or=new WeakMap,Qr=new WeakMap,Bs=new WeakMap,Zi=new WeakMap,qo=new WeakMap,vl=new WeakMap,bi=new WeakMap,Xc=new WeakMap,qe=new WeakSet,pE=function(){try{Ae(this,sr,Kn(()=>V(this,qs).call(this,V(this,gr))))}catch(e){this.error(e)}},mE=function(e){const t=V(this,_r).failed,{reset:r,invoke_onerror:i}=_e(this,qe,Ah).call(this,e);Zr(i),t&&Ae(this,or,Kn(()=>{t(V(this,gr),()=>e,()=>r)}))},Ah=function(e){var t=!1,r=!1;const i=()=>{if(!_e(this,qe,Gi).call(this)){if(t){uw();return}t=!0,r&&Ew(),V(this,or)!==null&&Hs(V(this,or),()=>{Ae(this,or,null)}),_e(this,qe,dc).call(this,()=>{_e(this,qe,bh).call(this)})}};return{reset:i,invoke_onerror:()=>{var a,l;if(!_e(this,qe,Gi).call(this))try{r=!0,(l=(a=V(this,_r)).onerror)==null||l.call(a,e,i),r=!1}catch(c){Jr(c,V(this,Un)&&V(this,Un).parent)}}}},Gi=function(){return(V(this,Un).f&(qn|Ic))!==0},gE=function(){const e=V(this,_r).pending;e&&(this.is_pending=!0,Ae(this,Gn,Kn(()=>e(V(this,gr)))),Zr(()=>{if(!_e(this,qe,Gi).call(this)){var t=Ae(this,Qr,document.createDocumentFragment()),r=Ur(),i=!1;if(t.append(r),Ae(this,sr,_e(this,qe,dc).call(this,()=>{try{return Kn(()=>V(this,qs).call(this,r))}catch(s){try{this.error(s),i=!0}catch(a){Jr(a,V(this,Un).parent)}return null}})),V(this,sr)===null){Ae(this,Qr,null),i&&_e(this,qe,Ma).call(this,oe);return}V(this,Zi)===0&&(V(this,gr).before(t),Ae(this,Qr,null),Hs(V(this,Gn),()=>{Ae(this,Gn,null)}),_e(this,qe,Ma).call(this,oe))}}))},bh=function(){try{if(this.is_pending=this.has_pending_snippet(),Ae(this,Zi,0),Ae(this,Bs,0),Ae(this,sr,Kn(()=>{V(this,qs).call(this,V(this,gr))})),V(this,Zi)>0){var e=Ae(this,Qr,document.createDocumentFragment());wd(V(this,sr),e);const t=V(this,_r).pending;Ae(this,Gn,Kn(()=>t(V(this,gr))))}else _e(this,qe,Ma).call(this,oe)}catch(t){this.error(t)}},Ma=function(e){this.is_pending=!1,e.transfer_reactions(V(this,vl))},dc=function(e){var t=Ze,r=be,i=Bn;ci(V(this,Un)),Tr(V(this,Un)),zo(V(this,Un).ctx);try{return Ks.ensure(),e()}finally{ci(t),Tr(r),zo(i)}},Sh=function(e,t){var r;if(!this.has_pending_snippet()){this.parent&&_e(r=this.parent,qe,Sh).call(r,e,t);return}Ae(this,Zi,V(this,Zi)+e),V(this,Zi)===0&&(_e(this,qe,Ma).call(this,t),V(this,Gn)&&Hs(V(this,Gn),()=>{Ae(this,Gn,null)}),V(this,Qr)&&(V(this,gr).before(V(this,Qr)),Ae(this,Qr,null)))},Rh=function(e){V(this,sr)&&(Dn(V(this,sr)),Ae(this,sr,null)),V(this,Gn)&&(Dn(V(this,Gn)),Ae(this,Gn,null)),V(this,or)&&(Dn(V(this,or)),Ae(this,or,null));let t=V(this,_r).failed;const r=i=>{if(_e(this,qe,Gi).call(this))return;const{reset:s,invoke_onerror:a}=_e(this,qe,Ah).call(this,i);a(),t&&!_e(this,qe,Gi).call(this)&&Ae(this,or,_e(this,qe,dc).call(this,()=>{try{return Kn(()=>{var l=Ze;l.b=this,l.f|=fh,t(V(this,gr),()=>i,()=>s)})}catch(l){return Jr(l,V(this,Un).parent),null}}))};Zr(()=>{if(!_e(this,qe,Gi).call(this)){var i;try{i=this.transform_error(e)}catch(s){Jr(s,V(this,Un)&&V(this,Un).parent);return}i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(r,s=>Jr(s,V(this,Un)&&V(this,Un).parent)):r(i)}})};function j(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[Na]??(n[Na]=n.nodeValue))&&(n[Na]=t,n.nodeValue=`${t}`)}function _E(n,e){return vE(n,e)}const Ql=new Map;function vE(n,{target:e,anchor:t,props:r={},events:i,context:s,intro:a=!0,transformError:l}){qw();var c=void 0,h=Ww(()=>{var p=t??e.appendChild(Ur());dE(p,{pending:()=>{}},b=>{ud({});var E=Bn;s&&(E.c=s),i&&(r.$$events=i),c=n(b,r)||Qm(),hd()},l);var g=new Set,_=b=>{for(var E=0;E<b.length;E++){var O=b[E];if(!g.has(O)){g.add(O);var R=sE(O);for(const z of[e,document]){var L=Ql.get(z);L===void 0&&(L=new Map,Ql.set(z,L));var $=L.get(O);$===void 0?(z.addEventListener(O,Ih,{passive:R}),L.set(O,1)):L.set(O,$+1)}}}};return _(tu(Dg)),Th.add(_),()=>{var R;for(var b of g)for(const L of[e,document]){var E=Ql.get(L),O=E.get(b);--O==0?(L.removeEventListener(b,Ih),E.delete(b),E.size===0&&Ql.delete(L)):E.set(b,O)}Th.delete(_),p!==t&&((R=p.parentNode)==null||R.removeChild(p))}});return yE.set(c,h),c}let yE=new WeakMap;var Vr,Yr,ar,zs,yl,wl,Zc;class Ed{constructor(e,t=!0){xn(this,"anchor");Oe(this,Vr,new Map);Oe(this,Yr,new Map);Oe(this,ar,new Map);Oe(this,zs,new Set);Oe(this,yl,!0);Oe(this,wl,e=>{if(V(this,Vr).has(e)){var t=V(this,Vr).get(e),r=V(this,Yr).get(t);if(r)Cc(r),V(this,zs).delete(t);else{var i=V(this,ar).get(t);i&&(Cc(i.effect),V(this,Yr).set(t,i.effect),V(this,ar).delete(t),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),r=i.effect)}for(const[s,a]of V(this,Vr)){if(V(this,Vr).delete(s),s===e)break;const l=V(this,ar).get(a);l&&(Dn(l.effect),V(this,ar).delete(a))}for(const[s,a]of V(this,Yr)){if(s===t||V(this,zs).has(s))continue;const l=()=>{if(Array.from(V(this,Vr).values()).includes(s)){var h=document.createDocumentFragment();wd(a,h),h.append(Ur()),V(this,ar).set(s,{effect:a,fragment:h})}else Dn(a);V(this,zs).delete(s),V(this,Yr).delete(s)};V(this,yl)||!r?(V(this,zs).add(s),Hs(a,l,!1)):l()}}});Oe(this,Zc,e=>{V(this,Vr).delete(e);const t=Array.from(V(this,Vr).values());for(const[r,i]of V(this,ar))t.includes(r)||(Dn(i.effect),V(this,ar).delete(r))});this.anchor=e,Ae(this,yl,t)}ensure(e,t){var r=oe,i=_g();if(t&&!V(this,Yr).has(e)&&!V(this,ar).has(e))if(i){var s=document.createDocumentFragment(),a=Ur();s.append(a),V(this,ar).set(e,{effect:Kn(()=>t(a)),fragment:s})}else V(this,Yr).set(e,Kn(()=>t(this.anchor)));if(V(this,Vr).set(r,e),i){for(const[l,c]of V(this,Yr))l===e?r.unskip_effect(c):r.skip_effect(c);for(const[l,c]of V(this,ar))l===e?r.unskip_effect(c.effect):r.skip_effect(c.effect);r.oncommit(V(this,wl)),r.ondiscard(V(this,Zc))}else V(this,wl).call(this,r)}}Vr=new WeakMap,Yr=new WeakMap,ar=new WeakMap,zs=new WeakMap,yl=new WeakMap,wl=new WeakMap,Zc=new WeakMap;function me(n,e,t=!1){var r=new Ed(n),i=t?cs:0;function s(a,l){r.ensure(a,l)}oa(()=>{var a=!1;e((l,c=0)=>{a=!0,s(c,l)}),a||s(-1,null)},i)}function fc(n,e){return e}function wE(n,e,t){for(var r=[],i=e.length,s,a=e.length,l=0;l<i;l++){let g=e[l];Hs(g,()=>{if(s){if(s.pending.delete(g),s.done.add(g),s.pending.size===0){var _=n.outrogroups;Ch(n,tu(s.done)),_.delete(s),_.size===0&&(n.outrogroups=null)}}else a-=1},!1)}if(a===0){var c=r.length===0&&t!==null&&n.pending.size===0;if(c){var h=t,p=h.parentNode;Bw(p),p.append(h),n.items.clear()}Ch(n,e,!c)}else s={pending:new Set(e),done:new Set},(n.outrogroups??(n.outrogroups=new Set)).add(s)}function Ch(n,e,t=!0){var r;if(n.pending.size>0){r=new Set;for(const a of n.pending.values())for(const l of a)r.add(n.items.get(l).e)}for(var i=0;i<e.length;i++){var s=e[i];if(r!=null&&r.has(s)){s.f|=Xr;const a=document.createDocumentFragment();wd(s,a)}else Dn(e[i],t)}}var Cf;function Dr(n,e,t,r,i,s=null){var a=n,l=new Map,c=(e&Bm)!==0;if(c){var h=n;a=h.appendChild(Ur())}var p=null,g=Dw(()=>{var $=t();return eu($)?$:$==null?[]:tu($)}),_=new Map,b=!0;function E($){if((L.effect.f&qn)===0){L.pending.delete($);var z=f(g);L.fallback=p,EE(L,z,a,e,r),p!==null&&(z.length===0?(p.f&Xr)===0?Cc(p):(p.f^=Xr,xa(p,null,a)):Hs(p,()=>{p=null}))}}function O($){L.pending.delete($)}var R=oa(()=>{for(var $=f(g),z=$.length,re=new Set,le=oe,W=_g(),I=0;I<z;I+=1){var v=$[I],w=r(v,I),S=b?null:l.get(w);S?(S.v&&jo(S.v,v),S.i&&jo(S.i,I),W&&le.unskip_effect(S.e)):(S=TE(l,b?a:Cf??(Cf=Ur()),v,w,I,i,e,t),b||(S.e.f|=Xr),l.set(w,S)),re.add(w)}if(z===0&&s&&!p&&(b?p=Kn(()=>s(a)):(p=Kn(()=>s(Cf??(Cf=Ur()))),p.f|=Xr)),z>re.size&&fw(),!b)if(_.set(le,re),W){for(const[C,N]of l)re.has(C)||le.skip_effect(N.e);le.oncommit(E),le.ondiscard(O)}else E(le);f(g)}),L={effect:R,items:l,pending:_,outrogroups:null,fallback:p};b=!1}function ba(n){for(;n!==null&&(n.f&$r)===0;)n=n.next;return n}function EE(n,e,t,r,i){var S,C,N,T,Ct,Hn,di,Yn,An;var s=(r&nw)!==0,a=e.length,l=n.items,c=ba(n.effect.first),h,p=null,g,_=[],b=[],E,O,R,L;if(s)for(L=0;L<a;L+=1)E=e[L],O=i(E,L),R=l.get(O).e,(R.f&Xr)===0&&((C=(S=R.nodes)==null?void 0:S.a)==null||C.measure(),(g??(g=new Set)).add(R));for(L=0;L<a;L+=1){if(E=e[L],O=i(E,L),R=l.get(O).e,n.outrogroups!==null)for(const Z of n.outrogroups)Z.pending.delete(R),Z.done.delete(R);if((R.f&Qn)!==0&&(Cc(R),s&&((T=(N=R.nodes)==null?void 0:N.a)==null||T.unfix(),(g??(g=new Set)).delete(R))),(R.f&Xr)!==0)if(R.f^=Xr,R===c)xa(R,null,t);else{var $=p?p.next:c;R===n.effect.last&&(n.effect.last=R.prev),R.prev&&(R.prev.next=R.next),R.next&&(R.next.prev=R.prev),Hi(n,p,R),Hi(n,R,$),xa(R,$,t),p=R,_=[],b=[],c=ba(p.next);continue}if(R!==c){if(h!==void 0&&h.has(R)){if(_.length<b.length){var z=b[0],re;p=z.prev;var le=_[0],W=_[_.length-1];for(re=0;re<_.length;re+=1)xa(_[re],z,t);for(re=0;re<b.length;re+=1)h.delete(b[re]);Hi(n,le.prev,W.next),Hi(n,p,le),Hi(n,W,z),c=z,p=W,L-=1,_=[],b=[]}else h.delete(R),xa(R,c,t),Hi(n,R.prev,R.next),Hi(n,R,p===null?n.effect.first:p.next),Hi(n,p,R),p=R;continue}for(_=[],b=[];c!==null&&c!==R;)(h??(h=new Set)).add(c),b.push(c),c=ba(c.next);if(c===null)continue}(R.f&Xr)===0&&_.push(R),p=R,c=ba(R.next)}if(n.outrogroups!==null){for(const Z of n.outrogroups)Z.pending.size===0&&(Ch(n,tu(Z.done)),(Ct=n.outrogroups)==null||Ct.delete(Z));n.outrogroups.size===0&&(n.outrogroups=null)}if(c!==null||h!==void 0){var I=[];if(h!==void 0)for(R of h)(R.f&Qn)===0&&I.push(R);for(;c!==null;)(c.f&Qn)===0&&c!==n.fallback&&I.push(c),c=ba(c.next);var v=I.length;if(v>0){var w=(r&Bm)!==0&&a===0?t:null;if(s){for(L=0;L<v;L+=1)(di=(Hn=I[L].nodes)==null?void 0:Hn.a)==null||di.measure();for(L=0;L<v;L+=1)(An=(Yn=I[L].nodes)==null?void 0:Yn.a)==null||An.fix()}wE(n,I,w)}}s&&Zr(()=>{var Z,Jt;if(g!==void 0)for(R of g)(Jt=(Z=R.nodes)==null?void 0:Z.a)==null||Jt.apply()})}function TE(n,e,t,r,i,s,a,l){var c=(a&ew)!==0?(a&rw)===0?Uw(t,!1,!1):Qs(t):null,h=(a&tw)!==0?Qs(i):null;return{v:c,i:h,e:Kn(()=>(s(e,c??t,h??i,l),()=>{n.delete(r)}))}}function xa(n,e,t){if(n.nodes)for(var r=n.nodes.start,i=n.nodes.end,s=e&&(e.f&Xr)===0?e.nodes.start:t;r!==null;){var a=Tl(r);if(s.before(r),r===i)return;r=a}}function Hi(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function IE(n,e,...t){var r=new Ed(n);oa(()=>{const i=e()??null;r.ensure(i,i&&(s=>i(s,...t)))},cs)}function AE(n,e,t,r,i,s){var a=null,l=n,c=new Ed(l,!1);oa(()=>{const h=e()||null;var p=ow;if(h===null){c.ensure(null,null);return}return c.ensure(h,g=>{if(h){var _=Hm;if(a=vg(h,p),Wo(a,a),r){var b=null,E=a.appendChild(Ur());r(a,E),b==null||b.remove()}Ze.nodes.end=a,_||g.before(a)}}),()=>{}},cs),su(()=>{})}function bE(n,e){var t;t=document.head.appendChild(Ur());try{oa(()=>{var r=Kn(()=>e(t));r.f|=$m,Hm||(r.nodes===null?r.nodes={start:t,end:t,a:null,t:null}:r.nodes.end=t)})}finally{}}function SE(n,e){var t=void 0,r;wg(()=>{t!==(t=e())&&(r&&(Dn(r),r=null),t&&(r=Kn(()=>{ou(()=>t(n))})))})}function Lg(n){var e,t,r="";if(typeof n=="string"||typeof n=="number")r+=n;else if(typeof n=="object")if(Array.isArray(n)){var i=n.length;for(e=0;e<i;e++)n[e]&&(t=Lg(n[e]))&&(r&&(r+=" "),r+=t)}else for(t in n)n[t]&&(r&&(r+=" "),r+=t);return r}function RE(){for(var n,e,t=0,r="",i=arguments.length;t<i;t++)(n=arguments[t])&&(e=Lg(n))&&(r&&(r+=" "),r+=e);return r}function CE(n){return typeof n=="object"?RE(n):n??""}const Pf=[...` 	
\r\f \v\uFEFF`];function PE(n,e,t){var r=n==null?"":""+n;if(e&&(r=r?r+" "+e:e),t){for(var i of Object.keys(t))if(t[i])r=r?r+" "+i:i;else if(r.length)for(var s=i.length,a=0;(a=r.indexOf(i,a))>=0;){var l=a+s;(a===0||Pf.includes(r[a-1]))&&(l===r.length||Pf.includes(r[l]))?r=(a===0?"":r.substring(0,a))+r.substring(l+1):a=l}}return r===""?null:r}function kf(n,e=!1){var t=e?" !important;":";",r="";for(var i of Object.keys(n)){var s=n[i];s!=null&&s!==""&&(r+=" "+i+": "+s+t)}return r}function Wu(n){return n[0]!=="-"||n[1]!=="-"?n.toLowerCase():n}function kE(n,e){if(e){var t="",r,i;if(Array.isArray(e)?(r=e[0],i=e[1]):r=e,n){n=String(n).replaceAll(/\/\*.*?\*\//g,"").trim();var s=!1,a=0,l=!1,c=[];r&&c.push(...Object.keys(r).map(Wu)),i&&c.push(...Object.keys(i).map(Wu));var h=0,p=-1;const O=n.length;for(var g=0;g<O;g++){var _=n[g];if(l?_==="/"&&n[g-1]==="*"&&(l=!1):s?s===_&&(s=!1):_==="/"&&n[g+1]==="*"?l=!0:_==='"'||_==="'"?s=_:_==="("?a++:_===")"&&a--,!l&&s===!1&&a===0){if(_===":"&&p===-1)p=g;else if(_===";"||g===O-1){if(p!==-1){var b=Wu(n.substring(h,p).trim());if(!c.includes(b)){_!==";"&&g++;var E=n.substring(h,g).trim();t+=" "+E+";"}}h=g+1,p=-1}}}}return r&&(t+=kf(r)),i&&(t+=kf(i,!0)),t=t.trim(),t===""?null:t}return n==null?null:String(n)}function gn(n,e,t,r,i,s){var a=n[ph];if(a!==t||a===void 0){var l=PE(t,r,s);l==null?n.removeAttribute("class"):e?n.className=l:n.setAttribute("class",l),n[ph]=t}else if(s&&i!==s)for(var c in s){var h=!!s[c];(i==null||h!==!!i[c])&&n.classList.toggle(c,h)}return s}function Gu(n,e={},t,r){for(var i in t){var s=t[i];e[i]!==s&&(t[i]==null?n.style.removeProperty(i):n.style.setProperty(i,s,r))}}function NE(n,e,t,r){var i=n[mh];if(i!==e){var s=kE(e,r);s==null?n.removeAttribute("style"):n.style.cssText=s,n[mh]=e}else r&&(Array.isArray(r)?(Gu(n,t==null?void 0:t[0],r[0]),Gu(n,t==null?void 0:t[1],r[1],"important")):Gu(n,t,r));return r}function Fg(n,e){e?n.hasAttribute("selected")||n.setAttribute("selected",""):n.removeAttribute("selected")}function Nf(n,e){var t=!("__defaultValue"in n);!t&&n.__defaultValue===e||(n.__defaultValue=e,Ug(n,!t||"__value"in n))}function Ug(n,e){var t=n.__defaultValue,r=n.multiple,i=r?t??[]:null;if(!(r&&!eu(i))){var s=n.selectedIndex,a=e&&r?new Set(n.selectedOptions):null;for(var l of n.options){var c=Po(l);Fg(l,r?i.includes(c):dg(c,t))}if(e)if(a!==null)for(l of n.options){var h=a.has(l);l.selected!==h&&(l.selected=h)}else n.selectedIndex!==s&&(n.selectedIndex=s)}}function Pc(n,e,t=!1){if(n.multiple){if(e==null)return;if(!eu(e))return cw();for(var r of n.options)r.selected=e.includes(Po(r));return}for(r of n.options){var i=Po(r);if(dg(i,e)){r.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function Ph(n){var e=new MutationObserver(t=>{t.every(DE)||("__defaultValue"in n&&Ug(n,!1),"__value"in n&&Pc(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),su(()=>{e.disconnect()})}function Df(n,e,t=e){var r=new WeakSet,i=!0;fd(n,"change",s=>{var a=s?"[selected]":":checked",l;if(n.multiple)l=[].map.call(n.querySelectorAll(a),Po);else{var c=n.querySelector(a)??n.querySelector("option:not([disabled])");l=c&&Po(c)}t(l),n.__value=l,oe!==null&&r.add(oe)}),ou(()=>{var s=e();if(n===document.activeElement){var a=oe;if(r.has(a))return}if(Pc(n,s,i),i&&s===void 0){var l=n.querySelector(":checked");l!==null&&(s=Po(l),t(s))}n.__value=s,i=!1})}function Po(n){return"__value"in n?n.__value:n.value}function DE(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const Sa=Symbol("class"),Ra=Symbol("style"),$g=Symbol("is custom element"),qg=Symbol("is html"),OE=ru?"input":"INPUT",VE=ru?"option":"OPTION",Bg=ru?"select":"SELECT",ME=ru?"progress":"PROGRESS";function Fn(n,e,t,r){var i=zg(n),s=i[e];s!==(i[e]=t)&&(e==="loading"&&(n[Zy]=t),t==null?n.removeAttribute(e):typeof t!="string"&&jg(n).has(e)?n[e]=t:n.setAttribute(e,t))}function xE(n,e,t,r,i=!1,s=!1){var a=zg(n),l=a[$g],c=!a[qg],h=e||{},p=n.nodeName===VE,g=n.nodeName===Bg;try{for(var _ in e)!(_ in t)&&_[0]+_[1]!=="$$"&&(t[_]=null);t.class?t.class=CE(t.class):(r||t[Sa])&&(t.class=null),t[Ra]&&(t.style??(t.style=null));var b=jg(n);if(n.nodeName===OE&&"type"in t&&("value"in t||"__value"in t)){var E=t.type;(E!==h.type||E===void 0&&n.hasAttribute("type"))&&(h.type=E,Fn(n,"type",E,s))}for(const W in t){let I=t[W];if(p&&W==="value"&&I==null){n.value=n.__value="",h[W]=I;continue}if(W==="class"){var O=n.namespaceURI==="http://www.w3.org/1999/xhtml";gn(n,O,I,r,e==null?void 0:e[Sa],t[Sa]),h[W]=I,h[Sa]=t[Sa];continue}if(W==="style"){NE(n,I,e==null?void 0:e[Ra],t[Ra]),h[W]=I,h[Ra]=t[Ra];continue}var R=h[W];if(!(I===R&&!(I===void 0&&n.hasAttribute(W)))){h[W]=I;var L=W[0]+W[1];if(L!=="$$")if(L==="on"){const v={},w="$$"+W;let S=W.slice(2);var $=tE(S);if(Zw(S)&&(S=S.slice(0,-7),v.capture=!0),!$&&R){if(I!=null)continue;n.removeEventListener(S,h[w],v),h[w]=null}if($)se(S,n,I),Vg([S]);else if(I!=null){let C=function(N){h[W].call(this,N)};var le=C;h[w]=Og(S,n,C,v)}}else if(W==="style")Fn(n,W,I);else if(W==="autofocus")Cw(n,!!I);else if(!l&&(W==="__value"||W==="value"&&I!=null))n.__value=I,(R==null||n.value!==I||I===0&&n.nodeName===ME)&&(n.value=I);else if(W==="selected"&&p)Fg(n,I);else{var z=W;c||(z=rE(z));var re=z==="defaultValue"||z==="defaultChecked";if(g&&z==="defaultValue")continue;if(I==null&&!l&&!re)if(a[W]=null,z==="value"||z==="checked"){let v=n;const w=e===void 0;if(z==="value"){let S=v.defaultValue;v.removeAttribute(z),v.defaultValue=S,v.value=v.__value=w?S:null}else{let S=v.defaultChecked;v.removeAttribute(z),v.defaultChecked=S,v.checked=w?S:!1}}else n.removeAttribute(W);else re||(l||typeof I!="string")&&b.has(z)?(n[z]=I,z in a&&(a[z]=on)):typeof I!="function"&&Fn(n,z,I,s)}}}}finally{}return h}function Of(n,e,t=[],r=[],i=[],s,a=!1,l=!1){Zm(i,t,r,c=>{var h=void 0,p={},g=n.nodeName===Bg,_=!1;if(wg(()=>{var E=e(...c.map(f)),O=xE(n,h,E,s,a,l);if(_&&g){var R=n;"defaultValue"in E&&Nf(R,E.defaultValue),"value"in E&&Pc(R,E.value)}for(let $ of Object.getOwnPropertySymbols(p))E[$]||Dn(p[$]);for(let $ of Object.getOwnPropertySymbols(E)){var L=E[$];$.description===aw&&(!h||L!==h[$])&&(p[$]&&Dn(p[$]),p[$]=Kn(()=>SE(n,()=>L))),O[$]=L}h=O}),g){var b=n;ou(()=>{var E=h;"defaultValue"in E&&Nf(b,E.defaultValue),Pc(b,E.value,!0),Ph(b)})}_=!0})}function zg(n){return n[cc]??(n[cc]={[$g]:n.nodeName.includes("-"),[qg]:n.namespaceURI===jm})}var Vf=new Map;function jg(n){var e=n.getAttribute("is")||n.nodeName,t=Vf.get(e);if(t)return t;Vf.set(e,t=new Set);for(var r,i=n,s=Element.prototype;s!==i;){r=Wy(i);for(var a in r)r[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&t.add(a);i=Fm(i)}return t}function ut(n,e,t=e){var r=new WeakSet;fd(n,"input",async i=>{var s=i?n.defaultValue:n.value;if(s=Ku(n)?Qu(s):s,t(s),oe!==null&&r.add(oe),await Xw(),s!==(s=e())){var a=n.selectionStart,l=n.selectionEnd,c=n.value.length;if(n.value=s??"",l!==null){var h=n.value.length;a===l&&l===c&&h>c?(n.selectionStart=h,n.selectionEnd=h):(n.selectionStart=a,n.selectionEnd=Math.min(l,h))}}}),au(e)==null&&n.value&&(t(Ku(n)?Qu(n.value):n.value),oe!==null&&r.add(oe)),vd(()=>{var i=e();if(n===document.activeElement){var s=oe;if(r.has(s))return}Ku(n)&&i===Qu(n.value)||n.type==="date"&&!i&&!n.value||i!==n.value&&(n.value=i??"")})}function Yl(n,e,t=e){fd(n,"change",r=>{var i=r?n.defaultChecked:n.checked;t(i)}),au(e)==null&&t(n.checked),vd(()=>{var r=e();n.checked=!!r})}function Ku(n){var e=n.type;return e==="number"||e==="range"}function Qu(n){return n===""?null:+n}const LE={get(n,e){if(!n.exclude.has(e))return n.props[e]},set(n,e){return!1},getOwnPropertyDescriptor(n,e){if(!n.exclude.has(e)&&e in n.props)return{enumerable:!0,configurable:!0,value:n.props[e]}},has(n,e){return n.exclude.has(e)?!1:e in n.props},ownKeys(n){return Reflect.ownKeys(n.props).filter(e=>!n.exclude.has(e))}};function Rt(n,e,t){return new Proxy({props:n,exclude:e},LE)}const FE={get(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(Aa(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r)return r[e]}},set(n,e,t){let r=n.props.length;for(;r--;){let i=n.props[r];Aa(i)&&(i=i());const s=js(i,e);if(s&&s.set)return s.set(t),!0}return!1},getOwnPropertyDescriptor(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(Aa(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r){const i=js(r,e);return i&&!i.configurable&&(i.configurable=!0),i}}},has(n,e){if(e===Co||e===Xy)return!1;for(let t of n.props)if(Aa(t)&&(t=t()),t!=null&&e in t)return!0;return!1},ownKeys(n){const e=[];for(let t of n.props)if(Aa(t)&&(t=t()),!!t){for(const r in t)e.includes(r)||e.push(r);for(const r of Object.getOwnPropertySymbols(t))e.includes(r)||e.push(r)}return e}};function Vt(...n){return new Proxy({props:n},FE)}function Ti(n,e,t,r){var i=void 0,s=()=>(i??(i=iu(r)),f(i)),a;a=n[e],a===void 0&&r!==void 0&&(a=s());var l;return l=()=>{var c=n[e];return c===void 0?s():c},l}function UE(n){Bn===null&&Km(),Eh(()=>{const e=au(n);if(typeof e=="function")return e})}const $E="modulepreload",qE=function(n){return"/"+n},Mf={},BE=function(e,t,r){let i=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=a(t.map(h=>{if(h=qE(h),h in Mf)return;Mf[h]=!0;const p=h.endsWith(".css"),g=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${g}`))return;const _=document.createElement("link");if(_.rel=p?"stylesheet":$E,p||(_.as="script"),_.crossOrigin="",_.href=h,c&&_.setAttribute("nonce",c),document.head.appendChild(_),p)return new Promise((b,E)=>{_.addEventListener("load",b),_.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function zE(n={}){const{immediate:e=!1,onNeedRefresh:t,onOfflineReady:r,onRegistered:i,onRegisteredSW:s,onRegisterError:a}=n;let l,c;const h=async(g=!0)=>{await c};async function p(){if("serviceWorker"in navigator){if(l=await BE(async()=>{const{Workbox:g}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:g}},[]).then(({Workbox:g})=>new g("/sw.js",{scope:"/",type:"classic"})).catch(g=>{a==null||a(g)}),!l)return;l.addEventListener("activated",g=>{(g.isUpdate||g.isExternal)&&window.location.reload()}),l.addEventListener("installed",g=>{g.isUpdate||r==null||r()}),l.register({immediate:e}).then(g=>{s?s("/sw.js",g):i==null||i(g)}).catch(g=>{a==null||a(g)})}}return c=p(),h}const jE="5";var Mm;typeof window<"u"&&((Mm=window.__svelte??(window.__svelte={})).v??(Mm.v=new Set)).add(jE);/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ds={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Yu(n){return n!=null}function HE(n,e={}){var _,b;const t=e.attributeNames??{},r=E=>t[E]??E,i=n.size??n.width??Ds.width,s=n.size??n.height??Ds.height,a=((_=n.aliases)==null?void 0:_.filter(E=>typeof E=="string"&&E.trim()!=="").map(E=>`lucide-${E}`))??[],l=[...n.name?[`lucide-${n.name}`]:[],...a],c=((b=e.className)==null?void 0:b.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?kh(...c):kh("lucide",...l,...c),p=e.absoluteStrokeWidth?Number(e.strokeWidth??Ds["stroke-width"])*Number(n.size??n.width??Ds.width)/Number(e.size??e.width??Ds.width):e.strokeWidth??Ds["stroke-width"];return["svg",{...Object.entries(Ds).reduce((E,[O,R])=>(E[r(O)]=R,E),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&Yu(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&Yu(e.width)&&{[r("width")]:e.width},..."height"in e&&Yu(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:p,...h&&{[r("class")]:h},[r("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},n.node.map(E=>{const[O,R,L]=E,$=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...R}:R;return L?[O,$,L]:[O,$]})]}/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=n=>{for(const e in n)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=Symbol("lucide-context"),KE=()=>bw(GE);var QE=new Set(["$$slots","$$events","$$legacy","color","size","width","height","strokeWidth","absoluteStrokeWidth","nonScalingStroke","iconNode","icon","class","children"]),YE=lE("<svg><!><!></svg>");function Mt(n,e){ud(e,!0);const t=KE()??{},r=Ti(e,"color",19,()=>t.color??"currentColor"),i=Ti(e,"size",19,()=>t.size??24),s=Ti(e,"width",19,i),a=Ti(e,"height",19,i),l=Ti(e,"strokeWidth",19,()=>t.strokeWidth??2),c=Ti(e,"absoluteStrokeWidth",19,()=>t.absoluteStrokeWidth??!1),h=Ti(e,"nonScalingStroke",19,()=>t.nonScalingStroke??!1),p=Ti(e,"iconNode",19,()=>[]),g=Ti(e,"icon",19,()=>({node:p(),aliases:[],size:24})),_=Rt(e,QE),b=Pn(()=>!!e.children||WE(_)),E=Pn(()=>HE(g(),{color:r(),width:s(),height:a(),strokeWidth:l(),absoluteStrokeWidth:c(),nonScalingStroke:h(),className:kh("lucide-icon",t.class),hasA11yProp:f(b),attributes:_})),O=Pn(()=>yf(f(E),3)),R=Pn(()=>f(O)[1]),L=Pn(()=>Yy(f(O)[2],()=>[],!0)),$=Pn(()=>({...f(R),class:[...f(R).class.split(" "),e.class]}));var z=YE();Of(z,()=>({...f($)}));var re=A(z);Dr(re,17,()=>f(L),fc,(W,I)=>{var v=Pn(()=>yf(f(I),2));let w=()=>f(v)[0],S=()=>f(v)[1];var C=xg(),N=ir(C);AE(N,w,!0,(T,Ct)=>{Of(T,()=>({...S()}))}),H(W,C)});var le=y(re);IE(le,()=>e.children??ad),H(n,z),hd()}const Hg={name:"arrow-down-left",size:24,node:[["path",{d:"M17 7 7 17"}],["path",{d:"M17 17H7V7"}]]};Hg.node;var JE=new Set(["$$slots","$$events","$$legacy"]);function Jl(n,e){let t=Rt(e,JE);Mt(n,Vt(()=>t,{get icon(){return Hg}}))}const Wg={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]};Wg.node;var XE=new Set(["$$slots","$$events","$$legacy"]);function xf(n,e){let t=Rt(e,XE);Mt(n,Vt(()=>t,{get icon(){return Wg}}))}const Gg={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]};Gg.node;var ZE=new Set(["$$slots","$$events","$$legacy"]);function Xl(n,e){let t=Rt(e,ZE);Mt(n,Vt(()=>t,{get icon(){return Gg}}))}const Kg={name:"boxes",size:24,node:[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]};Kg.node;var eT=new Set(["$$slots","$$events","$$legacy"]);function vo(n,e){let t=Rt(e,eT);Mt(n,Vt(()=>t,{get icon(){return Kg}}))}const Qg={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5"}]]};Qg.node;var tT=new Set(["$$slots","$$events","$$legacy"]);function Ca(n,e){let t=Rt(e,tT);Mt(n,Vt(()=>t,{get icon(){return Qg}}))}const Yg={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6"}]]};Yg.node;var nT=new Set(["$$slots","$$events","$$legacy"]);function Ju(n,e){let t=Rt(e,nT);Mt(n,Vt(()=>t,{get icon(){return Yg}}))}const Jg={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]],aliases:["alert-circle","circle-alert"]};Jg.node;var rT=new Set(["$$slots","$$events","$$legacy"]);function Xu(n,e){let t=Rt(e,rT);Mt(n,Vt(()=>t,{get icon(){return Jg}}))}const Xg={name:"clipboard-list",size:24,node:[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]]};Xg.node;var iT=new Set(["$$slots","$$events","$$legacy"]);function Lf(n,e){let t=Rt(e,iT);Mt(n,Vt(()=>t,{get icon(){return Xg}}))}const Zg={name:"lock-keyhole",size:24,node:[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]};Zg.node;var sT=new Set(["$$slots","$$events","$$legacy"]);function Zu(n,e){let t=Rt(e,sT);Mt(n,Vt(()=>t,{get icon(){return Zg}}))}const e_={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]]};e_.node;var oT=new Set(["$$slots","$$events","$$legacy"]);function eh(n,e){let t=Rt(e,oT);Mt(n,Vt(()=>t,{get icon(){return e_}}))}const t_={name:"minus",size:24,node:[["path",{d:"M5 12h14"}]]};t_.node;var aT=new Set(["$$slots","$$events","$$legacy"]);function Ff(n,e){let t=Rt(e,aT);Mt(n,Vt(()=>t,{get icon(){return t_}}))}const n_={name:"package-plus",size:24,node:[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]]};n_.node;var lT=new Set(["$$slots","$$events","$$legacy"]);function Zl(n,e){let t=Rt(e,lT);Mt(n,Vt(()=>t,{get icon(){return n_}}))}const r_={name:"plus",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]};r_.node;var cT=new Set(["$$slots","$$events","$$legacy"]);function yo(n,e){let t=Rt(e,cT);Mt(n,Vt(()=>t,{get icon(){return r_}}))}const i_={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]};i_.node;var uT=new Set(["$$slots","$$events","$$legacy"]);function ec(n,e){let t=Rt(e,uT);Mt(n,Vt(()=>t,{get icon(){return i_}}))}const s_={name:"settings-2",size:24,node:[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]};s_.node;var hT=new Set(["$$slots","$$events","$$legacy"]);function Pa(n,e){let t=Rt(e,hT);Mt(n,Vt(()=>t,{get icon(){return s_}}))}const o_={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]};o_.node;var dT=new Set(["$$slots","$$events","$$legacy"]);function fT(n,e){let t=Rt(e,dT);Mt(n,Vt(()=>t,{get icon(){return o_}}))}const a_={name:"trash",size:24,node:[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],aliases:["trash-2"]};a_.node;var pT=new Set(["$$slots","$$events","$$legacy"]);function ka(n,e){let t=Rt(e,pT);Mt(n,Vt(()=>t,{get icon(){return a_}}))}const l_={name:"upload",size:24,node:[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]]};l_.node;var mT=new Set(["$$slots","$$events","$$legacy"]);function gT(n,e){let t=Rt(e,mT);Mt(n,Vt(()=>t,{get icon(){return l_}}))}const c_={name:"user-round",size:24,node:[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]],aliases:["user-2"]};c_.node;var _T=new Set(["$$slots","$$events","$$legacy"]);function vT(n,e){let t=Rt(e,_T);Mt(n,Vt(()=>t,{get icon(){return c_}}))}const u_={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]]};u_.node;var yT=new Set(["$$slots","$$events","$$legacy"]);function wT(n,e){let t=Rt(e,yT);Mt(n,Vt(()=>t,{get icon(){return u_}}))}const h_={name:"warehouse",size:24,node:[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]]};h_.node;var ET=new Set(["$$slots","$$events","$$legacy"]);function wo(n,e){let t=Rt(e,ET);Mt(n,Vt(()=>t,{get icon(){return h_}}))}const d_={name:"wrench",size:24,node:[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]]};d_.node;var TT=new Set(["$$slots","$$events","$$legacy"]);function IT(n,e){let t=Rt(e,TT);Mt(n,Vt(()=>t,{get icon(){return d_}}))}const f_={name:"x",size:24,node:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]};f_.node;var AT=new Set(["$$slots","$$events","$$legacy"]);function Os(n,e){let t=Rt(e,AT);Mt(n,Vt(()=>t,{get icon(){return f_}}))}const bT=()=>{};var Uf={};/**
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
 */const p_=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},ST=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],l=n[t++],c=((i&7)<<18|(s&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Td={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,l=a?n[i+1]:0,c=i+2<n.length,h=c?n[i+2]:0,p=s>>2,g=(s&3)<<4|l>>4;let _=(l&15)<<2|h>>6,b=h&63;c||(b=64,a||(_=64)),r.push(t[p],t[g],t[_],t[b])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(p_(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):ST(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const h=i<n.length?t[n.charAt(i)]:64;++i;const g=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||h==null||g==null)throw new RT;const _=s<<2|l>>4;if(r.push(_),h!==64){const b=l<<4&240|h>>2;if(r.push(b),g!==64){const E=h<<6&192|g;r.push(E)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class RT extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const CT=function(n){const e=p_(n);return Td.encodeByteArray(e,!0)},m_=function(n){return CT(n).replace(/\./g,"")},g_=function(n){try{return Td.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function PT(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const kT=()=>PT().__FIREBASE_DEFAULTS__,NT=()=>{if(typeof process>"u"||typeof Uf>"u")return;const n=Uf.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},DT=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&g_(n[1]);return e&&JSON.parse(e)},lu=()=>{try{return bT()||kT()||NT()||DT()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},OT=n=>{var e,t;return(t=(e=lu())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},__=()=>{var n;return(n=lu())===null||n===void 0?void 0:n.config},v_=n=>{var e;return(e=lu())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Nh{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function aa(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function y_(n){return(await fetch(n,{credentials:"include"})).ok}const Ga={};function VT(){const n={prod:[],emulator:[]};for(const e of Object.keys(Ga))Ga[e]?n.emulator.push(e):n.prod.push(e);return n}function MT(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let $f=!1;function xT(n,e){if(typeof window>"u"||typeof document>"u"||!aa(window.location.host)||Ga[n]===e||Ga[n]||$f)return;Ga[n]=e;function t(_){return`__firebase__banner__${_}`}const r="__firebase__banner",s=VT().prod.length>0;function a(){const _=document.getElementById(r);_&&_.remove()}function l(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function c(_,b){_.setAttribute("width","24"),_.setAttribute("id",b),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function h(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{$f=!0,a()},_}function p(_,b){_.setAttribute("id",b),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function g(){const _=MT(r),b=t("text"),E=document.getElementById(b)||document.createElement("span"),O=t("learnmore"),R=document.getElementById(O)||document.createElement("a"),L=t("preprendIcon"),$=document.getElementById(L)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const z=_.element;l(z),p(R,O);const re=h();c($,L),z.append($,E,R,re),document.body.appendChild(z)}s?(E.innerText="Preview backend disconnected.",$.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,E.innerText="Preview backend running in this workspace."),E.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}/**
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
 */function jn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function LT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(jn())}function FT(){var n;const e=(n=lu())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function UT(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function $T(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function qT(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function BT(){const n=jn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function zT(){return!FT()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function w_(){try{return typeof indexedDB=="object"}catch{return!1}}function jT(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}/**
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
 */const HT="FirebaseError";class xi extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=HT,Object.setPrototypeOf(this,xi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,la.prototype.create)}}class la{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?WT(s,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new xi(i,l,r)}}function WT(n,e){return n.replace(GT,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const GT=/\{\$([^}]+)}/g;function KT(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Js(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(qf(s)&&qf(a)){if(!Js(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function qf(n){return n!==null&&typeof n=="object"}/**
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
 */function Al(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function La(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Fa(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function QT(n,e){const t=new YT(n,e);return t.subscribe.bind(t)}class YT{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");JT(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=th),i.error===void 0&&(i.error=th),i.complete===void 0&&(i.complete=th);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function JT(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function th(){}/**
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
 */function Qt(n){return n&&n._delegate?n._delegate:n}class Di{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Vs="[DEFAULT]";/**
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
 */class XT{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Nh;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(eI(e))try{this.getOrInitializeService({instanceIdentifier:Vs})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Vs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Vs){return this.instances.has(e)}getOptions(e=Vs){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ZT(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Vs){return this.component?this.component.multipleInstances?e:Vs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ZT(n){return n===Vs?void 0:n}function eI(n){return n.instantiationMode==="EAGER"}/**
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
 */class tI{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new XT(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Ve;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Ve||(Ve={}));const nI={debug:Ve.DEBUG,verbose:Ve.VERBOSE,info:Ve.INFO,warn:Ve.WARN,error:Ve.ERROR,silent:Ve.SILENT},rI=Ve.INFO,iI={[Ve.DEBUG]:"log",[Ve.VERBOSE]:"log",[Ve.INFO]:"info",[Ve.WARN]:"warn",[Ve.ERROR]:"error"},sI=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=iI[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class cu{constructor(e){this.name=e,this._logLevel=rI,this._logHandler=sI,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ve))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?nI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ve.DEBUG,...e),this._logHandler(this,Ve.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ve.VERBOSE,...e),this._logHandler(this,Ve.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ve.INFO,...e),this._logHandler(this,Ve.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ve.WARN,...e),this._logHandler(this,Ve.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ve.ERROR,...e),this._logHandler(this,Ve.ERROR,...e)}}const oI=(n,e)=>e.some(t=>n instanceof t);let Bf,zf;function aI(){return Bf||(Bf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function lI(){return zf||(zf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const E_=new WeakMap,Dh=new WeakMap,T_=new WeakMap,nh=new WeakMap,Id=new WeakMap;function cI(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(rs(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&E_.set(t,n)}).catch(()=>{}),Id.set(e,n),e}function uI(n){if(Dh.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Dh.set(n,e)}let Oh={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Dh.get(n);if(e==="objectStoreNames")return n.objectStoreNames||T_.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return rs(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function hI(n){Oh=n(Oh)}function dI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(rh(this),e,...t);return T_.set(r,e.sort?e.sort():[e]),rs(r)}:lI().includes(n)?function(...e){return n.apply(rh(this),e),rs(E_.get(this))}:function(...e){return rs(n.apply(rh(this),e))}}function fI(n){return typeof n=="function"?dI(n):(n instanceof IDBTransaction&&uI(n),oI(n,aI())?new Proxy(n,Oh):n)}function rs(n){if(n instanceof IDBRequest)return cI(n);if(nh.has(n))return nh.get(n);const e=fI(n);return e!==n&&(nh.set(n,e),Id.set(e,n)),e}const rh=n=>Id.get(n);function pI(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),l=rs(a);return r&&a.addEventListener("upgradeneeded",c=>{r(rs(a.result),c.oldVersion,c.newVersion,rs(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),l}const mI=["get","getKey","getAll","getAllKeys","count"],gI=["put","add","delete","clear"],ih=new Map;function jf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ih.get(e))return ih.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=gI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||mI.includes(t)))return;const s=async function(a,...l){const c=this.transaction(a,i?"readwrite":"readonly");let h=c.store;return r&&(h=h.index(l.shift())),(await Promise.all([h[t](...l),i&&c.done]))[0]};return ih.set(e,s),s}hI(n=>({...n,get:(e,t,r)=>jf(e,t)||n.get(e,t,r),has:(e,t)=>!!jf(e,t)||n.has(e,t)}));/**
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
 */class _I{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(vI(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function vI(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Vh="@firebase/app",Hf="0.13.2";/**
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
 */const Oi=new cu("@firebase/app"),yI="@firebase/app-compat",wI="@firebase/analytics-compat",EI="@firebase/analytics",TI="@firebase/app-check-compat",II="@firebase/app-check",AI="@firebase/auth",bI="@firebase/auth-compat",SI="@firebase/database",RI="@firebase/data-connect",CI="@firebase/database-compat",PI="@firebase/functions",kI="@firebase/functions-compat",NI="@firebase/installations",DI="@firebase/installations-compat",OI="@firebase/messaging",VI="@firebase/messaging-compat",MI="@firebase/performance",xI="@firebase/performance-compat",LI="@firebase/remote-config",FI="@firebase/remote-config-compat",UI="@firebase/storage",$I="@firebase/storage-compat",qI="@firebase/firestore",BI="@firebase/ai",zI="@firebase/firestore-compat",jI="firebase",HI="11.10.0";/**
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
 */const Mh="[DEFAULT]",WI={[Vh]:"fire-core",[yI]:"fire-core-compat",[EI]:"fire-analytics",[wI]:"fire-analytics-compat",[II]:"fire-app-check",[TI]:"fire-app-check-compat",[AI]:"fire-auth",[bI]:"fire-auth-compat",[SI]:"fire-rtdb",[RI]:"fire-data-connect",[CI]:"fire-rtdb-compat",[PI]:"fire-fn",[kI]:"fire-fn-compat",[NI]:"fire-iid",[DI]:"fire-iid-compat",[OI]:"fire-fcm",[VI]:"fire-fcm-compat",[MI]:"fire-perf",[xI]:"fire-perf-compat",[LI]:"fire-rc",[FI]:"fire-rc-compat",[UI]:"fire-gcs",[$I]:"fire-gcs-compat",[qI]:"fire-fst",[zI]:"fire-fst-compat",[BI]:"fire-vertex","fire-js":"fire-js",[jI]:"fire-js-all"};/**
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
 */const nl=new Map,GI=new Map,xh=new Map;function Wf(n,e){try{n.container.addComponent(e)}catch(t){Oi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function hs(n){const e=n.name;if(xh.has(e))return Oi.debug(`There were multiple attempts to register component ${e}.`),!1;xh.set(e,n);for(const t of nl.values())Wf(t,n);for(const t of GI.values())Wf(t,n);return!0}function Ad(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function yr(n){return n==null?!1:n.settings!==void 0}/**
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
 */const KI={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},is=new la("app","Firebase",KI);/**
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
 */class QI{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Di("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw is.create("app-deleted",{appName:this._name})}}/**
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
 */const ca=HI;function bd(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Mh,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw is.create("bad-app-name",{appName:String(i)});if(t||(t=__()),!t)throw is.create("no-options");const s=nl.get(i);if(s){if(Js(t,s.options)&&Js(r,s.config))return s;throw is.create("duplicate-app",{appName:i})}const a=new tI(i);for(const c of xh.values())a.addComponent(c);const l=new QI(t,r,a);return nl.set(i,l),l}function I_(n=Mh){const e=nl.get(n);if(!e&&n===Mh&&__())return bd();if(!e)throw is.create("no-app",{appName:n});return e}function A_(){return Array.from(nl.values())}function Ci(n,e,t){var r;let i=(r=WI[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Oi.warn(l.join(" "));return}hs(new Di(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const YI="firebase-heartbeat-database",JI=1,rl="firebase-heartbeat-store";let sh=null;function b_(){return sh||(sh=pI(YI,JI,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(rl)}catch(t){console.warn(t)}}}}).catch(n=>{throw is.create("idb-open",{originalErrorMessage:n.message})})),sh}async function XI(n){try{const t=(await b_()).transaction(rl),r=await t.objectStore(rl).get(S_(n));return await t.done,r}catch(e){if(e instanceof xi)Oi.warn(e.message);else{const t=is.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Oi.warn(t.message)}}}async function Gf(n,e){try{const r=(await b_()).transaction(rl,"readwrite");await r.objectStore(rl).put(e,S_(n)),await r.done}catch(t){if(t instanceof xi)Oi.warn(t.message);else{const r=is.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Oi.warn(r.message)}}}function S_(n){return`${n.name}!${n.options.appId}`}/**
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
 */const ZI=1024,eA=30;class tA{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new rA(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Kf();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>eA){const a=iA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Oi.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Kf(),{heartbeatsToSend:r,unsentEntries:i}=nA(this._heartbeatsCache.heartbeats),s=m_(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Oi.warn(t),""}}}function Kf(){return new Date().toISOString().substring(0,10)}function nA(n,e=ZI){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Qf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Qf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class rA{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return w_()?jT().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await XI(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Gf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Gf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Qf(n){return m_(JSON.stringify({version:2,heartbeats:n})).length}function iA(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function sA(n){hs(new Di("platform-logger",e=>new _I(e),"PRIVATE")),hs(new Di("heartbeat",e=>new tA(e),"PRIVATE")),Ci(Vh,Hf,n),Ci(Vh,Hf,"esm2017"),Ci("fire-js","")}sA("");function Sd(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function R_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const oA=R_,C_=new la("auth","Firebase",R_());/**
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
 */const kc=new cu("@firebase/auth");function aA(n,...e){kc.logLevel<=Ve.WARN&&kc.warn(`Auth (${ca}): ${n}`,...e)}function pc(n,...e){kc.logLevel<=Ve.ERROR&&kc.error(`Auth (${ca}): ${n}`,...e)}/**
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
 */function qr(n,...e){throw Rd(n,...e)}function ni(n,...e){return Rd(n,...e)}function P_(n,e,t){const r=Object.assign(Object.assign({},oA()),{[e]:t});return new la("auth","Firebase",r).create(e,{appName:n.name})}function Pi(n){return P_(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Rd(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return C_.create(n,...e)}function he(n,e,...t){if(!n)throw Rd(e,...t)}function Si(n){const e="INTERNAL ASSERTION FAILED: "+n;throw pc(e),new Error(e)}function Vi(n,e){n||Si(e)}/**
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
 */function Lh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function lA(){return Yf()==="http:"||Yf()==="https:"}function Yf(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function cA(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(lA()||$T()||"connection"in navigator)?navigator.onLine:!0}function uA(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class bl{constructor(e,t){this.shortDelay=e,this.longDelay=t,Vi(t>e,"Short delay should be less than long delay!"),this.isMobile=LT()||qT()}get(){return cA()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Cd(n,e){Vi(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class k_{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Si("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Si("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Si("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const hA={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const dA=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],fA=new bl(3e4,6e4);function Li(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Fi(n,e,t,r,i={}){return N_(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});const l=Al(Object.assign({key:n.config.apiKey},a)).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:c},s);return UT()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&aa(n.emulatorConfig.host)&&(h.credentials="include"),k_.fetch()(await D_(n,n.config.apiHost,t,l),h)})}async function N_(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},hA),e);try{const i=new mA(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw tc(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const l=s.ok?a.errorMessage:a.error.message,[c,h]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw tc(n,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw tc(n,"email-already-in-use",a);if(c==="USER_DISABLED")throw tc(n,"user-disabled",a);const p=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw P_(n,p,h);qr(n,p)}}catch(i){if(i instanceof xi)throw i;qr(n,"network-request-failed",{message:String(i)})}}async function Sl(n,e,t,r,i={}){const s=await Fi(n,e,t,r,i);return"mfaPendingCredential"in s&&qr(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function D_(n,e,t,r){const i=`${e}${t}?${r}`,s=n,a=s.config.emulator?Cd(n.config,i):`${n.config.apiScheme}://${i}`;return dA.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function pA(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class mA{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(ni(this.auth,"network-request-failed")),fA.get())})}}function tc(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const i=ni(n,e,r);return i.customData._tokenResponse=t,i}function Jf(n){return n!==void 0&&n.enterprise!==void 0}class gA{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return pA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function _A(n,e){return Fi(n,"GET","/v2/recaptchaConfig",Li(n,e))}/**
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
 */async function vA(n,e){return Fi(n,"POST","/v1/accounts:delete",e)}async function Nc(n,e){return Fi(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ka(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function yA(n,e=!1){const t=Qt(n),r=await t.getIdToken(e),i=Pd(r);he(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:Ka(oh(i.auth_time)),issuedAtTime:Ka(oh(i.iat)),expirationTime:Ka(oh(i.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function oh(n){return Number(n)*1e3}function Pd(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return pc("JWT malformed, contained fewer than 3 sections"),null;try{const i=g_(t);return i?JSON.parse(i):(pc("Failed to decode base64 JWT payload"),null)}catch(i){return pc("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Xf(n){const e=Pd(n);return he(e,"internal-error"),he(typeof e.exp<"u","internal-error"),he(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function il(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof xi&&wA(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function wA({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class EA{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Fh{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ka(this.lastLoginAt),this.creationTime=Ka(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Dc(n){var e;const t=n.auth,r=await n.getIdToken(),i=await il(n,Nc(t,{idToken:r}));he(i==null?void 0:i.users.length,t,"internal-error");const s=i.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?O_(s.providerUserInfo):[],l=IA(n.providerData,a),c=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(l!=null&&l.length),p=c?h:!1,g={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new Fh(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(n,g)}async function TA(n){const e=Qt(n);await Dc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function IA(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function O_(n){return n.map(e=>{var{providerId:t}=e,r=Sd(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function AA(n,e){const t=await N_(n,{},async()=>{const r=Al({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await D_(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:r};return n.emulatorConfig&&aa(n.emulatorConfig.host)&&(c.credentials="include"),k_.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function bA(n,e){return Fi(n,"POST","/v2/accounts:revokeToken",Li(n,e))}/**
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
 */class ko{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){he(e.idToken,"internal-error"),he(typeof e.idToken<"u","internal-error"),he(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Xf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){he(e.length!==0,"internal-error");const t=Xf(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(he(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:i,expiresIn:s}=await AA(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new ko;return r&&(he(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(he(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(he(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ko,this.toJSON())}_performRefresh(){return Si("not implemented")}}/**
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
 */function Wi(n,e){he(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Lr{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Sd(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new EA(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Fh(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await il(this,this.stsTokenManager.getToken(this.auth,e));return he(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return yA(this,e)}reload(){return TA(this)}_assign(e){this!==e&&(he(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Lr(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){he(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Dc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(yr(this.auth.app))return Promise.reject(Pi(this.auth));const e=await this.getIdToken();return await il(this,vA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,l,c,h,p;const g=(r=t.displayName)!==null&&r!==void 0?r:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,b=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,E=(a=t.photoURL)!==null&&a!==void 0?a:void 0,O=(l=t.tenantId)!==null&&l!==void 0?l:void 0,R=(c=t._redirectEventId)!==null&&c!==void 0?c:void 0,L=(h=t.createdAt)!==null&&h!==void 0?h:void 0,$=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:z,emailVerified:re,isAnonymous:le,providerData:W,stsTokenManager:I}=t;he(z&&I,e,"internal-error");const v=ko.fromJSON(this.name,I);he(typeof z=="string",e,"internal-error"),Wi(g,e.name),Wi(_,e.name),he(typeof re=="boolean",e,"internal-error"),he(typeof le=="boolean",e,"internal-error"),Wi(b,e.name),Wi(E,e.name),Wi(O,e.name),Wi(R,e.name),Wi(L,e.name),Wi($,e.name);const w=new Lr({uid:z,auth:e,email:_,emailVerified:re,displayName:g,isAnonymous:le,photoURL:E,phoneNumber:b,tenantId:O,stsTokenManager:v,createdAt:L,lastLoginAt:$});return W&&Array.isArray(W)&&(w.providerData=W.map(S=>Object.assign({},S))),R&&(w._redirectEventId=R),w}static async _fromIdTokenResponse(e,t,r=!1){const i=new ko;i.updateFromServerResponse(t);const s=new Lr({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Dc(s),s}static async _fromGetAccountInfoResponse(e,t,r){const i=t.users[0];he(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?O_(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new ko;l.updateFromIdToken(r);const c=new Lr({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Fh(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(c,h),c}}/**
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
 */const Zf=new Map;function Ri(n){Vi(n instanceof Function,"Expected a class definition");let e=Zf.get(n);return e?(Vi(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Zf.set(n,e),e)}/**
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
 */class V_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}V_.type="NONE";const ep=V_;/**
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
 */function mc(n,e,t){return`firebase:${n}:${e}:${t}`}class No{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=mc(this.userKey,i.apiKey,s),this.fullPersistenceKey=mc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Nc(this.auth,{idToken:e}).catch(()=>{});return t?Lr._fromGetAccountInfoResponse(this.auth,t,e):null}return Lr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new No(Ri(ep),e,r);const i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let s=i[0]||Ri(ep);const a=mc(r,e.config.apiKey,e.name);let l=null;for(const h of t)try{const p=await h._get(a);if(p){let g;if(typeof p=="string"){const _=await Nc(e,{idToken:p}).catch(()=>{});if(!_)break;g=await Lr._fromGetAccountInfoResponse(e,_,p)}else g=Lr._fromJSON(e,p);h!==s&&(l=g),s=h;break}}catch{}const c=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!c.length?new No(s,e,r):(s=c[0],l&&await s._set(a,l.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new No(s,e,r))}}/**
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
 */function tp(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(F_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(M_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if($_(e))return"Blackberry";if(q_(e))return"Webos";if(x_(e))return"Safari";if((e.includes("chrome/")||L_(e))&&!e.includes("edge/"))return"Chrome";if(U_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function M_(n=jn()){return/firefox\//i.test(n)}function x_(n=jn()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function L_(n=jn()){return/crios\//i.test(n)}function F_(n=jn()){return/iemobile/i.test(n)}function U_(n=jn()){return/android/i.test(n)}function $_(n=jn()){return/blackberry/i.test(n)}function q_(n=jn()){return/webos/i.test(n)}function kd(n=jn()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function SA(n=jn()){var e;return kd(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function RA(){return BT()&&document.documentMode===10}function B_(n=jn()){return kd(n)||U_(n)||q_(n)||$_(n)||/windows phone/i.test(n)||F_(n)}/**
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
 */function z_(n,e=[]){let t;switch(n){case"Browser":t=tp(jn());break;case"Worker":t=`${tp(jn())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ca}/${r}`}/**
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
 */class CA{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=s=>new Promise((a,l)=>{try{const c=e(s);a(c)}catch(c){l(c)}});r.onAbort=t,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function PA(n,e={}){return Fi(n,"GET","/v2/passwordPolicy",Li(n,e))}/**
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
 */const kA=6;class NA{constructor(e){var t,r,i,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:kA,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(t=c.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(s=c.containsUppercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(a=c.containsNumericCharacter)!==null&&a!==void 0?a:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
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
 */class DA{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new np(this),this.idTokenSubscription=new np(this),this.beforeStateQueue=new CA(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=C_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ri(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await No.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Nc(this,{idToken:e}),r=await Lr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(yr(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return he(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Dc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=uA()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(yr(this.app))return Promise.reject(Pi(this));const t=e?Qt(e):null;return t&&he(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&he(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return yr(this.app)?Promise.reject(Pi(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return yr(this.app)?Promise.reject(Pi(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ri(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await PA(this),t=new NA(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new la("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await bA(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Ri(e)||this._popupRedirectResolver;he(t,this,"argument-error"),this.redirectPersistenceManager=await No.create(this,[Ri(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(he(l,this,"internal-error"),l.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,r,i);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return he(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=z_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(yr(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&aA(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function vs(n){return Qt(n)}class np{constructor(e){this.auth=e,this.observer=null,this.addObserver=QT(t=>this.observer=t)}get next(){return he(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let uu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function OA(n){uu=n}function j_(n){return uu.loadJS(n)}function VA(){return uu.recaptchaEnterpriseScript}function MA(){return uu.gapiScript}function xA(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class LA{constructor(){this.enterprise=new FA}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class FA{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const UA="recaptcha-enterprise",H_="NO_RECAPTCHA";class $A{constructor(e){this.type=UA,this.auth=vs(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,l)=>{_A(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const h=new gA(c);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(c=>{l(c)})})}function i(s,a,l){const c=window.grecaptcha;Jf(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(H_)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new LA().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(l=>{if(!t&&Jf(window.grecaptcha))i(l,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=VA();c.length!==0&&(c+=l),j_(c).then(()=>{i(l,s,a)}).catch(h=>{a(h)})}}).catch(l=>{a(l)})})}}async function rp(n,e,t,r=!1,i=!1){const s=new $A(n);let a;if(i)a=H_;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,h=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Oc(n,e,t,r,i){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await rp(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await rp(n,e,t,t==="getOobCode");return r(n,l)}else return Promise.reject(a)})}/**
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
 */function qA(n,e){const t=Ad(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(Js(s,e??{}))return i;qr(i,"already-initialized")}return t.initialize({options:e})}function BA(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Ri);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function zA(n,e,t){const r=vs(n);he(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=W_(e),{host:a,port:l}=jA(e),c=l===null?"":`:${l}`,h={url:`${s}//${a}${c}/`},p=Object.freeze({host:a,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){he(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),he(Js(h,r.config.emulator)&&Js(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,aa(a)?(y_(`${s}//${a}${c}`),xT("Auth",!0)):HA()}function W_(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function jA(n){const e=W_(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:ip(r.substr(s.length+1))}}else{const[s,a]=r.split(":");return{host:s,port:ip(a)}}}function ip(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function HA(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Nd{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Si("not implemented")}_getIdTokenResponse(e){return Si("not implemented")}_linkToIdToken(e,t){return Si("not implemented")}_getReauthenticationResolver(e){return Si("not implemented")}}async function WA(n,e){return Fi(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function GA(n,e){return Sl(n,"POST","/v1/accounts:signInWithPassword",Li(n,e))}async function KA(n,e){return Fi(n,"POST","/v1/accounts:sendOobCode",Li(n,e))}async function QA(n,e){return KA(n,e)}/**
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
 */async function YA(n,e){return Sl(n,"POST","/v1/accounts:signInWithEmailLink",Li(n,e))}async function JA(n,e){return Sl(n,"POST","/v1/accounts:signInWithEmailLink",Li(n,e))}/**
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
 */class sl extends Nd{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new sl(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new sl(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Oc(e,t,"signInWithPassword",GA);case"emailLink":return YA(e,{email:this._email,oobCode:this._password});default:qr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Oc(e,r,"signUpPassword",WA);case"emailLink":return JA(e,{idToken:t,email:this._email,oobCode:this._password});default:qr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function Do(n,e){return Sl(n,"POST","/v1/accounts:signInWithIdp",Li(n,e))}/**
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
 */const XA="http://localhost";class Xs extends Nd{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Xs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):qr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Sd(t,["providerId","signInMethod"]);if(!r||!i)return null;const a=new Xs(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return Do(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,Do(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Do(e,t)}buildRequest(){const e={requestUri:XA,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Al(t)}return e}}/**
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
 */function ZA(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function e0(n){const e=La(Fa(n)).link,t=e?La(Fa(e)).deep_link_id:null,r=La(Fa(n)).deep_link_id;return(r?La(Fa(r)).link:null)||r||t||e||n}class Dd{constructor(e){var t,r,i,s,a,l;const c=La(Fa(e)),h=(t=c.apiKey)!==null&&t!==void 0?t:null,p=(r=c.oobCode)!==null&&r!==void 0?r:null,g=ZA((i=c.mode)!==null&&i!==void 0?i:null);he(h&&p&&g,"argument-error"),this.apiKey=h,this.operation=g,this.code=p,this.continueUrl=(s=c.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=c.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=c.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=e0(e);try{return new Dd(t)}catch{return null}}}/**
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
 */class ua{constructor(){this.providerId=ua.PROVIDER_ID}static credential(e,t){return sl._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Dd.parseLink(t);return he(r,"argument-error"),sl._fromEmailAndCode(e,r.code,r.tenantId)}}ua.PROVIDER_ID="password";ua.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ua.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class G_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Rl extends G_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Ki extends Rl{constructor(){super("facebook.com")}static credential(e){return Xs._fromParams({providerId:Ki.PROVIDER_ID,signInMethod:Ki.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ki.credentialFromTaggedObject(e)}static credentialFromError(e){return Ki.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ki.credential(e.oauthAccessToken)}catch{return null}}}Ki.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ki.PROVIDER_ID="facebook.com";/**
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
 */class Qi extends Rl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Xs._fromParams({providerId:Qi.PROVIDER_ID,signInMethod:Qi.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Qi.credentialFromTaggedObject(e)}static credentialFromError(e){return Qi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Qi.credential(t,r)}catch{return null}}}Qi.GOOGLE_SIGN_IN_METHOD="google.com";Qi.PROVIDER_ID="google.com";/**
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
 */class Yi extends Rl{constructor(){super("github.com")}static credential(e){return Xs._fromParams({providerId:Yi.PROVIDER_ID,signInMethod:Yi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Yi.credentialFromTaggedObject(e)}static credentialFromError(e){return Yi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Yi.credential(e.oauthAccessToken)}catch{return null}}}Yi.GITHUB_SIGN_IN_METHOD="github.com";Yi.PROVIDER_ID="github.com";/**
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
 */class Ji extends Rl{constructor(){super("twitter.com")}static credential(e,t){return Xs._fromParams({providerId:Ji.PROVIDER_ID,signInMethod:Ji.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ji.credentialFromTaggedObject(e)}static credentialFromError(e){return Ji.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Ji.credential(t,r)}catch{return null}}}Ji.TWITTER_SIGN_IN_METHOD="twitter.com";Ji.PROVIDER_ID="twitter.com";/**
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
 */async function t0(n,e){return Sl(n,"POST","/v1/accounts:signUp",Li(n,e))}/**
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
 */class Zs{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){const s=await Lr._fromIdTokenResponse(e,r,i),a=sp(r);return new Zs({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const i=sp(r);return new Zs({user:e,providerId:i,_tokenResponse:r,operationType:t})}}function sp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class Vc extends xi{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,Vc.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new Vc(e,t,r,i)}}function K_(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Vc._fromErrorAndOperation(n,s,e,r):s})}async function n0(n,e,t=!1){const r=await il(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Zs._forOperation(n,"link",r)}/**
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
 */async function r0(n,e,t=!1){const{auth:r}=n;if(yr(r.app))return Promise.reject(Pi(r));const i="reauthenticate";try{const s=await il(n,K_(r,i,e,n),t);he(s.idToken,r,"internal-error");const a=Pd(s.idToken);he(a,r,"internal-error");const{sub:l}=a;return he(n.uid===l,r,"user-mismatch"),Zs._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&qr(r,"user-mismatch"),s}}/**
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
 */async function Q_(n,e,t=!1){if(yr(n.app))return Promise.reject(Pi(n));const r="signIn",i=await K_(n,r,e),s=await Zs._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function i0(n,e){return Q_(vs(n),e)}/**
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
 */async function Y_(n){const e=vs(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function s0(n,e,t){const r=vs(n);await Oc(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",QA)}async function o0(n,e,t){if(yr(n.app))return Promise.reject(Pi(n));const r=vs(n),a=await Oc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",t0).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&Y_(n),c}),l=await Zs._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(l.user),l}function J_(n,e,t){return yr(n.app)?Promise.reject(Pi(n)):i0(Qt(n),ua.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Y_(n),r})}function a0(n,e,t,r){return Qt(n).onIdTokenChanged(e,t,r)}function l0(n,e,t){return Qt(n).beforeAuthStateChanged(e,t)}function c0(n,e,t,r){return Qt(n).onAuthStateChanged(e,t,r)}function X_(n){return Qt(n).signOut()}async function u0(n){return Qt(n).delete()}const Mc="__sak";/**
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
 */class Z_{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Mc,"1"),this.storage.removeItem(Mc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const h0=1e3,d0=10;class ev extends Z_{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=B_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,c)=>{this.notifyListeners(a,c)});return}const r=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);RA()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,d0):i()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},h0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}ev.type="LOCAL";const f0=ev;/**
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
 */class tv extends Z_{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}tv.type="SESSION";const nv=tv;/**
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
 */function p0(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class hu{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const r=new hu(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(a).map(async h=>h(t.origin,s)),c=await p0(l);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}hu.receivers=[];/**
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
 */function Od(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class m0{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((l,c)=>{const h=Od("",20);i.port1.start();const p=setTimeout(()=>{c(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(g){const _=g;if(_.data.eventId===h)switch(_.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(_.data.response);break;default:clearTimeout(p),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function ri(){return window}function g0(n){ri().location.href=n}/**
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
 */function rv(){return typeof ri().WorkerGlobalScope<"u"&&typeof ri().importScripts=="function"}async function _0(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function v0(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function y0(){return rv()?self:null}/**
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
 */const iv="firebaseLocalStorageDb",w0=1,xc="firebaseLocalStorage",sv="fbase_key";class Cl{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function du(n,e){return n.transaction([xc],e?"readwrite":"readonly").objectStore(xc)}function E0(){const n=indexedDB.deleteDatabase(iv);return new Cl(n).toPromise()}function Uh(){const n=indexedDB.open(iv,w0);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(xc,{keyPath:sv})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(xc)?e(r):(r.close(),await E0(),e(await Uh()))})})}async function op(n,e,t){const r=du(n,!0).put({[sv]:e,value:t});return new Cl(r).toPromise()}async function T0(n,e){const t=du(n,!1).get(e),r=await new Cl(t).toPromise();return r===void 0?null:r.value}function ap(n,e){const t=du(n,!0).delete(e);return new Cl(t).toPromise()}const I0=800,A0=3;class ov{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Uh(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>A0)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return rv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=hu._getInstance(y0()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await _0(),!this.activeServiceWorker)return;this.sender=new m0(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||v0()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Uh();return await op(e,Mc,"1"),await ap(e,Mc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>op(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>T0(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>ap(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=du(i,!1).getAll();return new Cl(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),I0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}ov.type="LOCAL";const b0=ov;new bl(3e4,6e4);/**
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
 */function S0(n,e){return e?Ri(e):(he(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Vd extends Nd{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Do(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Do(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Do(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function R0(n){return Q_(n.auth,new Vd(n),n.bypassAuthState)}function C0(n){const{auth:e,user:t}=n;return he(t,e,"internal-error"),r0(t,new Vd(n),n.bypassAuthState)}async function P0(n){const{auth:e,user:t}=n;return he(t,e,"internal-error"),n0(t,new Vd(n),n.bypassAuthState)}/**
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
 */class av{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:l}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return R0;case"linkViaPopup":case"linkViaRedirect":return P0;case"reauthViaPopup":case"reauthViaRedirect":return C0;default:qr(this.auth,"internal-error")}}resolve(e){Vi(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Vi(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const k0=new bl(2e3,1e4);class bo extends av{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,bo.currentPopupAction&&bo.currentPopupAction.cancel(),bo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return he(e,this.auth,"internal-error"),e}async onExecution(){Vi(this.filter.length===1,"Popup operations only handle one event");const e=Od();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ni(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ni(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,bo.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ni(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,k0.get())};e()}}bo.currentPopupAction=null;/**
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
 */const N0="pendingRedirect",gc=new Map;class D0 extends av{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=gc.get(this.auth._key());if(!e){try{const r=await O0(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}gc.set(this.auth._key(),e)}return this.bypassAuthState||gc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function O0(n,e){const t=x0(e),r=M0(n);if(!await r._isAvailable())return!1;const i=await r._get(t)==="true";return await r._remove(t),i}function V0(n,e){gc.set(n._key(),e)}function M0(n){return Ri(n._redirectPersistence)}function x0(n){return mc(N0,n.config.apiKey,n.name)}async function L0(n,e,t=!1){if(yr(n.app))return Promise.reject(Pi(n));const r=vs(n),i=S0(r,e),a=await new D0(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const F0=600*1e3;class U0{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!$0(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!lv(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(ni(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=F0&&this.cachedEventUids.clear(),this.cachedEventUids.has(lp(e))}saveEventToCache(e){this.cachedEventUids.add(lp(e)),this.lastProcessedEventTime=Date.now()}}function lp(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function lv({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function $0(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return lv(n);default:return!1}}/**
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
 */async function q0(n,e={}){return Fi(n,"GET","/v1/projects",e)}/**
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
 */const B0=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,z0=/^https?/;async function j0(n){if(n.config.emulator)return;const{authorizedDomains:e}=await q0(n);for(const t of e)try{if(H0(t))return}catch{}qr(n,"unauthorized-domain")}function H0(n){const e=Lh(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!z0.test(t))return!1;if(B0.test(n))return r===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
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
 */const W0=new bl(3e4,6e4);function cp(){const n=ri().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function G0(n){return new Promise((e,t)=>{var r,i,s;function a(){cp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{cp(),t(ni(n,"network-request-failed"))},timeout:W0.get()})}if(!((i=(r=ri().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=ri().gapi)===null||s===void 0)&&s.load)a();else{const l=xA("iframefcb");return ri()[l]=()=>{gapi.load?a():t(ni(n,"network-request-failed"))},j_(`${MA()}?onload=${l}`).catch(c=>t(c))}}).catch(e=>{throw _c=null,e})}let _c=null;function K0(n){return _c=_c||G0(n),_c}/**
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
 */const Q0=new bl(5e3,15e3),Y0="__/auth/iframe",J0="emulator/auth/iframe",X0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Z0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function eb(n){const e=n.config;he(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Cd(e,J0):`https://${n.config.authDomain}/${Y0}`,r={apiKey:e.apiKey,appName:n.name,v:ca},i=Z0.get(n.config.apiHost);i&&(r.eid=i);const s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Al(r).slice(1)}`}async function tb(n){const e=await K0(n),t=ri().gapi;return he(t,n,"internal-error"),e.open({where:document.body,url:eb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:X0,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const a=ni(n,"network-request-failed"),l=ri().setTimeout(()=>{s(a)},Q0.get());function c(){ri().clearTimeout(l),i(r)}r.ping(c).then(c,()=>{s(a)})}))}/**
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
 */const nb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},rb=500,ib=600,sb="_blank",ob="http://localhost";class up{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function ab(n,e,t,r=rb,i=ib){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c=Object.assign(Object.assign({},nb),{width:r.toString(),height:i.toString(),top:s,left:a}),h=jn().toLowerCase();t&&(l=L_(h)?sb:t),M_(h)&&(e=e||ob,c.scrollbars="yes");const p=Object.entries(c).reduce((_,[b,E])=>`${_}${b}=${E},`,"");if(SA(h)&&l!=="_self")return lb(e||"",l),new up(null);const g=window.open(e||"",l,p);he(g,n,"popup-blocked");try{g.focus()}catch{}return new up(g)}function lb(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const cb="__/auth/handler",ub="emulator/auth/handler",hb=encodeURIComponent("fac");async function hp(n,e,t,r,i,s){he(n.config.authDomain,n,"auth-domain-config-required"),he(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:ca,eventId:i};if(e instanceof G_){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",KT(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,g]of Object.entries({}))a[p]=g}if(e instanceof Rl){const p=e.getScopes().filter(g=>g!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);const l=a;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const c=await n._getAppCheckToken(),h=c?`#${hb}=${encodeURIComponent(c)}`:"";return`${db(n)}?${Al(l).slice(1)}${h}`}function db({config:n}){return n.emulator?Cd(n,ub):`https://${n.authDomain}/${cb}`}/**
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
 */const ah="webStorageSupport";class fb{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=nv,this._completeRedirectFn=L0,this._overrideRedirectResult=V0}async _openPopup(e,t,r,i){var s;Vi((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await hp(e,t,r,Lh(),i);return ab(e,a,Od())}async _openRedirect(e,t,r,i){await this._originValidation(e);const s=await hp(e,t,r,Lh(),i);return g0(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(Vi(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await tb(e),r=new U0(e);return t.register("authEvent",i=>(he(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(ah,{type:ah},i=>{var s;const a=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[ah];a!==void 0&&t(!!a),qr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=j0(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return B_()||x_()||kd()}}const pb=fb;var dp="@firebase/auth",fp="1.10.8";/**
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
 */class mb{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){he(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function gb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function _b(n){hs(new Di("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;he(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:z_(n)},h=new DA(r,i,s,c);return BA(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),hs(new Di("auth-internal",e=>{const t=vs(e.getProvider("auth").getImmediate());return(r=>new mb(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ci(dp,fp,gb(n)),Ci(dp,fp,"esm2017")}/**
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
 */const vb=300,yb=v_("authIdTokenMaxAge")||vb;let pp=null;const wb=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>yb)return;const i=t==null?void 0:t.token;pp!==i&&(pp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function cv(n=I_()){const e=Ad(n,"auth");if(e.isInitialized())return e.getImmediate();const t=qA(n,{popupRedirectResolver:pb,persistence:[b0,f0,nv]}),r=v_("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const a=wb(s.toString());l0(t,a,()=>a(t.currentUser)),a0(t,l=>a(l))}}const i=OT("auth");return i&&zA(t,`http://${i}`),t}function Eb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}OA({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{const s=ni("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Eb().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});_b("Browser");var Tb="firebase",Ib="11.10.0";/**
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
 */Ci(Tb,Ib,"app");var mp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ss,uv;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(I,v){function w(){}w.prototype=v.prototype,I.D=v.prototype,I.prototype=new w,I.prototype.constructor=I,I.C=function(S,C,N){for(var T=Array(arguments.length-2),Ct=2;Ct<arguments.length;Ct++)T[Ct-2]=arguments[Ct];return v.prototype[C].apply(S,T)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(I,v,w){w||(w=0);var S=Array(16);if(typeof v=="string")for(var C=0;16>C;++C)S[C]=v.charCodeAt(w++)|v.charCodeAt(w++)<<8|v.charCodeAt(w++)<<16|v.charCodeAt(w++)<<24;else for(C=0;16>C;++C)S[C]=v[w++]|v[w++]<<8|v[w++]<<16|v[w++]<<24;v=I.g[0],w=I.g[1],C=I.g[2];var N=I.g[3],T=v+(N^w&(C^N))+S[0]+3614090360&4294967295;v=w+(T<<7&4294967295|T>>>25),T=N+(C^v&(w^C))+S[1]+3905402710&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(w^N&(v^w))+S[2]+606105819&4294967295,C=N+(T<<17&4294967295|T>>>15),T=w+(v^C&(N^v))+S[3]+3250441966&4294967295,w=C+(T<<22&4294967295|T>>>10),T=v+(N^w&(C^N))+S[4]+4118548399&4294967295,v=w+(T<<7&4294967295|T>>>25),T=N+(C^v&(w^C))+S[5]+1200080426&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(w^N&(v^w))+S[6]+2821735955&4294967295,C=N+(T<<17&4294967295|T>>>15),T=w+(v^C&(N^v))+S[7]+4249261313&4294967295,w=C+(T<<22&4294967295|T>>>10),T=v+(N^w&(C^N))+S[8]+1770035416&4294967295,v=w+(T<<7&4294967295|T>>>25),T=N+(C^v&(w^C))+S[9]+2336552879&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(w^N&(v^w))+S[10]+4294925233&4294967295,C=N+(T<<17&4294967295|T>>>15),T=w+(v^C&(N^v))+S[11]+2304563134&4294967295,w=C+(T<<22&4294967295|T>>>10),T=v+(N^w&(C^N))+S[12]+1804603682&4294967295,v=w+(T<<7&4294967295|T>>>25),T=N+(C^v&(w^C))+S[13]+4254626195&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(w^N&(v^w))+S[14]+2792965006&4294967295,C=N+(T<<17&4294967295|T>>>15),T=w+(v^C&(N^v))+S[15]+1236535329&4294967295,w=C+(T<<22&4294967295|T>>>10),T=v+(C^N&(w^C))+S[1]+4129170786&4294967295,v=w+(T<<5&4294967295|T>>>27),T=N+(w^C&(v^w))+S[6]+3225465664&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^w&(N^v))+S[11]+643717713&4294967295,C=N+(T<<14&4294967295|T>>>18),T=w+(N^v&(C^N))+S[0]+3921069994&4294967295,w=C+(T<<20&4294967295|T>>>12),T=v+(C^N&(w^C))+S[5]+3593408605&4294967295,v=w+(T<<5&4294967295|T>>>27),T=N+(w^C&(v^w))+S[10]+38016083&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^w&(N^v))+S[15]+3634488961&4294967295,C=N+(T<<14&4294967295|T>>>18),T=w+(N^v&(C^N))+S[4]+3889429448&4294967295,w=C+(T<<20&4294967295|T>>>12),T=v+(C^N&(w^C))+S[9]+568446438&4294967295,v=w+(T<<5&4294967295|T>>>27),T=N+(w^C&(v^w))+S[14]+3275163606&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^w&(N^v))+S[3]+4107603335&4294967295,C=N+(T<<14&4294967295|T>>>18),T=w+(N^v&(C^N))+S[8]+1163531501&4294967295,w=C+(T<<20&4294967295|T>>>12),T=v+(C^N&(w^C))+S[13]+2850285829&4294967295,v=w+(T<<5&4294967295|T>>>27),T=N+(w^C&(v^w))+S[2]+4243563512&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^w&(N^v))+S[7]+1735328473&4294967295,C=N+(T<<14&4294967295|T>>>18),T=w+(N^v&(C^N))+S[12]+2368359562&4294967295,w=C+(T<<20&4294967295|T>>>12),T=v+(w^C^N)+S[5]+4294588738&4294967295,v=w+(T<<4&4294967295|T>>>28),T=N+(v^w^C)+S[8]+2272392833&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^w)+S[11]+1839030562&4294967295,C=N+(T<<16&4294967295|T>>>16),T=w+(C^N^v)+S[14]+4259657740&4294967295,w=C+(T<<23&4294967295|T>>>9),T=v+(w^C^N)+S[1]+2763975236&4294967295,v=w+(T<<4&4294967295|T>>>28),T=N+(v^w^C)+S[4]+1272893353&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^w)+S[7]+4139469664&4294967295,C=N+(T<<16&4294967295|T>>>16),T=w+(C^N^v)+S[10]+3200236656&4294967295,w=C+(T<<23&4294967295|T>>>9),T=v+(w^C^N)+S[13]+681279174&4294967295,v=w+(T<<4&4294967295|T>>>28),T=N+(v^w^C)+S[0]+3936430074&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^w)+S[3]+3572445317&4294967295,C=N+(T<<16&4294967295|T>>>16),T=w+(C^N^v)+S[6]+76029189&4294967295,w=C+(T<<23&4294967295|T>>>9),T=v+(w^C^N)+S[9]+3654602809&4294967295,v=w+(T<<4&4294967295|T>>>28),T=N+(v^w^C)+S[12]+3873151461&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^w)+S[15]+530742520&4294967295,C=N+(T<<16&4294967295|T>>>16),T=w+(C^N^v)+S[2]+3299628645&4294967295,w=C+(T<<23&4294967295|T>>>9),T=v+(C^(w|~N))+S[0]+4096336452&4294967295,v=w+(T<<6&4294967295|T>>>26),T=N+(w^(v|~C))+S[7]+1126891415&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~w))+S[14]+2878612391&4294967295,C=N+(T<<15&4294967295|T>>>17),T=w+(N^(C|~v))+S[5]+4237533241&4294967295,w=C+(T<<21&4294967295|T>>>11),T=v+(C^(w|~N))+S[12]+1700485571&4294967295,v=w+(T<<6&4294967295|T>>>26),T=N+(w^(v|~C))+S[3]+2399980690&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~w))+S[10]+4293915773&4294967295,C=N+(T<<15&4294967295|T>>>17),T=w+(N^(C|~v))+S[1]+2240044497&4294967295,w=C+(T<<21&4294967295|T>>>11),T=v+(C^(w|~N))+S[8]+1873313359&4294967295,v=w+(T<<6&4294967295|T>>>26),T=N+(w^(v|~C))+S[15]+4264355552&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~w))+S[6]+2734768916&4294967295,C=N+(T<<15&4294967295|T>>>17),T=w+(N^(C|~v))+S[13]+1309151649&4294967295,w=C+(T<<21&4294967295|T>>>11),T=v+(C^(w|~N))+S[4]+4149444226&4294967295,v=w+(T<<6&4294967295|T>>>26),T=N+(w^(v|~C))+S[11]+3174756917&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~w))+S[2]+718787259&4294967295,C=N+(T<<15&4294967295|T>>>17),T=w+(N^(C|~v))+S[9]+3951481745&4294967295,I.g[0]=I.g[0]+v&4294967295,I.g[1]=I.g[1]+(C+(T<<21&4294967295|T>>>11))&4294967295,I.g[2]=I.g[2]+C&4294967295,I.g[3]=I.g[3]+N&4294967295}r.prototype.u=function(I,v){v===void 0&&(v=I.length);for(var w=v-this.blockSize,S=this.B,C=this.h,N=0;N<v;){if(C==0)for(;N<=w;)i(this,I,N),N+=this.blockSize;if(typeof I=="string"){for(;N<v;)if(S[C++]=I.charCodeAt(N++),C==this.blockSize){i(this,S),C=0;break}}else for(;N<v;)if(S[C++]=I[N++],C==this.blockSize){i(this,S),C=0;break}}this.h=C,this.o+=v},r.prototype.v=function(){var I=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);I[0]=128;for(var v=1;v<I.length-8;++v)I[v]=0;var w=8*this.o;for(v=I.length-8;v<I.length;++v)I[v]=w&255,w/=256;for(this.u(I),I=Array(16),v=w=0;4>v;++v)for(var S=0;32>S;S+=8)I[w++]=this.g[v]>>>S&255;return I};function s(I,v){var w=l;return Object.prototype.hasOwnProperty.call(w,I)?w[I]:w[I]=v(I)}function a(I,v){this.h=v;for(var w=[],S=!0,C=I.length-1;0<=C;C--){var N=I[C]|0;S&&N==v||(w[C]=N,S=!1)}this.g=w}var l={};function c(I){return-128<=I&&128>I?s(I,function(v){return new a([v|0],0>v?-1:0)}):new a([I|0],0>I?-1:0)}function h(I){if(isNaN(I)||!isFinite(I))return g;if(0>I)return R(h(-I));for(var v=[],w=1,S=0;I>=w;S++)v[S]=I/w|0,w*=4294967296;return new a(v,0)}function p(I,v){if(I.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(I.charAt(0)=="-")return R(p(I.substring(1),v));if(0<=I.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=h(Math.pow(v,8)),S=g,C=0;C<I.length;C+=8){var N=Math.min(8,I.length-C),T=parseInt(I.substring(C,C+N),v);8>N?(N=h(Math.pow(v,N)),S=S.j(N).add(h(T))):(S=S.j(w),S=S.add(h(T)))}return S}var g=c(0),_=c(1),b=c(16777216);n=a.prototype,n.m=function(){if(O(this))return-R(this).m();for(var I=0,v=1,w=0;w<this.g.length;w++){var S=this.i(w);I+=(0<=S?S:4294967296+S)*v,v*=4294967296}return I},n.toString=function(I){if(I=I||10,2>I||36<I)throw Error("radix out of range: "+I);if(E(this))return"0";if(O(this))return"-"+R(this).toString(I);for(var v=h(Math.pow(I,6)),w=this,S="";;){var C=re(w,v).g;w=L(w,C.j(v));var N=((0<w.g.length?w.g[0]:w.h)>>>0).toString(I);if(w=C,E(w))return N+S;for(;6>N.length;)N="0"+N;S=N+S}},n.i=function(I){return 0>I?0:I<this.g.length?this.g[I]:this.h};function E(I){if(I.h!=0)return!1;for(var v=0;v<I.g.length;v++)if(I.g[v]!=0)return!1;return!0}function O(I){return I.h==-1}n.l=function(I){return I=L(this,I),O(I)?-1:E(I)?0:1};function R(I){for(var v=I.g.length,w=[],S=0;S<v;S++)w[S]=~I.g[S];return new a(w,~I.h).add(_)}n.abs=function(){return O(this)?R(this):this},n.add=function(I){for(var v=Math.max(this.g.length,I.g.length),w=[],S=0,C=0;C<=v;C++){var N=S+(this.i(C)&65535)+(I.i(C)&65535),T=(N>>>16)+(this.i(C)>>>16)+(I.i(C)>>>16);S=T>>>16,N&=65535,T&=65535,w[C]=T<<16|N}return new a(w,w[w.length-1]&-2147483648?-1:0)};function L(I,v){return I.add(R(v))}n.j=function(I){if(E(this)||E(I))return g;if(O(this))return O(I)?R(this).j(R(I)):R(R(this).j(I));if(O(I))return R(this.j(R(I)));if(0>this.l(b)&&0>I.l(b))return h(this.m()*I.m());for(var v=this.g.length+I.g.length,w=[],S=0;S<2*v;S++)w[S]=0;for(S=0;S<this.g.length;S++)for(var C=0;C<I.g.length;C++){var N=this.i(S)>>>16,T=this.i(S)&65535,Ct=I.i(C)>>>16,Hn=I.i(C)&65535;w[2*S+2*C]+=T*Hn,$(w,2*S+2*C),w[2*S+2*C+1]+=N*Hn,$(w,2*S+2*C+1),w[2*S+2*C+1]+=T*Ct,$(w,2*S+2*C+1),w[2*S+2*C+2]+=N*Ct,$(w,2*S+2*C+2)}for(S=0;S<v;S++)w[S]=w[2*S+1]<<16|w[2*S];for(S=v;S<2*v;S++)w[S]=0;return new a(w,0)};function $(I,v){for(;(I[v]&65535)!=I[v];)I[v+1]+=I[v]>>>16,I[v]&=65535,v++}function z(I,v){this.g=I,this.h=v}function re(I,v){if(E(v))throw Error("division by zero");if(E(I))return new z(g,g);if(O(I))return v=re(R(I),v),new z(R(v.g),R(v.h));if(O(v))return v=re(I,R(v)),new z(R(v.g),v.h);if(30<I.g.length){if(O(I)||O(v))throw Error("slowDivide_ only works with positive integers.");for(var w=_,S=v;0>=S.l(I);)w=le(w),S=le(S);var C=W(w,1),N=W(S,1);for(S=W(S,2),w=W(w,2);!E(S);){var T=N.add(S);0>=T.l(I)&&(C=C.add(w),N=T),S=W(S,1),w=W(w,1)}return v=L(I,C.j(v)),new z(C,v)}for(C=g;0<=I.l(v);){for(w=Math.max(1,Math.floor(I.m()/v.m())),S=Math.ceil(Math.log(w)/Math.LN2),S=48>=S?1:Math.pow(2,S-48),N=h(w),T=N.j(v);O(T)||0<T.l(I);)w-=S,N=h(w),T=N.j(v);E(N)&&(N=_),C=C.add(N),I=L(I,T)}return new z(C,I)}n.A=function(I){return re(this,I).h},n.and=function(I){for(var v=Math.max(this.g.length,I.g.length),w=[],S=0;S<v;S++)w[S]=this.i(S)&I.i(S);return new a(w,this.h&I.h)},n.or=function(I){for(var v=Math.max(this.g.length,I.g.length),w=[],S=0;S<v;S++)w[S]=this.i(S)|I.i(S);return new a(w,this.h|I.h)},n.xor=function(I){for(var v=Math.max(this.g.length,I.g.length),w=[],S=0;S<v;S++)w[S]=this.i(S)^I.i(S);return new a(w,this.h^I.h)};function le(I){for(var v=I.g.length+1,w=[],S=0;S<v;S++)w[S]=I.i(S)<<1|I.i(S-1)>>>31;return new a(w,I.h)}function W(I,v){var w=v>>5;v%=32;for(var S=I.g.length-w,C=[],N=0;N<S;N++)C[N]=0<v?I.i(N+w)>>>v|I.i(N+w+1)<<32-v:I.i(N+w);return new a(C,I.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,uv=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=p,ss=a}).apply(typeof mp<"u"?mp:typeof self<"u"?self:typeof window<"u"?window:{});var nc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var hv,Ua,dv,vc,$h,fv,pv,mv;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,d){return o==Array.prototype||o==Object.prototype||(o[u]=d.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof nc=="object"&&nc];for(var u=0;u<o.length;++u){var d=o[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var d=r;o=o.split(".");for(var m=0;m<o.length-1;m++){var k=o[m];if(!(k in d))break e;d=d[k]}o=o[o.length-1],m=d[o],u=u(m),u!=m&&u!=null&&e(d,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var d=0,m=!1,k={next:function(){if(!m&&d<o.length){var M=d++;return{value:u(M,o[M]),done:!1}}return m=!0,{done:!0,value:void 0}}};return k[Symbol.iterator]=function(){return k},k}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,d){return d})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},l=this||self;function c(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function p(o,u,d){return o.call.apply(o.bind,arguments)}function g(o,u,d){if(!o)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var k=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(k,m),o.apply(u,k)}}return function(){return o.apply(u,arguments)}}function _(o,u,d){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:g,_.apply(null,arguments)}function b(o,u){var d=Array.prototype.slice.call(arguments,1);return function(){var m=d.slice();return m.push.apply(m,arguments),o.apply(this,m)}}function E(o,u){function d(){}d.prototype=u.prototype,o.aa=u.prototype,o.prototype=new d,o.prototype.constructor=o,o.Qb=function(m,k,M){for(var B=Array(arguments.length-2),je=2;je<arguments.length;je++)B[je-2]=arguments[je];return u.prototype[k].apply(m,B)}}function O(o){const u=o.length;if(0<u){const d=Array(u);for(let m=0;m<u;m++)d[m]=o[m];return d}return[]}function R(o,u){for(let d=1;d<arguments.length;d++){const m=arguments[d];if(c(m)){const k=o.length||0,M=m.length||0;o.length=k+M;for(let B=0;B<M;B++)o[k+B]=m[B]}else o.push(m)}}class L{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function $(o){return/^[\s\xa0]*$/.test(o)}function z(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function re(o){return re[" "](o),o}re[" "]=function(){};var le=z().indexOf("Gecko")!=-1&&!(z().toLowerCase().indexOf("webkit")!=-1&&z().indexOf("Edge")==-1)&&!(z().indexOf("Trident")!=-1||z().indexOf("MSIE")!=-1)&&z().indexOf("Edge")==-1;function W(o,u,d){for(const m in o)u.call(d,o[m],m,o)}function I(o,u){for(const d in o)u.call(void 0,o[d],d,o)}function v(o){const u={};for(const d in o)u[d]=o[d];return u}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function S(o,u){let d,m;for(let k=1;k<arguments.length;k++){m=arguments[k];for(d in m)o[d]=m[d];for(let M=0;M<w.length;M++)d=w[M],Object.prototype.hasOwnProperty.call(m,d)&&(o[d]=m[d])}}function C(o){var u=1;o=o.split(":");const d=[];for(;0<u&&o.length;)d.push(o.shift()),u--;return o.length&&d.push(o.join(":")),d}function N(o){l.setTimeout(()=>{throw o},0)}function T(){var o=Z;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Ct{constructor(){this.h=this.g=null}add(u,d){const m=Hn.get();m.set(u,d),this.h?this.h.next=m:this.g=m,this.h=m}}var Hn=new L(()=>new di,o=>o.reset());class di{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let Yn,An=!1,Z=new Ct,Jt=()=>{const o=l.Promise.resolve(void 0);Yn=()=>{o.then(Jn)}};var Jn=()=>{for(var o;o=T();){try{o.h.call(o.g)}catch(d){N(d)}var u=Hn;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}An=!1};function dr(){this.s=this.s,this.C=this.C}dr.prototype.s=!1,dr.prototype.ma=function(){this.s||(this.s=!0,this.N())},dr.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Xt(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}Xt.prototype.h=function(){this.defaultPrevented=!0};var ys=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const d=()=>{};l.addEventListener("test",d,u),l.removeEventListener("test",d,u)}catch{}return o})();function rr(o,u){if(Xt.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var d=this.type=o.type,m=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(le){e:{try{re(u.nodeName);var k=!0;break e}catch{}k=!1}k||(u=null)}}else d=="mouseover"?u=o.fromElement:d=="mouseout"&&(u=o.toElement);this.relatedTarget=u,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:fi[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&rr.aa.h.call(this)}}E(rr,Xt);var fi={2:"touch",3:"pen",4:"mouse"};rr.prototype.h=function(){rr.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Ir="closure_listenable_"+(1e6*Math.random()|0),fr=0;function jr(o,u,d,m,k){this.listener=o,this.proxy=null,this.src=u,this.type=d,this.capture=!!m,this.ha=k,this.key=++fr,this.da=this.fa=!1}function Ar(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function pi(o){this.src=o,this.g={},this.h=0}pi.prototype.add=function(o,u,d,m,k){var M=o.toString();o=this.g[M],o||(o=this.g[M]=[],this.h++);var B=$i(o,u,m,k);return-1<B?(u=o[B],d||(u.fa=!1)):(u=new jr(u,this.src,M,!!m,k),u.fa=d,o.push(u)),u};function pe(o,u){var d=u.type;if(d in o.g){var m=o.g[d],k=Array.prototype.indexOf.call(m,u,void 0),M;(M=0<=k)&&Array.prototype.splice.call(m,k,1),M&&(Ar(u),o.g[d].length==0&&(delete o.g[d],o.h--))}}function $i(o,u,d,m){for(var k=0;k<o.length;++k){var M=o[k];if(!M.da&&M.listener==u&&M.capture==!!d&&M.ha==m)return k}return-1}var br="closure_lm_"+(1e6*Math.random()|0),un={};function qi(o,u,d,m,k){if(Array.isArray(u)){for(var M=0;M<u.length;M++)qi(o,u[M],d,m,k);return null}return d=Ll(d),o&&o[Ir]?o.K(u,d,h(m)?!!m.capture:!1,k):ao(o,u,d,!1,m,k)}function ao(o,u,d,m,k,M){if(!u)throw Error("Invalid event type");var B=h(k)?!!k.capture:!!k,je=Bi(o);if(je||(o[br]=je=new pi(o)),d=je.add(u,d,m,B,M),d.proxy)return d;if(m=Vn(),d.proxy=m,m.src=o,m.listener=d,o.addEventListener)ys||(k=B),k===void 0&&(k=!1),o.addEventListener(u.toString(),m,k);else if(o.attachEvent)o.attachEvent(Es(u.toString()),m);else if(o.addListener&&o.removeListener)o.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Vn(){function o(d){return u.call(o.src,o.listener,d)}const u=lo;return o}function mi(o,u,d,m,k){if(Array.isArray(u))for(var M=0;M<u.length;M++)mi(o,u[M],d,m,k);else m=h(m)?!!m.capture:!!m,d=Ll(d),o&&o[Ir]?(o=o.i,u=String(u).toString(),u in o.g&&(M=o.g[u],d=$i(M,d,m,k),-1<d&&(Ar(M[d]),Array.prototype.splice.call(M,d,1),M.length==0&&(delete o.g[u],o.h--)))):o&&(o=Bi(o))&&(u=o.g[u.toString()],o=-1,u&&(o=$i(u,d,m,k)),(d=-1<o?u[o]:null)&&ws(d))}function ws(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Ir])pe(u.i,o);else{var d=o.type,m=o.proxy;u.removeEventListener?u.removeEventListener(d,m,o.capture):u.detachEvent?u.detachEvent(Es(d),m):u.addListener&&u.removeListener&&u.removeListener(m),(d=Bi(u))?(pe(d,o),d.h==0&&(d.src=null,u[br]=null)):Ar(o)}}}function Es(o){return o in un?un[o]:un[o]="on"+o}function lo(o,u){if(o.da)o=!0;else{u=new rr(u,this);var d=o.listener,m=o.ha||o.src;o.fa&&ws(o),o=d.call(m,u)}return o}function Bi(o){return o=o[br],o instanceof pi?o:null}var gi="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ll(o){return typeof o=="function"?o:(o[gi]||(o[gi]=function(u){return o.handleEvent(u)}),o[gi])}function $t(){dr.call(this),this.i=new pi(this),this.M=this,this.F=null}E($t,dr),$t.prototype[Ir]=!0,$t.prototype.removeEventListener=function(o,u,d,m){mi(this,o,u,d,m)};function Zt(o,u){var d,m=o.F;if(m)for(d=[];m;m=m.F)d.push(m);if(o=o.M,m=u.type||u,typeof u=="string")u=new Xt(u,o);else if(u instanceof Xt)u.target=u.target||o;else{var k=u;u=new Xt(m,o),S(u,k)}if(k=!0,d)for(var M=d.length-1;0<=M;M--){var B=u.g=d[M];k=_i(B,m,!0,u)&&k}if(B=u.g=o,k=_i(B,m,!0,u)&&k,k=_i(B,m,!1,u)&&k,d)for(M=0;M<d.length;M++)B=u.g=d[M],k=_i(B,m,!1,u)&&k}$t.prototype.N=function(){if($t.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var d=o.g[u],m=0;m<d.length;m++)Ar(d[m]);delete o.g[u],o.h--}}this.F=null},$t.prototype.K=function(o,u,d,m){return this.i.add(String(o),u,!1,d,m)},$t.prototype.L=function(o,u,d,m){return this.i.add(String(o),u,!0,d,m)};function _i(o,u,d,m){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var k=!0,M=0;M<u.length;++M){var B=u[M];if(B&&!B.da&&B.capture==d){var je=B.listener,Ft=B.ha||B.src;B.fa&&pe(o.i,B),k=je.call(Ft,m)!==!1&&k}}return k&&!m.defaultPrevented}function pa(o,u,d){if(typeof o=="function")d&&(o=_(o,d));else if(o&&typeof o.handleEvent=="function")o=_(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:l.setTimeout(o,u||0)}function Ts(o){o.g=pa(()=>{o.g=null,o.i&&(o.i=!1,Ts(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class xu extends dr{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Ts(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Is(o){dr.call(this),this.h=o,this.g={}}E(Is,dr);var Fl=[];function Ul(o){W(o.g,function(u,d){this.g.hasOwnProperty(d)&&ws(u)},o),o.g={}}Is.prototype.N=function(){Is.aa.N.call(this),Ul(this)},Is.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var zi=l.JSON.stringify,Lu=l.JSON.parse,$l=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function As(){}As.prototype.h=null;function ql(o){return o.h||(o.h=o.i())}function Bl(){}var bs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ma(){Xt.call(this,"d")}E(ma,Xt);function co(){Xt.call(this,"c")}E(co,Xt);var vi={},zl=null;function uo(){return zl=zl||new $t}vi.La="serverreachability";function ga(o){Xt.call(this,vi.La,o)}E(ga,Xt);function Ss(o){const u=uo();Zt(u,new ga(u))}vi.STAT_EVENT="statevent";function hn(o,u){Xt.call(this,vi.STAT_EVENT,o),this.stat=u}E(hn,Xt);function bn(o){const u=uo();Zt(u,new hn(u,o))}vi.Ma="timingevent";function jl(o,u){Xt.call(this,vi.Ma,o),this.size=u}E(jl,Xt);function Rs(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},u)}function Cs(){this.g=!0}Cs.prototype.xa=function(){this.g=!1};function Sn(o,u,d,m,k,M){o.info(function(){if(o.g)if(M)for(var B="",je=M.split("&"),Ft=0;Ft<je.length;Ft++){var ke=je[Ft].split("=");if(1<ke.length){var te=ke[0];ke=ke[1];var X=te.split("_");B=2<=X.length&&X[1]=="type"?B+(te+"="+ke+"&"):B+(te+"=redacted&")}}else B=null;else B=M;return"XMLHTTP REQ ("+m+") [attempt "+k+"]: "+u+`
`+d+`
`+B})}function _a(o,u,d,m,k,M,B){o.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+k+"]: "+u+`
`+d+`
`+M+" "+B})}function Mn(o,u,d,m){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+pr(o,d)+(m?" "+m:"")})}function Fu(o,u){o.info(function(){return"TIMEOUT: "+u})}Cs.prototype.info=function(){};function pr(o,u){if(!o.g)return u;if(!u)return null;try{var d=JSON.parse(u);if(d){for(o=0;o<d.length;o++)if(Array.isArray(d[o])){var m=d[o];if(!(2>m.length)){var k=m[1];if(Array.isArray(k)&&!(1>k.length)){var M=k[0];if(M!="noop"&&M!="stop"&&M!="close")for(var B=1;B<k.length;B++)k[B]=""}}}}return zi(d)}catch{return u}}var ho={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Hl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},fo;function po(){}E(po,As),po.prototype.g=function(){return new XMLHttpRequest},po.prototype.i=function(){return{}},fo=new po;function Hr(o,u,d,m){this.j=o,this.i=u,this.l=d,this.R=m||1,this.U=new Is(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new va}function va(){this.i=null,this.g="",this.h=!1}var ya={},wa={};function Ea(o,u,d){o.L=1,o.v=bt(Ke(u)),o.m=d,o.P=!0,Wl(o,null)}function Wl(o,u){o.F=Date.now(),Ps(o),o.A=Ke(o.v);var d=o.A,m=o.R;Array.isArray(m)||(m=[String(m)]),it(d.i,"t",m),o.C=0,d=o.j.J,o.h=new va,o.g=wi(o.j,d?u:null,!o.m),0<o.O&&(o.M=new xu(_(o.Y,o,o.g),o.O)),u=o.U,d=o.g,m=o.ca;var k="readystatechange";Array.isArray(k)||(k&&(Fl[0]=k.toString()),k=Fl);for(var M=0;M<k.length;M++){var B=qi(d,k[M],m||u.handleEvent,!1,u.h||u);if(!B)break;u.g[B.key]=B}u=o.H?v(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),Ss(),Sn(o.i,o.u,o.A,o.l,o.R,o.m)}Hr.prototype.ca=function(o){o=o.target;const u=this.M;u&&Et(o)==3?u.j():this.Y(o)},Hr.prototype.Y=function(o){try{if(o==this.g)e:{const X=Et(this.g);var u=this.g.Ba();const He=this.g.Z();if(!(3>X)&&(X!=3||this.g&&(this.h.h||this.g.oa()||en(this.g)))){this.J||X!=4||u==7||(u==8||0>=He?Ss(3):Ss(2)),mo(this);var d=this.g.Z();this.X=d;t:if(Gl(this)){var m=en(this.g);o="";var k=m.length,M=Et(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){yi(this),ks(this);var B="";break t}this.h.i=new l.TextDecoder}for(u=0;u<k;u++)this.h.h=!0,o+=this.h.i.decode(m[u],{stream:!(M&&u==k-1)});m.length=0,this.h.g+=o,this.C=0,B=this.h.g}else B=this.g.oa();if(this.o=d==200,_a(this.i,this.u,this.A,this.l,this.R,X,d),this.o){if(this.T&&!this.K){t:{if(this.g){var je,Ft=this.g;if((je=Ft.g?Ft.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!$(je)){var ke=je;break t}}ke=null}if(d=ke)Mn(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ta(this,d);else{this.o=!1,this.s=3,bn(12),yi(this),ks(this);break e}}if(this.P){d=!0;let nt;for(;!this.J&&this.C<B.length;)if(nt=Uu(this,B),nt==wa){X==4&&(this.s=4,bn(14),d=!1),Mn(this.i,this.l,null,"[Incomplete Response]");break}else if(nt==ya){this.s=4,bn(15),Mn(this.i,this.l,B,"[Invalid Chunk]"),d=!1;break}else Mn(this.i,this.l,nt,null),Ta(this,nt);if(Gl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),X!=4||B.length!=0||this.h.h||(this.s=1,bn(16),d=!1),this.o=this.o&&d,!d)Mn(this.i,this.l,B,"[Invalid Chunked Response]"),yi(this),ks(this);else if(0<B.length&&!this.W){this.W=!0;var te=this.j;te.g==this&&te.ba&&!te.M&&(te.j.info("Great, no buffering proxy detected. Bytes received: "+B.length),nn(te),te.M=!0,bn(11))}}else Mn(this.i,this.l,B,null),Ta(this,B);X==4&&yi(this),this.o&&!this.J&&(X==4?lt(this.j,this):(this.o=!1,Ps(this)))}else Cn(this.g),d==400&&0<B.indexOf("Unknown SID")?(this.s=3,bn(12)):(this.s=0,bn(13)),yi(this),ks(this)}}}catch{}finally{}};function Gl(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Uu(o,u){var d=o.C,m=u.indexOf(`
`,d);return m==-1?wa:(d=Number(u.substring(d,m)),isNaN(d)?ya:(m+=1,m+d>u.length?wa:(u=u.slice(m,m+d),o.C=m+d,u)))}Hr.prototype.cancel=function(){this.J=!0,yi(this)};function Ps(o){o.S=Date.now()+o.I,Kl(o,o.I)}function Kl(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Rs(_(o.ba,o),u)}function mo(o){o.B&&(l.clearTimeout(o.B),o.B=null)}Hr.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Fu(this.i,this.A),this.L!=2&&(Ss(),bn(17)),yi(this),this.s=2,ks(this)):Kl(this,this.S-o)};function ks(o){o.j.G==0||o.J||lt(o.j,o)}function yi(o){mo(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,Ul(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Ta(o,u){try{var d=o.j;if(d.G!=0&&(d.g==o||Y(d.h,o))){if(!o.K&&Y(d.h,o)&&d.G==3){try{var m=d.Da.g.parse(u)}catch{m=null}if(Array.isArray(m)&&m.length==3){var k=m;if(k[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<o.F)Fe(d),J(d);else break e;Dt(d),bn(18)}}else d.za=k[1],0<d.za-d.T&&37500>k[2]&&d.F&&d.v==0&&!d.C&&(d.C=Rs(_(d.Za,d),6e3));if(1>=ue(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else rn(d,11)}else if((o.K||d.g==o)&&Fe(d),!$(u))for(k=d.Da.g.parse(u),u=0;u<k.length;u++){let ke=k[u];if(d.T=ke[0],ke=ke[1],d.G==2)if(ke[0]=="c"){d.K=ke[1],d.ia=ke[2];const te=ke[3];te!=null&&(d.la=te,d.j.info("VER="+d.la));const X=ke[4];X!=null&&(d.Aa=X,d.j.info("SVER="+d.Aa));const He=ke[5];He!=null&&typeof He=="number"&&0<He&&(m=1.5*He,d.L=m,d.j.info("backChannelRequestTimeoutMs_="+m)),m=d;const nt=o.g;if(nt){const mn=nt.g?nt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(mn){var M=m.h;M.g||mn.indexOf("spdy")==-1&&mn.indexOf("quic")==-1&&mn.indexOf("h2")==-1||(M.j=M.l,M.g=new Set,M.h&&(Ge(M,M.h),M.h=null))}if(m.D){const En=nt.g?nt.g.getResponseHeader("X-HTTP-Session-Id"):null;En&&(m.ya=En,ye(m.I,m.D,En))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-o.F,d.j.info("Handshake RTT: "+d.R+"ms")),m=d;var B=o;if(m.qa=ji(m,m.J?m.ia:null,m.W),B.K){et(m.h,B);var je=B,Ft=m.L;Ft&&(je.I=Ft),je.B&&(mo(je),Ps(je)),m.g=B}else pn(m);0<d.i.length&&vt(d)}else ke[0]!="stop"&&ke[0]!="close"||rn(d,7);else d.G==3&&(ke[0]=="stop"||ke[0]=="close"?ke[0]=="stop"?rn(d,7):St(d):ke[0]!="noop"&&d.l&&d.l.ta(ke),d.v=0)}}Ss(4)}catch{}}var D=class{constructor(o,u){this.g=o,this.map=u}};function U(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ee(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function ue(o){return o.h?1:o.g?o.g.size:0}function Y(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function Ge(o,u){o.g?o.g.add(u):o.h=u}function et(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}U.prototype.cancel=function(){if(this.i=Ne(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Ne(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const d of o.g.values())u=u.concat(d.D);return u}return O(o.i)}function Pt(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(c(o)){for(var u=[],d=o.length,m=0;m<d;m++)u.push(o[m]);return u}u=[],d=0;for(m in o)u[d++]=o[m];return u}function yt(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(c(o)||typeof o=="string"){var u=[];o=o.length;for(var d=0;d<o;d++)u.push(d);return u}u=[],d=0;for(const m in o)u[d++]=m;return u}}}function rt(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(c(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var d=yt(o),m=Pt(o),k=m.length,M=0;M<k;M++)u.call(void 0,m[M],d&&d[M],o)}var mt=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function xe(o,u){if(o){o=o.split("&");for(var d=0;d<o.length;d++){var m=o[d].indexOf("="),k=null;if(0<=m){var M=o[d].substring(0,m);k=o[d].substring(m+1)}else M=o[d];u(M,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function Ee(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Ee){this.h=o.h,gt(this,o.j),this.o=o.o,this.g=o.g,At(this,o.s),this.l=o.l;var u=o.i,d=new Ye;d.i=u.i,u.g&&(d.g=new Map(u.g),d.h=u.h),xt(this,d),this.m=o.m}else o&&(u=String(o).match(mt))?(this.h=!1,gt(this,u[1]||"",!0),this.o=kt(u[2]||""),this.g=kt(u[3]||"",!0),At(this,u[4]),this.l=kt(u[5]||"",!0),xt(this,u[6]||"",!0),this.m=kt(u[7]||"")):(this.h=!1,this.i=new Ye(null,this.h))}Ee.prototype.toString=function(){var o=[],u=this.j;u&&o.push(Lt(u,Qe,!0),":");var d=this.g;return(d||u=="file")&&(o.push("//"),(u=this.o)&&o.push(Lt(u,Qe,!0),"@"),o.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&o.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(Lt(d,d.charAt(0)=="/"?Be:ce,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",Lt(d,ct)),o.join("")};function Ke(o){return new Ee(o)}function gt(o,u,d){o.j=d?kt(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function At(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function xt(o,u,d){u instanceof Ye?(o.i=u,Wn(o.i,o.h)):(d||(u=Lt(u,tt)),o.i=new Ye(u,o.h))}function ye(o,u,d){o.i.set(u,d)}function bt(o){return ye(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function kt(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Lt(o,u,d){return typeof o=="string"?(o=encodeURI(o).replace(u,we),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function we(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Qe=/[#\/\?@]/g,ce=/[#\?:]/g,Be=/[#\?]/g,tt=/[#\?@]/g,ct=/#/g;function Ye(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function Je(o){o.g||(o.g=new Map,o.h=0,o.i&&xe(o.i,function(u,d){o.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=Ye.prototype,n.add=function(o,u){Je(this),this.i=null,o=wt(this,o);var d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(u),this.h+=1,this};function ge(o,u){Je(o),u=wt(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Ue(o,u){return Je(o),u=wt(o,u),o.g.has(u)}n.forEach=function(o,u){Je(this),this.g.forEach(function(d,m){d.forEach(function(k){o.call(u,k,m,this)},this)},this)},n.na=function(){Je(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),d=[];for(let m=0;m<u.length;m++){const k=o[m];for(let M=0;M<k.length;M++)d.push(u[m])}return d},n.V=function(o){Je(this);let u=[];if(typeof o=="string")Ue(this,o)&&(u=u.concat(this.g.get(wt(this,o))));else{o=Array.from(this.g.values());for(let d=0;d<o.length;d++)u=u.concat(o[d])}return u},n.set=function(o,u){return Je(this),this.i=null,o=wt(this,o),Ue(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function it(o,u,d){ge(o,u),0<d.length&&(o.i=null,o.g.set(wt(o,u),O(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var d=0;d<u.length;d++){var m=u[d];const M=encodeURIComponent(String(m)),B=this.V(m);for(m=0;m<B.length;m++){var k=M;B[m]!==""&&(k+="="+encodeURIComponent(String(B[m]))),o.push(k)}}return this.i=o.join("&")};function wt(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Wn(o,u){u&&!o.j&&(Je(o),o.i=null,o.g.forEach(function(d,m){var k=m.toLowerCase();m!=k&&(ge(this,m),it(this,k,d))},o)),o.j=u}function Sr(o,u){const d=new Cs;if(l.Image){const m=new Image;m.onload=b(Rn,d,"TestLoadImage: loaded",!0,u,m),m.onerror=b(Rn,d,"TestLoadImage: error",!1,u,m),m.onabort=b(Rn,d,"TestLoadImage: abort",!1,u,m),m.ontimeout=b(Rn,d,"TestLoadImage: timeout",!1,u,m),l.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=o}else u(!1)}function Rr(o,u){const d=new Cs,m=new AbortController,k=setTimeout(()=>{m.abort(),Rn(d,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:m.signal}).then(M=>{clearTimeout(k),M.ok?Rn(d,"TestPingServer: ok",!0,u):Rn(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(k),Rn(d,"TestPingServer: error",!1,u)})}function Rn(o,u,d,m,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),m(d)}catch{}}function dt(){this.g=new $l}function _t(o,u,d){const m=d||"";try{rt(o,function(k,M){let B=k;h(k)&&(B=zi(k)),u.push(m+M+"="+encodeURIComponent(B))})}catch(k){throw u.push(m+"type="+encodeURIComponent("_badmap")),k}}function st(o){this.l=o.Ub||null,this.j=o.eb||!1}E(st,As),st.prototype.g=function(){return new ot(this.l,this.j)},st.prototype.i=(function(o){return function(){return o}})({});function ot(o,u){$t.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}E(ot,$t),n=ot.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,De(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||l).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ze(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,De(this)),this.g&&(this.readyState=3,De(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ie(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ie(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?ze(this):De(this),this.readyState==3&&Ie(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,ze(this))},n.Qa=function(o){this.g&&(this.response=o,ze(this))},n.ga=function(){this.g&&ze(this)};function ze(o){o.readyState=4,o.l=null,o.j=null,o.v=null,De(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=u.next();return o.join(`\r
`)};function De(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(ot.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Ce(o){let u="";return W(o,function(d,m){u+=m,u+=":",u+=d,u+=`\r
`}),u}function at(o,u,d){e:{for(m in d){var m=!1;break e}m=!0}m||(d=Ce(d),typeof o=="string"?d!=null&&encodeURIComponent(String(d)):ye(o,u,d))}function de(o){$t.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}E(de,$t);var qt=/^https?$/i,Bt=["POST","PUT"];n=de.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,d,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():fo.g(),this.v=this.o?ql(this.o):ql(fo),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(M){yn(this,M);return}if(o=d||"",d=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var k in m)d.set(k,m[k]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(const M of m.keys())d.set(M,m.get(M));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(d.keys()).find(M=>M.toLowerCase()=="content-type"),k=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Bt,u,void 0))||m||k||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[M,B]of d)this.g.setRequestHeader(M,B);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Te(this),this.u=!0,this.g.send(o),this.u=!1}catch(M){yn(this,M)}};function yn(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,dn(o),Xe(o)}function dn(o){o.A||(o.A=!0,Zt(o,"complete"),Zt(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Zt(this,"complete"),Zt(this,"abort"),Xe(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xe(this,!0)),de.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?wn(this):this.bb())},n.bb=function(){wn(this)};function wn(o){if(o.h&&typeof a<"u"&&(!o.v[1]||Et(o)!=4||o.Z()!=2)){if(o.u&&Et(o)==4)pa(o.Ea,0,o);else if(Zt(o,"readystatechange"),Et(o)==4){o.h=!1;try{const B=o.Z();e:switch(B){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var m;if(m=B===0){var k=String(o.D).match(mt)[1]||null;!k&&l.self&&l.self.location&&(k=l.self.location.protocol.slice(0,-1)),m=!qt.test(k?k.toLowerCase():"")}d=m}if(d)Zt(o,"complete"),Zt(o,"success");else{o.m=6;try{var M=2<Et(o)?o.g.statusText:""}catch{M=""}o.l=M+" ["+o.Z()+"]",dn(o)}}finally{Xe(o)}}}}function Xe(o,u){if(o.g){Te(o);const d=o.g,m=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||Zt(o,"ready");try{d.onreadystatechange=m}catch{}}}function Te(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function Et(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<Et(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),Lu(u)}};function en(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Cn(o){const u={};o=(o.g&&2<=Et(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<o.length;m++){if($(o[m]))continue;var d=C(o[m]);const k=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const M=u[k]||[];u[k]=M,M.push(d)}I(u,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Nt(o,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||u}function Pe(o){this.Aa=0,this.i=[],this.j=new Cs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Nt("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Nt("baseRetryDelayMs",5e3,o),this.cb=Nt("retryDelaySeedMs",1e4,o),this.Wa=Nt("forwardChannelMaxRetries",2,o),this.wa=Nt("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new U(o&&o.concurrentRequestLimit),this.Da=new dt,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Pe.prototype,n.la=8,n.G=1,n.connect=function(o,u,d,m){bn(0),this.W=o,this.H=u||{},d&&m!==void 0&&(this.H.OSID=d,this.H.OAID=m),this.F=this.X,this.I=ji(this,null,this.W),vt(this)};function St(o){if(Le(o),o.G==3){var u=o.U++,d=Ke(o.I);if(ye(d,"SID",o.K),ye(d,"RID",u),ye(d,"TYPE","terminate"),jt(o,d),u=new Hr(o,o.j,u),u.L=2,u.v=bt(Ke(d)),d=!1,l.navigator&&l.navigator.sendBeacon)try{d=l.navigator.sendBeacon(u.v.toString(),"")}catch{}!d&&l.Image&&(new Image().src=u.v,d=!0),d||(u.g=wi(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Ps(u)}Cr(o)}function J(o){o.g&&(nn(o),o.g.cancel(),o.g=null)}function Le(o){J(o),o.u&&(l.clearTimeout(o.u),o.u=null),Fe(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function vt(o){if(!ee(o.h)&&!o.s){o.s=!0;var u=o.Ga;Yn||Jt(),An||(Yn(),An=!0),Z.add(u,o),o.B=0}}function tn(o,u){return ue(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Rs(_(o.Ga,o,u),Ht(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const k=new Hr(this,this.j,o);let M=this.o;if(this.S&&(M?(M=v(M),S(M,this.S)):M=this.S),this.m!==null||this.O||(k.H=M,M=null),this.P)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var m=this.i[d];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(u+=m,4096<u){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=fn(this,k,u),d=Ke(this.I),ye(d,"RID",o),ye(d,"CVER",22),this.D&&ye(d,"X-HTTP-Session-Id",this.D),jt(this,d),M&&(this.O?u="headers="+encodeURIComponent(String(Ce(M)))+"&"+u:this.m&&at(d,this.m,M)),Ge(this.h,k),this.Ua&&ye(d,"TYPE","init"),this.P?(ye(d,"$req",u),ye(d,"SID","null"),k.T=!0,Ea(k,d,null)):Ea(k,d,u),this.G=2}}else this.G==3&&(o?zt(this,o):this.i.length==0||ee(this.h)||zt(this))};function zt(o,u){var d;u?d=u.l:d=o.U++;const m=Ke(o.I);ye(m,"SID",o.K),ye(m,"RID",d),ye(m,"AID",o.T),jt(o,m),o.m&&o.o&&at(m,o.m,o.o),d=new Hr(o,o.j,d,o.B+1),o.m===null&&(d.H=o.o),u&&(o.i=u.D.concat(o.i)),u=fn(o,d,1e3),d.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Ge(o.h,d),Ea(d,m,u)}function jt(o,u){o.H&&W(o.H,function(d,m){ye(u,m,d)}),o.l&&rt({},function(d,m){ye(u,m,d)})}function fn(o,u,d){d=Math.min(o.i.length,d);var m=o.l?_(o.l.Na,o.l,o):null;e:{var k=o.i;let M=-1;for(;;){const B=["count="+d];M==-1?0<d?(M=k[0].g,B.push("ofs="+M)):M=0:B.push("ofs="+M);let je=!0;for(let Ft=0;Ft<d;Ft++){let ke=k[Ft].g;const te=k[Ft].map;if(ke-=M,0>ke)M=Math.max(0,k[Ft].g-100),je=!1;else try{_t(te,B,"req"+ke+"_")}catch{m&&m(te)}}if(je){m=B.join("&");break e}}}return o=o.i.splice(0,d),u.D=o,m}function pn(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;Yn||Jt(),An||(Yn(),An=!0),Z.add(u,o),o.v=0}}function Dt(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Rs(_(o.Fa,o),Ht(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Ot(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Rs(_(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,bn(10),J(this),Ot(this))};function nn(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function Ot(o){o.g=new Hr(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=Ke(o.qa);ye(u,"RID","rpc"),ye(u,"SID",o.K),ye(u,"AID",o.T),ye(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ye(u,"TO",o.ja),ye(u,"TYPE","xmlhttp"),jt(o,u),o.m&&o.o&&at(u,o.m,o.o),o.L&&(o.g.I=o.L);var d=o.g;o=o.ia,d.L=1,d.v=bt(Ke(u)),d.m=null,d.P=!0,Wl(d,o)}n.Za=function(){this.C!=null&&(this.C=null,J(this),Dt(this),bn(19))};function Fe(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function lt(o,u){var d=null;if(o.g==u){Fe(o),nn(o),o.g=null;var m=2}else if(Y(o.h,u))d=u.D,et(o.h,u),m=1;else return;if(o.G!=0){if(u.o)if(m==1){d=u.m?u.m.length:0,u=Date.now()-u.F;var k=o.B;m=uo(),Zt(m,new jl(m,d)),vt(o)}else pn(o);else if(k=u.s,k==3||k==0&&0<u.X||!(m==1&&tn(o,u)||m==2&&Dt(o)))switch(d&&0<d.length&&(u=o.h,u.i=u.i.concat(d)),k){case 1:rn(o,5);break;case 4:rn(o,10);break;case 3:rn(o,6);break;default:rn(o,2)}}}function Ht(o,u){let d=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(d*=2),d*u}function rn(o,u){if(o.j.info("Error code "+u),u==2){var d=_(o.fb,o),m=o.Xa;const k=!m;m=new Ee(m||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||gt(m,"https"),bt(m),k?Sr(m.toString(),d):Rr(m.toString(),d)}else bn(2);o.G=0,o.l&&o.l.sa(u),Cr(o),Le(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),bn(2)):(this.j.info("Failed to ping google.com"),bn(1))};function Cr(o){if(o.G=0,o.ka=[],o.l){const u=Ne(o.h);(u.length!=0||o.i.length!=0)&&(R(o.ka,u),R(o.ka,o.i),o.h.i.length=0,O(o.i),o.i.length=0),o.l.ra()}}function ji(o,u,d){var m=d instanceof Ee?Ke(d):new Ee(d);if(m.g!="")u&&(m.g=u+"."+m.g),At(m,m.s);else{var k=l.location;m=k.protocol,u=u?u+"."+k.hostname:k.hostname,k=+k.port;var M=new Ee(null);m&&gt(M,m),u&&(M.g=u),k&&At(M,k),d&&(M.l=d),m=M}return d=o.D,u=o.ya,d&&u&&ye(m,d,u),ye(m,"VER",o.la),jt(o,m),m}function wi(o,u,d){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new de(new st({eb:d})):new de(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Pr(){}n=Pr.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function kr(){}kr.prototype.g=function(o,u){return new Wt(o,u)};function Wt(o,u){$t.call(this),this.g=new Pe(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!$(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!$(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new ft(this)}E(Wt,$t),Wt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Wt.prototype.close=function(){St(this.g)},Wt.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.u&&(d={},d.__data__=zi(o),o=d);u.i.push(new D(u.Ya++,o)),u.G==3&&vt(u)},Wt.prototype.N=function(){this.g.l=null,delete this.j,St(this.g),delete this.g,Wt.aa.N.call(this)};function Ei(o){ma.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const d in u){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}E(Ei,ma);function Nr(){co.call(this),this.status=1}E(Nr,co);function ft(o){this.g=o}E(ft,Pr),ft.prototype.ua=function(){Zt(this.g,"a")},ft.prototype.ta=function(o){Zt(this.g,new Ei(o))},ft.prototype.sa=function(o){Zt(this.g,new Nr)},ft.prototype.ra=function(){Zt(this.g,"b")},kr.prototype.createWebChannel=kr.prototype.g,Wt.prototype.send=Wt.prototype.o,Wt.prototype.open=Wt.prototype.m,Wt.prototype.close=Wt.prototype.close,mv=function(){return new kr},pv=function(){return uo()},fv=vi,$h={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ho.NO_ERROR=0,ho.TIMEOUT=8,ho.HTTP_ERROR=6,vc=ho,Hl.COMPLETE="complete",dv=Hl,Bl.EventType=bs,bs.OPEN="a",bs.CLOSE="b",bs.ERROR="c",bs.MESSAGE="d",$t.prototype.listen=$t.prototype.K,Ua=Bl,de.prototype.listenOnce=de.prototype.L,de.prototype.getLastError=de.prototype.Ka,de.prototype.getLastErrorCode=de.prototype.Ba,de.prototype.getStatus=de.prototype.Z,de.prototype.getResponseJson=de.prototype.Oa,de.prototype.getResponseText=de.prototype.oa,de.prototype.send=de.prototype.ea,de.prototype.setWithCredentials=de.prototype.Ha,hv=de}).apply(typeof nc<"u"?nc:typeof self<"u"?self:typeof window<"u"?window:{});const gp="@firebase/firestore",_p="4.8.0";/**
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
 */class Xn{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Xn.UNAUTHENTICATED=new Xn(null),Xn.GOOGLE_CREDENTIALS=new Xn("google-credentials-uid"),Xn.FIRST_PARTY=new Xn("first-party-uid"),Xn.MOCK_USER=new Xn("mock-user");/**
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
 */let ha="11.10.0";/**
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
 */const eo=new cu("@firebase/firestore");function To(){return eo.logLevel}function G(n,...e){if(eo.logLevel<=Ve.DEBUG){const t=e.map(Md);eo.debug(`Firestore (${ha}): ${n}`,...t)}}function Mi(n,...e){if(eo.logLevel<=Ve.ERROR){const t=e.map(Md);eo.error(`Firestore (${ha}): ${n}`,...t)}}function to(n,...e){if(eo.logLevel<=Ve.WARN){const t=e.map(Md);eo.warn(`Firestore (${ha}): ${n}`,...t)}}function Md(n){if(typeof n=="string")return n;try{/**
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
 */function ae(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,gv(n,r,t)}function gv(n,e,t){let r=`FIRESTORE (${ha}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Mi(r),new Error(r)}function pt(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||gv(e,i,r)}function Re(n,e){return n}/**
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
 */const x={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class q extends xi{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class ii{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class Ab{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class bb{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Xn.UNAUTHENTICATED)))}shutdown(){}}class Sb{constructor(e){this.t=e,this.currentUser=Xn.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){pt(this.o===void 0,42304);let r=this.i;const i=c=>this.i!==r?(r=this.i,t(c)):Promise.resolve();let s=new ii;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new ii,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const c=s;e.enqueueRetryable((async()=>{await c.promise,await i(this.currentUser)}))},l=c=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((c=>l(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new ii)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(pt(typeof r.accessToken=="string",31837,{l:r}),new Ab(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return pt(e===null||typeof e=="string",2055,{h:e}),new Xn(e)}}class Rb{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Xn.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class Cb{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Rb(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Xn.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class vp{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Pb{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,yr(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){pt(this.o===void 0,3512);const r=s=>{s.error!=null&&G("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,G("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};const i=s=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new vp(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(pt(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new vp(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function kb(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */function _v(){return new TextEncoder}/**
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
 */class xd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=kb(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function Se(n,e){return n<e?-1:n>e?1:0}function qh(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return Se(r,i);{const s=_v(),a=Nb(s.encode(yp(n,t)),s.encode(yp(e,t)));return a!==0?a:Se(r,i)}}t+=r>65535?2:1}return Se(n.length,e.length)}function yp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Nb(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Se(n[t],e[t]);return Se(n.length,e.length)}function Go(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */const wp="__name__";class Wr{constructor(e,t,r){t===void 0?t=0:t>e.length&&ae(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ae(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Wr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Wr?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=Wr.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return Se(e.length,t.length)}static compareSegments(e,t){const r=Wr.isNumericId(e),i=Wr.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?Wr.extractNumericId(e).compare(Wr.extractNumericId(t)):qh(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ss.fromString(e.substring(4,e.length-2))}}class ht extends Wr{construct(e,t,r){return new ht(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new q(x.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new ht(t)}static emptyPath(){return new ht([])}}const Db=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class $n extends Wr{construct(e,t,r){return new $n(e,t,r)}static isValidIdentifier(e){return Db.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),$n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===wp}static keyField(){return new $n([wp])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new q(x.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new q(x.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new q(x.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(s(),i++)}if(s(),a)throw new q(x.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new $n(t)}static emptyPath(){return new $n([])}}/**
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
 */class ie{constructor(e){this.path=e}static fromPath(e){return new ie(ht.fromString(e))}static fromName(e){return new ie(ht.fromString(e).popFirst(5))}static empty(){return new ie(ht.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ht.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ht.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ie(new ht(e.slice()))}}/**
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
 */function vv(n,e,t){if(!t)throw new q(x.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Ob(n,e,t,r){if(e===!0&&r===!0)throw new q(x.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Ep(n){if(!ie.isDocumentKey(n))throw new q(x.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Tp(n){if(ie.isDocumentKey(n))throw new q(x.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function yv(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function fu(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ae(12329,{type:typeof n})}function Ko(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new q(x.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=fu(n);throw new q(x.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function Vb(n,e){if(e<=0)throw new q(x.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function ln(n,e){const t={typeString:n};return e&&(t.value=e),t}function Pl(n,e){if(!yv(n))throw new q(x.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new q(x.INVALID_ARGUMENT,t);return!0}/**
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
 */const Ip=-62135596800,Ap=1e6;class It{static now(){return It.fromMillis(Date.now())}static fromDate(e){return It.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Ap);return new It(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Ip)throw new q(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Ap}_compareTo(e){return this.seconds===e.seconds?Se(this.nanoseconds,e.nanoseconds):Se(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:It._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Pl(e,It._jsonSchema))return new It(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Ip;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}It._jsonSchemaVersion="firestore/timestamp/1.0",It._jsonSchema={type:ln("string",It._jsonSchemaVersion),seconds:ln("number"),nanoseconds:ln("number")};/**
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
 */class fe{static fromTimestamp(e){return new fe(e)}static min(){return new fe(new It(0,0))}static max(){return new fe(new It(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const ol=-1;function Mb(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=fe.fromTimestamp(r===1e9?new It(t+1,0):new It(t,r));return new ds(i,ie.empty(),e)}function xb(n){return new ds(n.readTime,n.key,ol)}class ds{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new ds(fe.min(),ie.empty(),ol)}static max(){return new ds(fe.max(),ie.empty(),ol)}}function Lb(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ie.comparator(n.documentKey,e.documentKey),t!==0?t:Se(n.largestBatchId,e.largestBatchId))}/**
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
 */const Fb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Ub{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function pu(n){if(n.code!==x.FAILED_PRECONDITION||n.message!==Fb)throw n;G("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class F{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ae(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new F(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof F?t:F.resolve(t)}catch(t){return F.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):F.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):F.reject(t)}static resolve(e){return new F(((t,r)=>{t(e)}))}static reject(e){return new F(((t,r)=>{r(e)}))}static waitFor(e){return new F(((t,r)=>{let i=0,s=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++s,a&&s===i&&t()}),(c=>r(c)))})),a=!0,s===i&&t()}))}static or(e){let t=F.resolve(!1);for(const r of e)t=t.next((i=>i?F.resolve(i):r()));return t}static forEach(e,t){const r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new F(((r,i)=>{const s=e.length,a=new Array(s);let l=0;for(let c=0;c<s;c++){const h=c;t(e[h]).next((p=>{a[h]=p,++l,l===s&&r(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new F(((r,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}}function $b(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function da(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class mu{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}mu.ue=-1;/**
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
 */const qb=-1;function kl(n){return n==null}function Lc(n){return n===0&&1/n==-1/0}function Bb(n){return typeof n=="number"&&Number.isInteger(n)&&!Lc(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const wv="";function zb(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=bp(e)),e=jb(n.get(t),e);return bp(e)}function jb(n,e){let t=e;const r=n.length;for(let i=0;i<r;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case wv:t+="";break;default:t+=s}}return t}function bp(n){return n+wv+""}/**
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
 */function Sp(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function ro(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Hb(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Ev(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Yt{constructor(e,t){this.comparator=e,this.root=t||kn.EMPTY}insert(e,t){return new Yt(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,kn.BLACK,null,null))}remove(e){return new Yt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,kn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new rc(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new rc(this.root,e,this.comparator,!1)}getReverseIterator(){return new rc(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new rc(this.root,e,this.comparator,!0)}}class rc{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class kn{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??kn.RED,this.left=i??kn.EMPTY,this.right=s??kn.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new kn(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return kn.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return kn.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,kn.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,kn.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ae(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ae(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ae(27949);return e+(this.isRed()?0:1)}}kn.EMPTY=null,kn.RED=!0,kn.BLACK=!1;kn.EMPTY=new class{constructor(){this.size=0}get key(){throw ae(57766)}get value(){throw ae(16141)}get color(){throw ae(16727)}get left(){throw ae(29726)}get right(){throw ae(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new kn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class vn{constructor(e){this.comparator=e,this.data=new Yt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Rp(this.data.getIterator())}getIteratorFrom(e){return new Rp(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof vn)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new vn(this.comparator);return t.data=e,t}}class Rp{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Er{constructor(e){this.fields=e,e.sort($n.comparator)}static empty(){return new Er([])}unionWith(e){let t=new vn($n.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Er(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Go(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class Tv extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class On{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Tv("Invalid base64 string: "+s):s}})(e);return new On(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new On(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Se(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}On.EMPTY_BYTE_STRING=new On("");const Wb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function fs(n){if(pt(!!n,39018),typeof n=="string"){let e=0;const t=Wb.exec(n);if(pt(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Gt(n.seconds),nanos:Gt(n.nanos)}}function Gt(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function ps(n){return typeof n=="string"?On.fromBase64String(n):On.fromUint8Array(n)}/**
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
 */const Iv="server_timestamp",Av="__type__",bv="__previous_value__",Sv="__local_write_time__";function gu(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Av])===null||t===void 0?void 0:t.stringValue)===Iv}function _u(n){const e=n.mapValue.fields[bv];return gu(e)?_u(e):e}function al(n){const e=fs(n.mapValue.fields[Sv].timestampValue);return new It(e.seconds,e.nanos)}/**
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
 */class Gb{constructor(e,t,r,i,s,a,l,c,h,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=h,this.isUsingEmulator=p}}const Fc="(default)";class ll{constructor(e,t){this.projectId=e,this.database=t||Fc}static empty(){return new ll("","")}get isDefaultDatabase(){return this.database===Fc}isEqual(e){return e instanceof ll&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Rv="__type__",Kb="__max__",ic={mapValue:{}},Cv="__vector__",Uc="value";function ms(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?gu(n)?4:Yb(n)?9007199254740991:Qb(n)?10:11:ae(28295,{value:n})}function ui(n,e){if(n===e)return!0;const t=ms(n);if(t!==ms(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return al(n).isEqual(al(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=fs(i.timestampValue),l=fs(s.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return ps(i.bytesValue).isEqual(ps(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Gt(i.geoPointValue.latitude)===Gt(s.geoPointValue.latitude)&&Gt(i.geoPointValue.longitude)===Gt(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Gt(i.integerValue)===Gt(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=Gt(i.doubleValue),l=Gt(s.doubleValue);return a===l?Lc(a)===Lc(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return Go(n.arrayValue.values||[],e.arrayValue.values||[],ui);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},l=s.mapValue.fields||{};if(Sp(a)!==Sp(l))return!1;for(const c in a)if(a.hasOwnProperty(c)&&(l[c]===void 0||!ui(a[c],l[c])))return!1;return!0})(n,e);default:return ae(52216,{left:n})}}function cl(n,e){return(n.values||[]).find((t=>ui(t,e)))!==void 0}function Qo(n,e){if(n===e)return 0;const t=ms(n),r=ms(e);if(t!==r)return Se(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Se(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const l=Gt(s.integerValue||s.doubleValue),c=Gt(a.integerValue||a.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1})(n,e);case 3:return Cp(n.timestampValue,e.timestampValue);case 4:return Cp(al(n),al(e));case 5:return qh(n.stringValue,e.stringValue);case 6:return(function(s,a){const l=ps(s),c=ps(a);return l.compareTo(c)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const l=s.split("/"),c=a.split("/");for(let h=0;h<l.length&&h<c.length;h++){const p=Se(l[h],c[h]);if(p!==0)return p}return Se(l.length,c.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const l=Se(Gt(s.latitude),Gt(a.latitude));return l!==0?l:Se(Gt(s.longitude),Gt(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Pp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var l,c,h,p;const g=s.fields||{},_=a.fields||{},b=(l=g[Uc])===null||l===void 0?void 0:l.arrayValue,E=(c=_[Uc])===null||c===void 0?void 0:c.arrayValue,O=Se(((h=b==null?void 0:b.values)===null||h===void 0?void 0:h.length)||0,((p=E==null?void 0:E.values)===null||p===void 0?void 0:p.length)||0);return O!==0?O:Pp(b,E)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===ic.mapValue&&a===ic.mapValue)return 0;if(s===ic.mapValue)return 1;if(a===ic.mapValue)return-1;const l=s.fields||{},c=Object.keys(l),h=a.fields||{},p=Object.keys(h);c.sort(),p.sort();for(let g=0;g<c.length&&g<p.length;++g){const _=qh(c[g],p[g]);if(_!==0)return _;const b=Qo(l[c[g]],h[p[g]]);if(b!==0)return b}return Se(c.length,p.length)})(n.mapValue,e.mapValue);default:throw ae(23264,{le:t})}}function Cp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Se(n,e);const t=fs(n),r=fs(e),i=Se(t.seconds,r.seconds);return i!==0?i:Se(t.nanos,r.nanos)}function Pp(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=Qo(t[i],r[i]);if(s)return s}return Se(t.length,r.length)}function Yo(n){return Bh(n)}function Bh(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=fs(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return ps(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ie.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(const s of t.values||[])i?i=!1:r+=",",r+=Bh(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const a of r)s?s=!1:i+=",",i+=`${a}:${Bh(t.fields[a])}`;return i+"}"})(n.mapValue):ae(61005,{value:n})}function yc(n){switch(ms(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=_u(n);return e?16+yc(e):16;case 5:return 2*n.stringValue.length;case 6:return ps(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+yc(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return ro(r.fields,((s,a)=>{i+=s.length+yc(a)})),i})(n.mapValue);default:throw ae(13486,{value:n})}}function $c(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function zh(n){return!!n&&"integerValue"in n}function Ld(n){return!!n&&"arrayValue"in n}function kp(n){return!!n&&"nullValue"in n}function Np(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function lh(n){return!!n&&"mapValue"in n}function Qb(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Rv])===null||t===void 0?void 0:t.stringValue)===Cv}function Qa(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return ro(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Qa(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Qa(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Yb(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Kb}/**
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
 */class tr{constructor(e){this.value=e}static empty(){return new tr({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!lh(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Qa(t)}setAll(e){let t=$n.emptyPath(),r={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){const c=this.getFieldsMap(t);this.applyChanges(c,r,i),r={},i=[],t=l.popLast()}a?r[l.lastSegment()]=Qa(a):i.push(l.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());lh(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ui(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];lh(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){ro(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new tr(Qa(this.value))}}/**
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
 */class In{constructor(e,t,r,i,s,a,l){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=l}static newInvalidDocument(e){return new In(e,0,fe.min(),fe.min(),fe.min(),tr.empty(),0)}static newFoundDocument(e,t,r,i){return new In(e,1,t,fe.min(),r,i,0)}static newNoDocument(e,t){return new In(e,2,t,fe.min(),fe.min(),tr.empty(),0)}static newUnknownDocument(e,t){return new In(e,3,t,fe.min(),fe.min(),tr.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(fe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=tr.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=tr.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=fe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof In&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new In(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Jo{constructor(e,t){this.position=e,this.inclusive=t}}function Dp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){const s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ie.comparator(ie.fromName(a.referenceValue),t.key):r=Qo(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Op(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ui(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class ul{constructor(e,t="asc"){this.field=e,this.dir=t}}function Jb(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Pv{}class an extends Pv{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Zb(e,t,r):t==="array-contains"?new n1(e,r):t==="in"?new r1(e,r):t==="not-in"?new i1(e,r):t==="array-contains-any"?new s1(e,r):new an(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new e1(e,r):new t1(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Qo(t,this.value)):t!==null&&ms(this.value)===ms(t)&&this.matchesComparison(Qo(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ae(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Br extends Pv{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new Br(e,t)}matches(e){return kv(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function kv(n){return n.op==="and"}function Nv(n){return Xb(n)&&kv(n)}function Xb(n){for(const e of n.filters)if(e instanceof Br)return!1;return!0}function jh(n){if(n instanceof an)return n.field.canonicalString()+n.op.toString()+Yo(n.value);if(Nv(n))return n.filters.map((e=>jh(e))).join(",");{const e=n.filters.map((t=>jh(t))).join(",");return`${n.op}(${e})`}}function Dv(n,e){return n instanceof an?(function(r,i){return i instanceof an&&r.op===i.op&&r.field.isEqual(i.field)&&ui(r.value,i.value)})(n,e):n instanceof Br?(function(r,i){return i instanceof Br&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,l)=>s&&Dv(a,i.filters[l])),!0):!1})(n,e):void ae(19439)}function Ov(n){return n instanceof an?(function(t){return`${t.field.canonicalString()} ${t.op} ${Yo(t.value)}`})(n):n instanceof Br?(function(t){return t.op.toString()+" {"+t.getFilters().map(Ov).join(" ,")+"}"})(n):"Filter"}class Zb extends an{constructor(e,t,r){super(e,t,r),this.key=ie.fromName(r.referenceValue)}matches(e){const t=ie.comparator(e.key,this.key);return this.matchesComparison(t)}}class e1 extends an{constructor(e,t){super(e,"in",t),this.keys=Vv("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class t1 extends an{constructor(e,t){super(e,"not-in",t),this.keys=Vv("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Vv(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>ie.fromName(r.referenceValue)))}class n1 extends an{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Ld(t)&&cl(t.arrayValue,this.value)}}class r1 extends an{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&cl(this.value.arrayValue,t)}}class i1 extends an{constructor(e,t){super(e,"not-in",t)}matches(e){if(cl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!cl(this.value.arrayValue,t)}}class s1 extends an{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Ld(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>cl(this.value.arrayValue,r)))}}/**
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
 */class o1{constructor(e,t=null,r=[],i=[],s=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=l,this.Pe=null}}function Vp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new o1(n,e,t,r,i,s,a)}function Fd(n){const e=Re(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>jh(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),kl(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Yo(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Yo(r))).join(",")),e.Pe=t}return e.Pe}function Ud(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Jb(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Dv(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Op(n.startAt,e.startAt)&&Op(n.endAt,e.endAt)}function Hh(n){return ie.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class io{constructor(e,t=null,r=[],i=[],s=null,a="F",l=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=l,this.endAt=c,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function a1(n,e,t,r,i,s,a,l){return new io(n,e,t,r,i,s,a,l)}function $d(n){return new io(n)}function Mp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function qd(n){return n.collectionGroup!==null}function Oo(n){const e=Re(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new vn($n.comparator);return a.filters.forEach((c=>{c.getFlattenedFilters().forEach((h=>{h.isInequality()&&(l=l.add(h.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new ul(s,r))})),t.has($n.keyField().canonicalString())||e.Te.push(new ul($n.keyField(),r))}return e.Te}function si(n){const e=Re(n);return e.Ie||(e.Ie=Mv(e,Oo(n))),e.Ie}function l1(n){const e=Re(n);return e.de||(e.de=Mv(e,n.explicitOrderBy)),e.de}function Mv(n,e){if(n.limitType==="F")return Vp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new ul(i.field,s)}));const t=n.endAt?new Jo(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Jo(n.startAt.position,n.startAt.inclusive):null;return Vp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Wh(n,e){const t=n.filters.concat([e]);return new io(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function qc(n,e,t){return new io(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function vu(n,e){return Ud(si(n),si(e))&&n.limitType===e.limitType}function xv(n){return`${Fd(si(n))}|lt:${n.limitType}`}function Io(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Ov(i))).join(", ")}]`),kl(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Yo(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Yo(i))).join(",")),`Target(${r})`})(si(n))}; limitType=${n.limitType})`}function yu(n,e){return e.isFoundDocument()&&(function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ie.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(const s of Oo(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,l,c){const h=Dp(a,l,c);return a.inclusive?h<=0:h<0})(r.startAt,Oo(r),i)||r.endAt&&!(function(a,l,c){const h=Dp(a,l,c);return a.inclusive?h>=0:h>0})(r.endAt,Oo(r),i))})(n,e)}function c1(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Lv(n){return(e,t)=>{let r=!1;for(const i of Oo(n)){const s=u1(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function u1(n,e,t){const r=n.field.isKeyField()?ie.comparator(e.key,t.key):(function(s,a,l){const c=a.data.field(s),h=l.data.field(s);return c!==null&&h!==null?Qo(c,h):ae(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ae(19790,{direction:n.dir})}}/**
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
 */class so{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){ro(this.inner,((t,r)=>{for(const[i,s]of r)e(i,s)}))}isEmpty(){return Ev(this.inner)}size(){return this.innerSize}}/**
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
 */const h1=new Yt(ie.comparator);function gs(){return h1}const Fv=new Yt(ie.comparator);function $a(...n){let e=Fv;for(const t of n)e=e.insert(t.key,t);return e}function d1(n){let e=Fv;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Us(){return Ya()}function Uv(){return Ya()}function Ya(){return new so((n=>n.toString()),((n,e)=>n.isEqual(e)))}const f1=new vn(ie.comparator);function We(...n){let e=f1;for(const t of n)e=e.add(t);return e}const p1=new vn(Se);function m1(){return p1}/**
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
 */function Bd(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Lc(e)?"-0":e}}function $v(n){return{integerValue:""+n}}function g1(n,e){return Bb(e)?$v(e):Bd(n,e)}/**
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
 */class wu{constructor(){this._=void 0}}function _1(n,e,t){return n instanceof hl?(function(i,s){const a={fields:{[Av]:{stringValue:Iv},[Sv]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&gu(s)&&(s=_u(s)),s&&(a.fields[bv]=s),{mapValue:a}})(t,e):n instanceof dl?qv(n,e):n instanceof fl?Bv(n,e):(function(i,s){const a=y1(i,s),l=xp(a)+xp(i.Ee);return zh(a)&&zh(i.Ee)?$v(l):Bd(i.serializer,l)})(n,e)}function v1(n,e,t){return n instanceof dl?qv(n,e):n instanceof fl?Bv(n,e):t}function y1(n,e){return n instanceof Bc?(function(r){return zh(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}class hl extends wu{}class dl extends wu{constructor(e){super(),this.elements=e}}function qv(n,e){const t=zv(e);for(const r of n.elements)t.some((i=>ui(i,r)))||t.push(r);return{arrayValue:{values:t}}}class fl extends wu{constructor(e){super(),this.elements=e}}function Bv(n,e){let t=zv(e);for(const r of n.elements)t=t.filter((i=>!ui(i,r)));return{arrayValue:{values:t}}}class Bc extends wu{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function xp(n){return Gt(n.integerValue||n.doubleValue)}function zv(n){return Ld(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class w1{constructor(e,t){this.field=e,this.transform=t}}function E1(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof dl&&i instanceof dl||r instanceof fl&&i instanceof fl?Go(r.elements,i.elements,ui):r instanceof Bc&&i instanceof Bc?ui(r.Ee,i.Ee):r instanceof hl&&i instanceof hl})(n.transform,e.transform)}class wr{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new wr}static exists(e){return new wr(void 0,e)}static updateTime(e){return new wr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function wc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Eu{}function jv(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new zd(n.key,wr.none()):new Nl(n.key,n.data,wr.none());{const t=n.data,r=tr.empty();let i=new vn($n.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new oo(n.key,r,new Er(i.toArray()),wr.none())}}function T1(n,e,t){n instanceof Nl?(function(i,s,a){const l=i.value.clone(),c=Fp(i.fieldTransforms,s,a.transformResults);l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof oo?(function(i,s,a){if(!wc(i.precondition,s))return void s.convertToUnknownDocument(a.version);const l=Fp(i.fieldTransforms,s,a.transformResults),c=s.data;c.setAll(Hv(i)),c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Ja(n,e,t,r){return n instanceof Nl?(function(s,a,l,c){if(!wc(s.precondition,a))return l;const h=s.value.clone(),p=Up(s.fieldTransforms,c,a);return h.setAll(p),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof oo?(function(s,a,l,c){if(!wc(s.precondition,a))return l;const h=Up(s.fieldTransforms,c,a),p=a.data;return p.setAll(Hv(s)),p.setAll(h),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((g=>g.field)))})(n,e,t,r):(function(s,a,l){return wc(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function Lp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Go(r,i,((s,a)=>E1(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Nl extends Eu{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class oo extends Eu{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function Hv(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Fp(n,e,t){const r=new Map;pt(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const s=n[i],a=s.transform,l=e.data.field(s.field);r.set(s.field,v1(a,l,t[i]))}return r}function Up(n,e,t){const r=new Map;for(const i of n){const s=i.transform,a=t.data.field(i.field);r.set(i.field,_1(s,a,e))}return r}class zd extends Eu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Wv extends Eu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class I1{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&T1(s,e,r[i])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ja(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Ja(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Uv();return this.mutations.forEach((i=>{const s=e.get(i.key),a=s.overlayedDocument;let l=this.applyToLocalView(a,s.mutatedFields);l=t.has(i.key)?null:l;const c=jv(a,l);c!==null&&r.set(i.key,c),a.isValidDocument()||a.convertToNoDocument(fe.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),We())}isEqual(e){return this.batchId===e.batchId&&Go(this.mutations,e.mutations,((t,r)=>Lp(t,r)))&&Go(this.baseMutations,e.baseMutations,((t,r)=>Lp(t,r)))}}/**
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
 */class A1{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class b1{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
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
 */class S1{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var sn,$e;function R1(n){switch(n){case x.OK:return ae(64938);case x.CANCELLED:case x.UNKNOWN:case x.DEADLINE_EXCEEDED:case x.RESOURCE_EXHAUSTED:case x.INTERNAL:case x.UNAVAILABLE:case x.UNAUTHENTICATED:return!1;case x.INVALID_ARGUMENT:case x.NOT_FOUND:case x.ALREADY_EXISTS:case x.PERMISSION_DENIED:case x.FAILED_PRECONDITION:case x.ABORTED:case x.OUT_OF_RANGE:case x.UNIMPLEMENTED:case x.DATA_LOSS:return!0;default:return ae(15467,{code:n})}}function Gv(n){if(n===void 0)return Mi("GRPC error has no .code"),x.UNKNOWN;switch(n){case sn.OK:return x.OK;case sn.CANCELLED:return x.CANCELLED;case sn.UNKNOWN:return x.UNKNOWN;case sn.DEADLINE_EXCEEDED:return x.DEADLINE_EXCEEDED;case sn.RESOURCE_EXHAUSTED:return x.RESOURCE_EXHAUSTED;case sn.INTERNAL:return x.INTERNAL;case sn.UNAVAILABLE:return x.UNAVAILABLE;case sn.UNAUTHENTICATED:return x.UNAUTHENTICATED;case sn.INVALID_ARGUMENT:return x.INVALID_ARGUMENT;case sn.NOT_FOUND:return x.NOT_FOUND;case sn.ALREADY_EXISTS:return x.ALREADY_EXISTS;case sn.PERMISSION_DENIED:return x.PERMISSION_DENIED;case sn.FAILED_PRECONDITION:return x.FAILED_PRECONDITION;case sn.ABORTED:return x.ABORTED;case sn.OUT_OF_RANGE:return x.OUT_OF_RANGE;case sn.UNIMPLEMENTED:return x.UNIMPLEMENTED;case sn.DATA_LOSS:return x.DATA_LOSS;default:return ae(39323,{code:n})}}($e=sn||(sn={}))[$e.OK=0]="OK",$e[$e.CANCELLED=1]="CANCELLED",$e[$e.UNKNOWN=2]="UNKNOWN",$e[$e.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",$e[$e.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",$e[$e.NOT_FOUND=5]="NOT_FOUND",$e[$e.ALREADY_EXISTS=6]="ALREADY_EXISTS",$e[$e.PERMISSION_DENIED=7]="PERMISSION_DENIED",$e[$e.UNAUTHENTICATED=16]="UNAUTHENTICATED",$e[$e.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",$e[$e.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",$e[$e.ABORTED=10]="ABORTED",$e[$e.OUT_OF_RANGE=11]="OUT_OF_RANGE",$e[$e.UNIMPLEMENTED=12]="UNIMPLEMENTED",$e[$e.INTERNAL=13]="INTERNAL",$e[$e.UNAVAILABLE=14]="UNAVAILABLE",$e[$e.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const C1=new ss([4294967295,4294967295],0);function $p(n){const e=_v().encode(n),t=new uv;return t.update(e),new Uint8Array(t.digest())}function qp(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new ss([t,r],0),new ss([i,s],0)]}class jd{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new qa(`Invalid padding: ${t}`);if(r<0)throw new qa(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new qa(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new qa(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=ss.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(ss.fromNumber(r)));return i.compare(C1)===1&&(i=new ss([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=$p(e),[r,i]=qp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new jd(s,i,t);return r.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;const t=$p(e),[r,i]=qp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class qa extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Tu{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const i=new Map;return i.set(e,Dl.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Tu(fe.min(),i,new Yt(Se),gs(),We())}}class Dl{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Dl(r,t,We(),We(),We())}}/**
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
 */class Ec{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}}class Kv{constructor(e,t){this.targetId=e,this.De=t}}class Qv{constructor(e,t,r=On.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}}class Bp{constructor(){this.ve=0,this.Ce=zp(),this.Fe=On.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=We(),t=We(),r=We();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ae(38017,{changeType:s})}})),new Dl(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=zp()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,pt(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class P1{constructor(e){this.We=e,this.Ge=new Map,this.ze=gs(),this.je=sc(),this.Je=sc(),this.He=new Yt(Se)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:ae(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,r=e.De.count,i=this.st(t);if(i){const s=i.target;if(Hh(s))if(r===0){const a=new ie(s.path);this.Xe(t,a,In.newNoDocument(a,fe.min()))}else pt(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const l=this._t(e),c=l?this.ut(l,e,a):1;if(c!==0){this.rt(t);const h=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t;let a,l;try{a=ps(r).toUint8Array()}catch(c){if(c instanceof Tv)return to("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new jd(a,i,s)}catch(c){return to(c instanceof qa?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.fe===0?null:l}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let i=0;return r.forEach((s=>{const a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,s,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((s,a)=>{const l=this.st(a);if(l){if(s.current&&Hh(l.target)){const c=new ie(l.target.path);this.Tt(c).has(a)||this.It(a,c)||this.Xe(a,c,In.newNoDocument(c,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=We();this.Je.forEach(((s,a)=>{let l=!0;a.forEachWhile((c=>{const h=this.st(c);return!h||h.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));const i=new Tu(e,t,this.He,this.ze,r);return this.ze=gs(),this.je=sc(),this.Je=sc(),this.He=new Yt(Se),i}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Bp,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new vn(Se),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new vn(Se),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||G("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Bp),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function sc(){return new Yt(ie.comparator)}function zp(){return new Yt(ie.comparator)}const k1={asc:"ASCENDING",desc:"DESCENDING"},N1={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},D1={and:"AND",or:"OR"};class O1{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Gh(n,e){return n.useProto3Json||kl(e)?e:{value:e}}function zc(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Yv(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function V1(n,e){return zc(n,e.toTimestamp())}function ki(n){return pt(!!n,49232),fe.fromTimestamp((function(t){const r=fs(t);return new It(r.seconds,r.nanos)})(n))}function Hd(n,e){return Kh(n,e).canonicalString()}function Kh(n,e){const t=(function(i){return new ht(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Jv(n){const e=ht.fromString(n);return pt(ry(e),10190,{key:e.toString()}),e}function jc(n,e){return Hd(n.databaseId,e.path)}function Xa(n,e){const t=Jv(e);if(t.get(1)!==n.databaseId.projectId)throw new q(x.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new q(x.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ie(Zv(t))}function Xv(n,e){return Hd(n.databaseId,e)}function M1(n){const e=Jv(n);return e.length===4?ht.emptyPath():Zv(e)}function jp(n){return new ht(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Zv(n){return pt(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Hp(n,e,t){return{name:jc(n,e),fields:t.value.mapValue.fields}}function x1(n,e){return"found"in e?(function(r,i){pt(!!i.found,43571),i.found.name,i.found.updateTime;const s=Xa(r,i.found.name),a=ki(i.found.updateTime),l=i.found.createTime?ki(i.found.createTime):fe.min(),c=new tr({mapValue:{fields:i.found.fields}});return In.newFoundDocument(s,a,l,c)})(n,e):"missing"in e?(function(r,i){pt(!!i.missing,3894),pt(!!i.readTime,22933);const s=Xa(r,i.missing),a=ki(i.readTime);return In.newNoDocument(s,a)})(n,e):ae(7234,{result:e})}function L1(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ae(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,p){return h.useProto3Json?(pt(p===void 0||typeof p=="string",58123),On.fromBase64String(p||"")):(pt(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),On.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(h){const p=h.code===void 0?x.UNKNOWN:Gv(h.code);return new q(p,h.message||"")})(a);t=new Qv(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=Xa(n,r.document.name),s=ki(r.document.updateTime),a=r.document.createTime?ki(r.document.createTime):fe.min(),l=new tr({mapValue:{fields:r.document.fields}}),c=In.newFoundDocument(i,s,a,l),h=r.targetIds||[],p=r.removedTargetIds||[];t=new Ec(h,p,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=Xa(n,r.document),s=r.readTime?ki(r.readTime):fe.min(),a=In.newNoDocument(i,s),l=r.removedTargetIds||[];t=new Ec([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=Xa(n,r.document),s=r.removedTargetIds||[];t=new Ec([],s,i,null)}else{if(!("filter"in e))return ae(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,a=new S1(i,s),l=r.targetId;t=new Kv(l,a)}}return t}function F1(n,e){let t;if(e instanceof Nl)t={update:Hp(n,e.key,e.value)};else if(e instanceof zd)t={delete:jc(n,e.key)};else if(e instanceof oo)t={update:Hp(n,e.key,e.data),updateMask:W1(e.fieldMask)};else{if(!(e instanceof Wv))return ae(16599,{Rt:e.type});t={verify:jc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const l=a.transform;if(l instanceof hl)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof dl)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof fl)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Bc)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw ae(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:V1(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ae(27497)})(n,e.precondition)),t}function U1(n,e){return{documents:[Xv(n,e.path)]}}function ey(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Xv(n,i);const s=(function(h){if(h.length!==0)return ny(Br.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(h){if(h.length!==0)return h.map((p=>(function(_){return{field:Xi(_.field),direction:z1(_.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const l=Gh(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function $1(n,e,t,r){const{Vt:i,parent:s}=ey(n,e),a={},l=[];let c=0;return t.forEach((h=>{const p="aggregate_"+c++;a[p]=h.alias,h.aggregateType==="count"?l.push({alias:p,count:{}}):h.aggregateType==="avg"?l.push({alias:p,avg:{field:Xi(h.fieldPath)}}):h.aggregateType==="sum"&&l.push({alias:p,sum:{field:Xi(h.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:l,structuredQuery:i.structuredQuery},parent:i.parent},ft:a,parent:s}}function q1(n){let e=M1(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let i=null;if(r>0){pt(r===1,65062);const p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=(function(g){const _=ty(g);return _ instanceof Br&&Nv(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((_=>(function(E){return new ul(Ao(E.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(E.direction))})(_)))})(t.orderBy));let l=null;t.limit&&(l=(function(g){let _;return _=typeof g=="object"?g.value:g,kl(_)?null:_})(t.limit));let c=null;t.startAt&&(c=(function(g){const _=!!g.before,b=g.values||[];return new Jo(b,_)})(t.startAt));let h=null;return t.endAt&&(h=(function(g){const _=!g.before,b=g.values||[];return new Jo(b,_)})(t.endAt)),a1(e,i,a,s,l,"F",c,h)}function B1(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ae(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function ty(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Ao(t.unaryFilter.field);return an.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Ao(t.unaryFilter.field);return an.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Ao(t.unaryFilter.field);return an.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Ao(t.unaryFilter.field);return an.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ae(61313);default:return ae(60726)}})(n):n.fieldFilter!==void 0?(function(t){return an.create(Ao(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ae(58110);default:return ae(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Br.create(t.compositeFilter.filters.map((r=>ty(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ae(1026)}})(t.compositeFilter.op))})(n):ae(30097,{filter:n})}function z1(n){return k1[n]}function j1(n){return N1[n]}function H1(n){return D1[n]}function Xi(n){return{fieldPath:n.canonicalString()}}function Ao(n){return $n.fromServerFormat(n.fieldPath)}function ny(n){return n instanceof an?(function(t){if(t.op==="=="){if(Np(t.value))return{unaryFilter:{field:Xi(t.field),op:"IS_NAN"}};if(kp(t.value))return{unaryFilter:{field:Xi(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Np(t.value))return{unaryFilter:{field:Xi(t.field),op:"IS_NOT_NAN"}};if(kp(t.value))return{unaryFilter:{field:Xi(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Xi(t.field),op:j1(t.op),value:t.value}}})(n):n instanceof Br?(function(t){const r=t.getFilters().map((i=>ny(i)));return r.length===1?r[0]:{compositeFilter:{op:H1(t.op),filters:r}}})(n):ae(54877,{filter:n})}function W1(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function ry(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class es{constructor(e,t,r,i,s=fe.min(),a=fe.min(),l=On.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new es(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new es(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new es(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new es(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class G1{constructor(e){this.gt=e}}function K1(n){const e=q1({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?qc(e,e.limit,"L"):e}/**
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
 */class Q1{constructor(){this.Dn=new Y1}addToCollectionParentIndex(e,t){return this.Dn.add(t),F.resolve()}getCollectionParents(e,t){return F.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return F.resolve()}deleteFieldIndex(e,t){return F.resolve()}deleteAllFieldIndexes(e){return F.resolve()}createTargetIndexes(e,t){return F.resolve()}getDocumentsMatchingTarget(e,t){return F.resolve(null)}getIndexType(e,t){return F.resolve(0)}getFieldIndexes(e,t){return F.resolve([])}getNextCollectionGroupToUpdate(e){return F.resolve(null)}getMinOffset(e,t){return F.resolve(ds.min())}getMinOffsetFromCollectionGroup(e,t){return F.resolve(ds.min())}updateCollectionGroup(e,t,r){return F.resolve()}updateIndexEntries(e,t){return F.resolve()}}class Y1{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new vn(ht.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new vn(ht.comparator)).toArray()}}/**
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
 */const Wp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},iy=41943040;class Zn{static withCacheSize(e){return new Zn(e,Zn.DEFAULT_COLLECTION_PERCENTILE,Zn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */Zn.DEFAULT_COLLECTION_PERCENTILE=10,Zn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Zn.DEFAULT=new Zn(iy,Zn.DEFAULT_COLLECTION_PERCENTILE,Zn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Zn.DISABLED=new Zn(-1,0,0);/**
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
 */class Xo{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Xo(0)}static ur(){return new Xo(-1)}}/**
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
 */const Gp="LruGarbageCollector",sy=1048576;function Kp([n,e],[t,r]){const i=Se(n,t);return i===0?Se(e,r):i}class J1{constructor(e){this.Tr=e,this.buffer=new vn(Kp),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();Kp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class X1{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){G(Gp,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){da(t)?G(Gp,"Ignoring IndexedDB error during garbage collection: ",t):await pu(t)}await this.Rr(3e5)}))}}class Z1{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return F.resolve(mu.ue);const r=new J1(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(G("LruGarbageCollector","Garbage collection skipped; disabled"),F.resolve(Wp)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(G("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Wp):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,l,c,h;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(G("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(r=g,l=Date.now(),this.removeTargets(e,r,t)))).next((g=>(s=g,c=Date.now(),this.removeOrphanedDocuments(e,r)))).next((g=>(h=Date.now(),To()<=Ve.DEBUG&&G("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${s} targets in `+(c-l)+`ms
	Removed ${g} documents in `+(h-c)+`ms
Total Duration: ${h-p}ms`),F.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:g}))))}}function eS(n,e){return new Z1(n,e)}/**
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
 */class tS{constructor(){this.changes=new so((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,In.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?F.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class nS{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class rS{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&Ja(r.mutation,i,Er.empty(),It.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,We()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=We()){const i=Us();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=$a();return s.forEach(((l,c)=>{a=a.insert(l,c.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=Us();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,We())))}populateOverlays(e,t,r){const i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,r,i){let s=gs();const a=Ya(),l=(function(){return Ya()})();return t.forEach(((c,h)=>{const p=r.get(h.key);i.has(h.key)&&(p===void 0||p.mutation instanceof oo)?s=s.insert(h.key,h):p!==void 0?(a.set(h.key,p.mutation.getFieldMask()),Ja(p.mutation,h,p.mutation.getFieldMask(),It.now())):a.set(h.key,Er.empty())})),this.recalculateAndSaveOverlays(e,s).next((c=>(c.forEach(((h,p)=>a.set(h,p))),t.forEach(((h,p)=>{var g;return l.set(h,new nS(p,(g=a.get(h))!==null&&g!==void 0?g:null))})),l)))}recalculateAndSaveOverlays(e,t){const r=Ya();let i=new Yt(((a,l)=>a-l)),s=We();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const l of a)l.keys().forEach((c=>{const h=t.get(c);if(h===null)return;let p=r.get(c)||Er.empty();p=l.applyToLocalView(h,p),r.set(c,p);const g=(i.get(l.batchId)||We()).add(c);i=i.insert(l.batchId,g)}))})).next((()=>{const a=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),h=c.key,p=c.value,g=Uv();p.forEach((_=>{if(!s.has(_)){const b=jv(t.get(_),r.get(_));b!==null&&g.set(_,b),s=s.add(_)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,g))}return F.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ie.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):qd(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{const a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):F.resolve(Us());let l=ol,c=s;return a.next((h=>F.forEach(h,((p,g)=>(l<g.largestBatchId&&(l=g.largestBatchId),s.get(p)?F.resolve():this.remoteDocumentCache.getEntry(e,p).next((_=>{c=c.insert(p,_)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,c,h,We()))).next((p=>({batchId:l,changes:d1(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ie(t)).next((r=>{let i=$a();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){const s=t.collectionGroup;let a=$a();return this.indexManager.getCollectionParents(e,s).next((l=>F.forEach(l,(c=>{const h=(function(g,_){return new io(_,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((p=>{p.forEach(((g,_)=>{a=a.insert(g,_)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((c,h)=>{const p=h.getKey();a.get(p)===null&&(a=a.insert(p,In.newInvalidDocument(p)))}));let l=$a();return a.forEach(((c,h)=>{const p=s.get(c);p!==void 0&&Ja(p.mutation,h,Er.empty(),It.now()),yu(t,h)&&(l=l.insert(c,h))})),l}))}}/**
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
 */class iS{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return F.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:ki(i.createTime)}})(t)),F.resolve()}getNamedQuery(e,t){return F.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:K1(i.bundledQuery),readTime:ki(i.readTime)}})(t)),F.resolve()}}/**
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
 */class sS{constructor(){this.overlays=new Yt(ie.comparator),this.kr=new Map}getOverlay(e,t){return F.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Us();return F.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),F.resolve()}removeOverlaysForBatchId(e,t,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),F.resolve()}getOverlaysForCollection(e,t,r){const i=Us(),s=t.length+1,a=new ie(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){const c=l.getNext().value,h=c.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&c.largestBatchId>r&&i.set(c.getKey(),c)}return F.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Yt(((h,p)=>h-p));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let p=s.get(h.largestBatchId);p===null&&(p=Us(),s=s.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}const l=Us(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((h,p)=>l.set(h,p))),!(l.size()>=i)););return F.resolve(l)}wt(e,t,r){const i=this.overlays.get(r.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new A1(t,r));let s=this.kr.get(t);s===void 0&&(s=We(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}}/**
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
 */class oS{constructor(){this.sessionToken=On.EMPTY_BYTE_STRING}getSessionToken(e){return F.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,F.resolve()}}/**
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
 */class Wd{constructor(){this.qr=new vn(Tn.Qr),this.$r=new vn(Tn.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new Tn(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new Tn(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new ie(new ht([])),r=new Tn(t,e),i=new Tn(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new ie(new ht([])),r=new Tn(t,e),i=new Tn(t,e+1);let s=We();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){const t=new Tn(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Tn{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return ie.comparator(e.key,t.key)||Se(e.Hr,t.Hr)}static Ur(e,t){return Se(e.Hr,t.Hr)||ie.comparator(e.key,t.key)}}/**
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
 */class aS{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new vn(Tn.Qr)}checkEmpty(e){return F.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new I1(s,t,r,i);this.mutationQueue.push(a);for(const l of i)this.Yr=this.Yr.add(new Tn(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return F.resolve(a)}lookupMutationBatch(e,t){return F.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,i=this.Xr(r),s=i<0?0:i;return F.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return F.resolve(this.mutationQueue.length===0?qb:this.er-1)}getAllMutationBatches(e){return F.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Tn(t,0),i=new Tn(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{const l=this.Zr(a.Hr);s.push(l)})),F.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new vn(Se);return t.forEach((i=>{const s=new Tn(i,0),a=new Tn(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(l=>{r=r.add(l.Hr)}))})),F.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,i=r.length+1;let s=r;ie.isDocumentKey(s)||(s=s.child(""));const a=new Tn(new ie(s),0);let l=new vn(Se);return this.Yr.forEachWhile((c=>{const h=c.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(l=l.add(c.Hr)),!0)}),a),F.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((r=>{const i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){pt(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return F.forEach(t.mutations,(i=>{const s=new Tn(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new Tn(t,0),i=this.Yr.firstAfterOrEqual(r);return F.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,F.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class lS{constructor(e){this.ni=e,this.docs=(function(){return new Yt(ie.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return F.resolve(r?r.document.mutableCopy():In.newInvalidDocument(t))}getEntries(e,t){let r=gs();return t.forEach((i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():In.newInvalidDocument(i))})),F.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=gs();const a=t.path,l=new ie(a.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:h,value:{document:p}}=c.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||Lb(xb(p),r)<=0||(i.has(p.key)||yu(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return F.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ae(9500)}ri(e,t){return F.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new cS(this)}getSize(e){return F.resolve(this.size)}}class cS extends tS{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),F.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class uS{constructor(e){this.persistence=e,this.ii=new so((t=>Fd(t)),Ud),this.lastRemoteSnapshotVersion=fe.min(),this.highestTargetId=0,this.si=0,this.oi=new Wd,this.targetCount=0,this._i=Xo.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),F.resolve()}getLastRemoteSnapshotVersion(e){return F.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return F.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),F.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),F.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Xo(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,F.resolve()}updateTargetData(e,t){return this.hr(t),F.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,F.resolve()}removeTargets(e,t,r){let i=0;const s=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&r.get(l.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),F.waitFor(s).next((()=>i))}getTargetCount(e){return F.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return F.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),F.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),F.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),F.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return F.resolve(r)}containsKey(e,t){return F.resolve(this.oi.containsKey(t))}}/**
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
 */class oy{constructor(e,t){this.ai={},this.overlays={},this.ui=new mu(0),this.ci=!1,this.ci=!0,this.li=new oS,this.referenceDelegate=e(this),this.hi=new uS(this),this.indexManager=new Q1,this.remoteDocumentCache=(function(i){return new lS(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new G1(t),this.Ti=new iS(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new sS,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new aS(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){G("MemoryPersistence","Starting transaction:",e);const i=new hS(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return F.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class hS extends Ub{constructor(e){super(),this.currentSequenceNumber=e}}class Gd{constructor(e){this.persistence=e,this.Ai=new Wd,this.Ri=null}static Vi(e){return new Gd(e)}get mi(){if(this.Ri)return this.Ri;throw ae(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),F.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),F.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),F.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return F.forEach(this.mi,(r=>{const i=ie.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,fe.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return F.or([()=>F.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Hc{constructor(e,t){this.persistence=e,this.gi=new so((r=>zb(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=eS(this,t)}static Vi(e,t){return new Hc(e,t)}Ii(){}di(e){return F.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return F.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?F.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(r++,s.removeEntry(a,fe.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),F.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),F.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),F.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),F.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=yc(e.data.value)),t}Sr(e,t,r){return F.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return F.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Kd{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=We(),i=We();for(const s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new Kd(e,t.fromCache,r,i)}}/**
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
 */class dS{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class fS{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return zT()?8:$b(jn())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){const s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;const a=new dS;return this.ws(e,t,a).next((l=>{if(s.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(To()<=Ve.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",Io(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),F.resolve()):(To()<=Ve.DEBUG&&G("QueryEngine","Query:",Io(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(To()<=Ve.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",Io(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,si(t))):F.resolve())}ps(e,t){if(Mp(t))return F.resolve(null);let r=si(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=qc(t,null,"F"),r=si(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{const a=We(...s);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,r).next((c=>{const h=this.bs(t,l);return this.Ds(t,h,a,c.readTime)?this.ps(e,qc(t,null,"F")):this.vs(e,h,t,c)}))))})))))}ys(e,t,r,i){return Mp(t)||i.isEqual(fe.min())?F.resolve(null):this.gs.getDocuments(e,r).next((s=>{const a=this.bs(t,s);return this.Ds(t,a,r,i)?F.resolve(null):(To()<=Ve.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Io(t)),this.vs(e,a,t,Mb(i,ol)).next((l=>l)))}))}bs(e,t){let r=new vn(Lv(e));return t.forEach(((i,s)=>{yu(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return To()<=Ve.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",Io(t)),this.gs.getDocumentsMatchingQuery(e,t,ds.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}}/**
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
 */const Qd="LocalStore",pS=3e8;class mS{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Yt(Se),this.Ms=new so((s=>Fd(s)),Ud),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new rS(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function gS(n,e,t,r){return new mS(n,e,t,r)}async function ay(n,e){const t=Re(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{const a=[],l=[];let c=We();for(const h of i){a.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}for(const h of s){l.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}return t.localDocuments.getDocuments(r,c).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:l})))}))}))}function ly(n){const e=Re(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function _S(n,e){const t=Re(n),r=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const l=[];e.targetChanges.forEach(((p,g)=>{const _=i.get(g);if(!_)return;l.push(t.hi.removeMatchingKeys(s,p.removedDocuments,g).next((()=>t.hi.addMatchingKeys(s,p.addedDocuments,g))));let b=_.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(g)!==null?b=b.withResumeToken(On.EMPTY_BYTE_STRING,fe.min()).withLastLimboFreeSnapshotVersion(fe.min()):p.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(p.resumeToken,r)),i=i.insert(g,b),(function(O,R,L){return O.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=pS?!0:L.addedDocuments.size+L.modifiedDocuments.size+L.removedDocuments.size>0})(_,b,p)&&l.push(t.hi.updateTargetData(s,b))}));let c=gs(),h=We();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))})),l.push(vS(s,a,e.documentUpdates).next((p=>{c=p.Ls,h=p.ks}))),!r.isEqual(fe.min())){const p=t.hi.getLastRemoteSnapshotVersion(s).next((g=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));l.push(p)}return F.waitFor(l).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,c,h))).next((()=>c))})).then((s=>(t.Fs=i,s)))}function vS(n,e,t){let r=We(),i=We();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=gs();return t.forEach(((l,c)=>{const h=s.get(l);c.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(fe.min())?(e.removeEntry(l,c.readTime),a=a.insert(l,c)):!h.isValidDocument()||c.version.compareTo(h.version)>0||c.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(c),a=a.insert(l,c)):G(Qd,"Ignoring outdated watch update for ",l,". Current version:",h.version," Watch version:",c.version)})),{Ls:a,ks:i}}))}function yS(n,e){const t=Re(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,F.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new es(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{const i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function Qh(n,e,t){const r=Re(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!da(a))throw a;G(Qd,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function Qp(n,e,t){const r=Re(n);let i=fe.min(),s=We();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(c,h,p){const g=Re(c),_=g.Ms.get(p);return _!==void 0?F.resolve(g.Fs.get(_)):g.hi.getTargetData(h,p)})(r,a,si(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next((c=>{s=c}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:fe.min(),t?s:We()))).next((l=>(wS(r,c1(e),l),{documents:l,qs:s})))))}function wS(n,e,t){let r=n.xs.get(e)||fe.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}class Yp{constructor(){this.activeTargetIds=m1()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class ES{constructor(){this.Fo=new Yp,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Yp,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class TS{xo(e){}shutdown(){}}/**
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
 */const Jp="ConnectivityMonitor";class Xp{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){G(Jp,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){G(Jp,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let oc=null;function Yh(){return oc===null?oc=(function(){return 268435456+Math.round(2147483648*Math.random())})():oc++,"0x"+oc.toString(16)}/**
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
 */const ch="RestConnection",IS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class AS{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Fc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){const a=Yh(),l=this.Go(e,t.toUriEncodedString());G(ch,`Sending RPC '${e}' ${a}:`,l,r);const c={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(c,i,s);const{host:h}=new URL(l),p=aa(h);return this.jo(e,l,c,r,p).then((g=>(G(ch,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw to(ch,`RPC '${e}' ${a} failed with error: `,g,"url: ",l,"request:",r),g}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ha})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){const r=IS[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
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
 */class bS{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Ln="WebChannelConnection";class SS extends AS{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){const a=Yh();return new Promise(((l,c)=>{const h=new hv;h.setWithCredentials(!0),h.listenOnce(dv.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case vc.NO_ERROR:const g=h.getResponseJson();G(Ln,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),l(g);break;case vc.TIMEOUT:G(Ln,`RPC '${e}' ${a} timed out`),c(new q(x.DEADLINE_EXCEEDED,"Request time out"));break;case vc.HTTP_ERROR:const _=h.getStatus();if(G(Ln,`RPC '${e}' ${a} failed with status:`,_,"response text:",h.getResponseText()),_>0){let b=h.getResponseJson();Array.isArray(b)&&(b=b[0]);const E=b==null?void 0:b.error;if(E&&E.status&&E.message){const O=(function(L){const $=L.toLowerCase().replace(/_/g,"-");return Object.values(x).indexOf($)>=0?$:x.UNKNOWN})(E.status);c(new q(O,E.message))}else c(new q(x.UNKNOWN,"Server responded with status "+h.getStatus()))}else c(new q(x.UNAVAILABLE,"Connection failed."));break;default:ae(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{G(Ln,`RPC '${e}' ${a} completed.`)}}));const p=JSON.stringify(i);G(Ln,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",p,r,15)}))}P_(e,t,r){const i=Yh(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=mv(),l=pv(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(c.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(c.useFetchStreams=!0),this.zo(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;const p=s.join("");G(Ln,`Creating RPC '${e}' stream ${i}: ${p}`,c);const g=a.createWebChannel(p,c);this.T_(g);let _=!1,b=!1;const E=new bS({Ho:R=>{b?G(Ln,`Not sending because RPC '${e}' stream ${i} is closed:`,R):(_||(G(Ln,`Opening RPC '${e}' stream ${i} transport.`),g.open(),_=!0),G(Ln,`RPC '${e}' stream ${i} sending:`,R),g.send(R))},Yo:()=>g.close()}),O=(R,L,$)=>{R.listen(L,(z=>{try{$(z)}catch(re){setTimeout((()=>{throw re}),0)}}))};return O(g,Ua.EventType.OPEN,(()=>{b||(G(Ln,`RPC '${e}' stream ${i} transport opened.`),E.s_())})),O(g,Ua.EventType.CLOSE,(()=>{b||(b=!0,G(Ln,`RPC '${e}' stream ${i} transport closed`),E.__(),this.I_(g))})),O(g,Ua.EventType.ERROR,(R=>{b||(b=!0,to(Ln,`RPC '${e}' stream ${i} transport errored. Name:`,R.name,"Message:",R.message),E.__(new q(x.UNAVAILABLE,"The operation could not be completed")))})),O(g,Ua.EventType.MESSAGE,(R=>{var L;if(!b){const $=R.data[0];pt(!!$,16349);const z=$,re=(z==null?void 0:z.error)||((L=z[0])===null||L===void 0?void 0:L.error);if(re){G(Ln,`RPC '${e}' stream ${i} received error:`,re);const le=re.status;let W=(function(w){const S=sn[w];if(S!==void 0)return Gv(S)})(le),I=re.message;W===void 0&&(W=x.INTERNAL,I="Unknown error status: "+le+" with message "+re.message),b=!0,E.__(new q(W,I)),g.close()}else G(Ln,`RPC '${e}' stream ${i} received:`,$),E.a_($)}})),O(l,fv.STAT_EVENT,(R=>{R.stat===$h.PROXY?G(Ln,`RPC '${e}' stream ${i} detected buffering proxy`):R.stat===$h.NOPROXY&&G(Ln,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{E.o_()}),0),E}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function uh(){return typeof document<"u"?document:null}/**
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
 */function Iu(n){return new O1(n,!0)}/**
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
 */class Yd{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&G("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const Zp="PersistentStream";class RS{constructor(e,t,r,i,s,a,l,c){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Yd(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===x.RESOURCE_EXHAUSTED?(Mi(t.toString()),Mi("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===x.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{const i=new q(x.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return G(Zp,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(G(Zp,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class CS extends RS{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=L1(this.serializer,e),r=(function(s){if(!("targetChange"in s))return fe.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?fe.min():a.readTime?ki(a.readTime):fe.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=jp(this.serializer),t.addTarget=(function(s,a){let l;const c=a.target;if(l=Hh(c)?{documents:U1(s,c)}:{query:ey(s,c).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=Yv(s,a.resumeToken);const h=Gh(s,a.expectedCount);h!==null&&(l.expectedCount=h)}else if(a.snapshotVersion.compareTo(fe.min())>0){l.readTime=zc(s,a.snapshotVersion.toTimestamp());const h=Gh(s,a.expectedCount);h!==null&&(l.expectedCount=h)}return l})(this.serializer,e);const r=B1(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=jp(this.serializer),t.removeTarget=e,this.k_(t)}}/**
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
 */class PS{}class kS extends PS{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new q(x.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,Kh(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new q(x.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,Kh(t,r),i,a,l,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new q(x.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class NS{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Mi(t),this._a=!1):G("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Zo="RemoteStore";class DS{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Vl(this)&&(G(Zo,"Restarting streams for network reachability change."),await(async function(c){const h=Re(c);h.Ia.add(4),await Ol(h),h.Aa.set("Unknown"),h.Ia.delete(4),await Au(h)})(this))}))})),this.Aa=new NS(r,i)}}async function Au(n){if(Vl(n))for(const e of n.da)await e(!0)}async function Ol(n){for(const e of n.da)await e(!1)}function cy(n,e){const t=Re(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),ef(t)?Zd(t):fa(t).x_()&&Xd(t,e))}function Jd(n,e){const t=Re(n),r=fa(t);t.Ta.delete(e),r.x_()&&uy(t,e),t.Ta.size===0&&(r.x_()?r.B_():Vl(t)&&t.Aa.set("Unknown"))}function Xd(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(fe.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}fa(n).H_(e)}function uy(n,e){n.Ra.$e(e),fa(n).Y_(e)}function Zd(n){n.Ra=new P1({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),fa(n).start(),n.Aa.aa()}function ef(n){return Vl(n)&&!fa(n).M_()&&n.Ta.size>0}function Vl(n){return Re(n).Ia.size===0}function hy(n){n.Ra=void 0}async function OS(n){n.Aa.set("Online")}async function VS(n){n.Ta.forEach(((e,t)=>{Xd(n,e)}))}async function MS(n,e){hy(n),ef(n)?(n.Aa.la(e),Zd(n)):n.Aa.set("Unknown")}async function xS(n,e,t){if(n.Aa.set("Online"),e instanceof Qv&&e.state===2&&e.cause)try{await(async function(i,s){const a=s.cause;for(const l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(r){G(Zo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await em(n,r)}else if(e instanceof Ec?n.Ra.Ye(e):e instanceof Kv?n.Ra.it(e):n.Ra.et(e),!t.isEqual(fe.min()))try{const r=await ly(n.localStore);t.compareTo(r)>=0&&await(function(s,a){const l=s.Ra.Pt(a);return l.targetChanges.forEach(((c,h)=>{if(c.resumeToken.approximateByteSize()>0){const p=s.Ta.get(h);p&&s.Ta.set(h,p.withResumeToken(c.resumeToken,a))}})),l.targetMismatches.forEach(((c,h)=>{const p=s.Ta.get(c);if(!p)return;s.Ta.set(c,p.withResumeToken(On.EMPTY_BYTE_STRING,p.snapshotVersion)),uy(s,c);const g=new es(p.target,c,h,p.sequenceNumber);Xd(s,g)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(r){G(Zo,"Failed to raise snapshot:",r),await em(n,r)}}async function em(n,e,t){if(!da(e))throw e;n.Ia.add(1),await Ol(n),n.Aa.set("Offline"),t||(t=()=>ly(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{G(Zo,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Au(n)}))}async function tm(n,e){const t=Re(n);t.asyncQueue.verifyOperationInProgress(),G(Zo,"RemoteStore received new credentials");const r=Vl(t);t.Ia.add(3),await Ol(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Au(t)}async function LS(n,e){const t=Re(n);e?(t.Ia.delete(2),await Au(t)):e||(t.Ia.add(2),await Ol(t),t.Aa.set("Unknown"))}function fa(n){return n.Va||(n.Va=(function(t,r,i){const s=Re(t);return s.ia(),new CS(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:OS.bind(null,n),e_:VS.bind(null,n),n_:MS.bind(null,n),J_:xS.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),ef(n)?Zd(n):n.Aa.set("Unknown")):(await n.Va.stop(),hy(n))}))),n.Va}/**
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
 */class tf{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new ii,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){const a=Date.now()+r,l=new tf(e,t,a,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(x.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function dy(n,e){if(Mi("AsyncQueue",`${e}: ${n}`),da(n))return new q(x.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Vo{static emptySet(e){return new Vo(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ie.comparator(t.key,r.key):(t,r)=>ie.comparator(t.key,r.key),this.keyedMap=$a(),this.sortedSet=new Yt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Vo)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Vo;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class nm{constructor(){this.fa=new Yt(ie.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):ae(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ea{constructor(e,t,r,i,s,a,l,c,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){const a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new ea(e,t,Vo.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&vu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class FS{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class US{constructor(){this.queries=rm(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const i=Re(t),s=i.queries;i.queries=rm(),s.forEach(((a,l)=>{for(const c of l.wa)c.onError(r)}))})(this,new q(x.ABORTED,"Firestore shutting down"))}}function rm(){return new so((n=>xv(n)),vu)}async function fy(n,e){const t=Re(n);let r=3;const i=e.query;let s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new FS,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const l=dy(a,`Initialization of query '${Io(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&nf(t)}async function py(n,e){const t=Re(n),r=e.query;let i=3;const s=t.queries.get(r);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function $S(n,e){const t=Re(n);let r=!1;for(const i of e){const s=i.query,a=t.queries.get(s);if(a){for(const l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&nf(t)}function qS(n,e,t){const r=Re(n),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(t);r.queries.delete(e)}function nf(n){n.Da.forEach((e=>{e.next()}))}var Jh,im;(im=Jh||(Jh={})).Fa="default",im.Cache="cache";class my{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new ea(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ea.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Jh.Cache}}/**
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
 */class gy{constructor(e){this.key=e}}class _y{constructor(e){this.key=e}}class BS{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=We(),this.mutatedKeys=We(),this.Xa=Lv(e),this.eu=new Vo(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new nm,i=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,g)=>{const _=i.get(p),b=yu(this.query,g)?g:null,E=!!_&&this.mutatedKeys.has(_.key),O=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations);let R=!1;_&&b?_.data.isEqual(b.data)?E!==O&&(r.track({type:3,doc:b}),R=!0):this.iu(_,b)||(r.track({type:2,doc:b}),R=!0,(c&&this.Xa(b,c)>0||h&&this.Xa(b,h)<0)&&(l=!0)):!_&&b?(r.track({type:0,doc:b}),R=!0):_&&!b&&(r.track({type:1,doc:_}),R=!0,(c||h)&&(l=!0)),R&&(b?(a=a.add(b),s=O?s.add(p):s.delete(p)):(a=a.delete(p),s=s.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{eu:a,ru:r,Ds:l,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((p,g)=>(function(b,E){const O=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ae(20277,{At:R})}};return O(b)-O(E)})(p.type,g.type)||this.Xa(p.doc,g.doc))),this.su(r),i=i!=null&&i;const l=t&&!i?this.ou():[],c=this.Za.size===0&&this.current&&!i?1:0,h=c!==this.Ya;return this.Ya=c,a.length!==0||h?{snapshot:new ea(this.query,e.eu,s,a,e.mutatedKeys,c===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new nm,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=We(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new _y(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new gy(r))})),t}uu(e){this.Ha=e.qs,this.Za=We();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ea.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const rf="SyncEngine";class zS{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class jS{constructor(e){this.key=e,this.lu=!1}}class HS{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new so((l=>xv(l)),vu),this.Tu=new Map,this.Iu=new Set,this.du=new Yt(ie.comparator),this.Eu=new Map,this.Au=new Wd,this.Ru={},this.Vu=new Map,this.mu=Xo.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function WS(n,e,t=!0){const r=Ty(n);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await vy(r,e,t,!0),i}async function GS(n,e){const t=Ty(n);await vy(t,e,!0,!1)}async function vy(n,e,t,r){const i=await yS(n.localStore,si(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let l;return r&&(l=await KS(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&cy(n.remoteStore,i),l}async function KS(n,e,t,r,i){n.gu=(g,_,b)=>(async function(O,R,L,$){let z=R.view.nu(L);z.Ds&&(z=await Qp(O.localStore,R.query,!1).then((({documents:I})=>R.view.nu(I,z))));const re=$&&$.targetChanges.get(R.targetId),le=$&&$.targetMismatches.get(R.targetId)!=null,W=R.view.applyChanges(z,O.isPrimaryClient,re,le);return om(O,R.targetId,W._u),W.snapshot})(n,g,_,b);const s=await Qp(n.localStore,e,!0),a=new BS(e,s.qs),l=a.nu(s.documents),c=Dl.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(l,n.isPrimaryClient,c);om(n,t,h._u);const p=new zS(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function QS(n,e,t){const r=Re(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!vu(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Qh(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Jd(r.remoteStore,i.targetId),Xh(r,i.targetId)})).catch(pu)):(Xh(r,i.targetId),await Qh(r.localStore,i.targetId,!0))}async function YS(n,e){const t=Re(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Jd(t.remoteStore,r.targetId))}async function yy(n,e){const t=Re(n);try{const r=await _S(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const a=t.Eu.get(s);a&&(pt(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?pt(a.lu,14607):i.removedDocuments.size>0&&(pt(a.lu,42227),a.lu=!1))})),await Ey(t,r,e)}catch(r){await pu(r)}}function sm(n,e,t){const r=Re(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const i=[];r.Pu.forEach(((s,a)=>{const l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){const c=Re(a);c.onlineState=l;let h=!1;c.queries.forEach(((p,g)=>{for(const _ of g.wa)_.va(l)&&(h=!0)})),h&&nf(c)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function JS(n,e,t){const r=Re(n);r.sharedClientState.updateQueryState(e,"rejected",t);const i=r.Eu.get(e),s=i&&i.key;if(s){let a=new Yt(ie.comparator);a=a.insert(s,In.newNoDocument(s,fe.min()));const l=We().add(s),c=new Tu(fe.min(),new Map,new Yt(Se),a,l);await yy(r,c),r.du=r.du.remove(s),r.Eu.delete(e),sf(r)}else await Qh(r.localStore,e,!1).then((()=>Xh(r,e,t))).catch(pu)}function Xh(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||wy(n,r)}))}function wy(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Jd(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),sf(n))}function om(n,e,t){for(const r of t)r instanceof gy?(n.Au.addReference(r.key,e),XS(n,r)):r instanceof _y?(G(rf,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||wy(n,r.key)):ae(19791,{yu:r})}function XS(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(G(rf,"New document in limbo: "+t),n.Iu.add(r),sf(n))}function sf(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new ie(ht.fromString(e)),r=n.mu.next();n.Eu.set(r,new jS(t)),n.du=n.du.insert(t,r),cy(n.remoteStore,new es(si($d(t.path)),r,"TargetPurposeLimboResolution",mu.ue))}}async function Ey(n,e,t){const r=Re(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((l,c)=>{a.push(r.gu(c,e,t).then((h=>{var p;if((h||t)&&r.isPrimaryClient){const g=h?!h.fromCache:(p=t==null?void 0:t.targetChanges.get(c.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(c.targetId,g?"current":"not-current")}if(h){i.push(h);const g=Kd.Es(c.targetId,h);s.push(g)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(c,h){const p=Re(c);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>F.forEach(h,(_=>F.forEach(_.Is,(b=>p.persistence.referenceDelegate.addReference(g,_.targetId,b))).next((()=>F.forEach(_.ds,(b=>p.persistence.referenceDelegate.removeReference(g,_.targetId,b)))))))))}catch(g){if(!da(g))throw g;G(Qd,"Failed to update sequence numbers: "+g)}for(const g of h){const _=g.targetId;if(!g.fromCache){const b=p.Fs.get(_),E=b.snapshotVersion,O=b.withLastLimboFreeSnapshotVersion(E);p.Fs=p.Fs.insert(_,O)}}})(r.localStore,s))}async function ZS(n,e){const t=Re(n);if(!t.currentUser.isEqual(e)){G(rf,"User change. New user:",e.toKey());const r=await ay(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((l=>{l.forEach((c=>{c.reject(new q(x.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ey(t,r.Bs)}}function eR(n,e){const t=Re(n),r=t.Eu.get(e);if(r&&r.lu)return We().add(r.key);{let i=We();const s=t.Tu.get(e);if(!s)return i;for(const a of s){const l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function Ty(n){const e=Re(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=yy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=eR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=JS.bind(null,e),e.hu.J_=$S.bind(null,e.eventManager),e.hu.pu=qS.bind(null,e.eventManager),e}class Wc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Iu(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return gS(this.persistence,new fS,e.initialUser,this.serializer)}Du(e){return new oy(Gd.Vi,this.serializer)}bu(e){return new ES}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Wc.provider={build:()=>new Wc};class tR extends Wc{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){pt(this.persistence.referenceDelegate instanceof Hc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new X1(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?Zn.withCacheSize(this.cacheSizeBytes):Zn.DEFAULT;return new oy((r=>Hc.Vi(r,t)),this.serializer)}}class Zh{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>sm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=ZS.bind(null,this.syncEngine),await LS(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new US})()}createDatastore(e){const t=Iu(e.databaseInfo.databaseId),r=(function(s){return new SS(s)})(e.databaseInfo);return(function(s,a,l,c){return new kS(s,a,l,c)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,l){return new DS(r,i,s,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>sm(this.syncEngine,t,0)),(function(){return Xp.C()?new Xp:new TS})())}createSyncEngine(e,t){return(function(i,s,a,l,c,h,p){const g=new HS(i,s,a,l,c,h);return p&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const s=Re(i);G(Zo,"RemoteStore shutting down."),s.Ia.add(5),await Ol(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Zh.provider={build:()=>new Zh};/**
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
 */class Iy{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Mi("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class nR{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new q(x.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(i,s){const a=Re(i),l={documents:s.map((g=>jc(a.serializer,g)))},c=await a.Jo("BatchGetDocuments",a.serializer.databaseId,ht.emptyPath(),l,s.length),h=new Map;c.forEach((g=>{const _=x1(a.serializer,g);h.set(_.key.toString(),_)}));const p=[];return s.forEach((g=>{const _=h.get(g.toString());pt(!!_,55234,{key:g}),p.push(_)})),p})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new zd(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const i=ie.fromPath(r);this.mutations.push(new Wv(i,this.precondition(i)))})),await(async function(r,i){const s=Re(r),a={writes:i.map((l=>F1(s.serializer,l)))};await s.Wo("Commit",s.serializer.databaseId,ht.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ae(50498,{Wu:e.constructor.name});t=fe.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new q(x.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(fe.min())?wr.exists(!1):wr.updateTime(t):wr.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(fe.min()))throw new q(x.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return wr.updateTime(t)}return wr.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class rR{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new Yd(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new nR(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Hu(i)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!kl(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!R1(t)}return!1}}/**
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
 */const _s="FirestoreClient";class iR{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Xn.UNAUTHENTICATED,this.clientId=xd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{G(_s,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(G(_s,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new ii;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=dy(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function hh(n,e){n.asyncQueue.verifyOperationInProgress(),G(_s,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await ay(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{to("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{G("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{to("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function am(n,e){n.asyncQueue.verifyOperationInProgress();const t=await sR(n);G(_s,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>tm(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>tm(e.remoteStore,i))),n._onlineComponents=e}async function sR(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){G(_s,"Using user provided OfflineComponentProvider");try{await hh(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===x.FAILED_PRECONDITION||i.code===x.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;to("Error using user provided cache. Falling back to memory cache: "+t),await hh(n,new Wc)}}else G(_s,"Using default OfflineComponentProvider"),await hh(n,new tR(void 0));return n._offlineComponents}async function Ay(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(G(_s,"Using user provided OnlineComponentProvider"),await am(n,n._uninitializedComponentsProvider._online)):(G(_s,"Using default OnlineComponentProvider"),await am(n,new Zh))),n._onlineComponents}function by(n){return Ay(n).then((e=>e.datastore))}async function Sy(n){const e=await Ay(n),t=e.eventManager;return t.onListen=WS.bind(null,e.syncEngine),t.onUnlisten=QS.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=GS.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=YS.bind(null,e.syncEngine),t}function oR(n,e,t={}){const r=new ii;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new Iy({next:_=>{p.Ou(),a.enqueueAndForget((()=>py(s,g)));const b=_.docs.has(l);!b&&_.fromCache?h.reject(new q(x.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&_.fromCache&&c&&c.source==="server"?h.reject(new q(x.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(_)},error:_=>h.reject(_)}),g=new my($d(l.path),p,{includeMetadataChanges:!0,ka:!0});return fy(s,g)})(await Sy(n),n.asyncQueue,e,t,r))),r.promise}function aR(n,e,t={}){const r=new ii;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new Iy({next:_=>{p.Ou(),a.enqueueAndForget((()=>py(s,g))),_.fromCache&&c.source==="server"?h.reject(new q(x.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(_)},error:_=>h.reject(_)}),g=new my(l,p,{includeMetadataChanges:!0,ka:!0});return fy(s,g)})(await Sy(n),n.asyncQueue,e,t,r))),r.promise}function lR(n,e,t){const r=new ii;return n.asyncQueue.enqueueAndForget((async()=>{try{const i=await by(n);r.resolve((async function(a,l,c){var h;const p=Re(a),{request:g,ft:_,parent:b}=$1(p.serializer,l1(l),c);p.connection.Qo||delete g.parent;const E=(await p.Jo("RunAggregationQuery",p.serializer.databaseId,b,g,1)).filter((R=>!!R.result));pt(E.length===1,64727);const O=(h=E[0].result)===null||h===void 0?void 0:h.aggregateFields;return Object.keys(O).reduce(((R,L)=>(R[_[L]]=O[L],R)),{})})(i,e,t))}catch(i){r.reject(i)}})),r.promise}/**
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
 */function Ry(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const lm=new Map;/**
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
 */const cR="firestore.googleapis.com",cm=!0;class um{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new q(x.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=cR,this.ssl=cm}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:cm;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=iy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<sy)throw new q(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Ob("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ry((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new q(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new q(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new q(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class of{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new um({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(x.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(x.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new um(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new bb;switch(r.type){case"firstParty":return new Cb(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new q(x.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=lm.get(t);r&&(G("ComponentProvider","Removing Datastore"),lm.delete(t),r.terminate())})(this),Promise.resolve()}}/**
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
 */class Ui{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Ui(this.firestore,e,this._query)}}class cn{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new os(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new cn(this.firestore,e,this._key)}toJSON(){return{type:cn._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Pl(t,cn._jsonSchema))return new cn(e,r||null,new ie(ht.fromString(t.referencePath)))}}cn._jsonSchemaVersion="firestore/documentReference/1.0",cn._jsonSchema={type:ln("string",cn._jsonSchemaVersion),referencePath:ln("string")};class os extends Ui{constructor(e,t,r){super(e,t,$d(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new cn(this.firestore,null,new ie(e))}withConverter(e){return new os(this.firestore,e,this._path)}}function no(n,e,...t){if(n=Qt(n),vv("collection","path",e),n instanceof of){const r=ht.fromString(e,...t);return Tp(r),new os(n,null,r)}{if(!(n instanceof cn||n instanceof os))throw new q(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ht.fromString(e,...t));return Tp(r),new os(n.firestore,null,r)}}function Ut(n,e,...t){if(n=Qt(n),arguments.length===1&&(e=xd.newId()),vv("doc","path",e),n instanceof of){const r=ht.fromString(e,...t);return Ep(r),new cn(n,null,new ie(r))}{if(!(n instanceof cn||n instanceof os))throw new q(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ht.fromString(e,...t));return Ep(r),new cn(n.firestore,n instanceof os?n.converter:null,new ie(r))}}/**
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
 */const hm="AsyncQueue";class dm{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Yd(this,"async_queue_retry"),this.oc=()=>{const r=uh();r&&G(hm,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=uh();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=uh();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new ii;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!da(e))throw e;G(hm,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Mi("INTERNAL UNHANDLED ERROR: ",fm(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=tf.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&ae(47125,{hc:fm(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function fm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Ml extends of{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new dm,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new dm(e),this._firestoreClient=void 0,await e}}}function uR(n,e,t){t||(t=Fc);const r=Ad(n,"firestore");if(r.isInitialized(t)){const i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(Js(s,e))return i;throw new q(x.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new q(x.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<sy)throw new q(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&aa(e.host)&&y_(e.host),r.initialize({options:e,instanceIdentifier:t})}function bu(n){if(n._terminated)throw new q(x.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||hR(n),n._firestoreClient}function hR(n){var e,t,r;const i=n._freezeSettings(),s=(function(l,c,h,p){return new Gb(l,c,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Ry(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new iR(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(l){const c=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(c),_online:c}})(n._componentsProvider))}/**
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
 */class dR{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class fR{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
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
 */class ur{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ur(On.fromBase64String(e))}catch(t){throw new q(x.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new ur(On.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:ur._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Pl(e,ur._jsonSchema))return ur.fromBase64String(e.bytes)}}ur._jsonSchemaVersion="firestore/bytes/1.0",ur._jsonSchema={type:ln("string",ur._jsonSchemaVersion),bytes:ln("string")};/**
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
 */class Su{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(x.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new $n(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Ru{constructor(e){this._methodName=e}}/**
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
 */class oi{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(x.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(x.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Se(this._lat,e._lat)||Se(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:oi._jsonSchemaVersion}}static fromJSON(e){if(Pl(e,oi._jsonSchema))return new oi(e.latitude,e.longitude)}}oi._jsonSchemaVersion="firestore/geoPoint/1.0",oi._jsonSchema={type:ln("string",oi._jsonSchemaVersion),latitude:ln("number"),longitude:ln("number")};/**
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
 */class ai{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:ai._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Pl(e,ai._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new ai(e.vectorValues);throw new q(x.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ai._jsonSchemaVersion="firestore/vectorValue/1.0",ai._jsonSchema={type:ln("string",ai._jsonSchemaVersion),vectorValues:ln("object")};/**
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
 */const pR=/^__.*__$/;class mR{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new oo(e,this.data,this.fieldMask,t,this.fieldTransforms):new Nl(e,this.data,t,this.fieldTransforms)}}class Cy{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new oo(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Py(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ae(40011,{Ec:n})}}class af{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new af(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Gc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Py(this.Ec)&&pR.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class gR{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Iu(e)}Dc(e,t,r,i=!1){return new af({Ec:e,methodName:t,bc:r,path:$n.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function lf(n){const e=n._freezeSettings(),t=Iu(n._databaseId);return new gR(n._databaseId,!!e.ignoreUndefinedProperties,t)}function _R(n,e,t,r,i,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);uf("Data must be an object, but it was:",a,r);const l=Ny(r,a);let c,h;if(s.merge)c=new Er(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){const p=[];for(const g of s.mergeFields){const _=ed(e,g,t);if(!a.contains(_))throw new q(x.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);Oy(p,_)||p.push(_)}c=new Er(p),h=a.fieldTransforms.filter((g=>c.covers(g.field)))}else c=null,h=a.fieldTransforms;return new mR(new tr(l),c,h)}class Cu extends Ru{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Cu}}class cf extends Ru{_toFieldTransform(e){return new w1(e.path,new hl)}isEqual(e){return e instanceof cf}}function vR(n,e,t,r){const i=n.Dc(1,e,t);uf("Data must be an object, but it was:",i,r);const s=[],a=tr.empty();ro(r,((c,h)=>{const p=hf(e,c,t);h=Qt(h);const g=i.gc(p);if(h instanceof Cu)s.push(p);else{const _=xl(h,g);_!=null&&(s.push(p),a.set(p,_))}}));const l=new Er(s);return new Cy(a,l,i.fieldTransforms)}function yR(n,e,t,r,i,s){const a=n.Dc(1,e,t),l=[ed(e,r,t)],c=[i];if(s.length%2!=0)throw new q(x.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<s.length;_+=2)l.push(ed(e,s[_])),c.push(s[_+1]);const h=[],p=tr.empty();for(let _=l.length-1;_>=0;--_)if(!Oy(h,l[_])){const b=l[_];let E=c[_];E=Qt(E);const O=a.gc(b);if(E instanceof Cu)h.push(b);else{const R=xl(E,O);R!=null&&(h.push(b),p.set(b,R))}}const g=new Er(h);return new Cy(p,g,a.fieldTransforms)}function ky(n,e,t,r=!1){return xl(t,n.Dc(r?4:3,e))}function xl(n,e){if(Dy(n=Qt(n)))return uf("Unsupported field value:",e,n),Ny(n,e);if(n instanceof Ru)return(function(r,i){if(!Py(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const l of r){let c=xl(l,i.yc(a));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Qt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return g1(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=It.fromDate(r);return{timestampValue:zc(i.serializer,s)}}if(r instanceof It){const s=new It(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:zc(i.serializer,s)}}if(r instanceof oi)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof ur)return{bytesValue:Yv(i.serializer,r._byteString)};if(r instanceof cn){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Hd(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof ai)return(function(a,l){return{mapValue:{fields:{[Rv]:{stringValue:Cv},[Uc]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw l.wc("VectorValues must only contain numeric values.");return Bd(l.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${fu(r)}`)})(n,e)}function Ny(n,e){const t={};return Ev(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ro(n,((r,i)=>{const s=xl(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Dy(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof It||n instanceof oi||n instanceof ur||n instanceof cn||n instanceof Ru||n instanceof ai)}function uf(n,e,t){if(!Dy(t)||!yv(t)){const r=fu(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function ed(n,e,t){if((e=Qt(e))instanceof Su)return e._internalPath;if(typeof e=="string")return hf(n,e);throw Gc("Field path arguments must be of type string or ",n,!1,void 0,t)}const wR=new RegExp("[~\\*/\\[\\]]");function hf(n,e,t){if(e.search(wR)>=0)throw Gc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Su(...e.split("."))._internalPath}catch{throw Gc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Gc(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(s||a)&&(c+=" (found",s&&(c+=` in field ${r}`),a&&(c+=` in document ${i}`),c+=")"),new q(x.INVALID_ARGUMENT,l+n+c)}function Oy(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class pl{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new cn(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new ER(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Pu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class ER extends pl{data(){return super.data()}}function Pu(n,e){return typeof e=="string"?hf(n,e):e instanceof Su?e._internalPath:e._delegate._internalPath}/**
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
 */function TR(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new q(x.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class df{}class ku extends df{}function ta(n,e,...t){let r=[];e instanceof df&&r.push(e),r=r.concat(t),(function(s){const a=s.filter((c=>c instanceof ff)).length,l=s.filter((c=>c instanceof Nu)).length;if(a>1||a>0&&l>0)throw new q(x.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const i of r)n=i._apply(n);return n}class Nu extends ku{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Nu(e,t,r)}_apply(e){const t=this._parse(e);return My(e._query,t),new Ui(e.firestore,e.converter,Wh(e._query,t))}_parse(e){const t=lf(e.firestore);return(function(s,a,l,c,h,p,g){let _;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new q(x.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){mm(g,p);const E=[];for(const O of g)E.push(pm(c,s,O));_={arrayValue:{values:E}}}else _=pm(c,s,g)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||mm(g,p),_=ky(l,a,g,p==="in"||p==="not-in");return an.create(h,p,_)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function vr(n,e,t){const r=e,i=Pu("where",n);return Nu._create(i,r,t)}class ff extends df{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new ff(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Br.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i;const l=s.getFlattenedFilters();for(const c of l)My(a,c),a=Wh(a,c)})(e._query,t),new Ui(e.firestore,e.converter,Wh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class pf extends ku{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new pf(e,t)}_apply(e){const t=(function(i,s,a){if(i.startAt!==null)throw new q(x.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new q(x.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new ul(s,a)})(e._query,this._field,this._direction);return new Ui(e.firestore,e.converter,(function(i,s){const a=i.explicitOrderBy.concat([s]);return new io(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function Du(n,e="asc"){const t=e,r=Pu("orderBy",n);return pf._create(r,t)}class mf extends ku{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new mf(e,t,r)}_apply(e){return new Ui(e.firestore,e.converter,qc(e._query,this._limit,this._limitType))}}function ml(n){return Vb("limit",n),mf._create("limit",n,"F")}class gf extends ku{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new gf(e,t,r)}_apply(e){const t=IR(e,this.type,this._docOrFields,this._inclusive);return new Ui(e.firestore,e.converter,(function(i,s){return new io(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),i.limit,i.limitType,s,i.endAt)})(e._query,t))}}function Vy(...n){return gf._create("startAfter",n,!1)}function IR(n,e,t,r){if(t[0]=Qt(t[0]),t[0]instanceof pl)return(function(s,a,l,c,h){if(!c)throw new q(x.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${l}().`);const p=[];for(const g of Oo(s))if(g.field.isKeyField())p.push($c(a,c.key));else{const _=c.data.field(g.field);if(gu(_))throw new q(x.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+g.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(_===null){const b=g.field.canonicalString();throw new q(x.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${b}' (used as the orderBy) does not exist.`)}p.push(_)}return new Jo(p,h)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{const i=lf(n.firestore);return(function(a,l,c,h,p,g){const _=a.explicitOrderBy;if(p.length>_.length)throw new q(x.INVALID_ARGUMENT,`Too many arguments provided to ${h}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const b=[];for(let E=0;E<p.length;E++){const O=p[E];if(_[E].field.isKeyField()){if(typeof O!="string")throw new q(x.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${h}(), but got a ${typeof O}`);if(!qd(a)&&O.indexOf("/")!==-1)throw new q(x.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${h}() must be a plain document ID, but '${O}' contains a slash.`);const R=a.path.child(ht.fromString(O));if(!ie.isDocumentKey(R))throw new q(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${h}() must result in a valid document path, but '${R}' is not because it contains an odd number of segments.`);const L=new ie(R);b.push($c(l,L))}else{const R=ky(c,h,O);b.push(R)}}return new Jo(b,g)})(n._query,n.firestore._databaseId,i,e,t,r)}}function pm(n,e,t){if(typeof(t=Qt(t))=="string"){if(t==="")throw new q(x.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!qd(e)&&t.indexOf("/")!==-1)throw new q(x.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(ht.fromString(t));if(!ie.isDocumentKey(r))throw new q(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return $c(n,new ie(r))}if(t instanceof cn)return $c(n,t._key);throw new q(x.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${fu(t)}.`)}function mm(n,e){if(!Array.isArray(n)||n.length===0)throw new q(x.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function My(n,e){const t=(function(i,s){for(const a of i)for(const l of a.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new q(x.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new q(x.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class xy{convertValue(e,t="none"){switch(ms(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Gt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(ps(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ae(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return ro(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Uc].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>Gt(a.doubleValue)));return new ai(s)}convertGeoPoint(e){return new oi(Gt(e.latitude),Gt(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=_u(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(al(e));default:return null}}convertTimestamp(e){const t=fs(e);return new It(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=ht.fromString(e);pt(ry(r),9688,{name:e});const i=new ll(r.get(1),r.get(3)),s=new ie(r.popFirst(5));return i.isEqual(t)||Mi(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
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
 */function AR(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class bR extends xy{constructor(e){super(),this.firestore=e}convertBytes(e){return new ur(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new cn(this.firestore,null,t)}}function SR(){return new dR("count")}class So{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class as extends pl{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Tc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Pu("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new q(x.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=as._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}as._jsonSchemaVersion="firestore/documentSnapshot/1.0",as._jsonSchema={type:ln("string",as._jsonSchemaVersion),bundleSource:ln("string","DocumentSnapshot"),bundleName:ln("string"),bundle:ln("string")};class Tc extends as{data(e={}){return super.data(e)}}class Mo{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new So(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Tc(this._firestore,this._userDataWriter,r.key,r,new So(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(x.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{const c=new Tc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new So(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{const c=new Tc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new So(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let h=-1,p=-1;return l.type!==0&&(h=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),p=a.indexOf(l.doc.key)),{type:RR(l.type),doc:c,oldIndex:h,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new q(x.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Mo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=xd.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function RR(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ae(61501,{type:n})}}/**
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
 */function Ni(n){n=Ko(n,cn);const e=Ko(n.firestore,Ml);return oR(bu(e),n._key).then((t=>CR(e,n,t)))}Mo._jsonSchemaVersion="firestore/querySnapshot/1.0",Mo._jsonSchema={type:ln("string",Mo._jsonSchemaVersion),bundleSource:ln("string","QuerySnapshot"),bundleName:ln("string"),bundle:ln("string")};class Ou extends xy{constructor(e){super(),this.firestore=e}convertBytes(e){return new ur(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new cn(this.firestore,null,t)}}function gl(n){n=Ko(n,Ui);const e=Ko(n.firestore,Ml),t=bu(e),r=new Ou(e);return TR(n._query),aR(t,n._query).then((i=>new Mo(e,r,n,i)))}function CR(n,e,t){const r=t.docs.get(e._key),i=new Ou(n);return new as(n,i,e._key,r,new So(t.hasPendingWrites,t.fromCache),e.converter)}function PR(n){return kR(n,{count:SR()})}function kR(n,e){const t=Ko(n.firestore,Ml),r=bu(t),i=Hb(e,((s,a)=>new b1(a,s.aggregateType,s._internalFieldPath)));return lR(r,n._query,i).then((s=>(function(l,c,h){const p=new Ou(l);return new fR(c,p,h)})(t,n,s)))}/**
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
 */const NR={maxAttempts:5};function Ba(n,e){if((n=Qt(n)).firestore!==e)throw new q(x.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */class DR{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=lf(e)}get(e){const t=Ba(e,this._firestore),r=new bR(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ae(24041);const s=i[0];if(s.isFoundDocument())return new pl(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new pl(this._firestore,r,t._key,null,t.converter);throw ae(18433,{doc:s})}))}set(e,t,r){const i=Ba(e,this._firestore),s=AR(i.converter,t,r),a=_R(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){const s=Ba(e,this._firestore);let a;return a=typeof(t=Qt(t))=="string"||t instanceof Su?yR(this._dataReader,"Transaction.update",s._key,t,r,i):vR(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=Ba(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */class OR extends DR{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Ba(e,this._firestore),r=new Ou(this._firestore);return super.get(e).then((i=>new as(this._firestore,r,t._key,i._document,new So(!1,!1),t.converter)))}}function Vu(n,e,t){n=Ko(n,Ml);const r=Object.assign(Object.assign({},NR),t);return(function(s){if(s.maxAttempts<1)throw new q(x.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,l){const c=new ii;return s.asyncQueue.enqueueAndForget((async()=>{const h=await by(s);new rR(s.asyncQueue,h,l,a,c).zu()})),c.promise})(bu(n),(i=>e(new OR(n,i))),r)}function Gs(){return new cf("serverTimestamp")}(function(e,t=!0){(function(i){ha=i})(ca),hs(new Di("firestore",((r,{instanceIdentifier:i,options:s})=>{const a=r.getProvider("app").getImmediate(),l=new Ml(new Sb(r.getProvider("auth-internal")),new Pb(a,r.getProvider("app-check-internal")),(function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new q(x.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ll(h.options.projectId,p)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),Ci(gp,_p,e),Ci(gp,_p,"esm2017")})();/**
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
 */const VR=new Map,MR={activated:!1,tokenObservers:[]};function zr(n){return VR.get(n)||Object.assign({},MR)}const gm={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3};/**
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
 */class xR{constructor(e,t,r,i,s){if(this.operation=e,this.retryPolicy=t,this.getWaitDuration=r,this.lowerBound=i,this.upperBound=s,this.pending=null,this.nextErrorWaitInterval=i,i>s)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(e){this.stop();try{this.pending=new Nh,this.pending.promise.catch(t=>{}),await LR(this.getNextRun(e)),this.pending.resolve(),await this.pending.promise,this.pending=new Nh,this.pending.promise.catch(t=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(t){this.retryPolicy(t)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const t=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),t}}}function LR(n){return new Promise(e=>{setTimeout(e,n)})}/**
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
 */const FR={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},Kc=new la("appCheck","AppCheck",FR);function Ly(n){if(!zr(n).activated)throw Kc.create("use-before-activation",{appName:n.name})}/**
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
 */const UR="firebase-app-check-database",$R=1,td="firebase-app-check-store";let ac=null;function qR(){return ac||(ac=new Promise((n,e)=>{try{const t=indexedDB.open(UR,$R);t.onsuccess=r=>{n(r.target.result)},t.onerror=r=>{var i;e(Kc.create("storage-open",{originalErrorMessage:(i=r.target.error)===null||i===void 0?void 0:i.message}))},t.onupgradeneeded=r=>{const i=r.target.result;switch(r.oldVersion){case 0:i.createObjectStore(td,{keyPath:"compositeKey"})}}}catch(t){e(Kc.create("storage-open",{originalErrorMessage:t==null?void 0:t.message}))}}),ac)}function BR(n,e){return zR(jR(n),e)}async function zR(n,e){const r=(await qR()).transaction(td,"readwrite"),s=r.objectStore(td).put({compositeKey:n,value:e});return new Promise((a,l)=>{s.onsuccess=c=>{a()},r.onerror=c=>{var h;l(Kc.create("storage-set",{originalErrorMessage:(h=c.target.error)===null||h===void 0?void 0:h.message}))}})}function jR(n){return`${n.options.appId}-${n.name}`}/**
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
 */const nd=new cu("@firebase/app-check");function _m(n,e){return w_()?BR(n,e).catch(t=>{nd.warn(`Failed to write token to IndexedDB. Error: ${t}`)}):Promise.resolve()}/**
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
 */const HR={error:"UNKNOWN_ERROR"};function WR(n){return Td.encodeString(JSON.stringify(n),!1)}async function rd(n,e=!1,t=!1){const r=n.app;Ly(r);const i=zr(r);let s=i.token,a;if(s&&!za(s)&&(i.token=void 0,s=void 0),!s){const h=await i.cachedTokenPromise;h&&(za(h)?s=h:await _m(r,void 0))}if(!e&&s&&za(s))return{token:s.token};let l=!1;try{i.exchangeTokenPromise||(i.exchangeTokenPromise=i.provider.getToken().finally(()=>{i.exchangeTokenPromise=void 0}),l=!0),s=await zr(r).exchangeTokenPromise}catch(h){h.code==="appCheck/throttled"||h.code==="appCheck/initial-throttle"?nd.warn(h.message):t&&nd.error(h),a=h}let c;return s?a?za(s)?c={token:s.token,internalError:a}:c=ym(a):(c={token:s.token},i.token=s,await _m(r,s)):c=ym(a),l&&YR(r,c),c}async function GR(n){const e=n.app;Ly(e);const{provider:t}=zr(e);{const{token:r}=await t.getToken();return{token:r}}}function KR(n,e,t,r){const{app:i}=n,s=zr(i),a={next:t,error:r,type:e};if(s.tokenObservers=[...s.tokenObservers,a],s.token&&za(s.token)){const l=s.token;Promise.resolve().then(()=>{t({token:l.token}),vm(n)}).catch(()=>{})}s.cachedTokenPromise.then(()=>vm(n))}function Fy(n,e){const t=zr(n),r=t.tokenObservers.filter(i=>i.next!==e);r.length===0&&t.tokenRefresher&&t.tokenRefresher.isRunning()&&t.tokenRefresher.stop(),t.tokenObservers=r}function vm(n){const{app:e}=n,t=zr(e);let r=t.tokenRefresher;r||(r=QR(n),t.tokenRefresher=r),!r.isRunning()&&t.isTokenAutoRefreshEnabled&&r.start()}function QR(n){const{app:e}=n;return new xR(async()=>{const t=zr(e);let r;if(t.token?r=await rd(n,!0):r=await rd(n),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{const t=zr(e);if(t.token){let r=t.token.issuedAtTimeMillis+(t.token.expireTimeMillis-t.token.issuedAtTimeMillis)*.5+3e5;const i=t.token.expireTimeMillis-300*1e3;return r=Math.min(r,i),Math.max(0,r-Date.now())}else return 0},gm.RETRIAL_MIN_WAIT,gm.RETRIAL_MAX_WAIT)}function YR(n,e){const t=zr(n).tokenObservers;for(const r of t)try{r.type==="EXTERNAL"&&e.error!=null?r.error(e.error):r.next(e)}catch{}}function za(n){return n.expireTimeMillis-Date.now()>0}function ym(n){return{token:WR(HR),error:n}}/**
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
 */class JR{constructor(e,t){this.app=e,this.heartbeatServiceProvider=t}_delete(){const{tokenObservers:e}=zr(this.app);for(const t of e)Fy(this.app,t.next);return Promise.resolve()}}function XR(n,e){return new JR(n,e)}function ZR(n){return{getToken:e=>rd(n,e),getLimitedUseToken:()=>GR(n),addTokenListener:e=>KR(n,"INTERNAL",e),removeTokenListener:e=>Fy(n.app,e)}}const eC="@firebase/app-check",tC="0.10.1",nC="app-check",wm="app-check-internal";function rC(){hs(new Di(nC,n=>{const e=n.getProvider("app").getImmediate(),t=n.getProvider("heartbeat");return XR(e,t)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((n,e,t)=>{n.getProvider(wm).initialize()})),hs(new Di(wm,n=>{const e=n.getProvider("app-check").getImmediate();return ZR(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),Ci(eC,tC)}rC();const Uy={apiKey:void 0,authDomain:void 0,projectId:void 0,appId:void 0,messagingSenderId:void 0},$y=Object.values(Uy).every(Boolean),na=$y?A_().length?I_():bd(Uy):null,Qc=na?cv(na):null,Em=na?uR(na,{ignoreUndefinedProperties:!0}):null,Tm=na?A_().find(n=>n.name==="employee-account-provisioning")??bd(na.options,"employee-account-provisioning"):null,Im=Tm?cv(Tm):null;function nr(){if(!Qc||!Em)throw new Error("Configure as variáveis Firebase no arquivo .env antes de usar o sistema.");return{auth:Qc,db:Em}}function iC(){if(!Im)throw new Error("Configure as variáveis Firebase no arquivo .env antes de cadastrar mantenedores.");return Im}const Yc="@staff.estoquearmazem.invalid";class sC extends Error{constructor(e){super(`A conta autenticou, mas falta autorizá-la como administradora. Crie admins/${e} com active: true.`),this.code="app/admin-profile-required",this.name="AdminProfileRequiredError"}}function li(n){return n.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function Mu(n){return(n==null?void 0:n.endsWith(Yc))===!0}function Za(n){return`${li(n)}${Yc}`}async function id(n){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}function oC(n){const e=new Set,t=n.flatMap(r=>li(r).split(/[^a-z0-9]+/)).filter(Boolean);for(const r of t)for(let i=2;i<=Math.min(r.length,20);i++)e.add(r.slice(0,i));return[...e].slice(0,300)}function sd(n){return Number.isFinite(n)&&n>=0&&n<=1e9&&Math.abs(n*1e3-Math.round(n*1e3))<1e-6}async function aC(n,e){const{auth:t}=nr(),r=Za(n);try{return await J_(t,r,e)}catch(i){const s=i.code;throw s==="auth/invalid-credential"||s==="auth/user-not-found"||s==="auth/invalid-email"?new Error("Matrícula ou senha incorretos."):i}}async function lC(n,e){const{auth:t}=nr();return(await J_(t,n,e)).user}async function cC(n){const{db:e}=nr();if(Mu(n.email)){const r=await Ni(Ut(e,"employeeAuth",n.uid));if(!r.exists()||r.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const i=await Ni(Ut(e,"employees",r.get("employeeId")));if(!i.exists()||i.get("active")!==!0||i.get("authUid")!==n.uid||i.get("loginEmail")!==n.email||Za(String(i.get("matricula")))!==n.email)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");return{role:"employee",employee:{id:i.id,...i.data()}}}const t=await Ni(Ut(e,"admins",n.uid));if(!t.exists()||t.get("active")!==!0)throw new sC(n.uid);return{role:"admin",employee:null}}async function Am(n,e){const{db:t}=nr(),r=no(t,"items"),i=li(n);if(i){const a=i.split(/\s+/)[0].slice(0,20);return a.length<2?{items:[],cursor:void 0}:{items:(await gl(ta(r,vr("active","==",!0),vr("searchTokens","array-contains",a),ml(40)))).docs.map(c=>({id:c.id,...c.data()})),cursor:void 0}}const s=await gl(ta(r,vr("active","==",!0),Du("name"),...e?[Vy(e)]:[],ml(40)));return{items:s.docs.map(a=>({id:a.id,...a.data()})),cursor:s.docs.at(-1)}}async function bm(){const{db:n}=nr();return(await gl(ta(no(n,"items"),Du("name"),ml(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function Sm(){const{db:n}=nr();return(await gl(ta(no(n,"employees"),Du("name"),ml(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function dh(n,e){const{db:t,auth:r}=nr(),i=no(t,"stockMovements"),s=r.currentUser,a=Mu((s==null?void 0:s.email)??null),l=[];if(a&&s){const h=await Ni(Ut(t,"employeeAuth",s.uid));if(!h.exists()||h.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");l.push(vr("employeeId","==",h.get("employeeId")))}const c=await gl(ta(i,...l,Du("createdAt","desc"),...e?[Vy(e)]:[],ml(100)));return{movements:c.docs.map(h=>({id:h.id,...h.data()})),cursor:c.docs.at(-1)}}async function uC(){const{db:n}=nr(),e=no(n,"items"),t=no(n,"stockMovements"),r=new Date().getTimezoneOffset(),i=new Date(Date.now()-r*6e4),s=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())+r*6e4,a=[vr("createdAt",">=",It.fromMillis(s))],l=async(O,R)=>(await PR(ta(O,...R))).data().count,[c,h,p,g,_,b,E]=await Promise.all([l(e,[]),l(e,[vr("active","==",!0)]),l(e,[vr("active","==",!0),vr("stockStatus","==","empty")]),l(e,[vr("active","==",!0),vr("stockStatus","==","low")]),l(t,a),l(t,[...a,vr("movementType","==","entry")]),l(t,[...a,vr("movementType","==","withdrawal")])]);return{data:{itemCount:c,activeItemCount:h,stockOutCount:p,lowStockCount:g,movementCount:_,todayEntries:b,todayWithdrawals:E}}}async function Rm(n){const{auth:e,db:t}=nr(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para movimentar o estoque.");if(!sd(n.quantity)||n.quantity<=0)throw new Error("Quantidade inválida.");const i=Mu(r.email),s=Ut(t,"employeeAuth",r.uid),a=i?await Ni(s):void 0;if(i&&(!(a!=null&&a.exists())||a.get("active")!==!0))throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const l=i?String((a==null?void 0:a.get("employeeId"))??""):"",c=i?Ut(t,"employees",l):void 0,h=Ut(t,"items",n.itemId),p=`${r.uid}_${n.idempotencyKey}`,g=Ut(t,"stockMovements",p),_=typeof n.reason=="string"?n.reason.trim().slice(0,250):"";return{data:{quantityAfter:await Vu(t,async E=>{const[O,R,L]=await Promise.all([E.get(h),E.get(g),c?E.get(c):Promise.resolve(void 0)]);if(R.exists())return Number(R.get("quantityAfter"));if(!O.exists()||O.get("active")!==!0)throw new Error("Item indisponível.");const $=L==null?void 0:L.data();if(i){if(!$||$.authUid!==r.uid||$.active!==!0)throw new Error("Funcionário inativo.");if(n.movementType==="entry"&&$.canAdd!==!0)throw new Error("Sem permissão para adicionar materiais.");if(n.movementType==="withdrawal"&&$.canWithdraw!==!0)throw new Error("Sem permissão para retirar materiais.")}const z=Number(O.get("quantity")),re=z+(n.movementType==="entry"?n.quantity:-n.quantity);if(re<0)throw new Error("Estoque insuficiente para essa retirada.");const le={itemId:n.itemId,itemNameSnapshot:O.get("name"),itemCode:O.get("code"),employeeId:i?l:r.uid,employeeNameSnapshot:i?String(($==null?void 0:$.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String(($==null?void 0:$.matricula)??""):"ADMIN",movementType:n.movementType,quantity:n.quantity,quantityBefore:z,quantityAfter:re,reason:_,createdAt:Gs(),idempotencyKey:n.idempotencyKey};return E.update(h,{quantity:re,stockStatus:re<=0?"empty":re<=Number(O.get("minimumStock"))?"low":"normal",updatedAt:Gs(),lastMovementId:p}),E.set(g,le),re})}}}async function hC(n){const{auth:e,db:t}=nr(),r=e.currentUser;if(!r)throw new Error("Entre com uma conta autorizada para cadastrar itens.");const i=Mu(r.email),s=typeof n.name=="string"?n.name.trim():"",a=typeof n.code=="string"?n.code.trim():"",l=Number(n.quantity),c=Number(n.minimumStock??0);if(!s||s.length>120||!a||a.length>64||!sd(l)||!sd(c))throw new Error("Confira nome, código e quantidades do item.");const h=i?await Ni(Ut(t,"employeeAuth",r.uid)):void 0;if(i&&(!(h!=null&&h.exists())||h.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const p=i?String((h==null?void 0:h.get("employeeId"))??""):"",g=i?Ut(t,"employees",p):void 0,_=Array.isArray(n.customFields)?n.customFields:[];if(_.length>30||_.some(v=>!v||typeof v!="object"||typeof v.label!="string"||!v.label.trim()||typeof v.value!="string"||!v.value.trim()))throw new Error("Cada informação adicional precisa de nome e valor (limite de 30 campos).");const b=Array.isArray(n.imageUrls)?n.imageUrls.map(v=>{if(typeof v!="string"||!v.startsWith("data:image/"))throw new Error("Uma das imagens do item está em formato inválido.");return v}):typeof n.imageUrl=="string"&&n.imageUrl.startsWith("data:image/")?[n.imageUrl]:[];if(b.length>6||b.reduce((v,w)=>v+w.length,0)>800*1024)throw new Error("Cada item pode ter até 6 imagens, respeitando o limite total de armazenamento.");const E=typeof n.itemId=="string"&&n.itemId?n.itemId:crypto.randomUUID(),O=Ut(t,"items",E),R=li(a),L=Ut(t,"itemCodes",await id(R)),$=`initial_${E}`,z=Ut(t,"stockMovements",$),re=await Ni(O),le=re.exists()?Ut(t,"itemCodes",await id(li(String(re.get("code"))))):void 0,W=re.exists()?li(String(re.get("code"))):"",I={name:s,code:a,description:String(n.description??"").slice(0,2e3),category:String(n.category??"").slice(0,80),itemType:["piece","component","tool","machine"].includes(String(n.itemType))?n.itemType:"piece",trackingMode:n.trackingMode==="asset"?"asset":"quantity",unit:String(n.unit??"UN").slice(0,20),quantity:l,minimumStock:c,stockStatus:l<=0?"empty":l<=c?"low":"normal",rackNumber:String(n.rackNumber??"").slice(0,20),shelfNumber:String(n.shelfNumber??"").slice(0,20),locationNote:String(n.locationNote??"").slice(0,100),imageUrl:"",imageUrls:b,imageObjectKey:"",customFields:_.map(v=>({id:typeof v.id=="string"?v.id:crypto.randomUUID(),label:v.label.trim(),value:v.value.trim()})),active:n.active!==!1,searchTokens:oC([s,a,String(n.description??""),String(n.category??""),String(n.rackNumber??""),String(n.shelfNumber??""),String(n.locationNote??""),..._.flatMap(v=>[v.label,v.value])]),codeKey:L.id,updatedAt:Gs()};return await Vu(t,async v=>{const[w,S,C]=await Promise.all([v.get(O),v.get(L),g?v.get(g):Promise.resolve(void 0)]),N=le&&le.path!==L.path?await v.get(le):void 0,T=C==null?void 0:C.data();if(i&&(!T||T.authUid!==r.uid||T.active!==!0))throw new Error("Funcionário inativo.");if(S.exists()&&S.get("itemId")!==E)throw new Error("Já existe um item com esse código.");if(n.isUpdate===!0&&!w.exists())throw new Error("Item não encontrado.");if(n.isUpdate!==!0&&w.exists())throw new Error("Já existe um item com esse identificador.");if(w.exists()&&Number(w.get("quantity"))!==l)throw new Error("Altere o saldo por uma movimentação de estoque.");const Ct=i&&!w.exists()&&l>0;v.set(O,{...I,...w.exists()?{}:{createdAt:Gs()},...i&&!w.exists()?{createdByUid:r.uid}:{},...Ct?{lastMovementId:$}:{}},{merge:!0}),v.set(L,{itemId:E}),!w.exists()&&l>0&&v.set(z,{itemId:E,itemNameSnapshot:s,itemCode:a,employeeId:i?p:r.uid,employeeNameSnapshot:i?String((T==null?void 0:T.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((T==null?void 0:T.matricula)??""):"ADMIN",movementType:"entry",quantity:l,quantityBefore:0,quantityAfter:l,reason:"Saldo inicial do cadastro",createdAt:Gs(),idempotencyKey:$}),(N!=null&&N.exists()&&le&&N.get("itemId")===E||W&&W!==R&&le)&&v.delete(le)}),{data:{itemId:E}}}async function dC(n){const{db:e}=nr(),t=typeof n.name=="string"?n.name.trim():"",r=typeof n.matricula=="string"?n.matricula.trim():"",i=n.active!==!1;if(!t||t.length>120||!/^[a-zA-Z0-9._-]{2,32}$/.test(r))throw new Error("Confira nome e matrícula.");const s=typeof n.employeeId=="string"&&n.employeeId?n.employeeId:Ut(no(e,"employees")).id,a=Ut(e,"employees",s),l=Ut(e,"employeeLookup",li(r)),h=(await Ni(a)).data(),p=h!=null&&h.matricula?Ut(e,"employeeLookup",li(String(h.matricula))):void 0;let g=typeof(h==null?void 0:h.authUid)=="string"?h.authUid:"",_=typeof(h==null?void 0:h.loginEmail)=="string"?h.loginEmail:"",b=null;const E=iC();if(g&&_.endsWith(Yc)&&_!==Za(r))throw new Error("A matrícula não pode ser alterada depois de criar o acesso. Desative este cadastro e crie outro para trocar a matrícula.");if(!g||!_.endsWith(Yc)){const O=typeof n.password=="string"?n.password:"";if(O.length<6)throw new Error("Defina uma senha inicial com pelo menos 6 caracteres para o mantenedor.");const R=await Ni(l);if(R.exists()&&R.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");const L=await o0(E,Za(r),O);b=L.user,g=L.user.uid,_=L.user.email??Za(r)}try{await Vu(e,async O=>{const[R,L,$]=await Promise.all([O.get(a),O.get(l),p&&p.path!==l.path?O.get(p):Promise.resolve(void 0)]);if(L.exists()&&L.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");if(typeof n.employeeId=="string"&&!R.exists())throw new Error("Funcionário não encontrado.");const z={name:t,matricula:r,matriculaNormalized:li(r),active:i,canAdd:n.canAdd===!0,canWithdraw:n.canWithdraw===!0,authUid:g,loginEmail:_,createdAt:R.exists()?R.get("createdAt"):Gs(),updatedAt:Gs()};O.set(a,z),O.set(Ut(e,"employeeAuth",g),{employeeId:s,active:i}),h!=null&&h.authUid&&h.authUid!==g&&O.set(Ut(e,"employeeAuth",String(h.authUid)),{employeeId:s,active:!1}),O.set(l,{employeeId:s,loginEmail:_}),$!=null&&$.exists()&&p&&p.path!==l.path&&O.delete(p)})}catch(O){if(b)try{await u0(b)}catch(R){throw new AggregateError([O,R],"Não foi possível salvar o mantenedor nem remover a conta Auth criada.")}throw O}finally{E.currentUser&&await X_(E)}return{data:{employeeId:s}}}async function fC(n,e){const t=await createImageBitmap(n);try{let r=Math.min(1,1e3/Math.max(t.width,t.height)),i=null;for(let s=0;s<12;s++){const a=document.createElement("canvas");a.width=Math.max(1,Math.round(t.width*r)),a.height=Math.max(1,Math.round(t.height*r));const l=a.getContext("2d");if(!l)throw new Error("Não foi possível preparar a imagem.");l.drawImage(t,0,0,a.width,a.height);const c=s<4?.72-s*.1:.4;if(i=await new Promise((h,p)=>a.toBlob(g=>g?h(g):p(new Error("Falha ao comprimir a imagem.")),"image/webp",c)),i.size<=80*1024)break;s>=3&&(r*=.8)}if(!i||i.size>80*1024)throw new Error("Não foi possível reduzir a imagem para o tamanho permitido.");return await new Promise((s,a)=>{const l=new FileReader;l.onload=()=>typeof l.result=="string"?s(l.result):a(new Error("Falha ao ler a imagem.")),l.onerror=()=>a(new Error("Falha ao ler a imagem.")),l.readAsDataURL(i)})}finally{t.close()}}async function pC(n){const{auth:e,db:t}=nr();if(!e.currentUser)throw new Error("Entre no sistema para excluir itens.");const i=Ut(t,"items",n);await Vu(t,async s=>{const a=await s.get(i);if(!a.exists())throw new Error("Item não encontrado.");const l=Ut(t,"itemCodes",await id(li(String(a.get("code"))))),c=await s.get(l);c.exists()&&c.get("itemId")===n&&s.delete(l),s.delete(i)})}async function mC(n){const{auth:e}=nr();return s0(e,n)}async function Cm(){const{auth:n}=nr();return X_(n)}var gC=K('<meta name="apple-mobile-web-app-title" content="Estoque"/> <meta name="theme-color" content="#f3f5f2"/>',1),_C=K('<a target="_blank" rel="noreferrer">Abrir índices do Firestore</a>'),vC=K('<a target="_blank" rel="noreferrer">Abrir regras do Firestore</a>'),yC=K('<p>UID da conta: <code> </code>. No documento, adicione o campo booleano <code>active: true</code>.</p> <a target="_blank" rel="noreferrer">Autorizar esta conta ADM no Firestore</a>',1),wC=K('<div class="firebase-error-actions"><!> <!> <!></div>'),EC=K('<article class="movement-row"><span><!></span><div class="movement-copy"><strong> </strong><span> </span><small> </small></div><div><strong> </strong><small> </small></div></article>'),TC=K('<div class="movement-list"></div>'),IC=K('<main class="entry-screen"><section class="entry-content" role="status" aria-live="polite"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1>VERIFICANDO<br/>ACESSO</h1> <p class="entry-hint">Aguarde enquanto verificamos sua sessão.</p></section></main>'),AC=K('<form class="access-form"><label for="email">E-MAIL</label> <div class="input-wrap"><!><input id="email" type="email" autocomplete="username" placeholder="nome@empresa.com" required=""/></div> <label for="password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="password" type="password" autocomplete="current-password" placeholder="Sua senha" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button> <button class="text-button reset-button" type="button">Recuperar senha</button></form>'),bC=K('<form class="access-form"><label for="matricula">MATRÍCULA</label> <div class="input-wrap"><!><input id="matricula" inputmode="text" autocomplete="off" placeholder="Digite sua matrícula" required=""/></div> <label for="employee-password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="employee-password" type="password" autocomplete="current-password" placeholder="Senha do mantenedor" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button></form>'),lc=K('<p class="form-message error-message" role="alert"> </p><!>',1),SC=K('<p class="form-message success-message" role="status"> </p>'),RC=K('<p class="form-message setup-message">Configure as variáveis Firebase do arquivo `.env` para conectar este sistema.</p>'),CC=K('<main class="entry-screen"><button class="admin-shortcut" aria-label="Acesso administrativo" title="Acesso administrativo"><!></button> <section class="entry-content" aria-labelledby="page-title"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1 id="page-title"> </h1> <p class="entry-hint"> </p> <!> <!> <!> <!> <p class="connection-note"><span></span> ACESSO RESTRITO A USUÁRIOS AUTORIZADOS</p></section> <footer>ESTOQUE · OPERAÇÃO E MANUTENÇÃO</footer></main>'),Pm=K('<div class="inline-message error-message" role="alert"><!><span> </span><button aria-label="Fechar aviso"><!></button></div><!>',1),km=K('<div class="inline-message success-message" role="status"><!> <button aria-label="Fechar aviso"><!></button></div>'),PC=K('<tr><td><button class="table-link"> </button></td><td> </td><td> </td><td><span> </span></td></tr>'),kC=K('<div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>DISPONÍVEL</th></tr></thead><tbody></tbody></table></div>'),NC=K('<p class="empty-state">Nenhum item precisa de reposição.</p>'),DC=K('<button class="quiet-button">Carregar movimentações <!></button>'),OC=K('<section class="overview-page"><div class="metric-grid"><article class="metric"><p>TOTAL DE ITENS</p><strong> </strong><span>no catálogo</span><!></article> <article class="metric"><p>ITENS ATIVOS</p><strong> </strong><span>disponíveis para consulta</span><!></article> <article class="metric alert-metric"><p>SEM ESTOQUE</p><strong> </strong><span>reposição imediata</span><!></article> <article class="metric warn-metric"><p>ESTOQUE BAIXO</p><strong> </strong><span>no limite mínimo</span><!></article> <article class="metric"><p>MOVIMENTAÇÕES HOJE</p><strong> </strong><span>registradas no servidor</span><!></article> <article class="metric"><p>ENTRADAS HOJE</p><strong> </strong><span>materiais adicionados</span><!></article> <article class="metric"><p>RETIRADAS HOJE</p><strong> </strong><span>materiais retirados</span><!></article></div> <section class="content-section restock-section"><div class="section-heading"><div><p class="eyebrow">ATENÇÃO</p><h2>Reposição necessária</h2></div><button class="quiet-button">Ver todos <!></button></div> <!></section> <section class="content-section today-section"><div class="section-heading"><div><p class="eyebrow">ATIVIDADE</p><h2>Movimentações recentes</h2></div><button class="quiet-button">Abrir histórico <!></button></div> <!></section></section>'),Nm=K('<img alt="" loading="lazy"/>'),VC=K('<span class="mini-placeholder"><!></span>'),MC=K('<tr><td><div class="item-cell"><!><div><strong> </strong><small> </small></div></div></td><td> </td><td> </td><td> </td><td><span> </span></td><td><div class="row-actions"><button class="icon-action" aria-label="Adicionar ao estoque" title="Adicionar ao estoque"><!></button><button class="icon-action" aria-label="Retirar do estoque" title="Retirar do estoque"><!></button><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></td></tr>'),xC=K('<tr><td colspan="6"><p class="empty-state">Nenhum item encontrado.</p></td></tr>'),LC=K('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">CATÁLOGO</p><h2>Materiais cadastrados</h2></div><button class="primary-action"><!> Novo item</button></div> <div class="toolbar"><div class="search-box"><!><input placeholder="Buscar por nome, código ou informação"/></div><label class="location-filter"><!><input placeholder="Estante ou prateleira"/></label></div> <div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>QUANTIDADE</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),FC=K('<tr><td><strong> </strong></td><td> </td><td> </td><td> </td><td><span> </span></td><td><button class="icon-action" aria-label="Editar funcionário" title="Editar funcionário"><!></button></td></tr>'),UC=K('<tr><td colspan="6"><p class="empty-state">Nenhum funcionário cadastrado.</p></td></tr>'),$C=K('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">ACESSO INTERNO</p><h2>Cadastro de funcionários</h2></div><button class="primary-action"><!> Novo funcionário</button></div> <div class="table-scroll"><table><thead><tr><th>NOME</th><th>MATRÍCULA</th><th>ADICIONAR</th><th>RETIRAR</th><th>ACESSO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),qC=K('<p class="empty-state">Nenhuma movimentação corresponde ao filtro.</p>'),Dm=K('<button class="load-more"> <!></button>'),BC=K('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">AUDITORIA</p><h2>Histórico imutável</h2></div></div> <div class="toolbar movement-filters"><div class="search-box"><!><input placeholder="Filtrar funcionário, matrícula, item ou código"/></div><select aria-label="Tipo de movimentação"><option>Todos os tipos</option><option>Entradas</option><option>Retiradas</option></select><label class="date-filter">DE<input type="date"/></label><label class="date-filter">ATÉ<input type="date"/></label><button class="quiet-button">Atualizar <!></button></div> <!> <!></section>'),zC=K('<main class="admin-layout"><aside class="admin-rail"><a class="rail-brand" href="#inicio" aria-label="Controle de estoque"><!></a> <nav aria-label="Administração"><button title="Visão geral" aria-label="Visão geral"><!></button> <button title="Itens" aria-label="Itens"><!></button> <button title="Funcionários" aria-label="Funcionários"><!></button> <button title="Movimentações" aria-label="Movimentações"><!></button></nav> <button class="rail-logout" aria-label="Sair" title="Sair"><!></button></aside> <section class="admin-main"><header class="topbar"><div><p class="eyebrow">ARMAZÉM / ADMINISTRAÇÃO</p><h1> </h1></div> <div class="user-chip"><!><span>Administrador</span><button aria-label="Sair"><!></button></div></header> <!> <!> <!></section></main>'),jC=K("<img/>"),HC=K('<div class="large-placeholder"><!></div>'),WC=K('<button type="button"><img alt=""/></button>'),GC=K('<div class="image-gallery" aria-label="Imagens do item"></div>'),KC=K('<div class="fact-wide"><span>DESCRIÇÃO</span><strong> </strong></div>'),QC=K('<div class="fact-wide"><span>LOCALIZAÇÃO COMPLEMENTAR</span><strong> </strong></div>'),YC=K("<div><dt> </dt><dd> </dd></div>"),JC=K('<section class="custom-fields"><p class="eyebrow">INFORMAÇÕES ADICIONAIS</p><dl></dl></section>'),XC=K('<button type="button"><!> Retirar</button>'),ZC=K('<button type="button"><!> Adicionar</button>'),eP=K('<p class="form-hint">Seu acesso não permite movimentações. Solicite a liberação ao administrador.</p>'),tP=K("<span>→</span> após operação <strong> </strong>",1),nP=K('<section class="detail-page"><button class="back-button"><!> VOLTAR À LISTA</button> <div class="detail-grid"><div><div class="detail-image"><!></div><!></div> <div class="detail-main"><div class="detail-title-row"><div><p class="eyebrow"> </p><h1> </h1></div><div class="detail-actions"><span> </span><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></div> <div class="detail-facts"><div class="quantity-fact"><span>DISPONÍVEL</span><strong> <small> </small></strong></div><div><span>ESTANTE</span><strong> </strong></div><div><span>PRATELEIRA</span><strong> </strong></div><div><span>TIPO</span><strong> </strong></div> <!> <!></div> <!> <form class="movement-panel"><div class="section-heading"><div><p class="eyebrow">MOVIMENTAÇÃO</p><h2>Registrar operação</h2></div></div> <div class="segmented"><!> <!></div> <!> <div class="movement-inputs"><label>QUANTIDADE<input type="number" min="0.001" step="0.001" required=""/></label><label>MOTIVO <span>(opcional)</span><input maxlength="250" placeholder="Ex.: manutenção preventiva"/></label></div> <p class="balance-preview">Saldo atual <strong> </strong><!></p> <button class="primary-action confirm-movement" type="submit"> <!></button></form></div></div></section>'),rP=K('<div class="card-placeholder"><!></div>'),iP=K(" <span> </span>",1),sP=K('<button type="button" class="icon-action inventory-add-action" title="Adicionar ao estoque"><!></button>'),oP=K('<div><button type="button" class="inventory-card"><div class="card-image"><!></div> <div class="card-body"><div class="card-heading"><span class="eyebrow"> </span><span></span></div><h2> </h2><p class="card-location"> </p><div class="card-footer"><strong><!></strong></div></div></button> <!></div>'),aP=K('<div class="inventory-grid"></div>'),lP=K('<div class="empty-stock"><!><p>Nenhum material encontrado.</p><span>Confira o código ou tente outro termo.</span></div>'),cP=K('<section class="inventory-page"><div class="inventory-intro"><div><p class="eyebrow">CONSULTA RÁPIDA</p><h1>Encontre seu material.</h1></div><p> </p></div> <div class="search-box main-search"><!><input placeholder="Nome, código ou informação adicional" aria-label="Buscar materiais"/><kbd>↵</kbd></div> <div class="quick-filter-row"><label class="location-filter"><!><input placeholder="Filtrar por estante ou prateleira"/></label><span><span class="dot normal-dot"></span>Disponível <span class="dot low-dot"></span>Baixo <span class="dot empty-dot"></span>Zerado</span></div> <!> <!></section>'),uP=K('<main class="stock-app"><header class="stock-header"><div class="stock-brand"><div class="brand-mark"><!></div><div><p class="eyebrow">ARMAZÉM · ESTOQUE</p><strong> </strong></div></div> <div class="stock-header-actions"><button type="button" class="primary-action"><!> Cadastrar peça</button> <div class="employee-chip"><span> </span><button title="Sair ou trocar funcionário" aria-label="Sair ou trocar funcionário"><!></button></div></div></header> <!> <!> <!></main>'),hP=K('<p class="entry-hint">Aguarde enquanto confirmamos seu acesso.</p>'),dP=K('<p class="form-message error-message" role="alert"> </p> <!> <button class="primary-button">VOLTAR AO LOGIN <span aria-hidden="true">↗</span></button>',1),fP=K('<main class="entry-screen"><section class="entry-content"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1> </h1> <!></section></main>'),pP=K('<div class="image-preview-card"><img class="upload-preview"/><button type="button" class="remove-image"><!> Remover</button></div>'),mP=K('<div class="image-preview-card"><span class="selected-image-name"> </span><button type="button" class="remove-image"><!> Remover</button></div>'),gP=K('<div class="image-actions"><!><!></div>'),_P=K('<label class="check-label"><input type="checkbox"/> Item ativo</label>'),vP=K('<div class="custom-row"><label>Nome do campo<input maxlength="60" placeholder="Ex.: Fabricante"/></label><label>Informação<input maxlength="250" placeholder="Valor"/></label><button type="button" class="remove-field" aria-label="Remover campo" title="Remover campo"><!></button></div>'),yP=K('<p class="form-hint">Nenhuma informação adicional.</p>'),wP=K('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog" aria-labelledby="item-dialog-title"><header class="dialog-header"><div><p class="eyebrow">CATÁLOGO DE ESTOQUE</p><h2 id="item-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label>Nome do item<input maxlength="120" required=""/></label><label>Código único<input maxlength="64" required=""/></label><label>Categoria<input maxlength="80"/></label><label>Tipo<select><option>Peça</option><option>Componente</option><option>Ferramenta</option><option>Máquina</option></select></label><label>Unidade<input maxlength="20" required=""/></label><label> <input type="number" min="0" step="0.001" required=""/></label><label>Estante<input maxlength="20"/></label><label>Prateleira<input maxlength="20"/></label><label>Localização complementar<input maxlength="100"/></label><label class="wide-field">Descrição<textarea maxlength="2000" rows="3"></textarea></label><label class="wide-field upload-control"><span> </span><span class="upload-box"><!> <input type="file" accept="image/*" multiple=""/></span><!></label><!></div> <section class="custom-editor"><div class="section-heading"><div><p class="eyebrow">FLEXÍVEL POR ITEM</p><h3>Informações adicionais</h3></div><button type="button" class="add-field-button"><!> Adicionar campo</button></div> <!> <!></section> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),EP=K('<label class="wide-field">Senha inicial do mantenedor<input type="password" minlength="6" autocomplete="new-password" required=""/><span class="form-hint">Necessária para criar o acesso deste mantenedor. Ele entrará com matrícula e senha.</span></label>'),TP=K('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="employee-dialog-title"><header class="dialog-header"><div><p class="eyebrow">ACESSO INTERNO</p><h2 id="employee-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label class="wide-field">Nome completo<input maxlength="120" required=""/></label><label class="wide-field">Matrícula<input maxlength="32" required=""/></label> <!> <label class="check-label"><input type="checkbox"/> Acesso ativo</label><label class="check-label"><input type="checkbox"/> Pode adicionar materiais</label><label class="check-label"><input type="checkbox"/> Pode retirar materiais</label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),IP=K('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="admin-movement-title"><header class="dialog-header"><div><p class="eyebrow">AJUSTE AUDITÁVEL</p><h2 id="admin-movement-title">Movimentar estoque</h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><p class="admin-movement-item"><strong> </strong><span> </span></p> <div class="segmented"><button type="button"><!> Retirar</button><button type="button"><!> Adicionar</button></div> <div class="form-grid admin-movement-fields"><label>Quantidade<input type="number" min="0.001" step="0.001" required=""/></label><label>Motivo<input maxlength="250" placeholder="Motivo do ajuste"/></label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),AP=K("<!> <!> <!> <!>",1);function bP(n,e){ud(e,!0);const t=D=>{var U=xg(),ee=ir(U);{var ue=Y=>{var Ge=wC(),et=A(Ge);{var Ne=xe=>{var Ee=_C();ve(()=>Fn(Ee,"href",f(L))),H(xe,Ee)};me(et,xe=>{f(L)&&xe(Ne)})}var Pt=y(et,2);{var yt=xe=>{var Ee=vC();ve(()=>Fn(Ee,"href",f($))),H(xe,Ee)};me(Pt,xe=>{f($)&&xe(yt)})}var rt=y(Pt,2);{var mt=xe=>{var Ee=yC(),Ke=ir(Ee),gt=y(A(Ke)),At=Q(gt,!0),xt=y(Ke,2);ve(()=>{j(At,f(re)),Fn(xt,"href",f(z))}),H(xe,Ee)};me(rt,xe=>{f(z)&&xe(mt)})}H(Y,Ge)};me(ee,Y=>{(f(L)||f($)||f(z))&&Y(ue)})}H(D,U)},r=(D,U=ad)=>{var ee=TC();Dr(ee,21,U,ue=>ue.id,(ue,Y)=>{var Ge=EC(),et=A(Ge);let Ne;var Pt=A(et);{var yt=ce=>{Zl(ce,{size:18})},rt=ce=>{Jl(ce,{size:18})};me(Pt,ce=>{f(Y).movementType==="entry"?ce(yt):ce(rt,-1)})}var mt=y(et),xe=A(mt),Ee=Q(xe,!0),Ke=y(xe),gt=Q(Ke),At=y(Ke),xt=Q(At),ye=y(mt);let bt;var kt=A(ye),Lt=Q(kt),we=y(kt),Qe=Q(we);ve(ce=>{Ne=gn(et,1,"movement-icon",null,Ne,{"movement-in":f(Y).movementType==="entry"}),j(Ee,f(Y).itemNameSnapshot),j(gt,`${f(Y).employeeNameSnapshot??""} · ${f(Y).matriculaSnapshot??""} · ${f(Y).itemCode??""}`),j(xt,`${(f(Y).reason||(f(Y).movementType==="entry"?"Entrada":"Retirada"))??""} · ${ce??""}`),bt=gn(ye,1,"movement-quantity",null,bt,{"entry-quantity":f(Y).movementType==="entry"}),j(Lt,`${f(Y).movementType==="entry"?"+":"−"}${f(Y).quantity??""}`),j(Qe,`${f(Y).quantityBefore??""} → ${f(Y).quantityAfter??""}`)},[()=>{var ce;return ho((ce=f(Y).createdAt)==null?void 0:ce.seconds)}]),H(ue,Ge)}),H(D,ee)},i=()=>({name:"",code:"",description:"",category:"",itemType:"piece",trackingMode:"quantity",unit:"UN",quantity:0,minimumStock:0,rackNumber:"",shelfNumber:"",locationNote:"",imageUrl:"",imageUrls:[],imageObjectKey:"",customFields:[],active:!0});let s=ne(null),a=ne(null),l=ne(null),c=ne("overview"),h=ne(!1),p=ne(""),g=ne(""),_=ne(""),b=ne(""),E=ne(!1),O=ne(!0),R=ne(""),L=ne(""),$=ne(""),z=ne(""),re=ne(""),le=ne(""),W=ne(""),I=ne(""),v=ne(lr([])),w=ne(void 0),S=ne(!1),C=ne(!1),N=ne(lr([])),T=ne(lr([])),Ct=ne(lr([])),Hn=ne(void 0),di=ne(!1),Yn=ne(!1),An=ne(lr({itemCount:0,activeItemCount:0,stockOutCount:0,lowStockCount:0,movementCount:0,todayEntries:0,todayWithdrawals:0})),Z=ne(null),Jt=ne("withdrawal"),Jn=ne(1),dr=ne(""),Xt=ne(""),ys=ne(""),rr=ne(!1),fi=ne(!1),Ir=ne(!1),fr=ne(null),jr=ne("entry"),Ar=ne(1),pi=ne(""),pe=ne(lr(i())),$i=ne(""),br=ne(!1),un=ne(lr({name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0})),qi=ne(""),ao=ne(!0),Vn=ne(lr([])),mi=ne(0),ws=ne(""),Es=ne("all"),lo=ne(""),Bi=ne("");UE(()=>{if(!Qc){P(O,!1);return}return c0(Qc,async D=>{var ee,ue;if(P(s,D,!0),P(a,null),P(l,null),!D){P(a,null),P(l,null),P(v,[],!0),P(O,!1);return}P(O,!0),P(R,"");let U;try{U=await cC(D)}catch(Y){hn(Y),Y.code==="app/admin-profile-required"&&(P(re,D.uid,!0),P(z,Cs(D.uid),!0));try{await Cm()}finally{P(O,!1)}return}try{P(a,U.role,!0),P(l,U.role==="employee"?U.employee:null,!0),(ee=f(l))!=null&&ee.canAdd&&!f(l).canWithdraw?P(Jt,"entry"):(ue=f(l))!=null&&ue.canWithdraw&&P(Jt,"withdrawal"),await gi(),f(a)==="admin"&&await _i()}catch(Y){hn(Y)}finally{P(O,!1)}})}),Eh(()=>{const D=f(W);if(!f(s)||!f(a)||f(Z))return;const U=setTimeout(()=>gi(D),250);return()=>clearTimeout(U)}),Eh(()=>{f(a)==="admin"&&(f(c)==="employees"&&pa(),f(c)==="movements"&&Ts())});async function gi(D=f(W)){try{if(P(w,void 0),P(S,!1),f(a)==="admin"){const U=await bm();P(N,U,!0),P(v,D.trim()?$t(U,D):U.filter(ee=>ee.active),!0)}else{const U=await Am(D);P(v,D.trim()?$t(U.items,D):U.items,!0),P(w,U.cursor,!0),P(S,!!(U.cursor&&U.items.length===40),!0)}}catch(U){hn(U)}}async function Ll(){if(!(!f(w)||f(C)||f(W).trim())){P(C,!0);try{const D=await Am("",f(w));P(v,[...f(v),...D.items],!0),P(w,D.cursor,!0),P(S,!!(D.cursor&&D.items.length===40),!0)}catch(D){hn(D)}finally{P(C,!1)}}}function $t(D,U){const ue=Zt(U).split(/\s+/).filter(Boolean);return D.filter(Y=>{const Ge=Zt([Y.name,Y.code,Y.description,Y.category,...Y.customFields.flatMap(Ne=>[Ne.label,Ne.value])].join(" ")),et=`${Y.rackNumber} ${Y.shelfNumber}`.toLowerCase();return ue.every(Ne=>Ge.includes(Ne)||et.includes(Ne))})}function Zt(D){return D.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}async function _i(){try{const[D,U,ee,ue]=await Promise.all([bm(),Sm(),dh(),uC()]);P(N,D,!0),P(T,U,!0),P(Ct,ee.movements,!0),P(Hn,ee.cursor,!0),P(di,ee.movements.length===100),P(An,ue.data,!0),P(v,f(W).trim()?$t(f(N),f(W)):f(N).filter(Y=>Y.active),!0)}catch(D){hn(D)}}async function pa(){try{P(T,await Sm(),!0)}catch(D){hn(D)}}async function Ts(){P(Hn,void 0);try{const D=await dh();P(Ct,D.movements,!0),P(Hn,D.cursor,!0),P(di,D.movements.length===100)}catch(D){hn(D)}}async function xu(){if(!(!f(Hn)||f(Yn))){P(Yn,!0);try{const D=await dh(void 0,f(Hn));P(Ct,[...f(Ct),...D.movements],!0),P(Hn,D.cursor,!0),P(di,D.movements.length===100)}catch(D){hn(D)}finally{P(Yn,!1)}}}async function Is(D){D.preventDefault(),P(E,!0),Sn();try{await aC(f(p).trim(),f(g)),P(p,""),P(g,"")}catch(U){hn(U)}finally{P(E,!1)}}async function Fl(D){D.preventDefault(),P(E,!0),Sn();try{await lC(f(_).trim(),f(b))}catch(U){hn(U)}finally{P(E,!1)}}async function Ul(){if(!f(_).trim()){P(R,"Informe o e-mail administrativo para recuperar a senha.");return}P(E,!0);try{await mC(f(_).trim()),P(le,"Enviamos as instruções de recuperação para o e-mail.")}catch(D){hn(D)}finally{P(E,!1)}}async function zi(){await Cm(),P(Z,null),P(c,"overview"),Sn()}async function Lu(D){if(D.preventDefault(),!(!f(Z)||f(Jn)<=0)){if(f(Jt)==="withdrawal"&&f(Jn)>f(Z).quantity){P(R,"Não há quantidade suficiente para essa retirada.");return}P(E,!0),Sn();try{const U=JSON.stringify([f(Z).id,f(Jt),f(Jn),f(ys).trim()]);U!==f(Xt)&&(P(Xt,U,!0),P(dr,crypto.randomUUID(),!0));const ee=await Rm({itemId:f(Z).id,movementType:f(Jt),quantity:f(Jn),reason:f(ys).trim(),idempotencyKey:f(dr)});P(dr,""),P(Xt,""),P(le,f(Jt)==="entry"?"Entrada registrada.":"Retirada registrada.",!0),P(Jn,1),P(ys,""),await gi(),P(Z,{...f(Z),quantity:ee.data.quantityAfter},!0);const ue=f(v).find(Y=>{var Ge;return Y.id===((Ge=f(Z))==null?void 0:Ge.id)});ue&&P(Z,ue,!0),f(a)==="admin"&&await Ts()}catch(U){hn(U)}finally{P(E,!1)}}}function $l(){P(pe,i(),!0),P($i,crypto.randomUUID(),!0),P(br,!1),P(Vn,[],!0),P(rr,!0)}function As(D){var U;P(pe,{name:D.name,code:D.code,description:D.description,category:D.category,itemType:D.itemType,trackingMode:D.trackingMode,unit:D.unit,quantity:D.quantity,minimumStock:D.minimumStock,rackNumber:D.rackNumber,shelfNumber:D.shelfNumber,locationNote:D.locationNote,imageUrl:D.imageUrl,imageUrls:(U=D.imageUrls)!=null&&U.length?[...D.imageUrls]:D.imageUrl?[D.imageUrl]:[],imageObjectKey:D.imageObjectKey,customFields:D.customFields.map(ee=>({...ee})),active:D.active},!0),P($i,D.id,!0),P(br,!0),P(Vn,[],!0),P(mi,0),P(Z,null),P(rr,!0)}function ql(){if(f(pe).customFields.length>=30){P(R,"Limite de 30 informações adicionais por item.");return}f(pe).customFields=[...f(pe).customFields,{id:crypto.randomUUID(),label:"",value:""}]}async function Bl(D){if(D.preventDefault(),Sn(),f(pe).customFields.some(U=>!U.label.trim()||!U.value.trim())){P(R,"Preencha o nome e o valor de cada informação adicional ou remova o campo vazio.");return}P(E,!0);try{if(f(pe).imageUrls.length+f(Vn).length>6)throw new Error("Cada item pode ter até 6 imagens.");const U=[];for(const ee of f(Vn))U.push(await fC(ee,f($i)));f(pe).imageUrls=[...f(pe).imageUrls,...U],await hC({...f(pe),itemId:f($i),isUpdate:f(br)}),P(rr,!1),P(le,f(a)==="employee"?"Peça cadastrada com sucesso.":"Cadastro do item salvo.",!0),f(a)==="admin"?await _i():(P(W,""),await gi(""))}catch(U){hn(U)}finally{P(E,!1)}}function bs(D){f(pe).imageUrls=f(pe).imageUrls.filter((U,ee)=>ee!==D)}function ma(D){P(Vn,f(Vn).filter((U,ee)=>ee!==D),!0)}async function co(D){var U;if(window.confirm(`Excluir "${D.name}"? O histórico de movimentações será mantido.`)){P(E,!0),Sn();try{await pC(D.id),((U=f(Z))==null?void 0:U.id)===D.id&&P(Z,null),P(le,"Peça excluída."),f(a)==="admin"?await _i():await gi("")}catch(ee){hn(ee)}finally{P(E,!1)}}}function vi(){P(un,{name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0},!0),P(qi,""),P(ao,!0),P(fi,!0)}function zl(D){P(un,{name:D.name,matricula:D.matricula,password:"",active:D.active,canAdd:D.canAdd,canWithdraw:D.canWithdraw},!0),P(qi,D.id,!0);const U=`${D.matricula.toLowerCase()}@staff.estoquearmazem.invalid`;P(ao,D.loginEmail!==U),P(fi,!0)}async function uo(D){D.preventDefault(),P(E,!0),Sn();try{await dC({...f(un),...f(qi)?{employeeId:f(qi)}:{}}),P(fi,!1),P(le,"Cadastro do funcionário salvo."),await pa()}catch(U){hn(U)}finally{P(E,!1)}}function ga(D,U){P(fr,D,!0),P(jr,U,!0),P(Ar,1),P(pi,""),Sn(),P(Ir,!0)}async function Ss(D){if(D.preventDefault(),!!f(fr)){if(f(jr)==="withdrawal"&&f(Ar)>f(fr).quantity){P(R,"Não há quantidade suficiente para essa retirada.");return}P(E,!0),Sn();try{await Rm({itemId:f(fr).id,movementType:f(jr),quantity:f(Ar),reason:f(pi).trim(),idempotencyKey:crypto.randomUUID()}),P(Ir,!1),P(le,"Movimentação administrativa registrada no histórico."),await _i()}catch(U){hn(U)}finally{P(E,!1)}}}function hn(D){const U=D,ee=U.message??"",ue=U.code??"",Y=ue.replace(/^firestore\//,"").split("/").at(-1)??"",Ge=/index/i.test(ee)&&/require|create it here/i.test(ee),et=Y==="permission-denied"||/missing or insufficient permissions/i.test(ee);if(P(L,jl(ee)||(Ge?bn():""),!0),P($,et?Rs():"",!0),P(z,""),P(re,""),f(L)){P(R,"Esta consulta precisa de um índice do Firestore. Crie o índice pelo link abaixo.");return}const Ne={"auth/invalid-credential":"E-mail ou senha incorretos.","auth/network-request-failed":"Sem conexão com o servidor. Movimentações exigem conexão ativa.","permission-denied":"O Firestore bloqueou a operação. Mesmo com o perfil ADM ativo, as regras publicadas precisam permitir esta ação. Publique o arquivo firestore.rules no projeto Firebase usado pelo aplicativo.","failed-precondition":/index/i.test(ee)?"Esta consulta precisa de um índice do Firestore. Abra a página de índices pelo link abaixo.":ee},Pt=Ne[ue]??Ne[Y]??(Y?Ne[`auth/${Y}`]:void 0);P(R,Pt??(ee||"Ocorreu um erro. Tente novamente."),!0)}function bn(){return""}function jl(D){const U=D.match(/https:\/\/console\.firebase\.google\.com\/[^\s"'<>]+/);if(!U)return"";const ee=U[0].replace(/[),.;\]]+$/,"");try{const ue=new URL(ee);return ue.hostname!=="console.firebase.google.com"||!ue.pathname.includes("/firestore/indexes")?"":ue.toString()}catch{return""}}function Rs(){return""}function Cs(D){return""}function Sn(){P(R,""),P(L,""),P($,""),P(z,""),P(re,""),P(le,"")}function _a(D){return D.rackNumber&&D.shelfNumber?`E-${D.rackNumber.padStart(2,"0")} / P-${D.shelfNumber.padStart(2,"0")}`:"LOCALIZAÇÃO NÃO CADASTRADA"}function Mn(D){var U;return(U=D.imageUrls)!=null&&U.length?D.imageUrls:D.imageUrl?[D.imageUrl]:[]}function Fu(D){return{piece:"Peça",component:"Componente",tool:"Ferramenta",machine:"Máquina"}[D]}function pr(D){return D.quantity<=0?"empty":D.quantity<=D.minimumStock?"low":"normal"}function ho(D){return D?new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short"}).format(new Date(D*1e3)):"Agora"}function Hl(D){var ue;const U=(ue=D.createdAt)!=null&&ue.seconds?new Date(D.createdAt.seconds*1e3):new Date,ee=`${U.getFullYear()}-${String(U.getMonth()+1).padStart(2,"0")}-${String(U.getDate()).padStart(2,"0")}`;return(!f(lo)||ee>=f(lo))&&(!f(Bi)||ee<=f(Bi))}let fo=Pn(()=>f(Ct).filter(D=>Zt(`${D.employeeNameSnapshot} ${D.matriculaSnapshot} ${D.itemNameSnapshot} ${D.itemCode} ${D.movementType}`).includes(Zt(f(ws)))&&(f(Es)==="all"||D.movementType===f(Es))&&Hl(D))),po=Pn(()=>f(An).stockOutCount),Hr=Pn(()=>f(An).lowStockCount);var va=AP();bE("1n46o8q",D=>{var U=gC();ou(()=>{fg.title="Controle de Estoque"}),H(D,U)});var ya=ir(va);{var wa=D=>{var U=IC(),ee=A(U),ue=A(ee),Y=A(ue);wo(Y,{size:25,strokeWidth:1.8}),H(D,U)},Ea=D=>{var U=CC(),ee=A(U),ue=A(ee);{var Y=we=>{xf(we,{size:19})},Ge=we=>{Zu(we,{size:19})};me(ue,we=>{f(h)?we(Y):we(Ge,-1)})}var et=y(ee,2),Ne=A(et),Pt=A(Ne);wo(Pt,{size:25,strokeWidth:1.8});var yt=y(Ne,4),rt=Q(yt,!0),mt=y(yt,2),xe=Q(mt,!0),Ee=y(mt,2);{var Ke=we=>{var Qe=AC(),ce=y(A(Qe),2),Be=A(ce);vT(Be,{size:19});var tt=y(Be),ct=y(ce,4),Ye=A(ct);Zu(Ye,{size:18});var Je=y(Ye),ge=y(ct,2),Ue=A(ge),it=y(ge,2);ve(()=>{ge.disabled=f(E),j(Ue,`${f(E)?"VALIDANDO...":"ENTRAR"} `)}),_o("submit",Qe,Fl),ut(tt,()=>f(_),wt=>P(_,wt)),ut(Je,()=>f(b),wt=>P(b,wt)),se("click",it,Ul),H(we,Qe)},gt=we=>{var Qe=bC(),ce=y(A(Qe),2),Be=A(ce);ec(Be,{size:19,"aria-hidden":"true"});var tt=y(Be),ct=y(ce,4),Ye=A(ct);Zu(Ye,{size:18});var Je=y(Ye),ge=y(ct,2),Ue=A(ge);ve(it=>{ge.disabled=it,j(Ue,`${f(E)?"VALIDANDO...":"ACESSAR"} `)},[()=>f(E)||!f(p).trim()]),_o("submit",Qe,Is),ut(tt,()=>f(p),it=>P(p,it)),ut(Je,()=>f(g),it=>P(g,it)),H(we,Qe)};me(Ee,we=>{f(h)?we(Ke):we(gt,-1)})}var At=y(Ee,2);{var xt=we=>{var Qe=lc(),ce=ir(Qe),Be=Q(ce,!0),tt=y(ce);t(tt),ve(()=>j(Be,f(R))),H(we,Qe)};me(At,we=>{f(R)&&we(xt)})}var ye=y(At,2);{var bt=we=>{var Qe=SC(),ce=Q(Qe,!0);ve(()=>j(ce,f(le))),H(we,Qe)};me(ye,we=>{f(le)&&we(bt)})}var kt=y(ye,2);{var Lt=we=>{var Qe=RC();H(we,Qe)};me(kt,we=>{$y||we(Lt)})}ve(()=>{j(rt,f(h)?`ACESSO
ADMINISTRATIVO`:`CONTROLE
DE ESTOQUE`),j(xe,f(h)?"Entre com sua conta administrativa.":"Identifique-se para consultar os materiais.")}),se("click",ee,()=>{P(h,!f(h)),Sn()}),H(D,U)},Wl=D=>{var U=zC(),ee=A(U),ue=A(ee),Y=A(ue);wo(Y,{size:22});var Ge=y(ue,2),et=A(Ge);let Ne;var Pt=A(et);vo(Pt,{size:20});var yt=y(et,2);let rt;var mt=A(yt);IT(mt,{size:20});var xe=y(yt,2);let Ee;var Ke=A(xe);wT(Ke,{size:20});var gt=y(xe,2);let At;var xt=A(gt);Lf(xt,{size:20});var ye=y(Ge,2),bt=A(ye);eh(bt,{size:19});var kt=y(ee,2),Lt=A(kt),we=A(Lt),Qe=y(A(we)),ce=Q(Qe,!0),Be=y(we,2),tt=A(Be);fT(tt,{size:17});var ct=y(tt,2),Ye=A(ct);eh(Ye,{size:17});var Je=y(Lt,2);{var ge=dt=>{var _t=Pm(),st=ir(_t),ot=A(st);Xu(ot,{size:18});var Ie=y(ot),ze=Q(Ie,!0),De=y(Ie),Ce=A(De);Os(Ce,{size:17});var at=y(st);t(at),ve(()=>j(ze,f(R))),se("click",De,Sn),H(dt,_t)};me(Je,dt=>{f(R)&&dt(ge)})}var Ue=y(Je,2);{var it=dt=>{var _t=km(),st=A(_t);Ca(st,{size:18});var ot=y(st,1,!0),Ie=y(ot),ze=A(Ie);Os(ze,{size:17}),ve(()=>j(ot,f(le))),se("click",Ie,()=>P(le,"")),H(dt,_t)};me(Ue,dt=>{f(le)&&dt(it)})}var wt=y(Ue,2);{var Wn=dt=>{var _t=OC(),st=A(_t),ot=A(st),Ie=y(A(ot)),ze=Q(Ie,!0),De=y(Ie,2);vo(De,{size:20});var Ce=y(ot,2),at=y(A(Ce)),de=Q(at,!0),qt=y(at,2);wo(qt,{size:20});var Bt=y(Ce,2),yn=y(A(Bt)),dn=Q(yn,!0),wn=y(yn,2);Xu(wn,{size:20});var Xe=y(Bt,2),Te=y(A(Xe)),Et=Q(Te,!0),en=y(Te,2);Jl(en,{size:20});var Cn=y(Xe,2),Nt=y(A(Cn)),Pe=Q(Nt,!0),St=y(Nt,2);Lf(St,{size:20});var J=y(Cn,2),Le=y(A(J)),vt=Q(Le,!0),tn=y(Le,2);Zl(tn,{size:20});var zt=y(J,2),jt=y(A(zt)),fn=Q(jt,!0),pn=y(jt,2);Jl(pn,{size:20});var Dt=y(st,2),nn=A(Dt),Ot=y(A(nn)),Fe=y(A(Ot));Xl(Fe,{size:16});var lt=y(nn,2);{var Ht=ft=>{var o=kC(),u=A(o),d=y(A(u));Dr(d,21,()=>f(N).filter(m=>m.active&&m.quantity<=m.minimumStock).slice(0,10),m=>m.id,(m,k)=>{var M=PC(),B=A(M),je=A(B),Ft=Q(je,!0),ke=y(B),te=Q(ke,!0),X=y(ke),He=Q(X,!0),nt=y(X),mn=A(nt);let En;var Ns=Q(mn);ve(Ia=>{j(Ft,f(k).name),j(te,f(k).code),j(He,Ia),En=gn(mn,1,"",null,En,{"danger-text":f(k).quantity===0}),j(Ns,`${f(k).quantity??""} ${f(k).unit??""}`)},[()=>_a(f(k))]),se("click",je,()=>As(f(k))),H(m,M)}),H(ft,o)},rn=Pn(()=>f(N).filter(ft=>ft.active&&ft.quantity<=ft.minimumStock).length),Cr=ft=>{var o=NC();H(ft,o)};me(lt,ft=>{f(rn)?ft(Ht):ft(Cr,-1)})}var ji=y(Dt,2),wi=A(ji),Pr=y(A(wi)),kr=y(A(Pr));Xl(kr,{size:16});var Wt=y(wi,2);{var Ei=ft=>{{let o=Pn(()=>f(Ct).slice(0,5));r(ft,()=>f(o))}},Nr=ft=>{var o=DC(),u=y(A(o));Xl(u,{size:16}),se("click",o,Ts),H(ft,o)};me(Wt,ft=>{f(Ct).length?ft(Ei):ft(Nr,-1)})}ve(()=>{j(ze,f(An).itemCount),j(de,f(An).activeItemCount),j(dn,f(po)),j(Et,f(Hr)),j(Pe,f(An).movementCount),j(vt,f(An).todayEntries),j(fn,f(An).todayWithdrawals)}),se("click",Ot,()=>P(c,"items")),se("click",Pr,()=>P(c,"movements")),H(dt,_t)},Sr=dt=>{var _t=LC(),st=A(_t),ot=y(A(st)),Ie=A(ot);yo(Ie,{size:18});var ze=y(st,2),De=A(ze),Ce=A(De);ec(Ce,{size:19});var at=y(Ce),de=y(De),qt=A(de);Pa(qt,{size:17});var Bt=y(qt),yn=y(ze,2),dn=A(yn),wn=y(A(dn));Dr(wn,21,()=>f(N).filter(Xe=>(!f(W).trim()||$t([Xe],f(W)).length)&&(!f(I)||`${Xe.rackNumber} ${Xe.shelfNumber}`.toLowerCase().includes(f(I).toLowerCase()))),Xe=>Xe.id,(Xe,Te)=>{var Et=MC(),en=A(Et),Cn=A(en),Nt=A(Cn);{var Pe=d=>{var m=Nm();ve(k=>Fn(m,"src",k),[()=>Mn(f(Te))[0]]),H(d,m)},St=Pn(()=>Mn(f(Te)).length),J=d=>{var m=VC(),k=A(m);vo(k,{size:18}),H(d,m)};me(Nt,d=>{f(St)?d(Pe):d(J,-1)})}var Le=y(Nt),vt=A(Le),tn=Q(vt,!0),zt=y(vt),jt=Q(zt,!0),fn=y(en),pn=Q(fn,!0),Dt=y(fn),nn=Q(Dt,!0),Ot=y(Dt),Fe=Q(Ot),lt=y(Ot),Ht=A(lt);let rn;var Cr=Q(Ht,!0),ji=y(lt),wi=A(ji),Pr=A(wi),kr=A(Pr);Zl(kr,{size:17});var Wt=y(Pr),Ei=A(Wt);Jl(Ei,{size:17});var Nr=y(Wt),ft=A(Nr);Pa(ft,{size:18});var o=y(Nr),u=A(o);ka(u,{size:17}),ve((d,m,k,M)=>{j(tn,f(Te).name),j(jt,f(Te).category||"Sem categoria"),j(pn,f(Te).code),j(nn,d),j(Fe,`${f(Te).quantity??""} ${f(Te).unit??""}`),rn=gn(Ht,1,"status-pill",null,rn,{"status-empty":m,"status-low":k}),j(Cr,M),o.disabled=f(E)},[()=>_a(f(Te)),()=>pr(f(Te))==="empty",()=>pr(f(Te))==="low",()=>f(Te).active?pr(f(Te))==="empty"?"SEM ESTOQUE":pr(f(Te))==="low"?"ESTOQUE BAIXO":"NORMAL":"INATIVO"]),se("click",Pr,()=>ga(f(Te),"entry")),se("click",Wt,()=>ga(f(Te),"withdrawal")),se("click",Nr,()=>As(f(Te))),se("click",o,()=>co(f(Te))),H(Xe,Et)},Xe=>{var Te=xC();H(Xe,Te)}),se("click",ot,$l),ut(at,()=>f(W),Xe=>P(W,Xe)),ut(Bt,()=>f(I),Xe=>P(I,Xe)),H(dt,_t)},Rr=dt=>{var _t=$C(),st=A(_t),ot=y(A(st)),Ie=A(ot);yo(Ie,{size:18});var ze=y(st,2),De=A(ze),Ce=y(A(De));Dr(Ce,21,()=>f(T),at=>at.id,(at,de)=>{var qt=FC(),Bt=A(qt),yn=A(Bt),dn=Q(yn,!0),wn=y(Bt),Xe=Q(wn,!0),Te=y(wn),Et=Q(Te,!0),en=y(Te),Cn=Q(en,!0),Nt=y(en),Pe=A(Nt);let St;var J=Q(Pe,!0),Le=y(Nt),vt=A(Le),tn=A(vt);Pa(tn,{size:18}),ve(()=>{j(dn,f(de).name),j(Xe,f(de).matricula),j(Et,f(de).canAdd?"Permitido":"Não permitido"),j(Cn,f(de).canWithdraw?"Permitido":"Não permitido"),St=gn(Pe,1,"status-pill",null,St,{"status-empty":!f(de).active}),j(J,f(de).active?"ATIVO":"DESATIVADO")}),se("click",vt,()=>zl(f(de))),H(at,qt)},at=>{var de=UC();H(at,de)}),se("click",ot,vi),H(dt,_t)},Rn=dt=>{var _t=BC(),st=y(A(_t),2),ot=A(st),Ie=A(ot);ec(Ie,{size:19});var ze=y(Ie),De=y(ot),Ce=A(De);Ce.value=Ce.__value="all";var at=y(Ce);at.value=at.__value="entry";var de=y(at);de.value=de.__value="withdrawal",Ph(De);var qt=y(De),Bt=y(A(qt)),yn=y(qt),dn=y(A(yn)),wn=y(yn),Xe=y(A(wn));Ju(Xe,{size:16});var Te=y(st,2);{var Et=Pe=>{r(Pe,()=>f(fo))},en=Pe=>{var St=qC();H(Pe,St)};me(Te,Pe=>{f(fo).length?Pe(Et):Pe(en,-1)})}var Cn=y(Te,2);{var Nt=Pe=>{var St=Dm(),J=A(St),Le=y(J);Ju(Le,{size:18}),ve(()=>{St.disabled=f(Yn),j(J,`${f(Yn)?"CARREGANDO...":"CARREGAR MAIS MOVIMENTAÇÕES"} `)}),se("click",St,xu),H(Pe,St)};me(Cn,Pe=>{f(di)&&Pe(Nt)})}ut(ze,()=>f(ws),Pe=>P(ws,Pe)),Df(De,()=>f(Es),Pe=>P(Es,Pe)),ut(Bt,()=>f(lo),Pe=>P(lo,Pe)),ut(dn,()=>f(Bi),Pe=>P(Bi,Pe)),se("click",wn,Ts),H(dt,_t)};me(wt,dt=>{f(c)==="overview"?dt(Wn):f(c)==="items"?dt(Sr,1):f(c)==="employees"?dt(Rr,2):dt(Rn,-1)})}ve(()=>{Ne=gn(et,1,"",null,Ne,{active:f(c)==="overview"}),rt=gn(yt,1,"",null,rt,{active:f(c)==="items"}),Ee=gn(xe,1,"",null,Ee,{active:f(c)==="employees"}),At=gn(gt,1,"",null,At,{active:f(c)==="movements"}),j(ce,f(c)==="overview"?"Visão geral":f(c)==="items"?"Itens do estoque":f(c)==="employees"?"Funcionários":"Movimentações")}),se("click",et,()=>P(c,"overview")),se("click",yt,()=>P(c,"items")),se("click",xe,()=>P(c,"employees")),se("click",gt,()=>P(c,"movements")),se("click",ye,zi),se("click",ct,zi),H(D,U)},Gl=D=>{var U=uP(),ee=A(U),ue=A(ee),Y=A(ue),Ge=A(Y);wo(Ge,{size:21});var et=y(Y),Ne=y(A(et)),Pt=Q(Ne,!0),yt=y(ue,2),rt=A(yt),mt=A(rt);yo(mt,{size:18});var xe=y(rt,2),Ee=A(xe),Ke=Q(Ee),gt=y(Ee),At=A(gt);eh(At,{size:18});var xt=y(ee,2);{var ye=ce=>{var Be=Pm(),tt=ir(Be),ct=A(tt);Xu(ct,{size:18});var Ye=y(ct),Je=Q(Ye,!0),ge=y(Ye),Ue=A(ge);Os(Ue,{size:17});var it=y(tt);t(it),ve(()=>j(Je,f(R))),se("click",ge,Sn),H(ce,Be)};me(xt,ce=>{f(R)&&ce(ye)})}var bt=y(xt,2);{var kt=ce=>{var Be=km(),tt=A(Be);Ca(tt,{size:18});var ct=y(tt,1,!0),Ye=y(ct),Je=A(Ye);Os(Je,{size:17}),ve(()=>j(ct,f(le))),se("click",Ye,()=>P(le,"")),H(ce,Be)};me(bt,ce=>{f(le)&&ce(kt)})}var Lt=y(bt,2);{var we=ce=>{var Be=nP(),tt=A(Be),ct=A(tt);xf(ct,{size:18});var Ye=y(tt,2),Je=A(Ye),ge=A(Je),Ue=A(ge);{var it=te=>{var X=jC();ve(He=>{Fn(X,"src",He),Fn(X,"alt",f(Z).name)},[()=>Mn(f(Z))[f(mi)]??Mn(f(Z))[0]]),H(te,X)},wt=Pn(()=>Mn(f(Z)).length),Wn=te=>{var X=HC(),He=A(X);vo(He,{size:44}),H(te,X)};me(Ue,te=>{f(wt)?te(it):te(Wn,-1)})}var Sr=y(ge);{var Rr=te=>{var X=GC();Dr(X,21,()=>Mn(f(Z)),fc,(He,nt,mn)=>{var En=WC();Fn(En,"aria-label",`Exibir imagem ${mn+1}`);let Ns;var Ia=Q(En);ve(()=>{Ns=gn(En,1,"",null,Ns,{active:f(mi)===mn}),Fn(Ia,"src",f(nt))}),se("click",En,()=>P(mi,mn,!0)),H(He,En)}),H(te,X)},Rn=Pn(()=>Mn(f(Z)).length>1);me(Sr,te=>{f(Rn)&&te(Rr)})}var dt=y(Je,2),_t=A(dt),st=A(_t),ot=A(st),Ie=Q(ot),ze=y(ot),De=Q(ze,!0),Ce=y(st),at=A(Ce);let de;var qt=Q(at,!0),Bt=y(at),yn=A(Bt);Pa(yn,{size:18});var dn=y(Bt),wn=A(dn);ka(wn,{size:17});var Xe=y(_t,2),Te=A(Xe),Et=y(A(Te)),en=A(Et),Cn=y(en),Nt=Q(Cn,!0),Pe=y(Te),St=y(A(Pe)),J=Q(St,!0),Le=y(Pe),vt=y(A(Le)),tn=Q(vt,!0),zt=y(Le),jt=y(A(zt)),fn=Q(jt,!0),pn=y(zt,2);{var Dt=te=>{var X=KC(),He=y(A(X)),nt=Q(He,!0);ve(()=>j(nt,f(Z).description)),H(te,X)};me(pn,te=>{f(Z).description&&te(Dt)})}var nn=y(pn,2);{var Ot=te=>{var X=QC(),He=y(A(X)),nt=Q(He,!0);ve(()=>j(nt,f(Z).locationNote)),H(te,X)};me(nn,te=>{f(Z).locationNote&&te(Ot)})}var Fe=y(Xe,2);{var lt=te=>{var X=JC(),He=y(A(X));Dr(He,21,()=>f(Z).customFields,nt=>nt.id,(nt,mn)=>{var En=YC(),Ns=A(En),Ia=Q(Ns,!0),qy=y(Ns),By=Q(qy,!0);ve(()=>{j(Ia,f(mn).label),j(By,f(mn).value)}),H(nt,En)}),H(te,X)};me(Fe,te=>{f(Z).customFields.length&&te(lt)})}var Ht=y(Fe,2),rn=y(A(Ht),2),Cr=A(rn);{var ji=te=>{var X=XC();let He;var nt=A(X);Ff(nt,{size:17}),ve(()=>He=gn(X,1,"",null,He,{chosen:f(Jt)==="withdrawal"})),se("click",X,()=>P(Jt,"withdrawal")),H(te,X)};me(Cr,te=>{var X;(f(a)!=="employee"||(X=f(l))!=null&&X.canWithdraw)&&te(ji)})}var wi=y(Cr,2);{var Pr=te=>{var X=ZC();let He;var nt=A(X);yo(nt,{size:17}),ve(()=>He=gn(X,1,"",null,He,{chosen:f(Jt)==="entry"})),se("click",X,()=>P(Jt,"entry")),H(te,X)};me(wi,te=>{var X;(f(a)!=="employee"||(X=f(l))!=null&&X.canAdd)&&te(Pr)})}var kr=y(rn,2);{var Wt=te=>{var X=eP();H(te,X)};me(kr,te=>{var X,He;f(a)==="employee"&&!((X=f(l))!=null&&X.canAdd)&&!((He=f(l))!=null&&He.canWithdraw)&&te(Wt)})}var Ei=y(kr,2),Nr=A(Ei),ft=y(A(Nr)),o=y(Nr),u=y(A(o),2),d=y(Ei,2),m=y(A(d)),k=Q(m),M=y(m);{var B=te=>{var X=tP(),He=y(ir(X),2),nt=Q(He);ve(mn=>j(nt,`${mn??""} ${f(Z).unit??""}`),[()=>Math.max(0,f(Z).quantity+(f(Jt)==="entry"?Number(f(Jn)):-Number(f(Jn))))]),H(te,X)};me(M,te=>{f(Jn)>0&&te(B)})}var je=y(d,2),Ft=A(je),ke=y(Ft);Xl(ke,{size:18}),ve((te,X,He,nt)=>{var mn,En;j(Ie,`${f(Z).code??""} · ${(f(Z).category||"MATERIAL")??""}`),j(De,f(Z).name),de=gn(at,1,"status-pill",null,de,{"status-empty":te,"status-low":X}),j(qt,He),dn.disabled=f(E),j(en,f(Z).quantity),j(Nt,f(Z).unit),j(J,f(Z).rackNumber||"Não cadastrada"),j(tn,f(Z).shelfNumber||"Não cadastrada"),j(fn,nt),j(k,`${f(Z).quantity??""} ${f(Z).unit??""}`),je.disabled=f(E)||f(Jn)<1||f(a)==="employee"&&!((mn=f(l))!=null&&mn.canAdd)&&!((En=f(l))!=null&&En.canWithdraw)||f(Jt)==="withdrawal"&&f(Jn)>f(Z).quantity,j(Ft,`${f(E)?"REGISTRANDO...":f(Jt)==="entry"?"CONFIRMAR ENTRADA":"CONFIRMAR RETIRADA"} `)},[()=>pr(f(Z))==="empty",()=>pr(f(Z))==="low",()=>pr(f(Z))==="empty"?"SEM ESTOQUE":pr(f(Z))==="low"?"ESTOQUE BAIXO":"NORMAL",()=>Fu(f(Z).itemType)]),se("click",tt,()=>{P(Z,null),Sn()}),se("click",Bt,()=>As(f(Z))),se("click",dn,()=>co(f(Z))),_o("submit",Ht,Lu),ut(ft,()=>f(Jn),te=>P(Jn,te)),ut(u,()=>f(ys),te=>P(ys,te)),H(ce,Be)},Qe=ce=>{var Be=cP(),tt=A(Be),ct=y(A(tt)),Ye=Q(ct),Je=y(tt,2),ge=A(Je);ec(ge,{size:21});var Ue=y(ge),it=y(Je,2),wt=A(it),Wn=A(wt);Pa(Wn,{size:17});var Sr=y(Wn),Rr=y(it,2);{var Rn=Ie=>{var ze=aP();Dr(ze,21,()=>f(v).filter(De=>!f(I)||`${De.rackNumber} ${De.shelfNumber}`.toLowerCase().includes(f(I).toLowerCase())),De=>De.id,(De,Ce)=>{var at=oP();let de;var qt=A(at),Bt=A(qt),yn=A(Bt);{var dn=Fe=>{var lt=Nm();ve(Ht=>Fn(lt,"src",Ht),[()=>Mn(f(Ce))[0]]),H(Fe,lt)},wn=Pn(()=>Mn(f(Ce)).length),Xe=Fe=>{var lt=rP(),Ht=A(lt);vo(Ht,{size:25}),H(Fe,lt)};me(yn,Fe=>{f(wn)?Fe(dn):Fe(Xe,-1)})}var Te=y(Bt,2),Et=A(Te),en=A(Et),Cn=Q(en,!0),Nt=y(en);let Pe;var St=y(Et),J=Q(St,!0),Le=y(St),vt=Q(Le,!0),tn=y(Le),zt=A(tn);let jt;var fn=A(zt);{var pn=Fe=>{var lt=cE("SEM ESTOQUE");H(Fe,lt)},Dt=Fe=>{var lt=iP(),Ht=ir(lt),rn=y(Ht),Cr=Q(rn,!0);ve(()=>{j(Ht,`${f(Ce).quantity??""} `),j(Cr,f(Ce).unit)}),H(Fe,lt)};me(fn,Fe=>{f(Ce).quantity===0?Fe(pn):Fe(Dt,-1)})}var nn=y(qt,2);{var Ot=Fe=>{var lt=sP(),Ht=A(lt);Zl(Ht,{size:19}),ve(()=>Fn(lt,"aria-label",`Adicionar ${f(Ce).name} ao estoque`)),se("click",lt,()=>{P(Z,f(Ce),!0),P(mi,0),P(Jt,"entry"),Sn()}),H(Fe,lt)};me(nn,Fe=>{var lt;(lt=f(l))!=null&&lt.canAdd&&Fe(Ot)})}ve((Fe,lt,Ht)=>{var rn;de=gn(at,1,"inventory-card-row",null,de,{"has-add-action":(rn=f(l))==null?void 0:rn.canAdd}),j(Cn,f(Ce).code),Pe=gn(Nt,1,"status-mark",null,Pe,{"mark-empty":Fe,"mark-low":lt}),j(J,f(Ce).name),j(vt,Ht),jt=gn(zt,1,"",null,jt,{"danger-text":f(Ce).quantity===0})},[()=>pr(f(Ce))==="empty",()=>pr(f(Ce))==="low",()=>_a(f(Ce))]),se("click",qt,()=>{P(Z,f(Ce),!0),P(mi,0),Sn()}),H(De,at)}),H(Ie,ze)},dt=Ie=>{var ze=lP(),De=A(ze);vo(De,{size:27}),H(Ie,ze)};me(Rr,Ie=>{f(v).length?Ie(Rn):Ie(dt,-1)})}var _t=y(Rr,2);{var st=Ie=>{var ze=Dm(),De=A(ze),Ce=y(De);Ju(Ce,{size:18}),ve(()=>{ze.disabled=f(C),j(De,`${f(C)?"CARREGANDO...":"CARREGAR MAIS ITENS"} `)}),se("click",ze,Ll),H(Ie,ze)},ot=Pn(()=>f(S)&&!f(W).trim());me(_t,Ie=>{f(ot)&&Ie(st)})}ve(()=>j(Ye,`${f(v).length??""} ${f(v).length===1?"resultado":"resultados"}`)),ut(Ue,()=>f(W),Ie=>P(W,Ie)),ut(Sr,()=>f(I),Ie=>P(I,Ie)),H(ce,Be)};me(Lt,ce=>{f(Z)?ce(we):ce(Qe,-1)})}ve(()=>{var ce,Be;j(Pt,f(Z)?"Detalhes do item":"Consulta de materiais"),j(Ke,`${((ce=f(l))==null?void 0:ce.name)??"Funcionário"??""} · ${((Be=f(l))==null?void 0:Be.matricula)??""}`)}),se("click",rt,$l),se("click",gt,zi),H(D,U)},Uu=D=>{var U=fP(),ee=A(U),ue=A(ee),Y=A(ue);wo(Y,{size:25,strokeWidth:1.8});var Ge=y(ue,4),et=Q(Ge,!0),Ne=y(Ge,2);{var Pt=rt=>{var mt=hP();H(rt,mt)},yt=rt=>{var mt=dP(),xe=ir(mt),Ee=Q(xe,!0),Ke=y(xe,2);t(Ke);var gt=y(Ke,2);ve(()=>j(Ee,f(R)||"Não foi possível validar seu perfil. Tente novamente.")),se("click",gt,zi),H(rt,mt)};me(Ne,rt=>{f(O)?rt(Pt):rt(yt,-1)})}ve(()=>{Fn(ee,"role",f(O)?"status":void 0),j(et,f(O)?`VALIDANDO
ACESSO`:`NÃO FOI POSSÍVEL
ABRIR O PAINEL`)}),H(D,U)};me(ya,D=>{f(O)&&!f(s)?D(wa):f(s)?f(a)==="admin"?D(Wl,2):f(a)==="employee"?D(Gl,3):D(Uu,-1):D(Ea,1)})}var Ps=y(ya,2);{var Kl=D=>{var U=wP(),ee=A(U),ue=A(ee),Y=A(ue),Ge=y(A(Y)),et=Q(Ge,!0),Ne=y(Y),Pt=A(Ne);Os(Pt,{size:20});var yt=y(ue,2),rt=A(yt),mt=A(rt),xe=y(A(mt)),Ee=y(mt),Ke=y(A(Ee)),gt=y(Ee),At=y(A(gt)),xt=y(gt),ye=y(A(xt)),bt=A(ye);bt.value=bt.__value="piece";var kt=y(bt);kt.value=kt.__value="component";var Lt=y(kt);Lt.value=Lt.__value="tool";var we=y(Lt);we.value=we.__value="machine",Ph(ye);var Qe=y(xt),ce=y(A(Qe)),Be=y(Qe),tt=A(Be),ct=y(tt),Ye=y(Be),Je=y(A(Ye)),ge=y(Ye),Ue=y(A(ge)),it=y(ge),wt=y(A(it)),Wn=y(it),Sr=y(A(Wn)),Rr=y(Wn),Rn=A(Rr),dt=Q(Rn),_t=y(Rn),st=A(_t);gT(st,{size:19});var ot=y(st,1,!0),Ie=y(ot),ze=y(_t);{var De=J=>{var Le=gP(),vt=A(Le);Dr(vt,17,()=>f(pe).imageUrls,fc,(zt,jt,fn)=>{var pn=pP(),Dt=A(pn);Fn(Dt,"alt",`Imagem ${fn+1} do item`);var nn=y(Dt),Ot=A(nn);ka(Ot,{size:16}),ve(()=>{Fn(Dt,"src",f(jt)),nn.disabled=f(E)}),se("click",nn,()=>bs(fn)),H(zt,pn)});var tn=y(vt);Dr(tn,17,()=>f(Vn),fc,(zt,jt,fn)=>{var pn=mP(),Dt=A(pn),nn=Q(Dt,!0),Ot=y(Dt),Fe=A(Ot);ka(Fe,{size:16}),ve(()=>{j(nn,f(jt).name),Ot.disabled=f(E)}),se("click",Ot,()=>ma(fn)),H(zt,pn)}),H(J,Le)};me(ze,J=>{(f(pe).imageUrls.length||f(Vn).length)&&J(De)})}var Ce=y(Rr);{var at=J=>{var Le=_P(),vt=A(Le);Yl(vt,()=>f(pe).active,tn=>f(pe).active=tn),H(J,Le)};me(Ce,J=>{(f(a)==="admin"||f(br))&&J(at)})}var de=y(rt,2),qt=A(de),Bt=y(A(qt)),yn=A(Bt);yo(yn,{size:16});var dn=y(qt,2);Dr(dn,19,()=>f(pe).customFields,J=>J.id,(J,Le,vt)=>{var tn=vP(),zt=A(tn),jt=y(A(zt)),fn=y(zt),pn=y(A(fn)),Dt=y(fn),nn=A(Dt);ka(nn,{size:17}),ut(jt,()=>f(Le).label,Ot=>f(Le).label=Ot),ut(pn,()=>f(Le).value,Ot=>f(Le).value=Ot),se("click",Dt,()=>f(pe).customFields=f(pe).customFields.filter((Ot,Fe)=>Fe!==f(vt))),H(J,tn)});var wn=y(dn,2);{var Xe=J=>{var Le=yP();H(J,Le)};me(wn,J=>{f(pe).customFields.length||J(Xe)})}var Te=y(de,2);{var Et=J=>{var Le=lc(),vt=ir(Le),tn=Q(vt,!0),zt=y(vt);t(zt),ve(()=>j(tn,f(R))),H(J,Le)};me(Te,J=>{f(R)&&J(Et)})}var en=y(Te,2),Cn=A(en),Nt=y(Cn),Pe=A(Nt),St=y(Pe);Ca(St,{size:17}),ve(()=>{j(et,f(br)?"Editar item":f(a)==="employee"?"Cadastrar peça":"Novo item"),j(tt,f(br)?"Quantidade atual (movimentações)":"Quantidade inicial"),ct.disabled=f(br),j(dt,`Imagens do item (${f(pe).imageUrls.length+f(Vn).length}/6)`),j(ot,f(Vn).length?`${f(Vn).length} imagem(ns) selecionada(s)`:"Adicionar imagens"),Ie.disabled=f(pe).imageUrls.length+f(Vn).length>=6,Nt.disabled=f(E),j(Pe,`${f(E)?"SALVANDO...":f(a)==="employee"?"CADASTRAR PEÇA":"SALVAR ITEM"} `)}),se("click",U,J=>{J.target===J.currentTarget&&P(rr,!1)}),se("click",Ne,()=>P(rr,!1)),_o("submit",yt,Bl),ut(xe,()=>f(pe).name,J=>f(pe).name=J),ut(Ke,()=>f(pe).code,J=>f(pe).code=J),ut(At,()=>f(pe).category,J=>f(pe).category=J),Df(ye,()=>f(pe).itemType,J=>f(pe).itemType=J),ut(ce,()=>f(pe).unit,J=>f(pe).unit=J),ut(ct,()=>f(pe).quantity,J=>f(pe).quantity=J),ut(Je,()=>f(pe).rackNumber,J=>f(pe).rackNumber=J),ut(Ue,()=>f(pe).shelfNumber,J=>f(pe).shelfNumber=J),ut(wt,()=>f(pe).locationNote,J=>f(pe).locationNote=J),ut(Sr,()=>f(pe).description,J=>f(pe).description=J),se("change",Ie,J=>{const Le=Array.from(J.currentTarget.files??[]);P(Vn,[...f(Vn),...Le].slice(0,6-f(pe).imageUrls.length),!0),J.currentTarget.value=""}),se("click",Bt,ql),se("click",Cn,()=>P(rr,!1)),H(D,U)};me(Ps,D=>{f(rr)&&D(Kl)})}var mo=y(Ps,2);{var ks=D=>{var U=TP(),ee=A(U),ue=A(ee),Y=A(ue),Ge=y(A(Y)),et=Q(Ge,!0),Ne=y(Y),Pt=A(Ne);Os(Pt,{size:20});var yt=y(ue,2),rt=A(yt),mt=A(rt),xe=y(A(mt)),Ee=y(mt),Ke=y(A(Ee)),gt=y(Ee,2);{var At=ge=>{var Ue=EP(),it=y(A(Ue));ut(it,()=>f(un).password,wt=>f(un).password=wt),H(ge,Ue)};me(gt,ge=>{f(ao)&&ge(At)})}var xt=y(gt,2),ye=A(xt),bt=y(xt),kt=A(bt),Lt=y(bt),we=A(Lt),Qe=y(rt,2);{var ce=ge=>{var Ue=lc(),it=ir(Ue),wt=Q(it,!0),Wn=y(it);t(Wn),ve(()=>j(wt,f(R))),H(ge,Ue)};me(Qe,ge=>{f(R)&&ge(ce)})}var Be=y(Qe,2),tt=A(Be),ct=y(tt),Ye=A(ct),Je=y(Ye);Ca(Je,{size:17}),ve(()=>{j(et,f(qi)?"Editar funcionário":"Novo funcionário"),Ke.disabled=!f(ao),ct.disabled=f(E),j(Ye,`${f(E)?"SALVANDO...":"SALVAR FUNCIONÁRIO"} `)}),se("click",U,ge=>{ge.target===ge.currentTarget&&P(fi,!1)}),se("click",Ne,()=>P(fi,!1)),_o("submit",yt,uo),ut(xe,()=>f(un).name,ge=>f(un).name=ge),ut(Ke,()=>f(un).matricula,ge=>f(un).matricula=ge),Yl(ye,()=>f(un).active,ge=>f(un).active=ge),Yl(kt,()=>f(un).canAdd,ge=>f(un).canAdd=ge),Yl(we,()=>f(un).canWithdraw,ge=>f(un).canWithdraw=ge),se("click",tt,()=>P(fi,!1)),H(D,U)};me(mo,D=>{f(fi)&&D(ks)})}var yi=y(mo,2);{var Ta=D=>{var U=IP(),ee=A(U),ue=A(ee),Y=y(A(ue)),Ge=A(Y);Os(Ge,{size:20});var et=y(ue,2),Ne=A(et),Pt=A(Ne),yt=Q(Pt,!0),rt=y(Pt),mt=Q(rt),xe=y(Ne,2),Ee=A(xe);let Ke;var gt=A(Ee);Ff(gt,{size:17});var At=y(Ee);let xt;var ye=A(At);yo(ye,{size:17});var bt=y(xe,2),kt=A(bt),Lt=y(A(kt)),we=y(kt),Qe=y(A(we)),ce=y(bt,2);{var Be=Ue=>{var it=lc(),wt=ir(it),Wn=Q(wt,!0),Sr=y(wt);t(Sr),ve(()=>j(Wn,f(R))),H(Ue,it)};me(ce,Ue=>{f(R)&&Ue(Be)})}var tt=y(ce,2),ct=A(tt),Ye=y(ct),Je=A(Ye),ge=y(Je);Ca(ge,{size:17}),ve(()=>{j(yt,f(fr).name),j(mt,`${f(fr).code??""} · saldo ${f(fr).quantity??""} ${f(fr).unit??""}`),Ke=gn(Ee,1,"",null,Ke,{chosen:f(jr)==="withdrawal"}),xt=gn(At,1,"",null,xt,{chosen:f(jr)==="entry"}),Ye.disabled=f(E)||f(jr)==="withdrawal"&&f(Ar)>f(fr).quantity,j(Je,`${f(E)?"REGISTRANDO...":"CONFIRMAR"} `)}),se("click",U,Ue=>{Ue.target===Ue.currentTarget&&P(Ir,!1)}),se("click",Y,()=>P(Ir,!1)),_o("submit",et,Ss),se("click",Ee,()=>P(jr,"withdrawal")),se("click",At,()=>P(jr,"entry")),ut(Lt,()=>f(Ar),Ue=>P(Ar,Ue)),ut(Qe,()=>f(pi),Ue=>P(pi,Ue)),se("click",ct,()=>P(Ir,!1)),H(D,U)};me(yi,D=>{f(Ir)&&f(fr)&&D(Ta)})}H(n,va),hd()}Vg(["click","change"]);zE({immediate:!0});_E(bP,{target:document.getElementById("app")});

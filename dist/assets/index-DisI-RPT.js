var Hy=Object.defineProperty;var vf=n=>{throw TypeError(n)};var Wy=(n,e,t)=>e in n?Hy(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ln=(n,e,t)=>Wy(n,typeof e!="symbol"?e+"":e,t),qu=(n,e,t)=>e.has(n)||vf("Cannot "+t);var M=(n,e,t)=>(qu(n,e,"read from private field"),t?t.call(n):e.get(n)),Le=(n,e,t)=>e.has(n)?vf("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t),De=(n,e,t,r)=>(qu(n,e,"write to private field"),r?r.call(n,t):e.set(n,t),t),ye=(n,e,t)=>(qu(n,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Fm=!1;var eu=Array.isArray,Gy=Array.prototype.indexOf,el=Array.prototype.includes,tu=Array.from,Um=Object.defineProperty,Gs=Object.getOwnPropertyDescriptor,Ky=Object.getOwnPropertyDescriptors,Qy=Object.prototype,Yy=Array.prototype,$m=Object.getPrototypeOf,yf=Object.isExtensible;function ba(n){return typeof n=="function"}const ld=()=>{};function Jy(n){for(var e=0;e<n.length;e++)n[e]()}function qm(){var n,e,t=new Promise((r,i)=>{n=r,e=i});return{promise:t,resolve:n,reject:e}}function Xy(n,e,t=!1){return n===void 0?t?e():e:n}function wf(n,e){if(Array.isArray(n))return n;if(e===void 0||!(Symbol.iterator in n))return Array.from(n);const t=[];for(const r of n)if(t.push(r),t.length===e)break;return t}const zn=2,Bo=4,nu=8,cd=1<<24,xr=16,qr=32,hs=64,ph=128,ud=256,Ur=512,mn=1024,wt=2048,_r=4096,Zn=8192,qn=16384,ra=32768,Ic=1<<25,ds=65536,Ac=1<<17,Bm=1<<18,ia=1<<19,Zy=1<<20,ti=1<<25,bc=1<<21,Ro=1<<22,is=1<<23,Co=Symbol("$state"),zm=Symbol("component"),ew=Symbol("legacy props"),tw=Symbol(""),cc=Symbol("attributes"),mh=Symbol("class"),gh=Symbol("style"),Na=Symbol("text"),uc=Symbol("form reset"),El=new class extends Error{constructor(){super(...arguments);Ln(this,"name","StaleReactionError");Ln(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Mm;const ru=!!((Mm=globalThis.document)!=null&&Mm.contentType)&&globalThis.document.contentType.includes("xml"),nw=1,rw=2,jm=4,iw=8,sw=16,ow=1,aw=2,Hm={},rn=Symbol("uninitialized"),Wm="http://www.w3.org/1999/xhtml",lw="http://www.w3.org/2000/svg",cw="@attach";function uw(){console.warn("https://svelte.dev/e/derived_inert")}function hw(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function dw(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}let Gm=!1;function Km(n){return n===this.v}function fw(n,e){return n!=n?e==e:n!==e||n!==null&&typeof n=="object"||typeof n=="function"}function Qm(n){return!fw(n,this.v)}function Ym(n){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function pw(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function mw(n,e,t){throw new Error("https://svelte.dev/e/each_key_duplicate")}function gw(n){throw new Error("https://svelte.dev/e/effect_in_teardown")}function _w(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function vw(n){throw new Error("https://svelte.dev/e/effect_orphan")}function yw(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function ww(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Ew(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Tw(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Iw(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}let Aw=!1;function bw(n){let e=n.p;for(;e!==null&&e.c===null;)e=e.p;return(e==null?void 0:e.c)??null}function Sw(n,e){return n===null&&Ym(),n.c??(n.c=new Map(bw(n)||void 0))}let Bn=null;function zo(n){Bn=n}function Rw(n){return Sw(Bn).get(n)}function hd(n,e=!1,t){Bn={p:Bn,i:!1,c:null,e:null,s:n,x:null,r:Ye,l:null}}function dd(n){var e=Bn,t=e.e;if(t!==null){e.e=null;for(var r of t)Eg(r)}return e.i=!0,Bn=e.p,Jm(n)}function Jm(n={}){return Um(n,zm,{value:!0}),n}function Xm(){return!0}let Us=[];function Zm(){var n=Us;Us=[],Jy(n)}function ni(n){if(Us.length===0&&!ja){var e=Us;queueMicrotask(()=>{e===Us&&Zm()})}Us.push(n)}function Cw(){for(;Us.length>0;)Zm()}const Pw=-7169;function jt(n,e){n.f=n.f&Pw|e}function fd(n){(n.f&Ur)!==0||n.deps===null?jt(n,mn):jt(n,_r)}function eg(n,e){(n.f&wt)!==0?e.set(n,wt):(n.f&_r)!==0&&e.get(n)!==wt&&e.set(n,_r),jt(n,mn)}function kw(n,e){if(e){const t=document.body;n.autofocus=!0,ni(()=>{document.activeElement===t&&n.focus()})}}let Ef=!1;function Nw(){Ef||(Ef=!0,document.addEventListener("reset",n=>{Promise.resolve().then(()=>{var e;if(!n.defaultPrevented)for(const t of n.target.elements)(e=t[uc])==null||e.call(t)})},{capture:!0}))}function sa(n){var e=Oe,t=Ye;Rr(null),fi(null);try{return n()}finally{Rr(e),fi(t)}}function pd(n,e,t,r=t){n.addEventListener(e,()=>sa(t));const i=n[uc];i?n[uc]=()=>{i(),r(!0)}:n[uc]=()=>r(!0),Nw()}function tg(n,e,t,r){const i=iu;var s=n.filter(I=>!I.settled),a=e.map(i);if(t.length===0&&s.length===0){r(a);return}var l=Ye,c=Dw(),h=s.length===1?s[0].promise:s.length>1?Promise.all(s.map(I=>I.promise)):null;function p(I){if((l.f&qn)===0){c();try{r([...a,...I])}catch(w){ei(w,l)}Sc()}}var m=ng();if(t.length===0){h.then(()=>p([])).finally(m);return}function _(){Promise.all(t.map(I=>Ow(I))).then(p).catch(I=>ei(I,l)).finally(m)}h?h.then(()=>{if((l.f&qn)!==0){m();return}c(),_(),Sc()}):_()}function Dw(){var n=Ye,e=Oe,t=Bn,r=ae;return function(s=!0){fi(n),Rr(e),zo(t),s&&(n.f&qn)===0&&(r==null||r.activate(),r==null||r.apply())}}function Sc(n=!0){fi(null),Rr(null),zo(null),n&&(ae==null||ae.deactivate())}function ng(){var n=Ye,e=n.b,t=ae,r=!!(e!=null&&e.is_rendered());return e==null||e.update_pending_count(1,t),t.increment(r,n),()=>{e==null||e.update_pending_count(-1,t),t.decrement(r,n)}}function iu(n){var e=zn|wt;return Ye!==null&&(Ye.f|=ia),{ctx:Bn,deps:null,effects:null,equals:Km,f:e,fn:n,reactions:null,rv:0,v:rn,wv:0,parent:Ye,ac:null}}const Da=Symbol("obsolete");function Ow(n,e,t){let r=Ye;r===null&&pw();var i=void 0,s=Js(rn),a=!Oe,l=new Set;return Qw(()=>{var I,w;var c=Ye,h=qm();i=h.promise;try{Promise.resolve(n()).then(h.resolve,O=>{O!==El&&h.reject(O)}).finally(Sc)}catch(O){h.reject(O),Sc()}var p=ae;if(a){if((c.f&ra)!==0)var m=ng();if((I=r.b)!=null&&I.is_rendered())(w=p.async_deriveds.get(c))==null||w.reject(Da);else for(const O of l.values())O.reject(Da);l.add(h),p.async_deriveds.set(c,h)}const _=(O,R=void 0)=>{m==null||m(),l.delete(h),R!==Da&&(p.activate(),R?(s.f|=is,jo(s,R)):((s.f&is)!==0&&(s.f^=is),jo(s,O)),p.deactivate())};h.promise.then(_,O=>_(null,O||"unknown"))}),su(()=>{for(const c of l)c.reject(Da)}),new Promise(c=>{function h(p){function m(){p===i?c(s):h(i)}p.then(m,m)}h(i)})}function Pn(n){const e=iu(n);return Rg(e),e}function Vw(n){const e=iu(n);return e.equals=Qm,e}function Mw(n){var e=n.effects;if(e!==null){n.effects=null;for(var t=0;t<e.length;t+=1)Dn(e[t])}}function md(n){var e,t=Ye,r=n.parent;if(!fs&&r!==null&&n.v!==rn&&(r.f&(qn|Zn))!==0)return uw(),n.v;fi(r);try{Mw(n),e=Ng(n)}finally{fi(t)}return e}function rg(n){var e=md(n);if(!n.equals(e)&&(n.wv=Pg(),(!(ae!=null&&ae.is_fork)||n.deps===null)&&(ae!==null?(ae.capture(n,e,!0),ss==null||ss.capture(n,e,!0)):n.v=e,n.deps===null))){jt(n,mn);return}fs||(Nn!==null?(vd()||ae!=null&&ae.is_fork)&&Nn.set(n,e):fd(n))}function xw(n){var e;if(n.effects!==null)for(const t of n.effects)(t.teardown||t.ac)&&((e=t.teardown)==null||e.call(t),t.ac!==null&&sa(()=>{t.ac.abort(El),t.ac=null}),t.fn!==null&&(t.teardown=ld),tl(t,0),wd(t))}function ig(n){if(n.effects!==null)for(const e of n.effects)e.teardown&&e.fn!==null&&Ho(e)}let Bu=null,mo=null,ae=null,ss=null,Nn=null,_h=null,ja=!1,zu=!1,Ha=null,hc=null;var Tf=0;let Lw=1;var xo,Lo,Fo,bi,Uo,Si,_l,Yr,Jr,$o,zs,Ue,vh,sg,yh,Oa,wh,og,ag,lg,Eo,Fw,Va;const Jc=class Jc{constructor(){Le(this,Ue);Ln(this,"id",Lw++);Ln(this,"started",!1);Ln(this,"linked",!0);Ln(this,"prev",null);Ln(this,"next",null);Ln(this,"async_deriveds",new Map);Ln(this,"current",new Map);Ln(this,"previous",new Map);Le(this,xo,new Set);Le(this,Lo,new Set);Le(this,Fo,0);Le(this,bi,new Map);Le(this,Uo,null);Le(this,Si,[]);Le(this,_l,[]);Le(this,Yr,new Map);Le(this,Jr,new Map);Le(this,$o,new Set);Ln(this,"is_fork",!1);Le(this,zs,!1);mo===null?Bu=mo=this:(mo.next=this,this.prev=mo),mo=this}skip_effect(e){M(this,Jr).has(e)||M(this,Jr).set(e,{d:[],m:[]}),M(this,$o).delete(e)}unskip_effect(e,t=r=>this.schedule(r)){var r=M(this,Jr).get(e);if(r){M(this,Jr).delete(e);for(var i of r.d)jt(i,wt),t(i);for(i of r.m)jt(i,_r),t(i)}M(this,$o).add(e)}capture(e,t,r=!1){e.v!==rn&&!this.previous.has(e)&&this.previous.set(e,e.v),(e.f&is)===0&&(this.current.set(e,[t,r]),Nn==null||Nn.set(e,t)),this.is_fork||(e.v=t)}activate(){ae=this}deactivate(){ae=null,Nn=null}flush(){try{zu=!0,ae=this,ye(this,Ue,Oa).call(this)}finally{Tf=0,_h=null,Ha=null,hc=null,zu=!1,ae=null,Nn=null,ri.clear()}}discard(){var e;for(const t of M(this,Lo))t(this);M(this,Lo).clear();for(const t of this.async_deriveds.values())t.reject(Da);ye(this,Ue,Va).call(this),(e=M(this,Uo))==null||e.resolve()}register_created_effect(e){M(this,_l).push(e)}increment(e,t){if(De(this,Fo,M(this,Fo)+1),e){let r=M(this,bi).get(t)??0;M(this,bi).set(t,r+1)}}decrement(e,t){if(De(this,Fo,M(this,Fo)-1),e){let r=M(this,bi).get(t)??0;r===1?M(this,bi).delete(t):M(this,bi).set(t,r-1)}M(this,zs)||(De(this,zs,!0),ni(()=>{De(this,zs,!1),this.linked&&this.flush()}))}transfer_reactions(e){for(const[t,r]of e)this.add_dirty_reaction(t,r);e.clear()}add_dirty_reaction(e,t){(t===wt||M(this,Yr).get(e)!==wt)&&M(this,Yr).set(e,t)}oncommit(e){M(this,xo).add(e)}ondiscard(e){M(this,Lo).add(e)}settled(){return(M(this,Uo)??De(this,Uo,qm())).promise}static ensure(){if(ae===null){const e=ae=new Jc;!zu&&!ja&&ni(()=>{e.started||e.flush()})}return ae}apply(){{Nn=null;return}}schedule(e){var t;if(_h=e,(t=e.b)!=null&&t.is_pending&&(e.f&(Bo|nu|cd))!==0&&(e.f&ra)===0){e.b.defer_effect(e);return}M(this,Si).push(e)}};xo=new WeakMap,Lo=new WeakMap,Fo=new WeakMap,bi=new WeakMap,Uo=new WeakMap,Si=new WeakMap,_l=new WeakMap,Yr=new WeakMap,Jr=new WeakMap,$o=new WeakMap,zs=new WeakMap,Ue=new WeakSet,vh=function(){if(this.is_fork)return!0;for(const e of M(this,bi).keys())if(!ye(this,Ue,sg).call(this,e))return!0;return!1},sg=function(e){for(var t=e;t!==null;t=t.parent)if(M(this,Jr).has(t))return!0;return!1},yh=function(){var e=[];for(const s of M(this,Si))if(!((s.f&qn)!==0||(s.f&(wt|_r))===0)){for(var t=s,r=!1;t.parent!==null;){t=t.parent;var i=t.f;if((i&(hs|qr))!==0){if((i&mn)===0){r=!0;break}t.f^=mn}}r||e.push(t)}return De(this,Si,[]),e},Oa=function(){var l,c,h,p;this.started=!0;for(const[m,_]of M(this,Yr))jt(m,_),this.schedule(m);this.apply();for(var e=Ha=[],t=[],r=hc=[];M(this,Si).length>0;){Tf++>1e3&&(ye(this,Ue,Va).call(this),$w());for(const m of ye(this,Ue,yh).call(this))try{ye(this,Ue,wh).call(this,m,e,t)}catch(_){throw hg(m),ye(this,Ue,vh).call(this)||this.discard(),_}}if(ae=null,r.length>0){var i=Jc.ensure();for(const m of r)i.schedule(m)}if(Ha=null,hc=null,ye(this,Ue,vh).call(this)){ye(this,Ue,Eo).call(this,t),ye(this,Ue,Eo).call(this,e);for(const[m,_]of M(this,Jr))ug(m,_);r.length>0&&ye(l=ae,Ue,Oa).call(l);return}const s=ye(this,Ue,og).call(this);if(s){ye(this,Ue,Eo).call(this,t),ye(this,Ue,Eo).call(this,e),ye(c=s,Ue,lg).call(c,this);return}M(this,Yr).clear();for(const m of M(this,xo))m(this);M(this,xo).clear(),ss=this,If(t),If(e),ss=null,(h=M(this,Uo))==null||h.resolve();var a=ae;M(this,Fo)===0&&(M(this,Si).length===0||a!==null)&&ye(this,Ue,Va).call(this),a!==null&&(ri.clear(),ye(p=a,Ue,Oa).call(p))},wh=function(e,t,r){e.f^=mn;for(var i=e.first;i!==null;){var s=i.f,a=(s&(qr|hs))!==0,l=a&&(s&mn)!==0,c=l||(s&Zn)!==0||M(this,Jr).has(i);if(!c&&i.fn!==null){a?i.f^=mn:(s&Bo)!==0?t.push(i):Il(i)&&((s&xr)!==0&&this.add_dirty_reaction(i,_r),Ho(i));var h=i.first;if(h!==null){i=h;continue}}for(;i!==null;){var p=i.next;if(p!==null){i=p;break}i=i.parent}}},og=function(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&ye(this,Ue,ag).call(this,e))return e;return null},ag=function(e){for(const[t,[,r]]of this.current)if(!r&&e.current.has(t))return!0;return!1},lg=function(e){var r;for(const[i,s]of e.current)!this.previous.has(i)&&e.previous.has(i)&&this.previous.set(i,e.previous.get(i)),this.current.set(i,s);for(const[i,s]of e.async_deriveds){const a=this.async_deriveds.get(i);a&&s.promise.then(a.resolve).catch(a.reject)}e.async_deriveds.clear(),this.transfer_reactions(M(e,Yr));const t=i=>{var s=i.reactions;if(s!==null&&!((i.f&zn)!==0&&(i.f&(wt|_r))===0))for(const c of s){var a=c.f;if((a&zn)!==0)t(c);else{var l=c;a&(Ro|xr)&&!this.async_deriveds.has(l)&&(M(this,Yr).delete(l),jt(l,wt),this.schedule(l))}}};for(const i of this.current.keys())t(i);this.oncommit(()=>e.discard()),ye(r=e,Ue,Va).call(r),ae=this,ye(this,Ue,Oa).call(this)},Eo=function(e){for(var t=0;t<e.length;t+=1)eg(e[t],M(this,Yr))},Fw=function(){var m,_;for(let I=Bu;I!==null;I=I.next){var e=I.id<this.id,t=[];for(const[w,[O,R]]of this.current){if(I.current.has(w)){var r=I.current.get(w)[0];if(e&&O!==r)I.current.set(w,[O,R]);else continue}t.push(w)}if(e)for(const[w,O]of this.async_deriveds){const R=I.async_deriveds.get(w);R&&O.promise.then(R.resolve).catch(R.reject)}var i=[...I.current.keys()].filter(w=>!I.current.get(w)[1]);if(!(!I.started||i.length===0)){var s=i.filter(w=>!this.current.has(w));if(s.length===0)e&&I.discard();else if(t.length>0){if(e)for(const w of M(this,$o))I.unskip_effect(w,O=>{var R;(O.f&(xr|Ro))!==0?I.schedule(O):ye(R=I,Ue,Eo).call(R,[O])});I.activate();var a=new Set,l=new Map;for(var c of t)cg(c,s,a,l);l=new Map;var h=[...I.current].filter(([w,O])=>{const R=this.current.get(w);return R?R[0]!==O[0]||R[1]!==O[1]:!0}).map(([w])=>w);if(h.length>0)for(const w of M(this,_l))(w.f&(qn|Zn|Ac))===0&&gd(w,h,l)&&((w.f&(Ro|xr))!==0?(jt(w,wt),I.schedule(w)):I.add_dirty_reaction(w,wt));if(M(I,Si).length>0&&!M(I,zs)){I.apply();for(var p of ye(m=I,Ue,yh).call(m))ye(_=I,Ue,wh).call(_,p,[],[])}I.deactivate()}}}},Va=function(){if(this.linked){var e=this.prev,t=this.next;e===null?Bu=t:e.next=t,t===null?mo=e:t.prev=e,this.linked=!1}};let Ys=Jc;function Uw(n){var e=ja,t=ss;ss=null,ja=!0;try{for(var r;;){if(Cw(),ae===null)return r;ae.flush()}}finally{ja=e,ss=t}}function $w(){try{yw()}catch(n){ei(n,_h)}}let Vr=null;function If(n){var e=n.length;if(e!==0){for(var t=0;t<e;){var r=n[t++];if((r.f&(qn|Zn))===0&&Il(r)&&(Vr=new Set,Ho(r),r.deps===null&&r.first===null&&r.nodes===null&&r.teardown===null&&r.ac===null&&Ag(r),(Vr==null?void 0:Vr.size)>0)){ri.clear();for(const i of Vr){if((i.f&(qn|Zn))!==0)continue;const s=[i];let a=i.parent;for(;a!==null;)Vr.has(a)&&(Vr.delete(a),s.push(a)),a=a.parent;for(let l=s.length-1;l>=0;l--){const c=s[l];(c.f&(qn|Zn))===0&&Ho(c)}}Vr.clear()}}Vr=null}}function cg(n,e,t,r){if(!t.has(n)&&(t.add(n),n.reactions!==null))for(const i of n.reactions){const s=i.f;(s&zn)!==0?cg(i,e,t,r):(s&(Ro|xr))!==0&&(s&wt)===0&&gd(i,e,r)&&(jt(i,wt),_d(i))}}function gd(n,e,t){const r=t.get(n);if(r!==void 0)return r;if(n.deps!==null)for(const i of n.deps){if(el.call(e,i))return!0;if((i.f&zn)!==0&&gd(i,e,t))return t.set(i,!0),!0}return t.set(n,!1),!1}function _d(n){ae.schedule(n)}function ug(n,e){if(!((n.f&qr)!==0&&(n.f&mn)!==0)){(n.f&wt)!==0?e.d.push(n):(n.f&_r)!==0&&e.m.push(n),jt(n,mn);for(var t=n.first;t!==null;)ug(t,e),t=t.next}}function hg(n){jt(n,mn);for(var e=n.first;e!==null;)hg(e),e=e.next}let Rc=new Set;const ri=new Map;let dg=!1;function Js(n,e){var t={f:0,v:n,reactions:null,equals:Km,rv:0,wv:0};return t}function te(n,e){const t=Js(n);return Rg(t),t}function qw(n,e=!1,t=!0){const r=Js(n);return e||(r.equals=Qm),r}function k(n,e,t=!1){Oe!==null&&(!Lr||(Oe.f&Ac)!==0)&&Xm()&&(Oe.f&(zn|xr|Ro|Ac))!==0&&(ii===null||!ii.has(n))&&Tw();let r=t?pr(e):e;return jo(n,r,hc)}var Fs=null,Eh=0;function jo(n,e,t=null){if(!n.equals(e)){fs?ri.set(n,e):ri.has(n)||ri.set(n,n.v);var r=Ys.ensure();if(r.capture(n,e),(n.f&zn)!==0){const i=n;(n.f&wt)!==0&&md(i),Nn===null&&fd(i)}n.wv=Pg(),Fs=null,Eh=0,fg(n,wt,t),Fs=null,Ye!==null&&(Ye.f&mn)!==0&&(Ye.f&(qr|hs))===0&&(wr===null?Xw([n]):wr.push(n)),!r.is_fork&&Rc.size>0&&!dg&&Bw()}return e}function Bw(){dg=!1;for(const n of Rc){(n.f&mn)!==0&&jt(n,_r);let e;try{e=Il(n)}catch{e=!0}e&&Ho(n)}Rc.clear()}function Wa(n){k(n,n.v+1)}function fg(n,e,t){var r=n.reactions;if(r!==null){var i=r.length;if(Eh+=i,Eh>1e5&&Fs===null&&(Fs=new Set),Fs!==null){if(Fs.has(n))return;Fs.add(n)}for(var s=0;s<i;s++){var a=r[s],l=a.f,c=(l&wt)===0;if(c&&jt(a,e),(l&Ac)!==0)Rc.add(a);else if((l&zn)!==0){var h=a;Nn==null||Nn.delete(h),fg(h,_r,t)}else if(c){var p=a;(l&xr)!==0&&Vr!==null&&Vr.add(p),t!==null?t.push(p):_d(p)}}}}function pr(n){if(typeof n!="object"||n===null||Co in n||zm in n)return n;const e=$m(n);if(e!==Qy&&e!==Yy)return n;var t=new Map,r=eu(n),i=te(0),s=Qs,a=l=>{if(Qs===s)return l();var c=Oe,h=Qs;Rr(null),Rf(s);var p=l();return Rr(c),Rf(h),p};return r&&t.set("length",te(n.length)),new Proxy(n,{defineProperty(l,c,h){(!("value"in h)||h.configurable===!1||h.enumerable===!1||h.writable===!1)&&ww();var p=t.get(c);return p===void 0?a(()=>{var m=te(h.value);return t.set(c,m),m}):k(p,h.value,!0),!0},deleteProperty(l,c){var h=t.get(c);if(h===void 0){if(c in l){const p=a(()=>te(rn));t.set(c,p),Wa(i)}}else k(h,rn),Wa(i);return!0},get(l,c,h){var I;if(c===Co)return n;var p=t.get(c),m=c in l;if(p===void 0&&(!m||(I=Gs(l,c))!=null&&I.writable)&&(p=a(()=>{var w=pr(m?l[c]:rn),O=te(w);return O}),t.set(c,p)),p!==void 0){var _=f(p);return _===rn?void 0:_}return Reflect.get(l,c,h)},getOwnPropertyDescriptor(l,c){var _;(_=this.has)==null||_.call(this,l,c);var h=Reflect.getOwnPropertyDescriptor(l,c),p=t.get(c);if(p!==void 0){var m=f(p);if(m===rn)return;if(h&&"value"in h)h.value=m;else return{enumerable:!0,configurable:!0,value:m,writable:!0}}return h},has(l,c){var _;if(c===Co)return!0;var h=t.get(c),p=h!==void 0&&h.v!==rn||Reflect.has(l,c);if(h!==void 0||(Ye!==null||Oe!==null)&&(!p||(_=Gs(l,c))!=null&&_.writable)){h===void 0&&(h=a(()=>{var I=p?pr(l[c]):rn,w=te(I);return w}),t.set(c,h));var m=f(h);if(m===rn)return!1}return p},set(l,c,h,p){var z;var m=t.get(c),_=c in l;if(r&&c==="length")for(var I=h;I<m.v;I+=1){var w=t.get(I+"");w!==void 0?k(w,rn):I in l&&(w=a(()=>te(rn)),t.set(I+"",w))}if(m===void 0)(!_||(z=Gs(l,c))!=null&&z.writable)&&(m=a(()=>te(void 0)),k(m,pr(h)),t.set(c,m));else{_=m.v!==rn;var O=a(()=>pr(h));k(m,O)}var R=Reflect.getOwnPropertyDescriptor(l,c);if(R!=null&&R.set&&R.set.call(p,h),!_){if(r&&typeof c=="string"){var F=t.get("length"),$=Number(c);Number.isInteger($)&&$>=F.v&&k(F,$+1)}Wa(i)}return!0},ownKeys(l){f(i);var c=Reflect.ownKeys(l).filter(m=>{var _=t.get(m);return _===void 0||_.v!==rn});for(var[h,p]of t)p.v!==rn&&!(h in l)&&c.push(h);return c},setPrototypeOf(){Ew()}})}function Af(n){try{if(n!==null&&typeof n=="object"&&Co in n)return n[Co]}catch{}return n}function pg(n,e){return Object.is(Af(n),Af(e))}var bf,mg,gg,_g,vg;function zw(){if(bf===void 0){bf=window,mg=document,gg=/Firefox/.test(navigator.userAgent);var n=Element.prototype,e=Node.prototype,t=Text.prototype;_g=Gs(e,"firstChild").get,vg=Gs(e,"nextSibling").get,yf(n)&&(n[mh]=void 0,n[cc]=null,n[gh]=void 0,n.__e=void 0),yf(t)&&(t[Na]=void 0)}}function $r(n=""){return document.createTextNode(n)}function Xs(n){return _g.call(n)}function Tl(n){return vg.call(n)}function A(n,e){return Xs(n)}function Yn(n,e=!1){{var t=Xs(n);return t instanceof Comment&&t.data===""?Tl(t):t}}function Y(n,e=!1){return Xs(n)}function y(n,e=1,t=!1){let r=n;for(;e--;)r=Tl(r);return r}function jw(n){n.textContent=""}function yg(){return!1}function wg(n,e,t){return e==null||e===Wm?t?document.createElement(n,{is:t}):document.createElement(n):t?document.createElementNS(e,n,{is:t}):document.createElementNS(e,n)}function Hw(n){var e=Ye;if(e===null)return Oe.f|=is,n;if((e.f&ra)===0&&(e.f&Bo)===0)throw n;ei(n,e)}function ei(n,e){if(n===Hm)throw n;if(!(e!==null&&(e.f&qn)!==0)){for(;e!==null;){if((e.f&ph)!==0&&(e.f&(qn|Ic))===0){if((e.f&ra)===0)throw n;try{e.b.error(n);return}catch(t){n=t}}e=e.parent}throw n}}function Ww(n){Ye===null&&(Oe===null&&vw(),_w()),fs&&gw()}function Gw(n,e){var t=e.last;t===null?e.last=e.first=n:(t.next=n,n.prev=t,e.last=n)}function mi(n,e){var t=Ye;t!==null&&(t.f&Zn)!==0&&(n|=Zn);var r={ctx:Bn,deps:null,nodes:null,f:n|wt|Ur,first:null,fn:e,last:null,next:null,parent:t,b:t&&t.b,prev:null,teardown:null,wv:0,ac:null};ae==null||ae.register_created_effect(r);var i=r;if((n&Bo)!==0)Ha!==null?Ha.push(r):Ys.ensure().schedule(r);else if(e!==null){try{Ho(r)}catch(a){throw Dn(r),a}i.deps===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&ia)===0&&(i=i.first,(n&xr)!==0&&(n&ds)!==0&&i!==null&&(i.f|=ds))}if(i!==null&&(i.parent=t,t!==null&&Gw(i,t),Oe!==null&&(Oe.f&zn)!==0&&(n&hs)===0)){var s=Oe;(s.effects??(s.effects=[])).push(i)}return r}function vd(){return Oe!==null&&!Lr}function su(n){const e=mi(nu,null);return jt(e,mn),e.teardown=n,e}function Th(n){Ww();var e=Ye.f,t=!Oe&&(e&qr)!==0&&Bn!==null&&!Bn.i;if(t){var r=Bn;(r.e??(r.e=[])).push(n)}else return Eg(n)}function Eg(n){return mi(Bo|Zy,n)}function Kw(n){Ys.ensure();const e=mi(hs|ia,n);return(t={})=>new Promise(r=>{t.outro?Ks(e,()=>{Dn(e),r(void 0)}):(Dn(e),r(void 0))})}function ou(n){return mi(Bo,n)}function Qw(n){return mi(Ro|ia,n)}function yd(n,e=0){return mi(nu|e,n)}function de(n,e=[],t=[],r=[]){tg(r,e,t,i=>{mi(nu,()=>{n(...i.map(f))})})}function oa(n,e=0){var t=mi(xr|e,n);return t}function Tg(n,e=0){var t=mi(cd|e,n);return t}function Xn(n){return mi(qr|ia,n)}function Ig(n){var e=n.teardown;if(e!==null){const t=fs,r=Oe;Sf(!0),Rr(null);try{e.call(null)}catch(i){ei(i,n.parent)}finally{Sf(t),Rr(r)}}}function wd(n,e=!1){var t=n.first;for(n.first=n.last=null;t!==null;){const i=t.ac;i!==null&&sa(()=>{i.abort(El)});var r=t.next;(t.f&hs)!==0?t.parent=null:Dn(t,e),t=r}}function Yw(n){for(var e=n.first;e!==null;){var t=e.next;(e.f&qr)===0&&Dn(e),e=t}}function Dn(n,e=!0){var t=!1;(e||(n.f&Bm)!==0)&&n.nodes!==null&&n.nodes.end!==null&&(Jw(n.nodes.start,n.nodes.end),t=!0),n.f|=Ic,wd(n,e&&!t),tl(n,0);var r=n.nodes&&n.nodes.t;if(r!==null)for(const s of r)s.stop();Ig(n),n.f^=Ic,n.f|=qn;var i=n.parent;i!==null&&i.first!==null&&Ag(n),n.next=n.prev=n.teardown=n.ctx=n.deps=n.fn=n.nodes=n.ac=n.b=null}function Jw(n,e){for(;n!==null;){var t=n===e?null:Tl(n);n.remove(),n=t}}function Ag(n){var e=n.parent,t=n.prev,r=n.next;t!==null&&(t.next=r),r!==null&&(r.prev=t),e!==null&&(e.first===n&&(e.first=r),e.last===n&&(e.last=t))}function Ks(n,e,t=!0){var r=[];n.f|=ud,bg(n,r,!0);var i=()=>{t&&Dn(n),e&&e()},s=r.length;if(s>0){var a=()=>--s||i();for(var l of r)l.out(a)}else i()}function bg(n,e,t){if((n.f&Zn)===0){n.f^=Zn;var r=n.nodes&&n.nodes.t;if(r!==null)for(const l of r)(l.is_global||t)&&e.push(l);for(var i=n.first;i!==null;){var s=i.next;if((i.f&hs)===0){var a=(i.f&ds)!==0||(i.f&qr)!==0&&(n.f&xr)!==0;bg(i,e,a?t:!1)}i=s}}}function Cc(n){n.f&=~ud,Sg(n,!0)}function Sg(n,e){if((n.f&ud)===0&&(n.f&Zn)!==0){n.f^=Zn,(n.f&mn)===0&&(jt(n,wt),Ys.ensure().schedule(n));for(var t=n.first;t!==null;){var r=t.next,i=(t.f&ds)!==0||(t.f&qr)!==0;Sg(t,i?e:!1),t=r}var s=n.nodes&&n.nodes.t;if(s!==null)for(const a of s)(a.is_global||e)&&a.in()}}function Ed(n,e){if(n.nodes)for(var t=n.nodes.start,r=n.nodes.end;t!==null;){var i=t===r?null:Tl(t);e.append(t),t=i}}let fs=!1;function Sf(n){fs=n}let Oe=null,Lr=!1;function Rr(n){Oe=n}let Ye=null;function fi(n){Ye=n}let ii=null;function Rg(n){Oe!==null&&((Oe.f&bc)!==0||(Oe.f&zn)!==0)&&(ii??(ii=new Set)).add(n)}let ar=null,mr=0,wr=null;function Xw(n){wr=n}let Cg=1,$s=0,Qs=$s;function Rf(n){Qs=n}function Pg(){return++Cg}function Il(n){var e=n.f;if((e&wt)!==0)return!0;if((e&_r)!==0){for(var t=n.deps,r=t.length,i=0;i<r;i++){var s=t[i];if(Il(s)&&rg(s),s.wv>n.wv)return!0}(e&Ur)!==0&&Nn===null&&jt(n,mn)}return!1}function kg(n,e,t=!0){var r=n.reactions;if(r!==null&&!(ii!==null&&ii.has(n)))for(var i=0;i<r.length;i++){var s=r[i];(s.f&zn)!==0?kg(s,e,!1):e===s&&(t?jt(s,wt):(s.f&mn)!==0&&jt(s,_r),_d(s))}}function Ng(n){var e=ar,t=mr,r=wr,i=Oe,s=ii,a=Bn,l=Lr,c=Qs,h=n.f;ar=null,mr=0,wr=null,Oe=(h&(qr|hs))===0?n:null,ii=null,zo(n.ctx),Lr=!1,Qs=++$s,n.ac!==null&&(sa(()=>{n.ac.abort(El)}),n.ac=null);try{n.f|=bc;var p=n.fn,m=p();n.f|=ra;var _=Cf(n);if(Xm()&&wr!==null&&!Lr&&_!==null&&(n.f&(zn|_r|wt))===0)for(var I=0;I<wr.length;I++)kg(wr[I],n);if(i!==null&&i!==n){if($s++,i.deps!==null)for(let w=0;w<t;w+=1)i.deps[w].rv=$s;if(e!==null)for(const w of e)w.rv=$s;wr!==null&&(r===null?r=wr:r.push(...wr))}return(n.f&is)!==0&&(n.f^=is),m}catch(w){return Cf(n),Hw(w)}finally{n.f^=bc,ar=e,mr=t,wr=r,Oe=i,ii=s,zo(a),Lr=l,Qs=c}}function Cf(n){var i;var e=n.deps,t=ae==null?void 0:ae.is_fork;if(ar!==null){var r;if(t||tl(n,mr),e!==null&&mr>0)for(e.length=mr+ar.length,r=0;r<ar.length;r++)e[mr+r]=ar[r];else n.deps=e=ar;if(vd()&&(n.f&Ur)!==0)for(r=mr;r<e.length;r++)((i=e[r]).reactions??(i.reactions=[])).push(n)}else!t&&e!==null&&mr<e.length&&(tl(n,mr),e.length=mr);return e}function Zw(n,e){let t=e.reactions;if(t!==null){var r=Gy.call(t,n);if(r!==-1){var i=t.length-1;i===0?t=e.reactions=null:(t[r]=t[i],t.pop())}}if(t===null&&(e.f&zn)!==0&&(ar===null||!el.call(ar,e))){var s=e;(s.f&Ur)!==0&&(s.f^=Ur),s.v!==rn&&fd(s),s.ac!==null&&sa(()=>{s.ac.abort(El),s.ac=null,jt(s,wt)}),xw(s),tl(s,0)}}function tl(n,e){var t=n.deps;if(t!==null)for(var r=e;r<t.length;r++)Zw(n,t[r])}function Ho(n){var e=n.f;if((e&qn)===0){jt(n,mn);var t=Ye;Ye=n;try{(e&(xr|cd))!==0?Yw(n):wd(n),Ig(n);var r=Ng(n);n.teardown=typeof r=="function"?r:null,n.wv=Cg;var i;Fm&&Aw&&(n.f&wt)!==0&&n.deps}finally{Ye=t}}}async function eE(){await Promise.resolve(),Uw()}function f(n){var e=n.f,t=(e&zn)!==0;if(Oe!==null&&!Lr){var r=Ye!==null&&(Ye.f&qn)!==0;if(!r&&(ii===null||!ii.has(n))){var i=Oe.deps;if((Oe.f&bc)!==0)n.rv<$s&&(n.rv=$s,ar===null&&i!==null&&i[mr]===n?mr++:ar===null?ar=[n]:ar.push(n));else{Oe.deps??(Oe.deps=[]),el.call(Oe.deps,n)||Oe.deps.push(n);var s=n.reactions;s===null?n.reactions=[Oe]:el.call(s,Oe)||s.push(Oe)}}}if(fs&&ri.has(n))return ri.get(n);if(t){var a=n;if(fs){var l=a.v;return((a.f&mn)===0&&a.reactions!==null||Og(a))&&(l=md(a)),ri.set(a,l),l}var c=(a.f&Ur)===0&&!Lr&&Oe!==null&&(Oe.f&Ur)!==0,h=(a.f&ra)===0;Il(a)&&(c&&(a.f|=Ur),rg(a)),c&&!h&&(ig(a),Dg(a))}if(Nn!=null&&Nn.has(n))return Nn.get(n);if((n.f&is)!==0)throw n.v;return n.v}function Dg(n){if(n.f|=Ur,n.deps!==null)for(const t of n.deps){var e=t.reactions;e===null?t.reactions=[n]:el.call(e,n)||e.push(n),(t.f&zn)!==0&&(t.f&Ur)===0&&(ig(t),Dg(t))}}function Og(n){if(n.v===rn)return!0;if(n.deps===null)return!1;for(const e of n.deps)if(ri.has(e)||(e.f&zn)!==0&&Og(e))return!0;return!1}function au(n){var e=Lr;try{return Lr=!0,n()}finally{Lr=e}}function tE(n){return n.endsWith("capture")&&n!=="gotpointercapture"&&n!=="lostpointercapture"}const nE=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function rE(n){return nE.includes(n)}const iE={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function sE(n){return n=n.toLowerCase(),iE[n]??n}const oE=["touchstart","touchmove"];function aE(n){return oE.includes(n)}const qs=Symbol("events"),Vg=new Set,Ih=new Set;function Mg(n,e,t,r={}){function i(s){if(r.capture||Ah.call(e,s),!s.cancelBubble)return sa(()=>t==null?void 0:t.call(this,s))}return n.startsWith("pointer")||n.startsWith("touch")||n==="wheel"?(i.__removed=!1,ni(()=>{i.__removed||e.addEventListener(n,i,r)})):e.addEventListener(n,i,r),i}function go(n,e,t,r,i){var s={capture:r,passive:i},a=Mg(n,e,t,s);(e===document.body||e===window||e===document||e instanceof HTMLMediaElement)&&su(()=>{a.__removed=!0,e.removeEventListener(n,a,s)})}function se(n,e,t){(e[qs]??(e[qs]={}))[n]=t}function xg(n){for(var e=0;e<n.length;e++)Vg.add(n[e]);for(var t of Ih)t(n)}let ju=null,Hu=!1;function Ah(n){var O,R;var e=this,t=e.ownerDocument,r=n.type,i=((O=n.composedPath)==null?void 0:O.call(n))||[],s=i[0]||n.target;ju=n,Hu||(Hu=!0,setTimeout(()=>{Hu=!1,ju=null}));var a=0,l=ju===n&&n[qs];if(l){var c=i.indexOf(l);if(c!==-1&&(e===document||e===window)){n[qs]=e;return}var h=i.indexOf(e);if(h===-1)return;c<=h&&(a=c)}if(s=i[a]||n.target,s!==e){Um(n,"currentTarget",{configurable:!0,get(){return s||t}});var p=Oe,m=Ye;Rr(null),fi(null);try{for(var _,I=[];s!==null&&s!==e;){try{var w=(R=s[qs])==null?void 0:R[r];w!=null&&(!s.disabled||n.target===s)&&w.call(s,n)}catch(F){_?I.push(F):_=F}if(n.cancelBubble)break;a++,s=a<i.length?i[a]:null}if(_){for(let F of I)queueMicrotask(()=>{throw F});throw _}}finally{n[qs]=e,delete n.currentTarget,Rr(p),fi(m)}}}var xm;const Wu=((xm=globalThis==null?void 0:globalThis.window)==null?void 0:xm.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:n=>n});function lE(n){return(Wu==null?void 0:Wu.createHTML(n))??n}function Lg(n){var e=wg("template");return e.innerHTML=lE(n.replaceAll("<!>","<!---->")),e.content}function Wo(n,e){var t=Ye;t.nodes===null&&(t.nodes={start:n,end:e,a:null,t:null})}function Q(n,e){var t=(e&ow)!==0,r=(e&aw)!==0,i,s=!n.startsWith("<!>");return()=>{i===void 0&&(i=Lg(s?n:"<!>"+n),t||(i=Xs(i)));var a=r||gg?document.importNode(i,!0):i.cloneNode(!0);if(t){var l=Xs(a),c=a.lastChild;Wo(l,c)}else Wo(a,a);return a}}function cE(n,e,t="svg"){var r=!n.startsWith("<!>"),i=`<${t}>${r?n:"<!>"+n}</${t}>`,s;return()=>{if(!s){var a=Lg(i),l=Xs(a);s=Xs(l)}var c=s.cloneNode(!0);return Wo(c,c),c}}function uE(n,e){return cE(n,e,"svg")}function hE(n=""){{var e=$r(n+"");return Wo(e,e),e}}function Fg(){var n=document.createDocumentFragment(),e=document.createComment(""),t=$r();return n.append(e,t),Wo(e,t),n}function H(n,e){n!==null&&n.before(e)}function dE(n){let e=0,t=Js(0),r;return()=>{vd()&&(f(t),yd(()=>(e===0&&(r=au(()=>n(()=>Wa(t)))),e+=1,()=>{ni(()=>{e-=1,e===0&&(r==null||r(),r=void 0,Wa(t))})})))}}var fE=ds|ia;function pE(n,e,t,r){new mE(n,e,t,r)}var Er,ad,Tr,js,Un,hr,Jn,dr,Xr,Hs,ns,qo,vl,Ri,Xc,je,gE,_E,bh,Yi,vE,Sh,Ma,dc,Rh,Ch;class mE{constructor(e,t,r,i){Le(this,je);Ln(this,"parent");Ln(this,"is_pending",!1);Ln(this,"transform_error");Le(this,Er);Le(this,ad,null);Le(this,Tr);Le(this,js);Le(this,Un);Le(this,hr,null);Le(this,Jn,null);Le(this,dr,null);Le(this,Xr,null);Le(this,Hs,0);Le(this,ns,0);Le(this,qo,!1);Le(this,vl,new Map);Le(this,Ri,null);Le(this,Xc,dE(()=>(De(this,Ri,Js(M(this,Hs))),()=>{De(this,Ri,null)})));var s;De(this,Er,e),De(this,Tr,t),De(this,js,a=>{var l=Ye;l.b=this,l.f|=ph,r(a)}),this.parent=Ye.b,this.transform_error=i??((s=this.parent)==null?void 0:s.transform_error)??(a=>a),De(this,Un,oa(()=>{ye(this,je,Sh).call(this)},fE))}defer_effect(e){eg(e,M(this,vl))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!M(this,Tr).pending}update_pending_count(e,t){ye(this,je,Rh).call(this,e,t),De(this,Hs,M(this,Hs)+e),!(!M(this,Ri)||M(this,qo))&&(De(this,qo,!0),ni(()=>{De(this,qo,!1),M(this,Ri)&&jo(M(this,Ri),M(this,Hs))}))}get_effect_pending(){return M(this,Xc).call(this),f(M(this,Ri))}error(e){if(e===Hm||!M(this,Tr).onerror&&!M(this,Tr).failed)throw e;ae!=null&&ae.is_fork?(M(this,hr)&&ae.skip_effect(M(this,hr)),M(this,Jn)&&ae.skip_effect(M(this,Jn)),M(this,dr)&&ae.skip_effect(M(this,dr)),ae.oncommit(()=>{ye(this,je,Yi).call(this)||ye(this,je,Ch).call(this,e)})):ye(this,je,Ch).call(this,e)}}Er=new WeakMap,ad=new WeakMap,Tr=new WeakMap,js=new WeakMap,Un=new WeakMap,hr=new WeakMap,Jn=new WeakMap,dr=new WeakMap,Xr=new WeakMap,Hs=new WeakMap,ns=new WeakMap,qo=new WeakMap,vl=new WeakMap,Ri=new WeakMap,Xc=new WeakMap,je=new WeakSet,gE=function(){try{De(this,hr,Xn(()=>M(this,js).call(this,M(this,Er))))}catch(e){this.error(e)}},_E=function(e){const t=M(this,Tr).failed,{reset:r,invoke_onerror:i}=ye(this,je,bh).call(this,e);ni(i),t&&De(this,dr,Xn(()=>{t(M(this,Er),()=>e,()=>r)}))},bh=function(e){var t=!1,r=!1;const i=()=>{if(!ye(this,je,Yi).call(this)){if(t){dw();return}t=!0,r&&Iw(),M(this,dr)!==null&&Ks(M(this,dr),()=>{De(this,dr,null)}),ye(this,je,dc).call(this,()=>{ye(this,je,Sh).call(this)})}};return{reset:i,invoke_onerror:()=>{var a,l;if(!ye(this,je,Yi).call(this))try{r=!0,(l=(a=M(this,Tr)).onerror)==null||l.call(a,e,i),r=!1}catch(c){ei(c,M(this,Un)&&M(this,Un).parent)}}}},Yi=function(){return(M(this,Un).f&(qn|Ic))!==0},vE=function(){const e=M(this,Tr).pending;e&&(this.is_pending=!0,De(this,Jn,Xn(()=>e(M(this,Er)))),ni(()=>{if(!ye(this,je,Yi).call(this)){var t=De(this,Xr,document.createDocumentFragment()),r=$r(),i=!1;if(t.append(r),De(this,hr,ye(this,je,dc).call(this,()=>{try{return Xn(()=>M(this,js).call(this,r))}catch(s){try{this.error(s),i=!0}catch(a){ei(a,M(this,Un).parent)}return null}})),M(this,hr)===null){De(this,Xr,null),i&&ye(this,je,Ma).call(this,ae);return}M(this,ns)===0&&(M(this,Er).before(t),De(this,Xr,null),Ks(M(this,Jn),()=>{De(this,Jn,null)}),ye(this,je,Ma).call(this,ae))}}))},Sh=function(){try{if(this.is_pending=this.has_pending_snippet(),De(this,ns,0),De(this,Hs,0),De(this,hr,Xn(()=>{M(this,js).call(this,M(this,Er))})),M(this,ns)>0){var e=De(this,Xr,document.createDocumentFragment());Ed(M(this,hr),e);const t=M(this,Tr).pending;De(this,Jn,Xn(()=>t(M(this,Er))))}else ye(this,je,Ma).call(this,ae)}catch(t){this.error(t)}},Ma=function(e){this.is_pending=!1,e.transfer_reactions(M(this,vl))},dc=function(e){var t=Ye,r=Oe,i=Bn;fi(M(this,Un)),Rr(M(this,Un)),zo(M(this,Un).ctx);try{return Ys.ensure(),e()}finally{fi(t),Rr(r),zo(i)}},Rh=function(e,t){var r;if(!this.has_pending_snippet()){this.parent&&ye(r=this.parent,je,Rh).call(r,e,t);return}De(this,ns,M(this,ns)+e),M(this,ns)===0&&(ye(this,je,Ma).call(this,t),M(this,Jn)&&Ks(M(this,Jn),()=>{De(this,Jn,null)}),M(this,Xr)&&(M(this,Er).before(M(this,Xr)),De(this,Xr,null)))},Ch=function(e){M(this,hr)&&(Dn(M(this,hr)),De(this,hr,null)),M(this,Jn)&&(Dn(M(this,Jn)),De(this,Jn,null)),M(this,dr)&&(Dn(M(this,dr)),De(this,dr,null));let t=M(this,Tr).failed;const r=i=>{if(ye(this,je,Yi).call(this))return;const{reset:s,invoke_onerror:a}=ye(this,je,bh).call(this,i);a(),t&&!ye(this,je,Yi).call(this)&&De(this,dr,ye(this,je,dc).call(this,()=>{try{return Xn(()=>{var l=Ye;l.b=this,l.f|=ph,t(M(this,Er),()=>i,()=>s)})}catch(l){return ei(l,M(this,Un).parent),null}}))};ni(()=>{if(!ye(this,je,Yi).call(this)){var i;try{i=this.transform_error(e)}catch(s){ei(s,M(this,Un)&&M(this,Un).parent);return}i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(r,s=>ei(s,M(this,Un)&&M(this,Un).parent)):r(i)}})};function j(n,e){var t=e==null?"":typeof e=="object"?`${e}`:e;t!==(n[Na]??(n[Na]=n.nodeValue))&&(n[Na]=t,n.nodeValue=`${t}`)}function yE(n,e){return wE(n,e)}const Yl=new Map;function wE(n,{target:e,anchor:t,props:r={},events:i,context:s,intro:a=!0,transformError:l}){zw();var c=void 0,h=Kw(()=>{var p=t??e.appendChild($r());pE(p,{pending:()=>{}},I=>{hd({});var w=Bn;s&&(w.c=s),i&&(r.$$events=i),c=n(I,r)||Jm(),dd()},l);var m=new Set,_=I=>{for(var w=0;w<I.length;w++){var O=I[w];if(!m.has(O)){m.add(O);var R=aE(O);for(const z of[e,document]){var F=Yl.get(z);F===void 0&&(F=new Map,Yl.set(z,F));var $=F.get(O);$===void 0?(z.addEventListener(O,Ah,{passive:R}),F.set(O,1)):F.set(O,$+1)}}}};return _(tu(Vg)),Ih.add(_),()=>{var R;for(var I of m)for(const F of[e,document]){var w=Yl.get(F),O=w.get(I);--O==0?(F.removeEventListener(I,Ah),w.delete(I),w.size===0&&Yl.delete(F)):w.set(I,O)}Ih.delete(_),p!==t&&((R=p.parentNode)==null||R.removeChild(p))}});return EE.set(c,h),c}let EE=new WeakMap;var Mr,Zr,fr,Ws,yl,wl,Zc;class Td{constructor(e,t=!0){Ln(this,"anchor");Le(this,Mr,new Map);Le(this,Zr,new Map);Le(this,fr,new Map);Le(this,Ws,new Set);Le(this,yl,!0);Le(this,wl,e=>{if(M(this,Mr).has(e)){var t=M(this,Mr).get(e),r=M(this,Zr).get(t);if(r)Cc(r),M(this,Ws).delete(t);else{var i=M(this,fr).get(t);i&&(Cc(i.effect),M(this,Zr).set(t,i.effect),M(this,fr).delete(t),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),r=i.effect)}for(const[s,a]of M(this,Mr)){if(M(this,Mr).delete(s),s===e)break;const l=M(this,fr).get(a);l&&(Dn(l.effect),M(this,fr).delete(a))}for(const[s,a]of M(this,Zr)){if(s===t||M(this,Ws).has(s))continue;const l=()=>{if(Array.from(M(this,Mr).values()).includes(s)){var h=document.createDocumentFragment();Ed(a,h),h.append($r()),M(this,fr).set(s,{effect:a,fragment:h})}else Dn(a);M(this,Ws).delete(s),M(this,Zr).delete(s)};M(this,yl)||!r?(M(this,Ws).add(s),Ks(a,l,!1)):l()}}});Le(this,Zc,e=>{M(this,Mr).delete(e);const t=Array.from(M(this,Mr).values());for(const[r,i]of M(this,fr))t.includes(r)||(Dn(i.effect),M(this,fr).delete(r))});this.anchor=e,De(this,yl,t)}ensure(e,t){var r=ae,i=yg();if(t&&!M(this,Zr).has(e)&&!M(this,fr).has(e))if(i){var s=document.createDocumentFragment(),a=$r();s.append(a),M(this,fr).set(e,{effect:Xn(()=>t(a)),fragment:s})}else M(this,Zr).set(e,Xn(()=>t(this.anchor)));if(M(this,Mr).set(r,e),i){for(const[l,c]of M(this,Zr))l===e?r.unskip_effect(c):r.skip_effect(c);for(const[l,c]of M(this,fr))l===e?r.unskip_effect(c.effect):r.skip_effect(c.effect);r.oncommit(M(this,wl)),r.ondiscard(M(this,Zc))}else M(this,wl).call(this,r)}}Mr=new WeakMap,Zr=new WeakMap,fr=new WeakMap,Ws=new WeakMap,yl=new WeakMap,wl=new WeakMap,Zc=new WeakMap;function fe(n,e,t=!1){var r=new Td(n),i=t?ds:0;function s(a,l){r.ensure(a,l)}oa(()=>{var a=!1;e((l,c=0)=>{a=!0,s(c,l)}),a||s(-1,null)},i)}function fc(n,e){return e}function TE(n,e,t){for(var r=[],i=e.length,s,a=e.length,l=0;l<i;l++){let m=e[l];Ks(m,()=>{if(s){if(s.pending.delete(m),s.done.add(m),s.pending.size===0){var _=n.outrogroups;Ph(n,tu(s.done)),_.delete(s),_.size===0&&(n.outrogroups=null)}}else a-=1},!1)}if(a===0){var c=r.length===0&&t!==null&&n.pending.size===0;if(c){var h=t,p=h.parentNode;jw(p),p.append(h),n.items.clear()}Ph(n,e,!c)}else s={pending:new Set(e),done:new Set},(n.outrogroups??(n.outrogroups=new Set)).add(s)}function Ph(n,e,t=!0){var r;if(n.pending.size>0){r=new Set;for(const a of n.pending.values())for(const l of a)r.add(n.items.get(l).e)}for(var i=0;i<e.length;i++){var s=e[i];if(r!=null&&r.has(s)){s.f|=ti;const a=document.createDocumentFragment();Ed(s,a)}else Dn(e[i],t)}}var Pf;function Or(n,e,t,r,i,s=null){var a=n,l=new Map,c=(e&jm)!==0;if(c){var h=n;a=h.appendChild($r())}var p=null,m=Vw(()=>{var $=t();return eu($)?$:$==null?[]:tu($)}),_=new Map,I=!0;function w($){if((F.effect.f&qn)===0){F.pending.delete($);var z=f(m);F.fallback=p,IE(F,z,a,e,r),p!==null&&(z.length===0?(p.f&ti)===0?Cc(p):(p.f^=ti,xa(p,null,a)):Ks(p,()=>{p=null}))}}function O($){F.pending.delete($)}var R=oa(()=>{for(var $=f(m),z=$.length,re=new Set,me=ae,G=yg(),b=0;b<z;b+=1){var v=$[b],E=r(v,b),S=I?null:l.get(E);S?(S.v&&jo(S.v,v),S.i&&jo(S.i,b),G&&me.unskip_effect(S.e)):(S=AE(l,I?a:Pf??(Pf=$r()),v,E,b,i,e,t),I||(S.e.f|=ti),l.set(E,S)),re.add(E)}if(z===0&&s&&!p&&(I?p=Xn(()=>s(a)):(p=Xn(()=>s(Pf??(Pf=$r()))),p.f|=ti)),z>re.size&&mw(),!I)if(_.set(me,re),G){for(const[C,N]of l)re.has(C)||me.skip_effect(N.e);me.oncommit(w),me.ondiscard(O)}else w(me);f(m)}),F={effect:R,items:l,pending:_,outrogroups:null,fallback:p};I=!1}function Sa(n){for(;n!==null&&(n.f&qr)===0;)n=n.next;return n}function IE(n,e,t,r,i){var S,C,N,T,Rt,Hn,gi,er,Sn;var s=(r&iw)!==0,a=e.length,l=n.items,c=Sa(n.effect.first),h,p=null,m,_=[],I=[],w,O,R,F;if(s)for(F=0;F<a;F+=1)w=e[F],O=i(w,F),R=l.get(O).e,(R.f&ti)===0&&((C=(S=R.nodes)==null?void 0:S.a)==null||C.measure(),(m??(m=new Set)).add(R));for(F=0;F<a;F+=1){if(w=e[F],O=i(w,F),R=l.get(O).e,n.outrogroups!==null)for(const X of n.outrogroups)X.pending.delete(R),X.done.delete(R);if((R.f&Zn)!==0&&(Cc(R),s&&((T=(N=R.nodes)==null?void 0:N.a)==null||T.unfix(),(m??(m=new Set)).delete(R))),(R.f&ti)!==0)if(R.f^=ti,R===c)xa(R,null,t);else{var $=p?p.next:c;R===n.effect.last&&(n.effect.last=R.prev),R.prev&&(R.prev.next=R.next),R.next&&(R.next.prev=R.prev),Ki(n,p,R),Ki(n,R,$),xa(R,$,t),p=R,_=[],I=[],c=Sa(p.next);continue}if(R!==c){if(h!==void 0&&h.has(R)){if(_.length<I.length){var z=I[0],re;p=z.prev;var me=_[0],G=_[_.length-1];for(re=0;re<_.length;re+=1)xa(_[re],z,t);for(re=0;re<I.length;re+=1)h.delete(I[re]);Ki(n,me.prev,G.next),Ki(n,p,me),Ki(n,G,z),c=z,p=G,F-=1,_=[],I=[]}else h.delete(R),xa(R,c,t),Ki(n,R.prev,R.next),Ki(n,R,p===null?n.effect.first:p.next),Ki(n,p,R),p=R;continue}for(_=[],I=[];c!==null&&c!==R;)(h??(h=new Set)).add(c),I.push(c),c=Sa(c.next);if(c===null)continue}(R.f&ti)===0&&_.push(R),p=R,c=Sa(R.next)}if(n.outrogroups!==null){for(const X of n.outrogroups)X.pending.size===0&&(Ph(n,tu(X.done)),(Rt=n.outrogroups)==null||Rt.delete(X));n.outrogroups.size===0&&(n.outrogroups=null)}if(c!==null||h!==void 0){var b=[];if(h!==void 0)for(R of h)(R.f&Zn)===0&&b.push(R);for(;c!==null;)(c.f&Zn)===0&&c!==n.fallback&&b.push(c),c=Sa(c.next);var v=b.length;if(v>0){var E=(r&jm)!==0&&a===0?t:null;if(s){for(F=0;F<v;F+=1)(gi=(Hn=b[F].nodes)==null?void 0:Hn.a)==null||gi.measure();for(F=0;F<v;F+=1)(Sn=(er=b[F].nodes)==null?void 0:er.a)==null||Sn.fix()}TE(n,b,E)}}s&&ni(()=>{var X,Gt;if(m!==void 0)for(R of m)(Gt=(X=R.nodes)==null?void 0:X.a)==null||Gt.apply()})}function AE(n,e,t,r,i,s,a,l){var c=(a&nw)!==0?(a&sw)===0?qw(t,!1,!1):Js(t):null,h=(a&rw)!==0?Js(i):null;return{v:c,i:h,e:Xn(()=>(s(e,c??t,h??i,l),()=>{n.delete(r)}))}}function xa(n,e,t){if(n.nodes)for(var r=n.nodes.start,i=n.nodes.end,s=e&&(e.f&ti)===0?e.nodes.start:t;r!==null;){var a=Tl(r);if(s.before(r),r===i)return;r=a}}function Ki(n,e,t){e===null?n.effect.first=t:e.next=t,t===null?n.effect.last=e:t.prev=e}function bE(n,e,...t){var r=new Td(n);oa(()=>{const i=e()??null;r.ensure(i,i&&(s=>i(s,...t)))},ds)}function SE(n,e,t,r,i,s){var a=null,l=n,c=new Td(l,!1);oa(()=>{const h=e()||null;var p=lw;if(h===null){c.ensure(null,null);return}return c.ensure(h,m=>{if(h){var _=Gm;if(a=wg(h,p),Wo(a,a),r){var I=null,w=a.appendChild($r());r(a,w),I==null||I.remove()}Ye.nodes.end=a,_||m.before(a)}}),()=>{}},ds),su(()=>{})}function RE(n,e){var t;t=document.head.appendChild($r());try{oa(()=>{var r=Xn(()=>e(t));r.f|=Bm,Gm||(r.nodes===null?r.nodes={start:t,end:t,a:null,t:null}:r.nodes.end=t)})}finally{}}function CE(n,e){var t=void 0,r;Tg(()=>{t!==(t=e())&&(r&&(Dn(r),r=null),t&&(r=Xn(()=>{ou(()=>t(n))})))})}function Ug(n){var e,t,r="";if(typeof n=="string"||typeof n=="number")r+=n;else if(typeof n=="object")if(Array.isArray(n)){var i=n.length;for(e=0;e<i;e++)n[e]&&(t=Ug(n[e]))&&(r&&(r+=" "),r+=t)}else for(t in n)n[t]&&(r&&(r+=" "),r+=t);return r}function PE(){for(var n,e,t=0,r="",i=arguments.length;t<i;t++)(n=arguments[t])&&(e=Ug(n))&&(r&&(r+=" "),r+=e);return r}function kE(n){return typeof n=="object"?PE(n):n??""}const kf=[...` 	
\r\f \v\uFEFF`];function NE(n,e,t){var r=n==null?"":""+n;if(e&&(r=r?r+" "+e:e),t){for(var i of Object.keys(t))if(t[i])r=r?r+" "+i:i;else if(r.length)for(var s=i.length,a=0;(a=r.indexOf(i,a))>=0;){var l=a+s;(a===0||kf.includes(r[a-1]))&&(l===r.length||kf.includes(r[l]))?r=(a===0?"":r.substring(0,a))+r.substring(l+1):a=l}}return r===""?null:r}function Nf(n,e=!1){var t=e?" !important;":";",r="";for(var i of Object.keys(n)){var s=n[i];s!=null&&s!==""&&(r+=" "+i+": "+s+t)}return r}function Gu(n){return n[0]!=="-"||n[1]!=="-"?n.toLowerCase():n}function DE(n,e){if(e){var t="",r,i;if(Array.isArray(e)?(r=e[0],i=e[1]):r=e,n){n=String(n).replaceAll(/\/\*.*?\*\//g,"").trim();var s=!1,a=0,l=!1,c=[];r&&c.push(...Object.keys(r).map(Gu)),i&&c.push(...Object.keys(i).map(Gu));var h=0,p=-1;const O=n.length;for(var m=0;m<O;m++){var _=n[m];if(l?_==="/"&&n[m-1]==="*"&&(l=!1):s?s===_&&(s=!1):_==="/"&&n[m+1]==="*"?l=!0:_==='"'||_==="'"?s=_:_==="("?a++:_===")"&&a--,!l&&s===!1&&a===0){if(_===":"&&p===-1)p=m;else if(_===";"||m===O-1){if(p!==-1){var I=Gu(n.substring(h,p).trim());if(!c.includes(I)){_!==";"&&m++;var w=n.substring(h,m).trim();t+=" "+w+";"}}h=m+1,p=-1}}}}return r&&(t+=Nf(r)),i&&(t+=Nf(i,!0)),t=t.trim(),t===""?null:t}return n==null?null:String(n)}function pn(n,e,t,r,i,s){var a=n[mh];if(a!==t||a===void 0){var l=NE(t,r,s);l==null?n.removeAttribute("class"):e?n.className=l:n.setAttribute("class",l),n[mh]=t}else if(s&&i!==s)for(var c in s){var h=!!s[c];(i==null||h!==!!i[c])&&n.classList.toggle(c,h)}return s}function Ku(n,e={},t,r){for(var i in t){var s=t[i];e[i]!==s&&(t[i]==null?n.style.removeProperty(i):n.style.setProperty(i,s,r))}}function OE(n,e,t,r){var i=n[gh];if(i!==e){var s=DE(e,r);s==null?n.removeAttribute("style"):n.style.cssText=s,n[gh]=e}else r&&(Array.isArray(r)?(Ku(n,t==null?void 0:t[0],r[0]),Ku(n,t==null?void 0:t[1],r[1],"important")):Ku(n,t,r));return r}function $g(n,e){e?n.hasAttribute("selected")||n.setAttribute("selected",""):n.removeAttribute("selected")}function Df(n,e){var t=!("__defaultValue"in n);!t&&n.__defaultValue===e||(n.__defaultValue=e,qg(n,!t||"__value"in n))}function qg(n,e){var t=n.__defaultValue,r=n.multiple,i=r?t??[]:null;if(!(r&&!eu(i))){var s=n.selectedIndex,a=e&&r?new Set(n.selectedOptions):null;for(var l of n.options){var c=Po(l);$g(l,r?i.includes(c):pg(c,t))}if(e)if(a!==null)for(l of n.options){var h=a.has(l);l.selected!==h&&(l.selected=h)}else n.selectedIndex!==s&&(n.selectedIndex=s)}}function Pc(n,e,t=!1){if(n.multiple){if(e==null)return;if(!eu(e))return hw();for(var r of n.options)r.selected=e.includes(Po(r));return}for(r of n.options){var i=Po(r);if(pg(i,e)){r.selected=!0;return}}(!t||e!==void 0)&&(n.selectedIndex=-1)}function kh(n){var e=new MutationObserver(t=>{t.every(VE)||("__defaultValue"in n&&qg(n,!1),"__value"in n&&Pc(n,n.__value))});e.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),su(()=>{e.disconnect()})}function Of(n,e,t=e){var r=new WeakSet,i=!0;pd(n,"change",s=>{var a=s?"[selected]":":checked",l;if(n.multiple)l=[].map.call(n.querySelectorAll(a),Po);else{var c=n.querySelector(a)??n.querySelector("option:not([disabled])");l=c&&Po(c)}t(l),n.__value=l,ae!==null&&r.add(ae)}),ou(()=>{var s=e();if(n===document.activeElement){var a=ae;if(r.has(a))return}if(Pc(n,s,i),i&&s===void 0){var l=n.querySelector(":checked");l!==null&&(s=Po(l),t(s))}n.__value=s,i=!1})}function Po(n){return"__value"in n?n.__value:n.value}function VE(n){if(n.target.closest("selectedcontent")!==null)return!0;if(n.type==="childList"){var e=[...n.addedNodes,...n.removedNodes];return e.length>0&&e.every(t=>t.nodeName==="SELECTEDCONTENT")}return!1}const Ra=Symbol("class"),Ca=Symbol("style"),Bg=Symbol("is custom element"),zg=Symbol("is html"),ME=ru?"input":"INPUT",xE=ru?"option":"OPTION",jg=ru?"select":"SELECT",LE=ru?"progress":"PROGRESS";function In(n,e,t,r){var i=Hg(n),s=i[e];s!==(i[e]=t)&&(e==="loading"&&(n[tw]=t),t==null?n.removeAttribute(e):typeof t!="string"&&Wg(n).has(e)?n[e]=t:n.setAttribute(e,t))}function FE(n,e,t,r,i=!1,s=!1){var a=Hg(n),l=a[Bg],c=!a[zg],h=e||{},p=n.nodeName===xE,m=n.nodeName===jg;try{for(var _ in e)!(_ in t)&&_[0]+_[1]!=="$$"&&(t[_]=null);t.class?t.class=kE(t.class):(r||t[Ra])&&(t.class=null),t[Ca]&&(t.style??(t.style=null));var I=Wg(n);if(n.nodeName===ME&&"type"in t&&("value"in t||"__value"in t)){var w=t.type;(w!==h.type||w===void 0&&n.hasAttribute("type"))&&(h.type=w,In(n,"type",w,s))}for(const G in t){let b=t[G];if(p&&G==="value"&&b==null){n.value=n.__value="",h[G]=b;continue}if(G==="class"){var O=n.namespaceURI==="http://www.w3.org/1999/xhtml";pn(n,O,b,r,e==null?void 0:e[Ra],t[Ra]),h[G]=b,h[Ra]=t[Ra];continue}if(G==="style"){OE(n,b,e==null?void 0:e[Ca],t[Ca]),h[G]=b,h[Ca]=t[Ca];continue}var R=h[G];if(!(b===R&&!(b===void 0&&n.hasAttribute(G)))){h[G]=b;var F=G[0]+G[1];if(F!=="$$")if(F==="on"){const v={},E="$$"+G;let S=G.slice(2);var $=rE(S);if(tE(S)&&(S=S.slice(0,-7),v.capture=!0),!$&&R){if(b!=null)continue;n.removeEventListener(S,h[E],v),h[E]=null}if($)se(S,n,b),xg([S]);else if(b!=null){let C=function(N){h[G].call(this,N)};var me=C;h[E]=Mg(S,n,C,v)}}else if(G==="style")In(n,G,b);else if(G==="autofocus")kw(n,!!b);else if(!l&&(G==="__value"||G==="value"&&b!=null))n.__value=b,(R==null||n.value!==b||b===0&&n.nodeName===LE)&&(n.value=b);else if(G==="selected"&&p)$g(n,b);else{var z=G;c||(z=sE(z));var re=z==="defaultValue"||z==="defaultChecked";if(m&&z==="defaultValue")continue;if(b==null&&!l&&!re)if(a[G]=null,z==="value"||z==="checked"){let v=n;const E=e===void 0;if(z==="value"){let S=v.defaultValue;v.removeAttribute(z),v.defaultValue=S,v.value=v.__value=E?S:null}else{let S=v.defaultChecked;v.removeAttribute(z),v.defaultChecked=S,v.checked=E?S:!1}}else n.removeAttribute(G);else re||(l||typeof b!="string")&&I.has(z)?(n[z]=b,z in a&&(a[z]=rn)):typeof b!="function"&&In(n,z,b,s)}}}}finally{}return h}function Vf(n,e,t=[],r=[],i=[],s,a=!1,l=!1){tg(i,t,r,c=>{var h=void 0,p={},m=n.nodeName===jg,_=!1;if(Tg(()=>{var w=e(...c.map(f)),O=FE(n,h,w,s,a,l);if(_&&m){var R=n;"defaultValue"in w&&Df(R,w.defaultValue),"value"in w&&Pc(R,w.value)}for(let $ of Object.getOwnPropertySymbols(p))w[$]||Dn(p[$]);for(let $ of Object.getOwnPropertySymbols(w)){var F=w[$];$.description===cw&&(!h||F!==h[$])&&(p[$]&&Dn(p[$]),p[$]=Xn(()=>CE(n,()=>F))),O[$]=F}h=O}),m){var I=n;ou(()=>{var w=h;"defaultValue"in w&&Df(I,w.defaultValue),Pc(I,w.value,!0),kh(I)})}_=!0})}function Hg(n){return n[cc]??(n[cc]={[Bg]:n.nodeName.includes("-"),[zg]:n.namespaceURI===Wm})}var Mf=new Map;function Wg(n){var e=n.getAttribute("is")||n.nodeName,t=Mf.get(e);if(t)return t;Mf.set(e,t=new Set);for(var r,i=n,s=Element.prototype;s!==i;){r=Ky(i);for(var a in r)r[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&t.add(a);i=$m(i)}return t}function st(n,e,t=e){var r=new WeakSet;pd(n,"input",async i=>{var s=i?n.defaultValue:n.value;if(s=Qu(n)?Yu(s):s,t(s),ae!==null&&r.add(ae),await eE(),s!==(s=e())){var a=n.selectionStart,l=n.selectionEnd,c=n.value.length;if(n.value=s??"",l!==null){var h=n.value.length;a===l&&l===c&&h>c?(n.selectionStart=h,n.selectionEnd=h):(n.selectionStart=a,n.selectionEnd=Math.min(l,h))}}}),au(e)==null&&n.value&&(t(Qu(n)?Yu(n.value):n.value),ae!==null&&r.add(ae)),yd(()=>{var i=e();if(n===document.activeElement){var s=ae;if(r.has(s))return}Qu(n)&&i===Yu(n.value)||n.type==="date"&&!i&&!n.value||i!==n.value&&(n.value=i??"")})}function Jl(n,e,t=e){pd(n,"change",r=>{var i=r?n.defaultChecked:n.checked;t(i)}),au(e)==null&&t(n.checked),yd(()=>{var r=e();n.checked=!!r})}function Qu(n){var e=n.type;return e==="number"||e==="range"}function Yu(n){return n===""?null:+n}const UE={get(n,e){if(!n.exclude.has(e))return n.props[e]},set(n,e){return!1},getOwnPropertyDescriptor(n,e){if(!n.exclude.has(e)&&e in n.props)return{enumerable:!0,configurable:!0,value:n.props[e]}},has(n,e){return n.exclude.has(e)?!1:e in n.props},ownKeys(n){return Reflect.ownKeys(n.props).filter(e=>!n.exclude.has(e))}};function St(n,e,t){return new Proxy({props:n,exclude:e},UE)}const $E={get(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(ba(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r)return r[e]}},set(n,e,t){let r=n.props.length;for(;r--;){let i=n.props[r];ba(i)&&(i=i());const s=Gs(i,e);if(s&&s.set)return s.set(t),!0}return!1},getOwnPropertyDescriptor(n,e){let t=n.props.length;for(;t--;){let r=n.props[t];if(ba(r)&&(r=r()),typeof r=="object"&&r!==null&&e in r){const i=Gs(r,e);return i&&!i.configurable&&(i.configurable=!0),i}}},has(n,e){if(e===Co||e===ew)return!1;for(let t of n.props)if(ba(t)&&(t=t()),t!=null&&e in t)return!0;return!1},ownKeys(n){const e=[];for(let t of n.props)if(ba(t)&&(t=t()),!!t){for(const r in t)e.includes(r)||e.push(r);for(const r of Object.getOwnPropertySymbols(t))e.includes(r)||e.push(r)}return e}};function Mt(...n){return new Proxy({props:n},$E)}function Ai(n,e,t,r){var i=void 0,s=()=>(i??(i=iu(r)),f(i)),a;a=n[e],a===void 0&&r!==void 0&&(a=s());var l;return l=()=>{var c=n[e];return c===void 0?s():c},l}function qE(n){Bn===null&&Ym(),Th(()=>{const e=au(n);if(typeof e=="function")return e})}const BE="modulepreload",zE=function(n){return"/"+n},xf={},jE=function(e,t,r){let i=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=a(t.map(h=>{if(h=zE(h),h in xf)return;xf[h]=!0;const p=h.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${m}`))return;const _=document.createElement("link");if(_.rel=p?"stylesheet":BE,p||(_.as="script"),_.crossOrigin="",_.href=h,c&&_.setAttribute("nonce",c),document.head.appendChild(_),p)return new Promise((I,w)=>{_.addEventListener("load",I),_.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function HE(n={}){const{immediate:e=!1,onNeedRefresh:t,onOfflineReady:r,onRegistered:i,onRegisteredSW:s,onRegisterError:a}=n;let l,c;const h=async(m=!0)=>{await c};async function p(){if("serviceWorker"in navigator){if(l=await jE(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/sw.js",{scope:"/",type:"classic"})).catch(m=>{a==null||a(m)}),!l)return;l.addEventListener("activated",m=>{(m.isUpdate||m.isExternal)&&window.location.reload()}),l.addEventListener("installed",m=>{m.isUpdate||r==null||r()}),l.register({immediate:e}).then(m=>{s?s("/sw.js",m):i==null||i(m)}).catch(m=>{a==null||a(m)})}}return c=p(),h}const WE="5";var Lm;typeof window<"u"&&((Lm=window.__svelte??(window.__svelte={})).v??(Lm.v=new Set)).add(WE);/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vs={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=(...n)=>n.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Ju(n){return n!=null}function GE(n,e={}){var _,I;const t=e.attributeNames??{},r=w=>t[w]??w,i=n.size??n.width??Vs.width,s=n.size??n.height??Vs.height,a=((_=n.aliases)==null?void 0:_.filter(w=>typeof w=="string"&&w.trim()!=="").map(w=>`lucide-${w}`))??[],l=[...n.name?[`lucide-${n.name}`]:[],...a],c=((I=e.className)==null?void 0:I.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?Nh(...c):Nh("lucide",...l,...c),p=e.absoluteStrokeWidth?Number(e.strokeWidth??Vs["stroke-width"])*Number(n.size??n.width??Vs.width)/Number(e.size??e.width??Vs.width):e.strokeWidth??Vs["stroke-width"];return["svg",{...Object.entries(Vs).reduce((w,[O,R])=>(w[r(O)]=R,w),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&Ju(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&Ju(e.width)&&{[r("width")]:e.width},..."height"in e&&Ju(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:p,...h&&{[r("class")]:h},[r("viewBox")]:`0 0 ${i} ${s}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},n.node.map(w=>{const[O,R,F]=w,$=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...R}:R;return F?[O,$,F]:[O,$]})]}/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=n=>{for(const e in n)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @file
 * @license @lucide/svelte v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=Symbol("lucide-context"),YE=()=>Rw(QE);var JE=new Set(["$$slots","$$events","$$legacy","color","size","width","height","strokeWidth","absoluteStrokeWidth","nonScalingStroke","iconNode","icon","class","children"]),XE=uE("<svg><!><!></svg>");function xt(n,e){hd(e,!0);const t=YE()??{},r=Ai(e,"color",19,()=>t.color??"currentColor"),i=Ai(e,"size",19,()=>t.size??24),s=Ai(e,"width",19,i),a=Ai(e,"height",19,i),l=Ai(e,"strokeWidth",19,()=>t.strokeWidth??2),c=Ai(e,"absoluteStrokeWidth",19,()=>t.absoluteStrokeWidth??!1),h=Ai(e,"nonScalingStroke",19,()=>t.nonScalingStroke??!1),p=Ai(e,"iconNode",19,()=>[]),m=Ai(e,"icon",19,()=>({node:p(),aliases:[],size:24})),_=St(e,JE),I=Pn(()=>!!e.children||KE(_)),w=Pn(()=>GE(m(),{color:r(),width:s(),height:a(),strokeWidth:l(),absoluteStrokeWidth:c(),nonScalingStroke:h(),className:Nh("lucide-icon",t.class),hasA11yProp:f(I),attributes:_})),O=Pn(()=>wf(f(w),3)),R=Pn(()=>f(O)[1]),F=Pn(()=>Xy(f(O)[2],()=>[],!0)),$=Pn(()=>({...f(R),class:[...f(R).class.split(" "),e.class]}));var z=XE();Vf(z,()=>({...f($)}));var re=A(z);Or(re,17,()=>f(F),fc,(G,b)=>{var v=Pn(()=>wf(f(b),2));let E=()=>f(v)[0],S=()=>f(v)[1];var C=Fg(),N=Yn(C);SE(N,E,!0,(T,Rt)=>{Vf(T,()=>({...S()}))}),H(G,C)});var me=y(re);bE(me,()=>e.children??ld),H(n,z),dd()}const Gg={name:"arrow-down-left",size:24,node:[["path",{d:"M17 7 7 17"}],["path",{d:"M17 17H7V7"}]]};Gg.node;var ZE=new Set(["$$slots","$$events","$$legacy"]);function Xl(n,e){let t=St(e,ZE);xt(n,Mt(()=>t,{get icon(){return Gg}}))}const Kg={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]};Kg.node;var eT=new Set(["$$slots","$$events","$$legacy"]);function Lf(n,e){let t=St(e,eT);xt(n,Mt(()=>t,{get icon(){return Kg}}))}const Qg={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]};Qg.node;var tT=new Set(["$$slots","$$events","$$legacy"]);function Zl(n,e){let t=St(e,tT);xt(n,Mt(()=>t,{get icon(){return Qg}}))}const Yg={name:"boxes",size:24,node:[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]};Yg.node;var nT=new Set(["$$slots","$$events","$$legacy"]);function _o(n,e){let t=St(e,nT);xt(n,Mt(()=>t,{get icon(){return Yg}}))}const Jg={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5"}]]};Jg.node;var rT=new Set(["$$slots","$$events","$$legacy"]);function Pa(n,e){let t=St(e,rT);xt(n,Mt(()=>t,{get icon(){return Jg}}))}const Xg={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6"}]]};Xg.node;var iT=new Set(["$$slots","$$events","$$legacy"]);function Xu(n,e){let t=St(e,iT);xt(n,Mt(()=>t,{get icon(){return Xg}}))}const Zg={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]],aliases:["alert-circle","circle-alert"]};Zg.node;var sT=new Set(["$$slots","$$events","$$legacy"]);function Zu(n,e){let t=St(e,sT);xt(n,Mt(()=>t,{get icon(){return Zg}}))}const e_={name:"clipboard-list",size:24,node:[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]]};e_.node;var oT=new Set(["$$slots","$$events","$$legacy"]);function Ff(n,e){let t=St(e,oT);xt(n,Mt(()=>t,{get icon(){return e_}}))}const t_={name:"lock-keyhole",size:24,node:[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]};t_.node;var aT=new Set(["$$slots","$$events","$$legacy"]);function eh(n,e){let t=St(e,aT);xt(n,Mt(()=>t,{get icon(){return t_}}))}const n_={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]]};n_.node;var lT=new Set(["$$slots","$$events","$$legacy"]);function th(n,e){let t=St(e,lT);xt(n,Mt(()=>t,{get icon(){return n_}}))}const r_={name:"minus",size:24,node:[["path",{d:"M5 12h14"}]]};r_.node;var cT=new Set(["$$slots","$$events","$$legacy"]);function Uf(n,e){let t=St(e,cT);xt(n,Mt(()=>t,{get icon(){return r_}}))}const i_={name:"package-plus",size:24,node:[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]]};i_.node;var uT=new Set(["$$slots","$$events","$$legacy"]);function ka(n,e){let t=St(e,uT);xt(n,Mt(()=>t,{get icon(){return i_}}))}const s_={name:"plus",size:24,node:[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]};s_.node;var hT=new Set(["$$slots","$$events","$$legacy"]);function vo(n,e){let t=St(e,hT);xt(n,Mt(()=>t,{get icon(){return s_}}))}const o_={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]};o_.node;var dT=new Set(["$$slots","$$events","$$legacy"]);function ec(n,e){let t=St(e,dT);xt(n,Mt(()=>t,{get icon(){return o_}}))}const a_={name:"settings-2",size:24,node:[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]};a_.node;var fT=new Set(["$$slots","$$events","$$legacy"]);function yo(n,e){let t=St(e,fT);xt(n,Mt(()=>t,{get icon(){return a_}}))}const l_={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]};l_.node;var pT=new Set(["$$slots","$$events","$$legacy"]);function mT(n,e){let t=St(e,pT);xt(n,Mt(()=>t,{get icon(){return l_}}))}const c_={name:"trash",size:24,node:[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],aliases:["trash-2"]};c_.node;var gT=new Set(["$$slots","$$events","$$legacy"]);function Ms(n,e){let t=St(e,gT);xt(n,Mt(()=>t,{get icon(){return c_}}))}const u_={name:"upload",size:24,node:[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]]};u_.node;var _T=new Set(["$$slots","$$events","$$legacy"]);function vT(n,e){let t=St(e,_T);xt(n,Mt(()=>t,{get icon(){return u_}}))}const h_={name:"user-round",size:24,node:[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]],aliases:["user-2"]};h_.node;var yT=new Set(["$$slots","$$events","$$legacy"]);function wT(n,e){let t=St(e,yT);xt(n,Mt(()=>t,{get icon(){return h_}}))}const d_={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]]};d_.node;var ET=new Set(["$$slots","$$events","$$legacy"]);function TT(n,e){let t=St(e,ET);xt(n,Mt(()=>t,{get icon(){return d_}}))}const f_={name:"warehouse",size:24,node:[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]]};f_.node;var IT=new Set(["$$slots","$$events","$$legacy"]);function wo(n,e){let t=St(e,IT);xt(n,Mt(()=>t,{get icon(){return f_}}))}const p_={name:"wrench",size:24,node:[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]]};p_.node;var AT=new Set(["$$slots","$$events","$$legacy"]);function bT(n,e){let t=St(e,AT);xt(n,Mt(()=>t,{get icon(){return p_}}))}const m_={name:"x",size:24,node:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]};m_.node;var ST=new Set(["$$slots","$$events","$$legacy"]);function xs(n,e){let t=St(e,ST);xt(n,Mt(()=>t,{get icon(){return m_}}))}const RT=()=>{};var $f={};/**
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
 */const g_=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},CT=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],l=n[t++],c=((i&7)<<18|(s&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Id={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,l=a?n[i+1]:0,c=i+2<n.length,h=c?n[i+2]:0,p=s>>2,m=(s&3)<<4|l>>4;let _=(l&15)<<2|h>>6,I=h&63;c||(I=64,a||(_=64)),r.push(t[p],t[m],t[_],t[I])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(g_(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):CT(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const h=i<n.length?t[n.charAt(i)]:64;++i;const m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||h==null||m==null)throw new PT;const _=s<<2|l>>4;if(r.push(_),h!==64){const I=l<<4&240|h>>2;if(r.push(I),m!==64){const w=h<<6&192|m;r.push(w)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class PT extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const kT=function(n){const e=g_(n);return Id.encodeByteArray(e,!0)},__=function(n){return kT(n).replace(/\./g,"")},v_=function(n){try{return Id.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function NT(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const DT=()=>NT().__FIREBASE_DEFAULTS__,OT=()=>{if(typeof process>"u"||typeof $f>"u")return;const n=$f.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},VT=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&v_(n[1]);return e&&JSON.parse(e)},lu=()=>{try{return RT()||DT()||OT()||VT()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},MT=n=>{var e,t;return(t=(e=lu())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},y_=()=>{var n;return(n=lu())===null||n===void 0?void 0:n.config},w_=n=>{var e;return(e=lu())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Dh{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function aa(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function E_(n){return(await fetch(n,{credentials:"include"})).ok}const Ga={};function xT(){const n={prod:[],emulator:[]};for(const e of Object.keys(Ga))Ga[e]?n.emulator.push(e):n.prod.push(e);return n}function LT(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let qf=!1;function FT(n,e){if(typeof window>"u"||typeof document>"u"||!aa(window.location.host)||Ga[n]===e||Ga[n]||qf)return;Ga[n]=e;function t(_){return`__firebase__banner__${_}`}const r="__firebase__banner",s=xT().prod.length>0;function a(){const _=document.getElementById(r);_&&_.remove()}function l(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function c(_,I){_.setAttribute("width","24"),_.setAttribute("id",I),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function h(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{qf=!0,a()},_}function p(_,I){_.setAttribute("id",I),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function m(){const _=LT(r),I=t("text"),w=document.getElementById(I)||document.createElement("span"),O=t("learnmore"),R=document.getElementById(O)||document.createElement("a"),F=t("preprendIcon"),$=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const z=_.element;l(z),p(R,O);const re=h();c($,F),z.append($,w,R,re),document.body.appendChild(z)}s?(w.innerText="Preview backend disconnected.",$.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,w.innerText="Preview backend running in this workspace."),w.setAttribute("id",I)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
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
 */function jn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function UT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(jn())}function $T(){var n;const e=(n=lu())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function qT(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function BT(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function zT(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function jT(){const n=jn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function HT(){return!$T()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function T_(){try{return typeof indexedDB=="object"}catch{return!1}}function WT(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}/**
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
 */const GT="FirebaseError";class Fi extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=GT,Object.setPrototypeOf(this,Fi.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,la.prototype.create)}}class la{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?KT(s,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new Fi(i,l,r)}}function KT(n,e){return n.replace(QT,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const QT=/\{\$([^}]+)}/g;function YT(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Zs(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(Bf(s)&&Bf(a)){if(!Zs(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function Bf(n){return n!==null&&typeof n=="object"}/**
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
 */function Al(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function La(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Fa(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function JT(n,e){const t=new XT(n,e);return t.subscribe.bind(t)}class XT{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");ZT(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=nh),i.error===void 0&&(i.error=nh),i.complete===void 0&&(i.complete=nh);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function ZT(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function nh(){}/**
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
 */function Ht(n){return n&&n._delegate?n._delegate:n}class Vi{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Ls="[DEFAULT]";/**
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
 */class eI{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Dh;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(nI(e))try{this.getOrInitializeService({instanceIdentifier:Ls})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Ls){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ls){return this.instances.has(e)}getOptions(e=Ls){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:tI(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Ls){return this.component?this.component.multipleInstances?e:Ls:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function tI(n){return n===Ls?void 0:n}function nI(n){return n.instantiationMode==="EAGER"}/**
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
 */class rI{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new eI(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Fe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Fe||(Fe={}));const iI={debug:Fe.DEBUG,verbose:Fe.VERBOSE,info:Fe.INFO,warn:Fe.WARN,error:Fe.ERROR,silent:Fe.SILENT},sI=Fe.INFO,oI={[Fe.DEBUG]:"log",[Fe.VERBOSE]:"log",[Fe.INFO]:"info",[Fe.WARN]:"warn",[Fe.ERROR]:"error"},aI=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=oI[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class cu{constructor(e){this.name=e,this._logLevel=sI,this._logHandler=aI,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Fe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?iI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Fe.DEBUG,...e),this._logHandler(this,Fe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Fe.VERBOSE,...e),this._logHandler(this,Fe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Fe.INFO,...e),this._logHandler(this,Fe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Fe.WARN,...e),this._logHandler(this,Fe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Fe.ERROR,...e),this._logHandler(this,Fe.ERROR,...e)}}const lI=(n,e)=>e.some(t=>n instanceof t);let zf,jf;function cI(){return zf||(zf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function uI(){return jf||(jf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const I_=new WeakMap,Oh=new WeakMap,A_=new WeakMap,rh=new WeakMap,Ad=new WeakMap;function hI(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(os(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&I_.set(t,n)}).catch(()=>{}),Ad.set(e,n),e}function dI(n){if(Oh.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Oh.set(n,e)}let Vh={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Oh.get(n);if(e==="objectStoreNames")return n.objectStoreNames||A_.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return os(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function fI(n){Vh=n(Vh)}function pI(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(ih(this),e,...t);return A_.set(r,e.sort?e.sort():[e]),os(r)}:uI().includes(n)?function(...e){return n.apply(ih(this),e),os(I_.get(this))}:function(...e){return os(n.apply(ih(this),e))}}function mI(n){return typeof n=="function"?pI(n):(n instanceof IDBTransaction&&dI(n),lI(n,cI())?new Proxy(n,Vh):n)}function os(n){if(n instanceof IDBRequest)return hI(n);if(rh.has(n))return rh.get(n);const e=mI(n);return e!==n&&(rh.set(n,e),Ad.set(e,n)),e}const ih=n=>Ad.get(n);function gI(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),l=os(a);return r&&a.addEventListener("upgradeneeded",c=>{r(os(a.result),c.oldVersion,c.newVersion,os(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),l}const _I=["get","getKey","getAll","getAllKeys","count"],vI=["put","add","delete","clear"],sh=new Map;function Hf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(sh.get(e))return sh.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=vI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||_I.includes(t)))return;const s=async function(a,...l){const c=this.transaction(a,i?"readwrite":"readonly");let h=c.store;return r&&(h=h.index(l.shift())),(await Promise.all([h[t](...l),i&&c.done]))[0]};return sh.set(e,s),s}fI(n=>({...n,get:(e,t,r)=>Hf(e,t)||n.get(e,t,r),has:(e,t)=>!!Hf(e,t)||n.has(e,t)}));/**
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
 */class yI{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(wI(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function wI(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Mh="@firebase/app",Wf="0.13.2";/**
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
 */const Mi=new cu("@firebase/app"),EI="@firebase/app-compat",TI="@firebase/analytics-compat",II="@firebase/analytics",AI="@firebase/app-check-compat",bI="@firebase/app-check",SI="@firebase/auth",RI="@firebase/auth-compat",CI="@firebase/database",PI="@firebase/data-connect",kI="@firebase/database-compat",NI="@firebase/functions",DI="@firebase/functions-compat",OI="@firebase/installations",VI="@firebase/installations-compat",MI="@firebase/messaging",xI="@firebase/messaging-compat",LI="@firebase/performance",FI="@firebase/performance-compat",UI="@firebase/remote-config",$I="@firebase/remote-config-compat",qI="@firebase/storage",BI="@firebase/storage-compat",zI="@firebase/firestore",jI="@firebase/ai",HI="@firebase/firestore-compat",WI="firebase",GI="11.10.0";/**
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
 */const xh="[DEFAULT]",KI={[Mh]:"fire-core",[EI]:"fire-core-compat",[II]:"fire-analytics",[TI]:"fire-analytics-compat",[bI]:"fire-app-check",[AI]:"fire-app-check-compat",[SI]:"fire-auth",[RI]:"fire-auth-compat",[CI]:"fire-rtdb",[PI]:"fire-data-connect",[kI]:"fire-rtdb-compat",[NI]:"fire-fn",[DI]:"fire-fn-compat",[OI]:"fire-iid",[VI]:"fire-iid-compat",[MI]:"fire-fcm",[xI]:"fire-fcm-compat",[LI]:"fire-perf",[FI]:"fire-perf-compat",[UI]:"fire-rc",[$I]:"fire-rc-compat",[qI]:"fire-gcs",[BI]:"fire-gcs-compat",[zI]:"fire-fst",[HI]:"fire-fst-compat",[jI]:"fire-vertex","fire-js":"fire-js",[WI]:"fire-js-all"};/**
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
 */const nl=new Map,QI=new Map,Lh=new Map;function Gf(n,e){try{n.container.addComponent(e)}catch(t){Mi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function ps(n){const e=n.name;if(Lh.has(e))return Mi.debug(`There were multiple attempts to register component ${e}.`),!1;Lh.set(e,n);for(const t of nl.values())Gf(t,n);for(const t of QI.values())Gf(t,n);return!0}function bd(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ar(n){return n==null?!1:n.settings!==void 0}/**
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
 */const YI={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},as=new la("app","Firebase",YI);/**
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
 */class JI{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Vi("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw as.create("app-deleted",{appName:this._name})}}/**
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
 */const ca=GI;function Sd(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:xh,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw as.create("bad-app-name",{appName:String(i)});if(t||(t=y_()),!t)throw as.create("no-options");const s=nl.get(i);if(s){if(Zs(t,s.options)&&Zs(r,s.config))return s;throw as.create("duplicate-app",{appName:i})}const a=new rI(i);for(const c of Lh.values())a.addComponent(c);const l=new JI(t,r,a);return nl.set(i,l),l}function b_(n=xh){const e=nl.get(n);if(!e&&n===xh&&y_())return Sd();if(!e)throw as.create("no-app",{appName:n});return e}function S_(){return Array.from(nl.values())}function Ni(n,e,t){var r;let i=(r=KI[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Mi.warn(l.join(" "));return}ps(new Vi(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const XI="firebase-heartbeat-database",ZI=1,rl="firebase-heartbeat-store";let oh=null;function R_(){return oh||(oh=gI(XI,ZI,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(rl)}catch(t){console.warn(t)}}}}).catch(n=>{throw as.create("idb-open",{originalErrorMessage:n.message})})),oh}async function eA(n){try{const t=(await R_()).transaction(rl),r=await t.objectStore(rl).get(C_(n));return await t.done,r}catch(e){if(e instanceof Fi)Mi.warn(e.message);else{const t=as.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Mi.warn(t.message)}}}async function Kf(n,e){try{const r=(await R_()).transaction(rl,"readwrite");await r.objectStore(rl).put(e,C_(n)),await r.done}catch(t){if(t instanceof Fi)Mi.warn(t.message);else{const r=as.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Mi.warn(r.message)}}}function C_(n){return`${n.name}!${n.options.appId}`}/**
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
 */const tA=1024,nA=30;class rA{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new sA(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Qf();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>nA){const a=oA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Mi.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Qf(),{heartbeatsToSend:r,unsentEntries:i}=iA(this._heartbeatsCache.heartbeats),s=__(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Mi.warn(t),""}}}function Qf(){return new Date().toISOString().substring(0,10)}function iA(n,e=tA){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Yf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Yf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class sA{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return T_()?WT().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await eA(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Kf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Kf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Yf(n){return __(JSON.stringify({version:2,heartbeats:n})).length}function oA(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function aA(n){ps(new Vi("platform-logger",e=>new yI(e),"PRIVATE")),ps(new Vi("heartbeat",e=>new rA(e),"PRIVATE")),Ni(Mh,Wf,n),Ni(Mh,Wf,"esm2017"),Ni("fire-js","")}aA("");function Rd(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function P_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const lA=P_,k_=new la("auth","Firebase",P_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kc=new cu("@firebase/auth");function cA(n,...e){kc.logLevel<=Fe.WARN&&kc.warn(`Auth (${ca}): ${n}`,...e)}function pc(n,...e){kc.logLevel<=Fe.ERROR&&kc.error(`Auth (${ca}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Br(n,...e){throw Cd(n,...e)}function si(n,...e){return Cd(n,...e)}function N_(n,e,t){const r=Object.assign(Object.assign({},lA()),{[e]:t});return new la("auth","Firebase",r).create(e,{appName:n.name})}function Di(n){return N_(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Cd(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return k_.create(n,...e)}function pe(n,e,...t){if(!n)throw Cd(e,...t)}function Ci(n){const e="INTERNAL ASSERTION FAILED: "+n;throw pc(e),new Error(e)}function xi(n,e){n||Ci(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function uA(){return Jf()==="http:"||Jf()==="https:"}function Jf(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hA(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(uA()||BT()||"connection"in navigator)?navigator.onLine:!0}function dA(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bl{constructor(e,t){this.shortDelay=e,this.longDelay=t,xi(t>e,"Short delay should be less than long delay!"),this.isMobile=UT()||zT()}get(){return hA()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pd(n,e){xi(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D_{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ci("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ci("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ci("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fA={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pA=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],mA=new bl(3e4,6e4);function Ui(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function $i(n,e,t,r,i={}){return O_(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});const l=Al(Object.assign({key:n.config.apiKey},a)).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const h=Object.assign({method:e,headers:c},s);return qT()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&aa(n.emulatorConfig.host)&&(h.credentials="include"),D_.fetch()(await V_(n,n.config.apiHost,t,l),h)})}async function O_(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},fA),e);try{const i=new _A(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw tc(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const l=s.ok?a.errorMessage:a.error.message,[c,h]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw tc(n,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw tc(n,"email-already-in-use",a);if(c==="USER_DISABLED")throw tc(n,"user-disabled",a);const p=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw N_(n,p,h);Br(n,p)}}catch(i){if(i instanceof Fi)throw i;Br(n,"network-request-failed",{message:String(i)})}}async function Sl(n,e,t,r,i={}){const s=await $i(n,e,t,r,i);return"mfaPendingCredential"in s&&Br(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function V_(n,e,t,r){const i=`${e}${t}?${r}`,s=n,a=s.config.emulator?Pd(n.config,i):`${n.config.apiScheme}://${i}`;return pA.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function gA(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class _A{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(si(this.auth,"network-request-failed")),mA.get())})}}function tc(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const i=si(n,e,r);return i.customData._tokenResponse=t,i}function Xf(n){return n!==void 0&&n.enterprise!==void 0}class vA{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return gA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function yA(n,e){return $i(n,"GET","/v2/recaptchaConfig",Ui(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wA(n,e){return $i(n,"POST","/v1/accounts:delete",e)}async function Nc(n,e){return $i(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ka(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function EA(n,e=!1){const t=Ht(n),r=await t.getIdToken(e),i=kd(r);pe(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:Ka(ah(i.auth_time)),issuedAtTime:Ka(ah(i.iat)),expirationTime:Ka(ah(i.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function ah(n){return Number(n)*1e3}function kd(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return pc("JWT malformed, contained fewer than 3 sections"),null;try{const i=v_(t);return i?JSON.parse(i):(pc("Failed to decode base64 JWT payload"),null)}catch(i){return pc("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Zf(n){const e=kd(n);return pe(e,"internal-error"),pe(typeof e.exp<"u","internal-error"),pe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function il(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Fi&&TA(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function TA({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IA{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uh{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ka(this.lastLoginAt),this.creationTime=Ka(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Dc(n){var e;const t=n.auth,r=await n.getIdToken(),i=await il(n,Nc(t,{idToken:r}));pe(i==null?void 0:i.users.length,t,"internal-error");const s=i.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?M_(s.providerUserInfo):[],l=bA(n.providerData,a),c=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(l!=null&&l.length),p=c?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new Uh(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(n,m)}async function AA(n){const e=Ht(n);await Dc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function bA(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function M_(n){return n.map(e=>{var{providerId:t}=e,r=Rd(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function SA(n,e){const t=await O_(n,{},async()=>{const r=Al({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await V_(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:r};return n.emulatorConfig&&aa(n.emulatorConfig.host)&&(c.credentials="include"),D_.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function RA(n,e){return $i(n,"POST","/v2/accounts:revokeToken",Ui(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ko{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){pe(e.idToken,"internal-error"),pe(typeof e.idToken<"u","internal-error"),pe(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Zf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){pe(e.length!==0,"internal-error");const t=Zf(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(pe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:i,expiresIn:s}=await SA(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new ko;return r&&(pe(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(pe(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(pe(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ko,this.toJSON())}_performRefresh(){return Ci("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qi(n,e){pe(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Fr{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Rd(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new IA(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Uh(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await il(this,this.stsTokenManager.getToken(this.auth,e));return pe(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return EA(this,e)}reload(){return AA(this)}_assign(e){this!==e&&(pe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Fr(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){pe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Dc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ar(this.auth.app))return Promise.reject(Di(this.auth));const e=await this.getIdToken();return await il(this,wA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,l,c,h,p;const m=(r=t.displayName)!==null&&r!==void 0?r:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,I=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,w=(a=t.photoURL)!==null&&a!==void 0?a:void 0,O=(l=t.tenantId)!==null&&l!==void 0?l:void 0,R=(c=t._redirectEventId)!==null&&c!==void 0?c:void 0,F=(h=t.createdAt)!==null&&h!==void 0?h:void 0,$=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:z,emailVerified:re,isAnonymous:me,providerData:G,stsTokenManager:b}=t;pe(z&&b,e,"internal-error");const v=ko.fromJSON(this.name,b);pe(typeof z=="string",e,"internal-error"),Qi(m,e.name),Qi(_,e.name),pe(typeof re=="boolean",e,"internal-error"),pe(typeof me=="boolean",e,"internal-error"),Qi(I,e.name),Qi(w,e.name),Qi(O,e.name),Qi(R,e.name),Qi(F,e.name),Qi($,e.name);const E=new Fr({uid:z,auth:e,email:_,emailVerified:re,displayName:m,isAnonymous:me,photoURL:w,phoneNumber:I,tenantId:O,stsTokenManager:v,createdAt:F,lastLoginAt:$});return G&&Array.isArray(G)&&(E.providerData=G.map(S=>Object.assign({},S))),R&&(E._redirectEventId=R),E}static async _fromIdTokenResponse(e,t,r=!1){const i=new ko;i.updateFromServerResponse(t);const s=new Fr({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Dc(s),s}static async _fromGetAccountInfoResponse(e,t,r){const i=t.users[0];pe(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?M_(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new ko;l.updateFromIdToken(r);const c=new Fr({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Uh(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(c,h),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ep=new Map;function Pi(n){xi(n instanceof Function,"Expected a class definition");let e=ep.get(n);return e?(xi(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,ep.set(n,e),e)}/**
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
 */class x_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}x_.type="NONE";const tp=x_;/**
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
 */function mc(n,e,t){return`firebase:${n}:${e}:${t}`}class No{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=mc(this.userKey,i.apiKey,s),this.fullPersistenceKey=mc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Nc(this.auth,{idToken:e}).catch(()=>{});return t?Fr._fromGetAccountInfoResponse(this.auth,t,e):null}return Fr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new No(Pi(tp),e,r);const i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h);let s=i[0]||Pi(tp);const a=mc(r,e.config.apiKey,e.name);let l=null;for(const h of t)try{const p=await h._get(a);if(p){let m;if(typeof p=="string"){const _=await Nc(e,{idToken:p}).catch(()=>{});if(!_)break;m=await Fr._fromGetAccountInfoResponse(e,_,p)}else m=Fr._fromJSON(e,p);h!==s&&(l=m),s=h;break}}catch{}const c=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!c.length?new No(s,e,r):(s=c[0],l&&await s._set(a,l.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new No(s,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function np(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if($_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(L_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(B_(e))return"Blackberry";if(z_(e))return"Webos";if(F_(e))return"Safari";if((e.includes("chrome/")||U_(e))&&!e.includes("edge/"))return"Chrome";if(q_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function L_(n=jn()){return/firefox\//i.test(n)}function F_(n=jn()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function U_(n=jn()){return/crios\//i.test(n)}function $_(n=jn()){return/iemobile/i.test(n)}function q_(n=jn()){return/android/i.test(n)}function B_(n=jn()){return/blackberry/i.test(n)}function z_(n=jn()){return/webos/i.test(n)}function Nd(n=jn()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function CA(n=jn()){var e;return Nd(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function PA(){return jT()&&document.documentMode===10}function j_(n=jn()){return Nd(n)||q_(n)||z_(n)||B_(n)||/windows phone/i.test(n)||$_(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H_(n,e=[]){let t;switch(n){case"Browser":t=np(jn());break;case"Worker":t=`${np(jn())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ca}/${r}`}/**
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
 */class kA{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=s=>new Promise((a,l)=>{try{const c=e(s);a(c)}catch(c){l(c)}});r.onAbort=t,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function NA(n,e={}){return $i(n,"GET","/v2/passwordPolicy",Ui(n,e))}/**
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
 */const DA=6;class OA{constructor(e){var t,r,i,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:DA,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(t=c.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(s=c.containsUppercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(a=c.containsNumericCharacter)!==null&&a!==void 0?a:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VA{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new rp(this),this.idTokenSubscription=new rp(this),this.beforeStateQueue=new kA(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=k_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Pi(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await No.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Nc(this,{idToken:e}),r=await Fr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ar(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return pe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Dc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=dA()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ar(this.app))return Promise.reject(Di(this));const t=e?Ht(e):null;return t&&pe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&pe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ar(this.app)?Promise.reject(Di(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ar(this.app)?Promise.reject(Di(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Pi(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await NA(this),t=new OA(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new la("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await RA(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Pi(e)||this._popupRedirectResolver;pe(t,this,"argument-error"),this.redirectPersistenceManager=await No.create(this,[Pi(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(pe(l,this,"internal-error"),l.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,r,i);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return pe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=H_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Ar(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&cA(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function Es(n){return Ht(n)}class rp{constructor(e){this.auth=e,this.observer=null,this.addObserver=JT(t=>this.observer=t)}get next(){return pe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let uu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function MA(n){uu=n}function W_(n){return uu.loadJS(n)}function xA(){return uu.recaptchaEnterpriseScript}function LA(){return uu.gapiScript}function FA(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class UA{constructor(){this.enterprise=new $A}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class $A{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const qA="recaptcha-enterprise",G_="NO_RECAPTCHA";class BA{constructor(e){this.type=qA,this.auth=Es(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,l)=>{yA(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const h=new vA(c);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(c=>{l(c)})})}function i(s,a,l){const c=window.grecaptcha;Xf(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(G_)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new UA().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(l=>{if(!t&&Xf(window.grecaptcha))i(l,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=xA();c.length!==0&&(c+=l),W_(c).then(()=>{i(l,s,a)}).catch(h=>{a(h)})}}).catch(l=>{a(l)})})}}async function ip(n,e,t,r=!1,i=!1){const s=new BA(n);let a;if(i)a=G_;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,h=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Oc(n,e,t,r,i){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await ip(n,e,t,t==="getOobCode");return r(n,a)}else return r(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await ip(n,e,t,t==="getOobCode");return r(n,l)}else return Promise.reject(a)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zA(n,e){const t=bd(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(Zs(s,e??{}))return i;Br(i,"already-initialized")}return t.initialize({options:e})}function jA(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Pi);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function HA(n,e,t){const r=Es(n);pe(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=K_(e),{host:a,port:l}=WA(e),c=l===null?"":`:${l}`,h={url:`${s}//${a}${c}/`},p=Object.freeze({host:a,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){pe(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),pe(Zs(h,r.config.emulator)&&Zs(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,aa(a)?(E_(`${s}//${a}${c}`),FT("Auth",!0)):GA()}function K_(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function WA(n){const e=K_(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:sp(r.substr(s.length+1))}}else{const[s,a]=r.split(":");return{host:s,port:sp(a)}}}function sp(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function GA(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dd{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ci("not implemented")}_getIdTokenResponse(e){return Ci("not implemented")}_linkToIdToken(e,t){return Ci("not implemented")}_getReauthenticationResolver(e){return Ci("not implemented")}}async function KA(n,e){return $i(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QA(n,e){return Sl(n,"POST","/v1/accounts:signInWithPassword",Ui(n,e))}async function YA(n,e){return $i(n,"POST","/v1/accounts:sendOobCode",Ui(n,e))}async function JA(n,e){return YA(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function XA(n,e){return Sl(n,"POST","/v1/accounts:signInWithEmailLink",Ui(n,e))}async function ZA(n,e){return Sl(n,"POST","/v1/accounts:signInWithEmailLink",Ui(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sl extends Dd{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new sl(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new sl(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Oc(e,t,"signInWithPassword",QA);case"emailLink":return XA(e,{email:this._email,oobCode:this._password});default:Br(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Oc(e,r,"signUpPassword",KA);case"emailLink":return ZA(e,{idToken:t,email:this._email,oobCode:this._password});default:Br(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Do(n,e){return Sl(n,"POST","/v1/accounts:signInWithIdp",Ui(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eb="http://localhost";class eo extends Dd{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new eo(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Br("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Rd(t,["providerId","signInMethod"]);if(!r||!i)return null;const a=new eo(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return Do(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,Do(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Do(e,t)}buildRequest(){const e={requestUri:eb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Al(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tb(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function nb(n){const e=La(Fa(n)).link,t=e?La(Fa(e)).deep_link_id:null,r=La(Fa(n)).deep_link_id;return(r?La(Fa(r)).link:null)||r||t||e||n}class Od{constructor(e){var t,r,i,s,a,l;const c=La(Fa(e)),h=(t=c.apiKey)!==null&&t!==void 0?t:null,p=(r=c.oobCode)!==null&&r!==void 0?r:null,m=tb((i=c.mode)!==null&&i!==void 0?i:null);pe(h&&p&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=p,this.continueUrl=(s=c.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=c.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=c.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=nb(e);try{return new Od(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ua{constructor(){this.providerId=ua.PROVIDER_ID}static credential(e,t){return sl._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Od.parseLink(t);return pe(r,"argument-error"),sl._fromEmailAndCode(e,r.code,r.tenantId)}}ua.PROVIDER_ID="password";ua.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ua.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Rl extends Q_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ji extends Rl{constructor(){super("facebook.com")}static credential(e){return eo._fromParams({providerId:Ji.PROVIDER_ID,signInMethod:Ji.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ji.credentialFromTaggedObject(e)}static credentialFromError(e){return Ji.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ji.credential(e.oauthAccessToken)}catch{return null}}}Ji.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ji.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xi extends Rl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return eo._fromParams({providerId:Xi.PROVIDER_ID,signInMethod:Xi.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Xi.credentialFromTaggedObject(e)}static credentialFromError(e){return Xi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Xi.credential(t,r)}catch{return null}}}Xi.GOOGLE_SIGN_IN_METHOD="google.com";Xi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zi extends Rl{constructor(){super("github.com")}static credential(e){return eo._fromParams({providerId:Zi.PROVIDER_ID,signInMethod:Zi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Zi.credentialFromTaggedObject(e)}static credentialFromError(e){return Zi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Zi.credential(e.oauthAccessToken)}catch{return null}}}Zi.GITHUB_SIGN_IN_METHOD="github.com";Zi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class es extends Rl{constructor(){super("twitter.com")}static credential(e,t){return eo._fromParams({providerId:es.PROVIDER_ID,signInMethod:es.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return es.credentialFromTaggedObject(e)}static credentialFromError(e){return es.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return es.credential(t,r)}catch{return null}}}es.TWITTER_SIGN_IN_METHOD="twitter.com";es.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rb(n,e){return Sl(n,"POST","/v1/accounts:signUp",Ui(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class to{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){const s=await Fr._fromIdTokenResponse(e,r,i),a=op(r);return new to({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const i=op(r);return new to({user:e,providerId:i,_tokenResponse:r,operationType:t})}}function op(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vc extends Fi{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,Vc.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new Vc(e,t,r,i)}}function Y_(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Vc._fromErrorAndOperation(n,s,e,r):s})}async function ib(n,e,t=!1){const r=await il(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return to._forOperation(n,"link",r)}/**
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
 */async function sb(n,e,t=!1){const{auth:r}=n;if(Ar(r.app))return Promise.reject(Di(r));const i="reauthenticate";try{const s=await il(n,Y_(r,i,e,n),t);pe(s.idToken,r,"internal-error");const a=kd(s.idToken);pe(a,r,"internal-error");const{sub:l}=a;return pe(n.uid===l,r,"user-mismatch"),to._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Br(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function J_(n,e,t=!1){if(Ar(n.app))return Promise.reject(Di(n));const r="signIn",i=await Y_(n,r,e),s=await to._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function ob(n,e){return J_(Es(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function X_(n){const e=Es(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function ab(n,e,t){const r=Es(n);await Oc(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",JA)}async function lb(n,e,t){if(Ar(n.app))return Promise.reject(Di(n));const r=Es(n),a=await Oc(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",rb).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&X_(n),c}),l=await to._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(l.user),l}function Z_(n,e,t){return Ar(n.app)?Promise.reject(Di(n)):ob(Ht(n),ua.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&X_(n),r})}function cb(n,e,t,r){return Ht(n).onIdTokenChanged(e,t,r)}function ub(n,e,t){return Ht(n).beforeAuthStateChanged(e,t)}function hb(n,e,t,r){return Ht(n).onAuthStateChanged(e,t,r)}function ev(n){return Ht(n).signOut()}async function db(n){return Ht(n).delete()}const Mc="__sak";/**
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
 */class tv{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Mc,"1"),this.storage.removeItem(Mc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fb=1e3,pb=10;class nv extends tv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=j_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,c)=>{this.notifyListeners(a,c)});return}const r=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);PA()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,pb):i()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},fb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}nv.type="LOCAL";const mb=nv;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rv extends tv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}rv.type="SESSION";const iv=rv;/**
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
 */function gb(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class hu{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const r=new hu(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(a).map(async h=>h(t.origin,s)),c=await gb(l);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}hu.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vd(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class _b{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((l,c)=>{const h=Vd("",20);i.port1.start();const p=setTimeout(()=>{c(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(m){const _=m;if(_.data.eventId===h)switch(_.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(_.data.response);break;default:clearTimeout(p),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oi(){return window}function vb(n){oi().location.href=n}/**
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
 */function sv(){return typeof oi().WorkerGlobalScope<"u"&&typeof oi().importScripts=="function"}async function yb(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function wb(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Eb(){return sv()?self:null}/**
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
 */const ov="firebaseLocalStorageDb",Tb=1,xc="firebaseLocalStorage",av="fbase_key";class Cl{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function du(n,e){return n.transaction([xc],e?"readwrite":"readonly").objectStore(xc)}function Ib(){const n=indexedDB.deleteDatabase(ov);return new Cl(n).toPromise()}function $h(){const n=indexedDB.open(ov,Tb);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(xc,{keyPath:av})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(xc)?e(r):(r.close(),await Ib(),e(await $h()))})})}async function ap(n,e,t){const r=du(n,!0).put({[av]:e,value:t});return new Cl(r).toPromise()}async function Ab(n,e){const t=du(n,!1).get(e),r=await new Cl(t).toPromise();return r===void 0?null:r.value}function lp(n,e){const t=du(n,!0).delete(e);return new Cl(t).toPromise()}const bb=800,Sb=3;class lv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await $h(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>Sb)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return sv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=hu._getInstance(Eb()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await yb(),!this.activeServiceWorker)return;this.sender=new _b(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||wb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await $h();return await ap(e,Mc,"1"),await lp(e,Mc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>ap(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>Ab(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>lp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=du(i,!1).getAll();return new Cl(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),bb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}lv.type="LOCAL";const Rb=lv;new bl(3e4,6e4);/**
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
 */function Cb(n,e){return e?Pi(e):(pe(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Md extends Dd{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Do(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Do(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Do(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Pb(n){return J_(n.auth,new Md(n),n.bypassAuthState)}function kb(n){const{auth:e,user:t}=n;return pe(t,e,"internal-error"),sb(t,new Md(n),n.bypassAuthState)}async function Nb(n){const{auth:e,user:t}=n;return pe(t,e,"internal-error"),ib(t,new Md(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cv{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:l}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Pb;case"linkViaPopup":case"linkViaRedirect":return Nb;case"reauthViaPopup":case"reauthViaRedirect":return kb;default:Br(this.auth,"internal-error")}}resolve(e){xi(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){xi(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Db=new bl(2e3,1e4);class bo extends cv{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,bo.currentPopupAction&&bo.currentPopupAction.cancel(),bo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return pe(e,this.auth,"internal-error"),e}async onExecution(){xi(this.filter.length===1,"Popup operations only handle one event");const e=Vd();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(si(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(si(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,bo.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(si(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Db.get())};e()}}bo.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ob="pendingRedirect",gc=new Map;class Vb extends cv{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=gc.get(this.auth._key());if(!e){try{const r=await Mb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}gc.set(this.auth._key(),e)}return this.bypassAuthState||gc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Mb(n,e){const t=Fb(e),r=Lb(n);if(!await r._isAvailable())return!1;const i=await r._get(t)==="true";return await r._remove(t),i}function xb(n,e){gc.set(n._key(),e)}function Lb(n){return Pi(n._redirectPersistence)}function Fb(n){return mc(Ob,n.config.apiKey,n.name)}async function Ub(n,e,t=!1){if(Ar(n.app))return Promise.reject(Di(n));const r=Es(n),i=Cb(r,e),a=await new Vb(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $b=600*1e3;class qb{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Bb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!uv(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(si(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=$b&&this.cachedEventUids.clear(),this.cachedEventUids.has(cp(e))}saveEventToCache(e){this.cachedEventUids.add(cp(e)),this.lastProcessedEventTime=Date.now()}}function cp(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function uv({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Bb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return uv(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zb(n,e={}){return $i(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Hb=/^https?/;async function Wb(n){if(n.config.emulator)return;const{authorizedDomains:e}=await zb(n);for(const t of e)try{if(Gb(t))return}catch{}Br(n,"unauthorized-domain")}function Gb(n){const e=Fh(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!Hb.test(t))return!1;if(jb.test(n))return r===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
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
 */const Kb=new bl(3e4,6e4);function up(){const n=oi().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Qb(n){return new Promise((e,t)=>{var r,i,s;function a(){up(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{up(),t(si(n,"network-request-failed"))},timeout:Kb.get()})}if(!((i=(r=oi().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=oi().gapi)===null||s===void 0)&&s.load)a();else{const l=FA("iframefcb");return oi()[l]=()=>{gapi.load?a():t(si(n,"network-request-failed"))},W_(`${LA()}?onload=${l}`).catch(c=>t(c))}}).catch(e=>{throw _c=null,e})}let _c=null;function Yb(n){return _c=_c||Qb(n),_c}/**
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
 */const Jb=new bl(5e3,15e3),Xb="__/auth/iframe",Zb="emulator/auth/iframe",e0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},t0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function n0(n){const e=n.config;pe(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Pd(e,Zb):`https://${n.config.authDomain}/${Xb}`,r={apiKey:e.apiKey,appName:n.name,v:ca},i=t0.get(n.config.apiHost);i&&(r.eid=i);const s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${Al(r).slice(1)}`}async function r0(n){const e=await Yb(n),t=oi().gapi;return pe(t,n,"internal-error"),e.open({where:document.body,url:n0(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:e0,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const a=si(n,"network-request-failed"),l=oi().setTimeout(()=>{s(a)},Jb.get());function c(){oi().clearTimeout(l),i(r)}r.ping(c).then(c,()=>{s(a)})}))}/**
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
 */const i0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},s0=500,o0=600,a0="_blank",l0="http://localhost";class hp{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function c0(n,e,t,r=s0,i=o0){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c=Object.assign(Object.assign({},i0),{width:r.toString(),height:i.toString(),top:s,left:a}),h=jn().toLowerCase();t&&(l=U_(h)?a0:t),L_(h)&&(e=e||l0,c.scrollbars="yes");const p=Object.entries(c).reduce((_,[I,w])=>`${_}${I}=${w},`,"");if(CA(h)&&l!=="_self")return u0(e||"",l),new hp(null);const m=window.open(e||"",l,p);pe(m,n,"popup-blocked");try{m.focus()}catch{}return new hp(m)}function u0(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const h0="__/auth/handler",d0="emulator/auth/handler",f0=encodeURIComponent("fac");async function dp(n,e,t,r,i,s){pe(n.config.authDomain,n,"auth-domain-config-required"),pe(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:ca,eventId:i};if(e instanceof Q_){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",YT(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,m]of Object.entries({}))a[p]=m}if(e instanceof Rl){const p=e.getScopes().filter(m=>m!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);const l=a;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const c=await n._getAppCheckToken(),h=c?`#${f0}=${encodeURIComponent(c)}`:"";return`${p0(n)}?${Al(l).slice(1)}${h}`}function p0({config:n}){return n.emulator?Pd(n,d0):`https://${n.authDomain}/${h0}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lh="webStorageSupport";class m0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=iv,this._completeRedirectFn=Ub,this._overrideRedirectResult=xb}async _openPopup(e,t,r,i){var s;xi((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await dp(e,t,r,Fh(),i);return c0(e,a,Vd())}async _openRedirect(e,t,r,i){await this._originValidation(e);const s=await dp(e,t,r,Fh(),i);return vb(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(xi(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await r0(e),r=new qb(e);return t.register("authEvent",i=>(pe(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(lh,{type:lh},i=>{var s;const a=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[lh];a!==void 0&&t(!!a),Br(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Wb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return j_()||F_()||Nd()}}const g0=m0;var fp="@firebase/auth",pp="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){pe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function v0(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function y0(n){ps(new Vi("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;pe(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:H_(n)},h=new VA(r,i,s,c);return jA(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),ps(new Vi("auth-internal",e=>{const t=Es(e.getProvider("auth").getImmediate());return(r=>new _0(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ni(fp,pp,v0(n)),Ni(fp,pp,"esm2017")}/**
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
 */const w0=300,E0=w_("authIdTokenMaxAge")||w0;let mp=null;const T0=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>E0)return;const i=t==null?void 0:t.token;mp!==i&&(mp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function hv(n=b_()){const e=bd(n,"auth");if(e.isInitialized())return e.getImmediate();const t=zA(n,{popupRedirectResolver:g0,persistence:[Rb,mb,iv]}),r=w_("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const a=T0(s.toString());ub(t,a,()=>a(t.currentUser)),cb(t,l=>a(l))}}const i=MT("auth");return i&&HA(t,`http://${i}`),t}function I0(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}MA({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{const s=si("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",I0().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});y0("Browser");var A0="firebase",b0="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ni(A0,b0,"app");var gp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ls,dv;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,v){function E(){}E.prototype=v.prototype,b.D=v.prototype,b.prototype=new E,b.prototype.constructor=b,b.C=function(S,C,N){for(var T=Array(arguments.length-2),Rt=2;Rt<arguments.length;Rt++)T[Rt-2]=arguments[Rt];return v.prototype[C].apply(S,T)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,v,E){E||(E=0);var S=Array(16);if(typeof v=="string")for(var C=0;16>C;++C)S[C]=v.charCodeAt(E++)|v.charCodeAt(E++)<<8|v.charCodeAt(E++)<<16|v.charCodeAt(E++)<<24;else for(C=0;16>C;++C)S[C]=v[E++]|v[E++]<<8|v[E++]<<16|v[E++]<<24;v=b.g[0],E=b.g[1],C=b.g[2];var N=b.g[3],T=v+(N^E&(C^N))+S[0]+3614090360&4294967295;v=E+(T<<7&4294967295|T>>>25),T=N+(C^v&(E^C))+S[1]+3905402710&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(E^N&(v^E))+S[2]+606105819&4294967295,C=N+(T<<17&4294967295|T>>>15),T=E+(v^C&(N^v))+S[3]+3250441966&4294967295,E=C+(T<<22&4294967295|T>>>10),T=v+(N^E&(C^N))+S[4]+4118548399&4294967295,v=E+(T<<7&4294967295|T>>>25),T=N+(C^v&(E^C))+S[5]+1200080426&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(E^N&(v^E))+S[6]+2821735955&4294967295,C=N+(T<<17&4294967295|T>>>15),T=E+(v^C&(N^v))+S[7]+4249261313&4294967295,E=C+(T<<22&4294967295|T>>>10),T=v+(N^E&(C^N))+S[8]+1770035416&4294967295,v=E+(T<<7&4294967295|T>>>25),T=N+(C^v&(E^C))+S[9]+2336552879&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(E^N&(v^E))+S[10]+4294925233&4294967295,C=N+(T<<17&4294967295|T>>>15),T=E+(v^C&(N^v))+S[11]+2304563134&4294967295,E=C+(T<<22&4294967295|T>>>10),T=v+(N^E&(C^N))+S[12]+1804603682&4294967295,v=E+(T<<7&4294967295|T>>>25),T=N+(C^v&(E^C))+S[13]+4254626195&4294967295,N=v+(T<<12&4294967295|T>>>20),T=C+(E^N&(v^E))+S[14]+2792965006&4294967295,C=N+(T<<17&4294967295|T>>>15),T=E+(v^C&(N^v))+S[15]+1236535329&4294967295,E=C+(T<<22&4294967295|T>>>10),T=v+(C^N&(E^C))+S[1]+4129170786&4294967295,v=E+(T<<5&4294967295|T>>>27),T=N+(E^C&(v^E))+S[6]+3225465664&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^E&(N^v))+S[11]+643717713&4294967295,C=N+(T<<14&4294967295|T>>>18),T=E+(N^v&(C^N))+S[0]+3921069994&4294967295,E=C+(T<<20&4294967295|T>>>12),T=v+(C^N&(E^C))+S[5]+3593408605&4294967295,v=E+(T<<5&4294967295|T>>>27),T=N+(E^C&(v^E))+S[10]+38016083&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^E&(N^v))+S[15]+3634488961&4294967295,C=N+(T<<14&4294967295|T>>>18),T=E+(N^v&(C^N))+S[4]+3889429448&4294967295,E=C+(T<<20&4294967295|T>>>12),T=v+(C^N&(E^C))+S[9]+568446438&4294967295,v=E+(T<<5&4294967295|T>>>27),T=N+(E^C&(v^E))+S[14]+3275163606&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^E&(N^v))+S[3]+4107603335&4294967295,C=N+(T<<14&4294967295|T>>>18),T=E+(N^v&(C^N))+S[8]+1163531501&4294967295,E=C+(T<<20&4294967295|T>>>12),T=v+(C^N&(E^C))+S[13]+2850285829&4294967295,v=E+(T<<5&4294967295|T>>>27),T=N+(E^C&(v^E))+S[2]+4243563512&4294967295,N=v+(T<<9&4294967295|T>>>23),T=C+(v^E&(N^v))+S[7]+1735328473&4294967295,C=N+(T<<14&4294967295|T>>>18),T=E+(N^v&(C^N))+S[12]+2368359562&4294967295,E=C+(T<<20&4294967295|T>>>12),T=v+(E^C^N)+S[5]+4294588738&4294967295,v=E+(T<<4&4294967295|T>>>28),T=N+(v^E^C)+S[8]+2272392833&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^E)+S[11]+1839030562&4294967295,C=N+(T<<16&4294967295|T>>>16),T=E+(C^N^v)+S[14]+4259657740&4294967295,E=C+(T<<23&4294967295|T>>>9),T=v+(E^C^N)+S[1]+2763975236&4294967295,v=E+(T<<4&4294967295|T>>>28),T=N+(v^E^C)+S[4]+1272893353&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^E)+S[7]+4139469664&4294967295,C=N+(T<<16&4294967295|T>>>16),T=E+(C^N^v)+S[10]+3200236656&4294967295,E=C+(T<<23&4294967295|T>>>9),T=v+(E^C^N)+S[13]+681279174&4294967295,v=E+(T<<4&4294967295|T>>>28),T=N+(v^E^C)+S[0]+3936430074&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^E)+S[3]+3572445317&4294967295,C=N+(T<<16&4294967295|T>>>16),T=E+(C^N^v)+S[6]+76029189&4294967295,E=C+(T<<23&4294967295|T>>>9),T=v+(E^C^N)+S[9]+3654602809&4294967295,v=E+(T<<4&4294967295|T>>>28),T=N+(v^E^C)+S[12]+3873151461&4294967295,N=v+(T<<11&4294967295|T>>>21),T=C+(N^v^E)+S[15]+530742520&4294967295,C=N+(T<<16&4294967295|T>>>16),T=E+(C^N^v)+S[2]+3299628645&4294967295,E=C+(T<<23&4294967295|T>>>9),T=v+(C^(E|~N))+S[0]+4096336452&4294967295,v=E+(T<<6&4294967295|T>>>26),T=N+(E^(v|~C))+S[7]+1126891415&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~E))+S[14]+2878612391&4294967295,C=N+(T<<15&4294967295|T>>>17),T=E+(N^(C|~v))+S[5]+4237533241&4294967295,E=C+(T<<21&4294967295|T>>>11),T=v+(C^(E|~N))+S[12]+1700485571&4294967295,v=E+(T<<6&4294967295|T>>>26),T=N+(E^(v|~C))+S[3]+2399980690&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~E))+S[10]+4293915773&4294967295,C=N+(T<<15&4294967295|T>>>17),T=E+(N^(C|~v))+S[1]+2240044497&4294967295,E=C+(T<<21&4294967295|T>>>11),T=v+(C^(E|~N))+S[8]+1873313359&4294967295,v=E+(T<<6&4294967295|T>>>26),T=N+(E^(v|~C))+S[15]+4264355552&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~E))+S[6]+2734768916&4294967295,C=N+(T<<15&4294967295|T>>>17),T=E+(N^(C|~v))+S[13]+1309151649&4294967295,E=C+(T<<21&4294967295|T>>>11),T=v+(C^(E|~N))+S[4]+4149444226&4294967295,v=E+(T<<6&4294967295|T>>>26),T=N+(E^(v|~C))+S[11]+3174756917&4294967295,N=v+(T<<10&4294967295|T>>>22),T=C+(v^(N|~E))+S[2]+718787259&4294967295,C=N+(T<<15&4294967295|T>>>17),T=E+(N^(C|~v))+S[9]+3951481745&4294967295,b.g[0]=b.g[0]+v&4294967295,b.g[1]=b.g[1]+(C+(T<<21&4294967295|T>>>11))&4294967295,b.g[2]=b.g[2]+C&4294967295,b.g[3]=b.g[3]+N&4294967295}r.prototype.u=function(b,v){v===void 0&&(v=b.length);for(var E=v-this.blockSize,S=this.B,C=this.h,N=0;N<v;){if(C==0)for(;N<=E;)i(this,b,N),N+=this.blockSize;if(typeof b=="string"){for(;N<v;)if(S[C++]=b.charCodeAt(N++),C==this.blockSize){i(this,S),C=0;break}}else for(;N<v;)if(S[C++]=b[N++],C==this.blockSize){i(this,S),C=0;break}}this.h=C,this.o+=v},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var v=1;v<b.length-8;++v)b[v]=0;var E=8*this.o;for(v=b.length-8;v<b.length;++v)b[v]=E&255,E/=256;for(this.u(b),b=Array(16),v=E=0;4>v;++v)for(var S=0;32>S;S+=8)b[E++]=this.g[v]>>>S&255;return b};function s(b,v){var E=l;return Object.prototype.hasOwnProperty.call(E,b)?E[b]:E[b]=v(b)}function a(b,v){this.h=v;for(var E=[],S=!0,C=b.length-1;0<=C;C--){var N=b[C]|0;S&&N==v||(E[C]=N,S=!1)}this.g=E}var l={};function c(b){return-128<=b&&128>b?s(b,function(v){return new a([v|0],0>v?-1:0)}):new a([b|0],0>b?-1:0)}function h(b){if(isNaN(b)||!isFinite(b))return m;if(0>b)return R(h(-b));for(var v=[],E=1,S=0;b>=E;S++)v[S]=b/E|0,E*=4294967296;return new a(v,0)}function p(b,v){if(b.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(b.charAt(0)=="-")return R(p(b.substring(1),v));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=h(Math.pow(v,8)),S=m,C=0;C<b.length;C+=8){var N=Math.min(8,b.length-C),T=parseInt(b.substring(C,C+N),v);8>N?(N=h(Math.pow(v,N)),S=S.j(N).add(h(T))):(S=S.j(E),S=S.add(h(T)))}return S}var m=c(0),_=c(1),I=c(16777216);n=a.prototype,n.m=function(){if(O(this))return-R(this).m();for(var b=0,v=1,E=0;E<this.g.length;E++){var S=this.i(E);b+=(0<=S?S:4294967296+S)*v,v*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(w(this))return"0";if(O(this))return"-"+R(this).toString(b);for(var v=h(Math.pow(b,6)),E=this,S="";;){var C=re(E,v).g;E=F(E,C.j(v));var N=((0<E.g.length?E.g[0]:E.h)>>>0).toString(b);if(E=C,w(E))return N+S;for(;6>N.length;)N="0"+N;S=N+S}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function w(b){if(b.h!=0)return!1;for(var v=0;v<b.g.length;v++)if(b.g[v]!=0)return!1;return!0}function O(b){return b.h==-1}n.l=function(b){return b=F(this,b),O(b)?-1:w(b)?0:1};function R(b){for(var v=b.g.length,E=[],S=0;S<v;S++)E[S]=~b.g[S];return new a(E,~b.h).add(_)}n.abs=function(){return O(this)?R(this):this},n.add=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],S=0,C=0;C<=v;C++){var N=S+(this.i(C)&65535)+(b.i(C)&65535),T=(N>>>16)+(this.i(C)>>>16)+(b.i(C)>>>16);S=T>>>16,N&=65535,T&=65535,E[C]=T<<16|N}return new a(E,E[E.length-1]&-2147483648?-1:0)};function F(b,v){return b.add(R(v))}n.j=function(b){if(w(this)||w(b))return m;if(O(this))return O(b)?R(this).j(R(b)):R(R(this).j(b));if(O(b))return R(this.j(R(b)));if(0>this.l(I)&&0>b.l(I))return h(this.m()*b.m());for(var v=this.g.length+b.g.length,E=[],S=0;S<2*v;S++)E[S]=0;for(S=0;S<this.g.length;S++)for(var C=0;C<b.g.length;C++){var N=this.i(S)>>>16,T=this.i(S)&65535,Rt=b.i(C)>>>16,Hn=b.i(C)&65535;E[2*S+2*C]+=T*Hn,$(E,2*S+2*C),E[2*S+2*C+1]+=N*Hn,$(E,2*S+2*C+1),E[2*S+2*C+1]+=T*Rt,$(E,2*S+2*C+1),E[2*S+2*C+2]+=N*Rt,$(E,2*S+2*C+2)}for(S=0;S<v;S++)E[S]=E[2*S+1]<<16|E[2*S];for(S=v;S<2*v;S++)E[S]=0;return new a(E,0)};function $(b,v){for(;(b[v]&65535)!=b[v];)b[v+1]+=b[v]>>>16,b[v]&=65535,v++}function z(b,v){this.g=b,this.h=v}function re(b,v){if(w(v))throw Error("division by zero");if(w(b))return new z(m,m);if(O(b))return v=re(R(b),v),new z(R(v.g),R(v.h));if(O(v))return v=re(b,R(v)),new z(R(v.g),v.h);if(30<b.g.length){if(O(b)||O(v))throw Error("slowDivide_ only works with positive integers.");for(var E=_,S=v;0>=S.l(b);)E=me(E),S=me(S);var C=G(E,1),N=G(S,1);for(S=G(S,2),E=G(E,2);!w(S);){var T=N.add(S);0>=T.l(b)&&(C=C.add(E),N=T),S=G(S,1),E=G(E,1)}return v=F(b,C.j(v)),new z(C,v)}for(C=m;0<=b.l(v);){for(E=Math.max(1,Math.floor(b.m()/v.m())),S=Math.ceil(Math.log(E)/Math.LN2),S=48>=S?1:Math.pow(2,S-48),N=h(E),T=N.j(v);O(T)||0<T.l(b);)E-=S,N=h(E),T=N.j(v);w(N)&&(N=_),C=C.add(N),b=F(b,T)}return new z(C,b)}n.A=function(b){return re(this,b).h},n.and=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],S=0;S<v;S++)E[S]=this.i(S)&b.i(S);return new a(E,this.h&b.h)},n.or=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],S=0;S<v;S++)E[S]=this.i(S)|b.i(S);return new a(E,this.h|b.h)},n.xor=function(b){for(var v=Math.max(this.g.length,b.g.length),E=[],S=0;S<v;S++)E[S]=this.i(S)^b.i(S);return new a(E,this.h^b.h)};function me(b){for(var v=b.g.length+1,E=[],S=0;S<v;S++)E[S]=b.i(S)<<1|b.i(S-1)>>>31;return new a(E,b.h)}function G(b,v){var E=v>>5;v%=32;for(var S=b.g.length-E,C=[],N=0;N<S;N++)C[N]=0<v?b.i(N+E)>>>v|b.i(N+E+1)<<32-v:b.i(N+E);return new a(C,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,dv=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=p,ls=a}).apply(typeof gp<"u"?gp:typeof self<"u"?self:typeof window<"u"?window:{});var nc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var fv,Ua,pv,vc,qh,mv,gv,_v;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,d){return o==Array.prototype||o==Object.prototype||(o[u]=d.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof nc=="object"&&nc];for(var u=0;u<o.length;++u){var d=o[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var d=r;o=o.split(".");for(var g=0;g<o.length-1;g++){var P=o[g];if(!(P in d))break e;d=d[P]}o=o[o.length-1],g=d[o],u=u(g),u!=g&&u!=null&&e(d,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var d=0,g=!1,P={next:function(){if(!g&&d<o.length){var V=d++;return{value:u(V,o[V]),done:!1}}return g=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,d){return d})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},l=this||self;function c(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function h(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function p(o,u,d){return o.call.apply(o.bind,arguments)}function m(o,u,d){if(!o)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,g),o.apply(u,P)}}return function(){return o.apply(u,arguments)}}function _(o,u,d){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,_.apply(null,arguments)}function I(o,u){var d=Array.prototype.slice.call(arguments,1);return function(){var g=d.slice();return g.push.apply(g,arguments),o.apply(this,g)}}function w(o,u){function d(){}d.prototype=u.prototype,o.aa=u.prototype,o.prototype=new d,o.prototype.constructor=o,o.Qb=function(g,P,V){for(var q=Array(arguments.length-2),Qe=2;Qe<arguments.length;Qe++)q[Qe-2]=arguments[Qe];return u.prototype[P].apply(g,q)}}function O(o){const u=o.length;if(0<u){const d=Array(u);for(let g=0;g<u;g++)d[g]=o[g];return d}return[]}function R(o,u){for(let d=1;d<arguments.length;d++){const g=arguments[d];if(c(g)){const P=o.length||0,V=g.length||0;o.length=P+V;for(let q=0;q<V;q++)o[P+q]=g[q]}else o.push(g)}}class F{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function $(o){return/^[\s\xa0]*$/.test(o)}function z(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function re(o){return re[" "](o),o}re[" "]=function(){};var me=z().indexOf("Gecko")!=-1&&!(z().toLowerCase().indexOf("webkit")!=-1&&z().indexOf("Edge")==-1)&&!(z().indexOf("Trident")!=-1||z().indexOf("MSIE")!=-1)&&z().indexOf("Edge")==-1;function G(o,u,d){for(const g in o)u.call(d,o[g],g,o)}function b(o,u){for(const d in o)u.call(void 0,o[d],d,o)}function v(o){const u={};for(const d in o)u[d]=o[d];return u}const E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function S(o,u){let d,g;for(let P=1;P<arguments.length;P++){g=arguments[P];for(d in g)o[d]=g[d];for(let V=0;V<E.length;V++)d=E[V],Object.prototype.hasOwnProperty.call(g,d)&&(o[d]=g[d])}}function C(o){var u=1;o=o.split(":");const d=[];for(;0<u&&o.length;)d.push(o.shift()),u--;return o.length&&d.push(o.join(":")),d}function N(o){l.setTimeout(()=>{throw o},0)}function T(){var o=X;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Rt{constructor(){this.h=this.g=null}add(u,d){const g=Hn.get();g.set(u,d),this.h?this.h.next=g:this.g=g,this.h=g}}var Hn=new F(()=>new gi,o=>o.reset());class gi{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let er,Sn=!1,X=new Rt,Gt=()=>{const o=l.Promise.resolve(void 0);er=()=>{o.then(tr)}};var tr=()=>{for(var o;o=T();){try{o.h.call(o.g)}catch(d){N(d)}var u=Hn;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}Sn=!1};function vr(){this.s=this.s,this.C=this.C}vr.prototype.s=!1,vr.prototype.ma=function(){this.s||(this.s=!0,this.N())},vr.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Kt(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}Kt.prototype.h=function(){this.defaultPrevented=!0};var Ts=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const d=()=>{};l.addEventListener("test",d,u),l.removeEventListener("test",d,u)}catch{}return o})();function ur(o,u){if(Kt.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var d=this.type=o.type,g=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(me){e:{try{re(u.nodeName);var P=!0;break e}catch{}P=!1}P||(u=null)}}else d=="mouseover"?u=o.fromElement:d=="mouseout"&&(u=o.toElement);this.relatedTarget=u,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:_i[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&ur.aa.h.call(this)}}w(ur,Kt);var _i={2:"touch",3:"pen",4:"mouse"};ur.prototype.h=function(){ur.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Cr="closure_listenable_"+(1e6*Math.random()|0),yr=0;function Hr(o,u,d,g,P){this.listener=o,this.proxy=null,this.src=u,this.type=d,this.capture=!!g,this.ha=P,this.key=++yr,this.da=this.fa=!1}function Pr(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function vi(o){this.src=o,this.g={},this.h=0}vi.prototype.add=function(o,u,d,g,P){var V=o.toString();o=this.g[V],o||(o=this.g[V]=[],this.h++);var q=Bi(o,u,g,P);return-1<q?(u=o[q],d||(u.fa=!1)):(u=new Hr(u,this.src,V,!!g,P),u.fa=d,o.push(u)),u};function _e(o,u){var d=u.type;if(d in o.g){var g=o.g[d],P=Array.prototype.indexOf.call(g,u,void 0),V;(V=0<=P)&&Array.prototype.splice.call(g,P,1),V&&(Pr(u),o.g[d].length==0&&(delete o.g[d],o.h--))}}function Bi(o,u,d,g){for(var P=0;P<o.length;++P){var V=o[P];if(!V.da&&V.listener==u&&V.capture==!!d&&V.ha==g)return P}return-1}var kr="closure_lm_"+(1e6*Math.random()|0),ln={};function zi(o,u,d,g,P){if(Array.isArray(u)){for(var V=0;V<u.length;V++)zi(o,u[V],d,g,P);return null}return d=Fl(d),o&&o[Cr]?o.K(u,d,h(g)?!!g.capture:!1,P):co(o,u,d,!1,g,P)}function co(o,u,d,g,P,V){if(!u)throw Error("Invalid event type");var q=h(P)?!!P.capture:!!P,Qe=ji(o);if(Qe||(o[kr]=Qe=new vi(o)),d=Qe.add(u,d,g,q,V),d.proxy)return d;if(g=Vn(),d.proxy=g,g.src=o,g.listener=d,o.addEventListener)Ts||(P=q),P===void 0&&(P=!1),o.addEventListener(u.toString(),g,P);else if(o.attachEvent)o.attachEvent(As(u.toString()),g);else if(o.addListener&&o.removeListener)o.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Vn(){function o(d){return u.call(o.src,o.listener,d)}const u=uo;return o}function yi(o,u,d,g,P){if(Array.isArray(u))for(var V=0;V<u.length;V++)yi(o,u[V],d,g,P);else g=h(g)?!!g.capture:!!g,d=Fl(d),o&&o[Cr]?(o=o.i,u=String(u).toString(),u in o.g&&(V=o.g[u],d=Bi(V,d,g,P),-1<d&&(Pr(V[d]),Array.prototype.splice.call(V,d,1),V.length==0&&(delete o.g[u],o.h--)))):o&&(o=ji(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Bi(u,d,g,P)),(d=-1<o?u[o]:null)&&Is(d))}function Is(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Cr])_e(u.i,o);else{var d=o.type,g=o.proxy;u.removeEventListener?u.removeEventListener(d,g,o.capture):u.detachEvent?u.detachEvent(As(d),g):u.addListener&&u.removeListener&&u.removeListener(g),(d=ji(u))?(_e(d,o),d.h==0&&(d.src=null,u[kr]=null)):Pr(o)}}}function As(o){return o in ln?ln[o]:ln[o]="on"+o}function uo(o,u){if(o.da)o=!0;else{u=new ur(u,this);var d=o.listener,g=o.ha||o.src;o.fa&&Is(o),o=d.call(g,u)}return o}function ji(o){return o=o[kr],o instanceof vi?o:null}var wi="__closure_events_fn_"+(1e9*Math.random()>>>0);function Fl(o){return typeof o=="function"?o:(o[wi]||(o[wi]=function(u){return o.handleEvent(u)}),o[wi])}function Ut(){vr.call(this),this.i=new vi(this),this.M=this,this.F=null}w(Ut,vr),Ut.prototype[Cr]=!0,Ut.prototype.removeEventListener=function(o,u,d,g){yi(this,o,u,d,g)};function Qt(o,u){var d,g=o.F;if(g)for(d=[];g;g=g.F)d.push(g);if(o=o.M,g=u.type||u,typeof u=="string")u=new Kt(u,o);else if(u instanceof Kt)u.target=u.target||o;else{var P=u;u=new Kt(g,o),S(u,P)}if(P=!0,d)for(var V=d.length-1;0<=V;V--){var q=u.g=d[V];P=Ei(q,g,!0,u)&&P}if(q=u.g=o,P=Ei(q,g,!0,u)&&P,P=Ei(q,g,!1,u)&&P,d)for(V=0;V<d.length;V++)q=u.g=d[V],P=Ei(q,g,!1,u)&&P}Ut.prototype.N=function(){if(Ut.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var d=o.g[u],g=0;g<d.length;g++)Pr(d[g]);delete o.g[u],o.h--}}this.F=null},Ut.prototype.K=function(o,u,d,g){return this.i.add(String(o),u,!1,d,g)},Ut.prototype.L=function(o,u,d,g){return this.i.add(String(o),u,!0,d,g)};function Ei(o,u,d,g){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var P=!0,V=0;V<u.length;++V){var q=u[V];if(q&&!q.da&&q.capture==d){var Qe=q.listener,Vt=q.ha||q.src;q.fa&&_e(o.i,q),P=Qe.call(Vt,g)!==!1&&P}}return P&&!g.defaultPrevented}function pa(o,u,d){if(typeof o=="function")d&&(o=_(o,d));else if(o&&typeof o.handleEvent=="function")o=_(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:l.setTimeout(o,u||0)}function bs(o){o.g=pa(()=>{o.g=null,o.i&&(o.i=!1,bs(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class Mu extends vr{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:bs(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ss(o){vr.call(this),this.h=o,this.g={}}w(Ss,vr);var Ul=[];function $l(o){G(o.g,function(u,d){this.g.hasOwnProperty(d)&&Is(u)},o),o.g={}}Ss.prototype.N=function(){Ss.aa.N.call(this),$l(this)},Ss.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Hi=l.JSON.stringify,xu=l.JSON.parse,ql=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function Wi(){}Wi.prototype.h=null;function Bl(o){return o.h||(o.h=o.i())}function zl(){}var Rs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ma(){Kt.call(this,"d")}w(ma,Kt);function Cs(){Kt.call(this,"c")}w(Cs,Kt);var Ti={},jl=null;function ho(){return jl=jl||new Ut}Ti.La="serverreachability";function ga(o){Kt.call(this,Ti.La,o)}w(ga,Kt);function Ps(o){const u=ho();Qt(u,new ga(u))}Ti.STAT_EVENT="statevent";function cn(o,u){Kt.call(this,Ti.STAT_EVENT,o),this.stat=u}w(cn,Kt);function Rn(o){const u=ho();Qt(u,new cn(u,o))}Ti.Ma="timingevent";function Hl(o,u){Kt.call(this,Ti.Ma,o),this.size=u}w(Hl,Kt);function ks(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},u)}function Ns(){this.g=!0}Ns.prototype.xa=function(){this.g=!1};function Cn(o,u,d,g,P,V){o.info(function(){if(o.g)if(V)for(var q="",Qe=V.split("&"),Vt=0;Vt<Qe.length;Vt++){var xe=Qe[Vt].split("=");if(1<xe.length){var Bt=xe[0];xe=xe[1];var ee=Bt.split("_");q=2<=ee.length&&ee[1]=="type"?q+(Bt+"="+xe+"&"):q+(Bt+"=redacted&")}}else q=null;else q=V;return"XMLHTTP REQ ("+g+") [attempt "+P+"]: "+u+`
`+d+`
`+q})}function _a(o,u,d,g,P,V,q){o.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+P+"]: "+u+`
`+d+`
`+V+" "+q})}function Mn(o,u,d,g){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Fu(o,d)+(g?" "+g:"")})}function Lu(o,u){o.info(function(){return"TIMEOUT: "+u})}Ns.prototype.info=function(){};function Fu(o,u){if(!o.g)return u;if(!u)return null;try{var d=JSON.parse(u);if(d){for(o=0;o<d.length;o++)if(Array.isArray(d[o])){var g=d[o];if(!(2>g.length)){var P=g[1];if(Array.isArray(P)&&!(1>P.length)){var V=P[0];if(V!="noop"&&V!="stop"&&V!="close")for(var q=1;q<P.length;q++)P[q]=""}}}}return Hi(d)}catch{return u}}var Wn={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Wl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},va;function Ds(){}w(Ds,Wi),Ds.prototype.g=function(){return new XMLHttpRequest},Ds.prototype.i=function(){return{}},va=new Ds;function Wr(o,u,d,g){this.j=o,this.i=u,this.l=d,this.R=g||1,this.U=new Ss(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Gl}function Gl(){this.i=null,this.g="",this.h=!1}var ya={},fo={};function wa(o,u,d){o.L=1,o.v=Lt(Ee(u)),o.m=d,o.P=!0,Kl(o,null)}function Kl(o,u){o.F=Date.now(),po(o),o.A=Ee(o.v);var d=o.A,g=o.R;Array.isArray(g)||(g=[String(g)]),qe(d.i,"t",g),o.C=0,d=o.j.J,o.h=new Gl,o.g=Kr(o.j,d?u:null,!o.m),0<o.O&&(o.M=new Mu(_(o.Y,o,o.g),o.O)),u=o.U,d=o.g,g=o.ca;var P="readystatechange";Array.isArray(P)||(P&&(Ul[0]=P.toString()),P=Ul);for(var V=0;V<P.length;V++){var q=zi(d,P[V],g||u.handleEvent,!1,u.h||u);if(!q)break;u.g[q.key]=q}u=o.H?v(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),Ps(),Cn(o.i,o.u,o.A,o.l,o.R,o.m)}Wr.prototype.ca=function(o){o=o.target;const u=this.M;u&&ve(o)==3?u.j():this.Y(o)},Wr.prototype.Y=function(o){try{if(o==this.g)e:{const ee=ve(this.g);var u=this.g.Ba();const oe=this.g.Z();if(!(3>ee)&&(ee!=3||this.g&&(this.h.h||this.g.oa()||yn(this.g)))){this.J||ee!=4||u==7||(u==8||0>=oe?Ps(3):Ps(2)),Ta(this);var d=this.g.Z();this.X=d;t:if(Ql(this)){var g=yn(this.g);o="";var P=g.length,V=ve(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Ii(this),Gi(this);var q="";break t}this.h.i=new l.TextDecoder}for(u=0;u<P;u++)this.h.h=!0,o+=this.h.i.decode(g[u],{stream:!(V&&u==P-1)});g.length=0,this.h.g+=o,this.C=0,q=this.h.g}else q=this.g.oa();if(this.o=d==200,_a(this.i,this.u,this.A,this.l,this.R,ee,d),this.o){if(this.T&&!this.K){t:{if(this.g){var Qe,Vt=this.g;if((Qe=Vt.g?Vt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!$(Qe)){var xe=Qe;break t}}xe=null}if(d=xe)Mn(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ia(this,d);else{this.o=!1,this.s=3,Rn(12),Ii(this),Gi(this);break e}}if(this.P){d=!0;let Ne;for(;!this.J&&this.C<q.length;)if(Ne=Uu(this,q),Ne==fo){ee==4&&(this.s=4,Rn(14),d=!1),Mn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ne==ya){this.s=4,Rn(15),Mn(this.i,this.l,q,"[Invalid Chunk]"),d=!1;break}else Mn(this.i,this.l,Ne,null),Ia(this,Ne);if(Ql(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ee!=4||q.length!=0||this.h.h||(this.s=1,Rn(16),d=!1),this.o=this.o&&d,!d)Mn(this.i,this.l,q,"[Invalid Chunked Response]"),Ii(this),Gi(this);else if(0<q.length&&!this.W){this.W=!0;var Bt=this.j;Bt.g==this&&Bt.ba&&!Bt.M&&(Bt.j.info("Great, no buffering proxy detected. Bytes received: "+q.length),Ot(Bt),Bt.M=!0,Rn(11))}}else Mn(this.i,this.l,q,null),Ia(this,q);ee==4&&Ii(this),this.o&&!this.J&&(ee==4?Ge(this.j,this):(this.o=!1,po(this)))}else Xt(this.g),d==400&&0<q.indexOf("Unknown SID")?(this.s=3,Rn(12)):(this.s=0,Rn(13)),Ii(this),Gi(this)}}}catch{}finally{}};function Ql(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Uu(o,u){var d=o.C,g=u.indexOf(`
`,d);return g==-1?fo:(d=Number(u.substring(d,g)),isNaN(d)?ya:(g+=1,g+d>u.length?fo:(u=u.slice(g,g+d),o.C=g+d,u)))}Wr.prototype.cancel=function(){this.J=!0,Ii(this)};function po(o){o.S=Date.now()+o.I,Ea(o,o.I)}function Ea(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=ks(_(o.ba,o),u)}function Ta(o){o.B&&(l.clearTimeout(o.B),o.B=null)}Wr.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Lu(this.i,this.A),this.L!=2&&(Ps(),Rn(17)),Ii(this),this.s=2,Gi(this)):Ea(this,this.S-o)};function Gi(o){o.j.G==0||o.J||Ge(o.j,o)}function Ii(o){Ta(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,$l(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Ia(o,u){try{var d=o.j;if(d.G!=0&&(d.g==o||ce(d.h,o))){if(!o.K&&ce(d.h,o)&&d.G==3){try{var g=d.Da.g.parse(u)}catch{g=null}if(Array.isArray(g)&&g.length==3){var P=g;if(P[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<o.F)vt(d),en(d);else break e;tn(d),Rn(18)}}else d.za=P[1],0<d.za-d.T&&37500>P[2]&&d.F&&d.v==0&&!d.C&&(d.C=ks(_(d.Za,d),6e3));if(1>=Z(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else ft(d,11)}else if((o.K||d.g==o)&&vt(d),!$(u))for(P=d.Da.g.parse(u),u=0;u<P.length;u++){let xe=P[u];if(d.T=xe[0],xe=xe[1],d.G==2)if(xe[0]=="c"){d.K=xe[1],d.ia=xe[2];const Bt=xe[3];Bt!=null&&(d.la=Bt,d.j.info("VER="+d.la));const ee=xe[4];ee!=null&&(d.Aa=ee,d.j.info("SVER="+d.Aa));const oe=xe[5];oe!=null&&typeof oe=="number"&&0<oe&&(g=1.5*oe,d.L=g,d.j.info("backChannelRequestTimeoutMs_="+g)),g=d;const Ne=o.g;if(Ne){const bt=Ne.g?Ne.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(bt){var V=g.h;V.g||bt.indexOf("spdy")==-1&&bt.indexOf("quic")==-1&&bt.indexOf("h2")==-1||(V.j=V.l,V.g=new Set,V.h&&(K(V,V.h),V.h=null))}if(g.D){const Tn=Ne.g?Ne.g.getResponseHeader("X-HTTP-Session-Id"):null;Tn&&(g.ya=Tn,we(g.I,g.D,Tn))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-o.F,d.j.info("Handshake RTT: "+d.R+"ms")),g=d;var q=o;if(g.qa=xn(g,g.J?g.ia:null,g.W),q.K){Je(g.h,q);var Qe=q,Vt=g.L;Vt&&(Qe.I=Vt),Qe.B&&(Ta(Qe),po(Qe)),g.g=q}else dn(g);0<d.i.length&&Ae(d)}else xe[0]!="stop"&&xe[0]!="close"||ft(d,7);else d.G==3&&(xe[0]=="stop"||xe[0]=="close"?xe[0]=="stop"?ft(d,7):qt(d):xe[0]!="noop"&&d.l&&d.l.ta(xe),d.v=0)}}Ps(4)}catch{}}var $u=class{constructor(o,u){this.g=o,this.map=u}};function D(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function U(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Z(o){return o.h?1:o.g?o.g.size:0}function ce(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function K(o,u){o.g?o.g.add(u):o.h=u}function Je(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}D.prototype.cancel=function(){if(this.i=Xe(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Xe(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const d of o.g.values())u=u.concat(d.D);return u}return O(o.i)}function $e(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(c(o)){for(var u=[],d=o.length,g=0;g<d;g++)u.push(o[g]);return u}u=[],d=0;for(g in o)u[d++]=o[g];return u}function Ct(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(c(o)||typeof o=="string"){var u=[];o=o.length;for(var d=0;d<o;d++)u.push(d);return u}u=[],d=0;for(const g in o)u[d++]=g;return u}}}function pt(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(c(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var d=Ct(o),g=$e(o),P=g.length,V=0;V<P;V++)u.call(void 0,g[V],d&&d[V],o)}var et=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function _t(o,u){if(o){o=o.split("&");for(var d=0;d<o.length;d++){var g=o[d].indexOf("="),P=null;if(0<=g){var V=o[d].substring(0,g);P=o[d].substring(g+1)}else V=o[d];u(V,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function Re(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Re){this.h=o.h,ht(this,o.j),this.o=o.o,this.g=o.g,dt(this,o.s),this.l=o.l;var u=o.i,d=new Pe;d.i=u.i,u.g&&(d.g=new Map(u.g),d.h=u.h),Pt(this,d),this.m=o.m}else o&&(u=String(o).match(et))?(this.h=!1,ht(this,u[1]||"",!0),this.o=Tt(u[2]||""),this.g=Tt(u[3]||"",!0),dt(this,u[4]),this.l=Tt(u[5]||"",!0),Pt(this,u[6]||"",!0),this.m=Tt(u[7]||"")):(this.h=!1,this.i=new Pe(null,this.h))}Re.prototype.toString=function(){var o=[],u=this.j;u&&o.push(kt(u,Te,!0),":");var d=this.g;return(d||u=="file")&&(o.push("//"),(u=this.o)&&o.push(kt(u,Te,!0),"@"),o.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&o.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(kt(d,d.charAt(0)=="/"?be:Ze,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",kt(d,Ce)),o.join("")};function Ee(o){return new Re(o)}function ht(o,u,d){o.j=d?Tt(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function dt(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Pt(o,u,d){u instanceof Pe?(o.i=u,Yt(o.i,o.h)):(d||(u=kt(u,ne)),o.i=new Pe(u,o.h))}function we(o,u,d){o.i.set(u,d)}function Lt(o){return we(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Tt(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function kt(o,u,d){return typeof o=="string"?(o=encodeURI(o).replace(u,un),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function un(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Te=/[#\/\?@]/g,Ze=/[#\?:]/g,be=/[#\?]/g,ne=/[#\?@]/g,Ce=/#/g;function Pe(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function ke(o){o.g||(o.g=new Map,o.h=0,o.i&&_t(o.i,function(u,d){o.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=Pe.prototype,n.add=function(o,u){ke(this),this.i=null,o=Be(this,o);var d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(u),this.h+=1,this};function tt(o,u){ke(o),u=Be(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function ue(o,u){return ke(o),u=Be(o,u),o.g.has(u)}n.forEach=function(o,u){ke(this),this.g.forEach(function(d,g){d.forEach(function(P){o.call(u,P,g,this)},this)},this)},n.na=function(){ke(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),d=[];for(let g=0;g<u.length;g++){const P=o[g];for(let V=0;V<P.length;V++)d.push(u[g])}return d},n.V=function(o){ke(this);let u=[];if(typeof o=="string")ue(this,o)&&(u=u.concat(this.g.get(Be(this,o))));else{o=Array.from(this.g.values());for(let d=0;d<o.length;d++)u=u.concat(o[d])}return u},n.set=function(o,u){return ke(this),this.i=null,o=Be(this,o),ue(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function qe(o,u,d){tt(o,u),0<d.length&&(o.i=null,o.g.set(Be(o,u),O(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var d=0;d<u.length;d++){var g=u[d];const V=encodeURIComponent(String(g)),q=this.V(g);for(g=0;g<q.length;g++){var P=V;q[g]!==""&&(P+="="+encodeURIComponent(String(q[g]))),o.push(P)}}return this.i=o.join("&")};function Be(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Yt(o,u){u&&!o.j&&(ke(o),o.i=null,o.g.forEach(function(d,g){var P=g.toLowerCase();g!=P&&(tt(this,g),qe(this,P,d))},o)),o.j=u}function Gn(o,u){const d=new Ns;if(l.Image){const g=new Image;g.onload=I(_n,d,"TestLoadImage: loaded",!0,u,g),g.onerror=I(_n,d,"TestLoadImage: error",!1,u,g),g.onabort=I(_n,d,"TestLoadImage: abort",!1,u,g),g.ontimeout=I(_n,d,"TestLoadImage: timeout",!1,u,g),l.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=o}else u(!1)}function Nr(o,u){const d=new Ns,g=new AbortController,P=setTimeout(()=>{g.abort(),_n(d,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:g.signal}).then(V=>{clearTimeout(P),V.ok?_n(d,"TestPingServer: ok",!0,u):_n(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(P),_n(d,"TestPingServer: error",!1,u)})}function _n(o,u,d,g,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),g(d)}catch{}}function Gr(){this.g=new ql}function at(o,u,d){const g=d||"";try{pt(o,function(P,V){let q=P;h(P)&&(q=Hi(P)),u.push(g+V+"="+encodeURIComponent(q))})}catch(P){throw u.push(g+"type="+encodeURIComponent("_badmap")),P}}function nt(o){this.l=o.Ub||null,this.j=o.eb||!1}w(nt,Wi),nt.prototype.g=function(){return new rt(this.l,this.j)},nt.prototype.i=(function(o){return function(){return o}})({});function rt(o,u){Ut.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}w(rt,Ut),n=rt.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,He(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||l).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Se(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,He(this)),this.g&&(this.readyState=3,He(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;lt(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function lt(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Se(this):He(this),this.readyState==3&&lt(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Se(this))},n.Qa=function(o){this.g&&(this.response=o,Se(this))},n.ga=function(){this.g&&Se(this)};function Se(o){o.readyState=4,o.l=null,o.j=null,o.v=null,He(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=u.next();return o.join(`\r
`)};function He(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(rt.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function We(o){let u="";return G(o,function(d,g){u+=g,u+=":",u+=d,u+=`\r
`}),u}function Ie(o,u,d){e:{for(g in d){var g=!1;break e}g=!0}g||(d=We(d),typeof o=="string"?d!=null&&encodeURIComponent(String(d)):we(o,u,d))}function he(o){Ut.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}w(he,Ut);var ct=/^https?$/i,Ft=["POST","PUT"];n=he.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,d,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():va.g(),this.v=this.o?Bl(this.o):Bl(va),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(V){Nt(this,V);return}if(o=d||"",d=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var P in g)d.set(P,g[P]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(const V of g.keys())d.set(V,g.get(V));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(d.keys()).find(V=>V.toLowerCase()=="content-type"),P=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Ft,u,void 0))||g||P||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[V,q]of d)this.g.setRequestHeader(V,q);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{it(this),this.u=!0,this.g.send(o),this.u=!1}catch(V){Nt(this,V)}};function Nt(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,vn(o),Jt(o)}function vn(o){o.A||(o.A=!0,Qt(o,"complete"),Qt(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Qt(this,"complete"),Qt(this,"abort"),Jt(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Jt(this,!0)),he.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?hn(this):this.bb())},n.bb=function(){hn(this)};function hn(o){if(o.h&&typeof a<"u"&&(!o.v[1]||ve(o)!=4||o.Z()!=2)){if(o.u&&ve(o)==4)pa(o.Ea,0,o);else if(Qt(o,"readystatechange"),ve(o)==4){o.h=!1;try{const q=o.Z();e:switch(q){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var g;if(g=q===0){var P=String(o.D).match(et)[1]||null;!P&&l.self&&l.self.location&&(P=l.self.location.protocol.slice(0,-1)),g=!ct.test(P?P.toLowerCase():"")}d=g}if(d)Qt(o,"complete"),Qt(o,"success");else{o.m=6;try{var V=2<ve(o)?o.g.statusText:""}catch{V=""}o.l=V+" ["+o.Z()+"]",vn(o)}}finally{Jt(o)}}}}function Jt(o,u){if(o.g){it(o);const d=o.g,g=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||Qt(o,"ready");try{d.onreadystatechange=g}catch{}}}function it(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function ve(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<ve(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),xu(u)}};function yn(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Xt(o){const u={};o=(o.g&&2<=ve(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<o.length;g++){if($(o[g]))continue;var d=C(o[g]);const P=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();const V=u[P]||[];u[P]=V,V.push(d)}b(u,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function $t(o,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||u}function Zt(o){this.Aa=0,this.i=[],this.j=new Ns,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=$t("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=$t("baseRetryDelayMs",5e3,o),this.cb=$t("retryDelaySeedMs",1e4,o),this.Wa=$t("forwardChannelMaxRetries",2,o),this.wa=$t("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new D(o&&o.concurrentRequestLimit),this.Da=new Gr,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Zt.prototype,n.la=8,n.G=1,n.connect=function(o,u,d,g){Rn(0),this.W=o,this.H=u||{},d&&g!==void 0&&(this.H.OSID=d,this.H.OAID=g),this.F=this.X,this.I=xn(this,null,this.W),Ae(this)};function qt(o){if(W(o),o.G==3){var u=o.U++,d=Ee(o.I);if(we(d,"SID",o.K),we(d,"RID",u),we(d,"TYPE","terminate"),It(o,d),u=new Wr(o,o.j,u),u.L=2,u.v=Lt(Ee(d)),d=!1,l.navigator&&l.navigator.sendBeacon)try{d=l.navigator.sendBeacon(u.v.toString(),"")}catch{}!d&&l.Image&&(new Image().src=u.v,d=!0),d||(u.g=Kr(u.j,null),u.g.ea(u.v)),u.F=Date.now(),po(u)}nr(o)}function en(o){o.g&&(Ot(o),o.g.cancel(),o.g=null)}function W(o){en(o),o.u&&(l.clearTimeout(o.u),o.u=null),vt(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function Ae(o){if(!U(o.h)&&!o.s){o.s=!0;var u=o.Ga;er||Gt(),Sn||(er(),Sn=!0),X.add(u,o),o.B=0}}function mt(o,u){return Z(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=ks(_(o.Ga,o,u),yt(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const P=new Wr(this,this.j,o);let V=this.o;if(this.S&&(V?(V=v(V),S(V,this.S)):V=this.S),this.m!==null||this.O||(P.H=V,V=null),this.P)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var g=this.i[d];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(u+=g,4096<u){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=wn(this,P,u),d=Ee(this.I),we(d,"RID",o),we(d,"CVER",22),this.D&&we(d,"X-HTTP-Session-Id",this.D),It(this,d),V&&(this.O?u="headers="+encodeURIComponent(String(We(V)))+"&"+u:this.m&&Ie(d,this.m,V)),K(this.h,P),this.Ua&&we(d,"TYPE","init"),this.P?(we(d,"$req",u),we(d,"SID","null"),P.T=!0,wa(P,d,null)):wa(P,d,u),this.G=2}}else this.G==3&&(o?Dt(this,o):this.i.length==0||U(this.h)||Dt(this))};function Dt(o,u){var d;u?d=u.l:d=o.U++;const g=Ee(o.I);we(g,"SID",o.K),we(g,"RID",d),we(g,"AID",o.T),It(o,g),o.m&&o.o&&Ie(g,o.m,o.o),d=new Wr(o,o.j,d,o.B+1),o.m===null&&(d.H=o.o),u&&(o.i=u.D.concat(o.i)),u=wn(o,d,1e3),d.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),K(o.h,d),wa(d,g,u)}function It(o,u){o.H&&G(o.H,function(d,g){we(u,g,d)}),o.l&&pt({},function(d,g){we(u,g,d)})}function wn(o,u,d){d=Math.min(o.i.length,d);var g=o.l?_(o.l.Na,o.l,o):null;e:{var P=o.i;let V=-1;for(;;){const q=["count="+d];V==-1?0<d?(V=P[0].g,q.push("ofs="+V)):V=0:q.push("ofs="+V);let Qe=!0;for(let Vt=0;Vt<d;Vt++){let xe=P[Vt].g;const Bt=P[Vt].map;if(xe-=V,0>xe)V=Math.max(0,P[Vt].g-100),Qe=!1;else try{at(Bt,q,"req"+xe+"_")}catch{g&&g(Bt)}}if(Qe){g=q.join("&");break e}}}return o=o.i.splice(0,d),u.D=o,g}function dn(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;er||Gt(),Sn||(er(),Sn=!0),X.add(u,o),o.v=0}}function tn(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=ks(_(o.Fa,o),yt(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,fn(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=ks(_(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Rn(10),en(this),fn(this))};function Ot(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function fn(o){o.g=new Wr(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=Ee(o.qa);we(u,"RID","rpc"),we(u,"SID",o.K),we(u,"AID",o.T),we(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&we(u,"TO",o.ja),we(u,"TYPE","xmlhttp"),It(o,u),o.m&&o.o&&Ie(u,o.m,o.o),o.L&&(o.g.I=o.L);var d=o.g;o=o.ia,d.L=1,d.v=Lt(Ee(u)),d.m=null,d.P=!0,Kl(d,o)}n.Za=function(){this.C!=null&&(this.C=null,en(this),tn(this),Rn(19))};function vt(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function Ge(o,u){var d=null;if(o.g==u){vt(o),Ot(o),o.g=null;var g=2}else if(ce(o.h,u))d=u.D,Je(o.h,u),g=1;else return;if(o.G!=0){if(u.o)if(g==1){d=u.m?u.m.length:0,u=Date.now()-u.F;var P=o.B;g=ho(),Qt(g,new Hl(g,d)),Ae(o)}else dn(o);else if(P=u.s,P==3||P==0&&0<u.X||!(g==1&&mt(o,u)||g==2&&tn(o)))switch(d&&0<d.length&&(u=o.h,u.i=u.i.concat(d)),P){case 1:ft(o,5);break;case 4:ft(o,10);break;case 3:ft(o,6);break;default:ft(o,2)}}}function yt(o,u){let d=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(d*=2),d*u}function ft(o,u){if(o.j.info("Error code "+u),u==2){var d=_(o.fb,o),g=o.Xa;const P=!g;g=new Re(g||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||ht(g,"https"),Lt(g),P?Gn(g.toString(),d):Nr(g.toString(),d)}else Rn(2);o.G=0,o.l&&o.l.sa(u),nr(o),W(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Rn(2)):(this.j.info("Failed to ping google.com"),Rn(1))};function nr(o){if(o.G=0,o.ka=[],o.l){const u=Xe(o.h);(u.length!=0||o.i.length!=0)&&(R(o.ka,u),R(o.ka,o.i),o.h.i.length=0,O(o.i),o.i.length=0),o.l.ra()}}function xn(o,u,d){var g=d instanceof Re?Ee(d):new Re(d);if(g.g!="")u&&(g.g=u+"."+g.g),dt(g,g.s);else{var P=l.location;g=P.protocol,u=u?u+"."+P.hostname:P.hostname,P=+P.port;var V=new Re(null);g&&ht(V,g),u&&(V.g=u),P&&dt(V,P),d&&(V.l=d),g=V}return d=o.D,u=o.ya,d&&u&&we(g,d,u),we(g,"VER",o.la),It(o,g),g}function Kr(o,u,d){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new he(new nt({eb:d})):new he(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function rr(){}n=rr.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Kn(){}Kn.prototype.g=function(o,u){return new At(o,u)};function At(o,u){Ut.call(this),this.g=new Zt(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!$(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!$(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Qn(this)}w(At,Ut),At.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},At.prototype.close=function(){qt(this.g)},At.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.u&&(d={},d.__data__=Hi(o),o=d);u.i.push(new $u(u.Ya++,o)),u.G==3&&Ae(u)},At.prototype.N=function(){this.g.l=null,delete this.j,qt(this.g),delete this.g,At.aa.N.call(this)};function En(o){ma.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const d in u){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}w(En,ma);function Dr(){Cs.call(this),this.status=1}w(Dr,Cs);function Qn(o){this.g=o}w(Qn,rr),Qn.prototype.ua=function(){Qt(this.g,"a")},Qn.prototype.ta=function(o){Qt(this.g,new En(o))},Qn.prototype.sa=function(o){Qt(this.g,new Dr)},Qn.prototype.ra=function(){Qt(this.g,"b")},Kn.prototype.createWebChannel=Kn.prototype.g,At.prototype.send=At.prototype.o,At.prototype.open=At.prototype.m,At.prototype.close=At.prototype.close,_v=function(){return new Kn},gv=function(){return ho()},mv=Ti,qh={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Wn.NO_ERROR=0,Wn.TIMEOUT=8,Wn.HTTP_ERROR=6,vc=Wn,Wl.COMPLETE="complete",pv=Wl,zl.EventType=Rs,Rs.OPEN="a",Rs.CLOSE="b",Rs.ERROR="c",Rs.MESSAGE="d",Ut.prototype.listen=Ut.prototype.K,Ua=zl,he.prototype.listenOnce=he.prototype.L,he.prototype.getLastError=he.prototype.Ka,he.prototype.getLastErrorCode=he.prototype.Ba,he.prototype.getStatus=he.prototype.Z,he.prototype.getResponseJson=he.prototype.Oa,he.prototype.getResponseText=he.prototype.oa,he.prototype.send=he.prototype.ea,he.prototype.setWithCredentials=he.prototype.Ha,fv=he}).apply(typeof nc<"u"?nc:typeof self<"u"?self:typeof window<"u"?window:{});const _p="@firebase/firestore",vp="4.8.0";/**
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
 */const no=new cu("@firebase/firestore");function To(){return no.logLevel}function J(n,...e){if(no.logLevel<=Fe.DEBUG){const t=e.map(xd);no.debug(`Firestore (${ha}): ${n}`,...t)}}function Li(n,...e){if(no.logLevel<=Fe.ERROR){const t=e.map(xd);no.error(`Firestore (${ha}): ${n}`,...t)}}function ro(n,...e){if(no.logLevel<=Fe.WARN){const t=e.map(xd);no.warn(`Firestore (${ha}): ${n}`,...t)}}function xd(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function le(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,vv(n,r,t)}function vv(n,e,t){let r=`FIRESTORE (${ha}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Li(r),new Error(r)}function ut(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||vv(e,i,r)}function Me(n,e){return n}/**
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
 */const x={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class B extends Fi{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class ai{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class S0{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class R0{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(sr.UNAUTHENTICATED)))}shutdown(){}}class C0{constructor(e){this.t=e,this.currentUser=sr.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ut(this.o===void 0,42304);let r=this.i;const i=c=>this.i!==r?(r=this.i,t(c)):Promise.resolve();let s=new ai;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new ai,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const c=s;e.enqueueRetryable((async()=>{await c.promise,await i(this.currentUser)}))},l=c=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((c=>l(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new ai)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ut(typeof r.accessToken=="string",31837,{l:r}),new S0(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ut(e===null||typeof e=="string",2055,{h:e}),new sr(e)}}class P0{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=sr.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class k0{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new P0(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(sr.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class yp{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class N0{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ar(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ut(this.o===void 0,3512);const r=s=>{s.error!=null&&J("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,J("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};const i=s=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new yp(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ut(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new yp(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D0(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */function yv(){return new TextEncoder}/**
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
 */class Ld{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=D0(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function Ve(n,e){return n<e?-1:n>e?1:0}function Bh(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return Ve(r,i);{const s=yv(),a=O0(s.encode(wp(n,t)),s.encode(wp(e,t)));return a!==0?a:Ve(r,i)}}t+=r>65535?2:1}return Ve(n.length,e.length)}function wp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function O0(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Ve(n[t],e[t]);return Ve(n.length,e.length)}function Go(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */const Ep="__name__";class Qr{constructor(e,t,r){t===void 0?t=0:t>e.length&&le(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&le(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Qr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Qr?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=Qr.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return Ve(e.length,t.length)}static compareSegments(e,t){const r=Qr.isNumericId(e),i=Qr.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?Qr.extractNumericId(e).compare(Qr.extractNumericId(t)):Bh(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ls.fromString(e.substring(4,e.length-2))}}class ot extends Qr{construct(e,t,r){return new ot(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new B(x.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new ot(t)}static emptyPath(){return new ot([])}}const V0=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class $n extends Qr{construct(e,t,r){return new $n(e,t,r)}static isValidIdentifier(e){return V0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),$n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ep}static keyField(){return new $n([Ep])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new B(x.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new B(x.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new B(x.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(s(),i++)}if(s(),a)throw new B(x.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new $n(t)}static emptyPath(){return new $n([])}}/**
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
 */class ie{constructor(e){this.path=e}static fromPath(e){return new ie(ot.fromString(e))}static fromName(e){return new ie(ot.fromString(e).popFirst(5))}static empty(){return new ie(ot.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ot.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ot.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ie(new ot(e.slice()))}}/**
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
 */function wv(n,e,t){if(!t)throw new B(x.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function M0(n,e,t,r){if(e===!0&&r===!0)throw new B(x.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Tp(n){if(!ie.isDocumentKey(n))throw new B(x.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Ip(n){if(ie.isDocumentKey(n))throw new B(x.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Ev(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function fu(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":le(12329,{type:typeof n})}function Ko(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new B(x.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=fu(n);throw new B(x.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function x0(n,e){if(e<=0)throw new B(x.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function on(n,e){const t={typeString:n};return e&&(t.value=e),t}function Pl(n,e){if(!Ev(n))throw new B(x.INVALID_ARGUMENT,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new B(x.INVALID_ARGUMENT,t);return!0}/**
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
 */const Ap=-62135596800,bp=1e6;class Et{static now(){return Et.fromMillis(Date.now())}static fromDate(e){return Et.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*bp);return new Et(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new B(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new B(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Ap)throw new B(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new B(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/bp}_compareTo(e){return this.seconds===e.seconds?Ve(this.nanoseconds,e.nanoseconds):Ve(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Et._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Pl(e,Et._jsonSchema))return new Et(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Ap;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Et._jsonSchemaVersion="firestore/timestamp/1.0",Et._jsonSchema={type:on("string",Et._jsonSchemaVersion),seconds:on("number"),nanoseconds:on("number")};/**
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
 */class ge{static fromTimestamp(e){return new ge(e)}static min(){return new ge(new Et(0,0))}static max(){return new ge(new Et(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const ol=-1;function L0(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ge.fromTimestamp(r===1e9?new Et(t+1,0):new Et(t,r));return new ms(i,ie.empty(),e)}function F0(n){return new ms(n.readTime,n.key,ol)}class ms{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new ms(ge.min(),ie.empty(),ol)}static max(){return new ms(ge.max(),ie.empty(),ol)}}function U0(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ie.comparator(n.documentKey,e.documentKey),t!==0?t:Ve(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $0="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class q0{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function pu(n){if(n.code!==x.FAILED_PRECONDITION||n.message!==$0)throw n;J("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&le(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):L.reject(t)}static resolve(e){return new L(((t,r)=>{t(e)}))}static reject(e){return new L(((t,r)=>{r(e)}))}static waitFor(e){return new L(((t,r)=>{let i=0,s=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++s,a&&s===i&&t()}),(c=>r(c)))})),a=!0,s===i&&t()}))}static or(e){let t=L.resolve(!1);for(const r of e)t=t.next((i=>i?L.resolve(i):r()));return t}static forEach(e,t){const r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new L(((r,i)=>{const s=e.length,a=new Array(s);let l=0;for(let c=0;c<s;c++){const h=c;t(e[h]).next((p=>{a[h]=p,++l,l===s&&r(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new L(((r,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}}function B0(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function da(n){return n.name==="IndexedDbTransactionError"}/**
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
 */const z0=-1;function kl(n){return n==null}function Lc(n){return n===0&&1/n==-1/0}function j0(n){return typeof n=="number"&&Number.isInteger(n)&&!Lc(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const Tv="";function H0(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Sp(e)),e=W0(n.get(t),e);return Sp(e)}function W0(n,e){let t=e;const r=n.length;for(let i=0;i<r;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case Tv:t+="";break;default:t+=s}}return t}function Sp(n){return n+Tv+""}/**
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
 */function Rp(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function so(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function G0(n,e){const t=[];for(const r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Iv(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Wt{constructor(e,t){this.comparator=e,this.root=t||kn.EMPTY}insert(e,t){return new Wt(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,kn.BLACK,null,null))}remove(e){return new Wt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,kn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new rc(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new rc(this.root,e,this.comparator,!1)}getReverseIterator(){return new rc(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new rc(this.root,e,this.comparator,!0)}}class rc{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class kn{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??kn.RED,this.left=i??kn.EMPTY,this.right=s??kn.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new kn(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return kn.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return kn.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,kn.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,kn.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw le(43730,{key:this.key,value:this.value});if(this.right.isRed())throw le(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw le(27949);return e+(this.isRed()?0:1)}}kn.EMPTY=null,kn.RED=!0,kn.BLACK=!1;kn.EMPTY=new class{constructor(){this.size=0}get key(){throw le(57766)}get value(){throw le(16141)}get color(){throw le(16727)}get left(){throw le(29726)}get right(){throw le(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new kn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class gn{constructor(e){this.comparator=e,this.data=new Wt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Cp(this.data.getIterator())}getIteratorFrom(e){return new Cp(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof gn)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new gn(this.comparator);return t.data=e,t}}class Cp{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr{constructor(e){this.fields=e,e.sort($n.comparator)}static empty(){return new Sr([])}unionWith(e){let t=new gn($n.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Sr(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Go(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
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
 */class Av extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Av("Invalid base64 string: "+s):s}})(e);return new On(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new On(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ve(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}On.EMPTY_BYTE_STRING=new On("");const K0=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function gs(n){if(ut(!!n,39018),typeof n=="string"){let e=0;const t=K0.exec(n);if(ut(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:zt(n.seconds),nanos:zt(n.nanos)}}function zt(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function _s(n){return typeof n=="string"?On.fromBase64String(n):On.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bv="server_timestamp",Sv="__type__",Rv="__previous_value__",Cv="__local_write_time__";function gu(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Sv])===null||t===void 0?void 0:t.stringValue)===bv}function _u(n){const e=n.mapValue.fields[Rv];return gu(e)?_u(e):e}function al(n){const e=gs(n.mapValue.fields[Cv].timestampValue);return new Et(e.seconds,e.nanos)}/**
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
 */class Q0{constructor(e,t,r,i,s,a,l,c,h,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=h,this.isUsingEmulator=p}}const Fc="(default)";class ll{constructor(e,t){this.projectId=e,this.database=t||Fc}static empty(){return new ll("","")}get isDefaultDatabase(){return this.database===Fc}isEqual(e){return e instanceof ll&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pv="__type__",Y0="__max__",ic={mapValue:{}},kv="__vector__",Uc="value";function vs(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?gu(n)?4:X0(n)?9007199254740991:J0(n)?10:11:le(28295,{value:n})}function pi(n,e){if(n===e)return!0;const t=vs(n);if(t!==vs(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return al(n).isEqual(al(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=gs(i.timestampValue),l=gs(s.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return _s(i.bytesValue).isEqual(_s(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return zt(i.geoPointValue.latitude)===zt(s.geoPointValue.latitude)&&zt(i.geoPointValue.longitude)===zt(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return zt(i.integerValue)===zt(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=zt(i.doubleValue),l=zt(s.doubleValue);return a===l?Lc(a)===Lc(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return Go(n.arrayValue.values||[],e.arrayValue.values||[],pi);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},l=s.mapValue.fields||{};if(Rp(a)!==Rp(l))return!1;for(const c in a)if(a.hasOwnProperty(c)&&(l[c]===void 0||!pi(a[c],l[c])))return!1;return!0})(n,e);default:return le(52216,{left:n})}}function cl(n,e){return(n.values||[]).find((t=>pi(t,e)))!==void 0}function Qo(n,e){if(n===e)return 0;const t=vs(n),r=vs(e);if(t!==r)return Ve(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ve(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const l=zt(s.integerValue||s.doubleValue),c=zt(a.integerValue||a.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1})(n,e);case 3:return Pp(n.timestampValue,e.timestampValue);case 4:return Pp(al(n),al(e));case 5:return Bh(n.stringValue,e.stringValue);case 6:return(function(s,a){const l=_s(s),c=_s(a);return l.compareTo(c)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const l=s.split("/"),c=a.split("/");for(let h=0;h<l.length&&h<c.length;h++){const p=Ve(l[h],c[h]);if(p!==0)return p}return Ve(l.length,c.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const l=Ve(zt(s.latitude),zt(a.latitude));return l!==0?l:Ve(zt(s.longitude),zt(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return kp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var l,c,h,p;const m=s.fields||{},_=a.fields||{},I=(l=m[Uc])===null||l===void 0?void 0:l.arrayValue,w=(c=_[Uc])===null||c===void 0?void 0:c.arrayValue,O=Ve(((h=I==null?void 0:I.values)===null||h===void 0?void 0:h.length)||0,((p=w==null?void 0:w.values)===null||p===void 0?void 0:p.length)||0);return O!==0?O:kp(I,w)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===ic.mapValue&&a===ic.mapValue)return 0;if(s===ic.mapValue)return 1;if(a===ic.mapValue)return-1;const l=s.fields||{},c=Object.keys(l),h=a.fields||{},p=Object.keys(h);c.sort(),p.sort();for(let m=0;m<c.length&&m<p.length;++m){const _=Bh(c[m],p[m]);if(_!==0)return _;const I=Qo(l[c[m]],h[p[m]]);if(I!==0)return I}return Ve(c.length,p.length)})(n.mapValue,e.mapValue);default:throw le(23264,{le:t})}}function Pp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Ve(n,e);const t=gs(n),r=gs(e),i=Ve(t.seconds,r.seconds);return i!==0?i:Ve(t.nanos,r.nanos)}function kp(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=Qo(t[i],r[i]);if(s)return s}return Ve(t.length,r.length)}function Yo(n){return zh(n)}function zh(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const r=gs(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return _s(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ie.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(const s of t.values||[])i?i=!1:r+=",",r+=zh(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){const r=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const a of r)s?s=!1:i+=",",i+=`${a}:${zh(t.fields[a])}`;return i+"}"})(n.mapValue):le(61005,{value:n})}function yc(n){switch(vs(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=_u(n);return e?16+yc(e):16;case 5:return 2*n.stringValue.length;case 6:return _s(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+yc(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return so(r.fields,((s,a)=>{i+=s.length+yc(a)})),i})(n.mapValue);default:throw le(13486,{value:n})}}function $c(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function jh(n){return!!n&&"integerValue"in n}function Fd(n){return!!n&&"arrayValue"in n}function Np(n){return!!n&&"nullValue"in n}function Dp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function ch(n){return!!n&&"mapValue"in n}function J0(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Pv])===null||t===void 0?void 0:t.stringValue)===kv}function Qa(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return so(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Qa(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Qa(n.arrayValue.values[t]);return e}return Object.assign({},n)}function X0(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Y0}/**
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
 */class lr{constructor(e){this.value=e}static empty(){return new lr({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!ch(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Qa(t)}setAll(e){let t=$n.emptyPath(),r={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){const c=this.getFieldsMap(t);this.applyChanges(c,r,i),r={},i=[],t=l.popLast()}a?r[l.lastSegment()]=Qa(a):i.push(l.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());ch(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return pi(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];ch(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){so(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new lr(Qa(this.value))}}/**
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
 */class bn{constructor(e,t,r,i,s,a,l){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=l}static newInvalidDocument(e){return new bn(e,0,ge.min(),ge.min(),ge.min(),lr.empty(),0)}static newFoundDocument(e,t,r,i){return new bn(e,1,t,ge.min(),r,i,0)}static newNoDocument(e,t){return new bn(e,2,t,ge.min(),ge.min(),lr.empty(),0)}static newUnknownDocument(e,t){return new bn(e,3,t,ge.min(),ge.min(),lr.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ge.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lr.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lr.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ge.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof bn&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new bn(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Jo{constructor(e,t){this.position=e,this.inclusive=t}}function Op(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){const s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ie.comparator(ie.fromName(a.referenceValue),t.key):r=Qo(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Vp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!pi(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class ul{constructor(e,t="asc"){this.field=e,this.dir=t}}function Z0(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Nv{}class sn extends Nv{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new t1(e,t,r):t==="array-contains"?new i1(e,r):t==="in"?new s1(e,r):t==="not-in"?new o1(e,r):t==="array-contains-any"?new a1(e,r):new sn(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new n1(e,r):new r1(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Qo(t,this.value)):t!==null&&vs(this.value)===vs(t)&&this.matchesComparison(Qo(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return le(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class zr extends Nv{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new zr(e,t)}matches(e){return Dv(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Dv(n){return n.op==="and"}function Ov(n){return e1(n)&&Dv(n)}function e1(n){for(const e of n.filters)if(e instanceof zr)return!1;return!0}function Hh(n){if(n instanceof sn)return n.field.canonicalString()+n.op.toString()+Yo(n.value);if(Ov(n))return n.filters.map((e=>Hh(e))).join(",");{const e=n.filters.map((t=>Hh(t))).join(",");return`${n.op}(${e})`}}function Vv(n,e){return n instanceof sn?(function(r,i){return i instanceof sn&&r.op===i.op&&r.field.isEqual(i.field)&&pi(r.value,i.value)})(n,e):n instanceof zr?(function(r,i){return i instanceof zr&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,l)=>s&&Vv(a,i.filters[l])),!0):!1})(n,e):void le(19439)}function Mv(n){return n instanceof sn?(function(t){return`${t.field.canonicalString()} ${t.op} ${Yo(t.value)}`})(n):n instanceof zr?(function(t){return t.op.toString()+" {"+t.getFilters().map(Mv).join(" ,")+"}"})(n):"Filter"}class t1 extends sn{constructor(e,t,r){super(e,t,r),this.key=ie.fromName(r.referenceValue)}matches(e){const t=ie.comparator(e.key,this.key);return this.matchesComparison(t)}}class n1 extends sn{constructor(e,t){super(e,"in",t),this.keys=xv("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class r1 extends sn{constructor(e,t){super(e,"not-in",t),this.keys=xv("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function xv(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>ie.fromName(r.referenceValue)))}class i1 extends sn{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Fd(t)&&cl(t.arrayValue,this.value)}}class s1 extends sn{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&cl(this.value.arrayValue,t)}}class o1 extends sn{constructor(e,t){super(e,"not-in",t)}matches(e){if(cl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!cl(this.value.arrayValue,t)}}class a1 extends sn{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Fd(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>cl(this.value.arrayValue,r)))}}/**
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
 */class l1{constructor(e,t=null,r=[],i=[],s=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=l,this.Pe=null}}function Mp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new l1(n,e,t,r,i,s,a)}function Ud(n){const e=Me(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Hh(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),kl(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Yo(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Yo(r))).join(",")),e.Pe=t}return e.Pe}function $d(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Z0(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Vv(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Vp(n.startAt,e.startAt)&&Vp(n.endAt,e.endAt)}function Wh(n){return ie.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class oo{constructor(e,t=null,r=[],i=[],s=null,a="F",l=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=l,this.endAt=c,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function c1(n,e,t,r,i,s,a,l){return new oo(n,e,t,r,i,s,a,l)}function qd(n){return new oo(n)}function xp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Bd(n){return n.collectionGroup!==null}function Oo(n){const e=Me(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new gn($n.comparator);return a.filters.forEach((c=>{c.getFlattenedFilters().forEach((h=>{h.isInequality()&&(l=l.add(h.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new ul(s,r))})),t.has($n.keyField().canonicalString())||e.Te.push(new ul($n.keyField(),r))}return e.Te}function li(n){const e=Me(n);return e.Ie||(e.Ie=Lv(e,Oo(n))),e.Ie}function u1(n){const e=Me(n);return e.de||(e.de=Lv(e,n.explicitOrderBy)),e.de}function Lv(n,e){if(n.limitType==="F")return Mp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new ul(i.field,s)}));const t=n.endAt?new Jo(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Jo(n.startAt.position,n.startAt.inclusive):null;return Mp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Gh(n,e){const t=n.filters.concat([e]);return new oo(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function qc(n,e,t){return new oo(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function vu(n,e){return $d(li(n),li(e))&&n.limitType===e.limitType}function Fv(n){return`${Ud(li(n))}|lt:${n.limitType}`}function Io(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Mv(i))).join(", ")}]`),kl(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Yo(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Yo(i))).join(",")),`Target(${r})`})(li(n))}; limitType=${n.limitType})`}function yu(n,e){return e.isFoundDocument()&&(function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ie.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(const s of Oo(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,l,c){const h=Op(a,l,c);return a.inclusive?h<=0:h<0})(r.startAt,Oo(r),i)||r.endAt&&!(function(a,l,c){const h=Op(a,l,c);return a.inclusive?h>=0:h>0})(r.endAt,Oo(r),i))})(n,e)}function h1(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Uv(n){return(e,t)=>{let r=!1;for(const i of Oo(n)){const s=d1(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function d1(n,e,t){const r=n.field.isKeyField()?ie.comparator(e.key,t.key):(function(s,a,l){const c=a.data.field(s),h=l.data.field(s);return c!==null&&h!==null?Qo(c,h):le(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return le(19790,{direction:n.dir})}}/**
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
 */class ao{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){so(this.inner,((t,r)=>{for(const[i,s]of r)e(i,s)}))}isEmpty(){return Iv(this.inner)}size(){return this.innerSize}}/**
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
 */const f1=new Wt(ie.comparator);function ys(){return f1}const $v=new Wt(ie.comparator);function $a(...n){let e=$v;for(const t of n)e=e.insert(t.key,t);return e}function p1(n){let e=$v;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Bs(){return Ya()}function qv(){return Ya()}function Ya(){return new ao((n=>n.toString()),((n,e)=>n.isEqual(e)))}const m1=new gn(ie.comparator);function Ke(...n){let e=m1;for(const t of n)e=e.add(t);return e}const g1=new gn(Ve);function _1(){return g1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zd(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Lc(e)?"-0":e}}function Bv(n){return{integerValue:""+n}}function v1(n,e){return j0(e)?Bv(e):zd(n,e)}/**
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
 */class wu{constructor(){this._=void 0}}function y1(n,e,t){return n instanceof hl?(function(i,s){const a={fields:{[Sv]:{stringValue:bv},[Cv]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&gu(s)&&(s=_u(s)),s&&(a.fields[Rv]=s),{mapValue:a}})(t,e):n instanceof dl?zv(n,e):n instanceof fl?jv(n,e):(function(i,s){const a=E1(i,s),l=Lp(a)+Lp(i.Ee);return jh(a)&&jh(i.Ee)?Bv(l):zd(i.serializer,l)})(n,e)}function w1(n,e,t){return n instanceof dl?zv(n,e):n instanceof fl?jv(n,e):t}function E1(n,e){return n instanceof Bc?(function(r){return jh(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}class hl extends wu{}class dl extends wu{constructor(e){super(),this.elements=e}}function zv(n,e){const t=Hv(e);for(const r of n.elements)t.some((i=>pi(i,r)))||t.push(r);return{arrayValue:{values:t}}}class fl extends wu{constructor(e){super(),this.elements=e}}function jv(n,e){let t=Hv(e);for(const r of n.elements)t=t.filter((i=>!pi(i,r)));return{arrayValue:{values:t}}}class Bc extends wu{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Lp(n){return zt(n.integerValue||n.doubleValue)}function Hv(n){return Fd(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class T1{constructor(e,t){this.field=e,this.transform=t}}function I1(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof dl&&i instanceof dl||r instanceof fl&&i instanceof fl?Go(r.elements,i.elements,pi):r instanceof Bc&&i instanceof Bc?pi(r.Ee,i.Ee):r instanceof hl&&i instanceof hl})(n.transform,e.transform)}class br{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new br}static exists(e){return new br(void 0,e)}static updateTime(e){return new br(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function wc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Eu{}function Wv(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new jd(n.key,br.none()):new Nl(n.key,n.data,br.none());{const t=n.data,r=lr.empty();let i=new gn($n.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new lo(n.key,r,new Sr(i.toArray()),br.none())}}function A1(n,e,t){n instanceof Nl?(function(i,s,a){const l=i.value.clone(),c=Up(i.fieldTransforms,s,a.transformResults);l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof lo?(function(i,s,a){if(!wc(i.precondition,s))return void s.convertToUnknownDocument(a.version);const l=Up(i.fieldTransforms,s,a.transformResults),c=s.data;c.setAll(Gv(i)),c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Ja(n,e,t,r){return n instanceof Nl?(function(s,a,l,c){if(!wc(s.precondition,a))return l;const h=s.value.clone(),p=$p(s.fieldTransforms,c,a);return h.setAll(p),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof lo?(function(s,a,l,c){if(!wc(s.precondition,a))return l;const h=$p(s.fieldTransforms,c,a),p=a.data;return p.setAll(Gv(s)),p.setAll(h),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((m=>m.field)))})(n,e,t,r):(function(s,a,l){return wc(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function Fp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Go(r,i,((s,a)=>I1(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Nl extends Eu{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class lo extends Eu{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function Gv(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}})),e}function Up(n,e,t){const r=new Map;ut(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const s=n[i],a=s.transform,l=e.data.field(s.field);r.set(s.field,w1(a,l,t[i]))}return r}function $p(n,e,t){const r=new Map;for(const i of n){const s=i.transform,a=t.data.field(i.field);r.set(i.field,y1(s,a,e))}return r}class jd extends Eu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Kv extends Eu{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class b1{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&A1(s,e,r[i])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ja(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Ja(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=qv();return this.mutations.forEach((i=>{const s=e.get(i.key),a=s.overlayedDocument;let l=this.applyToLocalView(a,s.mutatedFields);l=t.has(i.key)?null:l;const c=Wv(a,l);c!==null&&r.set(i.key,c),a.isValidDocument()||a.convertToNoDocument(ge.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Ke())}isEqual(e){return this.batchId===e.batchId&&Go(this.mutations,e.mutations,((t,r)=>Fp(t,r)))&&Go(this.baseMutations,e.baseMutations,((t,r)=>Fp(t,r)))}}/**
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
 */class S1{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class R1{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}}/**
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
 */class C1{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var nn,ze;function P1(n){switch(n){case x.OK:return le(64938);case x.CANCELLED:case x.UNKNOWN:case x.DEADLINE_EXCEEDED:case x.RESOURCE_EXHAUSTED:case x.INTERNAL:case x.UNAVAILABLE:case x.UNAUTHENTICATED:return!1;case x.INVALID_ARGUMENT:case x.NOT_FOUND:case x.ALREADY_EXISTS:case x.PERMISSION_DENIED:case x.FAILED_PRECONDITION:case x.ABORTED:case x.OUT_OF_RANGE:case x.UNIMPLEMENTED:case x.DATA_LOSS:return!0;default:return le(15467,{code:n})}}function Qv(n){if(n===void 0)return Li("GRPC error has no .code"),x.UNKNOWN;switch(n){case nn.OK:return x.OK;case nn.CANCELLED:return x.CANCELLED;case nn.UNKNOWN:return x.UNKNOWN;case nn.DEADLINE_EXCEEDED:return x.DEADLINE_EXCEEDED;case nn.RESOURCE_EXHAUSTED:return x.RESOURCE_EXHAUSTED;case nn.INTERNAL:return x.INTERNAL;case nn.UNAVAILABLE:return x.UNAVAILABLE;case nn.UNAUTHENTICATED:return x.UNAUTHENTICATED;case nn.INVALID_ARGUMENT:return x.INVALID_ARGUMENT;case nn.NOT_FOUND:return x.NOT_FOUND;case nn.ALREADY_EXISTS:return x.ALREADY_EXISTS;case nn.PERMISSION_DENIED:return x.PERMISSION_DENIED;case nn.FAILED_PRECONDITION:return x.FAILED_PRECONDITION;case nn.ABORTED:return x.ABORTED;case nn.OUT_OF_RANGE:return x.OUT_OF_RANGE;case nn.UNIMPLEMENTED:return x.UNIMPLEMENTED;case nn.DATA_LOSS:return x.DATA_LOSS;default:return le(39323,{code:n})}}(ze=nn||(nn={}))[ze.OK=0]="OK",ze[ze.CANCELLED=1]="CANCELLED",ze[ze.UNKNOWN=2]="UNKNOWN",ze[ze.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ze[ze.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ze[ze.NOT_FOUND=5]="NOT_FOUND",ze[ze.ALREADY_EXISTS=6]="ALREADY_EXISTS",ze[ze.PERMISSION_DENIED=7]="PERMISSION_DENIED",ze[ze.UNAUTHENTICATED=16]="UNAUTHENTICATED",ze[ze.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ze[ze.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ze[ze.ABORTED=10]="ABORTED",ze[ze.OUT_OF_RANGE=11]="OUT_OF_RANGE",ze[ze.UNIMPLEMENTED=12]="UNIMPLEMENTED",ze[ze.INTERNAL=13]="INTERNAL",ze[ze.UNAVAILABLE=14]="UNAVAILABLE",ze[ze.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const k1=new ls([4294967295,4294967295],0);function qp(n){const e=yv().encode(n),t=new dv;return t.update(e),new Uint8Array(t.digest())}function Bp(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new ls([t,r],0),new ls([i,s],0)]}class Hd{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new qa(`Invalid padding: ${t}`);if(r<0)throw new qa(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new qa(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new qa(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=ls.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(ls.fromNumber(r)));return i.compare(k1)===1&&(i=new ls([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=qp(e),[r,i]=Bp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new Hd(s,i,t);return r.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;const t=qp(e),[r,i]=Bp(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(r,i,s);this.we(a)}}we(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class qa extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Tu{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const i=new Map;return i.set(e,Dl.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Tu(ge.min(),i,new Wt(Ve),ys(),Ke())}}class Dl{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new Dl(r,t,Ke(),Ke(),Ke())}}/**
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
 */class Ec{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}}class Yv{constructor(e,t){this.targetId=e,this.De=t}}class Jv{constructor(e,t,r=On.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}}class zp{constructor(){this.ve=0,this.Ce=jp(),this.Fe=On.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Ke(),t=Ke(),r=Ke();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:le(38017,{changeType:s})}})),new Dl(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=jp()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ut(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class N1{constructor(e){this.We=e,this.Ge=new Map,this.ze=ys(),this.je=sc(),this.Je=sc(),this.He=new Wt(Ve)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:le(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,r=e.De.count,i=this.st(t);if(i){const s=i.target;if(Wh(s))if(r===0){const a=new ie(s.path);this.Xe(t,a,bn.newNoDocument(a,ge.min()))}else ut(r===1,20013,{expectedCount:r});else{const a=this.ot(t);if(a!==r){const l=this._t(e),c=l?this.ut(l,e,a):1;if(c!==0){this.rt(t);const h=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t;let a,l;try{a=_s(r).toUint8Array()}catch(c){if(c instanceof Av)return ro("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new Hd(a,i,s)}catch(c){return ro(c instanceof qa?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.fe===0?null:l}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){const r=this.We.getRemoteKeysForTarget(t);let i=0;return r.forEach((s=>{const a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,s,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((s,a)=>{const l=this.st(a);if(l){if(s.current&&Wh(l.target)){const c=new ie(l.target.path);this.Tt(c).has(a)||this.It(a,c)||this.Xe(a,c,bn.newNoDocument(c,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=Ke();this.Je.forEach(((s,a)=>{let l=!0;a.forEachWhile((c=>{const h=this.st(c);return!h||h.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));const i=new Tu(e,t,this.He,this.ze,r);return this.ze=ys(),this.je=sc(),this.Je=sc(),this.He=new Wt(Ve),i}Ze(e,t){if(!this.nt(e))return;const r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new zp,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new gn(Ve),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new gn(Ve),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||J("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new zp),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function sc(){return new Wt(ie.comparator)}function jp(){return new Wt(ie.comparator)}const D1={asc:"ASCENDING",desc:"DESCENDING"},O1={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},V1={and:"AND",or:"OR"};class M1{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Kh(n,e){return n.useProto3Json||kl(e)?e:{value:e}}function zc(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Xv(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function x1(n,e){return zc(n,e.toTimestamp())}function Oi(n){return ut(!!n,49232),ge.fromTimestamp((function(t){const r=gs(t);return new Et(r.seconds,r.nanos)})(n))}function Wd(n,e){return Qh(n,e).canonicalString()}function Qh(n,e){const t=(function(i){return new ot(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Zv(n){const e=ot.fromString(n);return ut(sy(e),10190,{key:e.toString()}),e}function jc(n,e){return Wd(n.databaseId,e.path)}function Xa(n,e){const t=Zv(e);if(t.get(1)!==n.databaseId.projectId)throw new B(x.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new B(x.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ie(ty(t))}function ey(n,e){return Wd(n.databaseId,e)}function L1(n){const e=Zv(n);return e.length===4?ot.emptyPath():ty(e)}function Hp(n){return new ot(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ty(n){return ut(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Wp(n,e,t){return{name:jc(n,e),fields:t.value.mapValue.fields}}function F1(n,e){return"found"in e?(function(r,i){ut(!!i.found,43571),i.found.name,i.found.updateTime;const s=Xa(r,i.found.name),a=Oi(i.found.updateTime),l=i.found.createTime?Oi(i.found.createTime):ge.min(),c=new lr({mapValue:{fields:i.found.fields}});return bn.newFoundDocument(s,a,l,c)})(n,e):"missing"in e?(function(r,i){ut(!!i.missing,3894),ut(!!i.readTime,22933);const s=Xa(r,i.missing),a=Oi(i.readTime);return bn.newNoDocument(s,a)})(n,e):le(7234,{result:e})}function U1(n,e){let t;if("targetChange"in e){e.targetChange;const r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:le(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,p){return h.useProto3Json?(ut(p===void 0||typeof p=="string",58123),On.fromBase64String(p||"")):(ut(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),On.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(h){const p=h.code===void 0?x.UNKNOWN:Qv(h.code);return new B(p,h.message||"")})(a);t=new Jv(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=Xa(n,r.document.name),s=Oi(r.document.updateTime),a=r.document.createTime?Oi(r.document.createTime):ge.min(),l=new lr({mapValue:{fields:r.document.fields}}),c=bn.newFoundDocument(i,s,a,l),h=r.targetIds||[],p=r.removedTargetIds||[];t=new Ec(h,p,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=Xa(n,r.document),s=r.readTime?Oi(r.readTime):ge.min(),a=bn.newNoDocument(i,s),l=r.removedTargetIds||[];t=new Ec([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=Xa(n,r.document),s=r.removedTargetIds||[];t=new Ec([],s,i,null)}else{if(!("filter"in e))return le(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,a=new C1(i,s),l=r.targetId;t=new Yv(l,a)}}return t}function $1(n,e){let t;if(e instanceof Nl)t={update:Wp(n,e.key,e.value)};else if(e instanceof jd)t={delete:jc(n,e.key)};else if(e instanceof lo)t={update:Wp(n,e.key,e.data),updateMask:K1(e.fieldMask)};else{if(!(e instanceof Kv))return le(16599,{Rt:e.type});t={verify:jc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const l=a.transform;if(l instanceof hl)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof dl)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof fl)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Bc)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw le(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:x1(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:le(27497)})(n,e.precondition)),t}function q1(n,e){return{documents:[ey(n,e.path)]}}function ny(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=ey(n,i);const s=(function(h){if(h.length!==0)return iy(zr.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(h){if(h.length!==0)return h.map((p=>(function(_){return{field:ts(_.field),direction:H1(_.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const l=Kh(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function B1(n,e,t,r){const{Vt:i,parent:s}=ny(n,e),a={},l=[];let c=0;return t.forEach((h=>{const p="aggregate_"+c++;a[p]=h.alias,h.aggregateType==="count"?l.push({alias:p,count:{}}):h.aggregateType==="avg"?l.push({alias:p,avg:{field:ts(h.fieldPath)}}):h.aggregateType==="sum"&&l.push({alias:p,sum:{field:ts(h.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:l,structuredQuery:i.structuredQuery},parent:i.parent},ft:a,parent:s}}function z1(n){let e=L1(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let i=null;if(r>0){ut(r===1,65062);const p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=(function(m){const _=ry(m);return _ instanceof zr&&Ov(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(m){return m.map((_=>(function(w){return new ul(Ao(w.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(w.direction))})(_)))})(t.orderBy));let l=null;t.limit&&(l=(function(m){let _;return _=typeof m=="object"?m.value:m,kl(_)?null:_})(t.limit));let c=null;t.startAt&&(c=(function(m){const _=!!m.before,I=m.values||[];return new Jo(I,_)})(t.startAt));let h=null;return t.endAt&&(h=(function(m){const _=!m.before,I=m.values||[];return new Jo(I,_)})(t.endAt)),c1(e,i,a,s,l,"F",c,h)}function j1(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return le(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function ry(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Ao(t.unaryFilter.field);return sn.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Ao(t.unaryFilter.field);return sn.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Ao(t.unaryFilter.field);return sn.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Ao(t.unaryFilter.field);return sn.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return le(61313);default:return le(60726)}})(n):n.fieldFilter!==void 0?(function(t){return sn.create(Ao(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return le(58110);default:return le(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return zr.create(t.compositeFilter.filters.map((r=>ry(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return le(1026)}})(t.compositeFilter.op))})(n):le(30097,{filter:n})}function H1(n){return D1[n]}function W1(n){return O1[n]}function G1(n){return V1[n]}function ts(n){return{fieldPath:n.canonicalString()}}function Ao(n){return $n.fromServerFormat(n.fieldPath)}function iy(n){return n instanceof sn?(function(t){if(t.op==="=="){if(Dp(t.value))return{unaryFilter:{field:ts(t.field),op:"IS_NAN"}};if(Np(t.value))return{unaryFilter:{field:ts(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Dp(t.value))return{unaryFilter:{field:ts(t.field),op:"IS_NOT_NAN"}};if(Np(t.value))return{unaryFilter:{field:ts(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ts(t.field),op:W1(t.op),value:t.value}}})(n):n instanceof zr?(function(t){const r=t.getFilters().map((i=>iy(i)));return r.length===1?r[0]:{compositeFilter:{op:G1(t.op),filters:r}}})(n):le(54877,{filter:n})}function K1(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function sy(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class rs{constructor(e,t,r,i,s=ge.min(),a=ge.min(),l=On.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new rs(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new rs(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new rs(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new rs(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class Q1{constructor(e){this.gt=e}}function Y1(n){const e=z1({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?qc(e,e.limit,"L"):e}/**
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
 */class J1{constructor(){this.Dn=new X1}addToCollectionParentIndex(e,t){return this.Dn.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(ms.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(ms.min())}updateCollectionGroup(e,t,r){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class X1{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new gn(ot.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){const t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new gn(ot.comparator)).toArray()}}/**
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
 */const Gp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},oy=41943040;class or{static withCacheSize(e){return new or(e,or.DEFAULT_COLLECTION_PERCENTILE,or.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}}/**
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
 */or.DEFAULT_COLLECTION_PERCENTILE=10,or.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,or.DEFAULT=new or(oy,or.DEFAULT_COLLECTION_PERCENTILE,or.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),or.DISABLED=new or(-1,0,0);/**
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
 */const Kp="LruGarbageCollector",ay=1048576;function Qp([n,e],[t,r]){const i=Ve(n,t);return i===0?Ve(e,r):i}class Z1{constructor(e){this.Tr=e,this.buffer=new gn(Qp),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const r=this.buffer.last();Qp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}}class eS{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){J(Kp,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){da(t)?J(Kp,"Ignoring IndexedDB error during garbage collection: ",t):await pu(t)}await this.Rr(3e5)}))}}class tS{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return L.resolve(mu.ue);const r=new Z1(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),L.resolve(Gp)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Gp):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,l,c,h;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,a=Date.now(),this.nthSequenceNumber(e,i)))).next((m=>(r=m,l=Date.now(),this.removeTargets(e,r,t)))).next((m=>(s=m,c=Date.now(),this.removeOrphanedDocuments(e,r)))).next((m=>(h=Date.now(),To()<=Fe.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${s} targets in `+(c-l)+`ms
	Removed ${m} documents in `+(h-c)+`ms
Total Duration: ${h-p}ms`),L.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m}))))}}function nS(n,e){return new tS(n,e)}/**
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
 */class rS{constructor(){this.changes=new ao((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,bn.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?L.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class iS{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class sS{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&Ja(r.mutation,i,Sr.empty(),Et.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,Ke()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=Ke()){const i=Bs();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=$a();return s.forEach(((l,c)=>{a=a.insert(l,c.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const r=Bs();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,Ke())))}populateOverlays(e,t,r){const i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,r,i){let s=ys();const a=Ya(),l=(function(){return Ya()})();return t.forEach(((c,h)=>{const p=r.get(h.key);i.has(h.key)&&(p===void 0||p.mutation instanceof lo)?s=s.insert(h.key,h):p!==void 0?(a.set(h.key,p.mutation.getFieldMask()),Ja(p.mutation,h,p.mutation.getFieldMask(),Et.now())):a.set(h.key,Sr.empty())})),this.recalculateAndSaveOverlays(e,s).next((c=>(c.forEach(((h,p)=>a.set(h,p))),t.forEach(((h,p)=>{var m;return l.set(h,new iS(p,(m=a.get(h))!==null&&m!==void 0?m:null))})),l)))}recalculateAndSaveOverlays(e,t){const r=Ya();let i=new Wt(((a,l)=>a-l)),s=Ke();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const l of a)l.keys().forEach((c=>{const h=t.get(c);if(h===null)return;let p=r.get(c)||Sr.empty();p=l.applyToLocalView(h,p),r.set(c,p);const m=(i.get(l.batchId)||Ke()).add(c);i=i.insert(l.batchId,m)}))})).next((()=>{const a=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),h=c.key,p=c.value,m=qv();p.forEach((_=>{if(!s.has(_)){const I=Wv(t.get(_),r.get(_));I!==null&&m.set(_,I),s=s.add(_)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,m))}return L.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ie.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Bd(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{const a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):L.resolve(Bs());let l=ol,c=s;return a.next((h=>L.forEach(h,((p,m)=>(l<m.largestBatchId&&(l=m.largestBatchId),s.get(p)?L.resolve():this.remoteDocumentCache.getEntry(e,p).next((_=>{c=c.insert(p,_)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,c,h,Ke()))).next((p=>({batchId:l,changes:p1(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ie(t)).next((r=>{let i=$a();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){const s=t.collectionGroup;let a=$a();return this.indexManager.getCollectionParents(e,s).next((l=>L.forEach(l,(c=>{const h=(function(m,_){return new oo(_,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((p=>{p.forEach(((m,_)=>{a=a.insert(m,_)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((c,h)=>{const p=h.getKey();a.get(p)===null&&(a=a.insert(p,bn.newInvalidDocument(p)))}));let l=$a();return a.forEach(((c,h)=>{const p=s.get(c);p!==void 0&&Ja(p.mutation,h,Sr.empty(),Et.now()),yu(t,h)&&(l=l.insert(c,h))})),l}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oS{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return L.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Oi(i.createTime)}})(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:Y1(i.bundledQuery),readTime:Oi(i.readTime)}})(t)),L.resolve()}}/**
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
 */class aS{constructor(){this.overlays=new Wt(ie.comparator),this.kr=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const r=Bs();return L.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),L.resolve()}removeOverlaysForBatchId(e,t,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),L.resolve()}getOverlaysForCollection(e,t,r){const i=Bs(),s=t.length+1,a=new ie(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){const c=l.getNext().value,h=c.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&c.largestBatchId>r&&i.set(c.getKey(),c)}return L.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Wt(((h,p)=>h-p));const a=this.overlays.getIterator();for(;a.hasNext();){const h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let p=s.get(h.largestBatchId);p===null&&(p=Bs(),s=s.insert(h.largestBatchId,p)),p.set(h.getKey(),h)}}const l=Bs(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((h,p)=>l.set(h,p))),!(l.size()>=i)););return L.resolve(l)}wt(e,t,r){const i=this.overlays.get(r.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new S1(t,r));let s=this.kr.get(t);s===void 0&&(s=Ke(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}}/**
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
 */class lS{constructor(){this.sessionToken=On.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}/**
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
 */class Gd{constructor(){this.qr=new gn(An.Qr),this.$r=new gn(An.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const r=new An(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new An(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){const t=new ie(new ot([])),r=new An(t,e),i=new An(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new ie(new ot([])),r=new An(t,e),i=new An(t,e+1);let s=Ke();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){const t=new An(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class An{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return ie.comparator(e.key,t.key)||Ve(e.Hr,t.Hr)}static Ur(e,t){return Ve(e.Hr,t.Hr)||ie.comparator(e.key,t.key)}}/**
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
 */class cS{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new gn(An.Qr)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new b1(s,t,r,i);this.mutationQueue.push(a);for(const l of i)this.Yr=this.Yr.add(new An(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return L.resolve(a)}lookupMutationBatch(e,t){return L.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,i=this.Xr(r),s=i<0?0:i;return L.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?z0:this.er-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new An(t,0),i=new An(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{const l=this.Zr(a.Hr);s.push(l)})),L.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new gn(Ve);return t.forEach((i=>{const s=new An(i,0),a=new An(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(l=>{r=r.add(l.Hr)}))})),L.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,i=r.length+1;let s=r;ie.isDocumentKey(s)||(s=s.child(""));const a=new An(new ie(s),0);let l=new gn(Ve);return this.Yr.forEachWhile((c=>{const h=c.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(l=l.add(c.Hr)),!0)}),a),L.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((r=>{const i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ut(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return L.forEach(t.mutations,(i=>{const s=new An(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){const r=new An(t,0),i=this.Yr.firstAfterOrEqual(r);return L.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class uS{constructor(e){this.ni=e,this.docs=(function(){return new Wt(ie.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return L.resolve(r?r.document.mutableCopy():bn.newInvalidDocument(t))}getEntries(e,t){let r=ys();return t.forEach((i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():bn.newInvalidDocument(i))})),L.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=ys();const a=t.path,l=new ie(a.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:h,value:{document:p}}=c.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||U0(F0(p),r)<=0||(i.has(p.key)||yu(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return L.resolve(s)}getAllFromCollectionGroup(e,t,r,i){le(9500)}ri(e,t){return L.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new hS(this)}getSize(e){return L.resolve(this.size)}}class hS extends rS{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),L.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class dS{constructor(e){this.persistence=e,this.ii=new ao((t=>Ud(t)),$d),this.lastRemoteSnapshotVersion=ge.min(),this.highestTargetId=0,this.si=0,this.oi=new Gd,this.targetCount=0,this._i=Xo.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),L.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Xo(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.hr(t),L.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,r){let i=0;const s=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&r.get(l.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),L.waitFor(s).next((()=>i))}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const r=this.ii.get(t)||null;return L.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),L.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),L.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),L.resolve()}getMatchingKeysForTargetId(e,t){const r=this.oi.Jr(t);return L.resolve(r)}containsKey(e,t){return L.resolve(this.oi.containsKey(t))}}/**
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
 */class ly{constructor(e,t){this.ai={},this.overlays={},this.ui=new mu(0),this.ci=!1,this.ci=!0,this.li=new lS,this.referenceDelegate=e(this),this.hi=new dS(this),this.indexManager=new J1,this.remoteDocumentCache=(function(i){return new uS(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new Q1(t),this.Ti=new oS(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new aS,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new cS(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){J("MemoryPersistence","Starting transaction:",e);const i=new fS(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return L.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}}class fS extends q0{constructor(e){super(),this.currentSequenceNumber=e}}class Kd{constructor(e){this.persistence=e,this.Ai=new Gd,this.Ri=null}static Vi(e){return new Kd(e)}get mi(){if(this.Ri)return this.Ri;throw le(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),L.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),L.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.mi,(r=>{const i=ie.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,ge.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return L.or([()=>L.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Hc{constructor(e,t){this.persistence=e,this.gi=new ao((r=>H0(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=nS(this,t)}static Vi(e,t){return new Hc(e,t)}Ii(){}di(e){return L.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return L.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?L.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(r++,s.removeEntry(a,ge.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),L.resolve()}removeTarget(e,t){const r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),L.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),L.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),L.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=yc(e.data.value)),t}Sr(e,t,r){return L.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return L.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Qd{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=Ke(),i=Ke();for(const s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new Qd(e,t.fromCache,r,i)}}/**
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
 */class pS{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class mS{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return HT()?8:B0(jn())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){const s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;const a=new pS;return this.ws(e,t,a).next((l=>{if(s.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(To()<=Fe.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",Io(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),L.resolve()):(To()<=Fe.DEBUG&&J("QueryEngine","Query:",Io(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(To()<=Fe.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",Io(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,li(t))):L.resolve())}ps(e,t){if(xp(t))return L.resolve(null);let r=li(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=qc(t,null,"F"),r=li(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{const a=Ke(...s);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,r).next((c=>{const h=this.bs(t,l);return this.Ds(t,h,a,c.readTime)?this.ps(e,qc(t,null,"F")):this.vs(e,h,t,c)}))))})))))}ys(e,t,r,i){return xp(t)||i.isEqual(ge.min())?L.resolve(null):this.gs.getDocuments(e,r).next((s=>{const a=this.bs(t,s);return this.Ds(t,a,r,i)?L.resolve(null):(To()<=Fe.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Io(t)),this.vs(e,a,t,L0(i,ol)).next((l=>l)))}))}bs(e,t){let r=new gn(Uv(e));return t.forEach(((i,s)=>{yu(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return To()<=Fe.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",Io(t)),this.gs.getDocumentsMatchingQuery(e,t,ms.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yd="LocalStore",gS=3e8;class _S{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Wt(Ve),this.Ms=new ao((s=>Ud(s)),$d),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new sS(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function vS(n,e,t,r){return new _S(n,e,t,r)}async function cy(n,e){const t=Me(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{const a=[],l=[];let c=Ke();for(const h of i){a.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}for(const h of s){l.push(h.batchId);for(const p of h.mutations)c=c.add(p.key)}return t.localDocuments.getDocuments(r,c).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:l})))}))}))}function uy(n){const e=Me(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function yS(n,e){const t=Me(n),r=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const l=[];e.targetChanges.forEach(((p,m)=>{const _=i.get(m);if(!_)return;l.push(t.hi.removeMatchingKeys(s,p.removedDocuments,m).next((()=>t.hi.addMatchingKeys(s,p.addedDocuments,m))));let I=_.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?I=I.withResumeToken(On.EMPTY_BYTE_STRING,ge.min()).withLastLimboFreeSnapshotVersion(ge.min()):p.resumeToken.approximateByteSize()>0&&(I=I.withResumeToken(p.resumeToken,r)),i=i.insert(m,I),(function(O,R,F){return O.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=gS?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0})(_,I,p)&&l.push(t.hi.updateTargetData(s,I))}));let c=ys(),h=Ke();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))})),l.push(wS(s,a,e.documentUpdates).next((p=>{c=p.Ls,h=p.ks}))),!r.isEqual(ge.min())){const p=t.hi.getLastRemoteSnapshotVersion(s).next((m=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));l.push(p)}return L.waitFor(l).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,c,h))).next((()=>c))})).then((s=>(t.Fs=i,s)))}function wS(n,e,t){let r=Ke(),i=Ke();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=ys();return t.forEach(((l,c)=>{const h=s.get(l);c.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(ge.min())?(e.removeEntry(l,c.readTime),a=a.insert(l,c)):!h.isValidDocument()||c.version.compareTo(h.version)>0||c.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(c),a=a.insert(l,c)):J(Yd,"Ignoring outdated watch update for ",l,". Current version:",h.version," Watch version:",c.version)})),{Ls:a,ks:i}}))}function ES(n,e){const t=Me(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,L.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new rs(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{const i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function Yh(n,e,t){const r=Me(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!da(a))throw a;J(Yd,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function Yp(n,e,t){const r=Me(n);let i=ge.min(),s=Ke();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(c,h,p){const m=Me(c),_=m.Ms.get(p);return _!==void 0?L.resolve(m.Fs.get(_)):m.hi.getTargetData(h,p)})(r,a,li(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next((c=>{s=c}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:ge.min(),t?s:Ke()))).next((l=>(TS(r,h1(e),l),{documents:l,qs:s})))))}function TS(n,e,t){let r=n.xs.get(e)||ge.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}class Jp{constructor(){this.activeTargetIds=_1()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class IS{constructor(){this.Fo=new Jp,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Jp,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class AS{xo(e){}shutdown(){}}/**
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
 */const Xp="ConnectivityMonitor";class Zp{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){J(Xp,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){J(Xp,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let oc=null;function Jh(){return oc===null?oc=(function(){return 268435456+Math.round(2147483648*Math.random())})():oc++,"0x"+oc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uh="RestConnection",bS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class SS{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Fc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){const a=Jh(),l=this.Go(e,t.toUriEncodedString());J(uh,`Sending RPC '${e}' ${a}:`,l,r);const c={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(c,i,s);const{host:h}=new URL(l),p=aa(h);return this.jo(e,l,c,r,p).then((m=>(J(uh,`Received RPC '${e}' ${a}: `,m),m)),(m=>{throw ro(uh,`RPC '${e}' ${a} failed with error: `,m,"url: ",l,"request:",r),m}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ha})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){const r=bS[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}}/**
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
 */class RS{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Fn="WebChannelConnection";class CS extends SS{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){const a=Jh();return new Promise(((l,c)=>{const h=new fv;h.setWithCredentials(!0),h.listenOnce(pv.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case vc.NO_ERROR:const m=h.getResponseJson();J(Fn,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(m)),l(m);break;case vc.TIMEOUT:J(Fn,`RPC '${e}' ${a} timed out`),c(new B(x.DEADLINE_EXCEEDED,"Request time out"));break;case vc.HTTP_ERROR:const _=h.getStatus();if(J(Fn,`RPC '${e}' ${a} failed with status:`,_,"response text:",h.getResponseText()),_>0){let I=h.getResponseJson();Array.isArray(I)&&(I=I[0]);const w=I==null?void 0:I.error;if(w&&w.status&&w.message){const O=(function(F){const $=F.toLowerCase().replace(/_/g,"-");return Object.values(x).indexOf($)>=0?$:x.UNKNOWN})(w.status);c(new B(O,w.message))}else c(new B(x.UNKNOWN,"Server responded with status "+h.getStatus()))}else c(new B(x.UNAVAILABLE,"Connection failed."));break;default:le(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{J(Fn,`RPC '${e}' ${a} completed.`)}}));const p=JSON.stringify(i);J(Fn,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",p,r,15)}))}P_(e,t,r){const i=Jh(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=_v(),l=gv(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(c.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(c.useFetchStreams=!0),this.zo(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;const p=s.join("");J(Fn,`Creating RPC '${e}' stream ${i}: ${p}`,c);const m=a.createWebChannel(p,c);this.T_(m);let _=!1,I=!1;const w=new RS({Ho:R=>{I?J(Fn,`Not sending because RPC '${e}' stream ${i} is closed:`,R):(_||(J(Fn,`Opening RPC '${e}' stream ${i} transport.`),m.open(),_=!0),J(Fn,`RPC '${e}' stream ${i} sending:`,R),m.send(R))},Yo:()=>m.close()}),O=(R,F,$)=>{R.listen(F,(z=>{try{$(z)}catch(re){setTimeout((()=>{throw re}),0)}}))};return O(m,Ua.EventType.OPEN,(()=>{I||(J(Fn,`RPC '${e}' stream ${i} transport opened.`),w.s_())})),O(m,Ua.EventType.CLOSE,(()=>{I||(I=!0,J(Fn,`RPC '${e}' stream ${i} transport closed`),w.__(),this.I_(m))})),O(m,Ua.EventType.ERROR,(R=>{I||(I=!0,ro(Fn,`RPC '${e}' stream ${i} transport errored. Name:`,R.name,"Message:",R.message),w.__(new B(x.UNAVAILABLE,"The operation could not be completed")))})),O(m,Ua.EventType.MESSAGE,(R=>{var F;if(!I){const $=R.data[0];ut(!!$,16349);const z=$,re=(z==null?void 0:z.error)||((F=z[0])===null||F===void 0?void 0:F.error);if(re){J(Fn,`RPC '${e}' stream ${i} received error:`,re);const me=re.status;let G=(function(E){const S=nn[E];if(S!==void 0)return Qv(S)})(me),b=re.message;G===void 0&&(G=x.INTERNAL,b="Unknown error status: "+me+" with message "+re.message),I=!0,w.__(new B(G,b)),m.close()}else J(Fn,`RPC '${e}' stream ${i} received:`,$),w.a_($)}})),O(l,mv.STAT_EVENT,(R=>{R.stat===qh.PROXY?J(Fn,`RPC '${e}' stream ${i} detected buffering proxy`):R.stat===qh.NOPROXY&&J(Fn,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{w.o_()}),0),w}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function hh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Iu(n){return new M1(n,!0)}/**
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
 */class Jd{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&J("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const em="PersistentStream";class PS{constructor(e,t,r,i,s,a,l,c){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Jd(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===x.RESOURCE_EXHAUSTED?(Li(t.toString()),Li("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===x.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{const i=new B(x.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){const r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return J(em,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(J(em,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class kS extends PS{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=U1(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ge.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?ge.min():a.readTime?Oi(a.readTime):ge.min()})(e);return this.listener.J_(t,r)}H_(e){const t={};t.database=Hp(this.serializer),t.addTarget=(function(s,a){let l;const c=a.target;if(l=Wh(c)?{documents:q1(s,c)}:{query:ny(s,c).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=Xv(s,a.resumeToken);const h=Kh(s,a.expectedCount);h!==null&&(l.expectedCount=h)}else if(a.snapshotVersion.compareTo(ge.min())>0){l.readTime=zc(s,a.snapshotVersion.toTimestamp());const h=Kh(s,a.expectedCount);h!==null&&(l.expectedCount=h)}return l})(this.serializer,e);const r=j1(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){const t={};t.database=Hp(this.serializer),t.removeTarget=e,this.k_(t)}}/**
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
 */class NS{}class DS extends NS{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new B(x.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,Qh(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new B(x.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,Qh(t,r),i,a,l,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new B(x.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class OS{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Li(t),this._a=!1):J("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Zo="RemoteStore";class VS{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Vl(this)&&(J(Zo,"Restarting streams for network reachability change."),await(async function(c){const h=Me(c);h.Ia.add(4),await Ol(h),h.Aa.set("Unknown"),h.Ia.delete(4),await Au(h)})(this))}))})),this.Aa=new OS(r,i)}}async function Au(n){if(Vl(n))for(const e of n.da)await e(!0)}async function Ol(n){for(const e of n.da)await e(!1)}function hy(n,e){const t=Me(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),tf(t)?ef(t):fa(t).x_()&&Zd(t,e))}function Xd(n,e){const t=Me(n),r=fa(t);t.Ta.delete(e),r.x_()&&dy(t,e),t.Ta.size===0&&(r.x_()?r.B_():Vl(t)&&t.Aa.set("Unknown"))}function Zd(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ge.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}fa(n).H_(e)}function dy(n,e){n.Ra.$e(e),fa(n).Y_(e)}function ef(n){n.Ra=new N1({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),fa(n).start(),n.Aa.aa()}function tf(n){return Vl(n)&&!fa(n).M_()&&n.Ta.size>0}function Vl(n){return Me(n).Ia.size===0}function fy(n){n.Ra=void 0}async function MS(n){n.Aa.set("Online")}async function xS(n){n.Ta.forEach(((e,t)=>{Zd(n,e)}))}async function LS(n,e){fy(n),tf(n)?(n.Aa.la(e),ef(n)):n.Aa.set("Unknown")}async function FS(n,e,t){if(n.Aa.set("Online"),e instanceof Jv&&e.state===2&&e.cause)try{await(async function(i,s){const a=s.cause;for(const l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(r){J(Zo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await tm(n,r)}else if(e instanceof Ec?n.Ra.Ye(e):e instanceof Yv?n.Ra.it(e):n.Ra.et(e),!t.isEqual(ge.min()))try{const r=await uy(n.localStore);t.compareTo(r)>=0&&await(function(s,a){const l=s.Ra.Pt(a);return l.targetChanges.forEach(((c,h)=>{if(c.resumeToken.approximateByteSize()>0){const p=s.Ta.get(h);p&&s.Ta.set(h,p.withResumeToken(c.resumeToken,a))}})),l.targetMismatches.forEach(((c,h)=>{const p=s.Ta.get(c);if(!p)return;s.Ta.set(c,p.withResumeToken(On.EMPTY_BYTE_STRING,p.snapshotVersion)),dy(s,c);const m=new rs(p.target,c,h,p.sequenceNumber);Zd(s,m)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(r){J(Zo,"Failed to raise snapshot:",r),await tm(n,r)}}async function tm(n,e,t){if(!da(e))throw e;n.Ia.add(1),await Ol(n),n.Aa.set("Offline"),t||(t=()=>uy(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{J(Zo,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Au(n)}))}async function nm(n,e){const t=Me(n);t.asyncQueue.verifyOperationInProgress(),J(Zo,"RemoteStore received new credentials");const r=Vl(t);t.Ia.add(3),await Ol(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Au(t)}async function US(n,e){const t=Me(n);e?(t.Ia.delete(2),await Au(t)):e||(t.Ia.add(2),await Ol(t),t.Aa.set("Unknown"))}function fa(n){return n.Va||(n.Va=(function(t,r,i){const s=Me(t);return s.ia(),new kS(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:MS.bind(null,n),e_:xS.bind(null,n),n_:LS.bind(null,n),J_:FS.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),tf(n)?ef(n):n.Aa.set("Unknown")):(await n.Va.stop(),fy(n))}))),n.Va}/**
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
 */class nf{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new ai,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){const a=Date.now()+r,l=new nf(e,t,a,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new B(x.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function py(n,e){if(Li("AsyncQueue",`${e}: ${n}`),da(n))return new B(x.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Vo{static emptySet(e){return new Vo(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ie.comparator(t.key,r.key):(t,r)=>ie.comparator(t.key,r.key),this.keyedMap=$a(),this.sortedSet=new Wt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Vo)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */class rm{constructor(){this.fa=new Wt(ie.comparator)}track(e){const t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):le(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}}class ea{constructor(e,t,r,i,s,a,l,c,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){const a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new ea(e,t,Vo.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&vu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class $S{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class qS{constructor(){this.queries=im(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){const i=Me(t),s=i.queries;i.queries=im(),s.forEach(((a,l)=>{for(const c of l.wa)c.onError(r)}))})(this,new B(x.ABORTED,"Firestore shutting down"))}}function im(){return new ao((n=>Fv(n)),vu)}async function my(n,e){const t=Me(n);let r=3;const i=e.query;let s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new $S,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const l=py(a,`Initialization of query '${Io(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&rf(t)}async function gy(n,e){const t=Me(n),r=e.query;let i=3;const s=t.queries.get(r);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function BS(n,e){const t=Me(n);let r=!1;for(const i of e){const s=i.query,a=t.queries.get(s);if(a){for(const l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&rf(t)}function zS(n,e,t){const r=Me(n),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(t);r.queries.delete(e)}function rf(n){n.Da.forEach((e=>{e.next()}))}var Xh,sm;(sm=Xh||(Xh={})).Fa="default",sm.Cache="cache";class _y{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new ea(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ea.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Xh.Cache}}/**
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
 */class vy{constructor(e){this.key=e}}class yy{constructor(e){this.key=e}}class jS{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Ke(),this.mutatedKeys=Ke(),this.Xa=Uv(e),this.eu=new Vo(this.Xa)}get tu(){return this.Ha}nu(e,t){const r=t?t.ru:new rm,i=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,m)=>{const _=i.get(p),I=yu(this.query,m)?m:null,w=!!_&&this.mutatedKeys.has(_.key),O=!!I&&(I.hasLocalMutations||this.mutatedKeys.has(I.key)&&I.hasCommittedMutations);let R=!1;_&&I?_.data.isEqual(I.data)?w!==O&&(r.track({type:3,doc:I}),R=!0):this.iu(_,I)||(r.track({type:2,doc:I}),R=!0,(c&&this.Xa(I,c)>0||h&&this.Xa(I,h)<0)&&(l=!0)):!_&&I?(r.track({type:0,doc:I}),R=!0):_&&!I&&(r.track({type:1,doc:_}),R=!0,(c||h)&&(l=!0)),R&&(I?(a=a.add(I),s=O?s.add(p):s.delete(p)):(a=a.delete(p),s=s.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{eu:a,ru:r,Ds:l,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((p,m)=>(function(I,w){const O=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return le(20277,{At:R})}};return O(I)-O(w)})(p.type,m.type)||this.Xa(p.doc,m.doc))),this.su(r),i=i!=null&&i;const l=t&&!i?this.ou():[],c=this.Za.size===0&&this.current&&!i?1:0,h=c!==this.Ya;return this.Ya=c,a.length!==0||h?{snapshot:new ea(this.query,e.eu,s,a,e.mutatedKeys,c===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new rm,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Ke(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));const t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new yy(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new vy(r))})),t}uu(e){this.Ha=e.qs,this.Za=Ke();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ea.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const sf="SyncEngine";class HS{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class WS{constructor(e){this.key=e,this.lu=!1}}class GS{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new ao((l=>Fv(l)),vu),this.Tu=new Map,this.Iu=new Set,this.du=new Wt(ie.comparator),this.Eu=new Map,this.Au=new Gd,this.Ru={},this.Vu=new Map,this.mu=Xo.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function KS(n,e,t=!0){const r=Ay(n);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await wy(r,e,t,!0),i}async function QS(n,e){const t=Ay(n);await wy(t,e,!0,!1)}async function wy(n,e,t,r){const i=await ES(n.localStore,li(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let l;return r&&(l=await YS(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&hy(n.remoteStore,i),l}async function YS(n,e,t,r,i){n.gu=(m,_,I)=>(async function(O,R,F,$){let z=R.view.nu(F);z.Ds&&(z=await Yp(O.localStore,R.query,!1).then((({documents:b})=>R.view.nu(b,z))));const re=$&&$.targetChanges.get(R.targetId),me=$&&$.targetMismatches.get(R.targetId)!=null,G=R.view.applyChanges(z,O.isPrimaryClient,re,me);return am(O,R.targetId,G._u),G.snapshot})(n,m,_,I);const s=await Yp(n.localStore,e,!0),a=new jS(e,s.qs),l=a.nu(s.documents),c=Dl.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(l,n.isPrimaryClient,c);am(n,t,h._u);const p=new HS(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function JS(n,e,t){const r=Me(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!vu(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Yh(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Xd(r.remoteStore,i.targetId),Zh(r,i.targetId)})).catch(pu)):(Zh(r,i.targetId),await Yh(r.localStore,i.targetId,!0))}async function XS(n,e){const t=Me(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Xd(t.remoteStore,r.targetId))}async function Ey(n,e){const t=Me(n);try{const r=await yS(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const a=t.Eu.get(s);a&&(ut(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?ut(a.lu,14607):i.removedDocuments.size>0&&(ut(a.lu,42227),a.lu=!1))})),await Iy(t,r,e)}catch(r){await pu(r)}}function om(n,e,t){const r=Me(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const i=[];r.Pu.forEach(((s,a)=>{const l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){const c=Me(a);c.onlineState=l;let h=!1;c.queries.forEach(((p,m)=>{for(const _ of m.wa)_.va(l)&&(h=!0)})),h&&rf(c)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function ZS(n,e,t){const r=Me(n);r.sharedClientState.updateQueryState(e,"rejected",t);const i=r.Eu.get(e),s=i&&i.key;if(s){let a=new Wt(ie.comparator);a=a.insert(s,bn.newNoDocument(s,ge.min()));const l=Ke().add(s),c=new Tu(ge.min(),new Map,new Wt(Ve),a,l);await Ey(r,c),r.du=r.du.remove(s),r.Eu.delete(e),of(r)}else await Yh(r.localStore,e,!1).then((()=>Zh(r,e,t))).catch(pu)}function Zh(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||Ty(n,r)}))}function Ty(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Xd(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),of(n))}function am(n,e,t){for(const r of t)r instanceof vy?(n.Au.addReference(r.key,e),eR(n,r)):r instanceof yy?(J(sf,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Ty(n,r.key)):le(19791,{yu:r})}function eR(n,e){const t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(J(sf,"New document in limbo: "+t),n.Iu.add(r),of(n))}function of(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new ie(ot.fromString(e)),r=n.mu.next();n.Eu.set(r,new WS(t)),n.du=n.du.insert(t,r),hy(n.remoteStore,new rs(li(qd(t.path)),r,"TargetPurposeLimboResolution",mu.ue))}}async function Iy(n,e,t){const r=Me(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((l,c)=>{a.push(r.gu(c,e,t).then((h=>{var p;if((h||t)&&r.isPrimaryClient){const m=h?!h.fromCache:(p=t==null?void 0:t.targetChanges.get(c.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(c.targetId,m?"current":"not-current")}if(h){i.push(h);const m=Qd.Es(c.targetId,h);s.push(m)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(c,h){const p=Me(c);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>L.forEach(h,(_=>L.forEach(_.Is,(I=>p.persistence.referenceDelegate.addReference(m,_.targetId,I))).next((()=>L.forEach(_.ds,(I=>p.persistence.referenceDelegate.removeReference(m,_.targetId,I)))))))))}catch(m){if(!da(m))throw m;J(Yd,"Failed to update sequence numbers: "+m)}for(const m of h){const _=m.targetId;if(!m.fromCache){const I=p.Fs.get(_),w=I.snapshotVersion,O=I.withLastLimboFreeSnapshotVersion(w);p.Fs=p.Fs.insert(_,O)}}})(r.localStore,s))}async function tR(n,e){const t=Me(n);if(!t.currentUser.isEqual(e)){J(sf,"User change. New user:",e.toKey());const r=await cy(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((l=>{l.forEach((c=>{c.reject(new B(x.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Iy(t,r.Bs)}}function nR(n,e){const t=Me(n),r=t.Eu.get(e);if(r&&r.lu)return Ke().add(r.key);{let i=Ke();const s=t.Tu.get(e);if(!s)return i;for(const a of s){const l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function Ay(n){const e=Me(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Ey.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=nR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=ZS.bind(null,e),e.hu.J_=BS.bind(null,e.eventManager),e.hu.pu=zS.bind(null,e.eventManager),e}class Wc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Iu(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return vS(this.persistence,new mS,e.initialUser,this.serializer)}Du(e){return new ly(Kd.Vi,this.serializer)}bu(e){return new IS}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Wc.provider={build:()=>new Wc};class rR extends Wc{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ut(this.persistence.referenceDelegate instanceof Hc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new eS(r,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?or.withCacheSize(this.cacheSizeBytes):or.DEFAULT;return new ly((r=>Hc.Vi(r,t)),this.serializer)}}class ed{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>om(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=tR.bind(null,this.syncEngine),await US(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new qS})()}createDatastore(e){const t=Iu(e.databaseInfo.databaseId),r=(function(s){return new CS(s)})(e.databaseInfo);return(function(s,a,l,c){return new DS(s,a,l,c)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,l){return new VS(r,i,s,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>om(this.syncEngine,t,0)),(function(){return Zp.C()?new Zp:new AS})())}createSyncEngine(e,t){return(function(i,s,a,l,c,h,p){const m=new GS(i,s,a,l,c,h);return p&&(m.fu=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const s=Me(i);J(Zo,"RemoteStore shutting down."),s.Ia.add(5),await Ol(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}ed.provider={build:()=>new ed};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class by{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Li("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */class iR{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new B(x.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(i,s){const a=Me(i),l={documents:s.map((m=>jc(a.serializer,m)))},c=await a.Jo("BatchGetDocuments",a.serializer.databaseId,ot.emptyPath(),l,s.length),h=new Map;c.forEach((m=>{const _=F1(a.serializer,m);h.set(_.key.toString(),_)}));const p=[];return s.forEach((m=>{const _=h.get(m.toString());ut(!!_,55234,{key:m}),p.push(_)})),p})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new jd(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{const i=ie.fromPath(r);this.mutations.push(new Kv(i,this.precondition(i)))})),await(async function(r,i){const s=Me(r),a={writes:i.map((l=>$1(s.serializer,l)))};await s.Wo("Commit",s.serializer.databaseId,ot.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw le(50498,{Wu:e.constructor.name});t=ge.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new B(x.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ge.min())?br.exists(!1):br.updateTime(t):br.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ge.min()))throw new B(x.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return br.updateTime(t)}return br.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class sR{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.Gu=r.maxAttempts,this.F_=new Jd(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_((async()=>{const e=new iR(this.datastore),t=this.Ju(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Hu(i)}))))})).catch((r=>{this.Hu(r)}))}))}Ju(e){try{const t=this.updateFunction(e);return!kl(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget((()=>(this.ju(),Promise.resolve())))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!P1(t)}return!1}}/**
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
 */const ws="FirestoreClient";class oR{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=sr.UNAUTHENTICATED,this.clientId=Ld.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{J(ws,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(J(ws,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new ai;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=py(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}}async function dh(n,e){n.asyncQueue.verifyOperationInProgress(),J(ws,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await cy(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{ro("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{J("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{ro("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function lm(n,e){n.asyncQueue.verifyOperationInProgress();const t=await aR(n);J(ws,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>nm(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>nm(e.remoteStore,i))),n._onlineComponents=e}async function aR(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){J(ws,"Using user provided OfflineComponentProvider");try{await dh(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===x.FAILED_PRECONDITION||i.code===x.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;ro("Error using user provided cache. Falling back to memory cache: "+t),await dh(n,new Wc)}}else J(ws,"Using default OfflineComponentProvider"),await dh(n,new rR(void 0));return n._offlineComponents}async function Sy(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(J(ws,"Using user provided OnlineComponentProvider"),await lm(n,n._uninitializedComponentsProvider._online)):(J(ws,"Using default OnlineComponentProvider"),await lm(n,new ed))),n._onlineComponents}function Ry(n){return Sy(n).then((e=>e.datastore))}async function Cy(n){const e=await Sy(n),t=e.eventManager;return t.onListen=KS.bind(null,e.syncEngine),t.onUnlisten=JS.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=QS.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=XS.bind(null,e.syncEngine),t}function lR(n,e,t={}){const r=new ai;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new by({next:_=>{p.Ou(),a.enqueueAndForget((()=>gy(s,m)));const I=_.docs.has(l);!I&&_.fromCache?h.reject(new B(x.UNAVAILABLE,"Failed to get document because the client is offline.")):I&&_.fromCache&&c&&c.source==="server"?h.reject(new B(x.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(_)},error:_=>h.reject(_)}),m=new _y(qd(l.path),p,{includeMetadataChanges:!0,ka:!0});return my(s,m)})(await Cy(n),n.asyncQueue,e,t,r))),r.promise}function cR(n,e,t={}){const r=new ai;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,l,c,h){const p=new by({next:_=>{p.Ou(),a.enqueueAndForget((()=>gy(s,m))),_.fromCache&&c.source==="server"?h.reject(new B(x.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(_)},error:_=>h.reject(_)}),m=new _y(l,p,{includeMetadataChanges:!0,ka:!0});return my(s,m)})(await Cy(n),n.asyncQueue,e,t,r))),r.promise}function uR(n,e,t){const r=new ai;return n.asyncQueue.enqueueAndForget((async()=>{try{const i=await Ry(n);r.resolve((async function(a,l,c){var h;const p=Me(a),{request:m,ft:_,parent:I}=B1(p.serializer,u1(l),c);p.connection.Qo||delete m.parent;const w=(await p.Jo("RunAggregationQuery",p.serializer.databaseId,I,m,1)).filter((R=>!!R.result));ut(w.length===1,64727);const O=(h=w[0].result)===null||h===void 0?void 0:h.aggregateFields;return Object.keys(O).reduce(((R,F)=>(R[_[F]]=O[F],R)),{})})(i,e,t))}catch(i){r.reject(i)}})),r.promise}/**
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
 */function Py(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hR="firestore.googleapis.com",um=!0;class hm{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new B(x.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=hR,this.ssl=um}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:um;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=oy;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ay)throw new B(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}M0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Py((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new B(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new B(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new B(x.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class af{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new hm({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new B(x.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new B(x.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new hm(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new R0;switch(r.type){case"firstParty":return new k0(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new B(x.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=cm.get(t);r&&(J("ComponentProvider","Removing Datastore"),cm.delete(t),r.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qi{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new qi(this.firestore,e,this._query)}}class an{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new cs(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new an(this.firestore,e,this._key)}toJSON(){return{type:an._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Pl(t,an._jsonSchema))return new an(e,r||null,new ie(ot.fromString(t.referencePath)))}}an._jsonSchemaVersion="firestore/documentReference/1.0",an._jsonSchema={type:on("string",an._jsonSchemaVersion),referencePath:on("string")};class cs extends qi{constructor(e,t,r){super(e,t,qd(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new an(this.firestore,null,new ie(e))}withConverter(e){return new cs(this.firestore,e,this._path)}}function io(n,e,...t){if(n=Ht(n),wv("collection","path",e),n instanceof af){const r=ot.fromString(e,...t);return Ip(r),new cs(n,null,r)}{if(!(n instanceof an||n instanceof cs))throw new B(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ot.fromString(e,...t));return Ip(r),new cs(n.firestore,null,r)}}function gt(n,e,...t){if(n=Ht(n),arguments.length===1&&(e=Ld.newId()),wv("doc","path",e),n instanceof af){const r=ot.fromString(e,...t);return Tp(r),new an(n,null,new ie(r))}{if(!(n instanceof an||n instanceof cs))throw new B(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(ot.fromString(e,...t));return Tp(r),new an(n.firestore,n instanceof cs?n.converter:null,new ie(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dm="AsyncQueue";class fm{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Jd(this,"async_queue_retry"),this.oc=()=>{const r=hh();r&&J(dm,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const t=hh();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=hh();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new ai;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!da(e))throw e;J(dm,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,Li("INTERNAL UNHANDLED ERROR: ",pm(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=nf.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&le(47125,{hc:pm(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function pm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Ml extends af{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new fm,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new fm(e),this._firestoreClient=void 0,await e}}}function dR(n,e,t){t||(t=Fc);const r=bd(n,"firestore");if(r.isInitialized(t)){const i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(Zs(s,e))return i;throw new B(x.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new B(x.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ay)throw new B(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&aa(e.host)&&E_(e.host),r.initialize({options:e,instanceIdentifier:t})}function bu(n){if(n._terminated)throw new B(x.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||fR(n),n._firestoreClient}function fR(n){var e,t,r;const i=n._freezeSettings(),s=(function(l,c,h,p){return new Q0(l,c,h,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Py(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new oR(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(l){const c=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(c),_online:c}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class pR{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}class mR{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gr{constructor(e){this._byteString=e}static fromBase64String(e){try{return new gr(On.fromBase64String(e))}catch(t){throw new B(x.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new gr(On.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:gr._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Pl(e,gr._jsonSchema))return gr.fromBase64String(e.bytes)}}gr._jsonSchemaVersion="firestore/bytes/1.0",gr._jsonSchema={type:on("string",gr._jsonSchemaVersion),bytes:on("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Su{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new B(x.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new $n(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class ci{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new B(x.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new B(x.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ve(this._lat,e._lat)||Ve(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:ci._jsonSchemaVersion}}static fromJSON(e){if(Pl(e,ci._jsonSchema))return new ci(e.latitude,e.longitude)}}ci._jsonSchemaVersion="firestore/geoPoint/1.0",ci._jsonSchema={type:on("string",ci._jsonSchemaVersion),latitude:on("number"),longitude:on("number")};/**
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
 */class ui{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:ui._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Pl(e,ui._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new ui(e.vectorValues);throw new B(x.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ui._jsonSchemaVersion="firestore/vectorValue/1.0",ui._jsonSchema={type:on("string",ui._jsonSchemaVersion),vectorValues:on("object")};/**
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
 */const gR=/^__.*__$/;class _R{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new lo(e,this.data,this.fieldMask,t,this.fieldTransforms):new Nl(e,this.data,t,this.fieldTransforms)}}class ky{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new lo(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Ny(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw le(40011,{Ec:n})}}class lf{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new lf(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Gc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Ny(this.Ec)&&gR.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class vR{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Iu(e)}Dc(e,t,r,i=!1){return new lf({Ec:e,methodName:t,bc:r,path:$n.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function cf(n){const e=n._freezeSettings(),t=Iu(n._databaseId);return new vR(n._databaseId,!!e.ignoreUndefinedProperties,t)}function yR(n,e,t,r,i,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);hf("Data must be an object, but it was:",a,r);const l=Oy(r,a);let c,h;if(s.merge)c=new Sr(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){const p=[];for(const m of s.mergeFields){const _=td(e,m,t);if(!a.contains(_))throw new B(x.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);My(p,_)||p.push(_)}c=new Sr(p),h=a.fieldTransforms.filter((m=>c.covers(m.field)))}else c=null,h=a.fieldTransforms;return new _R(new lr(l),c,h)}class Cu extends Ru{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Cu}}class uf extends Ru{_toFieldTransform(e){return new T1(e.path,new hl)}isEqual(e){return e instanceof uf}}function wR(n,e,t,r){const i=n.Dc(1,e,t);hf("Data must be an object, but it was:",i,r);const s=[],a=lr.empty();so(r,((c,h)=>{const p=df(e,c,t);h=Ht(h);const m=i.gc(p);if(h instanceof Cu)s.push(p);else{const _=xl(h,m);_!=null&&(s.push(p),a.set(p,_))}}));const l=new Sr(s);return new ky(a,l,i.fieldTransforms)}function ER(n,e,t,r,i,s){const a=n.Dc(1,e,t),l=[td(e,r,t)],c=[i];if(s.length%2!=0)throw new B(x.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<s.length;_+=2)l.push(td(e,s[_])),c.push(s[_+1]);const h=[],p=lr.empty();for(let _=l.length-1;_>=0;--_)if(!My(h,l[_])){const I=l[_];let w=c[_];w=Ht(w);const O=a.gc(I);if(w instanceof Cu)h.push(I);else{const R=xl(w,O);R!=null&&(h.push(I),p.set(I,R))}}const m=new Sr(h);return new ky(p,m,a.fieldTransforms)}function Dy(n,e,t,r=!1){return xl(t,n.Dc(r?4:3,e))}function xl(n,e){if(Vy(n=Ht(n)))return hf("Unsupported field value:",e,n),Oy(n,e);if(n instanceof Ru)return(function(r,i){if(!Ny(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const l of r){let c=xl(l,i.yc(a));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ht(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return v1(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=Et.fromDate(r);return{timestampValue:zc(i.serializer,s)}}if(r instanceof Et){const s=new Et(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:zc(i.serializer,s)}}if(r instanceof ci)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof gr)return{bytesValue:Xv(i.serializer,r._byteString)};if(r instanceof an){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Wd(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof ui)return(function(a,l){return{mapValue:{fields:{[Pv]:{stringValue:kv},[Uc]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw l.wc("VectorValues must only contain numeric values.");return zd(l.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${fu(r)}`)})(n,e)}function Oy(n,e){const t={};return Iv(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):so(n,((r,i)=>{const s=xl(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Vy(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Et||n instanceof ci||n instanceof gr||n instanceof an||n instanceof Ru||n instanceof ui)}function hf(n,e,t){if(!Vy(t)||!Ev(t)){const r=fu(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function td(n,e,t){if((e=Ht(e))instanceof Su)return e._internalPath;if(typeof e=="string")return df(n,e);throw Gc("Field path arguments must be of type string or ",n,!1,void 0,t)}const TR=new RegExp("[~\\*/\\[\\]]");function df(n,e,t){if(e.search(TR)>=0)throw Gc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Su(...e.split("."))._internalPath}catch{throw Gc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Gc(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(s||a)&&(c+=" (found",s&&(c+=` in field ${r}`),a&&(c+=` in document ${i}`),c+=")"),new B(x.INVALID_ARGUMENT,l+n+c)}function My(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pl{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new an(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new IR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Pu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class IR extends pl{data(){return super.data()}}function Pu(n,e){return typeof e=="string"?df(n,e):e instanceof Su?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AR(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new B(x.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class ff{}class ku extends ff{}function ta(n,e,...t){let r=[];e instanceof ff&&r.push(e),r=r.concat(t),(function(s){const a=s.filter((c=>c instanceof pf)).length,l=s.filter((c=>c instanceof Nu)).length;if(a>1||a>0&&l>0)throw new B(x.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const i of r)n=i._apply(n);return n}class Nu extends ku{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Nu(e,t,r)}_apply(e){const t=this._parse(e);return Ly(e._query,t),new qi(e.firestore,e.converter,Gh(e._query,t))}_parse(e){const t=cf(e.firestore);return(function(s,a,l,c,h,p,m){let _;if(h.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new B(x.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){gm(m,p);const w=[];for(const O of m)w.push(mm(c,s,O));_={arrayValue:{values:w}}}else _=mm(c,s,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||gm(m,p),_=Dy(l,a,m,p==="in"||p==="not-in");return sn.create(h,p,_)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Ir(n,e,t){const r=e,i=Pu("where",n);return Nu._create(i,r,t)}class pf extends ff{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new pf(e,t)}_parse(e){const t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:zr.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i;const l=s.getFlattenedFilters();for(const c of l)Ly(a,c),a=Gh(a,c)})(e._query,t),new qi(e.firestore,e.converter,Gh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class mf extends ku{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new mf(e,t)}_apply(e){const t=(function(i,s,a){if(i.startAt!==null)throw new B(x.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new B(x.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new ul(s,a)})(e._query,this._field,this._direction);return new qi(e.firestore,e.converter,(function(i,s){const a=i.explicitOrderBy.concat([s]);return new oo(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function Du(n,e="asc"){const t=e,r=Pu("orderBy",n);return mf._create(r,t)}class gf extends ku{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new gf(e,t,r)}_apply(e){return new qi(e.firestore,e.converter,qc(e._query,this._limit,this._limitType))}}function ml(n){return x0("limit",n),gf._create("limit",n,"F")}class _f extends ku{constructor(e,t,r){super(),this.type=e,this._docOrFields=t,this._inclusive=r}static _create(e,t,r){return new _f(e,t,r)}_apply(e){const t=bR(e,this.type,this._docOrFields,this._inclusive);return new qi(e.firestore,e.converter,(function(i,s){return new oo(i.path,i.collectionGroup,i.explicitOrderBy.slice(),i.filters.slice(),i.limit,i.limitType,s,i.endAt)})(e._query,t))}}function xy(...n){return _f._create("startAfter",n,!1)}function bR(n,e,t,r){if(t[0]=Ht(t[0]),t[0]instanceof pl)return(function(s,a,l,c,h){if(!c)throw new B(x.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${l}().`);const p=[];for(const m of Oo(s))if(m.field.isKeyField())p.push($c(a,c.key));else{const _=c.data.field(m.field);if(gu(_))throw new B(x.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+m.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(_===null){const I=m.field.canonicalString();throw new B(x.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${I}' (used as the orderBy) does not exist.`)}p.push(_)}return new Jo(p,h)})(n._query,n.firestore._databaseId,e,t[0]._document,r);{const i=cf(n.firestore);return(function(a,l,c,h,p,m){const _=a.explicitOrderBy;if(p.length>_.length)throw new B(x.INVALID_ARGUMENT,`Too many arguments provided to ${h}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const I=[];for(let w=0;w<p.length;w++){const O=p[w];if(_[w].field.isKeyField()){if(typeof O!="string")throw new B(x.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${h}(), but got a ${typeof O}`);if(!Bd(a)&&O.indexOf("/")!==-1)throw new B(x.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${h}() must be a plain document ID, but '${O}' contains a slash.`);const R=a.path.child(ot.fromString(O));if(!ie.isDocumentKey(R))throw new B(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${h}() must result in a valid document path, but '${R}' is not because it contains an odd number of segments.`);const F=new ie(R);I.push($c(l,F))}else{const R=Dy(c,h,O);I.push(R)}}return new Jo(I,m)})(n._query,n.firestore._databaseId,i,e,t,r)}}function mm(n,e,t){if(typeof(t=Ht(t))=="string"){if(t==="")throw new B(x.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Bd(e)&&t.indexOf("/")!==-1)throw new B(x.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(ot.fromString(t));if(!ie.isDocumentKey(r))throw new B(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return $c(n,new ie(r))}if(t instanceof an)return $c(n,t._key);throw new B(x.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${fu(t)}.`)}function gm(n,e){if(!Array.isArray(n)||n.length===0)throw new B(x.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Ly(n,e){const t=(function(i,s){for(const a of i)for(const l of a.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new B(x.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new B(x.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Fy{convertValue(e,t="none"){switch(vs(e)){case 0:return null;case 1:return e.booleanValue;case 2:return zt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(_s(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw le(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return so(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Uc].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>zt(a.doubleValue)));return new ui(s)}convertGeoPoint(e){return new ci(zt(e.latitude),zt(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=_u(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(al(e));default:return null}}convertTimestamp(e){const t=gs(e);return new Et(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=ot.fromString(e);ut(sy(r),9688,{name:e});const i=new ll(r.get(1),r.get(3)),s=new ie(r.popFirst(5));return i.isEqual(t)||Li(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SR(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class RR extends Fy{constructor(e){super(),this.firestore=e}convertBytes(e){return new gr(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new an(this.firestore,null,t)}}function CR(){return new pR("count")}class So{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class us extends pl{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Tc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Pu("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new B(x.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=us._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}us._jsonSchemaVersion="firestore/documentSnapshot/1.0",us._jsonSchema={type:on("string",us._jsonSchemaVersion),bundleSource:on("string","DocumentSnapshot"),bundleName:on("string"),bundle:on("string")};class Tc extends us{data(e={}){return super.data(e)}}class Mo{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new So(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Tc(this._firestore,this._userDataWriter,r.key,r,new So(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new B(x.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{const c=new Tc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new So(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{const c=new Tc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new So(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let h=-1,p=-1;return l.type!==0&&(h=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),p=a.indexOf(l.doc.key)),{type:PR(l.type),doc:c,oldIndex:h,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new B(x.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Mo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ld.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function PR(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return le(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hi(n){n=Ko(n,an);const e=Ko(n.firestore,Ml);return lR(bu(e),n._key).then((t=>kR(e,n,t)))}Mo._jsonSchemaVersion="firestore/querySnapshot/1.0",Mo._jsonSchema={type:on("string",Mo._jsonSchemaVersion),bundleSource:on("string","QuerySnapshot"),bundleName:on("string"),bundle:on("string")};class Ou extends Fy{constructor(e){super(),this.firestore=e}convertBytes(e){return new gr(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new an(this.firestore,null,t)}}function gl(n){n=Ko(n,qi);const e=Ko(n.firestore,Ml),t=bu(e),r=new Ou(e);return AR(n._query),cR(t,n._query).then((i=>new Mo(e,r,n,i)))}function kR(n,e,t){const r=t.docs.get(e._key),i=new Ou(n);return new us(n,i,e._key,r,new So(t.hasPendingWrites,t.fromCache),e.converter)}function NR(n){return DR(n,{count:CR()})}function DR(n,e){const t=Ko(n.firestore,Ml),r=bu(t),i=G0(e,((s,a)=>new R1(a,s.aggregateType,s._internalFieldPath)));return uR(r,n._query,i).then((s=>(function(l,c,h){const p=new Ou(l);return new mR(c,p,h)})(t,n,s)))}/**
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
 */const OR={maxAttempts:5};function Ba(n,e){if((n=Ht(n)).firestore!==e)throw new B(x.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VR{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=cf(e)}get(e){const t=Ba(e,this._firestore),r=new RR(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return le(24041);const s=i[0];if(s.isFoundDocument())return new pl(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new pl(this._firestore,r,t._key,null,t.converter);throw le(18433,{doc:s})}))}set(e,t,r){const i=Ba(e,this._firestore),s=SR(i.converter,t,r),a=yR(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){const s=Ba(e,this._firestore);let a;return a=typeof(t=Ht(t))=="string"||t instanceof Su?ER(this._dataReader,"Transaction.update",s._key,t,r,i):wR(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=Ba(e,this._firestore);return this._transaction.delete(t._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MR extends VR{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=Ba(e,this._firestore),r=new Ou(this._firestore);return super.get(e).then((i=>new us(this._firestore,r,t._key,i._document,new So(!1,!1),t.converter)))}}function Vu(n,e,t){n=Ko(n,Ml);const r=Object.assign(Object.assign({},OR),t);return(function(s){if(s.maxAttempts<1)throw new B(x.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,l){const c=new ai;return s.asyncQueue.enqueueAndForget((async()=>{const h=await Ry(s);new sR(s.asyncQueue,h,l,a,c).zu()})),c.promise})(bu(n),(i=>e(new MR(n,i))),r)}function ki(){return new uf("serverTimestamp")}(function(e,t=!0){(function(i){ha=i})(ca),ps(new Vi("firestore",((r,{instanceIdentifier:i,options:s})=>{const a=r.getProvider("app").getImmediate(),l=new Ml(new C0(r.getProvider("auth-internal")),new N0(a,r.getProvider("app-check-internal")),(function(h,p){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new B(x.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ll(h.options.projectId,p)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),Ni(_p,vp,e),Ni(_p,vp,"esm2017")})();/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xR=new Map,LR={activated:!1,tokenObservers:[]};function jr(n){return xR.get(n)||Object.assign({},LR)}const _m={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FR{constructor(e,t,r,i,s){if(this.operation=e,this.retryPolicy=t,this.getWaitDuration=r,this.lowerBound=i,this.upperBound=s,this.pending=null,this.nextErrorWaitInterval=i,i>s)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(e){this.stop();try{this.pending=new Dh,this.pending.promise.catch(t=>{}),await UR(this.getNextRun(e)),this.pending.resolve(),await this.pending.promise,this.pending=new Dh,this.pending.promise.catch(t=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(t){this.retryPolicy(t)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const t=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),t}}}function UR(n){return new Promise(e=>{setTimeout(e,n)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $R={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},Kc=new la("appCheck","AppCheck",$R);function Uy(n){if(!jr(n).activated)throw Kc.create("use-before-activation",{appName:n.name})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qR="firebase-app-check-database",BR=1,nd="firebase-app-check-store";let ac=null;function zR(){return ac||(ac=new Promise((n,e)=>{try{const t=indexedDB.open(qR,BR);t.onsuccess=r=>{n(r.target.result)},t.onerror=r=>{var i;e(Kc.create("storage-open",{originalErrorMessage:(i=r.target.error)===null||i===void 0?void 0:i.message}))},t.onupgradeneeded=r=>{const i=r.target.result;switch(r.oldVersion){case 0:i.createObjectStore(nd,{keyPath:"compositeKey"})}}}catch(t){e(Kc.create("storage-open",{originalErrorMessage:t==null?void 0:t.message}))}}),ac)}function jR(n,e){return HR(WR(n),e)}async function HR(n,e){const r=(await zR()).transaction(nd,"readwrite"),s=r.objectStore(nd).put({compositeKey:n,value:e});return new Promise((a,l)=>{s.onsuccess=c=>{a()},r.onerror=c=>{var h;l(Kc.create("storage-set",{originalErrorMessage:(h=c.target.error)===null||h===void 0?void 0:h.message}))}})}function WR(n){return`${n.options.appId}-${n.name}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rd=new cu("@firebase/app-check");function vm(n,e){return T_()?jR(n,e).catch(t=>{rd.warn(`Failed to write token to IndexedDB. Error: ${t}`)}):Promise.resolve()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GR={error:"UNKNOWN_ERROR"};function KR(n){return Id.encodeString(JSON.stringify(n),!1)}async function id(n,e=!1,t=!1){const r=n.app;Uy(r);const i=jr(r);let s=i.token,a;if(s&&!za(s)&&(i.token=void 0,s=void 0),!s){const h=await i.cachedTokenPromise;h&&(za(h)?s=h:await vm(r,void 0))}if(!e&&s&&za(s))return{token:s.token};let l=!1;try{i.exchangeTokenPromise||(i.exchangeTokenPromise=i.provider.getToken().finally(()=>{i.exchangeTokenPromise=void 0}),l=!0),s=await jr(r).exchangeTokenPromise}catch(h){h.code==="appCheck/throttled"||h.code==="appCheck/initial-throttle"?rd.warn(h.message):t&&rd.error(h),a=h}let c;return s?a?za(s)?c={token:s.token,internalError:a}:c=wm(a):(c={token:s.token},i.token=s,await vm(r,s)):c=wm(a),l&&XR(r,c),c}async function QR(n){const e=n.app;Uy(e);const{provider:t}=jr(e);{const{token:r}=await t.getToken();return{token:r}}}function YR(n,e,t,r){const{app:i}=n,s=jr(i),a={next:t,error:r,type:e};if(s.tokenObservers=[...s.tokenObservers,a],s.token&&za(s.token)){const l=s.token;Promise.resolve().then(()=>{t({token:l.token}),ym(n)}).catch(()=>{})}s.cachedTokenPromise.then(()=>ym(n))}function $y(n,e){const t=jr(n),r=t.tokenObservers.filter(i=>i.next!==e);r.length===0&&t.tokenRefresher&&t.tokenRefresher.isRunning()&&t.tokenRefresher.stop(),t.tokenObservers=r}function ym(n){const{app:e}=n,t=jr(e);let r=t.tokenRefresher;r||(r=JR(n),t.tokenRefresher=r),!r.isRunning()&&t.isTokenAutoRefreshEnabled&&r.start()}function JR(n){const{app:e}=n;return new FR(async()=>{const t=jr(e);let r;if(t.token?r=await id(n,!0):r=await id(n),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{const t=jr(e);if(t.token){let r=t.token.issuedAtTimeMillis+(t.token.expireTimeMillis-t.token.issuedAtTimeMillis)*.5+3e5;const i=t.token.expireTimeMillis-300*1e3;return r=Math.min(r,i),Math.max(0,r-Date.now())}else return 0},_m.RETRIAL_MIN_WAIT,_m.RETRIAL_MAX_WAIT)}function XR(n,e){const t=jr(n).tokenObservers;for(const r of t)try{r.type==="EXTERNAL"&&e.error!=null?r.error(e.error):r.next(e)}catch{}}function za(n){return n.expireTimeMillis-Date.now()>0}function wm(n){return{token:KR(GR),error:n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZR{constructor(e,t){this.app=e,this.heartbeatServiceProvider=t}_delete(){const{tokenObservers:e}=jr(this.app);for(const t of e)$y(this.app,t.next);return Promise.resolve()}}function eC(n,e){return new ZR(n,e)}function tC(n){return{getToken:e=>id(n,e),getLimitedUseToken:()=>QR(n),addTokenListener:e=>YR(n,"INTERNAL",e),removeTokenListener:e=>$y(n.app,e)}}const nC="@firebase/app-check",rC="0.10.1",iC="app-check",Em="app-check-internal";function sC(){ps(new Vi(iC,n=>{const e=n.getProvider("app").getImmediate(),t=n.getProvider("heartbeat");return eC(e,t)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((n,e,t)=>{n.getProvider(Em).initialize()})),ps(new Vi(Em,n=>{const e=n.getProvider("app-check").getImmediate();return tC(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),Ni(nC,rC)}sC();const qy={apiKey:void 0,authDomain:void 0,projectId:void 0,appId:void 0,messagingSenderId:void 0},By=Object.values(qy).every(Boolean),na=By?S_().length?b_():Sd(qy):null,Qc=na?hv(na):null,Tm=na?dR(na,{ignoreUndefinedProperties:!0}):null,Im=na?S_().find(n=>n.name==="employee-account-provisioning")??Sd(na.options,"employee-account-provisioning"):null,Am=Im?hv(Im):null;function cr(){if(!Qc||!Tm)throw new Error("Configure as variáveis Firebase no arquivo .env antes de usar o sistema.");return{auth:Qc,db:Tm}}function oC(){if(!Am)throw new Error("Configure as variáveis Firebase no arquivo .env antes de cadastrar mantenedores.");return Am}const Yc="@staff.estoquearmazem.invalid";class aC extends Error{constructor(e){super(`A conta autenticou, mas falta autorizá-la como administradora. Crie admins/${e} com active: true.`),this.code="app/admin-profile-required",this.name="AdminProfileRequiredError"}}function di(n){return n.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function Ll(n){return(n==null?void 0:n.endsWith(Yc))===!0}function Za(n){return`${di(n)}${Yc}`}async function sd(n){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}function lC(n){const e=new Set,t=n.flatMap(r=>di(r).split(/[^a-z0-9]+/)).filter(Boolean);for(const r of t)for(let i=2;i<=Math.min(r.length,20);i++)e.add(r.slice(0,i));return[...e].slice(0,300)}function od(n){return Number.isFinite(n)&&n>=0&&n<=1e9&&Math.abs(n*1e3-Math.round(n*1e3))<1e-6}async function cC(n,e){const{auth:t}=cr(),r=Za(n);try{return await Z_(t,r,e)}catch(i){const s=i.code;throw s==="auth/invalid-credential"||s==="auth/user-not-found"||s==="auth/invalid-email"?new Error("Matrícula ou senha incorretos."):i}}async function uC(n,e){const{auth:t}=cr();return(await Z_(t,n,e)).user}async function hC(n){const{db:e}=cr();if(Ll(n.email)){const r=await hi(gt(e,"employeeAuth",n.uid));if(!r.exists()||r.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const i=await hi(gt(e,"employees",r.get("employeeId")));if(!i.exists()||i.get("active")!==!0||i.get("authUid")!==n.uid||i.get("loginEmail")!==n.email||Za(String(i.get("matricula")))!==n.email)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");return{role:"employee",employee:{id:i.id,...i.data()}}}const t=await hi(gt(e,"admins",n.uid));if(!t.exists()||t.get("active")!==!0)throw new aC(n.uid);return{role:"admin",employee:null}}async function bm(n,e){const{db:t}=cr(),r=io(t,"items"),i=di(n);if(i){const a=i.split(/\s+/)[0].slice(0,20);return a.length<2?{items:[],cursor:void 0}:{items:(await gl(ta(r,Ir("active","==",!0),Ir("searchTokens","array-contains",a),ml(40)))).docs.map(c=>({id:c.id,...c.data()})),cursor:void 0}}const s=await gl(ta(r,Ir("active","==",!0),Du("name"),...e?[xy(e)]:[],ml(40)));return{items:s.docs.map(a=>({id:a.id,...a.data()})),cursor:s.docs.at(-1)}}async function Sm(){const{db:n}=cr();return(await gl(ta(io(n,"items"),Du("name"),ml(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function Rm(){const{db:n}=cr();return(await gl(ta(io(n,"employees"),Du("name"),ml(300)))).docs.map(t=>({id:t.id,...t.data()}))}async function fh(n,e){const{db:t,auth:r}=cr(),i=io(t,"stockMovements"),s=r.currentUser,a=Ll((s==null?void 0:s.email)??null),l=[];if(a&&s){const h=await hi(gt(t,"employeeAuth",s.uid));if(!h.exists()||h.get("active")!==!0)throw new Error("Acesso de mantenedor inativo ou não cadastrado.");l.push(Ir("employeeId","==",h.get("employeeId")))}const c=await gl(ta(i,...l,Du("createdAt","desc"),...e?[xy(e)]:[],ml(100)));return{movements:c.docs.map(h=>({id:h.id,...h.data()})),cursor:c.docs.at(-1)}}async function dC(){const{db:n}=cr(),e=io(n,"items"),t=io(n,"stockMovements"),r=new Date().getTimezoneOffset(),i=new Date(Date.now()-r*6e4),s=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())+r*6e4,a=[Ir("createdAt",">=",Et.fromMillis(s))],l=async(O,R)=>(await NR(ta(O,...R))).data().count,[c,h,p,m,_,I,w]=await Promise.all([l(e,[]),l(e,[Ir("active","==",!0)]),l(e,[Ir("active","==",!0),Ir("stockStatus","==","empty")]),l(e,[Ir("active","==",!0),Ir("stockStatus","==","low")]),l(t,a),l(t,[...a,Ir("movementType","==","entry")]),l(t,[...a,Ir("movementType","==","withdrawal")])]);return{data:{itemCount:c,activeItemCount:h,stockOutCount:p,lowStockCount:m,movementCount:_,todayEntries:I,todayWithdrawals:w}}}async function Cm(n){const{auth:e,db:t}=cr(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para movimentar o estoque.");if(!od(n.quantity)||n.quantity<=0)throw new Error("Quantidade inválida.");const i=Ll(r.email),s=gt(t,"employeeAuth",r.uid),a=i?await hi(s):void 0;if(i&&(!(a!=null&&a.exists())||a.get("active")!==!0))throw new Error("Acesso de mantenedor inativo ou não cadastrado.");const l=i?String((a==null?void 0:a.get("employeeId"))??""):"",c=i?gt(t,"employees",l):void 0,h=gt(t,"items",n.itemId),p=`${r.uid}_${n.idempotencyKey}`,m=gt(t,"stockMovements",p),_=typeof n.reason=="string"?n.reason.trim().slice(0,250):"";return{data:{quantityAfter:await Vu(t,async w=>{const[O,R,F]=await Promise.all([w.get(h),w.get(m),c?w.get(c):Promise.resolve(void 0)]);if(R.exists())return Number(R.get("quantityAfter"));if(!O.exists()||O.get("active")!==!0)throw new Error("Item indisponível.");const $=F==null?void 0:F.data();if(i){if(!$||$.authUid!==r.uid||$.active!==!0)throw new Error("Funcionário inativo.");if(n.movementType==="entry"&&$.canAdd!==!0)throw new Error("Sem permissão para adicionar materiais.");if(n.movementType==="withdrawal"&&$.canWithdraw!==!0)throw new Error("Sem permissão para retirar materiais.")}const z=Number(O.get("quantity")),re=z+(n.movementType==="entry"?n.quantity:-n.quantity);if(re<0)throw new Error("Estoque insuficiente para essa retirada.");const me={itemId:n.itemId,itemNameSnapshot:O.get("name"),itemCode:O.get("code"),employeeId:i?l:r.uid,employeeNameSnapshot:i?String(($==null?void 0:$.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String(($==null?void 0:$.matricula)??""):"ADMIN",movementType:n.movementType,quantity:n.quantity,quantityBefore:z,quantityAfter:re,reason:_,createdAt:ki(),idempotencyKey:n.idempotencyKey};return w.update(h,{quantity:re,stockStatus:re<=0?"empty":re<=Number(O.get("minimumStock"))?"low":"normal",updatedAt:ki(),lastMovementId:p}),w.set(m,me),re})}}}async function fC(n){const{auth:e,db:t}=cr(),r=e.currentUser;if(!r)throw new Error("Entre com uma conta autorizada para cadastrar itens.");const i=Ll(r.email),s=typeof n.name=="string"?n.name.trim():"",a=typeof n.code=="string"?n.code.trim():"",l=Number(n.quantity),c=Number(n.minimumStock??0);if(!s||s.length>120||!a||a.length>64||!od(l)||!od(c))throw new Error("Confira nome, código e quantidades do item.");const h=i?await hi(gt(t,"employeeAuth",r.uid)):void 0;if(i&&(!(h!=null&&h.exists())||h.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const p=i?String((h==null?void 0:h.get("employeeId"))??""):"",m=i?gt(t,"employees",p):void 0,_=Array.isArray(n.customFields)?n.customFields:[];if(_.length>30||_.some(v=>!v||typeof v!="object"||typeof v.label!="string"||!v.label.trim()||typeof v.value!="string"||!v.value.trim()))throw new Error("Cada informação adicional precisa de nome e valor (limite de 30 campos).");const I=Array.isArray(n.imageUrls)?n.imageUrls.map(v=>{if(typeof v!="string"||!v.startsWith("data:image/"))throw new Error("Uma das imagens do item está em formato inválido.");return v}):typeof n.imageUrl=="string"&&n.imageUrl.startsWith("data:image/")?[n.imageUrl]:[];if(I.length>6||I.reduce((v,E)=>v+E.length,0)>800*1024)throw new Error("Cada item pode ter até 6 imagens, respeitando o limite total de armazenamento.");const w=typeof n.itemId=="string"&&n.itemId?n.itemId:crypto.randomUUID(),O=gt(t,"items",w),R=gt(t,"stockMovements",`item_created_${w}`),F=di(a),$=gt(t,"itemCodes",await sd(F)),z=`initial_${w}`,re=gt(t,"stockMovements",z),me=await hi(O),G=me.exists()?gt(t,"itemCodes",await sd(di(String(me.get("code"))))):void 0;me.exists()&&di(String(me.get("code")));const b={name:s,code:a,description:String(n.description??"").slice(0,2e3),category:String(n.category??"").slice(0,80),itemType:["piece","component","tool","machine"].includes(String(n.itemType))?n.itemType:"piece",trackingMode:n.trackingMode==="asset"?"asset":"quantity",unit:String(n.unit??"UN").slice(0,20),quantity:l,minimumStock:c,stockStatus:l<=0?"empty":l<=c?"low":"normal",rackNumber:String(n.rackNumber??"").slice(0,20),shelfNumber:String(n.shelfNumber??"").slice(0,20),locationNote:String(n.locationNote??"").slice(0,100),imageUrl:"",imageUrls:I,imageObjectKey:"",customFields:_.map(v=>({id:typeof v.id=="string"?v.id:crypto.randomUUID(),label:v.label.trim(),value:v.value.trim()})),active:n.active!==!1,searchTokens:lC([s,a,String(n.description??""),String(n.category??""),String(n.rackNumber??""),String(n.shelfNumber??""),String(n.locationNote??""),..._.flatMap(v=>[v.label,v.value])]),codeKey:$.id,updatedAt:ki()};return await Vu(t,async v=>{const[E,S,C]=await Promise.all([v.get(O),v.get($),m?v.get(m):Promise.resolve(void 0)]),N=G&&G.path!==$.path?await v.get(G):void 0,T=C==null?void 0:C.data();if(i&&(!T||T.authUid!==r.uid||T.active!==!0))throw new Error("Funcionário inativo.");if(S.exists()&&S.get("itemId")!==w)throw new Error("Já existe um item com esse código.");if(n.isUpdate===!0&&!E.exists())throw new Error("Item não encontrado.");if(n.isUpdate!==!0&&E.exists())throw new Error("Já existe um item com esse identificador.");if(E.exists()&&Number(E.get("quantity"))!==l)throw new Error("Altere o saldo por uma movimentação de estoque.");const Rt=i&&!E.exists()&&l>0;E.exists()||v.set(R,{itemId:w,itemNameSnapshot:s,itemCode:a,employeeId:i?p:r.uid,employeeNameSnapshot:i?String((T==null?void 0:T.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((T==null?void 0:T.matricula)??""):"ADMIN",movementType:"item_created",quantity:l,quantityBefore:l,quantityAfter:l,unitSnapshot:String(n.unit??"UN").slice(0,20),reason:"Item cadastrado",createdAt:ki(),idempotencyKey:R.id}),v.set(O,{...b,...E.exists()?{}:{createdAt:ki()},...i&&!E.exists()?{createdByUid:r.uid}:{},...Rt?{lastMovementId:z}:{}},{merge:!0}),v.set($,{itemId:w}),!E.exists()&&l>0&&v.set(re,{itemId:w,itemNameSnapshot:s,itemCode:a,employeeId:i?p:r.uid,employeeNameSnapshot:i?String((T==null?void 0:T.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:i?String((T==null?void 0:T.matricula)??""):"ADMIN",movementType:"entry",quantity:l,quantityBefore:0,quantityAfter:l,reason:"Saldo inicial do cadastro",createdAt:ki(),idempotencyKey:z}),N!=null&&N.exists()&&G&&N.get("itemId")===w&&v.delete(G)}),{data:{itemId:w}}}async function pC(n){const{db:e}=cr(),t=typeof n.name=="string"?n.name.trim():"",r=typeof n.matricula=="string"?n.matricula.trim():"",i=n.active!==!1;if(!t||t.length>120||!/^[a-zA-Z0-9._-]{2,32}$/.test(r))throw new Error("Confira nome e matrícula.");const s=typeof n.employeeId=="string"&&n.employeeId?n.employeeId:gt(io(e,"employees")).id,a=gt(e,"employees",s),l=gt(e,"employeeLookup",di(r)),h=(await hi(a)).data(),p=h!=null&&h.matricula?gt(e,"employeeLookup",di(String(h.matricula))):void 0;let m=typeof(h==null?void 0:h.authUid)=="string"?h.authUid:"",_=typeof(h==null?void 0:h.loginEmail)=="string"?h.loginEmail:"",I=null;const w=oC();if(m&&_.endsWith(Yc)&&_!==Za(r))throw new Error("A matrícula não pode ser alterada depois de criar o acesso. Desative este cadastro e crie outro para trocar a matrícula.");if(!m||!_.endsWith(Yc)){const O=typeof n.password=="string"?n.password:"";if(O.length<6)throw new Error("Defina uma senha inicial com pelo menos 6 caracteres para o mantenedor.");const R=await hi(l);if(R.exists()&&R.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");const F=await lb(w,Za(r),O);I=F.user,m=F.user.uid,_=F.user.email??Za(r)}try{await Vu(e,async O=>{const[R,F,$]=await Promise.all([O.get(a),O.get(l),p&&p.path!==l.path?O.get(p):Promise.resolve(void 0)]);if(F.exists()&&F.get("employeeId")!==s)throw new Error("Essa matrícula já está cadastrada.");if(typeof n.employeeId=="string"&&!R.exists())throw new Error("Funcionário não encontrado.");const z={name:t,matricula:r,matriculaNormalized:di(r),active:i,canAdd:n.canAdd===!0,canWithdraw:n.canWithdraw===!0,authUid:m,loginEmail:_,createdAt:R.exists()?R.get("createdAt"):ki(),updatedAt:ki()};O.set(a,z),O.set(gt(e,"employeeAuth",m),{employeeId:s,active:i}),h!=null&&h.authUid&&h.authUid!==m&&O.set(gt(e,"employeeAuth",String(h.authUid)),{employeeId:s,active:!1}),O.set(l,{employeeId:s,loginEmail:_}),$!=null&&$.exists()&&p&&p.path!==l.path&&O.delete(p)})}catch(O){if(I)try{await db(I)}catch(R){throw new AggregateError([O,R],"Não foi possível salvar o mantenedor nem remover a conta Auth criada.")}throw O}finally{w.currentUser&&await ev(w)}return{data:{employeeId:s}}}async function mC(n,e){const t=await createImageBitmap(n);try{let r=Math.min(1,1e3/Math.max(t.width,t.height)),i=null;for(let s=0;s<12;s++){const a=document.createElement("canvas");a.width=Math.max(1,Math.round(t.width*r)),a.height=Math.max(1,Math.round(t.height*r));const l=a.getContext("2d");if(!l)throw new Error("Não foi possível preparar a imagem.");l.drawImage(t,0,0,a.width,a.height);const c=s<4?.72-s*.1:.4;if(i=await new Promise((h,p)=>a.toBlob(m=>m?h(m):p(new Error("Falha ao comprimir a imagem.")),"image/webp",c)),i.size<=80*1024)break;s>=3&&(r*=.8)}if(!i||i.size>80*1024)throw new Error("Não foi possível reduzir a imagem para o tamanho permitido.");return await new Promise((s,a)=>{const l=new FileReader;l.onload=()=>typeof l.result=="string"?s(l.result):a(new Error("Falha ao ler a imagem.")),l.onerror=()=>a(new Error("Falha ao ler a imagem.")),l.readAsDataURL(i)})}finally{t.close()}}async function gC(n){const{auth:e,db:t}=cr(),r=e.currentUser;if(!r)throw new Error("Entre no sistema para excluir itens.");const i=gt(t,"items",n),s=gt(t,"stockMovements",`item_deleted_${n}`),a=Ll(r.email),l=a?await hi(gt(t,"employeeAuth",r.uid)):void 0;if(a&&(!(l!=null&&l.exists())||l.get("active")!==!0))throw new Error("Acesso de funcionário inativo ou não cadastrado.");const c=a?String((l==null?void 0:l.get("employeeId"))??""):"",h=a?gt(t,"employees",c):void 0;await Vu(t,async p=>{const[m,_]=await Promise.all([p.get(i),h?p.get(h):Promise.resolve(void 0)]);if(!m.exists())throw new Error("Item não encontrado.");const I=_==null?void 0:_.data();if(a&&(!I||I.authUid!==r.uid||I.active!==!0))throw new Error("Funcionário inativo.");const w=gt(t,"itemCodes",await sd(di(String(m.get("code"))))),O=await p.get(w);p.set(s,{itemId:n,itemNameSnapshot:String(m.get("name")),itemCode:String(m.get("code")),employeeId:a?c:r.uid,employeeNameSnapshot:a?String((I==null?void 0:I.name)??""):r.displayName??r.email??"Administração",matriculaSnapshot:a?String((I==null?void 0:I.matricula)??""):"ADMIN",movementType:"item_deleted",quantity:Number(m.get("quantity")),quantityBefore:Number(m.get("quantity")),quantityAfter:Number(m.get("quantity")),unitSnapshot:String(m.get("unit")??"UN"),reason:"Item excluído",createdAt:ki(),idempotencyKey:s.id}),O.exists()&&O.get("itemId")===n&&p.delete(w),p.delete(i)})}async function _C(n){const{auth:e}=cr();return ab(e,n)}async function Pm(){const{auth:n}=cr();return ev(n)}var vC=Q('<meta name="apple-mobile-web-app-title" content="Estoque"/> <meta name="theme-color" content="#f3f5f2"/>',1),yC=Q('<a target="_blank" rel="noreferrer">Abrir índices do Firestore</a>'),wC=Q('<a target="_blank" rel="noreferrer">Abrir regras do Firestore</a>'),EC=Q('<p>UID da conta: <code> </code>. No documento, adicione o campo booleano <code>active: true</code>.</p> <a target="_blank" rel="noreferrer">Autorizar esta conta ADM no Firestore</a>',1),TC=Q('<div class="firebase-error-actions"><!> <!> <!></div>'),km=Q("<strong> </strong><small> </small>",1),IC=Q('<article class="movement-row"><span><!></span><div class="movement-copy"><strong> </strong><span> </span><small> </small></div><div><!></div></article>'),AC=Q('<div class="movement-list"></div>'),bC=Q('<main class="entry-screen"><section class="entry-content" role="status" aria-live="polite"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1>VERIFICANDO<br/>ACESSO</h1> <p class="entry-hint">Aguarde enquanto verificamos sua sessão.</p></section></main>'),SC=Q('<form class="access-form"><label for="email">E-MAIL</label> <div class="input-wrap"><!><input id="email" type="email" autocomplete="username" placeholder="nome@empresa.com" required=""/></div> <label for="password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="password" type="password" autocomplete="current-password" placeholder="Sua senha" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button> <button class="text-button reset-button" type="button">Recuperar senha</button></form>'),RC=Q('<form class="access-form"><label for="matricula">MATRÍCULA</label> <div class="input-wrap"><!><input id="matricula" inputmode="text" autocomplete="off" placeholder="Digite sua matrícula" required=""/></div> <label for="employee-password" class="second-label">SENHA</label> <div class="input-wrap"><!><input id="employee-password" type="password" autocomplete="current-password" placeholder="Senha do mantenedor" required=""/></div> <button class="primary-button" type="submit"> <span aria-hidden="true">↗</span></button></form>'),lc=Q('<p class="form-message error-message" role="alert"> </p><!>',1),CC=Q('<p class="form-message success-message" role="status"> </p>'),PC=Q('<p class="form-message setup-message">Configure as variáveis Firebase do arquivo `.env` para conectar este sistema.</p>'),kC=Q('<main class="entry-screen"><button class="admin-shortcut" aria-label="Acesso administrativo" title="Acesso administrativo"><!></button> <section class="entry-content" aria-labelledby="page-title"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1 id="page-title"> </h1> <p class="entry-hint"> </p> <!> <!> <!> <!> <p class="connection-note"><span></span> ACESSO RESTRITO A USUÁRIOS AUTORIZADOS</p></section> <footer>ESTOQUE · OPERAÇÃO E MANUTENÇÃO</footer></main>'),Nm=Q('<div class="inline-message error-message" role="alert"><!><span> </span><button aria-label="Fechar aviso"><!></button></div><!>',1),Dm=Q('<div class="inline-message success-message" role="status"><!> <button aria-label="Fechar aviso"><!></button></div>'),NC=Q('<tr><td><button class="table-link"> </button></td><td> </td><td> </td><td><span> </span></td></tr>'),DC=Q('<div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>DISPONÍVEL</th></tr></thead><tbody></tbody></table></div>'),OC=Q('<p class="empty-state">Nenhum item precisa de reposição.</p>'),VC=Q('<button class="quiet-button">Carregar movimentações <!></button>'),MC=Q('<section class="overview-page"><div class="metric-grid"><article class="metric"><p>TOTAL DE ITENS</p><strong> </strong><span>no catálogo</span><!></article> <article class="metric"><p>ITENS ATIVOS</p><strong> </strong><span>disponíveis para consulta</span><!></article> <article class="metric alert-metric"><p>SEM ESTOQUE</p><strong> </strong><span>reposição imediata</span><!></article> <article class="metric warn-metric"><p>ESTOQUE BAIXO</p><strong> </strong><span>no limite mínimo</span><!></article> <article class="metric"><p>MOVIMENTAÇÕES HOJE</p><strong> </strong><span>registradas no servidor</span><!></article> <article class="metric"><p>ENTRADAS HOJE</p><strong> </strong><span>materiais adicionados</span><!></article> <article class="metric"><p>RETIRADAS HOJE</p><strong> </strong><span>materiais retirados</span><!></article></div> <section class="content-section restock-section"><div class="section-heading"><div><p class="eyebrow">ATENÇÃO</p><h2>Reposição necessária</h2></div><button class="quiet-button">Ver todos <!></button></div> <!></section> <section class="content-section today-section"><div class="section-heading"><div><p class="eyebrow">ATIVIDADE</p><h2>Movimentações recentes</h2></div><button class="quiet-button">Abrir histórico <!></button></div> <!></section></section>'),Om=Q('<img alt="" loading="lazy"/>'),xC=Q('<span class="mini-placeholder"><!></span>'),LC=Q('<tr><td><div class="item-cell"><!><div><strong> </strong><small> </small></div></div></td><td> </td><td> </td><td> </td><td><span> </span></td><td><div class="row-actions"><button class="icon-action" aria-label="Adicionar ao estoque" title="Adicionar ao estoque"><!></button><button class="icon-action" aria-label="Retirar do estoque" title="Retirar do estoque"><!></button><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></td></tr>'),FC=Q('<tr><td colspan="6"><p class="empty-state">Nenhum item encontrado.</p></td></tr>'),UC=Q('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">CATÁLOGO</p><h2>Materiais cadastrados</h2></div><button class="primary-action"><!> Novo item</button></div> <div class="toolbar"><div class="search-box"><!><input placeholder="Buscar por nome, código ou informação"/></div><label class="location-filter"><!><input placeholder="Estante ou prateleira"/></label></div> <div class="table-scroll"><table><thead><tr><th>ITEM</th><th>CÓDIGO</th><th>LOCALIZAÇÃO</th><th>QUANTIDADE</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),$C=Q('<tr><td><strong> </strong></td><td> </td><td> </td><td> </td><td><span> </span></td><td><button class="icon-action" aria-label="Editar funcionário" title="Editar funcionário"><!></button></td></tr>'),qC=Q('<tr><td colspan="6"><p class="empty-state">Nenhum funcionário cadastrado.</p></td></tr>'),BC=Q('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">ACESSO INTERNO</p><h2>Cadastro de funcionários</h2></div><button class="primary-action"><!> Novo funcionário</button></div> <div class="table-scroll"><table><thead><tr><th>NOME</th><th>MATRÍCULA</th><th>ADICIONAR</th><th>RETIRAR</th><th>ACESSO</th><th></th></tr></thead><tbody></tbody></table></div></section>'),zC=Q('<p class="empty-state">Nenhuma movimentação corresponde ao filtro.</p>'),Vm=Q('<button class="load-more"> <!></button>'),jC=Q('<section class="content-section records-page"><div class="section-heading"><div><p class="eyebrow">AUDITORIA</p><h2>Histórico imutável</h2></div></div> <div class="toolbar movement-filters"><div class="search-box"><!><input placeholder="Filtrar funcionário, matrícula, item ou código"/></div><select aria-label="Tipo de movimentação"><option>Todos os tipos</option><option>Entradas</option><option>Retiradas</option><option>Cadastros</option><option>Exclusões</option></select><label class="date-filter">DE<input type="date"/></label><label class="date-filter">ATÉ<input type="date"/></label><button class="quiet-button">Atualizar <!></button></div> <!> <!></section>'),HC=Q('<main class="admin-layout"><aside class="admin-rail"><a class="rail-brand" href="#inicio" aria-label="Controle de estoque"><!></a> <nav aria-label="Administração"><button title="Visão geral" aria-label="Visão geral"><!></button> <button title="Itens" aria-label="Itens"><!></button> <button title="Funcionários" aria-label="Funcionários"><!></button> <button title="Movimentações" aria-label="Movimentações"><!></button></nav> <button class="rail-logout" aria-label="Sair" title="Sair"><!></button></aside> <section class="admin-main"><header class="topbar"><div><p class="eyebrow">ARMAZÉM / ADMINISTRAÇÃO</p><h1> </h1></div> <div class="user-chip"><!><span>Administrador</span><button aria-label="Sair"><!></button></div></header> <!> <!> <!></section></main>'),WC=Q("<img/>"),GC=Q('<div class="large-placeholder"><!></div>'),KC=Q('<button type="button"><img alt=""/></button>'),QC=Q('<div class="image-gallery" aria-label="Imagens do item"></div>'),YC=Q('<div class="fact-wide"><span>DESCRIÇÃO</span><strong> </strong></div>'),JC=Q('<div class="fact-wide"><span>LOCALIZAÇÃO COMPLEMENTAR</span><strong> </strong></div>'),XC=Q("<div><dt> </dt><dd> </dd></div>"),ZC=Q('<section class="custom-fields"><p class="eyebrow">INFORMAÇÕES ADICIONAIS</p><dl></dl></section>'),eP=Q('<button type="button"><!> Retirar</button>'),tP=Q('<button type="button"><!> Adicionar</button>'),nP=Q('<p class="form-hint">Seu acesso não permite movimentações. Solicite a liberação ao administrador.</p>'),rP=Q("<span>→</span> após operação <strong> </strong>",1),iP=Q('<section class="detail-page"><button class="back-button"><!> VOLTAR À LISTA</button> <div class="detail-grid"><div><div class="detail-image"><!></div><!></div> <div class="detail-main"><div class="detail-title-row"><div><p class="eyebrow"> </p><h1> </h1></div><div class="detail-actions"><span> </span><button class="icon-action" aria-label="Editar item" title="Editar item"><!></button><button class="icon-action" aria-label="Excluir item" title="Excluir item"><!></button></div></div> <div class="detail-facts"><div class="quantity-fact"><span>DISPONÍVEL</span><strong> <small> </small></strong></div><div><span>ESTANTE</span><strong> </strong></div><div><span>PRATELEIRA</span><strong> </strong></div><div><span>TIPO</span><strong> </strong></div> <!> <!></div> <!> <form class="movement-panel"><div class="section-heading"><div><p class="eyebrow">MOVIMENTAÇÃO</p><h2>Registrar operação</h2></div></div> <div class="segmented"><!> <!></div> <!> <div class="movement-inputs"><label>QUANTIDADE<input type="number" min="0.001" step="0.001" required=""/></label><label>MOTIVO <span>(opcional)</span><input maxlength="250" placeholder="Ex.: manutenção preventiva"/></label></div> <p class="balance-preview">Saldo atual <strong> </strong><!></p> <button class="primary-action confirm-movement" type="submit"> <!></button></form></div></div></section>'),sP=Q('<div class="card-placeholder"><!></div>'),oP=Q(" <span> </span>",1),aP=Q('<button type="button" class="icon-action inventory-add-action" title="Adicionar ao estoque"><!></button>'),lP=Q('<div class="inventory-card-actions"><!> <button type="button" class="icon-action inventory-card-text-action" title="Editar item"><!><span>Editar</span></button> <button type="button" class="icon-action inventory-card-text-action inventory-delete-action" title="Excluir item"><!><span>Excluir</span></button></div>'),cP=Q('<div><button type="button" class="inventory-card"><div class="card-image"><!></div> <div class="card-body"><div class="card-heading"><span class="eyebrow"> </span><span></span></div><h2> </h2><p class="card-location"> </p><div class="card-footer"><strong><!></strong></div></div></button> <!></div>'),uP=Q('<div class="inventory-grid"></div>'),hP=Q('<div class="empty-stock"><!><p>Nenhum material encontrado.</p><span>Confira o código ou tente outro termo.</span></div>'),dP=Q('<section class="inventory-page"><div class="inventory-intro"><div><p class="eyebrow">CONSULTA RÁPIDA</p><h1>Encontre seu material.</h1></div><p> </p></div> <div class="search-box main-search"><!><input placeholder="Nome, código ou informação adicional" aria-label="Buscar materiais"/><kbd>↵</kbd></div> <div class="quick-filter-row"><label class="location-filter"><!><input placeholder="Filtrar por estante ou prateleira"/></label><span><span class="dot normal-dot"></span>Disponível <span class="dot low-dot"></span>Baixo <span class="dot empty-dot"></span>Zerado</span></div> <!> <!></section>'),fP=Q('<main class="stock-app"><header class="stock-header"><div class="stock-brand"><div class="brand-mark"><!></div><div><p class="eyebrow">ARMAZÉM · ESTOQUE</p><strong> </strong></div></div> <div class="stock-header-actions"><button type="button" class="primary-action"><!> Cadastrar peça</button> <div class="employee-chip"><span> </span><button title="Sair ou trocar funcionário" aria-label="Sair ou trocar funcionário"><!></button></div></div></header> <!> <!> <!></main>'),pP=Q('<p class="entry-hint">Aguarde enquanto confirmamos seu acesso.</p>'),mP=Q('<p class="form-message error-message" role="alert"> </p> <!> <button class="primary-button">VOLTAR AO LOGIN <span aria-hidden="true">↗</span></button>',1),gP=Q('<main class="entry-screen"><section class="entry-content"><div class="brand-mark"><!></div> <p class="eyebrow">ARMAZÉM · CONTROLE INTERNO</p> <h1> </h1> <!></section></main>'),_P=Q('<div class="image-preview-card"><img class="upload-preview"/><button type="button" class="remove-image"><!> Remover</button></div>'),vP=Q('<div class="image-preview-card"><span class="selected-image-name"> </span><button type="button" class="remove-image"><!> Remover</button></div>'),yP=Q('<div class="image-actions"><!><!></div>'),wP=Q('<label class="check-label"><input type="checkbox"/> Item ativo</label>'),EP=Q('<div class="custom-row"><label>Nome do campo<input maxlength="60" placeholder="Ex.: Fabricante"/></label><label>Informação<input maxlength="250" placeholder="Valor"/></label><button type="button" class="remove-field" aria-label="Remover campo" title="Remover campo"><!></button></div>'),TP=Q('<p class="form-hint">Nenhuma informação adicional.</p>'),IP=Q('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog" aria-labelledby="item-dialog-title"><header class="dialog-header"><div><p class="eyebrow">CATÁLOGO DE ESTOQUE</p><h2 id="item-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label>Nome do item<input maxlength="120" required=""/></label><label>Código único<input maxlength="64" required=""/></label><label>Categoria<input maxlength="80"/></label><label>Tipo<select><option>Peça</option><option>Componente</option><option>Ferramenta</option><option>Máquina</option></select></label><label>Unidade<input maxlength="20" required=""/></label><label> <input type="number" min="0" step="0.001" required=""/></label><label>Estante<input maxlength="20"/></label><label>Prateleira<input maxlength="20"/></label><label>Localização complementar<input maxlength="100"/></label><label class="wide-field">Descrição<textarea maxlength="2000" rows="3"></textarea></label><label class="wide-field upload-control"><span> </span><span class="upload-box"><!> <input type="file" accept="image/*" multiple=""/></span><!></label><!></div> <section class="custom-editor"><div class="section-heading"><div><p class="eyebrow">FLEXÍVEL POR ITEM</p><h3>Informações adicionais</h3></div><button type="button" class="add-field-button"><!> Adicionar campo</button></div> <!> <!></section> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),AP=Q('<label class="wide-field">Senha inicial do mantenedor<input type="password" minlength="6" autocomplete="new-password" required=""/><span class="form-hint">Necessária para criar o acesso deste mantenedor. Ele entrará com matrícula e senha.</span></label>'),bP=Q('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="employee-dialog-title"><header class="dialog-header"><div><p class="eyebrow">ACESSO INTERNO</p><h2 id="employee-dialog-title"> </h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><div class="form-grid"><label class="wide-field">Nome completo<input maxlength="120" required=""/></label><label class="wide-field">Matrícula<input maxlength="32" required=""/></label> <!> <label class="check-label"><input type="checkbox"/> Acesso ativo</label><label class="check-label"><input type="checkbox"/> Pode adicionar materiais</label><label class="check-label"><input type="checkbox"/> Pode retirar materiais</label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),SP=Q('<div class="dialog-backdrop" role="presentation"><dialog open="" class="edit-dialog employee-dialog" aria-labelledby="admin-movement-title"><header class="dialog-header"><div><p class="eyebrow">AJUSTE AUDITÁVEL</p><h2 id="admin-movement-title">Movimentar estoque</h2></div><button class="icon-action" aria-label="Fechar"><!></button></header> <form class="dialog-form"><p class="admin-movement-item"><strong> </strong><span> </span></p> <div class="segmented"><button type="button"><!> Retirar</button><button type="button"><!> Adicionar</button></div> <div class="form-grid admin-movement-fields"><label>Quantidade<input type="number" min="0.001" step="0.001" required=""/></label><label>Motivo<input maxlength="250" placeholder="Motivo do ajuste"/></label></div> <!> <div class="dialog-actions"><button class="quiet-button" type="button">Cancelar</button><button class="primary-action" type="submit"> <!></button></div></form></dialog></div>'),RP=Q("<!> <!> <!> <!>",1);function CP(n,e){hd(e,!0);const t=D=>{var U=Fg(),Z=Yn(U);{var ce=K=>{var Je=TC(),Xe=A(Je);{var $e=Re=>{var Ee=yC();de(()=>In(Ee,"href",f(F))),H(Re,Ee)};fe(Xe,Re=>{f(F)&&Re($e)})}var Ct=y(Xe,2);{var pt=Re=>{var Ee=wC();de(()=>In(Ee,"href",f($))),H(Re,Ee)};fe(Ct,Re=>{f($)&&Re(pt)})}var et=y(Ct,2);{var _t=Re=>{var Ee=EC(),ht=Yn(Ee),dt=y(A(ht)),Pt=Y(dt,!0),we=y(ht,2);de(()=>{j(Pt,f(re)),In(we,"href",f(z))}),H(Re,Ee)};fe(et,Re=>{f(z)&&Re(_t)})}H(K,Je)};fe(Z,K=>{(f(F)||f($)||f(z))&&K(ce)})}H(D,U)},r=(D,U=ld)=>{var Z=AC();Or(Z,21,U,ce=>ce.id,(ce,K)=>{var Je=IC(),Xe=A(Je);let $e;var Ct=A(Xe);{var pt=ne=>{ka(ne,{size:18})},et=ne=>{Xl(ne,{size:18})},_t=ne=>{ka(ne,{size:18})},Re=ne=>{Ms(ne,{size:18})};fe(Ct,ne=>{f(K).movementType==="entry"?ne(pt):f(K).movementType==="withdrawal"?ne(et,1):f(K).movementType==="item_created"?ne(_t,2):ne(Re,-1)})}var Ee=y(Xe),ht=A(Ee),dt=Y(ht,!0),Pt=y(ht),we=Y(Pt),Lt=y(Pt),Tt=Y(Lt),kt=y(Ee);let un;var Te=A(kt);{var Ze=ne=>{var Ce=km(),Pe=Yn(Ce),ke=Y(Pe),tt=y(Pe),ue=Y(tt);de(()=>{j(ke,`${f(K).movementType==="entry"?"+":"−"}${f(K).quantity??""}`),j(ue,`${f(K).quantityBefore??""} → ${f(K).quantityAfter??""}`)}),H(ne,Ce)},be=ne=>{var Ce=km(),Pe=Yn(Ce),ke=Y(Pe,!0),tt=y(Pe),ue=Y(tt);de(()=>{j(ke,f(K).movementType==="item_created"?"CADASTRADO":"EXCLUÍDO"),j(ue,`Saldo: ${f(K).quantity??""} ${f(K).unitSnapshot??""??""}`)}),H(ne,Ce)};fe(Te,ne=>{f(K).movementType==="entry"||f(K).movementType==="withdrawal"?ne(Ze):ne(be,-1)})}de((ne,Ce)=>{$e=pn(Xe,1,"movement-icon",null,$e,{"movement-in":f(K).movementType==="entry"||f(K).movementType==="item_created"}),j(dt,f(K).itemNameSnapshot),j(we,`${f(K).employeeNameSnapshot??""} · ${f(K).matriculaSnapshot??""} · ${f(K).itemCode??""}`),j(Tt,`${ne??""} · ${Ce??""}`),un=pn(kt,1,"movement-quantity",null,un,{"entry-quantity":f(K).movementType==="entry"||f(K).movementType==="item_created"})},[()=>f(K).reason||Fu(f(K).movementType),()=>{var ne;return Wl((ne=f(K).createdAt)==null?void 0:ne.seconds)}]),H(ce,Je)}),H(D,Z)},i=()=>({name:"",code:"",description:"",category:"",itemType:"piece",trackingMode:"quantity",unit:"UN",quantity:0,minimumStock:0,rackNumber:"",shelfNumber:"",locationNote:"",imageUrl:"",imageUrls:[],imageObjectKey:"",customFields:[],active:!0});let s=te(null),a=te(null),l=te(null),c=te("overview"),h=te(!1),p=te(""),m=te(""),_=te(""),I=te(""),w=te(!1),O=te(!0),R=te(""),F=te(""),$=te(""),z=te(""),re=te(""),me=te(""),G=te(""),b=te(""),v=te(pr([])),E=te(void 0),S=te(!1),C=te(!1),N=te(pr([])),T=te(pr([])),Rt=te(pr([])),Hn=te(void 0),gi=te(!1),er=te(!1),Sn=te(pr({itemCount:0,activeItemCount:0,stockOutCount:0,lowStockCount:0,movementCount:0,todayEntries:0,todayWithdrawals:0})),X=te(null),Gt=te("withdrawal"),tr=te(1),vr=te(""),Kt=te(""),Ts=te(""),ur=te(!1),_i=te(!1),Cr=te(!1),yr=te(null),Hr=te("entry"),Pr=te(1),vi=te(""),_e=te(pr(i())),Bi=te(""),kr=te(!1),ln=te(pr({name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0})),zi=te(""),co=te(!0),Vn=te(pr([])),yi=te(0),Is=te(""),As=te("all"),uo=te(""),ji=te("");qE(()=>{if(!Qc){k(O,!1);return}return hb(Qc,async D=>{var Z,ce;if(k(s,D,!0),k(a,null),k(l,null),!D){k(a,null),k(l,null),k(v,[],!0),k(O,!1);return}k(O,!0),k(R,"");let U;try{U=await hC(D)}catch(K){cn(K),K.code==="app/admin-profile-required"&&(k(re,D.uid,!0),k(z,Ns(D.uid),!0));try{await Pm()}finally{k(O,!1)}return}try{k(a,U.role,!0),k(l,U.role==="employee"?U.employee:null,!0),(Z=f(l))!=null&&Z.canAdd&&!f(l).canWithdraw?k(Gt,"entry"):(ce=f(l))!=null&&ce.canWithdraw&&k(Gt,"withdrawal"),await wi(),f(a)==="admin"&&await Ei()}catch(K){cn(K)}finally{k(O,!1)}})}),Th(()=>{const D=f(G);if(!f(s)||!f(a)||f(X))return;const U=setTimeout(()=>wi(D),250);return()=>clearTimeout(U)}),Th(()=>{f(a)==="admin"&&(f(c)==="employees"&&pa(),f(c)==="movements"&&bs())});async function wi(D=f(G)){try{if(k(E,void 0),k(S,!1),f(a)==="admin"){const U=await Sm();k(N,U,!0),k(v,D.trim()?Ut(U,D):U.filter(Z=>Z.active),!0)}else{const U=await bm(D);k(v,D.trim()?Ut(U.items,D):U.items,!0),k(E,U.cursor,!0),k(S,!!(U.cursor&&U.items.length===40),!0)}}catch(U){cn(U)}}async function Fl(){if(!(!f(E)||f(C)||f(G).trim())){k(C,!0);try{const D=await bm("",f(E));k(v,[...f(v),...D.items],!0),k(E,D.cursor,!0),k(S,!!(D.cursor&&D.items.length===40),!0)}catch(D){cn(D)}finally{k(C,!1)}}}function Ut(D,U){const ce=Qt(U).split(/\s+/).filter(Boolean);return D.filter(K=>{const Je=Qt([K.name,K.code,K.description,K.category,...K.customFields.flatMap($e=>[$e.label,$e.value])].join(" ")),Xe=`${K.rackNumber} ${K.shelfNumber}`.toLowerCase();return ce.every($e=>Je.includes($e)||Xe.includes($e))})}function Qt(D){return D.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"")}async function Ei(){try{const[D,U,Z,ce]=await Promise.all([Sm(),Rm(),fh(),dC()]);k(N,D,!0),k(T,U,!0),k(Rt,Z.movements,!0),k(Hn,Z.cursor,!0),k(gi,Z.movements.length===100),k(Sn,ce.data,!0),k(v,f(G).trim()?Ut(f(N),f(G)):f(N).filter(K=>K.active),!0)}catch(D){cn(D)}}async function pa(){try{k(T,await Rm(),!0)}catch(D){cn(D)}}async function bs(){k(Hn,void 0);try{const D=await fh();k(Rt,D.movements,!0),k(Hn,D.cursor,!0),k(gi,D.movements.length===100)}catch(D){cn(D)}}async function Mu(){if(!(!f(Hn)||f(er))){k(er,!0);try{const D=await fh(void 0,f(Hn));k(Rt,[...f(Rt),...D.movements],!0),k(Hn,D.cursor,!0),k(gi,D.movements.length===100)}catch(D){cn(D)}finally{k(er,!1)}}}async function Ss(D){D.preventDefault(),k(w,!0),Cn();try{await cC(f(p).trim(),f(m)),k(p,""),k(m,"")}catch(U){cn(U)}finally{k(w,!1)}}async function Ul(D){D.preventDefault(),k(w,!0),Cn();try{await uC(f(_).trim(),f(I))}catch(U){cn(U)}finally{k(w,!1)}}async function $l(){if(!f(_).trim()){k(R,"Informe o e-mail administrativo para recuperar a senha.");return}k(w,!0);try{await _C(f(_).trim()),k(me,"Enviamos as instruções de recuperação para o e-mail.")}catch(D){cn(D)}finally{k(w,!1)}}async function Hi(){await Pm(),k(X,null),k(c,"overview"),Cn()}async function xu(D){if(D.preventDefault(),!(!f(X)||f(tr)<=0)){if(f(Gt)==="withdrawal"&&f(tr)>f(X).quantity){k(R,"Não há quantidade suficiente para essa retirada.");return}k(w,!0),Cn();try{const U=JSON.stringify([f(X).id,f(Gt),f(tr),f(Ts).trim()]);U!==f(Kt)&&(k(Kt,U,!0),k(vr,crypto.randomUUID(),!0));const Z=await Cm({itemId:f(X).id,movementType:f(Gt),quantity:f(tr),reason:f(Ts).trim(),idempotencyKey:f(vr)});k(vr,""),k(Kt,""),k(me,f(Gt)==="entry"?"Entrada registrada.":"Retirada registrada.",!0),k(tr,1),k(Ts,""),await wi(),k(X,{...f(X),quantity:Z.data.quantityAfter},!0);const ce=f(v).find(K=>{var Je;return K.id===((Je=f(X))==null?void 0:Je.id)});ce&&k(X,ce,!0),f(a)==="admin"&&await bs()}catch(U){cn(U)}finally{k(w,!1)}}}function ql(){k(_e,i(),!0),k(Bi,crypto.randomUUID(),!0),k(kr,!1),k(Vn,[],!0),k(ur,!0)}function Wi(D){var U;k(_e,{name:D.name,code:D.code,description:D.description,category:D.category,itemType:D.itemType,trackingMode:D.trackingMode,unit:D.unit,quantity:D.quantity,minimumStock:D.minimumStock,rackNumber:D.rackNumber,shelfNumber:D.shelfNumber,locationNote:D.locationNote,imageUrl:D.imageUrl,imageUrls:(U=D.imageUrls)!=null&&U.length?[...D.imageUrls]:D.imageUrl?[D.imageUrl]:[],imageObjectKey:D.imageObjectKey,customFields:D.customFields.map(Z=>({...Z})),active:D.active},!0),k(Bi,D.id,!0),k(kr,!0),k(Vn,[],!0),k(yi,0),k(X,null),k(ur,!0)}function Bl(){if(f(_e).customFields.length>=30){k(R,"Limite de 30 informações adicionais por item.");return}f(_e).customFields=[...f(_e).customFields,{id:crypto.randomUUID(),label:"",value:""}]}async function zl(D){if(D.preventDefault(),Cn(),f(_e).customFields.some(U=>!U.label.trim()||!U.value.trim())){k(R,"Preencha o nome e o valor de cada informação adicional ou remova o campo vazio.");return}k(w,!0);try{if(f(_e).imageUrls.length+f(Vn).length>6)throw new Error("Cada item pode ter até 6 imagens.");const U=[];for(const Z of f(Vn))U.push(await mC(Z,f(Bi)));f(_e).imageUrls=[...f(_e).imageUrls,...U],await fC({...f(_e),itemId:f(Bi),isUpdate:f(kr)}),k(ur,!1),k(me,f(a)==="employee"?"Peça cadastrada com sucesso.":"Cadastro do item salvo.",!0),f(a)==="admin"?await Ei():(k(G,""),await wi(""))}catch(U){cn(U)}finally{k(w,!1)}}function Rs(D){f(_e).imageUrls=f(_e).imageUrls.filter((U,Z)=>Z!==D)}function ma(D){k(Vn,f(Vn).filter((U,Z)=>Z!==D),!0)}async function Cs(D){var U;if(window.confirm(`Excluir "${D.name}"? O histórico de movimentações será mantido.`)){k(w,!0),Cn();try{await gC(D.id),((U=f(X))==null?void 0:U.id)===D.id&&k(X,null),k(me,"Peça excluída."),f(a)==="admin"?await Ei():await wi("")}catch(Z){cn(Z)}finally{k(w,!1)}}}function Ti(){k(ln,{name:"",matricula:"",password:"",active:!0,canAdd:!0,canWithdraw:!0},!0),k(zi,""),k(co,!0),k(_i,!0)}function jl(D){k(ln,{name:D.name,matricula:D.matricula,password:"",active:D.active,canAdd:D.canAdd,canWithdraw:D.canWithdraw},!0),k(zi,D.id,!0);const U=`${D.matricula.toLowerCase()}@staff.estoquearmazem.invalid`;k(co,D.loginEmail!==U),k(_i,!0)}async function ho(D){D.preventDefault(),k(w,!0),Cn();try{await pC({...f(ln),...f(zi)?{employeeId:f(zi)}:{}}),k(_i,!1),k(me,"Cadastro do funcionário salvo."),await pa()}catch(U){cn(U)}finally{k(w,!1)}}function ga(D,U){k(yr,D,!0),k(Hr,U,!0),k(Pr,1),k(vi,""),Cn(),k(Cr,!0)}async function Ps(D){if(D.preventDefault(),!!f(yr)){if(f(Hr)==="withdrawal"&&f(Pr)>f(yr).quantity){k(R,"Não há quantidade suficiente para essa retirada.");return}k(w,!0),Cn();try{await Cm({itemId:f(yr).id,movementType:f(Hr),quantity:f(Pr),reason:f(vi).trim(),idempotencyKey:crypto.randomUUID()}),k(Cr,!1),k(me,"Movimentação administrativa registrada no histórico."),await Ei()}catch(U){cn(U)}finally{k(w,!1)}}}function cn(D){const U=D,Z=U.message??"",ce=U.code??"",K=ce.replace(/^firestore\//,"").split("/").at(-1)??"",Je=/index/i.test(Z)&&/require|create it here/i.test(Z),Xe=K==="permission-denied"||/missing or insufficient permissions/i.test(Z);if(k(F,Hl(Z)||(Je?Rn():""),!0),k($,Xe?ks():"",!0),k(z,""),k(re,""),f(F)){k(R,"Esta consulta precisa de um índice do Firestore. Crie o índice pelo link abaixo.");return}const $e={"auth/invalid-credential":"E-mail ou senha incorretos.","auth/network-request-failed":"Sem conexão com o servidor. Movimentações exigem conexão ativa.","permission-denied":"O Firestore bloqueou a operação. Mesmo com o perfil ADM ativo, as regras publicadas precisam permitir esta ação. Publique o arquivo firestore.rules no projeto Firebase usado pelo aplicativo.","failed-precondition":/index/i.test(Z)?"Esta consulta precisa de um índice do Firestore. Abra a página de índices pelo link abaixo.":Z},Ct=$e[ce]??$e[K]??(K?$e[`auth/${K}`]:void 0);k(R,Ct??(Z||"Ocorreu um erro. Tente novamente."),!0)}function Rn(){return""}function Hl(D){const U=D.match(/https:\/\/console\.firebase\.google\.com\/[^\s"'<>]+/);if(!U)return"";const Z=U[0].replace(/[),.;\]]+$/,"");try{const ce=new URL(Z);return ce.hostname!=="console.firebase.google.com"||!ce.pathname.includes("/firestore/indexes")?"":ce.toString()}catch{return""}}function ks(){return""}function Ns(D){return""}function Cn(){k(R,""),k(F,""),k($,""),k(z,""),k(re,""),k(me,"")}function _a(D){return D.rackNumber&&D.shelfNumber?`E-${D.rackNumber.padStart(2,"0")} / P-${D.shelfNumber.padStart(2,"0")}`:"LOCALIZAÇÃO NÃO CADASTRADA"}function Mn(D){var U;return(U=D.imageUrls)!=null&&U.length?D.imageUrls:D.imageUrl?[D.imageUrl]:[]}function Lu(D){return{piece:"Peça",component:"Componente",tool:"Ferramenta",machine:"Máquina"}[D]}function Fu(D){return{entry:"Entrada",withdrawal:"Retirada",item_created:"Item cadastrado",item_deleted:"Item excluído"}[D]}function Wn(D){return D.quantity<=0?"empty":D.quantity<=D.minimumStock?"low":"normal"}function Wl(D){return D?new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short"}).format(new Date(D*1e3)):"Agora"}function va(D){var ce;const U=(ce=D.createdAt)!=null&&ce.seconds?new Date(D.createdAt.seconds*1e3):new Date,Z=`${U.getFullYear()}-${String(U.getMonth()+1).padStart(2,"0")}-${String(U.getDate()).padStart(2,"0")}`;return(!f(uo)||Z>=f(uo))&&(!f(ji)||Z<=f(ji))}let Ds=Pn(()=>f(Rt).filter(D=>Qt(`${D.employeeNameSnapshot} ${D.matriculaSnapshot} ${D.itemNameSnapshot} ${D.itemCode} ${D.movementType}`).includes(Qt(f(Is)))&&(f(As)==="all"||D.movementType===f(As))&&va(D))),Wr=Pn(()=>f(Sn).stockOutCount),Gl=Pn(()=>f(Sn).lowStockCount);var ya=RP();RE("1n46o8q",D=>{var U=vC();ou(()=>{mg.title="Controle de Estoque"}),H(D,U)});var fo=Yn(ya);{var wa=D=>{var U=bC(),Z=A(U),ce=A(Z),K=A(ce);wo(K,{size:25,strokeWidth:1.8}),H(D,U)},Kl=D=>{var U=kC(),Z=A(U),ce=A(Z);{var K=Te=>{Lf(Te,{size:19})},Je=Te=>{eh(Te,{size:19})};fe(ce,Te=>{f(h)?Te(K):Te(Je,-1)})}var Xe=y(Z,2),$e=A(Xe),Ct=A($e);wo(Ct,{size:25,strokeWidth:1.8});var pt=y($e,4),et=Y(pt,!0),_t=y(pt,2),Re=Y(_t,!0),Ee=y(_t,2);{var ht=Te=>{var Ze=SC(),be=y(A(Ze),2),ne=A(be);wT(ne,{size:19});var Ce=y(ne),Pe=y(be,4),ke=A(Pe);eh(ke,{size:18});var tt=y(ke),ue=y(Pe,2),qe=A(ue),Be=y(ue,2);de(()=>{ue.disabled=f(w),j(qe,`${f(w)?"VALIDANDO...":"ENTRAR"} `)}),go("submit",Ze,Ul),st(Ce,()=>f(_),Yt=>k(_,Yt)),st(tt,()=>f(I),Yt=>k(I,Yt)),se("click",Be,$l),H(Te,Ze)},dt=Te=>{var Ze=RC(),be=y(A(Ze),2),ne=A(be);ec(ne,{size:19,"aria-hidden":"true"});var Ce=y(ne),Pe=y(be,4),ke=A(Pe);eh(ke,{size:18});var tt=y(ke),ue=y(Pe,2),qe=A(ue);de(Be=>{ue.disabled=Be,j(qe,`${f(w)?"VALIDANDO...":"ACESSAR"} `)},[()=>f(w)||!f(p).trim()]),go("submit",Ze,Ss),st(Ce,()=>f(p),Be=>k(p,Be)),st(tt,()=>f(m),Be=>k(m,Be)),H(Te,Ze)};fe(Ee,Te=>{f(h)?Te(ht):Te(dt,-1)})}var Pt=y(Ee,2);{var we=Te=>{var Ze=lc(),be=Yn(Ze),ne=Y(be,!0),Ce=y(be);t(Ce),de(()=>j(ne,f(R))),H(Te,Ze)};fe(Pt,Te=>{f(R)&&Te(we)})}var Lt=y(Pt,2);{var Tt=Te=>{var Ze=CC(),be=Y(Ze,!0);de(()=>j(be,f(me))),H(Te,Ze)};fe(Lt,Te=>{f(me)&&Te(Tt)})}var kt=y(Lt,2);{var un=Te=>{var Ze=PC();H(Te,Ze)};fe(kt,Te=>{By||Te(un)})}de(()=>{j(et,f(h)?`ACESSO
ADMINISTRATIVO`:`CONTROLE
DE ESTOQUE`),j(Re,f(h)?"Entre com sua conta administrativa.":"Identifique-se para consultar os materiais.")}),se("click",Z,()=>{k(h,!f(h)),Cn()}),H(D,U)},Ql=D=>{var U=HC(),Z=A(U),ce=A(Z),K=A(ce);wo(K,{size:22});var Je=y(ce,2),Xe=A(Je);let $e;var Ct=A(Xe);_o(Ct,{size:20});var pt=y(Xe,2);let et;var _t=A(pt);bT(_t,{size:20});var Re=y(pt,2);let Ee;var ht=A(Re);TT(ht,{size:20});var dt=y(Re,2);let Pt;var we=A(dt);Ff(we,{size:20});var Lt=y(Je,2),Tt=A(Lt);th(Tt,{size:19});var kt=y(Z,2),un=A(kt),Te=A(un),Ze=y(A(Te)),be=Y(Ze,!0),ne=y(Te,2),Ce=A(ne);mT(Ce,{size:17});var Pe=y(Ce,2),ke=A(Pe);th(ke,{size:17});var tt=y(un,2);{var ue=at=>{var nt=Nm(),rt=Yn(nt),lt=A(rt);Zu(lt,{size:18});var Se=y(lt),He=Y(Se,!0),We=y(Se),Ie=A(We);xs(Ie,{size:17});var he=y(rt);t(he),de(()=>j(He,f(R))),se("click",We,Cn),H(at,nt)};fe(tt,at=>{f(R)&&at(ue)})}var qe=y(tt,2);{var Be=at=>{var nt=Dm(),rt=A(nt);Pa(rt,{size:18});var lt=y(rt,1,!0),Se=y(lt),He=A(Se);xs(He,{size:17}),de(()=>j(lt,f(me))),se("click",Se,()=>k(me,"")),H(at,nt)};fe(qe,at=>{f(me)&&at(Be)})}var Yt=y(qe,2);{var Gn=at=>{var nt=MC(),rt=A(nt),lt=A(rt),Se=y(A(lt)),He=Y(Se,!0),We=y(Se,2);_o(We,{size:20});var Ie=y(lt,2),he=y(A(Ie)),ct=Y(he,!0),Ft=y(he,2);wo(Ft,{size:20});var Nt=y(Ie,2),vn=y(A(Nt)),hn=Y(vn,!0),Jt=y(vn,2);Zu(Jt,{size:20});var it=y(Nt,2),ve=y(A(it)),yn=Y(ve,!0),Xt=y(ve,2);Xl(Xt,{size:20});var $t=y(it,2),Zt=y(A($t)),qt=Y(Zt,!0),en=y(Zt,2);Ff(en,{size:20});var W=y($t,2),Ae=y(A(W)),mt=Y(Ae,!0),Dt=y(Ae,2);ka(Dt,{size:20});var It=y(W,2),wn=y(A(It)),dn=Y(wn,!0),tn=y(wn,2);Xl(tn,{size:20});var Ot=y(rt,2),fn=A(Ot),vt=y(A(fn)),Ge=y(A(vt));Zl(Ge,{size:16});var yt=y(fn,2);{var ft=o=>{var u=DC(),d=A(u),g=y(A(d));Or(g,21,()=>f(N).filter(P=>P.active&&P.quantity<=P.minimumStock).slice(0,10),P=>P.id,(P,V)=>{var q=NC(),Qe=A(q),Vt=A(Qe),xe=Y(Vt,!0),Bt=y(Qe),ee=Y(Bt,!0),oe=y(Bt),Ne=Y(oe,!0),bt=y(oe),Tn=A(bt);let ir;var Os=Y(Tn);de(Aa=>{j(xe,f(V).name),j(ee,f(V).code),j(Ne,Aa),ir=pn(Tn,1,"",null,ir,{"danger-text":f(V).quantity===0}),j(Os,`${f(V).quantity??""} ${f(V).unit??""}`)},[()=>_a(f(V))]),se("click",Vt,()=>Wi(f(V))),H(P,q)}),H(o,u)},nr=Pn(()=>f(N).filter(o=>o.active&&o.quantity<=o.minimumStock).length),xn=o=>{var u=OC();H(o,u)};fe(yt,o=>{f(nr)?o(ft):o(xn,-1)})}var Kr=y(Ot,2),rr=A(Kr),Kn=y(A(rr)),At=y(A(Kn));Zl(At,{size:16});var En=y(rr,2);{var Dr=o=>{{let u=Pn(()=>f(Rt).slice(0,5));r(o,()=>f(u))}},Qn=o=>{var u=VC(),d=y(A(u));Zl(d,{size:16}),se("click",u,bs),H(o,u)};fe(En,o=>{f(Rt).length?o(Dr):o(Qn,-1)})}de(()=>{j(He,f(Sn).itemCount),j(ct,f(Sn).activeItemCount),j(hn,f(Wr)),j(yn,f(Gl)),j(qt,f(Sn).movementCount),j(mt,f(Sn).todayEntries),j(dn,f(Sn).todayWithdrawals)}),se("click",vt,()=>k(c,"items")),se("click",Kn,()=>k(c,"movements")),H(at,nt)},Nr=at=>{var nt=UC(),rt=A(nt),lt=y(A(rt)),Se=A(lt);vo(Se,{size:18});var He=y(rt,2),We=A(He),Ie=A(We);ec(Ie,{size:19});var he=y(Ie),ct=y(We),Ft=A(ct);yo(Ft,{size:17});var Nt=y(Ft),vn=y(He,2),hn=A(vn),Jt=y(A(hn));Or(Jt,21,()=>f(N).filter(it=>(!f(G).trim()||Ut([it],f(G)).length)&&(!f(b)||`${it.rackNumber} ${it.shelfNumber}`.toLowerCase().includes(f(b).toLowerCase()))),it=>it.id,(it,ve)=>{var yn=LC(),Xt=A(yn),$t=A(Xt),Zt=A($t);{var qt=g=>{var P=Om();de(V=>In(P,"src",V),[()=>Mn(f(ve))[0]]),H(g,P)},en=Pn(()=>Mn(f(ve)).length),W=g=>{var P=xC(),V=A(P);_o(V,{size:18}),H(g,P)};fe(Zt,g=>{f(en)?g(qt):g(W,-1)})}var Ae=y(Zt),mt=A(Ae),Dt=Y(mt,!0),It=y(mt),wn=Y(It,!0),dn=y(Xt),tn=Y(dn,!0),Ot=y(dn),fn=Y(Ot,!0),vt=y(Ot),Ge=Y(vt),yt=y(vt),ft=A(yt);let nr;var xn=Y(ft,!0),Kr=y(yt),rr=A(Kr),Kn=A(rr),At=A(Kn);ka(At,{size:17});var En=y(Kn),Dr=A(En);Xl(Dr,{size:17});var Qn=y(En),o=A(Qn);yo(o,{size:18});var u=y(Qn),d=A(u);Ms(d,{size:17}),de((g,P,V,q)=>{j(Dt,f(ve).name),j(wn,f(ve).category||"Sem categoria"),j(tn,f(ve).code),j(fn,g),j(Ge,`${f(ve).quantity??""} ${f(ve).unit??""}`),nr=pn(ft,1,"status-pill",null,nr,{"status-empty":P,"status-low":V}),j(xn,q),u.disabled=f(w)},[()=>_a(f(ve)),()=>Wn(f(ve))==="empty",()=>Wn(f(ve))==="low",()=>f(ve).active?Wn(f(ve))==="empty"?"SEM ESTOQUE":Wn(f(ve))==="low"?"ESTOQUE BAIXO":"NORMAL":"INATIVO"]),se("click",Kn,()=>ga(f(ve),"entry")),se("click",En,()=>ga(f(ve),"withdrawal")),se("click",Qn,()=>Wi(f(ve))),se("click",u,()=>Cs(f(ve))),H(it,yn)},it=>{var ve=FC();H(it,ve)}),se("click",lt,ql),st(he,()=>f(G),it=>k(G,it)),st(Nt,()=>f(b),it=>k(b,it)),H(at,nt)},_n=at=>{var nt=BC(),rt=A(nt),lt=y(A(rt)),Se=A(lt);vo(Se,{size:18});var He=y(rt,2),We=A(He),Ie=y(A(We));Or(Ie,21,()=>f(T),he=>he.id,(he,ct)=>{var Ft=$C(),Nt=A(Ft),vn=A(Nt),hn=Y(vn,!0),Jt=y(Nt),it=Y(Jt,!0),ve=y(Jt),yn=Y(ve,!0),Xt=y(ve),$t=Y(Xt,!0),Zt=y(Xt),qt=A(Zt);let en;var W=Y(qt,!0),Ae=y(Zt),mt=A(Ae),Dt=A(mt);yo(Dt,{size:18}),de(()=>{j(hn,f(ct).name),j(it,f(ct).matricula),j(yn,f(ct).canAdd?"Permitido":"Não permitido"),j($t,f(ct).canWithdraw?"Permitido":"Não permitido"),en=pn(qt,1,"status-pill",null,en,{"status-empty":!f(ct).active}),j(W,f(ct).active?"ATIVO":"DESATIVADO")}),se("click",mt,()=>jl(f(ct))),H(he,Ft)},he=>{var ct=qC();H(he,ct)}),se("click",lt,Ti),H(at,nt)},Gr=at=>{var nt=jC(),rt=y(A(nt),2),lt=A(rt),Se=A(lt);ec(Se,{size:19});var He=y(Se),We=y(lt),Ie=A(We);Ie.value=Ie.__value="all";var he=y(Ie);he.value=he.__value="entry";var ct=y(he);ct.value=ct.__value="withdrawal";var Ft=y(ct);Ft.value=Ft.__value="item_created";var Nt=y(Ft);Nt.value=Nt.__value="item_deleted",kh(We);var vn=y(We),hn=y(A(vn)),Jt=y(vn),it=y(A(Jt)),ve=y(Jt),yn=y(A(ve));Xu(yn,{size:16});var Xt=y(rt,2);{var $t=W=>{r(W,()=>f(Ds))},Zt=W=>{var Ae=zC();H(W,Ae)};fe(Xt,W=>{f(Ds).length?W($t):W(Zt,-1)})}var qt=y(Xt,2);{var en=W=>{var Ae=Vm(),mt=A(Ae),Dt=y(mt);Xu(Dt,{size:18}),de(()=>{Ae.disabled=f(er),j(mt,`${f(er)?"CARREGANDO...":"CARREGAR MAIS MOVIMENTAÇÕES"} `)}),se("click",Ae,Mu),H(W,Ae)};fe(qt,W=>{f(gi)&&W(en)})}st(He,()=>f(Is),W=>k(Is,W)),Of(We,()=>f(As),W=>k(As,W)),st(hn,()=>f(uo),W=>k(uo,W)),st(it,()=>f(ji),W=>k(ji,W)),se("click",ve,bs),H(at,nt)};fe(Yt,at=>{f(c)==="overview"?at(Gn):f(c)==="items"?at(Nr,1):f(c)==="employees"?at(_n,2):at(Gr,-1)})}de(()=>{$e=pn(Xe,1,"",null,$e,{active:f(c)==="overview"}),et=pn(pt,1,"",null,et,{active:f(c)==="items"}),Ee=pn(Re,1,"",null,Ee,{active:f(c)==="employees"}),Pt=pn(dt,1,"",null,Pt,{active:f(c)==="movements"}),j(be,f(c)==="overview"?"Visão geral":f(c)==="items"?"Itens do estoque":f(c)==="employees"?"Funcionários":"Movimentações")}),se("click",Xe,()=>k(c,"overview")),se("click",pt,()=>k(c,"items")),se("click",Re,()=>k(c,"employees")),se("click",dt,()=>k(c,"movements")),se("click",Lt,Hi),se("click",Pe,Hi),H(D,U)},Uu=D=>{var U=fP(),Z=A(U),ce=A(Z),K=A(ce),Je=A(K);wo(Je,{size:21});var Xe=y(K),$e=y(A(Xe)),Ct=Y($e,!0),pt=y(ce,2),et=A(pt),_t=A(et);vo(_t,{size:18});var Re=y(et,2),Ee=A(Re),ht=Y(Ee),dt=y(Ee),Pt=A(dt);th(Pt,{size:18});var we=y(Z,2);{var Lt=be=>{var ne=Nm(),Ce=Yn(ne),Pe=A(Ce);Zu(Pe,{size:18});var ke=y(Pe),tt=Y(ke,!0),ue=y(ke),qe=A(ue);xs(qe,{size:17});var Be=y(Ce);t(Be),de(()=>j(tt,f(R))),se("click",ue,Cn),H(be,ne)};fe(we,be=>{f(R)&&be(Lt)})}var Tt=y(we,2);{var kt=be=>{var ne=Dm(),Ce=A(ne);Pa(Ce,{size:18});var Pe=y(Ce,1,!0),ke=y(Pe),tt=A(ke);xs(tt,{size:17}),de(()=>j(Pe,f(me))),se("click",ke,()=>k(me,"")),H(be,ne)};fe(Tt,be=>{f(me)&&be(kt)})}var un=y(Tt,2);{var Te=be=>{var ne=iP(),Ce=A(ne),Pe=A(Ce);Lf(Pe,{size:18});var ke=y(Ce,2),tt=A(ke),ue=A(tt),qe=A(ue);{var Be=ee=>{var oe=WC();de(Ne=>{In(oe,"src",Ne),In(oe,"alt",f(X).name)},[()=>Mn(f(X))[f(yi)]??Mn(f(X))[0]]),H(ee,oe)},Yt=Pn(()=>Mn(f(X)).length),Gn=ee=>{var oe=GC(),Ne=A(oe);_o(Ne,{size:44}),H(ee,oe)};fe(qe,ee=>{f(Yt)?ee(Be):ee(Gn,-1)})}var Nr=y(ue);{var _n=ee=>{var oe=QC();Or(oe,21,()=>Mn(f(X)),fc,(Ne,bt,Tn)=>{var ir=KC();In(ir,"aria-label",`Exibir imagem ${Tn+1}`);let Os;var Aa=Y(ir);de(()=>{Os=pn(ir,1,"",null,Os,{active:f(yi)===Tn}),In(Aa,"src",f(bt))}),se("click",ir,()=>k(yi,Tn,!0)),H(Ne,ir)}),H(ee,oe)},Gr=Pn(()=>Mn(f(X)).length>1);fe(Nr,ee=>{f(Gr)&&ee(_n)})}var at=y(tt,2),nt=A(at),rt=A(nt),lt=A(rt),Se=Y(lt),He=y(lt),We=Y(He,!0),Ie=y(rt),he=A(Ie);let ct;var Ft=Y(he,!0),Nt=y(he),vn=A(Nt);yo(vn,{size:18});var hn=y(Nt),Jt=A(hn);Ms(Jt,{size:17});var it=y(nt,2),ve=A(it),yn=y(A(ve)),Xt=A(yn),$t=y(Xt),Zt=Y($t,!0),qt=y(ve),en=y(A(qt)),W=Y(en,!0),Ae=y(qt),mt=y(A(Ae)),Dt=Y(mt,!0),It=y(Ae),wn=y(A(It)),dn=Y(wn,!0),tn=y(It,2);{var Ot=ee=>{var oe=YC(),Ne=y(A(oe)),bt=Y(Ne,!0);de(()=>j(bt,f(X).description)),H(ee,oe)};fe(tn,ee=>{f(X).description&&ee(Ot)})}var fn=y(tn,2);{var vt=ee=>{var oe=JC(),Ne=y(A(oe)),bt=Y(Ne,!0);de(()=>j(bt,f(X).locationNote)),H(ee,oe)};fe(fn,ee=>{f(X).locationNote&&ee(vt)})}var Ge=y(it,2);{var yt=ee=>{var oe=ZC(),Ne=y(A(oe));Or(Ne,21,()=>f(X).customFields,bt=>bt.id,(bt,Tn)=>{var ir=XC(),Os=A(ir),Aa=Y(Os,!0),zy=y(Os),jy=Y(zy,!0);de(()=>{j(Aa,f(Tn).label),j(jy,f(Tn).value)}),H(bt,ir)}),H(ee,oe)};fe(Ge,ee=>{f(X).customFields.length&&ee(yt)})}var ft=y(Ge,2),nr=y(A(ft),2),xn=A(nr);{var Kr=ee=>{var oe=eP();let Ne;var bt=A(oe);Uf(bt,{size:17}),de(()=>Ne=pn(oe,1,"",null,Ne,{chosen:f(Gt)==="withdrawal"})),se("click",oe,()=>k(Gt,"withdrawal")),H(ee,oe)};fe(xn,ee=>{var oe;(f(a)!=="employee"||(oe=f(l))!=null&&oe.canWithdraw)&&ee(Kr)})}var rr=y(xn,2);{var Kn=ee=>{var oe=tP();let Ne;var bt=A(oe);vo(bt,{size:17}),de(()=>Ne=pn(oe,1,"",null,Ne,{chosen:f(Gt)==="entry"})),se("click",oe,()=>k(Gt,"entry")),H(ee,oe)};fe(rr,ee=>{var oe;(f(a)!=="employee"||(oe=f(l))!=null&&oe.canAdd)&&ee(Kn)})}var At=y(nr,2);{var En=ee=>{var oe=nP();H(ee,oe)};fe(At,ee=>{var oe,Ne;f(a)==="employee"&&!((oe=f(l))!=null&&oe.canAdd)&&!((Ne=f(l))!=null&&Ne.canWithdraw)&&ee(En)})}var Dr=y(At,2),Qn=A(Dr),o=y(A(Qn)),u=y(Qn),d=y(A(u),2),g=y(Dr,2),P=y(A(g)),V=Y(P),q=y(P);{var Qe=ee=>{var oe=rP(),Ne=y(Yn(oe),2),bt=Y(Ne);de(Tn=>j(bt,`${Tn??""} ${f(X).unit??""}`),[()=>Math.max(0,f(X).quantity+(f(Gt)==="entry"?Number(f(tr)):-Number(f(tr))))]),H(ee,oe)};fe(q,ee=>{f(tr)>0&&ee(Qe)})}var Vt=y(g,2),xe=A(Vt),Bt=y(xe);Zl(Bt,{size:18}),de((ee,oe,Ne,bt)=>{var Tn,ir;j(Se,`${f(X).code??""} · ${(f(X).category||"MATERIAL")??""}`),j(We,f(X).name),ct=pn(he,1,"status-pill",null,ct,{"status-empty":ee,"status-low":oe}),j(Ft,Ne),hn.disabled=f(w),j(Xt,f(X).quantity),j(Zt,f(X).unit),j(W,f(X).rackNumber||"Não cadastrada"),j(Dt,f(X).shelfNumber||"Não cadastrada"),j(dn,bt),j(V,`${f(X).quantity??""} ${f(X).unit??""}`),Vt.disabled=f(w)||f(tr)<1||f(a)==="employee"&&!((Tn=f(l))!=null&&Tn.canAdd)&&!((ir=f(l))!=null&&ir.canWithdraw)||f(Gt)==="withdrawal"&&f(tr)>f(X).quantity,j(xe,`${f(w)?"REGISTRANDO...":f(Gt)==="entry"?"CONFIRMAR ENTRADA":"CONFIRMAR RETIRADA"} `)},[()=>Wn(f(X))==="empty",()=>Wn(f(X))==="low",()=>Wn(f(X))==="empty"?"SEM ESTOQUE":Wn(f(X))==="low"?"ESTOQUE BAIXO":"NORMAL",()=>Lu(f(X).itemType)]),se("click",Ce,()=>{k(X,null),Cn()}),se("click",Nt,()=>Wi(f(X))),se("click",hn,()=>Cs(f(X))),go("submit",ft,xu),st(o,()=>f(tr),ee=>k(tr,ee)),st(d,()=>f(Ts),ee=>k(Ts,ee)),H(be,ne)},Ze=be=>{var ne=dP(),Ce=A(ne),Pe=y(A(Ce)),ke=Y(Pe),tt=y(Ce,2),ue=A(tt);ec(ue,{size:21});var qe=y(ue),Be=y(tt,2),Yt=A(Be),Gn=A(Yt);yo(Gn,{size:17});var Nr=y(Gn),_n=y(Be,2);{var Gr=Se=>{var He=uP();Or(He,21,()=>f(v).filter(We=>!f(b)||`${We.rackNumber} ${We.shelfNumber}`.toLowerCase().includes(f(b).toLowerCase())),We=>We.id,(We,Ie)=>{var he=cP();let ct;var Ft=A(he),Nt=A(Ft),vn=A(Nt);{var hn=Ge=>{var yt=Om();de(ft=>In(yt,"src",ft),[()=>Mn(f(Ie))[0]]),H(Ge,yt)},Jt=Pn(()=>Mn(f(Ie)).length),it=Ge=>{var yt=sP(),ft=A(yt);_o(ft,{size:25}),H(Ge,yt)};fe(vn,Ge=>{f(Jt)?Ge(hn):Ge(it,-1)})}var ve=y(Nt,2),yn=A(ve),Xt=A(yn),$t=Y(Xt,!0),Zt=y(Xt);let qt;var en=y(yn),W=Y(en,!0),Ae=y(en),mt=Y(Ae,!0),Dt=y(Ae),It=A(Dt);let wn;var dn=A(It);{var tn=Ge=>{var yt=hE("SEM ESTOQUE");H(Ge,yt)},Ot=Ge=>{var yt=oP(),ft=Yn(yt),nr=y(ft),xn=Y(nr,!0);de(()=>{j(ft,`${f(Ie).quantity??""} `),j(xn,f(Ie).unit)}),H(Ge,yt)};fe(dn,Ge=>{f(Ie).quantity===0?Ge(tn):Ge(Ot,-1)})}var fn=y(Ft,2);{var vt=Ge=>{var yt=lP(),ft=A(yt);{var nr=At=>{var En=aP(),Dr=A(En);ka(Dr,{size:19}),de(()=>In(En,"aria-label",`Adicionar ${f(Ie).name} ao estoque`)),se("click",En,()=>{k(X,f(Ie),!0),k(yi,0),k(Gt,"entry"),Cn()}),H(At,En)};fe(ft,At=>{var En;(En=f(l))!=null&&En.canAdd&&At(nr)})}var xn=y(ft,2),Kr=A(xn);yo(Kr,{size:16});var rr=y(xn,2),Kn=A(rr);Ms(Kn,{size:16}),de(()=>{In(xn,"aria-label",`Editar ${f(Ie).name}`),In(rr,"aria-label",`Excluir ${f(Ie).name}`),rr.disabled=f(w)}),se("click",xn,()=>Wi(f(Ie))),se("click",rr,()=>Cs(f(Ie))),H(Ge,yt)};fe(fn,Ge=>{f(a)==="employee"&&Ge(vt)})}de((Ge,yt,ft)=>{ct=pn(he,1,"inventory-card-row",null,ct,{"has-item-actions":f(a)==="employee"}),j($t,f(Ie).code),qt=pn(Zt,1,"status-mark",null,qt,{"mark-empty":Ge,"mark-low":yt}),j(W,f(Ie).name),j(mt,ft),wn=pn(It,1,"",null,wn,{"danger-text":f(Ie).quantity===0})},[()=>Wn(f(Ie))==="empty",()=>Wn(f(Ie))==="low",()=>_a(f(Ie))]),se("click",Ft,()=>{k(X,f(Ie),!0),k(yi,0),Cn()}),H(We,he)}),H(Se,He)},at=Se=>{var He=hP(),We=A(He);_o(We,{size:27}),H(Se,He)};fe(_n,Se=>{f(v).length?Se(Gr):Se(at,-1)})}var nt=y(_n,2);{var rt=Se=>{var He=Vm(),We=A(He),Ie=y(We);Xu(Ie,{size:18}),de(()=>{He.disabled=f(C),j(We,`${f(C)?"CARREGANDO...":"CARREGAR MAIS ITENS"} `)}),se("click",He,Fl),H(Se,He)},lt=Pn(()=>f(S)&&!f(G).trim());fe(nt,Se=>{f(lt)&&Se(rt)})}de(()=>j(ke,`${f(v).length??""} ${f(v).length===1?"resultado":"resultados"}`)),st(qe,()=>f(G),Se=>k(G,Se)),st(Nr,()=>f(b),Se=>k(b,Se)),H(be,ne)};fe(un,be=>{f(X)?be(Te):be(Ze,-1)})}de(()=>{var be,ne;j(Ct,f(X)?"Detalhes do item":"Consulta de materiais"),j(ht,`${((be=f(l))==null?void 0:be.name)??"Funcionário"??""} · ${((ne=f(l))==null?void 0:ne.matricula)??""}`)}),se("click",et,ql),se("click",dt,Hi),H(D,U)},po=D=>{var U=gP(),Z=A(U),ce=A(Z),K=A(ce);wo(K,{size:25,strokeWidth:1.8});var Je=y(ce,4),Xe=Y(Je,!0),$e=y(Je,2);{var Ct=et=>{var _t=pP();H(et,_t)},pt=et=>{var _t=mP(),Re=Yn(_t),Ee=Y(Re,!0),ht=y(Re,2);t(ht);var dt=y(ht,2);de(()=>j(Ee,f(R)||"Não foi possível validar seu perfil. Tente novamente.")),se("click",dt,Hi),H(et,_t)};fe($e,et=>{f(O)?et(Ct):et(pt,-1)})}de(()=>{In(Z,"role",f(O)?"status":void 0),j(Xe,f(O)?`VALIDANDO
ACESSO`:`NÃO FOI POSSÍVEL
ABRIR O PAINEL`)}),H(D,U)};fe(fo,D=>{f(O)&&!f(s)?D(wa):f(s)?f(a)==="admin"?D(Ql,2):f(a)==="employee"?D(Uu,3):D(po,-1):D(Kl,1)})}var Ea=y(fo,2);{var Ta=D=>{var U=IP(),Z=A(U),ce=A(Z),K=A(ce),Je=y(A(K)),Xe=Y(Je,!0),$e=y(K),Ct=A($e);xs(Ct,{size:20});var pt=y(ce,2),et=A(pt),_t=A(et),Re=y(A(_t)),Ee=y(_t),ht=y(A(Ee)),dt=y(Ee),Pt=y(A(dt)),we=y(dt),Lt=y(A(we)),Tt=A(Lt);Tt.value=Tt.__value="piece";var kt=y(Tt);kt.value=kt.__value="component";var un=y(kt);un.value=un.__value="tool";var Te=y(un);Te.value=Te.__value="machine",kh(Lt);var Ze=y(we),be=y(A(Ze)),ne=y(Ze),Ce=A(ne),Pe=y(Ce),ke=y(ne),tt=y(A(ke)),ue=y(ke),qe=y(A(ue)),Be=y(ue),Yt=y(A(Be)),Gn=y(Be),Nr=y(A(Gn)),_n=y(Gn),Gr=A(_n),at=Y(Gr),nt=y(Gr),rt=A(nt);vT(rt,{size:19});var lt=y(rt,1,!0),Se=y(lt),He=y(nt);{var We=W=>{var Ae=yP(),mt=A(Ae);Or(mt,17,()=>f(_e).imageUrls,fc,(It,wn,dn)=>{var tn=_P(),Ot=A(tn);In(Ot,"alt",`Imagem ${dn+1} do item`);var fn=y(Ot),vt=A(fn);Ms(vt,{size:16}),de(()=>{In(Ot,"src",f(wn)),fn.disabled=f(w)}),se("click",fn,()=>Rs(dn)),H(It,tn)});var Dt=y(mt);Or(Dt,17,()=>f(Vn),fc,(It,wn,dn)=>{var tn=vP(),Ot=A(tn),fn=Y(Ot,!0),vt=y(Ot),Ge=A(vt);Ms(Ge,{size:16}),de(()=>{j(fn,f(wn).name),vt.disabled=f(w)}),se("click",vt,()=>ma(dn)),H(It,tn)}),H(W,Ae)};fe(He,W=>{(f(_e).imageUrls.length||f(Vn).length)&&W(We)})}var Ie=y(_n);{var he=W=>{var Ae=wP(),mt=A(Ae);Jl(mt,()=>f(_e).active,Dt=>f(_e).active=Dt),H(W,Ae)};fe(Ie,W=>{(f(a)==="admin"||f(kr))&&W(he)})}var ct=y(et,2),Ft=A(ct),Nt=y(A(Ft)),vn=A(Nt);vo(vn,{size:16});var hn=y(Ft,2);Or(hn,19,()=>f(_e).customFields,W=>W.id,(W,Ae,mt)=>{var Dt=EP(),It=A(Dt),wn=y(A(It)),dn=y(It),tn=y(A(dn)),Ot=y(dn),fn=A(Ot);Ms(fn,{size:17}),st(wn,()=>f(Ae).label,vt=>f(Ae).label=vt),st(tn,()=>f(Ae).value,vt=>f(Ae).value=vt),se("click",Ot,()=>f(_e).customFields=f(_e).customFields.filter((vt,Ge)=>Ge!==f(mt))),H(W,Dt)});var Jt=y(hn,2);{var it=W=>{var Ae=TP();H(W,Ae)};fe(Jt,W=>{f(_e).customFields.length||W(it)})}var ve=y(ct,2);{var yn=W=>{var Ae=lc(),mt=Yn(Ae),Dt=Y(mt,!0),It=y(mt);t(It),de(()=>j(Dt,f(R))),H(W,Ae)};fe(ve,W=>{f(R)&&W(yn)})}var Xt=y(ve,2),$t=A(Xt),Zt=y($t),qt=A(Zt),en=y(qt);Pa(en,{size:17}),de(()=>{j(Xe,f(kr)?"Editar item":f(a)==="employee"?"Cadastrar peça":"Novo item"),j(Ce,f(kr)?"Quantidade atual (movimentações)":"Quantidade inicial"),Pe.disabled=f(kr),j(at,`Imagens do item (${f(_e).imageUrls.length+f(Vn).length}/6)`),j(lt,f(Vn).length?`${f(Vn).length} imagem(ns) selecionada(s)`:"Adicionar imagens"),Se.disabled=f(_e).imageUrls.length+f(Vn).length>=6,Zt.disabled=f(w),j(qt,`${f(w)?"SALVANDO...":f(a)==="employee"?"CADASTRAR PEÇA":"SALVAR ITEM"} `)}),se("click",U,W=>{W.target===W.currentTarget&&k(ur,!1)}),se("click",$e,()=>k(ur,!1)),go("submit",pt,zl),st(Re,()=>f(_e).name,W=>f(_e).name=W),st(ht,()=>f(_e).code,W=>f(_e).code=W),st(Pt,()=>f(_e).category,W=>f(_e).category=W),Of(Lt,()=>f(_e).itemType,W=>f(_e).itemType=W),st(be,()=>f(_e).unit,W=>f(_e).unit=W),st(Pe,()=>f(_e).quantity,W=>f(_e).quantity=W),st(tt,()=>f(_e).rackNumber,W=>f(_e).rackNumber=W),st(qe,()=>f(_e).shelfNumber,W=>f(_e).shelfNumber=W),st(Yt,()=>f(_e).locationNote,W=>f(_e).locationNote=W),st(Nr,()=>f(_e).description,W=>f(_e).description=W),se("change",Se,W=>{const Ae=Array.from(W.currentTarget.files??[]);k(Vn,[...f(Vn),...Ae].slice(0,6-f(_e).imageUrls.length),!0),W.currentTarget.value=""}),se("click",Nt,Bl),se("click",$t,()=>k(ur,!1)),H(D,U)};fe(Ea,D=>{f(ur)&&D(Ta)})}var Gi=y(Ea,2);{var Ii=D=>{var U=bP(),Z=A(U),ce=A(Z),K=A(ce),Je=y(A(K)),Xe=Y(Je,!0),$e=y(K),Ct=A($e);xs(Ct,{size:20});var pt=y(ce,2),et=A(pt),_t=A(et),Re=y(A(_t)),Ee=y(_t),ht=y(A(Ee)),dt=y(Ee,2);{var Pt=ue=>{var qe=AP(),Be=y(A(qe));st(Be,()=>f(ln).password,Yt=>f(ln).password=Yt),H(ue,qe)};fe(dt,ue=>{f(co)&&ue(Pt)})}var we=y(dt,2),Lt=A(we),Tt=y(we),kt=A(Tt),un=y(Tt),Te=A(un),Ze=y(et,2);{var be=ue=>{var qe=lc(),Be=Yn(qe),Yt=Y(Be,!0),Gn=y(Be);t(Gn),de(()=>j(Yt,f(R))),H(ue,qe)};fe(Ze,ue=>{f(R)&&ue(be)})}var ne=y(Ze,2),Ce=A(ne),Pe=y(Ce),ke=A(Pe),tt=y(ke);Pa(tt,{size:17}),de(()=>{j(Xe,f(zi)?"Editar funcionário":"Novo funcionário"),ht.disabled=!f(co),Pe.disabled=f(w),j(ke,`${f(w)?"SALVANDO...":"SALVAR FUNCIONÁRIO"} `)}),se("click",U,ue=>{ue.target===ue.currentTarget&&k(_i,!1)}),se("click",$e,()=>k(_i,!1)),go("submit",pt,ho),st(Re,()=>f(ln).name,ue=>f(ln).name=ue),st(ht,()=>f(ln).matricula,ue=>f(ln).matricula=ue),Jl(Lt,()=>f(ln).active,ue=>f(ln).active=ue),Jl(kt,()=>f(ln).canAdd,ue=>f(ln).canAdd=ue),Jl(Te,()=>f(ln).canWithdraw,ue=>f(ln).canWithdraw=ue),se("click",Ce,()=>k(_i,!1)),H(D,U)};fe(Gi,D=>{f(_i)&&D(Ii)})}var Ia=y(Gi,2);{var $u=D=>{var U=SP(),Z=A(U),ce=A(Z),K=y(A(ce)),Je=A(K);xs(Je,{size:20});var Xe=y(ce,2),$e=A(Xe),Ct=A($e),pt=Y(Ct,!0),et=y(Ct),_t=Y(et),Re=y($e,2),Ee=A(Re);let ht;var dt=A(Ee);Uf(dt,{size:17});var Pt=y(Ee);let we;var Lt=A(Pt);vo(Lt,{size:17});var Tt=y(Re,2),kt=A(Tt),un=y(A(kt)),Te=y(kt),Ze=y(A(Te)),be=y(Tt,2);{var ne=qe=>{var Be=lc(),Yt=Yn(Be),Gn=Y(Yt,!0),Nr=y(Yt);t(Nr),de(()=>j(Gn,f(R))),H(qe,Be)};fe(be,qe=>{f(R)&&qe(ne)})}var Ce=y(be,2),Pe=A(Ce),ke=y(Pe),tt=A(ke),ue=y(tt);Pa(ue,{size:17}),de(()=>{j(pt,f(yr).name),j(_t,`${f(yr).code??""} · saldo ${f(yr).quantity??""} ${f(yr).unit??""}`),ht=pn(Ee,1,"",null,ht,{chosen:f(Hr)==="withdrawal"}),we=pn(Pt,1,"",null,we,{chosen:f(Hr)==="entry"}),ke.disabled=f(w)||f(Hr)==="withdrawal"&&f(Pr)>f(yr).quantity,j(tt,`${f(w)?"REGISTRANDO...":"CONFIRMAR"} `)}),se("click",U,qe=>{qe.target===qe.currentTarget&&k(Cr,!1)}),se("click",K,()=>k(Cr,!1)),go("submit",Xe,Ps),se("click",Ee,()=>k(Hr,"withdrawal")),se("click",Pt,()=>k(Hr,"entry")),st(un,()=>f(Pr),qe=>k(Pr,qe)),st(Ze,()=>f(vi),qe=>k(vi,qe)),se("click",Pe,()=>k(Cr,!1)),H(D,U)};fe(Ia,D=>{f(Cr)&&f(yr)&&D($u)})}H(n,ya),dd()}xg(["click","change"]);HE({immediate:!0});yE(CP,{target:document.getElementById("app")});

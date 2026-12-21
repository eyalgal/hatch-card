/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$3=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$3=new WeakMap;let n$2 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$3&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$3.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$3.set(s,t));}return t}toString(){return this.cssText}};const r$3=t=>new n$2("string"==typeof t?t:t+"",void 0,s$2),i$4=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$2(o,t,s$2)},S$1=(s,o)=>{if(e$3)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$3?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$3(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$3,defineProperty:e$2,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$2,getOwnPropertySymbols:o$2,getPrototypeOf:n$1}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$2=c$1?c$1.emptyScript:"",p$2=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$2:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$3(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$2(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$1(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$2(t),...o$2(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$2?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$2=t=>t,s$1=t$1.trustedTypes,e$1=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$1=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o$1,r$1=`<${n}>`,l$1=document,c=()=>l$1.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m$1=/>/g,p$1=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l$1.createTreeWalker(l$1,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$1?e$1.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m$1:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p$1):void 0!==u[3]&&(c=p$1):c===p$1?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p$1:'"'===u[3]?$:g):c===$||c===g?c=p$1:c===_||c===m$1?c=v:(c=p$1,n=void 0);const x=c===p$1&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$1:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$1+x):s+o$1+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$1),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$1)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$1),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$1,t+1));)d.push({type:7,index:l}),t+=o$1.length-1;}l++;}}static createElement(t,i){const s=l$1.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l$1).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l$1,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l$1.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$2(t).nextSibling;i$2(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;let i$1 = class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}};i$1._$litElement$=true,i$1["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i$1});const o=s.litElementPolyfillSupport;o?.({LitElement:i$1});(s.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t={ATTRIBUTE:1,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},e=t=>(...e)=>({_$litDirective$:t,values:e});class i{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i;}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}

/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const r=o=>void 0===o.strings,m={},p=(o,t=m)=>o._$AH=t;

/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const l=e(class extends i{constructor(r$1){if(super(r$1),r$1.type!==t.PROPERTY&&r$1.type!==t.ATTRIBUTE&&r$1.type!==t.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!r(r$1))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(i,[t$1]){if(t$1===E||t$1===A)return t$1;const o=i.element,l=i.name;if(i.type===t.PROPERTY){if(t$1===o[l])return E}else if(i.type===t.BOOLEAN_ATTRIBUTE){if(!!t$1===o.hasAttribute(l))return E}else if(i.type===t.ATTRIBUTE&&o.getAttribute(l)===t$1+"")return E;return p(i),t$1}});

/*
 * Hatch Card
 *
 * A custom card to control a Hatch Rest device.
 *
 * Author: eyalgal
 * License: MIT
 * Version: 2.1.0
 */

const cardVersion = "2.1.0";
console.info(`%c HATCH-CARD %c v${cardVersion} `, "color: white; background: #039be5; font-weight: 700;", "color: #039be5; background: white; font-weight: 700;");

// Keys are normalized with soundKey(): lower case, without spaces, "_" or "-".
const SOUND_ICON_MAP = {
    brownnoise: "mdi:sine-wave",
    whitenoise: "mdi:waveform",
    pinknoise: "mdi:waveform",
    stream: "mdi:water",
    ocean: "mdi:waves",
    thunderstorm: "mdi:weather-lightning",
    rain: "mdi:weather-rainy",
    water: "mdi:water",
    wind: "mdi:weather-windy",
    heartbeat: "mdi:heart-pulse",
    vacuum: "mdi:robot-vacuum",
    dryer: "mdi:tumble-dryer",
    fan: "mdi:fan",
    forestlake: "mdi:pine-tree",
    calmsea: "mdi:waves",
    crickets: "mdi:bug",
    campfirelake: "mdi:campfire",
    birds: "mdi:bird",
    brahms: "mdi:music-note",
    brahmslullaby: "mdi:music-note",
    twinkle: "mdi:star-shooting",
    rockabye: "mdi:music-box",
};

// Hatch's bedtime and wake-up routines ("TimeForBed.CalmingMelody").
const SOUND_GROUPS = [
    { prefix: "timeforbed.", label: "Time for Bed", icon: "mdi:weather-night" },
    { prefix: "timetorise.", label: "Time to Rise", icon: "mdi:weather-sunset-up" },
];

// Names that splitting the CamelCase id doesn't get right.
const SOUND_NAME_OVERRIDES = {
    rockabye: "Rock-a-Bye",
    bedtimebirdcalls: "Bedtime Birdcalls",
    ifyouresleepyandyouknowit: "If You're Sleepy and You Know It",
};

const SOUND_NAME_SMALL_WORDS = new Set(["a", "an", "and", "at", "for", "in", "of", "on", "the", "to"]);

function soundKey(sound) {
    return String(sound ?? "").toLowerCase().replace(/[\s_-]+/g, "");
}

function isNoSound(sound) {
    const key = soundKey(sound);
    return key === "" || key === "none";
}

function soundGroup(sound) {
    const key = soundKey(sound);
    return SOUND_GROUPS.find((group) => key.startsWith(group.prefix)) || null;
}

function getSoundIcon(sound) {
    if (isNoSound(sound)) return null;
    const group = soundGroup(sound);
    if (group) return group.icon;
    // "Ocean (older recording)" on the ESPHome firmware gets Ocean's icon.
    return SOUND_ICON_MAP[soundKey(sound)] || SOUND_ICON_MAP[soundKey(String(sound).replace(/\s*\(.*\)\s*$/, ''))] || null;
}

// "BrownNoise" -> "Brown Noise", "TimeForBed.BedtimeBirdCalls" -> "Bedtime Birdcalls".
function formatSoundName(sound) {
    if (isNoSound(sound)) return "No sound";
    let name = String(sound).trim();
    if (soundGroup(name)) name = name.slice(name.indexOf(".") + 1);
    const override = SOUND_NAME_OVERRIDES[soundKey(name)];
    if (override) return override;
    const words = name
        .replace(/[_.]+/g, " ")
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
        .split(/\s+/)
        .filter(Boolean);
    return words
        .map((word, i) => {
            const lower = word.toLowerCase();
            if (i > 0 && SOUND_NAME_SMALL_WORDS.has(lower)) return lower;
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

// Where the card reads and sets sounds: a select / input_select in
// sound_entity (the ESPHome Hatch firmware has one), else the media player's
// sound modes (Hatch Rest), else its sources (other speakers).
function soundSourceFor(config, hass) {
    const states = hass?.states || {};
    if (config?.sound_entity) {
        const st = states[config.sound_entity];
        if (!st) return null;
        const current = st.state === 'unknown' || st.state === 'unavailable' ? null : st.state;
        return { kind: 'select', entityId: config.sound_entity, domain: config.sound_entity.split('.')[0], options: Array.isArray(st.attributes?.options) ? st.attributes.options : [], current, readable: false };
    }
    const media = states[config?.media_player_entity];
    if (!media) return null;
    const modes = media.attributes?.sound_mode_list;
    if (Array.isArray(modes) && modes.length) {
        return { kind: 'sound_mode', options: modes, current: media.attributes.sound_mode ?? null, readable: true };
    }
    const sources = media.attributes?.source_list;
    if (Array.isArray(sources) && sources.length) {
        return { kind: 'source', options: sources, current: media.attributes.source ?? null, readable: false };
    }
    return null;
}

// Hatch's sound modes are CamelCase ids; selects and sources already read well.
function soundDisplayName(source, value) {
    if (isNoSound(value)) return 'No sound';
    return source?.readable ? formatSoundName(value) : String(value);
}

// Sound options for a picker: plain sounds first, then one group per Hatch
// routine type. Two sounds with the same name ("WhiteNoise" and "White Noise")
// keep their id in brackets.
function soundOptionGroups(source, values) {
    const groups = [{ label: null, options: [] }];
    if (source?.readable) groups.push(...SOUND_GROUPS.map((g) => ({ label: g.label, prefix: g.prefix, options: [] })));
    for (const value of values) {
        const group = source?.readable ? soundGroup(value) : null;
        const target = group ? groups.find((g) => g.prefix === group.prefix) : groups[0];
        target.options.push({ value, label: soundDisplayName(source, value) });
    }
    for (const group of groups) {
        const seen = new Set();
        for (const option of group.options) {
            if (seen.has(option.label)) option.label = `${option.label} (${option.value})`;
            seen.add(option.label);
        }
    }
    return groups.filter((g) => g.options.length > 0);
}

const DEFAULT_TIMER_PRESETS = [15, 30, 60, 120];
const DEFAULT_CONTROLS_ORDER = ['brightness', 'effect', 'clock_brightness', 'volume_slider', 'volume_presets', 'sound', 'favorites', 'scenes', 'timer', 'schedule', 'time', 'toddler_lock'];
const DEFAULT_TIMER_STEP = 5;
const TIMER_END_ACTIONS = ["turn_off_light", "stop_sound", "set_light_color", "set_volume"];
const TIMER_METADATA_SOURCE = "hatch-card";
const STC_DOMAIN = "simple_timer_card";
const STC_URL = "https://github.com/eyalgal/simple-timer-card-integration";
const STC_RETRY_MS = 30000;
const STC_RESYNC_MS = 5000;

// Options that did nothing since v1.3.0 (input_text timers) or were removed in v2.0.0.
const LEGACY_OPTIONS = ["sync_hatch_timer", "timer_action_turn_off_light", "timer_action_light_color"];

function isLegacyOption(key) {
    return LEGACY_OPTIONS.includes(key) || key.startsWith("timer_action_");
}

// Media player features (MediaPlayerEntityFeature).
const MP_FEATURE_PAUSE = 1;
const MP_FEATURE_TURN_OFF = 256;
const MP_FEATURE_STOP = 4096;

function timerEntityProblem(entityId, hass) {
    if (!entityId) return null;
    if (typeof entityId !== "string" || !entityId.startsWith("timer.")) {
        const legacy = typeof entityId === "string" && entityId.startsWith("input_text.")
            ? " input_text timers stopped working in v1.3.0."
            : "";
        return `timer_entity "${entityId}" is not a timer helper (timer.*), so the card ignores it.${legacy}`;
    }
    if (hass?.states && !hass.states[entityId]) {
        return `timer_entity "${entityId}" was not found.`;
    }
    return null;
}

function findTimerIntegration(hass) {
    const states = hass?.states;
    if (!states) return null;
    return Object.keys(states)
        .filter((id) => id.startsWith("sensor.") && states[id]?.attributes?.simple_timer_card_api != null)
        .sort()[0] || null;
}

// Default end actions: turn off the light (when there is one) and stop the sound.
function defaultTimerEndActions(hasLight) {
    return hasLight ? ["turn_off_light", "stop_sound"] : ["stop_sound"];
}

function normalizeTimerEndActions(value, hasLight) {
    if (value === undefined || value === null) return defaultTimerEndActions(hasLight);
    const list = Array.isArray(value) ? value : [value];
    const out = [];
    for (const raw of list) {
        const item = String(raw ?? "").trim().toLowerCase();
        const expanded = item === "turn_off_both" ? ["turn_off_light", "stop_sound"] : [item];
        for (const action of expanded) {
            if (TIMER_END_ACTIONS.includes(action) && !out.includes(action)) out.push(action);
        }
    }
    return out;
}

function rgbToHex(rgb) {
    if (!Array.isArray(rgb) || rgb.length < 3) return null;
    return "#" + rgb.slice(0, 3).map((v) => Math.max(0, Math.min(255, Math.round(Number(v) || 0))).toString(16).padStart(2, "0")).join("");
}

function formatTimerDuration(minutes) {
    if (minutes < 60) {
        return `${minutes}m`;
    } else if (minutes === 60) {
        return "1h";
    } else if (minutes % 60 === 0) {
        return `${minutes / 60}h`;
    } else {
        return `${Math.floor(minutes / 60)}h${minutes % 60}m`;
    }
}

function _parseHADurationToSeconds(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.trim().match(/^(\d+):(\d{2}):(\d{2})$/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const mm = parseInt(m[2], 10);
    const s = parseInt(m[3], 10);
    if ([h, mm, s].some(v => isNaN(v))) return null;
    return h * 3600 + mm * 60 + s;
}

function _formatClockFromSeconds(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (h > 0) return `${h}:${pad(m)}:${pad(ss)}`;
    return `${m}:${pad(ss)}`;
}

// === A Hatch on the ESPHome firmware (redi2001/hatch-rest-esphome) ===
//
// Its schedules and favorites (the touch ring) are kept on the Hatch. The card
// reads them with the response-only actions esphome.<node>_hatch_items and
// changes them with esphome.<node>_hatch_request, the same requests as the
// Hatch's own page (docs/requests.md in that repository).

const HF_FIRMWARE_URL = "https://github.com/redi2001/hatch-rest-esphome";
const HF_PARTS = {
    next_schedule: { domain: "sensor", suffix: "next_schedule", name: "Next Schedule" },
    next_schedule_name: { domain: "sensor", suffix: "next_schedule_name", name: "Next Schedule Name" },
    turns_off: { domain: "sensor", suffix: "turns_off", name: "Turns Off" },
    current_favorite: { domain: "sensor", suffix: "current_favorite", name: "Current Favorite" },
    alarm_snooze: { domain: "sensor", suffix: "alarm_snooze", name: "Alarm Snooze" },
    alarm_snoozed: { domain: "sensor", suffix: "alarm_snoozed_for", name: "Alarm Snoozed For" },
    start_next: { domain: "button", suffix: "start_next_schedule", name: "Start Next Schedule" },
    skip_next: { domain: "button", suffix: "skip_next_schedule", name: "Skip Next Schedule" },
    alarms: { domain: "switch", suffix: "wake_up_alarms", name: "Wake-up Alarms" },
};
const HF_ITEMS_SUFFIX = "_hatch_items";
// Start Next Schedule only starts a schedule due within six hours.
const HF_START_WINDOW_MS = 6 * 3600 * 1000;
const HF_LENGTHS = [0, 15, 30, 45, 60, 90, 120, 180, 240, 360, 480, 600, 720];
const HF_WARM_WHITE = [255, 206, 84];
const HF_EFFECTS = [
    ["none", "No effect"], ["rainbow", "Rainbow"], ["candle", "Candle"], ["ocean", "Ocean"], ["breathing", "Breathing"],
    ["sound", "With the sound"], ["aurora", "Aurora"], ["sunset", "Sunset"], ["twinkle", "Twinkle"],
];

function hfEffectLabel(effect) {
    return HF_EFFECTS.find(([value]) => value === effect)?.[1] || String(effect || "");
}

// "hatch-library:///Sleep_Sounds/Crashing_Ocean_Waves_20210412.wav" reads
// "Crashing Ocean Waves"; "RIOT_BrownNoise_CGV3_20240115.wav" reads "Brown Noise".
function hfSoundName(uri) {
    if (!uri) return "";
    const file = decodeURIComponent(String(uri).split(/[?#]/)[0].split("/").pop() || "");
    const words = file.replace(/\.[a-z0-9]{2,4}$/i, "").split(/[_\s-]+/)
        .filter((w) => w && !/^(riot|rv\d+|cg\w*|v\d+|\d{6,})$/i.test(w));
    const name = words.map((w) => w.replace(/([a-z])([A-Z])/g, "$1 $2")).join(" ").trim();
    return name || file;
}

function hfNodeName(value) {
    return String(value || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

// The firmware's entities on the media player's device, and the ESPHome node
// name of its actions. esphome_device names the node when several Hatches
// can't be told apart by their entity ids.
function findHatchFirmware(hass, mediaPlayerId, nodeOverride) {
    const entities = hass?.entities || {};
    const states = hass?.states || {};
    const deviceId = entities[mediaPlayerId]?.device_id || null;
    const parts = {};
    const objectIds = [];
    if (deviceId) {
        for (const [id, entry] of Object.entries(entities)) {
            if (entry?.device_id !== deviceId) continue;
            const [domain, objectId = ""] = id.split(".");
            objectIds.push(objectId);
            const friendly = String(states[id]?.attributes?.friendly_name || "").toLowerCase();
            for (const [key, part] of Object.entries(HF_PARTS)) {
                if (parts[key] || part.domain !== domain) continue;
                if (objectId === part.suffix || objectId.endsWith(`_${part.suffix}`) || friendly.endsWith(part.name.toLowerCase())) {
                    parts[key] = id;
                    break;
                }
            }
        }
    }
    const nodes = Object.keys(hass?.services?.esphome || {})
        .filter((s) => s.endsWith(HF_ITEMS_SUFFIX))
        .map((s) => s.slice(0, -HF_ITEMS_SUFFIX.length));
    let node = null;
    if (nodeOverride) {
        const wanted = hfNodeName(nodeOverride);
        node = nodes.includes(wanted) ? wanted : null;
    } else if (deviceId) {
        const matches = nodes
            .filter((n) => objectIds.some((o) => o.startsWith(`${n}_`) || o.includes(`_${n}_`)))
            .sort((a, b) => b.length - a.length);
        node = matches[0] || (nodes.length === 1 && Object.keys(parts).length ? nodes[0] : null);
    }
    const url = deviceId ? hass?.devices?.[deviceId]?.configuration_url || null : null;
    return { deviceId, parts, node, nodes, url, found: !!(node || parts.next_schedule || parts.turns_off) };
}

// Days are added up: Sunday 1, Monday 2, ... Saturday 64.
function hfDaysLabel(days, lang) {
    const d = Number(days) & 127;
    if (d === 127) return "Every day";
    if (d === 62) return "Weekdays";
    if (d === 65) return "Weekends";
    if (d === 0) return "No days";
    const fmt = new Intl.DateTimeFormat(lang || undefined, { weekday: "short" });
    // 2023-01-01 was a Sunday.
    return [0, 1, 2, 3, 4, 5, 6].filter((i) => d & (1 << i)).map((i) => fmt.format(new Date(2023, 0, 1 + i))).join(", ");
}

function hfLengthLabel(minutes) {
    const m = Number(minutes) || 0;
    return m === 0 ? "Until turned off" : formatTimerDuration(m);
}

// [r, g, b, w] as a CSS color; white-only reads as warm white.
function hfRgbwColor(rgbw) {
    if (!Array.isArray(rgbw)) return null;
    const [r = 0, g = 0, b = 0, w = 0] = rgbw.map((v) => Number(v) || 0);
    if (r + g + b === 0) return w > 0 ? `rgb(${HF_WARM_WHITE.join(",")})` : null;
    return `rgb(${r},${g},${b})`;
}

function hfHexToRgbw(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
    if (!m) return null;
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 0];
}

function hfRgbwToHex(rgbw) {
    if (!Array.isArray(rgbw)) return "#ffce54";
    const [r = 0, g = 0, b = 0, w = 0] = rgbw;
    return rgbToHex(r + g + b === 0 && w > 0 ? HF_WARM_WHITE : [r, g, b]) || "#ffce54";
}

// "in 3h 20m", "in 25m", "now".
function hfRelative(ms) {
    const minutes = Math.round(ms / 60000);
    if (minutes <= 0) return "now";
    if (minutes < 60) return `in ${minutes}m`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `in ${h}h ${m}m` : `in ${h}h`;
}

// Movement (px) after which a press is treated as a scroll/drag instead of a tap.
const TAP_MOVE_THRESHOLD = 10;
const SLIDER_DRAG_THRESHOLD = 8;
const PENDING_VALUE_TIMEOUT = 5000;

const COLOR_NAMES = {
    'red': [255, 0, 0],
    'green': [92, 210, 157],
    'blue': [0, 0, 255],
    'yellow': [255, 255, 0],
    'orange': [234, 141, 71],
    'purple': [128, 0, 128],
    'pink': [246, 98, 170],
    'white': [255, 255, 255],
    'warm white': [255, 206, 84],
    'cool white': [173, 216, 230],
    'amber': [255, 191, 0],
    'cyan': [0, 255, 255],
    'magenta': [255, 0, 255],
    'lime': [0, 255, 0],
    'maroon': [128, 0, 0],
    'navy': [0, 0, 128],
    'olive': [128, 128, 0],
    'teal': [0, 128, 128],
    'silver': [192, 192, 192],
    'gray': [128, 128, 128],
    'black': [0, 0, 0],
    'dark blue': [73, 143, 225],
    'light blue': [41, 193, 215]
};

function getColorNameFromRgb(rgbArray) {
    if (!rgbArray || !Array.isArray(rgbArray)) return '';
    const rgbString = rgbArray.join(',');
    for (const [name, rgb] of Object.entries(COLOR_NAMES)) {
        if (rgb.join(',') === rgbString) return name;
    }
    return rgbArray.join(', ');
}

function parseColorInput(input) {
    if (!input || !input.trim()) return null;
    const trimmed = input.trim().toLowerCase();
    if (COLOR_NAMES[trimmed]) return COLOR_NAMES[trimmed];
    const rgbMatch = trimmed.match(/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*$/);
    if (rgbMatch) {
        const r = parseInt(rgbMatch[1]);
        const g = parseInt(rgbMatch[2]);
        const b = parseInt(rgbMatch[3]);
        if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255) {
            return [r, g, b];
        }
    }
    return null;
}

class HatchCard extends i$1 {
    static get properties() {
        return {
            hass: {},
            _config: {},
            _timerRemaining: { type: String },
            _timerPercent: { type: Number },
            _timerPaused: { type: Boolean },
            _showControls: { type: Boolean },
            _pending: {},
            _sliderPreview: {},
            _hfLists: { state: true },
            _hfDialog: { state: true },
        };
    }

    constructor() {
        super();
        this._holdFired = false;
        this._timerRemaining = '';
        this._timerPercent = 0;
        this._showControls = false;
        this._timerInterval = null;
        this._holdTimer = null;
        this._tapTimer = null;
        this._tapCount = 0;
        this._press = null;
        this._userProvidedIcon = null;
        this._pending = {};
        this._sliderPreview = null;
        this._sliderDrag = null;
        this._timerPaused = false;
        this._activeTimer = null;
        this._stcSub = null;
        this._stcConn = null;
        this._stcWarned = false;
        this._integrationCache = { states: null, id: null, at: 0 };
        this._timerWarning = null;
        this._hfCache = null;
        this._hfLists = null;
        this._hfLoading = null;
        this._hfWatchKey = null;
        this._hfDialog = null;
        this._hfEndTrack = null;
        this._onStcConnectionReady = () => {
            // Server-side subscriptions are gone after a reconnect.
            if (this._stcSub) {
                this._stcSub.unsub = null;
                this._stcSub.status = "error";
                this._stcSub.retryAt = 0;
            }
            this._syncTimerSubscription();
        };
    }

    setConfig(config) {
        this._userProvidedIcon = config.icon;
        const oldResponsiveBg = config.responsive_background;

        this._config = {
            layout: "horizontal",
            icon: "mdi:speaker",
            show_volume_buttons: true,
            show_volume_slider: false,
            show_sound_control: false,
            show_brightness_control: false,
            show_brightness_when_off: false,
            show_effect_control: false,
            sound_entity: null,
            show_timer: false,
            timer_source: "auto",
            timer_entity: null,
            timer_step: DEFAULT_TIMER_STEP,
            show_schedule: false,
            show_favorites: false,
            esphome_device: null,
            show_time: false,
            time_entity: null,
            time_name: null,
            show_scenes: false,
            show_toddler_lock: false,
            toddler_lock_entity: null,
            show_clock_brightness: false,
            clock_brightness_entity: null,
            show_battery_indicator: false,
            show_battery_percentage: true,
            battery_level_entity: null,
            charging_status_entity: null,
            show_expand_button: false,
            background_mode: "full",
            volume_step: 0.01,
            volume_presets: null,
            haptic: true,
            animation_duration: 250,
            secondary_info: "Volume {volume}%",
            tap_action: { action: "toggle" },
            hold_action: { action: "more-info" },
            double_tap_action: { action: "none" },
            volume_click_control: true,
            timer_presets: DEFAULT_TIMER_PRESETS,
            scenes: [],
            scenes_per_row: 4,
            controls_order: DEFAULT_CONTROLS_ORDER,
            ...config,
        };

        this._config.volume_step = parseFloat(this._config.volume_step) || 0.01;
        const step = parseFloat(this._config.timer_step);
        this._config.timer_step = step > 0 ? step : DEFAULT_TIMER_STEP;
        this._timerWarning = null;
        this._hfCache = null;

        if (oldResponsiveBg === false) {
            this._config.background_mode = "none";
        }
    }

    static getConfigElement() {
        if (!customElements.get("hatch-card-editor")) {
            customElements.define("hatch-card-editor", HatchCardEditor);
        }
        return document.createElement("hatch-card-editor");
    }

    // The card picker's preview: a Hatch (or the first speaker) with the
    // light and sound select on the same device.
    static getStubConfig(hass) {
        const config = { type: "custom:hatch-card", media_player_entity: "" };
        const states = hass?.states || {};
        const entities = hass?.entities || {};
        const players = Object.keys(states).filter((id) => id.startsWith("media_player.")).sort();
        if (!players.length) return config;
        const isHatch = (id) => /hatch/i.test(entities[id]?.platform || "") || /hatch/i.test(id);
        const media = players.find(isHatch)
            || players.find((id) => Array.isArray(states[id].attributes?.sound_mode_list))
            || players[0];
        config.media_player_entity = media;
        const deviceId = entities[media]?.device_id;
        if (!deviceId) return config;
        const onDevice = (domain) => Object.keys(entities)
            .filter((id) => id.startsWith(`${domain}.`) && entities[id].device_id === deviceId && states[id])
            .sort();
        const lights = onDevice("light");
        const light = lights.find((id) => !/clock|display/i.test(id)) || lights[0];
        if (light) config.light_entity = light;
        if (!Array.isArray(states[media].attributes?.sound_mode_list)) {
            const sound = onDevice("select").find((id) => /sound/i.test(id));
            if (sound) config.sound_entity = sound;
        }
        return config;
    }

    connectedCallback() {
        super.connectedCallback();
        this._startTimerUpdate();
        this._syncTimerSubscription();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this._stopTimerUpdate();
        this._clearHoldTimer();
        this._dropTimerSubscription();
        this._unwatchStcConnection();
    }

    updated(changedProps) {
        super.updated?.(changedProps);
        if (changedProps.has('hass') || changedProps.has('_config')) {
            this._syncTimerSubscription();
            this._warnTimerSetup();
            this._hfSync();
        }
        const dialog = this.shadowRoot?.querySelector('dialog.hf-dialog');
        if (dialog && !dialog.open) {
            if (typeof dialog.showModal === 'function') {
                try { dialog.showModal(); } catch (_) { dialog.setAttribute('open', ''); }
            } else {
                dialog.setAttribute('open', '');
            }
        }
    }

    _startTimerUpdate() {
        this._stopTimerUpdate();
        this._updateTimer();
        this._timerInterval = setInterval(() => this._updateTimer(), 1000);
    }

    _stopTimerUpdate() {
        if (this._timerInterval) {
            clearInterval(this._timerInterval);
            this._timerInterval = null;
        }
    }

    // === Timer source ===
    //
    // A valid timer.* helper in timer_entity wins, because users may have
    // automations on timer.finished. Otherwise the Simple Timer Card
    // integration (its sensor with the simple_timer_card_api attribute).

    _timerIntegrationEntity() {
        const states = this.hass?.states;
        if (!states) return null;
        const cache = this._integrationCache;
        if (cache.id && states[cache.id]?.attributes?.simple_timer_card_api != null) return cache.id;
        const now = Date.now();
        if (cache.states === states || (cache.states && now - cache.at < 5000)) return null;
        cache.states = states;
        cache.at = now;
        cache.id = findTimerIntegration(this.hass);
        return cache.id;
    }

    _validTimerHelper() {
        const id = this._config?.timer_entity;
        return id && !timerEntityProblem(id, this.hass) ? id : null;
    }

    _deviceTimerReady() {
        const fw = this._hatchFirmware();
        return !!(fw.node && fw.parts.turns_off);
    }

    _timerMode() {
        const source = this._config?.timer_source || 'auto';
        if (source === 'device') return this._deviceTimerReady() ? 'device' : null;
        if (source === 'integration') return this._timerIntegrationEntity() ? 'integration' : null;
        if (source === 'entity') return this._validTimerHelper() ? 'entity' : null;
        if (this._validTimerHelper()) return 'entity';
        if (this._timerIntegrationEntity()) return 'integration';
        return this._deviceTimerReady() ? 'device' : null;
    }

    _warnTimerSetup() {
        if (!this.hass || !this._config) return;
        let problem = timerEntityProblem(this._config.timer_entity, this.hass);
        if (!problem && this._config.timer_source === 'integration' && !this._timerIntegrationEntity()) {
            problem = `timer_source is "integration", but the Simple Timer Card integration is not installed (${STC_URL}).`;
        }
        if (!problem && this._config.timer_source === 'device' && !this._deviceTimerReady()) {
            problem = `timer_source is "device", but ${this._config.media_player_entity} is not a Hatch on the ESPHome firmware with its Turns Off sensor and actions (${HF_FIRMWARE_URL}).`;
        }
        if (!problem || this._timerWarning === problem) return;
        this._timerWarning = problem;
        console.warn(`Hatch Card: ${problem}`);
    }

    // === Simple Timer Card integration: live timers ===
    //
    // Same contract as Simple Timer Card's _subscribeTimerList: a snapshot
    // ({type: "timers"}) and then one {type: "change"} per update. Resubscribe
    // after a reconnect, retry after errors, and resync when the number of
    // active timers stops matching the sensor state.

    _syncTimerSubscription() {
        const entityId = this.isConnected && this._timerMode() === 'integration' ? this._timerIntegrationEntity() : null;
        let sub = this._stcSub;
        if (!entityId) {
            if (sub) this._dropTimerSubscription();
            return;
        }
        const conn = this.hass?.connection;
        if (!conn || typeof conn.subscribeMessage !== 'function') return;
        if (this._stcConn !== conn) {
            this._unwatchStcConnection();
            this._stcConn = conn;
            try { conn.addEventListener?.('ready', this._onStcConnectionReady); } catch (_) {}
        }
        const st = this.hass.states[entityId];
        if (!st || st.state === 'unavailable' || st.state === 'unknown') {
            if (sub) this._dropTimerSubscription();
            return;
        }
        if (sub && (sub.entityId !== entityId || sub.conn !== conn)) {
            this._dropTimerSubscription();
            sub = null;
        }
        const now = Date.now();
        if (sub?.status === 'pending') return;
        if (sub?.status === 'error' && now < sub.retryAt) return;
        if (sub?.status === 'ready') {
            const expected = Number(st.state);
            let active = 0;
            for (const item of sub.timers.values()) if (item.status === 'active') active++;
            if (!Number.isFinite(expected) || expected === active) {
                sub.mismatchSince = null;
                return;
            }
            if (sub.mismatchSince == null) sub.mismatchSince = now;
            if (now - sub.mismatchSince < STC_RESYNC_MS) return;
        }
        this._subscribeTimers(conn, entityId, sub);
    }

    _subscribeTimers(conn, entityId, previous) {
        if (previous) this._safeUnsubscribe(previous.unsub);
        const sub = { conn, entityId, status: 'pending', timers: previous?.timers || new Map(), unsub: null, retryAt: 0, mismatchSince: null };
        this._stcSub = sub;
        let pending;
        try {
            pending = conn.subscribeMessage(
                (msg) => this._handleTimerMessage(sub, msg),
                { type: `${STC_DOMAIN}/item/subscribe`, entity_id: entityId },
                { resubscribe: false }
            );
        } catch (err) {
            pending = Promise.reject(err);
        }
        Promise.resolve(pending).then((unsub) => {
            if (this._stcSub !== sub) {
                this._safeUnsubscribe(unsub);
                return;
            }
            sub.unsub = unsub;
        }, (err) => {
            if (this._stcSub !== sub) return;
            sub.status = 'error';
            sub.retryAt = Date.now() + STC_RETRY_MS;
            sub.timers = new Map();
            if (!this._stcWarned) {
                this._stcWarned = true;
                console.warn(`Hatch Card: could not subscribe to ${entityId}.`, err);
            }
        });
    }

    _handleTimerMessage(sub, msg) {
        if (this._stcSub !== sub || !msg) return;
        const now = Date.now();
        if (msg.type === 'timers') {
            const next = new Map();
            for (const raw of Array.isArray(msg.timers) ? msg.timers : []) {
                if (raw && raw.timer_id != null) next.set(String(raw.timer_id), { ...raw, timer_id: String(raw.timer_id), _received_at: now });
            }
            sub.timers = next;
            sub.status = 'ready';
            sub.mismatchSince = null;
        } else if (msg.type === 'change' && msg.timer && msg.timer.timer_id != null) {
            const timerId = String(msg.timer.timer_id);
            if (msg.event_type === 'removed') sub.timers.delete(timerId);
            else sub.timers.set(timerId, { ...msg.timer, timer_id: timerId, _received_at: now });
        } else {
            return;
        }
        this._updateTimer();
    }

    _safeUnsubscribe(unsub) {
        if (typeof unsub !== 'function') return;
        try { Promise.resolve(unsub()).catch(() => {}); } catch (_) {}
    }

    _dropTimerSubscription() {
        const sub = this._stcSub;
        this._stcSub = null;
        if (sub) this._safeUnsubscribe(sub.unsub);
    }

    _unwatchStcConnection() {
        if (!this._stcConn) return;
        try { this._stcConn.removeEventListener?.('ready', this._onStcConnectionReady); } catch (_) {}
        this._stcConn = null;
    }

    // === A Hatch on the ESPHome firmware ===

    _hatchFirmware() {
        const hass = this.hass;
        const c = this._config;
        if (!hass || !c) return { parts: {}, node: null, nodes: [], found: false };
        const cache = this._hfCache;
        if (cache && cache.entities === hass.entities && cache.services === hass.services && cache.devices === hass.devices) return cache.value;
        const value = findHatchFirmware(hass, c.media_player_entity, c.esphome_device);
        this._hfCache = { entities: hass.entities, services: hass.services, devices: hass.devices, value };
        return value;
    }

    _hfState(key) {
        const id = this._hatchFirmware().parts[key];
        const st = id ? this.hass.states[id] : null;
        if (!st || st.state === 'unknown' || st.state === 'unavailable' || st.state === '') return null;
        return st;
    }

    _hfTime(key) {
        const t = Date.parse(this._hfState(key)?.state);
        return isNaN(t) ? null : t;
    }

    _hfNumber(key) {
        const n = Number(this._hfState(key)?.state);
        return Number.isFinite(n) ? n : null;
    }

    // Both actions are response-only, so they are called over the websocket.
    async _hfCall(action, data) {
        const node = this._hatchFirmware().node;
        if (!node) throw new Error('No Hatch actions found.');
        const reply = await this.hass.callWS({
            type: 'call_service',
            domain: 'esphome',
            service: `${node}_${action}`,
            service_data: data,
            return_response: true,
        });
        return reply?.response ?? {};
    }

    // One request of the Hatch's page: { status, ok, answer }.
    async _hfSend(request) {
        let reply;
        try {
            reply = await this._hfCall('hatch_request', { body: JSON.stringify(request) });
        } catch (err) {
            console.warn('Hatch Card: hatch_request failed.', err);
            return { status: 0, ok: false, answer: { ok: false, error: err?.message || String(err) } };
        }
        let answer = {};
        try { answer = JSON.parse(reply?.body || '{}') || {}; } catch (_) {}
        const status = Number(reply?.status) || 0;
        return { status, ok: status === 200 && answer.ok !== false, answer };
    }

    // The touch ring and the schedules, read a piece at a time. A revision
    // that changes between pieces means the lists changed: read them again.
    _hfLoad({ force = false } = {}) {
        const node = this._hatchFirmware().node;
        if (!node) return Promise.resolve(null);
        if (this._hfLoading) return this._hfLoading;
        if (!force && this._hfLists?.node === node && !this._hfLists.error) return Promise.resolve(this._hfLists);
        this._hfRevCheckedAt = Date.now();
        this._hfLoading = (async () => {
            try {
                for (let attempt = 0; attempt < 3; attempt++) {
                    let text = '';
                    let offset = 0;
                    let rev = null;
                    let changed = false;
                    for (let i = 0; i < 200 && offset !== -1; i++) {
                        const piece = await this._hfCall('hatch_items', { offset });
                        if (Number(piece.status) !== 200) throw new Error(piece.body || `The Hatch answered ${piece.status}.`);
                        if (rev !== null && piece.rev !== rev) { changed = true; break; }
                        rev = piece.rev;
                        text += piece.data || '';
                        offset = Number(piece.next);
                        if (!Number.isFinite(offset)) offset = -1;
                    }
                    if (changed) continue;
                    const lists = JSON.parse(text);
                    this._hfLists = {
                        node,
                        rev: lists.rev ?? rev,
                        ring: Array.isArray(lists.ring) ? lists.ring : [],
                        scheds: Array.isArray(lists.scheds) ? lists.scheds : [],
                        schedRoom: lists.sched_room !== false,
                        ringRoom: lists.room == null || Number(lists.room) > 0,
                        stepEvents: lists.step_events === true,
                        error: null,
                        at: Date.now(),
                    };
                    return this._hfLists;
                }
                throw new Error('The lists kept changing.');
            } catch (err) {
                console.warn("Hatch Card: could not read the Hatch's favorites and schedules.", err);
                this._hfLists = { node, rev: null, ring: [], scheds: [], schedRoom: false, error: String(err?.message || err), at: Date.now() };
                return this._hfLists;
            } finally {
                this._hfLoading = null;
            }
        })();
        return this._hfLoading;
    }

    // Keep the favorites row current: read the lists once, then check the
    // revision when the Hatch's sensors change and every few minutes.
    _hfSync() {
        const c = this._config;
        if (!c?.show_favorites || !this.hass) return;
        const fw = this._hatchFirmware();
        if (!fw.node) return;
        const st = (key) => (fw.parts[key] ? this.hass.states[fw.parts[key]]?.state : '') ?? '';
        const key = `${fw.node}|${st('next_schedule')}|${st('next_schedule_name')}|${st('current_favorite')}`;
        const lists = this._hfLists;
        const now = Date.now();
        if (!lists || lists.node !== fw.node) {
            this._hfWatchKey = key;
            this._hfLoad({ force: true });
            return;
        }
        if (lists.error) {
            if (now - lists.at > 30000) this._hfLoad({ force: true });
            return;
        }
        if (key !== this._hfWatchKey || now - (this._hfRevCheckedAt || 0) > 300000) {
            this._hfWatchKey = key;
            this._hfCheckRev();
        }
    }

    async _hfCheckRev() {
        if (this._hfLoading) return;
        this._hfRevCheckedAt = Date.now();
        try {
            const reply = await this._hfCall('hatch_items', { offset: -1 });
            if (reply?.rev !== this._hfLists?.rev) this._hfLoad({ force: true });
        } catch (_) {}
    }

    // Turns Off as a timer. Its length is worked out from when the end was
    // set, and grows or shrinks with the changes made to it since.
    _deviceTimer() {
        const end = this._hfTime('turns_off');
        const now = Date.now();
        if (!end || end <= now) {
            if (!end) this._hfEndTrack = null;
            return null;
        }
        let track = this._hfEndTrack;
        if (!track || track.end !== end) {
            let total;
            if (track?.fresh) {
                total = track.fresh;
            } else if (track && track.end > now && track.total > 0) {
                total = track.total + (end - track.end) / 1000;
            } else {
                const changed = Date.parse(this._hfState('turns_off')?.last_changed);
                const from = isNaN(changed) || changed > now ? now : changed;
                total = (end - from) / 1000;
            }
            track = this._hfEndTrack = { end, total: Math.max(1, Math.round(total)) };
        }
        const remaining = Math.ceil((end - now) / 1000);
        return { source: 'device', id: null, remaining, total: Math.max(track.total, remaining), paused: false };
    }

    _hfTimeZone() {
        const locale = this.hass?.locale;
        return locale?.time_zone === 'server' && this.hass?.config?.time_zone ? this.hass.config.time_zone : undefined;
    }

    _hfTimeFormat(extra = {}) {
        const opts = { hour: 'numeric', minute: '2-digit', ...extra };
        const tf = this.hass?.locale?.time_format;
        if (tf === '12') opts.hour12 = true;
        else if (tf === '24') opts.hour12 = false;
        try {
            return new Intl.DateTimeFormat(this.hass?.locale?.language || this.hass?.language || undefined, opts);
        } catch (_) {
            return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
        }
    }

    // "7:00 PM" today, "tomorrow 6:30 AM", "Tue 7:00 PM".
    _hfWhen(ms) {
        const timeZone = this._hfTimeZone();
        const time = this._hfTimeFormat({ timeZone }).format(new Date(ms));
        const day = (d) => new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
        const now = new Date();
        const target = day(new Date(ms));
        if (target === day(now)) return time;
        if (target === day(new Date(now.getTime() + 86400000))) return `tomorrow ${time}`;
        const weekday = new Intl.DateTimeFormat(this.hass?.locale?.language || undefined, { weekday: 'short', timeZone }).format(new Date(ms));
        return `${weekday} ${time}`;
    }

    // A schedule's start, by the Hatch's clock.
    _hfClock(h, m) {
        return this._hfTimeFormat().format(new Date(2023, 0, 1, Number(h) || 0, Number(m) || 0));
    }

    _hfNextSchedule() {
        const at = this._hfTime('next_schedule');
        if (!at) return null;
        const name = this._hfState('next_schedule_name')?.state || '';
        return { at, name };
    }

    // This card's timer: the newest running or paused timer that a Hatch card
    // started for the same media player. Finished, cancelled and other timers
    // are left to Simple Timer Card.
    _findIntegrationTimer() {
        const sub = this._stcSub;
        if (!sub) return null;
        const mediaPlayer = this._config?.media_player_entity;
        let best = null;
        for (const item of sub.timers.values()) {
            if (item.status !== 'active' && item.status !== 'paused') continue;
            const meta = item.metadata && typeof item.metadata === 'object' ? item.metadata : {};
            if (meta.source !== TIMER_METADATA_SOURCE || meta.media_player !== mediaPlayer) continue;
            if (!best || (Date.parse(item.created_at) || 0) >= (Date.parse(best.created_at) || 0)) best = item;
        }
        return best;
    }

    // { source, id, remaining, total, paused } for the running timer, or null.
    _currentTimer() {
        const mode = this._timerMode();
        if (mode === 'device') return this._deviceTimer();
        if (mode === 'integration') {
            const item = this._findIntegrationTimer();
            if (!item) return null;
            const total = Math.max(Number(item.total_duration) || 0, Number(item.created_duration) || 0);
            if (item.status === 'paused') {
                const remaining = Math.max(0, Number(item.paused_remaining ?? item.remaining) || 0);
                return { source: 'integration', id: item.timer_id, remaining, total, paused: true };
            }
            const endMs = item._received_at + Math.max(0, Number(item.remaining) || 0) * 1000;
            const remaining = Math.max(0, Math.ceil((endMs - Date.now()) / 1000));
            return { source: 'integration', id: item.timer_id, remaining, total, paused: false };
        }
        if (mode === 'entity') {
            const timerEntity = this.hass?.states?.[this._config.timer_entity];
            if (!timerEntity?.attributes) return null;
            const total = _parseHADurationToSeconds(timerEntity.attributes.duration) || 0;
            if (timerEntity.state === 'active') {
                const endMs = timerEntity.attributes.finishes_at ? Date.parse(timerEntity.attributes.finishes_at) : NaN;
                const remaining = !isNaN(endMs)
                    ? Math.max(0, Math.ceil((endMs - Date.now()) / 1000))
                    : (_parseHADurationToSeconds(timerEntity.attributes.remaining) || 0);
                return { source: 'entity', id: this._config.timer_entity, remaining, total, paused: false };
            }
            if (timerEntity.state === 'paused') {
                const remaining = _parseHADurationToSeconds(timerEntity.attributes.remaining) || 0;
                return { source: 'entity', id: this._config.timer_entity, remaining, total, paused: true };
            }
        }
        return null;
    }

    _updateTimer() {
        if (this._config && this.hass && this._stcSub?.status !== 'pending') this._syncTimerSubscription();
        let timer = this._config && this.hass ? this._currentTimer() : null;
        // A Hatch on the ESPHome firmware says when what is on turns off (a
        // schedule's length, a favorite's own time, its own timer): show it
        // when the card's timer isn't running.
        if (!timer && this._config && this.hass) {
            const end = this._deviceTimer();
            if (end) timer = { ...end, source: 'device_end', foreign: true };
        }
        if (!timer || timer.remaining <= 0) {
            this._activeTimer = null;
            this._timerRemaining = '';
            this._timerPercent = 0;
            this._timerPaused = false;
            return;
        }
        this._activeTimer = timer;
        this._timerRemaining = _formatClockFromSeconds(timer.remaining);
        this._timerPercent = timer.total > 0 ? Math.min(100, Math.max(0, (timer.remaining / timer.total) * 100)) : 100;
        this._timerPaused = timer.paused;
    }

    render() {
        if (!this.hass || !this._config) return b``;

        if (!this._config.media_player_entity) {
            return b`
                <ha-card>
                    <div class="grid">                
                        <div style="padding: 16px; text-align: center; color: var(--secondary-text-color);">
                            <ha-icon icon="mdi:sleep" style="width: 40px; height: 40px; margin-bottom: 8px;"></ha-icon>
                            <div style="font-weight: bold; margin-bottom: 4px;">Hatch Card</div>
                            <div>Please configure a Media Player entity.</div>
                        </div>
                    </div>
                </ha-card>
            `;
        }

        const mediaState = this.hass.states[this._config.media_player_entity];
        const lightState = this._config.light_entity ? this.hass.states[this._config.light_entity] : null;
        const hasLight = !!lightState;

        if (!mediaState) {
            return this._renderError("Media Player entity not found.");
        }

        const isOn = hasLight ? lightState.state === 'on' : mediaState.state === 'playing';
        const brightness = hasLight ? lightState.attributes.brightness || 0 : 0;
        const brightnessPercent = Math.round((brightness / 255) * 100);

        let lightColor = 'var(--state-icon-color)';
        let lightColorRgb = null;

        if (hasLight) {
            const rgbColor = lightState.attributes.rgb_color;
            const hsColor = lightState.attributes.hs_color;
            const isWhiteLight = isOn && rgbColor && ((rgbColor.join(',') === '0,0,0' && brightness > 0) || (hsColor && hsColor[1] === 0));

            if (isOn) {
                if (isWhiteLight) {
                    const warmWhite = [255, 206, 84];
                    lightColor = `rgb(${warmWhite.join(',')})`;
                    lightColorRgb = warmWhite.join(',');
                } else if (rgbColor) {
                    lightColor = `rgb(${rgbColor.join(',')})`;
                    lightColorRgb = rgbColor.join(',');
                }
            }
        } else if (isOn) {
            lightColor = 'var(--primary-color)';
        }

        const volumeLevel = this._getVolumeLevel();
        const volumePercent = Math.round(volumeLevel * 100);
        const soundSource = soundSourceFor(this._config, this.hass);
        const soundIcon = getSoundIcon(soundSource?.current);
        const nextSchedule = this._hfNextSchedule();
        const turnsOff = this._hfTime('turns_off');
        const placeholders = {
            volume: volumePercent,
            sound: this._soundLabel(mediaState, soundSource),
            favorite: mediaState.attributes.current_favorite_name || '',
            brightness: hasLight ? brightnessPercent : '',
            next_schedule: nextSchedule ? `${nextSchedule.name ? `${nextSchedule.name} ` : ''}${this._hfWhen(nextSchedule.at)}` : '',
            turns_off: turnsOff && turnsOff > Date.now() ? this._hfWhen(turnsOff) : '',
        };

        let name = this._config.name;
        let secondaryInfo = '';
        let activeIcon;

        if (hasLight) {
            name = name || lightState.attributes.friendly_name;
            activeIcon = this._userProvidedIcon || mediaState.attributes.icon || soundIcon || this._config.icon;
            secondaryInfo = this._formatSecondaryInfo(this._config.secondary_info, placeholders);
        } else {
            name = name || mediaState.attributes.media_title || mediaState.attributes.friendly_name;
            activeIcon = this._userProvidedIcon || mediaState.attributes.entity_picture || mediaState.attributes.icon || soundIcon || this._config.icon;
            secondaryInfo = mediaState.attributes.media_artist || this._formatSecondaryInfo(this._config.secondary_info, placeholders);
        }

        const cardStyle = this._getCardBackgroundStyle(lightColorRgb, volumePercent, hasLight);

        const timerText = this._timerRemaining ? `${this._timerRemaining}${this._timerPaused ? ' (paused)' : ''}` : '';
        if (timerText && secondaryInfo) {
            secondaryInfo = `${secondaryInfo} • ${timerText}`;
        } else if (timerText) {
            secondaryInfo = timerText;
        }

        const isVertical = this._config.layout === 'vertical';
        const layoutClass = isVertical ? 'vertical-layout' : 'horizontal-layout';
        const expandedClass = this._showControls ? 'expanded' : '';

        const hasExpandableControls = (this._config.controls_order || []).some(key => {
            switch (key) {
                case 'brightness': return hasLight && this._config.show_brightness_control;
                case 'clock_brightness': return hasLight && this._config.show_clock_brightness;
                case 'volume_slider': return this._config.show_volume_slider;
                case 'volume_presets': return this._config.volume_presets && this._config.volume_presets.length > 0;
                case 'sound': return this._config.show_sound_control && soundSource?.options.length > 0;
                case 'effect': return this._effectVisible(lightState);
                case 'scenes': return this._config.show_scenes;
                case 'favorites': return this._favoritesVisible();
                case 'schedule': return this._scheduleVisible();
                case 'timer': return this._config.show_timer && !!this._timerMode();
                case 'time': return this._config.show_time && !!this._config.time_entity;
                case 'toddler_lock': return this._config.show_toddler_lock;
                default: return false;
            }
        });

        const showExpandButton = this._config.show_expand_button && hasExpandableControls;
        const showExpandedControls = showExpandButton ? this._showControls : hasExpandableControls;
        const hasExpandButtonClass = showExpandButton ? 'has-expand-button' : '';

        return b`
            <ha-card 
                style="${cardStyle}" 
                class="${layoutClass} ${expandedClass} ${hasExpandButtonClass}"
                @click="${this._handleCardClick}"
            >
                <div class="grid">                
                ${isVertical
                    ? this._renderVerticalLayout(isOn, lightColor, secondaryInfo, activeIcon, volumePercent, name, showExpandButton)
                    : this._renderHorizontalLayout(isOn, lightColor, secondaryInfo, activeIcon, volumePercent, name, showExpandButton)
                }
                ${showExpandedControls ? this._renderExpandedControls(isOn, lightColor, brightness, volumeLevel, mediaState, hasLight, soundSource, lightState) : ''}
                </div>      
            </ha-card>
            ${this._hfDialog ? this._renderScheduleDialog() : ''}
        `;
    }

    _renderHorizontalLayout(isOn, lightColor, secondaryInfo, activeIcon, volumePercent, name, showExpandButton) {
        return b`
            <div class="content-wrapper">
                <div class="header">
                    <div class="icon-container"
                        @pointerdown="${this._handlePressStart}"
                        @pointermove="${this._handlePressMove}"
                        @pointerup="${this._handlePressEnd}"
                        @pointercancel="${this._cancelPress}"
                        @click="${(e) => e.stopPropagation()}"
                        @keydown="${this._handleIconKeydown}"
                        role="button"
                        tabindex="0"
                        aria-label="${name}"
                    >
                        ${this._renderIconOrPhoto(isOn, lightColor, activeIcon)}
                    </div>
                    <div class="info">
                        <div class="name">${name}</div>
                        ${secondaryInfo ? b`<div class="secondary-info">${secondaryInfo}</div>` : ''}
                    </div>
                </div>
                <div class="actions">
                    ${this._config.show_battery_indicator ? this._renderBatteryIndicator() : ''}
                    ${this._config.show_volume_buttons ? b`
                        ${this._renderVolumeButton(-Math.abs(this._config.volume_step), 'mdi:volume-minus', lightColor)}
                        <div class="volume-percent">${volumePercent}%</div>
                        ${this._renderVolumeButton(Math.abs(this._config.volume_step), 'mdi:volume-plus', lightColor)}
                    ` : ''}
                    ${showExpandButton ? b`
                        <div class="expand-button"
                            role="button"
                            tabindex="0"
                            aria-expanded="${this._showControls ? 'true' : 'false'}"
                            aria-label="${this._showControls ? 'Collapse controls' : 'Expand controls'}"
                            @click="${this._toggleControls}"
                            @keydown="${this._handleExpandKeydown}"
                        >
                            <ha-icon class="expand-icon ${this._showControls ? 'expanded' : ''}" icon="mdi:chevron-down"></ha-icon>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    _renderVerticalLayout(isOn, lightColor, secondaryInfo, activeIcon, volumePercent, name, showExpandButton) {
        return b`
            <div class="content-wrapper vertical">
                <div class="vertical-top-block">
                    <div class="vertical-icon-container">
                        ${this._config.show_volume_buttons ? this._renderVolumeButton(-Math.abs(this._config.volume_step), 'mdi:volume-minus', lightColor) : ''}
                        <div class="icon-container" 
                            @pointerdown="${this._handlePressStart}"
                            @pointermove="${this._handlePressMove}"
                            @pointerup="${this._handlePressEnd}"
                            @pointercancel="${this._cancelPress}"
                            @keydown="${this._handleIconKeydown}"
                            role="button"
                            tabindex="0"
                            aria-label="${name}"
                        >
                            ${this._renderIconOrPhoto(isOn, lightColor, activeIcon, true)}
                        </div>
                        ${this._config.show_volume_buttons ? this._renderVolumeButton(Math.abs(this._config.volume_step), 'mdi:volume-plus', lightColor) : ''}
                    </div>
                </div>
                <div class="info vertical">
                    <div class="name">${name}</div>
                    ${secondaryInfo ? b`<div class="secondary-info">${secondaryInfo}</div>` : ''}
                </div>
                ${this._config.show_battery_indicator ? this._renderBatteryIndicator(true) : ''}
                ${showExpandButton ? b`
                    <div class="expand-button vertical"
                        role="button"
                        tabindex="0"
                        aria-expanded="${this._showControls ? 'true' : 'false'}"
                        aria-label="${this._showControls ? 'Collapse controls' : 'Expand controls'}"
                        @click="${this._toggleControls}"
                        @keydown="${this._handleExpandKeydown}"
                    >
                        <ha-icon class="expand-icon ${this._showControls ? 'expanded' : ''}" icon="mdi:chevron-down"></ha-icon>
                    </div>
                ` : ''}
            </div>
        `;
    }

    _renderExpandedControls(isOn, lightColor, brightness, volumeLevel, mediaState, hasLight, soundSource, lightState) {
        const showAlways = !this._config.show_expand_button;
        const controlsMap = {
            brightness: {
                is_visible: () => hasLight && this._config.show_brightness_control && (isOn || this._config.show_brightness_when_off),
                render: () => this._renderBrightnessControl(isOn, lightColor, brightness),
            },
            clock_brightness: {
                is_visible: () => hasLight && this._config.show_clock_brightness && this._config.clock_brightness_entity,
                render: () => this._renderClockBrightnessControl(),
            },
            volume_slider: {
                is_visible: () => this._config.show_volume_slider,
                render: () => this._renderVolumeSliderControl(volumeLevel, lightColor),
            },
            volume_presets: {
                is_visible: () => this._config.volume_presets && this._config.volume_presets.length > 0,
                render: () => this._renderVolumePresetsControl(volumeLevel, lightColor),
            },
            sound: {
                is_visible: () => this._config.show_sound_control && soundSource?.options.length > 0,
                render: () => this._renderSoundControl(soundSource),
            },
            effect: {
                is_visible: () => this._effectVisible(lightState),
                render: () => this._renderEffectControl(lightState),
            },
            scenes: {
                is_visible: () => this._config.show_scenes && this._config.scenes && this._config.scenes.length > 0,
                render: () => this._renderScenesControl(lightColor, hasLight),
            },
            favorites: {
                is_visible: () => this._favoritesVisible(),
                render: () => this._renderFavoritesControl(lightColor),
            },
            schedule: {
                is_visible: () => this._scheduleVisible(),
                render: () => this._renderScheduleControl(lightColor),
            },
            timer: {
                is_visible: () => this._config.show_timer && !!this._timerMode(),
                render: () => this._renderTimerControl(lightColor),
            },
            time: {
                is_visible: () => this._config.show_time && !!this._config.time_entity,
                render: () => this._renderTimeControl(),
            },
            toddler_lock: {
                is_visible: () => this._config.show_toddler_lock && this._config.toddler_lock_entity,
                render: () => this._renderToddlerLockControl(),
            },
        };

        const orderedControls = (this._config.controls_order || [])
            .map(key => controlsMap[key])
            .filter(control => control && control.is_visible())
            .map(control => control.render());

        if (orderedControls.length === 0) return b``;

        return b`
            <div class="expanded-controls ${showAlways ? 'always-visible' : ''}">
                ${orderedControls}
            </div>
        `;
    }

    _getCardBackgroundStyle(rgb, volumePercent, hasLight) {
        const defaultBg = 'var(--ha-card-background, var(--card-background-color, #FFF))';
        if (!hasLight || !rgb || this._config.background_mode === 'none') {
            return `background: ${defaultBg};`;
        }

        const color = `rgba(${rgb}, 0.1)`;

        switch (this._config.background_mode) {
            case 'full': return `background: ${color};`;
            case 'volume': return `background: linear-gradient(to right, ${color} ${volumePercent}%, ${defaultBg} ${volumePercent}%);`;
            default: return `background: ${defaultBg};`;
        }
    }

    _renderIconOrPhoto(isOn, lightColorStyle, activeIcon, isVertical = false) {
        if (this._config.user_photo || (activeIcon && activeIcon.startsWith('/'))) {
            const photoUrl = this._config.user_photo || activeIcon;
            return b`<img class="user-photo ${isVertical ? 'vertical' : ''}" src="${photoUrl}" alt="${this._config.name || 'User'}" />`;
        }

        const shapeStyle = isOn ? `--control-color: ${lightColorStyle}` : '';
        const iconStyle = `color: ${isOn ? lightColorStyle : 'var(--primary-text-color, var(--paper-item-icon-color))'}`;

        const size = isVertical ? 48 : 36;
        const strokeWidth = 3;
        const svgSize = size + strokeWidth * 2;
        const center = svgSize / 2;
        const radius = (size / 2) + (strokeWidth / 2);
        const circumference = radius * 2 * Math.PI;
        const strokeDashoffset = circumference - (this._timerPercent / 100) * circumference;

        const timerRing = this._timerPercent > 0 ? b`
            <svg 
                style="
                    position: absolute; 
                    top: -${strokeWidth}px; 
                    left: -${strokeWidth}px; 
                    width: ${svgSize}px; 
                    height: ${svgSize}px; 
                    transform: rotate(-90deg); 
                    pointer-events: none;
                "
            >
                <circle
                    stroke="color-mix(in srgb, var(--disabled-color, #bdbdbd) 40%, transparent)"
                    fill="transparent"
                    stroke-width="${strokeWidth}"
                    r="${radius}"
                    cx="${center}"
                    cy="${center}"
                />
                <circle
                    stroke="${lightColorStyle}"
                    fill="transparent"
                    stroke-width="${strokeWidth}"
                    stroke-dasharray="${circumference} ${circumference}"
                    style="stroke-dashoffset: ${strokeDashoffset}; transition: stroke-dashoffset 0.25s;"
                    r="${radius}"
                    cx="${center}"
                    cy="${center}"
                />
            </svg>
        ` : '';

        return b`
            <div class="shape ${isVertical ? 'vertical' : ''}" style="${shapeStyle}">
                ${timerRing}
                <ha-icon .icon="${activeIcon}" style="${iconStyle}"></ha-icon>
            </div>
        `;
    }

    _renderVolumeButton(change, icon, lightColorStyle) {
        const mediaState = this.hass.states[this._config.media_player_entity];
        const lightState = this._config.light_entity ? this.hass.states[this._config.light_entity] : null;
        const isOn = lightState ? lightState.state === 'on' : mediaState.state === 'playing';

        const color = lightColorStyle || 'var(--primary-color)';

        return b`
            <button
                class="action-button icon-button ${isOn ? 'tinted' : ''}"
                style="${isOn ? `--control-color: ${color}` : ''}"
                @click="${(e) => { e.stopPropagation(); this._handleVolumeChange(change); }}"
                aria-label="${change > 0 ? 'Increase' : 'Decrease'} volume"
            >
                <ha-icon .icon="${icon}"></ha-icon>
            </button>
        `;
    }

    // The favorite's name when one is playing, else the sound's name.
    _soundLabel(mediaState, source) {
        const favorite = mediaState.attributes.current_favorite_name;
        if (favorite) return favorite;
        if (!source) return '';
        return soundDisplayName(source, source.current);
    }

    // An empty placeholder takes one separator next to it along ("Brown Noise
    // · {favorite} · 25%" becomes "Brown Noise · 25%"), so no stray dots remain.
    _formatSecondaryInfo(template, values) {
        if (typeof template !== 'string' || template.trim() === '') return '';
        const EMPTY = '\u0000';
        const SEP = '\\s*[•·|,–—-]\\s*';
        let text = template.replace(/\{(volume|sound|favorite|brightness|next_schedule|turns_off)\}/g, (_, key) => {
            const value = values[key];
            return value === undefined || value === null || String(value) === '' ? EMPTY : String(value);
        });
        if (text.includes(EMPTY)) {
            text = text
                .replace(new RegExp(`(?:${SEP})?${EMPTY}(?:%)?`, 'g'), EMPTY)
                .replace(new RegExp(`${EMPTY}+`, 'g'), EMPTY)
                .replace(new RegExp(`^\\s*${EMPTY}(?:${SEP})?`), '')
                .replace(new RegExp(`(?:${SEP})?${EMPTY}`, 'g'), '');
        }
        return text.replace(/\s{2,}/g, ' ').trim();
    }

    _renderSoundSelect(source) {
        const selectedOption = source.current ?? 'NONE';
        const values = [...source.options];
        if (!values.includes(selectedOption)) values.unshift(selectedOption);

        const groups = soundOptionGroups(source, values);
        const stop = (e) => e.stopPropagation();
        const renderOption = (it) => b`<option value="${it.value}" ?selected="${it.value === selectedOption}">${it.label}</option>`;

        return b`
            <div class="select-wrapper">
                <select
                    class="sound-select"
                    aria-label="Sound"
                    .value="${l(selectedOption)}"
                    @change="${(e) => this._selectSound(source, e.target.value)}"
                    @mousedown="${stop}"
                    @click="${stop}"
                    @touchstart="${stop}"
                >
                    ${groups.map((group) => group.label
                        ? b`<optgroup label="${group.label}">${group.options.map(renderOption)}</optgroup>`
                        : group.options.map(renderOption))}
                </select>
                <ha-icon class="select-arrow" icon="mdi:menu-down"></ha-icon>
            </div>
        `;
    }

    _effectVisible(lightState) {
        const effects = lightState?.attributes?.effect_list;
        return !!this._config.show_effect_control && Array.isArray(effects) && effects.length > 0;
    }

    _renderEffectControl(lightState) {
        const effects = lightState.attributes.effect_list;
        const current = lightState.attributes.effect ?? '';
        const values = current && !effects.includes(current) ? [current, ...effects] : effects;
        const stop = (e) => e.stopPropagation();
        return b`
            <div class="control-row">
                <ha-icon icon="mdi:creation"></ha-icon>
                <div class="select-wrapper">
                    <select
                        class="sound-select"
                        aria-label="Light effect"
                        .value="${l(current)}"
                        @change="${(e) => this._setEffect(e.target.value)}"
                        @mousedown="${stop}"
                        @click="${stop}"
                        @touchstart="${stop}"
                    >
                        ${current ? '' : b`<option value="" selected disabled>Effect</option>`}
                        ${values.map((effect) => b`<option value="${effect}" ?selected="${effect === current}">${effect}</option>`)}
                    </select>
                    <ha-icon class="select-arrow" icon="mdi:menu-down"></ha-icon>
                </div>
            </div>
        `;
    }

    _renderBrightnessControl(isOn, lightColor, brightness) {
        const entityId = this._config.light_entity;
        const pending = this._getPending('brightness', entityId);
        return this._renderSlider({
            key: 'brightness',
            icon: 'mdi:brightness-6',
            label: 'Brightness',
            value: pending !== undefined ? pending : brightness,
            min: 1,
            max: 255,
            color: lightColor,
            onCommit: (value) => this._setBrightness('brightness', entityId, Math.round(value)),
        });
    }

    _renderVolumeSliderControl(volumeLevel, lightColor) {
        return this._renderSlider({
            key: 'volume',
            icon: 'mdi:volume-high',
            label: 'Volume',
            value: volumeLevel,
            min: 0,
            max: 1,
            step: 0.01,
            color: lightColor,
            onCommit: (value) => this._setVolume(value),
        });
    }

    _renderClockBrightnessControl() {
        const entityId = this._config.clock_brightness_entity;
        const clockEntity = this.hass.states[entityId];
        if (!clockEntity) {
            return this._renderWarning(`Entity not found: ${entityId}`);
        }
        const pending = this._getPending('clock_brightness', entityId);
        const warmWhite = COLOR_NAMES['warm white'].join(',');

        return this._renderSlider({
            key: 'clock_brightness',
            icon: 'mdi:clock-digital',
            label: 'Clock brightness',
            value: pending !== undefined ? pending : (clockEntity.attributes.brightness || 0),
            min: 1,
            max: 255,
            color: `rgb(${warmWhite})`,
            onCommit: (value) => this._setBrightness('clock_brightness', entityId, Math.round(value)),
        });
    }

    // Custom pointer handling instead of the native range input's: the native
    // input jumps to the touched value on touchstart, so a vertical scroll that
    // begins on a slider changed brightness/volume. Here `touch-action: pan-y`
    // leaves vertical panning to the browser (which then sends pointercancel),
    // a drag only starts after clear horizontal movement, and the service is
    // called once on release. The hidden native input remains for keyboard use.
    _renderSlider({ key, icon, label, value, min, max, step = 1, color, onCommit }) {
        const preview = this._sliderPreview;
        const shown = preview && preview.key === key ? preview.value : value;
        const percent = Math.max(0, Math.min(100, (shown / max) * 100));
        const slider = { key, min, max, step, onCommit };

        return b`
            <div class="control-row">
                <ha-icon icon="${icon}"></ha-icon>
                <div class="slider-container ${preview && preview.key === key ? 'dragging' : ''}"
                    style="--control-color: ${color}"
                    @pointerdown="${(e) => this._sliderPointerDown(e, slider)}"
                    @pointermove="${this._sliderPointerMove}"
                    @pointerup="${this._sliderPointerUp}"
                    @pointercancel="${this._sliderPointerCancel}"
                >
                    <div class="slider-track">
                        <div 
                            class="slider-fill" 
                            style="width: ${percent}%;"
                        ></div>
                    </div>
                    <input 
                        type="range" 
                        class="slider-input"
                        min="${min}" 
                        max="${max}" 
                        step="${step}"
                        aria-label="${label}"
                        .value="${String(shown)}"
                        @change="${(e) => onCommit(parseFloat(e.target.value))}"
                    />
                </div>
                <span class="control-value">${Math.round(percent)}%</span>
            </div>
        `;
    }

    _sliderValueFromEvent(slider, el, e) {
        const rect = el.getBoundingClientRect();
        const ratio = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0;
        const raw = Math.max(0, Math.min(1, ratio)) * slider.max;
        const stepped = Math.round(raw / slider.step) * slider.step;
        return parseFloat(Math.max(slider.min, Math.min(slider.max, stepped)).toFixed(4));
    }

    _sliderPointerDown(e, slider) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        this._sliderDrag = {
            ...slider,
            el: e.currentTarget,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            active: false,
        };
        if (e.pointerType === 'mouse') this._startSliderDrag(e);
    }

    _startSliderDrag(e) {
        const drag = this._sliderDrag;
        drag.active = true;
        try { drag.el.setPointerCapture(drag.pointerId); } catch (_) {}
        this._sliderPreview = { key: drag.key, value: this._sliderValueFromEvent(drag, drag.el, e) };
    }

    _sliderPointerMove(e) {
        const drag = this._sliderDrag;
        if (!drag || drag.pointerId !== e.pointerId) return;
        if (!drag.active) {
            const dx = Math.abs(e.clientX - drag.startX);
            const dy = Math.abs(e.clientY - drag.startY);
            if (dy > SLIDER_DRAG_THRESHOLD && dy >= dx) {
                this._sliderDrag = null;
                return;
            }
            if (dx > SLIDER_DRAG_THRESHOLD) this._startSliderDrag(e);
            return;
        }
        e.preventDefault();
        this._sliderPreview = { key: drag.key, value: this._sliderValueFromEvent(drag, drag.el, e) };
    }

    _sliderPointerUp(e) {
        const drag = this._sliderDrag;
        if (!drag || drag.pointerId !== e.pointerId) return;
        this._sliderDrag = null;
        this._sliderPreview = null;
        drag.onCommit(this._sliderValueFromEvent(drag, drag.el, e));
    }

    _sliderPointerCancel(e) {
        const drag = this._sliderDrag;
        if (!drag || drag.pointerId !== e.pointerId) return;
        this._sliderDrag = null;
        this._sliderPreview = null;
    }

    _renderVolumePresetsControl(volumeLevel, lightColor) {
        return b`
            <div class="control-row presets">
                <ha-icon icon="mdi:volume-high"></ha-icon>
                <div class="action-buttons">
                    ${this._config.volume_presets.map(preset => b`
                        <button 
                            class="action-button ${Math.abs(volumeLevel - preset) < 0.01 ? 'active' : ''}"
                            @click="${() => this._setVolume(preset)}"
                            style="--control-color: ${lightColor}"
                        >
                            ${Math.round(preset * 100)}%
                        </button>
                    `)}
                </div>
            </div>
        `;
    }

    _renderSoundControl(source) {
        return b`
            <div class="control-row">
                <ha-icon icon="mdi:music-note"></ha-icon>
                ${this._renderSoundSelect(source)}
            </div>
        `;
    }

    _renderTimerControl(lightColor) {
        const mode = this._timerMode();
        if (!mode) return b``;
        // Turns Off of a schedule or favorite is shown on the ring, but it
        // isn't the card's timer to change.
        const timer = this._activeTimer && !this._activeTimer.foreign ? this._activeTimer : null;

        if ((mode === 'integration' || mode === 'device') && timer) {
            const step = this._config.timer_step;
            const stepLabel = formatTimerDuration(step);
            const canSubtract = timer.remaining > step * 60;
            return b`
                <div class="control-row">
                    <ha-icon icon="mdi:timer-outline"></ha-icon>
                    <div class="timer-buttons">
                        <button
                            class="action-button"
                            ?disabled="${!canSubtract}"
                            aria-label="Remove ${stepLabel}"
                            @click="${() => this._adjustTimer(-step)}"
                            style="--control-color: ${lightColor}"
                        >−${stepLabel}</button>
                        <button
                            class="action-button"
                            aria-label="Add ${stepLabel}"
                            @click="${() => this._adjustTimer(step)}"
                            style="--control-color: ${lightColor}"
                        >+${stepLabel}</button>
                        ${mode === 'integration' ? b`
                            <button
                                class="action-button"
                                aria-label="${timer.paused ? 'Resume timer' : 'Pause timer'}"
                                @click="${() => this._toggleTimerPause()}"
                                style="--control-color: ${lightColor}"
                            ><ha-icon icon="${timer.paused ? 'mdi:play' : 'mdi:pause'}"></ha-icon></button>
                        ` : ''}
                        <button
                            class="action-button danger"
                            @click="${() => this._cancelTimer()}"
                        >Cancel</button>
                    </div>
                </div>
            `;
        }

        return b`
            <div class="control-row">
                <ha-icon icon="mdi:timer-outline"></ha-icon>
                <div class="timer-buttons">
                    ${this._getTimerPresets().map(preset => b`
                        <button
                            class="action-button"
                            @click="${() => this._setTimer(preset.value)}"
                            style="--control-color: ${lightColor}"
                        >
                            ${preset.label}
                        </button>
                    `)}
                    ${timer ? b`
                        <button
                            class="action-button danger"
                            @click="${() => this._cancelTimer()}"
                        >
                            Cancel
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }

    _renderTimeControl() {
        const timeEntityId = this._config.time_entity;
        if (!timeEntityId) return b``;

        const timeEntity = this.hass.states[timeEntityId];
        if (!timeEntity) {
            return this._renderWarning(`Entity not found: ${timeEntityId}`);
        }

        const attrs = timeEntity.attributes || {};
        if (attrs.has_time === false) {
            return this._renderWarning(`${timeEntityId} has no time component.`);
        }

        const hh = String(attrs.hour ?? 0).padStart(2, '0');
        const mm = String(attrs.minute ?? 0).padStart(2, '0');
        const value = `${hh}:${mm}`;
        const icon = attrs.icon || 'mdi:alarm';
        const label = this._config.time_name || attrs.friendly_name || 'Time';

        return b`
            <div class="control-row time-control">
                <ha-icon icon="${icon}"></ha-icon>
                <span class="time-label">${label}</span>
                <input
                    type="time"
                    class="time-input"
                    lang="${this._timeInputLang()}"
                    .value="${value}"
                    @change="${this._handleTimeChange}"
                    @click="${this._openTimePicker}"
                />
            </div>
        `;
    }

    // The native time input only opens its picker from the (now hidden)
    // indicator on desktop browsers; clicking the text just focuses it. Trigger
    // the picker explicitly so the whole pill is tappable everywhere.
    _openTimePicker(e) {
        e.stopPropagation();
        const input = e.currentTarget;
        if (input && typeof input.showPicker === 'function') {
            try { input.showPicker(); } catch (_) {}
        }
    }

    // Derive the 12h/24h display for the native time input from Home
    // Assistant's configured time format. The hour cycle of <input type="time">
    // follows the element's lang, so map HA's setting to a representative
    // locale (en-US = 12h, en-GB = 24h) and fall back to the system locale.
    _timeInputLang() {
        const fallback = (typeof navigator !== 'undefined' && navigator.language) || 'en';
        const locale = this.hass && this.hass.locale;
        if (!locale) return fallback;
        let useAmPm;
        switch (locale.time_format) {
            case '12': useAmPm = true; break;
            case '24': useAmPm = false; break;
            case 'language':
                try {
                    useAmPm = new Intl.DateTimeFormat(locale.language, { hour: 'numeric' }).resolvedOptions().hour12;
                } catch (_) { useAmPm = undefined; }
                break;
            case 'system':
            default:
                useAmPm = undefined;
        }
        if (useAmPm === true) return 'en-US';
        if (useAmPm === false) return 'en-GB';
        return fallback;
    }

    _renderScenesControl(lightColor, hasLight) {
        return b`
            <div class="control-row scenes">
                <ha-icon icon="mdi:palette"></ha-icon>
                <div class="scene-buttons ${this._config.layout === 'vertical' ? 'vertical' : ''}"
                    style="--scenes-per-row: ${this._config.scenes_per_row || 4}">
                    ${this._config.scenes.map(scene => {
                        const sceneColor = hasLight && scene.color
                            ? (Array.isArray(scene.color) ? `rgb(${scene.color.join(',')})` : scene.color)
                            : lightColor;

                        const hasName = typeof scene.name === 'string' ? scene.name.trim().length > 0 : !!scene.name;
                        const hasIcon = typeof scene.icon === 'string' ? scene.icon.trim().length > 0 : !!scene.icon;
                        const icon = hasIcon ? scene.icon : (!hasName ? 'mdi:palette' : null);

                        return b`
                            <button
                                class="action-button"
                                @click="${() => this._activateScene(scene, hasLight)}"
                                aria-label="${hasName ? scene.name : 'Scene'}"
                                style="--control-color: ${sceneColor}"
                            >
                                ${icon ? b`<ha-icon icon="${icon}"></ha-icon>` : ''}
                                ${hasName ? b`<span>${scene.name}</span>` : ''}
                            </button>
                        `;
                    })}
                </div>
            </div>
        `;
    }

    // === A Hatch on the ESPHome firmware: favorites, next schedule, schedules ===

    _favoritesVisible() {
        return !!this._config?.show_favorites && !!this._hatchFirmware().node;
    }

    _scheduleVisible() {
        const fw = this._hatchFirmware();
        return !!this._config?.show_schedule && !!(fw.parts.next_schedule || fw.node);
    }

    // The touch ring's favorites, in one row that scrolls sideways.
    _renderFavoritesControl(lightColor) {
        const fw = this._hatchFirmware();
        const lists = this._hfLists;
        const ready = lists && lists.node === fw.node;
        const current = this._hfNumber('current_favorite');
        let body;
        if (!ready) {
            body = b`<span class="hf-muted">Reading the favorites…</span>`;
        } else if (lists.error) {
            body = b`<span class="hf-muted">Couldn't read the favorites.</span>`;
        } else {
            const items = lists.ring.map((f, i) => ({ ...f, i })).filter((f) => f.used !== false && f.name != null);
            body = items.length
                ? items.map((f) => b`
                    <button
                        class="action-button hf-chip ${current === f.i ? 'active' : ''}"
                        style="--control-color: ${(f.on && hfRgbwColor(f.rgbw)) || lightColor}"
                        aria-pressed="${current === f.i ? 'true' : 'false'}"
                        title="Hold to edit"
                        @pointerdown="${(e) => this._hfChipDown(e, f)}"
                        @pointermove="${(e) => this._hfChipMove(e)}"
                        @pointerup="${() => this._hfChipUp()}"
                        @pointercancel="${() => this._hfChipUp()}"
                        @pointerleave="${() => this._hfChipUp()}"
                        @contextmenu="${(e) => { e.preventDefault(); this._hfChipUp(); this._hfHeld = false; this._openScheduleDialog('favorites', f.i); }}"
                        @click="${() => this._hfChipClick(f)}"
                    >${f.name}</button>
                `)
                : b`<span class="hf-muted">No favorites on the Hatch</span>`;
        }
        return b`
            <div class="control-row hf-favorites">
                <ha-icon icon="mdi:star-outline"></ha-icon>
                <div class="hf-chips">${body}</div>
            </div>
        `;
    }

    // The next schedule, with Skip, Start now and Edit; Snooze and Stop while
    // a wake-up alarm is on.
    _renderScheduleControl(lightColor) {
        const fw = this._hatchFirmware();
        const canAsk = !!fw.node;
        const snooze = this._hfNumber('alarm_snooze') || 0;
        const snoozed = this._hfNumber('alarm_snoozed') || 0;
        const next = this._hfNextSchedule();
        const iconButton = (icon, label, onClick, disabled = false, cls = '') => b`
            <button class="action-button icon-button ${cls}" title="${label}" aria-label="${label}" ?disabled="${disabled}"
                style="--control-color: ${lightColor}" @click="${onClick}">
                <ha-icon icon="${icon}"></ha-icon>
            </button>
        `;
        let icon = 'mdi:calendar-clock';
        let title;
        let sub = '';
        let buttons;
        if (canAsk && snooze > 0) {
            icon = 'mdi:alarm';
            title = 'Wake-up alarm';
            sub = 'On now';
            buttons = b`
                <button class="action-button" style="--control-color: ${lightColor}" @click="${() => this._hfSendNow({ op: 'snooze' })}">Snooze ${snooze}m</button>
                ${iconButton('mdi:stop', 'Stop', () => this._hfSendNow({ op: 'off' }))}
            `;
        } else if (canAsk && snoozed > 0) {
            icon = 'mdi:alarm-snooze';
            title = 'Alarm snoozed';
            sub = `Back in ${snoozed}m`;
            buttons = iconButton('mdi:stop', 'Stop', () => this._hfSendNow({ op: 'off' }));
        } else {
            const now = Date.now();
            title = next ? (next.name || 'Next schedule') : 'No schedule coming';
            if (next) sub = `${this._hfWhen(next.at)} · ${hfRelative(next.at - now)}`;
            buttons = b`
                ${next && fw.parts.skip_next ? iconButton('mdi:skip-next', 'Skip next time', () => this._hfPress('skip_next'), false, 'hf-optional') : ''}
                ${next && fw.parts.start_next ? iconButton('mdi:play', 'Start now', () => this._hfPress('start_next'), next.at - now > HF_START_WINDOW_MS, 'hf-optional') : ''}
                ${canAsk ? iconButton('mdi:pencil', 'Edit schedules', () => this._openScheduleDialog()) : ''}
            `;
        }
        return b`
            <div class="control-row hf-schedule">
                <ha-icon icon="${icon}"></ha-icon>
                <div class="hf-schedule-text">
                    <div class="hf-schedule-title">${title}</div>
                    ${sub ? b`<div class="hf-schedule-sub">${sub}</div>` : ''}
                </div>
                <div class="hf-schedule-buttons">${buttons}</div>
            </div>
        `;
    }

    _hfPlay(index) {
        this._vibrate();
        this._hfSend({ op: 'play', i: index });
    }

    _hfSendNow(request) {
        this._vibrate();
        this._hfSend(request);
    }

    _hfPress(key) {
        const entityId = this._hatchFirmware().parts[key];
        if (!entityId) return;
        this._vibrate();
        this.hass.callService('button', 'press', { entity_id: entityId });
    }

    // --- The schedules dialog ---

    _openScheduleDialog(tab = 'schedules', favoriteIndex = null) {
        this._vibrate();
        this._hfDialog = { tab, view: 'list', draft: null, busy: false, message: '', error: false, confirmDelete: false };
        this._hfLoad({ force: true }).then((lists) => {
            if (favoriteIndex == null || !this._hfDialog || lists?.error) return;
            const favorite = this._hfRing().find((f) => f.i === favoriteIndex);
            if (favorite) this._hfEditFavorite(favorite);
        });
    }

    _closeScheduleDialog() {
        const dialog = this.shadowRoot?.querySelector('dialog.hf-dialog');
        if (dialog?.open && typeof dialog.close === 'function') dialog.close();
        this._hfDialog = null;
    }

    _hfDialogSet(patch) {
        if (this._hfDialog) this._hfDialog = { ...this._hfDialog, ...patch };
    }

    _hfDraftSet(patch, stepPatch) {
        const d = this._hfDialog?.draft;
        if (!d) return;
        const draft = { ...d, ...patch };
        if (stepPatch) draft.step = { ...d.step, ...stepPatch };
        this._hfDialogSet({ draft, confirmDelete: false });
    }

    _hfStepOf(item) {
        return {
            on: !!item.on,
            rgbw: Array.isArray(item.rgbw) ? [...item.rgbw] : [0, 0, 0, 0],
            b: item.b ?? 10,
            effect: item.effect || 'none',
            uri: item.uri || '',
            vol: item.vol ?? 0,
            clock: item.clock ?? 0,
            loop: item.loop !== false,
        };
    }

    // An editable copy of a schedule, or a new one that plays the first favorite.
    _hfDraftFrom(s) {
        const ring = (this._hfLists?.ring || []).map((f, i) => ({ ...f, i })).filter((f) => f.used !== false && f.name != null);
        const favorite = !s && ring.length ? ring[0] : null;
        const source = s || favorite;
        const ownStep = s ? this._hfStepOf(s) : { on: true, rgbw: [255, 60, 0, 0], b: 10, effect: 'none', uri: '', vol: 0, clock: 0, loop: true };
        return {
            rev: this._hfLists?.rev,
            i: s ? s.i : null,
            read: s ? { h: s.h, m: s.m, days: s.days } : null,
            name: s?.name ?? favorite?.name ?? 'Bedtime',
            h: s?.h ?? 19,
            m: s?.m ?? 0,
            days: s?.days ?? 127,
            minutes: s?.minutes ?? 0,
            enabled: s ? s.enabled !== false : true,
            fade_in: s?.fade_in ?? 0,
            fade_out: s?.fade_out ?? 0,
            sound_in: s?.sound_in ?? 0,
            once: !!s?.once,
            sunrise: !!s?.sunrise,
            skip: Number(s?.skip) || 0,
            skipNext: (Number(s?.skip) || 0) > 0,
            step: source ? this._hfStepOf(source) : ownStep,
            plan: source?.plan ?? null,
            ownStep,
            ownPlan: s?.plan ?? null,
            plays: favorite ? String(favorite.i) : '',
        };
    }

    _hfEdit(schedule) {
        this._hfDialogSet({ view: 'edit', draft: this._hfDraftFrom(schedule), message: '', error: false, confirmDelete: false });
    }

    // What a favorite plays (its step and plan) goes into the schedule.
    _hfPlays(value) {
        const d = this._hfDialog?.draft;
        if (!d) return;
        const f = value === '' ? null : this._hfLists?.ring?.[Number(value)];
        if (!f) {
            this._hfDraftSet({ plays: '', step: { ...d.ownStep }, plan: d.ownPlan });
            return;
        }
        this._hfDraftSet({ plays: value, step: this._hfStepOf(f), plan: f.plan ?? null });
    }

    _hfToggleDay(bit) {
        const d = this._hfDialog?.draft;
        if (d) this._hfDraftSet({ days: (Number(d.days) & 127) ^ bit });
    }

    _hfDraftProblem(d) {
        if (!String(d.name || '').trim()) return 'Give it a name.';
        if (!(Number(d.days) & 127)) return 'Pick at least one day.';
        if (d.step.on && !(d.step.rgbw || []).some((v) => Number(v) > 0)) return 'Pick a light color.';
        if (!d.step.on && !d.step.uri) return 'Turn the light on, or pick a favorite with a sound.';
        return null;
    }

    async _hfAfterReply(result, done) {
        if (result.ok) {
            await this._hfLoad({ force: true });
            this._hfDialogSet({ view: 'list', draft: null, busy: false, message: done, error: false, confirmDelete: false });
            return true;
        }
        if (result.status === 409 && result.answer?.rev == null && result.answer?.error) {
            this._hfDialogSet({ busy: false, message: result.answer.error, error: true });
            return false;
        }
        if (result.status === 409) {
            // Places and contents may have changed: start again from the new lists.
            await this._hfLoad({ force: true });
            this._hfDialogSet({ view: 'list', draft: null, busy: false, message: 'This changed on the Hatch. Check it and try again.', error: true, confirmDelete: false });
            return false;
        }
        this._hfDialogSet({ busy: false, message: result.answer?.error || "The Hatch didn't take that.", error: true });
        return false;
    }

    async _hfSave() {
        const dialog = this._hfDialog;
        const d = dialog?.draft;
        if (!d || dialog.busy) return;
        const problem = this._hfDraftProblem(d);
        if (problem) {
            this._hfDialogSet({ message: problem, error: true });
            return;
        }
        const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));
        const step = this._hfStepRequest(d.step);
        const request = {
            op: 'sched_save',
            rev: d.rev,
            ...(d.i != null ? { i: d.i } : {}),
            name: String(d.name).trim().slice(0, 32),
            h: clamp(d.h, 0, 23),
            m: clamp(d.m, 0, 59),
            days: Number(d.days) & 127,
            minutes: clamp(d.minutes, 0, 1440),
            enabled: d.enabled !== false,
            fade_in: d.fade_in,
            fade_out: d.fade_out,
            sound_in: d.sound_in,
            once: d.once,
            sunrise: d.sunrise,
            step,
            ...(d.plan ? { plan: this._hfPlanRequest(d.plan) } : {}),
        };
        this._hfDialogSet({ busy: true, message: '', error: false });
        const saved = await this._hfSend(request);
        // A save with another time or other days clears the skip on the Hatch.
        const moved = !!d.read && (request.h !== d.read.h || request.m !== d.read.m || request.days !== d.read.days);
        if (saved.ok && d.i != null && (d.skipNext !== d.skip > 0 || (d.skipNext && moved))) {
            const skipped = await this._hfSend({ op: 'sched_skip', i: d.i, times: d.skipNext ? 1 : 0, rev: saved.answer?.rev });
            await this._hfAfterReply(skipped, 'Saved.');
            return;
        }
        await this._hfAfterReply(saved, 'Saved.');
    }

    async _hfDelete() {
        const dialog = this._hfDialog;
        const d = dialog?.draft;
        if (!d || d.i == null || dialog.busy) return;
        if (!dialog.confirmDelete) {
            this._hfDialogSet({ confirmDelete: true });
            return;
        }
        this._hfDialogSet({ busy: true, message: '', error: false });
        const op = d.kind === 'favorite' ? 'ring_delete' : 'sched_delete';
        await this._hfAfterReply(await this._hfSend({ op, i: d.i, rev: d.rev }), 'Deleted.');
    }

    async _hfSwitchSchedule(schedule, on) {
        if (this._hfDialog?.busy) return;
        this._hfDialogSet({ busy: true, message: '', error: false });
        await this._hfAfterReply(await this._hfSend({ op: 'sched_on', i: schedule.i, on, rev: this._hfLists?.rev }), on ? 'Switched on.' : 'Switched off.');
    }

    async _hfAlarms(on) {
        const switchId = this._hatchFirmware().parts.alarms;
        if (switchId) {
            this.hass.callService('switch', on ? 'turn_on' : 'turn_off', { entity_id: switchId });
            return;
        }
        this._hfDialogSet({ busy: true, message: '', error: false });
        const result = await this._hfSend({ op: 'alarms', on });
        this._hfDialogSet({
            busy: false,
            message: result.ok ? (on ? 'Wake-up alarms are back on.' : 'Wake-up alarms are paused.') : (result.answer?.error || "The Hatch didn't take that."),
            error: !result.ok,
        });
    }

    _renderScheduleDialog() {
        const dialog = this._hfDialog;
        const fw = this._hatchFirmware();
        const lists = this._hfLists;
        const ready = lists && lists.node === fw.node && !this._hfLoading;
        let body;
        const favorites = dialog.tab === 'favorites';
        if (!ready && dialog.view === 'list') {
            body = b`<div class="hf-muted hf-pad">Reading the Hatch…</div>`;
        } else if (lists?.error && dialog.view === 'list') {
            body = b`<div class="hf-message error">Couldn't read the Hatch: ${lists.error}</div>`;
        } else if (dialog.view === 'edit' && dialog.draft) {
            body = this._renderScheduleForm(dialog);
        } else if (dialog.view === 'fav' && dialog.draft) {
            body = this._renderFavoriteForm(dialog);
        } else {
            body = favorites ? this._renderFavoritesList() : this._renderScheduleList(lists, fw);
        }
        const editing = dialog.view !== 'list';
        const title = !editing ? null
            : dialog.view === 'fav' ? (dialog.draft?.i == null ? 'New favorite' : 'Edit favorite')
            : (dialog.draft?.i == null ? 'New schedule' : 'Edit schedule');
        const tab = (key, label) => b`
            <button class="action-button ${dialog.tab === key ? 'active' : ''}" role="tab" aria-selected="${dialog.tab === key ? 'true' : 'false'}"
                @click="${() => this._hfDialogSet({ tab: key, message: '', error: false })}">${label}</button>
        `;
        return b`
            <dialog class="hf-dialog" aria-label="${favorites ? 'Favorites' : 'Schedules'}"
                @close="${() => { this._hfDialog = null; }}"
                @click="${(e) => { if (e.target === e.currentTarget) this._closeScheduleDialog(); }}">
                <div class="hf-dialog-inner" tabindex="-1" autofocus>
                    <div class="hf-head">
                        ${editing ? b`
                            <button class="action-button icon-button hf-plain" aria-label="Back" @click="${() => this._hfDialogSet({ view: 'list', draft: null, message: '', error: false })}"><ha-icon icon="mdi:arrow-left"></ha-icon></button>
                            <div class="hf-title">${title}</div>
                        ` : b`
                            <div class="hf-tabs" role="tablist">${tab('schedules', 'Schedules')}${tab('favorites', 'Favorites')}</div>
                        `}
                        <button class="action-button icon-button hf-plain" aria-label="Close" @click="${() => this._closeScheduleDialog()}"><ha-icon icon="mdi:close"></ha-icon></button>
                    </div>
                    ${dialog.message ? b`<div class="hf-message ${dialog.error ? 'error' : ''}">${dialog.message}</div>` : ''}
                    ${body}
                </div>
            </dialog>
        `;
    }

    _renderScheduleList(lists, fw) {
        const busy = !!this._hfDialog?.busy;
        const scheds = [...(lists?.scheds || [])].sort((a, b) => (a.h * 60 + a.m) - (b.h * 60 + b.m));
        const lang = this.hass?.locale?.language || this.hass?.language;
        const alarmSwitch = fw.parts.alarms ? this.hass.states[fw.parts.alarms] : null;
        const next = this._hfNextSchedule();
        const now = Date.now();
        return b`
            ${next ? b`
                <div class="hf-next">
                    <div class="hf-schedule-text">
                        <div class="hf-schedule-title">Next: ${next.name || 'a schedule'}</div>
                        <div class="hf-schedule-sub">${this._hfWhen(next.at)} · ${hfRelative(next.at - now)}</div>
                    </div>
                    ${fw.parts.skip_next ? b`<button class="action-button" @click="${() => this._hfPress('skip_next')}">Skip</button>` : ''}
                    ${fw.parts.start_next ? b`<button class="action-button" ?disabled="${next.at - now > HF_START_WINDOW_MS}" @click="${() => this._hfPress('start_next')}">Start now</button>` : ''}
                </div>
            ` : ''}
            <div class="hf-list">
                ${scheds.length ? scheds.map((s) => {
                    const details = [s.name, hfDaysLabel(s.days, lang), hfLengthLabel(s.minutes)];
                    if (s.plan?.wake_alarm) details.push('Alarm');
                    if (Number(s.skip) > 0) details.push(Number(s.skip) === 1 ? 'Skips next' : `Skips next ${s.skip}`);
                    if (s.once) details.push('Once');
                    return b`
                        <div class="hf-sched ${s.enabled === false ? 'off' : ''}">
                            <button class="hf-sched-main" @click="${() => this._hfEdit(s)}">
                                <span class="hf-sched-time">${this._hfClock(s.h, s.m)}</span>
                                <span class="hf-sched-sub">${details.filter(Boolean).join(' · ')}</span>
                            </button>
                            <button class="action-button icon-button hf-plain" aria-label="Play ${s.name} now" ?disabled="${busy}" @click="${() => this._hfPlaySchedule(s)}"><ha-icon icon="mdi:play"></ha-icon></button>
                            <ha-switch
                                aria-label="${s.name} on or off"
                                .checked="${s.enabled !== false}"
                                ?disabled="${busy}"
                                @change="${(e) => this._hfSwitchSchedule(s, !!e.target.checked)}"
                            ></ha-switch>
                        </div>
                    `;
                }) : b`<div class="hf-muted hf-pad">No schedules yet.</div>`}
            </div>
            <div class="hf-actions">
                <button class="action-button" ?disabled="${busy || !lists?.schedRoom}" @click="${() => this._hfEdit(null)}">
                    <ha-icon icon="mdi:plus"></ha-icon><span>New schedule</span>
                </button>
            </div>
            <div class="hf-foot">
                ${alarmSwitch ? b`
                    <label class="hf-check">
                        <ha-switch .checked="${alarmSwitch.state === 'on'}" @change="${(e) => this._hfAlarms(!!e.target.checked)}"></ha-switch>
                        <span>Wake-up alarms</span>
                    </label>
                ` : b`
                    <div class="hf-foot-row">
                        <span>Wake-up alarms</span>
                        <button class="action-button" ?disabled="${busy}" @click="${() => this._hfAlarms(false)}">Pause</button>
                        <button class="action-button" ?disabled="${busy}" @click="${() => this._hfAlarms(true)}">Resume</button>
                    </div>
                `}
                <div class="hf-muted">
                    Fades, sunrise colors, routines and alarm snooze are set on the Hatch's own page${fw.url ? b`: <a href="${fw.url}" target="_blank" rel="noopener noreferrer">open it</a>` : ''}.
                </div>
            </div>
        `;
    }

    _renderScheduleForm(dialog) {
        const d = dialog.draft;
        const busy = !!dialog.busy;
        const ring = (this._hfLists?.ring || []).map((f, i) => ({ ...f, i })).filter((f) => f.used !== false && f.name != null);
        const pad = (n) => String(n).padStart(2, '0');
        const lang = this.hass?.locale?.language || this.hass?.language;
        const dayFormat = new Intl.DateTimeFormat(lang || undefined, { weekday: 'narrow' });
        const lengths = HF_LENGTHS.includes(Number(d.minutes)) ? HF_LENGTHS : [...HF_LENGTHS, Number(d.minutes)].sort((a, b) => a - b);
        return b`
            <div class="hf-form">
                <label class="hf-field">
                    <span>Name</span>
                    <input class="hf-input" maxlength="32" .value="${l(d.name)}" @input="${(e) => this._hfDraftSet({ name: e.target.value })}">
                </label>
                <div class="hf-two">
                    <label class="hf-field">
                        <span>Starts</span>
                        <input class="hf-input" type="time" lang="${this._timeInputLang()}" .value="${l(`${pad(d.h)}:${pad(d.m)}`)}"
                            @change="${(e) => { const [h, m] = String(e.target.value || '').split(':').map(Number); if (Number.isFinite(h) && Number.isFinite(m)) this._hfDraftSet({ h, m }); }}">
                    </label>
                    <label class="hf-field">
                        <span>Lasts</span>
                        <select class="hf-input" .value="${l(String(d.minutes))}" @change="${(e) => this._hfDraftSet({ minutes: Number(e.target.value) })}">
                            ${lengths.map((m) => b`<option value="${m}" ?selected="${Number(d.minutes) === m}">${hfLengthLabel(m)}</option>`)}
                        </select>
                    </label>
                </div>
                <div class="hf-field">
                    <span>Days</span>
                    <div class="hf-days">
                        ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
                            const on = !!(Number(d.days) & (1 << i));
                            const day = new Date(2023, 0, 1 + i);
                            return b`<button class="action-button ${on ? 'active' : ''}" aria-pressed="${on ? 'true' : 'false'}"
                                aria-label="${new Intl.DateTimeFormat(lang || undefined, { weekday: 'long' }).format(day)}"
                                @click="${() => this._hfToggleDay(1 << i)}">${dayFormat.format(day)}</button>`;
                        })}
                    </div>
                </div>
                <label class="hf-field">
                    <span>Plays</span>
                    <select class="hf-input" .value="${l(d.plays)}" @change="${(e) => this._hfPlays(e.target.value)}">
                        <option value="" ?selected="${d.plays === ''}">${d.i == null ? 'Its own light and sound' : 'What it plays now'}</option>
                        ${ring.map((f) => b`<option value="${f.i}" ?selected="${d.plays === String(f.i)}">Favorite: ${f.name}</option>`)}
                    </select>
                </label>
                ${this._renderStepFields(d)}
                ${d.i != null ? b`
                    <label class="hf-check">
                        <input type="checkbox" .checked="${l(!!d.skipNext)}" @change="${(e) => this._hfDraftSet({ skipNext: e.target.checked })}">
                        <span>Skip the next start</span>
                    </label>
                ` : ''}
                ${d.plan?.extra?.length ? b`<div class="hf-muted">A routine: the light and volume here are its first step.</div>` : ''}
                ${d.plan?.wake_alarm ? b`<div class="hf-muted">A wake-up alarm. Its snooze is set on the Hatch's page.</div>` : ''}
                <div class="hf-actions">
                    ${d.i != null ? b`
                        <button class="action-button danger" ?disabled="${busy}" @click="${() => this._hfDelete()}">${dialog.confirmDelete ? 'Tap again to delete' : 'Delete'}</button>
                    ` : ''}
                    <button class="action-button active" ?disabled="${busy}" @click="${() => this._hfSave()}">${busy ? 'Saving…' : 'Save'}</button>
                </div>
            </div>
        `;
    }

    // The light (on, color, brightness, effect), the sound and the volume of a
    // schedule's or a favorite's first step.
    _renderStepFields(d) {
        const step = d.step;
        const effects = HF_EFFECTS.some(([value]) => value === step.effect) ? HF_EFFECTS : [...HF_EFFECTS, [step.effect, step.effect]];
        return b`
            <div class="hf-field">
                <label class="hf-check">
                    <input type="checkbox" .checked="${l(!!step.on)}"
                        @change="${(e) => this._hfDraftSet({}, e.target.checked && !(step.rgbw || []).some((v) => Number(v) > 0) ? { on: true, rgbw: [255, 60, 0, 0], b: 10 } : { on: e.target.checked })}">
                    <span>Light</span>
                </label>
                ${step.on ? b`
                    <div class="hf-light">
                        <input class="hf-color" type="color" aria-label="Light color" .value="${l(hfRgbwToHex(step.rgbw))}"
                            @input="${(e) => { const rgbw = hfHexToRgbw(e.target.value); if (rgbw) this._hfDraftSet({}, { rgbw }); }}">
                        <input class="hf-range" type="range" min="1" max="100" aria-label="Brightness" .value="${l(String(step.b))}"
                            @input="${(e) => this._hfDraftSet({}, { b: Number(e.target.value) })}">
                        <span class="hf-value">${step.b}%</span>
                    </div>
                    <select class="hf-input" aria-label="Light effect" .value="${l(step.effect || 'none')}" @change="${(e) => this._hfDraftSet({}, { effect: e.target.value })}">
                        ${effects.map(([value, label]) => b`<option value="${value}" ?selected="${(step.effect || 'none') === value}">${label}</option>`)}
                    </select>
                ` : ''}
            </div>
            <div class="hf-field">
                <span>Sound${step.uri ? b`: <b class="hf-sound">${hfSoundName(step.uri)}</b>` : ': none'}</span>
                <div class="hf-light">
                    <input class="hf-range" type="range" min="0" max="100" aria-label="Volume" .value="${l(String(step.vol))}"
                        @input="${(e) => this._hfDraftSet({}, { vol: Number(e.target.value) })}">
                    <span class="hf-value">${step.vol}%</span>
                </div>
            </div>
        `;
    }

    _hfRing() {
        return (this._hfLists?.ring || []).map((f, i) => ({ ...f, i })).filter((f) => f.used !== false && f.name != null);
    }

    _renderFavoritesList() {
        const busy = !!this._hfDialog?.busy;
        const ring = this._hfRing();
        const lists = this._hfLists;
        return b`
            <div class="hf-list">
                ${ring.length ? ring.map((f, n) => {
                    const details = [];
                    if (f.on) details.push(`Light ${f.b}%${f.effect && f.effect !== 'none' ? ` · ${hfEffectLabel(f.effect)}` : ''}`);
                    if (f.uri) details.push(hfSoundName(f.uri));
                    if (f.uri || f.vol) details.push(`Volume ${f.vol}%`);
                    if (f.plan?.extra?.length) details.push('Routine');
                    const swatch = (f.on && hfRgbwColor(f.rgbw)) || 'transparent';
                    return b`
                        <div class="hf-sched">
                            <span class="hf-swatch" style="background: ${swatch}"></span>
                            <button class="hf-sched-main" @click="${() => this._hfEditFavorite(f)}">
                                <span class="hf-fav-name">${f.name}</span>
                                <span class="hf-sched-sub">${details.join(' · ') || 'Nothing on'}</span>
                            </button>
                            <button class="action-button icon-button hf-plain" aria-label="Move ${f.name} up" ?disabled="${busy || n === 0}" @click="${() => this._hfMoveFavorite(f, ring[n - 1].i)}"><ha-icon icon="mdi:arrow-up"></ha-icon></button>
                            <button class="action-button icon-button hf-plain" aria-label="Play ${f.name}" ?disabled="${busy}" @click="${() => this._hfPlay(f.i)}"><ha-icon icon="mdi:play"></ha-icon></button>
                        </div>
                    `;
                }) : b`<div class="hf-muted hf-pad">No favorites yet.</div>`}
            </div>
            <div class="hf-actions">
                <button class="action-button" ?disabled="${busy || !lists?.ringRoom}" @click="${() => this._hfEditFavorite(null)}">
                    <ha-icon icon="mdi:plus"></ha-icon><span>New favorite</span>
                </button>
            </div>
            <div class="hf-muted">The sound of a favorite, and routines with several steps, are set on the Hatch's own page. A schedule keeps its own copy of a favorite.</div>
        `;
    }

    _hfEditFavorite(favorite) {
        const own = { on: true, rgbw: [255, 60, 0, 0], b: 10, effect: 'none', uri: '', vol: 0, clock: 0, loop: true };
        const draft = {
            kind: 'favorite',
            rev: this._hfLists?.rev,
            i: favorite ? favorite.i : null,
            name: favorite?.name ?? 'Night light',
            step: favorite ? this._hfStepOf(favorite) : own,
            plan: favorite?.plan ?? null,
            ownStep: favorite ? this._hfStepOf(favorite) : own,
            ownPlan: favorite?.plan ?? null,
            plays: '',
        };
        this._hfDialogSet({ tab: 'favorites', view: 'fav', draft, message: '', error: false, confirmDelete: false });
    }

    _renderFavoriteForm(dialog) {
        const d = dialog.draft;
        const busy = !!dialog.busy;
        const ring = this._hfRing().filter((f) => f.i !== d.i);
        return b`
            <div class="hf-form">
                <label class="hf-field">
                    <span>Name</span>
                    <input class="hf-input" maxlength="32" .value="${l(d.name)}" @input="${(e) => this._hfDraftSet({ name: e.target.value })}">
                </label>
                ${d.i == null ? b`
                    <label class="hf-field">
                        <span>Start from</span>
                        <select class="hf-input" .value="${l(d.plays)}" @change="${(e) => this._hfPlays(e.target.value)}">
                            <option value="" ?selected="${d.plays === ''}">A light only</option>
                            ${ring.map((f) => b`<option value="${f.i}" ?selected="${d.plays === String(f.i)}">A copy of ${f.name}</option>`)}
                        </select>
                    </label>
                ` : ''}
                ${this._renderStepFields(d)}
                ${d.plan?.extra?.length ? b`<div class="hf-muted">A routine: the light and volume here are its first step.</div>` : ''}
                <div class="hf-actions">
                    ${d.i != null ? b`
                        <button class="action-button danger" ?disabled="${busy}" @click="${() => this._hfDelete()}">${dialog.confirmDelete ? 'Tap again to delete' : 'Delete'}</button>
                    ` : ''}
                    <button class="action-button active" ?disabled="${busy}" @click="${() => this._hfSaveFavorite()}">${busy ? 'Saving…' : 'Save'}</button>
                </div>
            </div>
        `;
    }

    // The card sends a routine's steps whole, with their event names, so on
    // firmware with step events it says so: a schedule that takes a favorite's
    // routine may then drop names the old routine had.
    _hfPlanRequest(plan) {
        if (!plan) return null;
        return this._hfLists?.stepEvents ? { ...plan, step_events: true } : plan;
    }

    // A step as a request takes it: the light's color and brightness only when it is on.
    _hfStepRequest(s) {
        const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));
        const step = {
            on: !!s.on,
            effect: s.on ? (s.effect || 'none') : 'none',
            uri: s.uri || '',
            vol: clamp(s.vol, 0, 100),
            clock: clamp(s.clock, 0, 100),
            loop: s.loop !== false,
        };
        if (step.on) {
            step.rgbw = s.rgbw.map((v) => clamp(v, 0, 255));
            step.b = clamp(s.b, 1, 100);
        }
        return step;
    }

    async _hfSaveFavorite() {
        const dialog = this._hfDialog;
        const d = dialog?.draft;
        if (!d || dialog.busy) return;
        const problem = this._hfDraftProblem({ ...d, days: 1 });
        if (problem) {
            this._hfDialogSet({ message: problem, error: true });
            return;
        }
        // A favorite's plan has no alarm fields.
        let plan = null;
        if (d.plan) {
            const { wake_alarm, wait_if_playing, snooze_minutes, ...rest } = d.plan;
            plan = rest;
        }
        this._hfDialogSet({ busy: true, message: '', error: false });
        await this._hfAfterReply(await this._hfSend({
            op: 'ring_save',
            rev: d.rev,
            ...(d.i != null ? { i: d.i } : {}),
            name: String(d.name).trim().slice(0, 32),
            step: this._hfStepRequest(d.step),
            ...(plan ? { plan: this._hfPlanRequest(plan) } : {}),
        }), 'Saved.');
    }

    async _hfMoveFavorite(favorite, to) {
        if (this._hfDialog?.busy) return;
        this._hfDialogSet({ busy: true, message: '', error: false });
        await this._hfAfterReply(await this._hfSend({ op: 'ring_move', i: favorite.i, to, rev: this._hfLists?.rev }), 'Moved.');
    }

    _hfPlaySchedule(schedule) {
        this._vibrate();
        this._hfSend({ op: 'play_sched', i: schedule.i });
    }

    // Hold a favorite to edit it.
    _hfChipDown(e, favorite) {
        clearTimeout(this._hfHold);
        this._hfHeld = false;
        const x = e.clientX;
        const y = e.clientY;
        this._hfHoldAt = { x, y };
        this._hfHold = setTimeout(() => {
            this._hfHeld = true;
            this._openScheduleDialog('favorites', favorite.i);
        }, 500);
    }

    _hfChipMove(e) {
        const at = this._hfHoldAt;
        if (at && Math.hypot(e.clientX - at.x, e.clientY - at.y) > TAP_MOVE_THRESHOLD) clearTimeout(this._hfHold);
    }

    _hfChipUp() {
        clearTimeout(this._hfHold);
        this._hfHoldAt = null;
    }

    _hfChipClick(favorite) {
        if (this._hfHeld) {
            this._hfHeld = false;
            return;
        }
        this._hfPlay(favorite.i);
    }

    _renderToddlerLockControl() {
        const lockEntity = this.hass.states[this._config.toddler_lock_entity];
        if (!lockEntity) {
            return this._renderWarning(`Entity not found: ${this._config.toddler_lock_entity}`);
        }
        const isLocked = lockEntity.state === 'on';

        return b`
            <div class="control-row toggle-control">
                <div class="toggle-label">
                    <ha-icon icon="mdi:human-child"></ha-icon>
                    <span>Toddler Lock</span>
                </div>
                <div class="toggle-switch ${isLocked ? 'locked' : ''}" @click=${this._toggleToddlerLock} @keydown=${this._handleToggleKeydown} role="switch" aria-checked="${isLocked ? 'true' : 'false'}" aria-label="Toddler Lock" tabindex="0">
                    <div class="toggle-thumb">
                        <ha-icon icon="${isLocked ? 'mdi:lock' : 'mdi:lock-open-variant'}"></ha-icon>
                    </div>
                </div>
            </div>
        `;
    }

    _renderBatteryIndicator(isVertical = false) {
        const batteryEntity = this.hass.states[this._config.battery_level_entity];
        const chargingEntity = this.hass.states[this._config.charging_status_entity];

        if (!batteryEntity) return '';

        const level = parseInt(batteryEntity.state, 10);
        if (isNaN(level)) return '';

        let isCharging = false;
        if (chargingEntity) {
            isCharging = chargingEntity.state !== 'Not Charging' && chargingEntity.state !== 'off';
        }

        const lowBattery = level < 10;
        const color = lowBattery && !isCharging ? 'var(--error-color)' : 'var(--secondary-text-color)';

        let icon;
        if (isCharging) {
            if (level >= 95) icon = 'mdi:battery-charging-100';
            else {
                const roundedLevel = Math.round(level / 10) * 10;
                icon = `mdi:battery-charging-${roundedLevel}`;
            }
        } else {
            if (level <= 5) icon = 'mdi:battery-outline';
            else if (level <= 15) icon = 'mdi:battery-alert-variant-outline';
            else {
                const roundedLevel = Math.round(level / 10) * 10;
                icon = `mdi:battery-${roundedLevel}`;
            }
        }

        const style = isVertical ? 'position: absolute; top: 12px; right: 12px;' : '';

        return b`
            <div class="battery-indicator" style="${style}; color: ${color};">
                ${this._config.show_battery_percentage ? b`
                    <span class="battery-percent">${level}%</span>
                ` : ''}
                <ha-icon .icon="${icon}"></ha-icon>
            </div>
        `;
    }

    _renderError(message) {
        return b`<ha-card><div class="grid"><div class="error-msg">${message}</div></div></ha-card>`;
    }

    _renderWarning(message) {
        return b`<div class="warning-msg">${message}</div>`;
    }

    _handleAction(action) {
        if (!action || action.action === 'none') return;
        this._vibrate();
        switch (action.action) {
            case 'toggle': this._toggleDevice(); break;
            case 'more-info': this._showMoreInfo(); break;
            case 'call-service': this._callService(action); break;
            case 'navigate':
                if (action.navigation_path) {
                    history.pushState(null, "", action.navigation_path);
                    const event = new Event("location-changed", { bubbles: true, composed: true });
                    window.dispatchEvent(event);
                }
                break;
            case 'url':
                if (action.url_path) window.open(action.url_path, action.new_tab !== false ? '_blank' : '_self');
                break;
        }
    }

    _callService(action) {
        const [domain, service] = action.service.split('.');
        const serviceData = { ...(action.service_data || {}), ...(action.data || {}) };
        
        let entityId = null;
        if (action.target && action.target.entity_id) {
            entityId = action.target.entity_id;
        } else if (serviceData.entity_id) {
            entityId = serviceData.entity_id;
        }

        if (entityId === 'light') entityId = this._config.light_entity;
        else if (entityId === 'media_player') entityId = this._config.media_player_entity;

        if (!entityId) {
            if (domain === 'light') entityId = this._config.light_entity;
            else if (domain === 'media_player') entityId = this._config.media_player_entity;
        }
        
        if (!entityId) entityId = this._config.light_entity || this._config.media_player_entity;

        if (entityId) {
            serviceData.entity_id = entityId;
            this.hass.callService(domain, service, serviceData);
        } else {
            console.error('Hatch Card: No entity_id could be determined for the service call.', action);
        }
    }

    // Pointer events fire once per physical press (no emulated mouse events
    // after touch), and the browser sends pointercancel when a touch turns into
    // a scroll, so scrolling over the icon never triggers tap/hold actions.
    _handlePressStart(e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        this._clearHoldTimer();
        this._holdFired = false;
        this._press = { id: e.pointerId, x: e.clientX, y: e.clientY };
        this._holdTimer = setTimeout(() => {
            this._holdFired = true;
            this._holdTimer = null;
            this._press = null;
            this._handleAction(this._config.hold_action);
        }, 500);
    }

    _handlePressMove(e) {
        const press = this._press;
        if (!press || press.id !== e.pointerId) return;
        if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > TAP_MOVE_THRESHOLD) {
            this._cancelPress();
        }
    }

    _cancelPress() {
        this._clearHoldTimer();
        this._press = null;
    }

    _handlePressEnd(e) {
        e.stopPropagation();
        const press = this._press;
        this._press = null;
        const hadHoldTimer = !!this._holdTimer;
        this._clearHoldTimer();

        if (this._holdFired) {
            this._holdFired = false;
            return;
        }
        if (!press || press.id !== e.pointerId || !hadHoldTimer) return;

        const doubleTap = this._config.double_tap_action;
        if (!doubleTap || doubleTap.action === 'none') {
            this._handleAction(this._config.tap_action);
            return;
        }

        this._tapCount++;
        if (this._tapCount === 1) {
            this._tapTimer = setTimeout(() => {
                this._handleAction(this._config.tap_action);
                this._tapCount = 0;
            }, 250);
        } else if (this._tapCount === 2) {
            clearTimeout(this._tapTimer);
            this._handleAction(doubleTap);
            this._tapCount = 0;
        }
    }

    _clearHoldTimer() {
        if (this._holdTimer) {
            clearTimeout(this._holdTimer);
            this._holdTimer = null;
        }
    }

    async _toggleDevice(e) {
        if (e) e.stopPropagation();
        const entityId = this._config.media_player_entity;
        if (!this.hass || !entityId) return;

        const stateObj = this.hass.states[entityId];
        const state = stateObj ? stateObj.state : null;
        const isPlaying = state === 'playing';

        const tryCall = async (service) => {
            try {
                await this.hass.callService('media_player', service, { entity_id: entityId });
                return true;
            } catch (err) {
                return false;
            }
        };

        if (isPlaying) {
            if (await tryCall('media_stop')) return;
            if (await tryCall('media_pause')) return;
            if (await tryCall('turn_off')) return;
            await tryCall('toggle');
            return;
        }
        if (state === 'off') await tryCall('turn_on');
        if (await tryCall('media_play')) return;
        if (await tryCall('media_play_pause')) return;
        if (await tryCall('toggle')) return;
        await tryCall('turn_on');
    }

    _showMoreInfo() {
        const entityId = this._config.light_entity || this._config.media_player_entity;
        const event = new Event("hass-more-info", { bubbles: true, composed: true });
        event.detail = { entityId };
        this.dispatchEvent(event);
    }

    _toggleControls(e) {
        e.stopPropagation();
        this._vibrate();
        this._showControls = !this._showControls;
    }

    _isActivationKey(e) {
        return e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar';
    }

    _handleIconKeydown(e) {
        if (!this._isActivationKey(e) || e.repeat) return;
        e.preventDefault();
        e.stopPropagation();
        this._handleAction(this._config.tap_action);
    }

    _handleToggleKeydown(e) {
        if (!this._isActivationKey(e) || e.repeat) return;
        e.preventDefault();
        this._toggleToddlerLock();
    }

    _handleExpandKeydown(e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            this._toggleControls(e);
        }
    }

    _handleVolumeChange(change) {
        const currentVolume = this._getVolumeLevel();
        const volumeChange = parseFloat(change) || 0;
        const newVolume = parseFloat((currentVolume + volumeChange).toFixed(2));
        const clampedVolume = Math.max(0, Math.min(1, newVolume));
        this._setVolume(clampedVolume);
    }

    // Optimistic values shown right after a service call, until Home Assistant
    // reports a new state object for the entity (or the timeout passes). This
    // keeps sliders from jumping back and lets repeated volume taps accumulate.
    _setPending(key, entityId, value) {
        this._pending = { ...this._pending, [key]: { value, stateObj: this.hass.states[entityId], ts: Date.now() } };
        setTimeout(() => this.requestUpdate(), PENDING_VALUE_TIMEOUT + 50);
    }

    _getPending(key, entityId) {
        const pending = this._pending[key];
        if (!pending) return undefined;
        if (pending.stateObj !== this.hass.states[entityId]) return undefined;
        if (Date.now() - pending.ts > PENDING_VALUE_TIMEOUT) return undefined;
        return pending.value;
    }

    _getVolumeLevel() {
        const entityId = this._config.media_player_entity;
        const pending = this._getPending('volume', entityId);
        if (pending !== undefined) return pending;
        return this.hass.states[entityId]?.attributes.volume_level || 0;
    }

    _setBrightness(key, entityId, brightness) {
        this._vibrate();
        this._setPending(key, entityId, brightness);
        this.hass.callService("light", "turn_on", {
            entity_id: entityId,
            brightness: brightness,
        });
    }

    _handleCardClick(e) {
        if (this._config.background_mode !== 'volume' || !this._config.volume_click_control) return;
        if (e.target.closest('.volume-button, .icon-container, .header, .expand-button, .expanded-controls')) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const position = (e.clientX - rect.left) / rect.width;
        const newVolume = Math.max(0, Math.min(1, position));
        this._setVolume(newVolume);
    }

    _setVolume(volume) {
        this._vibrate();
        const volumeFloat = parseFloat(Math.max(0, Math.min(1, volume)).toFixed(2));
        this._setPending('volume', this._config.media_player_entity, volumeFloat);
        this.hass.callService("media_player", "volume_set", {
            entity_id: this._config.media_player_entity,
            volume_level: volumeFloat,
        });
    }

    // force: scenes send the sound even when it is already selected, which
    // starts playback on a stopped Hatch.
    _selectSound(source, value, { force = false } = {}) {
        if (!source || !value || (!force && value === source.current)) return;
        this._vibrate();
        if (source.kind === 'select') {
            this.hass.callService(source.domain === 'input_select' ? 'input_select' : 'select', 'select_option', {
                entity_id: source.entityId,
                option: value,
            });
        } else if (source.kind === 'source') {
            this.hass.callService('media_player', 'select_source', {
                entity_id: this._config.media_player_entity,
                source: value,
            });
        } else {
            this.hass.callService('media_player', 'select_sound_mode', {
                entity_id: this._config.media_player_entity,
                sound_mode: value,
            });
        }
    }

    _setEffect(effect) {
        if (!effect || !this._config.light_entity) return;
        this._vibrate();
        this.hass.callService('light', 'turn_on', { entity_id: this._config.light_entity, effect });
    }

    _toggleToddlerLock() {
        this._vibrate();
        this.hass.callService("switch", "toggle", {
            entity_id: this._config.toddler_lock_entity,
        });
    }

    _handleTimeChange(e) {
        const value = e.target.value;
        if (!value) return;
        this._vibrate();
        const [hh = '0', mm = '0'] = value.split(':');
        const time = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:00`;
        this.hass.callService("input_datetime", "set_datetime", {
            entity_id: this._config.time_entity,
            time: time,
        });
    }

    _formatDurationForService(totalSeconds) {
        const s = Math.max(0, Math.floor(totalSeconds));
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const ss = s % 60;
        const pad = (n) => String(n).padStart(2, '0');
        return `${pad(h)}:${pad(m)}:${pad(ss)}`;
    }

    async _callTimerService(service, data) {
        const entityId = this._timerIntegrationEntity();
        if (!entityId) return false;
        try {
            await this.hass.callService(STC_DOMAIN, service, data, { entity_id: entityId });
            return true;
        } catch (err) {
            console.warn(`Hatch Card: ${STC_DOMAIN}.${service} failed.`, err);
            return false;
        }
    }

    async _setTimer(minutes) {
        this._vibrate();
        const duration = this._formatDurationForService(minutes * 60);
        const mode = this._timerMode();

        if (mode === 'entity') {
            this.hass.callService('timer', 'start', {
                entity_id: this._config.timer_entity,
                duration,
            });
            return;
        }
        if (mode === 'device') {
            this._hfEndTrack = { end: null, total: 0, fresh: minutes * 60 };
            await this._hfSend({ op: 'timer', minutes: Math.round(minutes) });
            return;
        }
        if (mode !== 'integration') return;

        const existing = this._findIntegrationTimer();
        if (existing) await this._callTimerService('cancel_timer', { timer_id: existing.timer_id });
        await this._callTimerService('create_timer', this._integrationTimerData(duration));
    }

    // Shown on every Simple Timer Card with storage: integration, so it
    // carries the card's name, icon and light color.
    _integrationTimerData(duration) {
        const data = {
            duration,
            name: this._timerName(),
            metadata: { source: TIMER_METADATA_SOURCE, media_player: this._config.media_player_entity },
        };
        const icon = this._timerIcon();
        if (icon) data.icon = icon;
        const color = this._timerColor();
        if (color) data.color = color;
        const actions = this._buildTimerEndActions();
        if (actions.length > 0) data.actions = actions;
        return data;
    }

    _timerName() {
        if (this._config.name) return String(this._config.name);
        const states = this.hass.states;
        const light = this._config.light_entity ? states[this._config.light_entity] : null;
        const media = states[this._config.media_player_entity];
        if (light?.attributes?.friendly_name) return light.attributes.friendly_name.replace(/\s+light$/i, '');
        if (media?.attributes?.friendly_name) return media.attributes.friendly_name.replace(/\s+media player$/i, '');
        return 'Hatch';
    }

    _timerIcon() {
        const isIcon = (v) => typeof v === 'string' && /^[\w-]+:[\w-]+$/.test(v);
        if (isIcon(this._userProvidedIcon)) return this._userProvidedIcon;
        const soundIcon = getSoundIcon(soundSourceFor(this._config, this.hass)?.current);
        if (soundIcon) return soundIcon;
        return isIcon(this._config.icon) ? this._config.icon : null;
    }

    _timerColor() {
        const light = this._config.light_entity ? this.hass.states[this._config.light_entity] : null;
        if (!light || light.state !== 'on') return null;
        const rgb = light.attributes.rgb_color;
        if (!Array.isArray(rgb) || rgb.join(',') === '0,0,0') return rgbToHex(COLOR_NAMES['warm white']);
        return rgbToHex(rgb);
    }

    _timerEndActions() {
        return normalizeTimerEndActions(this._config.timer_end_actions, !!this._config.light_entity);
    }

    // The action list the integration runs when the timer ends: plain action
    // calls only, so they also run for users who are not administrators.
    _buildTimerEndActions() {
        const c = this._config;
        const chosen = this._timerEndActions();
        const mediaPlayer = c.media_player_entity;
        const light = c.light_entity;
        const steps = [];

        if (chosen.includes('set_volume')) {
            const volume = parseFloat(c.timer_end_volume);
            if (!isNaN(volume)) {
                steps.push({
                    action: 'media_player.volume_set',
                    target: { entity_id: mediaPlayer },
                    data: { volume_level: Math.max(0, Math.min(100, volume)) / 100 },
                });
            }
        }
        if (chosen.includes('stop_sound')) {
            steps.push({ action: `media_player.${this._stopSoundService()}`, target: { entity_id: mediaPlayer } });
        }
        if (light) {
            const color = this._timerEndLightColor();
            if (chosen.includes('set_light_color') && color) {
                const data = { rgb_color: color };
                const brightness = parseInt(c.timer_end_brightness, 10);
                if (brightness >= 1 && brightness <= 100) data.brightness_pct = brightness;
                steps.push({ action: 'light.turn_on', target: { entity_id: light }, data });
            } else if (chosen.includes('turn_off_light')) {
                steps.push({ action: 'light.turn_off', target: { entity_id: light } });
            }
        }
        return steps;
    }

    _timerEndLightColor() {
        const value = this._config.timer_end_light_color;
        if (Array.isArray(value) && value.length >= 3) return value.slice(0, 3).map((v) => Math.max(0, Math.min(255, parseInt(v, 10) || 0)));
        if (typeof value === 'string') return parseColorInput(value);
        return null;
    }

    // Hatch players support media_stop but not turn_off; other players may differ.
    _stopSoundService() {
        const features = Number(this.hass.states[this._config.media_player_entity]?.attributes?.supported_features) || 0;
        if (features & MP_FEATURE_STOP) return 'media_stop';
        if (features & MP_FEATURE_TURN_OFF) return 'turn_off';
        if (features & MP_FEATURE_PAUSE) return 'media_pause';
        return 'media_stop';
    }

    _adjustTimer(minutes) {
        const timer = this._activeTimer;
        if (!timer || timer.foreign) return;
        if (timer.source === 'device') {
            // The Hatch's timer is set again, from now.
            const left = Math.round(timer.remaining / 60) + minutes;
            if (left < 1) return;
            this._vibrate();
            this._hfSend({ op: 'timer', minutes: left });
            return;
        }
        if (timer.source !== 'integration') return;
        this._vibrate();
        const duration = this._formatDurationForService(Math.abs(minutes) * 60);
        this._callTimerService(minutes > 0 ? 'add_time' : 'subtract_time', { timer_id: timer.id, duration });
    }

    _toggleTimerPause() {
        const timer = this._activeTimer;
        if (!timer || timer.source !== 'integration') return;
        this._vibrate();
        this._callTimerService(timer.paused ? 'unpause_timer' : 'pause_timer', { timer_id: timer.id });
    }

    _cancelTimer() {
        this._vibrate();
        const timer = this._activeTimer;
        if (!timer || timer.foreign) return;
        if (timer.source === 'device') {
            this._hfSend({ op: 'timer', minutes: 0 });
        } else if (timer.source === 'entity') {
            this.hass.callService('timer', 'cancel', { entity_id: timer.id });
        } else {
            this._callTimerService('cancel_timer', { timer_id: timer.id });
        }
    }

    _getTimerPresets() {
        const presets = Array.isArray(this._config.timer_presets) && this._config.timer_presets.length
            ? this._config.timer_presets
            : DEFAULT_TIMER_PRESETS;
        return presets.map(minutes => ({ label: formatTimerDuration(minutes), value: minutes }));
    }

    _activateScene(scene, hasLight) {
        this._vibrate();
        if (scene.entity_id) {
            const serviceData = { entity_id: scene.entity_id };
            if (scene.entity_id.startsWith("script.")) {
                this.hass.callService("script", "turn_on", serviceData);
                return;
            }
            if (scene.transition !== undefined && scene.transition !== null) {
                serviceData.transition = scene.transition;
            }
            this.hass.callService("scene", "turn_on", serviceData);
            return;
        }

        if (hasLight) {
            if (scene.turn_off_light) {
                this.hass.callService("light", "turn_off", { entity_id: this._config.light_entity });
            } else {
                const lightData = {};
                let hasLightChanges = false;
                if (scene.brightness !== undefined && scene.brightness !== null) {
                    lightData.brightness_pct = parseInt(scene.brightness);
                    hasLightChanges = true;
                }
                if (scene.color && Array.isArray(scene.color)) {
                    lightData.rgb_color = scene.color;
                    hasLightChanges = true;
                }
                if (scene.transition !== undefined && scene.transition !== null) {
                    lightData.transition = scene.transition;
                    hasLightChanges = true;
                }
                if (hasLightChanges) {
                    this.hass.callService("light", "turn_on", { entity_id: this._config.light_entity, ...lightData });
                }
            }
        }

        if (scene.turn_off_media) {
            this.hass.callService("media_player", "media_stop", { entity_id: this._config.media_player_entity });
            this.hass.callService("media_player", "volume_set", { entity_id: this._config.media_player_entity, volume_level: 0 });
        } else {
            if (scene.sound_mode) {
                this._selectSound(soundSourceFor(this._config, this.hass), scene.sound_mode, { force: true });
            }
            if (scene.volume !== undefined && scene.volume !== null && scene.volume !== '') {
                const volume = parseFloat(scene.volume) / 100;
                this.hass.callService("media_player", "volume_set", { entity_id: this._config.media_player_entity, volume_level: Math.max(0, Math.min(1, volume)) });
            }
        }
    }

    _vibrate() {
        if (this._config.haptic && navigator.vibrate) {
            navigator.vibrate(50);
        }
    }

    _countAlwaysVisibleControlRows() {
        const c = this._config;
        if (!c) return 0;
        // When the expand button is used, controls are hidden by default and
        // should not influence the card's default size.
        if (c.show_expand_button) return 0;
        // Mirror the live render visibility so the grid size matches the rows
        // that are actually shown (e.g. brightness only renders when the light
        // is on, unless show_brightness_when_off is set).
        const lightState = c.light_entity ? this.hass?.states?.[c.light_entity] : null;
        const hasLight = !!lightState;
        const lightOn = hasLight && lightState.state === 'on';
        c.media_player_entity ? this.hass?.states?.[c.media_player_entity] : null;
        const soundSource = soundSourceFor(c, this.hass);
        const controls = Array.isArray(c.controls_order) ? c.controls_order : [];
        let rows = 0;
        for (const key of controls) {
            let enabled = false;
            switch (key) {
                case 'brightness':
                    enabled = hasLight && !!c.show_brightness_control && (lightOn || !!c.show_brightness_when_off);
                    break;
                case 'clock_brightness':
                    enabled = hasLight && !!c.show_clock_brightness && !!c.clock_brightness_entity;
                    break;
                case 'volume_slider':
                    enabled = !!c.show_volume_slider;
                    break;
                case 'volume_presets':
                    enabled = Array.isArray(c.volume_presets) && c.volume_presets.length > 0;
                    break;
                case 'sound':
                    enabled = !!c.show_sound_control && soundSource?.options.length > 0;
                    break;
                case 'effect':
                    enabled = hasLight && this._effectVisible(lightState);
                    break;
                case 'scenes':
                    if (!!c.show_scenes && Array.isArray(c.scenes) && c.scenes.length > 0) {
                        const perRow = Math.max(1, parseInt(c.scenes_per_row, 10) || 4);
                        rows += Math.ceil(c.scenes.length / perRow);
                    }
                    break;
                case 'timer':
                    enabled = !!c.show_timer && !!this._timerMode();
                    break;
                case 'favorites':
                    enabled = this._favoritesVisible();
                    break;
                case 'schedule':
                    enabled = this._scheduleVisible();
                    break;
                case 'time':
                    enabled = !!c.show_time && !!c.time_entity;
                    break;
                case 'toddler_lock':
                    enabled = !!c.show_toddler_lock && !!c.toddler_lock_entity;
                    break;
            }
            if (enabled) rows++;
        }
        return rows;
    }

    getCardSize() {
        const base = this._config?.layout === 'vertical' ? 3 : 1;
        return base + this._countAlwaysVisibleControlRows();
    }

    // Sections grid size, in 12-column units.
    getGridOptions() {
        const isVertical = this._config?.layout === 'vertical';
        // With the expand button the controls are hidden until the user expands
        // the card, so its height changes at runtime. Auto rows let the Sections
        // grid measure the collapsed height and re-measure on expand, instead of
        // pinning a fixed cell that the expanded panel overflows. Full width by
        // default; a user-set `grid_options` still wins.
        if (this._config?.show_expand_button) {
            return {
                rows: 'auto',
                columns: 12,
                min_columns: 6,
            };
        }
        const extra = this._countAlwaysVisibleControlRows();
        if (isVertical) {
            // On its own a vertical card is three rows; with controls below,
            // its header shrinks to two rows and each control adds one.
            return {
                rows: extra ? 2 + extra : 3,
                min_rows: extra ? 2 : 3,
                columns: 6,
                min_columns: 6,
            };
        }
        return {
            rows: 1 + extra,
            min_rows: 1,
            columns: 12,
            min_columns: 6,
        };
    }

    static get styles() {
        return i$4`
            /*
             * Controls follow Home Assistant's theme tokens, mirroring the
             * built-in tile card features (ha-control-slider/button/select).
             * Themes or card-mod can override the --hatch-control-* variables.
             * Tokens resolve on ha-card (not :host) so card-mod styles, which
             * apply to ha-card, take effect as well as theme variables.
             */
            :host {
                display: block;
            }
            ha-card, .hf-dialog {
                --_control-height: var(--hatch-control-height, 42px);
                --_control-radius: var(--hatch-control-border-radius, var(--ha-card-features-border-radius, var(--ha-border-radius-lg, 12px)));
                --_control-neutral: var(--hatch-control-background, var(--disabled-color, #bdbdbd));
                --_control-bg-amount: 20%;
                --_control-hover-amount: 35%;
                --_control-gap: var(--ha-space-2, 8px);
                --_focus-color: var(--hatch-focus-color, var(--secondary-text-color));
                --_on-color-text: var(--text-primary-color, #fff);
                --_font-family: var(--ha-font-family-body, inherit);
                --_font-size-s: var(--ha-font-size-s, 12px);
                --_font-size-m: var(--ha-font-size-m, 14px);
                --_font-size-l: var(--ha-font-size-l, 16px);
                --_font-weight-normal: var(--ha-font-weight-normal, 400);
                --_font-weight-medium: var(--ha-font-weight-medium, 500);
            }
            ha-card {
                position: relative;
                transition: all var(--animation-duration, 250ms) ease-in-out;
                display: flex;
                flex-direction: column;
                box-sizing: border-box;
                border-radius: var(--ha-card-border-radius, 12px);
                overflow: hidden;
                padding: 0;
                background: var(--ha-card-background, var(--card-background-color));
            }
            .grid { display: grid; grid-template-columns: minmax(0, 1fr); padding: 0; margin: -1px 0; }
            .horizontal-layout { padding: 0 8px; min-height: 56px; }
            .horizontal-layout.expanded { height: auto; }
            .content-wrapper {
                position: relative;
                z-index: 1;
                display: flex;
                overflow: visible;
                align-items: center;
                justify-content: space-between;
                width: 100%;
                min-width: 0;
                gap: 12px;
                min-height: 56px;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 12px;
                flex: 1 1 auto;
                min-width: 0;
                -webkit-tap-highlight-color: transparent;
                min-height: 56px;
            }
            .actions {
                display: flex;
                align-items: center;
                gap: 4px;
                flex-shrink: 0;
            }
            .volume-percent { color: var(--primary-text-color); }
            .vertical-layout { padding: 0 8px; min-height: 120px; position: relative; }
            .vertical-layout.expanded { height: auto; }
            .vertical-layout.has-expand-button { min-height: 120px; }
            .vertical-layout:has(.expanded-controls.always-visible) { height: auto; }
            .content-wrapper.vertical {
                height: 100%;
                position: relative;
                display: block;
                min-height: 120px;
            }
            .vertical-layout.has-expand-button .content-wrapper.vertical { min-height: 120px; }
            .vertical-top-block {
                position: absolute;
                top: 12px;
                left: 16px;
                right: 16px;
                display: flex;
                justify-content: center;
            }
            .vertical-icon-container {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            .info.vertical {
                position: absolute;
                bottom: 10px;
                left: 16px;
                right: 16px;
                height: 40px;
                display: flex;
                flex-direction: column;
                justify-content: center;
                text-align: center;
            }
            .expand-button.vertical {
                position: absolute;
                bottom: 12px;
                right: 12px;
                left: auto;
                transform: none;
                margin-left: 0;
            }
            .icon-container {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 36px;
                width: 36px;
                flex-shrink: 0;
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
                -webkit-touch-callout: none;
                -webkit-user-select: none;
                user-select: none;
            }
            .vertical-layout .icon-container { width: 48px; height: 48px; }
            .shape {
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 36px;
                width: 36px;
                border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 50%));
                background-color: color-mix(in srgb, var(--control-color, var(--_control-neutral)) var(--_control-bg-amount), transparent);
                transition: background-color var(--animation-duration, 250ms);
            }
            .icon-container:focus-visible { outline: none; }
            .icon-container:focus-visible .shape,
            .icon-container:focus-visible .user-photo {
                box-shadow: 0 0 0 2px var(--control-color, var(--_focus-color));
            }
            @media (hover: hover) {
                .icon-container:hover .shape { --_control-bg-amount: var(--_control-hover-amount); }
            }
            .shape.vertical { width: 48px; height: 48px; }
            .shape.vertical ha-icon { --mdc-icon-size: 28px; }
            .shape ha-icon { transition: color var(--animation-duration, 250ms); --mdc-icon-size: 22px; }
            .user-photo {
                height: 36px;
                width: 36px;
                border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 50%));
                object-fit: cover;
            }
            .user-photo.vertical {
                width: auto;
                height: auto;
                max-height: 48px;
                object-fit: contain;
                border-radius: var(--ha-border-radius-sm, 4px);
            }
            .info { overflow: hidden; flex: 1 1 auto; min-width: 0; }
            .name {
                font-size: var(--ha-tile-info-primary-font-size, var(--_font-size-m));
                font-weight: var(--ha-tile-info-primary-font-weight, var(--_font-weight-medium));
                line-height: 20px;
                color: var(--ha-tile-info-primary-color, var(--primary-text-color));
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .secondary-info {
                font-size: var(--ha-tile-info-secondary-font-size, var(--_font-size-s));
                font-weight: var(--ha-tile-info-secondary-font-weight, var(--_font-weight-normal));
                line-height: 16px;
                color: var(--ha-tile-info-secondary-color, var(--secondary-text-color));
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .expand-button {
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                width: 24px;
                height: 24px;
                border-radius: 5px;
                margin-left: 8px;
                color: var(--secondary-text-color);
                transition: transform var(--animation-duration, 250ms);
            }
            .expand-button:hover { color: var(--primary-text-color); }
            .expand-button:focus-visible {
                outline: none;
                box-shadow: 0 0 0 2px var(--_focus-color);
            }
            .expand-icon {
                display: flex;
                transition: transform var(--animation-duration, 250ms) ease-in-out;
            }
            .expand-icon.expanded { transform: rotate(180deg); }
            .expanded-controls {
                margin-top: 8px;
                padding: 0;
                border-top: 1px solid var(--divider-color);
                display: flex;
                flex-direction: column;
                gap: 8px;
                animation: slideDown var(--animation-duration, 250ms) ease-out;
                position: relative;
                z-index: 1;
                overflow: visible;
            }
            .horizontal-layout.has-expand-button .expanded-controls {
                margin-top: 3px;
                margin-bottom: 4px;
                padding-top: 0;
            }
            .vertical-layout.has-expand-button .expanded-controls {
                margin-top: 3px;
                margin-bottom: 4px;
                padding: 0;
                border-top: 1;
            }
            .vertical-layout .expanded-controls {
                margin-top: 12px;
                position: relative;
                z-index: 1;
                overflow: visible;
            }
            /* Header (56px) + this margin and the 1px border put each 56px
               control row on a Sections grid row (56px rows, 8px gaps). */
            .expanded-controls.always-visible {
                animation: none;
                margin-top: 7px;
                margin-bottom: 0;
                padding-top: 0;
                padding-bottom: 0;
            }
            /* The vertical header (120px) fills two Sections grid rows, so its
               always-visible controls start on the third row. */
            .vertical-layout .expanded-controls.always-visible {
                margin-top: 7px;
                margin-bottom: 0;
                padding: 0;
                position: relative;
                z-index: 1;
                overflow: visible;
            }
            @keyframes slideDown {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .control-row {
                display: flex;
                align-items: center;
                gap: 12px;
                min-height: 56px;
            }
            .control-row ha-icon {
                color: var(--secondary-text-color);
                width: 24px;
                flex-shrink: 0;
            }
            .control-value {
                font-size: var(--_font-size-m);
                color: var(--secondary-text-color);
                min-width: 24px;
                text-align: right;
            }
            .time-control .time-label {
                flex: 1;
                color: var(--primary-text-color);
                font-size: var(--_font-size-l);
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .time-control .time-input {
                font-family: var(--_font-family);
                font-size: var(--_font-size-m);
                height: var(--_control-height);
                box-sizing: border-box;
                color: var(--primary-text-color);
                background-color: color-mix(in srgb, var(--_control-neutral) var(--_control-bg-amount), transparent);
                border: none;
                border-radius: var(--_control-radius);
                padding: 0 12px;
                text-align: center;
                cursor: pointer;
                color-scheme: light dark;
                -webkit-appearance: none;
                appearance: none;
                transition: background-color var(--animation-duration, 250ms);
            }
            .time-control .time-input::-webkit-calendar-picker-indicator {
                display: none;
                -webkit-appearance: none;
                appearance: none;
                opacity: 0;
                width: 0;
                height: 0;
                padding: 0;
                margin: 0;
            }
            .time-control .time-input::-webkit-inner-spin-button,
            .time-control .time-input::-webkit-clear-button {
                display: none;
                -webkit-appearance: none;
            }
            @media (hover: hover) {
                .time-control .time-input:hover { --_control-bg-amount: var(--_control-hover-amount); }
            }
            .time-control .time-input:focus { outline: none; }
            .time-control .time-input:focus-visible { box-shadow: 0 0 0 2px var(--_focus-color); }
            .slider-container {
                --control-color: var(--primary-color);
                position: relative;
                flex: 1;
                height: var(--_control-height);
                display: flex;
                align-items: center;
                border-radius: var(--_control-radius);
                cursor: pointer;
                touch-action: pan-y;
                -webkit-user-select: none;
                user-select: none;
                -webkit-tap-highlight-color: transparent;
            }
            .slider-container:focus-within {
                box-shadow: 0 0 0 2px var(--control-color);
            }
            .slider-container.dragging .slider-fill { transition: none; }
            .slider-track {
                position: absolute;
                width: 100%;
                height: 100%;
                background-color: color-mix(in srgb, var(--control-color) var(--_control-bg-amount), transparent);
                border-radius: inherit;
                overflow: hidden;
            }
            .slider-fill {
                position: absolute;
                top: 0;
                left: 0;
                height: 100%;
                transition: width var(--animation-duration, 250ms) ease-out;
                background-color: var(--control-color);
            }
            .slider-input {
                position: relative;
                width: 100%;
                height: 100%;
                -webkit-appearance: none;
                appearance: none;
                background: transparent;
                cursor: pointer;
                z-index: 1;
                margin: 0;
                outline: none;
                pointer-events: none;
            }
            .slider-input::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 0;
                height: 0;
            }
            .slider-input::-moz-range-thumb { width: 0; height: 0; border: 0; }
            .action-buttons, .preset-buttons, .timer-buttons {
                display: flex;
                gap: var(--_control-gap);
                flex: 1;
            }
            .action-button {
                flex: 1;
                height: var(--_control-height);
                padding: 0 12px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                background-color: color-mix(in srgb, var(--_control-neutral) var(--_control-bg-amount), transparent);
                color: var(--primary-text-color);
                border: none;
                border-radius: var(--_control-radius);
                cursor: pointer;
                font-family: var(--_font-family);
                font-size: var(--_font-size-m);
                font-weight: var(--_font-weight-medium);
                transition: background-color var(--animation-duration, 250ms), color var(--animation-duration, 250ms), box-shadow var(--animation-duration, 250ms);
                box-sizing: border-box;
                -webkit-tap-highlight-color: transparent;
            }
            @media (hover: hover) {
                .action-button:hover {
                    background-color: color-mix(in srgb, var(--control-color, var(--_control-neutral)) var(--_control-hover-amount), transparent);
                }
            }
            .action-button:focus { outline: none; }
            .action-button:focus-visible {
                box-shadow: 0 0 0 2px var(--control-color, var(--_focus-color));
            }
            .action-button.tinted {
                background-color: color-mix(in srgb, var(--control-color) var(--_control-bg-amount), transparent);
                color: var(--control-color);
            }
            .action-button.active {
                background-color: var(--control-color, var(--primary-color));
                color: var(--_on-color-text);
            }
            .action-button.danger {
                --control-color: var(--error-color, #db4437);
                background-color: var(--control-color);
                color: var(--_on-color-text);
            }
            .action-button:disabled {
                opacity: 0.4;
                cursor: default;
                background-color: color-mix(in srgb, var(--_control-neutral) var(--_control-bg-amount), transparent);
            }
            .action-button ha-icon {
                --mdc-icon-size: 20px;
            }
            .action-button.icon-button {
                flex: 0 0 var(--_control-height);
                width: var(--_control-height);
                padding: 0;
            }
            .action-button.icon-button ha-icon {
                --mdc-icon-size: 20px;
            }
            .error-msg, .warning-msg {
                background-color: var(--error-color, #db4437);
                color: var(--_on-color-text);
                padding: 16px;
                border-radius: var(--_control-radius);
            }
            .select-wrapper {
                position: relative;
                flex: 1;
                min-width: 0;
                display: flex;
                align-items: center;
            }
            .sound-select {
                width: 100%;
                height: var(--_control-height);
                border-radius: var(--_control-radius);
                border: none;
                background-color: color-mix(in srgb, var(--_control-neutral) var(--_control-bg-amount), transparent);
                color: var(--primary-text-color);
                -webkit-appearance: none;
                -moz-appearance: none;
                appearance: none;
                padding: 0 40px 0 12px;
                font-family: var(--_font-family);
                font-size: var(--_font-size-m);
                outline: none;
                cursor: pointer;
                transition: background-color var(--animation-duration, 250ms);
            }
            .sound-select option {
                background-color: var(--card-background-color, #fff);
                color: var(--primary-text-color);
            }
            .sound-select::-ms-expand { display: none; }
            @media (hover: hover) {
                .sound-select:hover { --_control-bg-amount: var(--_control-hover-amount); }
            }
            .sound-select:focus-visible { box-shadow: 0 0 0 2px var(--_focus-color); }
            .control-row .select-arrow {
                position: absolute;
                right: 10px;
                pointer-events: none;
                color: var(--secondary-text-color);
            }
            .warning-msg { background-color: var(--warning-color, #ffa600); }
            @media (prefers-reduced-motion: reduce) {
                * {
                    animation-duration: 0.01ms !important;
                    transition-duration: 0.01ms !important;
                }
            }
            :host { --hatch-white-light-color: rgb(255, 206, 84); }
            @media (prefers-color-scheme: dark) { :host { --hatch-white-light-color: rgb(255, 206, 84); } }
            @media (prefers-color-scheme: light) { :host { --hatch-white-light-color: rgb(255, 152, 0); } }
            /* Each line of scene buttons is one Sections grid row (56px), with
               the grid's 8px gap between lines, like the other control rows. */
            .scene-buttons {
                display: grid;
                grid-template-columns: repeat(var(--scenes-per-row, 4), 1fr);
                grid-auto-rows: 56px;
                align-items: center;
                column-gap: var(--_control-gap);
                row-gap: 8px;
                width: 100%;
                box-sizing: border-box;
            }
            .control-row.scenes {
                align-items: flex-start;
            }
            .control-row.scenes > ha-icon {
                margin-top: 16px;
            }
            .toggle-control {
                justify-content: space-between;
            }
            .toggle-label {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .toggle-label ha-icon {
                color: var(--secondary-text-color);
            }
            .toggle-label span {
                color: var(--primary-text-color);
                font-size: var(--_font-size-l);
            }
            .toggle-switch {
                --_switch-color: var(--_control-neutral);
                --_switch-padding: 3px;
                --_thumb-size: calc(var(--_control-height) - 2 * var(--_switch-padding));
                position: relative;
                width: calc(var(--_control-height) * 1.5);
                height: var(--_control-height);
                box-sizing: border-box;
                padding: var(--_switch-padding);
                background-color: color-mix(in srgb, var(--_switch-color) var(--_control-bg-amount), transparent);
                border-radius: var(--_control-radius);
                cursor: pointer;
                transition: background-color var(--animation-duration, 250ms) ease-in-out;
                flex-shrink: 0;
                -webkit-tap-highlight-color: transparent;
            }
            .toggle-switch.locked {
                --_switch-color: var(--hatch-switch-on-color, var(--primary-color));
            }
            .toggle-switch:focus { outline: none; }
            .toggle-switch:focus-visible { box-shadow: 0 0 0 2px var(--_switch-color); }
            .toggle-thumb {
                position: relative;
                width: var(--_thumb-size);
                height: var(--_thumb-size);
                background-color: var(--_switch-color);
                border-radius: calc(var(--_control-radius) - var(--_switch-padding));
                display: grid;
                place-items: center;
                transition: transform var(--animation-duration, 250ms) ease-in-out, background-color var(--animation-duration, 250ms);
                color: var(--_on-color-text);
            }
            .toggle-thumb ha-icon {
                color: inherit;
                --mdc-icon-size: 22px;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
            .toggle-switch.locked .toggle-thumb {
                transform: translateX(calc(var(--_control-height) * 1.5 - var(--_thumb-size) - 2 * var(--_switch-padding)));
            }
            .battery-indicator {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: var(--_font-size-s);
                transition: color 0.2s;
            }
            .battery-indicator ha-icon {
                --mdc-icon-size: 20px;
            }
            .battery-percent {
                font-weight: var(--_font-weight-medium);
                font-size: var(--_font-size-m);
            }
            /* A Hatch on the ESPHome firmware: favorites, next schedule and
               the schedules dialog. */
            .hf-muted {
                color: var(--secondary-text-color);
                font-size: var(--_font-size-m);
            }
            .hf-pad { padding: 12px 4px; }
            .hf-chips {
                flex: 1;
                min-width: 0;
                display: flex;
                align-items: center;
                gap: var(--_control-gap);
                overflow-x: auto;
                scrollbar-width: none;
                -webkit-overflow-scrolling: touch;
            }
            .hf-chips::-webkit-scrollbar { display: none; }
            /* Chips share the row like the other buttons; when they don't fit, the row scrolls. */
            .action-button.hf-chip {
                flex: 1 0 auto;
                min-width: 72px;
                white-space: nowrap;
            }
            .hf-schedule-text {
                flex: 1;
                min-width: 0;
                display: flex;
                flex-direction: column;
                justify-content: center;
            }
            .hf-schedule-title, .hf-schedule-sub {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .hf-schedule-title {
                color: var(--primary-text-color);
                font-size: var(--_font-size-m);
                font-weight: var(--_font-weight-medium);
            }
            .hf-schedule-sub {
                color: var(--secondary-text-color);
                font-size: var(--_font-size-s);
            }
            .hf-schedule-buttons {
                display: flex;
                gap: var(--_control-gap);
                flex-shrink: 0;
            }
            .hf-schedule-buttons .action-button { flex: 0 0 auto; }
            .expanded-controls { container-type: inline-size; }
            /* Narrow cards keep Edit; Skip and Start now are in the dialog. */
            @container (max-width: 300px) {
                .hf-schedule .hf-optional { display: none; }
            }
            .hf-favorites .hf-chip { -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
            .hf-tabs {
                flex: 1;
                display: flex;
                gap: 6px;
            }
            .hf-tabs .action-button { flex: 0 0 auto; }
            .hf-swatch {
                width: 14px;
                height: 14px;
                border-radius: 50%;
                flex-shrink: 0;
                box-shadow: inset 0 0 0 1px var(--divider-color, rgba(0, 0, 0, 0.2));
            }
            .hf-fav-name { font-size: var(--_font-size-l); }
            .hf-sound { font-weight: var(--_font-weight-medium); color: var(--primary-text-color); }
            .hf-dialog-inner:focus { outline: none; }
            .hf-next {
                display: flex;
                align-items: center;
                gap: var(--_control-gap);
                padding: 8px 12px;
                border-radius: var(--_control-radius);
                background-color: color-mix(in srgb, var(--_control-neutral) var(--_control-bg-amount), transparent);
            }
            .hf-next .hf-schedule-text { font-size: var(--_font-size-m); }
            .hf-next .action-button { flex: 0 0 auto; }
            .hf-dialog {
                width: min(440px, calc(100vw - 32px));
                max-height: min(86vh, 760px);
                padding: 0;
                border: none;
                border-radius: var(--ha-dialog-border-radius, 24px);
                background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
                color: var(--primary-text-color);
                font-family: var(--_font-family);
                box-shadow: var(--ha-box-shadow-l, 0 8px 32px rgba(0, 0, 0, 0.3));
                overflow: auto;
            }
            .hf-dialog::backdrop { background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32)); }
            .hf-dialog-inner {
                display: flex;
                flex-direction: column;
                gap: 12px;
                padding: 12px 16px 16px;
            }
            .hf-head {
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .hf-title {
                flex: 1;
                font-size: var(--ha-font-size-xl, 20px);
                font-weight: var(--_font-weight-normal);
            }
            .action-button.hf-plain { background: none; }
            .hf-message {
                padding: 8px 12px;
                border-radius: var(--_control-radius);
                background: color-mix(in srgb, var(--success-color, #43a047) 15%, transparent);
                font-size: var(--_font-size-m);
            }
            .hf-message.error { background: color-mix(in srgb, var(--error-color, #db4437) 15%, transparent); }
            .hf-list {
                display: flex;
                flex-direction: column;
            }
            .hf-sched {
                display: flex;
                align-items: center;
                gap: 12px;
                border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
            }
            .hf-sched:last-child { border-bottom: none; }
            .hf-sched.off .hf-sched-time { color: var(--secondary-text-color); }
            .hf-sched-main {
                flex: 1;
                min-width: 0;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 2px;
                padding: 10px 4px;
                background: none;
                border: none;
                color: inherit;
                font: inherit;
                text-align: left;
                cursor: pointer;
            }
            .hf-sched-time { font-size: var(--ha-font-size-xl, 20px); }
            .hf-sched-sub {
                color: var(--secondary-text-color);
                font-size: var(--_font-size-m);
            }
            .hf-actions {
                display: flex;
                gap: var(--_control-gap);
            }
            .hf-foot {
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding-top: 8px;
                border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
            }
            .hf-foot-row {
                display: flex;
                align-items: center;
                gap: var(--_control-gap);
            }
            .hf-foot-row > span { flex: 1; }
            .hf-foot-row .action-button { flex: 0 0 auto; }
            .hf-foot a { color: var(--primary-color); }
            .hf-form {
                display: flex;
                flex-direction: column;
                gap: 14px;
            }
            .hf-field {
                display: flex;
                flex-direction: column;
                gap: 6px;
                font-size: var(--_font-size-m);
                color: var(--secondary-text-color);
            }
            .hf-two {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 12px;
            }
            .hf-input {
                height: var(--_control-height);
                box-sizing: border-box;
                width: 100%;
                padding: 0 12px;
                border: none;
                border-radius: var(--_control-radius);
                background-color: color-mix(in srgb, var(--_control-neutral) var(--_control-bg-amount), transparent);
                color: var(--primary-text-color);
                font-family: var(--_font-family);
                font-size: var(--_font-size-l);
                color-scheme: light dark;
            }
            .hf-input:focus-visible { outline: 2px solid var(--_focus-color); }
            select.hf-input {
                -webkit-appearance: none;
                appearance: none;
                padding-right: 40px;
                cursor: pointer;
                background-image:
                    linear-gradient(45deg, transparent 50%, var(--secondary-text-color) 50%),
                    linear-gradient(135deg, var(--secondary-text-color) 50%, transparent 50%);
                background-position: calc(100% - 21px) 50%, calc(100% - 16px) 50%;
                background-size: 5px 5px;
                background-repeat: no-repeat;
            }
            .hf-input option { background-color: var(--card-background-color, #fff); color: var(--primary-text-color); }
            .hf-days {
                display: grid;
                grid-template-columns: repeat(7, 1fr);
                gap: 6px;
            }
            .hf-days .action-button { padding: 0; }
            .hf-light {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .hf-color {
                width: var(--_control-height);
                height: var(--_control-height);
                padding: 0;
                border: none;
                border-radius: var(--_control-radius);
                background: none;
                cursor: pointer;
                flex-shrink: 0;
            }
            .hf-range {
                flex: 1;
                accent-color: var(--primary-color);
            }
            .hf-value {
                min-width: 40px;
                text-align: right;
                color: var(--primary-text-color);
            }
            .hf-check {
                display: flex;
                align-items: center;
                gap: 10px;
                color: var(--primary-text-color);
                font-size: var(--_font-size-m);
                cursor: pointer;
            }
            .hf-check input { width: 18px; height: 18px; accent-color: var(--primary-color); }
        `;
    }
}

class HatchCardEditor extends i$1 {
    static get properties() {
        return {
            hass: {},
            _config: {},
            _expandedSections: { type: Object },
            _searchQuery: { type: String },
            _editingSceneIndex: { type: Number }
        };
    }

    set hass(hass) {
        this._hass = hass;
        this.requestUpdate();
    }

    get hass() {
        return this._hass;
    }

    constructor() {
        super();
        this._expandedSections = {
            basic: true,
            layout: false,
            controls: false,
            device_controls: false,
            advanced: false,
            timer: false,
            scenes: false
        };
        this._searchQuery = "";
        this._editingSceneIndex = null;
    }

    setConfig(config) {
        this._config = { ...config };
    }

    firstUpdated() {
        // In HA 2026.x the lazy-loaded editor components (ha-textfield /
        // ha-input / ha-entity-picker / ha-icon-picker) may not be defined
        // when this editor mounts, leaving un-upgraded empty elements. Force
        // HA to load them, and re-render once whichever text input is defined.
        const tags = ["ha-entity-picker", "ha-textfield", "ha-input", "ha-icon-picker", "ha-form"];
        tags.forEach((t) => { customElements.whenDefined(t).then(() => this.requestUpdate()).catch(() => {}); });
        this._ensureHACommonsLoaded();
        this.requestUpdate();
    }

    _ensureHACommonsLoaded() {
        const needText = !customElements.get("ha-textfield") && !customElements.get("ha-input");
        const needEntity = !customElements.get("ha-entity-picker");
        const needIcon = !customElements.get("ha-icon-picker");
        if (!needText && !needEntity && !needIcon) return;
        try {
            const loader = document.createElement("ha-form");
            loader.style.display = "none";
            loader.schema = [
                { name: "_t", selector: { text: {} } },
                { name: "_n", selector: { number: { min: 0, mode: "box" } } },
                { name: "_e", selector: { entity: {} } },
                { name: "_i", selector: { icon: {} } },
            ];
            loader.data = { _t: "", _n: 0, _e: "", _i: "" };
            loader.hass = this.hass;
            this.shadowRoot?.appendChild(loader);
            setTimeout(() => { try { loader.remove(); } catch (_) {} }, 0);
        } catch (_) {}
    }

    // Render a text/number input using ha-input on HA 2026.4+ (where
    // ha-textfield is a compat shim that can render empty) and ha-textfield on
    // older HA. We branch on the tag rather than using lit's static-html.
    _tf({ id = '', label = '', value = '', type = 'text', min = '', max = '', step = '', helper = '', placeholder = '', change } = {}) {
        const handler = change || ((e) => this._valueChanged(e));
        const v = value ?? '';
        if (customElements.get("ha-input")) {
            return b`<ha-input id="${id}" label="${label}" .value="${v}" type="${type}" min="${min}" max="${max}" step="${step}" hint="${helper}" placeholder="${placeholder}" @input="${handler}" @change="${handler}"></ha-input>`;
        }
        return b`<ha-textfield id="${id}" label="${label}" .value="${v}" type="${type}" min="${min}" max="${max}" step="${step}" helper="${helper}" placeholder="${placeholder}" @input="${handler}" @change="${handler}"></ha-textfield>`;
    }

    // ha-form renders HA's own selectors, so it keeps working as HA replaces
    // its components (mwc-* in 2026.12).
    _form(schema, data = this._config) {
        return b`
            <ha-form
                .hass=${this.hass}
                .data=${data}
                .schema=${schema}
                .computeLabel=${(field) => field.label ?? field.name}
                .computeHelper=${(field) => field.helper}
                @value-changed=${this._formChanged(schema)}
            ></ha-form>
        `;
    }

    _renderSearchInput() {
        const handler = (e) => { this._searchQuery = e.target.value || ''; };
        if (customElements.get("ha-input")) {
            return b`<ha-input class="editor-search" outlined label="Search settings" .value="${this._searchQuery || ''}" @input="${handler}"></ha-input>`;
        }
        return b`<ha-textfield class="editor-search" outlined label="Search settings" .value="${this._searchQuery || ''}" @input="${handler}"></ha-textfield>`;
    }

    updated() {
        this._applySearchFilter();
    }

    _applySearchFilter() {
        const root = this.shadowRoot;
        if (!root) return;
        const q = (this._searchQuery || "").trim().toLowerCase();
        const panels = root.querySelectorAll("ha-expansion-panel");
        panels.forEach((panel) => {
            const body = panel.querySelector(".panel-body");
            if (!body) return;
            let matchCount = 0;
            Array.from(body.children).forEach((el) => {
                const text = this._extractSearchableText(el);
                const matches = !q || text.includes(q);
                el.toggleAttribute("data-search-hidden", !!q && !matches);
                if (matches) matchCount++;
            });
            panel.toggleAttribute("data-search-hidden", !!q && matchCount === 0);
        });
    }

    _extractSearchableText(el) {
        if (!el || el.nodeType !== 1) return "";
        const parts = [];
        const dataText = el.getAttribute && el.getAttribute("data-search-text");
        if (dataText) parts.push(dataText);
        const own = el.getAttribute && el.getAttribute("label");
        if (own) parts.push(own);
        const labelled = el.querySelectorAll ? el.querySelectorAll("[label]") : [];
        labelled.forEach((n) => { const v = n.getAttribute("label"); if (v) parts.push(v); });
        if (el.textContent) parts.push(el.textContent);
        return parts.join(" ").toLowerCase();
    }

    _toggleSection(section) {
        this._expandedSections = {
            ...this._expandedSections,
            [section]: !this._expandedSections[section]
        };
        this.requestUpdate();
    }

    _valueChanged(e) {
        if (!this._config || !this.hass) return;
        const target = e.target;
        const key = target.id || target.configValue || target.getAttribute('key');
        if (!key) return;
        let value;

        if (target.tagName === 'HA-SWITCH') {
            value = target.checked;
        } else if (key === 'volume_presets') {
            value = target.value.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v) && v >= 0 && v <= 1);
            if (value.length === 0) value = null;
        } else if (key === 'timer_presets') {
            value = target.value.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v) && v > 0);
            if (value.length === 0) value = DEFAULT_TIMER_PRESETS;
        } else if (key === 'scenes_per_row') {
            const numValue = parseInt(target.value);
            value = (!isNaN(numValue) && numValue >= 1 && numValue <= 8) ? numValue : 4;
        } else if (key === 'controls_order') {
            value = target.value.split(',').map(v => v.trim()).filter(v => v);
            if (value.length === 0) value = undefined;
        } else {
            value = target.value;
        }

        const newConfig = { ...this._config };
        this._applyConfigValue(newConfig, key, value);
        this._fireConfigChanged(newConfig);
    }

    // ha-form sends its whole data object; only the fields in its schema change.
    _formChanged(schema) {
        return (e) => {
            if (!this._config || !this.hass) return;
            const data = e.detail?.value || {};
            const newConfig = { ...this._config };
            for (const field of schema) {
                if (!field.name) continue;
                this._applyConfigValue(newConfig, field.name, data[field.name]);
            }
            this._fireConfigChanged(newConfig);
        };
    }

    // Defaults are left out of the YAML so saved configs stay minimal.
    _configDefaults(config) {
        return {
            background_mode: 'full',
            layout: 'horizontal',
            show_volume_buttons: true,
            show_volume_slider: false,
            show_sound_control: false,
            show_brightness_control: false,
            show_timer: false,
            show_scenes: false,
            show_schedule: false,
            show_favorites: false,
            show_expand_button: false,
            show_brightness_when_off: false,
            show_effect_control: false,
            haptic: true,
            volume_click_control: true,
            animation_duration: 250,
            volume_step: 0.01,
            secondary_info: 'Volume {volume}%',
            timer_source: 'auto',
            timer_presets: DEFAULT_TIMER_PRESETS,
            timer_step: DEFAULT_TIMER_STEP,
            timer_end_actions: defaultTimerEndActions(!!config.light_entity),
            scenes_per_row: 4,
            show_toddler_lock: false,
            show_clock_brightness: false,
            show_time: false,
            show_battery_indicator: false,
            show_battery_percentage: true,
            controls_order: DEFAULT_CONTROLS_ORDER,
        };
    }

    _applyConfigValue(newConfig, key, value) {
        const booleanFieldsWithTrueDefaults = [
            'show_volume_buttons',
            'haptic',
            'volume_click_control',
            'show_battery_percentage'
        ];
        if (booleanFieldsWithTrueDefaults.includes(key)) {
            if (value === true || value === undefined) delete newConfig[key];
            else newConfig[key] = value;
            return;
        }
        const defaults = this._configDefaults(newConfig);
        let same = defaults[key] !== undefined && JSON.stringify(value) === JSON.stringify(defaults[key]);
        if (key === 'timer_end_actions' && Array.isArray(value)) {
            same = JSON.stringify([...value].sort()) === JSON.stringify([...defaults.timer_end_actions].sort());
        }
        if (same || value === null || value === '' || value === undefined) {
            delete newConfig[key];
        } else {
            newConfig[key] = value;
        }
    }

    // Old timer options do nothing since v2.0.0; they are dropped on the next save.
    _legacyOptions(config) {
        const keys = Object.keys(config || {}).filter(isLegacyOption);
        if (typeof config?.timer_entity === 'string' && config.timer_entity.startsWith('input_text.')) keys.push('timer_entity');
        return keys;
    }

    _fireConfigChanged(newConfig) {
        for (const key of this._legacyOptions(newConfig)) delete newConfig[key];
        this.dispatchEvent(new CustomEvent("config-changed", {
            detail: { config: newConfig },
            bubbles: true,
            composed: true,
        }));
    }

    _addScene() {
        const newConfig = { ...this._config };
        if (!newConfig.scenes) newConfig.scenes = [];
        newConfig.scenes = [...newConfig.scenes, { name: `Scene ${newConfig.scenes.length + 1}` }];
        this._editingSceneIndex = newConfig.scenes.length - 1;
        this._fireConfigChanged(newConfig);
    }

    _editScene(index) { 
        this._editingSceneIndex = index; 
    }

    _deleteScene(index) {
        const newConfig = { ...this._config };
        newConfig.scenes = newConfig.scenes.filter((_, i) => i !== index);
        if (this._editingSceneIndex === index) this._editingSceneIndex = null;
        this._fireConfigChanged(newConfig);
    }

    _updateScene(e, index, field) {
        const target = e.target;
        let value;
        if (target.tagName === 'HA-SWITCH') value = target.checked;
        else if (target.tagName === 'HA-ICON-PICKER' || target.tagName === 'HA-ENTITY-PICKER') value = e.detail?.value || '';
        else value = target.value;

        if (field === 'color') value = parseColorInput(value);
        else if (field === 'brightness' || field === 'volume' || field === 'transition') {
            const numValue = parseInt(value);
            value = (String(value ?? '').trim() === '' || isNaN(numValue)) ? null : (numValue >= 0 ? numValue : null);
        }
        this._setSceneValue(index, field, value);
    }

    _setSceneValue(index, field, value) {
        const newConfig = { ...this._config };
        const newScenes = structuredClone(this._config.scenes || []);
        const sceneToUpdate = newScenes[index];
        if (!sceneToUpdate) return;

        const isMeaningful = value !== null && value !== undefined && value !== '';
        if (isMeaningful) sceneToUpdate[field] = value;
        else delete sceneToUpdate[field];

        const defaultSceneValues = { turn_off_light: false, turn_off_media: false };
        if (defaultSceneValues[field] !== undefined && sceneToUpdate[field] === defaultSceneValues[field]) {
            delete sceneToUpdate[field];
        }

        newConfig.scenes = newScenes;
        this._fireConfigChanged(newConfig);
    }

    render() {
        if (!this.hass) return b`<div>Loading...</div>`;
        if (!this._config) return b`<div>No configuration</div>`;

        const hasLight = !!this._config.light_entity;
        const sceneSoundSource = soundSourceFor(this._config, this.hass);
        const baseSoundModes = sceneSoundSource ? sceneSoundSource.options : [];

        const basicSchema = [
            {
                name: "name",
                label: "Name (Optional)",
                selector: { text: {} }
            },
            {
                name: "media_player_entity",
                label: "Media Player Entity (Required)",
                selector: { entity: { domain: "media_player" } },
                required: true
            },
            {
                name: "light_entity",
                label: "Light Entity (Optional)",
                selector: { entity: { domain: "light" } }
            },
            {
                name: "sound_entity",
                label: "Sound Entity (Optional)",
                helper: "A select with the sounds, for speakers without sound modes, such as a Hatch on the ESPHome firmware.",
                selector: { entity: { domain: ["select", "input_select"] } }
            },
            {
                name: "icon",
                label: "Default Icon (Optional)",
                selector: { icon: { placeholder: "mdi:speaker" } }
            },
            {
                name: "user_photo",
                label: "User Photo URL (Optional)",
                selector: { text: { type: "url" } }
            }
        ];

        const deviceControlsSchema = [];
        if (this._config.show_toddler_lock) {
            deviceControlsSchema.push({
                name: "toddler_lock_entity",
                label: "Toddler Lock Entity",
                selector: { entity: { domain: "switch" } }
            });
        }
        if (hasLight && this._config.show_clock_brightness) {
            deviceControlsSchema.push({
                name: "clock_brightness_entity",
                label: "Clock Brightness Entity",
                selector: { entity: { domain: "light" } }
            });
        }
        if (this._config.show_time) {
            deviceControlsSchema.push({
                name: "time_entity",
                label: "Time Entity (input_datetime)",
                selector: { entity: { domain: "input_datetime" } }
            });
            deviceControlsSchema.push({
                name: "time_name",
                label: "Time Label (Optional)",
                selector: { text: {} }
            });
        }
        if (this._config.show_battery_indicator) {
            deviceControlsSchema.push(
                { name: "battery_level_entity", label: "Battery Level Entity", selector: { entity: {} } },
                { name: "charging_status_entity", label: "Charging Status Entity", selector: { entity: {} } }
            );
        }

        const layoutSchema = [
            {
                name: "layout",
                required: true,
                label: "Layout",
                selector: { select: { mode: "dropdown", options: [
                    { value: "horizontal", label: "Horizontal" },
                    { value: "vertical", label: "Vertical" },
                ] } },
            },
            ...(hasLight ? [{
                name: "background_mode",
                required: true,
                label: "Background Mode",
                selector: { select: { mode: "dropdown", options: [
                    { value: "none", label: "None" },
                    { value: "full", label: "Full Color" },
                    { value: "volume", label: "Volume Fill" },
                ] } },
            }] : []),
        ];

        const timerIntegration = findTimerIntegration(this.hass);
        const timerSource = this._config.timer_source || 'auto';
        const helperProblem = timerEntityProblem(this._config.timer_entity, this.hass);
        const validHelper = !!this._config.timer_entity && !helperProblem;
        const firmware = findHatchFirmware(this.hass, this._config.media_player_entity, this._config.esphome_device);
        const deviceTimer = !!(firmware.node && firmware.parts.turns_off);
        const usesHelper = timerSource === 'entity' || (timerSource === 'auto' && validHelper);
        const usesDevice = timerSource === 'device' || (timerSource === 'auto' && !validHelper && !timerIntegration && deviceTimer);
        const showEndActions = !usesHelper && !usesDevice && (!!timerIntegration || timerSource === 'integration');
        const endActions = normalizeTimerEndActions(this._config.timer_end_actions, hasLight);
        const endLightColor = Array.isArray(this._config.timer_end_light_color)
            ? this._config.timer_end_light_color
            : (typeof this._config.timer_end_light_color === 'string' ? parseColorInput(this._config.timer_end_light_color) : undefined);
        const legacyOptions = this._legacyOptions(this._config);

        const timerSourceSchema = [
            {
                name: "timer_source",
                required: true,
                label: "Timer source",
                helper: "Auto uses the timer helper if you pick one, otherwise the Simple Timer Card integration, otherwise the Hatch's own timer (ESPHome firmware).",
                selector: { select: { mode: "dropdown", options: [
                    { value: "auto", label: "Auto" },
                    { value: "integration", label: "Simple Timer Card integration" },
                    { value: "entity", label: "Timer helper" },
                    ...(deviceTimer || timerSource === 'device' ? [{ value: "device", label: "The Hatch's own timer (ESPHome firmware)" }] : []),
                ] } },
            },
            ...(timerSource !== 'integration' && timerSource !== 'device' ? [{
                name: "timer_entity",
                label: "Timer helper (Optional)",
                selector: { entity: { domain: "timer" } },
            }] : []),
        ];

        const timerEndSchema = [
            {
                name: "timer_end_actions",
                label: "When the timer ends",
                selector: { select: { multiple: true, mode: "list", options: [
                    ...(hasLight ? [{ value: "turn_off_light", label: "Turn off the light" }] : []),
                    { value: "stop_sound", label: "Stop the sound" },
                    ...(hasLight ? [{ value: "set_light_color", label: "Set the light color" }] : []),
                    { value: "set_volume", label: "Set the volume" },
                ] } },
            },
            ...(hasLight && endActions.includes('set_light_color') ? [
                { name: "timer_end_light_color", label: "Light color", selector: { color_rgb: {} } },
                { name: "timer_end_brightness", label: "Light brightness (Optional)", selector: { number: { min: 1, max: 100, mode: "slider", unit_of_measurement: "%" } } },
            ] : []),
            ...(endActions.includes('set_volume') ? [
                { name: "timer_end_volume", label: "Volume", selector: { number: { min: 0, max: 100, mode: "slider", unit_of_measurement: "%" } } },
            ] : []),
            {
                name: "timer_step",
                label: "Minutes for the + and − buttons",
                selector: { number: { min: 1, max: 120, mode: "box" } },
            },
        ];

        const panel = (key, title, icon, content) => {
            const isSearching = !!(this._searchQuery && this._searchQuery.trim());
            const expanded = isSearching ? true : !!this._expandedSections?.[key];
            return b`
                <ha-expansion-panel
                    outlined
                    ?expanded=${expanded}
                    @expanded-changed=${(e) => { this._expandedSections = { ...(this._expandedSections || {}), [key]: !!e.detail?.expanded }; }}
                >
                    <div slot="header" class="panel-header">
                        <ha-icon class="panel-header-icon" icon=${icon}></ha-icon>
                        <span class="panel-header-label">${title}</span>
                    </div>
                    <div class="panel-body">${content}</div>
                </ha-expansion-panel>
            `;
        };

        const basicContent = b`
            <div class="form-block" data-search-text="name media player entity light entity sound entity select default icon user photo url">
                ${this._form(basicSchema)}
            </div>
        `;

        const layoutContent = b`
            ${this._form(layoutSchema, {
                layout: this._config.layout || 'horizontal',
                ...(hasLight ? { background_mode: this._config.background_mode || 'full' } : {}),
            })}
            ${this._tf({ id: 'secondary_info', label: 'Secondary Info (Optional)', value: this._config?.secondary_info !== undefined ? this._config.secondary_info : 'Volume {volume}%', helper: `Placeholders: {volume}, {sound}, {favorite}, {brightness}${firmware.found ? ', {next_schedule}, {turns_off}' : ''}` })}
            ${this._tf({ id: 'controls_order', label: 'Expanded Controls Order (Optional)', value: (this._config?.controls_order || DEFAULT_CONTROLS_ORDER).join(', '), helper: 'Comma-separated list of control keys.' })}
        `;

        const controlsContent = b`
            <div class="switches">
                <label class="switch-wrapper"><ha-switch id="show_volume_buttons" .checked="${this._config?.show_volume_buttons !== false}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Volume Buttons</span></div></label>
                <label class="switch-wrapper"><ha-switch id="show_volume_slider" .checked="${this._config?.show_volume_slider === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Volume Slider</span></div></label>
                <label class="switch-wrapper"><ha-switch id="show_expand_button" .checked="${this._config?.show_expand_button === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Expand Button</span><div class="switch-description">Hide controls behind a toggle button</div></div></label>
                <label class="switch-wrapper"><ha-switch id="show_sound_control" .checked="${this._config?.show_sound_control === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Sound Control</span></div></label>
                ${hasLight ? b`
                    <label class="switch-wrapper"><ha-switch id="show_brightness_control" .checked="${this._config?.show_brightness_control === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Brightness Control</span></div></label>
                    <label class="switch-wrapper"><ha-switch id="show_brightness_when_off" .checked="${this._config?.show_brightness_when_off === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Brightness When Off</span></div></label>
                    <label class="switch-wrapper"><ha-switch id="show_effect_control" .checked="${this._config?.show_effect_control === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Effect Control</span><div class="switch-description">For lights that have effects</div></div></label>
                ` : ''}
                <label class="switch-wrapper"><ha-switch id="show_timer" .checked="${this._config?.show_timer === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Timer Control</span></div></label>
                <label class="switch-wrapper"><ha-switch id="show_scenes" .checked="${this._config?.show_scenes === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Scene Control</span></div></label>
                ${firmware.found || this._config.show_schedule || this._config.show_favorites ? b`
                    <label class="switch-wrapper"><ha-switch id="show_schedule" .checked="${this._config?.show_schedule === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Next Schedule</span><div class="switch-description">Skip, start now and edit the Hatch's schedules (ESPHome firmware)</div></div></label>
                    <label class="switch-wrapper"><ha-switch id="show_favorites" .checked="${this._config?.show_favorites === true}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Favorites</span><div class="switch-description">The Hatch's touch-ring favorites (ESPHome firmware)</div></div></label>
                ` : ''}
            </div>
            ${(firmware.found && !firmware.node && firmware.nodes.length > 1) || this._config.esphome_device ? b`
                ${this._tf({ id: 'esphome_device', label: 'ESPHome device name', value: this._config.esphome_device || '', helper: `The name in the Hatch's actions, such as ${firmware.nodes[0] || 'hatch_a1b2c3'} in esphome.${firmware.nodes[0] || 'hatch_a1b2c3'}_hatch_request. Found: ${firmware.nodes.join(', ') || 'none'}.` })}
            ` : ''}
        `;

        const deviceControlsContent = b`
            <label class="switch-wrapper"><ha-switch id="show_toddler_lock" .checked="${this._config?.show_toddler_lock}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Toddler Lock</span></div></label>
            ${hasLight ? b`
                <label class="switch-wrapper"><ha-switch id="show_clock_brightness" .checked="${this._config?.show_clock_brightness}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Clock Brightness</span></div></label>
            ` : ''}
            <label class="switch-wrapper"><ha-switch id="show_time" .checked="${this._config?.show_time}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Time Selector</span><div class="switch-description">Pick and edit an input_datetime time helper</div></div></label>
            <label class="switch-wrapper"><ha-switch id="show_battery_indicator" .checked="${this._config?.show_battery_indicator}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Show Battery Indicator</span></div></label>
            ${this._config.show_battery_indicator ? b`
                <label class="switch-wrapper">
                    <ha-switch id="show_battery_percentage" .checked="${this._config?.show_battery_percentage !== false}" @change="${this._valueChanged}"></ha-switch>
                    <div class="switch-label"><span>Show Battery Percentage</span></div>
                </label>
            ` : ''}
            ${deviceControlsSchema.length > 0 ? b`
                <div class="form-block" data-search-text="toddler lock entity clock brightness entity time entity input_datetime time label battery level charging status">
                    ${this._form(deviceControlsSchema)}
                </div>
            ` : ''}
        `;

        const advancedContent = b`
            <label class="switch-wrapper"><ha-switch id="haptic" .checked="${this._config?.haptic !== false}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Haptic Feedback</span></div></label>
            ${hasLight ? b`
                <label class="switch-wrapper"><ha-switch id="volume_click_control" .checked="${this._config?.volume_click_control !== false}" @change="${this._valueChanged}"></ha-switch><div class="switch-label"><span>Volume Click Control</span><div class="switch-description">Click on card background to set volume</div></div></label>
            ` : ''}
            ${this._tf({ id: 'volume_presets', label: 'Volume Presets (Optional)', value: this._config?.volume_presets ? this._config.volume_presets.join(', ') : '', helper: 'Comma-separated values (0.0-1.0): 0.2, 0.5, 0.8' })}
            ${this._tf({ id: 'volume_step', label: 'Volume Step', type: 'number', min: '0.01', max: '0.5', step: '0.01', value: this._config?.volume_step || 0.01, helper: 'Volume change per button press' })}
            ${this._tf({ id: 'animation_duration', label: 'Animation Duration (ms)', type: 'number', min: '0', max: '1000', step: '50', value: this._config?.animation_duration || 250 })}
        `;

        const timerContent = b`
            ${!timerIntegration ? b`
                <div class="note" data-search-text="timer simple timer card integration">
                    ${timerSource === 'integration' ? b`<b>The Simple Timer Card integration is not installed.</b> ` : ''}
                    Install the <a href="${STC_URL}" target="_blank" rel="noopener noreferrer">Simple Timer Card integration</a>
                    to turn off the light or stop the sound when the timer ends, without an automation.
                </div>
            ` : ''}
            ${helperProblem ? b`<div class="note warning" data-search-text="timer entity">${helperProblem}</div>` : ''}
            ${legacyOptions.length ? b`
                <div class="note warning" data-search-text="timer old options">
                    These old options do nothing and are removed when you save: ${legacyOptions.join(', ')}.
                </div>
            ` : ''}
            <div class="form-block" data-search-text="timer source integration timer helper entity">
                ${this._form(timerSourceSchema, { timer_source: timerSource, timer_entity: this._config.timer_entity })}
            </div>
            ${this._tf({ id: 'timer_presets', label: 'Timer Presets (minutes)', value: (this._config.timer_presets || DEFAULT_TIMER_PRESETS).join(', '), helper: 'Comma-separated values in minutes' })}
            ${usesHelper ? b`
                <div class="note" data-search-text="timer helper automation">
                    With a timer helper, the card starts and cancels the timer. To do something when it ends, use an automation on <code>timer.finished</code>.
                </div>
            ` : ''}
            ${usesDevice ? b`
                <div class="note" data-search-text="timer hatch own timer esphome device">
                    The Hatch's own timer turns everything off when it ends, even if Home Assistant or the Wi-Fi is down. End actions don't apply.
                </div>
            ` : ''}
            ${showEndActions ? b`
                <div class="form-block" data-search-text="timer end actions turn off light stop sound color volume step">
                    ${this._form(timerEndSchema, {
                        timer_end_actions: endActions,
                        timer_end_light_color: endLightColor || undefined,
                        timer_end_brightness: this._config.timer_end_brightness,
                        timer_end_volume: this._config.timer_end_volume,
                        timer_step: this._config.timer_step ?? DEFAULT_TIMER_STEP,
                    })}
                </div>
                ${hasLight && endActions.includes('set_light_color') && endActions.includes('turn_off_light') ? b`
                    <div class="note" data-search-text="timer light color">The light turns to the color; it isn't turned off.</div>
                ` : ''}
            ` : ''}
        `;

        const scenesContent = b`
            ${this._tf({ id: 'scenes_per_row', label: 'Scenes Per Row', type: 'number', min: '1', max: '8', value: this._config?.scenes_per_row || 4, helper: 'Number of scene buttons per row' })}
            <div class="subsection-title">Scenes</div>
            ${this._config?.scenes && this._config.scenes.length > 0 ? b`
                <div class="scene-list">
                    ${this._config.scenes.map((scene, index) => {
                        const configuredSceneSound = scene.sound_mode;
                        const sceneSoundModes = [...baseSoundModes];
                        if (configuredSceneSound && !sceneSoundModes.includes(configuredSceneSound)) sceneSoundModes.unshift(configuredSceneSound);
                        return b`
                        <div class="scene-item">
                            <div class="scene-summary" @click="${() => this._editScene(index)}">
                                <ha-icon icon="${scene.icon || 'mdi:palette'}"></ha-icon>
                                <span>${scene.name || `Scene ${index + 1}`}</span>
                                <ha-icon icon="mdi:delete" class="delete-icon" @click="${(e) => { e.stopPropagation(); this._deleteScene(index); }}"></ha-icon>
                            </div>
                            ${this._editingSceneIndex === index ? b`
                                <div class="scene-edit">
                                    ${this._tf({ label: 'Name', value: scene.name || '', placeholder: 'Scene name', change: (e) => this._updateScene(e, index, 'name') })}
                                    <ha-icon-picker label="Icon" .value="${scene.icon || ''}" @value-changed="${(e) => this._updateScene(e, index, 'icon')}" .placeholder="${'mdi:palette'}"></ha-icon-picker>
                                    <div class="subsection-title">Option 1: Activate HA Scene or Script</div>
                                    <ha-entity-picker .hass=${this.hass} .value=${scene.entity_id} @value-changed=${(e) => this._updateScene(e, index, 'entity_id')} label="Scene or Script Entity (Optional)" .includeDomains=${["scene", "script"]}></ha-entity-picker>
                                    ${scene.entity_id?.startsWith('script.') ? '' : this._tf({ label: 'Transition (seconds)', type: 'number', min: '0', value: scene.transition ?? '', change: (e) => this._updateScene(e, index, 'transition') })}
                                    <div class="subsection-title">Option 2: Manual Controls</div>
                                    <div class="manual-controls ${scene.entity_id ? 'disabled' : ''}">
                                        ${hasLight ? b`
                                            <label class="switch-wrapper"><ha-switch .checked="${scene.turn_off_light === true}" @change="${(e) => this._updateScene(e, index, 'turn_off_light')}"></ha-switch><div class="switch-label"><span>Turn Off Light</span></div></label>
                                        ` : ''}
                                        <label class="switch-wrapper"><ha-switch .checked="${scene.turn_off_media === true}" @change="${(e) => this._updateScene(e, index, 'turn_off_media')}"></ha-switch><div class="switch-label"><span>Turn Off Media</span></div></label>
                                        ${hasLight ? b`
                                            ${this._tf({ label: 'Color', value: scene.color ? getColorNameFromRgb(scene.color) : '', helper: 'Color name or RGB (255,255,255)', change: (e) => this._updateScene(e, index, 'color') })}
                                            ${this._tf({ label: 'Brightness (%)', type: 'number', min: '1', max: '100', value: scene.brightness ?? '', change: (e) => this._updateScene(e, index, 'brightness') })}
                                        ` : ''}
                                        ${baseSoundModes.length > 0 ? b`
                                            <ha-form
                                                .hass=${this.hass}
                                                .data=${{ sound_mode: scene.sound_mode || '' }}
                                                .schema=${[{ name: 'sound_mode', label: 'Sound', selector: { select: { mode: 'dropdown', options: sceneSoundModes.map((m) => ({ value: m, label: sceneSoundSource?.readable && soundGroup(m) ? `${soundGroup(m).label}: ${formatSoundName(m)}` : soundDisplayName(sceneSoundSource, m) })) } } }]}
                                                .computeLabel=${(field) => field.label}
                                                @value-changed=${(e) => this._setSceneValue(index, 'sound_mode', e.detail?.value?.sound_mode || null)}
                                            ></ha-form>
                                        ` : ''}
                                        ${this._tf({ label: 'Volume (%)', type: 'number', min: '0', max: '100', value: scene.volume ?? '', change: (e) => this._updateScene(e, index, 'volume') })}
                                    </div>
                                    <button class="done-button" @click="${() => this._editingSceneIndex = null}">Done</button>
                                </div>
                            ` : ''}
                        </div>
                        `})}
                </div>
            ` : b`<div class="no-scenes">No scenes configured</div>`}
            <button class="add-scene-button" @click="${this._addScene}"><ha-icon icon="mdi:plus"></ha-icon>Add Scene</button>
        `;

        return b`
            <div class="editor-toolbar">
                ${this._renderSearchInput()}
            </div>
            <div class="card-config">
                ${panel('basic', 'Basic Configuration', 'mdi:tune', basicContent)}
                ${panel('layout', 'Layout Options', 'mdi:view-dashboard-outline', layoutContent)}
                ${panel('controls', 'Control Visibility', 'mdi:toggle-switch-outline', controlsContent)}
                ${panel('device_controls', 'Device-Specific Controls', 'mdi:devices', deviceControlsContent)}
                ${panel('advanced', 'Advanced Options', 'mdi:cog-outline', advancedContent)}
                ${panel('timer', 'Timer', 'mdi:timer-outline', timerContent)}
                ${panel('scenes', 'Scene Control', 'mdi:palette', scenesContent)}
            </div>
        `;
    }

    static get styles() {
        return i$4`
            .card-config { display: flex; flex-direction: column; gap: 8px; }
            .editor-toolbar { padding: 4px 0 8px; }
            .editor-search { width: 100%; }
            [data-search-hidden] { display: none !important; }
            ha-expansion-panel {
                --expansion-panel-summary-padding: 0 16px;
                --expansion-panel-content-padding: 0;
                border: 1px solid var(--divider-color);
                border-radius: 8px;
                background: var(--card-background-color);
                overflow: hidden;
            }
            .panel-header { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 0; }
            .panel-header-icon { --mdc-icon-size: 20px; color: var(--secondary-text-color); flex-shrink: 0; }
            .panel-header-label { font-size: 14px; font-weight: 500; color: var(--primary-text-color); flex: 1; min-width: 0; }
            .panel-body { padding: 8px 16px 16px; display: flex; flex-direction: column; gap: 16px; }
            .form-block { display: flex; flex-direction: column; gap: 16px; }
            @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
            .subsection-title { font-weight: 500; margin-top: 8px; margin-bottom: -8px; color: var(--primary-text-color); font-size: 0.9rem; }
            ha-select, ha-textfield, ha-input, ha-entity-picker, ha-icon-picker { width: 100%; }
            .switches { display: flex; flex-direction: column; gap: 12px; }
            .switch-wrapper { display: flex; align-items: center; gap: 16px; cursor: pointer; padding: 4px 0; }
            .switch-label { display: flex; flex-direction: column; flex: 1; }
            .switch-label span:first-child { font-weight: 500; color: var(--primary-text-color); font-size: 14px; }
            .switch-description { font-size: 12px; color: var(--secondary-text-color); margin-top: 2px; line-height: 1.4; }
            ha-textfield[type="number"], ha-input[type="number"] { width: 100%; }
            .scene-list { display: flex; flex-direction: column; gap: 8px; }
            .scene-item { border: 1px solid var(--divider-color); border-radius: 8px; overflow: hidden; }
            .scene-summary { display: flex; align-items: center; gap: 12px; padding: 12px; cursor: pointer; background: rgba(var(--rgb-primary-text-color), 0.02); transition: background-color 0.1s; }
            .scene-summary:hover { background: rgba(var(--rgb-primary-text-color), 0.06); }
            .scene-summary ha-icon:first-child { color: var(--primary-text-color); }
            .scene-summary span { flex: 1; font-weight: 500; color: var(--primary-text-color); }
            .delete-icon { color: var(--error-color); cursor: pointer; opacity: 0.7; transition: opacity 0.2s; }
            .delete-icon:hover { opacity: 1; }
            .scene-edit { padding: 16px; background: rgba(var(--rgb-primary-text-color), 0.02); display: flex; flex-direction: column; gap: 12px; animation: slideDown 0.2s ease-out; }
            .manual-controls.disabled { opacity: 0.4; pointer-events: none; }
            .no-scenes { text-align: center; color: var(--secondary-text-color); padding: 24px; font-style: italic; }
            .add-scene-button, .done-button { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; border: 2px dashed var(--divider-color); border-radius: 8px; background: transparent; color: var(--primary-text-color); cursor: pointer; transition: all 0.2s; }
            .done-button { border-style: solid; background: var(--primary-color); color: white; }
            .add-scene-button:hover { border-color: var(--primary-color); background: rgba(var(--rgb-primary-color), 0.1); }
            .done-button:hover { opacity: 0.9; }
            .note { font-size: 13px; line-height: 1.4; color: var(--primary-text-color); padding: 8px 12px; border-radius: 8px; background: color-mix(in srgb, var(--info-color, #039be5) 12%, transparent); }
            .note.warning { background: color-mix(in srgb, var(--warning-color, #ffa600) 15%, transparent); }
            .note a { color: var(--primary-color); }
        `;
    }
}

customElements.define("hatch-card", HatchCard);

const registerEditor = () => {
    const isEditorReady = !!(
        customElements.get("ha-entity-picker") || 
        customElements.get("hui-entity-editor") ||
        customElements.get("hui-card-element-editor") ||
        window.customElements.get("ha-form")
    );
    
    if (isEditorReady && !customElements.get("hatch-card-editor")) {
        customElements.define("hatch-card-editor", HatchCardEditor);
    } else if (!isEditorReady) {
        setTimeout(registerEditor, 100);
    }
};

registerEditor();

window.addEventListener("location-changed", () => {
    setTimeout(registerEditor, 100);
});

HatchCard.getConfigElement = function() {
    registerEditor(); 
    
    if (customElements.get("hatch-card-editor")) {
        return document.createElement("hatch-card-editor");
    } else {
        const placeholder = document.createElement("div");
        placeholder.innerHTML = "Loading editor...";
        
        const checkInterval = setInterval(() => {
            if (customElements.get("hatch-card-editor")) {
                clearInterval(checkInterval);
                const editor = document.createElement("hatch-card-editor");
                placeholder.replaceWith(editor);
                if (placeholder._config) {
                    editor.setConfig(placeholder._config);
                }
                if (placeholder._hass) {
                    editor.hass = placeholder._hass;
                }
            }
        }, 100);
        
        const originalSetConfig = placeholder.setConfig;
        placeholder.setConfig = function(config) {
            placeholder._config = config;
            if (originalSetConfig) originalSetConfig.call(placeholder, config);
        };
        
        Object.defineProperty(placeholder, 'hass', {
            set: function(hass) {
                placeholder._hass = hass;
            },
            get: function() {
                return placeholder._hass;
            }
        });
        
        return placeholder;
    }
};

setTimeout(() => {
    window.customCards = window.customCards || [];
    window.customCards.push({
        type: "hatch-card",
        name: "Hatch Card",
        preview: true,
        description: "Sound, light and a sleep timer for any speaker or sound machine. Built for and tested on the Hatch Rest.",
        editor: "hatch-card-editor",
        getEntitySuggestion: (hass, entityId) => {
            if (typeof entityId !== "string") return null;
            if (entityId.split(".")[0] !== "media_player") return null;
            const platform = hass?.entities?.[entityId]?.platform || "";
            if (!/hatch/i.test(platform)) return null;
            return { config: { type: "custom:hatch-card", media_player_entity: entityId } };
        },
    });
}, 0);

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function VS(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var B0={exports:{}},Ku={},z0={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ol=Symbol.for("react.element"),WS=Symbol.for("react.portal"),jS=Symbol.for("react.fragment"),XS=Symbol.for("react.strict_mode"),YS=Symbol.for("react.profiler"),qS=Symbol.for("react.provider"),$S=Symbol.for("react.context"),KS=Symbol.for("react.forward_ref"),ZS=Symbol.for("react.suspense"),QS=Symbol.for("react.memo"),JS=Symbol.for("react.lazy"),ig=Symbol.iterator;function eM(n){return n===null||typeof n!="object"?null:(n=ig&&n[ig]||n["@@iterator"],typeof n=="function"?n:null)}var H0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G0=Object.assign,V0={};function ho(n,e,t){this.props=n,this.context=e,this.refs=V0,this.updater=t||H0}ho.prototype.isReactComponent={};ho.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ho.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function W0(){}W0.prototype=ho.prototype;function Ep(n,e,t){this.props=n,this.context=e,this.refs=V0,this.updater=t||H0}var wp=Ep.prototype=new W0;wp.constructor=Ep;G0(wp,ho.prototype);wp.isPureReactComponent=!0;var rg=Array.isArray,j0=Object.prototype.hasOwnProperty,Tp={current:null},X0={key:!0,ref:!0,__self:!0,__source:!0};function Y0(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)j0.call(e,i)&&!X0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Ol,type:n,key:s,ref:a,props:r,_owner:Tp.current}}function tM(n,e){return{$$typeof:Ol,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Ap(n){return typeof n=="object"&&n!==null&&n.$$typeof===Ol}function nM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var sg=/\/+/g;function _d(n,e){return typeof n=="object"&&n!==null&&n.key!=null?nM(""+n.key):e.toString(36)}function Hc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Ol:case WS:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+_d(a,0):i,rg(r)?(t="",n!=null&&(t=n.replace(sg,"$&/")+"/"),Hc(r,e,t,"",function(c){return c})):r!=null&&(Ap(r)&&(r=tM(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(sg,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",rg(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+_d(s,o);a+=Hc(s,e,t,l,r)}else if(l=eM(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+_d(s,o++),a+=Hc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function ec(n,e,t){if(n==null)return n;var i=[],r=0;return Hc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function iM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Un={current:null},Gc={transition:null},rM={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:Gc,ReactCurrentOwner:Tp};function q0(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:ec,forEach:function(n,e,t){ec(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ec(n,function(){e++}),e},toArray:function(n){return ec(n,function(e){return e})||[]},only:function(n){if(!Ap(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};nt.Component=ho;nt.Fragment=jS;nt.Profiler=YS;nt.PureComponent=Ep;nt.StrictMode=XS;nt.Suspense=ZS;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rM;nt.act=q0;nt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=G0({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Tp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)j0.call(e,l)&&!X0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Ol,type:n.type,key:r,ref:s,props:i,_owner:a}};nt.createContext=function(n){return n={$$typeof:$S,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:qS,_context:n},n.Consumer=n};nt.createElement=Y0;nt.createFactory=function(n){var e=Y0.bind(null,n);return e.type=n,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(n){return{$$typeof:KS,render:n}};nt.isValidElement=Ap;nt.lazy=function(n){return{$$typeof:JS,_payload:{_status:-1,_result:n},_init:iM}};nt.memo=function(n,e){return{$$typeof:QS,type:n,compare:e===void 0?null:e}};nt.startTransition=function(n){var e=Gc.transition;Gc.transition={};try{n()}finally{Gc.transition=e}};nt.unstable_act=q0;nt.useCallback=function(n,e){return Un.current.useCallback(n,e)};nt.useContext=function(n){return Un.current.useContext(n)};nt.useDebugValue=function(){};nt.useDeferredValue=function(n){return Un.current.useDeferredValue(n)};nt.useEffect=function(n,e){return Un.current.useEffect(n,e)};nt.useId=function(){return Un.current.useId()};nt.useImperativeHandle=function(n,e,t){return Un.current.useImperativeHandle(n,e,t)};nt.useInsertionEffect=function(n,e){return Un.current.useInsertionEffect(n,e)};nt.useLayoutEffect=function(n,e){return Un.current.useLayoutEffect(n,e)};nt.useMemo=function(n,e){return Un.current.useMemo(n,e)};nt.useReducer=function(n,e,t){return Un.current.useReducer(n,e,t)};nt.useRef=function(n){return Un.current.useRef(n)};nt.useState=function(n){return Un.current.useState(n)};nt.useSyncExternalStore=function(n,e,t){return Un.current.useSyncExternalStore(n,e,t)};nt.useTransition=function(){return Un.current.useTransition()};nt.version="18.3.1";z0.exports=nt;var Ee=z0.exports;const $0=VS(Ee);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sM=Ee,aM=Symbol.for("react.element"),oM=Symbol.for("react.fragment"),lM=Object.prototype.hasOwnProperty,cM=sM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,uM={key:!0,ref:!0,__self:!0,__source:!0};function K0(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)lM.call(e,i)&&!uM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:aM,type:n,key:s,ref:a,props:r,_owner:cM.current}}Ku.Fragment=oM;Ku.jsx=K0;Ku.jsxs=K0;B0.exports=Ku;var y=B0.exports,Rf={},Z0={exports:{}},hi={},Q0={exports:{}},J0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(H,O){var V=H.length;H.push(O);e:for(;0<V;){var X=V-1>>>1,te=H[X];if(0<r(te,O))H[X]=O,H[V]=te,V=X;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var O=H[0],V=H.pop();if(V!==O){H[0]=V;e:for(var X=0,te=H.length,Le=te>>>1;X<Le;){var $=2*(X+1)-1,le=H[$],ie=$+1,Re=H[ie];if(0>r(le,V))ie<te&&0>r(Re,le)?(H[X]=Re,H[ie]=V,X=ie):(H[X]=le,H[$]=V,X=$);else if(ie<te&&0>r(Re,V))H[X]=Re,H[ie]=V,X=ie;else break e}}return O}function r(H,O){var V=H.sortIndex-O.sortIndex;return V!==0?V:H.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,h=null,f=3,p=!1,x=!1,m=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(H){for(var O=t(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=H)i(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(c)}}function M(H){if(m=!1,S(H),!x)if(t(l)!==null)x=!0,U(w);else{var O=t(c);O!==null&&B(M,O.startTime-H)}}function w(H,O){x=!1,m&&(m=!1,d(E),E=-1),p=!0;var V=f;try{for(S(O),h=t(l);h!==null&&(!(h.expirationTime>O)||H&&!I());){var X=h.callback;if(typeof X=="function"){h.callback=null,f=h.priorityLevel;var te=X(h.expirationTime<=O);O=n.unstable_now(),typeof te=="function"?h.callback=te:h===t(l)&&i(l),S(O)}else i(l);h=t(l)}if(h!==null)var Le=!0;else{var $=t(c);$!==null&&B(M,$.startTime-O),Le=!1}return Le}finally{h=null,f=V,p=!1}}var A=!1,v=null,E=-1,N=5,C=-1;function I(){return!(n.unstable_now()-C<N)}function G(){if(v!==null){var H=n.unstable_now();C=H;var O=!0;try{O=v(!0,H)}finally{O?W():(A=!1,v=null)}}else A=!1}var W;if(typeof g=="function")W=function(){g(G)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,j=L.port2;L.port1.onmessage=G,W=function(){j.postMessage(null)}}else W=function(){_(G,0)};function U(H){v=H,A||(A=!0,W())}function B(H,O){E=_(function(){H(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(H){H.callback=null},n.unstable_continueExecution=function(){x||p||(x=!0,U(w))},n.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<H?Math.floor(1e3/H):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(H){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var V=f;f=O;try{return H()}finally{f=V}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(H,O){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var V=f;f=H;try{return O()}finally{f=V}},n.unstable_scheduleCallback=function(H,O,V){var X=n.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?X+V:X):V=X,H){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=V+te,H={id:u++,callback:O,priorityLevel:H,startTime:V,expirationTime:te,sortIndex:-1},V>X?(H.sortIndex=V,e(c,H),t(l)===null&&H===t(c)&&(m?(d(E),E=-1):m=!0,B(M,V-X))):(H.sortIndex=te,e(l,H),x||p||(x=!0,U(w))),H},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(H){var O=f;return function(){var V=f;f=O;try{return H.apply(this,arguments)}finally{f=V}}}})(J0);Q0.exports=J0;var dM=Q0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fM=Ee,ui=dM;function ue(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ev=new Set,rl={};function ea(n,e){Ka(n,e),Ka(n+"Capture",e)}function Ka(n,e){for(rl[n]=e,n=0;n<e.length;n++)ev.add(e[n])}var Ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=Object.prototype.hasOwnProperty,hM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ag={},og={};function pM(n){return Cf.call(og,n)?!0:Cf.call(ag,n)?!1:hM.test(n)?og[n]=!0:(ag[n]=!0,!1)}function mM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function gM(n,e,t,i){if(e===null||typeof e>"u"||mM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function On(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_n[n]=new On(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];_n[e]=new On(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){_n[n]=new On(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_n[n]=new On(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_n[n]=new On(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){_n[n]=new On(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){_n[n]=new On(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){_n[n]=new On(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){_n[n]=new On(n,5,!1,n.toLowerCase(),null,!1,!1)});var bp=/[\-:]([a-z])/g;function Rp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(bp,Rp);_n[e]=new On(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(bp,Rp);_n[e]=new On(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(bp,Rp);_n[e]=new On(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){_n[n]=new On(n,1,!1,n.toLowerCase(),null,!1,!1)});_n.xlinkHref=new On("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){_n[n]=new On(n,1,!1,n.toLowerCase(),null,!0,!0)});function Cp(n,e,t,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(gM(e,t,r,i)&&(t=null),i||r===null?pM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Lr=fM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,tc=Symbol.for("react.element"),Ma=Symbol.for("react.portal"),Ea=Symbol.for("react.fragment"),Pp=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),tv=Symbol.for("react.provider"),nv=Symbol.for("react.context"),Np=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Lf=Symbol.for("react.suspense_list"),Lp=Symbol.for("react.memo"),Gr=Symbol.for("react.lazy"),iv=Symbol.for("react.offscreen"),lg=Symbol.iterator;function Eo(n){return n===null||typeof n!="object"?null:(n=lg&&n[lg]||n["@@iterator"],typeof n=="function"?n:null)}var kt=Object.assign,vd;function Fo(n){if(vd===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);vd=e&&e[1]||""}return`
`+vd+n}var xd=!1;function yd(n,e){if(!n||xd)return"";xd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{xd=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Fo(n):""}function _M(n){switch(n.tag){case 5:return Fo(n.type);case 16:return Fo("Lazy");case 13:return Fo("Suspense");case 19:return Fo("SuspenseList");case 0:case 2:case 15:return n=yd(n.type,!1),n;case 11:return n=yd(n.type.render,!1),n;case 1:return n=yd(n.type,!0),n;default:return""}}function Df(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ea:return"Fragment";case Ma:return"Portal";case Pf:return"Profiler";case Pp:return"StrictMode";case Nf:return"Suspense";case Lf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case nv:return(n.displayName||"Context")+".Consumer";case tv:return(n._context.displayName||"Context")+".Provider";case Np:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Lp:return e=n.displayName||null,e!==null?e:Df(n.type)||"Memo";case Gr:e=n._payload,n=n._init;try{return Df(n(e))}catch{}}return null}function vM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Df(e);case 8:return e===Pp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function us(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function rv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function xM(n){var e=rv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function nc(n){n._valueTracker||(n._valueTracker=xM(n))}function sv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=rv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function cu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function If(n,e){var t=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function cg(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=us(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function av(n,e){e=e.checked,e!=null&&Cp(n,"checked",e,!1)}function Uf(n,e){av(n,e);var t=us(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Of(n,e.type,t):e.hasOwnProperty("defaultValue")&&Of(n,e.type,us(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function ug(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Of(n,e,t){(e!=="number"||cu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ko=Array.isArray;function Fa(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+us(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Ff(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ue(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function dg(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ue(92));if(ko(t)){if(1<t.length)throw Error(ue(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:us(t)}}function ov(n,e){var t=us(e.value),i=us(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function fg(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function lv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?lv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ic,cv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(ic=ic||document.createElement("div"),ic.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ic.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function sl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var jo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yM=["Webkit","ms","Moz","O"];Object.keys(jo).forEach(function(n){yM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),jo[e]=jo[n]})});function uv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||jo.hasOwnProperty(n)&&jo[n]?(""+e).trim():e+"px"}function dv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=uv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var SM=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bf(n,e){if(e){if(SM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ue(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ue(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ue(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ue(62))}}function zf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hf=null;function Dp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Gf=null,ka=null,Ba=null;function hg(n){if(n=Bl(n)){if(typeof Gf!="function")throw Error(ue(280));var e=n.stateNode;e&&(e=td(e),Gf(n.stateNode,n.type,e))}}function fv(n){ka?Ba?Ba.push(n):Ba=[n]:ka=n}function hv(){if(ka){var n=ka,e=Ba;if(Ba=ka=null,hg(n),e)for(n=0;n<e.length;n++)hg(e[n])}}function pv(n,e){return n(e)}function mv(){}var Sd=!1;function gv(n,e,t){if(Sd)return n(e,t);Sd=!0;try{return pv(n,e,t)}finally{Sd=!1,(ka!==null||Ba!==null)&&(mv(),hv())}}function al(n,e){var t=n.stateNode;if(t===null)return null;var i=td(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ue(231,e,typeof t));return t}var Vf=!1;if(Ar)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{Vf=!1}function MM(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Xo=!1,uu=null,du=!1,Wf=null,EM={onError:function(n){Xo=!0,uu=n}};function wM(n,e,t,i,r,s,a,o,l){Xo=!1,uu=null,MM.apply(EM,arguments)}function TM(n,e,t,i,r,s,a,o,l){if(wM.apply(this,arguments),Xo){if(Xo){var c=uu;Xo=!1,uu=null}else throw Error(ue(198));du||(du=!0,Wf=c)}}function ta(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function _v(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function pg(n){if(ta(n)!==n)throw Error(ue(188))}function AM(n){var e=n.alternate;if(!e){if(e=ta(n),e===null)throw Error(ue(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return pg(r),n;if(s===i)return pg(r),e;s=s.sibling}throw Error(ue(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(ue(189))}}if(t.alternate!==i)throw Error(ue(190))}if(t.tag!==3)throw Error(ue(188));return t.stateNode.current===t?n:e}function vv(n){return n=AM(n),n!==null?xv(n):null}function xv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=xv(n);if(e!==null)return e;n=n.sibling}return null}var yv=ui.unstable_scheduleCallback,mg=ui.unstable_cancelCallback,bM=ui.unstable_shouldYield,RM=ui.unstable_requestPaint,Yt=ui.unstable_now,CM=ui.unstable_getCurrentPriorityLevel,Ip=ui.unstable_ImmediatePriority,Sv=ui.unstable_UserBlockingPriority,fu=ui.unstable_NormalPriority,PM=ui.unstable_LowPriority,Mv=ui.unstable_IdlePriority,Zu=null,tr=null;function NM(n){if(tr&&typeof tr.onCommitFiberRoot=="function")try{tr.onCommitFiberRoot(Zu,n,void 0,(n.current.flags&128)===128)}catch{}}var zi=Math.clz32?Math.clz32:IM,LM=Math.log,DM=Math.LN2;function IM(n){return n>>>=0,n===0?32:31-(LM(n)/DM|0)|0}var rc=64,sc=4194304;function Bo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function hu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Bo(o):(s&=a,s!==0&&(i=Bo(s)))}else a=t&~r,a!==0?i=Bo(a):s!==0&&(i=Bo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-zi(e),r=1<<t,i|=n[t],e&=~r;return i}function UM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function OM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-zi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=UM(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function jf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ev(){var n=rc;return rc<<=1,!(rc&4194240)&&(rc=64),n}function Md(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Fl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-zi(e),n[e]=t}function FM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-zi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Up(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-zi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var gt=0;function wv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Tv,Op,Av,bv,Rv,Xf=!1,ac=[],es=null,ts=null,ns=null,ol=new Map,ll=new Map,Wr=[],kM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gg(n,e){switch(n){case"focusin":case"focusout":es=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":ol.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(e.pointerId)}}function To(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Bl(e),e!==null&&Op(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function BM(n,e,t,i,r){switch(e){case"focusin":return es=To(es,n,e,t,i,r),!0;case"dragenter":return ts=To(ts,n,e,t,i,r),!0;case"mouseover":return ns=To(ns,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ol.set(s,To(ol.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ll.set(s,To(ll.get(s)||null,n,e,t,i,r)),!0}return!1}function Cv(n){var e=Is(n.target);if(e!==null){var t=ta(e);if(t!==null){if(e=t.tag,e===13){if(e=_v(t),e!==null){n.blockedOn=e,Rv(n.priority,function(){Av(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Vc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Yf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Hf=i,t.target.dispatchEvent(i),Hf=null}else return e=Bl(t),e!==null&&Op(e),n.blockedOn=t,!1;e.shift()}return!0}function _g(n,e,t){Vc(n)&&t.delete(e)}function zM(){Xf=!1,es!==null&&Vc(es)&&(es=null),ts!==null&&Vc(ts)&&(ts=null),ns!==null&&Vc(ns)&&(ns=null),ol.forEach(_g),ll.forEach(_g)}function Ao(n,e){n.blockedOn===e&&(n.blockedOn=null,Xf||(Xf=!0,ui.unstable_scheduleCallback(ui.unstable_NormalPriority,zM)))}function cl(n){function e(r){return Ao(r,n)}if(0<ac.length){Ao(ac[0],n);for(var t=1;t<ac.length;t++){var i=ac[t];i.blockedOn===n&&(i.blockedOn=null)}}for(es!==null&&Ao(es,n),ts!==null&&Ao(ts,n),ns!==null&&Ao(ns,n),ol.forEach(e),ll.forEach(e),t=0;t<Wr.length;t++)i=Wr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Wr.length&&(t=Wr[0],t.blockedOn===null);)Cv(t),t.blockedOn===null&&Wr.shift()}var za=Lr.ReactCurrentBatchConfig,pu=!0;function HM(n,e,t,i){var r=gt,s=za.transition;za.transition=null;try{gt=1,Fp(n,e,t,i)}finally{gt=r,za.transition=s}}function GM(n,e,t,i){var r=gt,s=za.transition;za.transition=null;try{gt=4,Fp(n,e,t,i)}finally{gt=r,za.transition=s}}function Fp(n,e,t,i){if(pu){var r=Yf(n,e,t,i);if(r===null)Ld(n,e,i,mu,t),gg(n,i);else if(BM(r,n,e,t,i))i.stopPropagation();else if(gg(n,i),e&4&&-1<kM.indexOf(n)){for(;r!==null;){var s=Bl(r);if(s!==null&&Tv(s),s=Yf(n,e,t,i),s===null&&Ld(n,e,i,mu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ld(n,e,i,null,t)}}var mu=null;function Yf(n,e,t,i){if(mu=null,n=Dp(i),n=Is(n),n!==null)if(e=ta(n),e===null)n=null;else if(t=e.tag,t===13){if(n=_v(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return mu=n,null}function Pv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(CM()){case Ip:return 1;case Sv:return 4;case fu:case PM:return 16;case Mv:return 536870912;default:return 16}default:return 16}}var Yr=null,kp=null,Wc=null;function Nv(){if(Wc)return Wc;var n,e=kp,t=e.length,i,r="value"in Yr?Yr.value:Yr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Wc=r.slice(n,1<i?1-i:void 0)}function jc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function oc(){return!0}function vg(){return!1}function pi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?oc:vg,this.isPropagationStopped=vg,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=oc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=oc)},persist:function(){},isPersistent:oc}),e}var po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bp=pi(po),kl=kt({},po,{view:0,detail:0}),VM=pi(kl),Ed,wd,bo,Qu=kt({},kl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==bo&&(bo&&n.type==="mousemove"?(Ed=n.screenX-bo.screenX,wd=n.screenY-bo.screenY):wd=Ed=0,bo=n),Ed)},movementY:function(n){return"movementY"in n?n.movementY:wd}}),xg=pi(Qu),WM=kt({},Qu,{dataTransfer:0}),jM=pi(WM),XM=kt({},kl,{relatedTarget:0}),Td=pi(XM),YM=kt({},po,{animationName:0,elapsedTime:0,pseudoElement:0}),qM=pi(YM),$M=kt({},po,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),KM=pi($M),ZM=kt({},po,{data:0}),yg=pi(ZM),QM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},JM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function t1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=e1[n])?!!e[n]:!1}function zp(){return t1}var n1=kt({},kl,{key:function(n){if(n.key){var e=QM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=jc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?JM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zp,charCode:function(n){return n.type==="keypress"?jc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?jc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),i1=pi(n1),r1=kt({},Qu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sg=pi(r1),s1=kt({},kl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zp}),a1=pi(s1),o1=kt({},po,{propertyName:0,elapsedTime:0,pseudoElement:0}),l1=pi(o1),c1=kt({},Qu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),u1=pi(c1),d1=[9,13,27,32],Hp=Ar&&"CompositionEvent"in window,Yo=null;Ar&&"documentMode"in document&&(Yo=document.documentMode);var f1=Ar&&"TextEvent"in window&&!Yo,Lv=Ar&&(!Hp||Yo&&8<Yo&&11>=Yo),Mg=" ",Eg=!1;function Dv(n,e){switch(n){case"keyup":return d1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Iv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var wa=!1;function h1(n,e){switch(n){case"compositionend":return Iv(e);case"keypress":return e.which!==32?null:(Eg=!0,Mg);case"textInput":return n=e.data,n===Mg&&Eg?null:n;default:return null}}function p1(n,e){if(wa)return n==="compositionend"||!Hp&&Dv(n,e)?(n=Nv(),Wc=kp=Yr=null,wa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Lv&&e.locale!=="ko"?null:e.data;default:return null}}var m1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wg(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!m1[n.type]:e==="textarea"}function Uv(n,e,t,i){fv(i),e=gu(e,"onChange"),0<e.length&&(t=new Bp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var qo=null,ul=null;function g1(n){Xv(n,0)}function Ju(n){var e=ba(n);if(sv(e))return n}function _1(n,e){if(n==="change")return e}var Ov=!1;if(Ar){var Ad;if(Ar){var bd="oninput"in document;if(!bd){var Tg=document.createElement("div");Tg.setAttribute("oninput","return;"),bd=typeof Tg.oninput=="function"}Ad=bd}else Ad=!1;Ov=Ad&&(!document.documentMode||9<document.documentMode)}function Ag(){qo&&(qo.detachEvent("onpropertychange",Fv),ul=qo=null)}function Fv(n){if(n.propertyName==="value"&&Ju(ul)){var e=[];Uv(e,ul,n,Dp(n)),gv(g1,e)}}function v1(n,e,t){n==="focusin"?(Ag(),qo=e,ul=t,qo.attachEvent("onpropertychange",Fv)):n==="focusout"&&Ag()}function x1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ju(ul)}function y1(n,e){if(n==="click")return Ju(e)}function S1(n,e){if(n==="input"||n==="change")return Ju(e)}function M1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Gi=typeof Object.is=="function"?Object.is:M1;function dl(n,e){if(Gi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Cf.call(e,r)||!Gi(n[r],e[r]))return!1}return!0}function bg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Rg(n,e){var t=bg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=bg(t)}}function kv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?kv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Bv(){for(var n=window,e=cu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=cu(n.document)}return e}function Gp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function E1(n){var e=Bv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&kv(t.ownerDocument.documentElement,t)){if(i!==null&&Gp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Rg(t,s);var a=Rg(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var w1=Ar&&"documentMode"in document&&11>=document.documentMode,Ta=null,qf=null,$o=null,$f=!1;function Cg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;$f||Ta==null||Ta!==cu(i)||(i=Ta,"selectionStart"in i&&Gp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$o&&dl($o,i)||($o=i,i=gu(qf,"onSelect"),0<i.length&&(e=new Bp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ta)))}function lc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Aa={animationend:lc("Animation","AnimationEnd"),animationiteration:lc("Animation","AnimationIteration"),animationstart:lc("Animation","AnimationStart"),transitionend:lc("Transition","TransitionEnd")},Rd={},zv={};Ar&&(zv=document.createElement("div").style,"AnimationEvent"in window||(delete Aa.animationend.animation,delete Aa.animationiteration.animation,delete Aa.animationstart.animation),"TransitionEvent"in window||delete Aa.transitionend.transition);function ed(n){if(Rd[n])return Rd[n];if(!Aa[n])return n;var e=Aa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in zv)return Rd[n]=e[t];return n}var Hv=ed("animationend"),Gv=ed("animationiteration"),Vv=ed("animationstart"),Wv=ed("transitionend"),jv=new Map,Pg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vs(n,e){jv.set(n,e),ea(e,[n])}for(var Cd=0;Cd<Pg.length;Cd++){var Pd=Pg[Cd],T1=Pd.toLowerCase(),A1=Pd[0].toUpperCase()+Pd.slice(1);vs(T1,"on"+A1)}vs(Hv,"onAnimationEnd");vs(Gv,"onAnimationIteration");vs(Vv,"onAnimationStart");vs("dblclick","onDoubleClick");vs("focusin","onFocus");vs("focusout","onBlur");vs(Wv,"onTransitionEnd");Ka("onMouseEnter",["mouseout","mouseover"]);Ka("onMouseLeave",["mouseout","mouseover"]);Ka("onPointerEnter",["pointerout","pointerover"]);Ka("onPointerLeave",["pointerout","pointerover"]);ea("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ea("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ea("onBeforeInput",["compositionend","keypress","textInput","paste"]);ea("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ea("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ea("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),b1=new Set("cancel close invalid load scroll toggle".split(" ").concat(zo));function Ng(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,TM(i,e,void 0,n),n.currentTarget=null}function Xv(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Ng(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Ng(r,o,c),s=l}}}if(du)throw n=Wf,du=!1,Wf=null,n}function At(n,e){var t=e[eh];t===void 0&&(t=e[eh]=new Set);var i=n+"__bubble";t.has(i)||(Yv(e,n,2,!1),t.add(i))}function Nd(n,e,t){var i=0;e&&(i|=4),Yv(t,n,i,e)}var cc="_reactListening"+Math.random().toString(36).slice(2);function fl(n){if(!n[cc]){n[cc]=!0,ev.forEach(function(t){t!=="selectionchange"&&(b1.has(t)||Nd(t,!1,n),Nd(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[cc]||(e[cc]=!0,Nd("selectionchange",!1,e))}}function Yv(n,e,t,i){switch(Pv(e)){case 1:var r=HM;break;case 4:r=GM;break;default:r=Fp}t=r.bind(null,e,t,n),r=void 0,!Vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Ld(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Is(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}gv(function(){var c=s,u=Dp(t),h=[];e:{var f=jv.get(n);if(f!==void 0){var p=Bp,x=n;switch(n){case"keypress":if(jc(t)===0)break e;case"keydown":case"keyup":p=i1;break;case"focusin":x="focus",p=Td;break;case"focusout":x="blur",p=Td;break;case"beforeblur":case"afterblur":p=Td;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=xg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=jM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=a1;break;case Hv:case Gv:case Vv:p=qM;break;case Wv:p=l1;break;case"scroll":p=VM;break;case"wheel":p=u1;break;case"copy":case"cut":case"paste":p=KM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Sg}var m=(e&4)!==0,_=!m&&n==="scroll",d=m?f!==null?f+"Capture":null:f;m=[];for(var g=c,S;g!==null;){S=g;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,d!==null&&(M=al(g,d),M!=null&&m.push(hl(g,M,S)))),_)break;g=g.return}0<m.length&&(f=new p(f,x,null,t,u),h.push({event:f,listeners:m}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Hf&&(x=t.relatedTarget||t.fromElement)&&(Is(x)||x[br]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(x=t.relatedTarget||t.toElement,p=c,x=x?Is(x):null,x!==null&&(_=ta(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(p=null,x=c),p!==x)){if(m=xg,M="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(m=Sg,M="onPointerLeave",d="onPointerEnter",g="pointer"),_=p==null?f:ba(p),S=x==null?f:ba(x),f=new m(M,g+"leave",p,t,u),f.target=_,f.relatedTarget=S,M=null,Is(u)===c&&(m=new m(d,g+"enter",x,t,u),m.target=S,m.relatedTarget=_,M=m),_=M,p&&x)t:{for(m=p,d=x,g=0,S=m;S;S=aa(S))g++;for(S=0,M=d;M;M=aa(M))S++;for(;0<g-S;)m=aa(m),g--;for(;0<S-g;)d=aa(d),S--;for(;g--;){if(m===d||d!==null&&m===d.alternate)break t;m=aa(m),d=aa(d)}m=null}else m=null;p!==null&&Lg(h,f,p,m,!1),x!==null&&_!==null&&Lg(h,_,x,m,!0)}}e:{if(f=c?ba(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var w=_1;else if(wg(f))if(Ov)w=S1;else{w=x1;var A=v1}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=y1);if(w&&(w=w(n,c))){Uv(h,w,t,u);break e}A&&A(n,f,c),n==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&Of(f,"number",f.value)}switch(A=c?ba(c):window,n){case"focusin":(wg(A)||A.contentEditable==="true")&&(Ta=A,qf=c,$o=null);break;case"focusout":$o=qf=Ta=null;break;case"mousedown":$f=!0;break;case"contextmenu":case"mouseup":case"dragend":$f=!1,Cg(h,t,u);break;case"selectionchange":if(w1)break;case"keydown":case"keyup":Cg(h,t,u)}var v;if(Hp)e:{switch(n){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else wa?Dv(n,t)&&(E="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(E="onCompositionStart");E&&(Lv&&t.locale!=="ko"&&(wa||E!=="onCompositionStart"?E==="onCompositionEnd"&&wa&&(v=Nv()):(Yr=u,kp="value"in Yr?Yr.value:Yr.textContent,wa=!0)),A=gu(c,E),0<A.length&&(E=new yg(E,n,null,t,u),h.push({event:E,listeners:A}),v?E.data=v:(v=Iv(t),v!==null&&(E.data=v)))),(v=f1?h1(n,t):p1(n,t))&&(c=gu(c,"onBeforeInput"),0<c.length&&(u=new yg("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=v))}Xv(h,e)})}function hl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function gu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=al(n,t),s!=null&&i.unshift(hl(n,s,r)),s=al(n,e),s!=null&&i.push(hl(n,s,r))),n=n.return}return i}function aa(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Lg(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=al(t,s),l!=null&&a.unshift(hl(t,l,o))):r||(l=al(t,s),l!=null&&a.push(hl(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var R1=/\r\n?/g,C1=/\u0000|\uFFFD/g;function Dg(n){return(typeof n=="string"?n:""+n).replace(R1,`
`).replace(C1,"")}function uc(n,e,t){if(e=Dg(e),Dg(n)!==e&&t)throw Error(ue(425))}function _u(){}var Kf=null,Zf=null;function Qf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Jf=typeof setTimeout=="function"?setTimeout:void 0,P1=typeof clearTimeout=="function"?clearTimeout:void 0,Ig=typeof Promise=="function"?Promise:void 0,N1=typeof queueMicrotask=="function"?queueMicrotask:typeof Ig<"u"?function(n){return Ig.resolve(null).then(n).catch(L1)}:Jf;function L1(n){setTimeout(function(){throw n})}function Dd(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),cl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);cl(e)}function is(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Ug(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var mo=Math.random().toString(36).slice(2),$i="__reactFiber$"+mo,pl="__reactProps$"+mo,br="__reactContainer$"+mo,eh="__reactEvents$"+mo,D1="__reactListeners$"+mo,I1="__reactHandles$"+mo;function Is(n){var e=n[$i];if(e)return e;for(var t=n.parentNode;t;){if(e=t[br]||t[$i]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Ug(n);n!==null;){if(t=n[$i])return t;n=Ug(n)}return e}n=t,t=n.parentNode}return null}function Bl(n){return n=n[$i]||n[br],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ba(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ue(33))}function td(n){return n[pl]||null}var th=[],Ra=-1;function xs(n){return{current:n}}function Rt(n){0>Ra||(n.current=th[Ra],th[Ra]=null,Ra--)}function Mt(n,e){Ra++,th[Ra]=n.current,n.current=e}var ds={},Pn=xs(ds),Gn=xs(!1),Xs=ds;function Za(n,e){var t=n.type.contextTypes;if(!t)return ds;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Vn(n){return n=n.childContextTypes,n!=null}function vu(){Rt(Gn),Rt(Pn)}function Og(n,e,t){if(Pn.current!==ds)throw Error(ue(168));Mt(Pn,e),Mt(Gn,t)}function qv(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ue(108,vM(n)||"Unknown",r));return kt({},t,i)}function xu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ds,Xs=Pn.current,Mt(Pn,n),Mt(Gn,Gn.current),!0}function Fg(n,e,t){var i=n.stateNode;if(!i)throw Error(ue(169));t?(n=qv(n,e,Xs),i.__reactInternalMemoizedMergedChildContext=n,Rt(Gn),Rt(Pn),Mt(Pn,n)):Rt(Gn),Mt(Gn,t)}var gr=null,nd=!1,Id=!1;function $v(n){gr===null?gr=[n]:gr.push(n)}function U1(n){nd=!0,$v(n)}function ys(){if(!Id&&gr!==null){Id=!0;var n=0,e=gt;try{var t=gr;for(gt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}gr=null,nd=!1}catch(r){throw gr!==null&&(gr=gr.slice(n+1)),yv(Ip,ys),r}finally{gt=e,Id=!1}}return null}var Ca=[],Pa=0,yu=null,Su=0,yi=[],Si=0,Ys=null,yr=1,Sr="";function Ns(n,e){Ca[Pa++]=Su,Ca[Pa++]=yu,yu=n,Su=e}function Kv(n,e,t){yi[Si++]=yr,yi[Si++]=Sr,yi[Si++]=Ys,Ys=n;var i=yr;n=Sr;var r=32-zi(i)-1;i&=~(1<<r),t+=1;var s=32-zi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,yr=1<<32-zi(e)+r|t<<r|i,Sr=s+n}else yr=1<<s|t<<r|i,Sr=n}function Vp(n){n.return!==null&&(Ns(n,1),Kv(n,1,0))}function Wp(n){for(;n===yu;)yu=Ca[--Pa],Ca[Pa]=null,Su=Ca[--Pa],Ca[Pa]=null;for(;n===Ys;)Ys=yi[--Si],yi[Si]=null,Sr=yi[--Si],yi[Si]=null,yr=yi[--Si],yi[Si]=null}var li=null,si=null,Ct=!1,Fi=null;function Zv(n,e){var t=Ei(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function kg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,li=n,si=is(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,li=n,si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ys!==null?{id:yr,overflow:Sr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ei(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,li=n,si=null,!0):!1;default:return!1}}function nh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ih(n){if(Ct){var e=si;if(e){var t=e;if(!kg(n,e)){if(nh(n))throw Error(ue(418));e=is(t.nextSibling);var i=li;e&&kg(n,e)?Zv(i,t):(n.flags=n.flags&-4097|2,Ct=!1,li=n)}}else{if(nh(n))throw Error(ue(418));n.flags=n.flags&-4097|2,Ct=!1,li=n}}}function Bg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;li=n}function dc(n){if(n!==li)return!1;if(!Ct)return Bg(n),Ct=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Qf(n.type,n.memoizedProps)),e&&(e=si)){if(nh(n))throw Qv(),Error(ue(418));for(;e;)Zv(n,e),e=is(e.nextSibling)}if(Bg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ue(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){si=is(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}si=null}}else si=li?is(n.stateNode.nextSibling):null;return!0}function Qv(){for(var n=si;n;)n=is(n.nextSibling)}function Qa(){si=li=null,Ct=!1}function jp(n){Fi===null?Fi=[n]:Fi.push(n)}var O1=Lr.ReactCurrentBatchConfig;function Ro(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ue(309));var i=t.stateNode}if(!i)throw Error(ue(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(ue(284));if(!t._owner)throw Error(ue(290,n))}return n}function fc(n,e){throw n=Object.prototype.toString.call(e),Error(ue(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function zg(n){var e=n._init;return e(n._payload)}function Jv(n){function e(d,g){if(n){var S=d.deletions;S===null?(d.deletions=[g],d.flags|=16):S.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=os(d,g),d.index=0,d.sibling=null,d}function s(d,g,S){return d.index=S,n?(S=d.alternate,S!==null?(S=S.index,S<g?(d.flags|=2,g):S):(d.flags|=2,g)):(d.flags|=1048576,g)}function a(d){return n&&d.alternate===null&&(d.flags|=2),d}function o(d,g,S,M){return g===null||g.tag!==6?(g=Hd(S,d.mode,M),g.return=d,g):(g=r(g,S),g.return=d,g)}function l(d,g,S,M){var w=S.type;return w===Ea?u(d,g,S.props.children,M,S.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Gr&&zg(w)===g.type)?(M=r(g,S.props),M.ref=Ro(d,g,S),M.return=d,M):(M=Qc(S.type,S.key,S.props,null,d.mode,M),M.ref=Ro(d,g,S),M.return=d,M)}function c(d,g,S,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=Gd(S,d.mode,M),g.return=d,g):(g=r(g,S.children||[]),g.return=d,g)}function u(d,g,S,M,w){return g===null||g.tag!==7?(g=Bs(S,d.mode,M,w),g.return=d,g):(g=r(g,S),g.return=d,g)}function h(d,g,S){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Hd(""+g,d.mode,S),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case tc:return S=Qc(g.type,g.key,g.props,null,d.mode,S),S.ref=Ro(d,null,g),S.return=d,S;case Ma:return g=Gd(g,d.mode,S),g.return=d,g;case Gr:var M=g._init;return h(d,M(g._payload),S)}if(ko(g)||Eo(g))return g=Bs(g,d.mode,S,null),g.return=d,g;fc(d,g)}return null}function f(d,g,S,M){var w=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:o(d,g,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case tc:return S.key===w?l(d,g,S,M):null;case Ma:return S.key===w?c(d,g,S,M):null;case Gr:return w=S._init,f(d,g,w(S._payload),M)}if(ko(S)||Eo(S))return w!==null?null:u(d,g,S,M,null);fc(d,S)}return null}function p(d,g,S,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(S)||null,o(g,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case tc:return d=d.get(M.key===null?S:M.key)||null,l(g,d,M,w);case Ma:return d=d.get(M.key===null?S:M.key)||null,c(g,d,M,w);case Gr:var A=M._init;return p(d,g,S,A(M._payload),w)}if(ko(M)||Eo(M))return d=d.get(S)||null,u(g,d,M,w,null);fc(g,M)}return null}function x(d,g,S,M){for(var w=null,A=null,v=g,E=g=0,N=null;v!==null&&E<S.length;E++){v.index>E?(N=v,v=null):N=v.sibling;var C=f(d,v,S[E],M);if(C===null){v===null&&(v=N);break}n&&v&&C.alternate===null&&e(d,v),g=s(C,g,E),A===null?w=C:A.sibling=C,A=C,v=N}if(E===S.length)return t(d,v),Ct&&Ns(d,E),w;if(v===null){for(;E<S.length;E++)v=h(d,S[E],M),v!==null&&(g=s(v,g,E),A===null?w=v:A.sibling=v,A=v);return Ct&&Ns(d,E),w}for(v=i(d,v);E<S.length;E++)N=p(v,d,E,S[E],M),N!==null&&(n&&N.alternate!==null&&v.delete(N.key===null?E:N.key),g=s(N,g,E),A===null?w=N:A.sibling=N,A=N);return n&&v.forEach(function(I){return e(d,I)}),Ct&&Ns(d,E),w}function m(d,g,S,M){var w=Eo(S);if(typeof w!="function")throw Error(ue(150));if(S=w.call(S),S==null)throw Error(ue(151));for(var A=w=null,v=g,E=g=0,N=null,C=S.next();v!==null&&!C.done;E++,C=S.next()){v.index>E?(N=v,v=null):N=v.sibling;var I=f(d,v,C.value,M);if(I===null){v===null&&(v=N);break}n&&v&&I.alternate===null&&e(d,v),g=s(I,g,E),A===null?w=I:A.sibling=I,A=I,v=N}if(C.done)return t(d,v),Ct&&Ns(d,E),w;if(v===null){for(;!C.done;E++,C=S.next())C=h(d,C.value,M),C!==null&&(g=s(C,g,E),A===null?w=C:A.sibling=C,A=C);return Ct&&Ns(d,E),w}for(v=i(d,v);!C.done;E++,C=S.next())C=p(v,d,E,C.value,M),C!==null&&(n&&C.alternate!==null&&v.delete(C.key===null?E:C.key),g=s(C,g,E),A===null?w=C:A.sibling=C,A=C);return n&&v.forEach(function(G){return e(d,G)}),Ct&&Ns(d,E),w}function _(d,g,S,M){if(typeof S=="object"&&S!==null&&S.type===Ea&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case tc:e:{for(var w=S.key,A=g;A!==null;){if(A.key===w){if(w=S.type,w===Ea){if(A.tag===7){t(d,A.sibling),g=r(A,S.props.children),g.return=d,d=g;break e}}else if(A.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Gr&&zg(w)===A.type){t(d,A.sibling),g=r(A,S.props),g.ref=Ro(d,A,S),g.return=d,d=g;break e}t(d,A);break}else e(d,A);A=A.sibling}S.type===Ea?(g=Bs(S.props.children,d.mode,M,S.key),g.return=d,d=g):(M=Qc(S.type,S.key,S.props,null,d.mode,M),M.ref=Ro(d,g,S),M.return=d,d=M)}return a(d);case Ma:e:{for(A=S.key;g!==null;){if(g.key===A)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){t(d,g.sibling),g=r(g,S.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=Gd(S,d.mode,M),g.return=d,d=g}return a(d);case Gr:return A=S._init,_(d,g,A(S._payload),M)}if(ko(S))return x(d,g,S,M);if(Eo(S))return m(d,g,S,M);fc(d,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,S),g.return=d,d=g):(t(d,g),g=Hd(S,d.mode,M),g.return=d,d=g),a(d)):t(d,g)}return _}var Ja=Jv(!0),ex=Jv(!1),Mu=xs(null),Eu=null,Na=null,Xp=null;function Yp(){Xp=Na=Eu=null}function qp(n){var e=Mu.current;Rt(Mu),n._currentValue=e}function rh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ha(n,e){Eu=n,Xp=Na=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(zn=!0),n.firstContext=null)}function bi(n){var e=n._currentValue;if(Xp!==n)if(n={context:n,memoizedValue:e,next:null},Na===null){if(Eu===null)throw Error(ue(308));Na=n,Eu.dependencies={lanes:0,firstContext:n}}else Na=Na.next=n;return e}var Us=null;function $p(n){Us===null?Us=[n]:Us.push(n)}function tx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,$p(e)):(t.next=r.next,r.next=t),e.interleaved=t,Rr(n,i)}function Rr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Vr=!1;function Kp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Er(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function rs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,lt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Rr(n,t)}return r=i.interleaved,r===null?(e.next=e,$p(i)):(e.next=r.next,r.next=e),i.interleaved=e,Rr(n,t)}function Xc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Up(n,t)}}function Hg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function wu(n,e,t,i){var r=n.updateQueue;Vr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,u=c=l=null,o=s;do{var f=o.lane,p=o.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=n,m=o;switch(f=e,p=t,m.tag){case 1:if(x=m.payload,typeof x=="function"){h=x.call(p,h,f);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=m.payload,f=typeof x=="function"?x.call(p,h,f):x,f==null)break e;h=kt({},h,f);break e;case 2:Vr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else p={eventTime:p,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);$s|=a,n.lanes=a,n.memoizedState=h}}function Gg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ue(191,r));r.call(i)}}}var zl={},nr=xs(zl),ml=xs(zl),gl=xs(zl);function Os(n){if(n===zl)throw Error(ue(174));return n}function Zp(n,e){switch(Mt(gl,e),Mt(ml,n),Mt(nr,zl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=kf(e,n)}Rt(nr),Mt(nr,e)}function eo(){Rt(nr),Rt(ml),Rt(gl)}function ix(n){Os(gl.current);var e=Os(nr.current),t=kf(e,n.type);e!==t&&(Mt(ml,n),Mt(nr,t))}function Qp(n){ml.current===n&&(Rt(nr),Rt(ml))}var Dt=xs(0);function Tu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ud=[];function Jp(){for(var n=0;n<Ud.length;n++)Ud[n]._workInProgressVersionPrimary=null;Ud.length=0}var Yc=Lr.ReactCurrentDispatcher,Od=Lr.ReactCurrentBatchConfig,qs=0,Ft=null,en=null,cn=null,Au=!1,Ko=!1,_l=0,F1=0;function yn(){throw Error(ue(321))}function em(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Gi(n[t],e[t]))return!1;return!0}function tm(n,e,t,i,r,s){if(qs=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Yc.current=n===null||n.memoizedState===null?H1:G1,n=t(i,r),Ko){s=0;do{if(Ko=!1,_l=0,25<=s)throw Error(ue(301));s+=1,cn=en=null,e.updateQueue=null,Yc.current=V1,n=t(i,r)}while(Ko)}if(Yc.current=bu,e=en!==null&&en.next!==null,qs=0,cn=en=Ft=null,Au=!1,e)throw Error(ue(300));return n}function nm(){var n=_l!==0;return _l=0,n}function Xi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Ft.memoizedState=cn=n:cn=cn.next=n,cn}function Ri(){if(en===null){var n=Ft.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var e=cn===null?Ft.memoizedState:cn.next;if(e!==null)cn=e,en=n;else{if(n===null)throw Error(ue(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},cn===null?Ft.memoizedState=cn=n:cn=cn.next=n}return cn}function vl(n,e){return typeof e=="function"?e(n):e}function Fd(n){var e=Ri(),t=e.queue;if(t===null)throw Error(ue(311));t.lastRenderedReducer=n;var i=en,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((qs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Ft.lanes|=u,$s|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Gi(i,e.memoizedState)||(zn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ft.lanes|=s,$s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function kd(n){var e=Ri(),t=e.queue;if(t===null)throw Error(ue(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Gi(s,e.memoizedState)||(zn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function rx(){}function sx(n,e){var t=Ft,i=Ri(),r=e(),s=!Gi(i.memoizedState,r);if(s&&(i.memoizedState=r,zn=!0),i=i.queue,im(lx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||cn!==null&&cn.memoizedState.tag&1){if(t.flags|=2048,xl(9,ox.bind(null,t,i,r,e),void 0,null),un===null)throw Error(ue(349));qs&30||ax(t,e,r)}return r}function ax(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function ox(n,e,t,i){e.value=t,e.getSnapshot=i,cx(e)&&ux(n)}function lx(n,e,t){return t(function(){cx(e)&&ux(n)})}function cx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Gi(n,t)}catch{return!0}}function ux(n){var e=Rr(n,1);e!==null&&Hi(e,n,1,-1)}function Vg(n){var e=Xi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vl,lastRenderedState:n},e.queue=n,n=n.dispatch=z1.bind(null,Ft,n),[e.memoizedState,n]}function xl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function dx(){return Ri().memoizedState}function qc(n,e,t,i){var r=Xi();Ft.flags|=n,r.memoizedState=xl(1|e,t,void 0,i===void 0?null:i)}function id(n,e,t,i){var r=Ri();i=i===void 0?null:i;var s=void 0;if(en!==null){var a=en.memoizedState;if(s=a.destroy,i!==null&&em(i,a.deps)){r.memoizedState=xl(e,t,s,i);return}}Ft.flags|=n,r.memoizedState=xl(1|e,t,s,i)}function Wg(n,e){return qc(8390656,8,n,e)}function im(n,e){return id(2048,8,n,e)}function fx(n,e){return id(4,2,n,e)}function hx(n,e){return id(4,4,n,e)}function px(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function mx(n,e,t){return t=t!=null?t.concat([n]):null,id(4,4,px.bind(null,e,n),t)}function rm(){}function gx(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&em(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function _x(n,e){var t=Ri();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&em(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function vx(n,e,t){return qs&21?(Gi(t,e)||(t=Ev(),Ft.lanes|=t,$s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=t)}function k1(n,e){var t=gt;gt=t!==0&&4>t?t:4,n(!0);var i=Od.transition;Od.transition={};try{n(!1),e()}finally{gt=t,Od.transition=i}}function xx(){return Ri().memoizedState}function B1(n,e,t){var i=as(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},yx(n))Sx(e,t);else if(t=tx(n,e,t,i),t!==null){var r=Dn();Hi(t,n,i,r),Mx(t,e,i)}}function z1(n,e,t){var i=as(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(yx(n))Sx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Gi(o,a)){var l=e.interleaved;l===null?(r.next=r,$p(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=tx(n,e,r,i),t!==null&&(r=Dn(),Hi(t,n,i,r),Mx(t,e,i))}}function yx(n){var e=n.alternate;return n===Ft||e!==null&&e===Ft}function Sx(n,e){Ko=Au=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Mx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Up(n,t)}}var bu={readContext:bi,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},H1={readContext:bi,useCallback:function(n,e){return Xi().memoizedState=[n,e===void 0?null:e],n},useContext:bi,useEffect:Wg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,qc(4194308,4,px.bind(null,e,n),t)},useLayoutEffect:function(n,e){return qc(4194308,4,n,e)},useInsertionEffect:function(n,e){return qc(4,2,n,e)},useMemo:function(n,e){var t=Xi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Xi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=B1.bind(null,Ft,n),[i.memoizedState,n]},useRef:function(n){var e=Xi();return n={current:n},e.memoizedState=n},useState:Vg,useDebugValue:rm,useDeferredValue:function(n){return Xi().memoizedState=n},useTransition:function(){var n=Vg(!1),e=n[0];return n=k1.bind(null,n[1]),Xi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ft,r=Xi();if(Ct){if(t===void 0)throw Error(ue(407));t=t()}else{if(t=e(),un===null)throw Error(ue(349));qs&30||ax(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Wg(lx.bind(null,i,s,n),[n]),i.flags|=2048,xl(9,ox.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Xi(),e=un.identifierPrefix;if(Ct){var t=Sr,i=yr;t=(i&~(1<<32-zi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=_l++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=F1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},G1={readContext:bi,useCallback:gx,useContext:bi,useEffect:im,useImperativeHandle:mx,useInsertionEffect:fx,useLayoutEffect:hx,useMemo:_x,useReducer:Fd,useRef:dx,useState:function(){return Fd(vl)},useDebugValue:rm,useDeferredValue:function(n){var e=Ri();return vx(e,en.memoizedState,n)},useTransition:function(){var n=Fd(vl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:rx,useSyncExternalStore:sx,useId:xx,unstable_isNewReconciler:!1},V1={readContext:bi,useCallback:gx,useContext:bi,useEffect:im,useImperativeHandle:mx,useInsertionEffect:fx,useLayoutEffect:hx,useMemo:_x,useReducer:kd,useRef:dx,useState:function(){return kd(vl)},useDebugValue:rm,useDeferredValue:function(n){var e=Ri();return en===null?e.memoizedState=n:vx(e,en.memoizedState,n)},useTransition:function(){var n=kd(vl)[0],e=Ri().memoizedState;return[n,e]},useMutableSource:rx,useSyncExternalStore:sx,useId:xx,unstable_isNewReconciler:!1};function Ui(n,e){if(n&&n.defaultProps){e=kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function sh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var rd={isMounted:function(n){return(n=n._reactInternals)?ta(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=as(n),s=Er(i,r);s.payload=e,t!=null&&(s.callback=t),e=rs(n,s,r),e!==null&&(Hi(e,n,r,i),Xc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=as(n),s=Er(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=rs(n,s,r),e!==null&&(Hi(e,n,r,i),Xc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Dn(),i=as(n),r=Er(t,i);r.tag=2,e!=null&&(r.callback=e),e=rs(n,r,i),e!==null&&(Hi(e,n,i,t),Xc(e,n,i))}};function jg(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!dl(t,i)||!dl(r,s):!0}function Ex(n,e,t){var i=!1,r=ds,s=e.contextType;return typeof s=="object"&&s!==null?s=bi(s):(r=Vn(e)?Xs:Pn.current,i=e.contextTypes,s=(i=i!=null)?Za(n,r):ds),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=rd,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Xg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&rd.enqueueReplaceState(e,e.state,null)}function ah(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Kp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=bi(s):(s=Vn(e)?Xs:Pn.current,r.context=Za(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&rd.enqueueReplaceState(r,r.state,null),wu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function to(n,e){try{var t="",i=e;do t+=_M(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Bd(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function oh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var W1=typeof WeakMap=="function"?WeakMap:Map;function wx(n,e,t){t=Er(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Cu||(Cu=!0,_h=i),oh(n,e)},t}function Tx(n,e,t){t=Er(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){oh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){oh(n,e),typeof i!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Yg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new W1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=rE.bind(null,n,e,t),e.then(n,n))}function qg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function $g(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Er(-1,1),e.tag=2,rs(t,e,1))),t.lanes|=1),n)}var j1=Lr.ReactCurrentOwner,zn=!1;function Ln(n,e,t,i){e.child=n===null?ex(e,null,t,i):Ja(e,n.child,t,i)}function Kg(n,e,t,i,r){t=t.render;var s=e.ref;return Ha(e,r),i=tm(n,e,t,i,s,r),t=nm(),n!==null&&!zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Cr(n,e,r)):(Ct&&t&&Vp(e),e.flags|=1,Ln(n,e,i,r),e.child)}function Zg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!fm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ax(n,e,s,i,r)):(n=Qc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:dl,t(a,i)&&n.ref===e.ref)return Cr(n,e,r)}return e.flags|=1,n=os(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ax(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(dl(s,i)&&n.ref===e.ref)if(zn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(zn=!0);else return e.lanes=n.lanes,Cr(n,e,r)}return lh(n,e,t,i,r)}function bx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Mt(Da,ti),ti|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Mt(Da,ti),ti|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Mt(Da,ti),ti|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Mt(Da,ti),ti|=i;return Ln(n,e,r,t),e.child}function Rx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function lh(n,e,t,i,r){var s=Vn(t)?Xs:Pn.current;return s=Za(e,s),Ha(e,r),t=tm(n,e,t,i,s,r),i=nm(),n!==null&&!zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Cr(n,e,r)):(Ct&&i&&Vp(e),e.flags|=1,Ln(n,e,t,r),e.child)}function Qg(n,e,t,i,r){if(Vn(t)){var s=!0;xu(e)}else s=!1;if(Ha(e,r),e.stateNode===null)$c(n,e),Ex(e,t,i),ah(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=bi(c):(c=Vn(t)?Xs:Pn.current,c=Za(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Xg(e,a,i,c),Vr=!1;var f=e.memoizedState;a.state=f,wu(e,i,a,r),l=e.memoizedState,o!==i||f!==l||Gn.current||Vr?(typeof u=="function"&&(sh(e,t,u,i),l=e.memoizedState),(o=Vr||jg(e,t,o,i,f,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,nx(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:Ui(e.type,o),a.props=c,h=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=bi(l):(l=Vn(t)?Xs:Pn.current,l=Za(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||f!==l)&&Xg(e,a,i,l),Vr=!1,f=e.memoizedState,a.state=f,wu(e,i,a,r);var x=e.memoizedState;o!==h||f!==x||Gn.current||Vr?(typeof p=="function"&&(sh(e,t,p,i),x=e.memoizedState),(c=Vr||jg(e,t,c,i,f,x,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,x,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,x,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),a.props=i,a.state=x,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return ch(n,e,t,i,s,r)}function ch(n,e,t,i,r,s){Rx(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Fg(e,t,!1),Cr(n,e,s);i=e.stateNode,j1.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Ja(e,n.child,null,s),e.child=Ja(e,null,o,s)):Ln(n,e,o,s),e.memoizedState=i.state,r&&Fg(e,t,!0),e.child}function Cx(n){var e=n.stateNode;e.pendingContext?Og(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Og(n,e.context,!1),Zp(n,e.containerInfo)}function Jg(n,e,t,i,r){return Qa(),jp(r),e.flags|=256,Ln(n,e,t,i),e.child}var uh={dehydrated:null,treeContext:null,retryLane:0};function dh(n){return{baseLanes:n,cachePool:null,transitions:null}}function Px(n,e,t){var i=e.pendingProps,r=Dt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Mt(Dt,r&1),n===null)return ih(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=od(a,i,0,null),n=Bs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=dh(t),e.memoizedState=uh,n):sm(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return X1(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=os(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=os(o,s):(s=Bs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?dh(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=uh,i}return s=n.child,n=s.sibling,i=os(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function sm(n,e){return e=od({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function hc(n,e,t,i){return i!==null&&jp(i),Ja(e,n.child,null,t),n=sm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function X1(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Bd(Error(ue(422))),hc(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=od({mode:"visible",children:i.children},r,0,null),s=Bs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ja(e,n.child,null,a),e.child.memoizedState=dh(a),e.memoizedState=uh,s);if(!(e.mode&1))return hc(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ue(419)),i=Bd(s,i,void 0),hc(n,e,a,i)}if(o=(a&n.childLanes)!==0,zn||o){if(i=un,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Rr(n,r),Hi(i,n,r,-1))}return dm(),i=Bd(Error(ue(421))),hc(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=sE.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,si=is(r.nextSibling),li=e,Ct=!0,Fi=null,n!==null&&(yi[Si++]=yr,yi[Si++]=Sr,yi[Si++]=Ys,yr=n.id,Sr=n.overflow,Ys=e),e=sm(e,i.children),e.flags|=4096,e)}function e_(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),rh(n.return,e,t)}function zd(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Nx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ln(n,e,i.children,t),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&e_(n,t,e);else if(n.tag===19)e_(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Mt(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Tu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),zd(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Tu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}zd(e,!0,t,null,s);break;case"together":zd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function $c(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Cr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),$s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ue(153));if(e.child!==null){for(n=e.child,t=os(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=os(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Y1(n,e,t){switch(e.tag){case 3:Cx(e),Qa();break;case 5:ix(e);break;case 1:Vn(e.type)&&xu(e);break;case 4:Zp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Mt(Mu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Mt(Dt,Dt.current&1),e.flags|=128,null):t&e.child.childLanes?Px(n,e,t):(Mt(Dt,Dt.current&1),n=Cr(n,e,t),n!==null?n.sibling:null);Mt(Dt,Dt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Nx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Mt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,bx(n,e,t)}return Cr(n,e,t)}var Lx,fh,Dx,Ix;Lx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};fh=function(){};Dx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Os(nr.current);var s=null;switch(t){case"input":r=If(n,r),i=If(n,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=Ff(n,r),i=Ff(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=_u)}Bf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(rl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(rl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&At("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Ix=function(n,e,t,i){t!==i&&(e.flags|=4)};function Co(n,e){if(!Ct)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Sn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function q1(n,e,t){var i=e.pendingProps;switch(Wp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(e),null;case 1:return Vn(e.type)&&vu(),Sn(e),null;case 3:return i=e.stateNode,eo(),Rt(Gn),Rt(Pn),Jp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(dc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Fi!==null&&(yh(Fi),Fi=null))),fh(n,e),Sn(e),null;case 5:Qp(e);var r=Os(gl.current);if(t=e.type,n!==null&&e.stateNode!=null)Dx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ue(166));return Sn(e),null}if(n=Os(nr.current),dc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[$i]=e,i[pl]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<zo.length;r++)At(zo[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":cg(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":dg(i,s),At("invalid",i)}Bf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&uc(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&uc(i.textContent,o,n),r=["children",""+o]):rl.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&At("scroll",i)}switch(t){case"input":nc(i),ug(i,s,!0);break;case"textarea":nc(i),fg(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=_u)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=lv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[$i]=e,n[pl]=i,Lx(n,e,!1,!1),e.stateNode=n;e:{switch(a=zf(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<zo.length;r++)At(zo[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":cg(n,i),r=If(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),At("invalid",n);break;case"textarea":dg(n,i),r=Ff(n,i),At("invalid",n);break;default:r=i}Bf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?dv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&cv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&sl(n,l):typeof l=="number"&&sl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(rl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&Cp(n,s,l,a))}switch(t){case"input":nc(n),ug(n,i,!1);break;case"textarea":nc(n),fg(n);break;case"option":i.value!=null&&n.setAttribute("value",""+us(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Fa(n,!!i.multiple,s,!1):i.defaultValue!=null&&Fa(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=_u)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Sn(e),null;case 6:if(n&&e.stateNode!=null)Ix(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ue(166));if(t=Os(gl.current),Os(nr.current),dc(e)){if(i=e.stateNode,t=e.memoizedProps,i[$i]=e,(s=i.nodeValue!==t)&&(n=li,n!==null))switch(n.tag){case 3:uc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&uc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[$i]=e,e.stateNode=i}return Sn(e),null;case 13:if(Rt(Dt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ct&&si!==null&&e.mode&1&&!(e.flags&128))Qv(),Qa(),e.flags|=98560,s=!1;else if(s=dc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ue(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ue(317));s[$i]=e}else Qa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Sn(e),s=!1}else Fi!==null&&(yh(Fi),Fi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Dt.current&1?tn===0&&(tn=3):dm())),e.updateQueue!==null&&(e.flags|=4),Sn(e),null);case 4:return eo(),fh(n,e),n===null&&fl(e.stateNode.containerInfo),Sn(e),null;case 10:return qp(e.type._context),Sn(e),null;case 17:return Vn(e.type)&&vu(),Sn(e),null;case 19:if(Rt(Dt),s=e.memoizedState,s===null)return Sn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Co(s,!1);else{if(tn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=Tu(n),a!==null){for(e.flags|=128,Co(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Mt(Dt,Dt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Yt()>no&&(e.flags|=128,i=!0,Co(s,!1),e.lanes=4194304)}else{if(!i)if(n=Tu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Co(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Ct)return Sn(e),null}else 2*Yt()-s.renderingStartTime>no&&t!==1073741824&&(e.flags|=128,i=!0,Co(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Yt(),e.sibling=null,t=Dt.current,Mt(Dt,i?t&1|2:t&1),e):(Sn(e),null);case 22:case 23:return um(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(Sn(e),e.subtreeFlags&6&&(e.flags|=8192)):Sn(e),null;case 24:return null;case 25:return null}throw Error(ue(156,e.tag))}function $1(n,e){switch(Wp(e),e.tag){case 1:return Vn(e.type)&&vu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return eo(),Rt(Gn),Rt(Pn),Jp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Qp(e),null;case 13:if(Rt(Dt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ue(340));Qa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Rt(Dt),null;case 4:return eo(),null;case 10:return qp(e.type._context),null;case 22:case 23:return um(),null;case 24:return null;default:return null}}var pc=!1,An=!1,K1=typeof WeakSet=="function"?WeakSet:Set,be=null;function La(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Vt(n,e,i)}else t.current=null}function hh(n,e,t){try{t()}catch(i){Vt(n,e,i)}}var t_=!1;function Z1(n,e){if(Kf=pu,n=Bv(),Gp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++c===r&&(o=a),f===s&&++u===i&&(l=a),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Zf={focusedElem:n,selectionRange:t},pu=!1,be=e;be!==null;)if(e=be,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,be=n;else for(;be!==null;){e=be;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var m=x.memoizedProps,_=x.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?m:Ui(e.type,m),_);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ue(163))}}catch(M){Vt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}return x=t_,t_=!1,x}function Zo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&hh(e,t,s)}r=r.next}while(r!==i)}}function sd(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ph(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ux(n){var e=n.alternate;e!==null&&(n.alternate=null,Ux(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[$i],delete e[pl],delete e[eh],delete e[D1],delete e[I1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ox(n){return n.tag===5||n.tag===3||n.tag===4}function n_(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ox(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function mh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=_u));else if(i!==4&&(n=n.child,n!==null))for(mh(n,e,t),n=n.sibling;n!==null;)mh(n,e,t),n=n.sibling}function gh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(gh(n,e,t),n=n.sibling;n!==null;)gh(n,e,t),n=n.sibling}var fn=null,Oi=!1;function Or(n,e,t){for(t=t.child;t!==null;)Fx(n,e,t),t=t.sibling}function Fx(n,e,t){if(tr&&typeof tr.onCommitFiberUnmount=="function")try{tr.onCommitFiberUnmount(Zu,t)}catch{}switch(t.tag){case 5:An||La(t,e);case 6:var i=fn,r=Oi;fn=null,Or(n,e,t),fn=i,Oi=r,fn!==null&&(Oi?(n=fn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):fn.removeChild(t.stateNode));break;case 18:fn!==null&&(Oi?(n=fn,t=t.stateNode,n.nodeType===8?Dd(n.parentNode,t):n.nodeType===1&&Dd(n,t),cl(n)):Dd(fn,t.stateNode));break;case 4:i=fn,r=Oi,fn=t.stateNode.containerInfo,Oi=!0,Or(n,e,t),fn=i,Oi=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&hh(t,e,a),r=r.next}while(r!==i)}Or(n,e,t);break;case 1:if(!An&&(La(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Vt(t,e,o)}Or(n,e,t);break;case 21:Or(n,e,t);break;case 22:t.mode&1?(An=(i=An)||t.memoizedState!==null,Or(n,e,t),An=i):Or(n,e,t);break;default:Or(n,e,t)}}function i_(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new K1),e.forEach(function(i){var r=aE.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ni(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:fn=o.stateNode,Oi=!1;break e;case 3:fn=o.stateNode.containerInfo,Oi=!0;break e;case 4:fn=o.stateNode.containerInfo,Oi=!0;break e}o=o.return}if(fn===null)throw Error(ue(160));Fx(s,a,r),fn=null,Oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Vt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)kx(e,n),e=e.sibling}function kx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ni(e,n),Vi(n),i&4){try{Zo(3,n,n.return),sd(3,n)}catch(m){Vt(n,n.return,m)}try{Zo(5,n,n.return)}catch(m){Vt(n,n.return,m)}}break;case 1:Ni(e,n),Vi(n),i&512&&t!==null&&La(t,t.return);break;case 5:if(Ni(e,n),Vi(n),i&512&&t!==null&&La(t,t.return),n.flags&32){var r=n.stateNode;try{sl(r,"")}catch(m){Vt(n,n.return,m)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&av(r,s),zf(o,a);var c=zf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],h=l[a+1];u==="style"?dv(r,h):u==="dangerouslySetInnerHTML"?cv(r,h):u==="children"?sl(r,h):Cp(r,u,h,c)}switch(o){case"input":Uf(r,s);break;case"textarea":ov(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Fa(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Fa(r,!!s.multiple,s.defaultValue,!0):Fa(r,!!s.multiple,s.multiple?[]:"",!1))}r[pl]=s}catch(m){Vt(n,n.return,m)}}break;case 6:if(Ni(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(ue(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(m){Vt(n,n.return,m)}}break;case 3:if(Ni(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{cl(e.containerInfo)}catch(m){Vt(n,n.return,m)}break;case 4:Ni(e,n),Vi(n);break;case 13:Ni(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(lm=Yt())),i&4&&i_(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(An=(c=An)||u,Ni(e,n),An=c):Ni(e,n),Vi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(be=n,u=n.child;u!==null;){for(h=be=u;be!==null;){switch(f=be,p=f.child,f.tag){case 0:case 11:case 14:case 15:Zo(4,f,f.return);break;case 1:La(f,f.return);var x=f.stateNode;if(typeof x.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(m){Vt(i,t,m)}}break;case 5:La(f,f.return);break;case 22:if(f.memoizedState!==null){s_(h);continue}}p!==null?(p.return=f,be=p):s_(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=uv("display",a))}catch(m){Vt(n,n.return,m)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(m){Vt(n,n.return,m)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ni(e,n),Vi(n),i&4&&i_(n);break;case 21:break;default:Ni(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Ox(t)){var i=t;break e}t=t.return}throw Error(ue(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(sl(r,""),i.flags&=-33);var s=n_(n);gh(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=n_(n);mh(n,o,a);break;default:throw Error(ue(161))}}catch(l){Vt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Q1(n,e,t){be=n,Bx(n)}function Bx(n,e,t){for(var i=(n.mode&1)!==0;be!==null;){var r=be,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||pc;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||An;o=pc;var c=An;if(pc=a,(An=l)&&!c)for(be=r;be!==null;)a=be,l=a.child,a.tag===22&&a.memoizedState!==null?a_(r):l!==null?(l.return=a,be=l):a_(r);for(;s!==null;)be=s,Bx(s),s=s.sibling;be=r,pc=o,An=c}r_(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,be=s):r_(n)}}function r_(n){for(;be!==null;){var e=be;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||sd(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ui(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Gg(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Gg(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&cl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ue(163))}An||e.flags&512&&ph(e)}catch(f){Vt(e,e.return,f)}}if(e===n){be=null;break}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}}function s_(n){for(;be!==null;){var e=be;if(e===n){be=null;break}var t=e.sibling;if(t!==null){t.return=e.return,be=t;break}be=e.return}}function a_(n){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{sd(4,e)}catch(l){Vt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Vt(e,r,l)}}var s=e.return;try{ph(e)}catch(l){Vt(e,s,l)}break;case 5:var a=e.return;try{ph(e)}catch(l){Vt(e,a,l)}}}catch(l){Vt(e,e.return,l)}if(e===n){be=null;break}var o=e.sibling;if(o!==null){o.return=e.return,be=o;break}be=e.return}}var J1=Math.ceil,Ru=Lr.ReactCurrentDispatcher,am=Lr.ReactCurrentOwner,Ai=Lr.ReactCurrentBatchConfig,lt=0,un=null,Zt=null,pn=0,ti=0,Da=xs(0),tn=0,yl=null,$s=0,ad=0,om=0,Qo=null,kn=null,lm=0,no=1/0,pr=null,Cu=!1,_h=null,ss=null,mc=!1,qr=null,Pu=0,Jo=0,vh=null,Kc=-1,Zc=0;function Dn(){return lt&6?Yt():Kc!==-1?Kc:Kc=Yt()}function as(n){return n.mode&1?lt&2&&pn!==0?pn&-pn:O1.transition!==null?(Zc===0&&(Zc=Ev()),Zc):(n=gt,n!==0||(n=window.event,n=n===void 0?16:Pv(n.type)),n):1}function Hi(n,e,t,i){if(50<Jo)throw Jo=0,vh=null,Error(ue(185));Fl(n,t,i),(!(lt&2)||n!==un)&&(n===un&&(!(lt&2)&&(ad|=t),tn===4&&jr(n,pn)),Wn(n,i),t===1&&lt===0&&!(e.mode&1)&&(no=Yt()+500,nd&&ys()))}function Wn(n,e){var t=n.callbackNode;OM(n,e);var i=hu(n,n===un?pn:0);if(i===0)t!==null&&mg(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&mg(t),e===1)n.tag===0?U1(o_.bind(null,n)):$v(o_.bind(null,n)),N1(function(){!(lt&6)&&ys()}),t=null;else{switch(wv(i)){case 1:t=Ip;break;case 4:t=Sv;break;case 16:t=fu;break;case 536870912:t=Mv;break;default:t=fu}t=Yx(t,zx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function zx(n,e){if(Kc=-1,Zc=0,lt&6)throw Error(ue(327));var t=n.callbackNode;if(Ga()&&n.callbackNode!==t)return null;var i=hu(n,n===un?pn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Nu(n,i);else{e=i;var r=lt;lt|=2;var s=Gx();(un!==n||pn!==e)&&(pr=null,no=Yt()+500,ks(n,e));do try{nE();break}catch(o){Hx(n,o)}while(!0);Yp(),Ru.current=s,lt=r,Zt!==null?e=0:(un=null,pn=0,e=tn)}if(e!==0){if(e===2&&(r=jf(n),r!==0&&(i=r,e=xh(n,r))),e===1)throw t=yl,ks(n,0),jr(n,i),Wn(n,Yt()),t;if(e===6)jr(n,i);else{if(r=n.current.alternate,!(i&30)&&!eE(r)&&(e=Nu(n,i),e===2&&(s=jf(n),s!==0&&(i=s,e=xh(n,s))),e===1))throw t=yl,ks(n,0),jr(n,i),Wn(n,Yt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ue(345));case 2:Ls(n,kn,pr);break;case 3:if(jr(n,i),(i&130023424)===i&&(e=lm+500-Yt(),10<e)){if(hu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Dn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Jf(Ls.bind(null,n,kn,pr),e);break}Ls(n,kn,pr);break;case 4:if(jr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-zi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Yt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*J1(i/1960))-i,10<i){n.timeoutHandle=Jf(Ls.bind(null,n,kn,pr),i);break}Ls(n,kn,pr);break;case 5:Ls(n,kn,pr);break;default:throw Error(ue(329))}}}return Wn(n,Yt()),n.callbackNode===t?zx.bind(null,n):null}function xh(n,e){var t=Qo;return n.current.memoizedState.isDehydrated&&(ks(n,e).flags|=256),n=Nu(n,e),n!==2&&(e=kn,kn=t,e!==null&&yh(e)),n}function yh(n){kn===null?kn=n:kn.push.apply(kn,n)}function eE(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Gi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function jr(n,e){for(e&=~om,e&=~ad,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-zi(e),i=1<<t;n[t]=-1,e&=~i}}function o_(n){if(lt&6)throw Error(ue(327));Ga();var e=hu(n,0);if(!(e&1))return Wn(n,Yt()),null;var t=Nu(n,e);if(n.tag!==0&&t===2){var i=jf(n);i!==0&&(e=i,t=xh(n,i))}if(t===1)throw t=yl,ks(n,0),jr(n,e),Wn(n,Yt()),t;if(t===6)throw Error(ue(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ls(n,kn,pr),Wn(n,Yt()),null}function cm(n,e){var t=lt;lt|=1;try{return n(e)}finally{lt=t,lt===0&&(no=Yt()+500,nd&&ys())}}function Ks(n){qr!==null&&qr.tag===0&&!(lt&6)&&Ga();var e=lt;lt|=1;var t=Ai.transition,i=gt;try{if(Ai.transition=null,gt=1,n)return n()}finally{gt=i,Ai.transition=t,lt=e,!(lt&6)&&ys()}}function um(){ti=Da.current,Rt(Da)}function ks(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,P1(t)),Zt!==null)for(t=Zt.return;t!==null;){var i=t;switch(Wp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vu();break;case 3:eo(),Rt(Gn),Rt(Pn),Jp();break;case 5:Qp(i);break;case 4:eo();break;case 13:Rt(Dt);break;case 19:Rt(Dt);break;case 10:qp(i.type._context);break;case 22:case 23:um()}t=t.return}if(un=n,Zt=n=os(n.current,null),pn=ti=e,tn=0,yl=null,om=ad=$s=0,kn=Qo=null,Us!==null){for(e=0;e<Us.length;e++)if(t=Us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Us=null}return n}function Hx(n,e){do{var t=Zt;try{if(Yp(),Yc.current=bu,Au){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Au=!1}if(qs=0,cn=en=Ft=null,Ko=!1,_l=0,am.current=null,t===null||t.return===null){tn=1,yl=e,Zt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=pn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=qg(a);if(p!==null){p.flags&=-257,$g(p,a,o,s,e),p.mode&1&&Yg(s,c,e),e=p,l=c;var x=e.updateQueue;if(x===null){var m=new Set;m.add(l),e.updateQueue=m}else x.add(l);break e}else{if(!(e&1)){Yg(s,c,e),dm();break e}l=Error(ue(426))}}else if(Ct&&o.mode&1){var _=qg(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),$g(_,a,o,s,e),jp(to(l,o));break e}}s=l=to(l,o),tn!==4&&(tn=2),Qo===null?Qo=[s]:Qo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=wx(s,l,e);Hg(s,d);break e;case 1:o=l;var g=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(ss===null||!ss.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Tx(s,o,e);Hg(s,M);break e}}s=s.return}while(s!==null)}Wx(t)}catch(w){e=w,Zt===t&&t!==null&&(Zt=t=t.return);continue}break}while(!0)}function Gx(){var n=Ru.current;return Ru.current=bu,n===null?bu:n}function dm(){(tn===0||tn===3||tn===2)&&(tn=4),un===null||!($s&268435455)&&!(ad&268435455)||jr(un,pn)}function Nu(n,e){var t=lt;lt|=2;var i=Gx();(un!==n||pn!==e)&&(pr=null,ks(n,e));do try{tE();break}catch(r){Hx(n,r)}while(!0);if(Yp(),lt=t,Ru.current=i,Zt!==null)throw Error(ue(261));return un=null,pn=0,tn}function tE(){for(;Zt!==null;)Vx(Zt)}function nE(){for(;Zt!==null&&!bM();)Vx(Zt)}function Vx(n){var e=Xx(n.alternate,n,ti);n.memoizedProps=n.pendingProps,e===null?Wx(n):Zt=e,am.current=null}function Wx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=$1(t,e),t!==null){t.flags&=32767,Zt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Zt=null;return}}else if(t=q1(t,e,ti),t!==null){Zt=t;return}if(e=e.sibling,e!==null){Zt=e;return}Zt=e=n}while(e!==null);tn===0&&(tn=5)}function Ls(n,e,t){var i=gt,r=Ai.transition;try{Ai.transition=null,gt=1,iE(n,e,t,i)}finally{Ai.transition=r,gt=i}return null}function iE(n,e,t,i){do Ga();while(qr!==null);if(lt&6)throw Error(ue(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ue(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(FM(n,s),n===un&&(Zt=un=null,pn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||mc||(mc=!0,Yx(fu,function(){return Ga(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ai.transition,Ai.transition=null;var a=gt;gt=1;var o=lt;lt|=4,am.current=null,Z1(n,t),kx(t,n),E1(Zf),pu=!!Kf,Zf=Kf=null,n.current=t,Q1(t),RM(),lt=o,gt=a,Ai.transition=s}else n.current=t;if(mc&&(mc=!1,qr=n,Pu=r),s=n.pendingLanes,s===0&&(ss=null),NM(t.stateNode),Wn(n,Yt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Cu)throw Cu=!1,n=_h,_h=null,n;return Pu&1&&n.tag!==0&&Ga(),s=n.pendingLanes,s&1?n===vh?Jo++:(Jo=0,vh=n):Jo=0,ys(),null}function Ga(){if(qr!==null){var n=wv(Pu),e=Ai.transition,t=gt;try{if(Ai.transition=null,gt=16>n?16:n,qr===null)var i=!1;else{if(n=qr,qr=null,Pu=0,lt&6)throw Error(ue(331));var r=lt;for(lt|=4,be=n.current;be!==null;){var s=be,a=s.child;if(be.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(be=c;be!==null;){var u=be;switch(u.tag){case 0:case 11:case 15:Zo(8,u,s)}var h=u.child;if(h!==null)h.return=u,be=h;else for(;be!==null;){u=be;var f=u.sibling,p=u.return;if(Ux(u),u===c){be=null;break}if(f!==null){f.return=p,be=f;break}be=p}}}var x=s.alternate;if(x!==null){var m=x.child;if(m!==null){x.child=null;do{var _=m.sibling;m.sibling=null,m=_}while(m!==null)}}be=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,be=a;else e:for(;be!==null;){if(s=be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Zo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,be=d;break e}be=s.return}}var g=n.current;for(be=g;be!==null;){a=be;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,be=S;else e:for(a=g;be!==null;){if(o=be,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:sd(9,o)}}catch(w){Vt(o,o.return,w)}if(o===a){be=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,be=M;break e}be=o.return}}if(lt=r,ys(),tr&&typeof tr.onPostCommitFiberRoot=="function")try{tr.onPostCommitFiberRoot(Zu,n)}catch{}i=!0}return i}finally{gt=t,Ai.transition=e}}return!1}function l_(n,e,t){e=to(t,e),e=wx(n,e,1),n=rs(n,e,1),e=Dn(),n!==null&&(Fl(n,1,e),Wn(n,e))}function Vt(n,e,t){if(n.tag===3)l_(n,n,t);else for(;e!==null;){if(e.tag===3){l_(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ss===null||!ss.has(i))){n=to(t,n),n=Tx(e,n,1),e=rs(e,n,1),n=Dn(),e!==null&&(Fl(e,1,n),Wn(e,n));break}}e=e.return}}function rE(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Dn(),n.pingedLanes|=n.suspendedLanes&t,un===n&&(pn&t)===t&&(tn===4||tn===3&&(pn&130023424)===pn&&500>Yt()-lm?ks(n,0):om|=t),Wn(n,e)}function jx(n,e){e===0&&(n.mode&1?(e=sc,sc<<=1,!(sc&130023424)&&(sc=4194304)):e=1);var t=Dn();n=Rr(n,e),n!==null&&(Fl(n,e,t),Wn(n,t))}function sE(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),jx(n,t)}function aE(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ue(314))}i!==null&&i.delete(e),jx(n,t)}var Xx;Xx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Gn.current)zn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return zn=!1,Y1(n,e,t);zn=!!(n.flags&131072)}else zn=!1,Ct&&e.flags&1048576&&Kv(e,Su,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;$c(n,e),n=e.pendingProps;var r=Za(e,Pn.current);Ha(e,t),r=tm(null,e,i,n,r,t);var s=nm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Vn(i)?(s=!0,xu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Kp(e),r.updater=rd,e.stateNode=r,r._reactInternals=e,ah(e,i,n,t),e=ch(null,e,i,!0,s,t)):(e.tag=0,Ct&&s&&Vp(e),Ln(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch($c(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=lE(i),n=Ui(i,n),r){case 0:e=lh(null,e,i,n,t);break e;case 1:e=Qg(null,e,i,n,t);break e;case 11:e=Kg(null,e,i,n,t);break e;case 14:e=Zg(null,e,i,Ui(i.type,n),t);break e}throw Error(ue(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),lh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Qg(n,e,i,r,t);case 3:e:{if(Cx(e),n===null)throw Error(ue(387));i=e.pendingProps,s=e.memoizedState,r=s.element,nx(n,e),wu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=to(Error(ue(423)),e),e=Jg(n,e,i,t,r);break e}else if(i!==r){r=to(Error(ue(424)),e),e=Jg(n,e,i,t,r);break e}else for(si=is(e.stateNode.containerInfo.firstChild),li=e,Ct=!0,Fi=null,t=ex(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Qa(),i===r){e=Cr(n,e,t);break e}Ln(n,e,i,t)}e=e.child}return e;case 5:return ix(e),n===null&&ih(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Qf(i,r)?a=null:s!==null&&Qf(i,s)&&(e.flags|=32),Rx(n,e),Ln(n,e,a,t),e.child;case 6:return n===null&&ih(e),null;case 13:return Px(n,e,t);case 4:return Zp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Ja(e,null,i,t):Ln(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Kg(n,e,i,r,t);case 7:return Ln(n,e,e.pendingProps,t),e.child;case 8:return Ln(n,e,e.pendingProps.children,t),e.child;case 12:return Ln(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Mt(Mu,i._currentValue),i._currentValue=a,s!==null)if(Gi(s.value,a)){if(s.children===r.children&&!Gn.current){e=Cr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Er(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),rh(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ue(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),rh(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Ln(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ha(e,t),r=bi(r),i=i(r),e.flags|=1,Ln(n,e,i,t),e.child;case 14:return i=e.type,r=Ui(i,e.pendingProps),r=Ui(i.type,r),Zg(n,e,i,r,t);case 15:return Ax(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),$c(n,e),e.tag=1,Vn(i)?(n=!0,xu(e)):n=!1,Ha(e,t),Ex(e,i,r),ah(e,i,r,t),ch(null,e,i,!0,n,t);case 19:return Nx(n,e,t);case 22:return bx(n,e,t)}throw Error(ue(156,e.tag))};function Yx(n,e){return yv(n,e)}function oE(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ei(n,e,t,i){return new oE(n,e,t,i)}function fm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function lE(n){if(typeof n=="function")return fm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Np)return 11;if(n===Lp)return 14}return 2}function os(n,e){var t=n.alternate;return t===null?(t=Ei(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Qc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")fm(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case Ea:return Bs(t.children,r,s,e);case Pp:a=8,r|=8;break;case Pf:return n=Ei(12,t,e,r|2),n.elementType=Pf,n.lanes=s,n;case Nf:return n=Ei(13,t,e,r),n.elementType=Nf,n.lanes=s,n;case Lf:return n=Ei(19,t,e,r),n.elementType=Lf,n.lanes=s,n;case iv:return od(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case tv:a=10;break e;case nv:a=9;break e;case Np:a=11;break e;case Lp:a=14;break e;case Gr:a=16,i=null;break e}throw Error(ue(130,n==null?n:typeof n,""))}return e=Ei(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Bs(n,e,t,i){return n=Ei(7,n,i,e),n.lanes=t,n}function od(n,e,t,i){return n=Ei(22,n,i,e),n.elementType=iv,n.lanes=t,n.stateNode={isHidden:!1},n}function Hd(n,e,t){return n=Ei(6,n,null,e),n.lanes=t,n}function Gd(n,e,t){return e=Ei(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function cE(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Md(0),this.expirationTimes=Md(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Md(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function hm(n,e,t,i,r,s,a,o,l){return n=new cE(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ei(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Kp(s),n}function uE(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ma,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function qx(n){if(!n)return ds;n=n._reactInternals;e:{if(ta(n)!==n||n.tag!==1)throw Error(ue(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Vn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ue(171))}if(n.tag===1){var t=n.type;if(Vn(t))return qv(n,t,e)}return e}function $x(n,e,t,i,r,s,a,o,l){return n=hm(t,i,!0,n,r,s,a,o,l),n.context=qx(null),t=n.current,i=Dn(),r=as(t),s=Er(i,r),s.callback=e??null,rs(t,s,r),n.current.lanes=r,Fl(n,r,i),Wn(n,i),n}function ld(n,e,t,i){var r=e.current,s=Dn(),a=as(r);return t=qx(t),e.context===null?e.context=t:e.pendingContext=t,e=Er(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=rs(r,e,a),n!==null&&(Hi(n,r,a,s),Xc(n,r,a)),a}function Lu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function c_(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function pm(n,e){c_(n,e),(n=n.alternate)&&c_(n,e)}function dE(){return null}var Kx=typeof reportError=="function"?reportError:function(n){console.error(n)};function mm(n){this._internalRoot=n}cd.prototype.render=mm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ue(409));ld(n,e,null,null)};cd.prototype.unmount=mm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ks(function(){ld(null,n,null,null)}),e[br]=null}};function cd(n){this._internalRoot=n}cd.prototype.unstable_scheduleHydration=function(n){if(n){var e=bv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Wr.length&&e!==0&&e<Wr[t].priority;t++);Wr.splice(t,0,n),t===0&&Cv(n)}};function gm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ud(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function u_(){}function fE(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Lu(a);s.call(c)}}var a=$x(e,i,n,0,null,!1,!1,"",u_);return n._reactRootContainer=a,n[br]=a.current,fl(n.nodeType===8?n.parentNode:n),Ks(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Lu(l);o.call(c)}}var l=hm(n,0,!1,null,null,!1,!1,"",u_);return n._reactRootContainer=l,n[br]=l.current,fl(n.nodeType===8?n.parentNode:n),Ks(function(){ld(e,l,t,i)}),l}function dd(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Lu(a);o.call(l)}}ld(e,a,n,r)}else a=fE(t,e,n,r,i);return Lu(a)}Tv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Bo(e.pendingLanes);t!==0&&(Up(e,t|1),Wn(e,Yt()),!(lt&6)&&(no=Yt()+500,ys()))}break;case 13:Ks(function(){var i=Rr(n,1);if(i!==null){var r=Dn();Hi(i,n,1,r)}}),pm(n,1)}};Op=function(n){if(n.tag===13){var e=Rr(n,134217728);if(e!==null){var t=Dn();Hi(e,n,134217728,t)}pm(n,134217728)}};Av=function(n){if(n.tag===13){var e=as(n),t=Rr(n,e);if(t!==null){var i=Dn();Hi(t,n,e,i)}pm(n,e)}};bv=function(){return gt};Rv=function(n,e){var t=gt;try{return gt=n,e()}finally{gt=t}};Gf=function(n,e,t){switch(e){case"input":if(Uf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=td(i);if(!r)throw Error(ue(90));sv(i),Uf(i,r)}}}break;case"textarea":ov(n,t);break;case"select":e=t.value,e!=null&&Fa(n,!!t.multiple,e,!1)}};pv=cm;mv=Ks;var hE={usingClientEntryPoint:!1,Events:[Bl,ba,td,fv,hv,cm]},Po={findFiberByHostInstance:Is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pE={bundleType:Po.bundleType,version:Po.version,rendererPackageName:Po.rendererPackageName,rendererConfig:Po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=vv(n),n===null?null:n.stateNode},findFiberByHostInstance:Po.findFiberByHostInstance||dE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gc.isDisabled&&gc.supportsFiber)try{Zu=gc.inject(pE),tr=gc}catch{}}hi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hE;hi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gm(e))throw Error(ue(200));return uE(n,e,null,t)};hi.createRoot=function(n,e){if(!gm(n))throw Error(ue(299));var t=!1,i="",r=Kx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=hm(n,1,!1,null,null,t,!1,i,r),n[br]=e.current,fl(n.nodeType===8?n.parentNode:n),new mm(e)};hi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ue(188)):(n=Object.keys(n).join(","),Error(ue(268,n)));return n=vv(e),n=n===null?null:n.stateNode,n};hi.flushSync=function(n){return Ks(n)};hi.hydrate=function(n,e,t){if(!ud(e))throw Error(ue(200));return dd(null,n,e,!0,t)};hi.hydrateRoot=function(n,e,t){if(!gm(n))throw Error(ue(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=Kx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=$x(e,null,n,1,t??null,r,!1,s,a),n[br]=e.current,fl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new cd(e)};hi.render=function(n,e,t){if(!ud(e))throw Error(ue(200));return dd(null,n,e,!1,t)};hi.unmountComponentAtNode=function(n){if(!ud(n))throw Error(ue(40));return n._reactRootContainer?(Ks(function(){dd(null,null,n,!1,function(){n._reactRootContainer=null,n[br]=null})}),!0):!1};hi.unstable_batchedUpdates=cm;hi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ud(t))throw Error(ue(200));if(n==null||n._reactInternals===void 0)throw Error(ue(38));return dd(n,e,t,!1,i)};hi.version="18.3.1-next-f1338f8080-20240426";function Zx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zx)}catch(n){console.error(n)}}Zx(),Z0.exports=hi;var mE=Z0.exports,d_=mE;Rf.createRoot=d_.createRoot,Rf.hydrateRoot=d_.hydrateRoot;function mr(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Qx(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ci={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Sl={duration:.5,overwrite:!1,delay:0},_m,mn,Pt,wi=1e8,_t=1/wi,Sh=Math.PI*2,gE=Sh/4,_E=0,Jx=Math.sqrt,vE=Math.cos,xE=Math.sin,dn=function(e){return typeof e=="string"},Wt=function(e){return typeof e=="function"},Pr=function(e){return typeof e=="number"},vm=function(e){return typeof e>"u"},rr=function(e){return typeof e=="object"},jn=function(e){return e!==!1},xm=function(){return typeof window<"u"},_c=function(e){return Wt(e)||dn(e)},ey=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,yE=/random\([^)]+\)/g,SE=/,\s*/g,f_=/(?:-?\.?\d|\.)+/gi,ty=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ia=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ny=/[+-]=-?[.\d]+/,ME=/[^,'"\[\]\s]+/gi,EE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,It,Yi,Mh,ym,di={},Du={},iy,ry=function(e){return(Du=io(e,di))&&Kn},Sm=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ml=function(e,t){return!t&&console.warn(e)},sy=function(e,t){return e&&(di[e]=t)&&Du&&(Du[e]=t)||di},El=function(){return 0},wE={suppressEvents:!0,isStart:!0,kill:!1},Jc={suppressEvents:!0,kill:!1},TE={suppressEvents:!0},Mm={},ls=[],Eh={},ay,ni={},Wd={},h_=30,eu=[],Em="",wm=function(e){var t=e[0],i,r;if(rr(t)||Wt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=eu.length;r--&&!eu[r].targetTest(t););i=eu[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Ry(e[r],i)))||e.splice(r,1);return e},zs=function(e){return e._gsap||wm(Ti(e))[0]._gsap},oy=function(e,t,i){return(i=e[t])&&Wt(i)?e[t]():vm(i)&&e.getAttribute&&e.getAttribute(t)||i},Xn=function(e,t){return(e=e.split(",")).forEach(t)||e},Xt=function(e){return Math.round(e*1e5)/1e5||0},Lt=function(e){return Math.round(e*1e7)/1e7||0},Va=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},AE=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Iu=function(){var e=ls.length,t=ls.slice(0),i,r;for(Eh={},ls.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Tm=function(e){return!!(e._initted||e._startAt||e.add)},ly=function(e,t,i,r){ls.length&&!mn&&Iu(),e.render(t,i,!!(mn&&t<0&&Tm(e))),ls.length&&!mn&&Iu()},cy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ME).length<2?t:dn(e)?e.trim():e},uy=function(e){return e},fi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},bE=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},io=function(e,t){for(var i in t)e[i]=t[i];return e},p_=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=rr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Uu=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},el=function(e){var t=e.parent||It,i=e.keyframes?bE(Rn(e.keyframes)):fi;if(jn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},RE=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},dy=function(e,t,i,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},fd=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},fs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Hs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},CE=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},wh=function(e,t,i,r){return e._startAt&&(mn?e._startAt.revert(Jc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},PE=function n(e){return!e||e._ts&&n(e.parent)},m_=function(e){return e._repeat?ro(e._tTime,e=e.duration()+e._rDelay)*e:0},ro=function(e,t){var i=Math.floor(e=Lt(e/t));return e&&i===e?i-1:i},Ou=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},hd=function(e){return e._end=Lt(e._start+(e._tDur/Math.abs(e._ts||e._rts||_t)||0))},pd=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Lt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),hd(e),i._dirty||Hs(i,e)),e},fy=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Ou(e.rawTime(),t),(!t._dur||Hl(0,t.totalDuration(),i)-t._tTime>_t)&&t.render(i,!0)),Hs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-_t}},Ki=function(e,t,i,r){return t.parent&&fs(t),t._start=Lt((Pr(i)?i:!i&&Fu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==It?xi(e,i,t):e._time)+t._delay),t._end=Lt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),dy(e,t,"_first","_last",e._sort?"_start":0),Fu(t)||(e._recent=t),r||fy(e,t),e._ts<0&&pd(e,e._tTime),e},hy=function(e,t){return(di.ScrollTrigger||Sm("scrollTrigger",t))&&di.ScrollTrigger.create(t,e)},py=function(e,t,i,r,s){if(bm(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!mn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ay!==ii.frame)return ls.push(e),e._lazy=[s,r],1},NE=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Fu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},LE=function(e,t,i,r){var s=e.ratio,a=t<0||!t&&(!e._start&&NE(e)&&!(!e._initted&&Fu(e))||(e._ts<0||e._dp._ts<0)&&!Fu(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=Hl(0,e._tDur,t),u=ro(l,o),e._yoyo&&u&1&&(a=1-a),u!==ro(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||mn||r||e._zTime===_t||!t&&e._zTime){if(!e._initted&&py(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?_t:0),i||(i=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&wh(e,t,i,!0),e._onUpdate&&!i&&ai(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&fs(e,1),!i&&!mn&&(ai(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},DE=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},so=function(e,t,i,r){var s=e._repeat,a=Lt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Lt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&pd(e,e._tTime=e._tDur*o),e.parent&&hd(e),i||Hs(e.parent,e),e},g_=function(e){return e instanceof Bn?Hs(e):so(e,e._dur)},IE={_start:0,endTime:El,totalDuration:El},xi=function n(e,t,i){var r=e.labels,s=e._recent||IE,a=e.duration()>=wi?s.endTime(!1):e._dur,o,l,c;return dn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&i&&(l=l/100*(Rn(i)?i[0]:i).totalDuration()),o>1?n(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},tl=function(e,t,i){var r=Pr(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=jn(l.vars.inherit)&&l.parent;a.immediateRender=jn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Kt(t[0],a,t[s+1])},Ss=function(e,t){return e||e===0?t(e):t},Hl=function(e,t,i){return i<e?e:i>t?t:i},bn=function(e,t){return!dn(e)||!(t=EE.exec(e))?"":t[1]},UE=function(e,t,i){return Ss(i,function(r){return Hl(e,t,r)})},Th=[].slice,my=function(e,t){return e&&rr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&rr(e[0]))&&!e.nodeType&&e!==Yi},OE=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return dn(r)&&!t||my(r,1)?(s=i).push.apply(s,Ti(r)):i.push(r)})||i},Ti=function(e,t,i){return Pt&&!t&&Pt.selector?Pt.selector(e):dn(e)&&!i&&(Mh||!ao())?Th.call((t||ym).querySelectorAll(e),0):Rn(e)?OE(e,i):my(e)?Th.call(e,0):e?[e]:[]},Ah=function(e){return e=Ti(e)[0]||Ml("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Ti(t,i.querySelectorAll?i:i===e?Ml("Invalid scope")||ym.createElement("div"):e)}},gy=function(e){return e.sort(function(){return .5-Math.random()})},_y=function(e){if(Wt(e))return e;var t=rr(e)?e:{each:e},i=Gs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,h=r;return dn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],h=r[1]),function(f,p,x){var m=(x||t).length,_=a[m],d,g,S,M,w,A,v,E,N;if(!_){if(N=t.grid==="auto"?0:(t.grid||[1,wi])[1],!N){for(v=-wi;v<(v=x[N++].getBoundingClientRect().left)&&N<m;);N<m&&N--}for(_=a[m]=[],d=l?Math.min(N,m)*u-.5:r%N,g=N===wi?0:l?m*h/N-.5:r/N|0,v=0,E=wi,A=0;A<m;A++)S=A%N-d,M=g-(A/N|0),_[A]=w=c?Math.abs(c==="y"?M:S):Jx(S*S+M*M),w>v&&(v=w),w<E&&(E=w);r==="random"&&gy(_),_.max=v-E,_.min=E,_.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(N>m?m-1:c?c==="y"?m/N:N:Math.max(N,m/N))||0)*(r==="edges"?-1:1),_.b=m<0?s-m:s,_.u=bn(t.amount||t.each)||0,i=i&&m<0?$E(i):i}return m=(_[f]-_.min)/_.max||0,Lt(_.b+(i?i(m):m)*_.v)+_.u}},bh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Lt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Pr(i)?0:bn(i))}},vy=function(e,t){var i=Rn(e),r,s;return!i&&rr(e)&&(r=i=e.radius||wi,e.values?(e=Ti(e.values),(s=!Pr(e[0]))&&(r*=r)):e=bh(e.increment)),Ss(t,i?Wt(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=wi,u=0,h=e.length,f,p;h--;)s?(f=e[h].x-o,p=e[h].y-l,f=f*f+p*p):f=Math.abs(e[h]-o),f<c&&(c=f,u=h);return u=!r||c<=r?e[u]:a,s||u===a||Pr(a)?u:u+bn(a)}:bh(e))},xy=function(e,t,i,r){return Ss(Rn(e)?!t:i===!0?!!(i=0):!r,function(){return Rn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},FE=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,a){return a(s)},r)}},kE=function(e,t){return function(i){return e(parseFloat(i))+(t||bn(i))}},BE=function(e,t,i){return Sy(e,t,0,1,i)},yy=function(e,t,i){return Ss(i,function(r){return e[~~t(r)]})},zE=function n(e,t,i){var r=t-e;return Rn(e)?yy(e,n(0,e.length),t):Ss(i,function(s){return(r+(s-e)%r)%r+e})},HE=function n(e,t,i){var r=t-e,s=r*2;return Rn(e)?yy(e,n(0,e.length-1),t):Ss(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},wl=function(e){return e.replace(yE,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(SE);return xy(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Sy=function(e,t,i,r,s){var a=t-e,o=r-i;return Ss(s,function(l){return i+((l-e)/a*o||0)})},GE=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var a=dn(e),o={},l,c,u,h,f;if(i===!0&&(r=1)&&(i=null),a)e={p:e},t={p:t};else if(Rn(e)&&!Rn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(n(e[c-1],e[c]));h--,s=function(x){x*=h;var m=Math.min(f,~~x);return u[m](x-m)},i=t}else r||(e=io(Rn(e)?[]:{},e));if(!u){for(l in t)Am.call(o,e,l,"get",t[l]);s=function(x){return Pm(x,o)||(a?e.p:e)}}}return Ss(i,s)},__=function(e,t,i){var r=e.labels,s=wi,a,o,l;for(a in r)o=r[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ai=function(e,t,i){var r=e.vars,s=r[t],a=Pt,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&ls.length&&Iu(),o&&(Pt=o),u=l?s.apply(c,l):s.call(c),Pt=a,u},Ho=function(e){return fs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!mn),e.progress()<1&&ai(e,"onInterrupt"),e},Ua,My=[],Ey=function(e){if(e)if(e=!e.name&&e.default||e,xm()||e.headless){var t=e.name,i=Wt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:El,render:Pm,add:Am,kill:sw,modifier:rw,rawVars:0},a={targetTest:0,get:0,getSetter:Cm,aliases:{},register:0};if(ao(),e!==r){if(ni[t])return;fi(r,fi(Uu(e,s),a)),io(r.prototype,io(s,Uu(e,a))),ni[r.prop=t]=r,e.targetTest&&(eu.push(r),Mm[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}sy(t,r),e.register&&e.register(Kn,r,Yn)}else My.push(e)},xt=255,Go={aqua:[0,xt,xt],lime:[0,xt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,xt],navy:[0,0,128],white:[xt,xt,xt],olive:[128,128,0],yellow:[xt,xt,0],orange:[xt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[xt,0,0],pink:[xt,192,203],cyan:[0,xt,xt],transparent:[xt,xt,xt,0]},jd=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*xt+.5|0},wy=function(e,t,i){var r=e?Pr(e)?[e>>16,e>>8&xt,e&xt]:0:Go.black,s,a,o,l,c,u,h,f,p,x;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Go[e])r=Go[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&xt,r&xt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&xt,e&xt]}else if(e.substr(0,3)==="hsl"){if(r=x=e.match(f_),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=jd(l+1/3,s,a),r[1]=jd(l,s,a),r[2]=jd(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(ty),i&&r.length<4&&(r[3]=1),r}else r=e.match(f_)||Go.transparent;r=r.map(Number)}return t&&!x&&(s=r[0]/xt,a=r[1]/xt,o=r[2]/xt,h=Math.max(s,a,o),f=Math.min(s,a,o),u=(h+f)/2,h===f?l=c=0:(p=h-f,c=u>.5?p/(2-h-f):p/(h+f),l=h===s?(a-o)/p+(a<o?6:0):h===a?(o-s)/p+2:(s-a)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},Ty=function(e){var t=[],i=[],r=-1;return e.split(cs).forEach(function(s){var a=s.match(Ia)||[];t.push.apply(t,a),i.push(r+=a.length+1)}),t.c=i,t},v_=function(e,t,i){var r="",s=(e+r).match(cs),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=wy(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(u=Ty(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(cs,"1").split(Ia),h=c.length-1;o<h;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(cs),h=c.length-1;o<h;o++)r+=c[o]+s[o];return r+c[h]},cs=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Go)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),VE=/hsl[a]?\(/,Ay=function(e){var t=e.join(" "),i;if(cs.lastIndex=0,cs.test(t))return i=VE.test(t),e[1]=v_(e[1],i),e[0]=v_(e[0],i,Ty(e[1])),!0},Tl,ii=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,c,u,h,f,p,x=function m(_){var d=n()-r,g=_===!0,S,M,w,A;if((d>e||d<0)&&(i+=d-t),r+=d,w=r-i,S=w-a,(S>0||g)&&(A=++h.frame,f=w-h.time*1e3,h.time=w=w/1e3,a+=S+(S>=s?0:s-S),M=1),g||(l=c(m)),M)for(p=0;p<o.length;p++)o[p](w,f,A,_)};return h={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){iy&&(!Mh&&xm()&&(Yi=Mh=window,ym=Yi.document||{},di.gsap=Kn,(Yi.gsapVersions||(Yi.gsapVersions=[])).push(Kn.version),ry(Du||Yi.GreenSockGlobals||!Yi.gsap&&Yi||{}),My.forEach(Ey)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(_){return setTimeout(_,a-h.time*1e3+1|0)},Tl=1,x(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Tl=0,c=El},lagSmoothing:function(_,d){e=_||1/0,t=Math.min(d||33,e)},fps:function(_){s=1e3/(_||240),a=h.time*1e3+s},add:function(_,d,g){var S=d?function(M,w,A,v){_(M,w,A,v),h.remove(S)}:_;return h.remove(_),o[g?"unshift":"push"](S),ao(),S},remove:function(_,d){~(d=o.indexOf(_))&&o.splice(d,1)&&p>=d&&p--},_listeners:o},h}(),ao=function(){return!Tl&&ii.wake()},at={},WE=/^[\d.\-M][\d.\-,\s]/,jE=/["']/g,XE=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(jE,"").trim():+c,r=l.substr(o+1).trim();return t},YE=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},qE=function(e){var t=(e+"").split("("),i=at[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[XE(t[1])]:YE(e).split(",").map(cy)):at._CE&&WE.test(e)?at._CE("",e):i},$E=function(e){return function(t){return 1-e(1-t)}},Gs=function(e,t){return e&&(Wt(e)?e:at[e]||qE(e))||t},na=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},a;return Xn(e,function(o){at[o]=di[o]=s,at[a=o.toLowerCase()]=i;for(var l in s)at[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=at[o+"."+l]=s[l]}),s},by=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Xd=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/Sh*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*xE((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:by(o);return s=Sh/s,l.config=function(c,u){return n(e,c,u)},l},Yd=function n(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:by(i);return r.config=function(s){return n(e,s)},r};Xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;na(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});at.Linear.easeNone=at.none=at.Linear.easeIn;na("Elastic",Xd("in"),Xd("out"),Xd());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(o){return o<t?n*o*o:o<i?n*Math.pow(o-1.5/e,2)+.75:o<r?n*(o-=2.25/e)*o+.9375:n*Math.pow(o-2.625/e,2)+.984375};na("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);na("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});na("Circ",function(n){return-(Jx(1-n*n)-1)});na("Sine",function(n){return n===1?1:-vE(n*gE)+1});na("Back",Yd("in"),Yd("out"),Yd());at.SteppedEase=at.steps=di.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,a=1-_t;return function(o){return((r*Hl(0,a,o)|0)+s)*i}}};Sl.ease=at["quad.out"];Xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Em+=n+","+n+"Params,"});var Ry=function(e,t){this.id=_E++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:oy,this.set=t?t.getSetter:Cm},Al=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,so(this,+t.duration,1,1),this.data=t.data,Pt&&(this._ctx=Pt,Pt.data.push(this)),Tl||ii.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,so(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(ao(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(pd(this,i),!s._dp||s.parent||fy(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Ki(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===_t||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),ly(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+m_(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+m_(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?ro(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-_t?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Ou(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-_t?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Hl(-Math.abs(this._delay),o,s),r!==!1),hd(this),CE(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ao(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==_t,a;if(s)for(this._tTime-=_t,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+_t){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Lt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ki(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(jn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ou(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=TE);var r=mn;return mn=i,Tm(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),mn=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,g_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,g_(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(xi(this,i),jn(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,jn(r)),this._dur||(this._zTime=-_t),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-_t:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-_t,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-_t)},e.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=Wt(i)?i:uy,l=function(){var u=r.then;r.then=null,s&&s(),Wt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=u),a(o),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ho(this)},n}();fi(Al.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-_t,_prom:0,_ps:!1,_rts:1});var Bn=function(n){Qx(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=jn(i.sortChildren),It&&Ki(i.parent||It,mr(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&hy(mr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return tl(0,arguments,this),this},t.from=function(r,s,a){return tl(1,arguments,this),this},t.fromTo=function(r,s,a,o){return tl(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,el(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Kt(r,s,xi(this,a),1),this},t.call=function(r,s,a){return Ki(this,Kt.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Kt(r,a,xi(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,el(a).immediateRender=jn(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,h){return o.startAt=a,el(o).immediateRender=jn(o.immediateRender),this.staggerTo(r,s,o,l,c,u,h)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Lt(r),h=this._zTime<0!=r<0&&(this._initted||!c),f,p,x,m,_,d,g,S,M,w,A,v;if(this!==It&&u>l&&r>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),f=u,M=this._start,S=this._ts,d=!S,h&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(A=this._yoyo,_=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,a);if(f=Lt(u%_),u===l?(m=this._repeat,f=c):(w=Lt(u/_),m=~~w,m&&m===w&&(f=c,m--),f>c&&(f=c)),w=ro(this._tTime,_),!o&&this._tTime&&w!==m&&this._tTime-w*_-this._dur<=0&&(w=m),A&&m&1&&(f=c-f,v=1),m!==w&&!this._lock){var E=A&&w&1,N=E===(A&&m&1);if(m<w&&(E=!E),o=E?0:u%c?c:u,this._lock=1,this.render(o||(v?0:Lt(m*_)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=m),o&&o!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,N&&(this._lock=2,o=E?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=DE(this,Lt(o),Lt(f)),g&&(u-=f-(f=g._start))),this._tTime=u,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&c&&!s&&!w&&(ai(this,"onStart"),this._tTime!==u))return this;if(f>=o&&r>=0)for(p=this._first;p;){if(x=p._next,(p._act||f>=p._start)&&p._ts&&g!==p){if(p.parent!==this)return this.render(r,s,a);if(p.render(p._ts>0?(f-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(f-p._start)*p._ts,s,a),f!==this._time||!this._ts&&!d){g=0,x&&(u+=this._zTime=-_t);break}}p=x}else{p=this._last;for(var C=r<0?r:f;p;){if(x=p._prev,(p._act||C<=p._end)&&p._ts&&g!==p){if(p.parent!==this)return this.render(r,s,a);if(p.render(p._ts>0?(C-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(C-p._start)*p._ts,s,a||mn&&Tm(p)),f!==this._time||!this._ts&&!d){g=0,x&&(u+=this._zTime=C?-_t:_t);break}}p=x}}if(g&&!s&&(this.pause(),g.render(f>=o?0:-_t)._zTime=f>=o?1:-1,this._ts))return this._start=M,hd(this),this.render(r,s,a);this._onUpdate&&!s&&ai(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&fs(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(ai(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(Pr(s)||(s=xi(this,s,r)),!(r instanceof Al)){if(Rn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(dn(r))return this.addLabel(r,s);if(Wt(r))r=Kt.delayedCall(0,r);else return this}return this!==r?Ki(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-wi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Kt?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return dn(r)?this.removeLabel(r):Wt(r)?this.killTweensOf(r):(r.parent===this&&fd(this,r),r===this._recent&&(this._recent=this._last),Hs(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Lt(ii.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=xi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=Kt.delayedCall(0,s||El,a);return o.data="isPause",this._hasPause=1,Ki(this,o,xi(this,r))},t.removePause=function(r){var s=this._first;for(r=xi(this,r);s;)s._start===r&&s.data==="isPause"&&fs(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)$r!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Ti(r),l=this._first,c=Pr(s),u;l;)l instanceof Kt?AE(l._targets,o)&&(c?(!$r||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=xi(a,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,p,x=Kt.to(a,fi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||_t,onStart:function(){if(a.pause(),!p){var _=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());x._dur!==_&&so(x,_,0,1).render(x._time,!0,!0),p=1}u&&u.apply(x,h||[])}},s));return f?x.render(0):x},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,fi({startAt:{time:xi(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),__(this,xi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),__(this,xi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+_t)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=Lt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return Hs(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Hs(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=wi,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ki(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Lt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;so(a,a===It&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(It._ts&&(ly(It,Ou(r,It)),ay=ii.frame),ii.frame>=h_){h_+=ci.autoSleep||120;var s=It._first;if((!s||!s._ts)&&ci.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},e}(Al);fi(Bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var KE=function(e,t,i,r,s,a,o){var l=new Yn(this._pt,e,t,0,1,Dy,null,s),c=0,u=0,h,f,p,x,m,_,d,g;for(l.b=i,l.e=r,i+="",r+="",(d=~r.indexOf("random("))&&(r=wl(r)),a&&(g=[i,r],a(g,e,t),i=g[0],r=g[1]),f=i.match(Vd)||[];h=Vd.exec(r);)x=h[0],m=r.substring(c,h.index),p?p=(p+1)%5:m.substr(-5)==="rgba("&&(p=1),x!==f[u++]&&(_=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:m||u===1?m:",",s:_,c:x.charAt(1)==="="?Va(_,x)-_:parseFloat(x)-_,m:p&&p<4?Math.round:0},c=Vd.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(ny.test(r)||d)&&(l.e=0),this._pt=l,l},Am=function(e,t,i,r,s,a,o,l,c,u){Wt(r)&&(r=r(s||0,e,a));var h=e[t],f=i!=="get"?i:Wt(h)?c?e[t.indexOf("set")||!Wt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,p=Wt(h)?c?tw:Ny:Rm,x;if(dn(r)&&(~r.indexOf("random(")&&(r=wl(r)),r.charAt(1)==="="&&(x=Va(f,r)+(bn(f)||0),(x||x===0)&&(r=x))),!u||f!==r||Rh)return!isNaN(f*r)&&r!==""?(x=new Yn(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?iw:Ly,0,p),c&&(x.fp=c),o&&x.modifier(o,this,e),this._pt=x):(!h&&!(t in e)&&Sm(t,r),KE.call(this,e,t,f,r,p,l||ci.stringFilter,c))},ZE=function(e,t,i,r,s){if(Wt(e)&&(e=nl(e,s,t,i,r)),!rr(e)||e.style&&e.nodeType||Rn(e)||ey(e))return dn(e)?nl(e,s,t,i,r):e;var a={},o;for(o in e)a[o]=nl(e[o],s,t,i,r);return a},Cy=function(e,t,i,r,s,a){var o,l,c,u;if(ni[e]&&(o=new ni[e]).init(s,o.rawVars?t[e]:ZE(t[e],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new Yn(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Ua))for(c=i._ptLookup[i._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},$r,Rh,bm=function n(e,t,i){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,f=r.keyframes,p=r.autoRevert,x=e._dur,m=e._startAt,_=e._targets,d=e.parent,g=d&&d.data==="nested"?d.vars.targets:_,S=e._overwrite==="auto"&&!_m,M=e.timeline,w=r.easeReverse||h,A,v,E,N,C,I,G,W,L,j,U,B,H;if(M&&(!f||!s)&&(s="none"),e._ease=Gs(s,Sl.ease),e._rEase=w&&(Gs(w)||e._ease),e._from=!M&&!!r.runBackwards,e._from&&(e.ratio=1),!M||f&&!r.stagger){if(W=_[0]?zs(_[0]).harness:0,B=W&&r[W.prop],A=Uu(r,Mm),m&&(m._zTime<0&&m.progress(1),t<0&&u&&o&&!p?m.render(-1,!0):m.revert(u&&x?Jc:wE),m._lazy=0),a){if(fs(e._startAt=Kt.set(_,fi({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!m&&jn(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn||!o&&!p)&&e._startAt.revert(Jc),o&&x&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&x&&!m){if(t&&(o=!1),E=fi({overwrite:!1,data:"isFromStart",lazy:o&&!m&&jn(l),immediateRender:o,stagger:0,parent:d},A),B&&(E[W.prop]=B),fs(e._startAt=Kt.set(_,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn?e._startAt.revert(Jc):e._startAt.render(-1,!0)),e._zTime=t,!o)n(e._startAt,_t,_t);else if(!t)return}for(e._pt=e._ptCache=0,l=x&&jn(l)||l&&!x,v=0;v<_.length;v++){if(C=_[v],G=C._gsap||wm(_)[v]._gsap,e._ptLookup[v]=j={},Eh[G.id]&&ls.length&&Iu(),U=g===_?v:g.indexOf(C),W&&(L=new W).init(C,B||A,e,U,g)!==!1&&(e._pt=N=new Yn(e._pt,C,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(O){j[O]=N}),L.priority&&(I=1)),!W||B)for(E in A)ni[E]&&(L=Cy(E,A,e,U,C,g))?L.priority&&(I=1):j[E]=N=Am.call(e,C,E,"get",A[E],U,g,0,r.stringFilter);e._op&&e._op[v]&&e.kill(C,e._op[v]),S&&e._pt&&($r=e,It.killTweensOf(C,j,e.globalTime(t)),H=!e.parent,$r=0),e._pt&&l&&(Eh[G.id]=1)}I&&Iy(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!H,f&&t<=0&&M.render(wi,!0,!0)},QE=function(e,t,i,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,p;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,p=e._targets.length;p--;){if(u=f[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Rh=1,e.vars[t]="+=0",bm(e,o),Rh=0,l?Ml(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(p=c.length;p--;)h=c[p],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=i-u.s,h.e&&(h.e=Xt(i)+bn(h.e)),h.b&&(h.b=u.s+bn(h.b))},JE=function(e,t){var i=e[0]?zs(e[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return t;s=io({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},ew=function(e,t,i,r){var s=t.ease||r||"power1.inOut",a,o;if(Rn(t))o=i[e]||(i[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},nl=function(e,t,i,r,s){return Wt(e)?e.call(t,i,r,s):dn(e)&&~e.indexOf("random(")?wl(e):e},ku=Em+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Py={};Xn(ku+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Py[n]=1});ku=ku.split(",");var Kt=function(n){Qx(e,n);function e(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:el(r))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,p=l.overwrite,x=l.keyframes,m=l.defaults,_=l.scrollTrigger,d=r.parent||It,g=(Rn(i)||ey(i)?Pr(i[0]):"length"in r)?[i]:Ti(i),S,M,w,A,v,E,N,C;if(o._targets=g.length?wm(g):Ml("GSAP target "+i+" not found. https://gsap.com",!ci.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,x||f||_c(c)||_c(u)){r=o.vars;var I=r.easeReverse||r.yoyoEase;if(S=o.timeline=new Bn({data:"nested",defaults:m||{},targets:d&&d.data==="nested"?d.vars.targets:g}),S.kill(),S.parent=S._dp=mr(o),S._start=0,f||_c(c)||_c(u)){if(A=g.length,N=f&&_y(f),rr(f))for(v in f)~ku.indexOf(v)&&(C||(C={}),C[v]=f[v]);for(M=0;M<A;M++)w=Uu(r,Py),w.stagger=0,I&&(w.easeReverse=I),C&&io(w,C),E=g[M],w.duration=+nl(c,mr(o),M,E,g),w.delay=(+nl(u,mr(o),M,E,g)||0)-o._delay,!f&&A===1&&w.delay&&(o._delay=u=w.delay,o._start+=u,w.delay=0),S.to(E,w,N?N(M,E,g):0),S._ease=at.none;S.duration()?c=u=0:o.timeline=0}else if(x){el(fi(S.vars.defaults,{ease:"none"})),S._ease=Gs(x.ease||r.ease||"none");var G=0,W,L,j;if(Rn(x))x.forEach(function(U){return S.to(g,U,">")}),S.duration();else{w={};for(v in x)v==="ease"||v==="easeEach"||ew(v,x[v],w,x.easeEach);for(v in w)for(W=w[v].sort(function(U,B){return U.t-B.t}),G=0,M=0;M<W.length;M++)L=W[M],j={ease:L.e,duration:(L.t-(M?W[M-1].t:0))/100*c},j[v]=L.v,S.to(g,j,G),G+=j.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return p===!0&&!_m&&($r=mr(o),It.killTweensOf(g),$r=0),Ki(d,mr(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(h||!c&&!x&&o._start===Lt(d._time)&&jn(h)&&PE(mr(o))&&d.data!=="nested")&&(o._tTime=-_t,o.render(Math.max(0,-u)||0)),_&&hy(mr(o),_),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-_t&&!u?l:r<_t?0:r,f,p,x,m,_,d,g,S;if(!c)LE(this,r,s,a);else if(h!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,S=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(m*100+r,s,a);if(f=Lt(h%m),h===l?(x=this._repeat,f=c):(_=Lt(h/m),x=~~_,x&&x===_?(f=c,x--):f>c&&(f=c)),d=this._yoyo&&x&1,d&&(f=c-f),_=ro(this._tTime,m),f===o&&!a&&this._initted&&x===_)return this._tTime=h,this;x!==_&&this.vars.repeatRefresh&&!d&&!this._lock&&f!==m&&this._initted&&(this._lock=a=1,this.render(Lt(m*x),!0).invalidate()._lock=0)}if(!this._initted){if(py(this,u?r:f,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&x!==_))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var M=f<o;if(M!==this._inv){var w=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=g=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=g=this._ease(f/c);if(this._from&&(this.ratio=g=1-g),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!s&&!_&&(ai(this,"onStart"),this._tTime!==h))return this;for(p=this._pt;p;)p.r(g,p.d),p=p._next;S&&S.render(r<0?r:S._dur*S._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&wh(this,r,s,a),ai(this,"onUpdate")),this._repeat&&x!==_&&this.vars.onRepeat&&!s&&this.parent&&ai(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&wh(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&fs(this,1),!s&&!(u&&!o)&&(h||o||d)&&(ai(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){Tl||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||bm(this,c),u=this._ease(c/this._dur),QE(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):(pd(this,0),this.parent||dy(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ho(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,$r&&$r.vars.overwrite!==!0)._first||Ho(this),this.parent&&a!==this.timeline.totalDuration()&&so(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Ti(r):o,c=this._ptLookup,u=this._pt,h,f,p,x,m,_,d;if((!s||s==="all")&&RE(o,l))return s==="all"&&(this._pt=0),Ho(this);for(h=this._op=this._op||[],s!=="all"&&(dn(s)&&(m={},Xn(s,function(g){return m[g]=1}),s=m),s=JE(o,s)),d=o.length;d--;)if(~l.indexOf(o[d])){f=c[d],s==="all"?(h[d]=s,x=f,p={}):(p=h[d]=h[d]||{},x=s);for(m in x)_=f&&f[m],_&&((!("kill"in _.d)||_.d.kill(m)===!0)&&fd(this,_,"_pt"),delete f[m]),p!=="all"&&(p[m]=1)}return this._initted&&!this._pt&&u&&Ho(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return tl(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return tl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return It.killTweensOf(r,s,a)},e}(Al);fi(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Xn("staggerTo,staggerFrom,staggerFromTo",function(n){Kt[n]=function(){var e=new Bn,t=Th.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Rm=function(e,t,i){return e[t]=i},Ny=function(e,t,i){return e[t](i)},tw=function(e,t,i,r){return e[t](r.fp,i)},nw=function(e,t,i){return e.setAttribute(t,i)},Cm=function(e,t){return Wt(e[t])?Ny:vm(e[t])&&e.setAttribute?nw:Rm},Ly=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},iw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Dy=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Pm=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},rw=function(e,t,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,i),s=a},sw=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?fd(this,t,"_pt"):t.dep||(i=1),t=r;return!i},aw=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},Iy=function(e){for(var t=e._pt,i,r,s,a;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=i}e._pt=s},Yn=function(){function n(t,i,r,s,a,o,l,c,u){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||Ly,this.d=l||this,this.set=c||Rm,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=aw,this.m=i,this.mt=s,this.tween=r},n}();Xn(Em+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Mm[n]=1});di.TweenMax=di.TweenLite=Kt;di.TimelineLite=di.TimelineMax=Bn;It=new Bn({sortChildren:!1,defaults:Sl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ci.stringFilter=Ay;var Vs=[],tu={},ow=[],x_=0,lw=0,qd=function(e){return(tu[e]||ow).map(function(t){return t()})},bl=function(){var e=Date.now(),t=[];e-x_>2&&(qd("matchMediaInit"),Vs.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,c;for(o in r)a=Yi.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&t.push(i))}),qd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),x_=e,qd("matchMedia"))},Uy=function(){function n(t,i){this.selector=i&&Ah(i),this.data=[],this._r=[],this.isReverted=!1,this.id=lw++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Wt(i)&&(s=r,r=i,i=Wt);var a=this,o=function(){var c=Pt,u=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=Ah(s)),Pt=a,h=r.apply(a,arguments),Wt(h)&&a._r.push(h),Pt=c,a.selector=u,a.isReverted=!1,h};return a.last=o,i===Wt?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var r=Pt;Pt=null,i(this),Pt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Kt&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Vs.length;a--;)Vs[a].id===this.id&&Vs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(bl):o.removeEventListener("change",bl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),cw=function(){function n(t){this.contexts=[],this.scope=t,Pt&&Pt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){rr(i)||(i={matches:i});var a=new Uy(0,s||this.scope),o=a.conditions={},l,c,u;Pt&&!a.selector&&(a.selector=Pt.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(c in i)c==="all"?u=1:(l=Yi.matchMedia(i[c]),l&&(Vs.indexOf(a)<0&&Vs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(bl):l.addEventListener("change",bl),(a._mqs||(a._mqs=[])).push(l)));return u&&r(a,function(h){return a.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),Bu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Ey(r)})},timeline:function(e){return new Bn(e)},getTweensOf:function(e,t){return It.getTweensOf(e,t)},getProperty:function(e,t,i,r){dn(e)&&(e=Ti(e)[0]);var s=zs(e||{}).get,a=i?uy:cy;return i==="native"&&(i=""),e&&(t?a((ni[t]&&ni[t].get||s)(e,t,i,r)):function(o,l,c){return a((ni[o]&&ni[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,i){if(e=Ti(e),e.length>1){var r=e.map(function(u){return Kn.quickSetter(u,t,i)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var a=ni[t],o=zs(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;Ua._pt=0,h.init(e,i?u+i:u,Ua,0,[e]),h.render(1,h),Ua._pt&&Pm(1,Ua)}:o.set(e,l);return a?c:function(u){return c(e,l,i?u+i:u,o,1)}},quickTo:function(e,t,i){var r,s=Kn.to(e,fi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return It.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Gs(e.ease,Sl.ease)),p_(Sl,e||{})},config:function(e){return p_(ci,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!ni[o]&&!di[o]&&Ml(t+" effect requires "+o+" plugin.")}),Wd[t]=function(o,l,c){return i(Ti(o),fi(l||{},s),c)},a&&(Bn.prototype[t]=function(o,l,c){return this.add(Wd[t](o,rr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){at[e]=Gs(t)},parseEase:function(e,t){return arguments.length?Gs(e,t):at},getById:function(e){return It.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Bn(e),r,s;for(i.smoothChildTiming=jn(e.smoothChildTiming),It.remove(i),i._dp=0,i._time=i._tTime=It._time,r=It._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Kt&&r.vars.onComplete===r._targets[0]))&&Ki(i,r,r._start-r._delay),r=s;return Ki(It,i,0),i},context:function(e,t){return e?new Uy(e,t):Pt},matchMedia:function(e){return new cw(e)},matchMediaRefresh:function(){return Vs.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||bl()},addEventListener:function(e,t){var i=tu[e]||(tu[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=tu[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:zE,wrapYoyo:HE,distribute:_y,random:xy,snap:vy,normalize:BE,getUnit:bn,clamp:UE,splitColor:wy,toArray:Ti,selector:Ah,mapRange:Sy,pipe:FE,unitize:kE,interpolate:GE,shuffle:gy},install:ry,effects:Wd,ticker:ii,updateRoot:Bn.updateRoot,plugins:ni,globalTimeline:It,core:{PropTween:Yn,globals:sy,Tween:Kt,Timeline:Bn,Animation:Al,getCache:zs,_removeLinkedListItem:fd,reverting:function(){return mn},context:function(e){return e&&Pt&&(Pt.data.push(e),e._ctx=Pt),Pt},suppressOverwrites:function(e){return _m=e}}};Xn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Bu[n]=Kt[n]});ii.add(Bn.updateRoot);Ua=Bu.to({},{duration:0});var uw=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},dw=function(e,t){var i=e._targets,r,s,a;for(r in t)for(s=i.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=uw(a,r)),a&&a.modifier&&a.modifier(t[r],e,i[s],r))},$d=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(dn(s)&&(l={},Xn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}dw(o,s)}}}},Kn=Bu.registerPlugin({name:"attr",init:function(e,t,i,r,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)mn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},$d("roundProps",bh),$d("modifiers"),$d("snap",vy))||Bu;Kt.version=Bn.version=Kn.version="3.15.1";iy=1;xm()&&ao();at.Power0;at.Power1;at.Power2;at.Power3;at.Power4;at.Linear;at.Quad;at.Cubic;at.Quart;at.Quint;at.Strong;at.Elastic;at.Back;at.SteppedEase;at.Bounce;at.Sine;at.Expo;at.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var y_,Kr,Wa,Nm,Fs,S_,Lm,fw=function(){return typeof window<"u"},Nr={},Ds=180/Math.PI,ja=Math.PI/180,oa=Math.atan2,M_=1e8,Dm=/([A-Z])/g,hw=/(left|right|width|margin|padding|x)/i,pw=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ch=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_w=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Oy=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Fy=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},xw=function(e,t,i){return e.style[t]=i},yw=function(e,t,i){return e.style.setProperty(t,i)},Sw=function(e,t,i){return e._gsap[t]=i},Mw=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Ew=function(e,t,i,r,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},ww=function(e,t,i,r,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},Ut="transform",qn=Ut+"Origin",Tw=function n(e,t){var i=this,r=this.target,s=r.style,a=r._gsap;if(e in Nr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=_r(r,o)}):this.tfm[e]=a.x?a[e]:_r(r,e),e===qn&&(this.tfm.zOrigin=a.zOrigin);else return Zi.transform.split(",").forEach(function(o){return n.call(i,o,t)});if(this.props.indexOf(Ut)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(qn,t,"")),e=Ut}(s||t)&&this.props.push(e,t,s[e])},ky=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Aw=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Dm,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Lm(),(!s||!s.isStart)&&!i[Ut]&&(ky(i),r.zOrigin&&i[qn]&&(i[qn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},By=function(e,t){var i={target:e,props:[],revert:Aw,save:Tw};return e._gsap||Kn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},zy,Ph=function(e,t){var i=Kr.createElementNS?Kr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Kr.createElement(e);return i&&i.style?i:Kr.createElement(e)},oi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Dm,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,oo(t)||t,1)||""},E_="O,Moz,ms,Ms,Webkit".split(","),oo=function(e,t,i){var r=t||Fs,s=r.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(E_[a]+e in s););return a<0?null:(a===3?"ms":a>=0?E_[a]:"")+e},Nh=function(){fw()&&window.document&&(y_=window,Kr=y_.document,Wa=Kr.documentElement,Fs=Ph("div")||{style:{}},Ph("div"),Ut=oo(Ut),qn=Ut+"Origin",Fs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",zy=!!oo("perspective"),Lm=Kn.core.reverting,Nm=1)},w_=function(e){var t=e.ownerSVGElement,i=Ph("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),Wa.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),Wa.removeChild(i),s},T_=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Hy=function(e){var t,i;try{t=e.getBBox()}catch{t=w_(e),i=1}return t&&(t.width||t.height)||i||(t=w_(e)),t&&!t.width&&!t.x&&!t.y?{x:+T_(e,["x","cx","x1"])||0,y:+T_(e,["y","cy","y1"])||0,width:0,height:0}:t},Gy=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Hy(e))},hs=function(e,t){if(t){var i=e.style,r;t in Nr&&t!==qn&&(t=Ut),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Dm,"-$1").toLowerCase())):i.removeAttribute(t)}},Zr=function(e,t,i,r,s,a){var o=new Yn(e._pt,t,i,0,1,a?Fy:Oy);return e._pt=o,o.b=r,o.e=s,e._props.push(i),o},A_={deg:1,rad:1,turn:1},bw={grid:1,flex:1},ps=function n(e,t,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=Fs.style,l=hw.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=r==="px",p=r==="%",x,m,_,d;if(r===a||!s||A_[r]||A_[a])return s;if(a!=="px"&&!f&&(s=n(e,t,i,"px")),d=e.getCTM&&Gy(e),(p||a==="%")&&(Nr[t]||~t.indexOf("adius")))return x=d?e.getBBox()[l?"width":"height"]:e[u],Xt(p?s/x*h:s/100*x);if(o[l?"width":"height"]=h+(f?a:r),m=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,d&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===Kr||!m.appendChild)&&(m=Kr.body),_=m._gsap,_&&p&&_.width&&l&&_.time===ii.time&&!_.uncache)return Xt(s/_.width*h);if(p&&(t==="height"||t==="width")){var g=e.style[t];e.style[t]=h+r,x=e[u],g?e.style[t]=g:hs(e,t)}else(p||a==="%")&&!bw[oi(m,"display")]&&(o.position=oi(e,"position")),m===e&&(o.position="static"),m.appendChild(Fs),x=Fs[u],m.removeChild(Fs),o.position="absolute";return l&&p&&(_=zs(m),_.time=ii.time,_.width=m[u]),Xt(f?x*s/h:x&&s?h/x*s:0)},_r=function(e,t,i,r){var s;return Nm||Nh(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Nr[t]&&t!=="transform"?(s=Cl(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Hu(oi(e,qn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=zu[t]&&zu[t](e,t,i)||oi(e,t)||oy(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ps(e,t,s,i)+i:s},Rw=function(e,t,i,r){if(!i||i==="none"){var s=oo(t,e,1),a=s&&oi(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=oi(e,"borderTopColor"))}var o=new Yn(this._pt,e.style,t,0,1,Dy),l=0,c=0,u,h,f,p,x,m,_,d,g,S,M,w;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=oi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(m=e.style[t],e.style[t]=r,r=oi(e,t)||r,m?e.style[t]=m:hs(e,t)),u=[i,r],Ay(u),i=u[0],r=u[1],f=i.match(Ia)||[],w=r.match(Ia)||[],w.length){for(;h=Ia.exec(r);)_=h[0],g=r.substring(l,h.index),x?x=(x+1)%5:(g.substr(-5)==="rgba("||g.substr(-5)==="hsla(")&&(x=1),_!==(m=f[c++]||"")&&(p=parseFloat(m)||0,M=m.substr((p+"").length),_.charAt(1)==="="&&(_=Va(p,_)+M),d=parseFloat(_),S=_.substr((d+"").length),l=Ia.lastIndex-S.length,S||(S=S||ci.units[t]||M,l===r.length&&(r+=S,o.e+=S)),M!==S&&(p=ps(e,t,m,S)||0),o._pt={_next:o._pt,p:g||c===1?g:",",s:p,c:d-p,m:x&&x<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?Fy:Oy;return ny.test(r)&&(o.e=0),this._pt=o,o},b_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Cw=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=b_[i]||i,t[1]=b_[r]||r,t.join(" ")},Pw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Nr[o]&&(l=1,o=o==="transformOrigin"?qn:Ut),hs(i,o);l&&(hs(i,Ut),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Cl(i,1),a.uncache=1,ky(r)))}},zu={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var a=e._pt=new Yn(e._pt,t,i,0,0,Pw);return a.u=r,a.pr=-10,a.tween=s,e._props.push(i),1}}},Rl=[1,0,0,1,0,0],Vy={},Wy=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},R_=function(e){var t=oi(e,Ut);return Wy(t)?Rl:t.substr(7).match(ty).map(Xt)},Im=function(e,t){var i=e._gsap||zs(e),r=e.style,s=R_(e),a,o,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Rl:s):(s===Rl&&!e.offsetParent&&e!==Wa&&!i.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Wa.appendChild(e)),s=R_(e),l?r.display=l:hs(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Wa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Lh=function(e,t,i,r,s,a){var o=e._gsap,l=s||Im(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,f=o.yOffset||0,p=l[0],x=l[1],m=l[2],_=l[3],d=l[4],g=l[5],S=t.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,A,v,E,N;i?l!==Rl&&(v=p*_-x*m)&&(E=M*(_/v)+w*(-m/v)+(m*g-_*d)/v,N=M*(-x/v)+w*(p/v)-(p*g-x*d)/v,M=E,w=N):(A=Hy(e),M=A.x+(~S[0].indexOf("%")?M/100*A.width:M),w=A.y+(~(S[1]||S[0]).indexOf("%")?w/100*A.height:w)),r||r!==!1&&o.smooth?(d=M-c,g=w-u,o.xOffset=h+(d*p+g*m)-d,o.yOffset=f+(d*x+g*_)-g):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=w,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!i,e.style[qn]="0px 0px",a&&(Zr(a,o,"xOrigin",c,M),Zr(a,o,"yOrigin",u,w),Zr(a,o,"xOffset",h,o.xOffset),Zr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Cl=function(e,t){var i=e._gsap||new Ry(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=oi(e,qn)||"0",u,h,f,p,x,m,_,d,g,S,M,w,A,v,E,N,C,I,G,W,L,j,U,B,H,O,V,X,te,Le,$,le;return u=h=f=m=_=d=g=S=M=0,p=x=1,i.svg=!!(e.getCTM&&Gy(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Ut]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ut]!=="none"?l[Ut]:"")),r.scale=r.rotate=r.translate="none"),v=Im(e,i.svg),i.svg&&(i.uncache?(H=e.getBBox(),c=i.xOrigin-H.x+"px "+(i.yOrigin-H.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),Lh(e,B||c,!!B||i.originIsAbsolute,i.smooth!==!1,v)),w=i.xOrigin||0,A=i.yOrigin||0,v!==Rl&&(I=v[0],G=v[1],W=v[2],L=v[3],u=j=v[4],h=U=v[5],v.length===6?(p=Math.sqrt(I*I+G*G),x=Math.sqrt(L*L+W*W),m=I||G?oa(G,I)*Ds:0,g=W||L?oa(W,L)*Ds+m:0,g&&(x*=Math.abs(Math.cos(g*ja))),i.svg&&(u-=w-(w*I+A*W),h-=A-(w*G+A*L))):(le=v[6],Le=v[7],V=v[8],X=v[9],te=v[10],$=v[11],u=v[12],h=v[13],f=v[14],E=oa(le,te),_=E*Ds,E&&(N=Math.cos(-E),C=Math.sin(-E),B=j*N+V*C,H=U*N+X*C,O=le*N+te*C,V=j*-C+V*N,X=U*-C+X*N,te=le*-C+te*N,$=Le*-C+$*N,j=B,U=H,le=O),E=oa(-W,te),d=E*Ds,E&&(N=Math.cos(-E),C=Math.sin(-E),B=I*N-V*C,H=G*N-X*C,O=W*N-te*C,$=L*C+$*N,I=B,G=H,W=O),E=oa(G,I),m=E*Ds,E&&(N=Math.cos(E),C=Math.sin(E),B=I*N+G*C,H=j*N+U*C,G=G*N-I*C,U=U*N-j*C,I=B,j=H),_&&Math.abs(_)+Math.abs(m)>359.9&&(_=m=0,d=180-d),p=Xt(Math.sqrt(I*I+G*G+W*W)),x=Xt(Math.sqrt(U*U+le*le)),E=oa(j,U),g=Math.abs(E)>2e-4?E*Ds:0,M=$?1/($<0?-$:$):0),i.svg&&(B=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Wy(oi(e,Ut)),B&&e.setAttribute("transform",B))),Math.abs(g)>90&&Math.abs(g)<270&&(s?(p*=-1,g+=m<=0?180:-180,m+=m<=0?180:-180):(x*=-1,g+=g<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=f+a,i.scaleX=Xt(p),i.scaleY=Xt(x),i.rotation=Xt(m)+o,i.rotationX=Xt(_)+o,i.rotationY=Xt(d)+o,i.skewX=g+o,i.skewY=S+o,i.transformPerspective=M+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[qn]=Hu(c)),i.xOffset=i.yOffset=0,i.force3D=ci.force3D,i.renderTransform=i.svg?Lw:zy?jy:Nw,i.uncache=0,i},Hu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Kd=function(e,t,i){var r=bn(t);return Xt(parseFloat(t)+parseFloat(ps(e,"x",i+"px",r)))+r},Nw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,jy(e,t)},Ts="0deg",No="0px",As=") ",jy=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,h=i.rotationX,f=i.skewX,p=i.skewY,x=i.scaleX,m=i.scaleY,_=i.transformPerspective,d=i.force3D,g=i.target,S=i.zOrigin,M="",w=d==="auto"&&e&&e!==1||d===!0;if(S&&(h!==Ts||u!==Ts)){var A=parseFloat(u)*ja,v=Math.sin(A),E=Math.cos(A),N;A=parseFloat(h)*ja,N=Math.cos(A),a=Kd(g,a,v*N*-S),o=Kd(g,o,-Math.sin(A)*-S),l=Kd(g,l,E*N*-S+S)}_!==No&&(M+="perspective("+_+As),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(w||a!==No||o!==No||l!==No)&&(M+=l!==No||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+As),c!==Ts&&(M+="rotate("+c+As),u!==Ts&&(M+="rotateY("+u+As),h!==Ts&&(M+="rotateX("+h+As),(f!==Ts||p!==Ts)&&(M+="skew("+f+", "+p+As),(x!==1||m!==1)&&(M+="scale("+x+", "+m+As),g.style[Ut]=M||"translate(0, 0)"},Lw=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,h=i.scaleX,f=i.scaleY,p=i.target,x=i.xOrigin,m=i.yOrigin,_=i.xOffset,d=i.yOffset,g=i.forceCSS,S=parseFloat(a),M=parseFloat(o),w,A,v,E,N;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ja,c*=ja,w=Math.cos(l)*h,A=Math.sin(l)*h,v=Math.sin(l-c)*-f,E=Math.cos(l-c)*f,c&&(u*=ja,N=Math.tan(c-u),N=Math.sqrt(1+N*N),v*=N,E*=N,u&&(N=Math.tan(u),N=Math.sqrt(1+N*N),w*=N,A*=N)),w=Xt(w),A=Xt(A),v=Xt(v),E=Xt(E)):(w=h,E=f,A=v=0),(S&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(S=ps(p,"x",a,"px"),M=ps(p,"y",o,"px")),(x||m||_||d)&&(S=Xt(S+x-(x*w+m*v)+_),M=Xt(M+m-(x*A+m*E)+d)),(r||s)&&(N=p.getBBox(),S=Xt(S+r/100*N.width),M=Xt(M+s/100*N.height)),N="matrix("+w+","+A+","+v+","+E+","+S+","+M+")",p.setAttribute("transform",N),g&&(p.style[Ut]=N)},Dw=function(e,t,i,r,s){var a=360,o=dn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ds:1),c=l-r,u=r+c+"deg",h,f;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*M_)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*M_)%a-~~(c/a)*a)),e._pt=f=new Yn(e._pt,t,i,r,c,mw),f.e=u,f.u="deg",e._props.push(i),f},C_=function(e,t){for(var i in t)e[i]=t[i];return e},Iw=function(e,t,i){var r=C_({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,u,h,f,p,x;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[Ut]=t,o=Cl(i,1),hs(i,Ut),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Ut],a[Ut]=t,o=Cl(i,1),a[Ut]=c);for(l in Nr)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(p=bn(c),x=bn(u),h=p!==x?ps(i,l,c,x):parseFloat(c),f=parseFloat(u),e._pt=new Yn(e._pt,o,l,h,f-h,Ch),e._pt.u=x||0,e._props.push(l));C_(o,r)};Xn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",a=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(o){return e<2?n+o:"border"+o+n});zu[e>1?"border"+n:n]=function(o,l,c,u,h){var f,p;if(arguments.length<4)return f=a.map(function(x){return _r(o,x,c)}),p=f.join(" "),p.split(f[0]).length===5?f[0]:p;f=(u+"").split(" "),p={},a.forEach(function(x,m){return p[x]=f[m]=f[m]||f[(m-1)/2|0]}),o.init(l,p,h)}});var Xy={name:"css",register:Nh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var a=this._props,o=e.style,l=i.vars.startAt,c,u,h,f,p,x,m,_,d,g,S,M,w,A,v,E,N;Nm||Nh(),this.styles=this.styles||By(e),E=this.styles.props,this.tween=i;for(m in t)if(m!=="autoRound"&&(u=t[m],!(ni[m]&&Cy(m,t,i,r,e,s)))){if(p=typeof u,x=zu[m],p==="function"&&(u=u.call(i,r,e,s),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=wl(u)),x)x(this,e,m,u,i)&&(v=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(m)+"").trim(),u+="",cs.lastIndex=0,cs.test(c)||(_=bn(c),d=bn(u),d?_!==d&&(c=ps(e,m,c,d)+d):_&&(u+=_)),this.add(o,"setProperty",c,u,r,s,0,0,m),a.push(m),E.push(m,0,o[m]);else if(p!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(i,r,e,s):l[m],dn(c)&&~c.indexOf("random(")&&(c=wl(c)),bn(c+"")||c==="auto"||(c+=ci.units[m]||bn(_r(e,m))||""),(c+"").charAt(1)==="="&&(c=_r(e,m))):c=_r(e,m),f=parseFloat(c),g=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),g&&(u=u.substr(2)),h=parseFloat(u),m in Zi&&(m==="autoAlpha"&&(f===1&&_r(e,"visibility")==="hidden"&&h&&(f=0),E.push("visibility",0,o.visibility),Zr(this,o,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),m!=="scale"&&m!=="transform"&&(m=Zi[m],~m.indexOf(",")&&(m=m.split(",")[0]))),S=m in Nr,S){if(this.styles.save(m),N=u,p==="string"&&u.substring(0,6)==="var(--"){if(u=oi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=oi(e,"perspective"),C?e.style.perspective=C:hs(e,"perspective")}h=parseFloat(u)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Cl(e,t.parseTransform),A=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new Yn(this._pt,o,Ut,0,1,w.renderTransform,w,0,-1),M.dep=1),m==="scale")this._pt=new Yn(this._pt,w,"scaleY",w.scaleY,(g?Va(w.scaleY,g+h):h)-w.scaleY||0,Ch),this._pt.u=0,a.push("scaleY",m),m+="X";else if(m==="transformOrigin"){E.push(qn,0,o[qn]),u=Cw(u),w.svg?Lh(e,u,0,A,0,this):(d=parseFloat(u.split(" ")[2])||0,d!==w.zOrigin&&Zr(this,w,"zOrigin",w.zOrigin,d),Zr(this,o,m,Hu(c),Hu(u)));continue}else if(m==="svgOrigin"){Lh(e,u,1,A,0,this);continue}else if(m in Vy){Dw(this,w,m,f,g?Va(f,g+u):u);continue}else if(m==="smoothOrigin"){Zr(this,w,"smooth",w.smooth,u);continue}else if(m==="force3D"){w[m]=u;continue}else if(m==="transform"){Iw(this,u,e);continue}}else m in o||(m=oo(m)||m);if(S||(h||h===0)&&(f||f===0)&&!pw.test(u)&&m in o)_=(c+"").substr((f+"").length),h||(h=0),d=bn(u)||(m in ci.units?ci.units[m]:_),_!==d&&(f=ps(e,m,c,d)),this._pt=new Yn(this._pt,S?w:o,m,f,(g?Va(f,g+h):h)-f,!S&&(d==="px"||m==="zIndex")&&t.autoRound!==!1?vw:Ch),this._pt.u=d||0,S&&N!==u?(this._pt.b=c,this._pt.e=N,this._pt.r=_w):_!==d&&d!=="%"&&(this._pt.b=c,this._pt.r=gw);else if(m in o)Rw.call(this,e,m,c,g?g+u:u);else if(m in e)this.add(e,m,c||e[m],g?g+u:u,r,s);else if(m!=="parseTransform"){Sm(m,u);continue}S||(m in o?E.push(m,0,o[m]):typeof e[m]=="function"?E.push(m,2,e[m]()):E.push(m,1,c||e[m])),a.push(m)}}v&&Iy(this)},render:function(e,t){if(t.tween._time||!Lm())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:_r,aliases:Zi,getSetter:function(e,t,i){var r=Zi[t];return r&&r.indexOf(",")<0&&(t=r),t in Nr&&t!==qn&&(e._gsap.x||_r(e,"x"))?i&&S_===i?t==="scale"?Mw:Sw:(S_=i||{})&&(t==="scale"?Ew:ww):e.style&&!vm(e.style[t])?xw:~t.indexOf("-")?yw:Cm(e,t)},core:{_removeProperty:hs,_getMatrix:Im}};Kn.utils.checkPrefix=oo;Kn.core.getStyleSaver=By;(function(n,e,t,i){var r=Xn(n+","+e+","+t,function(s){Nr[s]=1});Xn(e,function(s){ci.units[s]="deg",Vy[s]=1}),Zi[r[13]]=n+","+e,Xn(i,function(s){var a=s.split(":");Zi[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){ci.units[n]="px"});Kn.registerPlugin(Xy);var yt=Kn.registerPlugin(Xy)||Kn;yt.core.Tween;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Yy=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ow={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=Ee.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>Ee.createElement("svg",{ref:l,...Ow,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:Yy("lucide",r),...o},[...a.map(([c,u])=>Ee.createElement(c,u)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sn=(n,e)=>{const t=Ee.forwardRef(({className:i,...r},s)=>Ee.createElement(Fw,{ref:s,iconNode:e,className:Yy(`lucide-${Uw(n)}`,i),...r}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=sn("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=sn("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=sn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=sn("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=sn("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=sn("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=sn("Focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=sn("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=sn("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=sn("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=sn("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=sn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=sn("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=sn("Snowflake",[["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"m20 16-4-4 4-4",key:"rquw4f"}],["path",{d:"m4 8 4 4-4 4",key:"12s3z9"}],["path",{d:"m16 4-4 4-4-4",key:"1tumq1"}],["path",{d:"m8 20 4-4 4 4",key:"9p200w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=sn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=sn("Wind",[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=sn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=sn("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=sn("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),Qw=["01 // LOADING 9,400 SUPPLIED BUILDING PROFILES","02 // FITTING WASTE & ANOMALY SCREENING ENGINE","03 // COMPILING HOURLY ENERGY FORECAST BASELINES","04 // LOCKING COMFORT & FRESH-AIR SAFETY LIMITS","05 // RENDERING 3D ARCHITECTURAL GLASS TWIN"];function Jw({onComplete:n}){const e=Ee.useRef(null),t=Ee.useRef(null),i=Ee.useRef(null);return Ee.useEffect(()=>{const r=yt.context(()=>{const s=yt.timeline({onComplete:()=>{yt.to(e.current,{yPercent:-100,duration:.52,ease:"power3.inOut",onComplete:n})}}),a={val:0};s.fromTo(".boot-col",{scaleY:0,transformOrigin:"bottom center"},{scaleY:1,duration:.5,stagger:.05,ease:"expo.out"}).fromTo(".boot-headline",{y:22,opacity:0},{y:0,opacity:1,duration:.45,ease:"power3.out"},"-=0.35").fromTo(".boot-line",{x:-12,opacity:0},{x:0,opacity:1,duration:.22,stagger:.12,ease:"power2.out"},"-=0.25").to(t.current,{width:"100%",duration:1.05,ease:"power2.inOut"},.2).to(a,{val:100,duration:1.05,ease:"power2.inOut",onUpdate:()=>{i.current&&(i.current.textContent=`${Math.round(a.val)}%`)}},.2)},e);return()=>r.revert()},[n]),y.jsxs("div",{ref:e,className:"boot-overlay",children:[y.jsx("div",{className:"boot-grid-bg"}),y.jsxs("div",{style:{position:"relative",maxWidth:560,width:"100%"},children:[y.jsxs("div",{style:{display:"flex",alignItems:"flex-end",gap:6,height:52,marginBottom:22},children:[[28,46,54,42,30,48,36].map((r,s)=>y.jsx("div",{className:"boot-col",style:{width:8,height:r,borderRadius:3,background:s===2?"var(--coral)":s%2===0?"var(--accent)":"var(--secondary)"}},s)),y.jsxs("div",{className:"boot-headline",style:{marginLeft:14},children:[y.jsx("div",{style:{fontSize:10.5,letterSpacing:"0.18em",color:"var(--accent-text)"},className:"font-mono",children:"SMART BUILDING INTELLIGENCE // BOOT"}),y.jsx("h1",{style:{margin:"2px 0 0",fontSize:30,fontWeight:800,color:"var(--text-main)"},children:"EcoPulse Agent"})]})]}),y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:22},children:Qw.map((r,s)=>y.jsxs("div",{className:"boot-line font-mono",style:{fontSize:11.5,color:"var(--text-muted)",display:"flex",gap:8},children:[y.jsx("span",{style:{color:"var(--secondary-text)"},children:"OK"}),y.jsx("span",{children:r})]},s))}),y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:6},className:"font-mono",children:[y.jsx("span",{style:{color:"var(--text-dim)"},children:"PREPARING 3D BUILDING TWIN"}),y.jsx("span",{ref:i,style:{color:"var(--accent-text)",fontWeight:700},children:"0%"})]}),y.jsx("div",{style:{height:4,background:"var(--accent-soft)",borderRadius:99,overflow:"hidden"},children:y.jsx("div",{ref:t,style:{width:"0%",height:"100%",background:"linear-gradient(90deg, var(--accent), var(--secondary), var(--coral))"}})})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Um="187",Xa={ROTATE:0,DOLLY:1,PAN:2},Oa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},eT=0,L_=1,tT=2,nu=1,nT=2,Vo=3,Zs=0,$n=1,xr=2,Ya=0,il=1,D_=2,I_=3,U_=4,iT=5,Sa=100,rT=101,sT=102,aT=103,oT=104,lT=200,cT=201,uT=202,dT=203,Ky=204,Zy=205,fT=206,hT=207,pT=208,mT=209,gT=210,_T=211,vT=212,xT=213,yT=214,Dh=0,Ih=1,Uh=2,Pl=3,Oh=4,Fh=5,kh=6,Bh=7,Qy=0,ST=1,MT=2,wr=0,Jy=1,eS=2,tS=3,Om=4,nS=5,iS=6,rS=7,sS=300,lo=301,Nl=302,Zd=303,Qd=304,Ll=1e3,Mr=1001,zh=1002,hn=1003,ET=1004,vc=1005,Hn=1006,Jd=1007,Qr=1008,ri=1009,aS=1010,oS=1011,Dl=1012,Fm=1013,sr=1014,Qi=1015,ar=1016,km=1017,Bm=1018,co=1020,lS=35902,cS=35899,uS=1021,dS=1022,Ji=1023,ms=1026,Jr=1027,fS=1028,zm=1029,Qs=1030,Hm=1031,Gm=1033,iu=33776,ru=33777,su=33778,au=33779,Hh=35840,Gh=35841,Vh=35842,Wh=35843,jh=36196,Xh=37492,Yh=37496,qh=37488,$h=37489,Vu=37490,Kh=37491,Zh=37808,Qh=37809,Jh=37810,ep=37811,tp=37812,np=37813,ip=37814,rp=37815,sp=37816,ap=37817,op=37818,lp=37819,cp=37820,up=37821,dp=36492,fp=36494,hp=36495,pp=36283,mp=36284,Wu=36285,gp=36286,wT=3200,_p=0,TT=1,Xr="",Tn="srgb",ju="srgb-linear",Xu="linear",mt="srgb",ef=7680,AT=519,bT=512,RT=513,CT=514,hS=515,PT=516,NT=517,pS=518,mS=519,LT=35044,O_="300 es",Bi=2e3,Il=2001;function DT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function IT(){const n=Yu("canvas");return n.style.display="block",n}const F_={};function k_(...n){const e="THREE."+n.shift();console.log(e,...n)}function gS(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=gS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=gS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qa(...n){const e=n.join(" ");e in F_||(F_[e]=!0,Ve(...n))}function UT(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const OT={[Dh]:Dh,[Uh]:kh,[Oh]:Oh,[Pl]:Fh,[Ih]:Ih,[kh]:Uh,[Bh]:Bh,[Fh]:Pl};class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=Math.PI/180,vp=180/Math.PI;function Gl(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function FT(n,e){return(n%e+e)%e}function tf(n,e,t){return(1-t)*n+t*e}function kT(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function BT(n,e){if(e.constructor===Float32Array)return n;const t=Vm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function zT(n,e){if(e.constructor===Float32Array)return n;const t=Vm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const HT={DEG2RAD:ou},Jm=class Jm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jm.prototype.isVector2=!0;let He=Jm;class gs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[a+0],p=s[a+1],x=s[a+2],m=s[a+3];if(h!==m||l!==f||c!==p||u!==x){let _=l*f+c*p+u*x+h*m;_<0&&(f=-f,p=-p,x=-x,m=-m,_=-_);let d=1-o;if(_<.9995){const g=Math.acos(_),S=Math.sin(g);d=Math.sin(d*g)/S,o=Math.sin(o*g)/S,l=l*d+f*o,c=c*d+p*o,u=u*d+x*o,h=h*d+m*o}else{l=l*d+f*o,c=c*d+p*o,u=u*d+x*o,h=h*d+m*o;const g=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=g,c*=g,u*=g,h*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],f=s[a+1],p=s[a+2],x=s[a+3];return e[t]=o*x+u*h+l*p-c*f,e[t+1]=l*x+u*f+c*h-o*p,e[t+2]=c*x+u*p+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),f=l(i/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h+f*p*x;break;case"YZX":this._x=f*u*h+c*p*x,this._y=c*p*h+f*u*x,this._z=c*u*x-f*p*h,this._w=c*u*h-f*p*x;break;case"XZY":this._x=f*u*h-c*p*x,this._y=c*p*h-f*u*x,this._z=c*u*x+f*p*h,this._w=c*u*h+f*p*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const eg=class eg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(B_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(B_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eg.prototype.isVector3=!0;let q=eg;const nf=new q,B_=new gs,tg=class tg{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],x=i[8],m=r[0],_=r[3],d=r[6],g=r[1],S=r[4],M=r[7],w=r[2],A=r[5],v=r[8];return s[0]=a*m+o*g+l*w,s[3]=a*_+o*S+l*A,s[6]=a*d+o*M+l*v,s[1]=c*m+u*g+h*w,s[4]=c*_+u*S+h*A,s[7]=c*d+u*M+h*v,s[2]=f*m+p*g+x*w,s[5]=f*_+p*S+x*A,s[8]=f*d+p*M+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,p=c*s-a*l,x=t*h+i*f+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/x;return e[0]=h*m,e[1]=(r*c-u*i)*m,e[2]=(o*i-r*a)*m,e[3]=f*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-o*t)*m,e[6]=p*m,e[7]=(i*l-c*t)*m,e[8]=(a*t-i*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,t)),this}rotate(e){return qa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return qa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tg.prototype.isMatrix3=!0;let je=tg;const rf=new je,z_=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function GT(){const n={enabled:!0,workingColorSpace:ju,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=$a(r.r),r.g=$a(r.g),r.b=$a(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xr?Xu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ju]:{primaries:e,whitePoint:i,transfer:Xu,toXYZ:z_,fromXYZ:H_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:z_,fromXYZ:H_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}const st=GT();function Tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let la;class VT{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{la===void 0&&(la=Yu("canvas")),la.width=e.width,la.height=e.height;const r=la.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=la}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Tr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tr(t[i]/255)*255):t[i]=Tr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let WT=0;class Wm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=Gl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sf(r[a].image)):s.push(sf(r[a]))}else s=sf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function sf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?VT.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let jT=0;const af=new q;class Cn extends Ms{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=Mr,r=Mr,s=Hn,a=Qr,o=Ji,l=ri,c=Cn.DEFAULT_ANISOTROPY,u=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jT++}),this.uuid=Gl(),this.name="",this.source=new Wm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ll:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case zh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ll:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case zh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=sS;Cn.DEFAULT_ANISOTROPY=1;const ng=class ng{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],x=l[9],m=l[2],_=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(p+1)/2,w=(d+1)/2,A=(u+f)/4,v=(h+m)/4,E=(x+_)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=v/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=v/s,r=E/s),this.set(i,r,s,t),this}let g=Math.sqrt((_-x)*(_-x)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(_-x)/g,this.y=(h-m)/g,this.z=(f-u)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ng.prototype.isVector4=!0;let Ot=ng;class XT extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends XT{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _S extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YT extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $u=class $u{constructor(e,t,i,r,s,a,o,l,c,u,h,f,p,x,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,f,p,x,m,_)}set(e,t,i,r,s,a,o,l,c,u,h,f,p,x,m,_){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=x,d[11]=m,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $u().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),s=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*h,x=o*u,m=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=f-m*c,t[9]=-o*l,t[2]=m-f*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,x=c*u,m=c*h;t[0]=f+m*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=m+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,x=c*u,m=c*h;t[0]=f-m*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=m-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*h,x=o*u,m=o*h;t[0]=l*u,t[4]=x*c-p,t[8]=f*c+m,t[1]=l*h,t[5]=m*c+f,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,x=o*l,m=o*c;t[0]=l*u,t[4]=m-f*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+x,t[10]=f-m*h}else if(e.order==="XZY"){const f=a*l,p=a*c,x=o*l,m=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+m,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*u,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qT,e,$T)}lookAt(e,t,i){const r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Fr.crossVectors(i,Qn),Fr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Fr.crossVectors(i,Qn)),Fr.normalize(),xc.crossVectors(Qn,Fr),r[0]=Fr.x,r[4]=xc.x,r[8]=Qn.x,r[1]=Fr.y,r[5]=xc.y,r[9]=Qn.y,r[2]=Fr.z,r[6]=xc.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],x=i[2],m=i[6],_=i[10],d=i[14],g=i[3],S=i[7],M=i[11],w=i[15],A=r[0],v=r[4],E=r[8],N=r[12],C=r[1],I=r[5],G=r[9],W=r[13],L=r[2],j=r[6],U=r[10],B=r[14],H=r[3],O=r[7],V=r[11],X=r[15];return s[0]=a*A+o*C+l*L+c*H,s[4]=a*v+o*I+l*j+c*O,s[8]=a*E+o*G+l*U+c*V,s[12]=a*N+o*W+l*B+c*X,s[1]=u*A+h*C+f*L+p*H,s[5]=u*v+h*I+f*j+p*O,s[9]=u*E+h*G+f*U+p*V,s[13]=u*N+h*W+f*B+p*X,s[2]=x*A+m*C+_*L+d*H,s[6]=x*v+m*I+_*j+d*O,s[10]=x*E+m*G+_*U+d*V,s[14]=x*N+m*W+_*B+d*X,s[3]=g*A+S*C+M*L+w*H,s[7]=g*v+S*I+M*j+w*O,s[11]=g*E+S*G+M*U+w*V,s[15]=g*N+S*W+M*B+w*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],m=e[7],_=e[11],d=e[15],g=l*p-c*f,S=o*p-c*h,M=o*f-l*h,w=a*p-c*u,A=a*f-l*u,v=a*h-o*u;return t*(m*g-_*S+d*M)-i*(x*g-_*w+d*A)+r*(x*S-m*w+d*v)-s*(x*M-m*A+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],m=e[13],_=e[14],d=e[15],g=t*o-i*a,S=t*l-r*a,M=t*c-s*a,w=i*l-r*o,A=i*c-s*o,v=r*c-s*l,E=u*m-h*x,N=u*_-f*x,C=u*d-p*x,I=h*_-f*m,G=h*d-p*m,W=f*d-p*_,L=g*W-S*G+M*I+w*C-A*N+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/L;return e[0]=(o*W-l*G+c*I)*j,e[1]=(r*G-i*W-s*I)*j,e[2]=(m*v-_*A+d*w)*j,e[3]=(f*A-h*v-p*w)*j,e[4]=(l*C-a*W-c*N)*j,e[5]=(t*W-r*C+s*N)*j,e[6]=(_*M-x*v-d*S)*j,e[7]=(u*v-f*M+p*S)*j,e[8]=(a*G-o*C+c*E)*j,e[9]=(i*C-t*G-s*E)*j,e[10]=(x*A-m*M+d*g)*j,e[11]=(h*M-u*A-p*g)*j,e[12]=(o*N-a*I-l*E)*j,e[13]=(t*I-i*N+r*E)*j,e[14]=(m*S-x*w-_*g)*j,e[15]=(u*w-h*S+f*g)*j,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,p=s*u,x=s*h,m=a*u,_=a*h,d=o*h,g=l*c,S=l*u,M=l*h,w=i.x,A=i.y,v=i.z;return r[0]=(1-(m+d))*w,r[1]=(p+M)*w,r[2]=(x-S)*w,r[3]=0,r[4]=(p-M)*A,r[5]=(1-(f+d))*A,r[6]=(_+g)*A,r[7]=0,r[8]=(x+S)*v,r[9]=(_-g)*v,r[10]=(1-(f+m))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ca.set(r[0],r[1],r[2]).length();const o=ca.set(r[4],r[5],r[6]).length(),l=ca.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Li.copy(this);const c=1/a,u=1/o,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Bi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let x,m;if(l)x=s/(a-s),m=a*s/(a-s);else if(o===Bi)x=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Il)x=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Bi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let x,m;if(l)x=1/(a-s),m=a/(a-s);else if(o===Bi)x=-2/(a-s),m=-(a+s)/(a-s);else if(o===Il)x=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$u.prototype.isMatrix4=!0;let Nt=$u;const ca=new q,Li=new Nt,qT=new q(0,0,0),$T=new q(1,1,1),Fr=new q,xc=new q,Qn=new q,G_=new Nt,V_=new gs;class _s{constructor(e=0,t=0,i=0,r=_s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return G_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return V_.setFromEuler(this),this.setFromQuaternion(V_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_s.DEFAULT_ORDER="XYZ";class jm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let KT=0;const W_=new q,ua=new gs,lr=new Nt,yc=new q,Lo=new q,ZT=new q,QT=new gs,j_=new q(1,0,0),X_=new q(0,1,0),Y_=new q(0,0,1),q_={type:"added"},JT={type:"removed"},da={type:"childadded",child:null},of={type:"childremoved",child:null};class gn extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:KT++}),this.uuid=Gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new q,t=new _s,i=new gs,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new je}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(j_,e)}rotateY(e){return this.rotateOnAxis(X_,e)}rotateZ(e){return this.rotateOnAxis(Y_,e)}translateOnAxis(e,t){return W_.copy(e).applyQuaternion(this.quaternion),this.position.add(W_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(j_,e)}translateY(e){return this.translateOnAxis(X_,e)}translateZ(e){return this.translateOnAxis(Y_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yc.copy(e):yc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Lo,yc,this.up):lr.lookAt(yc,Lo,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(lr),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q_),da.child=e,this.dispatchEvent(da),da.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(JT),of.child=e,this.dispatchEvent(of),of.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q_),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,ZT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,QT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gn.DEFAULT_UP=new q(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class er extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eA={type:"move"};class lf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const m of e.hand.values()){const _=t.getJointPose(m,i),d=this._getHandJoint(c,m);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eA)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const vS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function cf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=FT(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=cf(a,s,e+1/3),this.g=cf(a,s,e),this.b=cf(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const i=vS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return st.workingToColorSpace(En.copy(this),e),Math.round(et(En.r*255,0,255))*65536+Math.round(et(En.g*255,0,255))*256+Math.round(et(En.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(En.copy(this),t);const i=En.r,r=En.g,s=En.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Tn){st.workingToColorSpace(En.copy(this),e);const t=En.r,i=En.g,r=En.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(Sc);const i=tf(kr.h,Sc.h,t),r=tf(kr.s,Sc.s,t),s=tf(kr.l,Sc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Ge;Ge.NAMES=vS;class tA extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new q,cr=new q,uf=new q,ur=new q,fa=new q,ha=new q,$_=new q,df=new q,ff=new q,hf=new q,pf=new Ot,mf=new Ot,gf=new Ot;class ki{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Di.subVectors(e,t),r.cross(Di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Di.subVectors(r,t),cr.subVectors(i,t),uf.subVectors(e,t);const a=Di.dot(Di),o=Di.dot(cr),l=Di.dot(uf),c=cr.dot(cr),u=cr.dot(uf),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-o*u)*f,x=(a*u-o*l)*f;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(a,ur.y),l.addScaledVector(o,ur.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,t),mf.fromBufferAttribute(e,i),gf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pf,s.x),a.addScaledVector(mf,s.y),a.addScaledVector(gf,s.z),a}static isFrontFacing(e,t,i,r){return Di.subVectors(i,t),cr.subVectors(e,t),Di.cross(cr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Di.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ki.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ki.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;fa.subVectors(r,i),ha.subVectors(s,i),df.subVectors(e,i);const l=fa.dot(df),c=ha.dot(df);if(l<=0&&c<=0)return t.copy(i);ff.subVectors(e,r);const u=fa.dot(ff),h=ha.dot(ff);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(fa,a);hf.subVectors(e,s);const p=fa.dot(hf),x=ha.dot(hf);if(x>=0&&p<=x)return t.copy(s);const m=p*c-l*x;if(m<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ha,o);const _=u*x-p*h;if(_<=0&&h-u>=0&&p-x>=0)return $_.subVectors(s,r),o=(h-u)/(h-u+(p-x)),t.copy(r).addScaledVector($_,o);const d=1/(_+m+f);return a=m*d,o=f*d,t.copy(i).addScaledVector(fa,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vl{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(s,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Ec.subVectors(this.max,Do),pa.subVectors(e.a,Do),ma.subVectors(e.b,Do),ga.subVectors(e.c,Do),Br.subVectors(ma,pa),zr.subVectors(ga,ma),bs.subVectors(pa,ga);let t=[0,-Br.z,Br.y,0,-zr.z,zr.y,0,-bs.z,bs.y,Br.z,0,-Br.x,zr.z,0,-zr.x,bs.z,0,-bs.x,-Br.y,Br.x,0,-zr.y,zr.x,0,-bs.y,bs.x,0];return!_f(t,pa,ma,ga,Ec)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,pa,ma,ga,Ec))?!1:(wc.crossVectors(Br,zr),t=[wc.x,wc.y,wc.z],_f(t,pa,ma,ga,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const dr=[new q,new q,new q,new q,new q,new q,new q,new q],Ii=new q,Mc=new Vl,pa=new q,ma=new q,ga=new q,Br=new q,zr=new q,bs=new q,Do=new q,Ec=new q,wc=new q,Rs=new q;function _f(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Rs.fromArray(n,s);const o=r.x*Math.abs(Rs.x)+r.y*Math.abs(Rs.y)+r.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=i.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $t=new q,Tc=new He;let nA=0;class Ws extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=LT,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?Vm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):BT(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):zT(e,this.array)}}class xS extends Ws{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yS extends Ws{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class In extends Ws{constructor(e,t,i){super(new Float32Array(e),t,i)}}const iA=new Vl,Io=new q,vf=new q;class Xm{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):iA.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);const t=Io.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Io,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(vf)),this.expandByPoint(Io.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rA=0;const vi=new Nt,xf=new gn,_a=new q,Jn=new Vl,Uo=new Vl,ln=new q;class Dr extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=Gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(DT(e)?yS:xS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return xf.lookAt(e),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new In(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xm);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Uo.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Jn.min,Uo.min),Jn.expandByPoint(ln),ln.addVectors(Jn.max,Uo.max),Jn.expandByPoint(ln)):(Jn.expandByPoint(Uo.min),Jn.expandByPoint(Uo.max))}Jn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(_a.fromBufferAttribute(e,c),ln.add(_a)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ws(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new q,l[N]=new q;const u=new q,h=new q,f=new q,p=new He,x=new He,m=new He,_=new q,d=new q;function g(N,C,I){c[N]=c[C]=c[I]=1,u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),p.fromBufferAttribute(s,N),x.fromBufferAttribute(s,C),m.fromBufferAttribute(s,I),h.sub(u),f.sub(u),x.sub(p),m.sub(p);const G=1/(x.x*m.y-m.x*x.y);isFinite(G)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(G),d.copy(f).multiplyScalar(x.x).addScaledVector(h,-m.x).multiplyScalar(G),o[N].add(_),o[C].add(_),o[I].add(_),l[N].add(d),l[C].add(d),l[I].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,C=S.length;N<C;++N){const I=S[N],G=I.start,W=I.count;for(let L=G,j=G+W;L<j;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new q,w=new q,A=new q,v=new q;function E(N){A.fromBufferAttribute(r,N),v.copy(A);const C=o[N];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),w.crossVectors(v,C);const G=w.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,G)}for(let N=0,C=i.count;N<C;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ws(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,u=new q,h=new q;if(e)for(let f=0,p=e.count;f<p;f+=3){const x=e.getX(f+0),m=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,_),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let p=0,x=0;for(let m=0,_=l.length;m<_;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*u;for(let d=0;d<u;d++)f[x++]=c[p++]}return new Ws(f,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dr,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yf=new q,sA=new q,aA=new je;class vr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=yf.subVectors(i,t).cross(sA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(yf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||aA.getNormalMatrix(e),r=this.coplanarPoint(yf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let oA=0;class Wl extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oA++}),this.uuid=Gl(),this.name="",this.type="Material",this.blending=il,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ky,this.blendDst=Zy,this.blendEquation=Sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=AT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ef,this.stencilZFail=ef,this.stencilZPass=ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fr=new q,Sf=new q,Ac=new q,bc=new q;class Ym{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sf.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),bc.copy(this.origin).sub(Sf);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ac),o=bc.dot(this.direction),l=-bc.dot(Ac),c=bc.lengthSq(),u=Math.abs(1-a*a);let h,f,p,x;if(u>0)if(h=a*l-o,f=a*o-l,x=s*u,h>=0)if(f>=-x)if(f<=x){const m=1/u;h*=m,f*=m,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Sf).addScaledVector(Ac,f),p}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,m=t.y-a.y,_=t.z-a.z,d=i.x-a.x,g=i.y-a.y,S=i.z-a.z,M=Math.abs(l),w=Math.abs(c),A=Math.abs(u);let v,E,N,C,I,G,W,L,j,U,B,H;if(M>=w&&M>=A?(N=l,G=h,j=x,H=d,l>=0?(v=c,E=u,C=f,I=p,W=m,L=_,U=g,B=S):(v=u,E=c,C=p,I=f,W=_,L=m,U=S,B=g)):w>=A?(N=c,G=f,j=m,H=g,c>=0?(v=u,E=l,C=p,I=h,W=_,L=x,U=S,B=d):(v=l,E=u,C=h,I=p,W=x,L=_,U=d,B=S)):(N=u,G=p,j=_,H=S,u>=0?(v=l,E=c,C=h,I=f,W=x,L=m,U=d,B=g):(v=c,E=l,C=f,I=h,W=m,L=x,U=g,B=d)),N===0)return null;const O=v/N,V=E/N,X=1/N,te=C-O*G,Le=I-V*G,$=W-O*j,le=L-V*j,ie=U-O*H,Re=B-V*H,ye=ie*le-Re*$,Be=te*Re-Le*ie,Et=$*Le-le*te;if(r){if(ye<0||Be<0||Et<0)return null}else if((ye<0||Be<0||Et<0)&&(ye>0||Be>0||Et>0))return null;const Ie=ye+Be+Et;if(Ie===0)return null;const Ze=X*(ye*G+Be*j+Et*H);return(Ie>0?Ze<0:Ze>0)?null:this.at(Ze/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ei extends Wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Qy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const K_=new Nt,Cs=new Ym,Rc=new Xm,Z_=new q,Cc=new q,Pc=new q,Nc=new q,Mf=new q,Lc=new q,Q_=new q,Dc=new q;class Pe extends gn{constructor(e=new Dr,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Mf.fromBufferAttribute(h,e),a?Lc.addScaledVector(Mf,u):Lc.addScaledVector(Mf.sub(t),u))}t.add(Lc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Cs.copy(e.ray).recast(e.near),!(Rc.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Rc,Z_)===null||Cs.origin.distanceToSquared(Z_)>(e.far-e.near)**2))&&(K_.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(K_),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,m=f.length;x<m;x++){const _=f[x],d=a[_.materialIndex],g=Math.max(_.start,p.start),S=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let M=g,w=S;M<w;M+=3){const A=o.getX(M),v=o.getX(M+1),E=o.getX(M+2);r=Ic(this,d,e,i,c,u,h,A,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let _=x,d=m;_<d;_+=3){const g=o.getX(_),S=o.getX(_+1),M=o.getX(_+2);r=Ic(this,a,e,i,c,u,h,g,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,m=f.length;x<m;x++){const _=f[x],d=a[_.materialIndex],g=Math.max(_.start,p.start),S=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=g,w=S;M<w;M+=3){const A=M,v=M+1,E=M+2;r=Ic(this,d,e,i,c,u,h,A,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let _=x,d=m;_<d;_+=3){const g=_,S=_+1,M=_+2;r=Ic(this,a,e,i,c,u,h,g,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function lA(n,e,t,i,r,s,a,o){let l;if(e.side===$n?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Zs,o),l===null)return null;Dc.copy(o),Dc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Dc);return c<t.near||c>t.far?null:{distance:c,point:Dc.clone(),object:n}}function Ic(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Cc),n.getVertexPosition(l,Pc),n.getVertexPosition(c,Nc);const u=lA(n,e,t,i,Cc,Pc,Nc,Q_);if(u){const h=new q;ki.getBarycoord(Q_,Cc,Pc,Nc,h),r&&(u.uv=ki.getInterpolatedAttribute(r,o,l,c,h,new He)),s&&(u.uv1=ki.getInterpolatedAttribute(s,o,l,c,h,new He)),a&&(u.normal=ki.getInterpolatedAttribute(a,o,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new q,materialIndex:0};ki.getNormal(Cc,Pc,Nc,f.normal),u.face=f,u.barycoord=h}return u}class cA extends Cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=hn,u=hn,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ps=new Xm,uA=new He(.5,.5),Uc=new q;class Ul{constructor(e=new vr,t=new vr,i=new vr,r=new vr,s=new vr,a=new vr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],x=s[8],m=s[9],_=s[10],d=s[11],g=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-a,p-u,d-x,w-g).normalize(),r[1].setComponents(c+a,p+u,d+x,w+g).normalize(),r[2].setComponents(c+o,p+h,d+m,w+S).normalize(),r[3].setComponents(c-o,p-h,d-m,w-S).normalize(),i)r[4].setComponents(l,f,_,M).normalize(),r[5].setComponents(c-l,p-f,d-_,w-M).normalize();else if(r[4].setComponents(c-l,p-f,d-_,w-M).normalize(),t===Bi)r[5].setComponents(c+l,p+f,d+_,w+M).normalize();else if(t===Il)r[5].setComponents(l,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);const t=uA.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Uc.x=r.normal.x>0?e.max.x:e.min.x,Uc.y=r.normal.y>0?e.max.y:e.min.y,Uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J_=new Nt;class qm{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];J_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ul),i[r].setFromProjectionMatrix(J_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ul),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new qm().copy(this)}}class SS extends Cn{constructor(e=[],t=lo,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $m extends Cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uo extends Cn{constructor(e,t,i=sr,r,s,a,o=hn,l=hn,c,u=ms,h=1){if(u!==ms&&u!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class MS extends uo{constructor(e,t=sr,i=lo,r,s,a=hn,o=hn,l,c=ms){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ES extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Je extends Dr{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,p=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new In(c,3)),this.setAttribute("normal",new In(u,3)),this.setAttribute("uv",new In(h,2));function x(m,_,d,g,S,M,w,A,v,E,N){const C=M/v,I=w/E,G=M/2,W=w/2,L=A/2,j=v+1,U=E+1;let B=0,H=0;const O=new q;for(let V=0;V<U;V++){const X=V*I-W;for(let te=0;te<j;te++){const Le=te*C-G;O[m]=Le*g,O[_]=X*S,O[d]=L,c.push(O.x,O.y,O.z),O[m]=0,O[_]=0,O[d]=A>0?1:-1,u.push(O.x,O.y,O.z),h.push(te/v),h.push(1-V/E),B+=1}}for(let V=0;V<E;V++)for(let X=0;X<v;X++){const te=f+X+j*V,Le=f+X+j*(V+1),$=f+(X+1)+j*(V+1),le=f+(X+1)+j*V;l.push(te,Le,le),l.push(Le,$,le),H+=6}o.addGroup(p,H,N),p+=H,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wn extends Dr{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let x=0;const m=[],_=i/2;let d=0;g(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new In(h,3)),this.setAttribute("normal",new In(f,3)),this.setAttribute("uv",new In(p,2));function g(){const M=new q,w=new q;let A=0;const v=(t-e)/i;for(let E=0;E<=s;E++){const N=[],C=E/s,I=C*(t-e)+e;for(let G=0;G<=r;G++){const W=G/r,L=W*l+o,j=Math.sin(L),U=Math.cos(L);w.x=I*j,w.y=-C*i+_,w.z=I*U,h.push(w.x,w.y,w.z),M.set(j,v,U).normalize(),f.push(M.x,M.y,M.z),p.push(W,1-C),N.push(x++)}m.push(N)}for(let E=0;E<r;E++)for(let N=0;N<s;N++){const C=m[N][E],I=m[N+1][E],G=m[N+1][E+1],W=m[N][E+1];(e>0||N!==0)&&(u.push(C,I,W),A+=3),(t>0||N!==s-1)&&(u.push(I,G,W),A+=3)}c.addGroup(d,A,0),d+=A}function S(M){const w=x,A=new He,v=new q;let E=0;const N=M===!0?e:t,C=M===!0?1:-1;for(let G=1;G<=r;G++)h.push(0,_*C,0),f.push(0,C,0),p.push(.5,.5),x++;const I=x;for(let G=0;G<=r;G++){const L=G/r*l+o,j=Math.cos(L),U=Math.sin(L);v.x=N*U,v.y=_*C,v.z=N*j,h.push(v.x,v.y,v.z),f.push(0,C,0),A.x=j*.5+.5,A.y=U*.5*C+.5,p.push(A.x,A.y),x++}for(let G=0;G<r;G++){const W=w+G,L=I+G;M===!0?u.push(L,L+1,W):u.push(L+1,L,W),E+=3}c.addGroup(d,E,M===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class js extends Dr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,p=[],x=[],m=[],_=[];for(let d=0;d<u;d++){const g=d*f-a;for(let S=0;S<c;S++){const M=S*h-s;x.push(M,-g,0),m.push(0,0,1),_.push(S/o),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){const S=g+c*d,M=g+c*(d+1),w=g+1+c*(d+1),A=g+1+c*d;p.push(S,M,A),p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new In(x,3)),this.setAttribute("normal",new In(m,3)),this.setAttribute("uv",new In(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.width,e.height,e.widthSegments,e.heightSegments)}}class jl extends Dr{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new q,f=new q,p=[],x=[],m=[],_=[];for(let d=0;d<=i;d++){const g=[],S=d/i,M=a+S*o,w=e*Math.cos(M),A=Math.sqrt(e*e-w*w);let v=0;d===0&&a===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const N=E/t,C=r+N*s;h.x=-A*Math.cos(C),h.y=w,h.z=A*Math.sin(C),x.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),_.push(N+v,1-S),g.push(c++)}u.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const S=u[d][g+1],M=u[d][g],w=u[d+1][g],A=u[d+1][g+1];(d!==0||a>0)&&p.push(S,M,A),(d!==i-1||l<Math.PI)&&p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new In(x,3)),this.setAttribute("normal",new In(m,3)),this.setAttribute("uv",new In(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function fo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(e0(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(e0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nn(n){const e={};for(let t=0;t<n.length;t++){const i=fo(n[t]);for(const r in i)e[r]=i[r]}return e}function e0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dA(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const fA={clone:fo,merge:Nn};var hA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Js extends Wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hA,this.fragmentShader=pA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=dA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mA extends Js{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bt extends Wl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t0 extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gA extends Wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _A extends Wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Km extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class vA extends Km{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ef=new Nt,n0=new q,i0=new q;class TS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ul,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Il||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Oc=new q,Fc=new gs,Wi=new q;class AS extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,Fc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Fc,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Oc,Fc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Fc,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hr=new q,r0=new He,s0=new He;class Mi extends AS{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ou*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vp*2*Math.atan(Math.tan(ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,s0),t.subVectors(s0,r0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ou*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class xA extends TS{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0}}class a0 extends Km{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new xA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bS extends AS{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yA extends TS{constructor(){super(new bS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class o0 extends Km{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new yA}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const va=-90,xa=1;class xp extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Mi(va,xa,e,t);r.layers=this.layers,this.add(r);const s=new Mi(va,xa,e,t);s.layers=this.layers,this.add(s);const a=new Mi(va,xa,e,t);a.layers=this.layers,this.add(a);const o=new Mi(va,xa,e,t);o.layers=this.layers,this.add(o);const l=new Mi(va,xa,e,t);l.layers=this.layers,this.add(l);const c=new Mi(va,xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class SA extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const l0=new Nt;class MA{constructor(e,t,i=0,r=1/0){this.ray=new Ym(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new jm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l0),this}intersectObject(e,t=!0,i=[]){return yp(e,this,i,t),i.sort(c0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)yp(e[r],this,i,t);return i.sort(c0),i}}function c0(n,e){return n.distance-e.distance}function yp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)yp(s[a],e,t,!0)}}class u0{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class EA extends Ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function d0(n,e,t,i){const r=wA(i);switch(t){case uS:return n*e;case fS:return n*e/r.components*r.byteLength;case zm:return n*e/r.components*r.byteLength;case Qs:return n*e*2/r.components*r.byteLength;case Hm:return n*e*2/r.components*r.byteLength;case dS:return n*e*3/r.components*r.byteLength;case Ji:return n*e*4/r.components*r.byteLength;case Gm:return n*e*4/r.components*r.byteLength;case iu:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:case Wh:return Math.max(n,16)*Math.max(e,8)/4;case Hh:case Vh:return Math.max(n,8)*Math.max(e,8)/2;case jh:case Xh:case qh:case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yh:case Vu:case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ep:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case np:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ip:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ap:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case op:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case up:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dp:case fp:case hp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pp:case mp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wu:case gp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wA(n){switch(n){case ri:case aS:return{byteLength:1,components:1};case Dl:case oS:case ar:return{byteLength:2,components:1};case km:case Bm:return{byteLength:2,components:4};case sr:case Fm:case Qi:return{byteLength:4,components:1};case lS:case cS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Um}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Um);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function RS(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function TA(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<h.length;p++){const x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){const m=h[p];n.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var AA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bA=`#ifdef USE_ALPHAHASH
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
#endif`,RA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LA=`#ifdef USE_AOMAP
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
#endif`,DA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IA=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,UA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,BA=`#ifdef USE_IRIDESCENCE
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
#endif`,zA=`#ifdef USE_BUMPMAP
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
#endif`,HA=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,GA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,XA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,YA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$A=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,KA=`vec3 transformedNormal = objectNormal;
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
#endif`,ZA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ib=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,ab=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ob=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,db=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fb=`#ifdef USE_GRADIENTMAP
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
}`,hb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gb=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,_b=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Eb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wb=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ub=`#if defined( USE_POINTS_UV )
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
#endif`,Ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qb=`#ifdef USE_NORMALMAP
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
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eR=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,uR=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fR=`#ifdef USE_SKINNING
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
#endif`,hR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pR=`#ifdef USE_SKINNING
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
#endif`,mR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_R=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vR=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xR=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yR=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,SR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,MR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ER=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,wR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AR=`uniform sampler2D t2D;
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
}`,bR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RR=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NR=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,LR=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,DR=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,IR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,UR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FR=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kR=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BR=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,zR=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,HR=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,GR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,VR=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,WR=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,jR=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,XR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,YR=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,qR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,$R=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,KR=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ZR=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,QR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,JR=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,eC=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,tC=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,nC=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,iC=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,rC=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Qe={alphahash_fragment:AA,alphahash_pars_fragment:bA,alphamap_fragment:RA,alphamap_pars_fragment:CA,alphatest_fragment:PA,alphatest_pars_fragment:NA,aomap_fragment:LA,aomap_pars_fragment:DA,batching_pars_vertex:IA,batching_vertex:UA,begin_vertex:OA,beginnormal_vertex:FA,bsdfs:kA,iridescence_fragment:BA,bumpmap_pars_fragment:zA,clipping_planes_fragment:HA,clipping_planes_pars_fragment:GA,clipping_planes_pars_vertex:VA,clipping_planes_vertex:WA,color_fragment:jA,color_pars_fragment:XA,color_pars_vertex:YA,color_vertex:qA,common:$A,defaultnormal_vertex:KA,displacementmap_pars_vertex:ZA,displacementmap_vertex:QA,emissivemap_fragment:JA,emissivemap_pars_fragment:eb,colorspace_fragment:tb,colorspace_pars_fragment:nb,envmap_fragment:ib,envmap_common_pars_fragment:rb,envmap_pars_fragment:sb,envmap_pars_vertex:ab,envmap_physical_pars_fragment:_b,envmap_vertex:ob,fog_vertex:lb,fog_pars_vertex:cb,fog_fragment:ub,fog_pars_fragment:db,gradientmap_pars_fragment:fb,lightmap_pars_fragment:hb,lights_lambert_fragment:pb,lights_lambert_pars_fragment:mb,lights_pars_begin:gb,lights_toon_fragment:vb,lights_toon_pars_fragment:xb,lights_phong_fragment:yb,lights_phong_pars_fragment:Sb,lights_physical_fragment:Mb,lights_physical_pars_fragment:Eb,lights_fragment_begin:wb,lights_fragment_maps:Tb,lights_fragment_end:Ab,lightprobes_pars_fragment:bb,logdepthbuf_fragment:Rb,logdepthbuf_pars_fragment:Cb,logdepthbuf_pars_vertex:Pb,logdepthbuf_vertex:Nb,map_fragment:Lb,map_pars_fragment:Db,map_particle_fragment:Ib,map_particle_pars_fragment:Ub,metalnessmap_fragment:Ob,metalnessmap_pars_fragment:Fb,morphinstance_vertex:kb,morphcolor_vertex:Bb,morphnormal_vertex:zb,morphtarget_pars_vertex:Hb,morphtarget_vertex:Gb,normal_fragment_begin:Vb,normal_fragment_maps:Wb,normal_pars_fragment:jb,normal_pars_vertex:Xb,normal_vertex:Yb,normalmap_pars_fragment:qb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:Kb,clearcoat_pars_fragment:Zb,iridescence_pars_fragment:Qb,opaque_fragment:Jb,packing:eR,premultiplied_alpha_fragment:tR,project_vertex:nR,dithering_fragment:iR,dithering_pars_fragment:rR,roughnessmap_fragment:sR,roughnessmap_pars_fragment:aR,shadowmap_pars_fragment:oR,shadowmap_pars_vertex:lR,shadowmap_vertex:cR,shadowmask_pars_fragment:uR,skinbase_vertex:dR,skinning_pars_vertex:fR,skinning_vertex:hR,skinnormal_vertex:pR,specularmap_fragment:mR,specularmap_pars_fragment:gR,tonemapping_fragment:_R,tonemapping_pars_fragment:vR,transmission_fragment:xR,transmission_pars_fragment:yR,uv_pars_fragment:SR,uv_pars_vertex:MR,uv_vertex:ER,worldpos_vertex:wR,background_vert:TR,background_frag:AR,backgroundCube_vert:bR,backgroundCube_frag:RR,cube_vert:CR,cube_frag:PR,depth_vert:NR,depth_frag:LR,distance_vert:DR,distance_frag:IR,equirect_vert:UR,equirect_frag:OR,linedashed_vert:FR,linedashed_frag:kR,meshbasic_vert:BR,meshbasic_frag:zR,meshlambert_vert:HR,meshlambert_frag:GR,meshmatcap_vert:VR,meshmatcap_frag:WR,meshnormal_vert:jR,meshnormal_frag:XR,meshphong_vert:YR,meshphong_frag:qR,meshphysical_vert:$R,meshphysical_frag:KR,meshtoon_vert:ZR,meshtoon_frag:QR,points_vert:JR,points_frag:eC,shadow_vert:tC,shadow_frag:nC,sprite_vert:iC,sprite_frag:rC},Se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},qi={basic:{uniforms:Nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Nn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Nn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Nn([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Nn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Nn([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Nn([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Nn([Se.common,Se.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Nn([Se.lights,Se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};qi.physical={uniforms:Nn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const kc={r:0,b:0,g:0},sC=new Nt,CS=new je;CS.set(-1,0,0,0,1,0,0,0,1);function aC(n,e,t,i,r,s){const a=new Ge(0);let o=r===!0?0:1,l,c,u=null,h=0,f=null;function p(g){let S=g.isScene===!0?g.background:null;if(S&&S.isTexture){const M=g.backgroundBlurriness>0;S=e.get(S,M)}return S}function x(g){let S=!1;const M=p(g);M===null?_(a,o):M&&M.isColor&&(_(M,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,S){const M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new Pe(new Je(1,1,1),new Js({name:"BackgroundCubeMaterial",uniforms:fo(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sC.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(CS),c.material.toneMapped=st.getTransfer(M.colorSpace)!==mt,(u!==M||h!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pe(new js(2,2),new Js({name:"BackgroundMaterial",uniforms:fo(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,S){g.getRGB(kc,wS(n)),t.buffers.color.setClear(kc.r,kc.g,kc.b,S,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,S=1){a.set(g),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,_(a,o)},render:x,addToRenderList:m,dispose:d}}function oC(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(I,G,W,L,j){let U=!1;const B=h(I,L,W,G);s!==B&&(s=B,c(s.object)),U=p(I,L,W,j),U&&x(I,L,W,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(I,G,W,L),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,G,W,L){const j=L.wireframe===!0;let U=i[G.id];U===void 0&&(U={},i[G.id]=U);const B=I.isInstancedMesh===!0?I.id:0;let H=U[B];H===void 0&&(H={},U[B]=H);let O=H[W.id];O===void 0&&(O={},H[W.id]=O);let V=O[j];return V===void 0&&(V=f(l()),O[j]=V),V}function f(I){const G=[],W=[],L=[];for(let j=0;j<t;j++)G[j]=0,W[j]=0,L[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,G,W,L){const j=s.attributes,U=G.attributes;let B=0;const H=W.getAttributes();for(const O in H)if(H[O].location>=0){const X=j[O];let te=U[O];if(te===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),X===void 0||X.attribute!==te||te&&X.data!==te.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function x(I,G,W,L){const j={},U=G.attributes;let B=0;const H=W.getAttributes();for(const O in H)if(H[O].location>=0){let X=U[O];X===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));const te={};te.attribute=X,X&&X.data&&(te.data=X.data),j[O]=te,B++}s.attributes=j,s.attributesNum=B,s.index=L}function m(){const I=s.newAttributes;for(let G=0,W=I.length;G<W;G++)I[G]=0}function _(I){d(I,0)}function d(I,G){const W=s.newAttributes,L=s.enabledAttributes,j=s.attributeDivisors;W[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),j[I]!==G&&(n.vertexAttribDivisor(I,G),j[I]=G)}function g(){const I=s.newAttributes,G=s.enabledAttributes;for(let W=0,L=G.length;W<L;W++)G[W]!==I[W]&&(n.disableVertexAttribArray(W),G[W]=0)}function S(I,G,W,L,j,U,B){B===!0?n.vertexAttribIPointer(I,G,W,j,U):n.vertexAttribPointer(I,G,W,L,j,U)}function M(I,G,W,L){m();const j=L.attributes,U=W.getAttributes(),B=G.defaultAttributeValues;for(const H in U){const O=U[H];if(O.location>=0){let V=j[H];if(V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){const X=V.normalized,te=V.itemSize,Le=e.get(V);if(Le===void 0)continue;const $=Le.buffer,le=Le.type,ie=Le.bytesPerElement,Re=le===n.INT||le===n.UNSIGNED_INT||V.gpuType===Fm;if(V.isInterleavedBufferAttribute){const ye=V.data,Be=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Et=V.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ie=0;Ie<O.locationSize;Ie++)d(O.location+Ie,ye.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ie=0;Ie<O.locationSize;Ie++)_(O.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ie=0;Ie<O.locationSize;Ie++)S(O.location+Ie,te/O.locationSize,le,X,Be*ie,(Et+te/O.locationSize*Ie)*ie,Re)}else{if(V.isInstancedBufferAttribute){for(let ye=0;ye<O.locationSize;ye++)d(O.location+ye,V.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ye=0;ye<O.locationSize;ye++)_(O.location+ye);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ye=0;ye<O.locationSize;ye++)S(O.location+ye,te/O.locationSize,le,X,te*ie,te/O.locationSize*ye*ie,Re)}}else if(B!==void 0){const X=B[H];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(O.location,X);break;case 3:n.vertexAttrib3fv(O.location,X);break;case 4:n.vertexAttrib4fv(O.location,X);break;default:n.vertexAttrib1fv(O.location,X)}}}}g()}function w(){N();for(const I in i){const G=i[I];for(const W in G){const L=G[W];for(const j in L){const U=L[j];for(const B in U)u(U[B].object),delete U[B];delete L[j]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const G=i[I.id];for(const W in G){const L=G[W];for(const j in L){const U=L[j];for(const B in U)u(U[B].object),delete U[B];delete L[j]}}delete i[I.id]}function v(I){for(const G in i){const W=i[G];for(const L in W){const j=W[L];if(j[I.id]===void 0)continue;const U=j[I.id];for(const B in U)u(U[B].object),delete U[B];delete j[I.id]}}}function E(I){for(const G in i){const W=i[G],L=I.isInstancedMesh===!0?I.id:0,j=W[L];if(j!==void 0){for(const U in j){const B=j[U];for(const H in B)u(B[H].object),delete B[H];delete j[U]}delete W[L],Object.keys(W).length===0&&delete i[G]}}}function N(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:_,disableUnusedAttributes:g}}function lC(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function cC(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ji&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ri&&v!==Qi&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:A}}function uC(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new vr,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const x=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,d=n.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):c();else{const g=s?0:i,S=g*4;let M=d.clippingState||null;l.value=M,M=u(x,f,S,p);for(let w=0;w!==S;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,x){const m=h!==null?h.length:0;let _=null;if(m!==0){if(_=l.value,x!==!0||_===null){const d=p+m*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<d)&&(_=new Float32Array(d));for(let S=0,M=p;S!==m;++S,M+=4)a.copy(h[S]).applyMatrix4(g,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}}class Zm extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new SS(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),s=new Js({name:"CubemapFromEquirect",uniforms:fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Ya});s.uniforms.tEquirect.value=t;const a=new Pe(r,s),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=Hn),new xp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const f0=256,dC=3,fC=20,PS=256,NS=16,hC=3,pC=new q,mC=new Ge;class qu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xp(1,10,null),this._boxMesh=new Pe(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=pC}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(mC));const _=new xp(i,r,u);return _.position.copy(o),_.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=x,e.background=m,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f0,kT(e))}_fromTexture(e,t){e.mapping===lo||e.mapping===Nl?this._setSize(e.image.length===0?f0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=h0(e,!1,!1),i=Math.log2(e)-dC;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=h0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lo||e.mapping===Nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gC(),this._integrationMaterial=_C());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/NS);for(let a=0;a<=i;a++){const o=qu.lodToRoughness(a,i);if(a>i-hC)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(PS*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vC());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function h0(n,e,t){return new Zm(n,{minFilter:Qr,generateMipmaps:e,type:ar,colorSpace:ju,depthBuffer:t})}function Xl(n,e,t){return new Js({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:$n,blending:Ya,depthTest:!1,depthWrite:!1})}function gC(){return Xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${PS}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _C(){return Xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:NS}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vC(){return Xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fC}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function p0(){return Xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function m0(){return Xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xC(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Zd||p===Qd)if(e.has(f)){const x=e.get(f).texture;return o(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const m=new Zm(x.height);return m.fromEquirectangularTexture(n,f),e.set(f,m),f.addEventListener("dispose",c),o(m.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,x=p===Zd||p===Qd,m=p===lo||p===Nl;if(x||m){let _=t.get(f);const d=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new qu(n)),_=x?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const g=f.image;return x&&g&&g.height>0||m&&g&&l(g)?(i===null&&(i=new qu(n)),_=x?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",u),_.texture):null}}}return f}function o(f,p){return p===Zd?f.mapping=lo:p===Qd&&(f.mapping=Nl),f}function l(f){let p=0;const x=6;for(let m=0;m<x;m++)f[m]!==void 0&&p++;return p===x}function c(f){const p=f.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function yC(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&qa("WebGLRenderer: "+i+" extension not supported."),r}}}function SC(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);const m=s.get(x);m&&(e.remove(m),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,m){return r[m.id]!==void 0||(m.addEventListener("dispose",o),r[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function u(x){const m=x.attributes;for(const _ in m)e.update(m[_],n.ARRAY_BUFFER)}function h(x){const m=x.index,_=x.attributes.position;let d=0;if(_===void 0)return;const g=m!==null?m.array.length:_.array.length/3-1,S=_.count>=65535?yS:xS,M=new S(Math.ceil(g/3)*6,1),w=M.array;if(m!==null){const v=m.array;d=m.version;for(let E=0,N=0;E<g;E+=3){const C=v[E+0],I=v[E+1],G=v[E+2];w[N++]=C,w[N++]=I,w[N++]=I,w[N++]=G,w[N++]=G,w[N++]=C}}else{d=_.version;for(let v=0,E=0;v<g;v+=3){const N=v+0,C=v+1,I=v+2;w[E++]=N,w[E++]=C,w[E++]=C,w[E++]=I,w[E++]=I,w[E++]=N}}M.version=d;const A=s.get(x);A&&e.remove(A),s.set(x,M)}function f(x){const m=s.get(x);if(m){const _=x.index;_!==null&&m.version<_.version&&h(x)}else h(x);return s.get(x)}function p(){for(const x in r){const m=r[x].deref();m!==void 0&&l(m)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function MC(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*a),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_];t.update(m,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function EC(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function wC(n,e,t){const i=new WeakMap,r=new Ot;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let C=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var p=C;f!==void 0&&f.texture.dispose();const x=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;x===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const v=new Float32Array(w*A*4*h),E=new _S(v,w,A,h);E.type=Qi,E.needsUpdate=!0;const N=M*4;for(let I=0;I<h;I++){const G=d[I],W=g[I],L=S[I],j=w*A*4*I;for(let U=0;U<G.count;U++){const B=U*N;x===!0&&(r.fromBufferAttribute(G,U),v[j+B+0]=r.x,v[j+B+1]=r.y,v[j+B+2]=r.z,v[j+B+3]=0),m===!0&&(r.fromBufferAttribute(W,U),v[j+B+4]=r.x,v[j+B+5]=r.y,v[j+B+6]=r.z,v[j+B+7]=0),_===!0&&(r.fromBufferAttribute(L,U),v[j+B+8]=r.x,v[j+B+9]=r.y,v[j+B+10]=r.z,v[j+B+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new He(w,A)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const m=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function TC(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const AC={[Jy]:"LINEAR_TONE_MAPPING",[eS]:"REINHARD_TONE_MAPPING",[tS]:"CINEON_TONE_MAPPING",[Om]:"ACES_FILMIC_TONE_MAPPING",[iS]:"AGX_TONE_MAPPING",[rS]:"NEUTRAL_TONE_MAPPING",[nS]:"CUSTOM_TONE_MAPPING"};function bC(n,e,t,i,r,s){const a=new ir(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Dr;u.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new In([0,2,0,0,2,0],2));const h=new mA({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(u,h),p=new bS(-1,1,1,-1,0,1);let x=null,m=null,_=!1,d,g=null,S=[],M=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let v=0;v<S.length;v++){const E=S[v];E.setSize&&E.setSize(w,A)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const A=a.width,v=a.height;S.length>0&&o===null&&(o=new ir(A,v,{type:ar,depthBuffer:!1,stencilBuffer:!1}),l=new ir(A,v,{type:ar,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&S.some(N=>N.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new uo(A,v),s===!0&&(c.format=Jr,c.type=co)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let N=0;N<S.length;N++){const C=S[N];C.setSize&&C.setSize(A,v),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,A){if(_||w.toneMapping===wr&&S.length===0)return!1;if(g=A,A!==null){const v=A.width,E=A.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return M===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=wr,!0},this.hasRenderPass=function(){return M},this.end=function(w,A){w.toneMapping=d,_=!0;let v=a,E=o;for(let N=0;N<S.length;N++){const C=S[N];C.enabled!==!1&&(C.render(w,E,v,A),C.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(x!==w.outputColorSpace||m!==w.toneMapping){x=w.outputColorSpace,m=w.toneMapping,h.defines={},st.getTransfer(x)===mt&&(h.defines.SRGB_TRANSFER="");const N=AC[m];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(g),w.render(f,p),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const LS=new Cn,DS=new uo(1,1),IS=new MS(1),US=new _S,OS=new YT,FS=new SS,g0=[],_0=[],v0=new Float32Array(16),x0=new Float32Array(9),y0=new Float32Array(4);function go(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=g0[r];if(s===void 0&&(s=new Float32Array(r),g0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function md(n,e){let t=_0[e];t===void 0&&(t=new Int32Array(e),_0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function RC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function CC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function PC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function NC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function LC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;y0.set(i),n.uniformMatrix2fv(this.addr,!1,y0),rn(t,i)}}function DC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),rn(t,i)}}function IC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;v0.set(i),n.uniformMatrix4fv(this.addr,!1,v0),rn(t,i)}}function UC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function OC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function FC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function kC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function BC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function HC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function GC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function gd(n){return n.version===0&&(n.compareFunction=mS,n.needsUpdate=!0),n}function VC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=gd(DS):s=LS,t.setTexture2D(e||s,r)}function WC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||OS,r)}function jC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=gd(IS):s=FS,t.setTextureCube(e||s,r)}function XC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||US,r)}function YC(n){switch(n){case 5126:return RC;case 35664:return CC;case 35665:return PC;case 35666:return NC;case 35674:return LC;case 35675:return DC;case 35676:return IC;case 5124:case 35670:return UC;case 35667:case 35671:return OC;case 35668:case 35672:return FC;case 35669:case 35673:return kC;case 5125:return BC;case 36294:return zC;case 36295:return HC;case 36296:return GC;case 35678:case 36198:case 36298:case 36306:case 35682:return VC;case 35679:case 36299:case 36307:return WC;case 35680:case 36300:case 36308:case 36293:return jC;case 36289:case 36303:case 36311:case 36292:return XC}}function qC(n,e){n.uniform1fv(this.addr,e)}function $C(n,e){const t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function KC(n,e){const t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function ZC(n,e){const t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function QC(n,e){const t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function JC(n,e){const t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e2(n,e){const t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t2(n,e){n.uniform1iv(this.addr,e)}function n2(n,e){n.uniform2iv(this.addr,e)}function i2(n,e){n.uniform3iv(this.addr,e)}function r2(n,e){n.uniform4iv(this.addr,e)}function s2(n,e){n.uniform1uiv(this.addr,e)}function a2(n,e){n.uniform2uiv(this.addr,e)}function o2(n,e){n.uniform3uiv(this.addr,e)}function l2(n,e){n.uniform4uiv(this.addr,e)}function c2(n,e,t){const i=this.cache,r=e.length,s=md(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=gd(DS):a=LS;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function u2(n,e,t){const i=this.cache,r=e.length,s=md(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||OS,s[a])}function d2(n,e,t){const i=this.cache,r=e.length,s=md(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=gd(IS):a=FS;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function f2(n,e,t){const i=this.cache,r=e.length,s=md(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||US,s[a])}function h2(n){switch(n){case 5126:return qC;case 35664:return $C;case 35665:return KC;case 35666:return ZC;case 35674:return QC;case 35675:return JC;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return r2;case 5125:return s2;case 36294:return a2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return f2}}class p2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=YC(t.type)}}class m2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h2(t.type)}}class g2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const wf=/(\w+)(\])?(\[|\.)?/g;function S0(n,e){n.seq.push(e),n.map[e.id]=e}function _2(n,e,t){const i=n.name,r=i.length;for(wf.lastIndex=0;;){const s=wf.exec(i),a=wf.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){S0(t,c===void 0?new p2(o,n,e):new m2(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new g2(o),S0(t,h)),t=h}}}class lu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_2(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function M0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const v2=37297;let x2=0;function y2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const E0=new je;function S2(n){st._getMatrix(E0,st.workingColorSpace,n);const e=`mat3( ${E0.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Xu:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function w0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+y2(n.getShaderSource(e),o)}else return s}function M2(n,e){const t=S2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const E2={[Jy]:"Linear",[eS]:"Reinhard",[tS]:"Cineon",[Om]:"ACESFilmic",[iS]:"AgX",[rS]:"Neutral",[nS]:"Custom"};function w2(n,e){const t=E2[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bc=new q;function T2(){st.getLuminanceCoefficients(Bc);const n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function b2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wo(n){return n!==""}function T0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(n){return n.replace(C2,P2)}function P2(n,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sp(t)}const N2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(n){return n.replace(N2,L2)}function L2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function R0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const D2={[nu]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function I2(n){return D2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U2={[Nl]:"ENVMAP_MODE_REFRACTION"};function O2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const F2={[Qy]:"ENVMAP_BLENDING_MULTIPLY",[ST]:"ENVMAP_BLENDING_MIX",[MT]:"ENVMAP_BLENDING_ADD"};function k2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":F2[n.combine]||"ENVMAP_BLENDING_NONE"}function B2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=I2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=O2(t),h=k2(t),f=A2(t),p=b2(s),x=r.createProgram();let m,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wo).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wo).join(`
`),_.length>0&&(_+=`
`)):(m=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),_=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?Qe.tonemapping_pars_fragment:"",t.toneMapping!==wr?w2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,M2("linearToOutputTexel",t.outputColorSpace),T2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),a=Sp(a),a=T0(a,t),a=A0(a,t),o=Sp(o),o=T0(o,t),o=A0(o,t),a=b0(a),o=b0(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",t.glslVersion===O_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===O_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const g=d+m+a,S=d+_+o,M=M0(r,r.VERTEX_SHADER,g),w=M0(r,r.FRAGMENT_SHADER,S);r.attachShader(x,M),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(w)||"",L=I.trim(),j=G.trim(),U=W.trim();let B=!0,H=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,w);else{const O=w0(r,M,"vertex"),V=w0(r,w,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+O+`
`+V)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(j===""||U==="")&&(H=!1);H&&(C.diagnostics={runnable:B,programLog:L,vertexShader:{log:j,prefix:m},fragmentShader:{log:U,prefix:_}})}r.deleteShader(M),r.deleteShader(w),v=new lu(r,x),E=R2(r,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(x,v2)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let z2=0;class H2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new G2(e),t.set(e,i)),i}}class G2{constructor(e){this.id=z2++,this.code=e,this.usedTimes=0}}function V2(n){return n===Qs||n===Vu||n===Wu}function W2(n,e,t,i,r,s){const a=new jm,o=new H2,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,E,N,C,I,G){const W=C.fog,L=I.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||j,U),H=f[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=V!==void 0?V.length:0;let te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let Le,$,le,ie;if(H){const xe=qi[H];Le=xe.vertexShader,$=xe.fragmentShader}else{Le=v.vertexShader,$=v.fragmentShader;const xe=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,xe,ot),le=xe.id,ie=ot.id}const Re=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,Et=I.isBatchedMesh===!0,Ie=!!v.map,Ze=!!v.matcap,rt=!!B,$e=rt&&B.isPMREMTexture===!0,Xe=!!v.aoMap,Fe=!!v.lightMap,ht=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,an=!!v.displacementMap,St=!!v.emissiveMap,Bt=!!v.metalnessMap,zt=!!v.roughnessMap,Ht=v.anisotropy>0,R=v.clearcoat>0,we=v.diffuseRoughness>0,ke=v.dispersion>0,tt=v.retroreflectivity>0,ge=v.iridescence>0,qt=v.sheen>0,Ue=v.transmission>0,ze=Ht&&!!v.anisotropyMap,P=R&&!!v.clearcoatMap,T=R&&!!v.clearcoatNormalMap,Y=R&&!!v.clearcoatRoughnessMap,ae=we&&!!v.diffuseRoughnessMap,ne=ge&&!!v.iridescenceMap,fe=ge&&!!v.iridescenceThicknessMap,_e=qt&&!!v.sheenColorMap,Q=qt&&!!v.sheenRoughnessMap,J=!!v.specularMap,pe=!!v.specularColorMap,D=!!v.specularIntensityMap,ee=Ue&&!!v.transmissionMap,Z=Ue&&!!v.thicknessMap,me=!!v.gradientMap,de=!!v.alphaMap,se=v.alphaTest>0,Ne=!!v.alphaHash,Ye=!!v.extensions;let ce=wr;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ce=n.toneMapping);const De=$e?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,We={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:$,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Et,batchingColor:Et&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ie,matcap:Ze,envMap:rt,envMapMode:rt&&B.mapping,envMapPMREM:$e,envMapMaxLod:$e?De.length-1:null,envMapSize:$e?De[0].width:null,aoMap:Xe,lightMap:Fe,bumpMap:ht,normalMap:Ce,displacementMap:an,emissiveMap:St,normalMapObjectSpace:Ce&&v.normalMapType===TT,normalMapTangentSpace:Ce&&v.normalMapType===_p,packedNormalMap:Ce&&v.normalMapType===_p&&V2(v.normalMap.format),metalnessMap:Bt,roughnessMap:zt,anisotropy:Ht,anisotropyMap:ze,clearcoat:R,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:we,diffuseRoughnessMap:ae,dispersion:ke,retroreflection:tt,iridescence:ge,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:qt,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:J,specularColorMap:pe,specularIntensityMap:D,transmission:Ue,transmissionMap:ee,thicknessMap:Z,gradientMap:me,opaque:v.transparent===!1&&v.blending===il&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:se,alphaHash:Ne,combine:v.combine,mapUv:Ie&&p(v.map.channel),aoMapUv:Xe&&p(v.aoMap.channel),lightMapUv:Fe&&p(v.lightMap.channel),bumpMapUv:ht&&p(v.bumpMap.channel),normalMapUv:Ce&&p(v.normalMap.channel),displacementMapUv:an&&p(v.displacementMap.channel),emissiveMapUv:St&&p(v.emissiveMap.channel),metalnessMapUv:Bt&&p(v.metalnessMap.channel),roughnessMapUv:zt&&p(v.roughnessMap.channel),anisotropyMapUv:ze&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(v.sheenRoughnessMap.channel),specularMapUv:J&&p(v.specularMap.channel),specularColorMapUv:pe&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:ee&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:de&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ce||Ht),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ie||de),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:G.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ie&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:St&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xr,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function m(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(_(E,v),d(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function _(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function d(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function g(v){const E=f[v.type];let N;if(E){const C=qi[E];N=fA.clone(C.uniforms)}else N=v.uniforms;return N}function S(v,E){let N=u.get(E);return N!==void 0?++N.usedTimes:(N=new B2(n,E,v,r),c.push(N),u.set(E,N)),N}function M(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:g,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function j2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function X2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function C0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function P0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,x,m,_,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:m,renderOrder:f.renderOrder,z:_,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=x,g.materialVariant=a(f),g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=_,g.group=d),e++,g}function l(f,p,x,m,_,d,g){g.reversedDepth===!0&&(_=-_);const S=o(f,p,x,m,_,d);x.transmission>0?i.push(S):x.transparent===!0?r.push(S):t.push(S)}function c(f,p,x,m,_,d){const g=o(f,p,x,m,_,d);x.transmission>0?i.unshift(g):x.transparent===!0?r.unshift(g):t.unshift(g)}function u(f,p){t.length>1&&t.sort(f||X2),i.length>1&&i.sort(p||C0),r.length>1&&r.sort(p||C0)}function h(){for(let f=e,p=n.length;f<p;f++){const x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Y2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new P0,n.set(i,[a])):r>=s.length?(a=new P0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function q2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ge};break;case"SpotLight":t={position:new q,direction:new q,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function $2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let K2=0;function Z2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q2(n){const e=new q2,t=$2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new Nt,a=new Nt;function o(c){let u=0,h=0,f=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let p=0,x=0,m=0,_=0,d=0,g=0,S=0,M=0,w=0,A=0,v=0,E=0,N=0,C=0;c.sort(Z2);for(let G=0,W=c.length;G<W;G++){const L=c[G],j=L.color,U=L.intensity,B=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Qs?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=j.r*U,h+=j.g*U,f+=j.b*U;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],U);C++}else if(L.isSunLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,X=t.get(L);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[x]=X,i.sunShadowMap[x]=H;const te=V.getViewportCount();for(let Le=0;Le<te;Le++)i.sunShadowMatrix[m+Le]=V.getMatrix(Le),i.sunShadowCascade[m+Le]=V._cascadeData[Le];m+=te,x++}i.sun[p]=O,p++}else if(L.isDirectionalLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,X=t.get(L);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.directionalShadow[_]=X,i.directionalShadowMap[_]=H,i.directionalShadowMatrix[_]=L.shadow.matrix,w++}i.directional[_]=O,_++}else if(L.isSpotLight){const O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(j).multiplyScalar(U),O.distance=B,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[g]=O;const V=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,V.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[g]=V.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=H,v++}g++}else if(L.isRectAreaLight){const O=e.get(L);O.color.copy(j).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=O,S++}else if(L.isPointLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const V=L.shadow,X=t.get(L);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,i.pointShadow[d]=X,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=L.shadow.matrix,A++}i.point[d]=O,d++}else if(L.isHemisphereLight){const O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[M]=O,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.sunLength!==p||I.directionalLength!==_||I.pointLength!==d||I.spotLength!==g||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==x||I.numDirectionalShadows!==w||I.numPointShadows!==A||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=_,i.spot.length=g,i.rectArea.length=S,i.point.length=d,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=C,I.sunLength=p,I.directionalLength=_,I.pointLength=d,I.spotLength=g,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=x,I.numDirectionalShadows=w,I.numPointShadows=A,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=C,i.version=K2++)}function l(c,u){let h=0,f=0,p=0,x=0,m=0,_=0;const d=u.matrixWorldInverse;for(let g=0,S=c.length;g<S;g++){const M=c[g];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),f++}else if(M.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),x++}else if(M.isRectAreaLight){const w=i.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),a.identity(),s.copy(M.matrixWorld),s.premultiply(d),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const w=i.hemi[_];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:i}}function N0(n){const e=new Q2(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J2(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new N0(n),e.set(r,[o])):s>=a.length?(o=new N0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const eP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tP=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nP=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],iP=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],L0=new Nt,Oo=new q,Tf=new q;function rP(n,e,t){let i=new Ul;const r=new He,s=new He,a=new Ot,o=new gA,l=new _A,c={},u=t.maxTextureSize,h={[Zs]:$n,[$n]:Zs,[xr]:xr},f=new Js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:eP,fragmentShader:tP}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const x=new Dr;x.setAttribute("position",new Ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Pe(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let d=this.type;this.render=function(A,v,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===nT&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nu);const N=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Ya),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const W=d!==this.type;W&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(j=>j.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,j=A.length;L<j;L++){const U=A[L],B=U.shadow;if(B===void 0){Ve("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const H=B.getFrameExtents();r.multiply(H),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,B.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||W===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Vo){if(U.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ir(r.x,r.y,{format:Qs,type:ar,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new uo(r.x,r.y,Qi),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=ms,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn}else U.isPointLight?(B.map=new Zm(r.x),B.map.depthTexture=new MS(r.x,sr)):(B.map=new ir(r.x,r.y),B.map.depthTexture=new uo(r.x,r.y,sr)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=ms,this.type===nu?(B.map.depthTexture.compareFunction=O?pS:hS,B.map.depthTexture.minFilter=Hn,B.map.depthTexture.magFilter=Hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,E);const X=B.camera.layers.mask&4294967294?B.camera.layers:E.layers;for(let te=0;te<V;te++){const Le=B.getCamera(te);if(U.isPointLight){const $=B.camera,le=B.matrix,ie=U.distance||$.far;ie!==$.far&&($.far=ie,$.updateProjectionMatrix()),Oo.setFromMatrixPosition(U.matrixWorld),$.position.copy(Oo),Tf.copy($.position),Tf.add(nP[te]),$.up.copy(iP[te]),$.lookAt(Tf),$.updateMatrixWorld(),le.makeTranslation(-Oo.x,-Oo.y,-Oo.z),L0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(L0,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,te),n.clear();else{te===0&&(n.setRenderTarget(B.map),n.clear());const $=B.getViewport(te);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),G.viewport(a)}i=B.getFrustum(te),M(v,E,Le,U,X,this.type)}B.isPointLightShadow!==!0&&this.type===Vo&&g(B,E),B.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(N,C,I)};function g(A,v){const E=e.update(m);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new ir(r.x,r.y,{format:Qs,type:ar}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,E,f,m,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,E,p,m,null)}function S(A,v,E,N){let C=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const G=C.uuid,W=v.uuid;let L=c[G];L===void 0&&(L={},c[G]=L);let j=L[W];j===void 0&&(j=C.clone(),L[W]=j,v.addEventListener("dispose",w)),C=j}if(C.visible=v.visible,C.wireframe=v.wireframe,N===Vo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const G=n.properties.get(C);G.light=E}return C}function M(A,v,E,N,C,I){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Vo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const L=e.update(A),j=A.material;if(Array.isArray(j)){const U=L.groups;for(let B=0,H=U.length;B<H;B++){const O=U[B],V=j[O.materialIndex];if(V&&V.visible){const X=S(A,V,N,I);A.onBeforeShadow(n,A,v,E,L,X,O),n.renderBufferDirect(E,null,L,X,A,O),A.onAfterShadow(n,A,v,E,L,X,O)}}}else if(j.visible){const U=S(A,j,N,I);A.onBeforeShadow(n,A,v,E,L,U,null),n.renderBufferDirect(E,null,L,U,A,null),A.onAfterShadow(n,A,v,E,L,U,null)}}const W=A.children;for(let L=0,j=W.length;L<j;L++)M(W[L],v,E,N,C,I)}function w(A){A.target.removeEventListener("dispose",w);for(const E in c){const N=c[E],C=A.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function sP(n,e){function t(){let D=!1;const ee=new Ot;let Z=null;const me=new Ot(0,0,0,0);return{setMask:function(de){Z!==de&&!D&&(n.colorMask(de,de,de,de),Z=de)},setLocked:function(de){D=de},setClear:function(de,se,Ne,Ye,ce){ce===!0&&(de*=Ye,se*=Ye,Ne*=Ye),ee.set(de,se,Ne,Ye),me.equals(ee)===!1&&(n.clearColor(de,se,Ne,Ye),me.copy(ee))},reset:function(){D=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,Z=null,me=null,de=null;return{setReversed:function(se){if(ee!==se){const Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ee=se;const Ye=de;de=null,this.setClear(Ye)}},getReversed:function(){return ee},setTest:function(se){se?ye(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(se){Z!==se&&!D&&(n.depthMask(se),Z=se)},setFunc:function(se){if(ee&&(se=OT[se]),me!==se){switch(se){case Dh:n.depthFunc(n.NEVER);break;case Ih:n.depthFunc(n.ALWAYS);break;case Uh:n.depthFunc(n.LESS);break;case Pl:n.depthFunc(n.LEQUAL);break;case Oh:n.depthFunc(n.EQUAL);break;case Fh:n.depthFunc(n.GEQUAL);break;case kh:n.depthFunc(n.GREATER);break;case Bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=se}},setLocked:function(se){D=se},setClear:function(se){de!==se&&(de=se,ee&&(se=1-se),n.clearDepth(se))},reset:function(){D=!1,Z=null,me=null,de=null,ee=!1}}}function r(){let D=!1,ee=null,Z=null,me=null,de=null,se=null,Ne=null,Ye=null,ce=null;return{setTest:function(De){D||(De?ye(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(De){ee!==De&&!D&&(n.stencilMask(De),ee=De)},setFunc:function(De,We,xe){(Z!==De||me!==We||de!==xe)&&(n.stencilFunc(De,We,xe),Z=De,me=We,de=xe)},setOp:function(De,We,xe){(se!==De||Ne!==We||Ye!==xe)&&(n.stencilOp(De,We,xe),se=De,Ne=We,Ye=xe)},setLocked:function(De){D=De},setClear:function(De){ce!==De&&(n.clearStencil(De),ce=De)},reset:function(){D=!1,ee=null,Z=null,me=null,de=null,se=null,Ne=null,Ye=null,ce=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},h={},f={},p=new WeakMap,x=[],m=null,_=!1,d=null,g=null,S=null,M=null,w=null,A=null,v=null,E=new Ge(0,0,0),N=0,C=!1,I=null,G=null,W=null,L=null,j=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=H>=2);let V=null,X={};const te=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),$=new Ot().fromArray(te),le=new Ot().fromArray(Le);function ie(D,ee,Z,me){const de=new Uint8Array(4),se=n.createTexture();n.bindTexture(D,se),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<Z;Ne++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(ee+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return se}const Re={};Re[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Pl),ht(!1),Ce(L_),ye(n.CULL_FACE),Xe(Ya);function ye(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Be(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Et(D,ee){return f[D]!==ee?(n.bindFramebuffer(D,ee),f[D]=ee,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ee),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ie(D,ee){let Z=x,me=!1;if(D){Z=p.get(ee),Z===void 0&&(Z=[],p.set(ee,Z));const de=D.textures;if(Z.length!==de.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ne=de.length;se<Ne;se++)Z[se]=n.COLOR_ATTACHMENT0+se;Z.length=de.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function Ze(D){return m!==D?(n.useProgram(D),m=D,!0):!1}const rt={[Sa]:n.FUNC_ADD,[rT]:n.FUNC_SUBTRACT,[sT]:n.FUNC_REVERSE_SUBTRACT};rt[aT]=n.MIN,rt[oT]=n.MAX;const $e={[lT]:n.ZERO,[cT]:n.ONE,[uT]:n.SRC_COLOR,[Ky]:n.SRC_ALPHA,[gT]:n.SRC_ALPHA_SATURATE,[pT]:n.DST_COLOR,[fT]:n.DST_ALPHA,[dT]:n.ONE_MINUS_SRC_COLOR,[Zy]:n.ONE_MINUS_SRC_ALPHA,[mT]:n.ONE_MINUS_DST_COLOR,[hT]:n.ONE_MINUS_DST_ALPHA,[_T]:n.CONSTANT_COLOR,[vT]:n.ONE_MINUS_CONSTANT_COLOR,[xT]:n.CONSTANT_ALPHA,[yT]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(D,ee,Z,me,de,se,Ne,Ye,ce,De){if(D===Ya){_===!0&&(Be(n.BLEND),_=!1);return}if(_===!1&&(ye(n.BLEND),_=!0),D!==iT){if(D!==d||De!==C){if((g!==Sa||w!==Sa)&&(n.blendEquation(n.FUNC_ADD),g=Sa,w=Sa),De)switch(D){case il:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case D_:n.blendFunc(n.ONE,n.ONE);break;case I_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case U_:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",D);break}else switch(D){case il:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case D_:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case I_:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case U_:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",D);break}S=null,M=null,A=null,v=null,E.set(0,0,0),N=0,d=D,C=De}return}de=de||ee,se=se||Z,Ne=Ne||me,(ee!==g||de!==w)&&(n.blendEquationSeparate(rt[ee],rt[de]),g=ee,w=de),(Z!==S||me!==M||se!==A||Ne!==v)&&(n.blendFuncSeparate($e[Z],$e[me],$e[se],$e[Ne]),S=Z,M=me,A=se,v=Ne),(Ye.equals(E)===!1||ce!==N)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ce),E.copy(Ye),N=ce),d=D,C=!1}function Fe(D,ee){D.side===xr?Be(n.CULL_FACE):ye(n.CULL_FACE);let Z=D.side===$n;ee&&(Z=!Z),ht(Z),D.blending===il&&D.transparent===!1?Xe(Ya):Xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const me=D.stencilWrite;o.setTest(me),me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function Ce(D){D!==eT?(ye(n.CULL_FACE),D!==G&&(D===L_?n.cullFace(n.BACK):D===tT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),G=D}function an(D){D!==W&&(B&&n.lineWidth(D),W=D)}function St(D,ee,Z){D?(ye(n.POLYGON_OFFSET_FILL),(L!==ee||j!==Z)&&(L=ee,j=Z,a.getReversed()&&(ee=-ee,Z=-Z),n.polygonOffset(ee,Z))):Be(n.POLYGON_OFFSET_FILL)}function Bt(D){D?ye(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function zt(D){D===void 0&&(D=n.TEXTURE0+U-1),V!==D&&(n.activeTexture(D),V=D)}function Ht(D,ee,Z){Z===void 0&&(V===null?Z=n.TEXTURE0+U-1:Z=V);let me=X[Z];me===void 0&&(me={type:void 0,texture:void 0},X[Z]=me),(me.type!==D||me.texture!==ee)&&(V!==Z&&(n.activeTexture(Z),V=Z),n.bindTexture(D,ee||Re[D]),me.type=D,me.texture=ee)}function R(){const D=X[V];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function tt(){try{n.texSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ge(){try{n.texSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function ze(){try{n.texStorage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function P(){try{n.texStorage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function T(){try{n.texImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function Y(){try{n.texImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function ae(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ne(D,ee){h[D]!==ee&&(n.pixelStorei(D,ee),h[D]=ee)}function fe(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function _e(D){le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function Q(D,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let me=Z.get(D);me===void 0&&(me=n.getUniformBlockIndex(ee,D.name),n.uniformBlockBinding(ee,me,me),Z.set(D,me))}function J(D,ee,Z){const de=c.get(ee).get(D);l[de]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,Z),l[de]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,X={},f={},l={},p=new WeakMap,x=[],m=null,_=!1,d=null,g=null,S=null,M=null,w=null,A=null,v=null,E=new Ge(0,0,0),N=0,C=!1,I=null,G=null,W=null,L=null,j=null,$.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ye,disable:Be,bindFramebuffer:Et,drawBuffers:Ie,useProgram:Ze,setBlending:Xe,setMaterial:Fe,setFlipSided:ht,setCullFace:Ce,setLineWidth:an,setPolygonOffset:St,setScissorTest:Bt,activeTexture:zt,bindTexture:Ht,unbindTexture:R,compressedTexImage2D:we,compressedTexImage3D:ke,texImage2D:T,texImage3D:Y,pixelStorei:ne,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:J,texStorage2D:ze,texStorage3D:P,texSubImage2D:tt,texSubImage3D:ge,compressedTexSubImage2D:qt,compressedTexSubImage3D:Ue,scissor:fe,viewport:_e,reset:pe}}function aP(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,h=new Set;let f;const p=new WeakMap,x=new Set,m=new FinalizationRegistry(P=>x.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return _?new OffscreenCanvas(P,T):Yu("canvas")}function g(P,T,Y){let ae=1;const ne=ze(P);if((ne.width>Y||ne.height>Y)&&(ae=Y/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const fe=Math.floor(ae*ne.width),_e=Math.floor(ae*ne.height);f===void 0&&(f=d(fe,_e));const Q=T?d(fe,_e):f;return Q.width=fe,Q.height=_e,Q.getContext("2d").drawImage(P,0,0,fe,_e),Ve("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+_e+")."),Q}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function S(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(P,T,Y,ae,ne,fe=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===n.RED&&(Y===n.FLOAT&&(Q=n.R32F),Y===n.HALF_FLOAT&&(Q=n.R16F),Y===n.UNSIGNED_BYTE&&(Q=n.R8),Y===n.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),Y===n.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.R8UI),Y===n.UNSIGNED_SHORT&&(Q=n.R16UI),Y===n.UNSIGNED_INT&&(Q=n.R32UI),Y===n.BYTE&&(Q=n.R8I),Y===n.SHORT&&(Q=n.R16I),Y===n.INT&&(Q=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(Q=n.RG32F),Y===n.HALF_FLOAT&&(Q=n.RG16F),Y===n.UNSIGNED_BYTE&&(Q=n.RG8),Y===n.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),Y===n.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RG8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RG16UI),Y===n.UNSIGNED_INT&&(Q=n.RG32UI),Y===n.BYTE&&(Q=n.RG8I),Y===n.SHORT&&(Q=n.RG16I),Y===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),Y===n.UNSIGNED_INT&&(Q=n.RGB32UI),Y===n.BYTE&&(Q=n.RGB8I),Y===n.SHORT&&(Q=n.RGB16I),Y===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),Y===n.UNSIGNED_INT&&(Q=n.RGBA32UI),Y===n.BYTE&&(Q=n.RGBA8I),Y===n.SHORT&&(Q=n.RGBA16I),Y===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),Y===n.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),T===n.RGBA){const J=fe?Xu:st.getTransfer(ne);Y===n.FLOAT&&(Q=n.RGBA32F),Y===n.HALF_FLOAT&&(Q=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(Q=J===mt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),Y===n.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(P,T){let Y;return P?T===null||T===sr||T===co?Y=n.DEPTH24_STENCIL8:T===Qi?Y=n.DEPTH32F_STENCIL8:T===Dl&&(Y=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sr||T===co?Y=n.DEPTH_COMPONENT24:T===Qi?Y=n.DEPTH_COMPONENT32F:T===Dl&&(Y=n.DEPTH_COMPONENT16),Y}function E(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function N(P){const T=new WeakRef(P);i.get(P).__ref=T,x.add(T),m.register(P,T,T)}function C(P){const T=i.get(P).__ref;T!==void 0&&(x.delete(T),m.unregister(T))}function I(P){W(P.target)}function G(P){L(P.target)}function W(P){P.removeEventListener("dispose",I),C(P),U(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",G),C(P),H(P)}function j(){for(const P of x){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):W(T))}x.clear(),h.clear()}function U(P){const T=i.get(P);if(T.__webglInit===void 0)return;const Y=P.source,ae=p.get(Y);if(ae){const ne=ae[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(P),Object.keys(ae).length===0&&p.delete(Y)}i.remove(P)}function B(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const Y=P.source,ae=p.get(Y);delete ae[T.__cacheKey],a.memory.textures--}function H(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Y=P.depthTexture;if(Y&&Y.renderTarget===P&&W(Y),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let fe=0;fe<T.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(T.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[ne]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ae=P.textures;for(let ne=0,fe=ae.length;ne<fe;ne++){const _e=i.get(ae[ne]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ae[ne])}i.remove(P)}let O=0;function V(){O=0}function X(){return O}function te(P){O=P}function Le(){const P=O;return P>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,P}function $(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function le(P,T){const Y=i.get(P);if(P.isVideoTexture&&qt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){const ae=P.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function ie(P,T){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Fe(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function Re(P,T){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Fe(Y,P,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function ye(P,T){const Y=i.get(P);if(P.version>0&&Y.__version!==P.version){ht(Y,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}const Be={[Ll]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[zh]:n.MIRRORED_REPEAT},Et={[hn]:n.NEAREST,[ET]:n.NEAREST_MIPMAP_NEAREST,[vc]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Jd]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},Ie={[bT]:n.NEVER,[mS]:n.ALWAYS,[RT]:n.LESS,[hS]:n.LEQUAL,[CT]:n.EQUAL,[pS]:n.GEQUAL,[PT]:n.GREATER,[NT]:n.NOTEQUAL};function Ze(P,T){if(T.type===Qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===Jd||T.magFilter===vc||T.magFilter===Qr||T.minFilter===Hn||T.minFilter===Jd||T.minFilter===vc||T.minFilter===Qr)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Be[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Be[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Be[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Et[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==vc&&T.minFilter!==Qr||T.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function rt(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),N(T));const ae=T.source;let ne=p.get(ae);ne===void 0&&(ne={},p.set(ae,ne));const fe=$(T);if(fe!==P.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ne[fe].usedTimes++;const _e=ne[P.__cacheKey];_e!==void 0&&(ne[P.__cacheKey].usedTimes--,_e.usedTimes===0&&B(T)),P.__cacheKey=fe,P.__webglTexture=ne[fe].texture}return Y}function $e(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function Xe(P,T,Y,ae){const fe=P.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,ae,T.data);else{fe.sort((D,ee)=>D.start-ee.start);let _e=0;for(let D=1;D<fe.length;D++){const ee=fe[_e],Z=fe[D],me=ee.start+ee.count,de=$e(Z.start,T.width,4),se=$e(ee.start,T.width,4);Z.start<=me+1&&de===se&&$e(Z.start+Z.count-1,T.width,4)===de?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++_e,fe[_e]=Z)}fe.length=_e+1;const Q=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let D=0,ee=fe.length;D<ee;D++){const Z=fe[D],me=Math.floor(Z.start/4),de=Math.ceil(Z.count/4),se=me%T.width,Ne=Math.floor(me/T.width),Ye=de,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,se,Ne,Ye,ce,Y,ae,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Fe(P,T,Y){let ae=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=n.TEXTURE_3D);const ne=rt(P,T),fe=T.source;t.bindTexture(ae,P.__webglTexture,n.TEXTURE0+Y);const _e=i.get(fe);if(fe.version!==_e.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ce=st.getPrimaries(st.workingColorSpace),De=T.colorSpace===Xr?null:st.getPrimaries(T.colorSpace),We=T.colorSpace===Xr||ce===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let J=g(T.image,!1,r.maxTextureSize);J=Ue(T,J);const pe=s.convert(T.format,T.colorSpace),D=s.convert(T.type);let ee=A(T.internalFormat,pe,D,T.normalized,T.colorSpace,T.isVideoTexture);Ze(ae,T);let Z;const me=T.mipmaps,de=T.isVideoTexture!==!0,se=_e.__version===void 0||ne===!0,Ne=fe.dataReady,Ye=E(T,J);if(T.isDepthTexture)ee=v(T.format===Jr,T.type),se&&(de?t.texStorage2D(n.TEXTURE_2D,1,ee,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,ee,J.width,J.height,0,pe,D,null));else if(T.isDataTexture)if(me.length>0){de&&se&&t.texStorage2D(n.TEXTURE_2D,Ye,ee,me[0].width,me[0].height);for(let ce=0,De=me.length;ce<De;ce++)Z=me[ce],de?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,pe,D,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ee,Z.width,Z.height,0,pe,D,Z.data);T.generateMipmaps=!1}else de?(se&&t.texStorage2D(n.TEXTURE_2D,Ye,ee,J.width,J.height),Ne&&Xe(T,J,pe,D)):t.texImage2D(n.TEXTURE_2D,0,ee,J.width,J.height,0,pe,D,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ee,me[0].width,me[0].height,J.depth);for(let ce=0,De=me.length;ce<De;ce++)if(Z=me[ce],T.format!==Ji)if(pe!==null)if(de){if(Ne)if(T.layerUpdates.size>0){const We=d0(Z.width,Z.height,T.format,T.type);for(const xe of T.layerUpdates){const ot=Z.data.subarray(xe*We/Z.data.BYTES_PER_ELEMENT,(xe+1)*We/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,xe,Z.width,Z.height,1,pe,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,J.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ee,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,J.depth,pe,D,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ee,Z.width,Z.height,J.depth,0,pe,D,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&se&&t.texStorage2D(n.TEXTURE_2D,Ye,ee,me[0].width,me[0].height);for(let ce=0,De=me.length;ce<De;ce++)Z=me[ce],T.format!==Ji?pe!==null?de?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ee,Z.width,Z.height,0,Z.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,pe,D,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ee,Z.width,Z.height,0,pe,D,Z.data)}else if(T.isDataArrayTexture)if(de){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ee,J.width,J.height,J.depth),Ne)if(T.layerUpdates.size>0){const ce=d0(J.width,J.height,T.format,T.type);for(const De of T.layerUpdates){const We=J.data.subarray(De*ce/J.data.BYTES_PER_ELEMENT,(De+1)*ce/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,J.width,J.height,1,pe,D,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,D,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,J.width,J.height,J.depth,0,pe,D,J.data);else if(T.isData3DTexture)de?(se&&t.texStorage3D(n.TEXTURE_3D,Ye,ee,J.width,J.height,J.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,D,J.data)):t.texImage3D(n.TEXTURE_3D,0,ee,J.width,J.height,J.depth,0,pe,D,J.data);else if(T.isFramebufferTexture){if(se)if(de)t.texStorage2D(n.TEXTURE_2D,Ye,ee,J.width,J.height);else{let ce=J.width,De=J.height;for(let We=0;We<Ye;We++)t.texImage2D(n.TEXTURE_2D,We,ee,ce,De,0,pe,D,null),ce>>=1,De>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),J.parentNode!==ce){ce.appendChild(J),h.add(T),ce.onpaint=De=>{const We=De.changedElements;for(const xe of h)We.includes(xe.image)&&(xe.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const We=n.RGBA,xe=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,xe,ot,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(de&&se){const ce=ze(me[0]);t.texStorage2D(n.TEXTURE_2D,Ye,ee,ce.width,ce.height)}for(let ce=0,De=me.length;ce<De;ce++)Z=me[ce],de?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,pe,D,Z):t.texImage2D(n.TEXTURE_2D,ce,ee,pe,D,Z);T.generateMipmaps=!1}else if(de){if(se){const ce=ze(J);t.texStorage2D(n.TEXTURE_2D,Ye,ee,ce.width,ce.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,D,J)}else t.texImage2D(n.TEXTURE_2D,0,ee,pe,D,J);S(T)&&T.mipmapsAutoUpdate===!0&&M(ae),_e.__version=fe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ht(P,T,Y){if(T.image.length!==6)return;const ae=rt(P,T),ne=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);const fe=i.get(ne);if(ne.version!==fe.__version||ae===!0){t.activeTexture(n.TEXTURE0+Y);const _e=st.getPrimaries(st.workingColorSpace),Q=T.colorSpace===Xr?null:st.getPrimaries(T.colorSpace),J=T.colorSpace===Xr||_e===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let xe=0;xe<6;xe++)!pe&&!D?ee[xe]=g(T.image[xe],!0,r.maxCubemapSize):ee[xe]=D?T.image[xe].image:T.image[xe],ee[xe]=Ue(T,ee[xe]);const Z=ee[0],me=s.convert(T.format,T.colorSpace),de=s.convert(T.type);let se=A(T.internalFormat,me,de,T.normalized,T.colorSpace);const Ne=T.isVideoTexture!==!0,Ye=fe.__version===void 0||ae===!0,ce=ne.dataReady;let De=E(T,Z);Ze(n.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(se=v(T.format===Jr,T.type),Ye)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,se,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,Z.width,Z.height,0,me,de,null)}else if(pe){Ne&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,se,Z.width,Z.height);for(let xe=0;xe<6;xe++){We=ee[xe].mipmaps;for(let ot=0;ot<We.length;ot++){const Gt=We[ot];T.format!==Ji?me!==null?Ne?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,Gt.width,Gt.height,me,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,se,Gt.width,Gt.height,0,Gt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,Gt.width,Gt.height,me,de,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,se,Gt.width,Gt.height,0,me,de,Gt.data)}}}else{if(We=T.mipmaps,Ne&&Ye){We.length>0&&De++;const xe=ze(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,se,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(D){Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ee[xe].width,ee[xe].height,me,de,ee[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,ee[xe].width,ee[xe].height,0,me,de,ee[xe].data);for(let ot=0;ot<We.length;ot++){const mi=We[ot].image[xe].image;Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,mi.width,mi.height,me,de,mi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,se,mi.width,mi.height,0,me,de,mi.data)}}else{Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me,de,ee[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,me,de,ee[xe]);for(let ot=0;ot<We.length;ot++){const Gt=We[ot];Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,me,de,Gt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,se,me,de,Gt.image[xe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ce(P,T,Y,ae,ne,fe){const _e=s.convert(Y.format,Y.colorSpace),Q=s.convert(Y.type),J=A(Y.internalFormat,_e,Q,Y.normalized,Y.colorSpace),pe=i.get(T),D=i.get(Y);if(D.__renderTarget=T,!pe.__hasExternalTextures){const ee=Math.max(1,T.width>>fe),Z=Math.max(1,T.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,J,ee,Z,T.depth,0,_e,Q,null):t.texImage2D(ne,fe,J,ee,Z,0,_e,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ge(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ne,D.__webglTexture,0,tt(T)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ne,D.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function an(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const ae=T.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,fe=v(T.stencilBuffer,ne),_e=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(T),fe,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(T),fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,fe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{const ae=T.textures;for(let ne=0;ne<ae.length;ne++){const fe=ae[ne],_e=s.convert(fe.format,fe.colorSpace),Q=s.convert(fe.type),J=A(fe.internalFormat,_e,Q,fe.normalized,fe.colorSpace);ge(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(T),J,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(T),J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(P,T,Y){const ae=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(T.depthTexture);ne.__renderTarget=T;const fe=ae?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||fe.width!==T.width||fe.height!==T.height)&&(fe.width=T.width,fe.height=T.height,T.depthTexture.needsUpdate=!0),ae?ye(T.depthTexture,0):le(T.depthTexture,0);const _e=ne.__webglTexture,Q=tt(T),J=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,pe=T.depthTexture.format===Jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ms)ge(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,J,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pe,J,_e,0);else if(T.depthTexture.format===Jr)ge(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,J,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pe,J,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(P){const T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ae=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){const ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=ae}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ae=0;ae<6;ae++)St(T.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],P,0):St(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=n.createRenderbuffer(),an(T.__webglDepthbuffer[ae],P,!1);else{const ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),an(T.__webglDepthbuffer,P,!1);else{const ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(P,T,Y){const ae=i.get(P);T!==void 0&&Ce(ae.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Bt(P)}function Ht(P){const T=P.texture,Y=i.get(P),ae=i.get(T);P.addEventListener("dispose",G),N(P);const ne=P.textures,fe=P.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=T.version,a.memory.textures++),fe){Y.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){Y.__webglFramebuffer[Q]=[];for(let J=0;J<T.mipmaps.length;J++)Y.__webglFramebuffer[Q][J]=n.createFramebuffer()}else Y.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)Y.__webglFramebuffer[Q]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Q=0,J=ne.length;Q<J;Q++){const pe=i.get(ne[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&ge(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const J=ne[Q];Y.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);const pe=s.convert(J.format,J.colorSpace),D=s.convert(J.type),ee=A(J.internalFormat,pe,D,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),Z=tt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),an(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Ce(Y.__webglFramebuffer[Q][J],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J);else Ce(Y.__webglFramebuffer[Q],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,J=ne.length;Q<J;Q++){const pe=ne[Q],D=i.get(pe);let ee=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),Ze(ee,pe),Ce(Y.__webglFramebuffer,P,pe,n.COLOR_ATTACHMENT0+Q,ee,0),S(pe)&&M(ee)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),Ze(Q,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Ce(Y.__webglFramebuffer[J],P,T,n.COLOR_ATTACHMENT0,Q,J);else Ce(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,Q,0);S(T)?M(Q):T.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Bt(P)}function R(P){const T=P.textures;for(let Y=0,ae=T.length;Y<ae;Y++){const ne=T[Y];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const fe=w(P),_e=i.get(ne).__webglTexture;t.bindTexture(fe,_e),M(fe),t.unbindTexture()}}}const we=[];function ke(P){if(P.samples>0){if(ge(P)===!1){const T=P.textures,Y=P.width,ae=P.height;let ne=n.COLOR_BUFFER_BIT;const fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),Q=T.length>1;if(Q)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);const D=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,ne,n.NEAREST),l===!0&&(we.length=0,we.push(n.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&we.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);const D=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function tt(P){return Math.min(r.maxSamples,P.samples)}function ge(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(P){const T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Ue(P,T){const Y=P.colorSpace,ae=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ju&&Y!==Xr&&(st.getTransfer(Y)===mt?(ae!==Ji||ne!==ri)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",Y)),T}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=te,this.setTexture2D=le,this.setTexture2DArray=ie,this.setTexture3D=Re,this.setTextureCube=ye,this.rebindTextures=zt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ge,this.dispose=j}function oP(n,e){function t(i,r=Xr){let s;const a=st.getTransfer(r);if(i===ri)return n.UNSIGNED_BYTE;if(i===km)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lS)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===aS)return n.BYTE;if(i===oS)return n.SHORT;if(i===Dl)return n.UNSIGNED_SHORT;if(i===Fm)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===ar)return n.HALF_FLOAT;if(i===uS)return n.ALPHA;if(i===dS)return n.RGB;if(i===Ji)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===fS)return n.RED;if(i===zm)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===Hm)return n.RG_INTEGER;if(i===Gm)return n.RGBA_INTEGER;if(i===iu||i===ru||i===su||i===au)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===iu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===au)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===iu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===su)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===au)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Gh||i===Vh||i===Wh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Hh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jh||i===Xh||i===Yh||i===qh||i===$h||i===Vu||i===Kh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jh||i===Xh)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yh)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return s.COMPRESSED_R11_EAC;if(i===$h)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vu)return s.COMPRESSED_RG11_EAC;if(i===Kh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Qh||i===Jh||i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===ap||i===op||i===lp||i===cp||i===up)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zh)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ep)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tp)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===np)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ip)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rp)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sp)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ap)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===op)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lp)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cp)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===up)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dp||i===fp||i===hp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===dp)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===mp||i===Wu||i===gp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const lP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cP=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class uP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ES(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Js({vertexShader:lP,fragmentShader:cP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dP extends Ms{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,x=null;const m=typeof XRWebGLBinding<"u",_=new uP,d={},g=t.getContextAttributes();let S=null,M=null;const w=[],A=[],v=new He;let E=null,N=null;const C=new Mi;C.viewport=new Ot;const I=new Mi;I.viewport=new Ot;const G=[C,I],W=new SA;let L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=w[$];return le===void 0&&(le=new lf,w[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=w[$];return le===void 0&&(le=new lf,w[$]=le),le.getGripSpace()},this.getHand=function($){let le=w[$];return le===void 0&&(le=new lf,w[$]=le),le.getHandSpace()};function U($){const le=A.indexOf($.inputSource);if(le===-1)return;const ie=w[le];ie!==void 0&&(ie.update($.inputSource,$.frame,c||a),ie.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",H);for(let $=0;$<w.length;$++){const le=A[$];le!==null&&(A[$]=null,w[$].disconnect(le))}L=null,j=null,_.reset();for(const $ in d)delete d[$];if(e.setRenderTarget(S),p=null,f=null,h=null,r=null,M=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),N!==null){const $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Re=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?Jr:ms,Re=g.stencil?co:sr);const Be={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Be),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ir(f.textureWidth,f.textureHeight,{format:Ji,type:ri,depthTexture:new uo(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ir(p.framebufferWidth,p.framebufferHeight,{format:Ji,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H($){for(let le=0;le<$.removed.length;le++){const ie=$.removed[le],Re=A.indexOf(ie);Re>=0&&(A[Re]=null,w[Re].disconnect(ie))}for(let le=0;le<$.added.length;le++){const ie=$.added[le];let Re=A.indexOf(ie);if(Re===-1){for(let Be=0;Be<w.length;Be++)if(Be>=A.length){A.push(ie),Re=Be;break}else if(A[Be]===null){A[Be]=ie,Re=Be;break}if(Re===-1)break}const ye=w[Re];ye&&ye.connect(ie)}}function O($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let le=$.near,ie=$.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(ie=_.depthFar)),W.near=I.near=C.near=le,W.far=I.far=C.far=ie,(L!==W.near||j!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,j=W.far),W.layers.mask=$.layers.mask|6,C.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;const Re=$.parent,ye=W.cameras;O(W,Re);for(let Be=0;Be<ye.length;Be++)O(ye[Be],Re);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),V($,W,Re)};function V($,le,ie){ie===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=vp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function($){return d[$]};let X=null;function te($,le){if(u=le.getViewerPose(c||a),x=le,u!==null){const ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Re=!1;ie.length!==W.cameras.length&&(W.cameras.length=0,Re=!0);for(let Ie=0;Ie<ie.length;Ie++){const Ze=ie[Ie];let rt=null;if(p!==null)rt=p.getViewport(Ze);else{const Xe=h.getViewSubImage(f,Ze);rt=Xe.viewport,Ie===0&&(e.setRenderTargetTextures(M,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(M))}let $e=G[Ie];$e===void 0&&($e=new Mi,$e.layers.enable(Ie),$e.viewport=new Ot,G[Ie]=$e),$e.matrix.fromArray(Ze.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ze.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(rt.x,rt.y,rt.width,rt.height),Ie===0&&(W.matrix.copy($e.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Re===!0&&W.cameras.push($e)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){h=i.getBinding();const Ie=h.getDepthInformation(ie[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(Ie,r.renderState)}if(ye&&ye.includes("camera-access")&&m){e.state.unbindTexture(),h=i.getBinding();for(let Ie=0;Ie<ie.length;Ie++){const Ze=ie[Ie].camera;if(Ze){let rt=d[Ze];rt||(rt=new ES,d[Ze]=rt);const $e=h.getCameraImage(Ze);rt.sourceTexture=$e}}}}for(let ie=0;ie<w.length;ie++){const Re=A[ie],ye=w[ie];Re!==null&&ye!==void 0&&ye.update(Re,le,c||a)}X&&X($,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),x=null}const Le=new RS;Le.setAnimationLoop(te),this.setAnimationLoop=function($){X=$},this.dispose=function(){}}}const fP=new Nt,kS=new je;kS.set(-1,0,0,0,1,0,0,0,1);function hP(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,wS(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,g,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),h(_,d)):d.isMeshPhongMaterial?(s(_,d),u(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),f(_,d),d.isMeshPhysicalMaterial&&p(_,d,M)):d.isMeshMatcapMaterial?(s(_,d),x(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),m(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(a(_,d),d.isLineDashedMaterial&&o(_,d)):d.isPointsMaterial?l(_,d,g,S):d.isSpriteMaterial?c(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===$n&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===$n&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const g=e.get(d),S=g.envMap,M=g.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(fP.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(kS),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function a(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function o(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,g,S){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*g,_.scale.value=S*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function h(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function f(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function p(_,d,g){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$n&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,d){d.matcap&&(_.matcap.value=d.matcap)}function m(_,d){const g=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pP(n,e,t,i){let r={},s={};function a(g,S){const M=S.program;i.uniformBlockBinding(g,M,r[g.id])}function o(g,S){let M=r[g.id];M===void 0&&(x(g),M=l(g),r[g.id]=M,g.addEventListener("dispose",_));const w=S.program;i.updateUBOMapping(g,w);const A=e.render.frame;s[g.id]!==A&&(c(g),s[g.id]=A)}function l(g){const S=n.createBuffer(),M=g.__size,w=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(g){const S=r[g.id],M=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,v=M.length;A<v;A++){const E=M[A];if(Array.isArray(E))for(let N=0,C=E.length;N<C;N++)u(E[N],A,N,w);else u(E,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(g,S,M,w){if(f(g,S,M,w)===!0){const A=g.__offset,v=g.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){const C=v[N],I=m(C,!0);h(C,g.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,g.__data)}}function h(g,S,M){typeof g=="number"||typeof g=="boolean"?S[M]=g:g.isMatrix3?(S[M]=g.elements[0],S[M+1]=g.elements[1],S[M+2]=g.elements[2],S[M+3]=0,S[M+4]=g.elements[3],S[M+5]=g.elements[4],S[M+6]=g.elements[5],S[M+7]=0,S[M+8]=g.elements[6],S[M+9]=g.elements[7],S[M+10]=g.elements[8],S[M+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-M),M):g.toArray(S,M)}function f(g,S,M,w){const A=g.value,v=S+"_"+M;if(Array.isArray(A)){w[v]===void 0&&(w[v]=[]);const E=w[v];let N=!1;for(let C=0;C<A.length;C++)p(A[C],E,C)===!0&&(N=!0);return N}return p(A,w,v)}function p(g,S,M){if(S[M]===void 0)return typeof g=="number"||typeof g=="boolean"?S[M]=g:ArrayBuffer.isView(g)?S[M]=g.slice():S[M]=g.clone(),!0;{const w=S[M];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return S[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function x(g){const S=g.uniforms;let M=0;const w=16;for(let v=0,E=S.length;v<E;v++){const N=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,I=N.length;C<I;C++){const G=N[C],W=Array.isArray(G.value)?G.value:[G.value],L=Array.isArray(S[v])||Array.isArray(G.value);let j=M;for(let B=0,H=W.length;B<H;B++){const O=W[B],V=m(O,L),X=M%w,te=X%V.boundary,Le=X+te;M+=te,Le!==0&&w-Le<V.storage&&(M+=w-Le),B===0&&(j=M),M+=V.storage}const U=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new U((M-j)/Float32Array.BYTES_PER_ELEMENT),G.__offset=j}}const A=M%w;return A>0&&(M+=w-A),g.__size=M,g.__cache={},this}function m(g,S){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(g){const S=g.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:d}}const mP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function gP(){return ji===null&&(ji=new cA(mP,16,16,Qs,ar),ji.name="DFG_LUT",ji.minFilter=Hn,ji.magFilter=Hn,ji.wrapS=Mr,ji.wrapT=Mr,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class _P{constructor(e={}){const{canvas:t=IT(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ri}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const m=p,_=new Set([Gm,Hm,zm]),d=new Set([ri,sr,Dl,co,km,Bm]),g=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const v=[],E=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,G=null,W=null,L=null,j=null;this._outputColorSpace=Tn;let U=0,B=0,H=null,O=-1,V=null;const X=new Ot,te=new Ot;let Le=null;const $=new Ge(0);let le=0,ie=t.width,Re=t.height,ye=1,Be=null,Et=null;const Ie=new Ot(0,0,ie,Re),Ze=new Ot(0,0,ie,Re);let rt=!1;const $e=new Ul,Xe=new qm;let Fe=!1,ht=!1;const Ce=new Nt,an=new q,St=new Ot,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function Ht(){return H===null?ye:1}let R=i;function we(b,F){return t.getContext(b,F)}let ke,tt,ge,qt,Ue,ze,P,T,Y,ae,ne,fe,_e,Q,J,pe,D,ee,Z,me,de,se,Ne;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Um}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",xe,!1),R===null){const F="webgl2";if(R=we(F,b),R===null)throw we(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(b){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ut("WebGLRenderer: "+b.message),b}function Ye(){ke=new yC(R),ke.init(),de=new oP(R,ke),tt=new cC(R,ke,e,de),ge=new sP(R,ke),tt.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),W=R.createFramebuffer(),L=R.createFramebuffer(),j=R.createFramebuffer(),qt=new EC(R),Ue=new j2,ze=new aP(R,ke,ge,Ue,tt,de,qt),P=new xC(C),T=new TA(R),se=new oC(R,T),Y=new SC(R,T,qt,se),ae=new TC(R,Y,T,se,qt),ee=new wC(R,tt,ze),J=new uC(Ue),ne=new W2(C,P,ke,tt,se,J),fe=new hP(C,Ue),_e=new Y2,Q=new J2(ke),D=new aC(C,P,ge,ae,x,l),pe=new rP(C,ae,tt),Ne=new pP(R,qt,tt,ge),Z=new lC(R,ke,qt),me=new MC(R,ke,qt),qt.programs=ne.programs,C.capabilities=tt,C.extensions=ke,C.properties=Ue,C.renderLists=_e,C.shadowMap=pe,C.state=ge,C.info=qt}m!==ri&&(N=new bC(m,t.width,t.height,o,r,s));const ce=new dP(C,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b!==void 0&&(ye=b,this.setSize(ie,Re,!1))},this.getSize=function(b){return b.set(ie,Re)},this.setSize=function(b,F,K=!0){if(ce.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=b,Re=F,t.width=Math.floor(b*ye),t.height=Math.floor(F*ye),K===!0&&(t.style.width=b+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ie*ye,Re*ye).floor()},this.setDrawingBufferSize=function(b,F,K){ie=b,Re=F,ye=K,t.width=Math.floor(b*K),t.height=Math.floor(F*K),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(m===ri){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(Ie)},this.setViewport=function(b,F,K,z){b.isVector4?Ie.set(b.x,b.y,b.z,b.w):Ie.set(b,F,K,z),ge.viewport(X.copy(Ie).multiplyScalar(Ht()).round())},this.getScissor=function(b){return b.copy(Ze)},this.setScissor=function(b,F,K,z){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,F,K,z),ge.scissor(te.copy(Ze).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){ge.setScissorTest(rt=b)},this.setOpaqueSort=function(b){Be=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,K=!0){let z=0;if(b){let k=!1;if(H!==null){const re=H.texture.format;k=_.has(re)}if(k){const re=H.texture.type,ve=d.has(re),oe=D.getClearColor(),he=D.getClearAlpha(),Te=oe.r,Oe=oe.g,qe=oe.b;ve?(g[0]=Te,g[1]=Oe,g[2]=qe,g[3]=he,R.clearBufferuiv(R.COLOR,0,g)):(S[0]=Te,S[1]=Oe,S[2]=qe,S[3]=he,R.clearBufferiv(R.COLOR,0,S))}else z|=R.COLOR_BUFFER_BIT}F&&(z|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&R.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),G=b},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D.dispose(),_e.dispose(),Q.dispose(),ze.dispose(),Ue.dispose(),P.dispose(),ae.dispose(),Y.dispose(),se.dispose(),Ne.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",vo),ce.removeEventListener("sessionend",ql),or.stop()};function De(b){b.preventDefault(),k_("WebGLRenderer: Context Lost."),I=!0}function We(){k_("WebGLRenderer: Context Restored."),I=!1;const b=qt.autoReset,F=pe.enabled,K=pe.autoUpdate,z=pe.needsUpdate,k=pe.type;Ye(),qt.autoReset=b,pe.enabled=F,pe.autoUpdate=K,pe.needsUpdate=z,pe.type=k}function xe(b){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ot(b){const F=b.target;F.removeEventListener("dispose",ot),Gt(F)}function Gt(b){mi(b),Ue.remove(b)}function mi(b){const F=Ue.get(b).programs;F!==void 0&&(F.forEach(function(K){ne.releaseProgram(K)}),b.isShaderMaterial&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,K,z,k,re){F===null&&(F=Bt);const ve=k.isMesh&&k.matrixWorld.determinantAffine()<0,oe=So(b,F,K,z,k);ge.setMaterial(z,ve);let he=K.index,Te=1;if(z.wireframe===!0){if(he=Y.getWireframeAttribute(K),he===void 0)return;Te=2}const Oe=K.drawRange,qe=K.attributes.position;let Me=Oe.start*Te,Ke=(Oe.start+Oe.count)*Te;re!==null&&(Me=Math.max(Me,re.start*Te),Ke=Math.min(Ke,(re.start+re.count)*Te)),he!==null?(Me=Math.max(Me,0),Ke=Math.min(Ke,he.count)):qe!=null&&(Me=Math.max(Me,0),Ke=Math.min(Ke,qe.count));const wt=Ke-Me;if(wt<0||wt===1/0)return;se.setup(k,z,oe,K,he);let pt,ft=Z;if(he!==null&&(pt=T.get(he),ft=me,ft.setIndex(pt)),k.isMesh)z.wireframe===!0?(ge.setLineWidth(z.wireframeLinewidth*Ht()),ft.setMode(R.LINES)):ft.setMode(R.TRIANGLES);else if(k.isLine){let Qt=z.linewidth;Qt===void 0&&(Qt=1),ge.setLineWidth(Qt*Ht()),k.isLineSegments?ft.setMode(R.LINES):k.isLineLoop?ft.setMode(R.LINE_LOOP):ft.setMode(R.LINE_STRIP)}else k.isPoints?ft.setMode(R.POINTS):k.isSprite&&ft.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Qt=k._multiDrawStarts,Ae=k._multiDrawCounts,vn=k._multiDrawCount,ct=he?T.get(he).bytesPerElement:1,gi=Ue.get(z).currentProgram.getUniforms();for(let vt=0;vt<vn;vt++)gi.setValue(R,"_gl_DrawID",vt),ft.render(Qt[vt]/ct,Ae[vt])}else if(k.isInstancedMesh)ft.renderInstances(Me,wt,k.count);else if(K.isInstancedBufferGeometry){const Qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,Qt);ft.renderInstances(Me,wt,Ae)}else ft.render(Me,wt)};function _o(b,F,K,z){G!==null&&b.isNodeMaterial&&G.setObject(z,b),Fe===!0&&J.setState(b,K,!1),b.transparent===!0&&b.side===xr&&b.forceSinglePass===!1?(b.side=$n,b.needsUpdate=!0,Ur(b,F,z),b.side=Zs,b.needsUpdate=!0,Ur(b,F,z),b.side=xr):Ur(b,F,z)}this.compile=function(b,F,K=null){K===null&&(K=b),G!==null&&G.renderStart(b,F,K),A=Q.get(K),A.init(F),E.push(A),K.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),b!==K&&b.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),ht=this.localClippingEnabled,Fe=J.init(this.clippingPlanes,ht),Fe===!0&&J.setGlobalState(this.clippingPlanes,F),G!==null&&pe.render(A.state.shadowsArray,K,F);const z=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const re=k.material;if(re)if(Array.isArray(re))for(let ve=0;ve<re.length;ve++){const oe=re[ve];_o(oe,K,F,k),z.add(oe)}else _o(re,K,F,k),z.add(re)}),A=E.pop(),G!==null&&G.renderEnd(),z},this.compileAsync=function(b,F,K=null){const z=this.compile(b,F,K);return new Promise(k=>{function re(){if(z.forEach(function(ve){const he=Ue.get(ve).currentProgram;(he===void 0||he.isReady())&&z.delete(ve)}),z.size===0){k(b);return}setTimeout(re,10)}ke.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ia=null;function Yl(b){ia&&ia(b)}function vo(){or.stop()}function ql(){or.start()}const or=new RS;or.setAnimationLoop(Yl),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(b){ia=b,ce.setAnimationLoop(b),b===null?or.stop():or.start()},ce.addEventListener("sessionstart",vo),ce.addEventListener("sessionend",ql),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;G!==null&&G.renderStart(b,F);const K=ce.enabled===!0&&ce.isPresenting===!0,z=N!==null&&(H===null||K)&&N.begin(C,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,F,H),A=Q.get(b,E.length),A.init(F),A.state.textureUnits=ze.getTextureUnits(),E.push(A),Ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Xe.setFromArrayCamera(F):$e.setFromProjectionMatrix(Ce,Bi,F.reversedDepth),ht=this.localClippingEnabled,Fe=J.init(this.clippingPlanes,ht),w=_e.get(b,v.length),w.init(),v.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const ve=C.xr.getDepthSensingMesh();ve!==null&&Ir(ve,F,-1/0,C.sortObjects)}Ir(b,F,0,C.sortObjects),w.finish(),G!==null&&G.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(Be,Et),zt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,zt&&D.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&J.beginShadows();const k=A.state.shadowsArray;if(pe.render(k,b,F),Fe===!0&&J.endShadows(),(z&&N.hasRenderPass())===!1){const ve=w.opaque,oe=w.transmissive;if(A.setupLights(),F.isArrayCamera){const he=F.cameras;if(oe.length>0)for(let Te=0,Oe=he.length;Te<Oe;Te++){const qe=he[Te];Kl(ve,oe,b,qe)}zt&&D.render(b);for(let Te=0,Oe=he.length;Te<Oe;Te++){const qe=he[Te];$l(w,b,qe,qe.viewport)}}else oe.length>0&&Kl(ve,oe,b,F),zt&&D.render(b),$l(w,b,F)}H!==null&&B===0&&(ze.updateMultisampleRenderTarget(H),ze.updateRenderTargetMipmap(H)),z&&N.end(C),b.isScene===!0&&b.onAfterRender(C,b,F),se.resetDefaultState(),O=-1,V=null,E.pop(),E.length>0?(A=E[E.length-1],ze.setTextureUnits(A.state.textureUnits),Fe===!0&&J.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,G!==null&&G.renderEnd()};function Ir(b,F,K,z){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const ve=F.isArrayCamera?Xe:$e;if(!b.frustumCulled||b.intersectsFrustum(ve)){z&&St.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);const oe=ae.update(b),he=b.material;he.visible&&w.push(b,oe,he,K,St.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){const ve=F.isArrayCamera?Xe:$e;if(!b.frustumCulled||b.intersectsFrustum(ve)){const oe=ae.update(b),he=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),St.copy(b.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),St.copy(oe.boundingSphere.center)),St.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(he)){const Te=oe.groups;for(let Oe=0,qe=Te.length;Oe<qe;Oe++){const Me=Te[Oe],Ke=he[Me.materialIndex];Ke&&Ke.visible&&w.push(b,oe,Ke,K,St.z,Me,F)}}else he.visible&&w.push(b,oe,he,K,St.z,null,F)}}}const re=b.children;for(let ve=0,oe=re.length;ve<oe;ve++)Ir(re[ve],F,K,z)}function $l(b,F,K,z){const{opaque:k,transmissive:re,transparent:ve}=b;A.setupLightsView(K),Fe===!0&&J.setGlobalState(C.clippingPlanes,K),z&&ge.viewport(X.copy(z)),k.length>0&&Es(k,F,K),re.length>0&&Es(re,F,K),ve.length>0&&Es(ve,F,K),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Kl(b,F,K,z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){const Me=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new ir(1,1,{generateMipmaps:!0,type:Me?ar:ri,minFilter:Qr,samples:Math.max(4,tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const re=A.state.transmissionRenderTarget[z.id],ve=z.viewport||X;re.setSize(ve.z*C.transmissionResolutionScale,ve.w*C.transmissionResolutionScale);const oe=C.getRenderTarget(),he=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(re),C.getClearColor($),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),zt&&D.render(K);const Oe=C.toneMapping;C.toneMapping=wr;const qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),Fe===!0&&J.setGlobalState(C.clippingPlanes,z),Es(b,K,z),ze.updateMultisampleRenderTarget(re),ze.updateRenderTargetMipmap(re),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ke=0,wt=F.length;Ke<wt;Ke++){const pt=F[Ke],{object:ft,geometry:Qt,material:Ae,group:vn}=pt;if(Ae.side===xr&&ft.layers.test(z.layers)){const ct=Ae.side;Ae.side=$n,Ae.needsUpdate=!0,ws(ft,K,z,Qt,Ae,vn),Ae.side=ct,Ae.needsUpdate=!0,Me=!0}}Me===!0&&(ze.updateMultisampleRenderTarget(re),ze.updateRenderTargetMipmap(re))}C.setRenderTarget(oe,he,Te),C.setClearColor($,le),qe!==void 0&&(z.viewport=qe),C.toneMapping=Oe}function Es(b,F,K){const z=F.isScene===!0?F.overrideMaterial:null;for(let k=0,re=b.length;k<re;k++){const ve=b[k],{object:oe,geometry:he,group:Te}=ve;let Oe=ve.material;Oe.allowOverride===!0&&z!==null&&(Oe=z),oe.layers.test(K.layers)&&ws(oe,F,K,he,Oe,Te)}}function ws(b,F,K,z,k,re){G!==null&&k.isNodeMaterial&&G.setObject(b,k),b.onBeforeRender(C,F,K,z,k,re),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(C,F,K,z,b,re),k.transparent===!0&&k.side===xr&&k.forceSinglePass===!1?(k.side=$n,k.needsUpdate=!0,C.renderBufferDirect(K,F,z,k,b,re),k.side=Zs,k.needsUpdate=!0,C.renderBufferDirect(K,F,z,k,b,re),k.side=xr):C.renderBufferDirect(K,F,z,k,b,re),b.onAfterRender(C,F,K,z,k,re)}function xo(b){let F=0;for(const K of b)K.texture!==null&&F++;return F}function Ur(b,F,K){F.isScene!==!0&&(F=Bt);const z=Ue.get(b),k=A.state.lights,re=A.state.shadowsArray,ve=k.state.version,oe=ne.getParameters(b,k.state,re,F,K,A.state.lightProbeGridArray),he=ne.getProgramCacheKey(oe);let Te=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;const Oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=P.get(b.envMap||z.environment,Oe),z.envMapRotation=z.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Te===void 0&&(b.addEventListener("dispose",ot),Te=new Map,z.programs=Te,z.programVariants=new Map);let qe=Te.get(he);if(qe!==void 0){if(z.currentProgram===qe&&z.lightsStateVersion===ve)return ra(b,oe),qe}else oe.uniforms=ne.getUniforms(b),G!==null&&b.isNodeMaterial&&G.build(b,K,oe),b.onBeforeCompile(oe,C),qe=ne.acquireProgram(oe,he),Te.set(he,qe),z.uniforms=oe.uniforms;const Me=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Me.clippingPlanes=J.uniform),ra(b,oe),z.needsLights=Jl(b),z.lightsStateVersion=ve,z.needsLights&&(Me.ambientLightColor.value=k.state.ambient,Me.lightProbe.value=k.state.probe,Me.sunLights.value=k.state.sun,Me.sunLightShadows.value=k.state.sunShadow,Me.directionalLights.value=k.state.directional,Me.directionalLightShadows.value=k.state.directionalShadow,Me.spotLights.value=k.state.spot,Me.spotLightShadows.value=k.state.spotShadow,Me.rectAreaLights.value=k.state.rectArea,Me.ltc_1.value=k.state.rectAreaLTC1,Me.ltc_2.value=k.state.rectAreaLTC2,Me.pointLights.value=k.state.point,Me.pointLightShadows.value=k.state.pointShadow,Me.hemisphereLights.value=k.state.hemi,Me.sunShadowMatrix.value=k.state.sunShadowMatrix,Me.sunShadowCascade.value=k.state.sunShadowCascade,Me.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Me.spotLightMatrix.value=k.state.spotLightMatrix,Me.spotLightMap.value=k.state.spotLightMap,Me.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=xo(A.state.lightProbeGridArray),z.currentProgram=qe,z.uniformsList=null,qe}function Zl(b,F,K,z,k){const re=Ue.get(b),ve=re.currentProgram.id+","+z+","+k;let oe=re.programVariants.get(ve);return oe===void 0?(oe=Ur(b,F,K),re.programVariants.set(ve,oe)):(re.currentProgram=oe,re.uniformsList=null,re.outputColorSpace=z,re.toneMapping=k),oe}function yo(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=lu.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function ra(b,F){const K=Ue.get(b);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function So(b,F,K,z,k){F.isScene!==!0&&(F=Bt),ze.resetTextureUnits();const re=F.fog,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,oe=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:st.workingColorSpace,he=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Te=P.get(z.envMap||ve,he),Oe=z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Me=!!K.morphAttributes.position,Ke=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color;let pt=wr;z.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(pt=C.toneMapping);const ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Qt=ft!==void 0?ft.length:0,Ae=Ue.get(z),vn=A.state.lights;if(Fe===!0&&(ht===!0||b!==V)){const Tt=b===V&&z.id===O;J.setState(z,b,Tt)}let ct=!1,gi=!1;z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==vn.state.version||k.isBatchedMesh&&Ae.batching===!1||!k.isBatchedMesh&&Ae.batching===!0||k.isBatchedMesh&&Ae.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ae.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ae.instancing===!1||!k.isInstancedMesh&&Ae.instancing===!0||k.isSkinnedMesh&&Ae.skinning===!1||!k.isSkinnedMesh&&Ae.skinning===!0||k.isInstancedMesh&&Ae.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ae.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ae.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ae.instancingMorph===!1&&k.morphTexture!==null||Ae.envMap!==Te||z.fog===!0&&Ae.fog!==re||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==Oe||Ae.vertexTangents!==qe||Ae.morphTargets!==Me||Ae.morphNormals!==Ke||Ae.morphColors!==wt||Ae.morphTargetsCount!==Qt||Ae.numLightProbeGrids!==xo(A.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==oe||Ae.toneMapping!==pt)&&(gi=!0):(ct=!0,Ae.__version=z.version);let vt=Ae.currentProgram;(ct===!0||gi===!0)&&(vt=gi===!0?Zl(z,F,k,oe,pt):Ur(z,F,k),G&&z.isNodeMaterial&&G.onUpdateProgram(z,vt,Ae));let Ci=!1,Zn=!1,Pi=!1;const it=vt.getUniforms(),on=Ae.uniforms;if(ge.useProgram(vt.program)&&(Ci=!0,Zn=!0,Pi=!0),z.id!==O&&(O=z.id,Zn=!0),Ci||V!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),it.setValue(R,"projectionMatrix",b.projectionMatrix),it.setValue(R,"viewMatrix",b.matrixWorldInverse);const jt=it.map.cameraPosition;jt!==void 0&&jt.setValue(R,an.setFromMatrixPosition(b.matrixWorld)),tt.logarithmicDepthBuffer&&it.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),V!==b&&(V=b,Zn=!0,Pi=!0)}if(Ae.needsLights&&(vn.state.sunShadowMap.length>0&&it.setValue(R,"sunShadowMap",vn.state.sunShadowMap,ze),vn.state.directionalShadowMap.length>0&&it.setValue(R,"directionalShadowMap",vn.state.directionalShadowMap,ze),vn.state.spotShadowMap.length>0&&it.setValue(R,"spotShadowMap",vn.state.spotShadowMap,ze),vn.state.pointShadowMap.length>0&&it.setValue(R,"pointShadowMap",vn.state.pointShadowMap,ze)),k.isSkinnedMesh){it.setOptional(R,k,"bindMatrix"),it.setOptional(R,k,"bindMatrixInverse");const Tt=k.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),it.setValue(R,"boneTexture",Tt.boneTexture,ze))}k.isBatchedMesh&&(it.setOptional(R,k,"batchingTexture"),it.setValue(R,"batchingTexture",k._matricesTexture,ze),it.setOptional(R,k,"batchingIdTexture"),it.setValue(R,"batchingIdTexture",k._indirectTexture,ze),it.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&it.setValue(R,"batchingColorTexture",k._colorsTexture,ze));const xn=K.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ee.update(k,K,vt),(Zn||Ae.receiveShadow!==k.receiveShadow)&&(Ae.receiveShadow=k.receiveShadow,it.setValue(R,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(on.envMapIntensity.value=F.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=gP()),Zn){if(it.setValue(R,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Ql(on,Pi),re&&z.fog===!0&&fe.refreshFogUniforms(on,re),fe.refreshMaterialUniforms(on,z,ye,Re,A.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const Tt=M;let jt=0;for(const _i of A.state.lightProbeGridArray)_i.texture!==null&&(Tt.textures[jt]=_i.texture,Tt.min[jt]=_i.boundingBox.min,Tt.max[jt]=_i.boundingBox.max,Tt.resolution[jt]=_i.resolution,jt++);for(const _i in Tt)Tt[_i].length=jt;on.probesSH.value=Tt.textures,on.probesMin.value=Tt.min,on.probesMax.value=Tt.max,on.probesResolution.value=Tt.resolution}lu.upload(R,yo(Ae),on,ze)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(lu.upload(R,yo(Ae),on,ze),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(R,"center",k.center),it.setValue(R,"modelViewMatrix",k.modelViewMatrix),it.setValue(R,"normalMatrix",k.normalMatrix),it.setValue(R,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){const Tt=z.uniformsGroups;for(let jt=0,_i=Tt.length;jt<_i;jt++){const sa=Tt[jt];Ne.update(sa,vt),Ne.bind(sa,vt)}}return vt}function Ql(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Jl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,F,K){const z=Ue.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=F,Ue.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:K,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const K=Ue.get(b);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,K=0){H=b,U=F,B=K;let z=null,k=!1,re=!1;if(b){const oe=Ue.get(b);if(oe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(R.FRAMEBUFFER,oe.__webglFramebuffer),X.copy(b.viewport),te.copy(b.scissor),Le=b.scissorTest,ge.viewport(X),ge.scissor(te),ge.setScissorTest(Le),O=-1;return}else if(oe.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(oe.__hasExternalTextures)ze.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Oe=b.depthTexture;if(oe.__boundDepthTexture!==Oe){if(Oe!==null&&Ue.has(Oe)&&(b.width!==Oe.image.width||b.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}const he=b.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(re=!0);const Te=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Te[F])?z=Te[F][K]:z=Te[F],k=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?z=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Te)?z=Te[K]:z=Te,X.copy(b.viewport),te.copy(b.scissor),Le=b.scissorTest}else X.copy(Ie).multiplyScalar(ye).floor(),te.copy(Ze).multiplyScalar(ye).floor(),Le=rt;if(K!==0&&(z=W),ge.bindFramebuffer(R.FRAMEBUFFER,z)&&ge.drawBuffers(b,z),ge.viewport(X),ge.scissor(te),ge.setScissorTest(Le),k){const oe=Ue.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,oe.__webglTexture,K)}else if(re){const oe=F;for(let he=0;he<b.textures.length;he++){const Te=Ue.get(b.textures[he]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+he,Te.__webglTexture,K,oe)}}else if(b!==null&&K!==0){const oe=Ue.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,oe.__webglTexture,K)}O=-1};function Mo(b){const F=Ue.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=tt.textureFormatReadable(b.format),F.__typeReadable=tt.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,K,z,k,re,ve,oe=0){if(!(b&&b.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(he=he[ve],Array.isArray(he)&&(he=he[0])),he){ge.bindFramebuffer(R.FRAMEBUFFER,he);try{const Te=b.textures[oe],Oe=Te.format,qe=Te.type;b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+oe);const Me=Mo(Te);if(Me.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-z&&K>=0&&K<=b.height-k&&R.readPixels(F,K,z,k,de.convert(Oe),de.convert(qe),re)}finally{const Te=H!==null?Ue.get(H).__webglFramebuffer:null;ge.bindFramebuffer(R.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(b,F,K,z,k,re,ve,oe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(he=he[ve],Array.isArray(he)&&(he=he[0])),he)if(F>=0&&F<=b.width-z&&K>=0&&K<=b.height-k){ge.bindFramebuffer(R.FRAMEBUFFER,he);const Te=b.textures[oe],Oe=Te.format,qe=Te.type;b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+oe);const Me=Mo(Te);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.bufferData(R.PIXEL_PACK_BUFFER,re.byteLength,R.STREAM_READ),R.readPixels(F,K,z,k,de.convert(Oe),de.convert(qe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);const wt=H!==null?Ue.get(H).__webglFramebuffer:null;ge.bindFramebuffer(R.FRAMEBUFFER,wt);const pt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await UT(R,pt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,re),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ke),R.deleteSync(pt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,K=0){const z=Math.pow(2,-K),k=Math.floor(b.image.width*z),re=Math.floor(b.image.height*z),ve=F!==null?F.x:0,oe=F!==null?F.y:0;ze.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,K,0,0,ve,oe,k,re),ge.unbindTexture()},this.copyTextureToTexture=function(b,F,K=null,z=null,k=0,re=0){let ve,oe,he,Te,Oe,qe,Me,Ke,wt;const pt=b.isCompressedTexture?b.mipmaps[re]:b.image;if(K!==null)ve=K.max.x-K.min.x,oe=K.max.y-K.min.y,he=K.isBox3?K.max.z-K.min.z:1,Te=K.min.x,Oe=K.min.y,qe=K.isBox3?K.min.z:0;else{const it=Math.pow(2,-k);ve=Math.floor(pt.width*it),oe=Math.floor(pt.height*it),b.isDataArrayTexture?he=pt.depth:b.isData3DTexture?he=Math.floor(pt.depth*it):he=1,Te=0,Oe=0,qe=0}z!==null?(Me=z.x,Ke=z.y,wt=z.z):(Me=0,Ke=0,wt=0);const ft=de.convert(F.format),Qt=de.convert(F.type);let Ae;F.isData3DTexture?(ze.setTexture3D(F,0),Ae=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),Ae=R.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),Ae=R.TEXTURE_2D),ge.activeTexture(R.TEXTURE0),ge.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),ge.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ge.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const vn=ge.getParameter(R.UNPACK_ROW_LENGTH),ct=ge.getParameter(R.UNPACK_IMAGE_HEIGHT),gi=ge.getParameter(R.UNPACK_SKIP_PIXELS),vt=ge.getParameter(R.UNPACK_SKIP_ROWS),Ci=ge.getParameter(R.UNPACK_SKIP_IMAGES);ge.pixelStorei(R.UNPACK_ROW_LENGTH,pt.width),ge.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pt.height),ge.pixelStorei(R.UNPACK_SKIP_PIXELS,Te),ge.pixelStorei(R.UNPACK_SKIP_ROWS,Oe),ge.pixelStorei(R.UNPACK_SKIP_IMAGES,qe);const Zn=b.isDataArrayTexture||b.isData3DTexture,Pi=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const it=Ue.get(b),on=Ue.get(F),xn=Ue.get(it.__renderTarget),Tt=Ue.get(on.__renderTarget);ge.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let jt=0;jt<he;jt++)Zn&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,k,qe+jt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,re,wt+jt)),R.blitFramebuffer(Te,Oe,Te+ve,Oe+oe,Me,Ke,Me+ve,Ke+oe,R.DEPTH_BUFFER_BIT,R.NEAREST);ge.bindFramebuffer(R.READ_FRAMEBUFFER,null),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Ue.has(b)){const it=Ue.get(b),on=Ue.get(F);ge.bindFramebuffer(R.READ_FRAMEBUFFER,L),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,j);for(let xn=0;xn<he;xn++)Zn?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.__webglTexture,k,qe+xn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,it.__webglTexture,k),Pi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,on.__webglTexture,re,wt+xn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,on.__webglTexture,re),k!==0?R.blitFramebuffer(Te,Oe,Te+ve,Oe+oe,Me,Ke,Me+ve,Ke+oe,R.COLOR_BUFFER_BIT,R.NEAREST):Pi?R.copyTexSubImage3D(Ae,re,Me,Ke,wt+xn,Te,Oe,ve,oe):R.copyTexSubImage2D(Ae,re,Me,Ke,Te,Oe,ve,oe);ge.bindFramebuffer(R.READ_FRAMEBUFFER,null),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Pi?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Ae,re,Me,Ke,wt,ve,oe,he,ft,Qt,pt.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(Ae,re,Me,Ke,wt,ve,oe,he,ft,pt.data):R.texSubImage3D(Ae,re,Me,Ke,wt,ve,oe,he,ft,Qt,pt):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,re,Me,Ke,ve,oe,ft,Qt,pt.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,re,Me,Ke,pt.width,pt.height,ft,pt.data):R.texSubImage2D(R.TEXTURE_2D,re,Me,Ke,ve,oe,ft,Qt,pt);ge.pixelStorei(R.UNPACK_ROW_LENGTH,vn),ge.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(R.UNPACK_SKIP_PIXELS,gi),ge.pixelStorei(R.UNPACK_SKIP_ROWS,vt),ge.pixelStorei(R.UNPACK_SKIP_IMAGES,Ci),re===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&R.generateMipmap(Ae),ge.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){U=0,B=0,H=null,ge.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const D0={type:"change"},Qm={type:"start"},BS={type:"end"},zc=new Ym,I0=new vr,vP=Math.cos(70*HT.DEG2RAD),Jt=new q,Fn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Af=1e-6;class xP extends EA{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xa.ROTATE,MIDDLE:Xa.DOLLY,RIGHT:Xa.PAN},this.touches={ONE:Oa.ROTATE,TWO:Oa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new gs,this._lastTargetPosition=new q,this._quat=new gs().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new u0,this._sphericalDelta=new u0,this._scale=1,this._panOffset=new q,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new q,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=SP.bind(this),this._onPointerDown=yP.bind(this),this._onPointerUp=MP.bind(this),this._onContextMenu=CP.bind(this),this._onMouseWheel=TP.bind(this),this._onKeyDown=AP.bind(this),this._onTouchStart=bP.bind(this),this._onTouchMove=RP.bind(this),this._onMouseDown=EP.bind(this),this._onMouseMove=wP.bind(this),this._interceptControlDown=PP.bind(this),this._interceptControlUp=NP.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(D0),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Fn:i>Math.PI&&(i-=Fn),r<-Math.PI?r+=Fn:r>Math.PI&&(r-=Fn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Jt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(zc.origin.copy(this.object.position),zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zc.direction))<vP?this.object.lookAt(this.target):(I0.setFromNormalAndCoplanarPoint(this.object.up,this.target),zc.intersectPlane(I0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Af||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Af||this._lastTargetPosition.distanceToSquared(this.target)>Af?(this.dispatchEvent(D0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Fn/60*this.autoRotateSpeed*e:Fn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Jt.copy(r).sub(this.target);let s=Jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function yP(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function SP(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function MP(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(BS),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function EP(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case Xa.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case Xa.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Qm)}function wP(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function TP(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(Qm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(BS))}function AP(n){this.enabled!==!1&&this._handleKeyDown(n)}function bP(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Oa.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case Oa.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case Oa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case Oa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Qm)}function RP(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function CP(n){this.enabled!==!1&&n.preventDefault()}function PP(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function NP(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function LP(n){const e=Math.max(0,Math.min(1,(n-18.5)/11.5)),t=[[0,new Ge("#2563eb")],[.32,new Ge("#38bdf8")],[.52,new Ge("#eab308")],[.75,new Ge("#f97316")],[1,new Ge("#ef4444")]];for(let i=0;i<t.length-1;i++){const[r,s]=t[i],[a,o]=t[i+1];if(e>=r&&e<=a)return s.clone().lerp(o,(e-r)/(a-r))}return t[t.length-1][1].clone()}function DP(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#0c213d",e.fillRect(0,0,256,256),e.strokeStyle="rgba(148, 197, 240, 0.45)",e.lineWidth=2;for(let i=0;i<=256;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i,256),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const t=new $m(n);return t.colorSpace=Tn,t}function IP(){const n=document.createElement("canvas");n.width=512,n.height=512;const e=n.getContext("2d");e.fillStyle="#111822",e.fillRect(0,0,512,512),e.strokeStyle="rgba(123, 179, 224, 0.08)",e.lineWidth=1.5;for(let i=0;i<=512;i+=48)e.beginPath(),e.moveTo(i,0),e.lineTo(i,512),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();const t=new $m(n);return t.wrapS=t.wrapT=Ll,t.repeat.set(3,3),t.colorSpace=Tn,t}function UP(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#4e3e30",e.fillRect(0,0,256,256),e.strokeStyle="rgba(28, 20, 14, 0.35)",e.lineWidth=1.5;for(let i=0;i<256;i+=16)e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const t=new $m(n);return t.wrapS=t.wrapT=Ll,t.repeat.set(3,2),t.colorSpace=Tn,t}function U0(n,e,t){const i=new er;i.position.set(n,e,t);const r=new Pe(new wn(.16,.12,.3,12),new bt({color:"#d6d3d1",roughness:.7}));r.position.y=.15,i.add(r);const s=new bt({color:"#3f2e21"}),a=new bt({color:"#3b6e45",roughness:.75}),o=new Pe(new wn(.02,.03,.42,8),s);return o.position.y=.42,i.add(o),[[0,.65,0,.16],[-.12,.56,.08,.13],[.12,.58,-.06,.13],[.05,.72,.09,.11]].forEach(([c,u,h,f])=>{const p=new Pe(new jl(f,8,6),a);p.scale.set(1.2,.65,.9),p.position.set(c,u,h),i.add(p)}),i}function O0(n,e,t,i=0){const r=new er;r.position.set(n,e,t),r.rotation.y=i;const s=new bt({color:"#1a202c",roughness:.65}),a=new bt({color:"#94a3b8",metalness:.8,roughness:.25}),o=new Pe(new wn(.16,.18,.03,10),a);o.position.y=.03;const l=new Pe(new wn(.025,.025,.28,8),a);l.position.y=.17;const c=new Pe(new Je(.3,.05,.28),s);c.position.y=.32;const u=new Pe(new Je(.28,.38,.045),s);return u.position.set(0,.52,-.12),u.rotation.x=-.1,r.add(o,l,c,u),r}function OP(n,e,t){const i=new er;i.position.set(n,e,t);const r=new bt({color:"#334155",roughness:.75}),s=new Pe(new wn(.1,.12,.42,10),r);s.position.y=.55;const a=new Pe(new jl(.085,10,8),r);return a.position.y=.85,i.add(s,a),i}function zS({buildingMeta:n,baseline:e,optimised:t,occupancyPct:i,theme:r="dark",compact:s=!1}){var W,L,j;const a=Ee.useRef(null),o=Ee.useRef(null),l=Ee.useRef({solar:null,ahu:null,light:null,plant:null}),c=Ee.useRef({solar:null,ahu:null,light:null,plant:null}),[u,h]=Ee.useState("baseline"),[f,p]=Ee.useState(!0),[x,m]=Ee.useState(null),[_,d]=Ee.useState(!0),[g,S]=Ee.useState("overview"),M=u==="optimised"&&t?t:e,w=Math.max(4,Number((n==null?void 0:n.number_of_floors)||12)),A=Ee.useMemo(()=>{if(!M)return{};const U=Number(M.indoor_temp_c||23.5),B=Math.round(Number(M.co2_ppm||750)),H=Number(M.hvac_load_kw||220),O=Number(M.lighting_load_kw||90),V=Math.round(Number(i||65)),X=u==="optimised"&&!!t;return{level3:{title:`Upper Office Zone (F${Math.max(3,Math.round(w*.75))}–F${w})`,temp:Number((U+(X?.3:1.7)).toFixed(1)),co2:Math.round(B*.96),kw:(H*.34+O*.34).toFixed(1),occ:V},level2:{title:`Mid Workspace & Conference (F${Math.max(2,Math.round(w*.4))}–F${Math.max(3,Math.round(w*.74))})`,temp:Number((U+(X?.1:.8)).toFixed(1)),co2:Math.round(B*1.06),kw:(H*.36+O*.36).toFixed(1),occ:V},level1:{title:`Lower Office & Reception (F1–F${Math.max(2,Math.round(w*.39))})`,temp:Number((U-(X?.2:.9)).toFixed(1)),co2:Math.round(B*.9),kw:(H*.3+O*.3).toFixed(1),occ:V},plant:{title:"Ground HVAC Chiller Plant",temp:Number((U-6.5).toFixed(1)),co2:Math.round(B*.75),kw:H.toFixed(1),occ:10}}},[M,u,t,w,i]);Ee.useEffect(()=>{const U=a.current;if(!U)return;const B=U.clientWidth||720,H=U.clientHeight||(s?420:545),O=new tA,V=new Mi(35,B/H,.1,150);V.position.set(11.6,7.6,13.9);const X=new _P({antialias:!0,alpha:!0});X.setPixelRatio(Math.min(window.devicePixelRatio,2)),X.setSize(B,H),X.outputColorSpace=Tn,X.toneMapping=Om,X.toneMappingExposure=1.18,U.innerHTML="",U.appendChild(X.domElement);const te=new xP(V,X.domElement);te.enableDamping=!0,te.dampingFactor=.06,te.target.set(.3,4,0),te.minDistance=4,te.maxDistance=28,te.maxPolarAngle=Math.PI*.49;const Le=new vA("#f5e5c0","#181a1c",1.8);O.add(Le);const $=new o0("#fff2d6",2);$.position.set(-10,20,16),O.add($);const le=new o0("#f5b942",1);le.position.set(14,12,-10),O.add(le);const ie=new er;O.add(ie);const Re=new bt({map:IP(),roughness:.42,metalness:.18}),ye=new Pe(new Je(15.5,.28,11.5),Re);ye.position.set(.4,-.14,0),ie.add(ye);const Be=new bt({color:"#1e293b",metalness:.6}),Et=new ei({color:"#ffd996"});[[-4.8,3.8],[4.9,3.8],[-4.8,-3.5],[5.4,.2]].forEach(([z,k])=>{const re=new Pe(new wn(.06,.06,.62,10),Be);re.position.set(z,.31,k);const ve=new Pe(new wn(.055,.055,.1,10),Et);ve.position.set(z,.56,k),ie.add(re,ve)});const Ze=new bt({color:"#1e2733",roughness:.38,metalness:.72}),rt=new bt({color:"#2b3646",roughness:.48,metalness:.45}),$e=new t0({color:"#a8d1f0",transparent:!0,opacity:.14,roughness:.08,metalness:.2,depthWrite:!1}),Xe=7.6,Fe=4.9,ht=1.5,Ce=1.98,an=[],St=[],Bt={},zt=[],Ht=new Pe(new Je(Xe+ht+.35,.2,Fe+.35),rt);Ht.position.set(.68,.1,0),ie.add(Ht);const R=new Pe(new Je(4.8,.04,3.6),new bt({color:"#263240",roughness:.75}));R.position.set(-.2,.21,0),ie.add(R);const we=new bt({color:"#1b78bd",roughness:.26,metalness:.58}),ke=new bt({color:"#94a3b8",roughness:.32,metalness:.78}),tt=new bt({color:"#2b95d6",roughness:.3,metalness:.5}),ge=new bt({color:"#c27849",roughness:.35,metalness:.65});[-.95,.95].forEach(z=>{const k=new Pe(new wn(.42,.42,2.3,20),we);k.rotation.z=Math.PI/2,k.position.set(-.35,.78,z),ie.add(k);const re=new Pe(new jl(.42,16,12),we);re.scale.set(.45,1,1),re.position.set(-1.5,.78,z);const ve=new Pe(new wn(.25,.25,.82,16),ke);ve.rotation.z=Math.PI/2,ve.position.set(1.1,.82,z);const oe=new Pe(new wn(.09,.09,.04,12),new ei({color:"#e2e8f0"}));oe.rotation.x=Math.PI/2,oe.position.set(-.4,1.24,z+.15),ie.add(re,ve,oe);const he=new Pe(new Je(.16,.38,.7),Ze);he.position.set(-1.15,.38,z);const Te=he.clone();Te.position.x=.45,ie.add(he,Te)});const Ue=new Pe(new wn(.08,.08,2.8,12),tt);Ue.rotation.x=Math.PI/2,Ue.position.set(.75,1.4,0);const ze=new Pe(new wn(.075,.075,1.6,12),ge);ze.position.set(1.4,1,-.5),ie.add(Ue,ze);const P=new Pe(new Je(.78,1.42,1.15),ke);P.position.set(-2.5,.9,-.45);const T=new Pe(new Je(.03,.18,.45),new ei({color:"#34d399"}));T.position.set(-2.1,1.22,-.45),ie.add(P,T);const Y=new a0("#cde9ff",15,9.5,1.4);Y.position.set(0,1.6,.5),ie.add(Y);const ae=new ei({color:"#38bdf8",transparent:!0,opacity:.16,depthWrite:!1});Bt.plant=ae;const ne=new Pe(new Je(Xe-.1,Ce-.22,Fe-.1),ae);ne.position.set(0,Ce*.5,0),ie.add(ne);const fe=new Pe(new Je(Xe,Ce,Fe),new ei({transparent:!0,opacity:0,depthWrite:!1}));fe.position.set(0,Ce*.5,0),fe.userData={zoneKey:"plant",yCenter:Ce*.5},ie.add(fe),St.push(fe);const _e=UP(),Q=new bt({map:_e,roughness:.68}),J=new bt({color:"#9c7f63",roughness:.55}),pe=new bt({color:"#1e2d3b",roughness:.95}),D=new bt({color:"#332922",roughness:.65}),ee=new t0({color:"#b7d4e8",transparent:!0,opacity:.24,roughness:.1});for(let z=1;z<=3;z++){const k=z*Ce,re=new Pe(new Je(Xe+ht+.35,.22,Fe+.35),rt);re.position.set(.68,k,0);const ve=new Pe(new Je(Xe-.18,.03,Fe-.18),Q);ve.position.set(0,k+.12,0),ie.add(re,ve);const oe=new ei({color:"#f59e0b",transparent:!0,opacity:.18,depthWrite:!1});Bt[`level${z}`]=oe;const he=new Pe(new Je(Xe-.12,Ce-.24,Fe-.12),oe);he.position.set(0,k+Ce*.5,0),ie.add(he);const Te=new ei({color:"#ffe5b8"});[-1.85,.95,2.35].forEach(vt=>{const Ci=new Pe(new Je(.28,.045,2.7),Te);Ci.position.set(vt,k+Ce-.22,0),ie.add(Ci)});const qe=new a0("#ffd296",22,11.5,1.35);qe.position.set(0,k+Ce*.72,.45),ie.add(qe),an.push(qe);const Me=new Pe(new js(Xe-.3,Ce-.28),new bt({color:"#45382b",emissive:"#6e4e2a",emissiveIntensity:.36,roughness:.85}));Me.position.set(0,k+Ce*.5,-Fe/2+.14),ie.add(Me);const Ke=new Pe(new Je(2.6,.72,.45),D);Ke.position.set(-1.6,k+.48,-Fe/2+.42),ie.add(Ke);const wt=new Pe(new Je(.04,Ce-.24,Fe-.35),ee);wt.position.set(-.2,k+Ce*.5,0);const pt=new Pe(new Je(.07,Ce-.24,.07),Ze);pt.position.set(-.2,k+Ce*.5,Fe/2-.2),ie.add(wt,pt);const ft=new Pe(new Je(3,.02,2.2),pe);ft.position.set(-1.95,k+.14,.25);const Qt=new Pe(new Je(2.25,.06,1.15),J);Qt.position.set(-1.95,k+.54,.25);const Ae=new Pe(new Je(1.3,.42,.42),Ze);Ae.position.set(-1.95,k+.33,.25),ie.add(ft,Qt,Ae),[[-2.55,1,0],[-1.95,1,0],[-1.35,1,0],[-2.55,-.5,Math.PI],[-1.95,-.5,Math.PI],[-1.35,-.5,Math.PI]].forEach(([vt,Ci,Zn])=>{ie.add(O0(vt,k+.13,Ci,Zn))}),[.95,2.35].forEach((vt,Ci)=>{const Zn=new Pe(new Je(.95,.055,2.2),J);Zn.position.set(vt,k+.52,-.05);const Pi=new Pe(new Je(.8,.4,.06),Ze);Pi.position.set(vt,k+.32,.95);const it=Pi.clone();it.position.z=-1.05,ie.add(Zn,Pi,it),[-.55,.45].forEach((xn,Tt)=>{const jt=new Pe(new Je(.06,.16,.06),Ze);jt.position.set(vt,k+.62,xn);const _i=new Pe(new Je(.04,.28,.48),new ei({color:"#9cd6ff"}));_i.position.set(vt,k+.78,xn),ie.add(jt,_i),ie.add(O0(vt+.48,k+.13,xn,-Math.PI/2));const sa=OP(vt+.46,k+.13,xn);sa.userData={slotIndex:(z-1)*4+Ci*2+Tt},ie.add(sa),zt.push(sa)})}),ie.add(U0(3.18,k+.13,1.72)),ie.add(U0(-3.25,k+.13,-1.75));const gi=new Pe(new Je(Xe,Ce,Fe),new ei({transparent:!0,opacity:0,depthWrite:!1}));gi.position.set(0,k+Ce*.5,0),gi.userData={zoneKey:`level${z}`,yCenter:k+Ce*.5},ie.add(gi),St.push(gi)}const Z=Xe/2+ht/2+.06,me=new bt({color:"#cbd5e1",roughness:.45}),de=new bt({color:"#94a3b8",metalness:.85,roughness:.2});for(let z=0;z<=3;z++){const k=z*Ce+.16,re=z%2===0?1:-1,ve=8;for(let he=0;he<ve;he++){const Te=he/(ve-1),Oe=new Pe(new Je(.68,.055,.24),me);Oe.position.set(Z,k+Te*(Ce-.2),re*(-.95+Te*1.9)),ie.add(Oe)}const oe=new Pe(new wn(.02,.02,2.55,8),de);oe.position.set(Z-.34,k+Ce*.5+.38,0),oe.rotation.x=re*.72,ie.add(oe)}const se=4*Ce,Ne=new Pe(new Je(Xe+ht+.38,.28,Fe+.38),rt);Ne.position.set(.68,se,0),ie.add(Ne);const Ye=.28,ce=new Pe(new Je(Xe+ht+.38,Ye,.1),rt);ce.position.set(.68,se+Ye/2+.1,Fe/2+.14);const De=ce.clone();De.position.z=-Fe/2-.14,ie.add(ce,De);for(let z=-Xe/2;z<=Xe/2+ht;z+=1.2){const k=new Pe(new Je(.085,se,.085),Ze);k.position.set(z,se/2,Fe/2);const re=k.clone();re.position.z=-Fe/2,ie.add(k,re)}for(let z=-Fe/2;z<=Fe/2;z+=1.2){const k=new Pe(new Je(.085,se,.085),Ze);k.position.set(-Xe/2,se/2,z);const re=k.clone();re.position.x=Xe/2+ht,ie.add(k,re)}const We=new Pe(new js(Xe+ht,se),$e);We.position.set(ht/2,se/2,Fe/2+.02);const xe=We.clone();xe.rotation.y=Math.PI,xe.position.z=-Fe/2-.02;const ot=new Pe(new js(Fe,se),$e);ot.rotation.y=-Math.PI/2,ot.position.set(-Xe/2-.02,se/2,0);const Gt=ot.clone();Gt.rotation.y=Math.PI/2,Gt.position.x=Xe/2+ht+.02,ie.add(We,xe,ot,Gt);const mi=new ei({color:"#34d399"}),_o=new ei({color:"#38bdf8"}),ia=new Pe(new wn(.045,.045,se-.4,8),mi);ia.position.set(Xe/2-.1,se/2,Fe/2+.05);const Yl=new Pe(new Je(Xe*.72,.05,.05),_o);Yl.position.set(.9,3*Ce+.06,Fe/2+.05);const vo=new Pe(new Je(Xe*.72,.05,.05),mi);vo.position.set(.9,2*Ce+.06,Fe/2+.05),ie.add(ia,Yl,vo);const ql=DP(),or=new bt({map:ql,roughness:.2,metalness:.55,emissive:"#174978",emissiveIntensity:.45}),Ir=new er;Ir.position.set(-1.35,se+.75,-.25),Ir.rotation.x=.46;const $l=new Pe(new Je(3.8,.08,2.3),or);Ir.add($l),ie.add(Ir);const Kl=new bt({color:"#475569",roughness:.45,metalness:.55}),Es=new Pe(new Je(2.2,1.15,1.9),Kl);Es.position.set(2.8,se+.72,-.3),ie.add(Es);const ws=new er;ws.position.set(2.8,se+1.33,-.3);const xo=new Pe(new Je(1.15,.04,.14),new ei({color:"#38bdf8"})),Ur=xo.clone();Ur.rotation.y=Math.PI/2,ws.add(xo,Ur),ie.add(ws);const Zl={solar:new q(-1.35,se+.75,-.25),ahu:new q(-2.6,2.65*Ce,Fe/2),light:new q(2.9,1.65*Ce,Fe/2),plant:new q(.1,.85,Fe/2)};o.current={scene:O,camera:V,renderer:X,controls:te,hemiLight:Le,moonKey:$,rim:le,plazaMat:Re,warmPointLights:an,energyGlowMat:mi,ahuGlowMat:_o,thermalZoneMats:Bt,occupantSilhouettes:zt,zoneHitTargets:St,anchors:Zl,roofY:se,levelHeight:Ce};const yo=new MA,ra=new He;let So={x:0,y:0};const Ql=z=>{So={x:z.clientX,y:z.clientY}},Jl=z=>{if(Math.hypot(z.clientX-So.x,z.clientY-So.y)>6)return;const k=X.domElement.getBoundingClientRect();ra.x=(z.clientX-k.left)/k.width*2-1,ra.y=-((z.clientY-k.top)/k.height)*2+1,yo.setFromCamera(ra,V);const re=yo.intersectObjects(St,!1);if(re.length>0){const{zoneKey:ve,yCenter:oe}=re[0].object.userData;v(ve,oe)}};X.domElement.addEventListener("pointerdown",Ql),X.domElement.addEventListener("pointerup",Jl);const Mo=()=>{if(!U)return;const z=U.clientWidth||720,k=U.clientHeight||(s?420:545);V.aspect=z/k,V.updateProjectionMatrix(),X.setSize(z,k)};window.addEventListener("resize",Mo);let b=0;const F=new q,K=()=>{if(b=requestAnimationFrame(K),ws.rotation.y+=.075,te.update(),X.render(O,V),!s){const z=U.getBoundingClientRect(),k=z.width||720,re=z.height||545;Object.entries(Zl).forEach(([ve,oe])=>{F.copy(oe).project(V);const he=(F.x*.5+.5)*k,Te=(-F.y*.5+.5)*re,Oe=l.current[ve],qe=c.current[ve];if(Oe&&qe){const Me=qe.getBoundingClientRect(),Ke=Me.left-z.left+Me.width/2,wt=Me.top-z.top+Me.height/2;Oe.setAttribute("x1",Ke.toFixed(1)),Oe.setAttribute("y1",wt.toFixed(1)),Oe.setAttribute("x2",he.toFixed(1)),Oe.setAttribute("y2",Te.toFixed(1))}})}};return K(),()=>{cancelAnimationFrame(b),window.removeEventListener("resize",Mo),X.domElement.removeEventListener("pointerdown",Ql),X.domElement.removeEventListener("pointerup",Jl),te.dispose(),X.dispose()}},[s]),Ee.useEffect(()=>{const U=o.current;U&&(U.controls.autoRotate=_,U.controls.autoRotateSpeed=s?.85:.4)},[_,s]),Ee.useEffect(()=>{const U=o.current;if(!U)return;const B=r==="light",H=new Ge(B?"#fff6e3":"#f5e5c0"),O=new Ge(B?"#b8afa2":"#181a1c"),V=new Ge(B?"#fffaf0":"#fff0cf"),X=new Ge(B?"#e9d4ae":"#f5b942"),te=new Ge(B?"#bfb4a6":"#ffffff");yt.to(U.hemiLight.color,{r:H.r,g:H.g,b:H.b,duration:.45}),yt.to(U.hemiLight.groundColor,{r:O.r,g:O.g,b:O.b,duration:.45}),yt.to(U.hemiLight,{intensity:B?2.15:1.8,duration:.45}),yt.to(U.moonKey.color,{r:V.r,g:V.g,b:V.b,duration:.45}),yt.to(U.rim.color,{r:X.r,g:X.g,b:X.b,duration:.45}),yt.to(U.plazaMat.color,{r:te.r,g:te.g,b:te.b,duration:.45})},[r]),Ee.useEffect(()=>{const U=o.current;if(!U||!M)return;const B=u==="optimised"&&!!t,H=Math.max(10,Math.min(30,M.lighting_load_kw/130*22));U.warmPointLights.forEach(X=>{X.intensity=H}),U.energyGlowMat.color.set(B?"#34d399":"#f59e0b"),U.ahuGlowMat.color.set(M.co2_ppm>1e3?"#f43f5e":"#38bdf8"),Object.entries(U.thermalZoneMats).forEach(([X,te])=>{var le;const Le=(le=A[X])!=null&&le.temp?Number(A[X].temp):Number(M.indoor_temp_c),$=LP(Le);yt.to(te.color,{r:$.r,g:$.g,b:$.b,duration:.55}),yt.to(te,{opacity:f?.22:0,duration:.4})});const O=U.occupantSilhouettes.length,V=Math.max(1,Math.round(Number(i||65)/100*O));U.occupantSilhouettes.forEach(X=>{X.visible=X.userData.slotIndex<V})},[M,u,t,f,A,i]);const v=(U,B)=>{const H=o.current;if(!H)return;m(U),d(!1),S(U);const O=B??(U==="plant"?1:4.2);yt.to(H.controls.target,{x:.2,y:O,z:0,duration:.85,ease:"power3.out"}),yt.to(H.camera.position,{x:4.6,y:O+1,z:6.2,duration:.95,ease:"power3.out"})},E=U=>{const B=o.current;if(!B)return;S(U);const{camera:H,controls:O,roofY:V,levelHeight:X}=B;U==="overview"?(m(null),yt.to(O.target,{x:.3,y:4,z:0,duration:.9,ease:"power3.inOut"}),yt.to(H.position,{x:11.6,y:7.6,z:13.9,duration:.95,ease:"power3.inOut"})):U==="solar"?(m(null),d(!1),yt.to(O.target,{x:.2,y:V+.4,z:-.2,duration:.85,ease:"power3.inOut"}),yt.to(H.position,{x:4.2,y:V+3.4,z:6.8,duration:.95,ease:"power3.inOut"})):U==="plant"?v("plant",X*.5):U==="inside"?v("level2",2*X+X*.5):U==="hottest"&&v("level3",3*X+X*.5)},N=U=>{const B=o.current;if(!B)return;const{camera:H,controls:O}=B,V=new q().subVectors(H.position,O.target);V.setLength(Math.max(4,Math.min(26,V.length()*U))).add(O.target),yt.to(H.position,{x:V.x,y:V.y,z:V.z,duration:.4,ease:"power2.out"})},C=M?Math.min(100,Math.round(M.lighting_load_kw/250*100)):60,I=M?Math.max(1,Math.min(4,Math.round(M.hvac_load_kw/550*4))):2,G=x?A[x]:null;return y.jsxs("div",{className:"center-stage",style:{minHeight:s?425:595},children:[!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"12px 16px 0",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{children:[y.jsxs("div",{style:{fontSize:14.5,fontWeight:700},className:"font-display",children:["3D Architectural Cutaway — ",n==null?void 0:n.building_id]}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[n==null?void 0:n.building_type," · ",w," Floors (",Math.round((n==null?void 0:n.floor_area_m2)||15e3).toLocaleString()," m²) · Click any glass room or thermal zone"]})]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:f?"active":"",onClick:()=>p(!0),children:"Thermal Heat"}),y.jsx("button",{type:"button",className:f?"":"active",onClick:()=>p(!1),children:"Clear Glass"})]}),t&&y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:u==="baseline"?"active":"",onClick:()=>h("baseline"),children:"Before Fix"}),y.jsx("button",{type:"button",className:u==="optimised"?"active":"",onClick:()=>h("optimised"),children:"After EcoPulse Fix"})]})]})]}),y.jsxs("div",{style:{position:"relative",flex:1,display:"flex"},children:[y.jsx("div",{ref:a,style:{flex:1,width:"100%",minHeight:s?405:500,cursor:"grab"}}),!s&&f&&y.jsxs("div",{style:{position:"absolute",left:14,bottom:14,zIndex:12,display:"flex",alignItems:"center",gap:9,background:"var(--surface-elev)",backdropFilter:"blur(8px)",padding:"8px 10px",borderRadius:10,border:"1px solid var(--border-strong)"},children:[y.jsx("div",{style:{width:9,height:76,borderRadius:4,background:"linear-gradient(180deg, #ef4444 0%, #f97316 28%, #eab308 52%, #38bdf8 78%, #2563eb 100%)"}}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",height:76,fontSize:10},className:"font-mono",children:[y.jsxs("button",{type:"button",onClick:()=>v("level3",3*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#b91c1c":"#fda4af",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Hot: ",(W=A.level3)==null?void 0:W.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>v("level2",2*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#8c5a00":"#fde047",padding:0,cursor:"pointer",textAlign:"left",fontWeight:600},children:["Mid: ",(L=A.level2)==null?void 0:L.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>v("level1",1*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#0369a1":"#7dd3fc",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Cool: ",(j=A.level1)==null?void 0:j.temp,"°C"]})]})]}),!s&&M&&y.jsxs(y.Fragment,{children:[y.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:8},children:[y.jsx("line",{ref:U=>l.current.solar=U,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:U=>l.current.ahu=U,stroke:r==="light"?"#0369a1":"#38bdf8",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:U=>l.current.light=U,stroke:r==="light"?"#8c5a00":"#F5B942",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:U=>l.current.plant=U,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"})]}),y.jsxs("button",{type:"button",ref:U=>c.current.solar=U,className:"callout-badge",style:{left:"3%",top:"6%"},onClick:()=>E("solar"),children:[y.jsx(Gu,{size:16,color:r==="light"?"#3d5e0a":"#B9E769"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Solar Output"}),y.jsxs("div",{className:"callout-val font-mono",children:[M.renewable_kw.toFixed(1)," kW"]})]})]}),y.jsxs("button",{type:"button",ref:U=>c.current.ahu=U,className:"callout-badge",style:{left:"2%",top:"37%"},onClick:()=>E("inside"),children:[y.jsx($w,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"AHU"}),y.jsxs("div",{className:"callout-val font-mono",children:[I," / 4 Running"]})]})]}),y.jsxs("button",{type:"button",ref:U=>c.current.light=U,className:"callout-badge",style:{right:"3%",top:"44%"},onClick:()=>v("level1",2.9),children:[y.jsx(Vw,{size:16,color:r==="light"?"#8c5a00":"#F5B942"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Lighting"}),y.jsxs("div",{className:"callout-val font-mono",children:[C,"% Load"]})]})]}),y.jsxs("button",{type:"button",ref:U=>c.current.plant=U,className:"callout-badge",style:{left:"42%",bottom:"5%"},onClick:()=>E("plant"),children:[y.jsx(qw,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"HVAC Plant"}),y.jsxs("div",{className:"callout-val font-mono",children:[M.hvac_load_kw.toFixed(1)," kW"]})]})]})]}),!s&&G&&y.jsxs("div",{style:{position:"absolute",right:14,top:10,zIndex:14,width:245,background:"var(--surface-elev)",backdropFilter:"blur(12px)",border:"1px solid var(--border-strong)",borderRadius:12,padding:12,color:"var(--text-main)",boxShadow:"var(--shadow-card)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[y.jsx("strong",{className:"font-display",style:{fontSize:13},children:G.title}),y.jsx("button",{type:"button",className:"btn",style:{padding:"2px 8px",fontSize:10.5},onClick:()=>E("overview"),children:"Reset"})]}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginBottom:8},children:"Estimated zone view (building-level CSV telemetry)"}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:11.5},className:"font-mono",children:[y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Temp"}),y.jsx("br",{}),y.jsxs("strong",{children:[G.temp,"°C"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Air CO2"}),y.jsx("br",{}),y.jsxs("strong",{children:[G.co2," ppm"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Zone Power"}),y.jsx("br",{}),y.jsxs("strong",{children:[G.kw," kW"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Occupancy"}),y.jsx("br",{}),y.jsxs("strong",{children:[G.occ,"%"]})]})]})]})]}),!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"8px 14px 11px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap",borderTop:"1px solid var(--border)",background:"var(--surface-elev)"},children:[y.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["overview","Full Building",Ww],["hottest","Zoom: Hottest Floor",Gw],["inside","Zoom: Office Interior",P_],["plant","Zoom: HVAC Chillers",P_],["solar","Zoom: Rooftop Solar",Gu]].map(([U,B,H])=>y.jsxs("button",{type:"button",className:`btn ${g===U?"btn-primary":""}`,style:{padding:"5px 10px",fontSize:11.5},onClick:()=>E(U),children:[y.jsx(H,{size:12})," ",B]},U))}),y.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>N(.76),title:"Zoom In",children:y.jsx(Kw,{size:13})}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>N(1.26),title:"Zoom Out",children:y.jsx(Zw,{size:13})}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"5px 9px",fontSize:11.5},onClick:()=>d(U=>!U),children:[y.jsx(Xw,{size:12})," ",_?"Orbit: On":"Orbit: Off"]})]})]})]})}function FP({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M4 21h16"}),y.jsx("path",{d:"M6 21V7l6-3 6 3v14"}),y.jsx("path",{d:"M9 10h2M13 10h2M9 14h2M13 14h2M10 21v-3h4v3"})]})}function Mp({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("rect",{x:"3",y:"4",width:"18",height:"13",rx:"3"}),y.jsx("path",{d:"M8 21l3-4h2l3 4"}),y.jsx("path",{d:"M7 10.5h3l1.5-2.5 2 5 1.5-2.5H17"})]})}function HS({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 3l9 16H3L12 3z"}),y.jsx("path",{d:"M12 9v4"}),y.jsx("circle",{cx:"12",cy:"16",r:"0.8",fill:e})]})}function GS({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M3 3v18h18"}),y.jsx("path",{d:"M6 15c2.5-4 4.5-6 7-3s4.5 1 6-5"}),y.jsx("circle",{cx:"13",cy:"12",r:"1.5",fill:e})]})}function kP({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"}),y.jsx("path",{d:"M9 12.5c2.5 0 4.5-2 5-4.5 1.5 2.5 1.5 5.5-.5 7.5-1.5 1.5-3.5 1.5-4.5 0"})]})}function BP({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M4 7h16M4 12h16M4 17h16"}),y.jsx("circle",{cx:"9",cy:"7",r:"2.2",fill:"var(--surface-solid, #1c1e20)"}),y.jsx("circle",{cx:"15",cy:"12",r:"2.2",fill:"var(--surface-solid, #1c1e20)"}),y.jsx("circle",{cx:"11",cy:"17",r:"2.2",fill:"var(--surface-solid, #1c1e20)"})]})}const F0=["without sacrificing comfort.","with human-approved control.","from your existing building data."];function zP({simParams:n,simResult:e,onEnter:t,theme:i="dark",onToggleTheme:r}){const s=Ee.useRef(null),[a,o]=Ee.useState(""),[l,c]=Ee.useState(0),[u,h]=Ee.useState(!1);Ee.useEffect(()=>{const p=yt.context(()=>{yt.fromTo(".reveal-word",{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.72,ease:"power3.out"}),yt.fromTo(".hero-fade",{y:18,opacity:0},{y:0,opacity:1,duration:.65,stagger:.08,delay:.25,ease:"power2.out"}),yt.fromTo(".hero-model-card",{scale:.96,opacity:0},{scale:1,opacity:1,duration:.8,delay:.2,ease:"power3.out"}),yt.to(".type-cursor",{opacity:0,duration:.48,repeat:-1,yoyo:!0,ease:"steps(1)"})},s);return()=>p.revert()},[]),Ee.useEffect(()=>{const p=F0[l],m=setTimeout(()=>{u?a.length>0?o(p.slice(0,a.length-1)):(h(!1),c(_=>(_+1)%F0.length)):a.length<p.length?o(p.slice(0,a.length+1)):setTimeout(()=>h(!0),1700)},u?28:48);return()=>clearTimeout(m)},[a,u,l]);const f=(p="simulator")=>{yt.to(s.current,{opacity:0,y:-14,duration:.32,ease:"power2.in",onComplete:()=>t(p)})};return y.jsxs("div",{ref:s,style:{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 24px 36px",maxWidth:1460,margin:"0 auto"},children:[r&&y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24},children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[y.jsx("div",{className:"brand-emblem",children:"EP"}),y.jsx("span",{className:"brand-name",style:{fontSize:16},children:"EcoPulse Agent"})]}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:r,"aria-label":`Switch to ${i==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:i==="dark"?y.jsx(Gu,{size:15}):y.jsx($y,{size:15})}),y.jsx("span",{children:i==="dark"?"Warm Light":"Graphite Dark"})]})]}),y.jsxs("div",{className:"grid-2",style:{alignItems:"center",gap:36},children:[y.jsxs("div",{children:[y.jsxs("h1",{className:"font-display",style:{fontSize:"clamp(38px, 4.8vw, 60px)",lineHeight:1.06,margin:"0 0 18px",fontWeight:800,color:"var(--text-main)"},children:[y.jsx("span",{className:"line-mask",children:y.jsx("span",{className:"reveal-word",style:{display:"inline-block"},children:"Cut building energy waste,"})}),y.jsxs("span",{style:{display:"block",minHeight:"2.16em",color:"var(--accent-text)"},children:[a,y.jsx("span",{className:"type-cursor",style:{display:"inline-block",width:3,height:"0.86em",marginLeft:5,verticalAlign:"-0.06em",background:"var(--secondary-text)"}})]})]}),y.jsx("p",{className:"hero-fade",style:{fontSize:16,lineHeight:1.65,color:"var(--text-muted)",maxWidth:540,margin:"0 0 28px"},children:"Explore an interactive 3D cutaway of your building’s HVAC chillers, office rooms, thermal heat zones, lighting, and rooftop solar — paired with safe optimisation awaiting your approval."}),y.jsxs("div",{className:"hero-fade",style:{display:"flex",gap:11,flexWrap:"wrap"},children:[y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"13px 24px",fontSize:14.5},onClick:()=>f("simulator"),children:["Launch 3D Building Twin ",y.jsx(kw,{size:16})]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>f("agent"),children:[y.jsx(Mp,{size:15})," Facility Advisor"]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>f("predictive"),children:[y.jsx(GS,{size:15})," Forecast Models"]})]})]}),y.jsx("div",{className:"hero-model-card",children:y.jsxs("div",{className:"bms-card",style:{padding:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:11.5,color:"var(--accent-text)",fontWeight:600},children:["3D ARCHITECTURAL TWIN // ",n.building_id]}),y.jsx("span",{className:"badge badge-sage",children:"Orbit · Zoom Inside Floors"})]}),y.jsx(zS,{buildingMeta:n,baseline:e.baseline,optimised:e.optimised,occupancyPct:n.occupancy_rate_pct,theme:i,compact:!0})]})})]})]})}function HP({options:n,selectedId:e,onSelect:t}){const[i,r]=Ee.useState(!1),[s,a]=Ee.useState(""),o=Ee.useRef(null);Ee.useEffect(()=>{const u=h=>{o.current&&!o.current.contains(h.target)&&r(!1)};return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const l=n.find(u=>u.building_id===e),c=n.filter(u=>{const h=s.trim().toLowerCase();return h?u.building_id.toLowerCase().includes(h)||u.building_type.toLowerCase().includes(h)||(u.primary_issue||"").toLowerCase().includes(h):!0});return y.jsxs("div",{ref:o,style:{position:"relative",minWidth:205},children:[y.jsxs("button",{type:"button",className:"custom-select-trigger",onClick:()=>r(u=>!u),children:[y.jsxs("div",{style:{textAlign:"left"},children:[y.jsx("div",{style:{fontSize:12.5,fontWeight:700,color:"var(--text-main)"},className:"font-mono",children:e||"Select Building"}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:l?`${l.building_type} · Risk ${l.risk_score}`:"Custom Selection"})]}),y.jsx(qy,{size:15,style:{color:"var(--sky)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsxs("div",{className:"custom-select-menu",children:[y.jsxs("div",{className:"custom-select-search",children:[y.jsx(Yw,{size:13,color:"var(--text-muted)"}),y.jsx("input",{value:s,onChange:u=>a(u.target.value),placeholder:"Search ID, type, or issue...",autoFocus:!0})]}),y.jsxs("div",{style:{maxHeight:270,overflowY:"auto"},children:[c.map(u=>{const h=u.building_id===e;return y.jsxs("button",{type:"button",className:`custom-select-option ${h?"active":""}`,onClick:()=>{t(u.building_id),r(!1),a("")},children:[y.jsxs("div",{children:[y.jsx("div",{className:"font-mono",style:{fontWeight:700,fontSize:12},children:u.building_id}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[u.building_type," · ",u.primary_issue]})]}),y.jsx("span",{className:"badge badge-coral font-mono",children:u.risk_score})]},u.building_id)}),c.length===0&&y.jsx("div",{style:{padding:12,fontSize:12,color:"var(--text-muted)",textAlign:"center"},children:"No matching buildings in quick list — use EDA & Faults tab to search all 9,400."})]})]})]})}function hr({label:n,value:e,min:t,max:i,step:r,unit:s,statusHint:a,onChange:o}){const l=Math.max(0,Math.min(100,(Number(e)-t)/(i-t||1)*100));return y.jsxs("div",{className:"tactile-slider",children:[y.jsxs("div",{className:"tactile-slider-head",children:[y.jsxs("div",{children:[y.jsx("span",{style:{fontSize:12.5,fontWeight:600,color:"var(--text-main)"},children:n}),a&&y.jsxs("span",{style:{fontSize:10.5,color:"var(--text-muted)",marginLeft:6},children:["· ",a]})]}),y.jsxs("span",{className:"tactile-val font-mono",children:[e,s]})]}),y.jsxs("div",{className:"tactile-track-wrap",children:[y.jsx("div",{className:"tactile-track-bg"}),y.jsx("div",{className:"tactile-track-fill",style:{width:`${l}%`}}),y.jsx("input",{type:"range",min:t,max:i,step:r,value:e,onChange:c=>o(c.target.value)})]})]})}function k0({options:n,value:e,onChange:t}){const[i,r]=Ee.useState(!1),s=Ee.useRef(null);Ee.useEffect(()=>{const c=u=>{s.current&&!s.current.contains(u.target)&&r(!1)};return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[]);const a=c=>typeof c=="string"?{value:c,label:c.replace("_"," ")}:c,o=n.map(a),l=o.find(c=>c.value===e)||o[0];return y.jsxs("div",{ref:s,className:"filter-select-wrap",children:[y.jsxs("button",{type:"button",className:"filter-select-trigger",onClick:()=>r(c=>!c),"aria-haspopup":"listbox","aria-expanded":i,children:[y.jsx("span",{children:l==null?void 0:l.label}),y.jsx(qy,{size:14,style:{color:"var(--accent-text)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsx("div",{className:"filter-select-menu",role:"listbox",children:o.map(c=>{const u=c.value===e;return y.jsxs("button",{type:"button",role:"option","aria-selected":u,className:`filter-select-option ${u?"active":""}`,onClick:()=>{t(c.value),r(!1)},children:[y.jsx("span",{children:c.label}),u&&y.jsx(Bw,{size:13})]},c.value)})})]})}function bf({items:n,labelKey:e,valueKey:t,maxVal:i,color:r="var(--accent-text)",suffix:s=""}){if(!n||!n.length)return null;const a=i||Math.max(...n.map(o=>Number(o[t])||0),1);return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:n.map((o,l)=>{const c=Number(o[t])||0,u=Math.max(2,Math.min(100,c/a*100));return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:4},children:[y.jsx("span",{style:{color:"var(--text-main)",fontWeight:500},children:o[e]}),y.jsxs("strong",{className:"font-mono",style:{color:"var(--accent-text)"},children:[c.toFixed?c.toFixed(c>=10?1:3):c,s]})]}),y.jsx("div",{style:{height:8,background:"var(--surface-inset)",borderRadius:99,overflow:"hidden",border:"1px solid var(--border)"},children:y.jsx("div",{style:{width:`${u}%`,height:"100%",background:r,borderRadius:99,transition:"background-color 0.35s ease"}})})]},l)})})}function GP({data:n,actualKey:e,predKey:t,title:i,unit:r="kW"}){if(!n||n.length<2)return null;const s=620,a=210,o={top:20,right:18,bottom:32,left:48},l=s-o.left-o.right,c=a-o.top-o.bottom,u=n.flatMap(d=>[Number(d[e]),Number(d[t])]),h=Math.min(...u)*.92,f=Math.max(...u)*1.05||1,p=d=>o.left+d/Math.max(1,n.length-1)*l,x=d=>o.top+c-(d-h)/(f-h)*c,m=n.map((d,g)=>`${p(g).toFixed(1)},${x(Number(d[e])).toFixed(1)}`).join(" "),_=n.map((d,g)=>`${p(g).toFixed(1)},${x(Number(d[t])).toFixed(1)}`).join(" ");return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--text-main)"},children:i}),y.jsxs("div",{style:{display:"flex",gap:14,fontSize:11.5},children:[y.jsxs("span",{style:{color:"var(--accent-text)",fontWeight:600},children:["● Actual (",r,")"]}),y.jsxs("span",{style:{color:"var(--secondary-text)",fontWeight:600},children:["● Forecast (",r,")"]})]})]}),y.jsxs("svg",{viewBox:`0 0 ${s} ${a}`,style:{width:"100%",height:"auto",background:"var(--surface-inset)",borderRadius:10,border:"1px solid var(--border)",transition:"background-color 0.38s ease, border-color 0.32s ease"},children:[[0,.25,.5,.75,1].map((d,g)=>{const S=o.top+c*(1-d),M=Math.round(h+(f-h)*d);return y.jsxs("g",{children:[y.jsx("line",{x1:o.left,y1:S,x2:s-o.right,y2:S,stroke:"var(--border)",strokeDasharray:"3 3"}),y.jsx("text",{x:o.left-8,y:S+4,textAnchor:"end",fill:"var(--text-muted)",fontSize:"10",className:"font-mono",children:M})]},g)}),y.jsx("polyline",{fill:"none",stroke:"var(--accent-text)",strokeWidth:"2.4",points:m}),y.jsx("polyline",{fill:"none",stroke:"var(--secondary-text)",strokeWidth:"2.4",strokeDasharray:"5 3",points:_}),n.map((d,g)=>y.jsxs("g",{children:[y.jsx("circle",{cx:p(g),cy:x(Number(d[e])),r:"3.2",fill:"var(--accent-text)"}),y.jsx("circle",{cx:p(g),cy:x(Number(d[t])),r:"3.2",fill:"var(--secondary-text)"}),g%2===0&&y.jsx("text",{x:p(g),y:a-10,textAnchor:"middle",fill:"var(--text-muted)",fontSize:"9.5",className:"font-mono",children:String(d.Timestamp).slice(11,16)})]},g))]})]})}const VP=[{id:"simulator",label:"3D Twin & Optimiser",icon:FP},{id:"eda",label:"EDA & Faults",icon:HS},{id:"models",label:"ML Models",icon:GS}];function WP(n,e){const t=e.baseline,i=e.optimised,r=e.impact,s=t.indoor_temp_c>25.2?`warm (${t.indoor_temp_c}°C)`:t.indoor_temp_c<21.5?`over-cooled (${t.indoor_temp_c}°C)`:`${t.indoor_temp_c}°C`,a=t.co2_ppm>1e3?`, stuffy (${Math.round(t.co2_ppm)} ppm)`:"",o=r.net_grid_saved_kw>=0?`cut grid load by ${r.net_grid_saved_kw.toFixed(1)} kW (${r.net_grid_reduction_pct}%)`:`add fresh air (${Math.abs(r.net_grid_saved_kw).toFixed(1)} kW)`;return`${n.building_id} (${n.building_type}) is ${Math.round(n.occupancy_rate_pct)}% occupied, ${s}${a} — EcoPulse can ${o} while keeping Comfort at ${i.comfort_score}/100.`}function ya(n){return String(n||"").replace(/<br\s*\/?>/gi," · ").split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((i,r)=>i.startsWith("**")&&i.endsWith("**")&&i.length>4?y.jsx("strong",{style:{color:"var(--text-main)",fontWeight:700},children:i.slice(2,-2)},r):i.startsWith("`")&&i.endsWith("`")&&i.length>2?y.jsx("code",{style:{fontFamily:"var(--font-mono, monospace)",fontSize:"0.9em",padding:"1px 5px",borderRadius:4,background:"var(--accent-soft)",color:"var(--accent-text)"},children:i.slice(1,-1)},r):y.jsx($0.Fragment,{children:i},r))}function jP({text:n}){const e=String(n||"").split(/\r?\n/),t=[];let i=0;for(;i<e.length;){const r=e[i].trim();if(!r){i+=1;continue}if(r.startsWith("|")&&i+1<e.length&&/^\|?[\s:-]+\|/.test(e[i+1].trim())){const a=c=>c.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(u=>u.trim()),o=a(r);i+=2;const l=[];for(;i<e.length&&e[i].trim().startsWith("|");)l.push(a(e[i])),i+=1;t.push({type:"table",headers:o,rows:l});continue}const s=r.match(/^(#{1,4})\s+(.*)$/);if(s){t.push({type:"heading",level:s[1].length,text:s[2]}),i+=1;continue}if(/^[-*•]\s+/.test(r)){const a=[];for(;i<e.length&&/^[-*•]\s+/.test(e[i].trim());)a.push(e[i].trim().replace(/^[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:a});continue}if(/^\d+\.\s+/.test(r)){const a=[];for(;i<e.length&&/^\d+\.\s+/.test(e[i].trim());)a.push(e[i].trim().replace(/^\d+\.\s+/,"")),i+=1;t.push({type:"ol",items:a});continue}t.push({type:"p",text:r}),i+=1}return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,fontSize:15,lineHeight:1.62,color:"var(--text-main)"},children:t.map((r,s)=>r.type==="heading"?y.jsx("div",{style:{fontSize:r.level<=2?17:15.5,fontWeight:700,color:"var(--accent-text)",marginTop:s===0?0:6,letterSpacing:"0.01em"},children:ya(r.text)},s):r.type==="table"?y.jsx("div",{style:{overflowX:"auto",borderRadius:10,border:"1px solid var(--border)"},children:y.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:14},children:[y.jsx("thead",{children:y.jsx("tr",{style:{background:"var(--accent-soft)"},children:r.headers.map((a,o)=>y.jsx("th",{style:{textAlign:"left",padding:"9px 12px",fontSize:12.5,color:"var(--accent-text)",fontWeight:700,borderBottom:"1px solid var(--border-strong)",whiteSpace:"normal"},children:ya(a)},o))})}),y.jsx("tbody",{children:r.rows.map((a,o)=>y.jsx("tr",{style:{background:o%2===0?"var(--surface-solid)":"var(--surface-inset)"},children:a.map((l,c)=>y.jsx("td",{style:{padding:"9px 12px",borderBottom:o===r.rows.length-1?"none":"1px solid var(--border)",verticalAlign:"top",lineHeight:1.5},children:ya(l)},c))},o))})]})},s):r.type==="ul"?y.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:4},children:r.items.map((a,o)=>y.jsx("li",{children:ya(a)},o))},s):r.type==="ol"?y.jsx("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:4},children:r.items.map((a,o)=>y.jsx("li",{children:ya(a)},o))},s):y.jsx("div",{children:ya(r.text)},s))})}function XP(){const[n,e]=Ee.useState(()=>{try{return localStorage.getItem("ecopulse-theme")==="light"?"light":"dark"}catch{return"dark"}});Ee.useEffect(()=>{document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("ecopulse-theme",n)}catch{}},[n]);const t=()=>e(R=>R==="dark"?"light":"dark"),[i,r]=Ee.useState("boot"),[s,a]=Ee.useState("simulator"),[o,l]=Ee.useState(null),[c,u]=Ee.useState([]),[h,f]=Ee.useState(null),[p,x]=Ee.useState(""),[m,_]=Ee.useState(null),[d,g]=Ee.useState(null),[S,M]=Ee.useState(null),[w,A]=Ee.useState("All"),[v,E]=Ee.useState(!0),[N,C]=Ee.useState(""),[I,G]=Ee.useState("building_id"),[W,L]=Ee.useState(1),[j,U]=Ee.useState(0),[B,H]=Ee.useState(!1),O=10,[V,X]=Ee.useState("Inspect this building and recommend safe heating, cooling, and lighting adjustments."),[te,Le]=Ee.useState(null),[$,le]=Ee.useState(null),[ie,Re]=Ee.useState(!1);async function ye(){if(m){Re(!0);try{const R=await fetch("/api/agent/brief",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:m.building_id,overrides:{occupancy_rate_pct:m.occupancy_rate_pct,indoor_temp_c:m.indoor_temp_c,indoor_humidity_pct:m.indoor_humidity_pct,co2_ppm:m.co2_ppm,hvac_load_kw:m.hvac_load_kw,lighting_load_kw:m.lighting_load_kw,daylight_pct:m.daylight_pct,renewable_kw:m.renewable_kw,battery_pct:m.battery_pct,hvac_operating_pct:m.hvac_operating_pct,lighting_intensity_pct:m.lighting_intensity_pct}})});if(!R.ok)throw new Error(`HTTP ${R.status}`);const we=await R.json();le(we)}catch{le({building_id:m.building_id,source:"Offline Fallback",brief:"Unable to fetch AI executive brief right now. Use Facility Advisor to inspect live tool outputs."})}finally{Re(!1)}}}const[Be,Et]=Ee.useState(!1),[Ie,Ze]=Ee.useState(null),[rt,$e]=Ee.useState(!1),[Xe,Fe]=Ee.useState(!1),ht=Ee.useRef(null);Ee.useEffect(()=>{Promise.all([fetch("/api/overview").then(R=>R.json()),fetch("/api/predictive").then(R=>R.json())]).then(([R,we])=>{var tt,ge;l(R),f(we);const ke=((ge=(tt=R==null?void 0:R.top_anomalous_buildings)==null?void 0:tt[0])==null?void 0:ge.building_id)||"GB_100000";x(ke)})},[]),Ee.useEffect(()=>{const R=new AbortController;H(!0);const we=new URLSearchParams({building_type:w,anomalous_only:String(v),search:N,sort_by:I,limit:String(O),offset:String((W-1)*O)});return fetch(`/api/buildings?${we.toString()}`,{signal:R.signal}).then(ke=>ke.json()).then(ke=>{u(ke.buildings||[]),U(ke.total_matching??(ke.buildings||[]).length)}).catch(ke=>{ke.name!=="AbortError"&&u([])}).finally(()=>{R.signal.aborted||H(!1)}),()=>R.abort()},[w,v,N,I,W]),Ee.useEffect(()=>{p&&fetch(`/api/building/${p}`).then(R=>R.json()).then(R=>{const we=R.building,ke={building_id:we.building_id,building_type:we.building_type,floor_area_m2:we.floor_area_m2,number_of_floors:we.number_of_floors,occupancy_rate_pct:we.occupancy_rate_pct,indoor_temp_c:we.indoor_temp_c,indoor_humidity_pct:we.indoor_humidity_pct,co2_ppm:we.co2_ppm,pm25_level:we.pm25_level,hvac_load_kw:we.hvac_load_kw,lighting_load_kw:we.lighting_load_kw,daylight_pct:we.daylight_pct,renewable_kw:we.renewable_kw,battery_pct:we.battery_pct,sensor_health:we.sensor_health,equipment_failure_risk:we.equipment_failure_risk,hvac_operating_pct:100,lighting_intensity_pct:100};_(ke),g(ke),M(R.optimisation)})},[p]),Ee.useEffect(()=>{if(!m)return;const R=setTimeout(()=>{fetch("/api/simulate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)}).then(we=>we.json()).then(we=>M(we))},85);return()=>clearTimeout(R)},[m]),Ee.useEffect(()=>{if(i!=="workspace"||!ht.current)return;const R=yt.context(()=>{yt.fromTo(".gsap-card",{y:12,opacity:0},{y:0,opacity:1,duration:.38,stagger:.04,ease:"power2.out",clearProps:"transform"})},ht);return()=>R.revert()},[s,i]);const Ce=(R,we)=>{_(ke=>({...ke,[R]:Number(we)}))},an=async R=>{const we=R||V;X(we),Et(!0);try{const ke=await fetch("/api/agent/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:we,building_id:p,overrides:m?{occupancy_rate_pct:m.occupancy_rate_pct,indoor_temp_c:m.indoor_temp_c,indoor_humidity_pct:m.indoor_humidity_pct,co2_ppm:m.co2_ppm,daylight_pct:m.daylight_pct,renewable_kw:m.renewable_kw,battery_pct:m.battery_pct,hvac_operating_pct:m.hvac_operating_pct,lighting_intensity_pct:m.lighting_intensity_pct}:null})}).then(tt=>tt.json());Le(ke),Ze(null)}finally{Et(!1)}},St=async R=>{if(!(te!=null&&te.optimisation_plan))return;const we=te.optimisation_plan,ke=await fetch("/api/agent/approve",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:te.building_id,decision:R,operator_note:R==="approved"?"Human operator approved simulated setpoint execution":"Human operator rejected recommendations",net_grid_saved_kw:we.impact.net_grid_saved_kw,recommendations_count:we.recommendations.length})}).then(tt=>tt.json());Ze(ke.entry||{building_id:te.building_id,decision:R})};if(i==="boot")return y.jsx(Jw,{onComplete:()=>r("landing")});if(!o||!m||!S)return y.jsx("div",{className:"app-shell",style:{display:"grid",placeItems:"center",minHeight:"100vh"},children:y.jsxs("div",{className:"bms-card",style:{maxWidth:420,textAlign:"center"},children:[y.jsx("h2",{className:"font-display",style:{margin:"0 0 8px"},children:"Mounting EcoPulse Twin..."}),y.jsx("p",{style:{color:"var(--text-muted)",fontSize:13,margin:0},children:"Loading 9,400 building records and comfort safety checks."})]})});if(i==="landing")return y.jsx(zP,{simParams:m,simResult:S,theme:n,onToggleTheme:t,onEnter:R=>{R==="agent"?(a("simulator"),Fe(!0)):a(R==="predictive"?"models":R),r("workspace")}});const Bt=o.portfolio_summary,zt=o.eda_summary,Ht=h==null?void 0:h.unsupervised_ml;return y.jsxs("div",{className:"app-shell",ref:ht,children:[y.jsxs("header",{className:"hud-topbar",children:[y.jsxs("div",{className:"brand-cluster",onClick:()=>r("landing"),title:"Back to Landing Overview",children:[y.jsx("div",{className:"brand-emblem",children:"EP"}),y.jsxs("div",{children:[y.jsx("div",{className:"brand-name",children:"EcoPulse Agent"}),y.jsx("div",{className:"brand-sub",children:"The Intelligence Layer for Greener Buildings"})]})]}),y.jsx("nav",{className:"hud-nav",children:VP.map(R=>{const we=R.icon;return y.jsxs("button",{type:"button",className:`hud-tab ${s===R.id?"active":""}`,onClick:()=>a(R.id),children:[y.jsx(we,{size:15}),R.label]},R.id)})}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx(HP,{options:o.top_anomalous_buildings,selectedId:p,onSelect:x}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:t,"aria-label":`Switch to ${n==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:n==="dark"?y.jsx(Gu,{size:14}):y.jsx($y,{size:14})}),y.jsx("span",{children:n==="dark"?"Light":"Dark"})]})]})]}),y.jsxs("main",{className:"hud-main",children:[s==="simulator"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"command-grid",children:[y.jsxs("div",{className:"bms-card gsap-card",style:{display:"flex",flexDirection:"column",gap:11},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:4},children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(BP,{size:15})," Live Controls"]}),d&&y.jsx("button",{className:"btn",style:{padding:"4px 9px",fontSize:11},onClick:()=>_(d),children:"Reset"})]}),y.jsx(hr,{label:"People Inside",value:m.occupancy_rate_pct,min:5,max:100,step:1,unit:"%",onChange:R=>Ce("occupancy_rate_pct",R)}),y.jsx(hr,{label:"Room Temp",value:m.indoor_temp_c,min:16,max:34,step:.5,unit:"°C",onChange:R=>Ce("indoor_temp_c",R)}),y.jsx(hr,{label:"Humidity",value:m.indoor_humidity_pct,min:20,max:85,step:1,unit:"%",onChange:R=>Ce("indoor_humidity_pct",R)}),y.jsx(hr,{label:"Fresh Air (CO2)",value:m.co2_ppm,min:350,max:1600,step:25,unit:" ppm",onChange:R=>Ce("co2_ppm",R)}),y.jsx(hr,{label:"HVAC Scale",value:m.hvac_operating_pct,min:40,max:140,step:5,unit:"%",onChange:R=>Ce("hvac_operating_pct",R)}),y.jsx(hr,{label:"Lighting Scale",value:m.lighting_intensity_pct,min:30,max:130,step:5,unit:"%",onChange:R=>Ce("lighting_intensity_pct",R)}),y.jsx(hr,{label:"Sunlight",value:m.daylight_pct,min:0,max:100,step:2,unit:"%",onChange:R=>Ce("daylight_pct",R)}),y.jsx(hr,{label:"Solar Power",value:m.renewable_kw,min:0,max:500,step:10,unit:" kW",onChange:R=>Ce("renewable_kw",R)}),y.jsx(hr,{label:"Battery Reserve",value:m.battery_pct,min:0,max:100,step:5,unit:"%",onChange:R=>Ce("battery_pct",R)})]}),y.jsx("div",{className:"gsap-card",style:{display:"flex"},children:y.jsx(zS,{buildingMeta:m,baseline:S.baseline,optimised:S.optimised,occupancyPct:m.occupancy_rate_pct,theme:n})}),y.jsxs("div",{className:"wing-stack gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",children:"Simulated Impact (Before → After)"}),y.jsx("span",{className:"badge badge-sage",children:"ASHRAE Guarded"})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Grid Power"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(0)," → ",S.optimised.net_grid_kw.toFixed(0)," kW"]})]}),y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score," → ",S.optimised.comfort_score]})]})]}),y.jsxs("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:8},className:"font-mono",children:["Est. 8h Savings: ",y.jsxs("strong",{style:{color:"var(--text-main)"},children:[S.impact.est_8h_kwh_saved.toFixed(0)," kWh"]})," (~$",S.impact.est_8h_cost_saved_usd.toFixed(2),")"]})]}),y.jsxs("div",{className:"bms-card",style:{flex:1},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(kP,{size:15})," Recommended Fixes"]}),y.jsxs("span",{className:"badge badge-amber font-mono",children:[S.recommendations.length," Actions"]})]}),S.recommendations.slice(0,3).map(R=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 11px"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:6,fontSize:12},children:[y.jsx("strong",{children:R.system}),y.jsx("span",{className:"font-mono",style:{color:"var(--accent-text)",fontWeight:700},children:R.predicted_energy_impact})]}),y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:3},children:R.recommended_adjustment})]},R.id))]})]})]}),y.jsxs("div",{className:"verdict-banner gsap-card",style:{paddingRight:20},children:[y.jsxs("div",{style:{maxWidth:820,flex:"1 1 420px"},children:[y.jsx("div",{style:{fontSize:13.5,fontWeight:600,color:"var(--text-main)",lineHeight:1.45},children:WP(m,S)}),$&&$.building_id===m.building_id&&y.jsxs("div",{style:{marginTop:10,padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border-strong)",fontSize:12.5,lineHeight:1.5,color:"var(--text-main)"},children:[y.jsxs("div",{style:{fontSize:11,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--accent-text)",marginBottom:4},children:["AI Building Brief · ",$.source]}),y.jsx("div",{children:$.brief})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsx("button",{type:"button",className:"btn btn-sage",disabled:ie,onClick:ye,children:ie?"Analysing...":"AI Explain"}),y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{Fe(!0),an(`Explain the recommendations for ${m.building_id} in simple steps for approval.`)},children:[y.jsx(Mp,{size:15})," Review & Approve Plan"]})]})]})]}),s==="eda"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kpi-strip gsap-card",children:[y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Supplied Dataset Scope"}),y.jsxs("div",{className:"kpi-val",children:[Bt.total_buildings.toLocaleString()," × ",o.dataset_audit.columns]}),y.jsxs("div",{className:"kpi-foot",children:[o.dataset_audit.numeric_columns," numeric, ",o.dataset_audit.categorical_columns," categorical"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Data Hygiene Check"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--secondary-text)"},children:"0 Missing / 0 Dupes"}),y.jsxs("div",{className:"kpi-foot",children:["Max raw feature correlation |r| = ",o.dataset_audit.max_abs_pairwise_corr]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Mean HVAC / Solar"}),y.jsxs("div",{className:"kpi-val",style:{color:"var(--accent-text)"},children:[Bt.avg_hvac_kw," / ",Bt.avg_renewable_kw," kW"]}),y.jsxs("div",{className:"kpi-foot",children:["Avg occupancy ",Bt.avg_occupancy_pct,"% across portfolio"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Multi-Factor Risk Flags"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--coral-text)"},children:Bt.anomalous_buildings.toLocaleString()}),y.jsx("div",{className:"kpi-foot",children:"Isolation Forest + ASHRAE threshold checks"})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Fault & Waste Prevalence Across 9,400 Buildings"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(bf,{items:(zt==null?void 0:zt.fault_prevalence)||[],labelKey:"fault",valueKey:"pct",maxVal:100,color:"var(--coral)",suffix:"%"})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Mean HVAC Load by Building Type"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(bf,{items:o.by_building_type,labelKey:"Building_Type",valueKey:"avg_hvac_kw",color:"var(--accent-text)",suffix:" kW"})]})]}),y.jsxs("div",{className:"bms-card gsap-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(HS,{size:16})," Building Anomaly & Fault Explorer"]}),y.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[y.jsx("input",{className:"input",placeholder:"Search Building ID...",value:N,onChange:R=>{C(R.target.value),L(1)}}),y.jsx(k0,{options:["All","Commercial","Institutional","Industrial","Mixed_Use","Residential"],value:w,onChange:R=>{A(R),L(1)}}),y.jsx(k0,{options:[{value:"building_id",label:"Sort: Sequential ID"},{value:"risk_desc",label:"Sort: Highest Risk"}],value:I,onChange:R=>{G(R),L(1)}}),y.jsxs("button",{type:"button",role:"switch","aria-checked":v,className:`toggle-chip ${v?"active":""}`,onClick:()=>{E(R=>!R),L(1)},children:[y.jsx("span",{className:"toggle-track","aria-hidden":"true",children:y.jsx("span",{className:"toggle-thumb"})}),y.jsx("span",{children:"Issues Only"})]})]})]}),y.jsx("div",{className:"table-wrap",style:{opacity:B?.65:1,transition:"opacity 0.15s ease"},children:y.jsxs("table",{style:{fontSize:13},children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Building ID"}),y.jsx("th",{children:"Type"}),y.jsx("th",{children:"Occ / HVAC / Light"}),y.jsx("th",{children:"Climate"}),y.jsx("th",{children:"Risk"}),y.jsx("th",{children:"Evidence"}),y.jsx("th",{})]})}),y.jsx("tbody",{children:c.map(R=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:y.jsx("strong",{children:R.building_id})}),y.jsx("td",{children:R.building_type}),y.jsxs("td",{className:"font-mono",children:[R.occupancy_rate_pct,"% · ",R.hvac_load_kw," kW · ",R.lighting_load_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[R.indoor_temp_c,"°C · ",R.co2_ppm," ppm"]}),y.jsx("td",{children:y.jsx("span",{className:"badge badge-coral font-mono",style:{fontSize:12},children:R.risk_score})}),y.jsx("td",{style:{minWidth:330,maxWidth:460},children:R.evidence.slice(0,2).map((we,ke)=>y.jsxs("div",{style:{fontSize:12.5,lineHeight:1.48,padding:"6px 9px",borderRadius:7,background:"var(--surface-inset)",borderLeft:`3px solid ${we.severity==="High"?"var(--coral-text)":"var(--accent-text)"}`,marginBottom:ke===0?6:0},children:[y.jsxs("strong",{style:{color:we.severity==="High"?"var(--coral-text)":"var(--accent-text)"},children:[we.type,":"]})," ",y.jsx("span",{style:{color:"var(--text-main)"},children:we.detail})]},ke))}),y.jsx("td",{children:y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"6px 12px",fontSize:12},onClick:()=>{x(R.building_id),a("simulator")},children:"Inspect 3D"})})]},R.building_id))})]})}),(()=>{const R=Math.max(1,Math.ceil(j/O)),we=j===0?0:(W-1)*O+1,ke=Math.min(W*O,j);return y.jsxs("div",{style:{marginTop:12,paddingTop:10,borderTop:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:12,color:"var(--text-muted)"},children:["Showing ",we.toLocaleString(),"–",ke.toLocaleString()," of ",j.toLocaleString()," buildings"]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 11px",fontSize:12},disabled:W<=1||B,onClick:()=>L(tt=>Math.max(1,tt-1)),children:"Previous"}),y.jsxs("span",{className:"font-mono",style:{fontSize:12,padding:"0 8px",color:"var(--text-main)"},children:["Page ",W," of ",R.toLocaleString()]}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"5px 11px",fontSize:12},disabled:W>=R||B,onClick:()=>L(tt=>Math.min(R,tt+1)),children:"Next"})]})]})})()]})]}),s==="models"&&h&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Domain Feature Engineering (6 Features)"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV (N=9,400)"})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Engineered Feature"}),y.jsx("th",{children:"Formula"}),y.jsx("th",{children:"Purpose"})]})}),y.jsx("tbody",{children:((zt==null?void 0:zt.engineered_features)||[]).map((R,we)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",style:{color:"var(--sky)"},children:R.name}),y.jsx("td",{className:"font-mono",style:{fontSize:11},children:R.formula}),y.jsx("td",{style:{color:"var(--text-muted)"},children:R.purpose})]},we))})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Unsupervised ML on Supplied CSV (K-Means + Isolation Forest)"}),y.jsx("span",{className:"badge badge-sage",children:"Trained on 9,400 Real Rows"})]}),Ht&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10,fontSize:12},className:"font-mono",children:[y.jsxs("span",{className:"badge badge-sky",children:["Silhouette: ",Ht.silhouette_score]}),y.jsxs("span",{className:"badge badge-sky",children:["Calinski-Harabasz: ",Ht.calinski_harabasz]}),y.jsxs("span",{className:"badge badge-coral",children:["Isolation Forest Tail: ",Ht.isolation_forest_flagged," (",Ht.isolation_forest_rate_pct,"%)"]})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Cluster Persona"}),y.jsx("th",{children:"Buildings"}),y.jsx("th",{children:"Avg HVAC"}),y.jsx("th",{children:"Avg Occ"}),y.jsx("th",{children:"Avg CO2"})]})}),y.jsx("tbody",{children:Ht.clusters.map(R=>y.jsxs("tr",{children:[y.jsx("td",{children:y.jsx("strong",{children:R.persona})}),y.jsx("td",{className:"font-mono",children:R.buildings.toLocaleString()}),y.jsxs("td",{className:"font-mono",children:[R.avg_hvac_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[R.avg_occupancy_pct,"%"]}),y.jsxs("td",{className:"font-mono",children:[R.avg_co2_ppm," ppm"]})]},R.cluster_id))})]})]})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Raw CSV Benchmark vs. Operational Forecasters"}),y.jsx("span",{className:"badge badge-amber",children:"Honest Evaluation"})]}),y.jsx("p",{style:{fontSize:12,color:"var(--text-muted)",marginTop:0},children:h.raw_dataset_audit.disclosure}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Dataset / Target"}),y.jsx("th",{children:"Model"}),y.jsx("th",{children:"Score"}),y.jsx("th",{children:"RMSE"})]})}),y.jsxs("tbody",{children:[h.raw_dataset_audit.raw_cv_benchmarks.slice(0,2).map((R,we)=>y.jsxs("tr",{children:[y.jsxs("td",{className:"font-mono",children:["Raw CSV: ",R.target]}),y.jsx("td",{children:R.model}),y.jsxs("td",{className:"font-mono",children:["R² = ",R.r2]}),y.jsx("td",{style:{color:"var(--text-muted)"},children:"Uncoupled"})]},`raw-${we}`)),h.simulated_operational_models.hvac_benchmarks.map((R,we)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:"Sim Hourly: HVAC_Load_kW"}),y.jsx("td",{children:R.model}),y.jsx("td",{className:"font-mono",children:y.jsxs("strong",{children:["R² = ",R.r2]})}),y.jsxs("td",{className:"font-mono",children:[R.rmse," kW"]})]},`h-${we}`))]})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Actual vs. Forecasted Power & Drivers"}),y.jsx("span",{className:"badge badge-amber",children:"Simulated Test Hours 36–47"})]}),y.jsx(GP,{data:h.simulated_operational_models.hourly_actual_vs_pred,actualKey:"HVAC_Load_kW",predKey:"Pred_HVAC_Load_kW",title:"Mean Building Cooling Load (kW)",unit:"kW"}),y.jsx("div",{style:{marginTop:12},children:y.jsx(bf,{items:h.simulated_operational_models.hvac_feature_importance.slice(0,4),labelKey:"feature",valueKey:"importance",color:"var(--secondary-text)"})})]})]})]})]}),y.jsxs("aside",{className:`chatbot-drawer ${Xe?"open":""}`,"aria-hidden":!Xe,children:[y.jsxs("div",{className:"chatbot-header",children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[y.jsx(Mp,{size:19,color:"var(--accent-text)"}),y.jsxs("div",{children:[y.jsx("div",{className:"panel-title",style:{fontSize:16.5},children:"EcoPulse Facility Advisor"}),y.jsxs("div",{style:{fontSize:12.5,color:"var(--text-muted)"},children:["Active: ",p]})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Tool-Using Agent"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"6px 8px"},"aria-label":"Close Facility Advisor",onClick:()=>Fe(!1),children:y.jsx(N_,{size:16})})]})]}),y.jsxs("div",{className:"chatbot-body",children:[y.jsx("div",{style:{display:"flex",gap:7,flexWrap:"wrap"},children:[`Audit ${p} and explain how to save power safely.`,"Find the top 5 Commercial buildings wasting the most energy.",`Check whether ${p} has stuffy air or comfort issues.`].map((R,we)=>y.jsx("button",{type:"button",className:"btn",style:{fontSize:13,padding:"7px 12px"},onClick:()=>an(R),children:R},we))}),y.jsxs("div",{style:{display:"flex",gap:8},children:[y.jsx("input",{className:"input",style:{flex:1,fontSize:14,padding:"10px 13px"},value:V,onChange:R=>X(R.target.value),onKeyDown:R=>{R.key==="Enter"&&!Be&&an()},placeholder:"Ask in plain English about any Building ID..."}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{fontSize:14,padding:"10px 16px"},onClick:()=>an(),disabled:Be,children:Be?"Checking...":"Ask Advisor"})]}),te&&y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx("span",{className:"badge badge-sky",style:{fontSize:12.5},children:te.orchestrator}),y.jsxs("span",{className:"badge badge-amber font-mono",style:{fontSize:12.5},children:["Building: ",te.building_id]})]}),y.jsx("div",{style:{background:"var(--surface-inset)",border:"1px solid var(--border)",borderRadius:12,padding:16},children:y.jsx(jP,{text:te.response})}),te.approval_required&&te.optimisation_plan&&y.jsxs("div",{style:{background:"var(--secondary-soft)",border:"1px solid var(--secondary-border)",borderRadius:12,padding:13,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{style:{fontSize:14},children:[y.jsx("strong",{children:"Human Decision Required:"})," Est."," ",y.jsxs("strong",{className:"font-mono",children:[te.optimisation_plan.impact.net_grid_saved_kw>=0?`-${te.optimisation_plan.impact.net_grid_saved_kw.toFixed(1)}`:`+${Math.abs(te.optimisation_plan.impact.net_grid_saved_kw).toFixed(1)}`," ","kW"]})," ","(",te.optimisation_plan.recommendations.length," steps)."]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[(Ie==null?void 0:Ie.building_id)===te.building_id&&y.jsx("span",{className:`badge ${Ie.decision==="approved"?"badge-sage":"badge-coral"}`,style:{fontSize:12.5},children:Ie.decision==="approved"?"Approved":"Rejected"}),y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"8px 13px",fontSize:13},onClick:()=>St("approved"),children:[y.jsx(zw,{size:14})," Approve Simulation"]}),y.jsxs("button",{type:"button",className:"btn btn-coral",style:{padding:"8px 13px",fontSize:13},onClick:()=>St("rejected"),children:[y.jsx(Hw,{size:14})," Reject"]})]})]}),y.jsxs("div",{style:{borderTop:"1px solid var(--border)",paddingTop:12},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",style:{fontSize:14},children:"Tool Execution Trace"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 10px",fontSize:12},onClick:()=>$e(R=>!R),children:rt?"Hide Payloads":"Show Payloads"})]}),(te.tool_trace||[]).map((R,we)=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 12px",marginBottom:7},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13},children:[y.jsxs("strong",{className:"font-mono",children:["Step ",we+1,": ",R.tool,"()"]}),y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Verified"})]}),rt&&y.jsx("pre",{style:{margin:"8px 0 0",fontSize:11.5,color:"var(--text-muted)",overflowX:"auto",maxHeight:150},className:"font-mono",children:JSON.stringify(R.output,null,2)})]},we))]})]})]})]}),y.jsx("button",{type:"button",className:"chatbot-fab","aria-label":Xe?"Close Facility Advisor Chatbot":"Open Facility Advisor Chatbot",onClick:()=>Fe(R=>!R),children:Xe?y.jsx(N_,{size:23}):y.jsx(jw,{size:23})})]})}Rf.createRoot(document.getElementById("root")).render(y.jsx($0.StrictMode,{children:y.jsx(XP,{})}));

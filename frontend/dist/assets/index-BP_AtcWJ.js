(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function WS(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var z0={exports:{}},$u={},B0={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fl=Symbol.for("react.element"),jS=Symbol.for("react.portal"),XS=Symbol.for("react.fragment"),YS=Symbol.for("react.strict_mode"),qS=Symbol.for("react.profiler"),$S=Symbol.for("react.provider"),KS=Symbol.for("react.context"),ZS=Symbol.for("react.forward_ref"),QS=Symbol.for("react.suspense"),JS=Symbol.for("react.memo"),eM=Symbol.for("react.lazy"),rg=Symbol.iterator;function tM(n){return n===null||typeof n!="object"?null:(n=rg&&n[rg]||n["@@iterator"],typeof n=="function"?n:null)}var H0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G0=Object.assign,V0={};function co(n,e,t){this.props=n,this.context=e,this.refs=V0,this.updater=t||H0}co.prototype.isReactComponent={};co.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};co.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function W0(){}W0.prototype=co.prototype;function Ep(n,e,t){this.props=n,this.context=e,this.refs=V0,this.updater=t||H0}var wp=Ep.prototype=new W0;wp.constructor=Ep;G0(wp,co.prototype);wp.isPureReactComponent=!0;var sg=Array.isArray,j0=Object.prototype.hasOwnProperty,Tp={current:null},X0={key:!0,ref:!0,__self:!0,__source:!0};function Y0(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)j0.call(e,i)&&!X0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Fl,type:n,key:s,ref:a,props:r,_owner:Tp.current}}function nM(n,e){return{$$typeof:Fl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Ap(n){return typeof n=="object"&&n!==null&&n.$$typeof===Fl}function iM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var ag=/\/+/g;function _d(n,e){return typeof n=="object"&&n!==null&&n.key!=null?iM(""+n.key):e.toString(36)}function Bc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Fl:case jS:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+_d(a,0):i,sg(r)?(t="",n!=null&&(t=n.replace(ag,"$&/")+"/"),Bc(r,e,t,"",function(c){return c})):r!=null&&(Ap(r)&&(r=nM(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(ag,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",sg(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+_d(s,o);a+=Bc(s,e,t,l,r)}else if(l=tM(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+_d(s,o++),a+=Bc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Jl(n,e,t){if(n==null)return n;var i=[],r=0;return Bc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function rM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Un={current:null},Hc={transition:null},sM={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:Hc,ReactCurrentOwner:Tp};function q0(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:Jl,forEach:function(n,e,t){Jl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Jl(n,function(){e++}),e},toArray:function(n){return Jl(n,function(e){return e})||[]},only:function(n){if(!Ap(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};nt.Component=co;nt.Fragment=XS;nt.Profiler=qS;nt.PureComponent=Ep;nt.StrictMode=YS;nt.Suspense=QS;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sM;nt.act=q0;nt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=G0({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Tp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)j0.call(e,l)&&!X0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Fl,type:n.type,key:r,ref:s,props:i,_owner:a}};nt.createContext=function(n){return n={$$typeof:KS,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:$S,_context:n},n.Consumer=n};nt.createElement=Y0;nt.createFactory=function(n){var e=Y0.bind(null,n);return e.type=n,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(n){return{$$typeof:ZS,render:n}};nt.isValidElement=Ap;nt.lazy=function(n){return{$$typeof:eM,_payload:{_status:-1,_result:n},_init:rM}};nt.memo=function(n,e){return{$$typeof:JS,type:n,compare:e===void 0?null:e}};nt.startTransition=function(n){var e=Hc.transition;Hc.transition={};try{n()}finally{Hc.transition=e}};nt.unstable_act=q0;nt.useCallback=function(n,e){return Un.current.useCallback(n,e)};nt.useContext=function(n){return Un.current.useContext(n)};nt.useDebugValue=function(){};nt.useDeferredValue=function(n){return Un.current.useDeferredValue(n)};nt.useEffect=function(n,e){return Un.current.useEffect(n,e)};nt.useId=function(){return Un.current.useId()};nt.useImperativeHandle=function(n,e,t){return Un.current.useImperativeHandle(n,e,t)};nt.useInsertionEffect=function(n,e){return Un.current.useInsertionEffect(n,e)};nt.useLayoutEffect=function(n,e){return Un.current.useLayoutEffect(n,e)};nt.useMemo=function(n,e){return Un.current.useMemo(n,e)};nt.useReducer=function(n,e,t){return Un.current.useReducer(n,e,t)};nt.useRef=function(n){return Un.current.useRef(n)};nt.useState=function(n){return Un.current.useState(n)};nt.useSyncExternalStore=function(n,e,t){return Un.current.useSyncExternalStore(n,e,t)};nt.useTransition=function(){return Un.current.useTransition()};nt.version="18.3.1";B0.exports=nt;var Te=B0.exports;const $0=WS(Te);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aM=Te,oM=Symbol.for("react.element"),lM=Symbol.for("react.fragment"),cM=Object.prototype.hasOwnProperty,uM=aM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,dM={key:!0,ref:!0,__self:!0,__source:!0};function K0(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)cM.call(e,i)&&!dM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:oM,type:n,key:s,ref:a,props:r,_owner:uM.current}}$u.Fragment=lM;$u.jsx=K0;$u.jsxs=K0;z0.exports=$u;var y=z0.exports,Rf={},Z0={exports:{}},mi={},Q0={exports:{}},J0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(L,O){var z=L.length;L.push(O);e:for(;0<z;){var q=z-1>>>1,Q=L[q];if(0<r(Q,O))L[q]=O,L[z]=Q,z=q;else break e}}function t(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var O=L[0],z=L.pop();if(z!==O){L[0]=z;e:for(var q=0,Q=L.length,de=Q>>>1;q<de;){var X=2*(q+1)-1,ue=L[X],ye=X+1,be=L[ye];if(0>r(ue,z))ye<Q&&0>r(be,ue)?(L[q]=be,L[ye]=z,q=ye):(L[q]=ue,L[X]=z,q=X);else if(ye<Q&&0>r(be,z))L[q]=be,L[ye]=z,q=ye;else break e}}return O}function r(L,O){var z=L.sortIndex-O.sortIndex;return z!==0?z:L.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,h=null,d=3,p=!1,x=!1,g=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(L){for(var O=t(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=L)i(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(c)}}function M(L){if(g=!1,S(L),!x)if(t(l)!==null)x=!0,$(w);else{var O=t(c);O!==null&&B(M,O.startTime-L)}}function w(L,O){x=!1,g&&(g=!1,f(E),E=-1),p=!0;var z=d;try{for(S(O),h=t(l);h!==null&&(!(h.expirationTime>O)||L&&!U());){var q=h.callback;if(typeof q=="function"){h.callback=null,d=h.priorityLevel;var Q=q(h.expirationTime<=O);O=n.unstable_now(),typeof Q=="function"?h.callback=Q:h===t(l)&&i(l),S(O)}else i(l);h=t(l)}if(h!==null)var de=!0;else{var X=t(c);X!==null&&B(M,X.startTime-O),de=!1}return de}finally{h=null,d=z,p=!1}}var A=!1,v=null,E=-1,P=5,R=-1;function U(){return!(n.unstable_now()-R<P)}function k(){if(v!==null){var L=n.unstable_now();R=L;var O=!0;try{O=v(!0,L)}finally{O?H():(A=!1,v=null)}}else A=!1}var H;if(typeof m=="function")H=function(){m(k)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,G=D.port2;D.port1.onmessage=k,H=function(){G.postMessage(null)}}else H=function(){_(k,0)};function $(L){v=L,A||(A=!0,H())}function B(L,O){E=_(function(){L(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(L){L.callback=null},n.unstable_continueExecution=function(){x||p||(x=!0,$(w))},n.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<L?Math.floor(1e3/L):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(L){switch(d){case 1:case 2:case 3:var O=3;break;default:O=d}var z=d;d=O;try{return L()}finally{d=z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(L,O){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var z=d;d=L;try{return O()}finally{d=z}},n.unstable_scheduleCallback=function(L,O,z){var q=n.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?q+z:q):z=q,L){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=z+Q,L={id:u++,callback:O,priorityLevel:L,startTime:z,expirationTime:Q,sortIndex:-1},z>q?(L.sortIndex=z,e(c,L),t(l)===null&&L===t(c)&&(g?(f(E),E=-1):g=!0,B(M,z-q))):(L.sortIndex=Q,e(l,L),x||p||(x=!0,$(w))),L},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(L){var O=d;return function(){var z=d;d=O;try{return L.apply(this,arguments)}finally{d=z}}}})(J0);Q0.exports=J0;var fM=Q0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hM=Te,fi=fM;function fe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ev=new Set,sl={};function Qs(n,e){Ya(n,e),Ya(n+"Capture",e)}function Ya(n,e){for(sl[n]=e,n=0;n<e.length;n++)ev.add(e[n])}var Tr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=Object.prototype.hasOwnProperty,pM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,og={},lg={};function mM(n){return Cf.call(lg,n)?!0:Cf.call(og,n)?!1:pM.test(n)?lg[n]=!0:(og[n]=!0,!1)}function gM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function _M(n,e,t,i){if(e===null||typeof e>"u"||gM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function On(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var xn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){xn[n]=new On(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];xn[e]=new On(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){xn[n]=new On(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){xn[n]=new On(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){xn[n]=new On(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){xn[n]=new On(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){xn[n]=new On(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){xn[n]=new On(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){xn[n]=new On(n,5,!1,n.toLowerCase(),null,!1,!1)});var bp=/[\-:]([a-z])/g;function Rp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(bp,Rp);xn[e]=new On(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(bp,Rp);xn[e]=new On(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(bp,Rp);xn[e]=new On(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){xn[n]=new On(n,1,!1,n.toLowerCase(),null,!1,!1)});xn.xlinkHref=new On("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){xn[n]=new On(n,1,!1,n.toLowerCase(),null,!0,!0)});function Cp(n,e,t,i){var r=xn.hasOwnProperty(e)?xn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(_M(e,t,r,i)&&(t=null),i||r===null?mM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Lr=hM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ec=Symbol.for("react.element"),xa=Symbol.for("react.portal"),ya=Symbol.for("react.fragment"),Pp=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),tv=Symbol.for("react.provider"),nv=Symbol.for("react.context"),Lp=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),Nf=Symbol.for("react.suspense_list"),Np=Symbol.for("react.memo"),Br=Symbol.for("react.lazy"),iv=Symbol.for("react.offscreen"),cg=Symbol.iterator;function wo(n){return n===null||typeof n!="object"?null:(n=cg&&n[cg]||n["@@iterator"],typeof n=="function"?n:null)}var Ht=Object.assign,vd;function ko(n){if(vd===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);vd=e&&e[1]||""}return`
`+vd+n}var xd=!1;function yd(n,e){if(!n||xd)return"";xd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{xd=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ko(n):""}function vM(n){switch(n.tag){case 5:return ko(n.type);case 16:return ko("Lazy");case 13:return ko("Suspense");case 19:return ko("SuspenseList");case 0:case 2:case 15:return n=yd(n.type,!1),n;case 11:return n=yd(n.type.render,!1),n;case 1:return n=yd(n.type,!0),n;default:return""}}function Df(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ya:return"Fragment";case xa:return"Portal";case Pf:return"Profiler";case Pp:return"StrictMode";case Lf:return"Suspense";case Nf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case nv:return(n.displayName||"Context")+".Consumer";case tv:return(n._context.displayName||"Context")+".Provider";case Lp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Np:return e=n.displayName||null,e!==null?e:Df(n.type)||"Memo";case Br:e=n._payload,n=n._init;try{return Df(n(e))}catch{}}return null}function xM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Df(e);case 8:return e===Pp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ls(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function rv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function yM(n){var e=rv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function tc(n){n._valueTracker||(n._valueTracker=yM(n))}function sv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=rv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function lu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function If(n,e){var t=e.checked;return Ht({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function ug(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ls(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function av(n,e){e=e.checked,e!=null&&Cp(n,"checked",e,!1)}function Uf(n,e){av(n,e);var t=ls(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Of(n,e.type,t):e.hasOwnProperty("defaultValue")&&Of(n,e.type,ls(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function dg(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Of(n,e,t){(e!=="number"||lu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var zo=Array.isArray;function Ia(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ls(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Ff(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(fe(91));return Ht({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function fg(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(fe(92));if(zo(t)){if(1<t.length)throw Error(fe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ls(t)}}function ov(n,e){var t=ls(e.value),i=ls(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function hg(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function lv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?lv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var nc,cv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(nc=nc||document.createElement("div"),nc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=nc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function al(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Xo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},SM=["Webkit","ms","Moz","O"];Object.keys(Xo).forEach(function(n){SM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Xo[e]=Xo[n]})});function uv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Xo.hasOwnProperty(n)&&Xo[n]?(""+e).trim():e+"px"}function dv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=uv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var MM=Ht({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zf(n,e){if(e){if(MM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(fe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(fe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(fe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(fe(62))}}function Bf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hf=null;function Dp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Gf=null,Ua=null,Oa=null;function pg(n){if(n=Bl(n)){if(typeof Gf!="function")throw Error(fe(280));var e=n.stateNode;e&&(e=ed(e),Gf(n.stateNode,n.type,e))}}function fv(n){Ua?Oa?Oa.push(n):Oa=[n]:Ua=n}function hv(){if(Ua){var n=Ua,e=Oa;if(Oa=Ua=null,pg(n),e)for(n=0;n<e.length;n++)pg(e[n])}}function pv(n,e){return n(e)}function mv(){}var Sd=!1;function gv(n,e,t){if(Sd)return n(e,t);Sd=!0;try{return pv(n,e,t)}finally{Sd=!1,(Ua!==null||Oa!==null)&&(mv(),hv())}}function ol(n,e){var t=n.stateNode;if(t===null)return null;var i=ed(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(fe(231,e,typeof t));return t}var Vf=!1;if(Tr)try{var To={};Object.defineProperty(To,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Vf=!1}function EM(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Yo=!1,cu=null,uu=!1,Wf=null,wM={onError:function(n){Yo=!0,cu=n}};function TM(n,e,t,i,r,s,a,o,l){Yo=!1,cu=null,EM.apply(wM,arguments)}function AM(n,e,t,i,r,s,a,o,l){if(TM.apply(this,arguments),Yo){if(Yo){var c=cu;Yo=!1,cu=null}else throw Error(fe(198));uu||(uu=!0,Wf=c)}}function Js(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function _v(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function mg(n){if(Js(n)!==n)throw Error(fe(188))}function bM(n){var e=n.alternate;if(!e){if(e=Js(n),e===null)throw Error(fe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return mg(r),n;if(s===i)return mg(r),e;s=s.sibling}throw Error(fe(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(fe(189))}}if(t.alternate!==i)throw Error(fe(190))}if(t.tag!==3)throw Error(fe(188));return t.stateNode.current===t?n:e}function vv(n){return n=bM(n),n!==null?xv(n):null}function xv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=xv(n);if(e!==null)return e;n=n.sibling}return null}var yv=fi.unstable_scheduleCallback,gg=fi.unstable_cancelCallback,RM=fi.unstable_shouldYield,CM=fi.unstable_requestPaint,$t=fi.unstable_now,PM=fi.unstable_getCurrentPriorityLevel,Ip=fi.unstable_ImmediatePriority,Sv=fi.unstable_UserBlockingPriority,du=fi.unstable_NormalPriority,LM=fi.unstable_LowPriority,Mv=fi.unstable_IdlePriority,Ku=null,tr=null;function NM(n){if(tr&&typeof tr.onCommitFiberRoot=="function")try{tr.onCommitFiberRoot(Ku,n,void 0,(n.current.flags&128)===128)}catch{}}var ki=Math.clz32?Math.clz32:UM,DM=Math.log,IM=Math.LN2;function UM(n){return n>>>=0,n===0?32:31-(DM(n)/IM|0)|0}var ic=64,rc=4194304;function Bo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function fu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Bo(o):(s&=a,s!==0&&(i=Bo(s)))}else a=t&~r,a!==0?i=Bo(a):s!==0&&(i=Bo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-ki(e),r=1<<t,i|=n[t],e&=~r;return i}function OM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function FM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-ki(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=OM(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function jf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ev(){var n=ic;return ic<<=1,!(ic&4194240)&&(ic=64),n}function Md(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function kl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-ki(e),n[e]=t}function kM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-ki(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Up(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-ki(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var _t=0;function wv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Tv,Op,Av,bv,Rv,Xf=!1,sc=[],Qr=null,Jr=null,es=null,ll=new Map,cl=new Map,Gr=[],zM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _g(n,e){switch(n){case"focusin":case"focusout":Qr=null;break;case"dragenter":case"dragleave":Jr=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(e.pointerId)}}function Ao(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Bl(e),e!==null&&Op(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function BM(n,e,t,i,r){switch(e){case"focusin":return Qr=Ao(Qr,n,e,t,i,r),!0;case"dragenter":return Jr=Ao(Jr,n,e,t,i,r),!0;case"mouseover":return es=Ao(es,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ll.set(s,Ao(ll.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,cl.set(s,Ao(cl.get(s)||null,n,e,t,i,r)),!0}return!1}function Cv(n){var e=Ns(n.target);if(e!==null){var t=Js(e);if(t!==null){if(e=t.tag,e===13){if(e=_v(t),e!==null){n.blockedOn=e,Rv(n.priority,function(){Av(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Gc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Yf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Hf=i,t.target.dispatchEvent(i),Hf=null}else return e=Bl(t),e!==null&&Op(e),n.blockedOn=t,!1;e.shift()}return!0}function vg(n,e,t){Gc(n)&&t.delete(e)}function HM(){Xf=!1,Qr!==null&&Gc(Qr)&&(Qr=null),Jr!==null&&Gc(Jr)&&(Jr=null),es!==null&&Gc(es)&&(es=null),ll.forEach(vg),cl.forEach(vg)}function bo(n,e){n.blockedOn===e&&(n.blockedOn=null,Xf||(Xf=!0,fi.unstable_scheduleCallback(fi.unstable_NormalPriority,HM)))}function ul(n){function e(r){return bo(r,n)}if(0<sc.length){bo(sc[0],n);for(var t=1;t<sc.length;t++){var i=sc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Qr!==null&&bo(Qr,n),Jr!==null&&bo(Jr,n),es!==null&&bo(es,n),ll.forEach(e),cl.forEach(e),t=0;t<Gr.length;t++)i=Gr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Gr.length&&(t=Gr[0],t.blockedOn===null);)Cv(t),t.blockedOn===null&&Gr.shift()}var Fa=Lr.ReactCurrentBatchConfig,hu=!0;function GM(n,e,t,i){var r=_t,s=Fa.transition;Fa.transition=null;try{_t=1,Fp(n,e,t,i)}finally{_t=r,Fa.transition=s}}function VM(n,e,t,i){var r=_t,s=Fa.transition;Fa.transition=null;try{_t=4,Fp(n,e,t,i)}finally{_t=r,Fa.transition=s}}function Fp(n,e,t,i){if(hu){var r=Yf(n,e,t,i);if(r===null)Nd(n,e,i,pu,t),_g(n,i);else if(BM(r,n,e,t,i))i.stopPropagation();else if(_g(n,i),e&4&&-1<zM.indexOf(n)){for(;r!==null;){var s=Bl(r);if(s!==null&&Tv(s),s=Yf(n,e,t,i),s===null&&Nd(n,e,i,pu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Nd(n,e,i,null,t)}}var pu=null;function Yf(n,e,t,i){if(pu=null,n=Dp(i),n=Ns(n),n!==null)if(e=Js(n),e===null)n=null;else if(t=e.tag,t===13){if(n=_v(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return pu=n,null}function Pv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(PM()){case Ip:return 1;case Sv:return 4;case du:case LM:return 16;case Mv:return 536870912;default:return 16}default:return 16}}var jr=null,kp=null,Vc=null;function Lv(){if(Vc)return Vc;var n,e=kp,t=e.length,i,r="value"in jr?jr.value:jr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Vc=r.slice(n,1<i?1-i:void 0)}function Wc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ac(){return!0}function xg(){return!1}function gi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ac:xg,this.isPropagationStopped=xg,this}return Ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ac)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ac)},persist:function(){},isPersistent:ac}),e}var uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zp=gi(uo),zl=Ht({},uo,{view:0,detail:0}),WM=gi(zl),Ed,wd,Ro,Zu=Ht({},zl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ro&&(Ro&&n.type==="mousemove"?(Ed=n.screenX-Ro.screenX,wd=n.screenY-Ro.screenY):wd=Ed=0,Ro=n),Ed)},movementY:function(n){return"movementY"in n?n.movementY:wd}}),yg=gi(Zu),jM=Ht({},Zu,{dataTransfer:0}),XM=gi(jM),YM=Ht({},zl,{relatedTarget:0}),Td=gi(YM),qM=Ht({},uo,{animationName:0,elapsedTime:0,pseudoElement:0}),$M=gi(qM),KM=Ht({},uo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ZM=gi(KM),QM=Ht({},uo,{data:0}),Sg=gi(QM),JM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},e1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},t1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function n1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=t1[n])?!!e[n]:!1}function Bp(){return n1}var i1=Ht({},zl,{key:function(n){if(n.key){var e=JM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Wc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?e1[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bp,charCode:function(n){return n.type==="keypress"?Wc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Wc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),r1=gi(i1),s1=Ht({},Zu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mg=gi(s1),a1=Ht({},zl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bp}),o1=gi(a1),l1=Ht({},uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),c1=gi(l1),u1=Ht({},Zu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),d1=gi(u1),f1=[9,13,27,32],Hp=Tr&&"CompositionEvent"in window,qo=null;Tr&&"documentMode"in document&&(qo=document.documentMode);var h1=Tr&&"TextEvent"in window&&!qo,Nv=Tr&&(!Hp||qo&&8<qo&&11>=qo),Eg=" ",wg=!1;function Dv(n,e){switch(n){case"keyup":return f1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Iv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Sa=!1;function p1(n,e){switch(n){case"compositionend":return Iv(e);case"keypress":return e.which!==32?null:(wg=!0,Eg);case"textInput":return n=e.data,n===Eg&&wg?null:n;default:return null}}function m1(n,e){if(Sa)return n==="compositionend"||!Hp&&Dv(n,e)?(n=Lv(),Vc=kp=jr=null,Sa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Nv&&e.locale!=="ko"?null:e.data;default:return null}}var g1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tg(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!g1[n.type]:e==="textarea"}function Uv(n,e,t,i){fv(i),e=mu(e,"onChange"),0<e.length&&(t=new zp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var $o=null,dl=null;function _1(n){Xv(n,0)}function Qu(n){var e=wa(n);if(sv(e))return n}function v1(n,e){if(n==="change")return e}var Ov=!1;if(Tr){var Ad;if(Tr){var bd="oninput"in document;if(!bd){var Ag=document.createElement("div");Ag.setAttribute("oninput","return;"),bd=typeof Ag.oninput=="function"}Ad=bd}else Ad=!1;Ov=Ad&&(!document.documentMode||9<document.documentMode)}function bg(){$o&&($o.detachEvent("onpropertychange",Fv),dl=$o=null)}function Fv(n){if(n.propertyName==="value"&&Qu(dl)){var e=[];Uv(e,dl,n,Dp(n)),gv(_1,e)}}function x1(n,e,t){n==="focusin"?(bg(),$o=e,dl=t,$o.attachEvent("onpropertychange",Fv)):n==="focusout"&&bg()}function y1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Qu(dl)}function S1(n,e){if(n==="click")return Qu(e)}function M1(n,e){if(n==="input"||n==="change")return Qu(e)}function E1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Bi=typeof Object.is=="function"?Object.is:E1;function fl(n,e){if(Bi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Cf.call(e,r)||!Bi(n[r],e[r]))return!1}return!0}function Rg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Cg(n,e){var t=Rg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Rg(t)}}function kv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?kv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function zv(){for(var n=window,e=lu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=lu(n.document)}return e}function Gp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function w1(n){var e=zv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&kv(t.ownerDocument.documentElement,t)){if(i!==null&&Gp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Cg(t,s);var a=Cg(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var T1=Tr&&"documentMode"in document&&11>=document.documentMode,Ma=null,qf=null,Ko=null,$f=!1;function Pg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;$f||Ma==null||Ma!==lu(i)||(i=Ma,"selectionStart"in i&&Gp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ko&&fl(Ko,i)||(Ko=i,i=mu(qf,"onSelect"),0<i.length&&(e=new zp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ma)))}function oc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ea={animationend:oc("Animation","AnimationEnd"),animationiteration:oc("Animation","AnimationIteration"),animationstart:oc("Animation","AnimationStart"),transitionend:oc("Transition","TransitionEnd")},Rd={},Bv={};Tr&&(Bv=document.createElement("div").style,"AnimationEvent"in window||(delete Ea.animationend.animation,delete Ea.animationiteration.animation,delete Ea.animationstart.animation),"TransitionEvent"in window||delete Ea.transitionend.transition);function Ju(n){if(Rd[n])return Rd[n];if(!Ea[n])return n;var e=Ea[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Bv)return Rd[n]=e[t];return n}var Hv=Ju("animationend"),Gv=Ju("animationiteration"),Vv=Ju("animationstart"),Wv=Ju("transitionend"),jv=new Map,Lg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function gs(n,e){jv.set(n,e),Qs(e,[n])}for(var Cd=0;Cd<Lg.length;Cd++){var Pd=Lg[Cd],A1=Pd.toLowerCase(),b1=Pd[0].toUpperCase()+Pd.slice(1);gs(A1,"on"+b1)}gs(Hv,"onAnimationEnd");gs(Gv,"onAnimationIteration");gs(Vv,"onAnimationStart");gs("dblclick","onDoubleClick");gs("focusin","onFocus");gs("focusout","onBlur");gs(Wv,"onTransitionEnd");Ya("onMouseEnter",["mouseout","mouseover"]);Ya("onMouseLeave",["mouseout","mouseover"]);Ya("onPointerEnter",["pointerout","pointerover"]);Ya("onPointerLeave",["pointerout","pointerover"]);Qs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ho));function Ng(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,AM(i,e,void 0,n),n.currentTarget=null}function Xv(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Ng(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Ng(r,o,c),s=l}}}if(uu)throw n=Wf,uu=!1,Wf=null,n}function Tt(n,e){var t=e[eh];t===void 0&&(t=e[eh]=new Set);var i=n+"__bubble";t.has(i)||(Yv(e,n,2,!1),t.add(i))}function Ld(n,e,t){var i=0;e&&(i|=4),Yv(t,n,i,e)}var lc="_reactListening"+Math.random().toString(36).slice(2);function hl(n){if(!n[lc]){n[lc]=!0,ev.forEach(function(t){t!=="selectionchange"&&(R1.has(t)||Ld(t,!1,n),Ld(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[lc]||(e[lc]=!0,Ld("selectionchange",!1,e))}}function Yv(n,e,t,i){switch(Pv(e)){case 1:var r=GM;break;case 4:r=VM;break;default:r=Fp}t=r.bind(null,e,t,n),r=void 0,!Vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Nd(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Ns(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}gv(function(){var c=s,u=Dp(t),h=[];e:{var d=jv.get(n);if(d!==void 0){var p=zp,x=n;switch(n){case"keypress":if(Wc(t)===0)break e;case"keydown":case"keyup":p=r1;break;case"focusin":x="focus",p=Td;break;case"focusout":x="blur",p=Td;break;case"beforeblur":case"afterblur":p=Td;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=yg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=XM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=o1;break;case Hv:case Gv:case Vv:p=$M;break;case Wv:p=c1;break;case"scroll":p=WM;break;case"wheel":p=d1;break;case"copy":case"cut":case"paste":p=ZM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Mg}var g=(e&4)!==0,_=!g&&n==="scroll",f=g?d!==null?d+"Capture":null:d;g=[];for(var m=c,S;m!==null;){S=m;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,f!==null&&(M=ol(m,f),M!=null&&g.push(pl(m,M,S)))),_)break;m=m.return}0<g.length&&(d=new p(d,x,null,t,u),h.push({event:d,listeners:g}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==Hf&&(x=t.relatedTarget||t.fromElement)&&(Ns(x)||x[Ar]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(x=t.relatedTarget||t.toElement,p=c,x=x?Ns(x):null,x!==null&&(_=Js(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(p=null,x=c),p!==x)){if(g=yg,M="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(g=Mg,M="onPointerLeave",f="onPointerEnter",m="pointer"),_=p==null?d:wa(p),S=x==null?d:wa(x),d=new g(M,m+"leave",p,t,u),d.target=_,d.relatedTarget=S,M=null,Ns(u)===c&&(g=new g(f,m+"enter",x,t,u),g.target=S,g.relatedTarget=_,M=g),_=M,p&&x)t:{for(g=p,f=x,m=0,S=g;S;S=ia(S))m++;for(S=0,M=f;M;M=ia(M))S++;for(;0<m-S;)g=ia(g),m--;for(;0<S-m;)f=ia(f),S--;for(;m--;){if(g===f||f!==null&&g===f.alternate)break t;g=ia(g),f=ia(f)}g=null}else g=null;p!==null&&Dg(h,d,p,g,!1),x!==null&&_!==null&&Dg(h,_,x,g,!0)}}e:{if(d=c?wa(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=v1;else if(Tg(d))if(Ov)w=M1;else{w=y1;var A=x1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=S1);if(w&&(w=w(n,c))){Uv(h,w,t,u);break e}A&&A(n,d,c),n==="focusout"&&(A=d._wrapperState)&&A.controlled&&d.type==="number"&&Of(d,"number",d.value)}switch(A=c?wa(c):window,n){case"focusin":(Tg(A)||A.contentEditable==="true")&&(Ma=A,qf=c,Ko=null);break;case"focusout":Ko=qf=Ma=null;break;case"mousedown":$f=!0;break;case"contextmenu":case"mouseup":case"dragend":$f=!1,Pg(h,t,u);break;case"selectionchange":if(T1)break;case"keydown":case"keyup":Pg(h,t,u)}var v;if(Hp)e:{switch(n){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Sa?Dv(n,t)&&(E="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(E="onCompositionStart");E&&(Nv&&t.locale!=="ko"&&(Sa||E!=="onCompositionStart"?E==="onCompositionEnd"&&Sa&&(v=Lv()):(jr=u,kp="value"in jr?jr.value:jr.textContent,Sa=!0)),A=mu(c,E),0<A.length&&(E=new Sg(E,n,null,t,u),h.push({event:E,listeners:A}),v?E.data=v:(v=Iv(t),v!==null&&(E.data=v)))),(v=h1?p1(n,t):m1(n,t))&&(c=mu(c,"onBeforeInput"),0<c.length&&(u=new Sg("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=v))}Xv(h,e)})}function pl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function mu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ol(n,t),s!=null&&i.unshift(pl(n,s,r)),s=ol(n,e),s!=null&&i.push(pl(n,s,r))),n=n.return}return i}function ia(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Dg(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=ol(t,s),l!=null&&a.unshift(pl(t,l,o))):r||(l=ol(t,s),l!=null&&a.push(pl(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var C1=/\r\n?/g,P1=/\u0000|\uFFFD/g;function Ig(n){return(typeof n=="string"?n:""+n).replace(C1,`
`).replace(P1,"")}function cc(n,e,t){if(e=Ig(e),Ig(n)!==e&&t)throw Error(fe(425))}function gu(){}var Kf=null,Zf=null;function Qf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Jf=typeof setTimeout=="function"?setTimeout:void 0,L1=typeof clearTimeout=="function"?clearTimeout:void 0,Ug=typeof Promise=="function"?Promise:void 0,N1=typeof queueMicrotask=="function"?queueMicrotask:typeof Ug<"u"?function(n){return Ug.resolve(null).then(n).catch(D1)}:Jf;function D1(n){setTimeout(function(){throw n})}function Dd(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ul(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ul(e)}function ts(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Og(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var fo=Math.random().toString(36).slice(2),$i="__reactFiber$"+fo,ml="__reactProps$"+fo,Ar="__reactContainer$"+fo,eh="__reactEvents$"+fo,I1="__reactListeners$"+fo,U1="__reactHandles$"+fo;function Ns(n){var e=n[$i];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Ar]||t[$i]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Og(n);n!==null;){if(t=n[$i])return t;n=Og(n)}return e}n=t,t=n.parentNode}return null}function Bl(n){return n=n[$i]||n[Ar],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function wa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(fe(33))}function ed(n){return n[ml]||null}var th=[],Ta=-1;function _s(n){return{current:n}}function bt(n){0>Ta||(n.current=th[Ta],th[Ta]=null,Ta--)}function wt(n,e){Ta++,th[Ta]=n.current,n.current=e}var cs={},Pn=_s(cs),Wn=_s(!1),Ws=cs;function qa(n,e){var t=n.type.contextTypes;if(!t)return cs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function jn(n){return n=n.childContextTypes,n!=null}function _u(){bt(Wn),bt(Pn)}function Fg(n,e,t){if(Pn.current!==cs)throw Error(fe(168));wt(Pn,e),wt(Wn,t)}function qv(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(fe(108,xM(n)||"Unknown",r));return Ht({},t,i)}function vu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cs,Ws=Pn.current,wt(Pn,n),wt(Wn,Wn.current),!0}function kg(n,e,t){var i=n.stateNode;if(!i)throw Error(fe(169));t?(n=qv(n,e,Ws),i.__reactInternalMemoizedMergedChildContext=n,bt(Wn),bt(Pn),wt(Pn,n)):bt(Wn),wt(Wn,t)}var mr=null,td=!1,Id=!1;function $v(n){mr===null?mr=[n]:mr.push(n)}function O1(n){td=!0,$v(n)}function vs(){if(!Id&&mr!==null){Id=!0;var n=0,e=_t;try{var t=mr;for(_t=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}mr=null,td=!1}catch(r){throw mr!==null&&(mr=mr.slice(n+1)),yv(Ip,vs),r}finally{_t=e,Id=!1}}return null}var Aa=[],ba=0,xu=null,yu=0,xi=[],yi=0,js=null,xr=1,yr="";function Cs(n,e){Aa[ba++]=yu,Aa[ba++]=xu,xu=n,yu=e}function Kv(n,e,t){xi[yi++]=xr,xi[yi++]=yr,xi[yi++]=js,js=n;var i=xr;n=yr;var r=32-ki(i)-1;i&=~(1<<r),t+=1;var s=32-ki(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,xr=1<<32-ki(e)+r|t<<r|i,yr=s+n}else xr=1<<s|t<<r|i,yr=n}function Vp(n){n.return!==null&&(Cs(n,1),Kv(n,1,0))}function Wp(n){for(;n===xu;)xu=Aa[--ba],Aa[ba]=null,yu=Aa[--ba],Aa[ba]=null;for(;n===js;)js=xi[--yi],xi[yi]=null,yr=xi[--yi],xi[yi]=null,xr=xi[--yi],xi[yi]=null}var ui=null,oi=null,Lt=!1,Ui=null;function Zv(n,e){var t=Mi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function zg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ui=n,oi=ts(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ui=n,oi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=js!==null?{id:xr,overflow:yr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Mi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ui=n,oi=null,!0):!1;default:return!1}}function nh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ih(n){if(Lt){var e=oi;if(e){var t=e;if(!zg(n,e)){if(nh(n))throw Error(fe(418));e=ts(t.nextSibling);var i=ui;e&&zg(n,e)?Zv(i,t):(n.flags=n.flags&-4097|2,Lt=!1,ui=n)}}else{if(nh(n))throw Error(fe(418));n.flags=n.flags&-4097|2,Lt=!1,ui=n}}}function Bg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ui=n}function uc(n){if(n!==ui)return!1;if(!Lt)return Bg(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Qf(n.type,n.memoizedProps)),e&&(e=oi)){if(nh(n))throw Qv(),Error(fe(418));for(;e;)Zv(n,e),e=ts(e.nextSibling)}if(Bg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(fe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){oi=ts(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}oi=null}}else oi=ui?ts(n.stateNode.nextSibling):null;return!0}function Qv(){for(var n=oi;n;)n=ts(n.nextSibling)}function $a(){oi=ui=null,Lt=!1}function jp(n){Ui===null?Ui=[n]:Ui.push(n)}var F1=Lr.ReactCurrentBatchConfig;function Co(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(fe(309));var i=t.stateNode}if(!i)throw Error(fe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(fe(284));if(!t._owner)throw Error(fe(290,n))}return n}function dc(n,e){throw n=Object.prototype.toString.call(e),Error(fe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Hg(n){var e=n._init;return e(n._payload)}function Jv(n){function e(f,m){if(n){var S=f.deletions;S===null?(f.deletions=[m],f.flags|=16):S.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=ss(f,m),f.index=0,f.sibling=null,f}function s(f,m,S){return f.index=S,n?(S=f.alternate,S!==null?(S=S.index,S<m?(f.flags|=2,m):S):(f.flags|=2,m)):(f.flags|=1048576,m)}function a(f){return n&&f.alternate===null&&(f.flags|=2),f}function o(f,m,S,M){return m===null||m.tag!==6?(m=Hd(S,f.mode,M),m.return=f,m):(m=r(m,S),m.return=f,m)}function l(f,m,S,M){var w=S.type;return w===ya?u(f,m,S.props.children,M,S.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Br&&Hg(w)===m.type)?(M=r(m,S.props),M.ref=Co(f,m,S),M.return=f,M):(M=Zc(S.type,S.key,S.props,null,f.mode,M),M.ref=Co(f,m,S),M.return=f,M)}function c(f,m,S,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Gd(S,f.mode,M),m.return=f,m):(m=r(m,S.children||[]),m.return=f,m)}function u(f,m,S,M,w){return m===null||m.tag!==7?(m=Fs(S,f.mode,M,w),m.return=f,m):(m=r(m,S),m.return=f,m)}function h(f,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Hd(""+m,f.mode,S),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ec:return S=Zc(m.type,m.key,m.props,null,f.mode,S),S.ref=Co(f,null,m),S.return=f,S;case xa:return m=Gd(m,f.mode,S),m.return=f,m;case Br:var M=m._init;return h(f,M(m._payload),S)}if(zo(m)||wo(m))return m=Fs(m,f.mode,S,null),m.return=f,m;dc(f,m)}return null}function d(f,m,S,M){var w=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:o(f,m,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ec:return S.key===w?l(f,m,S,M):null;case xa:return S.key===w?c(f,m,S,M):null;case Br:return w=S._init,d(f,m,w(S._payload),M)}if(zo(S)||wo(S))return w!==null?null:u(f,m,S,M,null);dc(f,S)}return null}function p(f,m,S,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(S)||null,o(m,f,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ec:return f=f.get(M.key===null?S:M.key)||null,l(m,f,M,w);case xa:return f=f.get(M.key===null?S:M.key)||null,c(m,f,M,w);case Br:var A=M._init;return p(f,m,S,A(M._payload),w)}if(zo(M)||wo(M))return f=f.get(S)||null,u(m,f,M,w,null);dc(m,M)}return null}function x(f,m,S,M){for(var w=null,A=null,v=m,E=m=0,P=null;v!==null&&E<S.length;E++){v.index>E?(P=v,v=null):P=v.sibling;var R=d(f,v,S[E],M);if(R===null){v===null&&(v=P);break}n&&v&&R.alternate===null&&e(f,v),m=s(R,m,E),A===null?w=R:A.sibling=R,A=R,v=P}if(E===S.length)return t(f,v),Lt&&Cs(f,E),w;if(v===null){for(;E<S.length;E++)v=h(f,S[E],M),v!==null&&(m=s(v,m,E),A===null?w=v:A.sibling=v,A=v);return Lt&&Cs(f,E),w}for(v=i(f,v);E<S.length;E++)P=p(v,f,E,S[E],M),P!==null&&(n&&P.alternate!==null&&v.delete(P.key===null?E:P.key),m=s(P,m,E),A===null?w=P:A.sibling=P,A=P);return n&&v.forEach(function(U){return e(f,U)}),Lt&&Cs(f,E),w}function g(f,m,S,M){var w=wo(S);if(typeof w!="function")throw Error(fe(150));if(S=w.call(S),S==null)throw Error(fe(151));for(var A=w=null,v=m,E=m=0,P=null,R=S.next();v!==null&&!R.done;E++,R=S.next()){v.index>E?(P=v,v=null):P=v.sibling;var U=d(f,v,R.value,M);if(U===null){v===null&&(v=P);break}n&&v&&U.alternate===null&&e(f,v),m=s(U,m,E),A===null?w=U:A.sibling=U,A=U,v=P}if(R.done)return t(f,v),Lt&&Cs(f,E),w;if(v===null){for(;!R.done;E++,R=S.next())R=h(f,R.value,M),R!==null&&(m=s(R,m,E),A===null?w=R:A.sibling=R,A=R);return Lt&&Cs(f,E),w}for(v=i(f,v);!R.done;E++,R=S.next())R=p(v,f,E,R.value,M),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?E:R.key),m=s(R,m,E),A===null?w=R:A.sibling=R,A=R);return n&&v.forEach(function(k){return e(f,k)}),Lt&&Cs(f,E),w}function _(f,m,S,M){if(typeof S=="object"&&S!==null&&S.type===ya&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case ec:e:{for(var w=S.key,A=m;A!==null;){if(A.key===w){if(w=S.type,w===ya){if(A.tag===7){t(f,A.sibling),m=r(A,S.props.children),m.return=f,f=m;break e}}else if(A.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Br&&Hg(w)===A.type){t(f,A.sibling),m=r(A,S.props),m.ref=Co(f,A,S),m.return=f,f=m;break e}t(f,A);break}else e(f,A);A=A.sibling}S.type===ya?(m=Fs(S.props.children,f.mode,M,S.key),m.return=f,f=m):(M=Zc(S.type,S.key,S.props,null,f.mode,M),M.ref=Co(f,m,S),M.return=f,f=M)}return a(f);case xa:e:{for(A=S.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){t(f,m.sibling),m=r(m,S.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=Gd(S,f.mode,M),m.return=f,f=m}return a(f);case Br:return A=S._init,_(f,m,A(S._payload),M)}if(zo(S))return x(f,m,S,M);if(wo(S))return g(f,m,S,M);dc(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,S),m.return=f,f=m):(t(f,m),m=Hd(S,f.mode,M),m.return=f,f=m),a(f)):t(f,m)}return _}var Ka=Jv(!0),ex=Jv(!1),Su=_s(null),Mu=null,Ra=null,Xp=null;function Yp(){Xp=Ra=Mu=null}function qp(n){var e=Su.current;bt(Su),n._currentValue=e}function rh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ka(n,e){Mu=n,Xp=Ra=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Gn=!0),n.firstContext=null)}function Ai(n){var e=n._currentValue;if(Xp!==n)if(n={context:n,memoizedValue:e,next:null},Ra===null){if(Mu===null)throw Error(fe(308));Ra=n,Mu.dependencies={lanes:0,firstContext:n}}else Ra=Ra.next=n;return e}var Ds=null;function $p(n){Ds===null?Ds=[n]:Ds.push(n)}function tx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,$p(e)):(t.next=r.next,r.next=t),e.interleaved=t,br(n,i)}function br(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Hr=!1;function Kp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Mr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ns(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,br(n,t)}return r=i.interleaved,r===null?(e.next=e,$p(i)):(e.next=r.next,r.next=e),i.interleaved=e,br(n,t)}function jc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Up(n,t)}}function Gg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Eu(n,e,t,i){var r=n.updateQueue;Hr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,u=c=l=null,o=s;do{var d=o.lane,p=o.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=n,g=o;switch(d=e,p=t,g.tag){case 1:if(x=g.payload,typeof x=="function"){h=x.call(p,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=g.payload,d=typeof x=="function"?x.call(p,h,d):x,d==null)break e;h=Ht({},h,d);break e;case 2:Hr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else p={eventTime:p,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ys|=a,n.lanes=a,n.memoizedState=h}}function Vg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(fe(191,r));r.call(i)}}}var Hl={},nr=_s(Hl),gl=_s(Hl),_l=_s(Hl);function Is(n){if(n===Hl)throw Error(fe(174));return n}function Zp(n,e){switch(wt(_l,e),wt(gl,n),wt(nr,Hl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=kf(e,n)}bt(nr),wt(nr,e)}function Za(){bt(nr),bt(gl),bt(_l)}function ix(n){Is(_l.current);var e=Is(nr.current),t=kf(e,n.type);e!==t&&(wt(gl,n),wt(nr,t))}function Qp(n){gl.current===n&&(bt(nr),bt(gl))}var Ot=_s(0);function wu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ud=[];function Jp(){for(var n=0;n<Ud.length;n++)Ud[n]._workInProgressVersionPrimary=null;Ud.length=0}var Xc=Lr.ReactCurrentDispatcher,Od=Lr.ReactCurrentBatchConfig,Xs=0,Bt=null,rn=null,un=null,Tu=!1,Zo=!1,vl=0,k1=0;function yn(){throw Error(fe(321))}function em(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Bi(n[t],e[t]))return!1;return!0}function tm(n,e,t,i,r,s){if(Xs=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xc.current=n===null||n.memoizedState===null?G1:V1,n=t(i,r),Zo){s=0;do{if(Zo=!1,vl=0,25<=s)throw Error(fe(301));s+=1,un=rn=null,e.updateQueue=null,Xc.current=W1,n=t(i,r)}while(Zo)}if(Xc.current=Au,e=rn!==null&&rn.next!==null,Xs=0,un=rn=Bt=null,Tu=!1,e)throw Error(fe(300));return n}function nm(){var n=vl!==0;return vl=0,n}function Xi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Bt.memoizedState=un=n:un=un.next=n,un}function bi(){if(rn===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var e=un===null?Bt.memoizedState:un.next;if(e!==null)un=e,rn=n;else{if(n===null)throw Error(fe(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},un===null?Bt.memoizedState=un=n:un=un.next=n}return un}function xl(n,e){return typeof e=="function"?e(n):e}function Fd(n){var e=bi(),t=e.queue;if(t===null)throw Error(fe(311));t.lastRenderedReducer=n;var i=rn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((Xs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Bt.lanes|=u,Ys|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Bi(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,Ys|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function kd(n){var e=bi(),t=e.queue;if(t===null)throw Error(fe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Bi(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function rx(){}function sx(n,e){var t=Bt,i=bi(),r=e(),s=!Bi(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,im(lx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||un!==null&&un.memoizedState.tag&1){if(t.flags|=2048,yl(9,ox.bind(null,t,i,r,e),void 0,null),dn===null)throw Error(fe(349));Xs&30||ax(t,e,r)}return r}function ax(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function ox(n,e,t,i){e.value=t,e.getSnapshot=i,cx(e)&&ux(n)}function lx(n,e,t){return t(function(){cx(e)&&ux(n)})}function cx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Bi(n,t)}catch{return!0}}function ux(n){var e=br(n,1);e!==null&&zi(e,n,1,-1)}function Wg(n){var e=Xi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xl,lastRenderedState:n},e.queue=n,n=n.dispatch=H1.bind(null,Bt,n),[e.memoizedState,n]}function yl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function dx(){return bi().memoizedState}function Yc(n,e,t,i){var r=Xi();Bt.flags|=n,r.memoizedState=yl(1|e,t,void 0,i===void 0?null:i)}function nd(n,e,t,i){var r=bi();i=i===void 0?null:i;var s=void 0;if(rn!==null){var a=rn.memoizedState;if(s=a.destroy,i!==null&&em(i,a.deps)){r.memoizedState=yl(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=yl(1|e,t,s,i)}function jg(n,e){return Yc(8390656,8,n,e)}function im(n,e){return nd(2048,8,n,e)}function fx(n,e){return nd(4,2,n,e)}function hx(n,e){return nd(4,4,n,e)}function px(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function mx(n,e,t){return t=t!=null?t.concat([n]):null,nd(4,4,px.bind(null,e,n),t)}function rm(){}function gx(n,e){var t=bi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&em(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function _x(n,e){var t=bi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&em(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function vx(n,e,t){return Xs&21?(Bi(t,e)||(t=Ev(),Bt.lanes|=t,Ys|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=t)}function z1(n,e){var t=_t;_t=t!==0&&4>t?t:4,n(!0);var i=Od.transition;Od.transition={};try{n(!1),e()}finally{_t=t,Od.transition=i}}function xx(){return bi().memoizedState}function B1(n,e,t){var i=rs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},yx(n))Sx(e,t);else if(t=tx(n,e,t,i),t!==null){var r=Dn();zi(t,n,i,r),Mx(t,e,i)}}function H1(n,e,t){var i=rs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(yx(n))Sx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Bi(o,a)){var l=e.interleaved;l===null?(r.next=r,$p(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=tx(n,e,r,i),t!==null&&(r=Dn(),zi(t,n,i,r),Mx(t,e,i))}}function yx(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function Sx(n,e){Zo=Tu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Mx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Up(n,t)}}var Au={readContext:Ai,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},G1={readContext:Ai,useCallback:function(n,e){return Xi().memoizedState=[n,e===void 0?null:e],n},useContext:Ai,useEffect:jg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Yc(4194308,4,px.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Yc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Yc(4,2,n,e)},useMemo:function(n,e){var t=Xi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Xi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=B1.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Xi();return n={current:n},e.memoizedState=n},useState:Wg,useDebugValue:rm,useDeferredValue:function(n){return Xi().memoizedState=n},useTransition:function(){var n=Wg(!1),e=n[0];return n=z1.bind(null,n[1]),Xi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Xi();if(Lt){if(t===void 0)throw Error(fe(407));t=t()}else{if(t=e(),dn===null)throw Error(fe(349));Xs&30||ax(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,jg(lx.bind(null,i,s,n),[n]),i.flags|=2048,yl(9,ox.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Xi(),e=dn.identifierPrefix;if(Lt){var t=yr,i=xr;t=(i&~(1<<32-ki(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=vl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=k1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},V1={readContext:Ai,useCallback:gx,useContext:Ai,useEffect:im,useImperativeHandle:mx,useInsertionEffect:fx,useLayoutEffect:hx,useMemo:_x,useReducer:Fd,useRef:dx,useState:function(){return Fd(xl)},useDebugValue:rm,useDeferredValue:function(n){var e=bi();return vx(e,rn.memoizedState,n)},useTransition:function(){var n=Fd(xl)[0],e=bi().memoizedState;return[n,e]},useMutableSource:rx,useSyncExternalStore:sx,useId:xx,unstable_isNewReconciler:!1},W1={readContext:Ai,useCallback:gx,useContext:Ai,useEffect:im,useImperativeHandle:mx,useInsertionEffect:fx,useLayoutEffect:hx,useMemo:_x,useReducer:kd,useRef:dx,useState:function(){return kd(xl)},useDebugValue:rm,useDeferredValue:function(n){var e=bi();return rn===null?e.memoizedState=n:vx(e,rn.memoizedState,n)},useTransition:function(){var n=kd(xl)[0],e=bi().memoizedState;return[n,e]},useMutableSource:rx,useSyncExternalStore:sx,useId:xx,unstable_isNewReconciler:!1};function Di(n,e){if(n&&n.defaultProps){e=Ht({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function sh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ht({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var id={isMounted:function(n){return(n=n._reactInternals)?Js(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=rs(n),s=Mr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ns(n,s,r),e!==null&&(zi(e,n,r,i),jc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Dn(),r=rs(n),s=Mr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ns(n,s,r),e!==null&&(zi(e,n,r,i),jc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Dn(),i=rs(n),r=Mr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ns(n,r,i),e!==null&&(zi(e,n,i,t),jc(e,n,i))}};function Xg(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!fl(t,i)||!fl(r,s):!0}function Ex(n,e,t){var i=!1,r=cs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ai(s):(r=jn(e)?Ws:Pn.current,i=e.contextTypes,s=(i=i!=null)?qa(n,r):cs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=id,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Yg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&id.enqueueReplaceState(e,e.state,null)}function ah(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Kp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ai(s):(s=jn(e)?Ws:Pn.current,r.context=qa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&id.enqueueReplaceState(r,r.state,null),Eu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Qa(n,e){try{var t="",i=e;do t+=vM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function zd(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function oh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var j1=typeof WeakMap=="function"?WeakMap:Map;function wx(n,e,t){t=Mr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ru||(Ru=!0,_h=i),oh(n,e)},t}function Tx(n,e,t){t=Mr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){oh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){oh(n,e),typeof i!="function"&&(is===null?is=new Set([this]):is.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function qg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new j1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=sE.bind(null,n,e,t),e.then(n,n))}function $g(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Kg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Mr(-1,1),e.tag=2,ns(t,e,1))),t.lanes|=1),n)}var X1=Lr.ReactCurrentOwner,Gn=!1;function Nn(n,e,t,i){e.child=n===null?ex(e,null,t,i):Ka(e,n.child,t,i)}function Zg(n,e,t,i,r){t=t.render;var s=e.ref;return ka(e,r),i=tm(n,e,t,i,s,r),t=nm(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Rr(n,e,r)):(Lt&&t&&Vp(e),e.flags|=1,Nn(n,e,i,r),e.child)}function Qg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!fm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ax(n,e,s,i,r)):(n=Zc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:fl,t(a,i)&&n.ref===e.ref)return Rr(n,e,r)}return e.flags|=1,n=ss(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ax(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(fl(s,i)&&n.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Gn=!0);else return e.lanes=n.lanes,Rr(n,e,r)}return lh(n,e,t,i,r)}function bx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(Pa,ii),ii|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,wt(Pa,ii),ii|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,wt(Pa,ii),ii|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,wt(Pa,ii),ii|=i;return Nn(n,e,r,t),e.child}function Rx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function lh(n,e,t,i,r){var s=jn(t)?Ws:Pn.current;return s=qa(e,s),ka(e,r),t=tm(n,e,t,i,s,r),i=nm(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Rr(n,e,r)):(Lt&&i&&Vp(e),e.flags|=1,Nn(n,e,t,r),e.child)}function Jg(n,e,t,i,r){if(jn(t)){var s=!0;vu(e)}else s=!1;if(ka(e,r),e.stateNode===null)qc(n,e),Ex(e,t,i),ah(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ai(c):(c=jn(t)?Ws:Pn.current,c=qa(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Yg(e,a,i,c),Hr=!1;var d=e.memoizedState;a.state=d,Eu(e,i,a,r),l=e.memoizedState,o!==i||d!==l||Wn.current||Hr?(typeof u=="function"&&(sh(e,t,u,i),l=e.memoizedState),(o=Hr||Xg(e,t,o,i,d,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,nx(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:Di(e.type,o),a.props=c,h=e.pendingProps,d=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ai(l):(l=jn(t)?Ws:Pn.current,l=qa(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||d!==l)&&Yg(e,a,i,l),Hr=!1,d=e.memoizedState,a.state=d,Eu(e,i,a,r);var x=e.memoizedState;o!==h||d!==x||Wn.current||Hr?(typeof p=="function"&&(sh(e,t,p,i),x=e.memoizedState),(c=Hr||Xg(e,t,c,i,d,x,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,x,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,x,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),a.props=i,a.state=x,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return ch(n,e,t,i,s,r)}function ch(n,e,t,i,r,s){Rx(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&kg(e,t,!1),Rr(n,e,s);i=e.stateNode,X1.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Ka(e,n.child,null,s),e.child=Ka(e,null,o,s)):Nn(n,e,o,s),e.memoizedState=i.state,r&&kg(e,t,!0),e.child}function Cx(n){var e=n.stateNode;e.pendingContext?Fg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Fg(n,e.context,!1),Zp(n,e.containerInfo)}function e_(n,e,t,i,r){return $a(),jp(r),e.flags|=256,Nn(n,e,t,i),e.child}var uh={dehydrated:null,treeContext:null,retryLane:0};function dh(n){return{baseLanes:n,cachePool:null,transitions:null}}function Px(n,e,t){var i=e.pendingProps,r=Ot.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),wt(Ot,r&1),n===null)return ih(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=ad(a,i,0,null),n=Fs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=dh(t),e.memoizedState=uh,n):sm(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return Y1(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ss(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=ss(o,s):(s=Fs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?dh(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=uh,i}return s=n.child,n=s.sibling,i=ss(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function sm(n,e){return e=ad({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function fc(n,e,t,i){return i!==null&&jp(i),Ka(e,n.child,null,t),n=sm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Y1(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=zd(Error(fe(422))),fc(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ad({mode:"visible",children:i.children},r,0,null),s=Fs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ka(e,n.child,null,a),e.child.memoizedState=dh(a),e.memoizedState=uh,s);if(!(e.mode&1))return fc(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(fe(419)),i=zd(s,i,void 0),fc(n,e,a,i)}if(o=(a&n.childLanes)!==0,Gn||o){if(i=dn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,br(n,r),zi(i,n,r,-1))}return dm(),i=zd(Error(fe(421))),fc(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=aE.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,oi=ts(r.nextSibling),ui=e,Lt=!0,Ui=null,n!==null&&(xi[yi++]=xr,xi[yi++]=yr,xi[yi++]=js,xr=n.id,yr=n.overflow,js=e),e=sm(e,i.children),e.flags|=4096,e)}function t_(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),rh(n.return,e,t)}function Bd(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Lx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(n,e,i.children,t),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&t_(n,t,e);else if(n.tag===19)t_(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(wt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&wu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Bd(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&wu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Bd(e,!0,t,null,s);break;case"together":Bd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function qc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Rr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ys|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(fe(153));if(e.child!==null){for(n=e.child,t=ss(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ss(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function q1(n,e,t){switch(e.tag){case 3:Cx(e),$a();break;case 5:ix(e);break;case 1:jn(e.type)&&vu(e);break;case 4:Zp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(Su,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Ot,Ot.current&1),e.flags|=128,null):t&e.child.childLanes?Px(n,e,t):(wt(Ot,Ot.current&1),n=Rr(n,e,t),n!==null?n.sibling:null);wt(Ot,Ot.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Lx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,bx(n,e,t)}return Rr(n,e,t)}var Nx,fh,Dx,Ix;Nx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};fh=function(){};Dx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Is(nr.current);var s=null;switch(t){case"input":r=If(n,r),i=If(n,i),s=[];break;case"select":r=Ht({},r,{value:void 0}),i=Ht({},i,{value:void 0}),s=[];break;case"textarea":r=Ff(n,r),i=Ff(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=gu)}zf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(sl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(sl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Tt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Ix=function(n,e,t,i){t!==i&&(e.flags|=4)};function Po(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Sn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function $1(n,e,t){var i=e.pendingProps;switch(Wp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(e),null;case 1:return jn(e.type)&&_u(),Sn(e),null;case 3:return i=e.stateNode,Za(),bt(Wn),bt(Pn),Jp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(uc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ui!==null&&(yh(Ui),Ui=null))),fh(n,e),Sn(e),null;case 5:Qp(e);var r=Is(_l.current);if(t=e.type,n!==null&&e.stateNode!=null)Dx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(fe(166));return Sn(e),null}if(n=Is(nr.current),uc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[$i]=e,i[ml]=s,n=(e.mode&1)!==0,t){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<Ho.length;r++)Tt(Ho[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":ug(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":fg(i,s),Tt("invalid",i)}zf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&cc(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&cc(i.textContent,o,n),r=["children",""+o]):sl.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Tt("scroll",i)}switch(t){case"input":tc(i),dg(i,s,!0);break;case"textarea":tc(i),hg(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=gu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=lv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[$i]=e,n[ml]=i,Nx(n,e,!1,!1),e.stateNode=n;e:{switch(a=Bf(t,i),t){case"dialog":Tt("cancel",n),Tt("close",n),r=i;break;case"iframe":case"object":case"embed":Tt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ho.length;r++)Tt(Ho[r],n);r=i;break;case"source":Tt("error",n),r=i;break;case"img":case"image":case"link":Tt("error",n),Tt("load",n),r=i;break;case"details":Tt("toggle",n),r=i;break;case"input":ug(n,i),r=If(n,i),Tt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ht({},i,{value:void 0}),Tt("invalid",n);break;case"textarea":fg(n,i),r=Ff(n,i),Tt("invalid",n);break;default:r=i}zf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?dv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&cv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&al(n,l):typeof l=="number"&&al(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(sl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",n):l!=null&&Cp(n,s,l,a))}switch(t){case"input":tc(n),dg(n,i,!1);break;case"textarea":tc(n),hg(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ls(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ia(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ia(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=gu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Sn(e),null;case 6:if(n&&e.stateNode!=null)Ix(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(fe(166));if(t=Is(_l.current),Is(nr.current),uc(e)){if(i=e.stateNode,t=e.memoizedProps,i[$i]=e,(s=i.nodeValue!==t)&&(n=ui,n!==null))switch(n.tag){case 3:cc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&cc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[$i]=e,e.stateNode=i}return Sn(e),null;case 13:if(bt(Ot),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&oi!==null&&e.mode&1&&!(e.flags&128))Qv(),$a(),e.flags|=98560,s=!1;else if(s=uc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(fe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(fe(317));s[$i]=e}else $a(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Sn(e),s=!1}else Ui!==null&&(yh(Ui),Ui=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ot.current&1?sn===0&&(sn=3):dm())),e.updateQueue!==null&&(e.flags|=4),Sn(e),null);case 4:return Za(),fh(n,e),n===null&&hl(e.stateNode.containerInfo),Sn(e),null;case 10:return qp(e.type._context),Sn(e),null;case 17:return jn(e.type)&&_u(),Sn(e),null;case 19:if(bt(Ot),s=e.memoizedState,s===null)return Sn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Po(s,!1);else{if(sn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=wu(n),a!==null){for(e.flags|=128,Po(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return wt(Ot,Ot.current&1|2),e.child}n=n.sibling}s.tail!==null&&$t()>Ja&&(e.flags|=128,i=!0,Po(s,!1),e.lanes=4194304)}else{if(!i)if(n=wu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Po(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Lt)return Sn(e),null}else 2*$t()-s.renderingStartTime>Ja&&t!==1073741824&&(e.flags|=128,i=!0,Po(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=$t(),e.sibling=null,t=Ot.current,wt(Ot,i?t&1|2:t&1),e):(Sn(e),null);case 22:case 23:return um(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ii&1073741824&&(Sn(e),e.subtreeFlags&6&&(e.flags|=8192)):Sn(e),null;case 24:return null;case 25:return null}throw Error(fe(156,e.tag))}function K1(n,e){switch(Wp(e),e.tag){case 1:return jn(e.type)&&_u(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Za(),bt(Wn),bt(Pn),Jp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Qp(e),null;case 13:if(bt(Ot),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(fe(340));$a()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(Ot),null;case 4:return Za(),null;case 10:return qp(e.type._context),null;case 22:case 23:return um(),null;case 24:return null;default:return null}}var hc=!1,An=!1,Z1=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function Ca(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Wt(n,e,i)}else t.current=null}function hh(n,e,t){try{t()}catch(i){Wt(n,e,i)}}var n_=!1;function Q1(n,e){if(Kf=hu,n=zv(),Gp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++c===r&&(o=a),d===s&&++u===i&&(l=a),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Zf={focusedElem:n,selectionRange:t},hu=!1,Ce=e;Ce!==null;)if(e=Ce,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ce=n;else for(;Ce!==null;){e=Ce;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var g=x.memoizedProps,_=x.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?g:Di(e.type,g),_);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(fe(163))}}catch(M){Wt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}return x=n_,n_=!1,x}function Qo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&hh(e,t,s)}r=r.next}while(r!==i)}}function rd(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ph(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ux(n){var e=n.alternate;e!==null&&(n.alternate=null,Ux(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[$i],delete e[ml],delete e[eh],delete e[I1],delete e[U1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ox(n){return n.tag===5||n.tag===3||n.tag===4}function i_(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ox(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function mh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=gu));else if(i!==4&&(n=n.child,n!==null))for(mh(n,e,t),n=n.sibling;n!==null;)mh(n,e,t),n=n.sibling}function gh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(gh(n,e,t),n=n.sibling;n!==null;)gh(n,e,t),n=n.sibling}var pn=null,Ii=!1;function Ir(n,e,t){for(t=t.child;t!==null;)Fx(n,e,t),t=t.sibling}function Fx(n,e,t){if(tr&&typeof tr.onCommitFiberUnmount=="function")try{tr.onCommitFiberUnmount(Ku,t)}catch{}switch(t.tag){case 5:An||Ca(t,e);case 6:var i=pn,r=Ii;pn=null,Ir(n,e,t),pn=i,Ii=r,pn!==null&&(Ii?(n=pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):pn.removeChild(t.stateNode));break;case 18:pn!==null&&(Ii?(n=pn,t=t.stateNode,n.nodeType===8?Dd(n.parentNode,t):n.nodeType===1&&Dd(n,t),ul(n)):Dd(pn,t.stateNode));break;case 4:i=pn,r=Ii,pn=t.stateNode.containerInfo,Ii=!0,Ir(n,e,t),pn=i,Ii=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&hh(t,e,a),r=r.next}while(r!==i)}Ir(n,e,t);break;case 1:if(!An&&(Ca(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Wt(t,e,o)}Ir(n,e,t);break;case 21:Ir(n,e,t);break;case 22:t.mode&1?(An=(i=An)||t.memoizedState!==null,Ir(n,e,t),An=i):Ir(n,e,t);break;default:Ir(n,e,t)}}function r_(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Z1),e.forEach(function(i){var r=oE.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ci(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:pn=o.stateNode,Ii=!1;break e;case 3:pn=o.stateNode.containerInfo,Ii=!0;break e;case 4:pn=o.stateNode.containerInfo,Ii=!0;break e}o=o.return}if(pn===null)throw Error(fe(160));Fx(s,a,r),pn=null,Ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Wt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)kx(e,n),e=e.sibling}function kx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ci(e,n),Vi(n),i&4){try{Qo(3,n,n.return),rd(3,n)}catch(g){Wt(n,n.return,g)}try{Qo(5,n,n.return)}catch(g){Wt(n,n.return,g)}}break;case 1:Ci(e,n),Vi(n),i&512&&t!==null&&Ca(t,t.return);break;case 5:if(Ci(e,n),Vi(n),i&512&&t!==null&&Ca(t,t.return),n.flags&32){var r=n.stateNode;try{al(r,"")}catch(g){Wt(n,n.return,g)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&av(r,s),Bf(o,a);var c=Bf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],h=l[a+1];u==="style"?dv(r,h):u==="dangerouslySetInnerHTML"?cv(r,h):u==="children"?al(r,h):Cp(r,u,h,c)}switch(o){case"input":Uf(r,s);break;case"textarea":ov(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ia(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Ia(r,!!s.multiple,s.defaultValue,!0):Ia(r,!!s.multiple,s.multiple?[]:"",!1))}r[ml]=s}catch(g){Wt(n,n.return,g)}}break;case 6:if(Ci(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(fe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(g){Wt(n,n.return,g)}}break;case 3:if(Ci(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ul(e.containerInfo)}catch(g){Wt(n,n.return,g)}break;case 4:Ci(e,n),Vi(n);break;case 13:Ci(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(lm=$t())),i&4&&r_(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(An=(c=An)||u,Ci(e,n),An=c):Ci(e,n),Vi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ce=n,u=n.child;u!==null;){for(h=Ce=u;Ce!==null;){switch(d=Ce,p=d.child,d.tag){case 0:case 11:case 14:case 15:Qo(4,d,d.return);break;case 1:Ca(d,d.return);var x=d.stateNode;if(typeof x.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(g){Wt(i,t,g)}}break;case 5:Ca(d,d.return);break;case 22:if(d.memoizedState!==null){a_(h);continue}}p!==null?(p.return=d,Ce=p):a_(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=uv("display",a))}catch(g){Wt(n,n.return,g)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(g){Wt(n,n.return,g)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ci(e,n),Vi(n),i&4&&r_(n);break;case 21:break;default:Ci(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Ox(t)){var i=t;break e}t=t.return}throw Error(fe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(al(r,""),i.flags&=-33);var s=i_(n);gh(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=i_(n);mh(n,o,a);break;default:throw Error(fe(161))}}catch(l){Wt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function J1(n,e,t){Ce=n,zx(n)}function zx(n,e,t){for(var i=(n.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||hc;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||An;o=hc;var c=An;if(hc=a,(An=l)&&!c)for(Ce=r;Ce!==null;)a=Ce,l=a.child,a.tag===22&&a.memoizedState!==null?o_(r):l!==null?(l.return=a,Ce=l):o_(r);for(;s!==null;)Ce=s,zx(s),s=s.sibling;Ce=r,hc=o,An=c}s_(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):s_(n)}}function s_(n){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||rd(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Di(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Vg(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Vg(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ul(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(fe(163))}An||e.flags&512&&ph(e)}catch(d){Wt(e,e.return,d)}}if(e===n){Ce=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}}function a_(n){for(;Ce!==null;){var e=Ce;if(e===n){Ce=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ce=t;break}Ce=e.return}}function o_(n){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{rd(4,e)}catch(l){Wt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Wt(e,r,l)}}var s=e.return;try{ph(e)}catch(l){Wt(e,s,l)}break;case 5:var a=e.return;try{ph(e)}catch(l){Wt(e,a,l)}}}catch(l){Wt(e,e.return,l)}if(e===n){Ce=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ce=o;break}Ce=e.return}}var eE=Math.ceil,bu=Lr.ReactCurrentDispatcher,am=Lr.ReactCurrentOwner,Ti=Lr.ReactCurrentBatchConfig,ct=0,dn=null,Qt=null,gn=0,ii=0,Pa=_s(0),sn=0,Sl=null,Ys=0,sd=0,om=0,Jo=null,Bn=null,lm=0,Ja=1/0,hr=null,Ru=!1,_h=null,is=null,pc=!1,Xr=null,Cu=0,el=0,vh=null,$c=-1,Kc=0;function Dn(){return ct&6?$t():$c!==-1?$c:$c=$t()}function rs(n){return n.mode&1?ct&2&&gn!==0?gn&-gn:F1.transition!==null?(Kc===0&&(Kc=Ev()),Kc):(n=_t,n!==0||(n=window.event,n=n===void 0?16:Pv(n.type)),n):1}function zi(n,e,t,i){if(50<el)throw el=0,vh=null,Error(fe(185));kl(n,t,i),(!(ct&2)||n!==dn)&&(n===dn&&(!(ct&2)&&(sd|=t),sn===4&&Vr(n,gn)),Xn(n,i),t===1&&ct===0&&!(e.mode&1)&&(Ja=$t()+500,td&&vs()))}function Xn(n,e){var t=n.callbackNode;FM(n,e);var i=fu(n,n===dn?gn:0);if(i===0)t!==null&&gg(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&gg(t),e===1)n.tag===0?O1(l_.bind(null,n)):$v(l_.bind(null,n)),N1(function(){!(ct&6)&&vs()}),t=null;else{switch(wv(i)){case 1:t=Ip;break;case 4:t=Sv;break;case 16:t=du;break;case 536870912:t=Mv;break;default:t=du}t=Yx(t,Bx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Bx(n,e){if($c=-1,Kc=0,ct&6)throw Error(fe(327));var t=n.callbackNode;if(za()&&n.callbackNode!==t)return null;var i=fu(n,n===dn?gn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Pu(n,i);else{e=i;var r=ct;ct|=2;var s=Gx();(dn!==n||gn!==e)&&(hr=null,Ja=$t()+500,Os(n,e));do try{iE();break}catch(o){Hx(n,o)}while(!0);Yp(),bu.current=s,ct=r,Qt!==null?e=0:(dn=null,gn=0,e=sn)}if(e!==0){if(e===2&&(r=jf(n),r!==0&&(i=r,e=xh(n,r))),e===1)throw t=Sl,Os(n,0),Vr(n,i),Xn(n,$t()),t;if(e===6)Vr(n,i);else{if(r=n.current.alternate,!(i&30)&&!tE(r)&&(e=Pu(n,i),e===2&&(s=jf(n),s!==0&&(i=s,e=xh(n,s))),e===1))throw t=Sl,Os(n,0),Vr(n,i),Xn(n,$t()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(fe(345));case 2:Ps(n,Bn,hr);break;case 3:if(Vr(n,i),(i&130023424)===i&&(e=lm+500-$t(),10<e)){if(fu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Dn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Jf(Ps.bind(null,n,Bn,hr),e);break}Ps(n,Bn,hr);break;case 4:if(Vr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-ki(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=$t()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*eE(i/1960))-i,10<i){n.timeoutHandle=Jf(Ps.bind(null,n,Bn,hr),i);break}Ps(n,Bn,hr);break;case 5:Ps(n,Bn,hr);break;default:throw Error(fe(329))}}}return Xn(n,$t()),n.callbackNode===t?Bx.bind(null,n):null}function xh(n,e){var t=Jo;return n.current.memoizedState.isDehydrated&&(Os(n,e).flags|=256),n=Pu(n,e),n!==2&&(e=Bn,Bn=t,e!==null&&yh(e)),n}function yh(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function tE(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Bi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Vr(n,e){for(e&=~om,e&=~sd,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-ki(e),i=1<<t;n[t]=-1,e&=~i}}function l_(n){if(ct&6)throw Error(fe(327));za();var e=fu(n,0);if(!(e&1))return Xn(n,$t()),null;var t=Pu(n,e);if(n.tag!==0&&t===2){var i=jf(n);i!==0&&(e=i,t=xh(n,i))}if(t===1)throw t=Sl,Os(n,0),Vr(n,e),Xn(n,$t()),t;if(t===6)throw Error(fe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ps(n,Bn,hr),Xn(n,$t()),null}function cm(n,e){var t=ct;ct|=1;try{return n(e)}finally{ct=t,ct===0&&(Ja=$t()+500,td&&vs())}}function qs(n){Xr!==null&&Xr.tag===0&&!(ct&6)&&za();var e=ct;ct|=1;var t=Ti.transition,i=_t;try{if(Ti.transition=null,_t=1,n)return n()}finally{_t=i,Ti.transition=t,ct=e,!(ct&6)&&vs()}}function um(){ii=Pa.current,bt(Pa)}function Os(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,L1(t)),Qt!==null)for(t=Qt.return;t!==null;){var i=t;switch(Wp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&_u();break;case 3:Za(),bt(Wn),bt(Pn),Jp();break;case 5:Qp(i);break;case 4:Za();break;case 13:bt(Ot);break;case 19:bt(Ot);break;case 10:qp(i.type._context);break;case 22:case 23:um()}t=t.return}if(dn=n,Qt=n=ss(n.current,null),gn=ii=e,sn=0,Sl=null,om=sd=Ys=0,Bn=Jo=null,Ds!==null){for(e=0;e<Ds.length;e++)if(t=Ds[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Ds=null}return n}function Hx(n,e){do{var t=Qt;try{if(Yp(),Xc.current=Au,Tu){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Tu=!1}if(Xs=0,un=rn=Bt=null,Zo=!1,vl=0,am.current=null,t===null||t.return===null){sn=1,Sl=e,Qt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=gn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=$g(a);if(p!==null){p.flags&=-257,Kg(p,a,o,s,e),p.mode&1&&qg(s,c,e),e=p,l=c;var x=e.updateQueue;if(x===null){var g=new Set;g.add(l),e.updateQueue=g}else x.add(l);break e}else{if(!(e&1)){qg(s,c,e),dm();break e}l=Error(fe(426))}}else if(Lt&&o.mode&1){var _=$g(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Kg(_,a,o,s,e),jp(Qa(l,o));break e}}s=l=Qa(l,o),sn!==4&&(sn=2),Jo===null?Jo=[s]:Jo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=wx(s,l,e);Gg(s,f);break e;case 1:o=l;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(is===null||!is.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Tx(s,o,e);Gg(s,M);break e}}s=s.return}while(s!==null)}Wx(t)}catch(w){e=w,Qt===t&&t!==null&&(Qt=t=t.return);continue}break}while(!0)}function Gx(){var n=bu.current;return bu.current=Au,n===null?Au:n}function dm(){(sn===0||sn===3||sn===2)&&(sn=4),dn===null||!(Ys&268435455)&&!(sd&268435455)||Vr(dn,gn)}function Pu(n,e){var t=ct;ct|=2;var i=Gx();(dn!==n||gn!==e)&&(hr=null,Os(n,e));do try{nE();break}catch(r){Hx(n,r)}while(!0);if(Yp(),ct=t,bu.current=i,Qt!==null)throw Error(fe(261));return dn=null,gn=0,sn}function nE(){for(;Qt!==null;)Vx(Qt)}function iE(){for(;Qt!==null&&!RM();)Vx(Qt)}function Vx(n){var e=Xx(n.alternate,n,ii);n.memoizedProps=n.pendingProps,e===null?Wx(n):Qt=e,am.current=null}function Wx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=K1(t,e),t!==null){t.flags&=32767,Qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{sn=6,Qt=null;return}}else if(t=$1(t,e,ii),t!==null){Qt=t;return}if(e=e.sibling,e!==null){Qt=e;return}Qt=e=n}while(e!==null);sn===0&&(sn=5)}function Ps(n,e,t){var i=_t,r=Ti.transition;try{Ti.transition=null,_t=1,rE(n,e,t,i)}finally{Ti.transition=r,_t=i}return null}function rE(n,e,t,i){do za();while(Xr!==null);if(ct&6)throw Error(fe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(fe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(kM(n,s),n===dn&&(Qt=dn=null,gn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||pc||(pc=!0,Yx(du,function(){return za(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ti.transition,Ti.transition=null;var a=_t;_t=1;var o=ct;ct|=4,am.current=null,Q1(n,t),kx(t,n),w1(Zf),hu=!!Kf,Zf=Kf=null,n.current=t,J1(t),CM(),ct=o,_t=a,Ti.transition=s}else n.current=t;if(pc&&(pc=!1,Xr=n,Cu=r),s=n.pendingLanes,s===0&&(is=null),NM(t.stateNode),Xn(n,$t()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ru)throw Ru=!1,n=_h,_h=null,n;return Cu&1&&n.tag!==0&&za(),s=n.pendingLanes,s&1?n===vh?el++:(el=0,vh=n):el=0,vs(),null}function za(){if(Xr!==null){var n=wv(Cu),e=Ti.transition,t=_t;try{if(Ti.transition=null,_t=16>n?16:n,Xr===null)var i=!1;else{if(n=Xr,Xr=null,Cu=0,ct&6)throw Error(fe(331));var r=ct;for(ct|=4,Ce=n.current;Ce!==null;){var s=Ce,a=s.child;if(Ce.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ce=c;Ce!==null;){var u=Ce;switch(u.tag){case 0:case 11:case 15:Qo(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ce=h;else for(;Ce!==null;){u=Ce;var d=u.sibling,p=u.return;if(Ux(u),u===c){Ce=null;break}if(d!==null){d.return=p,Ce=d;break}Ce=p}}}var x=s.alternate;if(x!==null){var g=x.child;if(g!==null){x.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}Ce=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ce=a;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Qo(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ce=f;break e}Ce=s.return}}var m=n.current;for(Ce=m;Ce!==null;){a=Ce;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Ce=S;else e:for(a=m;Ce!==null;){if(o=Ce,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:rd(9,o)}}catch(w){Wt(o,o.return,w)}if(o===a){Ce=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,Ce=M;break e}Ce=o.return}}if(ct=r,vs(),tr&&typeof tr.onPostCommitFiberRoot=="function")try{tr.onPostCommitFiberRoot(Ku,n)}catch{}i=!0}return i}finally{_t=t,Ti.transition=e}}return!1}function c_(n,e,t){e=Qa(t,e),e=wx(n,e,1),n=ns(n,e,1),e=Dn(),n!==null&&(kl(n,1,e),Xn(n,e))}function Wt(n,e,t){if(n.tag===3)c_(n,n,t);else for(;e!==null;){if(e.tag===3){c_(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(is===null||!is.has(i))){n=Qa(t,n),n=Tx(e,n,1),e=ns(e,n,1),n=Dn(),e!==null&&(kl(e,1,n),Xn(e,n));break}}e=e.return}}function sE(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Dn(),n.pingedLanes|=n.suspendedLanes&t,dn===n&&(gn&t)===t&&(sn===4||sn===3&&(gn&130023424)===gn&&500>$t()-lm?Os(n,0):om|=t),Xn(n,e)}function jx(n,e){e===0&&(n.mode&1?(e=rc,rc<<=1,!(rc&130023424)&&(rc=4194304)):e=1);var t=Dn();n=br(n,e),n!==null&&(kl(n,e,t),Xn(n,t))}function aE(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),jx(n,t)}function oE(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(fe(314))}i!==null&&i.delete(e),jx(n,t)}var Xx;Xx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Wn.current)Gn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Gn=!1,q1(n,e,t);Gn=!!(n.flags&131072)}else Gn=!1,Lt&&e.flags&1048576&&Kv(e,yu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;qc(n,e),n=e.pendingProps;var r=qa(e,Pn.current);ka(e,t),r=tm(null,e,i,n,r,t);var s=nm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,jn(i)?(s=!0,vu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Kp(e),r.updater=id,e.stateNode=r,r._reactInternals=e,ah(e,i,n,t),e=ch(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&Vp(e),Nn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(qc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=cE(i),n=Di(i,n),r){case 0:e=lh(null,e,i,n,t);break e;case 1:e=Jg(null,e,i,n,t);break e;case 11:e=Zg(null,e,i,n,t);break e;case 14:e=Qg(null,e,i,Di(i.type,n),t);break e}throw Error(fe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),lh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),Jg(n,e,i,r,t);case 3:e:{if(Cx(e),n===null)throw Error(fe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,nx(n,e),Eu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Qa(Error(fe(423)),e),e=e_(n,e,i,t,r);break e}else if(i!==r){r=Qa(Error(fe(424)),e),e=e_(n,e,i,t,r);break e}else for(oi=ts(e.stateNode.containerInfo.firstChild),ui=e,Lt=!0,Ui=null,t=ex(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if($a(),i===r){e=Rr(n,e,t);break e}Nn(n,e,i,t)}e=e.child}return e;case 5:return ix(e),n===null&&ih(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Qf(i,r)?a=null:s!==null&&Qf(i,s)&&(e.flags|=32),Rx(n,e),Nn(n,e,a,t),e.child;case 6:return n===null&&ih(e),null;case 13:return Px(n,e,t);case 4:return Zp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Ka(e,null,i,t):Nn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),Zg(n,e,i,r,t);case 7:return Nn(n,e,e.pendingProps,t),e.child;case 8:return Nn(n,e,e.pendingProps.children,t),e.child;case 12:return Nn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,wt(Su,i._currentValue),i._currentValue=a,s!==null)if(Bi(s.value,a)){if(s.children===r.children&&!Wn.current){e=Rr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Mr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),rh(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(fe(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),rh(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Nn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ka(e,t),r=Ai(r),i=i(r),e.flags|=1,Nn(n,e,i,t),e.child;case 14:return i=e.type,r=Di(i,e.pendingProps),r=Di(i.type,r),Qg(n,e,i,r,t);case 15:return Ax(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Di(i,r),qc(n,e),e.tag=1,jn(i)?(n=!0,vu(e)):n=!1,ka(e,t),Ex(e,i,r),ah(e,i,r,t),ch(null,e,i,!0,n,t);case 19:return Lx(n,e,t);case 22:return bx(n,e,t)}throw Error(fe(156,e.tag))};function Yx(n,e){return yv(n,e)}function lE(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(n,e,t,i){return new lE(n,e,t,i)}function fm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function cE(n){if(typeof n=="function")return fm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Lp)return 11;if(n===Np)return 14}return 2}function ss(n,e){var t=n.alternate;return t===null?(t=Mi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Zc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")fm(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ya:return Fs(t.children,r,s,e);case Pp:a=8,r|=8;break;case Pf:return n=Mi(12,t,e,r|2),n.elementType=Pf,n.lanes=s,n;case Lf:return n=Mi(13,t,e,r),n.elementType=Lf,n.lanes=s,n;case Nf:return n=Mi(19,t,e,r),n.elementType=Nf,n.lanes=s,n;case iv:return ad(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case tv:a=10;break e;case nv:a=9;break e;case Lp:a=11;break e;case Np:a=14;break e;case Br:a=16,i=null;break e}throw Error(fe(130,n==null?n:typeof n,""))}return e=Mi(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Fs(n,e,t,i){return n=Mi(7,n,i,e),n.lanes=t,n}function ad(n,e,t,i){return n=Mi(22,n,i,e),n.elementType=iv,n.lanes=t,n.stateNode={isHidden:!1},n}function Hd(n,e,t){return n=Mi(6,n,null,e),n.lanes=t,n}function Gd(n,e,t){return e=Mi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function uE(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Md(0),this.expirationTimes=Md(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Md(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function hm(n,e,t,i,r,s,a,o,l){return n=new uE(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Mi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Kp(s),n}function dE(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:xa,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function qx(n){if(!n)return cs;n=n._reactInternals;e:{if(Js(n)!==n||n.tag!==1)throw Error(fe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(jn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(fe(171))}if(n.tag===1){var t=n.type;if(jn(t))return qv(n,t,e)}return e}function $x(n,e,t,i,r,s,a,o,l){return n=hm(t,i,!0,n,r,s,a,o,l),n.context=qx(null),t=n.current,i=Dn(),r=rs(t),s=Mr(i,r),s.callback=e??null,ns(t,s,r),n.current.lanes=r,kl(n,r,i),Xn(n,i),n}function od(n,e,t,i){var r=e.current,s=Dn(),a=rs(r);return t=qx(t),e.context===null?e.context=t:e.pendingContext=t,e=Mr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ns(r,e,a),n!==null&&(zi(n,r,a,s),jc(n,r,a)),a}function Lu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function u_(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function pm(n,e){u_(n,e),(n=n.alternate)&&u_(n,e)}function fE(){return null}var Kx=typeof reportError=="function"?reportError:function(n){console.error(n)};function mm(n){this._internalRoot=n}ld.prototype.render=mm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(fe(409));od(n,e,null,null)};ld.prototype.unmount=mm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;qs(function(){od(null,n,null,null)}),e[Ar]=null}};function ld(n){this._internalRoot=n}ld.prototype.unstable_scheduleHydration=function(n){if(n){var e=bv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Gr.length&&e!==0&&e<Gr[t].priority;t++);Gr.splice(t,0,n),t===0&&Cv(n)}};function gm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function cd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function d_(){}function hE(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Lu(a);s.call(c)}}var a=$x(e,i,n,0,null,!1,!1,"",d_);return n._reactRootContainer=a,n[Ar]=a.current,hl(n.nodeType===8?n.parentNode:n),qs(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Lu(l);o.call(c)}}var l=hm(n,0,!1,null,null,!1,!1,"",d_);return n._reactRootContainer=l,n[Ar]=l.current,hl(n.nodeType===8?n.parentNode:n),qs(function(){od(e,l,t,i)}),l}function ud(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Lu(a);o.call(l)}}od(e,a,n,r)}else a=hE(t,e,n,r,i);return Lu(a)}Tv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Bo(e.pendingLanes);t!==0&&(Up(e,t|1),Xn(e,$t()),!(ct&6)&&(Ja=$t()+500,vs()))}break;case 13:qs(function(){var i=br(n,1);if(i!==null){var r=Dn();zi(i,n,1,r)}}),pm(n,1)}};Op=function(n){if(n.tag===13){var e=br(n,134217728);if(e!==null){var t=Dn();zi(e,n,134217728,t)}pm(n,134217728)}};Av=function(n){if(n.tag===13){var e=rs(n),t=br(n,e);if(t!==null){var i=Dn();zi(t,n,e,i)}pm(n,e)}};bv=function(){return _t};Rv=function(n,e){var t=_t;try{return _t=n,e()}finally{_t=t}};Gf=function(n,e,t){switch(e){case"input":if(Uf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ed(i);if(!r)throw Error(fe(90));sv(i),Uf(i,r)}}}break;case"textarea":ov(n,t);break;case"select":e=t.value,e!=null&&Ia(n,!!t.multiple,e,!1)}};pv=cm;mv=qs;var pE={usingClientEntryPoint:!1,Events:[Bl,wa,ed,fv,hv,cm]},Lo={findFiberByHostInstance:Ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},mE={bundleType:Lo.bundleType,version:Lo.version,rendererPackageName:Lo.rendererPackageName,rendererConfig:Lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=vv(n),n===null?null:n.stateNode},findFiberByHostInstance:Lo.findFiberByHostInstance||fE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mc.isDisabled&&mc.supportsFiber)try{Ku=mc.inject(mE),tr=mc}catch{}}mi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pE;mi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gm(e))throw Error(fe(200));return dE(n,e,null,t)};mi.createRoot=function(n,e){if(!gm(n))throw Error(fe(299));var t=!1,i="",r=Kx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=hm(n,1,!1,null,null,t,!1,i,r),n[Ar]=e.current,hl(n.nodeType===8?n.parentNode:n),new mm(e)};mi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(fe(188)):(n=Object.keys(n).join(","),Error(fe(268,n)));return n=vv(e),n=n===null?null:n.stateNode,n};mi.flushSync=function(n){return qs(n)};mi.hydrate=function(n,e,t){if(!cd(e))throw Error(fe(200));return ud(null,n,e,!0,t)};mi.hydrateRoot=function(n,e,t){if(!gm(n))throw Error(fe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=Kx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=$x(e,null,n,1,t??null,r,!1,s,a),n[Ar]=e.current,hl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new ld(e)};mi.render=function(n,e,t){if(!cd(e))throw Error(fe(200));return ud(null,n,e,!1,t)};mi.unmountComponentAtNode=function(n){if(!cd(n))throw Error(fe(40));return n._reactRootContainer?(qs(function(){ud(null,null,n,!1,function(){n._reactRootContainer=null,n[Ar]=null})}),!0):!1};mi.unstable_batchedUpdates=cm;mi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!cd(t))throw Error(fe(200));if(n==null||n._reactInternals===void 0)throw Error(fe(38));return ud(n,e,t,!1,i)};mi.version="18.3.1-next-f1338f8080-20240426";function Zx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zx)}catch(n){console.error(n)}}Zx(),Z0.exports=mi;var gE=Z0.exports,f_=gE;Rf.createRoot=f_.createRoot,Rf.hydrateRoot=f_.hydrateRoot;function pr(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Qx(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var di={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ml={duration:.5,overwrite:!1,delay:0},_m,_n,Nt,Ei=1e8,yt=1/Ei,Sh=Math.PI*2,_E=Sh/4,vE=0,Jx=Math.sqrt,xE=Math.cos,yE=Math.sin,fn=function(e){return typeof e=="string"},jt=function(e){return typeof e=="function"},Cr=function(e){return typeof e=="number"},vm=function(e){return typeof e>"u"},rr=function(e){return typeof e=="object"},Yn=function(e){return e!==!1},xm=function(){return typeof window<"u"},gc=function(e){return jt(e)||fn(e)},ey=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,SE=/random\([^)]+\)/g,ME=/,\s*/g,h_=/(?:-?\.?\d|\.)+/gi,ty=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,La=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ny=/[+-]=-?[.\d]+/,EE=/[^,'"\[\]\s]+/gi,wE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ft,Yi,Mh,ym,hi={},Nu={},iy,ry=function(e){return(Nu=eo(e,hi))&&Qn},Sm=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},El=function(e,t){return!t&&console.warn(e)},sy=function(e,t){return e&&(hi[e]=t)&&Nu&&(Nu[e]=t)||hi},wl=function(){return 0},TE={suppressEvents:!0,isStart:!0,kill:!1},Qc={suppressEvents:!0,kill:!1},AE={suppressEvents:!0},Mm={},as=[],Eh={},ay,ri={},Wd={},p_=30,Jc=[],Em="",wm=function(e){var t=e[0],i,r;if(rr(t)||jt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Jc.length;r--&&!Jc[r].targetTest(t););i=Jc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Ry(e[r],i)))||e.splice(r,1);return e},ks=function(e){return e._gsap||wm(wi(e))[0]._gsap},oy=function(e,t,i){return(i=e[t])&&jt(i)?e[t]():vm(i)&&e.getAttribute&&e.getAttribute(t)||i},qn=function(e,t){return(e=e.split(",")).forEach(t)||e},qt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},Ba=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},bE=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Du=function(){var e=as.length,t=as.slice(0),i,r;for(Eh={},as.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Tm=function(e){return!!(e._initted||e._startAt||e.add)},ly=function(e,t,i,r){as.length&&!_n&&Du(),e.render(t,i,!!(_n&&t<0&&Tm(e))),as.length&&!_n&&Du()},cy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(EE).length<2?t:fn(e)?e.trim():e},uy=function(e){return e},pi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},RE=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},eo=function(e,t){for(var i in t)e[i]=t[i];return e},m_=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=rr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Iu=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},tl=function(e){var t=e.parent||Ft,i=e.keyframes?RE(Rn(e.keyframes)):pi;if(Yn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},CE=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},dy=function(e,t,i,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},dd=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},us=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},zs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},PE=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},wh=function(e,t,i,r){return e._startAt&&(_n?e._startAt.revert(Qc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},LE=function n(e){return!e||e._ts&&n(e.parent)},g_=function(e){return e._repeat?to(e._tTime,e=e.duration()+e._rDelay)*e:0},to=function(e,t){var i=Math.floor(e=Ut(e/t));return e&&i===e?i-1:i},Uu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},fd=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||yt)||0))},hd=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ut(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),fd(e),i._dirty||zs(i,e)),e},fy=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Uu(e.rawTime(),t),(!t._dur||Gl(0,t.totalDuration(),i)-t._tTime>yt)&&t.render(i,!0)),zs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-yt}},Ki=function(e,t,i,r){return t.parent&&us(t),t._start=Ut((Cr(i)?i:!i&&Ou(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Ft?vi(e,i,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),dy(e,t,"_first","_last",e._sort?"_start":0),Ou(t)||(e._recent=t),r||fy(e,t),e._ts<0&&hd(e,e._tTime),e},hy=function(e,t){return(hi.ScrollTrigger||Sm("scrollTrigger",t))&&hi.ScrollTrigger.create(t,e)},py=function(e,t,i,r,s){if(bm(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!_n&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ay!==si.frame)return as.push(e),e._lazy=[s,r],1},NE=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Ou=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},DE=function(e,t,i,r){var s=e.ratio,a=t<0||!t&&(!e._start&&NE(e)&&!(!e._initted&&Ou(e))||(e._ts<0||e._dp._ts<0)&&!Ou(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=Gl(0,e._tDur,t),u=to(l,o),e._yoyo&&u&1&&(a=1-a),u!==to(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||_n||r||e._zTime===yt||!t&&e._zTime){if(!e._initted&&py(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?yt:0),i||(i=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&wh(e,t,i,!0),e._onUpdate&&!i&&li(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&li(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&us(e,1),!i&&!_n&&(li(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},IE=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},no=function(e,t,i,r){var s=e._repeat,a=Ut(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Ut(a*(s+1)+e._rDelay*s):a,o>0&&!r&&hd(e,e._tTime=e._tDur*o),e.parent&&fd(e),i||zs(e.parent,e),e},__=function(e){return e instanceof Hn?zs(e):no(e,e._dur)},UE={_start:0,endTime:wl,totalDuration:wl},vi=function n(e,t,i){var r=e.labels,s=e._recent||UE,a=e.duration()>=Ei?s.endTime(!1):e._dur,o,l,c;return fn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&i&&(l=l/100*(Rn(i)?i[0]:i).totalDuration()),o>1?n(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},nl=function(e,t,i){var r=Cr(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Yn(l.vars.inherit)&&l.parent;a.immediateRender=Yn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Zt(t[0],a,t[s+1])},xs=function(e,t){return e||e===0?t(e):t},Gl=function(e,t,i){return i<e?e:i>t?t:i},bn=function(e,t){return!fn(e)||!(t=wE.exec(e))?"":t[1]},OE=function(e,t,i){return xs(i,function(r){return Gl(e,t,r)})},Th=[].slice,my=function(e,t){return e&&rr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&rr(e[0]))&&!e.nodeType&&e!==Yi},FE=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return fn(r)&&!t||my(r,1)?(s=i).push.apply(s,wi(r)):i.push(r)})||i},wi=function(e,t,i){return Nt&&!t&&Nt.selector?Nt.selector(e):fn(e)&&!i&&(Mh||!io())?Th.call((t||ym).querySelectorAll(e),0):Rn(e)?FE(e,i):my(e)?Th.call(e,0):e?[e]:[]},Ah=function(e){return e=wi(e)[0]||El("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return wi(t,i.querySelectorAll?i:i===e?El("Invalid scope")||ym.createElement("div"):e)}},gy=function(e){return e.sort(function(){return .5-Math.random()})},_y=function(e){if(jt(e))return e;var t=rr(e)?e:{each:e},i=Bs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,h=r;return fn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],h=r[1]),function(d,p,x){var g=(x||t).length,_=a[g],f,m,S,M,w,A,v,E,P;if(!_){if(P=t.grid==="auto"?0:(t.grid||[1,Ei])[1],!P){for(v=-Ei;v<(v=x[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(_=a[g]=[],f=l?Math.min(P,g)*u-.5:r%P,m=P===Ei?0:l?g*h/P-.5:r/P|0,v=0,E=Ei,A=0;A<g;A++)S=A%P-f,M=m-(A/P|0),_[A]=w=c?Math.abs(c==="y"?M:S):Jx(S*S+M*M),w>v&&(v=w),w<E&&(E=w);r==="random"&&gy(_),_.max=v-E,_.min=E,_.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(r==="edges"?-1:1),_.b=g<0?s-g:s,_.u=bn(t.amount||t.each)||0,i=i&&g<0?KE(i):i}return g=(_[d]-_.min)/_.max||0,Ut(_.b+(i?i(g):g)*_.v)+_.u}},bh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ut(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Cr(i)?0:bn(i))}},vy=function(e,t){var i=Rn(e),r,s;return!i&&rr(e)&&(r=i=e.radius||Ei,e.values?(e=wi(e.values),(s=!Cr(e[0]))&&(r*=r)):e=bh(e.increment)),xs(t,i?jt(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Ei,u=0,h=e.length,d,p;h--;)s?(d=e[h].x-o,p=e[h].y-l,d=d*d+p*p):d=Math.abs(e[h]-o),d<c&&(c=d,u=h);return u=!r||c<=r?e[u]:a,s||u===a||Cr(a)?u:u+bn(a)}:bh(e))},xy=function(e,t,i,r){return xs(Rn(e)?!t:i===!0?!!(i=0):!r,function(){return Rn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},kE=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,a){return a(s)},r)}},zE=function(e,t){return function(i){return e(parseFloat(i))+(t||bn(i))}},BE=function(e,t,i){return Sy(e,t,0,1,i)},yy=function(e,t,i){return xs(i,function(r){return e[~~t(r)]})},HE=function n(e,t,i){var r=t-e;return Rn(e)?yy(e,n(0,e.length),t):xs(i,function(s){return(r+(s-e)%r)%r+e})},GE=function n(e,t,i){var r=t-e,s=r*2;return Rn(e)?yy(e,n(0,e.length-1),t):xs(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},Tl=function(e){return e.replace(SE,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(ME);return xy(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Sy=function(e,t,i,r,s){var a=t-e,o=r-i;return xs(s,function(l){return i+((l-e)/a*o||0)})},VE=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var a=fn(e),o={},l,c,u,h,d;if(i===!0&&(r=1)&&(i=null),a)e={p:e},t={p:t};else if(Rn(e)&&!Rn(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(n(e[c-1],e[c]));h--,s=function(x){x*=h;var g=Math.min(d,~~x);return u[g](x-g)},i=t}else r||(e=eo(Rn(e)?[]:{},e));if(!u){for(l in t)Am.call(o,e,l,"get",t[l]);s=function(x){return Pm(x,o)||(a?e.p:e)}}}return xs(i,s)},v_=function(e,t,i){var r=e.labels,s=Ei,a,o,l;for(a in r)o=r[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},li=function(e,t,i){var r=e.vars,s=r[t],a=Nt,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&as.length&&Du(),o&&(Nt=o),u=l?s.apply(c,l):s.call(c),Nt=a,u},Go=function(e){return us(e),e.scrollTrigger&&e.scrollTrigger.kill(!!_n),e.progress()<1&&li(e,"onInterrupt"),e},Na,My=[],Ey=function(e){if(e)if(e=!e.name&&e.default||e,xm()||e.headless){var t=e.name,i=jt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:wl,render:Pm,add:Am,kill:aw,modifier:sw,rawVars:0},a={targetTest:0,get:0,getSetter:Cm,aliases:{},register:0};if(io(),e!==r){if(ri[t])return;pi(r,pi(Iu(e,s),a)),eo(r.prototype,eo(s,Iu(e,a))),ri[r.prop=t]=r,e.targetTest&&(Jc.push(r),Mm[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}sy(t,r),e.register&&e.register(Qn,r,$n)}else My.push(e)},Mt=255,Vo={aqua:[0,Mt,Mt],lime:[0,Mt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Mt],navy:[0,0,128],white:[Mt,Mt,Mt],olive:[128,128,0],yellow:[Mt,Mt,0],orange:[Mt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Mt,0,0],pink:[Mt,192,203],cyan:[0,Mt,Mt],transparent:[Mt,Mt,Mt,0]},jd=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Mt+.5|0},wy=function(e,t,i){var r=e?Cr(e)?[e>>16,e>>8&Mt,e&Mt]:0:Vo.black,s,a,o,l,c,u,h,d,p,x;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Vo[e])r=Vo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Mt,r&Mt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Mt,e&Mt]}else if(e.substr(0,3)==="hsl"){if(r=x=e.match(h_),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=jd(l+1/3,s,a),r[1]=jd(l,s,a),r[2]=jd(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(ty),i&&r.length<4&&(r[3]=1),r}else r=e.match(h_)||Vo.transparent;r=r.map(Number)}return t&&!x&&(s=r[0]/Mt,a=r[1]/Mt,o=r[2]/Mt,h=Math.max(s,a,o),d=Math.min(s,a,o),u=(h+d)/2,h===d?l=c=0:(p=h-d,c=u>.5?p/(2-h-d):p/(h+d),l=h===s?(a-o)/p+(a<o?6:0):h===a?(o-s)/p+2:(s-a)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},Ty=function(e){var t=[],i=[],r=-1;return e.split(os).forEach(function(s){var a=s.match(La)||[];t.push.apply(t,a),i.push(r+=a.length+1)}),t.c=i,t},x_=function(e,t,i){var r="",s=(e+r).match(os),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=wy(d,t,1))&&a+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=Ty(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(os,"1").split(La),h=c.length-1;o<h;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(os),h=c.length-1;o<h;o++)r+=c[o]+s[o];return r+c[h]},os=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Vo)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),WE=/hsl[a]?\(/,Ay=function(e){var t=e.join(" "),i;if(os.lastIndex=0,os.test(t))return i=WE.test(t),e[1]=x_(e[1],i),e[0]=x_(e[0],i,Ty(e[1])),!0},Al,si=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,c,u,h,d,p,x=function g(_){var f=n()-r,m=_===!0,S,M,w,A;if((f>e||f<0)&&(i+=f-t),r+=f,w=r-i,S=w-a,(S>0||m)&&(A=++h.frame,d=w-h.time*1e3,h.time=w=w/1e3,a+=S+(S>=s?0:s-S),M=1),m||(l=c(g)),M)for(p=0;p<o.length;p++)o[p](w,d,A,_)};return h={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(_){return d/(1e3/(_||60))},wake:function(){iy&&(!Mh&&xm()&&(Yi=Mh=window,ym=Yi.document||{},hi.gsap=Qn,(Yi.gsapVersions||(Yi.gsapVersions=[])).push(Qn.version),ry(Nu||Yi.GreenSockGlobals||!Yi.gsap&&Yi||{}),My.forEach(Ey)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(_){return setTimeout(_,a-h.time*1e3+1|0)},Al=1,x(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Al=0,c=wl},lagSmoothing:function(_,f){e=_||1/0,t=Math.min(f||33,e)},fps:function(_){s=1e3/(_||240),a=h.time*1e3+s},add:function(_,f,m){var S=f?function(M,w,A,v){_(M,w,A,v),h.remove(S)}:_;return h.remove(_),o[m?"unshift":"push"](S),io(),S},remove:function(_,f){~(f=o.indexOf(_))&&o.splice(f,1)&&p>=f&&p--},_listeners:o},h}(),io=function(){return!Al&&si.wake()},st={},jE=/^[\d.\-M][\d.\-,\s]/,XE=/["']/g,YE=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(XE,"").trim():+c,r=l.substr(o+1).trim();return t},qE=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},$E=function(e){var t=(e+"").split("("),i=st[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[YE(t[1])]:qE(e).split(",").map(cy)):st._CE&&jE.test(e)?st._CE("",e):i},KE=function(e){return function(t){return 1-e(1-t)}},Bs=function(e,t){return e&&(jt(e)?e:st[e]||$E(e))||t},ea=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},a;return qn(e,function(o){st[o]=hi[o]=s,st[a=o.toLowerCase()]=i;for(var l in s)st[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=st[o+"."+l]=s[l]}),s},by=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Xd=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/Sh*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*yE((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:by(o);return s=Sh/s,l.config=function(c,u){return n(e,c,u)},l},Yd=function n(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:by(i);return r.config=function(s){return n(e,s)},r};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;ea(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});st.Linear.easeNone=st.none=st.Linear.easeIn;ea("Elastic",Xd("in"),Xd("out"),Xd());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(o){return o<t?n*o*o:o<i?n*Math.pow(o-1.5/e,2)+.75:o<r?n*(o-=2.25/e)*o+.9375:n*Math.pow(o-2.625/e,2)+.984375};ea("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);ea("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});ea("Circ",function(n){return-(Jx(1-n*n)-1)});ea("Sine",function(n){return n===1?1:-xE(n*_E)+1});ea("Back",Yd("in"),Yd("out"),Yd());st.SteppedEase=st.steps=hi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,a=1-yt;return function(o){return((r*Gl(0,a,o)|0)+s)*i}}};Ml.ease=st["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Em+=n+","+n+"Params,"});var Ry=function(e,t){this.id=vE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:oy,this.set=t?t.getSetter:Cm},bl=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,no(this,+t.duration,1,1),this.data=t.data,Nt&&(this._ctx=Nt,Nt.data.push(this)),Al||si.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,no(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(io(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(hd(this,i),!s._dp||s.parent||fy(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Ki(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===yt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),ly(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+g_(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+g_(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?to(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-yt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Uu(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-yt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Gl(-Math.abs(this._delay),o,s),r!==!1),fd(this),PE(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{io(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==yt,a;if(s)for(this._tTime-=yt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+yt){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Ut(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ki(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Yn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Uu(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=AE);var r=_n;return _n=i,Tm(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),_n=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,__(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,__(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(vi(this,i),Yn(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Yn(r)),this._dur||(this._zTime=-yt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-yt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-yt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-yt)},e.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=jt(i)?i:uy,l=function(){var u=r.then;r.then=null,s&&s(),jt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=u),a(o),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Go(this)},n}();pi(bl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-yt,_prom:0,_ps:!1,_rts:1});var Hn=function(n){Qx(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Yn(i.sortChildren),Ft&&Ki(i.parent||Ft,pr(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&hy(pr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return nl(0,arguments,this),this},t.from=function(r,s,a){return nl(1,arguments,this),this},t.fromTo=function(r,s,a,o){return nl(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,tl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Zt(r,s,vi(this,a),1),this},t.call=function(r,s,a){return Ki(this,Zt.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Zt(r,a,vi(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,tl(a).immediateRender=Yn(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,h){return o.startAt=a,tl(o).immediateRender=Yn(o.immediateRender),this.staggerTo(r,s,o,l,c,u,h)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Ut(r),h=this._zTime<0!=r<0&&(this._initted||!c),d,p,x,g,_,f,m,S,M,w,A,v;if(this!==Ft&&u>l&&r>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),d=u,M=this._start,S=this._ts,f=!S,h&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(A=this._yoyo,_=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,a);if(d=Ut(u%_),u===l?(g=this._repeat,d=c):(w=Ut(u/_),g=~~w,g&&g===w&&(d=c,g--),d>c&&(d=c)),w=to(this._tTime,_),!o&&this._tTime&&w!==g&&this._tTime-w*_-this._dur<=0&&(w=g),A&&g&1&&(d=c-d,v=1),g!==w&&!this._lock){var E=A&&w&1,P=E===(A&&g&1);if(g<w&&(E=!E),o=E?0:u%c?c:u,this._lock=1,this.render(o||(v?0:Ut(g*_)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&li(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=g),o&&o!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=E?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=IE(this,Ut(o),Ut(d)),m&&(u-=d-(d=m._start))),this._tTime=u,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&c&&!s&&!w&&(li(this,"onStart"),this._tTime!==u))return this;if(d>=o&&r>=0)for(p=this._first;p;){if(x=p._next,(p._act||d>=p._start)&&p._ts&&m!==p){if(p.parent!==this)return this.render(r,s,a);if(p.render(p._ts>0?(d-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(d-p._start)*p._ts,s,a),d!==this._time||!this._ts&&!f){m=0,x&&(u+=this._zTime=-yt);break}}p=x}else{p=this._last;for(var R=r<0?r:d;p;){if(x=p._prev,(p._act||R<=p._end)&&p._ts&&m!==p){if(p.parent!==this)return this.render(r,s,a);if(p.render(p._ts>0?(R-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(R-p._start)*p._ts,s,a||_n&&Tm(p)),d!==this._time||!this._ts&&!f){m=0,x&&(u+=this._zTime=R?-yt:yt);break}}p=x}}if(m&&!s&&(this.pause(),m.render(d>=o?0:-yt)._zTime=d>=o?1:-1,this._ts))return this._start=M,fd(this),this.render(r,s,a);this._onUpdate&&!s&&li(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&us(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(li(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(Cr(s)||(s=vi(this,s,r)),!(r instanceof bl)){if(Rn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(fn(r))return this.addLabel(r,s);if(jt(r))r=Zt.delayedCall(0,r);else return this}return this!==r?Ki(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ei);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Zt?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return fn(r)?this.removeLabel(r):jt(r)?this.killTweensOf(r):(r.parent===this&&dd(this,r),r===this._recent&&(this._recent=this._last),zs(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut(si.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=vi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=Zt.delayedCall(0,s||wl,a);return o.data="isPause",this._hasPause=1,Ki(this,o,vi(this,r))},t.removePause=function(r){var s=this._first;for(r=vi(this,r);s;)s._start===r&&s.data==="isPause"&&us(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Yr!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=wi(r),l=this._first,c=Cr(s),u;l;)l instanceof Zt?bE(l._targets,o)&&(c?(!Yr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=vi(a,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,p,x=Zt.to(a,pi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||yt,onStart:function(){if(a.pause(),!p){var _=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());x._dur!==_&&no(x,_,0,1).render(x._time,!0,!0),p=1}u&&u.apply(x,h||[])}},s));return d?x.render(0):x},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,pi({startAt:{time:vi(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),v_(this,vi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),v_(this,vi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+yt)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=Ut(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return zs(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),zs(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=Ei,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ki(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Ut(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;no(a,a===Ft&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(Ft._ts&&(ly(Ft,Uu(r,Ft)),ay=si.frame),si.frame>=p_){p_+=di.autoSleep||120;var s=Ft._first;if((!s||!s._ts)&&di.autoSleep&&si._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||si.sleep()}}},e}(bl);pi(Hn.prototype,{_lock:0,_hasPause:0,_forcing:0});var ZE=function(e,t,i,r,s,a,o){var l=new $n(this._pt,e,t,0,1,Dy,null,s),c=0,u=0,h,d,p,x,g,_,f,m;for(l.b=i,l.e=r,i+="",r+="",(f=~r.indexOf("random("))&&(r=Tl(r)),a&&(m=[i,r],a(m,e,t),i=m[0],r=m[1]),d=i.match(Vd)||[];h=Vd.exec(r);)x=h[0],g=r.substring(c,h.index),p?p=(p+1)%5:g.substr(-5)==="rgba("&&(p=1),x!==d[u++]&&(_=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:_,c:x.charAt(1)==="="?Ba(_,x)-_:parseFloat(x)-_,m:p&&p<4?Math.round:0},c=Vd.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(ny.test(r)||f)&&(l.e=0),this._pt=l,l},Am=function(e,t,i,r,s,a,o,l,c,u){jt(r)&&(r=r(s||0,e,a));var h=e[t],d=i!=="get"?i:jt(h)?c?e[t.indexOf("set")||!jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,p=jt(h)?c?nw:Ly:Rm,x;if(fn(r)&&(~r.indexOf("random(")&&(r=Tl(r)),r.charAt(1)==="="&&(x=Ba(d,r)+(bn(d)||0),(x||x===0)&&(r=x))),!u||d!==r||Rh)return!isNaN(d*r)&&r!==""?(x=new $n(this._pt,e,t,+d||0,r-(d||0),typeof h=="boolean"?rw:Ny,0,p),c&&(x.fp=c),o&&x.modifier(o,this,e),this._pt=x):(!h&&!(t in e)&&Sm(t,r),ZE.call(this,e,t,d,r,p,l||di.stringFilter,c))},QE=function(e,t,i,r,s){if(jt(e)&&(e=il(e,s,t,i,r)),!rr(e)||e.style&&e.nodeType||Rn(e)||ey(e))return fn(e)?il(e,s,t,i,r):e;var a={},o;for(o in e)a[o]=il(e[o],s,t,i,r);return a},Cy=function(e,t,i,r,s,a){var o,l,c,u;if(ri[e]&&(o=new ri[e]).init(s,o.rawVars?t[e]:QE(t[e],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new $n(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Na))for(c=i._ptLookup[i._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Yr,Rh,bm=function n(e,t,i){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,d=r.keyframes,p=r.autoRevert,x=e._dur,g=e._startAt,_=e._targets,f=e.parent,m=f&&f.data==="nested"?f.vars.targets:_,S=e._overwrite==="auto"&&!_m,M=e.timeline,w=r.easeReverse||h,A,v,E,P,R,U,k,H,D,G,$,B,L;if(M&&(!d||!s)&&(s="none"),e._ease=Bs(s,Ml.ease),e._rEase=w&&(Bs(w)||e._ease),e._from=!M&&!!r.runBackwards,e._from&&(e.ratio=1),!M||d&&!r.stagger){if(H=_[0]?ks(_[0]).harness:0,B=H&&r[H.prop],A=Iu(r,Mm),g&&(g._zTime<0&&g.progress(1),t<0&&u&&o&&!p?g.render(-1,!0):g.revert(u&&x?Qc:TE),g._lazy=0),a){if(us(e._startAt=Zt.set(_,pi({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!g&&Yn(l),startAt:null,delay:0,onUpdate:c&&function(){return li(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(_n||!o&&!p)&&e._startAt.revert(Qc),o&&x&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&x&&!g){if(t&&(o=!1),E=pi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Yn(l),immediateRender:o,stagger:0,parent:f},A),B&&(E[H.prop]=B),us(e._startAt=Zt.set(_,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(_n?e._startAt.revert(Qc):e._startAt.render(-1,!0)),e._zTime=t,!o)n(e._startAt,yt,yt);else if(!t)return}for(e._pt=e._ptCache=0,l=x&&Yn(l)||l&&!x,v=0;v<_.length;v++){if(R=_[v],k=R._gsap||wm(_)[v]._gsap,e._ptLookup[v]=G={},Eh[k.id]&&as.length&&Du(),$=m===_?v:m.indexOf(R),H&&(D=new H).init(R,B||A,e,$,m)!==!1&&(e._pt=P=new $n(e._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(O){G[O]=P}),D.priority&&(U=1)),!H||B)for(E in A)ri[E]&&(D=Cy(E,A,e,$,R,m))?D.priority&&(U=1):G[E]=P=Am.call(e,R,E,"get",A[E],$,m,0,r.stringFilter);e._op&&e._op[v]&&e.kill(R,e._op[v]),S&&e._pt&&(Yr=e,Ft.killTweensOf(R,G,e.globalTime(t)),L=!e.parent,Yr=0),e._pt&&l&&(Eh[k.id]=1)}U&&Iy(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!L,d&&t<=0&&M.render(Ei,!0,!0)},JE=function(e,t,i,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,p;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,p=e._targets.length;p--;){if(u=d[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Rh=1,e.vars[t]="+=0",bm(e,o),Rh=0,l?El(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(p=c.length;p--;)h=c[p],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=i-u.s,h.e&&(h.e=qt(i)+bn(h.e)),h.b&&(h.b=u.s+bn(h.b))},ew=function(e,t){var i=e[0]?ks(e[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return t;s=eo({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},tw=function(e,t,i,r){var s=t.ease||r||"power1.inOut",a,o;if(Rn(t))o=i[e]||(i[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},il=function(e,t,i,r,s){return jt(e)?e.call(t,i,r,s):fn(e)&&~e.indexOf("random(")?Tl(e):e},Fu=Em+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Py={};qn(Fu+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Py[n]=1});Fu=Fu.split(",");var Zt=function(n){Qx(e,n);function e(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:tl(r))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,p=l.overwrite,x=l.keyframes,g=l.defaults,_=l.scrollTrigger,f=r.parent||Ft,m=(Rn(i)||ey(i)?Cr(i[0]):"length"in r)?[i]:wi(i),S,M,w,A,v,E,P,R;if(o._targets=m.length?wm(m):El("GSAP target "+i+" not found. https://gsap.com",!di.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,x||d||gc(c)||gc(u)){r=o.vars;var U=r.easeReverse||r.yoyoEase;if(S=o.timeline=new Hn({data:"nested",defaults:g||{},targets:f&&f.data==="nested"?f.vars.targets:m}),S.kill(),S.parent=S._dp=pr(o),S._start=0,d||gc(c)||gc(u)){if(A=m.length,P=d&&_y(d),rr(d))for(v in d)~Fu.indexOf(v)&&(R||(R={}),R[v]=d[v]);for(M=0;M<A;M++)w=Iu(r,Py),w.stagger=0,U&&(w.easeReverse=U),R&&eo(w,R),E=m[M],w.duration=+il(c,pr(o),M,E,m),w.delay=(+il(u,pr(o),M,E,m)||0)-o._delay,!d&&A===1&&w.delay&&(o._delay=u=w.delay,o._start+=u,w.delay=0),S.to(E,w,P?P(M,E,m):0),S._ease=st.none;S.duration()?c=u=0:o.timeline=0}else if(x){tl(pi(S.vars.defaults,{ease:"none"})),S._ease=Bs(x.ease||r.ease||"none");var k=0,H,D,G;if(Rn(x))x.forEach(function($){return S.to(m,$,">")}),S.duration();else{w={};for(v in x)v==="ease"||v==="easeEach"||tw(v,x[v],w,x.easeEach);for(v in w)for(H=w[v].sort(function($,B){return $.t-B.t}),k=0,M=0;M<H.length;M++)D=H[M],G={ease:D.e,duration:(D.t-(M?H[M-1].t:0))/100*c},G[v]=D.v,S.to(m,G,k),k+=G.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return p===!0&&!_m&&(Yr=pr(o),Ft.killTweensOf(m),Yr=0),Ki(f,pr(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(h||!c&&!x&&o._start===Ut(f._time)&&Yn(h)&&LE(pr(o))&&f.data!=="nested")&&(o._tTime=-yt,o.render(Math.max(0,-u)||0)),_&&hy(pr(o),_),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-yt&&!u?l:r<yt?0:r,d,p,x,g,_,f,m,S;if(!c)DE(this,r,s,a);else if(h!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,a);if(d=Ut(h%g),h===l?(x=this._repeat,d=c):(_=Ut(h/g),x=~~_,x&&x===_?(d=c,x--):d>c&&(d=c)),f=this._yoyo&&x&1,f&&(d=c-d),_=to(this._tTime,g),d===o&&!a&&this._initted&&x===_)return this._tTime=h,this;x!==_&&this.vars.repeatRefresh&&!f&&!this._lock&&d!==g&&this._initted&&(this._lock=a=1,this.render(Ut(g*x),!0).invalidate()._lock=0)}if(!this._initted){if(py(this,u?r:d,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&x!==_))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var M=d<o;if(M!==this._inv){var w=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(d/c);if(this._from&&(this.ratio=m=1-m),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!s&&!_&&(li(this,"onStart"),this._tTime!==h))return this;for(p=this._pt;p;)p.r(m,p.d),p=p._next;S&&S.render(r<0?r:S._dur*S._ease(d/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&wh(this,r,s,a),li(this,"onUpdate")),this._repeat&&x!==_&&this.vars.onRepeat&&!s&&this.parent&&li(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&wh(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&us(this,1),!s&&!(u&&!o)&&(h||o||f)&&(li(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){Al||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||bm(this,c),u=this._ease(c/this._dur),JE(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):(hd(this,0),this.parent||dy(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Go(this):this.scrollTrigger&&this.scrollTrigger.kill(!!_n),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Yr&&Yr.vars.overwrite!==!0)._first||Go(this),this.parent&&a!==this.timeline.totalDuration()&&no(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?wi(r):o,c=this._ptLookup,u=this._pt,h,d,p,x,g,_,f;if((!s||s==="all")&&CE(o,l))return s==="all"&&(this._pt=0),Go(this);for(h=this._op=this._op||[],s!=="all"&&(fn(s)&&(g={},qn(s,function(m){return g[m]=1}),s=g),s=ew(o,s)),f=o.length;f--;)if(~l.indexOf(o[f])){d=c[f],s==="all"?(h[f]=s,x=d,p={}):(p=h[f]=h[f]||{},x=s);for(g in x)_=d&&d[g],_&&((!("kill"in _.d)||_.d.kill(g)===!0)&&dd(this,_,"_pt"),delete d[g]),p!=="all"&&(p[g]=1)}return this._initted&&!this._pt&&u&&Go(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return nl(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return nl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return Ft.killTweensOf(r,s,a)},e}(bl);pi(Zt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(n){Zt[n]=function(){var e=new Hn,t=Th.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Rm=function(e,t,i){return e[t]=i},Ly=function(e,t,i){return e[t](i)},nw=function(e,t,i,r){return e[t](r.fp,i)},iw=function(e,t,i){return e.setAttribute(t,i)},Cm=function(e,t){return jt(e[t])?Ly:vm(e[t])&&e.setAttribute?iw:Rm},Ny=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},rw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Dy=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Pm=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},sw=function(e,t,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,i),s=a},aw=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?dd(this,t,"_pt"):t.dep||(i=1),t=r;return!i},ow=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},Iy=function(e){for(var t=e._pt,i,r,s,a;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=i}e._pt=s},$n=function(){function n(t,i,r,s,a,o,l,c,u){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||Ny,this.d=l||this,this.set=c||Rm,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=ow,this.m=i,this.mt=s,this.tween=r},n}();qn(Em+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Mm[n]=1});hi.TweenMax=hi.TweenLite=Zt;hi.TimelineLite=hi.TimelineMax=Hn;Ft=new Hn({sortChildren:!1,defaults:Ml,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});di.stringFilter=Ay;var Hs=[],eu={},lw=[],y_=0,cw=0,qd=function(e){return(eu[e]||lw).map(function(t){return t()})},Rl=function(){var e=Date.now(),t=[];e-y_>2&&(qd("matchMediaInit"),Hs.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,c;for(o in r)a=Yi.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&t.push(i))}),qd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),y_=e,qd("matchMedia"))},Uy=function(){function n(t,i){this.selector=i&&Ah(i),this.data=[],this._r=[],this.isReverted=!1,this.id=cw++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){jt(i)&&(s=r,r=i,i=jt);var a=this,o=function(){var c=Nt,u=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=Ah(s)),Nt=a,h=r.apply(a,arguments),jt(h)&&a._r.push(h),Nt=c,a.selector=u,a.isReverted=!1,h};return a.last=o,i===jt?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var r=Nt;Nt=null,i(this),Nt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Zt&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Hn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Zt)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Hs.length;a--;)Hs[a].id===this.id&&Hs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Rl):o.removeEventListener("change",Rl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),uw=function(){function n(t){this.contexts=[],this.scope=t,Nt&&Nt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){rr(i)||(i={matches:i});var a=new Uy(0,s||this.scope),o=a.conditions={},l,c,u;Nt&&!a.selector&&(a.selector=Nt.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(c in i)c==="all"?u=1:(l=Yi.matchMedia(i[c]),l&&(Hs.indexOf(a)<0&&Hs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Rl):l.addEventListener("change",Rl),(a._mqs||(a._mqs=[])).push(l)));return u&&r(a,function(h){return a.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),ku={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Ey(r)})},timeline:function(e){return new Hn(e)},getTweensOf:function(e,t){return Ft.getTweensOf(e,t)},getProperty:function(e,t,i,r){fn(e)&&(e=wi(e)[0]);var s=ks(e||{}).get,a=i?uy:cy;return i==="native"&&(i=""),e&&(t?a((ri[t]&&ri[t].get||s)(e,t,i,r)):function(o,l,c){return a((ri[o]&&ri[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,i){if(e=wi(e),e.length>1){var r=e.map(function(u){return Qn.quickSetter(u,t,i)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var a=ri[t],o=ks(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;Na._pt=0,h.init(e,i?u+i:u,Na,0,[e]),h.render(1,h),Na._pt&&Pm(1,Na)}:o.set(e,l);return a?c:function(u){return c(e,l,i?u+i:u,o,1)}},quickTo:function(e,t,i){var r,s=Qn.to(e,pi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Ft.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Bs(e.ease,Ml.ease)),m_(Ml,e||{})},config:function(e){return m_(di,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!ri[o]&&!hi[o]&&El(t+" effect requires "+o+" plugin.")}),Wd[t]=function(o,l,c){return i(wi(o),pi(l||{},s),c)},a&&(Hn.prototype[t]=function(o,l,c){return this.add(Wd[t](o,rr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){st[e]=Bs(t)},parseEase:function(e,t){return arguments.length?Bs(e,t):st},getById:function(e){return Ft.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Hn(e),r,s;for(i.smoothChildTiming=Yn(e.smoothChildTiming),Ft.remove(i),i._dp=0,i._time=i._tTime=Ft._time,r=Ft._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Zt&&r.vars.onComplete===r._targets[0]))&&Ki(i,r,r._start-r._delay),r=s;return Ki(Ft,i,0),i},context:function(e,t){return e?new Uy(e,t):Nt},matchMedia:function(e){return new uw(e)},matchMediaRefresh:function(){return Hs.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Rl()},addEventListener:function(e,t){var i=eu[e]||(eu[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=eu[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:HE,wrapYoyo:GE,distribute:_y,random:xy,snap:vy,normalize:BE,getUnit:bn,clamp:OE,splitColor:wy,toArray:wi,selector:Ah,mapRange:Sy,pipe:kE,unitize:zE,interpolate:VE,shuffle:gy},install:ry,effects:Wd,ticker:si,updateRoot:Hn.updateRoot,plugins:ri,globalTimeline:Ft,core:{PropTween:$n,globals:sy,Tween:Zt,Timeline:Hn,Animation:bl,getCache:ks,_removeLinkedListItem:dd,reverting:function(){return _n},context:function(e){return e&&Nt&&(Nt.data.push(e),e._ctx=Nt),Nt},suppressOverwrites:function(e){return _m=e}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return ku[n]=Zt[n]});si.add(Hn.updateRoot);Na=ku.to({},{duration:0});var dw=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},fw=function(e,t){var i=e._targets,r,s,a;for(r in t)for(s=i.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=dw(a,r)),a&&a.modifier&&a.modifier(t[r],e,i[s],r))},$d=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(fn(s)&&(l={},qn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}fw(o,s)}}}},Qn=ku.registerPlugin({name:"attr",init:function(e,t,i,r,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)_n?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},$d("roundProps",bh),$d("modifiers"),$d("snap",vy))||ku;Zt.version=Hn.version=Qn.version="3.15.1";iy=1;xm()&&io();st.Power0;st.Power1;st.Power2;st.Power3;st.Power4;st.Linear;st.Quad;st.Cubic;st.Quart;st.Quint;st.Strong;st.Elastic;st.Back;st.SteppedEase;st.Bounce;st.Sine;st.Expo;st.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var S_,qr,Ha,Lm,Us,M_,Nm,hw=function(){return typeof window<"u"},Pr={},Ls=180/Math.PI,Ga=Math.PI/180,ra=Math.atan2,E_=1e8,Dm=/([A-Z])/g,pw=/(left|right|width|margin|padding|x)/i,mw=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ch=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_w=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},vw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},xw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Oy=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Fy=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},yw=function(e,t,i){return e.style[t]=i},Sw=function(e,t,i){return e.style.setProperty(t,i)},Mw=function(e,t,i){return e._gsap[t]=i},Ew=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},ww=function(e,t,i,r,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},Tw=function(e,t,i,r,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},kt="transform",Kn=kt+"Origin",Aw=function n(e,t){var i=this,r=this.target,s=r.style,a=r._gsap;if(e in Pr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=gr(r,o)}):this.tfm[e]=a.x?a[e]:gr(r,e),e===Kn&&(this.tfm.zOrigin=a.zOrigin);else return Zi.transform.split(",").forEach(function(o){return n.call(i,o,t)});if(this.props.indexOf(kt)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Kn,t,"")),e=kt}(s||t)&&this.props.push(e,t,s[e])},ky=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},bw=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Dm,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Nm(),(!s||!s.isStart)&&!i[kt]&&(ky(i),r.zOrigin&&i[Kn]&&(i[Kn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},zy=function(e,t){var i={target:e,props:[],revert:bw,save:Aw};return e._gsap||Qn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},By,Ph=function(e,t){var i=qr.createElementNS?qr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):qr.createElement(e);return i&&i.style?i:qr.createElement(e)},ci=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Dm,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,ro(t)||t,1)||""},w_="O,Moz,ms,Ms,Webkit".split(","),ro=function(e,t,i){var r=t||Us,s=r.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(w_[a]+e in s););return a<0?null:(a===3?"ms":a>=0?w_[a]:"")+e},Lh=function(){hw()&&window.document&&(S_=window,qr=S_.document,Ha=qr.documentElement,Us=Ph("div")||{style:{}},Ph("div"),kt=ro(kt),Kn=kt+"Origin",Us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",By=!!ro("perspective"),Nm=Qn.core.reverting,Lm=1)},T_=function(e){var t=e.ownerSVGElement,i=Ph("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),Ha.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),Ha.removeChild(i),s},A_=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Hy=function(e){var t,i;try{t=e.getBBox()}catch{t=T_(e),i=1}return t&&(t.width||t.height)||i||(t=T_(e)),t&&!t.width&&!t.x&&!t.y?{x:+A_(e,["x","cx","x1"])||0,y:+A_(e,["y","cy","y1"])||0,width:0,height:0}:t},Gy=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Hy(e))},ds=function(e,t){if(t){var i=e.style,r;t in Pr&&t!==Kn&&(t=kt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Dm,"-$1").toLowerCase())):i.removeAttribute(t)}},$r=function(e,t,i,r,s,a){var o=new $n(e._pt,t,i,0,1,a?Fy:Oy);return e._pt=o,o.b=r,o.e=s,e._props.push(i),o},b_={deg:1,rad:1,turn:1},Rw={grid:1,flex:1},fs=function n(e,t,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=Us.style,l=pw.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",p=r==="%",x,g,_,f;if(r===a||!s||b_[r]||b_[a])return s;if(a!=="px"&&!d&&(s=n(e,t,i,"px")),f=e.getCTM&&Gy(e),(p||a==="%")&&(Pr[t]||~t.indexOf("adius")))return x=f?e.getBBox()[l?"width":"height"]:e[u],qt(p?s/x*h:s/100*x);if(o[l?"width":"height"]=h+(d?a:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,f&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===qr||!g.appendChild)&&(g=qr.body),_=g._gsap,_&&p&&_.width&&l&&_.time===si.time&&!_.uncache)return qt(s/_.width*h);if(p&&(t==="height"||t==="width")){var m=e.style[t];e.style[t]=h+r,x=e[u],m?e.style[t]=m:ds(e,t)}else(p||a==="%")&&!Rw[ci(g,"display")]&&(o.position=ci(e,"position")),g===e&&(o.position="static"),g.appendChild(Us),x=Us[u],g.removeChild(Us),o.position="absolute";return l&&p&&(_=ks(g),_.time=si.time,_.width=g[u]),qt(d?x*s/h:x&&s?h/x*s:0)},gr=function(e,t,i,r){var s;return Lm||Lh(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Pr[t]&&t!=="transform"?(s=Pl(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Bu(ci(e,Kn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=zu[t]&&zu[t](e,t,i)||ci(e,t)||oy(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?fs(e,t,s,i)+i:s},Cw=function(e,t,i,r){if(!i||i==="none"){var s=ro(t,e,1),a=s&&ci(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=ci(e,"borderTopColor"))}var o=new $n(this._pt,e.style,t,0,1,Dy),l=0,c=0,u,h,d,p,x,g,_,f,m,S,M,w;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=ci(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=ci(e,t)||r,g?e.style[t]=g:ds(e,t)),u=[i,r],Ay(u),i=u[0],r=u[1],d=i.match(La)||[],w=r.match(La)||[],w.length){for(;h=La.exec(r);)_=h[0],m=r.substring(l,h.index),x?x=(x+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(x=1),_!==(g=d[c++]||"")&&(p=parseFloat(g)||0,M=g.substr((p+"").length),_.charAt(1)==="="&&(_=Ba(p,_)+M),f=parseFloat(_),S=_.substr((f+"").length),l=La.lastIndex-S.length,S||(S=S||di.units[t]||M,l===r.length&&(r+=S,o.e+=S)),M!==S&&(p=fs(e,t,g,S)||0),o._pt={_next:o._pt,p:m||c===1?m:",",s:p,c:f-p,m:x&&x<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?Fy:Oy;return ny.test(r)&&(o.e=0),this._pt=o,o},R_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Pw=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=R_[i]||i,t[1]=R_[r]||r,t.join(" ")},Lw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Pr[o]&&(l=1,o=o==="transformOrigin"?Kn:kt),ds(i,o);l&&(ds(i,kt),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Pl(i,1),a.uncache=1,ky(r)))}},zu={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var a=e._pt=new $n(e._pt,t,i,0,0,Lw);return a.u=r,a.pr=-10,a.tween=s,e._props.push(i),1}}},Cl=[1,0,0,1,0,0],Vy={},Wy=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},C_=function(e){var t=ci(e,kt);return Wy(t)?Cl:t.substr(7).match(ty).map(qt)},Im=function(e,t){var i=e._gsap||ks(e),r=e.style,s=C_(e),a,o,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Cl:s):(s===Cl&&!e.offsetParent&&e!==Ha&&!i.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ha.appendChild(e)),s=C_(e),l?r.display=l:ds(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ha.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Nh=function(e,t,i,r,s,a){var o=e._gsap,l=s||Im(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,d=o.yOffset||0,p=l[0],x=l[1],g=l[2],_=l[3],f=l[4],m=l[5],S=t.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,A,v,E,P;i?l!==Cl&&(v=p*_-x*g)&&(E=M*(_/v)+w*(-g/v)+(g*m-_*f)/v,P=M*(-x/v)+w*(p/v)-(p*m-x*f)/v,M=E,w=P):(A=Hy(e),M=A.x+(~S[0].indexOf("%")?M/100*A.width:M),w=A.y+(~(S[1]||S[0]).indexOf("%")?w/100*A.height:w)),r||r!==!1&&o.smooth?(f=M-c,m=w-u,o.xOffset=h+(f*p+m*g)-f,o.yOffset=d+(f*x+m*_)-m):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=w,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!i,e.style[Kn]="0px 0px",a&&($r(a,o,"xOrigin",c,M),$r(a,o,"yOrigin",u,w),$r(a,o,"xOffset",h,o.xOffset),$r(a,o,"yOffset",d,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Pl=function(e,t){var i=e._gsap||new Ry(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=ci(e,Kn)||"0",u,h,d,p,x,g,_,f,m,S,M,w,A,v,E,P,R,U,k,H,D,G,$,B,L,O,z,q,Q,de,X,ue;return u=h=d=g=_=f=m=S=M=0,p=x=1,i.svg=!!(e.getCTM&&Gy(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[kt]!=="none"?l[kt]:"")),r.scale=r.rotate=r.translate="none"),v=Im(e,i.svg),i.svg&&(i.uncache?(L=e.getBBox(),c=i.xOrigin-L.x+"px "+(i.yOrigin-L.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),Nh(e,B||c,!!B||i.originIsAbsolute,i.smooth!==!1,v)),w=i.xOrigin||0,A=i.yOrigin||0,v!==Cl&&(U=v[0],k=v[1],H=v[2],D=v[3],u=G=v[4],h=$=v[5],v.length===6?(p=Math.sqrt(U*U+k*k),x=Math.sqrt(D*D+H*H),g=U||k?ra(k,U)*Ls:0,m=H||D?ra(H,D)*Ls+g:0,m&&(x*=Math.abs(Math.cos(m*Ga))),i.svg&&(u-=w-(w*U+A*H),h-=A-(w*k+A*D))):(ue=v[6],de=v[7],z=v[8],q=v[9],Q=v[10],X=v[11],u=v[12],h=v[13],d=v[14],E=ra(ue,Q),_=E*Ls,E&&(P=Math.cos(-E),R=Math.sin(-E),B=G*P+z*R,L=$*P+q*R,O=ue*P+Q*R,z=G*-R+z*P,q=$*-R+q*P,Q=ue*-R+Q*P,X=de*-R+X*P,G=B,$=L,ue=O),E=ra(-H,Q),f=E*Ls,E&&(P=Math.cos(-E),R=Math.sin(-E),B=U*P-z*R,L=k*P-q*R,O=H*P-Q*R,X=D*R+X*P,U=B,k=L,H=O),E=ra(k,U),g=E*Ls,E&&(P=Math.cos(E),R=Math.sin(E),B=U*P+k*R,L=G*P+$*R,k=k*P-U*R,$=$*P-G*R,U=B,G=L),_&&Math.abs(_)+Math.abs(g)>359.9&&(_=g=0,f=180-f),p=qt(Math.sqrt(U*U+k*k+H*H)),x=qt(Math.sqrt($*$+ue*ue)),E=ra(G,$),m=Math.abs(E)>2e-4?E*Ls:0,M=X?1/(X<0?-X:X):0),i.svg&&(B=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Wy(ci(e,kt)),B&&e.setAttribute("transform",B))),Math.abs(m)>90&&Math.abs(m)<270&&(s?(p*=-1,m+=g<=0?180:-180,g+=g<=0?180:-180):(x*=-1,m+=m<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=d+a,i.scaleX=qt(p),i.scaleY=qt(x),i.rotation=qt(g)+o,i.rotationX=qt(_)+o,i.rotationY=qt(f)+o,i.skewX=m+o,i.skewY=S+o,i.transformPerspective=M+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Kn]=Bu(c)),i.xOffset=i.yOffset=0,i.force3D=di.force3D,i.renderTransform=i.svg?Dw:By?jy:Nw,i.uncache=0,i},Bu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Kd=function(e,t,i){var r=bn(t);return qt(parseFloat(t)+parseFloat(fs(e,"x",i+"px",r)))+r},Nw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,jy(e,t)},Es="0deg",No="0px",ws=") ",jy=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,h=i.rotationX,d=i.skewX,p=i.skewY,x=i.scaleX,g=i.scaleY,_=i.transformPerspective,f=i.force3D,m=i.target,S=i.zOrigin,M="",w=f==="auto"&&e&&e!==1||f===!0;if(S&&(h!==Es||u!==Es)){var A=parseFloat(u)*Ga,v=Math.sin(A),E=Math.cos(A),P;A=parseFloat(h)*Ga,P=Math.cos(A),a=Kd(m,a,v*P*-S),o=Kd(m,o,-Math.sin(A)*-S),l=Kd(m,l,E*P*-S+S)}_!==No&&(M+="perspective("+_+ws),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(w||a!==No||o!==No||l!==No)&&(M+=l!==No||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ws),c!==Es&&(M+="rotate("+c+ws),u!==Es&&(M+="rotateY("+u+ws),h!==Es&&(M+="rotateX("+h+ws),(d!==Es||p!==Es)&&(M+="skew("+d+", "+p+ws),(x!==1||g!==1)&&(M+="scale("+x+", "+g+ws),m.style[kt]=M||"translate(0, 0)"},Dw=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,h=i.scaleX,d=i.scaleY,p=i.target,x=i.xOrigin,g=i.yOrigin,_=i.xOffset,f=i.yOffset,m=i.forceCSS,S=parseFloat(a),M=parseFloat(o),w,A,v,E,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ga,c*=Ga,w=Math.cos(l)*h,A=Math.sin(l)*h,v=Math.sin(l-c)*-d,E=Math.cos(l-c)*d,c&&(u*=Ga,P=Math.tan(c-u),P=Math.sqrt(1+P*P),v*=P,E*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),w*=P,A*=P)),w=qt(w),A=qt(A),v=qt(v),E=qt(E)):(w=h,E=d,A=v=0),(S&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(S=fs(p,"x",a,"px"),M=fs(p,"y",o,"px")),(x||g||_||f)&&(S=qt(S+x-(x*w+g*v)+_),M=qt(M+g-(x*A+g*E)+f)),(r||s)&&(P=p.getBBox(),S=qt(S+r/100*P.width),M=qt(M+s/100*P.height)),P="matrix("+w+","+A+","+v+","+E+","+S+","+M+")",p.setAttribute("transform",P),m&&(p.style[kt]=P)},Iw=function(e,t,i,r,s){var a=360,o=fn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ls:1),c=l-r,u=r+c+"deg",h,d;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*E_)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*E_)%a-~~(c/a)*a)),e._pt=d=new $n(e._pt,t,i,r,c,gw),d.e=u,d.u="deg",e._props.push(i),d},P_=function(e,t){for(var i in t)e[i]=t[i];return e},Uw=function(e,t,i){var r=P_({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,u,h,d,p,x;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[kt]=t,o=Pl(i,1),ds(i,kt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[kt],a[kt]=t,o=Pl(i,1),a[kt]=c);for(l in Pr)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(p=bn(c),x=bn(u),h=p!==x?fs(i,l,c,x):parseFloat(c),d=parseFloat(u),e._pt=new $n(e._pt,o,l,h,d-h,Ch),e._pt.u=x||0,e._props.push(l));P_(o,r)};qn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",a=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(o){return e<2?n+o:"border"+o+n});zu[e>1?"border"+n:n]=function(o,l,c,u,h){var d,p;if(arguments.length<4)return d=a.map(function(x){return gr(o,x,c)}),p=d.join(" "),p.split(d[0]).length===5?d[0]:p;d=(u+"").split(" "),p={},a.forEach(function(x,g){return p[x]=d[g]=d[g]||d[(g-1)/2|0]}),o.init(l,p,h)}});var Xy={name:"css",register:Lh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var a=this._props,o=e.style,l=i.vars.startAt,c,u,h,d,p,x,g,_,f,m,S,M,w,A,v,E,P;Lm||Lh(),this.styles=this.styles||zy(e),E=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ri[g]&&Cy(g,t,i,r,e,s)))){if(p=typeof u,x=zu[g],p==="function"&&(u=u.call(i,r,e,s),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=Tl(u)),x)x(this,e,g,u,i)&&(v=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",os.lastIndex=0,os.test(c)||(_=bn(c),f=bn(u),f?_!==f&&(c=fs(e,g,c,f)+f):_&&(u+=_)),this.add(o,"setProperty",c,u,r,s,0,0,g),a.push(g),E.push(g,0,o[g]);else if(p!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,r,e,s):l[g],fn(c)&&~c.indexOf("random(")&&(c=Tl(c)),bn(c+"")||c==="auto"||(c+=di.units[g]||bn(gr(e,g))||""),(c+"").charAt(1)==="="&&(c=gr(e,g))):c=gr(e,g),d=parseFloat(c),m=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),m&&(u=u.substr(2)),h=parseFloat(u),g in Zi&&(g==="autoAlpha"&&(d===1&&gr(e,"visibility")==="hidden"&&h&&(d=0),E.push("visibility",0,o.visibility),$r(this,o,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Zi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Pr,S){if(this.styles.save(g),P=u,p==="string"&&u.substring(0,6)==="var(--"){if(u=ci(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=ci(e,"perspective"),R?e.style.perspective=R:ds(e,"perspective")}h=parseFloat(u)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Pl(e,t.parseTransform),A=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new $n(this._pt,o,kt,0,1,w.renderTransform,w,0,-1),M.dep=1),g==="scale")this._pt=new $n(this._pt,w,"scaleY",w.scaleY,(m?Ba(w.scaleY,m+h):h)-w.scaleY||0,Ch),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){E.push(Kn,0,o[Kn]),u=Pw(u),w.svg?Nh(e,u,0,A,0,this):(f=parseFloat(u.split(" ")[2])||0,f!==w.zOrigin&&$r(this,w,"zOrigin",w.zOrigin,f),$r(this,o,g,Bu(c),Bu(u)));continue}else if(g==="svgOrigin"){Nh(e,u,1,A,0,this);continue}else if(g in Vy){Iw(this,w,g,d,m?Ba(d,m+u):u);continue}else if(g==="smoothOrigin"){$r(this,w,"smooth",w.smooth,u);continue}else if(g==="force3D"){w[g]=u;continue}else if(g==="transform"){Uw(this,u,e);continue}}else g in o||(g=ro(g)||g);if(S||(h||h===0)&&(d||d===0)&&!mw.test(u)&&g in o)_=(c+"").substr((d+"").length),h||(h=0),f=bn(u)||(g in di.units?di.units[g]:_),_!==f&&(d=fs(e,g,c,f)),this._pt=new $n(this._pt,S?w:o,g,d,(m?Ba(d,m+h):h)-d,!S&&(f==="px"||g==="zIndex")&&t.autoRound!==!1?xw:Ch),this._pt.u=f||0,S&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=vw):_!==f&&f!=="%"&&(this._pt.b=c,this._pt.r=_w);else if(g in o)Cw.call(this,e,g,c,m?m+u:u);else if(g in e)this.add(e,g,c||e[g],m?m+u:u,r,s);else if(g!=="parseTransform"){Sm(g,u);continue}S||(g in o?E.push(g,0,o[g]):typeof e[g]=="function"?E.push(g,2,e[g]()):E.push(g,1,c||e[g])),a.push(g)}}v&&Iy(this)},render:function(e,t){if(t.tween._time||!Nm())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:gr,aliases:Zi,getSetter:function(e,t,i){var r=Zi[t];return r&&r.indexOf(",")<0&&(t=r),t in Pr&&t!==Kn&&(e._gsap.x||gr(e,"x"))?i&&M_===i?t==="scale"?Ew:Mw:(M_=i||{})&&(t==="scale"?ww:Tw):e.style&&!vm(e.style[t])?yw:~t.indexOf("-")?Sw:Cm(e,t)},core:{_removeProperty:ds,_getMatrix:Im}};Qn.utils.checkPrefix=ro;Qn.core.getStyleSaver=zy;(function(n,e,t,i){var r=qn(n+","+e+","+t,function(s){Pr[s]=1});qn(e,function(s){di.units[s]="deg",Vy[s]=1}),Zi[r[13]]=n+","+e,qn(i,function(s){var a=s.split(":");Zi[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){di.units[n]="px"});Qn.registerPlugin(Xy);var it=Qn.registerPlugin(Xy)||Qn;it.core.Tween;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Yy=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=Te.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...o},l)=>Te.createElement("svg",{ref:l,...Fw,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:Yy("lucide",r),...o},[...a.map(([c,u])=>Te.createElement(c,u)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=(n,e)=>{const t=Te.forwardRef(({className:i,...r},s)=>Te.createElement(kw,{ref:s,iconNode:e,className:Yy(`lucide-${Ow(n)}`,i),...r}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=Jt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=Jt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=Jt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=Jt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=Jt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=Jt("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=Jt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=Jt("Focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=Jt("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=Jt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=Jt("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=Jt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=Jt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=Jt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=Jt("Snowflake",[["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"m20 16-4-4 4-4",key:"rquw4f"}],["path",{d:"m4 8 4 4-4 4",key:"12s3z9"}],["path",{d:"m16 4-4 4-4-4",key:"1tumq1"}],["path",{d:"m8 20 4-4 4 4",key:"9p200w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=Jt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=Jt("Wind",[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=Jt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=Jt("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eT=Jt("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),tT=["01 // LOADING 9,400 SUPPLIED BUILDING PROFILES","02 // FITTING WASTE & ANOMALY SCREENING ENGINE","03 // COMPILING HOURLY ENERGY FORECAST BASELINES","04 // LOCKING COMFORT & FRESH-AIR SAFETY LIMITS","05 // RENDERING 3D ARCHITECTURAL GLASS TWIN"];function nT({onComplete:n}){const e=Te.useRef(null),t=Te.useRef(null),i=Te.useRef(null),r=Te.useRef(n);return r.current=n,Te.useEffect(()=>{const s=it.context(()=>{const a=it.timeline({onComplete:()=>{it.to(e.current,{yPercent:-100,duration:.48,ease:"power3.inOut",force3D:!0,onComplete:()=>{var l;return(l=r.current)==null?void 0:l.call(r)}})}}),o={val:0};a.fromTo(".boot-col",{scaleY:0,transformOrigin:"bottom center"},{scaleY:1,duration:.45,stagger:.045,ease:"expo.out",force3D:!0}).fromTo(".boot-headline",{y:18,opacity:0},{y:0,opacity:1,duration:.4,ease:"power3.out",force3D:!0},"-=0.3").fromTo(".boot-line",{x:-10,opacity:0},{x:0,opacity:1,duration:.2,stagger:.1,ease:"power2.out",force3D:!0},"-=0.22").fromTo(t.current,{scaleX:0,transformOrigin:"left center"},{scaleX:1,duration:.95,ease:"power2.inOut",force3D:!0},.18).to(o,{val:100,duration:.95,ease:"power2.inOut",onUpdate:()=>{i.current&&(i.current.textContent=`${Math.round(o.val)}%`)}},.18)},e);return()=>s.revert()},[]),y.jsxs("div",{ref:e,className:"boot-overlay",children:[y.jsx("div",{className:"boot-grid-bg"}),y.jsxs("div",{style:{position:"relative",maxWidth:560,width:"100%"},children:[y.jsxs("div",{style:{display:"flex",alignItems:"flex-end",gap:6,height:52,marginBottom:22},children:[[28,46,54,42,30,48,36].map((s,a)=>y.jsx("div",{className:"boot-col",style:{width:8,height:s,borderRadius:3,background:a===2?"var(--coral)":a%2===0?"var(--accent)":"var(--secondary)"}},a)),y.jsxs("div",{className:"boot-headline",style:{marginLeft:14},children:[y.jsx("div",{style:{fontSize:10.5,letterSpacing:"0.18em",color:"var(--accent-text)"},className:"font-mono",children:"SMART BUILDING INTELLIGENCE // BOOT"}),y.jsx("h1",{style:{margin:"2px 0 0",fontSize:30,fontWeight:800,color:"var(--text-main)"},children:"EcoPulse Agent"})]})]}),y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:22},children:tT.map((s,a)=>y.jsxs("div",{className:"boot-line font-mono",style:{fontSize:11.5,color:"var(--text-muted)",display:"flex",gap:8},children:[y.jsx("span",{style:{color:"var(--secondary-text)"},children:"OK"}),y.jsx("span",{children:s})]},a))}),y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:6},className:"font-mono",children:[y.jsx("span",{style:{color:"var(--text-dim)"},children:"PREPARING 3D BUILDING TWIN"}),y.jsx("span",{ref:i,style:{color:"var(--accent-text)",fontWeight:700},children:"0%"})]}),y.jsx("div",{style:{height:4,background:"var(--accent-soft)",borderRadius:99,overflow:"hidden"},children:y.jsx("div",{ref:t,style:{width:"100%",height:"100%",transform:"scaleX(0)",transformOrigin:"left center",background:"linear-gradient(90deg, var(--accent), var(--secondary), var(--coral))"}})})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Um="187",Va={ROTATE:0,DOLLY:1,PAN:2},Da={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iT=0,N_=1,rT=2,tu=1,sT=2,Wo=3,$s=0,Zn=1,vr=2,Wa=0,rl=1,D_=2,I_=3,U_=4,aT=5,va=100,oT=101,lT=102,cT=103,uT=104,dT=200,fT=201,hT=202,pT=203,Ky=204,Zy=205,mT=206,gT=207,_T=208,vT=209,xT=210,yT=211,ST=212,MT=213,ET=214,Dh=0,Ih=1,Uh=2,Ll=3,Oh=4,Fh=5,kh=6,zh=7,Qy=0,wT=1,TT=2,Er=0,Jy=1,eS=2,tS=3,Om=4,nS=5,iS=6,rS=7,sS=300,so=301,Nl=302,Zd=303,Qd=304,Dl=1e3,Sr=1001,Bh=1002,mn=1003,AT=1004,_c=1005,Vn=1006,Jd=1007,Kr=1008,ai=1009,aS=1010,oS=1011,Il=1012,Fm=1013,sr=1014,Qi=1015,ar=1016,km=1017,zm=1018,ao=1020,lS=35902,cS=35899,uS=1021,dS=1022,Ji=1023,hs=1026,Zr=1027,fS=1028,Bm=1029,Ks=1030,Hm=1031,Gm=1033,nu=33776,iu=33777,ru=33778,su=33779,Hh=35840,Gh=35841,Vh=35842,Wh=35843,jh=36196,Xh=37492,Yh=37496,qh=37488,$h=37489,Gu=37490,Kh=37491,Zh=37808,Qh=37809,Jh=37810,ep=37811,tp=37812,np=37813,ip=37814,rp=37815,sp=37816,ap=37817,op=37818,lp=37819,cp=37820,up=37821,dp=36492,fp=36494,hp=36495,pp=36283,mp=36284,Vu=36285,gp=36286,bT=3200,_p=0,RT=1,Wr="",Tn="srgb",Wu="srgb-linear",ju="linear",gt="srgb",ef=7680,CT=519,PT=512,LT=513,NT=514,hS=515,DT=516,IT=517,pS=518,mS=519,UT=35044,O_="300 es",Fi=2e3,Ul=2001;function OT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function FT(){const n=Xu("canvas");return n.style.display="block",n}const F_={};function k_(...n){const e="THREE."+n.shift();console.log(e,...n)}function gS(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=gS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=gS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ja(...n){const e=n.join(" ");e in F_||(F_[e]=!0,je(...n))}function kT(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const zT={[Dh]:Dh,[Uh]:kh,[Oh]:Oh,[Ll]:Fh,[Ih]:Ih,[kh]:Uh,[zh]:zh,[Fh]:Ll};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=Math.PI/180,vp=180/Math.PI;function Vl(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function BT(n,e){return(n%e+e)%e}function tf(n,e,t){return(1-t)*n+t*e}function HT(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GT(n,e){if(e.constructor===Float32Array)return n;const t=Vm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function VT(n,e){if(e.constructor===Float32Array)return n;const t=Vm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const WT={DEG2RAD:au},Jm=class Jm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jm.prototype.isVector2=!0;let Be=Jm;class ps{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(h!==g||l!==d||c!==p||u!==x){let _=l*d+c*p+u*x+h*g;_<0&&(d=-d,p=-p,x=-x,g=-g,_=-_);let f=1-o;if(_<.9995){const m=Math.acos(_),S=Math.sin(m);f=Math.sin(f*m)/S,o=Math.sin(o*m)/S,l=l*f+d*o,c=c*f+p*o,u=u*f+x*o,h=h*f+g*o}else{l=l*f+d*o,c=c*f+p*o,u=u*f+x*o,h=h*f+g*o;const m=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=m,c*=m,u*=m,h*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],d=s[a+1],p=s[a+2],x=s[a+3];return e[t]=o*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-o*p,e[t+2]=c*x+u*p+o*d-l*h,e[t+3]=u*x-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const eg=class eg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eg.prototype.isVector3=!0;let j=eg;const nf=new j,z_=new ps,tg=class tg{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],x=i[8],g=r[0],_=r[3],f=r[6],m=r[1],S=r[4],M=r[7],w=r[2],A=r[5],v=r[8];return s[0]=a*g+o*m+l*w,s[3]=a*_+o*S+l*A,s[6]=a*f+o*M+l*v,s[1]=c*g+u*m+h*w,s[4]=c*_+u*S+h*A,s[7]=c*f+u*M+h*v,s[2]=d*g+p*m+x*w,s[5]=d*_+p*S+x*A,s[8]=d*f+p*M+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,p=c*s-a*l,x=t*h+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=h*g,e[1]=(r*c-u*i)*g,e[2]=(o*i-r*a)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,t)),this}rotate(e){return ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tg.prototype.isMatrix3=!0;let Ye=tg;const rf=new Ye,B_=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jT(){const n={enabled:!0,workingColorSpace:Wu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===gt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(r.r=Xa(r.r),r.g=Xa(r.g),r.b=Xa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wr?ju:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wu]:{primaries:e,whitePoint:i,transfer:ju,toXYZ:B_,fromXYZ:H_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:B_,fromXYZ:H_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}const rt=jT();function wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let sa;class XT{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=Xu("canvas")),sa.width=e.width,sa.height=e.height;const r=sa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wr(t[i]/255)*255):t[i]=wr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let YT=0;class Wm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=Vl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sf(r[a].image)):s.push(sf(r[a]))}else s=sf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function sf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?XT.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let qT=0;const af=new j;class Cn extends ys{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=Sr,r=Sr,s=Vn,a=Kr,o=Ji,l=ai,c=Cn.DEFAULT_ANISOTROPY,u=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qT++}),this.uuid=Vl(),this.name="",this.source=new Wm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dl:e.x=e.x-Math.floor(e.x);break;case Sr:e.x=e.x<0?0:1;break;case Bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dl:e.y=e.y-Math.floor(e.y);break;case Sr:e.y=e.y<0?0:1;break;case Bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=sS;Cn.DEFAULT_ANISOTROPY=1;const ng=class ng{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],g=l[2],_=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(p+1)/2,w=(f+1)/2,A=(u+d)/4,v=(h+g)/4,E=(x+_)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=v/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=v/s,r=E/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-x)*(_-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(_-x)/m,this.y=(h-g)/m,this.z=(d-u)/m,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ng.prototype.isVector4=!0;let zt=ng;class $T extends ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends $T{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _S extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KT extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qu=class qu{constructor(e,t,i,r,s,a,o,l,c,u,h,d,p,x,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,d,p,x,g,_)}set(e,t,i,r,s,a,o,l,c,u,h,d,p,x,g,_){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/aa.setFromMatrixColumn(e,0).length(),s=1/aa.setFromMatrixColumn(e,1).length(),a=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,p=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d+g*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d-g*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=g-d*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-g*h}else if(e.order==="XZY"){const d=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZT,e,QT)}lookAt(e,t,i){const r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ur.crossVectors(i,ei),Ur.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ur.crossVectors(i,ei)),Ur.normalize(),vc.crossVectors(ei,Ur),r[0]=Ur.x,r[4]=vc.x,r[8]=ei.x,r[1]=Ur.y,r[5]=vc.y,r[9]=ei.y,r[2]=Ur.z,r[6]=vc.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],x=i[2],g=i[6],_=i[10],f=i[14],m=i[3],S=i[7],M=i[11],w=i[15],A=r[0],v=r[4],E=r[8],P=r[12],R=r[1],U=r[5],k=r[9],H=r[13],D=r[2],G=r[6],$=r[10],B=r[14],L=r[3],O=r[7],z=r[11],q=r[15];return s[0]=a*A+o*R+l*D+c*L,s[4]=a*v+o*U+l*G+c*O,s[8]=a*E+o*k+l*$+c*z,s[12]=a*P+o*H+l*B+c*q,s[1]=u*A+h*R+d*D+p*L,s[5]=u*v+h*U+d*G+p*O,s[9]=u*E+h*k+d*$+p*z,s[13]=u*P+h*H+d*B+p*q,s[2]=x*A+g*R+_*D+f*L,s[6]=x*v+g*U+_*G+f*O,s[10]=x*E+g*k+_*$+f*z,s[14]=x*P+g*H+_*B+f*q,s[3]=m*A+S*R+M*D+w*L,s[7]=m*v+S*U+M*G+w*O,s[11]=m*E+S*k+M*$+w*z,s[15]=m*P+S*H+M*B+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],g=e[7],_=e[11],f=e[15],m=l*p-c*d,S=o*p-c*h,M=o*d-l*h,w=a*p-c*u,A=a*d-l*u,v=a*h-o*u;return t*(g*m-_*S+f*M)-i*(x*m-_*w+f*A)+r*(x*S-g*w+f*v)-s*(x*M-g*A+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],g=e[13],_=e[14],f=e[15],m=t*o-i*a,S=t*l-r*a,M=t*c-s*a,w=i*l-r*o,A=i*c-s*o,v=r*c-s*l,E=u*g-h*x,P=u*_-d*x,R=u*f-p*x,U=h*_-d*g,k=h*f-p*g,H=d*f-p*_,D=m*H-S*k+M*U+w*R-A*P+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return e[0]=(o*H-l*k+c*U)*G,e[1]=(r*k-i*H-s*U)*G,e[2]=(g*v-_*A+f*w)*G,e[3]=(d*A-h*v-p*w)*G,e[4]=(l*R-a*H-c*P)*G,e[5]=(t*H-r*R+s*P)*G,e[6]=(_*M-x*v-f*S)*G,e[7]=(u*v-d*M+p*S)*G,e[8]=(a*k-o*R+c*E)*G,e[9]=(i*R-t*k-s*E)*G,e[10]=(x*A-g*M+f*m)*G,e[11]=(h*M-u*A-p*m)*G,e[12]=(o*P-a*U-l*E)*G,e[13]=(t*U-i*P+r*E)*G,e[14]=(g*S-x*w-_*m)*G,e[15]=(u*w-h*S+d*m)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,p=s*u,x=s*h,g=a*u,_=a*h,f=o*h,m=l*c,S=l*u,M=l*h,w=i.x,A=i.y,v=i.z;return r[0]=(1-(g+f))*w,r[1]=(p+M)*w,r[2]=(x-S)*w,r[3]=0,r[4]=(p-M)*A,r[5]=(1-(d+f))*A,r[6]=(_+m)*A,r[7]=0,r[8]=(x+S)*v,r[9]=(_-m)*v,r[10]=(1-(d+g))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=aa.set(r[0],r[1],r[2]).length();const o=aa.set(r[4],r[5],r[6]).length(),l=aa.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Pi.copy(this);const c=1/a,u=1/o,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,t.setFromRotationMatrix(Pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Fi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===Fi)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ul)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Fi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===Fi)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===Ul)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qu.prototype.isMatrix4=!0;let Dt=qu;const aa=new j,Pi=new Dt,ZT=new j(0,0,0),QT=new j(1,1,1),Ur=new j,vc=new j,ei=new j,G_=new Dt,V_=new ps;class ms{constructor(e=0,t=0,i=0,r=ms.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return G_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return V_.setFromEuler(this),this.setFromQuaternion(V_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ms.DEFAULT_ORDER="XYZ";class jm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let JT=0;const W_=new j,oa=new ps,lr=new Dt,xc=new j,Do=new j,eA=new j,tA=new ps,j_=new j(1,0,0),X_=new j(0,1,0),Y_=new j(0,0,1),q_={type:"added"},nA={type:"removed"},la={type:"childadded",child:null},of={type:"childremoved",child:null};class vn extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JT++}),this.uuid=Vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new j,t=new ms,i=new ps,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ye}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(j_,e)}rotateY(e){return this.rotateOnAxis(X_,e)}rotateZ(e){return this.rotateOnAxis(Y_,e)}translateOnAxis(e,t){return W_.copy(e).applyQuaternion(this.quaternion),this.position.add(W_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(j_,e)}translateY(e){return this.translateOnAxis(X_,e)}translateZ(e){return this.translateOnAxis(Y_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xc.copy(e):xc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Do,xc,this.up):lr.lookAt(xc,Do,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),oa.setFromRotationMatrix(lr),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q_),la.child=e,this.dispatchEvent(la),la.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nA),of.child=e,this.dispatchEvent(of),of.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q_),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,eA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,tA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vn.DEFAULT_UP=new j(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class er extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iA={type:"move"};class lf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const _=t.getJointPose(g,i),f=this._getHandJoint(c,g);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iA)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const vS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},yc={h:0,s:0,l:0};function cf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=BT(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=cf(a,s,e+1/3),this.g=cf(a,s,e),this.b=cf(a,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const i=vS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return rt.workingToColorSpace(En.copy(this),e),Math.round(et(En.r*255,0,255))*65536+Math.round(et(En.g*255,0,255))*256+Math.round(et(En.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(En.copy(this),t);const i=En.r,r=En.g,s=En.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Tn){rt.workingToColorSpace(En.copy(this),e);const t=En.r,i=En.g,r=En.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(yc);const i=tf(Or.h,yc.h,t),r=tf(Or.s,yc.s,t),s=tf(Or.l,yc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new He;He.NAMES=vS;class rA extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new j,cr=new j,uf=new j,ur=new j,ca=new j,ua=new j,$_=new j,df=new j,ff=new j,hf=new j,pf=new zt,mf=new zt,gf=new zt;class Oi{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Li.subVectors(e,t),r.cross(Li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Li.subVectors(r,t),cr.subVectors(i,t),uf.subVectors(e,t);const a=Li.dot(Li),o=Li.dot(cr),l=Li.dot(uf),c=cr.dot(cr),u=cr.dot(uf),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,x=(a*u-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(a,ur.y),l.addScaledVector(o,ur.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,t),mf.fromBufferAttribute(e,i),gf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pf,s.x),a.addScaledVector(mf,s.y),a.addScaledVector(gf,s.z),a}static isFrontFacing(e,t,i,r){return Li.subVectors(i,t),cr.subVectors(e,t),Li.cross(cr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Li.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Oi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ca.subVectors(r,i),ua.subVectors(s,i),df.subVectors(e,i);const l=ca.dot(df),c=ua.dot(df);if(l<=0&&c<=0)return t.copy(i);ff.subVectors(e,r);const u=ca.dot(ff),h=ua.dot(ff);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ca,a);hf.subVectors(e,s);const p=ca.dot(hf),x=ua.dot(hf);if(x>=0&&p<=x)return t.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ua,o);const _=u*x-p*h;if(_<=0&&h-u>=0&&p-x>=0)return $_.subVectors(s,r),o=(h-u)/(h-u+(p-x)),t.copy(r).addScaledVector($_,o);const f=1/(_+g+d);return a=g*f,o=d*f,t.copy(i).addScaledVector(ca,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wl{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(s,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sc.copy(i.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),Mc.subVectors(this.max,Io),da.subVectors(e.a,Io),fa.subVectors(e.b,Io),ha.subVectors(e.c,Io),Fr.subVectors(fa,da),kr.subVectors(ha,fa),Ts.subVectors(da,ha);let t=[0,-Fr.z,Fr.y,0,-kr.z,kr.y,0,-Ts.z,Ts.y,Fr.z,0,-Fr.x,kr.z,0,-kr.x,Ts.z,0,-Ts.x,-Fr.y,Fr.x,0,-kr.y,kr.x,0,-Ts.y,Ts.x,0];return!_f(t,da,fa,ha,Mc)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,da,fa,ha,Mc))?!1:(Ec.crossVectors(Fr,kr),t=[Ec.x,Ec.y,Ec.z],_f(t,da,fa,ha,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const dr=[new j,new j,new j,new j,new j,new j,new j,new j],Ni=new j,Sc=new Wl,da=new j,fa=new j,ha=new j,Fr=new j,kr=new j,Ts=new j,Io=new j,Mc=new j,Ec=new j,As=new j;function _f(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){As.fromArray(n,s);const o=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),u=i.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Kt=new j,wc=new Be;let sA=0;class Gs extends ys{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=UT,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?Vm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):GT(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):VT(e,this.array)}}class xS extends Gs{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yS extends Gs{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class In extends Gs{constructor(e,t,i){super(new Float32Array(e),t,i)}}const aA=new Wl,Uo=new j,vf=new j;class Xm{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):aA.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);const t=Uo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Uo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(vf)),this.expandByPoint(Uo.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let oA=0;const _i=new Dt,xf=new vn,pa=new j,ti=new Wl,Oo=new Wl,cn=new j;class Nr extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oA++}),this.uuid=Vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(OT(e)?yS:xS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return xf.lookAt(e),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new In(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xm);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Oo.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(ti.min,Oo.min),ti.expandByPoint(cn),cn.addVectors(ti.max,Oo.max),ti.expandByPoint(cn)):(ti.expandByPoint(Oo.min),ti.expandByPoint(Oo.max))}ti.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(e,c),cn.add(pa)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gs(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new j,l[P]=new j;const u=new j,h=new j,d=new j,p=new Be,x=new Be,g=new Be,_=new j,f=new j;function m(P,R,U){c[P]=c[R]=c[U]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),p.fromBufferAttribute(s,P),x.fromBufferAttribute(s,R),g.fromBufferAttribute(s,U),h.sub(u),d.sub(u),x.sub(p),g.sub(p);const k=1/(x.x*g.y-g.x*x.y);isFinite(k)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(k),f.copy(d).multiplyScalar(x.x).addScaledVector(h,-g.x).multiplyScalar(k),o[P].add(_),o[R].add(_),o[U].add(_),l[P].add(f),l[R].add(f),l[U].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){const U=S[P],k=U.start,H=U.count;for(let D=k,G=k+H;D<G;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new j,w=new j,A=new j,v=new j;function E(P){A.fromBufferAttribute(r,P),v.copy(A);const R=o[P];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),w.crossVectors(v,R);const k=w.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,k)}for(let P=0,R=i.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gs(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,u=new j,h=new j;if(e)for(let d=0,p=e.count;d<p;d+=3){const x=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,x=0;for(let g=0,_=l.length;g<_;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let f=0;f<u;f++)d[x++]=c[p++]}return new Gs(d,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nr,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yf=new j,lA=new j,cA=new Ye;class _r{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=yf.subVectors(i,t).cross(lA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(yf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cA.getNormalMatrix(e),r=this.coplanarPoint(yf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uA=0;class jl extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uA++}),this.uuid=Vl(),this.name="",this.type="Material",this.blending=rl,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ky,this.blendDst=Zy,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=CT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ef,this.stencilZFail=ef,this.stencilZPass=ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _r().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fr=new j,Sf=new j,Tc=new j,Ac=new j;class Ym{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sf.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ac.copy(this.origin).sub(Sf);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Tc),o=Ac.dot(this.direction),l=-Ac.dot(Tc),c=Ac.lengthSq(),u=Math.abs(1-a*a);let h,d,p,x;if(u>0)if(h=a*l-o,d=a*o-l,x=s*u,h>=0)if(d>=-x)if(d<=x){const g=1/u;h*=g,d*=g,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Sf).addScaledVector(Tc,d),p}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,x=t.x-a.x,g=t.y-a.y,_=t.z-a.z,f=i.x-a.x,m=i.y-a.y,S=i.z-a.z,M=Math.abs(l),w=Math.abs(c),A=Math.abs(u);let v,E,P,R,U,k,H,D,G,$,B,L;if(M>=w&&M>=A?(P=l,k=h,G=x,L=f,l>=0?(v=c,E=u,R=d,U=p,H=g,D=_,$=m,B=S):(v=u,E=c,R=p,U=d,H=_,D=g,$=S,B=m)):w>=A?(P=c,k=d,G=g,L=m,c>=0?(v=u,E=l,R=p,U=h,H=_,D=x,$=S,B=f):(v=l,E=u,R=h,U=p,H=x,D=_,$=f,B=S)):(P=u,k=p,G=_,L=S,u>=0?(v=l,E=c,R=h,U=d,H=x,D=g,$=f,B=m):(v=c,E=l,R=d,U=h,H=g,D=x,$=m,B=f)),P===0)return null;const O=v/P,z=E/P,q=1/P,Q=R-O*k,de=U-z*k,X=H-O*G,ue=D-z*G,ye=$-O*L,be=B-z*L,se=ye*ue-be*X,ze=Q*be-de*ye,Et=X*de-ue*Q;if(r){if(se<0||ze<0||Et<0)return null}else if((se<0||ze<0||Et<0)&&(se>0||ze>0||Et>0))return null;const De=se+ze+Et;if(De===0)return null;const at=q*(se*k+ze*G+Et*L);return(De>0?at<0:at>0)?null:this.at(at/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ni extends jl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Qy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const K_=new Dt,bs=new Ym,bc=new Xm,Z_=new j,Rc=new j,Cc=new j,Pc=new j,Mf=new j,Lc=new j,Q_=new j,Nc=new j;class Pe extends vn{constructor(e=new Nr,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Mf.fromBufferAttribute(h,e),a?Lc.addScaledVector(Mf,u):Lc.addScaledVector(Mf.sub(t),u))}t.add(Lc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(s),bs.copy(e.ray).recast(e.near),!(bc.containsPoint(bs.origin)===!1&&(bs.intersectSphere(bc,Z_)===null||bs.origin.distanceToSquared(Z_)>(e.far-e.near)**2))&&(K_.copy(s).invert(),bs.copy(e.ray).applyMatrix4(K_),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const _=d[x],f=a[_.materialIndex],m=Math.max(_.start,p.start),S=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let M=m,w=S;M<w;M+=3){const A=o.getX(M),v=o.getX(M+1),E=o.getX(M+2);r=Dc(this,f,e,i,c,u,h,A,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let _=x,f=g;_<f;_+=3){const m=o.getX(_),S=o.getX(_+1),M=o.getX(_+2);r=Dc(this,a,e,i,c,u,h,m,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){const _=d[x],f=a[_.materialIndex],m=Math.max(_.start,p.start),S=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=m,w=S;M<w;M+=3){const A=M,v=M+1,E=M+2;r=Dc(this,f,e,i,c,u,h,A,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let _=x,f=g;_<f;_+=3){const m=_,S=_+1,M=_+2;r=Dc(this,a,e,i,c,u,h,m,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function dA(n,e,t,i,r,s,a,o){let l;if(e.side===Zn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===$s,o),l===null)return null;Nc.copy(o),Nc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Nc);return c<t.near||c>t.far?null:{distance:c,point:Nc.clone(),object:n}}function Dc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Rc),n.getVertexPosition(l,Cc),n.getVertexPosition(c,Pc);const u=dA(n,e,t,i,Rc,Cc,Pc,Q_);if(u){const h=new j;Oi.getBarycoord(Q_,Rc,Cc,Pc,h),r&&(u.uv=Oi.getInterpolatedAttribute(r,o,l,c,h,new Be)),s&&(u.uv1=Oi.getInterpolatedAttribute(s,o,l,c,h,new Be)),a&&(u.normal=Oi.getInterpolatedAttribute(a,o,l,c,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new j,materialIndex:0};Oi.getNormal(Rc,Cc,Pc,d.normal),u.face=d,u.barycoord=h}return u}class fA extends Cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=mn,u=mn,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rs=new Xm,hA=new Be(.5,.5),Ic=new j;class Ol{constructor(e=new _r,t=new _r,i=new _r,r=new _r,s=new _r,a=new _r){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],x=s[8],g=s[9],_=s[10],f=s[11],m=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-a,p-u,f-x,w-m).normalize(),r[1].setComponents(c+a,p+u,f+x,w+m).normalize(),r[2].setComponents(c+o,p+h,f+g,w+S).normalize(),r[3].setComponents(c-o,p-h,f-g,w-S).normalize(),i)r[4].setComponents(l,d,_,M).normalize(),r[5].setComponents(c-l,p-d,f-_,w-M).normalize();else if(r[4].setComponents(c-l,p-d,f-_,w-M).normalize(),t===Fi)r[5].setComponents(c+l,p+d,f+_,w+M).normalize();else if(t===Ul)r[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const t=hA.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ic.x=r.normal.x>0?e.max.x:e.min.x,Ic.y=r.normal.y>0?e.max.y:e.min.y,Ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J_=new Dt;class qm{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];J_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ol),i[r].setFromProjectionMatrix(J_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ol),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new qm().copy(this)}}class SS extends Cn{constructor(e=[],t=so,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $m extends Cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oo extends Cn{constructor(e,t,i=sr,r,s,a,o=mn,l=mn,c,u=hs,h=1){if(u!==hs&&u!==Zr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class MS extends oo{constructor(e,t=sr,i=so,r,s,a=mn,o=mn,l,c=hs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ES extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ze extends Nr{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new In(c,3)),this.setAttribute("normal",new In(u,3)),this.setAttribute("uv",new In(h,2));function x(g,_,f,m,S,M,w,A,v,E,P){const R=M/v,U=w/E,k=M/2,H=w/2,D=A/2,G=v+1,$=E+1;let B=0,L=0;const O=new j;for(let z=0;z<$;z++){const q=z*U-H;for(let Q=0;Q<G;Q++){const de=Q*R-k;O[g]=de*m,O[_]=q*S,O[f]=D,c.push(O.x,O.y,O.z),O[g]=0,O[_]=0,O[f]=A>0?1:-1,u.push(O.x,O.y,O.z),h.push(Q/v),h.push(1-z/E),B+=1}}for(let z=0;z<E;z++)for(let q=0;q<v;q++){const Q=d+q+G*z,de=d+q+G*(z+1),X=d+(q+1)+G*(z+1),ue=d+(q+1)+G*z;l.push(Q,de,ue),l.push(de,X,ue),L+=6}o.addGroup(p,L,P),p+=L,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wn extends Nr{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let x=0;const g=[],_=i/2;let f=0;m(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new In(h,3)),this.setAttribute("normal",new In(d,3)),this.setAttribute("uv",new In(p,2));function m(){const M=new j,w=new j;let A=0;const v=(t-e)/i;for(let E=0;E<=s;E++){const P=[],R=E/s,U=R*(t-e)+e;for(let k=0;k<=r;k++){const H=k/r,D=H*l+o,G=Math.sin(D),$=Math.cos(D);w.x=U*G,w.y=-R*i+_,w.z=U*$,h.push(w.x,w.y,w.z),M.set(G,v,$).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-R),P.push(x++)}g.push(P)}for(let E=0;E<r;E++)for(let P=0;P<s;P++){const R=g[P][E],U=g[P+1][E],k=g[P+1][E+1],H=g[P][E+1];(e>0||P!==0)&&(u.push(R,U,H),A+=3),(t>0||P!==s-1)&&(u.push(U,k,H),A+=3)}c.addGroup(f,A,0),f+=A}function S(M){const w=x,A=new Be,v=new j;let E=0;const P=M===!0?e:t,R=M===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,_*R,0),d.push(0,R,0),p.push(.5,.5),x++;const U=x;for(let k=0;k<=r;k++){const D=k/r*l+o,G=Math.cos(D),$=Math.sin(D);v.x=P*$,v.y=_*R,v.z=P*G,h.push(v.x,v.y,v.z),d.push(0,R,0),A.x=G*.5+.5,A.y=$*.5*R+.5,p.push(A.x,A.y),x++}for(let k=0;k<r;k++){const H=w+k,D=U+k;M===!0?u.push(D,D+1,H):u.push(D+1,D,H),E+=3}c.addGroup(f,E,M===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vs extends Nr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,p=[],x=[],g=[],_=[];for(let f=0;f<u;f++){const m=f*d-a;for(let S=0;S<c;S++){const M=S*h-s;x.push(M,-m,0),g.push(0,0,1),_.push(S/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){const S=m+c*f,M=m+c*(f+1),w=m+1+c*(f+1),A=m+1+c*f;p.push(S,M,A),p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new In(x,3)),this.setAttribute("normal",new In(g,3)),this.setAttribute("uv",new In(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xl extends Nr{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new j,d=new j,p=[],x=[],g=[],_=[];for(let f=0;f<=i;f++){const m=[],S=f/i,M=a+S*o,w=e*Math.cos(M),A=Math.sqrt(e*e-w*w);let v=0;f===0&&a===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const P=E/t,R=r+P*s;h.x=-A*Math.cos(R),h.y=w,h.z=A*Math.sin(R),x.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),_.push(P+v,1-S),m.push(c++)}u.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const S=u[f][m+1],M=u[f][m],w=u[f+1][m],A=u[f+1][m+1];(f!==0||a>0)&&p.push(S,M,A),(f!==i-1||l<Math.PI)&&p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new In(x,3)),this.setAttribute("normal",new In(g,3)),this.setAttribute("uv",new In(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function lo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(e0(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(e0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ln(n){const e={};for(let t=0;t<n.length;t++){const i=lo(n[t]);for(const r in i)e[r]=i[r]}return e}function e0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pA(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const mA={clone:lo,merge:Ln};var gA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_A=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zs extends jl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gA,this.fragmentShader=_A,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=pA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vA extends Zs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class At extends jl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t0 extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ja('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ja('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xA extends jl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yA extends jl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Km extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class SA extends Km{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ef=new Dt,n0=new j,i0=new j;class TS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ul||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uc=new j,Oc=new ps,Wi=new j;class AS extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,Oc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Oc,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Uc,Oc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Oc,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zr=new j,r0=new Be,s0=new Be;class Si extends AS{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vp*2*Math.atan(Math.tan(au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,s0),t.subVectors(s0,r0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(au*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class MA extends TS{constructor(){super(new Si(90,1,.5,500)),this.isPointLightShadow=!0}}class a0 extends Km{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new MA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bS extends AS{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class EA extends TS{constructor(){super(new bS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class o0 extends Km{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new EA}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ma=-90,ga=1;class xp extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Si(ma,ga,e,t);r.layers=this.layers,this.add(r);const s=new Si(ma,ga,e,t);s.layers=this.layers,this.add(s);const a=new Si(ma,ga,e,t);a.layers=this.layers,this.add(a);const o=new Si(ma,ga,e,t);o.layers=this.layers,this.add(o);const l=new Si(ma,ga,e,t);l.layers=this.layers,this.add(l);const c=new Si(ma,ga,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class wA extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const l0=new Dt;class TA{constructor(e,t,i=0,r=1/0){this.ray=new Ym(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new jm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l0),this}intersectObject(e,t=!0,i=[]){return yp(e,this,i,t),i.sort(c0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)yp(e[r],this,i,t);return i.sort(c0),i}}function c0(n,e){return n.distance-e.distance}function yp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)yp(s[a],e,t,!0)}}class u0{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class AA extends ys{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function d0(n,e,t,i){const r=bA(i);switch(t){case uS:return n*e;case fS:return n*e/r.components*r.byteLength;case Bm:return n*e/r.components*r.byteLength;case Ks:return n*e*2/r.components*r.byteLength;case Hm:return n*e*2/r.components*r.byteLength;case dS:return n*e*3/r.components*r.byteLength;case Ji:return n*e*4/r.components*r.byteLength;case Gm:return n*e*4/r.components*r.byteLength;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ru:case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:case Wh:return Math.max(n,16)*Math.max(e,8)/4;case Hh:case Vh:return Math.max(n,8)*Math.max(e,8)/2;case jh:case Xh:case qh:case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yh:case Gu:case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ep:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case np:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ip:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ap:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case op:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case up:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dp:case fp:case hp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pp:case mp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vu:case gp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bA(n){switch(n){case ai:case aS:return{byteLength:1,components:1};case Il:case oS:case ar:return{byteLength:2,components:1};case km:case zm:return{byteLength:2,components:4};case sr:case Fm:case Qi:return{byteLength:4,components:1};case lS:case cS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Um}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Um);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function RS(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function RA(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){const x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const g=h[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var CA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,PA=`#ifdef USE_ALPHAHASH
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
#endif`,LA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UA=`#ifdef USE_AOMAP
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
#endif`,OA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FA=`#ifdef USE_BATCHING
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
#endif`,kA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GA=`#ifdef USE_IRIDESCENCE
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
#endif`,VA=`#ifdef USE_BUMPMAP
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
#endif`,WA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$A=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ZA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,QA=`#define PI 3.141592653589793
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
} // validated`,JA=`vec3 transformedNormal = objectNormal;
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
#endif`,eb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mb=`#ifdef USE_GRADIENTMAP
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
}`,gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tb=`PhysicalMaterial material;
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
#endif`,Ab=`uniform sampler2D dfgLUT;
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
}`,bb=`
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kb=`#if defined( USE_POINTS_UV )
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
#endif`,zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zb=`#ifdef USE_NORMALMAP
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
#endif`,Qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hR=`float getShadowMask() {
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
}`,pR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mR=`#ifdef USE_SKINNING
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
#endif`,gR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_R=`#ifdef USE_SKINNING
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
#endif`,vR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MR=`#ifdef USE_TRANSMISSION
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
#endif`,ER=`#ifdef USE_TRANSMISSION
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
#endif`,wR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CR=`uniform sampler2D t2D;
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
}`,PR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LR=`uniform float backgroundBlurriness;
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
}`,NR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IR=`#include <common>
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
}`,UR=`#if DEPTH_PACKING == 3200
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
}`,OR=`#define DISTANCE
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
}`,FR=`#define DISTANCE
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
}`,kR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BR=`uniform float scale;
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
}`,HR=`uniform vec3 diffuse;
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
}`,GR=`#include <common>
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
}`,VR=`uniform vec3 diffuse;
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
}`,WR=`#define LAMBERT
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
}`,jR=`#define LAMBERT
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
}`,XR=`#define MATCAP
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
}`,YR=`#define MATCAP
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
}`,qR=`#define NORMAL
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
}`,$R=`#define NORMAL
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
}`,KR=`#define PHONG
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
}`,ZR=`#define PHONG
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
}`,QR=`#define STANDARD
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
}`,JR=`#define STANDARD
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
}`,eC=`#define TOON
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
}`,tC=`#define TOON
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
}`,nC=`uniform float size;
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
}`,iC=`uniform vec3 diffuse;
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
}`,rC=`#include <common>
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
}`,sC=`uniform vec3 color;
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
}`,aC=`uniform float rotation;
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
}`,oC=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:CA,alphahash_pars_fragment:PA,alphamap_fragment:LA,alphamap_pars_fragment:NA,alphatest_fragment:DA,alphatest_pars_fragment:IA,aomap_fragment:UA,aomap_pars_fragment:OA,batching_pars_vertex:FA,batching_vertex:kA,begin_vertex:zA,beginnormal_vertex:BA,bsdfs:HA,iridescence_fragment:GA,bumpmap_pars_fragment:VA,clipping_planes_fragment:WA,clipping_planes_pars_fragment:jA,clipping_planes_pars_vertex:XA,clipping_planes_vertex:YA,color_fragment:qA,color_pars_fragment:$A,color_pars_vertex:KA,color_vertex:ZA,common:QA,defaultnormal_vertex:JA,displacementmap_pars_vertex:eb,displacementmap_vertex:tb,emissivemap_fragment:nb,emissivemap_pars_fragment:ib,colorspace_fragment:rb,colorspace_pars_fragment:sb,envmap_fragment:ab,envmap_common_pars_fragment:ob,envmap_pars_fragment:lb,envmap_pars_vertex:cb,envmap_physical_pars_fragment:yb,envmap_vertex:ub,fog_vertex:db,fog_pars_vertex:fb,fog_fragment:hb,fog_pars_fragment:pb,gradientmap_pars_fragment:mb,lightmap_pars_fragment:gb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:vb,lights_pars_begin:xb,lights_toon_fragment:Sb,lights_toon_pars_fragment:Mb,lights_phong_fragment:Eb,lights_phong_pars_fragment:wb,lights_physical_fragment:Tb,lights_physical_pars_fragment:Ab,lights_fragment_begin:bb,lights_fragment_maps:Rb,lights_fragment_end:Cb,lightprobes_pars_fragment:Pb,logdepthbuf_fragment:Lb,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Db,logdepthbuf_vertex:Ib,map_fragment:Ub,map_pars_fragment:Ob,map_particle_fragment:Fb,map_particle_pars_fragment:kb,metalnessmap_fragment:zb,metalnessmap_pars_fragment:Bb,morphinstance_vertex:Hb,morphcolor_vertex:Gb,morphnormal_vertex:Vb,morphtarget_pars_vertex:Wb,morphtarget_vertex:jb,normal_fragment_begin:Xb,normal_fragment_maps:Yb,normal_pars_fragment:qb,normal_pars_vertex:$b,normal_vertex:Kb,normalmap_pars_fragment:Zb,clearcoat_normal_fragment_begin:Qb,clearcoat_normal_fragment_maps:Jb,clearcoat_pars_fragment:eR,iridescence_pars_fragment:tR,opaque_fragment:nR,packing:iR,premultiplied_alpha_fragment:rR,project_vertex:sR,dithering_fragment:aR,dithering_pars_fragment:oR,roughnessmap_fragment:lR,roughnessmap_pars_fragment:cR,shadowmap_pars_fragment:uR,shadowmap_pars_vertex:dR,shadowmap_vertex:fR,shadowmask_pars_fragment:hR,skinbase_vertex:pR,skinning_pars_vertex:mR,skinning_vertex:gR,skinnormal_vertex:_R,specularmap_fragment:vR,specularmap_pars_fragment:xR,tonemapping_fragment:yR,tonemapping_pars_fragment:SR,transmission_fragment:MR,transmission_pars_fragment:ER,uv_pars_fragment:wR,uv_pars_vertex:TR,uv_vertex:AR,worldpos_vertex:bR,background_vert:RR,background_frag:CR,backgroundCube_vert:PR,backgroundCube_frag:LR,cube_vert:NR,cube_frag:DR,depth_vert:IR,depth_frag:UR,distance_vert:OR,distance_frag:FR,equirect_vert:kR,equirect_frag:zR,linedashed_vert:BR,linedashed_frag:HR,meshbasic_vert:GR,meshbasic_frag:VR,meshlambert_vert:WR,meshlambert_frag:jR,meshmatcap_vert:XR,meshmatcap_frag:YR,meshnormal_vert:qR,meshnormal_frag:$R,meshphong_vert:KR,meshphong_frag:ZR,meshphysical_vert:QR,meshphysical_frag:JR,meshtoon_vert:eC,meshtoon_frag:tC,points_vert:nC,points_frag:iC,shadow_vert:rC,shadow_frag:sC,sprite_vert:aC,sprite_frag:oC},we={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},qi={basic:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ln([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ln([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ln([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new He(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ln([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ln([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ln([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ln([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ln([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Ln([we.common,we.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Ln([we.lights,we.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};qi.physical={uniforms:Ln([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Fc={r:0,b:0,g:0},lC=new Dt,CS=new Ye;CS.set(-1,0,0,0,1,0,0,0,1);function cC(n,e,t,i,r,s){const a=new He(0);let o=r===!0?0:1,l,c,u=null,h=0,d=null;function p(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const M=m.backgroundBlurriness>0;S=e.get(S,M)}return S}function x(m){let S=!1;const M=p(m);M===null?_(a,o):M&&M.isColor&&(_(M,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(m,S){const M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new Pe(new Ze(1,1,1),new Zs({name:"BackgroundCubeMaterial",uniforms:lo(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lC.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(CS),c.material.toneMapped=rt.getTransfer(M.colorSpace)!==gt,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pe(new Vs(2,2),new Zs({name:"BackgroundMaterial",uniforms:lo(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,S){m.getRGB(Fc,wS(n)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,S,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,S=1){a.set(m),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(a,o)},render:x,addToRenderList:g,dispose:f}}function uC(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(U,k,H,D,G){let $=!1;const B=h(U,D,H,k);s!==B&&(s=B,c(s.object)),$=p(U,D,H,G),$&&x(U,D,H,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(U,k,H,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,k,H,D){const G=D.wireframe===!0;let $=i[k.id];$===void 0&&($={},i[k.id]=$);const B=U.isInstancedMesh===!0?U.id:0;let L=$[B];L===void 0&&(L={},$[B]=L);let O=L[H.id];O===void 0&&(O={},L[H.id]=O);let z=O[G];return z===void 0&&(z=d(l()),O[G]=z),z}function d(U){const k=[],H=[],D=[];for(let G=0;G<t;G++)k[G]=0,H[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:D,object:U,attributes:{},index:null}}function p(U,k,H,D){const G=s.attributes,$=k.attributes;let B=0;const L=H.getAttributes();for(const O in L)if(L[O].location>=0){const q=G[O];let Q=$[O];if(Q===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function x(U,k,H,D){const G={},$=k.attributes;let B=0;const L=H.getAttributes();for(const O in L)if(L[O].location>=0){let q=$[O];q===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(q=U.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),G[O]=Q,B++}s.attributes=G,s.attributesNum=B,s.index=D}function g(){const U=s.newAttributes;for(let k=0,H=U.length;k<H;k++)U[k]=0}function _(U){f(U,0)}function f(U,k){const H=s.newAttributes,D=s.enabledAttributes,G=s.attributeDivisors;H[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),G[U]!==k&&(n.vertexAttribDivisor(U,k),G[U]=k)}function m(){const U=s.newAttributes,k=s.enabledAttributes;for(let H=0,D=k.length;H<D;H++)k[H]!==U[H]&&(n.disableVertexAttribArray(H),k[H]=0)}function S(U,k,H,D,G,$,B){B===!0?n.vertexAttribIPointer(U,k,H,G,$):n.vertexAttribPointer(U,k,H,D,G,$)}function M(U,k,H,D){g();const G=D.attributes,$=H.getAttributes(),B=k.defaultAttributeValues;for(const L in $){const O=$[L];if(O.location>=0){let z=G[L];if(z===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),z!==void 0){const q=z.normalized,Q=z.itemSize,de=e.get(z);if(de===void 0)continue;const X=de.buffer,ue=de.type,ye=de.bytesPerElement,be=ue===n.INT||ue===n.UNSIGNED_INT||z.gpuType===Fm;if(z.isInterleavedBufferAttribute){const se=z.data,ze=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Et=z.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let De=0;De<O.locationSize;De++)f(O.location+De,se.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<O.locationSize;De++)_(O.location+De);n.bindBuffer(n.ARRAY_BUFFER,X);for(let De=0;De<O.locationSize;De++)S(O.location+De,Q/O.locationSize,ue,q,ze*ye,(Et+Q/O.locationSize*De)*ye,be)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)f(O.location+se,z.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<O.locationSize;se++)_(O.location+se);n.bindBuffer(n.ARRAY_BUFFER,X);for(let se=0;se<O.locationSize;se++)S(O.location+se,Q/O.locationSize,ue,q,Q*ye,Q/O.locationSize*se*ye,be)}}else if(B!==void 0){const q=B[L];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(O.location,q);break;case 3:n.vertexAttrib3fv(O.location,q);break;case 4:n.vertexAttrib4fv(O.location,q);break;default:n.vertexAttrib1fv(O.location,q)}}}}m()}function w(){P();for(const U in i){const k=i[U];for(const H in k){const D=k[H];for(const G in D){const $=D[G];for(const B in $)u($[B].object),delete $[B];delete D[G]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;const k=i[U.id];for(const H in k){const D=k[H];for(const G in D){const $=D[G];for(const B in $)u($[B].object),delete $[B];delete D[G]}}delete i[U.id]}function v(U){for(const k in i){const H=i[k];for(const D in H){const G=H[D];if(G[U.id]===void 0)continue;const $=G[U.id];for(const B in $)u($[B].object),delete $[B];delete G[U.id]}}}function E(U){for(const k in i){const H=i[k],D=U.isInstancedMesh===!0?U.id:0,G=H[D];if(G!==void 0){for(const $ in G){const B=G[$];for(const L in B)u(B[L].object),delete B[L];delete G[$]}delete H[D],Object.keys(H).length===0&&delete i[k]}}}function P(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:_,disableUnusedAttributes:m}}function dC(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function fC(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ji&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ai&&v!==Qi&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:A}}function hC(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new _r,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const x=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):c();else{const m=s?0:i,S=m*4;let M=f.clippingState||null;l.value=M,M=u(x,d,S,p);for(let w=0;w!==S;++w)M[w]=t[w];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,x){const g=h!==null?h.length:0;let _=null;if(g!==0){if(_=l.value,x!==!0||_===null){const f=p+g*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<f)&&(_=new Float32Array(f));for(let S=0,M=p;S!==g;++S,M+=4)a.copy(h[S]).applyMatrix4(m,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}class Zm extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new SS(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ze(5,5,5),s=new Zs({name:"CubemapFromEquirect",uniforms:lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Wa});s.uniforms.tEquirect.value=t;const a=new Pe(r,s),o=t.minFilter;return t.minFilter===Kr&&(t.minFilter=Vn),new xp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const f0=256,pC=3,mC=20,PS=256,LS=16,gC=3,_C=new j,vC=new He;class Yu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xp(1,10,null),this._boxMesh=new Pe(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=_C}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(vC));const _=new xp(i,r,u);return _.position.copy(o),_.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f0,HT(e))}_fromTexture(e,t){e.mapping===so||e.mapping===Nl?this._setSize(e.image.length===0?f0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=h0(e,!1,!1),i=Math.log2(e)-pC;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=h0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===so||e.mapping===Nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xC(),this._integrationMaterial=yC());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/LS);for(let a=0;a<=i;a++){const o=Yu.lodToRoughness(a,i);if(a>i-gC)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(PS*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=SC());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function h0(n,e,t){return new Zm(n,{minFilter:Kr,generateMipmaps:e,type:ar,colorSpace:Wu,depthBuffer:t})}function Yl(n,e,t){return new Zs({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Zn,blending:Wa,depthTest:!1,depthWrite:!1})}function xC(){return Yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function yC(){return Yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:LS}},`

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
	`)}function SC(){return Yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mC}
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
	`)}function p0(){return Yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m0(){return Yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function MC(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Zd||p===Qd)if(e.has(d)){const x=e.get(d).texture;return o(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const g=new Zm(x.height);return g.fromEquirectangularTexture(n,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,x=p===Zd||p===Qd,g=p===so||p===Nl;if(x||g){let _=t.get(d);const f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Yu(n)),_=x?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const m=d.image;return x&&m&&m.height>0||g&&m&&l(m)?(i===null&&(i=new Yu(n)),_=x?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function o(d,p){return p===Zd?d.mapping=so:p===Qd&&(d.mapping=Nl),d}function l(d){let p=0;const x=6;for(let g=0;g<x;g++)d[g]!==void 0&&p++;return p===x}function c(d){const p=d.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function EC(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ja("WebGLRenderer: "+i+" extension not supported."),r}}}function wC(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);const g=s.get(x);g&&(e.remove(g),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,g){return r[g.id]!==void 0||(g.addEventListener("dispose",o),r[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(x){const g=x.attributes;for(const _ in g)e.update(g[_],n.ARRAY_BUFFER)}function h(x){const g=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const m=g!==null?g.array.length:_.array.length/3-1,S=_.count>=65535?yS:xS,M=new S(Math.ceil(m/3)*6,1),w=M.array;if(g!==null){const v=g.array;f=g.version;for(let E=0,P=0;E<m;E+=3){const R=v[E+0],U=v[E+1],k=v[E+2];w[P++]=R,w[P++]=U,w[P++]=U,w[P++]=k,w[P++]=k,w[P++]=R}}else{f=_.version;for(let v=0,E=0;v<m;v+=3){const P=v+0,R=v+1,U=v+2;w[E++]=P,w[E++]=R,w[E++]=R,w[E++]=U,w[E++]=U,w[E++]=P}}M.version=f;const A=s.get(x);A&&e.remove(A),s.set(x,M)}function d(x){const g=s.get(x);if(g){const _=x.index;_!==null&&g.version<_.version&&h(x)}else h(x);return s.get(x)}function p(){for(const x in r){const g=r[x].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function TC(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*a),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*a,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function AC(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function bC(n,e,t){const i=new WeakMap,r=new zt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let R=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;x===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const v=new Float32Array(w*A*4*h),E=new _S(v,w,A,h);E.type=Qi,E.needsUpdate=!0;const P=M*4;for(let U=0;U<h;U++){const k=f[U],H=m[U],D=S[U],G=w*A*4*U;for(let $=0;$<k.count;$++){const B=$*P;x===!0&&(r.fromBufferAttribute(k,$),v[G+B+0]=r.x,v[G+B+1]=r.y,v[G+B+2]=r.z,v[G+B+3]=0),g===!0&&(r.fromBufferAttribute(H,$),v[G+B+4]=r.x,v[G+B+5]=r.y,v[G+B+6]=r.z,v[G+B+7]=0),_===!0&&(r.fromBufferAttribute(D,$),v[G+B+8]=r.x,v[G+B+9]=r.y,v[G+B+10]=r.z,v[G+B+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new Be(w,A)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function RC(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const CC={[Jy]:"LINEAR_TONE_MAPPING",[eS]:"REINHARD_TONE_MAPPING",[tS]:"CINEON_TONE_MAPPING",[Om]:"ACES_FILMIC_TONE_MAPPING",[iS]:"AGX_TONE_MAPPING",[rS]:"NEUTRAL_TONE_MAPPING",[nS]:"CUSTOM_TONE_MAPPING"};function PC(n,e,t,i,r,s){const a=new ir(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Nr;u.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new In([0,2,0,0,2,0],2));const h=new vA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(u,h),p=new bS(-1,1,1,-1,0,1);let x=null,g=null,_=!1,f,m=null,S=[],M=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let v=0;v<S.length;v++){const E=S[v];E.setSize&&E.setSize(w,A)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const A=a.width,v=a.height;S.length>0&&o===null&&(o=new ir(A,v,{type:ar,depthBuffer:!1,stencilBuffer:!1}),l=new ir(A,v,{type:ar,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&S.some(P=>P.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new oo(A,v),s===!0&&(c.format=Zr,c.type=ao)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let P=0;P<S.length;P++){const R=S[P];R.setSize&&R.setSize(A,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,A){if(_||w.toneMapping===Er&&S.length===0)return!1;if(m=A,A!==null){const v=A.width,E=A.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return M===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Er,!0},this.hasRenderPass=function(){return M},this.end=function(w,A){w.toneMapping=f,_=!0;let v=a,E=o;for(let P=0;P<S.length;P++){const R=S[P];R.enabled!==!1&&(R.render(w,E,v,A),R.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(x!==w.outputColorSpace||g!==w.toneMapping){x=w.outputColorSpace,g=w.toneMapping,h.defines={},rt.getTransfer(x)===gt&&(h.defines.SRGB_TRANSFER="");const P=CC[g];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(m),w.render(d,p),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const NS=new Cn,DS=new oo(1,1),IS=new MS(1),US=new _S,OS=new KT,FS=new SS,g0=[],_0=[],v0=new Float32Array(16),x0=new Float32Array(9),y0=new Float32Array(4);function ho(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=g0[r];if(s===void 0&&(s=new Float32Array(r),g0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pd(n,e){let t=_0[e];t===void 0&&(t=new Int32Array(e),_0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function LC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function NC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function DC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function IC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function UC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;y0.set(i),n.uniformMatrix2fv(this.addr,!1,y0),on(t,i)}}function OC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),on(t,i)}}function FC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;v0.set(i),n.uniformMatrix4fv(this.addr,!1,v0),on(t,i)}}function kC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function BC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function HC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function GC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function VC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function WC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function jC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function md(n){return n.version===0&&(n.compareFunction=mS,n.needsUpdate=!0),n}function XC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=md(DS):s=NS,t.setTexture2D(e||s,r)}function YC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||OS,r)}function qC(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=md(IS):s=FS,t.setTextureCube(e||s,r)}function $C(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||US,r)}function KC(n){switch(n){case 5126:return LC;case 35664:return NC;case 35665:return DC;case 35666:return IC;case 35674:return UC;case 35675:return OC;case 35676:return FC;case 5124:case 35670:return kC;case 35667:case 35671:return zC;case 35668:case 35672:return BC;case 35669:case 35673:return HC;case 5125:return GC;case 36294:return VC;case 36295:return WC;case 36296:return jC;case 35678:case 36198:case 36298:case 36306:case 35682:return XC;case 35679:case 36299:case 36307:return YC;case 35680:case 36300:case 36308:case 36293:return qC;case 36289:case 36303:case 36311:case 36292:return $C}}function ZC(n,e){n.uniform1fv(this.addr,e)}function QC(n,e){const t=ho(e,this.size,2);n.uniform2fv(this.addr,t)}function JC(n,e){const t=ho(e,this.size,3);n.uniform3fv(this.addr,t)}function e2(n,e){const t=ho(e,this.size,4);n.uniform4fv(this.addr,t)}function t2(n,e){const t=ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n2(n,e){const t=ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i2(n,e){const t=ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r2(n,e){n.uniform1iv(this.addr,e)}function s2(n,e){n.uniform2iv(this.addr,e)}function a2(n,e){n.uniform3iv(this.addr,e)}function o2(n,e){n.uniform4iv(this.addr,e)}function l2(n,e){n.uniform1uiv(this.addr,e)}function c2(n,e){n.uniform2uiv(this.addr,e)}function u2(n,e){n.uniform3uiv(this.addr,e)}function d2(n,e){n.uniform4uiv(this.addr,e)}function f2(n,e,t){const i=this.cache,r=e.length,s=pd(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=md(DS):a=NS;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function h2(n,e,t){const i=this.cache,r=e.length,s=pd(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||OS,s[a])}function p2(n,e,t){const i=this.cache,r=e.length,s=pd(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=md(IS):a=FS;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function m2(n,e,t){const i=this.cache,r=e.length,s=pd(t,r);an(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||US,s[a])}function g2(n){switch(n){case 5126:return ZC;case 35664:return QC;case 35665:return JC;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return r2;case 35667:case 35671:return s2;case 35668:case 35672:return a2;case 35669:case 35673:return o2;case 5125:return l2;case 36294:return c2;case 36295:return u2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}class _2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=KC(t.type)}}class v2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g2(t.type)}}class x2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const wf=/(\w+)(\])?(\[|\.)?/g;function S0(n,e){n.seq.push(e),n.map[e.id]=e}function y2(n,e,t){const i=n.name,r=i.length;for(wf.lastIndex=0;;){const s=wf.exec(i),a=wf.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){S0(t,c===void 0?new _2(o,n,e):new v2(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new x2(o),S0(t,h)),t=h}}}class ou{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);y2(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function M0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const S2=37297;let M2=0;function E2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const E0=new Ye;function w2(n){rt._getMatrix(E0,rt.workingColorSpace,n);const e=`mat3( ${E0.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case ju:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function w0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+E2(n.getShaderSource(e),o)}else return s}function T2(n,e){const t=w2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const A2={[Jy]:"Linear",[eS]:"Reinhard",[tS]:"Cineon",[Om]:"ACESFilmic",[iS]:"AgX",[rS]:"Neutral",[nS]:"Custom"};function b2(n,e){const t=A2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kc=new j;function R2(){rt.getLuminanceCoefficients(kc);const n=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function P2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function L2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jo(n){return n!==""}function T0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(n){return n.replace(N2,D2)}function D2(n,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sp(t)}const I2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(n){return n.replace(I2,U2)}function U2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function R0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const O2={[tu]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function F2(n){return O2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const k2={[Nl]:"ENVMAP_MODE_REFRACTION"};function z2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const B2={[Qy]:"ENVMAP_BLENDING_MULTIPLY",[wT]:"ENVMAP_BLENDING_MIX",[TT]:"ENVMAP_BLENDING_ADD"};function H2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":B2[n.combine]||"ENVMAP_BLENDING_NONE"}function G2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=F2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=z2(t),h=H2(t),d=C2(t),p=P2(s),x=r.createProgram();let g,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),_.length>0&&(_+=`
`)):(g=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),_=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Er?b2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,T2("linearToOutputTexel",t.outputColorSpace),R2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),a=Sp(a),a=T0(a,t),a=A0(a,t),o=Sp(o),o=T0(o,t),o=A0(o,t),a=b0(a),o=b0(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",t.glslVersion===O_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===O_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=f+g+a,S=f+_+o,M=M0(r,r.VERTEX_SHADER,m),w=M0(r,r.FRAGMENT_SHADER,S);r.attachShader(x,M),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(R){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(M)||"",H=r.getShaderInfoLog(w)||"",D=U.trim(),G=k.trim(),$=H.trim();let B=!0,L=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,w);else{const O=w0(r,M,"vertex"),z=w0(r,w,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+z)}else D!==""?je("WebGLProgram: Program Info Log:",D):(G===""||$==="")&&(L=!1);L&&(R.diagnostics={runnable:B,programLog:D,vertexShader:{log:G,prefix:g},fragmentShader:{log:$,prefix:_}})}r.deleteShader(M),r.deleteShader(w),v=new ou(r,x),E=L2(r,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(x,S2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let V2=0;class W2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new j2(e),t.set(e,i)),i}}class j2{constructor(e){this.id=V2++,this.code=e,this.usedTimes=0}}function X2(n){return n===Ks||n===Gu||n===Vu}function Y2(n,e,t,i,r,s){const a=new jm,o=new W2,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,E,P,R,U,k){const H=R.fog,D=U.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||G,$),L=d[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=z!==void 0?z.length:0;let Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let de,X,ue,ye;if(L){const Me=qi[L];de=Me.vertexShader,X=Me.fragmentShader}else{de=v.vertexShader,X=v.fragmentShader;const Me=o.getVertexShaderStage(v),lt=o.getFragmentShaderStage(v);o.update(v,Me,lt),ue=Me.id,ye=lt.id}const be=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Et=U.isBatchedMesh===!0,De=!!v.map,at=!!v.matcap,ft=!!B,Ge=ft&&B.isPMREMTexture===!0,St=!!v.aoMap,vt=!!v.lightMap,$e=!!v.bumpMap&&v.wireframe===!1,Oe=!!v.normalMap,Rt=!!v.displacementMap,Fe=!!v.emissiveMap,Gt=!!v.metalnessMap,Ct=!!v.roughnessMap,ie=v.anisotropy>0,N=v.clearcoat>0,tt=v.diffuseRoughness>0,Qe=v.dispersion>0,mt=v.retroreflectivity>0,Se=v.iridescence>0,Xt=v.sheen>0,ke=v.transmission>0,Ve=ie&&!!v.anisotropyMap,C=N&&!!v.clearcoatMap,T=N&&!!v.clearcoatNormalMap,W=N&&!!v.clearcoatRoughnessMap,le=tt&&!!v.diffuseRoughnessMap,re=Se&&!!v.iridescenceMap,me=Se&&!!v.iridescenceThicknessMap,xe=Xt&&!!v.sheenColorMap,J=Xt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,_e=!!v.specularColorMap,I=!!v.specularIntensityMap,ne=ke&&!!v.transmissionMap,Z=ke&&!!v.thicknessMap,ve=!!v.gradientMap,he=!!v.alphaMap,ge=v.alphaTest>0,Le=!!v.alphaHash,Ne=!!v.extensions;let ce=Er;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ce=n.toneMapping);const Ie=Ge?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Xe={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:de,fragmentShader:X,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Et,batchingColor:Et&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:at,envMap:ft,envMapMode:ft&&B.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ie.length-1:null,envMapSize:Ge?Ie[0].width:null,aoMap:St,lightMap:vt,bumpMap:$e,normalMap:Oe,displacementMap:Rt,emissiveMap:Fe,normalMapObjectSpace:Oe&&v.normalMapType===RT,normalMapTangentSpace:Oe&&v.normalMapType===_p,packedNormalMap:Oe&&v.normalMapType===_p&&X2(v.normalMap.format),metalnessMap:Gt,roughnessMap:Ct,anisotropy:ie,anisotropyMap:Ve,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:tt,diffuseRoughnessMap:le,dispersion:Qe,retroreflection:mt,iridescence:Se,iridescenceMap:re,iridescenceThicknessMap:me,sheen:Xt,sheenColorMap:xe,sheenRoughnessMap:J,specularMap:ee,specularColorMap:_e,specularIntensityMap:I,transmission:ke,transmissionMap:ne,thicknessMap:Z,gradientMap:ve,opaque:v.transparent===!1&&v.blending===rl&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:Le,combine:v.combine,mapUv:De&&p(v.map.channel),aoMapUv:St&&p(v.aoMap.channel),lightMapUv:vt&&p(v.lightMap.channel),bumpMapUv:$e&&p(v.bumpMap.channel),normalMapUv:Oe&&p(v.normalMap.channel),displacementMapUv:Rt&&p(v.displacementMap.channel),emissiveMapUv:Fe&&p(v.emissiveMap.channel),metalnessMapUv:Gt&&p(v.metalnessMap.channel),roughnessMapUv:Ct&&p(v.roughnessMap.channel),anisotropyMapUv:Ve&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:_e&&p(v.specularColorMap.channel),specularIntensityMapUv:I&&p(v.specularIntensityMap.channel),transmissionMapUv:ne&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:he&&p(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Oe||ie),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(De||he),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Oe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===gt,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&rt.getTransfer(v.emissiveMap.colorSpace)===gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vr,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ne&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&v.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function g(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(_(E,v),f(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function _(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function m(v){const E=d[v.type];let P;if(E){const R=qi[E];P=mA.clone(R.uniforms)}else P=v.uniforms;return P}function S(v,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new G2(n,E,v,r),c.push(P),u.set(E,P)),P}function M(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:m,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function q2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function $2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function C0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function P0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,x,g,_,f){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:_,group:f},n[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=x,m.materialVariant=a(d),m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=f),e++,m}function l(d,p,x,g,_,f,m){m.reversedDepth===!0&&(_=-_);const S=o(d,p,x,g,_,f);x.transmission>0?i.push(S):x.transparent===!0?r.push(S):t.push(S)}function c(d,p,x,g,_,f){const m=o(d,p,x,g,_,f);x.transmission>0?i.unshift(m):x.transparent===!0?r.unshift(m):t.unshift(m)}function u(d,p){t.length>1&&t.sort(d||$2),i.length>1&&i.sort(p||C0),r.length>1&&r.sort(p||C0)}function h(){for(let d=e,p=n.length;d<p;d++){const x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function K2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new P0,n.set(i,[a])):r>=s.length?(a=new P0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Z2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new He};break;case"SpotLight":t={position:new j,direction:new j,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function Q2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let J2=0;function eP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tP(n){const e=new Z2,t=Q2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);const r=new j,s=new Dt,a=new Dt;function o(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,x=0,g=0,_=0,f=0,m=0,S=0,M=0,w=0,A=0,v=0,E=0,P=0,R=0;c.sort(eP);for(let k=0,H=c.length;k<H;k++){const D=c[k],G=D.color,$=D.intensity,B=D.distance;let L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ks?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*$,h+=G.g*$,d+=G.b*$;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],$);R++}else if(D.isSunLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const z=D.shadow,q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=L;const Q=z.getViewportCount();for(let de=0;de<Q;de++)i.sunShadowMatrix[g+de]=z.getMatrix(de),i.sunShadowCascade[g+de]=z._cascadeData[de];g+=Q,x++}i.sun[p]=O,p++}else if(D.isDirectionalLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const z=D.shadow,q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[_]=q,i.directionalShadowMap[_]=L,i.directionalShadowMatrix[_]=D.shadow.matrix,w++}i.directional[_]=O,_++}else if(D.isSpotLight){const O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(G).multiplyScalar($),O.distance=B,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[m]=O;const z=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,z.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[m]=z.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=L,v++}m++}else if(D.isRectAreaLight){const O=e.get(D);O.color.copy(G).multiplyScalar($),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=O,S++}else if(D.isPointLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const z=D.shadow,q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=L,i.pointShadowMatrix[f]=D.shadow.matrix,A++}i.point[f]=O,f++}else if(D.isHemisphereLight){const O=e.get(D);O.skyColor.copy(D.color).multiplyScalar($),O.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[M]=O,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const U=i.hash;(U.sunLength!==p||U.directionalLength!==_||U.pointLength!==f||U.spotLength!==m||U.rectAreaLength!==S||U.hemiLength!==M||U.numSunShadows!==x||U.numDirectionalShadows!==w||U.numPointShadows!==A||U.numSpotShadows!==v||U.numSpotMaps!==E||U.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=_,i.spot.length=m,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,U.sunLength=p,U.directionalLength=_,U.pointLength=f,U.spotLength=m,U.rectAreaLength=S,U.hemiLength=M,U.numSunShadows=x,U.numDirectionalShadows=w,U.numPointShadows=A,U.numSpotShadows=v,U.numSpotMaps=E,U.numLightProbes=R,i.version=J2++)}function l(c,u){let h=0,d=0,p=0,x=0,g=0,_=0;const f=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const M=c[m];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(M.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),x++}else if(M.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),a.identity(),s.copy(M.matrixWorld),s.premultiply(f),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const w=i.hemi[_];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function L0(n){const e=new tP(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nP(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new L0(n),e.set(r,[o])):s>=a.length?(o=new L0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const iP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rP=`uniform sampler2D shadow_pass;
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
}`,sP=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],aP=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],N0=new Dt,Fo=new j,Tf=new j;function oP(n,e,t){let i=new Ol;const r=new Be,s=new Be,a=new zt,o=new xA,l=new yA,c={},u=t.maxTextureSize,h={[$s]:Zn,[Zn]:$s,[vr]:vr},d=new Zs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:iP,fragmentShader:rP}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const x=new Nr;x.setAttribute("position",new Gs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Pe(x,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let f=this.type;this.render=function(A,v,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===sT&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tu);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Wa),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=f!==this.type;H&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=A.length;D<G;D++){const $=A[D],B=$.shadow;if(B===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const L=B.getFrameExtents();r.multiply(L),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/L.x),r.x=s.x*L.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/L.y),r.y=s.y*L.y,B.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wo){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ir(r.x,r.y,{format:Ks,type:ar,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new oo(r.x,r.y,Qi),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=hs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=mn,B.map.depthTexture.magFilter=mn}else $.isPointLight?(B.map=new Zm(r.x),B.map.depthTexture=new MS(r.x,sr)):(B.map=new ir(r.x,r.y),B.map.depthTexture=new oo(r.x,r.y,sr)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=hs,this.type===tu?(B.map.depthTexture.compareFunction=O?pS:hS,B.map.depthTexture.minFilter=Vn,B.map.depthTexture.magFilter=Vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=mn,B.map.depthTexture.magFilter=mn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,E);const q=B.camera.layers.mask&4294967294?B.camera.layers:E.layers;for(let Q=0;Q<z;Q++){const de=B.getCamera(Q);if($.isPointLight){const X=B.camera,ue=B.matrix,ye=$.distance||X.far;ye!==X.far&&(X.far=ye,X.updateProjectionMatrix()),Fo.setFromMatrixPosition($.matrixWorld),X.position.copy(Fo),Tf.copy(X.position),Tf.add(sP[Q]),X.up.copy(aP[Q]),X.lookAt(Tf),X.updateMatrixWorld(),ue.makeTranslation(-Fo.x,-Fo.y,-Fo.z),N0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(N0,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(B.map),n.clear());const X=B.getViewport(Q);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),k.viewport(a)}i=B.getFrustum(Q),M(v,E,de,$,q,this.type)}B.isPointLightShadow!==!0&&this.type===Wo&&m(B,E),B.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(P,R,U)};function m(A,v){const E=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new ir(r.x,r.y,{format:Ks,type:ar}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,E,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,E,p,g,null)}function S(A,v,E,P){let R=null;const U=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=R.uuid,H=v.uuid;let D=c[k];D===void 0&&(D={},c[k]=D);let G=D[H];G===void 0&&(G=R.clone(),D[H]=G,v.addEventListener("dispose",w)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Wo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=n.properties.get(R);k.light=E}return R}function M(A,v,E,P,R,U){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Wo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const D=e.update(A),G=A.material;if(Array.isArray(G)){const $=D.groups;for(let B=0,L=$.length;B<L;B++){const O=$[B],z=G[O.materialIndex];if(z&&z.visible){const q=S(A,z,P,U);A.onBeforeShadow(n,A,v,E,D,q,O),n.renderBufferDirect(E,null,D,q,A,O),A.onAfterShadow(n,A,v,E,D,q,O)}}}else if(G.visible){const $=S(A,G,P,U);A.onBeforeShadow(n,A,v,E,D,$,null),n.renderBufferDirect(E,null,D,$,A,null),A.onAfterShadow(n,A,v,E,D,$,null)}}const H=A.children;for(let D=0,G=H.length;D<G;D++)M(H[D],v,E,P,R,U)}function w(A){A.target.removeEventListener("dispose",w);for(const E in c){const P=c[E],R=A.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function lP(n,e){function t(){let I=!1;const ne=new zt;let Z=null;const ve=new zt(0,0,0,0);return{setMask:function(he){Z!==he&&!I&&(n.colorMask(he,he,he,he),Z=he)},setLocked:function(he){I=he},setClear:function(he,ge,Le,Ne,ce){ce===!0&&(he*=Ne,ge*=Ne,Le*=Ne),ne.set(he,ge,Le,Ne),ve.equals(ne)===!1&&(n.clearColor(he,ge,Le,Ne),ve.copy(ne))},reset:function(){I=!1,Z=null,ve.set(-1,0,0,0)}}}function i(){let I=!1,ne=!1,Z=null,ve=null,he=null;return{setReversed:function(ge){if(ne!==ge){const Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ne=ge;const Ne=he;he=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function(ge){ge?se(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!I&&(n.depthMask(ge),Z=ge)},setFunc:function(ge){if(ne&&(ge=zT[ge]),ve!==ge){switch(ge){case Dh:n.depthFunc(n.NEVER);break;case Ih:n.depthFunc(n.ALWAYS);break;case Uh:n.depthFunc(n.LESS);break;case Ll:n.depthFunc(n.LEQUAL);break;case Oh:n.depthFunc(n.EQUAL);break;case Fh:n.depthFunc(n.GEQUAL);break;case kh:n.depthFunc(n.GREATER);break;case zh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=ge}},setLocked:function(ge){I=ge},setClear:function(ge){he!==ge&&(he=ge,ne&&(ge=1-ge),n.clearDepth(ge))},reset:function(){I=!1,Z=null,ve=null,he=null,ne=!1}}}function r(){let I=!1,ne=null,Z=null,ve=null,he=null,ge=null,Le=null,Ne=null,ce=null;return{setTest:function(Ie){I||(Ie?se(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ie){ne!==Ie&&!I&&(n.stencilMask(Ie),ne=Ie)},setFunc:function(Ie,Xe,Me){(Z!==Ie||ve!==Xe||he!==Me)&&(n.stencilFunc(Ie,Xe,Me),Z=Ie,ve=Xe,he=Me)},setOp:function(Ie,Xe,Me){(ge!==Ie||Le!==Xe||Ne!==Me)&&(n.stencilOp(Ie,Xe,Me),ge=Ie,Le=Xe,Ne=Me)},setLocked:function(Ie){I=Ie},setClear:function(Ie){ce!==Ie&&(n.clearStencil(Ie),ce=Ie)},reset:function(){I=!1,ne=null,Z=null,ve=null,he=null,ge=null,Le=null,Ne=null,ce=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,x=[],g=null,_=!1,f=null,m=null,S=null,M=null,w=null,A=null,v=null,E=new He(0,0,0),P=0,R=!1,U=null,k=null,H=null,D=null,G=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,L=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=L>=1):O.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=L>=2);let z=null,q={};const Q=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),X=new zt().fromArray(Q),ue=new zt().fromArray(de);function ye(I,ne,Z,ve){const he=new Uint8Array(4),ge=n.createTexture();n.bindTexture(I,ge),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Z;Le++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ne+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return ge}const be={};be[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Ll),$e(!1),Oe(N_),se(n.CULL_FACE),St(Wa);function se(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function ze(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Et(I,ne){return d[I]!==ne?(n.bindFramebuffer(I,ne),d[I]=ne,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function De(I,ne){let Z=x,ve=!1;if(I){Z=p.get(ne),Z===void 0&&(Z=[],p.set(ne,Z));const he=I.textures;if(Z.length!==he.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Le=he.length;ge<Le;ge++)Z[ge]=n.COLOR_ATTACHMENT0+ge;Z.length=he.length,ve=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ve=!0);ve&&n.drawBuffers(Z)}function at(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const ft={[va]:n.FUNC_ADD,[oT]:n.FUNC_SUBTRACT,[lT]:n.FUNC_REVERSE_SUBTRACT};ft[cT]=n.MIN,ft[uT]=n.MAX;const Ge={[dT]:n.ZERO,[fT]:n.ONE,[hT]:n.SRC_COLOR,[Ky]:n.SRC_ALPHA,[xT]:n.SRC_ALPHA_SATURATE,[_T]:n.DST_COLOR,[mT]:n.DST_ALPHA,[pT]:n.ONE_MINUS_SRC_COLOR,[Zy]:n.ONE_MINUS_SRC_ALPHA,[vT]:n.ONE_MINUS_DST_COLOR,[gT]:n.ONE_MINUS_DST_ALPHA,[yT]:n.CONSTANT_COLOR,[ST]:n.ONE_MINUS_CONSTANT_COLOR,[MT]:n.CONSTANT_ALPHA,[ET]:n.ONE_MINUS_CONSTANT_ALPHA};function St(I,ne,Z,ve,he,ge,Le,Ne,ce,Ie){if(I===Wa){_===!0&&(ze(n.BLEND),_=!1);return}if(_===!1&&(se(n.BLEND),_=!0),I!==aT){if(I!==f||Ie!==R){if((m!==va||w!==va)&&(n.blendEquation(n.FUNC_ADD),m=va,w=va),Ie)switch(I){case rl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case D_:n.blendFunc(n.ONE,n.ONE);break;case I_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case U_:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",I);break}else switch(I){case rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case D_:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case I_:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case U_:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",I);break}S=null,M=null,A=null,v=null,E.set(0,0,0),P=0,f=I,R=Ie}return}he=he||ne,ge=ge||Z,Le=Le||ve,(ne!==m||he!==w)&&(n.blendEquationSeparate(ft[ne],ft[he]),m=ne,w=he),(Z!==S||ve!==M||ge!==A||Le!==v)&&(n.blendFuncSeparate(Ge[Z],Ge[ve],Ge[ge],Ge[Le]),S=Z,M=ve,A=ge,v=Le),(Ne.equals(E)===!1||ce!==P)&&(n.blendColor(Ne.r,Ne.g,Ne.b,ce),E.copy(Ne),P=ce),f=I,R=!1}function vt(I,ne){I.side===vr?ze(n.CULL_FACE):se(n.CULL_FACE);let Z=I.side===Zn;ne&&(Z=!Z),$e(Z),I.blending===rl&&I.transparent===!1?St(Wa):St(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const ve=I.stencilWrite;o.setTest(ve),ve&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Fe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function Oe(I){I!==iT?(se(n.CULL_FACE),I!==k&&(I===N_?n.cullFace(n.BACK):I===rT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),k=I}function Rt(I){I!==H&&(B&&n.lineWidth(I),H=I)}function Fe(I,ne,Z){I?(se(n.POLYGON_OFFSET_FILL),(D!==ne||G!==Z)&&(D=ne,G=Z,a.getReversed()&&(ne=-ne,Z=-Z),n.polygonOffset(ne,Z))):ze(n.POLYGON_OFFSET_FILL)}function Gt(I){I?se(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function Ct(I){I===void 0&&(I=n.TEXTURE0+$-1),z!==I&&(n.activeTexture(I),z=I)}function ie(I,ne,Z){Z===void 0&&(z===null?Z=n.TEXTURE0+$-1:Z=z);let ve=q[Z];ve===void 0&&(ve={type:void 0,texture:void 0},q[Z]=ve),(ve.type!==I||ve.texture!==ne)&&(z!==Z&&(n.activeTexture(Z),z=Z),n.bindTexture(I,ne||be[I]),ve.type=I,ve.texture=ne)}function N(){const I=q[z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function mt(){try{n.texSubImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function Se(){try{n.texSubImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function Ve(){try{n.texStorage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function T(){try{n.texImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function W(){try{n.texImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function le(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function re(I,ne){h[I]!==ne&&(n.pixelStorei(I,ne),h[I]=ne)}function me(I){X.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function xe(I){ue.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ue.copy(I))}function J(I,ne){let Z=c.get(ne);Z===void 0&&(Z=new WeakMap,c.set(ne,Z));let ve=Z.get(I);ve===void 0&&(ve=n.getUniformBlockIndex(ne,I.name),n.uniformBlockBinding(ne,ve,ve),Z.set(I,ve))}function ee(I,ne,Z){const he=c.get(ne).get(I);l[he]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,Z),l[he]=Z)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},z=null,q={},d={},l={},p=new WeakMap,x=[],g=null,_=!1,f=null,m=null,S=null,M=null,w=null,A=null,v=null,E=new He(0,0,0),P=0,R=!1,U=null,k=null,H=null,D=null,G=null,X.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:ze,bindFramebuffer:Et,drawBuffers:De,useProgram:at,setBlending:St,setMaterial:vt,setFlipSided:$e,setCullFace:Oe,setLineWidth:Rt,setPolygonOffset:Fe,setScissorTest:Gt,activeTexture:Ct,bindTexture:ie,unbindTexture:N,compressedTexImage2D:tt,compressedTexImage3D:Qe,texImage2D:T,texImage3D:W,pixelStorei:re,getParameter:le,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:C,texSubImage2D:mt,texSubImage3D:Se,compressedTexSubImage2D:Xt,compressedTexSubImage3D:ke,scissor:me,viewport:xe,reset:_e}}function cP(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h=new Set;let d;const p=new WeakMap,x=new Set,g=new FinalizationRegistry(C=>x.delete(C));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,T){return _?new OffscreenCanvas(C,T):Xu("canvas")}function m(C,T,W){let le=1;const re=Ve(C);if((re.width>W||re.height>W)&&(le=W/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const me=Math.floor(le*re.width),xe=Math.floor(le*re.height);d===void 0&&(d=f(me,xe));const J=T?f(me,xe):d;return J.width=me,J.height=xe,J.getContext("2d").drawImage(C,0,0,me,xe),je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+xe+")."),J}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,T,W,le,re,me=!1){if(C!==null){if(n[C]!==void 0)return n[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8),W===n.UNSIGNED_SHORT&&xe&&(J=xe.R16_EXT),W===n.SHORT&&xe&&(J=xe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),T===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8),W===n.UNSIGNED_SHORT&&xe&&(J=xe.RG16_EXT),W===n.SHORT&&xe&&(J=xe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&xe&&(J=xe.RGB16_EXT),W===n.SHORT&&xe&&(J=xe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){const ee=me?ju:rt.getTransfer(re);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=ee===gt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&xe&&(J=xe.RGBA16_EXT),W===n.SHORT&&xe&&(J=xe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(C,T){let W;return C?T===null||T===sr||T===ao?W=n.DEPTH24_STENCIL8:T===Qi?W=n.DEPTH32F_STENCIL8:T===Il&&(W=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sr||T===ao?W=n.DEPTH_COMPONENT24:T===Qi?W=n.DEPTH_COMPONENT32F:T===Il&&(W=n.DEPTH_COMPONENT16),W}function E(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){const T=new WeakRef(C);i.get(C).__ref=T,x.add(T),g.register(C,T,T)}function R(C){const T=i.get(C).__ref;T!==void 0&&(x.delete(T),g.unregister(T))}function U(C){H(C.target)}function k(C){D(C.target)}function H(C){C.removeEventListener("dispose",U),R(C),$(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",k),R(C),L(C)}function G(){for(const C of x){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):H(T))}x.clear(),h.clear()}function $(C){const T=i.get(C);if(T.__webglInit===void 0)return;const W=C.source,le=p.get(W);if(le){const re=le[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&B(C),Object.keys(le).length===0&&p.delete(W)}i.remove(C)}function B(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const W=C.source,le=p.get(W);delete le[T.__cacheKey],a.memory.textures--}function L(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=C.depthTexture;if(W&&W.renderTarget===C&&H(W),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let me=0;me<T.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(T.__webglFramebuffer[re][me]);else n.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)n.deleteFramebuffer(T.__webglFramebuffer[re]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=C.textures;for(let re=0,me=le.length;re<me;re++){const xe=i.get(le[re]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(le[re])}i.remove(C)}let O=0;function z(){O=0}function q(){return O}function Q(C){O=C}function de(){const C=O;return C>=r.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,C}function X(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ue(C,T){const W=i.get(C);if(C.isVideoTexture&&Xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const le=C.image;if(le===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(W,C,T);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function ye(C,T){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){vt(W,C,T);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function be(C,T){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){vt(W,C,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function se(C,T){const W=i.get(C);if(C.version>0&&W.__version!==C.version){$e(W,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const ze={[Dl]:n.REPEAT,[Sr]:n.CLAMP_TO_EDGE,[Bh]:n.MIRRORED_REPEAT},Et={[mn]:n.NEAREST,[AT]:n.NEAREST_MIPMAP_NEAREST,[_c]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[Jd]:n.LINEAR_MIPMAP_NEAREST,[Kr]:n.LINEAR_MIPMAP_LINEAR},De={[PT]:n.NEVER,[mS]:n.ALWAYS,[LT]:n.LESS,[hS]:n.LEQUAL,[NT]:n.EQUAL,[pS]:n.GEQUAL,[DT]:n.GREATER,[IT]:n.NOTEQUAL};function at(C,T){if(T.type===Qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Jd||T.magFilter===_c||T.magFilter===Kr||T.minFilter===Vn||T.minFilter===Jd||T.minFilter===_c||T.minFilter===Kr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ze[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ze[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ze[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Et[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==_c&&T.minFilter!==Kr||T.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ft(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",U),P(T));const le=T.source;let re=p.get(le);re===void 0&&(re={},p.set(le,re));const me=X(T);if(me!==C.__cacheKey){re[me]===void 0&&(re[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),re[me].usedTimes++;const xe=re[C.__cacheKey];xe!==void 0&&(re[C.__cacheKey].usedTimes--,xe.usedTimes===0&&B(T)),C.__cacheKey=me,C.__webglTexture=re[me].texture}return W}function Ge(C,T,W){return Math.floor(Math.floor(C/W)/T)}function St(C,T,W,le){const me=C.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,le,T.data);else{me.sort((I,ne)=>I.start-ne.start);let xe=0;for(let I=1;I<me.length;I++){const ne=me[xe],Z=me[I],ve=ne.start+ne.count,he=Ge(Z.start,T.width,4),ge=Ge(ne.start,T.width,4);Z.start<=ve+1&&he===ge&&Ge(Z.start+Z.count-1,T.width,4)===he?ne.count=Math.max(ne.count,Z.start+Z.count-ne.start):(++xe,me[xe]=Z)}me.length=xe+1;const J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let I=0,ne=me.length;I<ne;I++){const Z=me[I],ve=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),ge=ve%T.width,Le=Math.floor(ve/T.width),Ne=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ge,Le,Ne,ce,W,le,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function vt(C,T,W){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);const re=ft(C,T),me=T.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+W);const xe=i.get(me);if(me.version!==xe.__version||re===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ce=rt.getPrimaries(rt.workingColorSpace),Ie=T.colorSpace===Wr?null:rt.getPrimaries(T.colorSpace),Xe=T.colorSpace===Wr||ce===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=m(T.image,!1,r.maxTextureSize);ee=ke(T,ee);const _e=s.convert(T.format,T.colorSpace),I=s.convert(T.type);let ne=A(T.internalFormat,_e,I,T.normalized,T.colorSpace,T.isVideoTexture);at(le,T);let Z;const ve=T.mipmaps,he=T.isVideoTexture!==!0,ge=xe.__version===void 0||re===!0,Le=me.dataReady,Ne=E(T,ee);if(T.isDepthTexture)ne=v(T.format===Zr,T.type),ge&&(he?t.texStorage2D(n.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,_e,I,null));else if(T.isDataTexture)if(ve.length>0){he&&ge&&t.texStorage2D(n.TEXTURE_2D,Ne,ne,ve[0].width,ve[0].height);for(let ce=0,Ie=ve.length;ce<Ie;ce++)Z=ve[ce],he?Le&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,_e,I,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Z.width,Z.height,0,_e,I,Z.data);T.generateMipmaps=!1}else he?(ge&&t.texStorage2D(n.TEXTURE_2D,Ne,ne,ee.width,ee.height),Le&&St(T,ee,_e,I)):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,_e,I,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ne,ve[0].width,ve[0].height,ee.depth);for(let ce=0,Ie=ve.length;ce<Ie;ce++)if(Z=ve[ce],T.format!==Ji)if(_e!==null)if(he){if(Le)if(T.layerUpdates.size>0){const Xe=d0(Z.width,Z.height,T.format,T.type);for(const Me of T.layerUpdates){const lt=Z.data.subarray(Me*Xe/Z.data.BYTES_PER_ELEMENT,(Me+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Z.width,Z.height,1,_e,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,ee.depth,_e,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Z.width,Z.height,ee.depth,0,Z.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,ee.depth,_e,I,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Z.width,Z.height,ee.depth,0,_e,I,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&ge&&t.texStorage2D(n.TEXTURE_2D,Ne,ne,ve[0].width,ve[0].height);for(let ce=0,Ie=ve.length;ce<Ie;ce++)Z=ve[ce],T.format!==Ji?_e!==null?he?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,_e,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Z.width,Z.height,0,Z.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,_e,I,Z.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Z.width,Z.height,0,_e,I,Z.data)}else if(T.isDataArrayTexture)if(he){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,ne,ee.width,ee.height,ee.depth),Le)if(T.layerUpdates.size>0){const ce=d0(ee.width,ee.height,T.format,T.type);for(const Ie of T.layerUpdates){const Xe=ee.data.subarray(Ie*ce/ee.data.BYTES_PER_ELEMENT,(Ie+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,ee.width,ee.height,1,_e,I,Xe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,I,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,_e,I,ee.data);else if(T.isData3DTexture)he?(ge&&t.texStorage3D(n.TEXTURE_3D,Ne,ne,ee.width,ee.height,ee.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,I,ee.data)):t.texImage3D(n.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,_e,I,ee.data);else if(T.isFramebufferTexture){if(ge)if(he)t.texStorage2D(n.TEXTURE_2D,Ne,ne,ee.width,ee.height);else{let ce=ee.width,Ie=ee.height;for(let Xe=0;Xe<Ne;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,ne,ce,Ie,0,_e,I,null),ce>>=1,Ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),h.add(T),ce.onpaint=Ie=>{const Xe=Ie.changedElements;for(const Me of h)Xe.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{const Xe=n.RGBA,Me=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,Me,lt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(he&&ge){const ce=Ve(ve[0]);t.texStorage2D(n.TEXTURE_2D,Ne,ne,ce.width,ce.height)}for(let ce=0,Ie=ve.length;ce<Ie;ce++)Z=ve[ce],he?Le&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e,I,Z):t.texImage2D(n.TEXTURE_2D,ce,ne,_e,I,Z);T.generateMipmaps=!1}else if(he){if(ge){const ce=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Ne,ne,ce.width,ce.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,I,ee)}else t.texImage2D(n.TEXTURE_2D,0,ne,_e,I,ee);S(T)&&T.mipmapsAutoUpdate===!0&&M(le),xe.__version=me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function $e(C,T,W){if(T.image.length!==6)return;const le=ft(C,T),re=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);const me=i.get(re);if(re.version!==me.__version||le===!0){t.activeTexture(n.TEXTURE0+W);const xe=rt.getPrimaries(rt.workingColorSpace),J=T.colorSpace===Wr?null:rt.getPrimaries(T.colorSpace),ee=T.colorSpace===Wr||xe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,I=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Me=0;Me<6;Me++)!_e&&!I?ne[Me]=m(T.image[Me],!0,r.maxCubemapSize):ne[Me]=I?T.image[Me].image:T.image[Me],ne[Me]=ke(T,ne[Me]);const Z=ne[0],ve=s.convert(T.format,T.colorSpace),he=s.convert(T.type);let ge=A(T.internalFormat,ve,he,T.normalized,T.colorSpace);const Le=T.isVideoTexture!==!0,Ne=me.__version===void 0||le===!0,ce=re.dataReady;let Ie=E(T,Z);at(n.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(ge=v(T.format===Zr,T.type),Ne)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,Z.width,Z.height,0,ve,he,null)}else if(_e){Le&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ge,Z.width,Z.height);for(let Me=0;Me<6;Me++){Xe=ne[Me].mipmaps;for(let lt=0;lt<Xe.length;lt++){const Vt=Xe[lt];T.format!==Ji?ve!==null?Le?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,0,0,Vt.width,Vt.height,ve,Vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,ge,Vt.width,Vt.height,0,Vt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,0,0,Vt.width,Vt.height,ve,he,Vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,ge,Vt.width,Vt.height,0,ve,he,Vt.data)}}}else{if(Xe=T.mipmaps,Le&&Ne){Xe.length>0&&Ie++;const Me=Ve(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ge,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ne[Me].width,ne[Me].height,ve,he,ne[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,ne[Me].width,ne[Me].height,0,ve,he,ne[Me].data);for(let lt=0;lt<Xe.length;lt++){const Jn=Xe[lt].image[Me].image;Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,0,0,Jn.width,Jn.height,ve,he,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,ge,Jn.width,Jn.height,0,ve,he,Jn.data)}}else{Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ve,he,ne[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,ve,he,ne[Me]);for(let lt=0;lt<Xe.length;lt++){const Vt=Xe[lt];Le?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,0,0,ve,he,Vt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,ge,ve,he,Vt.image[Me])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),me.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Oe(C,T,W,le,re,me){const xe=s.convert(W.format,W.colorSpace),J=s.convert(W.type),ee=A(W.internalFormat,xe,J,W.normalized,W.colorSpace),_e=i.get(T),I=i.get(W);if(I.__renderTarget=T,!_e.__hasExternalTextures){const ne=Math.max(1,T.width>>me),Z=Math.max(1,T.height>>me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,me,ee,ne,Z,T.depth,0,xe,J,null):t.texImage2D(re,me,ee,ne,Z,0,xe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,I.__webglTexture,0,mt(T)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,I.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(C,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const le=T.depthTexture,re=le&&le.isDepthTexture?le.type:null,me=v(T.stencilBuffer,re),xe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(T),me,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(T),me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,C)}else{const le=T.textures;for(let re=0;re<le.length;re++){const me=le[re],xe=s.convert(me.format,me.colorSpace),J=s.convert(me.type),ee=A(me.internalFormat,xe,J,me.normalized,me.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(T),ee,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(T),ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,T,W){const le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(T.depthTexture);re.__renderTarget=T;const me=le?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),le?se(T.depthTexture,0):ue(T.depthTexture,0);const xe=re.__webglTexture,J=mt(T),ee=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,_e=T.depthTexture.format===Zr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===hs)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ee,xe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ee,xe,0);else if(T.depthTexture.format===Zr)Se(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ee,xe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(C){const T=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const le=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=le}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)Fe(T.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Fe(T.__webglFramebuffer[0],C,0):Fe(T.__webglFramebuffer,C,0);else if(W){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),Rt(T.__webglDepthbuffer[le],C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Rt(T.__webglDepthbuffer,C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(C,T,W){const le=i.get(C);T!==void 0&&Oe(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Gt(C)}function ie(C){const T=C.texture,W=i.get(C),le=i.get(T);C.addEventListener("dispose",k),P(C);const re=C.textures,me=C.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,a.memory.textures++),me){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let ee=0;ee<T.mipmaps.length;ee++)W.__webglFramebuffer[J][ee]=n.createFramebuffer()}else W.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)W.__webglFramebuffer[J]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(xe)for(let J=0,ee=re.length;J<ee;J++){const _e=i.get(re[J]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<re.length;J++){const ee=re[J];W.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const _e=s.convert(ee.format,ee.colorSpace),I=s.convert(ee.type),ne=A(ee.internalFormat,_e,I,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),Z=mt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ne,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,W.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),at(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Oe(W.__webglFramebuffer[J][ee],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Oe(W.__webglFramebuffer[J],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let J=0,ee=re.length;J<ee;J++){const _e=re[J],I=i.get(_e);let ne=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,I.__webglTexture),at(ne,_e),Oe(W.__webglFramebuffer,C,_e,n.COLOR_ATTACHMENT0+J,ne,0),S(_e)&&M(ne)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,le.__webglTexture),at(J,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Oe(W.__webglFramebuffer[ee],C,T,n.COLOR_ATTACHMENT0,J,ee);else Oe(W.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,J,0);S(T)?M(J):T.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Gt(C)}function N(C){const T=C.textures;for(let W=0,le=T.length;W<le;W++){const re=T[W];if(S(re)&&re.mipmapsAutoUpdate===!0){const me=w(C),xe=i.get(re).__webglTexture;t.bindTexture(me,xe),M(me),t.unbindTexture()}}}const tt=[];function Qe(C){if(C.samples>0){if(Se(C)===!1){const T=C.textures,W=C.width,le=C.height;let re=n.COLOR_BUFFER_BIT;const me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(C),J=T.length>1;if(J)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);const I=i.get(T[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,W,le,0,0,W,le,re,n.NEAREST),l===!0&&(tt.length=0,tt.push(n.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);const I=i.get(T[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function mt(C){return Math.min(r.maxSamples,C.samples)}function Se(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xt(C){const T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ke(C,T){const W=C.colorSpace,le=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Wu&&W!==Wr&&(rt.getTransfer(W)===gt?(le!==Ji||re!==ai)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",W)),T}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=z,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=be,this.setTextureCube=se,this.rebindTextures=Ct,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Se,this.dispose=G}function uP(n,e){function t(i,r=Wr){let s;const a=rt.getTransfer(r);if(i===ai)return n.UNSIGNED_BYTE;if(i===km)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lS)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===aS)return n.BYTE;if(i===oS)return n.SHORT;if(i===Il)return n.UNSIGNED_SHORT;if(i===Fm)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===ar)return n.HALF_FLOAT;if(i===uS)return n.ALPHA;if(i===dS)return n.RGB;if(i===Ji)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===fS)return n.RED;if(i===Bm)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===Hm)return n.RG_INTEGER;if(i===Gm)return n.RGBA_INTEGER;if(i===nu||i===iu||i===ru||i===su)if(a===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Gh||i===Vh||i===Wh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Hh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jh||i===Xh||i===Yh||i===qh||i===$h||i===Gu||i===Kh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jh||i===Xh)return a===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yh)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return s.COMPRESSED_R11_EAC;if(i===$h)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gu)return s.COMPRESSED_RG11_EAC;if(i===Kh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Qh||i===Jh||i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===ap||i===op||i===lp||i===cp||i===up)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zh)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ep)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tp)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===np)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ip)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rp)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sp)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ap)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===op)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lp)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cp)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===up)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dp||i===fp||i===hp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===dp)return a===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===mp||i===Vu||i===gp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const dP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fP=`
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

}`;class hP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ES(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zs({vertexShader:dP,fragmentShader:fP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new Vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pP extends ys{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null;const g=typeof XRWebGLBinding<"u",_=new hP,f={},m=t.getContextAttributes();let S=null,M=null;const w=[],A=[],v=new Be;let E=null,P=null;const R=new Si;R.viewport=new zt;const U=new Si;U.viewport=new zt;const k=[R,U],H=new wA;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=w[X];return ue===void 0&&(ue=new lf,w[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=w[X];return ue===void 0&&(ue=new lf,w[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=w[X];return ue===void 0&&(ue=new lf,w[X]=ue),ue.getHandSpace()};function $(X){const ue=A.indexOf(X.inputSource);if(ue===-1)return;const ye=w[ue];ye!==void 0&&(ye.update(X.inputSource,X.frame,c||a),ye.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",L);for(let X=0;X<w.length;X++){const ue=A[X];ue!==null&&(A[X]=null,w[X].disconnect(ue))}D=null,G=null,_.reset();for(const X in f)delete f[X];if(e.setRenderTarget(S),p=null,d=null,h=null,r=null,M=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),P!==null){const X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",B),r.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,be=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=m.stencil?Zr:hs,be=m.stencil?ao:sr);const ze={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ir(d.textureWidth,d.textureHeight,{format:Ji,type:ai,depthTexture:new oo(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ir(p.framebufferWidth,p.framebufferHeight,{format:Ji,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(X){for(let ue=0;ue<X.removed.length;ue++){const ye=X.removed[ue],be=A.indexOf(ye);be>=0&&(A[be]=null,w[be].disconnect(ye))}for(let ue=0;ue<X.added.length;ue++){const ye=X.added[ue];let be=A.indexOf(ye);if(be===-1){for(let ze=0;ze<w.length;ze++)if(ze>=A.length){A.push(ye),be=ze;break}else if(A[ze]===null){A[ze]=ye,be=ze;break}if(be===-1)break}const se=w[be];se&&se.connect(ye)}}function O(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ue=X.near,ye=X.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),H.near=U.near=R.near=ue,H.far=U.far=R.far=ye,(D!==H.near||G!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,G=H.far),H.layers.mask=X.layers.mask|6,R.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;const be=X.parent,se=H.cameras;O(H,be);for(let ze=0;ze<se.length;ze++)O(se[ze],be);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),z(X,H,be)};function z(X,ue,ye){ye===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(ye.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vp*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(X){return f[X]};let q=null;function Q(X,ue){if(u=ue.getViewerPose(c||a),x=ue,u!==null){const ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let be=!1;ye.length!==H.cameras.length&&(H.cameras.length=0,be=!0);for(let De=0;De<ye.length;De++){const at=ye[De];let ft=null;if(p!==null)ft=p.getViewport(at);else{const St=h.getViewSubImage(d,at);ft=St.viewport,De===0&&(e.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(M))}let Ge=k[De];Ge===void 0&&(Ge=new Si,Ge.layers.enable(De),Ge.viewport=new zt,k[De]=Ge),Ge.matrix.fromArray(at.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(at.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ft.x,ft.y,ft.width,ft.height),De===0&&(H.matrix.copy(Ge.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),be===!0&&H.cameras.push(Ge)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();const De=h.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&_.init(De,r.renderState)}if(se&&se.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<ye.length;De++){const at=ye[De].camera;if(at){let ft=f[at];ft||(ft=new ES,f[at]=ft);const Ge=h.getCameraImage(at);ft.sourceTexture=Ge}}}}for(let ye=0;ye<w.length;ye++){const be=A[ye],se=w[ye];be!==null&&se!==void 0&&se.update(be,ue,c||a)}q&&q(X,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}const de=new RS;de.setAnimationLoop(Q),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}}const mP=new Dt,kS=new Ye;kS.set(-1,0,0,0,1,0,0,0,1);function gP(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,wS(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,m,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&p(_,f,M)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),g(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,m,S):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Zn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Zn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const m=e.get(f),S=m.envMap,M=m.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(mP.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(kS),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,m,S){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*m,_.scale.value=S*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,m){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function g(_,f){const m=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _P(n,e,t,i){let r={},s={};function a(m,S){const M=S.program;i.uniformBlockBinding(m,M,r[m.id])}function o(m,S){let M=r[m.id];M===void 0&&(x(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",_));const w=S.program;i.updateUBOMapping(m,w);const A=e.render.frame;s[m.id]!==A&&(c(m),s[m.id]=A)}function l(m){const S=n.createBuffer(),M=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(m){const S=r[m.id],M=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,v=M.length;A<v;A++){const E=M[A];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)u(E[P],A,P,w);else u(E,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,S,M,w){if(d(m,S,M,w)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){const R=v[P],U=g(R,!0);h(R,m.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,m.__data)}}function h(m,S,M){typeof m=="number"||typeof m=="boolean"?S[M]=m:m.isMatrix3?(S[M]=m.elements[0],S[M+1]=m.elements[1],S[M+2]=m.elements[2],S[M+3]=0,S[M+4]=m.elements[3],S[M+5]=m.elements[4],S[M+6]=m.elements[5],S[M+7]=0,S[M+8]=m.elements[6],S[M+9]=m.elements[7],S[M+10]=m.elements[8],S[M+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-M),M):m.toArray(S,M)}function d(m,S,M,w){const A=m.value,v=S+"_"+M;if(Array.isArray(A)){w[v]===void 0&&(w[v]=[]);const E=w[v];let P=!1;for(let R=0;R<A.length;R++)p(A[R],E,R)===!0&&(P=!0);return P}return p(A,w,v)}function p(m,S,M){if(S[M]===void 0)return typeof m=="number"||typeof m=="boolean"?S[M]=m:ArrayBuffer.isView(m)?S[M]=m.slice():S[M]=m.clone(),!0;{const w=S[M];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return S[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function x(m){const S=m.uniforms;let M=0;const w=16;for(let v=0,E=S.length;v<E;v++){const P=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,U=P.length;R<U;R++){const k=P[R],H=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(S[v])||Array.isArray(k.value);let G=M;for(let B=0,L=H.length;B<L;B++){const O=H[B],z=g(O,D),q=M%w,Q=q%z.boundary,de=q+Q;M+=Q,de!==0&&w-de<z.storage&&(M+=w-de),B===0&&(G=M),M+=z.storage}const $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((M-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}const A=M%w;return A>0&&(M+=w-A),m.__size=M,m.__cache={},this}function g(m,S){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):je("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(m){const S=m.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:f}}const vP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function xP(){return ji===null&&(ji=new fA(vP,16,16,Ks,ar),ji.name="DFG_LUT",ji.minFilter=Vn,ji.magFilter=Vn,ji.wrapS=Sr,ji.wrapT=Sr,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class yP{constructor(e={}){const{canvas:t=FT(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ai}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const g=p,_=new Set([Gm,Hm,Bm]),f=new Set([ai,sr,Il,ao,km,zm]),m=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const v=[],E=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,k=null,H=null,D=null,G=null;this._outputColorSpace=Tn;let $=0,B=0,L=null,O=-1,z=null;const q=new zt,Q=new zt;let de=null;const X=new He(0);let ue=0,ye=t.width,be=t.height,se=1,ze=null,Et=null;const De=new zt(0,0,ye,be),at=new zt(0,0,ye,be);let ft=!1;const Ge=new Ol,St=new qm;let vt=!1,$e=!1;const Oe=new Dt,Rt=new j,Fe=new zt,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function ie(){return L===null?se:1}let N=i;function tt(b,F){return t.getContext(b,F)}let Qe,mt,Se,Xt,ke,Ve,C,T,W,le,re,me,xe,J,ee,_e,I,ne,Z,ve,he,ge,Le;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Um}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){const F="webgl2";if(N=tt(F,b),N===null)throw tt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(b){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),dt("WebGLRenderer: "+b.message),b}function Ne(){Qe=new EC(N),Qe.init(),he=new uP(N,Qe),mt=new fC(N,Qe,e,he),Se=new lP(N,Qe),mt.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),H=N.createFramebuffer(),D=N.createFramebuffer(),G=N.createFramebuffer(),Xt=new AC(N),ke=new q2,Ve=new cP(N,Qe,Se,ke,mt,he,Xt),C=new MC(R),T=new RA(N),ge=new uC(N,T),W=new wC(N,T,Xt,ge),le=new RC(N,W,T,ge,Xt),ne=new bC(N,mt,Ve),ee=new hC(ke),re=new Y2(R,C,Qe,mt,ge,ee),me=new gP(R,ke),xe=new K2,J=new nP(Qe),I=new cC(R,C,Se,le,x,l),_e=new oP(R,le,mt),Le=new _P(N,Xt,mt,Se),Z=new dC(N,Qe,Xt),ve=new TC(N,Qe,Xt),Xt.programs=re.programs,R.capabilities=mt,R.extensions=Qe,R.properties=ke,R.renderLists=xe,R.shadowMap=_e,R.state=Se,R.info=Xt}g!==ai&&(P=new PC(g,t.width,t.height,o,r,s));const ce=new pP(R,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=Qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(b){b!==void 0&&(se=b,this.setSize(ye,be,!1))},this.getSize=function(b){return b.set(ye,be)},this.setSize=function(b,F,K=!0){if(ce.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=b,be=F,t.width=Math.floor(b*se),t.height=Math.floor(F*se),K===!0&&(t.style.width=b+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ye*se,be*se).floor()},this.setDrawingBufferSize=function(b,F,K){ye=b,be=F,se=K,t.width=Math.floor(b*K),t.height=Math.floor(F*K),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(g===ai){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(q)},this.getViewport=function(b){return b.copy(De)},this.setViewport=function(b,F,K,V){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,F,K,V),Se.viewport(q.copy(De).multiplyScalar(ie()).round())},this.getScissor=function(b){return b.copy(at)},this.setScissor=function(b,F,K,V){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,F,K,V),Se.scissor(Q.copy(at).multiplyScalar(ie()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(b){Se.setScissorTest(ft=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,K=!0){let V=0;if(b){let Y=!1;if(L!==null){const te=L.texture.format;Y=_.has(te)}if(Y){const te=L.texture.type,ae=f.has(te),oe=I.getClearColor(),pe=I.getClearAlpha(),Ee=oe.r,Ue=oe.g,We=oe.b;ae?(m[0]=Ee,m[1]=Ue,m[2]=We,m[3]=pe,N.clearBufferuiv(N.COLOR,0,m)):(S[0]=Ee,S[1]=Ue,S[2]=We,S[3]=pe,N.clearBufferiv(N.COLOR,0,S))}else V|=N.COLOR_BUFFER_BIT}F&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),xe.dispose(),J.dispose(),Ve.dispose(),ke.dispose(),C.dispose(),le.dispose(),W.dispose(),ge.dispose(),Le.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",po),ce.removeEventListener("sessionend",mo),Hi.stop()};function Ie(b){b.preventDefault(),k_("WebGLRenderer: Context Lost."),U=!0}function Xe(){k_("WebGLRenderer: Context Restored."),U=!1;const b=Xt.autoReset,F=_e.enabled,K=_e.autoUpdate,V=_e.needsUpdate,Y=_e.type;Ne(),Xt.autoReset=b,_e.enabled=F,_e.autoUpdate=K,_e.needsUpdate=V,_e.type=Y}function Me(b){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function lt(b){const F=b.target;F.removeEventListener("dispose",lt),Vt(F)}function Vt(b){Jn(b),ke.remove(b)}function Jn(b){const F=ke.get(b).programs;F!==void 0&&(F.forEach(function(K){re.releaseProgram(K)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,K,V,Y,te){F===null&&(F=Gt);const ae=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,oe=Ql(b,F,K,V,Y);Se.setMaterial(V,ae);let pe=K.index,Ee=1;if(V.wireframe===!0){if(pe=W.getWireframeAttribute(K),pe===void 0)return;Ee=2}const Ue=K.drawRange,We=K.attributes.position;let Ae=Ue.start*Ee,qe=(Ue.start+Ue.count)*Ee;te!==null&&(Ae=Math.max(Ae,te.start*Ee),qe=Math.min(qe,(te.start+te.count)*Ee)),pe!==null?(Ae=Math.max(Ae,0),qe=Math.min(qe,pe.count)):We!=null&&(Ae=Math.max(Ae,0),qe=Math.min(qe,We.count));const xt=qe-Ae;if(xt<0||xt===1/0)return;ge.setup(Y,V,oe,K,pe);let ht,ut=Z;if(pe!==null&&(ht=T.get(pe),ut=ve,ut.setIndex(ht)),Y.isMesh)V.wireframe===!0?(Se.setLineWidth(V.wireframeLinewidth*ie()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(Y.isLine){let en=V.linewidth;en===void 0&&(en=1),Se.setLineWidth(en*ie()),Y.isLineSegments?ut.setMode(N.LINES):Y.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else Y.isPoints?ut.setMode(N.POINTS):Y.isSprite&&ut.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const en=Y._multiDrawStarts,Re=Y._multiDrawCounts,ln=Y._multiDrawCount,ot=pe?T.get(pe).bytesPerElement:1,Dr=ke.get(V).currentProgram.getUniforms();for(let hn=0;hn<ln;hn++)Dr.setValue(N,"_gl_DrawID",hn),ut.render(en[hn]/ot,Re[hn])}else if(Y.isInstancedMesh)ut.renderInstances(Ae,xt,Y.count);else if(K.isInstancedBufferGeometry){const en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Re=Math.min(K.instanceCount,en);ut.renderInstances(Ae,xt,Re)}else ut.render(Ae,xt)};function ta(b,F,K,V){k!==null&&b.isNodeMaterial&&k.setObject(V,b),vt===!0&&ee.setState(b,K,!1),b.transparent===!0&&b.side===vr&&b.forceSinglePass===!1?(b.side=Zn,b.needsUpdate=!0,Gi(b,F,V),b.side=$s,b.needsUpdate=!0,Gi(b,F,V),b.side=vr):Gi(b,F,V)}this.compile=function(b,F,K=null){K===null&&(K=b),k!==null&&k.renderStart(b,F,K),A=J.get(K),A.init(F),E.push(A),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),b!==K&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),$e=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,$e),vt===!0&&ee.setGlobalState(this.clippingPlanes,F),k!==null&&_e.render(A.state.shadowsArray,K,F);const V=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const te=Y.material;if(te)if(Array.isArray(te))for(let ae=0;ae<te.length;ae++){const oe=te[ae];ta(oe,K,F,Y),V.add(oe)}else ta(te,K,F,Y),V.add(te)}),A=E.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(b,F,K=null){const V=this.compile(b,F,K);return new Promise(Y=>{function te(){if(V.forEach(function(ae){const pe=ke.get(ae).currentProgram;(pe===void 0||pe.isReady())&&V.delete(ae)}),V.size===0){Y(b);return}setTimeout(te,10)}Qe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ss=null;function ql(b){Ss&&Ss(b)}function po(){Hi.stop()}function mo(){Hi.start()}const Hi=new RS;Hi.setAnimationLoop(ql),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){Ss=b,ce.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},ce.addEventListener("sessionstart",po),ce.addEventListener("sessionend",mo),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(b,F);const K=ce.enabled===!0&&ce.isPresenting===!0,V=P!==null&&(L===null||K)&&P.begin(R,L);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,F,L),A=J.get(b,E.length),A.init(F),A.state.textureUnits=Ve.getTextureUnits(),E.push(A),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?St.setFromArrayCamera(F):Ge.setFromProjectionMatrix(Oe,Fi,F.reversedDepth),$e=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,$e),w=xe.get(b,v.length),w.init(),v.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const ae=R.xr.getDepthSensingMesh();ae!==null&&go(ae,F,-1/0,R.sortObjects)}go(b,F,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(A.state.lightsArray),R.sortObjects===!0&&w.sort(ze,Et),Ct=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ct&&I.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ee.beginShadows();const Y=A.state.shadowsArray;if(_e.render(Y,b,F),vt===!0&&ee.endShadows(),(V&&P.hasRenderPass())===!1){const ae=w.opaque,oe=w.transmissive;if(A.setupLights(),F.isArrayCamera){const pe=F.cameras;if(oe.length>0)for(let Ee=0,Ue=pe.length;Ee<Ue;Ee++){const We=pe[Ee];Ms(ae,oe,b,We)}Ct&&I.render(b);for(let Ee=0,Ue=pe.length;Ee<Ue;Ee++){const We=pe[Ee];$l(w,b,We,We.viewport)}}else oe.length>0&&Ms(ae,oe,b,F),Ct&&I.render(b),$l(w,b,F)}L!==null&&B===0&&(Ve.updateMultisampleRenderTarget(L),Ve.updateRenderTargetMipmap(L)),V&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,F),ge.resetDefaultState(),O=-1,z=null,E.pop(),E.length>0?(A=E[E.length-1],Ve.setTextureUnits(A.state.textureUnits),vt===!0&&ee.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,k!==null&&k.renderEnd()};function go(b,F,K,V){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const ae=F.isArrayCamera?St:Ge;if(!b.frustumCulled||b.intersectsFrustum(ae)){V&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Oe);const oe=le.update(b),pe=b.material;pe.visible&&w.push(b,oe,pe,K,Fe.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){const ae=F.isArrayCamera?St:Ge;if(!b.frustumCulled||b.intersectsFrustum(ae)){const oe=le.update(b),pe=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Fe.copy(oe.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(Oe)),Array.isArray(pe)){const Ee=oe.groups;for(let Ue=0,We=Ee.length;Ue<We;Ue++){const Ae=Ee[Ue],qe=pe[Ae.materialIndex];qe&&qe.visible&&w.push(b,oe,qe,K,Fe.z,Ae,F)}}else pe.visible&&w.push(b,oe,pe,K,Fe.z,null,F)}}}const te=b.children;for(let ae=0,oe=te.length;ae<oe;ae++)go(te[ae],F,K,V)}function $l(b,F,K,V){const{opaque:Y,transmissive:te,transparent:ae}=b;A.setupLightsView(K),vt===!0&&ee.setGlobalState(R.clippingPlanes,K),V&&Se.viewport(q.copy(V)),Y.length>0&&na(Y,F,K),te.length>0&&na(te,F,K),ae.length>0&&na(ae,F,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ms(b,F,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Ae=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new ir(1,1,{generateMipmaps:!0,type:Ae?ar:ai,minFilter:Kr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const te=A.state.transmissionRenderTarget[V.id],ae=V.viewport||q;te.setSize(ae.z*R.transmissionResolutionScale,ae.w*R.transmissionResolutionScale);const oe=R.getRenderTarget(),pe=R.getActiveCubeFace(),Ee=R.getActiveMipmapLevel();R.setRenderTarget(te),R.getClearColor(X),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Ct&&I.render(K);const Ue=R.toneMapping;R.toneMapping=Er;const We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),vt===!0&&ee.setGlobalState(R.clippingPlanes,V),na(b,K,V),Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let qe=0,xt=F.length;qe<xt;qe++){const ht=F[qe],{object:ut,geometry:en,material:Re,group:ln}=ht;if(Re.side===vr&&ut.layers.test(V.layers)){const ot=Re.side;Re.side=Zn,Re.needsUpdate=!0,Kl(ut,K,V,en,Re,ln),Re.side=ot,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te))}R.setRenderTarget(oe,pe,Ee),R.setClearColor(X,ue),We!==void 0&&(V.viewport=We),R.toneMapping=Ue}function na(b,F,K){const V=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,te=b.length;Y<te;Y++){const ae=b[Y],{object:oe,geometry:pe,group:Ee}=ae;let Ue=ae.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),oe.layers.test(K.layers)&&Kl(oe,F,K,pe,Ue,Ee)}}function Kl(b,F,K,V,Y,te){k!==null&&Y.isNodeMaterial&&k.setObject(b,Y),b.onBeforeRender(R,F,K,V,Y,te),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(R,F,K,V,b,te),Y.transparent===!0&&Y.side===vr&&Y.forceSinglePass===!1?(Y.side=Zn,Y.needsUpdate=!0,R.renderBufferDirect(K,F,V,Y,b,te),Y.side=$s,Y.needsUpdate=!0,R.renderBufferDirect(K,F,V,Y,b,te),Y.side=vr):R.renderBufferDirect(K,F,V,Y,b,te),b.onAfterRender(R,F,K,V,Y,te)}function _o(b){let F=0;for(const K of b)K.texture!==null&&F++;return F}function Gi(b,F,K){F.isScene!==!0&&(F=Gt);const V=ke.get(b),Y=A.state.lights,te=A.state.shadowsArray,ae=Y.state.version,oe=re.getParameters(b,Y.state,te,F,K,A.state.lightProbeGridArray),pe=re.getProgramCacheKey(oe);let Ee=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const Ue=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=C.get(b.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",lt),Ee=new Map,V.programs=Ee,V.programVariants=new Map);let We=Ee.get(pe);if(We!==void 0){if(V.currentProgram===We&&V.lightsStateVersion===ae)return xo(b,oe),We}else oe.uniforms=re.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,K,oe),b.onBeforeCompile(oe,R),We=re.acquireProgram(oe,pe),Ee.set(pe,We),V.uniforms=oe.uniforms;const Ae=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=ee.uniform),xo(b,oe),V.needsLights=So(b),V.lightsStateVersion=ae,V.needsLights&&(Ae.ambientLightColor.value=Y.state.ambient,Ae.lightProbe.value=Y.state.probe,Ae.sunLights.value=Y.state.sun,Ae.sunLightShadows.value=Y.state.sunShadow,Ae.directionalLights.value=Y.state.directional,Ae.directionalLightShadows.value=Y.state.directionalShadow,Ae.spotLights.value=Y.state.spot,Ae.spotLightShadows.value=Y.state.spotShadow,Ae.rectAreaLights.value=Y.state.rectArea,Ae.ltc_1.value=Y.state.rectAreaLTC1,Ae.ltc_2.value=Y.state.rectAreaLTC2,Ae.pointLights.value=Y.state.point,Ae.pointLightShadows.value=Y.state.pointShadow,Ae.hemisphereLights.value=Y.state.hemi,Ae.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ae.sunShadowCascade.value=Y.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Y.state.spotLightMatrix,Ae.spotLightMap.value=Y.state.spotLightMap,Ae.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=_o(A.state.lightProbeGridArray),V.currentProgram=We,V.uniformsList=null,We}function Zl(b,F,K,V,Y){const te=ke.get(b),ae=te.currentProgram.id+","+V+","+Y;let oe=te.programVariants.get(ae);return oe===void 0?(oe=Gi(b,F,K),te.programVariants.set(ae,oe)):(te.currentProgram=oe,te.uniformsList=null,te.outputColorSpace=V,te.toneMapping=Y),oe}function vo(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=ou.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function xo(b,F){const K=ke.get(b);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Ql(b,F,K,V,Y){F.isScene!==!0&&(F=Gt),Ve.resetTextureUnits();const te=F.fog,ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,oe=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rt.workingColorSpace,pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ee=C.get(V.envMap||ae,pe),Ue=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,We=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!K.morphAttributes.position,qe=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color;let ht=Er;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ht=R.toneMapping);const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=ut!==void 0?ut.length:0,Re=ke.get(V),ln=A.state.lights;if(vt===!0&&($e===!0||b!==z)){const Pt=b===z&&V.id===O;ee.setState(V,b,Pt)}let ot=!1,Dr=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==ln.state.version||Y.isBatchedMesh&&Re.batching===!1||!Y.isBatchedMesh&&Re.batching===!0||Y.isBatchedMesh&&Re.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Re.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Re.instancing===!1||!Y.isInstancedMesh&&Re.instancing===!0||Y.isSkinnedMesh&&Re.skinning===!1||!Y.isSkinnedMesh&&Re.skinning===!0||Y.isInstancedMesh&&Re.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Re.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Re.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Re.instancingMorph===!1&&Y.morphTexture!==null||Re.envMap!==Ee||V.fog===!0&&Re.fog!==te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ee.numPlanes||Re.numIntersection!==ee.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==We||Re.morphTargets!==Ae||Re.morphNormals!==qe||Re.morphColors!==xt||Re.morphTargetsCount!==en||Re.numLightProbeGrids!==_o(A.state.lightProbeGridArray)?ot=!0:(Re.outputColorSpace!==oe||Re.toneMapping!==ht)&&(Dr=!0):(ot=!0,Re.__version=V.version);let hn=Re.currentProgram;(ot===!0||Dr===!0)&&(hn=Dr===!0?Zl(V,F,Y,oe,ht):Gi(V,F,Y),k&&V.isNodeMaterial&&k.onUpdateProgram(V,hn,Re));let or=!1,tn=!1,Fn=!1;const Je=hn.getUniforms(),Yt=Re.uniforms;if(Se.useProgram(hn.program)&&(or=!0,tn=!0,Fn=!0),V.id!==O&&(O=V.id,tn=!0),or||z!==b){Se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Je.setValue(N,"projectionMatrix",b.projectionMatrix),Je.setValue(N,"viewMatrix",b.matrixWorldInverse);const It=Je.map.cameraPosition;It!==void 0&&It.setValue(N,Rt.setFromMatrixPosition(b.matrixWorld)),mt.logarithmicDepthBuffer&&Je.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Je.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),z!==b&&(z=b,tn=!0,Fn=!0)}if(Re.needsLights&&(ln.state.sunShadowMap.length>0&&Je.setValue(N,"sunShadowMap",ln.state.sunShadowMap,Ve),ln.state.directionalShadowMap.length>0&&Je.setValue(N,"directionalShadowMap",ln.state.directionalShadowMap,Ve),ln.state.spotShadowMap.length>0&&Je.setValue(N,"spotShadowMap",ln.state.spotShadowMap,Ve),ln.state.pointShadowMap.length>0&&Je.setValue(N,"pointShadowMap",ln.state.pointShadowMap,Ve)),Y.isSkinnedMesh){Je.setOptional(N,Y,"bindMatrix"),Je.setOptional(N,Y,"bindMatrixInverse");const Pt=Y.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Je.setValue(N,"boneTexture",Pt.boneTexture,Ve))}Y.isBatchedMesh&&(Je.setOptional(N,Y,"batchingTexture"),Je.setValue(N,"batchingTexture",Y._matricesTexture,Ve),Je.setOptional(N,Y,"batchingIdTexture"),Je.setValue(N,"batchingIdTexture",Y._indirectTexture,Ve),Je.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Je.setValue(N,"batchingColorTexture",Y._colorsTexture,Ve));const kn=K.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ne.update(Y,K,hn),(tn||Re.receiveShadow!==Y.receiveShadow)&&(Re.receiveShadow=Y.receiveShadow,Je.setValue(N,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Yt.envMapIntensity.value=F.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=xP()),tn){if(Je.setValue(N,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&yo(Yt,Fn),te&&V.fog===!0&&me.refreshFogUniforms(Yt,te),me.refreshMaterialUniforms(Yt,V,se,be,A.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){const Pt=M;let It=0;for(const Ri of A.state.lightProbeGridArray)Ri.texture!==null&&(Pt.textures[It]=Ri.texture,Pt.min[It]=Ri.boundingBox.min,Pt.max[It]=Ri.boundingBox.max,Pt.resolution[It]=Ri.resolution,It++);for(const Ri in Pt)Pt[Ri].length=It;Yt.probesSH.value=Pt.textures,Yt.probesMin.value=Pt.min,Yt.probesMax.value=Pt.max,Yt.probesResolution.value=Pt.resolution}ou.upload(N,vo(Re),Yt,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ou.upload(N,vo(Re),Yt,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Je.setValue(N,"center",Y.center),Je.setValue(N,"modelViewMatrix",Y.modelViewMatrix),Je.setValue(N,"normalMatrix",Y.normalMatrix),Je.setValue(N,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){const Pt=V.uniformsGroups;for(let It=0,Ri=Pt.length;It<Ri;It++){const Eo=Pt[It];Le.update(Eo,hn),Le.bind(Eo,hn)}}return hn}function yo(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function So(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,F,K){const V=ke.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=F,ke.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const K=ke.get(b);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,K=0){L=b,$=F,B=K;let V=null,Y=!1,te=!1;if(b){const oe=ke.get(b);if(oe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(N.FRAMEBUFFER,oe.__webglFramebuffer),q.copy(b.viewport),Q.copy(b.scissor),de=b.scissorTest,Se.viewport(q),Se.scissor(Q),Se.setScissorTest(de),O=-1;return}else if(oe.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(oe.__hasExternalTextures)Ve.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ue=b.depthTexture;if(oe.__boundDepthTexture!==Ue){if(Ue!==null&&ke.has(Ue)&&(b.width!==Ue.image.width||b.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}const pe=b.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(te=!0);const Ee=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[F])?V=Ee[F][K]:V=Ee[F],Y=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?V=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?V=Ee[K]:V=Ee,q.copy(b.viewport),Q.copy(b.scissor),de=b.scissorTest}else q.copy(De).multiplyScalar(se).floor(),Q.copy(at).multiplyScalar(se).floor(),de=ft;if(K!==0&&(V=H),Se.bindFramebuffer(N.FRAMEBUFFER,V)&&Se.drawBuffers(b,V),Se.viewport(q),Se.scissor(Q),Se.setScissorTest(de),Y){const oe=ke.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,oe.__webglTexture,K)}else if(te){const oe=F;for(let pe=0;pe<b.textures.length;pe++){const Ee=ke.get(b.textures[pe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+pe,Ee.__webglTexture,K,oe)}}else if(b!==null&&K!==0){const oe=ke.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,oe.__webglTexture,K)}O=-1};function Mo(b){const F=ke.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=mt.textureFormatReadable(b.format),F.__typeReadable=mt.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,K,V,Y,te,ae,oe=0){if(!(b&&b.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae],Array.isArray(pe)&&(pe=pe[0])),pe){Se.bindFramebuffer(N.FRAMEBUFFER,pe);try{const Ee=b.textures[oe],Ue=Ee.format,We=Ee.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+oe);const Ae=Mo(Ee);if(Ae.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-V&&K>=0&&K<=b.height-Y&&N.readPixels(F,K,V,Y,he.convert(Ue),he.convert(We),te)}finally{const Ee=L!==null?ke.get(L).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,F,K,V,Y,te,ae,oe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae],Array.isArray(pe)&&(pe=pe[0])),pe)if(F>=0&&F<=b.width-V&&K>=0&&K<=b.height-Y){Se.bindFramebuffer(N.FRAMEBUFFER,pe);const Ee=b.textures[oe],Ue=Ee.format,We=Ee.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+oe);const Ae=Mo(Ee);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qe),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),N.readPixels(F,K,V,Y,he.convert(Ue),he.convert(We),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const xt=L!==null?ke.get(L).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,xt);const ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await kT(N,ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(qe),N.deleteSync(ht),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,K=0){const V=Math.pow(2,-K),Y=Math.floor(b.image.width*V),te=Math.floor(b.image.height*V),ae=F!==null?F.x:0,oe=F!==null?F.y:0;Ve.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,ae,oe,Y,te),Se.unbindTexture()},this.copyTextureToTexture=function(b,F,K=null,V=null,Y=0,te=0){let ae,oe,pe,Ee,Ue,We,Ae,qe,xt;const ht=b.isCompressedTexture?b.mipmaps[te]:b.image;if(K!==null)ae=K.max.x-K.min.x,oe=K.max.y-K.min.y,pe=K.isBox3?K.max.z-K.min.z:1,Ee=K.min.x,Ue=K.min.y,We=K.isBox3?K.min.z:0;else{const Je=Math.pow(2,-Y);ae=Math.floor(ht.width*Je),oe=Math.floor(ht.height*Je),b.isDataArrayTexture?pe=ht.depth:b.isData3DTexture?pe=Math.floor(ht.depth*Je):pe=1,Ee=0,Ue=0,We=0}V!==null?(Ae=V.x,qe=V.y,xt=V.z):(Ae=0,qe=0,xt=0);const ut=he.convert(F.format),en=he.convert(F.type);let Re;F.isData3DTexture?(Ve.setTexture3D(F,0),Re=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),Re=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),Re=N.TEXTURE_2D),Se.activeTexture(N.TEXTURE0),Se.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),Se.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Se.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const ln=Se.getParameter(N.UNPACK_ROW_LENGTH),ot=Se.getParameter(N.UNPACK_IMAGE_HEIGHT),Dr=Se.getParameter(N.UNPACK_SKIP_PIXELS),hn=Se.getParameter(N.UNPACK_SKIP_ROWS),or=Se.getParameter(N.UNPACK_SKIP_IMAGES);Se.pixelStorei(N.UNPACK_ROW_LENGTH,ht.width),Se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht.height),Se.pixelStorei(N.UNPACK_SKIP_PIXELS,Ee),Se.pixelStorei(N.UNPACK_SKIP_ROWS,Ue),Se.pixelStorei(N.UNPACK_SKIP_IMAGES,We);const tn=b.isDataArrayTexture||b.isData3DTexture,Fn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const Je=ke.get(b),Yt=ke.get(F),kn=ke.get(Je.__renderTarget),Pt=ke.get(Yt.__renderTarget);Se.bindFramebuffer(N.READ_FRAMEBUFFER,kn.__webglFramebuffer),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let It=0;It<pe;It++)tn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,Y,We+It),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,te,xt+It)),N.blitFramebuffer(Ee,Ue,Ee+ae,Ue+oe,Ae,qe,Ae+ae,qe+oe,N.DEPTH_BUFFER_BIT,N.NEAREST);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||ke.has(b)){const Je=ke.get(b),Yt=ke.get(F);Se.bindFramebuffer(N.READ_FRAMEBUFFER,D),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let kn=0;kn<pe;kn++)tn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,Y,We+kn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,Y),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,te,xt+kn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yt.__webglTexture,te),Y!==0?N.blitFramebuffer(Ee,Ue,Ee+ae,Ue+oe,Ae,qe,Ae+ae,qe+oe,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(Re,te,Ae,qe,xt+kn,Ee,Ue,ae,oe):N.copyTexSubImage2D(Re,te,Ae,qe,Ee,Ue,ae,oe);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Re,te,Ae,qe,xt,ae,oe,pe,ut,en,ht.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,te,Ae,qe,xt,ae,oe,pe,ut,ht.data):N.texSubImage3D(Re,te,Ae,qe,xt,ae,oe,pe,ut,en,ht):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,te,Ae,qe,ae,oe,ut,en,ht.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,te,Ae,qe,ht.width,ht.height,ut,ht.data):N.texSubImage2D(N.TEXTURE_2D,te,Ae,qe,ae,oe,ut,en,ht);Se.pixelStorei(N.UNPACK_ROW_LENGTH,ln),Se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ot),Se.pixelStorei(N.UNPACK_SKIP_PIXELS,Dr),Se.pixelStorei(N.UNPACK_SKIP_ROWS,hn),Se.pixelStorei(N.UNPACK_SKIP_IMAGES,or),te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Re),Se.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){$=0,B=0,L=null,Se.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const D0={type:"change"},Qm={type:"start"},zS={type:"end"},zc=new Ym,I0=new _r,SP=Math.cos(70*WT.DEG2RAD),nn=new j,zn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Af=1e-6;class MP extends AA{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Va.ROTATE,MIDDLE:Va.DOLLY,RIGHT:Va.PAN},this.touches={ONE:Da.ROTATE,TWO:Da.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new ps,this._lastTargetPosition=new j,this._quat=new ps().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new u0,this._sphericalDelta=new u0,this._scale=1,this._panOffset=new j,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new j,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wP.bind(this),this._onPointerDown=EP.bind(this),this._onPointerUp=TP.bind(this),this._onContextMenu=NP.bind(this),this._onMouseWheel=RP.bind(this),this._onKeyDown=CP.bind(this),this._onTouchStart=PP.bind(this),this._onTouchMove=LP.bind(this),this._onMouseDown=AP.bind(this),this._onMouseMove=bP.bind(this),this._interceptControlDown=DP.bind(this),this._interceptControlUp=IP.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(D0),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=zn:i>Math.PI&&(i-=zn),r<-Math.PI?r+=zn:r>Math.PI&&(r-=zn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=nn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(zc.origin.copy(this.object.position),zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zc.direction))<SP?this.object.lookAt(this.target):(I0.setFromNormalAndCoplanarPoint(this.object.up,this.target),zc.intersectPlane(I0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Af||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Af||this._lastTargetPosition.distanceToSquared(this.target)>Af?(this.dispatchEvent(D0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?zn/60*this.autoRotateSpeed*e:zn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;nn.copy(r).sub(this.target);let s=nn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function EP(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wP(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function TP(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zS),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function AP(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Va.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case Va.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case Va.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Qm)}function bP(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function RP(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent(Qm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(zS))}function CP(n){this.enabled!==!1&&this._handleKeyDown(n)}function PP(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Da.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case Da.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Da.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case Da.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Qm)}function LP(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function NP(n){this.enabled!==!1&&n.preventDefault()}function DP(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IP(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function UP(n){const e=Math.max(0,Math.min(1,(n-18.5)/11.5)),t=[[0,new He("#2563eb")],[.32,new He("#38bdf8")],[.52,new He("#eab308")],[.75,new He("#f97316")],[1,new He("#ef4444")]];for(let i=0;i<t.length-1;i++){const[r,s]=t[i],[a,o]=t[i+1];if(e>=r&&e<=a)return s.clone().lerp(o,(e-r)/(a-r))}return t[t.length-1][1].clone()}function OP(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#0c213d",e.fillRect(0,0,256,256),e.strokeStyle="rgba(148, 197, 240, 0.45)",e.lineWidth=2;for(let i=0;i<=256;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i,256),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const t=new $m(n);return t.colorSpace=Tn,t}function FP(){const n=document.createElement("canvas");n.width=512,n.height=512;const e=n.getContext("2d");e.fillStyle="#111822",e.fillRect(0,0,512,512),e.strokeStyle="rgba(123, 179, 224, 0.08)",e.lineWidth=1.5;for(let i=0;i<=512;i+=48)e.beginPath(),e.moveTo(i,0),e.lineTo(i,512),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();const t=new $m(n);return t.wrapS=t.wrapT=Dl,t.repeat.set(3,3),t.colorSpace=Tn,t}function kP(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#4e3e30",e.fillRect(0,0,256,256),e.strokeStyle="rgba(28, 20, 14, 0.35)",e.lineWidth=1.5;for(let i=0;i<256;i+=16)e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const t=new $m(n);return t.wrapS=t.wrapT=Dl,t.repeat.set(3,2),t.colorSpace=Tn,t}function U0(n,e,t){const i=new er;i.position.set(n,e,t);const r=new Pe(new wn(.16,.12,.3,12),new At({color:"#d6d3d1",roughness:.7}));r.position.y=.15,i.add(r);const s=new At({color:"#3f2e21"}),a=new At({color:"#3b6e45",roughness:.75}),o=new Pe(new wn(.02,.03,.42,8),s);return o.position.y=.42,i.add(o),[[0,.65,0,.16],[-.12,.56,.08,.13],[.12,.58,-.06,.13],[.05,.72,.09,.11]].forEach(([c,u,h,d])=>{const p=new Pe(new Xl(d,8,6),a);p.scale.set(1.2,.65,.9),p.position.set(c,u,h),i.add(p)}),i}function O0(n,e,t,i=0){const r=new er;r.position.set(n,e,t),r.rotation.y=i;const s=new At({color:"#1a202c",roughness:.65}),a=new At({color:"#94a3b8",metalness:.8,roughness:.25}),o=new Pe(new wn(.16,.18,.03,10),a);o.position.y=.03;const l=new Pe(new wn(.025,.025,.28,8),a);l.position.y=.17;const c=new Pe(new Ze(.3,.05,.28),s);c.position.y=.32;const u=new Pe(new Ze(.28,.38,.045),s);return u.position.set(0,.52,-.12),u.rotation.x=-.1,r.add(o,l,c,u),r}function zP(n,e,t){const i=new er;i.position.set(n,e,t);const r=new At({color:"#334155",roughness:.75}),s=new Pe(new wn(.1,.12,.42,10),r);s.position.y=.55;const a=new Pe(new Xl(.085,10,8),r);return a.position.y=.85,i.add(s,a),i}function BS({buildingMeta:n,baseline:e,optimised:t,occupancyPct:i,theme:r="dark",compact:s=!1}){var G,$,B;const a=Te.useRef(null),o=Te.useRef(null),l=Te.useRef({solar:null,ahu:null,light:null,plant:null}),c=Te.useRef({solar:null,ahu:null,light:null,plant:null}),[u,h]=Te.useState("baseline"),[d,p]=Te.useState(!0),[x,g]=Te.useState(null),[_,f]=Te.useState(!0),[m,S]=Te.useState("overview"),[M,w]=Te.useState(null),A=u==="optimised"&&t?t:e,v=Math.max(4,Number((n==null?void 0:n.number_of_floors)||12)),E=Te.useMemo(()=>{if(!A)return{};const L=Number(A.indoor_temp_c||23.5),O=Math.round(Number(A.co2_ppm||750)),z=Number(A.hvac_load_kw||220),q=Number(A.lighting_load_kw||90),Q=Math.round(Number(i||65)),de=u==="optimised"&&!!t;return{level3:{title:`Upper Office Zone (F${Math.max(3,Math.round(v*.75))}–F${v})`,temp:Number((L+(de?.3:1.7)).toFixed(1)),co2:Math.round(O*.96),kw:(z*.34+q*.34).toFixed(1),occ:Q},level2:{title:`Mid Workspace & Conference (F${Math.max(2,Math.round(v*.4))}–F${Math.max(3,Math.round(v*.74))})`,temp:Number((L+(de?.1:.8)).toFixed(1)),co2:Math.round(O*1.06),kw:(z*.36+q*.36).toFixed(1),occ:Q},level1:{title:`Lower Office & Reception (F1–F${Math.max(2,Math.round(v*.39))})`,temp:Number((L-(de?.2:.9)).toFixed(1)),co2:Math.round(O*.9),kw:(z*.3+q*.3).toFixed(1),occ:Q},plant:{title:"Ground HVAC Chiller Plant",temp:Number((L-6.5).toFixed(1)),co2:Math.round(O*.75),kw:z.toFixed(1),occ:10}}},[A,u,t,v,i]);Te.useEffect(()=>{const L=a.current;if(!L)return;const O=L.clientWidth||720,z=L.clientHeight||(s?420:545),q=new rA,Q=new Si(35,O/z,.1,150);Q.position.set(11.6,7.6,13.9);const de=new yP({antialias:!0,alpha:!0});de.setPixelRatio(Math.min(window.devicePixelRatio,2)),de.setSize(O,z),de.outputColorSpace=Tn,de.toneMapping=Om,de.toneMappingExposure=1.18,L.innerHTML="",L.appendChild(de.domElement);const X=new MP(Q,de.domElement);X.enableDamping=!0,X.dampingFactor=.06,X.target.set(.3,4,0),X.minDistance=4,X.maxDistance=28,X.maxPolarAngle=Math.PI*.49;const ue=new SA("#f5e5c0","#181a1c",1.8);q.add(ue);const ye=new o0("#fff2d6",2);ye.position.set(-10,20,16),q.add(ye);const be=new o0("#f5b942",1);be.position.set(14,12,-10),q.add(be);const se=new er;q.add(se);const ze=new At({map:FP(),roughness:.42,metalness:.18}),Et=new Pe(new Ze(15.5,.28,11.5),ze);Et.position.set(.4,-.14,0),se.add(Et);const De=new At({color:"#1e293b",metalness:.6}),at=new ni({color:"#ffd996"});[[-4.8,3.8],[4.9,3.8],[-4.8,-3.5],[5.4,.2]].forEach(([te,ae])=>{const oe=new Pe(new wn(.06,.06,.62,10),De);oe.position.set(te,.31,ae);const pe=new Pe(new wn(.055,.055,.1,10),at);pe.position.set(te,.56,ae),se.add(oe,pe)});const Ge=new At({color:"#1e2733",roughness:.38,metalness:.72}),St=new At({color:"#2b3646",roughness:.48,metalness:.45}),vt=new t0({color:"#a8d1f0",transparent:!0,opacity:.14,roughness:.08,metalness:.2,depthWrite:!1}),$e=7.6,Oe=4.9,Rt=1.5,Fe=1.98,Gt=[],Ct=[],ie={},N=[],tt=new Pe(new Ze($e+Rt+.35,.2,Oe+.35),St);tt.position.set(.68,.1,0),se.add(tt);const Qe=new Pe(new Ze(4.8,.04,3.6),new At({color:"#263240",roughness:.75}));Qe.position.set(-.2,.21,0),se.add(Qe);const mt=new At({color:"#1b78bd",roughness:.26,metalness:.58}),Se=new At({color:"#94a3b8",roughness:.32,metalness:.78}),Xt=new At({color:"#2b95d6",roughness:.3,metalness:.5}),ke=new At({color:"#c27849",roughness:.35,metalness:.65});[-.95,.95].forEach(te=>{const ae=new Pe(new wn(.42,.42,2.3,20),mt);ae.rotation.z=Math.PI/2,ae.position.set(-.35,.78,te),se.add(ae);const oe=new Pe(new Xl(.42,16,12),mt);oe.scale.set(.45,1,1),oe.position.set(-1.5,.78,te);const pe=new Pe(new wn(.25,.25,.82,16),Se);pe.rotation.z=Math.PI/2,pe.position.set(1.1,.82,te);const Ee=new Pe(new wn(.09,.09,.04,12),new ni({color:"#e2e8f0"}));Ee.rotation.x=Math.PI/2,Ee.position.set(-.4,1.24,te+.15),se.add(oe,pe,Ee);const Ue=new Pe(new Ze(.16,.38,.7),Ge);Ue.position.set(-1.15,.38,te);const We=Ue.clone();We.position.x=.45,se.add(Ue,We)});const C=new Pe(new wn(.08,.08,2.8,12),Xt);C.rotation.x=Math.PI/2,C.position.set(.75,1.4,0);const T=new Pe(new wn(.075,.075,1.6,12),ke);T.position.set(1.4,1,-.5),se.add(C,T);const W=new Pe(new Ze(.78,1.42,1.15),Se);W.position.set(-2.5,.9,-.45);const le=new Pe(new Ze(.03,.18,.45),new ni({color:"#34d399"}));le.position.set(-2.1,1.22,-.45),se.add(W,le);const re=new a0("#cde9ff",15,9.5,1.4);re.position.set(0,1.6,.5),se.add(re);const me=new ni({color:"#38bdf8",transparent:!0,opacity:.16,depthWrite:!1});ie.plant=me;const xe=new Pe(new Ze($e-.1,Fe-.22,Oe-.1),me);xe.position.set(0,Fe*.5,0),se.add(xe);const J=new Pe(new Ze($e,Fe,Oe),new ni({transparent:!0,opacity:0,depthWrite:!1}));J.position.set(0,Fe*.5,0),J.userData={zoneKey:"plant",yCenter:Fe*.5},se.add(J),Ct.push(J);const ee=kP(),_e=new At({map:ee,roughness:.68}),I=new At({color:"#9c7f63",roughness:.55}),ne=new At({color:"#1e2d3b",roughness:.95}),Z=new At({color:"#332922",roughness:.65}),ve=new t0({color:"#b7d4e8",transparent:!0,opacity:.24,roughness:.1});for(let te=1;te<=3;te++){const ae=te*Fe,oe=new Pe(new Ze($e+Rt+.35,.22,Oe+.35),St);oe.position.set(.68,ae,0);const pe=new Pe(new Ze($e-.18,.03,Oe-.18),_e);pe.position.set(0,ae+.12,0),se.add(oe,pe);const Ee=new ni({color:"#f59e0b",transparent:!0,opacity:.18,depthWrite:!1});ie[`level${te}`]=Ee;const Ue=new Pe(new Ze($e-.12,Fe-.24,Oe-.12),Ee);Ue.position.set(0,ae+Fe*.5,0),se.add(Ue);const We=new ni({color:"#ffe5b8"});[-1.85,.95,2.35].forEach(tn=>{const Fn=new Pe(new Ze(.28,.045,2.7),We);Fn.position.set(tn,ae+Fe-.22,0),se.add(Fn)});const qe=new a0("#ffd296",22,11.5,1.35);qe.position.set(0,ae+Fe*.72,.45),se.add(qe),Gt.push(qe);const xt=new Pe(new Vs($e-.3,Fe-.28),new At({color:"#45382b",emissive:"#6e4e2a",emissiveIntensity:.36,roughness:.85}));xt.position.set(0,ae+Fe*.5,-Oe/2+.14),se.add(xt);const ht=new Pe(new Ze(2.6,.72,.45),Z);ht.position.set(-1.6,ae+.48,-Oe/2+.42),se.add(ht);const ut=new Pe(new Ze(.04,Fe-.24,Oe-.35),ve);ut.position.set(-.2,ae+Fe*.5,0);const en=new Pe(new Ze(.07,Fe-.24,.07),Ge);en.position.set(-.2,ae+Fe*.5,Oe/2-.2),se.add(ut,en);const Re=new Pe(new Ze(3,.02,2.2),ne);Re.position.set(-1.95,ae+.14,.25);const ln=new Pe(new Ze(2.25,.06,1.15),I);ln.position.set(-1.95,ae+.54,.25);const ot=new Pe(new Ze(1.3,.42,.42),Ge);ot.position.set(-1.95,ae+.33,.25),se.add(Re,ln,ot),[[-2.55,1,0],[-1.95,1,0],[-1.35,1,0],[-2.55,-.5,Math.PI],[-1.95,-.5,Math.PI],[-1.35,-.5,Math.PI]].forEach(([tn,Fn,Je])=>{se.add(O0(tn,ae+.13,Fn,Je))}),[.95,2.35].forEach((tn,Fn)=>{const Je=new Pe(new Ze(.95,.055,2.2),I);Je.position.set(tn,ae+.52,-.05);const Yt=new Pe(new Ze(.8,.4,.06),Ge);Yt.position.set(tn,ae+.32,.95);const kn=Yt.clone();kn.position.z=-1.05,se.add(Je,Yt,kn),[-.55,.45].forEach((It,Ri)=>{const Eo=new Pe(new Ze(.06,.16,.06),Ge);Eo.position.set(tn,ae+.62,It);const ig=new Pe(new Ze(.04,.28,.48),new ni({color:"#9cd6ff"}));ig.position.set(tn,ae+.78,It),se.add(Eo,ig),se.add(O0(tn+.48,ae+.13,It,-Math.PI/2));const gd=zP(tn+.46,ae+.13,It);gd.userData={slotIndex:(te-1)*4+Fn*2+Ri},se.add(gd),N.push(gd)})}),se.add(U0(3.18,ae+.13,1.72)),se.add(U0(-3.25,ae+.13,-1.75));const or=new Pe(new Ze($e,Fe,Oe),new ni({transparent:!0,opacity:0,depthWrite:!1}));or.position.set(0,ae+Fe*.5,0),or.userData={zoneKey:`level${te}`,yCenter:ae+Fe*.5},se.add(or),Ct.push(or)}const he=$e/2+Rt/2+.06,ge=new At({color:"#cbd5e1",roughness:.45}),Le=new At({color:"#94a3b8",metalness:.85,roughness:.2});for(let te=0;te<=3;te++){const ae=te*Fe+.16,oe=te%2===0?1:-1,pe=8;for(let Ue=0;Ue<pe;Ue++){const We=Ue/(pe-1),Ae=new Pe(new Ze(.68,.055,.24),ge);Ae.position.set(he,ae+We*(Fe-.2),oe*(-.95+We*1.9)),se.add(Ae)}const Ee=new Pe(new wn(.02,.02,2.55,8),Le);Ee.position.set(he-.34,ae+Fe*.5+.38,0),Ee.rotation.x=oe*.72,se.add(Ee)}const Ne=4*Fe,ce=new Pe(new Ze($e+Rt+.38,.28,Oe+.38),St);ce.position.set(.68,Ne,0),se.add(ce);const Ie=.28,Xe=new Pe(new Ze($e+Rt+.38,Ie,.1),St);Xe.position.set(.68,Ne+Ie/2+.1,Oe/2+.14);const Me=Xe.clone();Me.position.z=-Oe/2-.14,se.add(Xe,Me);for(let te=-$e/2;te<=$e/2+Rt;te+=1.2){const ae=new Pe(new Ze(.085,Ne,.085),Ge);ae.position.set(te,Ne/2,Oe/2);const oe=ae.clone();oe.position.z=-Oe/2,se.add(ae,oe)}for(let te=-Oe/2;te<=Oe/2;te+=1.2){const ae=new Pe(new Ze(.085,Ne,.085),Ge);ae.position.set(-$e/2,Ne/2,te);const oe=ae.clone();oe.position.x=$e/2+Rt,se.add(ae,oe)}const lt=new Pe(new Vs($e+Rt,Ne),vt);lt.position.set(Rt/2,Ne/2,Oe/2+.02);const Vt=lt.clone();Vt.rotation.y=Math.PI,Vt.position.z=-Oe/2-.02;const Jn=new Pe(new Vs(Oe,Ne),vt);Jn.rotation.y=-Math.PI/2,Jn.position.set(-$e/2-.02,Ne/2,0);const ta=Jn.clone();ta.rotation.y=Math.PI/2,ta.position.x=$e/2+Rt+.02,se.add(lt,Vt,Jn,ta);const Ss=new ni({color:"#34d399"}),ql=new ni({color:"#38bdf8"}),po=new Pe(new wn(.045,.045,Ne-.4,8),Ss);po.position.set($e/2-.1,Ne/2,Oe/2+.05);const mo=new Pe(new Ze($e*.72,.05,.05),ql);mo.position.set(.9,3*Fe+.06,Oe/2+.05);const Hi=new Pe(new Ze($e*.72,.05,.05),Ss);Hi.position.set(.9,2*Fe+.06,Oe/2+.05),se.add(po,mo,Hi);const go=OP(),$l=new At({map:go,roughness:.2,metalness:.55,emissive:"#174978",emissiveIntensity:.45}),Ms=new er;Ms.position.set(-1.35,Ne+.75,-.25),Ms.rotation.x=.46;const na=new Pe(new Ze(3.8,.08,2.3),$l);Ms.add(na),se.add(Ms);const Kl=new At({color:"#475569",roughness:.45,metalness:.55}),_o=new Pe(new Ze(2.2,1.15,1.9),Kl);_o.position.set(2.8,Ne+.72,-.3),se.add(_o);const Gi=new er;Gi.position.set(2.8,Ne+1.33,-.3);const Zl=new Pe(new Ze(1.15,.04,.14),new ni({color:"#38bdf8"})),vo=Zl.clone();vo.rotation.y=Math.PI/2,Gi.add(Zl,vo),se.add(Gi);const xo={solar:new j(-1.35,Ne+.75,-.25),ahu:new j(-2.6,2.65*Fe,Oe/2),light:new j(2.9,1.65*Fe,Oe/2),plant:new j(.1,.85,Oe/2)};o.current={scene:q,root:se,camera:Q,renderer:de,controls:X,hemiLight:ue,moonKey:ye,rim:be,plazaMat:ze,warmPointLights:Gt,energyGlowMat:Ss,ahuGlowMat:ql,thermalZoneMats:ie,occupantSilhouettes:N,zoneHitTargets:Ct,anchors:xo,roofY:Ne,levelHeight:Fe};const Ql=new TA,yo=new Be;let So={x:0,y:0};const Mo=te=>{So={x:te.clientX,y:te.clientY}},b=te=>{if(Math.hypot(te.clientX-So.x,te.clientY-So.y)>6)return;const ae=de.domElement.getBoundingClientRect();yo.x=(te.clientX-ae.left)/ae.width*2-1,yo.y=-((te.clientY-ae.top)/ae.height)*2+1,Ql.setFromCamera(yo,Q);const oe=Ql.intersectObjects(Ct,!1);if(oe.length>0){const{zoneKey:pe,yCenter:Ee}=oe[0].object.userData;P(pe,Ee)}};de.domElement.addEventListener("pointerdown",Mo),de.domElement.addEventListener("pointerup",b);const F=()=>{if(!L)return;const te=L.clientWidth||720,ae=L.clientHeight||(s?420:545);Q.aspect=te/ae,Q.updateProjectionMatrix(),de.setSize(te,ae)};window.addEventListener("resize",F);let K=0;const V=new j,Y=()=>{if(K=requestAnimationFrame(Y),Gi.rotation.y+=.075,X.update(),de.render(q,Q),!s){const te=L.getBoundingClientRect(),ae=te.width||720,oe=te.height||545;Object.entries(xo).forEach(([pe,Ee])=>{V.copy(Ee).project(Q);const Ue=(V.x*.5+.5)*ae,We=(-V.y*.5+.5)*oe,Ae=l.current[pe],qe=c.current[pe];if(Ae&&qe){const xt=qe.getBoundingClientRect(),ht=xt.left-te.left+xt.width/2,ut=xt.top-te.top+xt.height/2;Ae.setAttribute("x1",ht.toFixed(1)),Ae.setAttribute("y1",ut.toFixed(1)),Ae.setAttribute("x2",Ue.toFixed(1)),Ae.setAttribute("y2",We.toFixed(1))}})}};return Y(),()=>{cancelAnimationFrame(K),window.removeEventListener("resize",F),de.domElement.removeEventListener("pointerdown",Mo),de.domElement.removeEventListener("pointerup",b),X.dispose(),de.dispose()}},[s]),Te.useEffect(()=>{const L=o.current;L&&(L.controls.autoRotate=_,L.controls.autoRotateSpeed=s?.85:.4)},[_,s]),Te.useEffect(()=>{const L=o.current;if(!L)return;const O=r==="light",z=new He(O?"#fff6e3":"#f5e5c0"),q=new He(O?"#b8afa2":"#181a1c"),Q=new He(O?"#fffaf0":"#fff0cf"),de=new He(O?"#e9d4ae":"#f5b942"),X=new He(O?"#bfb4a6":"#ffffff");it.to(L.hemiLight.color,{r:z.r,g:z.g,b:z.b,duration:.45}),it.to(L.hemiLight.groundColor,{r:q.r,g:q.g,b:q.b,duration:.45}),it.to(L.hemiLight,{intensity:O?2.15:1.8,duration:.45}),it.to(L.moonKey.color,{r:Q.r,g:Q.g,b:Q.b,duration:.45}),it.to(L.rim.color,{r:de.r,g:de.g,b:de.b,duration:.45}),it.to(L.plazaMat.color,{r:X.r,g:X.g,b:X.b,duration:.45})},[r]),Te.useEffect(()=>{const L=o.current,O=n==null?void 0:n.building_id;if(!L||!O||s)return;g(null),S("overview"),w(O),it.killTweensOf(L.root.scale),it.killTweensOf(L.root.position),it.killTweensOf(L.camera.position),it.killTweensOf(L.controls.target),L.root.scale.set(.95,.85,.95),L.root.position.set(0,-.45,0),L.camera.position.set(14.8,10.2,16.8),L.controls.target.set(.3,3.6,0),it.to(L.root.scale,{x:1,y:1,z:1,duration:.72,ease:"power3.out"}),it.to(L.root.position,{y:0,duration:.72,ease:"power3.out"}),it.to(L.camera.position,{x:11.6,y:7.6,z:13.9,duration:.88,ease:"power3.out"}),it.to(L.controls.target,{x:.3,y:4,z:0,duration:.85,ease:"power3.out"});const z=setTimeout(()=>w(null),850);return()=>clearTimeout(z)},[n==null?void 0:n.building_id,s]),Te.useEffect(()=>{const L=o.current;if(!L||!A)return;const O=u==="optimised"&&!!t,z=Math.max(10,Math.min(30,A.lighting_load_kw/130*22));L.warmPointLights.forEach(de=>{de.intensity=z}),L.energyGlowMat.color.set(O?"#34d399":"#f59e0b"),L.ahuGlowMat.color.set(A.co2_ppm>1e3?"#f43f5e":"#38bdf8"),Object.entries(L.thermalZoneMats).forEach(([de,X])=>{var be;const ue=(be=E[de])!=null&&be.temp?Number(E[de].temp):Number(A.indoor_temp_c),ye=UP(ue);it.to(X.color,{r:ye.r,g:ye.g,b:ye.b,duration:.55}),it.to(X,{opacity:d?.22:0,duration:.4})});const q=L.occupantSilhouettes.length,Q=Math.max(1,Math.round(Number(i||65)/100*q));L.occupantSilhouettes.forEach(de=>{de.visible=de.userData.slotIndex<Q})},[A,u,t,d,E,i]);const P=(L,O)=>{const z=o.current;if(!z)return;g(L),f(!1),S(L);const q=O??(L==="plant"?1:4.2);it.to(z.controls.target,{x:.2,y:q,z:0,duration:.85,ease:"power3.out"}),it.to(z.camera.position,{x:4.6,y:q+1,z:6.2,duration:.95,ease:"power3.out"})},R=L=>{const O=o.current;if(!O)return;S(L);const{camera:z,controls:q,roofY:Q,levelHeight:de}=O;L==="overview"?(g(null),it.to(q.target,{x:.3,y:4,z:0,duration:.9,ease:"power3.inOut"}),it.to(z.position,{x:11.6,y:7.6,z:13.9,duration:.95,ease:"power3.inOut"})):L==="solar"?(g(null),f(!1),it.to(q.target,{x:.2,y:Q+.4,z:-.2,duration:.85,ease:"power3.inOut"}),it.to(z.position,{x:4.2,y:Q+3.4,z:6.8,duration:.95,ease:"power3.inOut"})):L==="plant"?P("plant",de*.5):L==="inside"?P("level2",2*de+de*.5):L==="hottest"&&P("level3",3*de+de*.5)},U=L=>{const O=o.current;if(!O)return;const{camera:z,controls:q}=O,Q=new j().subVectors(z.position,q.target);Q.setLength(Math.max(4,Math.min(26,Q.length()*L))).add(q.target),it.to(z.position,{x:Q.x,y:Q.y,z:Q.z,duration:.4,ease:"power2.out"})},k=A?Math.min(100,Math.round(A.lighting_load_kw/250*100)):60,H=A?Math.max(1,Math.min(4,Math.round(A.hvac_load_kw/550*4))):2,D=x?E[x]:null;return y.jsxs("div",{className:"center-stage",style:{minHeight:s?425:595},children:[!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"12px 16px 0",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{children:[y.jsxs("div",{style:{fontSize:14.5,fontWeight:700},className:"font-display",children:["3D Architectural Cutaway — ",n==null?void 0:n.building_id]}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[n==null?void 0:n.building_type," · ",v," Floors (",Math.round((n==null?void 0:n.floor_area_m2)||15e3).toLocaleString()," m²) · Click any glass room or thermal zone"]})]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:d?"active":"",onClick:()=>p(!0),children:"Thermal Heat"}),y.jsx("button",{type:"button",className:d?"":"active",onClick:()=>p(!1),children:"Clear Glass"})]}),t&&y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:u==="baseline"?"active":"",onClick:()=>h("baseline"),children:"Before Fix"}),y.jsx("button",{type:"button",className:u==="optimised"?"active":"",onClick:()=>h("optimised"),children:"After EcoPulse Fix"})]})]})]}),y.jsxs("div",{style:{position:"relative",flex:1,display:"flex"},children:[y.jsx("div",{ref:a,style:{flex:1,width:"100%",minHeight:s?405:500,cursor:"grab"}}),!s&&M&&y.jsxs("div",{className:"twin-calib-bar font-mono",children:[y.jsx("span",{className:"twin-calib-dot"}),y.jsxs("span",{children:["MOUNTING TWIN // ",M," · CALIBRATING THERMAL ZONES"]})]}),!s&&d&&y.jsxs("div",{style:{position:"absolute",left:14,bottom:14,zIndex:12,display:"flex",alignItems:"center",gap:9,background:"var(--surface-elev)",backdropFilter:"blur(8px)",padding:"8px 10px",borderRadius:10,border:"1px solid var(--border-strong)"},children:[y.jsx("div",{style:{width:9,height:76,borderRadius:4,background:"linear-gradient(180deg, #ef4444 0%, #f97316 28%, #eab308 52%, #38bdf8 78%, #2563eb 100%)"}}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",height:76,fontSize:10},className:"font-mono",children:[y.jsxs("button",{type:"button",onClick:()=>P("level3",3*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#b91c1c":"#fda4af",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Hot: ",(G=E.level3)==null?void 0:G.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>P("level2",2*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#8c5a00":"#fde047",padding:0,cursor:"pointer",textAlign:"left",fontWeight:600},children:["Mid: ",($=E.level2)==null?void 0:$.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>P("level1",1*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#0369a1":"#7dd3fc",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Cool: ",(B=E.level1)==null?void 0:B.temp,"°C"]})]})]}),!s&&A&&y.jsxs(y.Fragment,{children:[y.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:8},children:[y.jsx("line",{ref:L=>l.current.solar=L,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:L=>l.current.ahu=L,stroke:r==="light"?"#0369a1":"#38bdf8",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:L=>l.current.light=L,stroke:r==="light"?"#8c5a00":"#F5B942",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:L=>l.current.plant=L,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"})]}),y.jsxs("button",{type:"button",ref:L=>c.current.solar=L,className:"callout-badge",style:{left:"3%",top:"6%"},onClick:()=>R("solar"),children:[y.jsx(Hu,{size:16,color:r==="light"?"#3d5e0a":"#B9E769"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Solar Output"}),y.jsxs("div",{className:"callout-val font-mono",children:[A.renewable_kw.toFixed(1)," kW"]})]})]}),y.jsxs("button",{type:"button",ref:L=>c.current.ahu=L,className:"callout-badge",style:{left:"2%",top:"37%"},onClick:()=>R("inside"),children:[y.jsx(Zw,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"AHU"}),y.jsxs("div",{className:"callout-val font-mono",children:[H," / 4 Running"]})]})]}),y.jsxs("button",{type:"button",ref:L=>c.current.light=L,className:"callout-badge",style:{right:"3%",top:"44%"},onClick:()=>P("level1",2.9),children:[y.jsx(jw,{size:16,color:r==="light"?"#8c5a00":"#F5B942"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Lighting"}),y.jsxs("div",{className:"callout-val font-mono",children:[k,"% Load"]})]})]}),y.jsxs("button",{type:"button",ref:L=>c.current.plant=L,className:"callout-badge",style:{left:"42%",bottom:"5%"},onClick:()=>R("plant"),children:[y.jsx(Kw,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"HVAC Plant"}),y.jsxs("div",{className:"callout-val font-mono",children:[A.hvac_load_kw.toFixed(1)," kW"]})]})]})]}),!s&&D&&y.jsxs("div",{style:{position:"absolute",right:14,top:10,zIndex:14,width:245,background:"var(--surface-elev)",backdropFilter:"blur(12px)",border:"1px solid var(--border-strong)",borderRadius:12,padding:12,color:"var(--text-main)",boxShadow:"var(--shadow-card)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[y.jsx("strong",{className:"font-display",style:{fontSize:13},children:D.title}),y.jsx("button",{type:"button",className:"btn",style:{padding:"2px 8px",fontSize:10.5},onClick:()=>R("overview"),children:"Reset"})]}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginBottom:8},children:"Estimated zone view (building-level CSV telemetry)"}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:11.5},className:"font-mono",children:[y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Temp"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.temp,"°C"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Air CO2"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.co2," ppm"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Zone Power"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.kw," kW"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Occupancy"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.occ,"%"]})]})]})]})]}),!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"8px 14px 11px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap",borderTop:"1px solid var(--border)",background:"var(--surface-elev)"},children:[y.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["overview","Full Building",Xw],["hottest","Zoom: Hottest Floor",Ww],["inside","Zoom: Office Interior",L_],["plant","Zoom: HVAC Chillers",L_],["solar","Zoom: Rooftop Solar",Hu]].map(([L,O,z])=>y.jsxs("button",{type:"button",className:`btn ${m===L?"btn-primary":""}`,style:{padding:"5px 10px",fontSize:11.5},onClick:()=>R(L),children:[y.jsx(z,{size:12})," ",O]},L))}),y.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>U(.76),title:"Zoom In",children:y.jsx(Jw,{size:13})}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>U(1.26),title:"Zoom Out",children:y.jsx(eT,{size:13})}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"5px 9px",fontSize:11.5},onClick:()=>f(L=>!L),children:[y.jsx(qw,{size:12})," ",_?"Orbit: On":"Orbit: Off"]})]})]})]})}function HS({size:n=20}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",children:[y.jsx("path",{d:"M5 20V6l7-3 7 3v14",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M3 20h18",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),y.jsx("path",{d:"M8.5 8.5h7",stroke:"#F5B942",strokeWidth:"1.7",strokeLinecap:"round"}),y.jsx("path",{d:"M7.5 13h2.2l1.4-2.4 1.8 4.4 1.4-2H16.5",stroke:"#B9E769",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M10 20v-3h4v3",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]})}function BP({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M4 21h16"}),y.jsx("path",{d:"M6 21V7l6-3 6 3v14"}),y.jsx("path",{d:"M9 10h2M13 10h2M9 14h2M13 14h2M10 21v-3h4v3"})]})}function Mp({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("rect",{x:"3",y:"4",width:"18",height:"13",rx:"3"}),y.jsx("path",{d:"M8 21l3-4h2l3 4"}),y.jsx("path",{d:"M7 10.5h3l1.5-2.5 2 5 1.5-2.5H17"})]})}function GS({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 3l9 16H3L12 3z"}),y.jsx("path",{d:"M12 9v4"}),y.jsx("circle",{cx:"12",cy:"16",r:"0.8",fill:e})]})}function VS({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M3 3v18h18"}),y.jsx("path",{d:"M6 15c2.5-4 4.5-6 7-3s4.5 1 6-5"}),y.jsx("circle",{cx:"13",cy:"12",r:"1.5",fill:e})]})}function HP({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"}),y.jsx("path",{d:"M9 12.5c2.5 0 4.5-2 5-4.5 1.5 2.5 1.5 5.5-.5 7.5-1.5 1.5-3.5 1.5-4.5 0"})]})}const F0=["without sacrificing comfort.","with human-approved control.","from your existing building data."];function GP({simParams:n,simResult:e,onEnter:t,theme:i="dark",onToggleTheme:r}){const s=Te.useRef(null),[a,o]=Te.useState(""),[l,c]=Te.useState(0),[u,h]=Te.useState(!1);Te.useEffect(()=>{const p=it.context(()=>{it.fromTo(".reveal-word",{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.72,ease:"power3.out"}),it.fromTo(".hero-fade",{y:18,opacity:0},{y:0,opacity:1,duration:.65,stagger:.08,delay:.25,ease:"power2.out"}),it.fromTo(".hero-model-card",{scale:.96,opacity:0},{scale:1,opacity:1,duration:.8,delay:.2,ease:"power3.out"}),it.to(".type-cursor",{opacity:0,duration:.48,repeat:-1,yoyo:!0,ease:"steps(1)"})},s);return()=>p.revert()},[]),Te.useEffect(()=>{const p=F0[l],g=setTimeout(()=>{u?a.length>0?o(p.slice(0,a.length-1)):(h(!1),c(_=>(_+1)%F0.length)):a.length<p.length?o(p.slice(0,a.length+1)):setTimeout(()=>h(!0),1700)},u?28:48);return()=>clearTimeout(g)},[a,u,l]);const d=(p="simulator")=>{it.to(s.current,{opacity:0,y:-14,duration:.32,ease:"power2.in",onComplete:()=>t(p)})};return y.jsxs("div",{ref:s,style:{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 24px 36px",maxWidth:1460,margin:"0 auto"},children:[r&&y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24},children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[y.jsx("div",{className:"brand-emblem",children:y.jsx(HS,{size:20})}),y.jsx("span",{className:"brand-name",style:{fontSize:16},children:"EcoPulse Agent"})]}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:r,"aria-label":`Switch to ${i==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:i==="dark"?y.jsx(Hu,{size:15}):y.jsx($y,{size:15})}),y.jsx("span",{children:i==="dark"?"Warm Light":"Graphite Dark"})]})]}),y.jsxs("div",{className:"grid-2",style:{alignItems:"center",gap:36},children:[y.jsxs("div",{children:[y.jsxs("h1",{className:"font-display",style:{fontSize:"clamp(38px, 4.8vw, 60px)",lineHeight:1.06,margin:"0 0 18px",fontWeight:800,color:"var(--text-main)"},children:[y.jsx("span",{className:"line-mask",children:y.jsx("span",{className:"reveal-word",style:{display:"inline-block"},children:"Cut building energy waste,"})}),y.jsxs("span",{style:{display:"block",minHeight:"2.16em",color:"var(--accent-text)"},children:[a,y.jsx("span",{className:"type-cursor",style:{display:"inline-block",width:3,height:"0.86em",marginLeft:5,verticalAlign:"-0.06em",background:"var(--secondary-text)"}})]})]}),y.jsx("p",{className:"hero-fade",style:{fontSize:16,lineHeight:1.65,color:"var(--text-muted)",maxWidth:540,margin:"0 0 28px"},children:"Explore an interactive 3D cutaway of your building’s HVAC chillers, office rooms, thermal heat zones, lighting, and rooftop solar — paired with safe optimisation awaiting your approval."}),y.jsxs("div",{className:"hero-fade",style:{display:"flex",gap:11,flexWrap:"wrap"},children:[y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"13px 24px",fontSize:14.5},onClick:()=>d("simulator"),children:["Launch 3D Building Twin ",y.jsx(zw,{size:16})]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>d("agent"),children:[y.jsx(Mp,{size:15})," Facility Advisor"]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>d("predictive"),children:[y.jsx(VS,{size:15})," Forecast Models"]})]})]}),y.jsx("div",{className:"hero-model-card",children:y.jsxs("div",{className:"bms-card",style:{padding:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:11.5,color:"var(--accent-text)",fontWeight:600},children:["3D ARCHITECTURAL TWIN // ",n.building_id]}),y.jsx("span",{className:"badge badge-sage",children:"Orbit · Zoom Inside Floors"})]}),y.jsx(BS,{buildingMeta:n,baseline:e.baseline,optimised:e.optimised,occupancyPct:n.occupancy_rate_pct,theme:i,compact:!0})]})})]})]})}function VP({options:n,selectedId:e,onSelect:t}){const[i,r]=Te.useState(!1),[s,a]=Te.useState(""),o=Te.useRef(null);Te.useEffect(()=>{const u=h=>{o.current&&!o.current.contains(h.target)&&r(!1)};return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const l=n.find(u=>u.building_id===e),c=n.filter(u=>{const h=s.trim().toLowerCase();return h?u.building_id.toLowerCase().includes(h)||u.building_type.toLowerCase().includes(h)||(u.primary_issue||"").toLowerCase().includes(h):!0});return y.jsxs("div",{ref:o,style:{position:"relative",minWidth:205},children:[y.jsxs("button",{type:"button",className:"custom-select-trigger",onClick:()=>r(u=>!u),children:[y.jsxs("div",{style:{textAlign:"left"},children:[y.jsx("div",{style:{fontSize:12.5,fontWeight:700,color:"var(--text-main)"},className:"font-mono",children:e||"Select Building"}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:l?`${l.building_type} · Risk ${l.risk_score}`:"Custom Selection"})]}),y.jsx(qy,{size:15,style:{color:"var(--sky)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsxs("div",{className:"custom-select-menu",children:[y.jsxs("div",{className:"custom-select-search",children:[y.jsx($w,{size:13,color:"var(--text-muted)"}),y.jsx("input",{value:s,onChange:u=>a(u.target.value),placeholder:"Search ID, type, or issue...",autoFocus:!0})]}),y.jsxs("div",{style:{maxHeight:270,overflowY:"auto"},children:[c.map(u=>{const h=u.building_id===e;return y.jsxs("button",{type:"button",className:`custom-select-option ${h?"active":""}`,onClick:()=>{t(u.building_id),r(!1),a("")},children:[y.jsxs("div",{children:[y.jsx("div",{className:"font-mono",style:{fontWeight:700,fontSize:12},children:u.building_id}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[u.building_type," · ",u.primary_issue]})]}),y.jsx("span",{className:"badge badge-coral font-mono",children:u.risk_score})]},u.building_id)}),c.length===0&&y.jsx("div",{style:{padding:12,fontSize:12,color:"var(--text-muted)",textAlign:"center"},children:"No matching buildings in quick list — use EDA & Faults tab to search all 9,400."})]})]})]})}function k0({options:n,value:e,onChange:t}){const[i,r]=Te.useState(!1),s=Te.useRef(null);Te.useEffect(()=>{const c=u=>{s.current&&!s.current.contains(u.target)&&r(!1)};return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[]);const a=c=>typeof c=="string"?{value:c,label:c.replace("_"," ")}:c,o=n.map(a),l=o.find(c=>c.value===e)||o[0];return y.jsxs("div",{ref:s,className:"filter-select-wrap",children:[y.jsxs("button",{type:"button",className:"filter-select-trigger",onClick:()=>r(c=>!c),"aria-haspopup":"listbox","aria-expanded":i,children:[y.jsx("span",{children:l==null?void 0:l.label}),y.jsx(qy,{size:14,style:{color:"var(--accent-text)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsx("div",{className:"filter-select-menu",role:"listbox",children:o.map(c=>{const u=c.value===e;return y.jsxs("button",{type:"button",role:"option","aria-selected":u,className:`filter-select-option ${u?"active":""}`,onClick:()=>{t(c.value),r(!1)},children:[y.jsx("span",{children:c.label}),u&&y.jsx(Bw,{size:13})]},c.value)})})]})}function bf({items:n,labelKey:e,valueKey:t,maxVal:i,color:r="var(--accent-text)",suffix:s=""}){if(!n||!n.length)return null;const a=i||Math.max(...n.map(o=>Number(o[t])||0),1);return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:n.map((o,l)=>{const c=Number(o[t])||0,u=Math.max(2,Math.min(100,c/a*100));return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:4},children:[y.jsx("span",{style:{color:"var(--text-main)",fontWeight:500},children:o[e]}),y.jsxs("strong",{className:"font-mono",style:{color:"var(--accent-text)"},children:[c.toFixed?c.toFixed(c>=10?1:3):c,s]})]}),y.jsx("div",{style:{height:8,background:"var(--surface-inset)",borderRadius:99,overflow:"hidden",border:"1px solid var(--border)"},children:y.jsx("div",{style:{width:`${u}%`,height:"100%",background:r,borderRadius:99,transition:"background-color 0.35s ease"}})})]},l)})})}function WP({data:n,actualKey:e,predKey:t,title:i,unit:r="kW"}){if(!n||n.length<2)return null;const s=620,a=210,o={top:20,right:18,bottom:32,left:48},l=s-o.left-o.right,c=a-o.top-o.bottom,u=n.flatMap(f=>[Number(f[e]),Number(f[t])]),h=Math.min(...u)*.92,d=Math.max(...u)*1.05||1,p=f=>o.left+f/Math.max(1,n.length-1)*l,x=f=>o.top+c-(f-h)/(d-h)*c,g=n.map((f,m)=>`${p(m).toFixed(1)},${x(Number(f[e])).toFixed(1)}`).join(" "),_=n.map((f,m)=>`${p(m).toFixed(1)},${x(Number(f[t])).toFixed(1)}`).join(" ");return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--text-main)"},children:i}),y.jsxs("div",{style:{display:"flex",gap:14,fontSize:11.5},children:[y.jsxs("span",{style:{color:"var(--accent-text)",fontWeight:600},children:["● Actual (",r,")"]}),y.jsxs("span",{style:{color:"var(--secondary-text)",fontWeight:600},children:["● Forecast (",r,")"]})]})]}),y.jsxs("svg",{viewBox:`0 0 ${s} ${a}`,style:{width:"100%",height:"auto",background:"var(--surface-inset)",borderRadius:10,border:"1px solid var(--border)",transition:"background-color 0.38s ease, border-color 0.32s ease"},children:[[0,.25,.5,.75,1].map((f,m)=>{const S=o.top+c*(1-f),M=Math.round(h+(d-h)*f);return y.jsxs("g",{children:[y.jsx("line",{x1:o.left,y1:S,x2:s-o.right,y2:S,stroke:"var(--border)",strokeDasharray:"3 3"}),y.jsx("text",{x:o.left-8,y:S+4,textAnchor:"end",fill:"var(--text-muted)",fontSize:"10",className:"font-mono",children:M})]},m)}),y.jsx("polyline",{fill:"none",stroke:"var(--accent-text)",strokeWidth:"2.4",points:g}),y.jsx("polyline",{fill:"none",stroke:"var(--secondary-text)",strokeWidth:"2.4",strokeDasharray:"5 3",points:_}),n.map((f,m)=>y.jsxs("g",{children:[y.jsx("circle",{cx:p(m),cy:x(Number(f[e])),r:"3.2",fill:"var(--accent-text)"}),y.jsx("circle",{cx:p(m),cy:x(Number(f[t])),r:"3.2",fill:"var(--secondary-text)"}),m%2===0&&y.jsx("text",{x:p(m),y:a-10,textAnchor:"middle",fill:"var(--text-muted)",fontSize:"9.5",className:"font-mono",children:String(f.Timestamp).slice(11,16)})]},m))]})]})}const jP=[{id:"simulator",label:"3D Twin & Optimiser",icon:BP},{id:"eda",label:"EDA & Faults",icon:GS},{id:"models",label:"ML Models",icon:VS}];function XP(n,e){const t=e.baseline,i=e.optimised,r=e.impact,s=t.indoor_temp_c>25.2?`warm (${t.indoor_temp_c}°C)`:t.indoor_temp_c<21.5?`over-cooled (${t.indoor_temp_c}°C)`:`${t.indoor_temp_c}°C`,a=t.co2_ppm>1e3?`, stuffy (${Math.round(t.co2_ppm)} ppm)`:"",o=r.net_grid_saved_kw>=0?`cut grid load by ${r.net_grid_saved_kw.toFixed(1)} kW (${r.net_grid_reduction_pct}%)`:`add fresh air (${Math.abs(r.net_grid_saved_kw).toFixed(1)} kW)`;return`${n.building_id} (${n.building_type}) is ${Math.round(n.occupancy_rate_pct)}% occupied, ${s}${a} — EcoPulse can ${o} while keeping Comfort at ${i.comfort_score}/100.`}function _a(n){return String(n||"").replace(/<br\s*\/?>/gi," · ").split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((i,r)=>i.startsWith("**")&&i.endsWith("**")&&i.length>4?y.jsx("strong",{style:{color:"var(--text-main)",fontWeight:700},children:i.slice(2,-2)},r):i.startsWith("`")&&i.endsWith("`")&&i.length>2?y.jsx("code",{style:{fontFamily:"var(--font-mono, monospace)",fontSize:"0.9em",padding:"1px 5px",borderRadius:4,background:"var(--accent-soft)",color:"var(--accent-text)"},children:i.slice(1,-1)},r):y.jsx($0.Fragment,{children:i},r))}function YP({text:n}){const e=String(n||"").split(/\r?\n/),t=[];let i=0;for(;i<e.length;){const r=e[i].trim();if(!r){i+=1;continue}if(r.startsWith("|")&&i+1<e.length&&/^\|?[\s:-]+\|/.test(e[i+1].trim())){const a=c=>c.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(u=>u.trim()),o=a(r);i+=2;const l=[];for(;i<e.length&&e[i].trim().startsWith("|");)l.push(a(e[i])),i+=1;t.push({type:"table",headers:o,rows:l});continue}const s=r.match(/^(#{1,4})\s+(.*)$/);if(s){t.push({type:"heading",level:s[1].length,text:s[2]}),i+=1;continue}if(/^[-*•]\s+/.test(r)){const a=[];for(;i<e.length&&/^[-*•]\s+/.test(e[i].trim());)a.push(e[i].trim().replace(/^[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:a});continue}if(/^\d+\.\s+/.test(r)){const a=[];for(;i<e.length&&/^\d+\.\s+/.test(e[i].trim());)a.push(e[i].trim().replace(/^\d+\.\s+/,"")),i+=1;t.push({type:"ol",items:a});continue}t.push({type:"p",text:r}),i+=1}return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,fontSize:15,lineHeight:1.62,color:"var(--text-main)"},children:t.map((r,s)=>r.type==="heading"?y.jsx("div",{style:{fontSize:r.level<=2?17:15.5,fontWeight:700,color:"var(--accent-text)",marginTop:s===0?0:6,letterSpacing:"0.01em"},children:_a(r.text)},s):r.type==="table"?y.jsx("div",{style:{overflowX:"auto",borderRadius:10,border:"1px solid var(--border)"},children:y.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:14},children:[y.jsx("thead",{children:y.jsx("tr",{style:{background:"var(--accent-soft)"},children:r.headers.map((a,o)=>y.jsx("th",{style:{textAlign:"left",padding:"9px 12px",fontSize:12.5,color:"var(--accent-text)",fontWeight:700,borderBottom:"1px solid var(--border-strong)",whiteSpace:"normal"},children:_a(a)},o))})}),y.jsx("tbody",{children:r.rows.map((a,o)=>y.jsx("tr",{style:{background:o%2===0?"var(--surface-solid)":"var(--surface-inset)"},children:a.map((l,c)=>y.jsx("td",{style:{padding:"9px 12px",borderBottom:o===r.rows.length-1?"none":"1px solid var(--border)",verticalAlign:"top",lineHeight:1.5},children:_a(l)},c))},o))})]})},s):r.type==="ul"?y.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:4},children:r.items.map((a,o)=>y.jsx("li",{children:_a(a)},o))},s):r.type==="ol"?y.jsx("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:4},children:r.items.map((a,o)=>y.jsx("li",{children:_a(a)},o))},s):y.jsx("div",{children:_a(r.text)},s))})}function qP(){const[n,e]=Te.useState(()=>{try{return localStorage.getItem("ecopulse-theme")==="light"?"light":"dark"}catch{return"dark"}});Te.useEffect(()=>{document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("ecopulse-theme",n)}catch{}},[n]);const t=()=>e(ie=>ie==="dark"?"light":"dark"),[i,r]=Te.useState("boot"),[s,a]=Te.useState("simulator"),[o,l]=Te.useState(null),[c,u]=Te.useState([]),[h,d]=Te.useState(null),[p,x]=Te.useState(""),[g,_]=Te.useState(null),[f,m]=Te.useState(null),[S,M]=Te.useState(null),[w,A]=Te.useState("All"),[v,E]=Te.useState(!0),[P,R]=Te.useState(""),[U,k]=Te.useState("building_id"),[H,D]=Te.useState(1),[G,$]=Te.useState(0),[B,L]=Te.useState(!1),O=10,[z,q]=Te.useState("Inspect this building and recommend safe heating, cooling, and lighting adjustments."),[Q,de]=Te.useState(null),[X,ue]=Te.useState(null),[ye,be]=Te.useState(!1);async function se(){if(g){be(!0);try{const ie=await fetch("/api/agent/brief",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:g.building_id,overrides:{occupancy_rate_pct:g.occupancy_rate_pct,indoor_temp_c:g.indoor_temp_c,indoor_humidity_pct:g.indoor_humidity_pct,co2_ppm:g.co2_ppm,hvac_load_kw:g.hvac_load_kw,lighting_load_kw:g.lighting_load_kw,daylight_pct:g.daylight_pct,renewable_kw:g.renewable_kw,battery_pct:g.battery_pct,hvac_operating_pct:g.hvac_operating_pct,lighting_intensity_pct:g.lighting_intensity_pct}})});if(!ie.ok)throw new Error(`HTTP ${ie.status}`);const N=await ie.json();ue(N)}catch{ue({building_id:g.building_id,source:"Offline Fallback",brief:"Unable to fetch AI executive brief right now. Use Facility Advisor to inspect live tool outputs."})}finally{be(!1)}}}const[ze,Et]=Te.useState(!1),[De,at]=Te.useState(null),[ft,Ge]=Te.useState(!1),[St,vt]=Te.useState(!1),$e=Te.useRef(null);Te.useEffect(()=>{Promise.all([fetch("/api/overview").then(ie=>ie.json()),fetch("/api/predictive").then(ie=>ie.json())]).then(([ie,N])=>{var Qe,mt;l(ie),d(N);const tt=((mt=(Qe=ie==null?void 0:ie.top_anomalous_buildings)==null?void 0:Qe[0])==null?void 0:mt.building_id)||"GB_100000";x(tt)})},[]),Te.useEffect(()=>{const ie=new AbortController;L(!0);const N=new URLSearchParams({building_type:w,anomalous_only:String(v),search:P,sort_by:U,limit:String(O),offset:String((H-1)*O)});return fetch(`/api/buildings?${N.toString()}`,{signal:ie.signal}).then(tt=>tt.json()).then(tt=>{u(tt.buildings||[]),$(tt.total_matching??(tt.buildings||[]).length)}).catch(tt=>{tt.name!=="AbortError"&&u([])}).finally(()=>{ie.signal.aborted||L(!1)}),()=>ie.abort()},[w,v,P,U,H]),Te.useEffect(()=>{p&&fetch(`/api/building/${p}`).then(ie=>ie.json()).then(ie=>{const N=ie.building,tt={building_id:N.building_id,building_type:N.building_type,floor_area_m2:N.floor_area_m2,number_of_floors:N.number_of_floors,occupancy_rate_pct:N.occupancy_rate_pct,indoor_temp_c:N.indoor_temp_c,indoor_humidity_pct:N.indoor_humidity_pct,co2_ppm:N.co2_ppm,pm25_level:N.pm25_level,hvac_load_kw:N.hvac_load_kw,lighting_load_kw:N.lighting_load_kw,daylight_pct:N.daylight_pct,renewable_kw:N.renewable_kw,battery_pct:N.battery_pct,sensor_health:N.sensor_health,equipment_failure_risk:N.equipment_failure_risk,hvac_operating_pct:100,lighting_intensity_pct:100};_(tt),m(tt),M(ie.optimisation)})},[p]),Te.useEffect(()=>{if(!g)return;const ie=setTimeout(()=>{fetch("/api/simulate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}).then(N=>N.json()).then(N=>M(N))},85);return()=>clearTimeout(ie)},[g]),Te.useEffect(()=>{if(i!=="workspace"||!$e.current)return;const ie=it.context(()=>{it.fromTo(".gsap-card",{y:12,opacity:0},{y:0,opacity:1,duration:.38,stagger:.04,ease:"power2.out",clearProps:"transform"})},$e);return()=>ie.revert()},[s,i]);const Oe=async ie=>{const N=ie||z;q(N),Et(!0);try{const tt=await fetch("/api/agent/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:N,building_id:p,overrides:g?{occupancy_rate_pct:g.occupancy_rate_pct,indoor_temp_c:g.indoor_temp_c,indoor_humidity_pct:g.indoor_humidity_pct,co2_ppm:g.co2_ppm,daylight_pct:g.daylight_pct,renewable_kw:g.renewable_kw,battery_pct:g.battery_pct,hvac_operating_pct:g.hvac_operating_pct,lighting_intensity_pct:g.lighting_intensity_pct}:null})}).then(Qe=>Qe.json());de(tt),at(null)}finally{Et(!1)}},Rt=async ie=>{if(!(Q!=null&&Q.optimisation_plan))return;const N=Q.optimisation_plan,tt=await fetch("/api/agent/approve",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:Q.building_id,decision:ie,operator_note:ie==="approved"?"Human operator approved simulated setpoint execution":"Human operator rejected recommendations",net_grid_saved_kw:N.impact.net_grid_saved_kw,recommendations_count:N.recommendations.length})}).then(Qe=>Qe.json());at(tt.entry||{building_id:Q.building_id,decision:ie})};if(i==="boot")return y.jsx(nT,{onComplete:()=>r("landing")});if(!o||!g||!S)return y.jsx("div",{className:"app-shell",style:{display:"grid",placeItems:"center",minHeight:"100vh"},children:y.jsxs("div",{className:"bms-card",style:{maxWidth:420,textAlign:"center"},children:[y.jsx("h2",{className:"font-display",style:{margin:"0 0 8px"},children:"Mounting EcoPulse Twin..."}),y.jsx("p",{style:{color:"var(--text-muted)",fontSize:13,margin:0},children:"Loading 9,400 building records and comfort safety checks."})]})});if(i==="landing")return y.jsx(GP,{simParams:g,simResult:S,theme:n,onToggleTheme:t,onEnter:ie=>{ie==="agent"?(a("simulator"),vt(!0)):a(ie==="predictive"?"models":ie),r("workspace")}});const Fe=o.portfolio_summary,Gt=o.eda_summary,Ct=h==null?void 0:h.unsupervised_ml;return y.jsxs("div",{className:"app-shell",ref:$e,children:[y.jsxs("header",{className:"hud-topbar",children:[y.jsxs("div",{className:"brand-cluster",onClick:()=>r("landing"),title:"Back to Landing Overview",children:[y.jsx("div",{className:"brand-emblem",children:y.jsx(HS,{size:20})}),y.jsxs("div",{children:[y.jsx("div",{className:"brand-name",children:"EcoPulse Agent"}),y.jsx("div",{className:"brand-sub",children:"The Intelligence Layer for Greener Buildings"})]})]}),y.jsx("nav",{className:"hud-nav",children:jP.map(ie=>{const N=ie.icon;return y.jsxs("button",{type:"button",className:`hud-tab ${s===ie.id?"active":""}`,onClick:()=>a(ie.id),children:[y.jsx(N,{size:15}),ie.label]},ie.id)})}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx(VP,{options:o.top_anomalous_buildings,selectedId:p,onSelect:x}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:t,"aria-label":`Switch to ${n==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:n==="dark"?y.jsx(Hu,{size:14}):y.jsx($y,{size:14})}),y.jsx("span",{children:n==="dark"?"Light":"Dark"})]})]})]}),y.jsxs("main",{className:"hud-main",children:[s==="simulator"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"command-grid",children:[y.jsx("div",{className:"gsap-card",style:{display:"flex"},children:y.jsx(BS,{buildingMeta:g,baseline:S.baseline,optimised:S.optimised,occupancyPct:g.occupancy_rate_pct,theme:n})}),y.jsxs("div",{className:"wing-stack gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",children:"Simulated Impact (Before → After)"}),y.jsx("span",{className:"badge badge-sage",children:"ASHRAE Guarded"})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Grid Power"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(0)," → ",S.optimised.net_grid_kw.toFixed(0)," kW"]})]}),y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score," → ",S.optimised.comfort_score]})]})]}),y.jsxs("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:8},className:"font-mono",children:["Est. 8h Savings: ",y.jsxs("strong",{style:{color:"var(--text-main)"},children:[S.impact.est_8h_kwh_saved.toFixed(0)," kWh"]})," (~$",S.impact.est_8h_cost_saved_usd.toFixed(2),")"]})]}),y.jsxs("div",{className:"bms-card",style:{flex:1},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(HP,{size:15})," Recommended Fixes"]}),y.jsxs("span",{className:"badge badge-amber font-mono",children:[S.recommendations.length," Actions"]})]}),S.recommendations.slice(0,3).map(ie=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 11px"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:6,fontSize:12},children:[y.jsx("strong",{children:ie.system}),y.jsx("span",{className:"font-mono",style:{color:"var(--accent-text)",fontWeight:700},children:ie.predicted_energy_impact})]}),y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:3},children:ie.recommended_adjustment})]},ie.id))]})]})]}),y.jsxs("div",{className:"verdict-banner gsap-card",style:{paddingRight:20},children:[y.jsxs("div",{style:{maxWidth:820,flex:"1 1 420px"},children:[y.jsx("div",{style:{fontSize:13.5,fontWeight:600,color:"var(--text-main)",lineHeight:1.45},children:XP(g,S)}),X&&X.building_id===g.building_id&&y.jsxs("div",{style:{marginTop:10,padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border-strong)",fontSize:12.5,lineHeight:1.5,color:"var(--text-main)"},children:[y.jsxs("div",{style:{fontSize:11,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--accent-text)",marginBottom:4},children:["AI Building Brief · ",X.source]}),y.jsx("div",{children:X.brief})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsx("button",{type:"button",className:"btn btn-sage",disabled:ye,onClick:se,children:ye?"Analysing...":"AI Explain"}),y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{vt(!0),Oe(`Explain the recommendations for ${g.building_id} in simple steps for approval.`)},children:[y.jsx(Mp,{size:15})," Review & Approve Plan"]})]})]})]}),s==="eda"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kpi-strip gsap-card",children:[y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Supplied Dataset Scope"}),y.jsxs("div",{className:"kpi-val",children:[Fe.total_buildings.toLocaleString()," × ",o.dataset_audit.columns]}),y.jsxs("div",{className:"kpi-foot",children:[o.dataset_audit.numeric_columns," numeric, ",o.dataset_audit.categorical_columns," categorical"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Data Hygiene Check"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--secondary-text)"},children:"0 Missing / 0 Dupes"}),y.jsxs("div",{className:"kpi-foot",children:["Max raw feature correlation |r| = ",o.dataset_audit.max_abs_pairwise_corr]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Mean HVAC / Solar"}),y.jsxs("div",{className:"kpi-val",style:{color:"var(--accent-text)"},children:[Fe.avg_hvac_kw," / ",Fe.avg_renewable_kw," kW"]}),y.jsxs("div",{className:"kpi-foot",children:["Avg occupancy ",Fe.avg_occupancy_pct,"% across portfolio"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Multi-Factor Risk Flags"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--coral-text)"},children:Fe.anomalous_buildings.toLocaleString()}),y.jsx("div",{className:"kpi-foot",children:"Isolation Forest + ASHRAE threshold checks"})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Fault & Waste Prevalence Across 9,400 Buildings"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(bf,{items:(Gt==null?void 0:Gt.fault_prevalence)||[],labelKey:"fault",valueKey:"pct",maxVal:100,color:"var(--coral)",suffix:"%"})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Mean HVAC Load by Building Type"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(bf,{items:o.by_building_type,labelKey:"Building_Type",valueKey:"avg_hvac_kw",color:"var(--accent-text)",suffix:" kW"})]})]}),y.jsxs("div",{className:"bms-card gsap-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(GS,{size:16})," Building Anomaly & Fault Explorer"]}),y.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[y.jsx("input",{className:"input",placeholder:"Search Building ID...",value:P,onChange:ie=>{R(ie.target.value),D(1)}}),y.jsx(k0,{options:["All","Commercial","Institutional","Industrial","Mixed_Use","Residential"],value:w,onChange:ie=>{A(ie),D(1)}}),y.jsx(k0,{options:[{value:"building_id",label:"Sort: Sequential ID"},{value:"risk_desc",label:"Sort: Highest Risk"}],value:U,onChange:ie=>{k(ie),D(1)}}),y.jsxs("button",{type:"button",role:"switch","aria-checked":v,className:`toggle-chip ${v?"active":""}`,onClick:()=>{E(ie=>!ie),D(1)},children:[y.jsx("span",{className:"toggle-track","aria-hidden":"true",children:y.jsx("span",{className:"toggle-thumb"})}),y.jsx("span",{children:"Issues Only"})]})]})]}),y.jsx("div",{className:"table-wrap",style:{opacity:B?.65:1,transition:"opacity 0.15s ease"},children:y.jsxs("table",{style:{fontSize:13},children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Building ID"}),y.jsx("th",{children:"Type"}),y.jsx("th",{children:"Occ / HVAC / Light"}),y.jsx("th",{children:"Climate"}),y.jsx("th",{children:"Risk"}),y.jsx("th",{children:"Evidence"}),y.jsx("th",{})]})}),y.jsx("tbody",{children:c.map(ie=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:y.jsx("strong",{children:ie.building_id})}),y.jsx("td",{children:ie.building_type}),y.jsxs("td",{className:"font-mono",children:[ie.occupancy_rate_pct,"% · ",ie.hvac_load_kw," kW · ",ie.lighting_load_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[ie.indoor_temp_c,"°C · ",ie.co2_ppm," ppm"]}),y.jsx("td",{children:y.jsx("span",{className:"badge badge-coral font-mono",style:{fontSize:12},children:ie.risk_score})}),y.jsx("td",{style:{minWidth:330,maxWidth:460},children:ie.evidence.slice(0,2).map((N,tt)=>y.jsxs("div",{style:{fontSize:12.5,lineHeight:1.48,padding:"6px 9px",borderRadius:7,background:"var(--surface-inset)",borderLeft:`3px solid ${N.severity==="High"?"var(--coral-text)":"var(--accent-text)"}`,marginBottom:tt===0?6:0},children:[y.jsxs("strong",{style:{color:N.severity==="High"?"var(--coral-text)":"var(--accent-text)"},children:[N.type,":"]})," ",y.jsx("span",{style:{color:"var(--text-main)"},children:N.detail})]},tt))}),y.jsx("td",{children:y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"6px 12px",fontSize:12},onClick:()=>{x(ie.building_id),a("simulator")},children:"Inspect 3D"})})]},ie.building_id))})]})}),(()=>{const ie=Math.max(1,Math.ceil(G/O)),N=G===0?0:(H-1)*O+1,tt=Math.min(H*O,G);return y.jsxs("div",{style:{marginTop:12,paddingTop:10,borderTop:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:12,color:"var(--text-muted)"},children:["Showing ",N.toLocaleString(),"–",tt.toLocaleString()," of ",G.toLocaleString()," buildings"]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 11px",fontSize:12},disabled:H<=1||B,onClick:()=>D(Qe=>Math.max(1,Qe-1)),children:"Previous"}),y.jsxs("span",{className:"font-mono",style:{fontSize:12,padding:"0 8px",color:"var(--text-main)"},children:["Page ",H," of ",ie.toLocaleString()]}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"5px 11px",fontSize:12},disabled:H>=ie||B,onClick:()=>D(Qe=>Math.min(ie,Qe+1)),children:"Next"})]})]})})()]})]}),s==="models"&&h&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Domain Feature Engineering (6 Features)"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV (N=9,400)"})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Engineered Feature"}),y.jsx("th",{children:"Formula"}),y.jsx("th",{children:"Purpose"})]})}),y.jsx("tbody",{children:((Gt==null?void 0:Gt.engineered_features)||[]).map((ie,N)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",style:{color:"var(--sky)"},children:ie.name}),y.jsx("td",{className:"font-mono",style:{fontSize:11},children:ie.formula}),y.jsx("td",{style:{color:"var(--text-muted)"},children:ie.purpose})]},N))})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Unsupervised ML on Supplied CSV (K-Means + Isolation Forest)"}),y.jsx("span",{className:"badge badge-sage",children:"Trained on 9,400 Real Rows"})]}),Ct&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10,fontSize:12},className:"font-mono",children:[y.jsxs("span",{className:"badge badge-sky",children:["Silhouette: ",Ct.silhouette_score]}),y.jsxs("span",{className:"badge badge-sky",children:["Calinski-Harabasz: ",Ct.calinski_harabasz]}),y.jsxs("span",{className:"badge badge-coral",children:["Isolation Forest Tail: ",Ct.isolation_forest_flagged," (",Ct.isolation_forest_rate_pct,"%)"]})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Cluster Persona"}),y.jsx("th",{children:"Buildings"}),y.jsx("th",{children:"Avg HVAC"}),y.jsx("th",{children:"Avg Occ"}),y.jsx("th",{children:"Avg CO2"})]})}),y.jsx("tbody",{children:Ct.clusters.map(ie=>y.jsxs("tr",{children:[y.jsx("td",{children:y.jsx("strong",{children:ie.persona})}),y.jsx("td",{className:"font-mono",children:ie.buildings.toLocaleString()}),y.jsxs("td",{className:"font-mono",children:[ie.avg_hvac_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[ie.avg_occupancy_pct,"%"]}),y.jsxs("td",{className:"font-mono",children:[ie.avg_co2_ppm," ppm"]})]},ie.cluster_id))})]})]})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Raw CSV Benchmark vs. Operational Forecasters"}),y.jsx("span",{className:"badge badge-amber",children:"Honest Evaluation"})]}),y.jsx("p",{style:{fontSize:12,color:"var(--text-muted)",marginTop:0},children:h.raw_dataset_audit.disclosure}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Dataset / Target"}),y.jsx("th",{children:"Model"}),y.jsx("th",{children:"Score"}),y.jsx("th",{children:"RMSE"})]})}),y.jsxs("tbody",{children:[h.raw_dataset_audit.raw_cv_benchmarks.slice(0,2).map((ie,N)=>y.jsxs("tr",{children:[y.jsxs("td",{className:"font-mono",children:["Raw CSV: ",ie.target]}),y.jsx("td",{children:ie.model}),y.jsxs("td",{className:"font-mono",children:["R² = ",ie.r2]}),y.jsx("td",{style:{color:"var(--text-muted)"},children:"Uncoupled"})]},`raw-${N}`)),h.simulated_operational_models.hvac_benchmarks.map((ie,N)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:"Sim Hourly: HVAC_Load_kW"}),y.jsx("td",{children:ie.model}),y.jsx("td",{className:"font-mono",children:y.jsxs("strong",{children:["R² = ",ie.r2]})}),y.jsxs("td",{className:"font-mono",children:[ie.rmse," kW"]})]},`h-${N}`))]})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Actual vs. Forecasted Power & Drivers"}),y.jsx("span",{className:"badge badge-amber",children:"Simulated Test Hours 36–47"})]}),y.jsx(WP,{data:h.simulated_operational_models.hourly_actual_vs_pred,actualKey:"HVAC_Load_kW",predKey:"Pred_HVAC_Load_kW",title:"Mean Building Cooling Load (kW)",unit:"kW"}),y.jsx("div",{style:{marginTop:12},children:y.jsx(bf,{items:h.simulated_operational_models.hvac_feature_importance.slice(0,4),labelKey:"feature",valueKey:"importance",color:"var(--secondary-text)"})})]})]})]})]}),y.jsx("div",{className:`chatbot-backdrop ${St?"open":""}`,onClick:()=>vt(!1),"aria-hidden":"true"}),y.jsxs("aside",{className:`chatbot-drawer ${St?"open":""}`,"aria-hidden":!St,children:[y.jsxs("div",{className:"chatbot-header",children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[y.jsx(Mp,{size:20,color:"var(--accent-text)"}),y.jsxs("div",{children:[y.jsx("div",{className:"panel-title",style:{fontSize:17},children:"EcoPulse Facility Advisor"}),y.jsxs("div",{style:{fontSize:12.5,color:"var(--text-muted)"},children:["Active Building: ",p]})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Tool-Using Agent"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"6px 8px"},"aria-label":"Close Facility Advisor",onClick:()=>vt(!1),children:y.jsx(Qw,{size:16})})]})]}),y.jsx("div",{className:"chatbot-body",children:Q?y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx("span",{className:"badge badge-sky",style:{fontSize:12.5},children:Q.orchestrator}),y.jsxs("span",{className:"badge badge-amber font-mono",style:{fontSize:12.5},children:["Building: ",Q.building_id]})]}),y.jsx("div",{style:{background:"var(--surface-inset)",border:"1px solid var(--border)",borderRadius:12,padding:16},children:y.jsx(YP,{text:Q.response})}),Q.approval_required&&Q.optimisation_plan&&y.jsxs("div",{style:{background:"var(--secondary-soft)",border:"1px solid var(--secondary-border)",borderRadius:12,padding:13,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{style:{fontSize:14},children:[y.jsx("strong",{children:"Human Decision Required:"})," Est."," ",y.jsxs("strong",{className:"font-mono",children:[Q.optimisation_plan.impact.net_grid_saved_kw>=0?`-${Q.optimisation_plan.impact.net_grid_saved_kw.toFixed(1)}`:`+${Math.abs(Q.optimisation_plan.impact.net_grid_saved_kw).toFixed(1)}`," ","kW"]})," ","(",Q.optimisation_plan.recommendations.length," steps)."]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[(De==null?void 0:De.building_id)===Q.building_id&&y.jsx("span",{className:`badge ${De.decision==="approved"?"badge-sage":"badge-coral"}`,style:{fontSize:12.5},children:De.decision==="approved"?"Approved":"Rejected"}),y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"8px 13px",fontSize:13},onClick:()=>Rt("approved"),children:[y.jsx(Gw,{size:14})," Approve Simulation"]}),y.jsxs("button",{type:"button",className:"btn btn-coral",style:{padding:"8px 13px",fontSize:13},onClick:()=>Rt("rejected"),children:[y.jsx(Vw,{size:14})," Reject"]})]})]}),y.jsxs("div",{style:{borderTop:"1px solid var(--border)",paddingTop:12},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",style:{fontSize:14},children:"Tool Execution Trace"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 10px",fontSize:12},onClick:()=>Ge(ie=>!ie),children:ft?"Hide Payloads":"Show Payloads"})]}),(Q.tool_trace||[]).map((ie,N)=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 12px",marginBottom:7},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13},children:[y.jsxs("strong",{className:"font-mono",children:["Step ",N+1,": ",ie.tool,"()"]}),y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Verified"})]}),ft&&y.jsx("pre",{style:{margin:"8px 0 0",fontSize:11.5,color:"var(--text-muted)",overflowX:"auto",maxHeight:150},className:"font-mono",children:JSON.stringify(ie.output,null,2)})]},N))]})]}):y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[y.jsxs("div",{style:{padding:"15px 16px",borderRadius:14,background:"var(--surface-inset)",border:"1px solid var(--border)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[y.jsxs("span",{className:"font-display",style:{fontSize:15,fontWeight:700},children:["Live Telemetry Snapshot · ",g.building_id]}),y.jsx("span",{className:"badge badge-sky font-mono",children:g.building_type})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Current Net Grid"}),y.jsxs("div",{className:"font-mono",style:{fontSize:17,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(1)," kW"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:17,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score,"/100"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Indoor Climate"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15.5,fontWeight:700,marginTop:2},children:[S.baseline.indoor_temp_c,"°C · ",Math.round(g.indoor_humidity_pct),"% RH"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Fresh Air CO₂"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15.5,fontWeight:700,marginTop:2},children:[Math.round(S.baseline.co2_ppm)," ppm"]})]})]})]}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9},children:[y.jsx("div",{style:{fontSize:12,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--text-muted)"},children:"Suggested Audits"}),[{title:`Audit ${p} & Cut Waste Safely`,desc:"Runs anomaly screening, ASHRAE checks, and simulated kW reduction.",prompt:`Audit ${p} and explain how to save power safely.`},{title:"Find Top 5 Commercial Waste Leaders",desc:"Queries all 9,400 buildings for the highest energy-mismatch opportunities.",prompt:"Find the top 5 Commercial buildings wasting the most energy."},{title:`Check Air Quality & Comfort for ${p}`,desc:"Inspects CO₂ ppm, PM2.5, and thermal limits before reducing HVAC.",prompt:`Check whether ${p} has stuffy air or comfort issues.`}].map((ie,N)=>y.jsxs("button",{type:"button",className:"advisor-prompt-card",onClick:()=>Oe(ie.prompt),children:[y.jsxs("div",{children:[y.jsx("div",{style:{fontSize:14,fontWeight:700,color:"var(--text-main)"},children:ie.title}),y.jsx("div",{style:{fontSize:12.5,color:"var(--text-muted)",marginTop:2},children:ie.desc})]}),y.jsx(Hw,{size:17,style:{color:"var(--accent-text)",flexShrink:0}})]},N))]})]})}),y.jsx("div",{className:"chatbot-footer",children:y.jsxs("div",{style:{display:"flex",gap:9,alignItems:"flex-end"},children:[y.jsx("textarea",{className:"input",rows:2,style:{flex:1,fontSize:14,padding:"10px 13px",resize:"none",lineHeight:1.45},value:z,onChange:ie=>q(ie.target.value),onKeyDown:ie=>{ie.key==="Enter"&&!ie.shiftKey&&!ze&&(ie.preventDefault(),Oe())},placeholder:"Ask in plain English about any Building ID..."}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{fontSize:14,padding:"12px 18px",alignSelf:"stretch"},onClick:()=>Oe(),disabled:ze,children:ze?"Checking...":"Ask Advisor"})]})})]}),y.jsx("button",{type:"button",className:`chatbot-fab ${St?"hidden":""}`,"aria-label":"Open Facility Advisor Chatbot",onClick:()=>vt(!0),children:y.jsx(Yw,{size:23})})]})}Rf.createRoot(document.getElementById("root")).render(y.jsx($0.StrictMode,{children:y.jsx(qP,{})}));

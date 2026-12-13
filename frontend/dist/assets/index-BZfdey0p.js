(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function rM(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var ev={exports:{}},od={},tv={exports:{}},rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ql=Symbol.for("react.element"),sM=Symbol.for("react.portal"),oM=Symbol.for("react.fragment"),aM=Symbol.for("react.strict_mode"),lM=Symbol.for("react.profiler"),cM=Symbol.for("react.provider"),uM=Symbol.for("react.context"),dM=Symbol.for("react.forward_ref"),fM=Symbol.for("react.suspense"),hM=Symbol.for("react.memo"),pM=Symbol.for("react.lazy"),xg=Symbol.iterator;function mM(n){return n===null||typeof n!="object"?null:(n=xg&&n[xg]||n["@@iterator"],typeof n=="function"?n:null)}var nv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},iv=Object.assign,rv={};function Ea(n,e,t){this.props=n,this.context=e,this.refs=rv,this.updater=t||nv}Ea.prototype.isReactComponent={};Ea.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ea.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function sv(){}sv.prototype=Ea.prototype;function kp(n,e,t){this.props=n,this.context=e,this.refs=rv,this.updater=t||nv}var Bp=kp.prototype=new sv;Bp.constructor=kp;iv(Bp,Ea.prototype);Bp.isPureReactComponent=!0;var yg=Array.isArray,ov=Object.prototype.hasOwnProperty,zp={current:null},av={key:!0,ref:!0,__self:!0,__source:!0};function lv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)ov.call(e,i)&&!av.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ql,type:n,key:s,ref:o,props:r,_owner:zp.current}}function gM(n,e){return{$$typeof:ql,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Hp(n){return typeof n=="object"&&n!==null&&n.$$typeof===ql}function _M(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Sg=/\/+/g;function Nd(n,e){return typeof n=="object"&&n!==null&&n.key!=null?_M(""+n.key):e.toString(36)}function Zc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ql:case sM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Nd(o,0):i,yg(r)?(t="",n!=null&&(t=n.replace(Sg,"$&/")+"/"),Zc(r,e,t,"",function(c){return c})):r!=null&&(Hp(r)&&(r=gM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Sg,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",yg(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Nd(s,a);o+=Zc(s,e,t,l,r)}else if(l=mM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Nd(s,a++),o+=Zc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function uc(n,e,t){if(n==null)return n;var i=[],r=0;return Zc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function vM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Vn={current:null},Qc={transition:null},xM={ReactCurrentDispatcher:Vn,ReactCurrentBatchConfig:Qc,ReactCurrentOwner:zp};function cv(){throw Error("act(...) is not supported in production builds of React.")}rt.Children={map:uc,forEach:function(n,e,t){uc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return uc(n,function(){e++}),e},toArray:function(n){return uc(n,function(e){return e})||[]},only:function(n){if(!Hp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};rt.Component=Ea;rt.Fragment=oM;rt.Profiler=lM;rt.PureComponent=kp;rt.StrictMode=aM;rt.Suspense=fM;rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xM;rt.act=cv;rt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=iv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=zp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)ov.call(e,l)&&!av.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:ql,type:n.type,key:r,ref:s,props:i,_owner:o}};rt.createContext=function(n){return n={$$typeof:uM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:cM,_context:n},n.Consumer=n};rt.createElement=lv;rt.createFactory=function(n){var e=lv.bind(null,n);return e.type=n,e};rt.createRef=function(){return{current:null}};rt.forwardRef=function(n){return{$$typeof:dM,render:n}};rt.isValidElement=Hp;rt.lazy=function(n){return{$$typeof:pM,_payload:{_status:-1,_result:n},_init:vM}};rt.memo=function(n,e){return{$$typeof:hM,type:n,compare:e===void 0?null:e}};rt.startTransition=function(n){var e=Qc.transition;Qc.transition={};try{n()}finally{Qc.transition=e}};rt.unstable_act=cv;rt.useCallback=function(n,e){return Vn.current.useCallback(n,e)};rt.useContext=function(n){return Vn.current.useContext(n)};rt.useDebugValue=function(){};rt.useDeferredValue=function(n){return Vn.current.useDeferredValue(n)};rt.useEffect=function(n,e){return Vn.current.useEffect(n,e)};rt.useId=function(){return Vn.current.useId()};rt.useImperativeHandle=function(n,e,t){return Vn.current.useImperativeHandle(n,e,t)};rt.useInsertionEffect=function(n,e){return Vn.current.useInsertionEffect(n,e)};rt.useLayoutEffect=function(n,e){return Vn.current.useLayoutEffect(n,e)};rt.useMemo=function(n,e){return Vn.current.useMemo(n,e)};rt.useReducer=function(n,e,t){return Vn.current.useReducer(n,e,t)};rt.useRef=function(n){return Vn.current.useRef(n)};rt.useState=function(n){return Vn.current.useState(n)};rt.useSyncExternalStore=function(n,e,t){return Vn.current.useSyncExternalStore(n,e,t)};rt.useTransition=function(){return Vn.current.useTransition()};rt.version="18.3.1";tv.exports=rt;var Te=tv.exports;const uv=rM(Te);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yM=Te,SM=Symbol.for("react.element"),MM=Symbol.for("react.fragment"),EM=Object.prototype.hasOwnProperty,wM=yM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,TM={key:!0,ref:!0,__self:!0,__source:!0};function dv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)EM.call(e,i)&&!TM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:SM,type:n,key:s,ref:o,props:r,_owner:wM.current}}od.Fragment=MM;od.jsx=dv;od.jsxs=dv;ev.exports=od;var y=ev.exports,Vf={},fv={exports:{}},yi={},hv={exports:{}},pv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(N,O){var B=N.length;N.push(O);e:for(;0<B;){var q=B-1>>>1,Q=N[q];if(0<r(Q,O))N[q]=O,N[B]=Q,B=q;else break e}}function t(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var O=N[0],B=N.pop();if(B!==O){N[0]=B;e:for(var q=0,Q=N.length,ce=Q>>>1;q<ce;){var X=2*(q+1)-1,le=N[X],ye=X+1,Ce=N[ye];if(0>r(le,B))ye<Q&&0>r(Ce,le)?(N[q]=Ce,N[ye]=B,q=ye):(N[q]=le,N[X]=B,q=X);else if(ye<Q&&0>r(Ce,B))N[q]=Ce,N[ye]=B,q=ye;else break e}}return O}function r(N,O){var B=N.sortIndex-O.sortIndex;return B!==0?B:N.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,d=3,p=!1,x=!1,g=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(N){for(var O=t(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=N)i(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(c)}}function M(N){if(g=!1,S(N),!x)if(t(l)!==null)x=!0,$(w);else{var O=t(c);O!==null&&z(M,O.startTime-N)}}function w(N,O){x=!1,g&&(g=!1,f(E),E=-1),p=!0;var B=d;try{for(S(O),h=t(l);h!==null&&(!(h.expirationTime>O)||N&&!U());){var q=h.callback;if(typeof q=="function"){h.callback=null,d=h.priorityLevel;var Q=q(h.expirationTime<=O);O=n.unstable_now(),typeof Q=="function"?h.callback=Q:h===t(l)&&i(l),S(O)}else i(l);h=t(l)}if(h!==null)var ce=!0;else{var X=t(c);X!==null&&z(M,X.startTime-O),ce=!1}return ce}finally{h=null,d=B,p=!1}}var T=!1,v=null,E=-1,C=5,R=-1;function U(){return!(n.unstable_now()-R<C)}function k(){if(v!==null){var N=n.unstable_now();R=N;var O=!0;try{O=v(!0,N)}finally{O?H():(T=!1,v=null)}}else T=!1}var H;if(typeof m=="function")H=function(){m(k)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,G=D.port2;D.port1.onmessage=k,H=function(){G.postMessage(null)}}else H=function(){_(k,0)};function $(N){v=N,T||(T=!0,H())}function z(N,O){E=_(function(){N(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(N){N.callback=null},n.unstable_continueExecution=function(){x||p||(x=!0,$(w))},n.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<N?Math.floor(1e3/N):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(N){switch(d){case 1:case 2:case 3:var O=3;break;default:O=d}var B=d;d=O;try{return N()}finally{d=B}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(N,O){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var B=d;d=N;try{return O()}finally{d=B}},n.unstable_scheduleCallback=function(N,O,B){var q=n.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?q+B:q):B=q,N){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=B+Q,N={id:u++,callback:O,priorityLevel:N,startTime:B,expirationTime:Q,sortIndex:-1},B>q?(N.sortIndex=B,e(c,N),t(l)===null&&N===t(c)&&(g?(f(E),E=-1):g=!0,z(M,B-q))):(N.sortIndex=Q,e(l,N),x||p||(x=!0,$(w))),N},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(N){var O=d;return function(){var B=d;d=O;try{return N.apply(this,arguments)}finally{d=B}}}})(pv);hv.exports=pv;var bM=hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var AM=Te,_i=bM;function de(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var mv=new Set,gl={};function oo(n,e){oa(n,e),oa(n+"Capture",e)}function oa(n,e){for(gl[n]=e,n=0;n<e.length;n++)mv.add(e[n])}var Lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wf=Object.prototype.hasOwnProperty,RM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Mg={},Eg={};function CM(n){return Wf.call(Eg,n)?!0:Wf.call(Mg,n)?!1:RM.test(n)?Eg[n]=!0:(Mg[n]=!0,!1)}function PM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function NM(n,e,t,i){if(e===null||typeof e>"u"||PM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Wn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var An={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){An[n]=new Wn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];An[e]=new Wn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){An[n]=new Wn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){An[n]=new Wn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){An[n]=new Wn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){An[n]=new Wn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){An[n]=new Wn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){An[n]=new Wn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){An[n]=new Wn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Gp=/[\-:]([a-z])/g;function Vp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Gp,Vp);An[e]=new Wn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Gp,Vp);An[e]=new Wn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Gp,Vp);An[e]=new Wn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){An[n]=new Wn(n,1,!1,n.toLowerCase(),null,!1,!1)});An.xlinkHref=new Wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){An[n]=new Wn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Wp(n,e,t,i){var r=An.hasOwnProperty(e)?An[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(NM(e,t,r,i)&&(t=null),i||r===null?CM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var kr=AM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,dc=Symbol.for("react.element"),Lo=Symbol.for("react.portal"),Do=Symbol.for("react.fragment"),jp=Symbol.for("react.strict_mode"),jf=Symbol.for("react.profiler"),gv=Symbol.for("react.provider"),_v=Symbol.for("react.context"),Xp=Symbol.for("react.forward_ref"),Xf=Symbol.for("react.suspense"),Yf=Symbol.for("react.suspense_list"),Yp=Symbol.for("react.memo"),$r=Symbol.for("react.lazy"),vv=Symbol.for("react.offscreen"),wg=Symbol.iterator;function Ua(n){return n===null||typeof n!="object"?null:(n=wg&&n[wg]||n["@@iterator"],typeof n=="function"?n:null)}var qt=Object.assign,Ld;function $a(n){if(Ld===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ld=e&&e[1]||""}return`
`+Ld+n}var Dd=!1;function Id(n,e){if(!n||Dd)return"";Dd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Dd=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?$a(n):""}function LM(n){switch(n.tag){case 5:return $a(n.type);case 16:return $a("Lazy");case 13:return $a("Suspense");case 19:return $a("SuspenseList");case 0:case 2:case 15:return n=Id(n.type,!1),n;case 11:return n=Id(n.type.render,!1),n;case 1:return n=Id(n.type,!0),n;default:return""}}function qf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Do:return"Fragment";case Lo:return"Portal";case jf:return"Profiler";case jp:return"StrictMode";case Xf:return"Suspense";case Yf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case _v:return(n.displayName||"Context")+".Consumer";case gv:return(n._context.displayName||"Context")+".Provider";case Xp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Yp:return e=n.displayName||null,e!==null?e:qf(n.type)||"Memo";case $r:e=n._payload,n=n._init;try{return qf(n(e))}catch{}}return null}function DM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qf(e);case 8:return e===jp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function _s(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function xv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function IM(n){var e=xv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function fc(n){n._valueTracker||(n._valueTracker=IM(n))}function yv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=xv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function xu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function $f(n,e){var t=e.checked;return qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Tg(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=_s(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Sv(n,e){e=e.checked,e!=null&&Wp(n,"checked",e,!1)}function Kf(n,e){Sv(n,e);var t=_s(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Zf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Zf(n,e.type,_s(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function bg(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Zf(n,e,t){(e!=="number"||xu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ka=Array.isArray;function Yo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+_s(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Qf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(de(91));return qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Ag(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(de(92));if(Ka(t)){if(1<t.length)throw Error(de(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:_s(t)}}function Mv(n,e){var t=_s(e.value),i=_s(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Rg(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Ev(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Ev(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var hc,wv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(hc=hc||document.createElement("div"),hc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=hc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function _l(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var il={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},UM=["Webkit","ms","Moz","O"];Object.keys(il).forEach(function(n){UM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),il[e]=il[n]})});function Tv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||il.hasOwnProperty(n)&&il[n]?(""+e).trim():e+"px"}function bv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Tv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var OM=qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function eh(n,e){if(e){if(OM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(de(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(de(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(de(61))}if(e.style!=null&&typeof e.style!="object")throw Error(de(62))}}function th(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nh=null;function qp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ih=null,qo=null,$o=null;function Cg(n){if(n=Zl(n)){if(typeof ih!="function")throw Error(de(280));var e=n.stateNode;e&&(e=dd(e),ih(n.stateNode,n.type,e))}}function Av(n){qo?$o?$o.push(n):$o=[n]:qo=n}function Rv(){if(qo){var n=qo,e=$o;if($o=qo=null,Cg(n),e)for(n=0;n<e.length;n++)Cg(e[n])}}function Cv(n,e){return n(e)}function Pv(){}var Ud=!1;function Nv(n,e,t){if(Ud)return n(e,t);Ud=!0;try{return Cv(n,e,t)}finally{Ud=!1,(qo!==null||$o!==null)&&(Pv(),Rv())}}function vl(n,e){var t=n.stateNode;if(t===null)return null;var i=dd(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(de(231,e,typeof t));return t}var rh=!1;if(Lr)try{var Oa={};Object.defineProperty(Oa,"passive",{get:function(){rh=!0}}),window.addEventListener("test",Oa,Oa),window.removeEventListener("test",Oa,Oa)}catch{rh=!1}function FM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var rl=!1,yu=null,Su=!1,sh=null,kM={onError:function(n){rl=!0,yu=n}};function BM(n,e,t,i,r,s,o,a,l){rl=!1,yu=null,FM.apply(kM,arguments)}function zM(n,e,t,i,r,s,o,a,l){if(BM.apply(this,arguments),rl){if(rl){var c=yu;rl=!1,yu=null}else throw Error(de(198));Su||(Su=!0,sh=c)}}function ao(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Lv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Pg(n){if(ao(n)!==n)throw Error(de(188))}function HM(n){var e=n.alternate;if(!e){if(e=ao(n),e===null)throw Error(de(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Pg(r),n;if(s===i)return Pg(r),e;s=s.sibling}throw Error(de(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(de(189))}}if(t.alternate!==i)throw Error(de(190))}if(t.tag!==3)throw Error(de(188));return t.stateNode.current===t?n:e}function Dv(n){return n=HM(n),n!==null?Iv(n):null}function Iv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Iv(n);if(e!==null)return e;n=n.sibling}return null}var Uv=_i.unstable_scheduleCallback,Ng=_i.unstable_cancelCallback,GM=_i.unstable_shouldYield,VM=_i.unstable_requestPaint,tn=_i.unstable_now,WM=_i.unstable_getCurrentPriorityLevel,$p=_i.unstable_ImmediatePriority,Ov=_i.unstable_UserBlockingPriority,Mu=_i.unstable_NormalPriority,jM=_i.unstable_LowPriority,Fv=_i.unstable_IdlePriority,ad=null,or=null;function XM(n){if(or&&typeof or.onCommitFiberRoot=="function")try{or.onCommitFiberRoot(ad,n,void 0,(n.current.flags&128)===128)}catch{}}var ji=Math.clz32?Math.clz32:$M,YM=Math.log,qM=Math.LN2;function $M(n){return n>>>=0,n===0?32:31-(YM(n)/qM|0)|0}var pc=64,mc=4194304;function Za(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Eu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Za(a):(s&=o,s!==0&&(i=Za(s)))}else o=t&~r,o!==0?i=Za(o):s!==0&&(i=Za(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-ji(e),r=1<<t,i|=n[t],e&=~r;return i}function KM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ZM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-ji(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=KM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function oh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function kv(){var n=pc;return pc<<=1,!(pc&4194240)&&(pc=64),n}function Od(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function $l(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-ji(e),n[e]=t}function QM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-ji(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Kp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-ji(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Et=0;function Bv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var zv,Zp,Hv,Gv,Vv,ah=!1,gc=[],as=null,ls=null,cs=null,xl=new Map,yl=new Map,Zr=[],JM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Lg(n,e){switch(n){case"focusin":case"focusout":as=null;break;case"dragenter":case"dragleave":ls=null;break;case"mouseover":case"mouseout":cs=null;break;case"pointerover":case"pointerout":xl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":yl.delete(e.pointerId)}}function Fa(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Zl(e),e!==null&&Zp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function e1(n,e,t,i,r){switch(e){case"focusin":return as=Fa(as,n,e,t,i,r),!0;case"dragenter":return ls=Fa(ls,n,e,t,i,r),!0;case"mouseover":return cs=Fa(cs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return xl.set(s,Fa(xl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,yl.set(s,Fa(yl.get(s)||null,n,e,t,i,r)),!0}return!1}function Wv(n){var e=zs(n.target);if(e!==null){var t=ao(e);if(t!==null){if(e=t.tag,e===13){if(e=Lv(t),e!==null){n.blockedOn=e,Vv(n.priority,function(){Hv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Jc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=lh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);nh=i,t.target.dispatchEvent(i),nh=null}else return e=Zl(t),e!==null&&Zp(e),n.blockedOn=t,!1;e.shift()}return!0}function Dg(n,e,t){Jc(n)&&t.delete(e)}function t1(){ah=!1,as!==null&&Jc(as)&&(as=null),ls!==null&&Jc(ls)&&(ls=null),cs!==null&&Jc(cs)&&(cs=null),xl.forEach(Dg),yl.forEach(Dg)}function ka(n,e){n.blockedOn===e&&(n.blockedOn=null,ah||(ah=!0,_i.unstable_scheduleCallback(_i.unstable_NormalPriority,t1)))}function Sl(n){function e(r){return ka(r,n)}if(0<gc.length){ka(gc[0],n);for(var t=1;t<gc.length;t++){var i=gc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(as!==null&&ka(as,n),ls!==null&&ka(ls,n),cs!==null&&ka(cs,n),xl.forEach(e),yl.forEach(e),t=0;t<Zr.length;t++)i=Zr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Zr.length&&(t=Zr[0],t.blockedOn===null);)Wv(t),t.blockedOn===null&&Zr.shift()}var Ko=kr.ReactCurrentBatchConfig,wu=!0;function n1(n,e,t,i){var r=Et,s=Ko.transition;Ko.transition=null;try{Et=1,Qp(n,e,t,i)}finally{Et=r,Ko.transition=s}}function i1(n,e,t,i){var r=Et,s=Ko.transition;Ko.transition=null;try{Et=4,Qp(n,e,t,i)}finally{Et=r,Ko.transition=s}}function Qp(n,e,t,i){if(wu){var r=lh(n,e,t,i);if(r===null)Xd(n,e,i,Tu,t),Lg(n,i);else if(e1(r,n,e,t,i))i.stopPropagation();else if(Lg(n,i),e&4&&-1<JM.indexOf(n)){for(;r!==null;){var s=Zl(r);if(s!==null&&zv(s),s=lh(n,e,t,i),s===null&&Xd(n,e,i,Tu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Xd(n,e,i,null,t)}}var Tu=null;function lh(n,e,t,i){if(Tu=null,n=qp(i),n=zs(n),n!==null)if(e=ao(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Lv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Tu=n,null}function jv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(WM()){case $p:return 1;case Ov:return 4;case Mu:case jM:return 16;case Fv:return 536870912;default:return 16}default:return 16}}var es=null,Jp=null,eu=null;function Xv(){if(eu)return eu;var n,e=Jp,t=e.length,i,r="value"in es?es.value:es.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return eu=r.slice(n,1<i?1-i:void 0)}function tu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function _c(){return!0}function Ig(){return!1}function Si(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?_c:Ig,this.isPropagationStopped=Ig,this}return qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=_c)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=_c)},persist:function(){},isPersistent:_c}),e}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},em=Si(wa),Kl=qt({},wa,{view:0,detail:0}),r1=Si(Kl),Fd,kd,Ba,ld=qt({},Kl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tm,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ba&&(Ba&&n.type==="mousemove"?(Fd=n.screenX-Ba.screenX,kd=n.screenY-Ba.screenY):kd=Fd=0,Ba=n),Fd)},movementY:function(n){return"movementY"in n?n.movementY:kd}}),Ug=Si(ld),s1=qt({},ld,{dataTransfer:0}),o1=Si(s1),a1=qt({},Kl,{relatedTarget:0}),Bd=Si(a1),l1=qt({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),c1=Si(l1),u1=qt({},wa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),d1=Si(u1),f1=qt({},wa,{data:0}),Og=Si(f1),h1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},p1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},m1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function g1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=m1[n])?!!e[n]:!1}function tm(){return g1}var _1=qt({},Kl,{key:function(n){if(n.key){var e=h1[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=tu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?p1[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tm,charCode:function(n){return n.type==="keypress"?tu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?tu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),v1=Si(_1),x1=qt({},ld,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fg=Si(x1),y1=qt({},Kl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tm}),S1=Si(y1),M1=qt({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),E1=Si(M1),w1=qt({},ld,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),T1=Si(w1),b1=[9,13,27,32],nm=Lr&&"CompositionEvent"in window,sl=null;Lr&&"documentMode"in document&&(sl=document.documentMode);var A1=Lr&&"TextEvent"in window&&!sl,Yv=Lr&&(!nm||sl&&8<sl&&11>=sl),kg=" ",Bg=!1;function qv(n,e){switch(n){case"keyup":return b1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $v(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Io=!1;function R1(n,e){switch(n){case"compositionend":return $v(e);case"keypress":return e.which!==32?null:(Bg=!0,kg);case"textInput":return n=e.data,n===kg&&Bg?null:n;default:return null}}function C1(n,e){if(Io)return n==="compositionend"||!nm&&qv(n,e)?(n=Xv(),eu=Jp=es=null,Io=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yv&&e.locale!=="ko"?null:e.data;default:return null}}var P1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zg(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!P1[n.type]:e==="textarea"}function Kv(n,e,t,i){Av(i),e=bu(e,"onChange"),0<e.length&&(t=new em("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ol=null,Ml=null;function N1(n){ax(n,0)}function cd(n){var e=Fo(n);if(yv(e))return n}function L1(n,e){if(n==="change")return e}var Zv=!1;if(Lr){var zd;if(Lr){var Hd="oninput"in document;if(!Hd){var Hg=document.createElement("div");Hg.setAttribute("oninput","return;"),Hd=typeof Hg.oninput=="function"}zd=Hd}else zd=!1;Zv=zd&&(!document.documentMode||9<document.documentMode)}function Gg(){ol&&(ol.detachEvent("onpropertychange",Qv),Ml=ol=null)}function Qv(n){if(n.propertyName==="value"&&cd(Ml)){var e=[];Kv(e,Ml,n,qp(n)),Nv(N1,e)}}function D1(n,e,t){n==="focusin"?(Gg(),ol=e,Ml=t,ol.attachEvent("onpropertychange",Qv)):n==="focusout"&&Gg()}function I1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return cd(Ml)}function U1(n,e){if(n==="click")return cd(e)}function O1(n,e){if(n==="input"||n==="change")return cd(e)}function F1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Yi=typeof Object.is=="function"?Object.is:F1;function El(n,e){if(Yi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Wf.call(e,r)||!Yi(n[r],e[r]))return!1}return!0}function Vg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Wg(n,e){var t=Vg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Vg(t)}}function Jv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Jv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function ex(){for(var n=window,e=xu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=xu(n.document)}return e}function im(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function k1(n){var e=ex(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Jv(t.ownerDocument.documentElement,t)){if(i!==null&&im(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Wg(t,s);var o=Wg(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var B1=Lr&&"documentMode"in document&&11>=document.documentMode,Uo=null,ch=null,al=null,uh=!1;function jg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;uh||Uo==null||Uo!==xu(i)||(i=Uo,"selectionStart"in i&&im(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),al&&El(al,i)||(al=i,i=bu(ch,"onSelect"),0<i.length&&(e=new em("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Uo)))}function vc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Oo={animationend:vc("Animation","AnimationEnd"),animationiteration:vc("Animation","AnimationIteration"),animationstart:vc("Animation","AnimationStart"),transitionend:vc("Transition","TransitionEnd")},Gd={},tx={};Lr&&(tx=document.createElement("div").style,"AnimationEvent"in window||(delete Oo.animationend.animation,delete Oo.animationiteration.animation,delete Oo.animationstart.animation),"TransitionEvent"in window||delete Oo.transitionend.transition);function ud(n){if(Gd[n])return Gd[n];if(!Oo[n])return n;var e=Oo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in tx)return Gd[n]=e[t];return n}var nx=ud("animationend"),ix=ud("animationiteration"),rx=ud("animationstart"),sx=ud("transitionend"),ox=new Map,Xg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ts(n,e){ox.set(n,e),oo(e,[n])}for(var Vd=0;Vd<Xg.length;Vd++){var Wd=Xg[Vd],z1=Wd.toLowerCase(),H1=Wd[0].toUpperCase()+Wd.slice(1);Ts(z1,"on"+H1)}Ts(nx,"onAnimationEnd");Ts(ix,"onAnimationIteration");Ts(rx,"onAnimationStart");Ts("dblclick","onDoubleClick");Ts("focusin","onFocus");Ts("focusout","onBlur");Ts(sx,"onTransitionEnd");oa("onMouseEnter",["mouseout","mouseover"]);oa("onMouseLeave",["mouseout","mouseover"]);oa("onPointerEnter",["pointerout","pointerover"]);oa("onPointerLeave",["pointerout","pointerover"]);oo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));oo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));oo("onBeforeInput",["compositionend","keypress","textInput","paste"]);oo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));oo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));oo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),G1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qa));function Yg(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,zM(i,e,void 0,n),n.currentTarget=null}function ax(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Yg(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Yg(r,a,c),s=l}}}if(Su)throw n=sh,Su=!1,sh=null,n}function Nt(n,e){var t=e[mh];t===void 0&&(t=e[mh]=new Set);var i=n+"__bubble";t.has(i)||(lx(e,n,2,!1),t.add(i))}function jd(n,e,t){var i=0;e&&(i|=4),lx(t,n,i,e)}var xc="_reactListening"+Math.random().toString(36).slice(2);function wl(n){if(!n[xc]){n[xc]=!0,mv.forEach(function(t){t!=="selectionchange"&&(G1.has(t)||jd(t,!1,n),jd(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[xc]||(e[xc]=!0,jd("selectionchange",!1,e))}}function lx(n,e,t,i){switch(jv(e)){case 1:var r=n1;break;case 4:r=i1;break;default:r=Qp}t=r.bind(null,e,t,n),r=void 0,!rh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Xd(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=zs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Nv(function(){var c=s,u=qp(t),h=[];e:{var d=ox.get(n);if(d!==void 0){var p=em,x=n;switch(n){case"keypress":if(tu(t)===0)break e;case"keydown":case"keyup":p=v1;break;case"focusin":x="focus",p=Bd;break;case"focusout":x="blur",p=Bd;break;case"beforeblur":case"afterblur":p=Bd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Ug;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=o1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=S1;break;case nx:case ix:case rx:p=c1;break;case sx:p=E1;break;case"scroll":p=r1;break;case"wheel":p=T1;break;case"copy":case"cut":case"paste":p=d1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Fg}var g=(e&4)!==0,_=!g&&n==="scroll",f=g?d!==null?d+"Capture":null:d;g=[];for(var m=c,S;m!==null;){S=m;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,f!==null&&(M=vl(m,f),M!=null&&g.push(Tl(m,M,S)))),_)break;m=m.return}0<g.length&&(d=new p(d,x,null,t,u),h.push({event:d,listeners:g}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==nh&&(x=t.relatedTarget||t.fromElement)&&(zs(x)||x[Dr]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(x=t.relatedTarget||t.toElement,p=c,x=x?zs(x):null,x!==null&&(_=ao(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(p=null,x=c),p!==x)){if(g=Ug,M="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(g=Fg,M="onPointerLeave",f="onPointerEnter",m="pointer"),_=p==null?d:Fo(p),S=x==null?d:Fo(x),d=new g(M,m+"leave",p,t,u),d.target=_,d.relatedTarget=S,M=null,zs(u)===c&&(g=new g(f,m+"enter",x,t,u),g.target=S,g.relatedTarget=_,M=g),_=M,p&&x)t:{for(g=p,f=x,m=0,S=g;S;S=go(S))m++;for(S=0,M=f;M;M=go(M))S++;for(;0<m-S;)g=go(g),m--;for(;0<S-m;)f=go(f),S--;for(;m--;){if(g===f||f!==null&&g===f.alternate)break t;g=go(g),f=go(f)}g=null}else g=null;p!==null&&qg(h,d,p,g,!1),x!==null&&_!==null&&qg(h,_,x,g,!0)}}e:{if(d=c?Fo(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=L1;else if(zg(d))if(Zv)w=O1;else{w=I1;var T=D1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=U1);if(w&&(w=w(n,c))){Kv(h,w,t,u);break e}T&&T(n,d,c),n==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&Zf(d,"number",d.value)}switch(T=c?Fo(c):window,n){case"focusin":(zg(T)||T.contentEditable==="true")&&(Uo=T,ch=c,al=null);break;case"focusout":al=ch=Uo=null;break;case"mousedown":uh=!0;break;case"contextmenu":case"mouseup":case"dragend":uh=!1,jg(h,t,u);break;case"selectionchange":if(B1)break;case"keydown":case"keyup":jg(h,t,u)}var v;if(nm)e:{switch(n){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Io?qv(n,t)&&(E="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(E="onCompositionStart");E&&(Yv&&t.locale!=="ko"&&(Io||E!=="onCompositionStart"?E==="onCompositionEnd"&&Io&&(v=Xv()):(es=u,Jp="value"in es?es.value:es.textContent,Io=!0)),T=bu(c,E),0<T.length&&(E=new Og(E,n,null,t,u),h.push({event:E,listeners:T}),v?E.data=v:(v=$v(t),v!==null&&(E.data=v)))),(v=A1?R1(n,t):C1(n,t))&&(c=bu(c,"onBeforeInput"),0<c.length&&(u=new Og("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=v))}ax(h,e)})}function Tl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function bu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=vl(n,t),s!=null&&i.unshift(Tl(n,s,r)),s=vl(n,e),s!=null&&i.push(Tl(n,s,r))),n=n.return}return i}function go(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function qg(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=vl(t,s),l!=null&&o.unshift(Tl(t,l,a))):r||(l=vl(t,s),l!=null&&o.push(Tl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var V1=/\r\n?/g,W1=/\u0000|\uFFFD/g;function $g(n){return(typeof n=="string"?n:""+n).replace(V1,`
`).replace(W1,"")}function yc(n,e,t){if(e=$g(e),$g(n)!==e&&t)throw Error(de(425))}function Au(){}var dh=null,fh=null;function hh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ph=typeof setTimeout=="function"?setTimeout:void 0,j1=typeof clearTimeout=="function"?clearTimeout:void 0,Kg=typeof Promise=="function"?Promise:void 0,X1=typeof queueMicrotask=="function"?queueMicrotask:typeof Kg<"u"?function(n){return Kg.resolve(null).then(n).catch(Y1)}:ph;function Y1(n){setTimeout(function(){throw n})}function Yd(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Sl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Sl(e)}function us(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Zg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ta=Math.random().toString(36).slice(2),er="__reactFiber$"+Ta,bl="__reactProps$"+Ta,Dr="__reactContainer$"+Ta,mh="__reactEvents$"+Ta,q1="__reactListeners$"+Ta,$1="__reactHandles$"+Ta;function zs(n){var e=n[er];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Dr]||t[er]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Zg(n);n!==null;){if(t=n[er])return t;n=Zg(n)}return e}n=t,t=n.parentNode}return null}function Zl(n){return n=n[er]||n[Dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Fo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(de(33))}function dd(n){return n[bl]||null}var gh=[],ko=-1;function bs(n){return{current:n}}function Lt(n){0>ko||(n.current=gh[ko],gh[ko]=null,ko--)}function Ct(n,e){ko++,gh[ko]=n.current,n.current=e}var vs={},Fn=bs(vs),Zn=bs(!1),Qs=vs;function aa(n,e){var t=n.type.contextTypes;if(!t)return vs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Qn(n){return n=n.childContextTypes,n!=null}function Ru(){Lt(Zn),Lt(Fn)}function Qg(n,e,t){if(Fn.current!==vs)throw Error(de(168));Ct(Fn,e),Ct(Zn,t)}function cx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(de(108,DM(n)||"Unknown",r));return qt({},t,i)}function Cu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||vs,Qs=Fn.current,Ct(Fn,n),Ct(Zn,Zn.current),!0}function Jg(n,e,t){var i=n.stateNode;if(!i)throw Error(de(169));t?(n=cx(n,e,Qs),i.__reactInternalMemoizedMergedChildContext=n,Lt(Zn),Lt(Fn),Ct(Fn,n)):Lt(Zn),Ct(Zn,t)}var Mr=null,fd=!1,qd=!1;function ux(n){Mr===null?Mr=[n]:Mr.push(n)}function K1(n){fd=!0,ux(n)}function As(){if(!qd&&Mr!==null){qd=!0;var n=0,e=Et;try{var t=Mr;for(Et=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Mr=null,fd=!1}catch(r){throw Mr!==null&&(Mr=Mr.slice(n+1)),Uv($p,As),r}finally{Et=e,qd=!1}}return null}var Bo=[],zo=0,Pu=null,Nu=0,Ti=[],bi=0,Js=null,br=1,Ar="";function Fs(n,e){Bo[zo++]=Nu,Bo[zo++]=Pu,Pu=n,Nu=e}function dx(n,e,t){Ti[bi++]=br,Ti[bi++]=Ar,Ti[bi++]=Js,Js=n;var i=br;n=Ar;var r=32-ji(i)-1;i&=~(1<<r),t+=1;var s=32-ji(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,br=1<<32-ji(e)+r|t<<r|i,Ar=s+n}else br=1<<s|t<<r|i,Ar=n}function rm(n){n.return!==null&&(Fs(n,1),dx(n,1,0))}function sm(n){for(;n===Pu;)Pu=Bo[--zo],Bo[zo]=null,Nu=Bo[--zo],Bo[zo]=null;for(;n===Js;)Js=Ti[--bi],Ti[bi]=null,Ar=Ti[--bi],Ti[bi]=null,br=Ti[--bi],Ti[bi]=null}var mi=null,fi=null,Ft=!1,Gi=null;function fx(n,e){var t=Ri(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function e_(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,mi=n,fi=us(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,mi=n,fi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Js!==null?{id:br,overflow:Ar}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ri(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,mi=n,fi=null,!0):!1;default:return!1}}function _h(n){return(n.mode&1)!==0&&(n.flags&128)===0}function vh(n){if(Ft){var e=fi;if(e){var t=e;if(!e_(n,e)){if(_h(n))throw Error(de(418));e=us(t.nextSibling);var i=mi;e&&e_(n,e)?fx(i,t):(n.flags=n.flags&-4097|2,Ft=!1,mi=n)}}else{if(_h(n))throw Error(de(418));n.flags=n.flags&-4097|2,Ft=!1,mi=n}}}function t_(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;mi=n}function Sc(n){if(n!==mi)return!1;if(!Ft)return t_(n),Ft=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!hh(n.type,n.memoizedProps)),e&&(e=fi)){if(_h(n))throw hx(),Error(de(418));for(;e;)fx(n,e),e=us(e.nextSibling)}if(t_(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(de(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){fi=us(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}fi=null}}else fi=mi?us(n.stateNode.nextSibling):null;return!0}function hx(){for(var n=fi;n;)n=us(n.nextSibling)}function la(){fi=mi=null,Ft=!1}function om(n){Gi===null?Gi=[n]:Gi.push(n)}var Z1=kr.ReactCurrentBatchConfig;function za(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(de(309));var i=t.stateNode}if(!i)throw Error(de(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(de(284));if(!t._owner)throw Error(de(290,n))}return n}function Mc(n,e){throw n=Object.prototype.toString.call(e),Error(de(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function n_(n){var e=n._init;return e(n._payload)}function px(n){function e(f,m){if(n){var S=f.deletions;S===null?(f.deletions=[m],f.flags|=16):S.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=ps(f,m),f.index=0,f.sibling=null,f}function s(f,m,S){return f.index=S,n?(S=f.alternate,S!==null?(S=S.index,S<m?(f.flags|=2,m):S):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,S,M){return m===null||m.tag!==6?(m=tf(S,f.mode,M),m.return=f,m):(m=r(m,S),m.return=f,m)}function l(f,m,S,M){var w=S.type;return w===Do?u(f,m,S.props.children,M,S.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===$r&&n_(w)===m.type)?(M=r(m,S.props),M.ref=za(f,m,S),M.return=f,M):(M=lu(S.type,S.key,S.props,null,f.mode,M),M.ref=za(f,m,S),M.return=f,M)}function c(f,m,S,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=nf(S,f.mode,M),m.return=f,m):(m=r(m,S.children||[]),m.return=f,m)}function u(f,m,S,M,w){return m===null||m.tag!==7?(m=js(S,f.mode,M,w),m.return=f,m):(m=r(m,S),m.return=f,m)}function h(f,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=tf(""+m,f.mode,S),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case dc:return S=lu(m.type,m.key,m.props,null,f.mode,S),S.ref=za(f,null,m),S.return=f,S;case Lo:return m=nf(m,f.mode,S),m.return=f,m;case $r:var M=m._init;return h(f,M(m._payload),S)}if(Ka(m)||Ua(m))return m=js(m,f.mode,S,null),m.return=f,m;Mc(f,m)}return null}function d(f,m,S,M){var w=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:a(f,m,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case dc:return S.key===w?l(f,m,S,M):null;case Lo:return S.key===w?c(f,m,S,M):null;case $r:return w=S._init,d(f,m,w(S._payload),M)}if(Ka(S)||Ua(S))return w!==null?null:u(f,m,S,M,null);Mc(f,S)}return null}function p(f,m,S,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(S)||null,a(m,f,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case dc:return f=f.get(M.key===null?S:M.key)||null,l(m,f,M,w);case Lo:return f=f.get(M.key===null?S:M.key)||null,c(m,f,M,w);case $r:var T=M._init;return p(f,m,S,T(M._payload),w)}if(Ka(M)||Ua(M))return f=f.get(S)||null,u(m,f,M,w,null);Mc(m,M)}return null}function x(f,m,S,M){for(var w=null,T=null,v=m,E=m=0,C=null;v!==null&&E<S.length;E++){v.index>E?(C=v,v=null):C=v.sibling;var R=d(f,v,S[E],M);if(R===null){v===null&&(v=C);break}n&&v&&R.alternate===null&&e(f,v),m=s(R,m,E),T===null?w=R:T.sibling=R,T=R,v=C}if(E===S.length)return t(f,v),Ft&&Fs(f,E),w;if(v===null){for(;E<S.length;E++)v=h(f,S[E],M),v!==null&&(m=s(v,m,E),T===null?w=v:T.sibling=v,T=v);return Ft&&Fs(f,E),w}for(v=i(f,v);E<S.length;E++)C=p(v,f,E,S[E],M),C!==null&&(n&&C.alternate!==null&&v.delete(C.key===null?E:C.key),m=s(C,m,E),T===null?w=C:T.sibling=C,T=C);return n&&v.forEach(function(U){return e(f,U)}),Ft&&Fs(f,E),w}function g(f,m,S,M){var w=Ua(S);if(typeof w!="function")throw Error(de(150));if(S=w.call(S),S==null)throw Error(de(151));for(var T=w=null,v=m,E=m=0,C=null,R=S.next();v!==null&&!R.done;E++,R=S.next()){v.index>E?(C=v,v=null):C=v.sibling;var U=d(f,v,R.value,M);if(U===null){v===null&&(v=C);break}n&&v&&U.alternate===null&&e(f,v),m=s(U,m,E),T===null?w=U:T.sibling=U,T=U,v=C}if(R.done)return t(f,v),Ft&&Fs(f,E),w;if(v===null){for(;!R.done;E++,R=S.next())R=h(f,R.value,M),R!==null&&(m=s(R,m,E),T===null?w=R:T.sibling=R,T=R);return Ft&&Fs(f,E),w}for(v=i(f,v);!R.done;E++,R=S.next())R=p(v,f,E,R.value,M),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?E:R.key),m=s(R,m,E),T===null?w=R:T.sibling=R,T=R);return n&&v.forEach(function(k){return e(f,k)}),Ft&&Fs(f,E),w}function _(f,m,S,M){if(typeof S=="object"&&S!==null&&S.type===Do&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case dc:e:{for(var w=S.key,T=m;T!==null;){if(T.key===w){if(w=S.type,w===Do){if(T.tag===7){t(f,T.sibling),m=r(T,S.props.children),m.return=f,f=m;break e}}else if(T.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===$r&&n_(w)===T.type){t(f,T.sibling),m=r(T,S.props),m.ref=za(f,T,S),m.return=f,f=m;break e}t(f,T);break}else e(f,T);T=T.sibling}S.type===Do?(m=js(S.props.children,f.mode,M,S.key),m.return=f,f=m):(M=lu(S.type,S.key,S.props,null,f.mode,M),M.ref=za(f,m,S),M.return=f,f=M)}return o(f);case Lo:e:{for(T=S.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){t(f,m.sibling),m=r(m,S.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=nf(S,f.mode,M),m.return=f,f=m}return o(f);case $r:return T=S._init,_(f,m,T(S._payload),M)}if(Ka(S))return x(f,m,S,M);if(Ua(S))return g(f,m,S,M);Mc(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,S),m.return=f,f=m):(t(f,m),m=tf(S,f.mode,M),m.return=f,f=m),o(f)):t(f,m)}return _}var ca=px(!0),mx=px(!1),Lu=bs(null),Du=null,Ho=null,am=null;function lm(){am=Ho=Du=null}function cm(n){var e=Lu.current;Lt(Lu),n._currentValue=e}function xh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Zo(n,e){Du=n,am=Ho=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&($n=!0),n.firstContext=null)}function Li(n){var e=n._currentValue;if(am!==n)if(n={context:n,memoizedValue:e,next:null},Ho===null){if(Du===null)throw Error(de(308));Ho=n,Du.dependencies={lanes:0,firstContext:n}}else Ho=Ho.next=n;return e}var Hs=null;function um(n){Hs===null?Hs=[n]:Hs.push(n)}function gx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,um(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ir(n,i)}function Ir(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Kr=!1;function dm(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _x(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ds(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ir(n,t)}return r=i.interleaved,r===null?(e.next=e,um(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ir(n,t)}function nu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kp(n,t)}}function i_(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Iu(n,e,t,i){var r=n.updateQueue;Kr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=n,g=a;switch(d=e,p=t,g.tag){case 1:if(x=g.payload,typeof x=="function"){h=x.call(p,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=g.payload,d=typeof x=="function"?x.call(p,h,d):x,d==null)break e;h=qt({},h,d);break e;case 2:Kr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);to|=o,n.lanes=o,n.memoizedState=h}}function r_(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(de(191,r));r.call(i)}}}var Ql={},ar=bs(Ql),Al=bs(Ql),Rl=bs(Ql);function Gs(n){if(n===Ql)throw Error(de(174));return n}function fm(n,e){switch(Ct(Rl,e),Ct(Al,n),Ct(ar,Ql),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Jf(e,n)}Lt(ar),Ct(ar,e)}function ua(){Lt(ar),Lt(Al),Lt(Rl)}function vx(n){Gs(Rl.current);var e=Gs(ar.current),t=Jf(e,n.type);e!==t&&(Ct(Al,n),Ct(ar,t))}function hm(n){Al.current===n&&(Lt(ar),Lt(Al))}var Vt=bs(0);function Uu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var $d=[];function pm(){for(var n=0;n<$d.length;n++)$d[n]._workInProgressVersionPrimary=null;$d.length=0}var iu=kr.ReactCurrentDispatcher,Kd=kr.ReactCurrentBatchConfig,eo=0,Yt=null,hn=null,vn=null,Ou=!1,ll=!1,Cl=0,Q1=0;function Cn(){throw Error(de(321))}function mm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Yi(n[t],e[t]))return!1;return!0}function gm(n,e,t,i,r,s){if(eo=s,Yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,iu.current=n===null||n.memoizedState===null?nE:iE,n=t(i,r),ll){s=0;do{if(ll=!1,Cl=0,25<=s)throw Error(de(301));s+=1,vn=hn=null,e.updateQueue=null,iu.current=rE,n=t(i,r)}while(ll)}if(iu.current=Fu,e=hn!==null&&hn.next!==null,eo=0,vn=hn=Yt=null,Ou=!1,e)throw Error(de(300));return n}function _m(){var n=Cl!==0;return Cl=0,n}function Zi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Yt.memoizedState=vn=n:vn=vn.next=n,vn}function Di(){if(hn===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=hn.next;var e=vn===null?Yt.memoizedState:vn.next;if(e!==null)vn=e,hn=n;else{if(n===null)throw Error(de(310));hn=n,n={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},vn===null?Yt.memoizedState=vn=n:vn=vn.next=n}return vn}function Pl(n,e){return typeof e=="function"?e(n):e}function Zd(n){var e=Di(),t=e.queue;if(t===null)throw Error(de(311));t.lastRenderedReducer=n;var i=hn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((eo&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Yt.lanes|=u,to|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Yi(i,e.memoizedState)||($n=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Yt.lanes|=s,to|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Qd(n){var e=Di(),t=e.queue;if(t===null)throw Error(de(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Yi(s,e.memoizedState)||($n=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function xx(){}function yx(n,e){var t=Yt,i=Di(),r=e(),s=!Yi(i.memoizedState,r);if(s&&(i.memoizedState=r,$n=!0),i=i.queue,vm(Ex.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||vn!==null&&vn.memoizedState.tag&1){if(t.flags|=2048,Nl(9,Mx.bind(null,t,i,r,e),void 0,null),xn===null)throw Error(de(349));eo&30||Sx(t,e,r)}return r}function Sx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Yt.updateQueue,e===null?(e={lastEffect:null,stores:null},Yt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Mx(n,e,t,i){e.value=t,e.getSnapshot=i,wx(e)&&Tx(n)}function Ex(n,e,t){return t(function(){wx(e)&&Tx(n)})}function wx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Yi(n,t)}catch{return!0}}function Tx(n){var e=Ir(n,1);e!==null&&Xi(e,n,1,-1)}function s_(n){var e=Zi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pl,lastRenderedState:n},e.queue=n,n=n.dispatch=tE.bind(null,Yt,n),[e.memoizedState,n]}function Nl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Yt.updateQueue,e===null?(e={lastEffect:null,stores:null},Yt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function bx(){return Di().memoizedState}function ru(n,e,t,i){var r=Zi();Yt.flags|=n,r.memoizedState=Nl(1|e,t,void 0,i===void 0?null:i)}function hd(n,e,t,i){var r=Di();i=i===void 0?null:i;var s=void 0;if(hn!==null){var o=hn.memoizedState;if(s=o.destroy,i!==null&&mm(i,o.deps)){r.memoizedState=Nl(e,t,s,i);return}}Yt.flags|=n,r.memoizedState=Nl(1|e,t,s,i)}function o_(n,e){return ru(8390656,8,n,e)}function vm(n,e){return hd(2048,8,n,e)}function Ax(n,e){return hd(4,2,n,e)}function Rx(n,e){return hd(4,4,n,e)}function Cx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Px(n,e,t){return t=t!=null?t.concat([n]):null,hd(4,4,Cx.bind(null,e,n),t)}function xm(){}function Nx(n,e){var t=Di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&mm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Lx(n,e){var t=Di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&mm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Dx(n,e,t){return eo&21?(Yi(t,e)||(t=kv(),Yt.lanes|=t,to|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,$n=!0),n.memoizedState=t)}function J1(n,e){var t=Et;Et=t!==0&&4>t?t:4,n(!0);var i=Kd.transition;Kd.transition={};try{n(!1),e()}finally{Et=t,Kd.transition=i}}function Ix(){return Di().memoizedState}function eE(n,e,t){var i=hs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Ux(n))Ox(e,t);else if(t=gx(n,e,t,i),t!==null){var r=Hn();Xi(t,n,i,r),Fx(t,e,i)}}function tE(n,e,t){var i=hs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ux(n))Ox(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Yi(a,o)){var l=e.interleaved;l===null?(r.next=r,um(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=gx(n,e,r,i),t!==null&&(r=Hn(),Xi(t,n,i,r),Fx(t,e,i))}}function Ux(n){var e=n.alternate;return n===Yt||e!==null&&e===Yt}function Ox(n,e){ll=Ou=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Fx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kp(n,t)}}var Fu={readContext:Li,useCallback:Cn,useContext:Cn,useEffect:Cn,useImperativeHandle:Cn,useInsertionEffect:Cn,useLayoutEffect:Cn,useMemo:Cn,useReducer:Cn,useRef:Cn,useState:Cn,useDebugValue:Cn,useDeferredValue:Cn,useTransition:Cn,useMutableSource:Cn,useSyncExternalStore:Cn,useId:Cn,unstable_isNewReconciler:!1},nE={readContext:Li,useCallback:function(n,e){return Zi().memoizedState=[n,e===void 0?null:e],n},useContext:Li,useEffect:o_,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ru(4194308,4,Cx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ru(4194308,4,n,e)},useInsertionEffect:function(n,e){return ru(4,2,n,e)},useMemo:function(n,e){var t=Zi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Zi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=eE.bind(null,Yt,n),[i.memoizedState,n]},useRef:function(n){var e=Zi();return n={current:n},e.memoizedState=n},useState:s_,useDebugValue:xm,useDeferredValue:function(n){return Zi().memoizedState=n},useTransition:function(){var n=s_(!1),e=n[0];return n=J1.bind(null,n[1]),Zi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Yt,r=Zi();if(Ft){if(t===void 0)throw Error(de(407));t=t()}else{if(t=e(),xn===null)throw Error(de(349));eo&30||Sx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,o_(Ex.bind(null,i,s,n),[n]),i.flags|=2048,Nl(9,Mx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Zi(),e=xn.identifierPrefix;if(Ft){var t=Ar,i=br;t=(i&~(1<<32-ji(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Cl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Q1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},iE={readContext:Li,useCallback:Nx,useContext:Li,useEffect:vm,useImperativeHandle:Px,useInsertionEffect:Ax,useLayoutEffect:Rx,useMemo:Lx,useReducer:Zd,useRef:bx,useState:function(){return Zd(Pl)},useDebugValue:xm,useDeferredValue:function(n){var e=Di();return Dx(e,hn.memoizedState,n)},useTransition:function(){var n=Zd(Pl)[0],e=Di().memoizedState;return[n,e]},useMutableSource:xx,useSyncExternalStore:yx,useId:Ix,unstable_isNewReconciler:!1},rE={readContext:Li,useCallback:Nx,useContext:Li,useEffect:vm,useImperativeHandle:Px,useInsertionEffect:Ax,useLayoutEffect:Rx,useMemo:Lx,useReducer:Qd,useRef:bx,useState:function(){return Qd(Pl)},useDebugValue:xm,useDeferredValue:function(n){var e=Di();return hn===null?e.memoizedState=n:Dx(e,hn.memoizedState,n)},useTransition:function(){var n=Qd(Pl)[0],e=Di().memoizedState;return[n,e]},useMutableSource:xx,useSyncExternalStore:yx,useId:Ix,unstable_isNewReconciler:!1};function zi(n,e){if(n&&n.defaultProps){e=qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function yh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var pd={isMounted:function(n){return(n=n._reactInternals)?ao(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=hs(n),s=Cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ds(n,s,r),e!==null&&(Xi(e,n,r,i),nu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=hs(n),s=Cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ds(n,s,r),e!==null&&(Xi(e,n,r,i),nu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Hn(),i=hs(n),r=Cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ds(n,r,i),e!==null&&(Xi(e,n,i,t),nu(e,n,i))}};function a_(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!El(t,i)||!El(r,s):!0}function kx(n,e,t){var i=!1,r=vs,s=e.contextType;return typeof s=="object"&&s!==null?s=Li(s):(r=Qn(e)?Qs:Fn.current,i=e.contextTypes,s=(i=i!=null)?aa(n,r):vs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=pd,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function l_(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&pd.enqueueReplaceState(e,e.state,null)}function Sh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},dm(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Li(s):(s=Qn(e)?Qs:Fn.current,r.context=aa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(yh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&pd.enqueueReplaceState(r,r.state,null),Iu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function da(n,e){try{var t="",i=e;do t+=LM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Jd(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Mh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var sE=typeof WeakMap=="function"?WeakMap:Map;function Bx(n,e,t){t=Cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Bu||(Bu=!0,Lh=i),Mh(n,e)},t}function zx(n,e,t){t=Cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Mh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Mh(n,e),typeof i!="function"&&(fs===null?fs=new Set([this]):fs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function c_(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new sE;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=xE.bind(null,n,e,t),e.then(n,n))}function u_(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function d_(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Cr(-1,1),e.tag=2,ds(t,e,1))),t.lanes|=1),n)}var oE=kr.ReactCurrentOwner,$n=!1;function zn(n,e,t,i){e.child=n===null?mx(e,null,t,i):ca(e,n.child,t,i)}function f_(n,e,t,i,r){t=t.render;var s=e.ref;return Zo(e,r),i=gm(n,e,t,i,s,r),t=_m(),n!==null&&!$n?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Ft&&t&&rm(e),e.flags|=1,zn(n,e,i,r),e.child)}function h_(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Am(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Hx(n,e,s,i,r)):(n=lu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:El,t(o,i)&&n.ref===e.ref)return Ur(n,e,r)}return e.flags|=1,n=ps(s,i),n.ref=e.ref,n.return=e,e.child=n}function Hx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(El(s,i)&&n.ref===e.ref)if($n=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&($n=!0);else return e.lanes=n.lanes,Ur(n,e,r)}return Eh(n,e,t,i,r)}function Gx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(Vo,li),li|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ct(Vo,li),li|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ct(Vo,li),li|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ct(Vo,li),li|=i;return zn(n,e,r,t),e.child}function Vx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Eh(n,e,t,i,r){var s=Qn(t)?Qs:Fn.current;return s=aa(e,s),Zo(e,r),t=gm(n,e,t,i,s,r),i=_m(),n!==null&&!$n?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Ft&&i&&rm(e),e.flags|=1,zn(n,e,t,r),e.child)}function p_(n,e,t,i,r){if(Qn(t)){var s=!0;Cu(e)}else s=!1;if(Zo(e,r),e.stateNode===null)su(n,e),kx(e,t,i),Sh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Li(c):(c=Qn(t)?Qs:Fn.current,c=aa(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&l_(e,o,i,c),Kr=!1;var d=e.memoizedState;o.state=d,Iu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Zn.current||Kr?(typeof u=="function"&&(yh(e,t,u,i),l=e.memoizedState),(a=Kr||a_(e,t,a,i,d,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,_x(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:zi(e.type,a),o.props=c,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Li(l):(l=Qn(t)?Qs:Fn.current,l=aa(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&l_(e,o,i,l),Kr=!1,d=e.memoizedState,o.state=d,Iu(e,i,o,r);var x=e.memoizedState;a!==h||d!==x||Zn.current||Kr?(typeof p=="function"&&(yh(e,t,p,i),x=e.memoizedState),(c=Kr||a_(e,t,c,i,d,x,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,x,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,x,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),o.props=i,o.state=x,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return wh(n,e,t,i,s,r)}function wh(n,e,t,i,r,s){Vx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Jg(e,t,!1),Ur(n,e,s);i=e.stateNode,oE.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ca(e,n.child,null,s),e.child=ca(e,null,a,s)):zn(n,e,a,s),e.memoizedState=i.state,r&&Jg(e,t,!0),e.child}function Wx(n){var e=n.stateNode;e.pendingContext?Qg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Qg(n,e.context,!1),fm(n,e.containerInfo)}function m_(n,e,t,i,r){return la(),om(r),e.flags|=256,zn(n,e,t,i),e.child}var Th={dehydrated:null,treeContext:null,retryLane:0};function bh(n){return{baseLanes:n,cachePool:null,transitions:null}}function jx(n,e,t){var i=e.pendingProps,r=Vt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ct(Vt,r&1),n===null)return vh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=_d(o,i,0,null),n=js(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=bh(t),e.memoizedState=Th,n):ym(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return aE(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ps(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ps(a,s):(s=js(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?bh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Th,i}return s=n.child,n=s.sibling,i=ps(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function ym(n,e){return e=_d({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ec(n,e,t,i){return i!==null&&om(i),ca(e,n.child,null,t),n=ym(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function aE(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Jd(Error(de(422))),Ec(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=_d({mode:"visible",children:i.children},r,0,null),s=js(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ca(e,n.child,null,o),e.child.memoizedState=bh(o),e.memoizedState=Th,s);if(!(e.mode&1))return Ec(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(de(419)),i=Jd(s,i,void 0),Ec(n,e,o,i)}if(a=(o&n.childLanes)!==0,$n||a){if(i=xn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ir(n,r),Xi(i,n,r,-1))}return bm(),i=Jd(Error(de(421))),Ec(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=yE.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,fi=us(r.nextSibling),mi=e,Ft=!0,Gi=null,n!==null&&(Ti[bi++]=br,Ti[bi++]=Ar,Ti[bi++]=Js,br=n.id,Ar=n.overflow,Js=e),e=ym(e,i.children),e.flags|=4096,e)}function g_(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),xh(n.return,e,t)}function ef(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Xx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(zn(n,e,i.children,t),i=Vt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&g_(n,t,e);else if(n.tag===19)g_(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ct(Vt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Uu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),ef(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Uu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}ef(e,!0,t,null,s);break;case"together":ef(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function su(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),to|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(de(153));if(e.child!==null){for(n=e.child,t=ps(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ps(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function lE(n,e,t){switch(e.tag){case 3:Wx(e),la();break;case 5:vx(e);break;case 1:Qn(e.type)&&Cu(e);break;case 4:fm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ct(Lu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ct(Vt,Vt.current&1),e.flags|=128,null):t&e.child.childLanes?jx(n,e,t):(Ct(Vt,Vt.current&1),n=Ur(n,e,t),n!==null?n.sibling:null);Ct(Vt,Vt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Xx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ct(Vt,Vt.current),i)break;return null;case 22:case 23:return e.lanes=0,Gx(n,e,t)}return Ur(n,e,t)}var Yx,Ah,qx,$x;Yx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ah=function(){};qx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Gs(ar.current);var s=null;switch(t){case"input":r=$f(n,r),i=$f(n,i),s=[];break;case"select":r=qt({},r,{value:void 0}),i=qt({},i,{value:void 0}),s=[];break;case"textarea":r=Qf(n,r),i=Qf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Au)}eh(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(gl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(gl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Nt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$x=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ha(n,e){if(!Ft)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Pn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function cE(n,e,t){var i=e.pendingProps;switch(sm(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pn(e),null;case 1:return Qn(e.type)&&Ru(),Pn(e),null;case 3:return i=e.stateNode,ua(),Lt(Zn),Lt(Fn),pm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Sc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(Uh(Gi),Gi=null))),Ah(n,e),Pn(e),null;case 5:hm(e);var r=Gs(Rl.current);if(t=e.type,n!==null&&e.stateNode!=null)qx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(de(166));return Pn(e),null}if(n=Gs(ar.current),Sc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[er]=e,i[bl]=s,n=(e.mode&1)!==0,t){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<Qa.length;r++)Nt(Qa[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":Tg(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":Ag(i,s),Nt("invalid",i)}eh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&yc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&yc(i.textContent,a,n),r=["children",""+a]):gl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(t){case"input":fc(i),bg(i,s,!0);break;case"textarea":fc(i),Rg(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Au)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ev(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[er]=e,n[bl]=i,Yx(n,e,!1,!1),e.stateNode=n;e:{switch(o=th(t,i),t){case"dialog":Nt("cancel",n),Nt("close",n),r=i;break;case"iframe":case"object":case"embed":Nt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Qa.length;r++)Nt(Qa[r],n);r=i;break;case"source":Nt("error",n),r=i;break;case"img":case"image":case"link":Nt("error",n),Nt("load",n),r=i;break;case"details":Nt("toggle",n),r=i;break;case"input":Tg(n,i),r=$f(n,i),Nt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=qt({},i,{value:void 0}),Nt("invalid",n);break;case"textarea":Ag(n,i),r=Qf(n,i),Nt("invalid",n);break;default:r=i}eh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?bv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&wv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&_l(n,l):typeof l=="number"&&_l(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(gl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",n):l!=null&&Wp(n,s,l,o))}switch(t){case"input":fc(n),bg(n,i,!1);break;case"textarea":fc(n),Rg(n);break;case"option":i.value!=null&&n.setAttribute("value",""+_s(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Yo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Yo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Au)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Pn(e),null;case 6:if(n&&e.stateNode!=null)$x(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(de(166));if(t=Gs(Rl.current),Gs(ar.current),Sc(e)){if(i=e.stateNode,t=e.memoizedProps,i[er]=e,(s=i.nodeValue!==t)&&(n=mi,n!==null))switch(n.tag){case 3:yc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&yc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[er]=e,e.stateNode=i}return Pn(e),null;case 13:if(Lt(Vt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ft&&fi!==null&&e.mode&1&&!(e.flags&128))hx(),la(),e.flags|=98560,s=!1;else if(s=Sc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(de(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(de(317));s[er]=e}else la(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Pn(e),s=!1}else Gi!==null&&(Uh(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Vt.current&1?pn===0&&(pn=3):bm())),e.updateQueue!==null&&(e.flags|=4),Pn(e),null);case 4:return ua(),Ah(n,e),n===null&&wl(e.stateNode.containerInfo),Pn(e),null;case 10:return cm(e.type._context),Pn(e),null;case 17:return Qn(e.type)&&Ru(),Pn(e),null;case 19:if(Lt(Vt),s=e.memoizedState,s===null)return Pn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ha(s,!1);else{if(pn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Uu(n),o!==null){for(e.flags|=128,Ha(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ct(Vt,Vt.current&1|2),e.child}n=n.sibling}s.tail!==null&&tn()>fa&&(e.flags|=128,i=!0,Ha(s,!1),e.lanes=4194304)}else{if(!i)if(n=Uu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ha(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ft)return Pn(e),null}else 2*tn()-s.renderingStartTime>fa&&t!==1073741824&&(e.flags|=128,i=!0,Ha(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=tn(),e.sibling=null,t=Vt.current,Ct(Vt,i?t&1|2:t&1),e):(Pn(e),null);case 22:case 23:return Tm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(Pn(e),e.subtreeFlags&6&&(e.flags|=8192)):Pn(e),null;case 24:return null;case 25:return null}throw Error(de(156,e.tag))}function uE(n,e){switch(sm(e),e.tag){case 1:return Qn(e.type)&&Ru(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ua(),Lt(Zn),Lt(Fn),pm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return hm(e),null;case 13:if(Lt(Vt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(de(340));la()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Lt(Vt),null;case 4:return ua(),null;case 10:return cm(e.type._context),null;case 22:case 23:return Tm(),null;case 24:return null;default:return null}}var wc=!1,Dn=!1,dE=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Go(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Zt(n,e,i)}else t.current=null}function Rh(n,e,t){try{t()}catch(i){Zt(n,e,i)}}var __=!1;function fE(n,e){if(dh=wu,n=ex(),im(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(fh={focusedElem:n,selectionRange:t},wu=!1,Ne=e;Ne!==null;)if(e=Ne,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ne=n;else for(;Ne!==null;){e=Ne;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var g=x.memoizedProps,_=x.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?g:zi(e.type,g),_);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(de(163))}}catch(M){Zt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ne=n;break}Ne=e.return}return x=__,__=!1,x}function cl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Rh(e,t,s)}r=r.next}while(r!==i)}}function md(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ch(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Kx(n){var e=n.alternate;e!==null&&(n.alternate=null,Kx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[er],delete e[bl],delete e[mh],delete e[q1],delete e[$1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Zx(n){return n.tag===5||n.tag===3||n.tag===4}function v_(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Zx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ph(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Au));else if(i!==4&&(n=n.child,n!==null))for(Ph(n,e,t),n=n.sibling;n!==null;)Ph(n,e,t),n=n.sibling}function Nh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Nh(n,e,t),n=n.sibling;n!==null;)Nh(n,e,t),n=n.sibling}var Sn=null,Hi=!1;function Vr(n,e,t){for(t=t.child;t!==null;)Qx(n,e,t),t=t.sibling}function Qx(n,e,t){if(or&&typeof or.onCommitFiberUnmount=="function")try{or.onCommitFiberUnmount(ad,t)}catch{}switch(t.tag){case 5:Dn||Go(t,e);case 6:var i=Sn,r=Hi;Sn=null,Vr(n,e,t),Sn=i,Hi=r,Sn!==null&&(Hi?(n=Sn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Sn.removeChild(t.stateNode));break;case 18:Sn!==null&&(Hi?(n=Sn,t=t.stateNode,n.nodeType===8?Yd(n.parentNode,t):n.nodeType===1&&Yd(n,t),Sl(n)):Yd(Sn,t.stateNode));break;case 4:i=Sn,r=Hi,Sn=t.stateNode.containerInfo,Hi=!0,Vr(n,e,t),Sn=i,Hi=r;break;case 0:case 11:case 14:case 15:if(!Dn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Rh(t,e,o),r=r.next}while(r!==i)}Vr(n,e,t);break;case 1:if(!Dn&&(Go(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Zt(t,e,a)}Vr(n,e,t);break;case 21:Vr(n,e,t);break;case 22:t.mode&1?(Dn=(i=Dn)||t.memoizedState!==null,Vr(n,e,t),Dn=i):Vr(n,e,t);break;default:Vr(n,e,t)}}function x_(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new dE),e.forEach(function(i){var r=SE.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Oi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Sn=a.stateNode,Hi=!1;break e;case 3:Sn=a.stateNode.containerInfo,Hi=!0;break e;case 4:Sn=a.stateNode.containerInfo,Hi=!0;break e}a=a.return}if(Sn===null)throw Error(de(160));Qx(s,o,r),Sn=null,Hi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Jx(e,n),e=e.sibling}function Jx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Oi(e,n),qi(n),i&4){try{cl(3,n,n.return),md(3,n)}catch(g){Zt(n,n.return,g)}try{cl(5,n,n.return)}catch(g){Zt(n,n.return,g)}}break;case 1:Oi(e,n),qi(n),i&512&&t!==null&&Go(t,t.return);break;case 5:if(Oi(e,n),qi(n),i&512&&t!==null&&Go(t,t.return),n.flags&32){var r=n.stateNode;try{_l(r,"")}catch(g){Zt(n,n.return,g)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Sv(r,s),th(a,o);var c=th(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?bv(r,h):u==="dangerouslySetInnerHTML"?wv(r,h):u==="children"?_l(r,h):Wp(r,u,h,c)}switch(a){case"input":Kf(r,s);break;case"textarea":Mv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Yo(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Yo(r,!!s.multiple,s.defaultValue,!0):Yo(r,!!s.multiple,s.multiple?[]:"",!1))}r[bl]=s}catch(g){Zt(n,n.return,g)}}break;case 6:if(Oi(e,n),qi(n),i&4){if(n.stateNode===null)throw Error(de(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(g){Zt(n,n.return,g)}}break;case 3:if(Oi(e,n),qi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Sl(e.containerInfo)}catch(g){Zt(n,n.return,g)}break;case 4:Oi(e,n),qi(n);break;case 13:Oi(e,n),qi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Em=tn())),i&4&&x_(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Dn=(c=Dn)||u,Oi(e,n),Dn=c):Oi(e,n),qi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ne=n,u=n.child;u!==null;){for(h=Ne=u;Ne!==null;){switch(d=Ne,p=d.child,d.tag){case 0:case 11:case 14:case 15:cl(4,d,d.return);break;case 1:Go(d,d.return);var x=d.stateNode;if(typeof x.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(g){Zt(i,t,g)}}break;case 5:Go(d,d.return);break;case 22:if(d.memoizedState!==null){S_(h);continue}}p!==null?(p.return=d,Ne=p):S_(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Tv("display",o))}catch(g){Zt(n,n.return,g)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(g){Zt(n,n.return,g)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Oi(e,n),qi(n),i&4&&x_(n);break;case 21:break;default:Oi(e,n),qi(n)}}function qi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Zx(t)){var i=t;break e}t=t.return}throw Error(de(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(_l(r,""),i.flags&=-33);var s=v_(n);Nh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=v_(n);Ph(n,a,o);break;default:throw Error(de(161))}}catch(l){Zt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function hE(n,e,t){Ne=n,ey(n)}function ey(n,e,t){for(var i=(n.mode&1)!==0;Ne!==null;){var r=Ne,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||wc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Dn;a=wc;var c=Dn;if(wc=o,(Dn=l)&&!c)for(Ne=r;Ne!==null;)o=Ne,l=o.child,o.tag===22&&o.memoizedState!==null?M_(r):l!==null?(l.return=o,Ne=l):M_(r);for(;s!==null;)Ne=s,ey(s),s=s.sibling;Ne=r,wc=a,Dn=c}y_(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ne=s):y_(n)}}function y_(n){for(;Ne!==null;){var e=Ne;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Dn||md(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Dn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:zi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&r_(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}r_(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&Sl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(de(163))}Dn||e.flags&512&&Ch(e)}catch(d){Zt(e,e.return,d)}}if(e===n){Ne=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ne=t;break}Ne=e.return}}function S_(n){for(;Ne!==null;){var e=Ne;if(e===n){Ne=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ne=t;break}Ne=e.return}}function M_(n){for(;Ne!==null;){var e=Ne;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{md(4,e)}catch(l){Zt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Zt(e,r,l)}}var s=e.return;try{Ch(e)}catch(l){Zt(e,s,l)}break;case 5:var o=e.return;try{Ch(e)}catch(l){Zt(e,o,l)}}}catch(l){Zt(e,e.return,l)}if(e===n){Ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ne=a;break}Ne=e.return}}var pE=Math.ceil,ku=kr.ReactCurrentDispatcher,Sm=kr.ReactCurrentOwner,Ni=kr.ReactCurrentBatchConfig,dt=0,xn=null,ln=null,wn=0,li=0,Vo=bs(0),pn=0,Ll=null,to=0,gd=0,Mm=0,ul=null,Yn=null,Em=0,fa=1/0,yr=null,Bu=!1,Lh=null,fs=null,Tc=!1,ts=null,zu=0,dl=0,Dh=null,ou=-1,au=0;function Hn(){return dt&6?tn():ou!==-1?ou:ou=tn()}function hs(n){return n.mode&1?dt&2&&wn!==0?wn&-wn:Z1.transition!==null?(au===0&&(au=kv()),au):(n=Et,n!==0||(n=window.event,n=n===void 0?16:jv(n.type)),n):1}function Xi(n,e,t,i){if(50<dl)throw dl=0,Dh=null,Error(de(185));$l(n,t,i),(!(dt&2)||n!==xn)&&(n===xn&&(!(dt&2)&&(gd|=t),pn===4&&Qr(n,wn)),Jn(n,i),t===1&&dt===0&&!(e.mode&1)&&(fa=tn()+500,fd&&As()))}function Jn(n,e){var t=n.callbackNode;ZM(n,e);var i=Eu(n,n===xn?wn:0);if(i===0)t!==null&&Ng(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Ng(t),e===1)n.tag===0?K1(E_.bind(null,n)):ux(E_.bind(null,n)),X1(function(){!(dt&6)&&As()}),t=null;else{switch(Bv(i)){case 1:t=$p;break;case 4:t=Ov;break;case 16:t=Mu;break;case 536870912:t=Fv;break;default:t=Mu}t=ly(t,ty.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ty(n,e){if(ou=-1,au=0,dt&6)throw Error(de(327));var t=n.callbackNode;if(Qo()&&n.callbackNode!==t)return null;var i=Eu(n,n===xn?wn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Hu(n,i);else{e=i;var r=dt;dt|=2;var s=iy();(xn!==n||wn!==e)&&(yr=null,fa=tn()+500,Ws(n,e));do try{_E();break}catch(a){ny(n,a)}while(!0);lm(),ku.current=s,dt=r,ln!==null?e=0:(xn=null,wn=0,e=pn)}if(e!==0){if(e===2&&(r=oh(n),r!==0&&(i=r,e=Ih(n,r))),e===1)throw t=Ll,Ws(n,0),Qr(n,i),Jn(n,tn()),t;if(e===6)Qr(n,i);else{if(r=n.current.alternate,!(i&30)&&!mE(r)&&(e=Hu(n,i),e===2&&(s=oh(n),s!==0&&(i=s,e=Ih(n,s))),e===1))throw t=Ll,Ws(n,0),Qr(n,i),Jn(n,tn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(de(345));case 2:ks(n,Yn,yr);break;case 3:if(Qr(n,i),(i&130023424)===i&&(e=Em+500-tn(),10<e)){if(Eu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Hn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=ph(ks.bind(null,n,Yn,yr),e);break}ks(n,Yn,yr);break;case 4:if(Qr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-ji(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=tn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*pE(i/1960))-i,10<i){n.timeoutHandle=ph(ks.bind(null,n,Yn,yr),i);break}ks(n,Yn,yr);break;case 5:ks(n,Yn,yr);break;default:throw Error(de(329))}}}return Jn(n,tn()),n.callbackNode===t?ty.bind(null,n):null}function Ih(n,e){var t=ul;return n.current.memoizedState.isDehydrated&&(Ws(n,e).flags|=256),n=Hu(n,e),n!==2&&(e=Yn,Yn=t,e!==null&&Uh(e)),n}function Uh(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function mE(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Yi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qr(n,e){for(e&=~Mm,e&=~gd,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-ji(e),i=1<<t;n[t]=-1,e&=~i}}function E_(n){if(dt&6)throw Error(de(327));Qo();var e=Eu(n,0);if(!(e&1))return Jn(n,tn()),null;var t=Hu(n,e);if(n.tag!==0&&t===2){var i=oh(n);i!==0&&(e=i,t=Ih(n,i))}if(t===1)throw t=Ll,Ws(n,0),Qr(n,e),Jn(n,tn()),t;if(t===6)throw Error(de(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ks(n,Yn,yr),Jn(n,tn()),null}function wm(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(fa=tn()+500,fd&&As())}}function no(n){ts!==null&&ts.tag===0&&!(dt&6)&&Qo();var e=dt;dt|=1;var t=Ni.transition,i=Et;try{if(Ni.transition=null,Et=1,n)return n()}finally{Et=i,Ni.transition=t,dt=e,!(dt&6)&&As()}}function Tm(){li=Vo.current,Lt(Vo)}function Ws(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,j1(t)),ln!==null)for(t=ln.return;t!==null;){var i=t;switch(sm(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ru();break;case 3:ua(),Lt(Zn),Lt(Fn),pm();break;case 5:hm(i);break;case 4:ua();break;case 13:Lt(Vt);break;case 19:Lt(Vt);break;case 10:cm(i.type._context);break;case 22:case 23:Tm()}t=t.return}if(xn=n,ln=n=ps(n.current,null),wn=li=e,pn=0,Ll=null,Mm=gd=to=0,Yn=ul=null,Hs!==null){for(e=0;e<Hs.length;e++)if(t=Hs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Hs=null}return n}function ny(n,e){do{var t=ln;try{if(lm(),iu.current=Fu,Ou){for(var i=Yt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ou=!1}if(eo=0,vn=hn=Yt=null,ll=!1,Cl=0,Sm.current=null,t===null||t.return===null){pn=1,Ll=e,ln=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=wn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=u_(o);if(p!==null){p.flags&=-257,d_(p,o,a,s,e),p.mode&1&&c_(s,c,e),e=p,l=c;var x=e.updateQueue;if(x===null){var g=new Set;g.add(l),e.updateQueue=g}else x.add(l);break e}else{if(!(e&1)){c_(s,c,e),bm();break e}l=Error(de(426))}}else if(Ft&&a.mode&1){var _=u_(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),d_(_,o,a,s,e),om(da(l,a));break e}}s=l=da(l,a),pn!==4&&(pn=2),ul===null?ul=[s]:ul.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Bx(s,l,e);i_(s,f);break e;case 1:a=l;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(fs===null||!fs.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=zx(s,a,e);i_(s,M);break e}}s=s.return}while(s!==null)}sy(t)}catch(w){e=w,ln===t&&t!==null&&(ln=t=t.return);continue}break}while(!0)}function iy(){var n=ku.current;return ku.current=Fu,n===null?Fu:n}function bm(){(pn===0||pn===3||pn===2)&&(pn=4),xn===null||!(to&268435455)&&!(gd&268435455)||Qr(xn,wn)}function Hu(n,e){var t=dt;dt|=2;var i=iy();(xn!==n||wn!==e)&&(yr=null,Ws(n,e));do try{gE();break}catch(r){ny(n,r)}while(!0);if(lm(),dt=t,ku.current=i,ln!==null)throw Error(de(261));return xn=null,wn=0,pn}function gE(){for(;ln!==null;)ry(ln)}function _E(){for(;ln!==null&&!GM();)ry(ln)}function ry(n){var e=ay(n.alternate,n,li);n.memoizedProps=n.pendingProps,e===null?sy(n):ln=e,Sm.current=null}function sy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=uE(t,e),t!==null){t.flags&=32767,ln=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{pn=6,ln=null;return}}else if(t=cE(t,e,li),t!==null){ln=t;return}if(e=e.sibling,e!==null){ln=e;return}ln=e=n}while(e!==null);pn===0&&(pn=5)}function ks(n,e,t){var i=Et,r=Ni.transition;try{Ni.transition=null,Et=1,vE(n,e,t,i)}finally{Ni.transition=r,Et=i}return null}function vE(n,e,t,i){do Qo();while(ts!==null);if(dt&6)throw Error(de(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(de(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(QM(n,s),n===xn&&(ln=xn=null,wn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Tc||(Tc=!0,ly(Mu,function(){return Qo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ni.transition,Ni.transition=null;var o=Et;Et=1;var a=dt;dt|=4,Sm.current=null,fE(n,t),Jx(t,n),k1(fh),wu=!!dh,fh=dh=null,n.current=t,hE(t),VM(),dt=a,Et=o,Ni.transition=s}else n.current=t;if(Tc&&(Tc=!1,ts=n,zu=r),s=n.pendingLanes,s===0&&(fs=null),XM(t.stateNode),Jn(n,tn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Bu)throw Bu=!1,n=Lh,Lh=null,n;return zu&1&&n.tag!==0&&Qo(),s=n.pendingLanes,s&1?n===Dh?dl++:(dl=0,Dh=n):dl=0,As(),null}function Qo(){if(ts!==null){var n=Bv(zu),e=Ni.transition,t=Et;try{if(Ni.transition=null,Et=16>n?16:n,ts===null)var i=!1;else{if(n=ts,ts=null,zu=0,dt&6)throw Error(de(331));var r=dt;for(dt|=4,Ne=n.current;Ne!==null;){var s=Ne,o=s.child;if(Ne.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ne=c;Ne!==null;){var u=Ne;switch(u.tag){case 0:case 11:case 15:cl(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ne=h;else for(;Ne!==null;){u=Ne;var d=u.sibling,p=u.return;if(Kx(u),u===c){Ne=null;break}if(d!==null){d.return=p,Ne=d;break}Ne=p}}}var x=s.alternate;if(x!==null){var g=x.child;if(g!==null){x.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}Ne=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ne=o;else e:for(;Ne!==null;){if(s=Ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:cl(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ne=f;break e}Ne=s.return}}var m=n.current;for(Ne=m;Ne!==null;){o=Ne;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Ne=S;else e:for(o=m;Ne!==null;){if(a=Ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:md(9,a)}}catch(w){Zt(a,a.return,w)}if(a===o){Ne=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ne=M;break e}Ne=a.return}}if(dt=r,As(),or&&typeof or.onPostCommitFiberRoot=="function")try{or.onPostCommitFiberRoot(ad,n)}catch{}i=!0}return i}finally{Et=t,Ni.transition=e}}return!1}function w_(n,e,t){e=da(t,e),e=Bx(n,e,1),n=ds(n,e,1),e=Hn(),n!==null&&($l(n,1,e),Jn(n,e))}function Zt(n,e,t){if(n.tag===3)w_(n,n,t);else for(;e!==null;){if(e.tag===3){w_(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(fs===null||!fs.has(i))){n=da(t,n),n=zx(e,n,1),e=ds(e,n,1),n=Hn(),e!==null&&($l(e,1,n),Jn(e,n));break}}e=e.return}}function xE(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Hn(),n.pingedLanes|=n.suspendedLanes&t,xn===n&&(wn&t)===t&&(pn===4||pn===3&&(wn&130023424)===wn&&500>tn()-Em?Ws(n,0):Mm|=t),Jn(n,e)}function oy(n,e){e===0&&(n.mode&1?(e=mc,mc<<=1,!(mc&130023424)&&(mc=4194304)):e=1);var t=Hn();n=Ir(n,e),n!==null&&($l(n,e,t),Jn(n,t))}function yE(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),oy(n,t)}function SE(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(de(314))}i!==null&&i.delete(e),oy(n,t)}var ay;ay=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Zn.current)$n=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return $n=!1,lE(n,e,t);$n=!!(n.flags&131072)}else $n=!1,Ft&&e.flags&1048576&&dx(e,Nu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;su(n,e),n=e.pendingProps;var r=aa(e,Fn.current);Zo(e,t),r=gm(null,e,i,n,r,t);var s=_m();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(i)?(s=!0,Cu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,dm(e),r.updater=pd,e.stateNode=r,r._reactInternals=e,Sh(e,i,n,t),e=wh(null,e,i,!0,s,t)):(e.tag=0,Ft&&s&&rm(e),zn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(su(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=EE(i),n=zi(i,n),r){case 0:e=Eh(null,e,i,n,t);break e;case 1:e=p_(null,e,i,n,t);break e;case 11:e=f_(null,e,i,n,t);break e;case 14:e=h_(null,e,i,zi(i.type,n),t);break e}throw Error(de(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Eh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),p_(n,e,i,r,t);case 3:e:{if(Wx(e),n===null)throw Error(de(387));i=e.pendingProps,s=e.memoizedState,r=s.element,_x(n,e),Iu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=da(Error(de(423)),e),e=m_(n,e,i,t,r);break e}else if(i!==r){r=da(Error(de(424)),e),e=m_(n,e,i,t,r);break e}else for(fi=us(e.stateNode.containerInfo.firstChild),mi=e,Ft=!0,Gi=null,t=mx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(la(),i===r){e=Ur(n,e,t);break e}zn(n,e,i,t)}e=e.child}return e;case 5:return vx(e),n===null&&vh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,hh(i,r)?o=null:s!==null&&hh(i,s)&&(e.flags|=32),Vx(n,e),zn(n,e,o,t),e.child;case 6:return n===null&&vh(e),null;case 13:return jx(n,e,t);case 4:return fm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ca(e,null,i,t):zn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),f_(n,e,i,r,t);case 7:return zn(n,e,e.pendingProps,t),e.child;case 8:return zn(n,e,e.pendingProps.children,t),e.child;case 12:return zn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ct(Lu,i._currentValue),i._currentValue=o,s!==null)if(Yi(s.value,o)){if(s.children===r.children&&!Zn.current){e=Ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Cr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),xh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(de(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),xh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}zn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zo(e,t),r=Li(r),i=i(r),e.flags|=1,zn(n,e,i,t),e.child;case 14:return i=e.type,r=zi(i,e.pendingProps),r=zi(i.type,r),h_(n,e,i,r,t);case 15:return Hx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),su(n,e),e.tag=1,Qn(i)?(n=!0,Cu(e)):n=!1,Zo(e,t),kx(e,i,r),Sh(e,i,r,t),wh(null,e,i,!0,n,t);case 19:return Xx(n,e,t);case 22:return Gx(n,e,t)}throw Error(de(156,e.tag))};function ly(n,e){return Uv(n,e)}function ME(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ri(n,e,t,i){return new ME(n,e,t,i)}function Am(n){return n=n.prototype,!(!n||!n.isReactComponent)}function EE(n){if(typeof n=="function")return Am(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Xp)return 11;if(n===Yp)return 14}return 2}function ps(n,e){var t=n.alternate;return t===null?(t=Ri(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function lu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Am(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Do:return js(t.children,r,s,e);case jp:o=8,r|=8;break;case jf:return n=Ri(12,t,e,r|2),n.elementType=jf,n.lanes=s,n;case Xf:return n=Ri(13,t,e,r),n.elementType=Xf,n.lanes=s,n;case Yf:return n=Ri(19,t,e,r),n.elementType=Yf,n.lanes=s,n;case vv:return _d(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case gv:o=10;break e;case _v:o=9;break e;case Xp:o=11;break e;case Yp:o=14;break e;case $r:o=16,i=null;break e}throw Error(de(130,n==null?n:typeof n,""))}return e=Ri(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function js(n,e,t,i){return n=Ri(7,n,i,e),n.lanes=t,n}function _d(n,e,t,i){return n=Ri(22,n,i,e),n.elementType=vv,n.lanes=t,n.stateNode={isHidden:!1},n}function tf(n,e,t){return n=Ri(6,n,null,e),n.lanes=t,n}function nf(n,e,t){return e=Ri(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function wE(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Od(0),this.expirationTimes=Od(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Od(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Rm(n,e,t,i,r,s,o,a,l){return n=new wE(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ri(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},dm(s),n}function TE(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function cy(n){if(!n)return vs;n=n._reactInternals;e:{if(ao(n)!==n||n.tag!==1)throw Error(de(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(de(171))}if(n.tag===1){var t=n.type;if(Qn(t))return cx(n,t,e)}return e}function uy(n,e,t,i,r,s,o,a,l){return n=Rm(t,i,!0,n,r,s,o,a,l),n.context=cy(null),t=n.current,i=Hn(),r=hs(t),s=Cr(i,r),s.callback=e??null,ds(t,s,r),n.current.lanes=r,$l(n,r,i),Jn(n,i),n}function vd(n,e,t,i){var r=e.current,s=Hn(),o=hs(r);return t=cy(t),e.context===null?e.context=t:e.pendingContext=t,e=Cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ds(r,e,o),n!==null&&(Xi(n,r,o,s),nu(n,r,o)),o}function Gu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function T_(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Cm(n,e){T_(n,e),(n=n.alternate)&&T_(n,e)}function bE(){return null}var dy=typeof reportError=="function"?reportError:function(n){console.error(n)};function Pm(n){this._internalRoot=n}xd.prototype.render=Pm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(de(409));vd(n,e,null,null)};xd.prototype.unmount=Pm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;no(function(){vd(null,n,null,null)}),e[Dr]=null}};function xd(n){this._internalRoot=n}xd.prototype.unstable_scheduleHydration=function(n){if(n){var e=Gv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Zr.length&&e!==0&&e<Zr[t].priority;t++);Zr.splice(t,0,n),t===0&&Wv(n)}};function Nm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function b_(){}function AE(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Gu(o);s.call(c)}}var o=uy(e,i,n,0,null,!1,!1,"",b_);return n._reactRootContainer=o,n[Dr]=o.current,wl(n.nodeType===8?n.parentNode:n),no(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Gu(l);a.call(c)}}var l=Rm(n,0,!1,null,null,!1,!1,"",b_);return n._reactRootContainer=l,n[Dr]=l.current,wl(n.nodeType===8?n.parentNode:n),no(function(){vd(e,l,t,i)}),l}function Sd(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Gu(o);a.call(l)}}vd(e,o,n,r)}else o=AE(t,e,n,r,i);return Gu(o)}zv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Za(e.pendingLanes);t!==0&&(Kp(e,t|1),Jn(e,tn()),!(dt&6)&&(fa=tn()+500,As()))}break;case 13:no(function(){var i=Ir(n,1);if(i!==null){var r=Hn();Xi(i,n,1,r)}}),Cm(n,1)}};Zp=function(n){if(n.tag===13){var e=Ir(n,134217728);if(e!==null){var t=Hn();Xi(e,n,134217728,t)}Cm(n,134217728)}};Hv=function(n){if(n.tag===13){var e=hs(n),t=Ir(n,e);if(t!==null){var i=Hn();Xi(t,n,e,i)}Cm(n,e)}};Gv=function(){return Et};Vv=function(n,e){var t=Et;try{return Et=n,e()}finally{Et=t}};ih=function(n,e,t){switch(e){case"input":if(Kf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=dd(i);if(!r)throw Error(de(90));yv(i),Kf(i,r)}}}break;case"textarea":Mv(n,t);break;case"select":e=t.value,e!=null&&Yo(n,!!t.multiple,e,!1)}};Cv=wm;Pv=no;var RE={usingClientEntryPoint:!1,Events:[Zl,Fo,dd,Av,Rv,wm]},Ga={findFiberByHostInstance:zs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},CE={bundleType:Ga.bundleType,version:Ga.version,rendererPackageName:Ga.rendererPackageName,rendererConfig:Ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Dv(n),n===null?null:n.stateNode},findFiberByHostInstance:Ga.findFiberByHostInstance||bE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bc.isDisabled&&bc.supportsFiber)try{ad=bc.inject(CE),or=bc}catch{}}yi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=RE;yi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Nm(e))throw Error(de(200));return TE(n,e,null,t)};yi.createRoot=function(n,e){if(!Nm(n))throw Error(de(299));var t=!1,i="",r=dy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Rm(n,1,!1,null,null,t,!1,i,r),n[Dr]=e.current,wl(n.nodeType===8?n.parentNode:n),new Pm(e)};yi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(de(188)):(n=Object.keys(n).join(","),Error(de(268,n)));return n=Dv(e),n=n===null?null:n.stateNode,n};yi.flushSync=function(n){return no(n)};yi.hydrate=function(n,e,t){if(!yd(e))throw Error(de(200));return Sd(null,n,e,!0,t)};yi.hydrateRoot=function(n,e,t){if(!Nm(n))throw Error(de(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=dy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=uy(e,null,n,1,t??null,r,!1,s,o),n[Dr]=e.current,wl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new xd(e)};yi.render=function(n,e,t){if(!yd(e))throw Error(de(200));return Sd(null,n,e,!1,t)};yi.unmountComponentAtNode=function(n){if(!yd(n))throw Error(de(40));return n._reactRootContainer?(no(function(){Sd(null,null,n,!1,function(){n._reactRootContainer=null,n[Dr]=null})}),!0):!1};yi.unstable_batchedUpdates=wm;yi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!yd(t))throw Error(de(200));if(n==null||n._reactInternals===void 0)throw Error(de(38));return Sd(n,e,t,!1,i)};yi.version="18.3.1-next-f1338f8080-20240426";function fy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fy)}catch(n){console.error(n)}}fy(),fv.exports=yi;var PE=fv.exports,A_=PE;Vf.createRoot=A_.createRoot,Vf.hydrateRoot=A_.hydrateRoot;function Sr(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function hy(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var gi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Dl={duration:.5,overwrite:!1,delay:0},Lm,Tn,kt,Ci=1e8,Tt=1/Ci,Oh=Math.PI*2,NE=Oh/4,LE=0,py=Math.sqrt,DE=Math.cos,IE=Math.sin,yn=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},Or=function(e){return typeof e=="number"},Dm=function(e){return typeof e>"u"},cr=function(e){return typeof e=="object"},ei=function(e){return e!==!1},Im=function(){return typeof window<"u"},Ac=function(e){return Qt(e)||yn(e)},my=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Un=Array.isArray,UE=/random\([^)]+\)/g,OE=/,\s*/g,R_=/(?:-?\.?\d|\.)+/gi,gy=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,rf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,_y=/[+-]=-?[.\d]+/,FE=/[^,'"\[\]\s]+/gi,kE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Wt,Qi,Fh,Um,vi={},Vu={},vy,xy=function(e){return(Vu=ha(e,vi))&&si},Om=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Il=function(e,t){return!t&&console.warn(e)},yy=function(e,t){return e&&(vi[e]=t)&&Vu&&(Vu[e]=t)||vi},Ul=function(){return 0},BE={suppressEvents:!0,isStart:!0,kill:!1},cu={suppressEvents:!0,kill:!1},zE={suppressEvents:!0},Fm={},ms=[],kh={},Sy,ci={},sf={},C_=30,uu=[],km="",Bm=function(e){var t=e[0],i,r;if(cr(t)||Qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=uu.length;r--&&!uu[r].targetTest(t););i=uu[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Vy(e[r],i)))||e.splice(r,1);return e},Xs=function(e){return e._gsap||Bm(Pi(e))[0]._gsap},My=function(e,t,i){return(i=e[t])&&Qt(i)?e[t]():Dm(i)&&e.getAttribute&&e.getAttribute(t)||i},ti=function(e,t){return(e=e.split(",")).forEach(t)||e},en=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},Jo=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},HE=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Wu=function(){var e=ms.length,t=ms.slice(0),i,r;for(kh={},ms.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},zm=function(e){return!!(e._initted||e._startAt||e.add)},Ey=function(e,t,i,r){ms.length&&!Tn&&Wu(),e.render(t,i,!!(Tn&&t<0&&zm(e))),ms.length&&!Tn&&Wu()},wy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(FE).length<2?t:yn(e)?e.trim():e},Ty=function(e){return e},xi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},GE=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},ha=function(e,t){for(var i in t)e[i]=t[i];return e},P_=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=cr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},ju=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},fl=function(e){var t=e.parent||Wt,i=e.keyframes?GE(Un(e.keyframes)):xi;if(ei(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},VE=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},by=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Md=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},xs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ys=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},WE=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Bh=function(e,t,i,r){return e._startAt&&(Tn?e._startAt.revert(cu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},jE=function n(e){return!e||e._ts&&n(e.parent)},N_=function(e){return e._repeat?pa(e._tTime,e=e.duration()+e._rDelay)*e:0},pa=function(e,t){var i=Math.floor(e=Gt(e/t));return e&&i===e?i-1:i},Xu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ed=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},wd=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Gt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ed(e),i._dirty||Ys(i,e)),e},Ay=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Xu(e.rawTime(),t),(!t._dur||Jl(0,t.totalDuration(),i)-t._tTime>Tt)&&t.render(i,!0)),Ys(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Tt}},tr=function(e,t,i,r){return t.parent&&xs(t),t._start=Gt((Or(i)?i:!i&&Yu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Wt?wi(e,i,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),by(e,t,"_first","_last",e._sort?"_start":0),Yu(t)||(e._recent=t),r||Ay(e,t),e._ts<0&&wd(e,e._tTime),e},Ry=function(e,t){return(vi.ScrollTrigger||Om("scrollTrigger",t))&&vi.ScrollTrigger.create(t,e)},Cy=function(e,t,i,r,s){if(Gm(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Tn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Sy!==ui.frame)return ms.push(e),e._lazy=[s,r],1},XE=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Yu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},YE=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&XE(e)&&!(!e._initted&&Yu(e))||(e._ts<0||e._dp._ts<0)&&!Yu(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=Jl(0,e._tDur,t),u=pa(l,a),e._yoyo&&u&1&&(o=1-o),u!==pa(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Tn||r||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&Cy(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?Tt:0),i||(i=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Bh(e,t,i,!0),e._onUpdate&&!i&&hi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&hi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&xs(e,1),!i&&!Tn&&(hi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},qE=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ma=function(e,t,i,r){var s=e._repeat,o=Gt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Gt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&wd(e,e._tTime=e._tDur*a),e.parent&&Ed(e),i||Ys(e.parent,e),e},L_=function(e){return e instanceof qn?Ys(e):ma(e,e._dur)},$E={_start:0,endTime:Ul,totalDuration:Ul},wi=function n(e,t,i){var r=e.labels,s=e._recent||$E,o=e.duration()>=Ci?s.endTime(!1):e._dur,a,l,c;return yn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Un(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},hl=function(e,t,i){var r=Or(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ei(l.vars.inherit)&&l.parent;o.immediateRender=ei(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new an(t[0],o,t[s+1])},Rs=function(e,t){return e||e===0?t(e):t},Jl=function(e,t,i){return i<e?e:i>t?t:i},In=function(e,t){return!yn(e)||!(t=kE.exec(e))?"":t[1]},KE=function(e,t,i){return Rs(i,function(r){return Jl(e,t,r)})},zh=[].slice,Py=function(e,t){return e&&cr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&cr(e[0]))&&!e.nodeType&&e!==Qi},ZE=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return yn(r)&&!t||Py(r,1)?(s=i).push.apply(s,Pi(r)):i.push(r)})||i},Pi=function(e,t,i){return kt&&!t&&kt.selector?kt.selector(e):yn(e)&&!i&&(Fh||!ga())?zh.call((t||Um).querySelectorAll(e),0):Un(e)?ZE(e,i):Py(e)?zh.call(e,0):e?[e]:[]},Hh=function(e){return e=Pi(e)[0]||Il("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Pi(t,i.querySelectorAll?i:i===e?Il("Invalid scope")||Um.createElement("div"):e)}},Ny=function(e){return e.sort(function(){return .5-Math.random()})},Ly=function(e){if(Qt(e))return e;var t=cr(e)?e:{each:e},i=qs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,h=r;return yn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],h=r[1]),function(d,p,x){var g=(x||t).length,_=o[g],f,m,S,M,w,T,v,E,C;if(!_){if(C=t.grid==="auto"?0:(t.grid||[1,Ci])[1],!C){for(v=-Ci;v<(v=x[C++].getBoundingClientRect().left)&&C<g;);C<g&&C--}for(_=o[g]=[],f=l?Math.min(C,g)*u-.5:r%C,m=C===Ci?0:l?g*h/C-.5:r/C|0,v=0,E=Ci,T=0;T<g;T++)S=T%C-f,M=m-(T/C|0),_[T]=w=c?Math.abs(c==="y"?M:S):py(S*S+M*M),w>v&&(v=w),w<E&&(E=w);r==="random"&&Ny(_),_.max=v-E,_.min=E,_.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(C>g?g-1:c?c==="y"?g/C:C:Math.max(C,g/C))||0)*(r==="edges"?-1:1),_.b=g<0?s-g:s,_.u=In(t.amount||t.each)||0,i=i&&g<0?uw(i):i}return g=(_[d]-_.min)/_.max||0,Gt(_.b+(i?i(g):g)*_.v)+_.u}},Gh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Gt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Or(i)?0:In(i))}},Dy=function(e,t){var i=Un(e),r,s;return!i&&cr(e)&&(r=i=e.radius||Ci,e.values?(e=Pi(e.values),(s=!Or(e[0]))&&(r*=r)):e=Gh(e.increment)),Rs(t,i?Qt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ci,u=0,h=e.length,d,p;h--;)s?(d=e[h].x-a,p=e[h].y-l,d=d*d+p*p):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!r||c<=r?e[u]:o,s||u===o||Or(o)?u:u+In(o)}:Gh(e))},Iy=function(e,t,i,r){return Rs(Un(e)?!t:i===!0?!!(i=0):!r,function(){return Un(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},QE=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},JE=function(e,t){return function(i){return e(parseFloat(i))+(t||In(i))}},ew=function(e,t,i){return Oy(e,t,0,1,i)},Uy=function(e,t,i){return Rs(i,function(r){return e[~~t(r)]})},tw=function n(e,t,i){var r=t-e;return Un(e)?Uy(e,n(0,e.length),t):Rs(i,function(s){return(r+(s-e)%r)%r+e})},nw=function n(e,t,i){var r=t-e,s=r*2;return Un(e)?Uy(e,n(0,e.length-1),t):Rs(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Ol=function(e){return e.replace(UE,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(OE);return Iy(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Oy=function(e,t,i,r,s){var o=t-e,a=r-i;return Rs(s,function(l){return i+((l-e)/o*a||0)})},iw=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var o=yn(e),a={},l,c,u,h,d;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(Un(e)&&!Un(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(n(e[c-1],e[c]));h--,s=function(x){x*=h;var g=Math.min(d,~~x);return u[g](x-g)},i=t}else r||(e=ha(Un(e)?[]:{},e));if(!u){for(l in t)Hm.call(a,e,l,"get",t[l]);s=function(x){return jm(x,a)||(o?e.p:e)}}}return Rs(i,s)},D_=function(e,t,i){var r=e.labels,s=Ci,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},hi=function(e,t,i){var r=e.vars,s=r[t],o=kt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&ms.length&&Wu(),a&&(kt=a),u=l?s.apply(c,l):s.call(c),kt=o,u},Ja=function(e){return xs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Tn),e.progress()<1&&hi(e,"onInterrupt"),e},jo,Fy=[],ky=function(e){if(e)if(e=!e.name&&e.default||e,Im()||e.headless){var t=e.name,i=Qt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Ul,render:jm,add:Hm,kill:yw,modifier:xw,rawVars:0},o={targetTest:0,get:0,getSetter:Wm,aliases:{},register:0};if(ga(),e!==r){if(ci[t])return;xi(r,xi(ju(e,s),o)),ha(r.prototype,ha(s,ju(e,o))),ci[r.prop=t]=r,e.targetTest&&(uu.push(r),Fm[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}yy(t,r),e.register&&e.register(si,r,ni)}else Fy.push(e)},At=255,el={aqua:[0,At,At],lime:[0,At,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,At],navy:[0,0,128],white:[At,At,At],olive:[128,128,0],yellow:[At,At,0],orange:[At,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[At,0,0],pink:[At,192,203],cyan:[0,At,At],transparent:[At,At,At,0]},of=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*At+.5|0},By=function(e,t,i){var r=e?Or(e)?[e>>16,e>>8&At,e&At]:0:el.black,s,o,a,l,c,u,h,d,p,x;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),el[e])r=el[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&At,r&At,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&At,e&At]}else if(e.substr(0,3)==="hsl"){if(r=x=e.match(R_),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=of(l+1/3,s,o),r[1]=of(l,s,o),r[2]=of(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(gy),i&&r.length<4&&(r[3]=1),r}else r=e.match(R_)||el.transparent;r=r.map(Number)}return t&&!x&&(s=r[0]/At,o=r[1]/At,a=r[2]/At,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(p=h-d,c=u>.5?p/(2-h-d):p/(h+d),l=h===s?(o-a)/p+(o<a?6:0):h===o?(a-s)/p+2:(s-o)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},zy=function(e){var t=[],i=[],r=-1;return e.split(gs).forEach(function(s){var o=s.match(Wo)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},I_=function(e,t,i){var r="",s=(e+r).match(gs),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=By(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=zy(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(gs,"1").split(Wo),h=c.length-1;a<h;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(gs),h=c.length-1;a<h;a++)r+=c[a]+s[a];return r+c[h]},gs=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in el)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),rw=/hsl[a]?\(/,Hy=function(e){var t=e.join(" "),i;if(gs.lastIndex=0,gs.test(t))return i=rw.test(t),e[1]=I_(e[1],i),e[0]=I_(e[0],i,zy(e[1])),!0},Fl,ui=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,h,d,p,x=function g(_){var f=n()-r,m=_===!0,S,M,w,T;if((f>e||f<0)&&(i+=f-t),r+=f,w=r-i,S=w-o,(S>0||m)&&(T=++h.frame,d=w-h.time*1e3,h.time=w=w/1e3,o+=S+(S>=s?0:s-S),M=1),m||(l=c(g)),M)for(p=0;p<a.length;p++)a[p](w,d,T,_)};return h={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(_){return d/(1e3/(_||60))},wake:function(){vy&&(!Fh&&Im()&&(Qi=Fh=window,Um=Qi.document||{},vi.gsap=si,(Qi.gsapVersions||(Qi.gsapVersions=[])).push(si.version),xy(Vu||Qi.GreenSockGlobals||!Qi.gsap&&Qi||{}),Fy.forEach(ky)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(_){return setTimeout(_,o-h.time*1e3+1|0)},Fl=1,x(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Fl=0,c=Ul},lagSmoothing:function(_,f){e=_||1/0,t=Math.min(f||33,e)},fps:function(_){s=1e3/(_||240),o=h.time*1e3+s},add:function(_,f,m){var S=f?function(M,w,T,v){_(M,w,T,v),h.remove(S)}:_;return h.remove(_),a[m?"unshift":"push"](S),ga(),S},remove:function(_,f){~(f=a.indexOf(_))&&a.splice(f,1)&&p>=f&&p--},_listeners:a},h}(),ga=function(){return!Fl&&ui.wake()},at={},sw=/^[\d.\-M][\d.\-,\s]/,ow=/["']/g,aw=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(ow,"").trim():+c,r=l.substr(a+1).trim();return t},lw=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},cw=function(e){var t=(e+"").split("("),i=at[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[aw(t[1])]:lw(e).split(",").map(wy)):at._CE&&sw.test(e)?at._CE("",e):i},uw=function(e){return function(t){return 1-e(1-t)}},qs=function(e,t){return e&&(Qt(e)?e:at[e]||cw(e))||t},lo=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return ti(e,function(a){at[a]=vi[a]=s,at[o=a.toLowerCase()]=i;for(var l in s)at[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=at[a+"."+l]=s[l]}),s},Gy=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},af=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/Oh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*IE((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Gy(a);return s=Oh/s,l.config=function(c,u){return n(e,c,u)},l},lf=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:Gy(i);return r.config=function(s){return n(e,s)},r};ti("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;lo(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});at.Linear.easeNone=at.none=at.Linear.easeIn;lo("Elastic",af("in"),af("out"),af());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};lo("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);lo("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});lo("Circ",function(n){return-(py(1-n*n)-1)});lo("Sine",function(n){return n===1?1:-DE(n*NE)+1});lo("Back",lf("in"),lf("out"),lf());at.SteppedEase=at.steps=vi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-Tt;return function(a){return((r*Jl(0,o,a)|0)+s)*i}}};Dl.ease=at["quad.out"];ti("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return km+=n+","+n+"Params,"});var Vy=function(e,t){this.id=LE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:My,this.set=t?t.getSetter:Wm},kl=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ma(this,+t.duration,1,1),this.data=t.data,kt&&(this._ctx=kt,kt.data.push(this)),Fl||ui.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ma(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(ga(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(wd(this,i),!s._dp||s.parent||Ay(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&tr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Ey(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+N_(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+N_(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?pa(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Xu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Tt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Jl(-Math.abs(this._delay),a,s),r!==!1),Ed(this),WE(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ga(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Tt,o;if(s)for(this._tTime-=Tt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+Tt){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Gt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&tr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(ei(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Xu(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=zE);var r=Tn;return Tn=i,zm(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Tn=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,L_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,L_(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(wi(this,i),ei(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,ei(r)),this._dur||(this._zTime=-Tt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-Tt)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=Qt(i)?i:Ty,l=function(){var u=r.then;r.then=null,s&&s(),Qt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ja(this)},n}();xi(kl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var qn=function(n){hy(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=ei(i.sortChildren),Wt&&tr(i.parent||Wt,Sr(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Ry(Sr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return hl(0,arguments,this),this},t.from=function(r,s,o){return hl(1,arguments,this),this},t.fromTo=function(r,s,o,a){return hl(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,fl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(r,s,wi(this,o),1),this},t.call=function(r,s,o){return tr(this,an.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new an(r,o,wi(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,fl(o).immediateRender=ei(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,h){return a.startAt=o,fl(a).immediateRender=ei(a.immediateRender),this.staggerTo(r,s,a,l,c,u,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Gt(r),h=this._zTime<0!=r<0&&(this._initted||!c),d,p,x,g,_,f,m,S,M,w,T,v;if(this!==Wt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,M=this._start,S=this._ts,f=!S,h&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,_=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,o);if(d=Gt(u%_),u===l?(g=this._repeat,d=c):(w=Gt(u/_),g=~~w,g&&g===w&&(d=c,g--),d>c&&(d=c)),w=pa(this._tTime,_),!a&&this._tTime&&w!==g&&this._tTime-w*_-this._dur<=0&&(w=g),T&&g&1&&(d=c-d,v=1),g!==w&&!this._lock){var E=T&&w&1,C=E===(T&&g&1);if(g<w&&(E=!E),a=E?0:u%c?c:u,this._lock=1,this.render(a||(v?0:Gt(g*_)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&hi(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=g),a&&a!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=E?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=qE(this,Gt(a),Gt(d)),m&&(u-=d-(d=m._start))),this._tTime=u,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!w&&(hi(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(p=this._first;p;){if(x=p._next,(p._act||d>=p._start)&&p._ts&&m!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(d-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(d-p._start)*p._ts,s,o),d!==this._time||!this._ts&&!f){m=0,x&&(u+=this._zTime=-Tt);break}}p=x}else{p=this._last;for(var R=r<0?r:d;p;){if(x=p._prev,(p._act||R<=p._end)&&p._ts&&m!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(R-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(R-p._start)*p._ts,s,o||Tn&&zm(p)),d!==this._time||!this._ts&&!f){m=0,x&&(u+=this._zTime=R?-Tt:Tt);break}}p=x}}if(m&&!s&&(this.pause(),m.render(d>=a?0:-Tt)._zTime=d>=a?1:-1,this._ts))return this._start=M,Ed(this),this.render(r,s,o);this._onUpdate&&!s&&hi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&xs(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(hi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Or(s)||(s=wi(this,s,r)),!(r instanceof kl)){if(Un(r))return r.forEach(function(a){return o.add(a,s)}),this;if(yn(r))return this.addLabel(r,s);if(Qt(r))r=an.delayedCall(0,r);else return this}return this!==r?tr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof an?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return yn(r)?this.removeLabel(r):Qt(r)?this.killTweensOf(r):(r.parent===this&&Md(this,r),r===this._recent&&(this._recent=this._last),Ys(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(ui.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=wi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=an.delayedCall(0,s||Ul,o);return a.data="isPause",this._hasPause=1,tr(this,a,wi(this,r))},t.removePause=function(r){var s=this._first;for(r=wi(this,r);s;)s._start===r&&s.data==="isPause"&&xs(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ns!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Pi(r),l=this._first,c=Or(s),u;l;)l instanceof an?HE(l._targets,a)&&(c?(!ns||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=wi(o,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,p,x=an.to(o,xi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Tt,onStart:function(){if(o.pause(),!p){var _=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());x._dur!==_&&ma(x,_,0,1).render(x._time,!0,!0),p=1}u&&u.apply(x,h||[])}},s));return d?x.render(0):x},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,xi({startAt:{time:wi(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),D_(this,wi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),D_(this,wi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Gt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Ys(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Ys(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Ci,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,tr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Gt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ma(o,o===Wt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Wt._ts&&(Ey(Wt,Xu(r,Wt)),Sy=ui.frame),ui.frame>=C_){C_+=gi.autoSleep||120;var s=Wt._first;if((!s||!s._ts)&&gi.autoSleep&&ui._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ui.sleep()}}},e}(kl);xi(qn.prototype,{_lock:0,_hasPause:0,_forcing:0});var dw=function(e,t,i,r,s,o,a){var l=new ni(this._pt,e,t,0,1,qy,null,s),c=0,u=0,h,d,p,x,g,_,f,m;for(l.b=i,l.e=r,i+="",r+="",(f=~r.indexOf("random("))&&(r=Ol(r)),o&&(m=[i,r],o(m,e,t),i=m[0],r=m[1]),d=i.match(rf)||[];h=rf.exec(r);)x=h[0],g=r.substring(c,h.index),p?p=(p+1)%5:g.substr(-5)==="rgba("&&(p=1),x!==d[u++]&&(_=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:_,c:x.charAt(1)==="="?Jo(_,x)-_:parseFloat(x)-_,m:p&&p<4?Math.round:0},c=rf.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(_y.test(r)||f)&&(l.e=0),this._pt=l,l},Hm=function(e,t,i,r,s,o,a,l,c,u){Qt(r)&&(r=r(s||0,e,o));var h=e[t],d=i!=="get"?i:Qt(h)?c?e[t.indexOf("set")||!Qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,p=Qt(h)?c?gw:Xy:Vm,x;if(yn(r)&&(~r.indexOf("random(")&&(r=Ol(r)),r.charAt(1)==="="&&(x=Jo(d,r)+(In(d)||0),(x||x===0)&&(r=x))),!u||d!==r||Vh)return!isNaN(d*r)&&r!==""?(x=new ni(this._pt,e,t,+d||0,r-(d||0),typeof h=="boolean"?vw:Yy,0,p),c&&(x.fp=c),a&&x.modifier(a,this,e),this._pt=x):(!h&&!(t in e)&&Om(t,r),dw.call(this,e,t,d,r,p,l||gi.stringFilter,c))},fw=function(e,t,i,r,s){if(Qt(e)&&(e=pl(e,s,t,i,r)),!cr(e)||e.style&&e.nodeType||Un(e)||my(e))return yn(e)?pl(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=pl(e[a],s,t,i,r);return o},Wy=function(e,t,i,r,s,o){var a,l,c,u;if(ci[e]&&(a=new ci[e]).init(s,a.rawVars?t[e]:fw(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new ni(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==jo))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ns,Vh,Gm=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,d=r.keyframes,p=r.autoRevert,x=e._dur,g=e._startAt,_=e._targets,f=e.parent,m=f&&f.data==="nested"?f.vars.targets:_,S=e._overwrite==="auto"&&!Lm,M=e.timeline,w=r.easeReverse||h,T,v,E,C,R,U,k,H,D,G,$,z,N;if(M&&(!d||!s)&&(s="none"),e._ease=qs(s,Dl.ease),e._rEase=w&&(qs(w)||e._ease),e._from=!M&&!!r.runBackwards,e._from&&(e.ratio=1),!M||d&&!r.stagger){if(H=_[0]?Xs(_[0]).harness:0,z=H&&r[H.prop],T=ju(r,Fm),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!p?g.render(-1,!0):g.revert(u&&x?cu:BE),g._lazy=0),o){if(xs(e._startAt=an.set(_,xi({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!g&&ei(l),startAt:null,delay:0,onUpdate:c&&function(){return hi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tn||!a&&!p)&&e._startAt.revert(cu),a&&x&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&x&&!g){if(t&&(a=!1),E=xi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ei(l),immediateRender:a,stagger:0,parent:f},T),z&&(E[H.prop]=z),xs(e._startAt=an.set(_,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tn?e._startAt.revert(cu):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=x&&ei(l)||l&&!x,v=0;v<_.length;v++){if(R=_[v],k=R._gsap||Bm(_)[v]._gsap,e._ptLookup[v]=G={},kh[k.id]&&ms.length&&Wu(),$=m===_?v:m.indexOf(R),H&&(D=new H).init(R,z||T,e,$,m)!==!1&&(e._pt=C=new ni(e._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(O){G[O]=C}),D.priority&&(U=1)),!H||z)for(E in T)ci[E]&&(D=Wy(E,T,e,$,R,m))?D.priority&&(U=1):G[E]=C=Hm.call(e,R,E,"get",T[E],$,m,0,r.stringFilter);e._op&&e._op[v]&&e.kill(R,e._op[v]),S&&e._pt&&(ns=e,Wt.killTweensOf(R,G,e.globalTime(t)),N=!e.parent,ns=0),e._pt&&l&&(kh[k.id]=1)}U&&$y(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!N,d&&t<=0&&M.render(Ci,!0,!0)},hw=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,p;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,p=e._targets.length;p--;){if(u=d[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Vh=1,e.vars[t]="+=0",Gm(e,a),Vh=0,l?Il(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(p=c.length;p--;)h=c[p],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,h.e&&(h.e=en(i)+In(h.e)),h.b&&(h.b=u.s+In(h.b))},pw=function(e,t){var i=e[0]?Xs(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=ha({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},mw=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(Un(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},pl=function(e,t,i,r,s){return Qt(e)?e.call(t,i,r,s):yn(e)&&~e.indexOf("random(")?Ol(e):e},qu=km+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",jy={};ti(qu+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return jy[n]=1});qu=qu.split(",");var an=function(n){hy(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:fl(r))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,p=l.overwrite,x=l.keyframes,g=l.defaults,_=l.scrollTrigger,f=r.parent||Wt,m=(Un(i)||my(i)?Or(i[0]):"length"in r)?[i]:Pi(i),S,M,w,T,v,E,C,R;if(a._targets=m.length?Bm(m):Il("GSAP target "+i+" not found. https://gsap.com",!gi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=p,x||d||Ac(c)||Ac(u)){r=a.vars;var U=r.easeReverse||r.yoyoEase;if(S=a.timeline=new qn({data:"nested",defaults:g||{},targets:f&&f.data==="nested"?f.vars.targets:m}),S.kill(),S.parent=S._dp=Sr(a),S._start=0,d||Ac(c)||Ac(u)){if(T=m.length,C=d&&Ly(d),cr(d))for(v in d)~qu.indexOf(v)&&(R||(R={}),R[v]=d[v]);for(M=0;M<T;M++)w=ju(r,jy),w.stagger=0,U&&(w.easeReverse=U),R&&ha(w,R),E=m[M],w.duration=+pl(c,Sr(a),M,E,m),w.delay=(+pl(u,Sr(a),M,E,m)||0)-a._delay,!d&&T===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),S.to(E,w,C?C(M,E,m):0),S._ease=at.none;S.duration()?c=u=0:a.timeline=0}else if(x){fl(xi(S.vars.defaults,{ease:"none"})),S._ease=qs(x.ease||r.ease||"none");var k=0,H,D,G;if(Un(x))x.forEach(function($){return S.to(m,$,">")}),S.duration();else{w={};for(v in x)v==="ease"||v==="easeEach"||mw(v,x[v],w,x.easeEach);for(v in w)for(H=w[v].sort(function($,z){return $.t-z.t}),k=0,M=0;M<H.length;M++)D=H[M],G={ease:D.e,duration:(D.t-(M?H[M-1].t:0))/100*c},G[v]=D.v,S.to(m,G,k),k+=G.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return p===!0&&!Lm&&(ns=Sr(a),Wt.killTweensOf(m),ns=0),tr(f,Sr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!c&&!x&&a._start===Gt(f._time)&&ei(h)&&jE(Sr(a))&&f.data!=="nested")&&(a._tTime=-Tt,a.render(Math.max(0,-u)||0)),_&&Ry(Sr(a),_),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-Tt&&!u?l:r<Tt?0:r,d,p,x,g,_,f,m,S;if(!c)YE(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(d=Gt(h%g),h===l?(x=this._repeat,d=c):(_=Gt(h/g),x=~~_,x&&x===_?(d=c,x--):d>c&&(d=c)),f=this._yoyo&&x&1,f&&(d=c-d),_=pa(this._tTime,g),d===a&&!o&&this._initted&&x===_)return this._tTime=h,this;x!==_&&this.vars.repeatRefresh&&!f&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(Gt(g*x),!0).invalidate()._lock=0)}if(!this._initted){if(Cy(this,u?r:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&x!==_))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var M=d<a;if(M!==this._inv){var w=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(d/c);if(this._from&&(this.ratio=m=1-m),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!_&&(hi(this,"onStart"),this._tTime!==h))return this;for(p=this._pt;p;)p.r(m,p.d),p=p._next;S&&S.render(r<0?r:S._dur*S._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Bh(this,r,s,o),hi(this,"onUpdate")),this._repeat&&x!==_&&this.vars.onRepeat&&!s&&this.parent&&hi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Bh(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&xs(this,1),!s&&!(u&&!a)&&(h||a||f)&&(hi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Fl||ui.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Gm(this,c),u=this._ease(c/this._dur),hw(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(wd(this,0),this.parent||by(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ja(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Tn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ns&&ns.vars.overwrite!==!0)._first||Ja(this),this.parent&&o!==this.timeline.totalDuration()&&ma(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Pi(r):a,c=this._ptLookup,u=this._pt,h,d,p,x,g,_,f;if((!s||s==="all")&&VE(a,l))return s==="all"&&(this._pt=0),Ja(this);for(h=this._op=this._op||[],s!=="all"&&(yn(s)&&(g={},ti(s,function(m){return g[m]=1}),s=g),s=pw(a,s)),f=a.length;f--;)if(~l.indexOf(a[f])){d=c[f],s==="all"?(h[f]=s,x=d,p={}):(p=h[f]=h[f]||{},x=s);for(g in x)_=d&&d[g],_&&((!("kill"in _.d)||_.d.kill(g)===!0)&&Md(this,_,"_pt"),delete d[g]),p!=="all"&&(p[g]=1)}return this._initted&&!this._pt&&u&&Ja(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return hl(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return hl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Wt.killTweensOf(r,s,o)},e}(kl);xi(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ti("staggerTo,staggerFrom,staggerFromTo",function(n){an[n]=function(){var e=new qn,t=zh.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Vm=function(e,t,i){return e[t]=i},Xy=function(e,t,i){return e[t](i)},gw=function(e,t,i,r){return e[t](r.fp,i)},_w=function(e,t,i){return e.setAttribute(t,i)},Wm=function(e,t){return Qt(e[t])?Xy:Dm(e[t])&&e.setAttribute?_w:Vm},Yy=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},vw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},qy=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},jm=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},xw=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},yw=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Md(this,t,"_pt"):t.dep||(i=1),t=r;return!i},Sw=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},$y=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},ni=function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||Yy,this.d=l||this,this.set=c||Vm,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=Sw,this.m=i,this.mt=s,this.tween=r},n}();ti(km+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Fm[n]=1});vi.TweenMax=vi.TweenLite=an;vi.TimelineLite=vi.TimelineMax=qn;Wt=new qn({sortChildren:!1,defaults:Dl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});gi.stringFilter=Hy;var $s=[],du={},Mw=[],U_=0,Ew=0,cf=function(e){return(du[e]||Mw).map(function(t){return t()})},Bl=function(){var e=Date.now(),t=[];e-U_>2&&(cf("matchMediaInit"),$s.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=Qi.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),cf("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),U_=e,cf("matchMedia"))},Ky=function(){function n(t,i){this.selector=i&&Hh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Ew++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Qt(i)&&(s=r,r=i,i=Qt);var o=this,a=function(){var c=kt,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Hh(s)),kt=o,h=r.apply(o,arguments),Qt(h)&&o._r.push(h),kt=c,o.selector=u,o.isReverted=!1,h};return o.last=a,i===Qt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=kt;kt=null,i(this),kt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof an&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof qn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=$s.length;o--;)$s[o].id===this.id&&$s.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Bl):a.removeEventListener("change",Bl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),ww=function(){function n(t){this.contexts=[],this.scope=t,kt&&kt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){cr(i)||(i={matches:i});var o=new Ky(0,s||this.scope),a=o.conditions={},l,c,u;kt&&!o.selector&&(o.selector=kt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=Qi.matchMedia(i[c]),l&&($s.indexOf(o)<0&&$s.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Bl):l.addEventListener("change",Bl),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),$u={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return ky(r)})},timeline:function(e){return new qn(e)},getTweensOf:function(e,t){return Wt.getTweensOf(e,t)},getProperty:function(e,t,i,r){yn(e)&&(e=Pi(e)[0]);var s=Xs(e||{}).get,o=i?Ty:wy;return i==="native"&&(i=""),e&&(t?o((ci[t]&&ci[t].get||s)(e,t,i,r)):function(a,l,c){return o((ci[a]&&ci[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Pi(e),e.length>1){var r=e.map(function(u){return si.quickSetter(u,t,i)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var o=ci[t],a=Xs(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;jo._pt=0,h.init(e,i?u+i:u,jo,0,[e]),h.render(1,h),jo._pt&&jm(1,jo)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=si.to(e,xi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Wt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=qs(e.ease,Dl.ease)),P_(Dl,e||{})},config:function(e){return P_(gi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!ci[a]&&!vi[a]&&Il(t+" effect requires "+a+" plugin.")}),sf[t]=function(a,l,c){return i(Pi(a),xi(l||{},s),c)},o&&(qn.prototype[t]=function(a,l,c){return this.add(sf[t](a,cr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){at[e]=qs(t)},parseEase:function(e,t){return arguments.length?qs(e,t):at},getById:function(e){return Wt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new qn(e),r,s;for(i.smoothChildTiming=ei(e.smoothChildTiming),Wt.remove(i),i._dp=0,i._time=i._tTime=Wt._time,r=Wt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof an&&r.vars.onComplete===r._targets[0]))&&tr(i,r,r._start-r._delay),r=s;return tr(Wt,i,0),i},context:function(e,t){return e?new Ky(e,t):kt},matchMedia:function(e){return new ww(e)},matchMediaRefresh:function(){return $s.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Bl()},addEventListener:function(e,t){var i=du[e]||(du[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=du[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:tw,wrapYoyo:nw,distribute:Ly,random:Iy,snap:Dy,normalize:ew,getUnit:In,clamp:KE,splitColor:By,toArray:Pi,selector:Hh,mapRange:Oy,pipe:QE,unitize:JE,interpolate:iw,shuffle:Ny},install:xy,effects:sf,ticker:ui,updateRoot:qn.updateRoot,plugins:ci,globalTimeline:Wt,core:{PropTween:ni,globals:yy,Tween:an,Timeline:qn,Animation:kl,getCache:Xs,_removeLinkedListItem:Md,reverting:function(){return Tn},context:function(e){return e&&kt&&(kt.data.push(e),e._ctx=kt),kt},suppressOverwrites:function(e){return Lm=e}}};ti("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return $u[n]=an[n]});ui.add(qn.updateRoot);jo=$u.to({},{duration:0});var Tw=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},bw=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=Tw(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},uf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(yn(s)&&(l={},ti(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}bw(a,s)}}}},si=$u.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)Tn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},uf("roundProps",Gh),uf("modifiers"),uf("snap",Dy))||$u;an.version=qn.version=si.version="3.15.1";vy=1;Im()&&ga();at.Power0;at.Power1;at.Power2;at.Power3;at.Power4;at.Linear;at.Quad;at.Cubic;at.Quart;at.Quint;at.Strong;at.Elastic;at.Back;at.SteppedEase;at.Bounce;at.Sine;at.Expo;at.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var O_,is,ea,Xm,Vs,F_,Ym,Aw=function(){return typeof window<"u"},Fr={},Bs=180/Math.PI,ta=Math.PI/180,_o=Math.atan2,k_=1e8,qm=/([A-Z])/g,Rw=/(left|right|width|margin|padding|x)/i,Cw=/[\s,\(]\S/,nr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Wh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Pw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Nw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Lw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Dw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Zy=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Qy=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Iw=function(e,t,i){return e.style[t]=i},Uw=function(e,t,i){return e.style.setProperty(t,i)},Ow=function(e,t,i){return e._gsap[t]=i},Fw=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},kw=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},Bw=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},jt="transform",ii=jt+"Origin",zw=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Fr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=nr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Er(r,a)}):this.tfm[e]=o.x?o[e]:Er(r,e),e===ii&&(this.tfm.zOrigin=o.zOrigin);else return nr.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(jt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ii,t,"")),e=jt}(s||t)&&this.props.push(e,t,s[e])},Jy=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Hw=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(qm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Ym(),(!s||!s.isStart)&&!i[jt]&&(Jy(i),r.zOrigin&&i[ii]&&(i[ii]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},eS=function(e,t){var i={target:e,props:[],revert:Hw,save:zw};return e._gsap||si.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},tS,jh=function(e,t){var i=is.createElementNS?is.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):is.createElement(e);return i&&i.style?i:is.createElement(e)},pi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(qm,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,_a(t)||t,1)||""},B_="O,Moz,ms,Ms,Webkit".split(","),_a=function(e,t,i){var r=t||Vs,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(B_[o]+e in s););return o<0?null:(o===3?"ms":o>=0?B_[o]:"")+e},Xh=function(){Aw()&&window.document&&(O_=window,is=O_.document,ea=is.documentElement,Vs=jh("div")||{style:{}},jh("div"),jt=_a(jt),ii=jt+"Origin",Vs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",tS=!!_a("perspective"),Ym=si.core.reverting,Xm=1)},z_=function(e){var t=e.ownerSVGElement,i=jh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),ea.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),ea.removeChild(i),s},H_=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},nS=function(e){var t,i;try{t=e.getBBox()}catch{t=z_(e),i=1}return t&&(t.width||t.height)||i||(t=z_(e)),t&&!t.width&&!t.x&&!t.y?{x:+H_(e,["x","cx","x1"])||0,y:+H_(e,["y","cy","y1"])||0,width:0,height:0}:t},iS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&nS(e))},ys=function(e,t){if(t){var i=e.style,r;t in Fr&&t!==ii&&(t=jt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(qm,"-$1").toLowerCase())):i.removeAttribute(t)}},rs=function(e,t,i,r,s,o){var a=new ni(e._pt,t,i,0,1,o?Qy:Zy);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},G_={deg:1,rad:1,turn:1},Gw={grid:1,flex:1},Ss=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Vs.style,l=Rw.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",p=r==="%",x,g,_,f;if(r===o||!s||G_[r]||G_[o])return s;if(o!=="px"&&!d&&(s=n(e,t,i,"px")),f=e.getCTM&&iS(e),(p||o==="%")&&(Fr[t]||~t.indexOf("adius")))return x=f?e.getBBox()[l?"width":"height"]:e[u],en(p?s/x*h:s/100*x);if(a[l?"width":"height"]=h+(d?o:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,f&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===is||!g.appendChild)&&(g=is.body),_=g._gsap,_&&p&&_.width&&l&&_.time===ui.time&&!_.uncache)return en(s/_.width*h);if(p&&(t==="height"||t==="width")){var m=e.style[t];e.style[t]=h+r,x=e[u],m?e.style[t]=m:ys(e,t)}else(p||o==="%")&&!Gw[pi(g,"display")]&&(a.position=pi(e,"position")),g===e&&(a.position="static"),g.appendChild(Vs),x=Vs[u],g.removeChild(Vs),a.position="absolute";return l&&p&&(_=Xs(g),_.time=ui.time,_.width=g[u]),en(d?x*s/h:x&&s?h/x*s:0)},Er=function(e,t,i,r){var s;return Xm||Xh(),t in nr&&t!=="transform"&&(t=nr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Fr[t]&&t!=="transform"?(s=Hl(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Zu(pi(e,ii))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Ku[t]&&Ku[t](e,t,i)||pi(e,t)||My(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Ss(e,t,s,i)+i:s},Vw=function(e,t,i,r){if(!i||i==="none"){var s=_a(t,e,1),o=s&&pi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=pi(e,"borderTopColor"))}var a=new ni(this._pt,e.style,t,0,1,qy),l=0,c=0,u,h,d,p,x,g,_,f,m,S,M,w;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=pi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=pi(e,t)||r,g?e.style[t]=g:ys(e,t)),u=[i,r],Hy(u),i=u[0],r=u[1],d=i.match(Wo)||[],w=r.match(Wo)||[],w.length){for(;h=Wo.exec(r);)_=h[0],m=r.substring(l,h.index),x?x=(x+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(x=1),_!==(g=d[c++]||"")&&(p=parseFloat(g)||0,M=g.substr((p+"").length),_.charAt(1)==="="&&(_=Jo(p,_)+M),f=parseFloat(_),S=_.substr((f+"").length),l=Wo.lastIndex-S.length,S||(S=S||gi.units[t]||M,l===r.length&&(r+=S,a.e+=S)),M!==S&&(p=Ss(e,t,g,S)||0),a._pt={_next:a._pt,p:m||c===1?m:",",s:p,c:f-p,m:x&&x<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?Qy:Zy;return _y.test(r)&&(a.e=0),this._pt=a,a},V_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ww=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=V_[i]||i,t[1]=V_[r]||r,t.join(" ")},jw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Fr[a]&&(l=1,a=a==="transformOrigin"?ii:jt),ys(i,a);l&&(ys(i,jt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Hl(i,1),o.uncache=1,Jy(r)))}},Ku={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ni(e._pt,t,i,0,0,jw);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},zl=[1,0,0,1,0,0],rS={},sS=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},W_=function(e){var t=pi(e,jt);return sS(t)?zl:t.substr(7).match(gy).map(en)},$m=function(e,t){var i=e._gsap||Xs(e),r=e.style,s=W_(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?zl:s):(s===zl&&!e.offsetParent&&e!==ea&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ea.appendChild(e)),s=W_(e),l?r.display=l:ys(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ea.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Yh=function(e,t,i,r,s,o){var a=e._gsap,l=s||$m(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,p=l[0],x=l[1],g=l[2],_=l[3],f=l[4],m=l[5],S=t.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,T,v,E,C;i?l!==zl&&(v=p*_-x*g)&&(E=M*(_/v)+w*(-g/v)+(g*m-_*f)/v,C=M*(-x/v)+w*(p/v)-(p*m-x*f)/v,M=E,w=C):(T=nS(e),M=T.x+(~S[0].indexOf("%")?M/100*T.width:M),w=T.y+(~(S[1]||S[0]).indexOf("%")?w/100*T.height:w)),r||r!==!1&&a.smooth?(f=M-c,m=w-u,a.xOffset=h+(f*p+m*g)-f,a.yOffset=d+(f*x+m*_)-m):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=w,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[ii]="0px 0px",o&&(rs(o,a,"xOrigin",c,M),rs(o,a,"yOrigin",u,w),rs(o,a,"xOffset",h,a.xOffset),rs(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Hl=function(e,t){var i=e._gsap||new Vy(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=pi(e,ii)||"0",u,h,d,p,x,g,_,f,m,S,M,w,T,v,E,C,R,U,k,H,D,G,$,z,N,O,B,q,Q,ce,X,le;return u=h=d=g=_=f=m=S=M=0,p=x=1,i.svg=!!(e.getCTM&&iS(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[jt]!=="none"?l[jt]:"")),r.scale=r.rotate=r.translate="none"),v=$m(e,i.svg),i.svg&&(i.uncache?(N=e.getBBox(),c=i.xOrigin-N.x+"px "+(i.yOrigin-N.y)+"px",z=""):z=!t&&e.getAttribute("data-svg-origin"),Yh(e,z||c,!!z||i.originIsAbsolute,i.smooth!==!1,v)),w=i.xOrigin||0,T=i.yOrigin||0,v!==zl&&(U=v[0],k=v[1],H=v[2],D=v[3],u=G=v[4],h=$=v[5],v.length===6?(p=Math.sqrt(U*U+k*k),x=Math.sqrt(D*D+H*H),g=U||k?_o(k,U)*Bs:0,m=H||D?_o(H,D)*Bs+g:0,m&&(x*=Math.abs(Math.cos(m*ta))),i.svg&&(u-=w-(w*U+T*H),h-=T-(w*k+T*D))):(le=v[6],ce=v[7],B=v[8],q=v[9],Q=v[10],X=v[11],u=v[12],h=v[13],d=v[14],E=_o(le,Q),_=E*Bs,E&&(C=Math.cos(-E),R=Math.sin(-E),z=G*C+B*R,N=$*C+q*R,O=le*C+Q*R,B=G*-R+B*C,q=$*-R+q*C,Q=le*-R+Q*C,X=ce*-R+X*C,G=z,$=N,le=O),E=_o(-H,Q),f=E*Bs,E&&(C=Math.cos(-E),R=Math.sin(-E),z=U*C-B*R,N=k*C-q*R,O=H*C-Q*R,X=D*R+X*C,U=z,k=N,H=O),E=_o(k,U),g=E*Bs,E&&(C=Math.cos(E),R=Math.sin(E),z=U*C+k*R,N=G*C+$*R,k=k*C-U*R,$=$*C-G*R,U=z,G=N),_&&Math.abs(_)+Math.abs(g)>359.9&&(_=g=0,f=180-f),p=en(Math.sqrt(U*U+k*k+H*H)),x=en(Math.sqrt($*$+le*le)),E=_o(G,$),m=Math.abs(E)>2e-4?E*Bs:0,M=X?1/(X<0?-X:X):0),i.svg&&(z=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!sS(pi(e,jt)),z&&e.setAttribute("transform",z))),Math.abs(m)>90&&Math.abs(m)<270&&(s?(p*=-1,m+=g<=0?180:-180,g+=g<=0?180:-180):(x*=-1,m+=m<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=en(p),i.scaleY=en(x),i.rotation=en(g)+a,i.rotationX=en(_)+a,i.rotationY=en(f)+a,i.skewX=m+a,i.skewY=S+a,i.transformPerspective=M+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[ii]=Zu(c)),i.xOffset=i.yOffset=0,i.force3D=gi.force3D,i.renderTransform=i.svg?Yw:tS?oS:Xw,i.uncache=0,i},Zu=function(e){return(e=e.split(" "))[0]+" "+e[1]},df=function(e,t,i){var r=In(t);return en(parseFloat(t)+parseFloat(Ss(e,"x",i+"px",r)))+r},Xw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,oS(e,t)},Ns="0deg",Va="0px",Ls=") ",oS=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,h=i.rotationX,d=i.skewX,p=i.skewY,x=i.scaleX,g=i.scaleY,_=i.transformPerspective,f=i.force3D,m=i.target,S=i.zOrigin,M="",w=f==="auto"&&e&&e!==1||f===!0;if(S&&(h!==Ns||u!==Ns)){var T=parseFloat(u)*ta,v=Math.sin(T),E=Math.cos(T),C;T=parseFloat(h)*ta,C=Math.cos(T),o=df(m,o,v*C*-S),a=df(m,a,-Math.sin(T)*-S),l=df(m,l,E*C*-S+S)}_!==Va&&(M+="perspective("+_+Ls),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(w||o!==Va||a!==Va||l!==Va)&&(M+=l!==Va||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ls),c!==Ns&&(M+="rotate("+c+Ls),u!==Ns&&(M+="rotateY("+u+Ls),h!==Ns&&(M+="rotateX("+h+Ls),(d!==Ns||p!==Ns)&&(M+="skew("+d+", "+p+Ls),(x!==1||g!==1)&&(M+="scale("+x+", "+g+Ls),m.style[jt]=M||"translate(0, 0)"},Yw=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,h=i.scaleX,d=i.scaleY,p=i.target,x=i.xOrigin,g=i.yOrigin,_=i.xOffset,f=i.yOffset,m=i.forceCSS,S=parseFloat(o),M=parseFloat(a),w,T,v,E,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ta,c*=ta,w=Math.cos(l)*h,T=Math.sin(l)*h,v=Math.sin(l-c)*-d,E=Math.cos(l-c)*d,c&&(u*=ta,C=Math.tan(c-u),C=Math.sqrt(1+C*C),v*=C,E*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),w*=C,T*=C)),w=en(w),T=en(T),v=en(v),E=en(E)):(w=h,E=d,T=v=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=Ss(p,"x",o,"px"),M=Ss(p,"y",a,"px")),(x||g||_||f)&&(S=en(S+x-(x*w+g*v)+_),M=en(M+g-(x*T+g*E)+f)),(r||s)&&(C=p.getBBox(),S=en(S+r/100*C.width),M=en(M+s/100*C.height)),C="matrix("+w+","+T+","+v+","+E+","+S+","+M+")",p.setAttribute("transform",C),m&&(p.style[jt]=C)},qw=function(e,t,i,r,s){var o=360,a=yn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Bs:1),c=l-r,u=r+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*k_)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*k_)%o-~~(c/o)*o)),e._pt=d=new ni(e._pt,t,i,r,c,Pw),d.e=u,d.u="deg",e._props.push(i),d},j_=function(e,t){for(var i in t)e[i]=t[i];return e},$w=function(e,t,i){var r=j_({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,h,d,p,x;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[jt]=t,a=Hl(i,1),ys(i,jt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[jt],o[jt]=t,a=Hl(i,1),o[jt]=c);for(l in Fr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(p=In(c),x=In(u),h=p!==x?Ss(i,l,c,x):parseFloat(c),d=parseFloat(u),e._pt=new ni(e._pt,a,l,h,d-h,Wh),e._pt.u=x||0,e._props.push(l));j_(a,r)};ti("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});Ku[e>1?"border"+n:n]=function(a,l,c,u,h){var d,p;if(arguments.length<4)return d=o.map(function(x){return Er(a,x,c)}),p=d.join(" "),p.split(d[0]).length===5?d[0]:p;d=(u+"").split(" "),p={},o.forEach(function(x,g){return p[x]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,p,h)}});var aS={name:"css",register:Xh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,h,d,p,x,g,_,f,m,S,M,w,T,v,E,C;Xm||Xh(),this.styles=this.styles||eS(e),E=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ci[g]&&Wy(g,t,i,r,e,s)))){if(p=typeof u,x=Ku[g],p==="function"&&(u=u.call(i,r,e,s),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=Ol(u)),x)x(this,e,g,u,i)&&(v=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",gs.lastIndex=0,gs.test(c)||(_=In(c),f=In(u),f?_!==f&&(c=Ss(e,g,c,f)+f):_&&(u+=_)),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),E.push(g,0,a[g]);else if(p!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,r,e,s):l[g],yn(c)&&~c.indexOf("random(")&&(c=Ol(c)),In(c+"")||c==="auto"||(c+=gi.units[g]||In(Er(e,g))||""),(c+"").charAt(1)==="="&&(c=Er(e,g))):c=Er(e,g),d=parseFloat(c),m=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),m&&(u=u.substr(2)),h=parseFloat(u),g in nr&&(g==="autoAlpha"&&(d===1&&Er(e,"visibility")==="hidden"&&h&&(d=0),E.push("visibility",0,a.visibility),rs(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=nr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Fr,S){if(this.styles.save(g),C=u,p==="string"&&u.substring(0,6)==="var(--"){if(u=pi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=pi(e,"perspective"),R?e.style.perspective=R:ys(e,"perspective")}h=parseFloat(u)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Hl(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new ni(this._pt,a,jt,0,1,w.renderTransform,w,0,-1),M.dep=1),g==="scale")this._pt=new ni(this._pt,w,"scaleY",w.scaleY,(m?Jo(w.scaleY,m+h):h)-w.scaleY||0,Wh),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){E.push(ii,0,a[ii]),u=Ww(u),w.svg?Yh(e,u,0,T,0,this):(f=parseFloat(u.split(" ")[2])||0,f!==w.zOrigin&&rs(this,w,"zOrigin",w.zOrigin,f),rs(this,a,g,Zu(c),Zu(u)));continue}else if(g==="svgOrigin"){Yh(e,u,1,T,0,this);continue}else if(g in rS){qw(this,w,g,d,m?Jo(d,m+u):u);continue}else if(g==="smoothOrigin"){rs(this,w,"smooth",w.smooth,u);continue}else if(g==="force3D"){w[g]=u;continue}else if(g==="transform"){$w(this,u,e);continue}}else g in a||(g=_a(g)||g);if(S||(h||h===0)&&(d||d===0)&&!Cw.test(u)&&g in a)_=(c+"").substr((d+"").length),h||(h=0),f=In(u)||(g in gi.units?gi.units[g]:_),_!==f&&(d=Ss(e,g,c,f)),this._pt=new ni(this._pt,S?w:a,g,d,(m?Jo(d,m+h):h)-d,!S&&(f==="px"||g==="zIndex")&&t.autoRound!==!1?Dw:Wh),this._pt.u=f||0,S&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=Lw):_!==f&&f!=="%"&&(this._pt.b=c,this._pt.r=Nw);else if(g in a)Vw.call(this,e,g,c,m?m+u:u);else if(g in e)this.add(e,g,c||e[g],m?m+u:u,r,s);else if(g!=="parseTransform"){Om(g,u);continue}S||(g in a?E.push(g,0,a[g]):typeof e[g]=="function"?E.push(g,2,e[g]()):E.push(g,1,c||e[g])),o.push(g)}}v&&$y(this)},render:function(e,t){if(t.tween._time||!Ym())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Er,aliases:nr,getSetter:function(e,t,i){var r=nr[t];return r&&r.indexOf(",")<0&&(t=r),t in Fr&&t!==ii&&(e._gsap.x||Er(e,"x"))?i&&F_===i?t==="scale"?Fw:Ow:(F_=i||{})&&(t==="scale"?kw:Bw):e.style&&!Dm(e.style[t])?Iw:~t.indexOf("-")?Uw:Wm(e,t)},core:{_removeProperty:ys,_getMatrix:$m}};si.utils.checkPrefix=_a;si.core.getStyleSaver=eS;(function(n,e,t,i){var r=ti(n+","+e+","+t,function(s){Fr[s]=1});ti(e,function(s){gi.units[s]="deg",rS[s]=1}),nr[r[13]]=n+","+e,ti(i,function(s){var o=s.split(":");nr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ti("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){gi.units[n]="px"});si.registerPlugin(aS);var st=si.registerPlugin(aS)||si;st.core.Tween;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),lS=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=Te.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:o,...a},l)=>Te.createElement("svg",{ref:l,...Zw,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:lS("lucide",r),...a},[...o.map(([c,u])=>Te.createElement(c,u)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cn=(n,e)=>{const t=Te.forwardRef(({className:i,...r},s)=>Te.createElement(Qw,{ref:s,iconNode:e,className:lS(`lucide-${Kw(n)}`,i),...r}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=cn("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eT=cn("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=cn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=cn("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nT=cn("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iT=cn("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rT=cn("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=cn("Focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=cn("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=cn("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aT=cn("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=cn("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=cn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cT=cn("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=cn("Snowflake",[["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"m20 16-4-4 4-4",key:"rquw4f"}],["path",{d:"m4 8 4 4-4 4",key:"12s3z9"}],["path",{d:"m16 4-4 4-4-4",key:"1tumq1"}],["path",{d:"m8 20 4-4 4 4",key:"9p200w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=cn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dT=cn("Wind",[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fT=cn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hT=cn("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pT=cn("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),mT=["01 // LOADING 9,400 SUPPLIED BUILDING PROFILES","02 // FITTING WASTE & ANOMALY SCREENING ENGINE","03 // COMPILING HOURLY ENERGY FORECAST BASELINES","04 // LOCKING COMFORT & FRESH-AIR SAFETY LIMITS","05 // RENDERING 3D ARCHITECTURAL GLASS TWIN"];function gT({onComplete:n}){const e=Te.useRef(null),t=Te.useRef(null),i=Te.useRef(null),r=Te.useRef(n);return r.current=n,Te.useEffect(()=>{const s=st.context(()=>{const o=st.timeline({onComplete:()=>{st.to(e.current,{yPercent:-100,duration:.48,ease:"power3.inOut",force3D:!0,onComplete:()=>{var l;return(l=r.current)==null?void 0:l.call(r)}})}}),a={val:0};o.fromTo(".boot-col",{scaleY:0,transformOrigin:"bottom center"},{scaleY:1,duration:.45,stagger:.045,ease:"expo.out",force3D:!0}).fromTo(".boot-headline",{y:18,opacity:0},{y:0,opacity:1,duration:.4,ease:"power3.out",force3D:!0},"-=0.3").fromTo(".boot-line",{x:-10,opacity:0},{x:0,opacity:1,duration:.2,stagger:.1,ease:"power2.out",force3D:!0},"-=0.22").fromTo(t.current,{scaleX:0,transformOrigin:"left center"},{scaleX:1,duration:.95,ease:"power2.inOut",force3D:!0},.18).to(a,{val:100,duration:.95,ease:"power2.inOut",onUpdate:()=>{i.current&&(i.current.textContent=`${Math.round(a.val)}%`)}},.18)},e);return()=>s.revert()},[]),y.jsxs("div",{ref:e,className:"boot-overlay",children:[y.jsx("div",{className:"boot-grid-bg"}),y.jsxs("div",{style:{position:"relative",maxWidth:560,width:"100%"},children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginBottom:22},children:[y.jsx("div",{className:"brand-emblem",style:{width:52,height:52,borderRadius:14},children:y.jsx("img",{src:"/brand-logo.jpg",alt:"Alveo logo",className:"brand-logo-img"})}),y.jsx("div",{style:{display:"flex",alignItems:"flex-end",gap:5,height:46},children:[24,38,46,36,26,42,32].map((s,o)=>y.jsx("div",{className:"boot-col",style:{width:6,height:s,borderRadius:3,background:o===2?"var(--coral)":o%2===0?"var(--accent)":"var(--secondary)"}},o))}),y.jsxs("div",{className:"boot-headline",style:{marginLeft:4},children:[y.jsx("div",{style:{fontSize:10.5,letterSpacing:"0.18em",color:"var(--accent-text)"},className:"font-mono",children:"SMART BUILDING INTELLIGENCE // BOOT"}),y.jsx("h1",{style:{margin:"2px 0 0",fontSize:30,fontWeight:800,color:"var(--text-main)"},children:"Alveo Agent"})]})]}),y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:22},children:mT.map((s,o)=>y.jsxs("div",{className:"boot-line font-mono",style:{fontSize:11.5,color:"var(--text-muted)",display:"flex",gap:8},children:[y.jsx("span",{style:{color:"var(--secondary-text)"},children:"OK"}),y.jsx("span",{children:s})]},o))}),y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:6},className:"font-mono",children:[y.jsx("span",{style:{color:"var(--text-dim)"},children:"PREPARING 3D BUILDING TWIN"}),y.jsx("span",{ref:i,style:{color:"var(--accent-text)",fontWeight:700},children:"0%"})]}),y.jsx("div",{style:{height:4,background:"var(--accent-soft)",borderRadius:99,overflow:"hidden"},children:y.jsx("div",{ref:t,style:{width:"100%",height:"100%",transform:"scaleX(0)",transformOrigin:"left center",background:"linear-gradient(90deg, var(--accent), var(--secondary), var(--coral))"}})})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Km="187",na={ROTATE:0,DOLLY:1,PAN:2},Xo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_T=0,Y_=1,vT=2,fu=1,xT=2,tl=3,io=0,ri=1,Tr=2,ia=0,ml=1,q_=2,$_=3,K_=4,yT=5,No=100,ST=101,MT=102,ET=103,wT=104,TT=200,bT=201,AT=202,RT=203,dS=204,fS=205,CT=206,PT=207,NT=208,LT=209,DT=210,IT=211,UT=212,OT=213,FT=214,qh=0,$h=1,Kh=2,Gl=3,Zh=4,Qh=5,Jh=6,ep=7,hS=0,kT=1,BT=2,Pr=0,pS=1,mS=2,gS=3,Zm=4,_S=5,vS=6,xS=7,yS=300,va=301,Vl=302,ff=303,hf=304,Wl=1e3,Rr=1001,tp=1002,En=1003,zT=1004,Rc=1005,Kn=1006,pf=1007,ss=1008,di=1009,SS=1010,MS=1011,jl=1012,Qm=1013,ur=1014,ir=1015,dr=1016,Jm=1017,eg=1018,xa=1020,ES=35902,wS=35899,TS=1021,bS=1022,rr=1023,Ms=1026,os=1027,AS=1028,tg=1029,ro=1030,ng=1031,ig=1033,hu=33776,pu=33777,mu=33778,gu=33779,np=35840,ip=35841,rp=35842,sp=35843,op=36196,ap=37492,lp=37496,cp=37488,up=37489,Ju=37490,dp=37491,fp=37808,hp=37809,pp=37810,mp=37811,gp=37812,_p=37813,vp=37814,xp=37815,yp=37816,Sp=37817,Mp=37818,Ep=37819,wp=37820,Tp=37821,bp=36492,Ap=36494,Rp=36495,Cp=36283,Pp=36284,ed=36285,Np=36286,HT=3200,Lp=0,GT=1,Jr="",Mn="srgb",td="srgb-linear",nd="linear",Mt="srgb",mf=7680,VT=519,WT=512,jT=513,XT=514,RS=515,YT=516,qT=517,CS=518,PS=519,$T=35044,Z_="300 es",Wi=2e3,Xl=2001;function KT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function id(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ZT(){const n=id("canvas");return n.style.display="block",n}const Q_={};function J_(...n){const e="THREE."+n.shift();console.log(e,...n)}function NS(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=NS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=NS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ra(...n){const e=n.join(" ");e in Q_||(Q_[e]=!0,Ye(...n))}function QT(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const JT={[qh]:qh,[Kh]:Jh,[Zh]:Zh,[Gl]:Qh,[$h]:$h,[Jh]:Kh,[ep]:ep,[Qh]:Gl};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=Math.PI/180,Dp=180/Math.PI;function ec(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function eb(n,e){return(n%e+e)%e}function gf(n,e,t){return(1-t)*n+t*e}function tb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nb(n,e){if(e.constructor===Float32Array)return n;const t=rg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ib(n,e){if(e.constructor===Float32Array)return n;const t=rg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const rb={DEG2RAD:_u},hg=class hg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hg.prototype.isVector2=!0;let We=hg;class Es{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],g=s[o+3];if(h!==g||l!==d||c!==p||u!==x){let _=l*d+c*p+u*x+h*g;_<0&&(d=-d,p=-p,x=-x,g=-g,_=-_);let f=1-a;if(_<.9995){const m=Math.acos(_),S=Math.sin(m);f=Math.sin(f*m)/S,a=Math.sin(a*m)/S,l=l*f+d*a,c=c*f+p*a,u=u*f+x*a,h=h*f+g*a}else{l=l*f+d*a,c=c*f+p*a,u=u*f+x*a,h=h*f+g*a;const m=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=m,c*=m,u*=m,h*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-a*p,e[t+2]=c*x+u*p+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pg=class pg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(e0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pg.prototype.isVector3=!0;let j=pg;const _f=new j,e0=new Es,mg=class mg{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],x=i[8],g=r[0],_=r[3],f=r[6],m=r[1],S=r[4],M=r[7],w=r[2],T=r[5],v=r[8];return s[0]=o*g+a*m+l*w,s[3]=o*_+a*S+l*T,s[6]=o*f+a*M+l*v,s[1]=c*g+u*m+h*w,s[4]=c*_+u*S+h*T,s[7]=c*f+u*M+h*v,s[2]=d*g+p*m+x*w,s[5]=d*_+p*S+x*T,s[8]=d*f+p*M+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=t*h+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=h*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vf.makeScale(e,t)),this}rotate(e){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vf.makeRotation(-e)),this}translate(e,t){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mg.prototype.isMatrix3=!0;let qe=mg;const vf=new qe,t0=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n0=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sb(){const n={enabled:!0,workingColorSpace:td,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=sa(r.r),r.g=sa(r.g),r.b=sa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Jr?nd:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[td]:{primaries:e,whitePoint:i,transfer:nd,toXYZ:t0,fromXYZ:n0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:t0,fromXYZ:n0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const ot=sb();function Nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let vo;class ob{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vo===void 0&&(vo=id("canvas")),vo.width=e.width,vo.height=e.height;const r=vo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=vo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=id("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nr(t[i]/255)*255):t[i]=Nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ab=0;class sg{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=ec(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xf(r[o].image)):s.push(xf(r[o]))}else s=xf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ob.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let lb=0;const yf=new j;class On extends Cs{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,i=Rr,r=Rr,s=Kn,o=ss,a=rr,l=di,c=On.DEFAULT_ANISOTROPY,u=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=ec(),this.name="",this.source=new sg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wl:e.x=e.x-Math.floor(e.x);break;case Rr:e.x=e.x<0?0:1;break;case tp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wl:e.y=e.y-Math.floor(e.y);break;case Rr:e.y=e.y<0?0:1;break;case tp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=yS;On.DEFAULT_ANISOTROPY=1;const gg=class gg{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],g=l[2],_=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(p+1)/2,w=(f+1)/2,T=(u+d)/4,v=(h+g)/4,E=(x+_)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=T/i,s=v/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=v/s,r=E/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-x)*(_-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(_-x)/m,this.y=(h-g)/m,this.z=(d-u)/m,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gg.prototype.isVector4=!0;let Xt=gg;class cb extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new On({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new sg(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends cb{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class LS extends On{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ub extends On{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const sd=class sd{constructor(e,t,i,r,s,o,a,l,c,u,h,d,p,x,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,p,x,g,_)}set(e,t,i,r,s,o,a,l,c,u,h,d,p,x,g,_){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sd().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/xo.setFromMatrixColumn(e,0).length(),s=1/xo.setFromMatrixColumn(e,1).length(),o=1/xo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d+g*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(db,e,fb)}lookAt(e,t,i){const r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Wr.crossVectors(i,oi),Wr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Wr.crossVectors(i,oi)),Wr.normalize(),Cc.crossVectors(oi,Wr),r[0]=Wr.x,r[4]=Cc.x,r[8]=oi.x,r[1]=Wr.y,r[5]=Cc.y,r[9]=oi.y,r[2]=Wr.z,r[6]=Cc.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],x=i[2],g=i[6],_=i[10],f=i[14],m=i[3],S=i[7],M=i[11],w=i[15],T=r[0],v=r[4],E=r[8],C=r[12],R=r[1],U=r[5],k=r[9],H=r[13],D=r[2],G=r[6],$=r[10],z=r[14],N=r[3],O=r[7],B=r[11],q=r[15];return s[0]=o*T+a*R+l*D+c*N,s[4]=o*v+a*U+l*G+c*O,s[8]=o*E+a*k+l*$+c*B,s[12]=o*C+a*H+l*z+c*q,s[1]=u*T+h*R+d*D+p*N,s[5]=u*v+h*U+d*G+p*O,s[9]=u*E+h*k+d*$+p*B,s[13]=u*C+h*H+d*z+p*q,s[2]=x*T+g*R+_*D+f*N,s[6]=x*v+g*U+_*G+f*O,s[10]=x*E+g*k+_*$+f*B,s[14]=x*C+g*H+_*z+f*q,s[3]=m*T+S*R+M*D+w*N,s[7]=m*v+S*U+M*G+w*O,s[11]=m*E+S*k+M*$+w*B,s[15]=m*C+S*H+M*z+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],g=e[7],_=e[11],f=e[15],m=l*p-c*d,S=a*p-c*h,M=a*d-l*h,w=o*p-c*u,T=o*d-l*u,v=o*h-a*u;return t*(g*m-_*S+f*M)-i*(x*m-_*w+f*T)+r*(x*S-g*w+f*v)-s*(x*M-g*T+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],g=e[13],_=e[14],f=e[15],m=t*a-i*o,S=t*l-r*o,M=t*c-s*o,w=i*l-r*a,T=i*c-s*a,v=r*c-s*l,E=u*g-h*x,C=u*_-d*x,R=u*f-p*x,U=h*_-d*g,k=h*f-p*g,H=d*f-p*_,D=m*H-S*k+M*U+w*R-T*C+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return e[0]=(a*H-l*k+c*U)*G,e[1]=(r*k-i*H-s*U)*G,e[2]=(g*v-_*T+f*w)*G,e[3]=(d*T-h*v-p*w)*G,e[4]=(l*R-o*H-c*C)*G,e[5]=(t*H-r*R+s*C)*G,e[6]=(_*M-x*v-f*S)*G,e[7]=(u*v-d*M+p*S)*G,e[8]=(o*k-a*R+c*E)*G,e[9]=(i*R-t*k-s*E)*G,e[10]=(x*T-g*M+f*m)*G,e[11]=(h*M-u*T-p*m)*G,e[12]=(a*C-o*U-l*E)*G,e[13]=(t*U-i*C+r*E)*G,e[14]=(g*S-x*w-_*m)*G,e[15]=(u*w-h*S+d*m)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,x=s*h,g=o*u,_=o*h,f=a*h,m=l*c,S=l*u,M=l*h,w=i.x,T=i.y,v=i.z;return r[0]=(1-(g+f))*w,r[1]=(p+M)*w,r[2]=(x-S)*w,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(d+f))*T,r[6]=(_+m)*T,r[7]=0,r[8]=(x+S)*v,r[9]=(_-m)*v,r[10]=(1-(d+g))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=xo.set(r[0],r[1],r[2]).length();const a=xo.set(r[4],r[5],r[6]).length(),l=xo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);const c=1/o,u=1/a,h=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,t.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Wi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let x,g;if(l)x=s/(o-s),g=o*s/(o-s);else if(a===Wi)x=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Xl)x=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Wi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let x,g;if(l)x=1/(o-s),g=o/(o-s);else if(a===Wi)x=-2/(o-s),g=-(o+s)/(o-s);else if(a===Xl)x=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};sd.prototype.isMatrix4=!0;let Bt=sd;const xo=new j,Fi=new Bt,db=new j(0,0,0),fb=new j(1,1,1),Wr=new j,Cc=new j,oi=new j,i0=new Bt,r0=new Es;class ws{constructor(e=0,t=0,i=0,r=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return i0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(i0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return r0.setFromEuler(this),this.setFromQuaternion(r0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";class og{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hb=0;const s0=new j,yo=new Es,mr=new Bt,Pc=new j,Wa=new j,pb=new j,mb=new Es,o0=new j(1,0,0),a0=new j(0,1,0),l0=new j(0,0,1),c0={type:"added"},gb={type:"removed"},So={type:"childadded",child:null},Sf={type:"childremoved",child:null};class bn extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=ec(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new j,t=new ws,i=new Es,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new qe}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new og,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(o0,e)}rotateY(e){return this.rotateOnAxis(a0,e)}rotateZ(e){return this.rotateOnAxis(l0,e)}translateOnAxis(e,t){return s0.copy(e).applyQuaternion(this.quaternion),this.position.add(s0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o0,e)}translateY(e){return this.translateOnAxis(a0,e)}translateZ(e){return this.translateOnAxis(l0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(Wa,Pc,this.up):mr.lookAt(Pc,Wa,this.up),this.quaternion.setFromRotationMatrix(mr),r&&(mr.extractRotation(r.matrixWorld),yo.setFromRotationMatrix(mr),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(c0),So.child=e,this.dispatchEvent(So),So.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gb),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(c0),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bn.DEFAULT_UP=new j(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class sr extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _b={type:"move"};class Mf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const _=t.getJointPose(g,i),f=this._getHandJoint(c,g);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new sr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const DS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function Ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=eb(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ef(o,s,e+1/3),this.g=Ef(o,s,e),this.b=Ef(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const i=DS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ot.workingToColorSpace(Ln.copy(this),e),Math.round(nt(Ln.r*255,0,255))*65536+Math.round(nt(Ln.g*255,0,255))*256+Math.round(nt(Ln.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Ln.copy(this),t);const i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Mn){ot.workingToColorSpace(Ln.copy(this),e);const t=Ln.r,i=Ln.g,r=Ln.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(Nc);const i=gf(jr.h,Nc.h,t),r=gf(jr.s,Nc.s,t),s=gf(jr.l,Nc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Xe;Xe.NAMES=DS;class vb extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ki=new j,gr=new j,wf=new j,_r=new j,Mo=new j,Eo=new j,u0=new j,Tf=new j,bf=new j,Af=new j,Rf=new Xt,Cf=new Xt,Pf=new Xt;class Vi{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ki.subVectors(e,t),r.cross(ki);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ki.subVectors(r,t),gr.subVectors(i,t),wf.subVectors(e,t);const o=ki.dot(ki),a=ki.dot(gr),l=ki.dot(wf),c=gr.dot(gr),u=gr.dot(wf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_r.x),l.addScaledVector(o,_r.y),l.addScaledVector(a,_r.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Rf.setScalar(0),Cf.setScalar(0),Pf.setScalar(0),Rf.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,i),Pf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rf,s.x),o.addScaledVector(Cf,s.y),o.addScaledVector(Pf,s.z),o}static isFrontFacing(e,t,i,r){return ki.subVectors(i,t),gr.subVectors(e,t),ki.cross(gr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),ki.cross(gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Mo.subVectors(r,i),Eo.subVectors(s,i),Tf.subVectors(e,i);const l=Mo.dot(Tf),c=Eo.dot(Tf);if(l<=0&&c<=0)return t.copy(i);bf.subVectors(e,r);const u=Mo.dot(bf),h=Eo.dot(bf);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Mo,o);Af.subVectors(e,s);const p=Mo.dot(Af),x=Eo.dot(Af);if(x>=0&&p<=x)return t.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Eo,a);const _=u*x-p*h;if(_<=0&&h-u>=0&&p-x>=0)return u0.subVectors(s,r),a=(h-u)/(h-u+(p-x)),t.copy(r).addScaledVector(u0,a);const f=1/(_+g+d);return o=g*f,a=d*f,t.copy(i).addScaledVector(Mo,o).addScaledVector(Eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class tc{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(s,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Dc.subVectors(this.max,ja),wo.subVectors(e.a,ja),To.subVectors(e.b,ja),bo.subVectors(e.c,ja),Xr.subVectors(To,wo),Yr.subVectors(bo,To),Ds.subVectors(wo,bo);let t=[0,-Xr.z,Xr.y,0,-Yr.z,Yr.y,0,-Ds.z,Ds.y,Xr.z,0,-Xr.x,Yr.z,0,-Yr.x,Ds.z,0,-Ds.x,-Xr.y,Xr.x,0,-Yr.y,Yr.x,0,-Ds.y,Ds.x,0];return!Nf(t,wo,To,bo,Dc)||(t=[1,0,0,0,1,0,0,0,1],!Nf(t,wo,To,bo,Dc))?!1:(Ic.crossVectors(Xr,Yr),t=[Ic.x,Ic.y,Ic.z],Nf(t,wo,To,bo,Dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vr=[new j,new j,new j,new j,new j,new j,new j,new j],Bi=new j,Lc=new tc,wo=new j,To=new j,bo=new j,Xr=new j,Yr=new j,Ds=new j,ja=new j,Dc=new j,Ic=new j,Is=new j;function Nf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Is.fromArray(n,s);const a=r.x*Math.abs(Is.x)+r.y*Math.abs(Is.y)+r.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=i.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const on=new j,Uc=new We;let xb=0;class Ks extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$T,this.updateRanges=[],this.gpuType=ir,this.version=0,this._normalizationScale=e!==void 0?rg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uc.fromBufferAttribute(this,t),Uc.applyMatrix3(e),this.setXY(t,Uc.x,Uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nb(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ib(e,this.array)}}class IS extends Ks{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class US extends Ks{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Gn extends Ks{constructor(e,t,i){super(new Float32Array(e),t,i)}}const yb=new tc,Xa=new j,Lf=new j;class ag{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):yb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);const t=Xa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(Lf)),this.expandByPoint(Xa.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sb=0;const Ei=new Bt,Df=new bn,Ao=new j,ai=new tc,Ya=new tc,_n=new j;class Br extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=ec(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(KT(e)?US:IS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Df.lookAt(e),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ag);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ya.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ai.min,Ya.min),ai.expandByPoint(_n),_n.addVectors(ai.max,Ya.max),ai.expandByPoint(_n)):(ai.expandByPoint(Ya.min),ai.expandByPoint(Ya.max))}ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(Ao.fromBufferAttribute(e,c),_n.add(Ao)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ks(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new j,l[C]=new j;const u=new j,h=new j,d=new j,p=new We,x=new We,g=new We,_=new j,f=new j;function m(C,R,U){c[C]=c[R]=c[U]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,R),g.fromBufferAttribute(s,U),h.sub(u),d.sub(u),x.sub(p),g.sub(p);const k=1/(x.x*g.y-g.x*x.y);isFinite(k)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(k),f.copy(d).multiplyScalar(x.x).addScaledVector(h,-g.x).multiplyScalar(k),a[C].add(_),a[R].add(_),a[U].add(_),l[C].add(f),l[R].add(f),l[U].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){const U=S[C],k=U.start,H=U.count;for(let D=k,G=k+H;D<G;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new j,w=new j,T=new j,v=new j;function E(C){T.fromBufferAttribute(r,C),v.copy(T);const R=a[C];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(v,R);const k=w.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,R=i.count;C<R;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ks(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new j,s=new j,o=new j,a=new j,l=new j,c=new j,u=new j,h=new j;if(e)for(let d=0,p=e.count;d<p;d+=3){const x=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,x=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let f=0;f<u;f++)d[x++]=c[p++]}return new Ks(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Br,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const If=new j,Mb=new j,Eb=new qe;class wr{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=If.subVectors(i,t).cross(Mb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(If),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Eb.getNormalMatrix(e),r=this.coplanarPoint(If).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wb=0;class nc extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=ec(),this.name="",this.type="Material",this.blending=ml,this.side=io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dS,this.blendDst=fS,this.blendEquation=No,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=VT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mf,this.stencilZFail=mf,this.stencilZPass=mf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xr=new j,Uf=new j,Oc=new j,Fc=new j;class lg{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,t),xr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uf.copy(e).add(t).multiplyScalar(.5),Oc.copy(t).sub(e).normalize(),Fc.copy(this.origin).sub(Uf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Oc),a=Fc.dot(this.direction),l=-Fc.dot(Oc),c=Fc.lengthSq(),u=Math.abs(1-o*o);let h,d,p,x;if(u>0)if(h=o*l-a,d=o*a-l,x=s*u,h>=0)if(d>=-x)if(d<=x){const g=1/u;h*=g,d*=g,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Uf).addScaledVector(Oc,d),p}intersectSphere(e,t){if(e.radius<0)return null;xr.subVectors(e.center,this.origin);const i=xr.dot(this.direction),r=xr.dot(xr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,x=t.x-o.x,g=t.y-o.y,_=t.z-o.z,f=i.x-o.x,m=i.y-o.y,S=i.z-o.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(u);let v,E,C,R,U,k,H,D,G,$,z,N;if(M>=w&&M>=T?(C=l,k=h,G=x,N=f,l>=0?(v=c,E=u,R=d,U=p,H=g,D=_,$=m,z=S):(v=u,E=c,R=p,U=d,H=_,D=g,$=S,z=m)):w>=T?(C=c,k=d,G=g,N=m,c>=0?(v=u,E=l,R=p,U=h,H=_,D=x,$=S,z=f):(v=l,E=u,R=h,U=p,H=x,D=_,$=f,z=S)):(C=u,k=p,G=_,N=S,u>=0?(v=l,E=c,R=h,U=d,H=x,D=g,$=f,z=m):(v=c,E=l,R=d,U=h,H=g,D=x,$=m,z=f)),C===0)return null;const O=v/C,B=E/C,q=1/C,Q=R-O*k,ce=U-B*k,X=H-O*G,le=D-B*G,ye=$-O*N,Ce=z-B*N,ie=ye*le-Ce*X,ze=Q*Ce-ce*ye,Rt=X*ce-le*Q;if(r){if(ie<0||ze<0||Rt<0)return null}else if((ie<0||ze<0||Rt<0)&&(ie>0||ze>0||Rt>0))return null;const Fe=ie+ze+Rt;if(Fe===0)return null;const lt=q*(ie*k+ze*G+Rt*N);return(Fe>0?lt<0:lt>0)?null:this.at(lt/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xn extends nc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=hS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const d0=new Bt,Us=new lg,kc=new ag,f0=new j,Bc=new j,zc=new j,Hc=new j,Of=new j,Gc=new j,h0=new j,Vc=new j;class ue extends bn{constructor(e=new Br,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Gc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Of.fromBufferAttribute(h,e),o?Gc.addScaledVector(Of,u):Gc.addScaledVector(Of.sub(t),u))}t.add(Gc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),Us.copy(e.ray).recast(e.near),!(kc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(kc,f0)===null||Us.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(d0.copy(s).invert(),Us.copy(e.ray).applyMatrix4(d0),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const _=d[x],f=o[_.materialIndex],m=Math.max(_.start,p.start),S=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let M=m,w=S;M<w;M+=3){const T=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);r=Wc(this,f,e,i,c,u,h,T,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let _=x,f=g;_<f;_+=3){const m=a.getX(_),S=a.getX(_+1),M=a.getX(_+2);r=Wc(this,o,e,i,c,u,h,m,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const _=d[x],f=o[_.materialIndex],m=Math.max(_.start,p.start),S=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=m,w=S;M<w;M+=3){const T=M,v=M+1,E=M+2;r=Wc(this,f,e,i,c,u,h,T,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let _=x,f=g;_<f;_+=3){const m=_,S=_+1,M=_+2;r=Wc(this,o,e,i,c,u,h,m,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Tb(n,e,t,i,r,s,o,a){let l;if(e.side===ri?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===io,a),l===null)return null;Vc.copy(a),Vc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vc);return c<t.near||c>t.far?null:{distance:c,point:Vc.clone(),object:n}}function Wc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Bc),n.getVertexPosition(l,zc),n.getVertexPosition(c,Hc);const u=Tb(n,e,t,i,Bc,zc,Hc,h0);if(u){const h=new j;Vi.getBarycoord(h0,Bc,zc,Hc,h),r&&(u.uv=Vi.getInterpolatedAttribute(r,a,l,c,h,new We)),s&&(u.uv1=Vi.getInterpolatedAttribute(s,a,l,c,h,new We)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new j,materialIndex:0};Vi.getNormal(Bc,zc,Hc,d.normal),u.face=d,u.barycoord=h}return u}class bb extends On{constructor(e=null,t=1,i=1,r,s,o,a,l,c=En,u=En,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Os=new ag,Ab=new We(.5,.5),jc=new j;class Yl{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],x=s[8],g=s[9],_=s[10],f=s[11],m=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,p-u,f-x,w-m).normalize(),r[1].setComponents(c+o,p+u,f+x,w+m).normalize(),r[2].setComponents(c+a,p+h,f+g,w+S).normalize(),r[3].setComponents(c-a,p-h,f-g,w-S).normalize(),i)r[4].setComponents(l,d,_,M).normalize(),r[5].setComponents(c-l,p-d,f-_,w-M).normalize();else if(r[4].setComponents(c-l,p-d,f-_,w-M).normalize(),t===Wi)r[5].setComponents(c+l,p+d,f+_,w+M).normalize();else if(t===Xl)r[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);const t=Ab.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(jc.x=r.normal.x>0?e.max.x:e.min.x,jc.y=r.normal.y>0?e.max.y:e.min.y,jc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const p0=new Bt;class cg{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];p0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Yl),i[r].setFromProjectionMatrix(p0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new cg().copy(this)}}class OS extends On{constructor(e=[],t=va,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Td extends On{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ya extends On{constructor(e,t,i=ur,r,s,o,a=En,l=En,c,u=Ms,h=1){if(u!==Ms&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sg(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class FS extends ya{constructor(e,t=ur,i=va,r,s,o=En,a=En,l,c=Ms){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kS extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class De extends Br{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(u,3)),this.setAttribute("uv",new Gn(h,2));function x(g,_,f,m,S,M,w,T,v,E,C){const R=M/v,U=w/E,k=M/2,H=w/2,D=T/2,G=v+1,$=E+1;let z=0,N=0;const O=new j;for(let B=0;B<$;B++){const q=B*U-H;for(let Q=0;Q<G;Q++){const ce=Q*R-k;O[g]=ce*m,O[_]=q*S,O[f]=D,c.push(O.x,O.y,O.z),O[g]=0,O[_]=0,O[f]=T>0?1:-1,u.push(O.x,O.y,O.z),h.push(Q/v),h.push(1-B/E),z+=1}}for(let B=0;B<E;B++)for(let q=0;q<v;q++){const Q=d+q+G*B,ce=d+q+G*(B+1),X=d+(q+1)+G*(B+1),le=d+(q+1)+G*B;l.push(Q,ce,le),l.push(ce,X,le),N+=6}a.addGroup(p,N,C),p+=N,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ot extends Br{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let x=0;const g=[],_=i/2;let f=0;m(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Gn(h,3)),this.setAttribute("normal",new Gn(d,3)),this.setAttribute("uv",new Gn(p,2));function m(){const M=new j,w=new j;let T=0;const v=(t-e)/i;for(let E=0;E<=s;E++){const C=[],R=E/s,U=R*(t-e)+e;for(let k=0;k<=r;k++){const H=k/r,D=H*l+a,G=Math.sin(D),$=Math.cos(D);w.x=U*G,w.y=-R*i+_,w.z=U*$,h.push(w.x,w.y,w.z),M.set(G,v,$).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-R),C.push(x++)}g.push(C)}for(let E=0;E<r;E++)for(let C=0;C<s;C++){const R=g[C][E],U=g[C+1][E],k=g[C+1][E+1],H=g[C][E+1];(e>0||C!==0)&&(u.push(R,U,H),T+=3),(t>0||C!==s-1)&&(u.push(U,k,H),T+=3)}c.addGroup(f,T,0),f+=T}function S(M){const w=x,T=new We,v=new j;let E=0;const C=M===!0?e:t,R=M===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,_*R,0),d.push(0,R,0),p.push(.5,.5),x++;const U=x;for(let k=0;k<=r;k++){const D=k/r*l+a,G=Math.cos(D),$=Math.sin(D);v.x=C*$,v.y=_*R,v.z=C*G,h.push(v.x,v.y,v.z),d.push(0,R,0),T.x=G*.5+.5,T.y=$*.5*R+.5,p.push(T.x,T.y),x++}for(let k=0;k<r;k++){const H=w+k,D=U+k;M===!0?u.push(D,D+1,H):u.push(D+1,D,H),E+=3}c.addGroup(f,E,M===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zs extends Br{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,p=[],x=[],g=[],_=[];for(let f=0;f<u;f++){const m=f*d-o;for(let S=0;S<c;S++){const M=S*h-s;x.push(M,-m,0),g.push(0,0,1),_.push(S/a),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const S=m+c*f,M=m+c*(f+1),w=m+1+c*(f+1),T=m+1+c*f;p.push(S,M,T),p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new Gn(x,3)),this.setAttribute("normal",new Gn(g,3)),this.setAttribute("uv",new Gn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sa extends Br{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new j,d=new j,p=[],x=[],g=[],_=[];for(let f=0;f<=i;f++){const m=[],S=f/i,M=o+S*a,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w);let v=0;f===0&&o===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const C=E/t,R=r+C*s;h.x=-T*Math.cos(R),h.y=w,h.z=T*Math.sin(R),x.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),_.push(C+v,1-S),m.push(c++)}u.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const S=u[f][m+1],M=u[f][m],w=u[f+1][m],T=u[f+1][m+1];(f!==0||o>0)&&p.push(S,M,T),(f!==i-1||l<Math.PI)&&p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new Gn(x,3)),this.setAttribute("normal",new Gn(g,3)),this.setAttribute("uv",new Gn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ma(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(m0(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(m0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Bn(n){const e={};for(let t=0;t<n.length;t++){const i=Ma(n[t]);for(const r in i)e[r]=i[r]}return e}function m0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rb(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function BS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Cb={clone:Ma,merge:Bn};var Pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class so extends nc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pb,this.fragmentShader=Nb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=Rb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new We().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lb extends so{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends nc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lp,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class g0 extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ra('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ra('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Db extends nc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=HT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ib extends nc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ug extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ub extends ug{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ff=new Bt,_0=new j,v0=new j;class zS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yl,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),v0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ff,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Xl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xc=new j,Yc=new Es,$i=new j;class HS extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xc,Yc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,Yc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Xc,Yc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,Yc,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qr=new j,x0=new We,y0=new We;class Ai extends HS{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Dp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_u*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dp*2*Math.atan(Math.tan(_u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,x0,y0),t.subVectors(y0,x0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_u*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ob extends zS{constructor(){super(new Ai(90,1,.5,500)),this.isPointLightShadow=!0}}class S0 extends ug{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ob}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class GS extends HS{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fb extends zS{constructor(){super(new GS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class M0 extends ug{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Fb}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ro=-90,Co=1;class Ip extends bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ai(Ro,Co,e,t);r.layers=this.layers,this.add(r);const s=new Ai(Ro,Co,e,t);s.layers=this.layers,this.add(s);const o=new Ai(Ro,Co,e,t);o.layers=this.layers,this.add(o);const a=new Ai(Ro,Co,e,t);a.layers=this.layers,this.add(a);const l=new Ai(Ro,Co,e,t);l.layers=this.layers,this.add(l);const c=new Ai(Ro,Co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class kb extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const E0=new Bt;class Bb{constructor(e,t,i=0,r=1/0){this.ray=new lg(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new og,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return E0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E0),this}intersectObject(e,t=!0,i=[]){return Up(e,this,i,t),i.sort(w0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Up(e[r],this,i,t);return i.sort(w0),i}}function w0(n,e){return n.distance-e.distance}function Up(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Up(s[o],e,t,!0)}}class T0{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class zb extends Cs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function b0(n,e,t,i){const r=Hb(i);switch(t){case TS:return n*e;case AS:return n*e/r.components*r.byteLength;case tg:return n*e/r.components*r.byteLength;case ro:return n*e*2/r.components*r.byteLength;case ng:return n*e*2/r.components*r.byteLength;case bS:return n*e*3/r.components*r.byteLength;case rr:return n*e*4/r.components*r.byteLength;case ig:return n*e*4/r.components*r.byteLength;case hu:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mu:case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ip:case sp:return Math.max(n,16)*Math.max(e,8)/4;case np:case rp:return Math.max(n,8)*Math.max(e,8)/2;case op:case ap:case cp:case up:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lp:case Ju:case dp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _p:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bp:case Ap:case Rp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cp:case Pp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ed:case Np:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hb(n){switch(n){case di:case SS:return{byteLength:1,components:1};case jl:case MS:case dr:return{byteLength:2,components:1};case Jm:case eg:return{byteLength:2,components:4};case ur:case Qm:case ir:return{byteLength:4,components:1};case ES:case wS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Km}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Km);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function VS(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Gb(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){const x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const g=h[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Vb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wb=`#ifdef USE_ALPHAHASH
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
#endif`,jb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$b=`#ifdef USE_AOMAP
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
#endif`,Kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zb=`#ifdef USE_BATCHING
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
#endif`,Qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nA=`#ifdef USE_IRIDESCENCE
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
#endif`,iA=`#ifdef USE_BUMPMAP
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
#endif`,rA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fA=`#define PI 3.141592653589793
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
} // validated`,hA=`vec3 transformedNormal = objectNormal;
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
#endif`,pA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_A=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vA="gl_FragColor = linearToOutputTexel( gl_FragColor );",xA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yA=`#ifdef USE_ENVMAP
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
#endif`,SA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,MA=`#ifdef USE_ENVMAP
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
#endif`,EA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wA=`#ifdef USE_ENVMAP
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
#endif`,TA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CA=`#ifdef USE_GRADIENTMAP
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
}`,PA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,IA=`#ifdef USE_ENVMAP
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
#endif`,UA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BA=`PhysicalMaterial material;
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
#endif`,zA=`uniform sampler2D dfgLUT;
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
}`,HA=`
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
#endif`,GA=`#if defined( RE_IndirectDiffuse )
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
#endif`,VA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$A=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,QA=`#if defined( USE_POINTS_UV )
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
#endif`,JA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nR=`#if defined( USE_MORPHCOLORS )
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
#endif`,iR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rR=`#ifdef USE_MORPHTARGETS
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
#endif`,sR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dR=`#ifdef USE_NORMALMAP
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
#endif`,fR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_R=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ER=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AR=`float getShadowMask() {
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
}`,RR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CR=`#ifdef USE_SKINNING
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
#endif`,PR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NR=`#ifdef USE_SKINNING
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
#endif`,LR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OR=`#ifdef USE_TRANSMISSION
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
#endif`,FR=`#ifdef USE_TRANSMISSION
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
#endif`,kR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const GR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VR=`uniform sampler2D t2D;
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
}`,WR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jR=`uniform float backgroundBlurriness;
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
}`,XR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qR=`#include <common>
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
}`,$R=`#if DEPTH_PACKING == 3200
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
}`,KR=`#define DISTANCE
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
}`,ZR=`#define DISTANCE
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
}`,QR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eC=`uniform float scale;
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
}`,tC=`uniform vec3 diffuse;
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
}`,nC=`#include <common>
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
}`,iC=`uniform vec3 diffuse;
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
}`,rC=`#define LAMBERT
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
}`,sC=`#define LAMBERT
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
}`,oC=`#define MATCAP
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
}`,aC=`#define MATCAP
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
}`,lC=`#define NORMAL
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
}`,cC=`#define NORMAL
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
}`,uC=`#define PHONG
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
}`,dC=`#define PHONG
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
}`,fC=`#define STANDARD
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
}`,hC=`#define STANDARD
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
}`,pC=`#define TOON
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
}`,mC=`#define TOON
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
}`,gC=`uniform float size;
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
}`,_C=`uniform vec3 diffuse;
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
}`,vC=`#include <common>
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
}`,xC=`uniform vec3 color;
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
}`,yC=`uniform float rotation;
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
}`,SC=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Vb,alphahash_pars_fragment:Wb,alphamap_fragment:jb,alphamap_pars_fragment:Xb,alphatest_fragment:Yb,alphatest_pars_fragment:qb,aomap_fragment:$b,aomap_pars_fragment:Kb,batching_pars_vertex:Zb,batching_vertex:Qb,begin_vertex:Jb,beginnormal_vertex:eA,bsdfs:tA,iridescence_fragment:nA,bumpmap_pars_fragment:iA,clipping_planes_fragment:rA,clipping_planes_pars_fragment:sA,clipping_planes_pars_vertex:oA,clipping_planes_vertex:aA,color_fragment:lA,color_pars_fragment:cA,color_pars_vertex:uA,color_vertex:dA,common:fA,defaultnormal_vertex:hA,displacementmap_pars_vertex:pA,displacementmap_vertex:mA,emissivemap_fragment:gA,emissivemap_pars_fragment:_A,colorspace_fragment:vA,colorspace_pars_fragment:xA,envmap_fragment:yA,envmap_common_pars_fragment:SA,envmap_pars_fragment:MA,envmap_pars_vertex:EA,envmap_physical_pars_fragment:IA,envmap_vertex:wA,fog_vertex:TA,fog_pars_vertex:bA,fog_fragment:AA,fog_pars_fragment:RA,gradientmap_pars_fragment:CA,lightmap_pars_fragment:PA,lights_lambert_fragment:NA,lights_lambert_pars_fragment:LA,lights_pars_begin:DA,lights_toon_fragment:UA,lights_toon_pars_fragment:OA,lights_phong_fragment:FA,lights_phong_pars_fragment:kA,lights_physical_fragment:BA,lights_physical_pars_fragment:zA,lights_fragment_begin:HA,lights_fragment_maps:GA,lights_fragment_end:VA,lightprobes_pars_fragment:WA,logdepthbuf_fragment:jA,logdepthbuf_pars_fragment:XA,logdepthbuf_pars_vertex:YA,logdepthbuf_vertex:qA,map_fragment:$A,map_pars_fragment:KA,map_particle_fragment:ZA,map_particle_pars_fragment:QA,metalnessmap_fragment:JA,metalnessmap_pars_fragment:eR,morphinstance_vertex:tR,morphcolor_vertex:nR,morphnormal_vertex:iR,morphtarget_pars_vertex:rR,morphtarget_vertex:sR,normal_fragment_begin:oR,normal_fragment_maps:aR,normal_pars_fragment:lR,normal_pars_vertex:cR,normal_vertex:uR,normalmap_pars_fragment:dR,clearcoat_normal_fragment_begin:fR,clearcoat_normal_fragment_maps:hR,clearcoat_pars_fragment:pR,iridescence_pars_fragment:mR,opaque_fragment:gR,packing:_R,premultiplied_alpha_fragment:vR,project_vertex:xR,dithering_fragment:yR,dithering_pars_fragment:SR,roughnessmap_fragment:MR,roughnessmap_pars_fragment:ER,shadowmap_pars_fragment:wR,shadowmap_pars_vertex:TR,shadowmap_vertex:bR,shadowmask_pars_fragment:AR,skinbase_vertex:RR,skinning_pars_vertex:CR,skinning_vertex:PR,skinnormal_vertex:NR,specularmap_fragment:LR,specularmap_pars_fragment:DR,tonemapping_fragment:IR,tonemapping_pars_fragment:UR,transmission_fragment:OR,transmission_pars_fragment:FR,uv_pars_fragment:kR,uv_pars_vertex:BR,uv_vertex:zR,worldpos_vertex:HR,background_vert:GR,background_frag:VR,backgroundCube_vert:WR,backgroundCube_frag:jR,cube_vert:XR,cube_frag:YR,depth_vert:qR,depth_frag:$R,distance_vert:KR,distance_frag:ZR,equirect_vert:QR,equirect_frag:JR,linedashed_vert:eC,linedashed_frag:tC,meshbasic_vert:nC,meshbasic_frag:iC,meshlambert_vert:rC,meshlambert_frag:sC,meshmatcap_vert:oC,meshmatcap_frag:aC,meshnormal_vert:lC,meshnormal_frag:cC,meshphong_vert:uC,meshphong_frag:dC,meshphysical_vert:fC,meshphysical_frag:hC,meshtoon_vert:pC,meshtoon_frag:mC,points_vert:gC,points_frag:_C,shadow_vert:vC,shadow_frag:xC,sprite_vert:yC,sprite_frag:SC},we={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ji={basic:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Bn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Bn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Bn([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Bn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Bn([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Bn([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Bn([we.common,we.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Bn([we.lights,we.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ji.physical={uniforms:Bn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const qc={r:0,b:0,g:0},MC=new Bt,WS=new qe;WS.set(-1,0,0,0,1,0,0,0,1);function EC(n,e,t,i,r,s){const o=new Xe(0);let a=r===!0?0:1,l,c,u=null,h=0,d=null;function p(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const M=m.backgroundBlurriness>0;S=e.get(S,M)}return S}function x(m){let S=!1;const M=p(m);M===null?_(o,a):M&&M.isColor&&(_(M,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(m,S){const M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new ue(new De(1,1,1),new so({name:"BackgroundCubeMaterial",uniforms:Ma(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(MC.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(WS),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==Mt,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ue(new Zs(2,2),new so({name:"BackgroundMaterial",uniforms:Ma(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,S){m.getRGB(qc,BS(n)),t.buffers.color.setClear(qc.r,qc.g,qc.b,S,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,S=1){o.set(m),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:x,addToRenderList:g,dispose:f}}function wC(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(U,k,H,D,G){let $=!1;const z=h(U,D,H,k);s!==z&&(s=z,c(s.object)),$=p(U,D,H,G),$&&x(U,D,H,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(U,k,H,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,k,H,D){const G=D.wireframe===!0;let $=i[k.id];$===void 0&&($={},i[k.id]=$);const z=U.isInstancedMesh===!0?U.id:0;let N=$[z];N===void 0&&(N={},$[z]=N);let O=N[H.id];O===void 0&&(O={},N[H.id]=O);let B=O[G];return B===void 0&&(B=d(l()),O[G]=B),B}function d(U){const k=[],H=[],D=[];for(let G=0;G<t;G++)k[G]=0,H[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:D,object:U,attributes:{},index:null}}function p(U,k,H,D){const G=s.attributes,$=k.attributes;let z=0;const N=H.getAttributes();for(const O in N)if(N[O].location>=0){const q=G[O];let Q=$[O];if(Q===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;z++}return s.attributesNum!==z||s.index!==D}function x(U,k,H,D){const G={},$=k.attributes;let z=0;const N=H.getAttributes();for(const O in N)if(N[O].location>=0){let q=$[O];q===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(q=U.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),G[O]=Q,z++}s.attributes=G,s.attributesNum=z,s.index=D}function g(){const U=s.newAttributes;for(let k=0,H=U.length;k<H;k++)U[k]=0}function _(U){f(U,0)}function f(U,k){const H=s.newAttributes,D=s.enabledAttributes,G=s.attributeDivisors;H[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),G[U]!==k&&(n.vertexAttribDivisor(U,k),G[U]=k)}function m(){const U=s.newAttributes,k=s.enabledAttributes;for(let H=0,D=k.length;H<D;H++)k[H]!==U[H]&&(n.disableVertexAttribArray(H),k[H]=0)}function S(U,k,H,D,G,$,z){z===!0?n.vertexAttribIPointer(U,k,H,G,$):n.vertexAttribPointer(U,k,H,D,G,$)}function M(U,k,H,D){g();const G=D.attributes,$=H.getAttributes(),z=k.defaultAttributeValues;for(const N in $){const O=$[N];if(O.location>=0){let B=G[N];if(B===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(B=U.instanceColor)),B!==void 0){const q=B.normalized,Q=B.itemSize,ce=e.get(B);if(ce===void 0)continue;const X=ce.buffer,le=ce.type,ye=ce.bytesPerElement,Ce=le===n.INT||le===n.UNSIGNED_INT||B.gpuType===Qm;if(B.isInterleavedBufferAttribute){const ie=B.data,ze=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Rt=B.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Fe=0;Fe<O.locationSize;Fe++)f(O.location+Fe,ie.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)_(O.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Fe=0;Fe<O.locationSize;Fe++)S(O.location+Fe,Q/O.locationSize,le,q,ze*ye,(Rt+Q/O.locationSize*Fe)*ye,Ce)}else{if(B.isInstancedBufferAttribute){for(let ie=0;ie<O.locationSize;ie++)f(O.location+ie,B.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ie=0;ie<O.locationSize;ie++)_(O.location+ie);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ie=0;ie<O.locationSize;ie++)S(O.location+ie,Q/O.locationSize,le,q,Q*ye,Q/O.locationSize*ie*ye,Ce)}}else if(z!==void 0){const q=z[N];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(O.location,q);break;case 3:n.vertexAttrib3fv(O.location,q);break;case 4:n.vertexAttrib4fv(O.location,q);break;default:n.vertexAttrib1fv(O.location,q)}}}}m()}function w(){C();for(const U in i){const k=i[U];for(const H in k){const D=k[H];for(const G in D){const $=D[G];for(const z in $)u($[z].object),delete $[z];delete D[G]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;const k=i[U.id];for(const H in k){const D=k[H];for(const G in D){const $=D[G];for(const z in $)u($[z].object),delete $[z];delete D[G]}}delete i[U.id]}function v(U){for(const k in i){const H=i[k];for(const D in H){const G=H[D];if(G[U.id]===void 0)continue;const $=G[U.id];for(const z in $)u($[z].object),delete $[z];delete G[U.id]}}}function E(U){for(const k in i){const H=i[k],D=U.isInstancedMesh===!0?U.id:0,G=H[D];if(G!==void 0){for(const $ in G){const z=G[$];for(const N in z)u(z[N].object),delete z[N];delete G[$]}delete H[D],Object.keys(H).length===0&&delete i[k]}}}function C(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:_,disableUnusedAttributes:m}}function TC(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function bC(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==rr&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const E=v===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==di&&v!==ir&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:T}}function AC(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const x=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):c();else{const m=s?0:i,S=m*4;let M=f.clippingState||null;l.value=M,M=u(x,d,S,p);for(let w=0;w!==S;++w)M[w]=t[w];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,x){const g=h!==null?h.length:0;let _=null;if(g!==0){if(_=l.value,x!==!0||_===null){const f=p+g*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<f)&&(_=new Float32Array(f));for(let S=0,M=p;S!==g;++S,M+=4)o.copy(h[S]).applyMatrix4(m,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}class dg extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new OS(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new De(5,5,5),s=new so({name:"CubemapFromEquirect",uniforms:Ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:ia});s.uniforms.tEquirect.value=t;const o=new ue(r,s),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=Kn),new Ip(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const A0=256,RC=3,CC=20,jS=256,XS=16,PC=3,NC=new j,LC=new Xe;class rd{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ip(1,10,null),this._boxMesh=new ue(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=NC}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(LC));const _=new Ip(i,r,u);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(A0,tb(e))}_fromTexture(e,t){e.mapping===va||e.mapping===Vl?this._setSize(e.image.length===0?A0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=R0(e,!1,!1),i=Math.log2(e)-RC;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=R0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===va||e.mapping===Vl?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=DC(),this._integrationMaterial=IC());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/XS);for(let o=0;o<=i;o++){const a=rd.lodToRoughness(o,i);if(o>i-PC)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(jS*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=UC());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function R0(n,e,t){return new dg(n,{minFilter:ss,generateMipmaps:e,type:dr,colorSpace:td,depthBuffer:t})}function ic(n,e,t){return new so({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:ri,blending:ia,depthTest:!1,depthWrite:!1})}function DC(){return ic("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jS}u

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
	`)}function IC(){return ic("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:XS}},`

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
	`)}function UC(){return ic("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CC}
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
	`)}function C0(){return ic("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function P0(){return ic("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function OC(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===ff||p===hf)if(e.has(d)){const x=e.get(d).texture;return a(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const g=new dg(x.height);return g.fromEquirectangularTexture(n,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,x=p===ff||p===hf,g=p===va||p===Vl;if(x||g){let _=t.get(d);const f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new rd(n)),_=x?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const m=d.image;return x&&m&&m.height>0||g&&m&&l(m)?(i===null&&(i=new rd(n)),_=x?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function a(d,p){return p===ff?d.mapping=va:p===hf&&(d.mapping=Vl),d}function l(d){let p=0;const x=6;for(let g=0;g<x;g++)d[g]!==void 0&&p++;return p===x}function c(d){const p=d.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function FC(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ra("WebGLRenderer: "+i+" extension not supported."),r}}}function kC(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);const g=s.get(x);g&&(e.remove(g),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,g){return r[g.id]!==void 0||(g.addEventListener("dispose",a),r[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(x){const g=x.attributes;for(const _ in g)e.update(g[_],n.ARRAY_BUFFER)}function h(x){const g=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const m=g!==null?g.array.length:_.array.length/3-1,S=_.count>=65535?US:IS,M=new S(Math.ceil(m/3)*6,1),w=M.array;if(g!==null){const v=g.array;f=g.version;for(let E=0,C=0;E<m;E+=3){const R=v[E+0],U=v[E+1],k=v[E+2];w[C++]=R,w[C++]=U,w[C++]=U,w[C++]=k,w[C++]=k,w[C++]=R}}else{f=_.version;for(let v=0,E=0;v<m;v+=3){const C=v+0,R=v+1,U=v+2;w[E++]=C,w[E++]=R,w[E++]=R,w[E++]=U,w[E++]=U,w[E++]=C}}M.version=f;const T=s.get(x);T&&e.remove(T),s.set(x,M)}function d(x){const g=s.get(x);if(g){const _=x.index;_!==null&&g.version<_.version&&h(x)}else h(x);return s.get(x)}function p(){for(const x in r){const g=r[x].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function BC(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function zC(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function HC(n,e,t){const i=new WeakMap,r=new Xt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let R=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;x===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let w=a.attributes.position.count*M,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const v=new Float32Array(w*T*4*h),E=new LS(v,w,T,h);E.type=ir,E.needsUpdate=!0;const C=M*4;for(let U=0;U<h;U++){const k=f[U],H=m[U],D=S[U],G=w*T*4*U;for(let $=0;$<k.count;$++){const z=$*C;x===!0&&(r.fromBufferAttribute(k,$),v[G+z+0]=r.x,v[G+z+1]=r.y,v[G+z+2]=r.z,v[G+z+3]=0),g===!0&&(r.fromBufferAttribute(H,$),v[G+z+4]=r.x,v[G+z+5]=r.y,v[G+z+6]=r.z,v[G+z+7]=0),_===!0&&(r.fromBufferAttribute(D,$),v[G+z+8]=r.x,v[G+z+9]=r.y,v[G+z+10]=r.z,v[G+z+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new We(w,T)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const g=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function GC(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const VC={[pS]:"LINEAR_TONE_MAPPING",[mS]:"REINHARD_TONE_MAPPING",[gS]:"CINEON_TONE_MAPPING",[Zm]:"ACES_FILMIC_TONE_MAPPING",[vS]:"AGX_TONE_MAPPING",[xS]:"NEUTRAL_TONE_MAPPING",[_S]:"CUSTOM_TONE_MAPPING"};function WC(n,e,t,i,r,s){const o=new lr(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Br;u.setAttribute("position",new Gn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Gn([0,2,0,0,2,0],2));const h=new Lb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(u,h),p=new GS(-1,1,1,-1,0,1);let x=null,g=null,_=!1,f,m=null,S=[],M=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let v=0;v<S.length;v++){const E=S[v];E.setSize&&E.setSize(w,T)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const T=o.width,v=o.height;S.length>0&&a===null&&(a=new lr(T,v,{type:dr,depthBuffer:!1,stencilBuffer:!1}),l=new lr(T,v,{type:dr,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&S.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ya(T,v),s===!0&&(c.format=os,c.type=xa)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<S.length;C++){const R=S[C];R.setSize&&R.setSize(T,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(_||w.toneMapping===Pr&&S.length===0)return!1;if(m=T,T!==null){const v=T.width,E=T.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=Pr,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=f,_=!0;let v=o,E=a;for(let C=0;C<S.length;C++){const R=S[C];R.enabled!==!1&&(R.render(w,E,v,T),R.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(x!==w.outputColorSpace||g!==w.toneMapping){x=w.outputColorSpace,g=w.toneMapping,h.defines={},ot.getTransfer(x)===Mt&&(h.defines.SRGB_TRANSFER="");const C=VC[g];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(m),w.render(d,p),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const YS=new On,qS=new ya(1,1),$S=new FS(1),KS=new LS,ZS=new ub,QS=new OS,N0=[],L0=[],D0=new Float32Array(16),I0=new Float32Array(9),U0=new Float32Array(4);function ba(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=N0[r];if(s===void 0&&(s=new Float32Array(r),N0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bd(n,e){let t=L0[e];t===void 0&&(t=new Int32Array(e),L0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function XC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function YC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function qC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function $C(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;U0.set(i),n.uniformMatrix2fv(this.addr,!1,U0),gn(t,i)}}function KC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;I0.set(i),n.uniformMatrix3fv(this.addr,!1,I0),gn(t,i)}}function ZC(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;D0.set(i),n.uniformMatrix4fv(this.addr,!1,D0),gn(t,i)}}function QC(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function JC(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function e2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function t2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function n2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function r2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function s2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function Ad(n){return n.version===0&&(n.compareFunction=PS,n.needsUpdate=!0),n}function o2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ad(qS):s=YS,t.setTexture2D(e||s,r)}function a2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ZS,r)}function l2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ad($S):s=QS,t.setTextureCube(e||s,r)}function c2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||KS,r)}function u2(n){switch(n){case 5126:return jC;case 35664:return XC;case 35665:return YC;case 35666:return qC;case 35674:return $C;case 35675:return KC;case 35676:return ZC;case 5124:case 35670:return QC;case 35667:case 35671:return JC;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return r2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return c2}}function d2(n,e){n.uniform1fv(this.addr,e)}function f2(n,e){const t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function h2(n,e){const t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function p2(n,e){const t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function m2(n,e){const t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g2(n,e){const t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _2(n,e){const t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function v2(n,e){n.uniform1iv(this.addr,e)}function x2(n,e){n.uniform2iv(this.addr,e)}function y2(n,e){n.uniform3iv(this.addr,e)}function S2(n,e){n.uniform4iv(this.addr,e)}function M2(n,e){n.uniform1uiv(this.addr,e)}function E2(n,e){n.uniform2uiv(this.addr,e)}function w2(n,e){n.uniform3uiv(this.addr,e)}function T2(n,e){n.uniform4uiv(this.addr,e)}function b2(n,e,t){const i=this.cache,r=e.length,s=bd(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ad(qS):o=YS;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function A2(n,e,t){const i=this.cache,r=e.length,s=bd(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ZS,s[o])}function R2(n,e,t){const i=this.cache,r=e.length,s=bd(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ad($S):o=QS;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function C2(n,e,t){const i=this.cache,r=e.length,s=bd(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||KS,s[o])}function P2(n){switch(n){case 5126:return d2;case 35664:return f2;case 35665:return h2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return _2;case 5124:case 35670:return v2;case 35667:case 35671:return x2;case 35668:case 35672:return y2;case 35669:case 35673:return S2;case 5125:return M2;case 36294:return E2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}class N2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u2(t.type)}}class L2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P2(t.type)}}class D2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const kf=/(\w+)(\])?(\[|\.)?/g;function O0(n,e){n.seq.push(e),n.map[e.id]=e}function I2(n,e,t){const i=n.name,r=i.length;for(kf.lastIndex=0;;){const s=kf.exec(i),o=kf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){O0(t,c===void 0?new N2(a,n,e):new L2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new D2(a),O0(t,h)),t=h}}}class vu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);I2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function F0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const U2=37297;let O2=0;function F2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const k0=new qe;function k2(n){ot._getMatrix(k0,ot.workingColorSpace,n);const e=`mat3( ${k0.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case nd:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function B0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+F2(n.getShaderSource(e),a)}else return s}function B2(n,e){const t=k2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const z2={[pS]:"Linear",[mS]:"Reinhard",[gS]:"Cineon",[Zm]:"ACESFilmic",[vS]:"AgX",[xS]:"Neutral",[_S]:"Custom"};function H2(n,e){const t=z2[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $c=new j;function G2(){ot.getLuminanceCoefficients($c);const n=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function W2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function j2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function nl(n){return n!==""}function z0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function H0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const X2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Op(n){return n.replace(X2,Y2)}function Y2(n,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Op(t)}const q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(n){return n.replace(q2,$2)}function $2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function V0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const K2={[fu]:"SHADOWMAP_TYPE_PCF",[tl]:"SHADOWMAP_TYPE_VSM"};function Z2(n){return K2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Q2={[Vl]:"ENVMAP_MODE_REFRACTION"};function J2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const eP={[hS]:"ENVMAP_BLENDING_MULTIPLY",[kT]:"ENVMAP_BLENDING_MIX",[BT]:"ENVMAP_BLENDING_ADD"};function tP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eP[n.combine]||"ENVMAP_BLENDING_NONE"}function nP(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Z2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=J2(t),h=tP(t),d=V2(t),p=W2(s),x=r.createProgram();let g,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(nl).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(nl).join(`
`),_.length>0&&(_+=`
`)):(g=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),_=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?Je.tonemapping_pars_fragment:"",t.toneMapping!==Pr?H2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,B2("linearToOutputTexel",t.outputColorSpace),G2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),o=Op(o),o=z0(o,t),o=H0(o,t),a=Op(a),a=z0(a,t),a=H0(a,t),o=G0(o),a=G0(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",t.glslVersion===Z_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Z_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=f+g+o,S=f+_+a,M=F0(r,r.VERTEX_SHADER,m),w=F0(r,r.FRAGMENT_SHADER,S);r.attachShader(x,M),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(M)||"",H=r.getShaderInfoLog(w)||"",D=U.trim(),G=k.trim(),$=H.trim();let z=!0,N=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,w);else{const O=B0(r,M,"vertex"),B=B0(r,w,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+B)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(G===""||$==="")&&(N=!1);N&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:G,prefix:g},fragmentShader:{log:$,prefix:_}})}r.deleteShader(M),r.deleteShader(w),v=new vu(r,x),E=j2(r,x)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(x,U2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let iP=0;class rP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sP(e),t.set(e,i)),i}}class sP{constructor(e){this.id=iP++,this.code=e,this.usedTimes=0}}function oP(n){return n===ro||n===Ju||n===ed}function aP(n,e,t,i,r,s){const o=new og,a=new rP,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,E,C,R,U,k){const H=R.fog,D=U.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||G,$),N=d[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=B!==void 0?B.length:0;let Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let ce,X,le,ye;if(N){const Me=Ji[N];ce=Me.vertexShader,X=Me.fragmentShader}else{ce=v.vertexShader,X=v.fragmentShader;const Me=a.getVertexShaderStage(v),ft=a.getFragmentShaderStage(v);a.update(v,Me,ft),le=Me.id,ye=ft.id}const Ce=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,Fe=!!v.map,lt=!!v.matcap,mt=!!z,He=mt&&z.isPMREMTexture===!0,bt=!!v.aoMap,wt=!!v.lightMap,Ze=!!v.bumpMap&&v.wireframe===!1,Ue=!!v.normalMap,Dt=!!v.displacementMap,Ie=!!v.emissiveMap,$t=!!v.metalnessMap,It=!!v.roughnessMap,ne=v.anisotropy>0,L=v.clearcoat>0,it=v.diffuseRoughness>0,tt=v.dispersion>0,vt=v.retroreflectivity>0,Se=v.iridescence>0,xt=v.sheen>0,Be=v.transmission>0,Ge=ne&&!!v.anisotropyMap,P=L&&!!v.clearcoatMap,b=L&&!!v.clearcoatNormalMap,W=L&&!!v.clearcoatRoughnessMap,oe=it&&!!v.diffuseRoughnessMap,re=Se&&!!v.iridescenceMap,he=Se&&!!v.iridescenceThicknessMap,ve=xt&&!!v.sheenColorMap,J=xt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,me=!!v.specularColorMap,I=!!v.specularIntensityMap,te=Be&&!!v.transmissionMap,Z=Be&&!!v.thicknessMap,pe=!!v.gradientMap,fe=!!v.alphaMap,ge=v.alphaTest>0,Oe=!!v.alphaHash,Ke=!!v.extensions;let ae=Pr;v.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ae=n.toneMapping);const ke=He?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$e={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:X,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Rt,batchingColor:Rt&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:lt,envMap:mt,envMapMode:mt&&z.mapping,envMapPMREM:He,envMapMaxLod:He?ke.length-1:null,envMapSize:He?ke[0].width:null,aoMap:bt,lightMap:wt,bumpMap:Ze,normalMap:Ue,displacementMap:Dt,emissiveMap:Ie,normalMapObjectSpace:Ue&&v.normalMapType===GT,normalMapTangentSpace:Ue&&v.normalMapType===Lp,packedNormalMap:Ue&&v.normalMapType===Lp&&oP(v.normalMap.format),metalnessMap:$t,roughnessMap:It,anisotropy:ne,anisotropyMap:Ge,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:it,diffuseRoughnessMap:oe,dispersion:tt,retroreflection:vt,iridescence:Se,iridescenceMap:re,iridescenceThicknessMap:he,sheen:xt,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:ee,specularColorMap:me,specularIntensityMap:I,transmission:Be,transmissionMap:te,thicknessMap:Z,gradientMap:pe,opaque:v.transparent===!1&&v.blending===ml&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:ge,alphaHash:Oe,combine:v.combine,mapUv:Fe&&p(v.map.channel),aoMapUv:bt&&p(v.aoMap.channel),lightMapUv:wt&&p(v.lightMap.channel),bumpMapUv:Ze&&p(v.bumpMap.channel),normalMapUv:Ue&&p(v.normalMap.channel),displacementMapUv:Dt&&p(v.displacementMap.channel),emissiveMapUv:Ie&&p(v.emissiveMap.channel),metalnessMapUv:$t&&p(v.metalnessMap.channel),roughnessMapUv:It&&p(v.roughnessMap.channel),anisotropyMapUv:Ge&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:me&&p(v.specularColorMap.channel),specularIntensityMapUv:I&&p(v.specularIntensityMap.channel),transmissionMapUv:te&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:fe&&p(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ue||ne),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Fe||fe),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ie&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tr,flipSided:v.side===ri,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function g(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)E.push(C),E.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(_(E,v),f(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function _(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const E=d[v.type];let C;if(E){const R=Ji[E];C=Cb.clone(R.uniforms)}else C=v.uniforms;return C}function S(v,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new nP(n,E,v,r),c.push(C),u.set(E,C)),C}function M(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:m,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function lP(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function cP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function W0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function j0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,x,g,_,f){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:x,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:_,group:f},n[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=x,m.materialVariant=o(d),m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=f),e++,m}function l(d,p,x,g,_,f,m){m.reversedDepth===!0&&(_=-_);const S=a(d,p,x,g,_,f);x.transmission>0?i.push(S):x.transparent===!0?r.push(S):t.push(S)}function c(d,p,x,g,_,f){const m=a(d,p,x,g,_,f);x.transmission>0?i.unshift(m):x.transparent===!0?r.unshift(m):t.unshift(m)}function u(d,p){t.length>1&&t.sort(d||cP),i.length>1&&i.sort(p||W0),r.length>1&&r.sort(p||W0)}function h(){for(let d=e,p=n.length;d<p;d++){const x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function uP(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new j0,n.set(i,[o])):r>=s.length?(o=new j0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function dP(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new Xe};break;case"SpotLight":t={position:new j,direction:new j,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function fP(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hP=0;function pP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mP(n){const e=new dP,t=fP(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);const r=new j,s=new Bt,o=new Bt;function a(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,x=0,g=0,_=0,f=0,m=0,S=0,M=0,w=0,T=0,v=0,E=0,C=0,R=0;c.sort(pP);for(let k=0,H=c.length;k<H;k++){const D=c[k],G=D.color,$=D.intensity,z=D.distance;let N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ro?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*$,h+=G.g*$,d+=G.b*$;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],$);R++}else if(D.isSunLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const B=D.shadow,q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=N;const Q=B.getViewportCount();for(let ce=0;ce<Q;ce++)i.sunShadowMatrix[g+ce]=B.getMatrix(ce),i.sunShadowCascade[g+ce]=B._cascadeData[ce];g+=Q,x++}i.sun[p]=O,p++}else if(D.isDirectionalLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const B=D.shadow,q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[_]=q,i.directionalShadowMap[_]=N,i.directionalShadowMatrix[_]=D.shadow.matrix,w++}i.directional[_]=O,_++}else if(D.isSpotLight){const O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(G).multiplyScalar($),O.distance=z,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[m]=O;const B=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,B.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[m]=B.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=N,v++}m++}else if(D.isRectAreaLight){const O=e.get(D);O.color.copy(G).multiplyScalar($),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=O,S++}else if(D.isPointLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const B=D.shadow,q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=D.shadow.matrix,T++}i.point[f]=O,f++}else if(D.isHemisphereLight){const O=e.get(D);O.skyColor.copy(D.color).multiplyScalar($),O.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[M]=O,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const U=i.hash;(U.sunLength!==p||U.directionalLength!==_||U.pointLength!==f||U.spotLength!==m||U.rectAreaLength!==S||U.hemiLength!==M||U.numSunShadows!==x||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==v||U.numSpotMaps!==E||U.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=_,i.spot.length=m,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,U.sunLength=p,U.directionalLength=_,U.pointLength=f,U.spotLength=m,U.rectAreaLength=S,U.hemiLength=M,U.numSunShadows=x,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=v,U.numSpotMaps=E,U.numLightProbes=R,i.version=hP++)}function l(c,u){let h=0,d=0,p=0,x=0,g=0,_=0;const f=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const M=c[m];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(M.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),x++}else if(M.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const w=i.hemi[_];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:i}}function X0(n){const e=new mP(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gP(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new X0(n),e.set(r,[a])):s>=o.length?(a=new X0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const _P=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vP=`uniform sampler2D shadow_pass;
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
}`,xP=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],yP=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Y0=new Bt,qa=new j,Bf=new j;function SP(n,e,t){let i=new Yl;const r=new We,s=new We,o=new Xt,a=new Db,l=new Ib,c={},u=t.maxTextureSize,h={[io]:ri,[ri]:io,[Tr]:Tr},d=new so({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:_P,fragmentShader:vP}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const x=new Br;x.setAttribute("position",new Ks(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ue(x,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let f=this.type;this.render=function(T,v,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===xT&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fu);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ia),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=f!==this.type;H&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=T.length;D<G;D++){const $=T[D],z=$.shadow;if(z===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const N=z.getFrameExtents();r.multiply(N),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,z.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===tl){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new lr(r.x,r.y,{format:ro,type:dr,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new ya(r.x,r.y,ir),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=Ms,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En}else $.isPointLight?(z.map=new dg(r.x),z.map.depthTexture=new FS(r.x,ur)):(z.map=new lr(r.x,r.y),z.map.depthTexture=new ya(r.x,r.y,ur)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=Ms,this.type===fu?(z.map.depthTexture.compareFunction=O?CS:RS,z.map.depthTexture.minFilter=Kn,z.map.depthTexture.magFilter=Kn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const B=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,E);const q=z.camera.layers.mask&4294967294?z.camera.layers:E.layers;for(let Q=0;Q<B;Q++){const ce=z.getCamera(Q);if($.isPointLight){const X=z.camera,le=z.matrix,ye=$.distance||X.far;ye!==X.far&&(X.far=ye,X.updateProjectionMatrix()),qa.setFromMatrixPosition($.matrixWorld),X.position.copy(qa),Bf.copy(X.position),Bf.add(xP[Q]),X.up.copy(yP[Q]),X.lookAt(Bf),X.updateMatrixWorld(),le.makeTranslation(-qa.x,-qa.y,-qa.z),Y0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Y0,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(z.map),n.clear());const X=z.getViewport(Q);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),k.viewport(o)}i=z.getFrustum(Q),M(v,E,ce,$,q,this.type)}z.isPointLightShadow!==!0&&this.type===tl&&m(z,E),z.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(C,R,U)};function m(T,v){const E=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new lr(r.x,r.y,{format:ro,type:dr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,E,d,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,E,p,g,null)}function S(T,v,E,C){let R=null;const U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=R.uuid,H=v.uuid;let D=c[k];D===void 0&&(D={},c[k]=D);let G=D[H];G===void 0&&(G=R.clone(),D[H]=G,v.addEventListener("dispose",w)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,C===tl?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=n.properties.get(R);k.light=E}return R}function M(T,v,E,C,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===tl)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const D=e.update(T),G=T.material;if(Array.isArray(G)){const $=D.groups;for(let z=0,N=$.length;z<N;z++){const O=$[z],B=G[O.materialIndex];if(B&&B.visible){const q=S(T,B,C,U);T.onBeforeShadow(n,T,v,E,D,q,O),n.renderBufferDirect(E,null,D,q,T,O),T.onAfterShadow(n,T,v,E,D,q,O)}}}else if(G.visible){const $=S(T,G,C,U);T.onBeforeShadow(n,T,v,E,D,$,null),n.renderBufferDirect(E,null,D,$,T,null),T.onAfterShadow(n,T,v,E,D,$,null)}}const H=T.children;for(let D=0,G=H.length;D<G;D++)M(H[D],v,E,C,R,U)}function w(T){T.target.removeEventListener("dispose",w);for(const E in c){const C=c[E],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function MP(n,e){function t(){let I=!1;const te=new Xt;let Z=null;const pe=new Xt(0,0,0,0);return{setMask:function(fe){Z!==fe&&!I&&(n.colorMask(fe,fe,fe,fe),Z=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ge,Oe,Ke,ae){ae===!0&&(fe*=Ke,ge*=Ke,Oe*=Ke),te.set(fe,ge,Oe,Ke),pe.equals(te)===!1&&(n.clearColor(fe,ge,Oe,Ke),pe.copy(te))},reset:function(){I=!1,Z=null,pe.set(-1,0,0,0)}}}function i(){let I=!1,te=!1,Z=null,pe=null,fe=null;return{setReversed:function(ge){if(te!==ge){const Oe=e.get("EXT_clip_control");ge?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),te=ge;const Ke=fe;fe=null,this.setClear(Ke)}},getReversed:function(){return te},setTest:function(ge){ge?ie(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!I&&(n.depthMask(ge),Z=ge)},setFunc:function(ge){if(te&&(ge=JT[ge]),pe!==ge){switch(ge){case qh:n.depthFunc(n.NEVER);break;case $h:n.depthFunc(n.ALWAYS);break;case Kh:n.depthFunc(n.LESS);break;case Gl:n.depthFunc(n.LEQUAL);break;case Zh:n.depthFunc(n.EQUAL);break;case Qh:n.depthFunc(n.GEQUAL);break;case Jh:n.depthFunc(n.GREATER);break;case ep:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ge}},setLocked:function(ge){I=ge},setClear:function(ge){fe!==ge&&(fe=ge,te&&(ge=1-ge),n.clearDepth(ge))},reset:function(){I=!1,Z=null,pe=null,fe=null,te=!1}}}function r(){let I=!1,te=null,Z=null,pe=null,fe=null,ge=null,Oe=null,Ke=null,ae=null;return{setTest:function(ke){I||(ke?ie(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(ke){te!==ke&&!I&&(n.stencilMask(ke),te=ke)},setFunc:function(ke,$e,Me){(Z!==ke||pe!==$e||fe!==Me)&&(n.stencilFunc(ke,$e,Me),Z=ke,pe=$e,fe=Me)},setOp:function(ke,$e,Me){(ge!==ke||Oe!==$e||Ke!==Me)&&(n.stencilOp(ke,$e,Me),ge=ke,Oe=$e,Ke=Me)},setLocked:function(ke){I=ke},setClear:function(ke){ae!==ke&&(n.clearStencil(ke),ae=ke)},reset:function(){I=!1,te=null,Z=null,pe=null,fe=null,ge=null,Oe=null,Ke=null,ae=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,x=[],g=null,_=!1,f=null,m=null,S=null,M=null,w=null,T=null,v=null,E=new Xe(0,0,0),C=0,R=!1,U=null,k=null,H=null,D=null,G=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,N=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=N>=2);let B=null,q={};const Q=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),X=new Xt().fromArray(Q),le=new Xt().fromArray(ce);function ye(I,te,Z,pe){const fe=new Uint8Array(4),ge=n.createTexture();n.bindTexture(I,ge),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Z;Oe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(te+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ge}const Ce={};Ce[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Gl),Ze(!1),Ue(Y_),ie(n.CULL_FACE),bt(ia);function ie(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function ze(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Rt(I,te){return d[I]!==te?(n.bindFramebuffer(I,te),d[I]=te,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Fe(I,te){let Z=x,pe=!1;if(I){Z=p.get(te),Z===void 0&&(Z=[],p.set(te,Z));const fe=I.textures;if(Z.length!==fe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Oe=fe.length;ge<Oe;ge++)Z[ge]=n.COLOR_ATTACHMENT0+ge;Z.length=fe.length,pe=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,pe=!0);pe&&n.drawBuffers(Z)}function lt(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const mt={[No]:n.FUNC_ADD,[ST]:n.FUNC_SUBTRACT,[MT]:n.FUNC_REVERSE_SUBTRACT};mt[ET]=n.MIN,mt[wT]=n.MAX;const He={[TT]:n.ZERO,[bT]:n.ONE,[AT]:n.SRC_COLOR,[dS]:n.SRC_ALPHA,[DT]:n.SRC_ALPHA_SATURATE,[NT]:n.DST_COLOR,[CT]:n.DST_ALPHA,[RT]:n.ONE_MINUS_SRC_COLOR,[fS]:n.ONE_MINUS_SRC_ALPHA,[LT]:n.ONE_MINUS_DST_COLOR,[PT]:n.ONE_MINUS_DST_ALPHA,[IT]:n.CONSTANT_COLOR,[UT]:n.ONE_MINUS_CONSTANT_COLOR,[OT]:n.CONSTANT_ALPHA,[FT]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(I,te,Z,pe,fe,ge,Oe,Ke,ae,ke){if(I===ia){_===!0&&(ze(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),I!==yT){if(I!==f||ke!==R){if((m!==No||w!==No)&&(n.blendEquation(n.FUNC_ADD),m=No,w=No),ke)switch(I){case ml:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case q_:n.blendFunc(n.ONE,n.ONE);break;case $_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case K_:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",I);break}else switch(I){case ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case q_:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $_:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case K_:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",I);break}S=null,M=null,T=null,v=null,E.set(0,0,0),C=0,f=I,R=ke}return}fe=fe||te,ge=ge||Z,Oe=Oe||pe,(te!==m||fe!==w)&&(n.blendEquationSeparate(mt[te],mt[fe]),m=te,w=fe),(Z!==S||pe!==M||ge!==T||Oe!==v)&&(n.blendFuncSeparate(He[Z],He[pe],He[ge],He[Oe]),S=Z,M=pe,T=ge,v=Oe),(Ke.equals(E)===!1||ae!==C)&&(n.blendColor(Ke.r,Ke.g,Ke.b,ae),E.copy(Ke),C=ae),f=I,R=!1}function wt(I,te){I.side===Tr?ze(n.CULL_FACE):ie(n.CULL_FACE);let Z=I.side===ri;te&&(Z=!Z),Ze(Z),I.blending===ml&&I.transparent===!1?bt(ia):bt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const pe=I.stencilWrite;a.setTest(pe),pe&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ie(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function Ue(I){I!==_T?(ie(n.CULL_FACE),I!==k&&(I===Y_?n.cullFace(n.BACK):I===vT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),k=I}function Dt(I){I!==H&&(z&&n.lineWidth(I),H=I)}function Ie(I,te,Z){I?(ie(n.POLYGON_OFFSET_FILL),(D!==te||G!==Z)&&(D=te,G=Z,o.getReversed()&&(te=-te,Z=-Z),n.polygonOffset(te,Z))):ze(n.POLYGON_OFFSET_FILL)}function $t(I){I?ie(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function It(I){I===void 0&&(I=n.TEXTURE0+$-1),B!==I&&(n.activeTexture(I),B=I)}function ne(I,te,Z){Z===void 0&&(B===null?Z=n.TEXTURE0+$-1:Z=B);let pe=q[Z];pe===void 0&&(pe={type:void 0,texture:void 0},q[Z]=pe),(pe.type!==I||pe.texture!==te)&&(B!==Z&&(n.activeTexture(Z),B=Z),n.bindTexture(I,te||Ce[I]),pe.type=I,pe.texture=te)}function L(){const I=q[B];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function tt(){try{n.compressedTexImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function vt(){try{n.texSubImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function Se(){try{n.texSubImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function Ge(){try{n.texStorage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function P(){try{n.texStorage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function b(){try{n.texImage2D(...arguments)}catch(I){pt("WebGLState:",I)}}function W(){try{n.texImage3D(...arguments)}catch(I){pt("WebGLState:",I)}}function oe(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function re(I,te){h[I]!==te&&(n.pixelStorei(I,te),h[I]=te)}function he(I){X.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function ve(I){le.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function J(I,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let pe=Z.get(I);pe===void 0&&(pe=n.getUniformBlockIndex(te,I.name),n.uniformBlockBinding(te,pe,pe),Z.set(I,pe))}function ee(I,te,Z){const fe=c.get(te).get(I);l[fe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,Z),l[fe]=Z)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,q={},d={},l={},p=new WeakMap,x=[],g=null,_=!1,f=null,m=null,S=null,M=null,w=null,T=null,v=null,E=new Xe(0,0,0),C=0,R=!1,U=null,k=null,H=null,D=null,G=null,X.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:ze,bindFramebuffer:Rt,drawBuffers:Fe,useProgram:lt,setBlending:bt,setMaterial:wt,setFlipSided:Ze,setCullFace:Ue,setLineWidth:Dt,setPolygonOffset:Ie,setScissorTest:$t,activeTexture:It,bindTexture:ne,unbindTexture:L,compressedTexImage2D:it,compressedTexImage3D:tt,texImage2D:b,texImage3D:W,pixelStorei:re,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:Ge,texStorage3D:P,texSubImage2D:vt,texSubImage3D:Se,compressedTexSubImage2D:xt,compressedTexSubImage3D:Be,scissor:he,viewport:ve,reset:me}}function EP(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h=new Set;let d;const p=new WeakMap,x=new Set,g=new FinalizationRegistry(P=>x.delete(P));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,b){return _?new OffscreenCanvas(P,b):id("canvas")}function m(P,b,W){let oe=1;const re=Ge(P);if((re.width>W||re.height>W)&&(oe=W/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const he=Math.floor(oe*re.width),ve=Math.floor(oe*re.height);d===void 0&&(d=f(he,ve));const J=b?f(he,ve):d;return J.width=he,J.height=ve,J.getContext("2d").drawImage(P,0,0,he,ve),Ye("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+ve+")."),J}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function S(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,b,W,oe,re,he=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8),W===n.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),W===n.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),b===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8),W===n.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),W===n.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),b===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),b===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),b===n.RGB&&(W===n.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),W===n.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),b===n.RGBA){const ee=he?nd:ot.getTransfer(re);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=ee===Mt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),W===n.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(P,b){let W;return P?b===null||b===ur||b===xa?W=n.DEPTH24_STENCIL8:b===ir?W=n.DEPTH32F_STENCIL8:b===jl&&(W=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ur||b===xa?W=n.DEPTH_COMPONENT24:b===ir?W=n.DEPTH_COMPONENT32F:b===jl&&(W=n.DEPTH_COMPONENT16),W}function E(P,b){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==En&&P.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function C(P){const b=new WeakRef(P);i.get(P).__ref=b,x.add(b),g.register(P,b,b)}function R(P){const b=i.get(P).__ref;b!==void 0&&(x.delete(b),g.unregister(b))}function U(P){H(P.target)}function k(P){D(P.target)}function H(P){P.removeEventListener("dispose",U),R(P),$(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",k),R(P),N(P)}function G(){for(const P of x){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):H(b))}x.clear(),h.clear()}function $(P){const b=i.get(P);if(b.__webglInit===void 0)return;const W=P.source,oe=p.get(W);if(oe){const re=oe[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&z(P),Object.keys(oe).length===0&&p.delete(W)}i.remove(P)}function z(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const W=P.source,oe=p.get(W);delete oe[b.__cacheKey],o.memory.textures--}function N(P){const b=i.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const W=P.depthTexture;if(W&&W.renderTarget===P&&H(W),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let he=0;he<b.__webglFramebuffer[re].length;he++)n.deleteFramebuffer(b.__webglFramebuffer[re][he]);else n.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)n.deleteFramebuffer(b.__webglFramebuffer[re]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const oe=P.textures;for(let re=0,he=oe.length;re<he;re++){const ve=i.get(oe[re]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(oe[re])}i.remove(P)}let O=0;function B(){O=0}function q(){return O}function Q(P){O=P}function ce(){const P=O;return P>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,P}function X(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function le(P,b){const W=i.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){const oe=P.image;if(oe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(W,P,b);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function ye(P,b){const W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){wt(W,P,b);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function Ce(P,b){const W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){wt(W,P,b);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function ie(P,b){const W=i.get(P);if(P.version>0&&W.__version!==P.version){Ze(W,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}const ze={[Wl]:n.REPEAT,[Rr]:n.CLAMP_TO_EDGE,[tp]:n.MIRRORED_REPEAT},Rt={[En]:n.NEAREST,[zT]:n.NEAREST_MIPMAP_NEAREST,[Rc]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[pf]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},Fe={[WT]:n.NEVER,[PS]:n.ALWAYS,[jT]:n.LESS,[RS]:n.LEQUAL,[XT]:n.EQUAL,[CS]:n.GEQUAL,[YT]:n.GREATER,[qT]:n.NOTEQUAL};function lt(P,b){if(b.type===ir&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===pf||b.magFilter===Rc||b.magFilter===ss||b.minFilter===Kn||b.minFilter===pf||b.minFilter===Rc||b.minFilter===ss)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ze[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ze[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ze[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Rt[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Rt[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Rc&&b.minFilter!==ss||b.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function mt(P,b){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",U),C(b));const oe=b.source;let re=p.get(oe);re===void 0&&(re={},p.set(oe,re));const he=X(b);if(he!==P.__cacheKey){re[he]===void 0&&(re[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),re[he].usedTimes++;const ve=re[P.__cacheKey];ve!==void 0&&(re[P.__cacheKey].usedTimes--,ve.usedTimes===0&&z(b)),P.__cacheKey=he,P.__webglTexture=re[he].texture}return W}function He(P,b,W){return Math.floor(Math.floor(P/W)/b)}function bt(P,b,W,oe){const he=P.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,W,oe,b.data);else{he.sort((I,te)=>I.start-te.start);let ve=0;for(let I=1;I<he.length;I++){const te=he[ve],Z=he[I],pe=te.start+te.count,fe=He(Z.start,b.width,4),ge=He(te.start,b.width,4);Z.start<=pe+1&&fe===ge&&He(Z.start+Z.count-1,b.width,4)===fe?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ve,he[ve]=Z)}he.length=ve+1;const J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let I=0,te=he.length;I<te;I++){const Z=he[I],pe=Math.floor(Z.start/4),fe=Math.ceil(Z.count/4),ge=pe%b.width,Oe=Math.floor(pe/b.width),Ke=fe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,ge,Oe,Ke,ae,W,oe,b.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function wt(P,b,W){let oe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=n.TEXTURE_3D);const re=mt(P,b),he=b.source;t.bindTexture(oe,P.__webglTexture,n.TEXTURE0+W);const ve=i.get(he);if(he.version!==ve.__version||re===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ae=ot.getPrimaries(ot.workingColorSpace),ke=b.colorSpace===Jr?null:ot.getPrimaries(b.colorSpace),$e=b.colorSpace===Jr||ae===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=m(b.image,!1,r.maxTextureSize);ee=Be(b,ee);const me=s.convert(b.format,b.colorSpace),I=s.convert(b.type);let te=T(b.internalFormat,me,I,b.normalized,b.colorSpace,b.isVideoTexture);lt(oe,b);let Z;const pe=b.mipmaps,fe=b.isVideoTexture!==!0,ge=ve.__version===void 0||re===!0,Oe=he.dataReady,Ke=E(b,ee);if(b.isDepthTexture)te=v(b.format===os,b.type),ge&&(fe?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,me,I,null));else if(b.isDataTexture)if(pe.length>0){fe&&ge&&t.texStorage2D(n.TEXTURE_2D,Ke,te,pe[0].width,pe[0].height);for(let ae=0,ke=pe.length;ae<ke;ae++)Z=pe[ae],fe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,me,I,Z.data):t.texImage2D(n.TEXTURE_2D,ae,te,Z.width,Z.height,0,me,I,Z.data);b.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height),Oe&&bt(b,ee,me,I)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,me,I,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,pe[0].width,pe[0].height,ee.depth);for(let ae=0,ke=pe.length;ae<ke;ae++)if(Z=pe[ae],b.format!==rr)if(me!==null)if(fe){if(Oe)if(b.layerUpdates.size>0){const $e=b0(Z.width,Z.height,b.format,b.type);for(const Me of b.layerUpdates){const ft=Z.data.subarray(Me*$e/Z.data.BYTES_PER_ELEMENT,(Me+1)*$e/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Me,Z.width,Z.height,1,me,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,ee.depth,me,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,te,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,ee.depth,me,I,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,te,Z.width,Z.height,ee.depth,0,me,I,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(n.TEXTURE_2D,Ke,te,pe[0].width,pe[0].height);for(let ae=0,ke=pe.length;ae<ke;ae++)Z=pe[ae],b.format!==rr?me!==null?fe?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,me,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,te,Z.width,Z.height,0,Z.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,me,I,Z.data):t.texImage2D(n.TEXTURE_2D,ae,te,Z.width,Z.height,0,me,I,Z.data)}else if(b.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,ee.width,ee.height,ee.depth),Oe)if(b.layerUpdates.size>0){const ae=b0(ee.width,ee.height,b.format,b.type);for(const ke of b.layerUpdates){const $e=ee.data.subarray(ke*ae/ee.data.BYTES_PER_ELEMENT,(ke+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,ee.width,ee.height,1,me,I,$e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,I,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,me,I,ee.data);else if(b.isData3DTexture)fe?(ge&&t.texStorage3D(n.TEXTURE_3D,Ke,te,ee.width,ee.height,ee.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,I,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,me,I,ee.data);else if(b.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height);else{let ae=ee.width,ke=ee.height;for(let $e=0;$e<Ke;$e++)t.texImage2D(n.TEXTURE_2D,$e,te,ae,ke,0,me,I,null),ae>>=1,ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),h.add(b),ae.onpaint=ke=>{const $e=ke.changedElements;for(const Me of h)$e.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{const $e=n.RGBA,Me=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Me,ft,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(fe&&ge){const ae=Ge(pe[0]);t.texStorage2D(n.TEXTURE_2D,Ke,te,ae.width,ae.height)}for(let ae=0,ke=pe.length;ae<ke;ae++)Z=pe[ae],fe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,me,I,Z):t.texImage2D(n.TEXTURE_2D,ae,te,me,I,Z);b.generateMipmaps=!1}else if(fe){if(ge){const ae=Ge(ee);t.texStorage2D(n.TEXTURE_2D,Ke,te,ae.width,ae.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,I,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,me,I,ee);S(b)&&b.mipmapsAutoUpdate===!0&&M(oe),ve.__version=he.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ze(P,b,W){if(b.image.length!==6)return;const oe=mt(P,b),re=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);const he=i.get(re);if(re.version!==he.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);const ve=ot.getPrimaries(ot.workingColorSpace),J=b.colorSpace===Jr?null:ot.getPrimaries(b.colorSpace),ee=b.colorSpace===Jr||ve===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,te=[];for(let Me=0;Me<6;Me++)!me&&!I?te[Me]=m(b.image[Me],!0,r.maxCubemapSize):te[Me]=I?b.image[Me].image:b.image[Me],te[Me]=Be(b,te[Me]);const Z=te[0],pe=s.convert(b.format,b.colorSpace),fe=s.convert(b.type);let ge=T(b.internalFormat,pe,fe,b.normalized,b.colorSpace);const Oe=b.isVideoTexture!==!0,Ke=he.__version===void 0||oe===!0,ae=re.dataReady;let ke=E(b,Z);lt(n.TEXTURE_CUBE_MAP,b);let $e;if(b.isDepthTexture){if(ge=v(b.format===os,b.type),Ke)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,Z.width,Z.height,0,pe,fe,null)}else if(me){Oe&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ge,Z.width,Z.height);for(let Me=0;Me<6;Me++){$e=te[Me].mipmaps;for(let ft=0;ft<$e.length;ft++){const nn=$e[ft];b.format!==rr?pe!==null?Oe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft,0,0,nn.width,nn.height,pe,nn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft,ge,nn.width,nn.height,0,nn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft,0,0,nn.width,nn.height,pe,fe,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft,ge,nn.width,nn.height,0,pe,fe,nn.data)}}}else{if($e=b.mipmaps,Oe&&Ke){$e.length>0&&ke++;const Me=Ge(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ge,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,te[Me].width,te[Me].height,pe,fe,te[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,te[Me].width,te[Me].height,0,pe,fe,te[Me].data);for(let ft=0;ft<$e.length;ft++){const Ii=$e[ft].image[Me].image;Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft+1,0,0,Ii.width,Ii.height,pe,fe,Ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft+1,ge,Ii.width,Ii.height,0,pe,fe,Ii.data)}}else{Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,pe,fe,te[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,pe,fe,te[Me]);for(let ft=0;ft<$e.length;ft++){const nn=$e[ft];Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft+1,0,0,pe,fe,nn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ft+1,ge,pe,fe,nn.image[Me])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),he.__version=re.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ue(P,b,W,oe,re,he){const ve=s.convert(W.format,W.colorSpace),J=s.convert(W.type),ee=T(W.internalFormat,ve,J,W.normalized,W.colorSpace),me=i.get(b),I=i.get(W);if(I.__renderTarget=b,!me.__hasExternalTextures){const te=Math.max(1,b.width>>he),Z=Math.max(1,b.height>>he);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,he,ee,te,Z,b.depth,0,ve,J,null):t.texImage2D(re,he,ee,te,Z,0,ve,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Se(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,re,I.__webglTexture,0,vt(b)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,re,I.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(P,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const oe=b.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,he=v(b.stencilBuffer,re),ve=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(b),he,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(b),he,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,he,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,P)}else{const oe=b.textures;for(let re=0;re<oe.length;re++){const he=oe[re],ve=s.convert(he.format,he.colorSpace),J=s.convert(he.type),ee=T(he.internalFormat,ve,J,he.normalized,he.colorSpace);Se(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(b),ee,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(b),ee,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ee,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(P,b,W){const oe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(b.depthTexture);re.__renderTarget=b;const he=oe?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||he.width!==b.width||he.height!==b.height)&&(he.width=b.width,he.height=b.height,b.depthTexture.needsUpdate=!0),oe?ie(b.depthTexture,0):le(b.depthTexture,0);const ve=re.__webglTexture,J=vt(b),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,me=b.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ms)Se(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ve,0);else if(b.depthTexture.format===os)Se(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(P){const b=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const oe=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){const re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=oe}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Ie(b.__webglFramebuffer[oe],P,oe);else P.texture.mipmaps.length>0?Ie(b.__webglFramebuffer[0],P,0):Ie(b.__webglFramebuffer,P,0);else if(W){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=n.createRenderbuffer(),Dt(b.__webglDepthbuffer[oe],P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Dt(b.__webglDepthbuffer,P,!1);else{const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(P,b,W){const oe=i.get(P);b!==void 0&&Ue(oe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&$t(P)}function ne(P){const b=P.texture,W=i.get(P),oe=i.get(b);P.addEventListener("dispose",k),C(P);const re=P.textures,he=P.isWebGLCubeRenderTarget===!0,ve=re.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=b.version,o.memory.textures++),he){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let ee=0;ee<b.mipmaps.length;ee++)W.__webglFramebuffer[J][ee]=n.createFramebuffer()}else W.__webglFramebuffer[J]=n.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)W.__webglFramebuffer[J]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ve)for(let J=0,ee=re.length;J<ee;J++){const me=i.get(re[J]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Se(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<re.length;J++){const ee=re[J];W.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const me=s.convert(ee.format,ee.colorSpace),I=s.convert(ee.type),te=T(ee.internalFormat,me,I,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),Z=vt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,W.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),lt(n.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)Ue(W.__webglFramebuffer[J][ee],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Ue(W.__webglFramebuffer[J],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,ee=re.length;J<ee;J++){const me=re[J],I=i.get(me);let te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),lt(te,me),Ue(W.__webglFramebuffer,P,me,n.COLOR_ATTACHMENT0+J,te,0),S(me)&&M(te)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),lt(J,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)Ue(W.__webglFramebuffer[ee],P,b,n.COLOR_ATTACHMENT0,J,ee);else Ue(W.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,J,0);S(b)?M(J):b.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&$t(P)}function L(P){const b=P.textures;for(let W=0,oe=b.length;W<oe;W++){const re=b[W];if(S(re)&&re.mipmapsAutoUpdate===!0){const he=w(P),ve=i.get(re).__webglTexture;t.bindTexture(he,ve),M(he),t.unbindTexture()}}}const it=[];function tt(P){if(P.samples>0){if(Se(P)===!1){const b=P.textures,W=P.width,oe=P.height;let re=n.COLOR_BUFFER_BIT;const he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(P),J=b.length>1;if(J)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<b.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const I=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,re,n.NEAREST),l===!0&&(it.length=0,it.push(n.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&it.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const I=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function vt(P){return Math.min(r.maxSamples,P.samples)}function Se(P){const b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Be(P,b){const W=P.colorSpace,oe=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==td&&W!==Jr&&(ot.getTransfer(W)===Mt?(oe!==rr||re!==di)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",W)),b}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=le,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=ie,this.rebindTextures=It,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Se,this.dispose=G}function wP(n,e){function t(i,r=Jr){let s;const o=ot.getTransfer(r);if(i===di)return n.UNSIGNED_BYTE;if(i===Jm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eg)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ES)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===SS)return n.BYTE;if(i===MS)return n.SHORT;if(i===jl)return n.UNSIGNED_SHORT;if(i===Qm)return n.INT;if(i===ur)return n.UNSIGNED_INT;if(i===ir)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===TS)return n.ALPHA;if(i===bS)return n.RGB;if(i===rr)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===AS)return n.RED;if(i===tg)return n.RED_INTEGER;if(i===ro)return n.RG;if(i===ng)return n.RG_INTEGER;if(i===ig)return n.RGBA_INTEGER;if(i===hu||i===pu||i===mu||i===gu)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===np||i===ip||i===rp||i===sp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===np)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ip)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===op||i===ap||i===lp||i===cp||i===up||i===Ju||i===dp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===op||i===ap)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===cp)return s.COMPRESSED_R11_EAC;if(i===up)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ju)return s.COMPRESSED_RG11_EAC;if(i===dp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fp||i===hp||i===pp||i===mp||i===gp||i===_p||i===vp||i===xp||i===yp||i===Sp||i===Mp||i===Ep||i===wp||i===Tp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_p)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ep)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bp||i===Ap||i===Rp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bp)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ap)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cp||i===Pp||i===ed||i===Np)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ed)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Np)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const TP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bP=`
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

}`;class AP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new kS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new so({vertexShader:TP,fragmentShader:bP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new Zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RP extends Cs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null;const g=typeof XRWebGLBinding<"u",_=new AP,f={},m=t.getContextAttributes();let S=null,M=null;const w=[],T=[],v=new We;let E=null,C=null;const R=new Ai;R.viewport=new Xt;const U=new Ai;U.viewport=new Xt;const k=[R,U],H=new kb;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=w[X];return le===void 0&&(le=new Mf,w[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=w[X];return le===void 0&&(le=new Mf,w[X]=le),le.getGripSpace()},this.getHand=function(X){let le=w[X];return le===void 0&&(le=new Mf,w[X]=le),le.getHandSpace()};function $(X){const le=T.indexOf(X.inputSource);if(le===-1)return;const ye=w[le];ye!==void 0&&(ye.update(X.inputSource,X.frame,c||o),ye.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",N);for(let X=0;X<w.length;X++){const le=T[X];le!==null&&(T[X]=null,w[X].disconnect(le))}D=null,G=null,_.reset();for(const X in f)delete f[X];if(e.setRenderTarget(S),p=null,d=null,h=null,r=null,M=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),C!==null){const X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",z),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=m.stencil?os:Ms,Ce=m.stencil?xa:ur);const ze={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new lr(d.textureWidth,d.textureHeight,{format:rr,type:di,depthTexture:new ya(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new lr(p.framebufferWidth,p.framebufferHeight,{format:rr,type:di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(X){for(let le=0;le<X.removed.length;le++){const ye=X.removed[le],Ce=T.indexOf(ye);Ce>=0&&(T[Ce]=null,w[Ce].disconnect(ye))}for(let le=0;le<X.added.length;le++){const ye=X.added[le];let Ce=T.indexOf(ye);if(Ce===-1){for(let ze=0;ze<w.length;ze++)if(ze>=T.length){T.push(ye),Ce=ze;break}else if(T[ze]===null){T[ze]=ye,Ce=ze;break}if(Ce===-1)break}const ie=w[Ce];ie&&ie.connect(ye)}}function O(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let le=X.near,ye=X.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),H.near=U.near=R.near=le,H.far=U.far=R.far=ye,(D!==H.near||G!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,G=H.far),H.layers.mask=X.layers.mask|6,R.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;const Ce=X.parent,ie=H.cameras;O(H,Ce);for(let ze=0;ze<ie.length;ze++)O(ie[ze],Ce);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),B(X,H,Ce)};function B(X,le,ye){ye===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(ye.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Dp*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(X){return f[X]};let q=null;function Q(X,le){if(u=le.getViewerPose(c||o),x=le,u!==null){const ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ce=!1;ye.length!==H.cameras.length&&(H.cameras.length=0,Ce=!0);for(let Fe=0;Fe<ye.length;Fe++){const lt=ye[Fe];let mt=null;if(p!==null)mt=p.getViewport(lt);else{const bt=h.getViewSubImage(d,lt);mt=bt.viewport,Fe===0&&(e.setRenderTargetTextures(M,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(M))}let He=k[Fe];He===void 0&&(He=new Ai,He.layers.enable(Fe),He.viewport=new Xt,k[Fe]=He),He.matrix.fromArray(lt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(lt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(mt.x,mt.y,mt.width,mt.height),Fe===0&&(H.matrix.copy(He.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ce===!0&&H.cameras.push(He)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();const Fe=h.getDepthInformation(ye[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(Fe,r.renderState)}if(ie&&ie.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let Fe=0;Fe<ye.length;Fe++){const lt=ye[Fe].camera;if(lt){let mt=f[lt];mt||(mt=new kS,f[lt]=mt);const He=h.getCameraImage(lt);mt.sourceTexture=He}}}}for(let ye=0;ye<w.length;ye++){const Ce=T[ye],ie=w[ye];Ce!==null&&ie!==void 0&&ie.update(Ce,le,c||o)}q&&q(X,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),x=null}const ce=new VS;ce.setAnimationLoop(Q),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}}const CP=new Bt,JS=new qe;JS.set(-1,0,0,0,1,0,0,0,1);function PP(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,BS(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,m,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&p(_,f,M)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),g(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?l(_,f,m,S):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===ri&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===ri&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const m=e.get(f),S=m.envMap,M=m.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(CP.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(JS),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,m,S){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*m,_.scale.value=S*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,m){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ri&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function g(_,f){const m=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function NP(n,e,t,i){let r={},s={};function o(m,S){const M=S.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,S){let M=r[m.id];M===void 0&&(x(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",_));const w=S.program;i.updateUBOMapping(m,w);const T=e.render.frame;s[m.id]!==T&&(c(m),s[m.id]=T)}function l(m){const S=n.createBuffer(),M=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(m){const S=r[m.id],M=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,v=M.length;T<v;T++){const E=M[T];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)u(E[C],T,C,w);else u(E,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,S,M,w){if(d(m,S,M,w)===!0){const T=m.__offset,v=m.value;if(Array.isArray(v)){let E=0;for(let C=0;C<v.length;C++){const R=v[C],U=g(R,!0);h(R,m.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,m.__data)}}function h(m,S,M){typeof m=="number"||typeof m=="boolean"?S[M]=m:m.isMatrix3?(S[M]=m.elements[0],S[M+1]=m.elements[1],S[M+2]=m.elements[2],S[M+3]=0,S[M+4]=m.elements[3],S[M+5]=m.elements[4],S[M+6]=m.elements[5],S[M+7]=0,S[M+8]=m.elements[6],S[M+9]=m.elements[7],S[M+10]=m.elements[8],S[M+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-M),M):m.toArray(S,M)}function d(m,S,M,w){const T=m.value,v=S+"_"+M;if(Array.isArray(T)){w[v]===void 0&&(w[v]=[]);const E=w[v];let C=!1;for(let R=0;R<T.length;R++)p(T[R],E,R)===!0&&(C=!0);return C}return p(T,w,v)}function p(m,S,M){if(S[M]===void 0)return typeof m=="number"||typeof m=="boolean"?S[M]=m:ArrayBuffer.isView(m)?S[M]=m.slice():S[M]=m.clone(),!0;{const w=S[M];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return S[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function x(m){const S=m.uniforms;let M=0;const w=16;for(let v=0,E=S.length;v<E;v++){const C=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,U=C.length;R<U;R++){const k=C[R],H=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(S[v])||Array.isArray(k.value);let G=M;for(let z=0,N=H.length;z<N;z++){const O=H[z],B=g(O,D),q=M%w,Q=q%B.boundary,ce=q+Q;M+=Q,ce!==0&&w-ce<B.storage&&(M+=w-ce),z===0&&(G=M),M+=B.storage}const $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((M-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}const T=M%w;return T>0&&(M+=w-T),m.__size=M,m.__cache={},this}function g(m,S){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(m){const S=m.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const LP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function DP(){return Ki===null&&(Ki=new bb(LP,16,16,ro,dr),Ki.name="DFG_LUT",Ki.minFilter=Kn,Ki.magFilter=Kn,Ki.wrapS=Rr,Ki.wrapT=Rr,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class IP{constructor(e={}){const{canvas:t=ZT(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=di}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const g=p,_=new Set([ig,ng,tg]),f=new Set([di,ur,jl,xa,Jm,eg]),m=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const v=[],E=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,k=null,H=null,D=null,G=null;this._outputColorSpace=Mn;let $=0,z=0,N=null,O=-1,B=null;const q=new Xt,Q=new Xt;let ce=null;const X=new Xe(0);let le=0,ye=t.width,Ce=t.height,ie=1,ze=null,Rt=null;const Fe=new Xt(0,0,ye,Ce),lt=new Xt(0,0,ye,Ce);let mt=!1;const He=new Yl,bt=new cg;let wt=!1,Ze=!1;const Ue=new Bt,Dt=new j,Ie=new Xt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function ne(){return N===null?ie:1}let L=i;function it(A,F){return t.getContext(A,F)}let tt,vt,Se,xt,Be,Ge,P,b,W,oe,re,he,ve,J,ee,me,I,te,Z,pe,fe,ge,Oe;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Km}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){const F="webgl2";if(L=it(F,A),L===null)throw it(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),pt("WebGLRenderer: "+A.message),A}function Ke(){tt=new FC(L),tt.init(),fe=new wP(L,tt),vt=new bC(L,tt,e,fe),Se=new MP(L,tt),vt.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),H=L.createFramebuffer(),D=L.createFramebuffer(),G=L.createFramebuffer(),xt=new zC(L),Be=new lP,Ge=new EP(L,tt,Se,Be,vt,fe,xt),P=new OC(R),b=new Gb(L),ge=new wC(L,b),W=new kC(L,b,xt,ge),oe=new GC(L,W,b,ge,xt),te=new HC(L,vt,Ge),ee=new AC(Be),re=new aP(R,P,tt,vt,ge,ee),he=new PP(R,Be),ve=new uP,J=new gP(tt),I=new EC(R,P,Se,oe,x,l),me=new SP(R,oe,vt),Oe=new NP(L,xt,vt,Se),Z=new TC(L,tt,xt),pe=new BC(L,tt,xt),xt.programs=re.programs,R.capabilities=vt,R.extensions=tt,R.properties=Be,R.renderLists=ve,R.shadowMap=me,R.state=Se,R.info=xt}g!==di&&(C=new WC(g,t.width,t.height,a,r,s));const ae=new RP(R,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(ye,Ce,!1))},this.getSize=function(A){return A.set(ye,Ce)},this.setSize=function(A,F,K=!0){if(ae.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=A,Ce=F,t.width=Math.floor(A*ie),t.height=Math.floor(F*ie),K===!0&&(t.style.width=A+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ye*ie,Ce*ie).floor()},this.setDrawingBufferSize=function(A,F,K){ye=A,Ce=F,ie=K,t.width=Math.floor(A*K),t.height=Math.floor(F*K),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(g===di){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,F,K,V){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,F,K,V),Se.viewport(q.copy(Fe).multiplyScalar(ne()).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,F,K,V){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,F,K,V),Se.scissor(Q.copy(lt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){Se.setScissorTest(mt=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){Rt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,K=!0){let V=0;if(A){let Y=!1;if(N!==null){const xe=N.texture.format;Y=_.has(xe)}if(Y){const xe=N.texture.type,be=f.has(xe),_e=I.getClearColor(),Ee=I.getClearAlpha(),Le=_e.r,je=_e.g,Qe=_e.b;be?(m[0]=Le,m[1]=je,m[2]=Qe,m[3]=Ee,L.clearBufferuiv(L.COLOR,0,m)):(S[0]=Le,S[1]=je,S[2]=Qe,S[3]=Ee,L.clearBufferiv(L.COLOR,0,S))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),ve.dispose(),J.dispose(),Ge.dispose(),Be.dispose(),P.dispose(),oe.dispose(),W.dispose(),ge.dispose(),Oe.dispose(),re.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Aa),ae.removeEventListener("sessionend",rc),fr.stop()};function ke(A){A.preventDefault(),J_("WebGLRenderer: Context Lost."),U=!0}function $e(){J_("WebGLRenderer: Context Restored."),U=!1;const A=xt.autoReset,F=me.enabled,K=me.autoUpdate,V=me.needsUpdate,Y=me.type;Ke(),xt.autoReset=A,me.enabled=F,me.autoUpdate=K,me.needsUpdate=V,me.type=Y}function Me(A){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){const F=A.target;F.removeEventListener("dispose",ft),nn(F)}function nn(A){Ii(A),Be.remove(A)}function Ii(A){const F=Be.get(A).programs;F!==void 0&&(F.forEach(function(K){re.releaseProgram(K)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,K,V,Y,xe){F===null&&(F=$t);const be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=sc(A,F,K,V,Y);Se.setMaterial(V,be);let Ee=K.index,Le=1;if(V.wireframe===!0){if(Ee=W.getWireframeAttribute(K),Ee===void 0)return;Le=2}const je=K.drawRange,Qe=K.attributes.position;let Ae=je.start*Le,et=(je.start+je.count)*Le;xe!==null&&(Ae=Math.max(Ae,xe.start*Le),et=Math.min(et,(xe.start+xe.count)*Le)),Ee!==null?(Ae=Math.max(Ae,0),et=Math.min(et,Ee.count)):Qe!=null&&(Ae=Math.max(Ae,0),et=Math.min(et,Qe.count));const zt=et-Ae;if(zt<0||zt===1/0)return;ge.setup(Y,V,_e,K,Ee);let St,yt=Z;if(Ee!==null&&(St=b.get(Ee),yt=pe,yt.setIndex(St)),Y.isMesh)V.wireframe===!0?(Se.setLineWidth(V.wireframeLinewidth*ne()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(Y.isLine){let rn=V.linewidth;rn===void 0&&(rn=1),Se.setLineWidth(rn*ne()),Y.isLineSegments?yt.setMode(L.LINES):Y.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else Y.isPoints?yt.setMode(L.POINTS):Y.isSprite&&yt.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const rn=Y._multiDrawStarts,Pe=Y._multiDrawCounts,Re=Y._multiDrawCount,se=Ee?b.get(Ee).bytesPerElement:1,gt=Be.get(V).currentProgram.getUniforms();for(let ct=0;ct<Re;ct++)gt.setValue(L,"_gl_DrawID",ct),yt.render(rn[ct]/se,Pe[ct])}else if(Y.isInstancedMesh)yt.renderInstances(Ae,zt,Y.count);else if(K.isInstancedBufferGeometry){const rn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pe=Math.min(K.instanceCount,rn);yt.renderInstances(Ae,zt,Pe)}else yt.render(Ae,zt)};function co(A,F,K,V){k!==null&&A.isNodeMaterial&&k.setObject(V,A),wt===!0&&ee.setState(A,K,!1),A.transparent===!0&&A.side===Tr&&A.forceSinglePass===!1?(A.side=ri,A.needsUpdate=!0,hr(A,F,V),A.side=io,A.needsUpdate=!0,hr(A,F,V),A.side=Tr):hr(A,F,V)}this.compile=function(A,F,K=null){K===null&&(K=A),k!==null&&k.renderStart(A,F,K),T=J.get(K),T.init(F),E.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),A!==K&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Ze=this.localClippingEnabled,wt=ee.init(this.clippingPlanes,Ze),wt===!0&&ee.setGlobalState(this.clippingPlanes,F),k!==null&&me.render(T.state.shadowsArray,K,F);const V=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let be=0;be<xe.length;be++){const _e=xe[be];co(_e,K,F,Y),V.add(_e)}else co(xe,K,F,Y),V.add(xe)}),T=E.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(A,F,K=null){const V=this.compile(A,F,K);return new Promise(Y=>{function xe(){if(V.forEach(function(be){const Ee=Be.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(be)}),V.size===0){Y(A);return}setTimeout(xe,10)}tt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let zr=null;function Rd(A){zr&&zr(A)}function Aa(){fr.stop()}function rc(){fr.start()}const fr=new VS;fr.setAnimationLoop(Rd),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(A){zr=A,ae.setAnimationLoop(A),A===null?fr.stop():fr.start()},ae.addEventListener("sessionstart",Aa),ae.addEventListener("sessionend",rc),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(A,F);const K=ae.enabled===!0&&ae.isPresenting===!0,V=C!==null&&(N===null||K)&&C.begin(R,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,N),T=J.get(A,E.length),T.init(F),T.state.textureUnits=Ge.getTextureUnits(),E.push(T),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?bt.setFromArrayCamera(F):He.setFromProjectionMatrix(Ue,Wi,F.reversedDepth),Ze=this.localClippingEnabled,wt=ee.init(this.clippingPlanes,Ze),w=ve.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&Jt(be,F,-1/0,R.sortObjects)}Jt(A,F,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(ze,Rt),It=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,It&&I.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),wt===!0&&ee.beginShadows();const Y=T.state.shadowsArray;if(me.render(Y,A,F),wt===!0&&ee.endShadows(),(V&&C.hasRenderPass())===!1){const be=w.opaque,_e=w.transmissive;if(T.setupLights(),F.isArrayCamera){const Ee=F.cameras;if(_e.length>0)for(let Le=0,je=Ee.length;Le<je;Le++){const Qe=Ee[Le];Ca(be,_e,A,Qe)}It&&I.render(A);for(let Le=0,je=Ee.length;Le<je;Le++){const Qe=Ee[Le];Ra(w,A,Qe,Qe.viewport)}}else _e.length>0&&Ca(be,_e,A,F),It&&I.render(A),Ra(w,A,F)}N!==null&&z===0&&(Ge.updateMultisampleRenderTarget(N),Ge.updateRenderTargetMipmap(N)),V&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),ge.resetDefaultState(),O=-1,B=null,E.pop(),E.length>0?(T=E[E.length-1],Ge.setTextureUnits(T.state.textureUnits),wt===!0&&ee.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,k!==null&&k.renderEnd()};function Jt(A,F,K,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const be=F.isArrayCamera?bt:He;if(!A.frustumCulled||A.intersectsFrustum(be)){V&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ue);const _e=oe.update(A),Ee=A.material;Ee.visible&&w.push(A,_e,Ee,K,Ie.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const be=F.isArrayCamera?bt:He;if(!A.frustumCulled||A.intersectsFrustum(be)){const _e=oe.update(A),Ee=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ie.copy(_e.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ee)){const Le=_e.groups;for(let je=0,Qe=Le.length;je<Qe;je++){const Ae=Le[je],et=Ee[Ae.materialIndex];et&&et.visible&&w.push(A,_e,et,K,Ie.z,Ae,F)}}else Ee.visible&&w.push(A,_e,Ee,K,Ie.z,null,F)}}}const xe=A.children;for(let be=0,_e=xe.length;be<_e;be++)Jt(xe[be],F,K,V)}function Ra(A,F,K,V){const{opaque:Y,transmissive:xe,transparent:be}=A;T.setupLightsView(K),wt===!0&&ee.setGlobalState(R.clippingPlanes,K),V&&Se.viewport(q.copy(V)),Y.length>0&&Hr(Y,F,K),xe.length>0&&Hr(xe,F,K),be.length>0&&Hr(be,F,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ca(A,F,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const Ae=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new lr(1,1,{generateMipmaps:!0,type:Ae?dr:di,minFilter:ss,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const xe=T.state.transmissionRenderTarget[V.id],be=V.viewport||q;xe.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const _e=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(X),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),It&&I.render(K);const je=R.toneMapping;R.toneMapping=Pr;const Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),wt===!0&&ee.setGlobalState(R.clippingPlanes,V),Hr(A,K,V),Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let et=0,zt=F.length;et<zt;et++){const St=F[et],{object:yt,geometry:rn,material:Pe,group:Re}=St;if(Pe.side===Tr&&yt.layers.test(V.layers)){const se=Pe.side;Pe.side=ri,Pe.needsUpdate=!0,Pa(yt,K,V,rn,Pe,Re),Pe.side=se,Pe.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe))}R.setRenderTarget(_e,Ee,Le),R.setClearColor(X,le),Qe!==void 0&&(V.viewport=Qe),R.toneMapping=je}function Hr(A,F,K){const V=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,xe=A.length;Y<xe;Y++){const be=A[Y],{object:_e,geometry:Ee,group:Le}=be;let je=be.material;je.allowOverride===!0&&V!==null&&(je=V),_e.layers.test(K.layers)&&Pa(_e,F,K,Ee,je,Le)}}function Pa(A,F,K,V,Y,xe){k!==null&&Y.isNodeMaterial&&k.setObject(A,Y),A.onBeforeRender(R,F,K,V,Y,xe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,F,K,V,A,xe),Y.transparent===!0&&Y.side===Tr&&Y.forceSinglePass===!1?(Y.side=ri,Y.needsUpdate=!0,R.renderBufferDirect(K,F,V,Y,A,xe),Y.side=io,Y.needsUpdate=!0,R.renderBufferDirect(K,F,V,Y,A,xe),Y.side=Tr):R.renderBufferDirect(K,F,V,Y,A,xe),A.onAfterRender(R,F,K,V,Y,xe)}function uo(A){let F=0;for(const K of A)K.texture!==null&&F++;return F}function hr(A,F,K){F.isScene!==!0&&(F=$t);const V=Be.get(A),Y=T.state.lights,xe=T.state.shadowsArray,be=Y.state.version,_e=re.getParameters(A,Y.state,xe,F,K,T.state.lightProbeGridArray),Ee=re.getProgramCacheKey(_e);let Le=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,je),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",ft),Le=new Map,V.programs=Le,V.programVariants=new Map);let Qe=Le.get(Ee);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===be)return po(A,_e),Qe}else _e.uniforms=re.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,K,_e),A.onBeforeCompile(_e,R),Qe=re.acquireProgram(_e,Ee),Le.set(Ee,Qe),V.uniforms=_e.uniforms;const Ae=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ae.clippingPlanes=ee.uniform),po(A,_e),V.needsLights=ac(A),V.lightsStateVersion=be,V.needsLights&&(Ae.ambientLightColor.value=Y.state.ambient,Ae.lightProbe.value=Y.state.probe,Ae.sunLights.value=Y.state.sun,Ae.sunLightShadows.value=Y.state.sunShadow,Ae.directionalLights.value=Y.state.directional,Ae.directionalLightShadows.value=Y.state.directionalShadow,Ae.spotLights.value=Y.state.spot,Ae.spotLightShadows.value=Y.state.spotShadow,Ae.rectAreaLights.value=Y.state.rectArea,Ae.ltc_1.value=Y.state.rectAreaLTC1,Ae.ltc_2.value=Y.state.rectAreaLTC2,Ae.pointLights.value=Y.state.point,Ae.pointLightShadows.value=Y.state.pointShadow,Ae.hemisphereLights.value=Y.state.hemi,Ae.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ae.sunShadowCascade.value=Y.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Y.state.spotLightMatrix,Ae.spotLightMap.value=Y.state.spotLightMap,Ae.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=uo(T.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function fo(A,F,K,V,Y){const xe=Be.get(A),be=xe.currentProgram.id+","+V+","+Y;let _e=xe.programVariants.get(be);return _e===void 0?(_e=hr(A,F,K),xe.programVariants.set(be,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=Y),_e}function ho(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=vu.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function po(A,F){const K=Be.get(A);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function sc(A,F,K,V,Y){F.isScene!==!0&&(F=$t),Ge.resetTextureUnits();const xe=F.fog,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,_e=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ot.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Le=P.get(V.envMap||be,Ee),je=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qe=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,zt=!!K.morphAttributes.color;let St=Pr;V.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(St=R.toneMapping);const yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,rn=yt!==void 0?yt.length:0,Pe=Be.get(V),Re=T.state.lights;if(wt===!0&&(Ze===!0||A!==B)){const ht=A===B&&V.id===O;ee.setState(V,A,ht)}let se=!1,gt=!1;V.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Re.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==Le||V.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==je||Pe.vertexTangents!==Qe||Pe.morphTargets!==Ae||Pe.morphNormals!==et||Pe.morphColors!==zt||Pe.morphTargetsCount!==rn||Pe.numLightProbeGrids!==uo(T.state.lightProbeGridArray)?se=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==St)&&(gt=!0):(se=!0,Pe.__version=V.version);let ct=Pe.currentProgram;(se===!0||gt===!0)&&(ct=gt===!0?fo(V,F,Y,_e,St):hr(V,F,Y),k&&V.isNodeMaterial&&k.onUpdateProgram(V,ct,Pe));let un=!1,sn=!1,dn=!1;const Ve=ct.getUniforms(),Ut=Pe.uniforms;if(Se.useProgram(ct.program)&&(un=!0,sn=!0,dn=!0),V.id!==O&&(O=V.id,sn=!0),un||B!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ve.setValue(L,"projectionMatrix",A.projectionMatrix),Ve.setValue(L,"viewMatrix",A.matrixWorldInverse);const Ht=Ve.map.cameraPosition;Ht!==void 0&&Ht.setValue(L,Dt.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&Ve.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ve.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,sn=!0,dn=!0)}if(Pe.needsLights&&(Re.state.sunShadowMap.length>0&&Ve.setValue(L,"sunShadowMap",Re.state.sunShadowMap,Ge),Re.state.directionalShadowMap.length>0&&Ve.setValue(L,"directionalShadowMap",Re.state.directionalShadowMap,Ge),Re.state.spotShadowMap.length>0&&Ve.setValue(L,"spotShadowMap",Re.state.spotShadowMap,Ge),Re.state.pointShadowMap.length>0&&Ve.setValue(L,"pointShadowMap",Re.state.pointShadowMap,Ge)),Y.isSkinnedMesh){Ve.setOptional(L,Y,"bindMatrix"),Ve.setOptional(L,Y,"bindMatrixInverse");const ht=Y.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Ve.setValue(L,"boneTexture",ht.boneTexture,Ge))}Y.isBatchedMesh&&(Ve.setOptional(L,Y,"batchingTexture"),Ve.setValue(L,"batchingTexture",Y._matricesTexture,Ge),Ve.setOptional(L,Y,"batchingIdTexture"),Ve.setValue(L,"batchingIdTexture",Y._indirectTexture,Ge),Ve.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ve.setValue(L,"batchingColorTexture",Y._colorsTexture,Ge));const Kt=K.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&te.update(Y,K,ct),(sn||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,Ve.setValue(L,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ut.envMapIntensity.value=F.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=DP()),sn){if(Ve.setValue(L,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&oc(Ut,dn),xe&&V.fog===!0&&he.refreshFogUniforms(Ut,xe),he.refreshMaterialUniforms(Ut,V,ie,Ce,T.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const ht=M;let Ht=0;for(const Mi of T.state.lightProbeGridArray)Mi.texture!==null&&(ht.textures[Ht]=Mi.texture,ht.min[Ht]=Mi.boundingBox.min,ht.max[Ht]=Mi.boundingBox.max,ht.resolution[Ht]=Mi.resolution,Ht++);for(const Mi in ht)ht[Mi].length=Ht;Ut.probesSH.value=ht.textures,Ut.probesMin.value=ht.min,Ut.probesMax.value=ht.max,Ut.probesResolution.value=ht.resolution}vu.upload(L,ho(Pe),Ut,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vu.upload(L,ho(Pe),Ut,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ve.setValue(L,"center",Y.center),Ve.setValue(L,"modelViewMatrix",Y.modelViewMatrix),Ve.setValue(L,"normalMatrix",Y.normalMatrix),Ve.setValue(L,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){const ht=V.uniformsGroups;for(let Ht=0,Mi=ht.length;Ht<Mi;Ht++){const La=ht[Ht];Oe.update(La,ct),Oe.bind(La,ct)}}return ct}function oc(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ac(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,F,K){const V=Be.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(A.texture).__webglTexture=F,Be.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const K=Be.get(A);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,K=0){N=A,$=F,z=K;let V=null,Y=!1,xe=!1;if(A){const _e=Be.get(A);if(_e.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(L.FRAMEBUFFER,_e.__webglFramebuffer),q.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest,Se.viewport(q),Se.scissor(Q),Se.setScissorTest(ce),O=-1;return}else if(_e.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(_e.__hasExternalTextures)Ge.rebindTextures(A,Be.get(A.texture).__webglTexture,Be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const je=A.depthTexture;if(_e.__boundDepthTexture!==je){if(je!==null&&Be.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}const Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);const Le=Be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?V=Le[F][K]:V=Le[F],Y=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?V=Be.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?V=Le[K]:V=Le,q.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest}else q.copy(Fe).multiplyScalar(ie).floor(),Q.copy(lt).multiplyScalar(ie).floor(),ce=mt;if(K!==0&&(V=H),Se.bindFramebuffer(L.FRAMEBUFFER,V)&&Se.drawBuffers(A,V),Se.viewport(q),Se.scissor(Q),Se.setScissorTest(ce),Y){const _e=Be.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,K)}else if(xe){const _e=F;for(let Ee=0;Ee<A.textures.length;Ee++){const Le=Be.get(A.textures[Ee]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,K,_e)}}else if(A!==null&&K!==0){const _e=Be.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,K)}O=-1};function Na(A){const F=Be.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=vt.textureFormatReadable(A.format),F.__typeReadable=vt.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,K,V,Y,xe,be,_e=0){if(!(A&&A.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Se.bindFramebuffer(L.FRAMEBUFFER,Ee);try{const Le=A.textures[_e],je=Le.format,Qe=Le.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);const Ae=Na(Le);if(Ae.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&K>=0&&K<=A.height-Y&&L.readPixels(F,K,V,Y,fe.convert(je),fe.convert(Qe),xe)}finally{const Le=N!==null?Be.get(N).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,F,K,V,Y,xe,be,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=A.width-V&&K>=0&&K<=A.height-Y){Se.bindFramebuffer(L.FRAMEBUFFER,Ee);const Le=A.textures[_e],je=Le.format,Qe=Le.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);const Ae=Na(Le);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,xe.byteLength,L.STREAM_READ),L.readPixels(F,K,V,Y,fe.convert(je),fe.convert(Qe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const zt=N!==null?Be.get(N).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,zt);const St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await QT(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(et),L.deleteSync(St),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,K=0){const V=Math.pow(2,-K),Y=Math.floor(A.image.width*V),xe=Math.floor(A.image.height*V),be=F!==null?F.x:0,_e=F!==null?F.y:0;Ge.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,be,_e,Y,xe),Se.unbindTexture()},this.copyTextureToTexture=function(A,F,K=null,V=null,Y=0,xe=0){let be,_e,Ee,Le,je,Qe,Ae,et,zt;const St=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(K!==null)be=K.max.x-K.min.x,_e=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,je=K.min.y,Qe=K.isBox3?K.min.z:0;else{const Ve=Math.pow(2,-Y);be=Math.floor(St.width*Ve),_e=Math.floor(St.height*Ve),A.isDataArrayTexture?Ee=St.depth:A.isData3DTexture?Ee=Math.floor(St.depth*Ve):Ee=1,Le=0,je=0,Qe=0}V!==null?(Ae=V.x,et=V.y,zt=V.z):(Ae=0,et=0,zt=0);const yt=fe.convert(F.format),rn=fe.convert(F.type);let Pe;F.isData3DTexture?(Ge.setTexture3D(F,0),Pe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ge.setTexture2DArray(F,0),Pe=L.TEXTURE_2D_ARRAY):(Ge.setTexture2D(F,0),Pe=L.TEXTURE_2D),Se.activeTexture(L.TEXTURE0),Se.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),Se.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Se.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Re=Se.getParameter(L.UNPACK_ROW_LENGTH),se=Se.getParameter(L.UNPACK_IMAGE_HEIGHT),gt=Se.getParameter(L.UNPACK_SKIP_PIXELS),ct=Se.getParameter(L.UNPACK_SKIP_ROWS),un=Se.getParameter(L.UNPACK_SKIP_IMAGES);Se.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),Se.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),Se.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),Se.pixelStorei(L.UNPACK_SKIP_ROWS,je),Se.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe);const sn=A.isDataArrayTexture||A.isData3DTexture,dn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const Ve=Be.get(A),Ut=Be.get(F),Kt=Be.get(Ve.__renderTarget),ht=Be.get(Ut.__renderTarget);Se.bindFramebuffer(L.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)sn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(A).__webglTexture,Y,Qe+Ht),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(F).__webglTexture,xe,zt+Ht)),L.blitFramebuffer(Le,je,Le+be,je+_e,Ae,et,Ae+be,et+_e,L.DEPTH_BUFFER_BIT,L.NEAREST);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Be.has(A)){const Ve=Be.get(A),Ut=Be.get(F);Se.bindFramebuffer(L.READ_FRAMEBUFFER,D),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let Kt=0;Kt<Ee;Kt++)sn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,Y,Qe+Kt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,Y),dn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.__webglTexture,xe,zt+Kt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ut.__webglTexture,xe),Y!==0?L.blitFramebuffer(Le,je,Le+be,je+_e,Ae,et,Ae+be,et+_e,L.COLOR_BUFFER_BIT,L.NEAREST):dn?L.copyTexSubImage3D(Pe,xe,Ae,et,zt+Kt,Le,je,be,_e):L.copyTexSubImage2D(Pe,xe,Ae,et,Le,je,be,_e);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else dn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Pe,xe,Ae,et,zt,be,_e,Ee,yt,rn,St.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Pe,xe,Ae,et,zt,be,_e,Ee,yt,St.data):L.texSubImage3D(Pe,xe,Ae,et,zt,be,_e,Ee,yt,rn,St):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xe,Ae,et,be,_e,yt,rn,St.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xe,Ae,et,St.width,St.height,yt,St.data):L.texSubImage2D(L.TEXTURE_2D,xe,Ae,et,be,_e,yt,rn,St);Se.pixelStorei(L.UNPACK_ROW_LENGTH,Re),Se.pixelStorei(L.UNPACK_IMAGE_HEIGHT,se),Se.pixelStorei(L.UNPACK_SKIP_PIXELS,gt),Se.pixelStorei(L.UNPACK_SKIP_ROWS,ct),Se.pixelStorei(L.UNPACK_SKIP_IMAGES,un),xe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(Pe),Se.unbindTexture()},this.initRenderTarget=function(A){Be.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){$=0,z=0,N=null,Se.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const q0={type:"change"},fg={type:"start"},eM={type:"end"},Kc=new lg,$0=new wr,UP=Math.cos(70*rb.DEG2RAD),fn=new j,jn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zf=1e-6;class OP extends zb{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:na.ROTATE,MIDDLE:na.DOLLY,RIGHT:na.PAN},this.touches={ONE:Xo.ROTATE,TWO:Xo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Es,this._lastTargetPosition=new j,this._quat=new Es().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new T0,this._sphericalDelta=new T0,this._scale=1,this._panOffset=new j,this._rotateStart=new We,this._rotateEnd=new We,this._rotateDelta=new We,this._panStart=new We,this._panEnd=new We,this._panDelta=new We,this._dollyStart=new We,this._dollyEnd=new We,this._dollyDelta=new We,this._dollyDirection=new j,this._mouse=new We,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kP.bind(this),this._onPointerDown=FP.bind(this),this._onPointerUp=BP.bind(this),this._onContextMenu=XP.bind(this),this._onMouseWheel=GP.bind(this),this._onKeyDown=VP.bind(this),this._onTouchStart=WP.bind(this),this._onTouchMove=jP.bind(this),this._onMouseDown=zP.bind(this),this._onMouseMove=HP.bind(this),this._interceptControlDown=YP.bind(this),this._interceptControlUp=qP.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(q0),this.update(),this.state=_t.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;fn.copy(t).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=jn:i>Math.PI&&(i-=jn),r<-Math.PI?r+=jn:r>Math.PI&&(r-=jn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),t.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=fn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new j(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kc.origin.copy(this.object.position),Kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kc.direction))<UP?this.object.lookAt(this.target):($0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kc.intersectPlane($0,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>zf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zf||this._lastTargetPosition.distanceToSquared(this.target)>zf?(this.dispatchEvent(q0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jn/60*this.autoRotateSpeed*e:jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fn.setFromMatrixColumn(t,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,t){this.screenSpacePanning===!0?fn.setFromMatrixColumn(t,1):(fn.setFromMatrixColumn(t,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;fn.copy(r).sub(this.target);let s=fn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new We,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function FP(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function kP(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function BP(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(eM),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zP(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case na.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_t.DOLLY;break;case na.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_t.ROTATE}break;case na.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(fg)}function HP(n){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function GP(n){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(n.preventDefault(),this.dispatchEvent(fg),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(eM))}function VP(n){this.enabled!==!1&&this._handleKeyDown(n)}function WP(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xo.ROTATE:if(this.enableRotate===!1){this.state=_t.NONE;break}this._handleTouchStartRotate(n),this.state=_t.TOUCH_ROTATE;break;case Xo.PAN:if(this.enablePan===!1){this.state=_t.NONE;break}this._handleTouchStartPan(n),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Xo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_t.TOUCH_DOLLY_PAN;break;case Xo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(fg)}function jP(n){switch(this._trackPointer(n),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_t.NONE}}function XP(n){this.enabled!==!1&&n.preventDefault()}function YP(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qP(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $P(n){const e=Math.max(0,Math.min(1,(n-18.5)/11.5)),t=[[0,new Xe("#2563eb")],[.32,new Xe("#38bdf8")],[.52,new Xe("#eab308")],[.75,new Xe("#f97316")],[1,new Xe("#ef4444")]];for(let i=0;i<t.length-1;i++){const[r,s]=t[i],[o,a]=t[i+1];if(e>=r&&e<=o)return s.clone().lerp(a,(e-r)/(o-r))}return t[t.length-1][1].clone()}function KP(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#0c213d",e.fillRect(0,0,256,256),e.strokeStyle="rgba(148, 197, 240, 0.45)",e.lineWidth=2;for(let i=0;i<=256;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i,256),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const t=new Td(n);return t.colorSpace=Mn,t}function ZP(){const n=document.createElement("canvas");n.width=512,n.height=512;const e=n.getContext("2d");e.fillStyle="#111822",e.fillRect(0,0,512,512),e.strokeStyle="rgba(123, 179, 224, 0.08)",e.lineWidth=1.5;for(let i=0;i<=512;i+=48)e.beginPath(),e.moveTo(i,0),e.lineTo(i,512),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();const t=new Td(n);return t.wrapS=t.wrapT=Wl,t.repeat.set(3,3),t.colorSpace=Mn,t}function QP(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#755941",e.fillRect(0,0,256,256);for(let i=0;i<256;i+=16){e.fillStyle=i/16%2===0?"rgba(255, 224, 185, 0.05)":"rgba(20, 14, 10, 0.06)",e.fillRect(0,i,256,16),e.strokeStyle="rgba(28, 19, 12, 0.42)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const r=i/16*73%220+18;e.beginPath(),e.moveTo(r,i),e.lineTo(r,i+16),e.stroke()}const t=new Td(n);return t.wrapS=t.wrapT=Wl,t.repeat.set(4,3),t.colorSpace=Mn,t}function K0(n="#38bdf8"){const e=document.createElement("canvas");e.width=256,e.height=144;const t=e.getContext("2d");t.fillStyle="#0d1624",t.fillRect(0,0,256,144),t.fillStyle="#162438",t.fillRect(10,10,236,18),t.fillStyle=n,t.fillRect(16,16,68,6),t.fillStyle="#f5b942",t.fillRect(210,16,28,6),t.fillStyle="#152233",t.fillRect(10,36,142,96),t.fillRect(160,36,86,96),t.strokeStyle="#34d399",t.lineWidth=3,t.beginPath(),t.moveTo(22,108),t.lineTo(54,92),t.lineTo(86,98),t.lineTo(118,64),t.lineTo(142,72),t.stroke();for(let r=0;r<4;r++)t.fillStyle=r===0?n:"#2b425c",t.fillRect(170,48+r*20,64-r*8,8);const i=new Td(e);return i.colorSpace=Mn,i}function Z0(n,e,t){const i=new sr;i.position.set(n,e,t);const r=new ue(new Ot(.16,.12,.3,12),new ut({color:"#d6d3d1",roughness:.65}));r.position.y=.15,i.add(r);const s=new ue(new Ot(.145,.145,.03,12),new ut({color:"#2b211a",roughness:.9}));s.position.y=.295,i.add(s);const o=new ut({color:"#3f2e21"}),a=new ut({color:"#3f7a4b",roughness:.7}),l=new ue(new Ot(.02,.03,.42,8),o);return l.position.y=.42,i.add(l),[[0,.66,0,.17],[-.13,.56,.08,.13],[.13,.58,-.07,.13],[.05,.74,.09,.12],[-.06,.69,-.1,.11]].forEach(([u,h,d,p])=>{const x=new ue(new Sa(p,8,6),a);x.scale.set(1.25,.6,.9),x.position.set(u,h,d),i.add(x)}),i}function Hf(n,e,t,i=0){const r=new sr;r.position.set(n,e,t),r.rotation.y=i;const s=new ut({color:"#1b2432",roughness:.6}),o=new ut({color:"#94a3b8",metalness:.82,roughness:.22});for(let d=0;d<5;d++){const p=d*Math.PI*2/5,x=new ue(new De(.024,.024,.19),o);x.position.set(Math.sin(p)*.09,.03,Math.cos(p)*.09),x.rotation.y=p,r.add(x)}const a=new ue(new Ot(.025,.025,.27,8),o);a.position.y=.17;const l=new ue(new De(.32,.055,.3),s);l.position.y=.32;const c=new ue(new De(.28,.4,.045),s);c.position.set(0,.54,-.13),c.rotation.x=-.12;const u=new ue(new De(.035,.03,.2),s);u.position.set(-.16,.44,-.02);const h=u.clone();return h.position.x=.16,r.add(a,l,c,u,h),r}function JP(n,e,t,i=-Math.PI/2){const r=new sr;r.position.set(n,e,t),r.rotation.y=i;const s=new ut({color:"#2b394a",roughness:.7}),o=new ut({color:"#475569",roughness:.65}),a=new ue(new Ot(.11,.09,.38,10),s);a.position.y=.56;const l=new ue(new De(.3,.1,.13),s);l.position.y=.71;const c=new ue(new Sa(.085,10,8),o);return c.position.set(0,.87,.01),r.add(a,l,c),r}function tM({buildingMeta:n,baseline:e,optimised:t,occupancyPct:i,theme:r="dark",compact:s=!1}){var G,$,z;const o=Te.useRef(null),a=Te.useRef(null),l=Te.useRef({solar:null,ahu:null,light:null,plant:null}),c=Te.useRef({solar:null,ahu:null,light:null,plant:null}),[u,h]=Te.useState("baseline"),[d,p]=Te.useState(!0),[x,g]=Te.useState(null),[_,f]=Te.useState(!0),[m,S]=Te.useState("overview"),[M,w]=Te.useState(null),T=u==="optimised"&&t?t:e,v=Math.max(4,Number((n==null?void 0:n.number_of_floors)||12)),E=Te.useMemo(()=>{if(!T)return{};const N=Number(T.indoor_temp_c||23.5),O=Math.round(Number(T.co2_ppm||750)),B=Number(T.hvac_load_kw||220),q=Number(T.lighting_load_kw||90),Q=Math.round(Number(i||65)),ce=u==="optimised"&&!!t;return{level3:{title:`Upper Office Zone (F${Math.max(3,Math.round(v*.75))}–F${v})`,temp:Number((N+(ce?.3:1.7)).toFixed(1)),co2:Math.round(O*.96),kw:(B*.34+q*.34).toFixed(1),occ:Q},level2:{title:`Mid Workspace & Conference (F${Math.max(2,Math.round(v*.4))}–F${Math.max(3,Math.round(v*.74))})`,temp:Number((N+(ce?.1:.8)).toFixed(1)),co2:Math.round(O*1.06),kw:(B*.36+q*.36).toFixed(1),occ:Q},level1:{title:`Lower Office & Reception (F1–F${Math.max(2,Math.round(v*.39))})`,temp:Number((N-(ce?.2:.9)).toFixed(1)),co2:Math.round(O*.9),kw:(B*.3+q*.3).toFixed(1),occ:Q},plant:{title:"Ground HVAC Chiller Plant",temp:Number((N-6.5).toFixed(1)),co2:Math.round(O*.75),kw:B.toFixed(1),occ:10}}},[T,u,t,v,i]);Te.useEffect(()=>{const N=o.current;if(!N)return;const O=N.clientWidth||720,B=N.clientHeight||(s?420:545),q=new vb,Q=new Ai(35,O/B,.1,150);Q.position.set(11.6,7.6,13.9);const ce=new IP({antialias:!0,alpha:!0});ce.setPixelRatio(Math.min(window.devicePixelRatio,2)),ce.setSize(O,B),ce.outputColorSpace=Mn,ce.toneMapping=Zm,ce.toneMappingExposure=1.18,N.innerHTML="",N.appendChild(ce.domElement);const X=new OP(Q,ce.domElement);X.enableDamping=!0,X.dampingFactor=.06,X.target.set(.3,4,0),X.minDistance=4,X.maxDistance=28,X.maxPolarAngle=Math.PI*.49;const le=new Ub("#f5e5c0","#181a1c",1.8);q.add(le);const ye=new M0("#fff2d6",2);ye.position.set(-10,20,16),q.add(ye);const Ce=new M0("#f5b942",1);Ce.position.set(14,12,-10),q.add(Ce);const ie=new sr;q.add(ie);const ze=new ut({map:ZP(),roughness:.42,metalness:.18}),Rt=new ue(new De(15.5,.28,11.5),ze);Rt.position.set(.4,-.14,0),ie.add(Rt);const Fe=new ut({color:"#1e293b",metalness:.6}),lt=new Xn({color:"#ffd996"});[[-4.8,3.8],[4.9,3.8],[-4.8,-3.5],[5.4,.2]].forEach(([Re,se])=>{const gt=new ue(new Ot(.06,.06,.62,10),Fe);gt.position.set(Re,.31,se);const ct=new ue(new Ot(.055,.055,.1,10),lt);ct.position.set(Re,.56,se),ie.add(gt,ct)});const He=new ut({color:"#1e2733",roughness:.38,metalness:.72}),bt=new ut({color:"#2b3646",roughness:.48,metalness:.45}),wt=new g0({color:"#a8d1f0",transparent:!0,opacity:.14,roughness:.08,metalness:.2,depthWrite:!1}),Ze=7.6,Ue=4.9,Dt=1.5,Ie=1.98,$t=[],It=[],ne={},L=[],it=new ue(new De(Ze+Dt+.35,.2,Ue+.35),bt);it.position.set(.68,.1,0),ie.add(it);const tt=new ue(new De(5.1,.045,3.8),new ut({color:"#263240",roughness:.72}));tt.position.set(-.15,.21,0);const vt=new ue(new De(5.18,.02,3.88),new ut({color:"#d99b26",roughness:.55}));vt.position.set(-.15,.2,0),ie.add(vt,tt);const Se=new ut({color:"#1b78bd",roughness:.26,metalness:.58}),xt=new ut({color:"#94a3b8",roughness:.32,metalness:.78}),Be=new ut({color:"#2b95d6",roughness:.3,metalness:.5}),Ge=new ut({color:"#c27849",roughness:.35,metalness:.65}),P=new ut({color:"#dc2626",roughness:.4,metalness:.4});[-.95,.95].forEach(Re=>{const se=new ue(new Ot(.42,.42,2.3,20),Se);se.rotation.z=Math.PI/2,se.position.set(-.35,.78,Re),ie.add(se),[-1.15,-.35,.45].forEach(Kt=>{const ht=new ue(new Ot(.445,.445,.06,20),xt);ht.rotation.z=Math.PI/2,ht.position.set(Kt,.78,Re),ie.add(ht)});const gt=new ue(new Sa(.42,16,12),Se);gt.scale.set(.45,1,1),gt.position.set(-1.5,.78,Re);const ct=new ue(new Ot(.25,.25,.82,16),xt);ct.rotation.z=Math.PI/2,ct.position.set(1.1,.82,Re);const un=new ue(new Ot(.09,.09,.04,12),new Xn({color:"#e2e8f0"}));un.rotation.x=Math.PI/2,un.position.set(-.4,1.24,Re+.15);const sn=new ue(new Ot(.055,.055,.56,10),Be);sn.position.set(.75,1.15,Re);const dn=new ue(new Ot(.085,.085,.025,12),P);dn.rotation.z=Math.PI/2,dn.position.set(.68,1.25,Re),ie.add(gt,ct,un,sn,dn);const Ve=new ue(new De(.16,.38,.7),He);Ve.position.set(-1.15,.38,Re);const Ut=Ve.clone();Ut.position.x=.45,ie.add(Ve,Ut)});const W=new ue(new Ot(.38,.38,1.42,18),xt);W.position.set(2.15,.92,-1.25);const oe=new ue(new Sa(.38,16,10),xt);oe.scale.set(1,.38,1),oe.position.set(2.15,1.63,-1.25);const re=new ue(new Ot(.08,.08,2.8,12),Be);re.rotation.x=Math.PI/2,re.position.set(.75,1.44,0);const he=new ue(new Ot(.065,.065,2.6,12),Ge);he.rotation.x=Math.PI/2,he.position.set(1.25,1.32,0);const ve=new ue(new Ot(.075,.075,1.68,12),Ge);ve.position.set(1.45,1.04,-.5);const J=new ue(new De(.55,1.72,.42),xt);J.position.set(-2.95,1.06,-1.9),ie.add(W,oe,re,he,ve,J);const ee=new ue(new De(.78,1.42,1.25),xt);ee.position.set(-2.5,.92,-.35);const me=new ue(new De(.03,.22,.52),new Xn({color:"#34d399"}));me.position.set(-2.1,1.24,-.35),ie.add(ee,me);const I=new S0("#cde9ff",15,9.5,1.4);I.position.set(0,1.6,.5),ie.add(I);const te=new Xn({color:"#38bdf8",transparent:!0,opacity:.16,depthWrite:!1});ne.plant=te;const Z=new ue(new De(Ze-.1,Ie-.22,Ue-.1),te);Z.position.set(0,Ie*.5,0),ie.add(Z);const pe=new ue(new De(Ze,Ie,Ue),new Xn({transparent:!0,opacity:0,depthWrite:!1}));pe.position.set(0,Ie*.5,0),pe.userData={zoneKey:"plant",yCenter:Ie*.5},ie.add(pe),It.push(pe);const fe=QP(),ge=K0("#38bdf8"),Oe=K0("#b9e769"),Ke=new ut({map:fe,roughness:.62}),ae=new ut({color:"#b48d67",roughness:.5}),ke=new ut({color:"#1b2836",roughness:.94}),$e=new ut({color:"#3b4a5e",roughness:.8}),Me=new ut({color:"#394657",roughness:.88}),ft=new ut({color:"#332922",roughness:.62}),nn=new ut({color:"#5b4330",roughness:.68}),Ii=new ut({color:"#7d8da1",metalness:.72,roughness:.32}),co=new Xn({map:ge}),zr=new Xn({map:Oe}),Rd=new g0({color:"#b7d4e8",transparent:!0,opacity:.24,roughness:.08});for(let Re=1;Re<=3;Re++){const se=Re*Ie,gt=new ue(new De(Ze+Dt+.35,.22,Ue+.35),bt);gt.position.set(.68,se,0);const ct=new ue(new De(Ze-.18,.03,Ue-.18),Ke);ct.position.set(0,se+.12,0),ie.add(gt,ct);const un=new Xn({color:"#f59e0b",transparent:!0,opacity:.18,depthWrite:!1});ne[`level${Re}`]=un;const sn=new ue(new De(Ze-.12,Ie-.24,Ue-.12),un);sn.position.set(0,se+Ie*.5,0),ie.add(sn);const dn=new ue(new De(6.6,.14,.28),Ii);dn.position.set(-.1,se+Ie-.21,-1.65),ie.add(dn),[-2.2,-.8,.95,2.35].forEach(Pt=>{const Rn=new ue(new De(.18,.11,2.35),Ii);Rn.position.set(Pt,se+Ie-.21,-.5);const kn=new ue(new Ot(.16,.2,.04,12),xt);kn.position.set(Pt,se+Ie-.27,.2),ie.add(Rn,kn)});const Ve=new Xn({color:"#ffe5b8"});[-1.95,.95,2.35].forEach(Pt=>{const Rn=new ue(new De(.24,.04,2.65),Ve);Rn.position.set(Pt,se+Ie-.28,.05);const kn=new ue(new Ot(.01,.01,.16,6),xt);kn.position.set(Pt,se+Ie-.19,1);const Ui=kn.clone();Ui.position.z=-.9,ie.add(Rn,kn,Ui)});const Kt=new S0("#ffd296",22,11.5,1.35);Kt.position.set(0,se+Ie*.72,.45),ie.add(Kt),$t.push(Kt);const ht=new ue(new Zs(Ze-.3,Ie-.28),new ut({color:"#45382b",emissive:"#6e4e2a",emissiveIntensity:.34,roughness:.85}));ht.position.set(0,se+Ie*.5,-Ue/2+.14),ie.add(ht);for(let Pt=-3.3;Pt<=3.3;Pt+=.32){const Rn=new ue(new De(.05,Ie-.34,.035),nn);Rn.position.set(Pt,se+Ie*.5,-Ue/2+.16),ie.add(Rn)}const Ht=new ue(new De(.035,Ie-.24,Ue-.35),Rd);Ht.position.set(-.2,se+Ie*.5,0);const Mi=new ue(new De(.07,Ie-.24,.07),He);Mi.position.set(-.2,se+Ie*.5,Ue/2-.2);const La=new ue(new De(.06,Ie-.24,.05),He);La.position.set(-.2,se+Ie*.5,.55);const _g=new ue(new De(.07,.36,.03),xt);if(_g.position.set(-.2,se+.88,1.35),ie.add(Ht,Mi,La,_g),Re===1){const Pt=new ue(new De(3.1,.02,2.5),ke);Pt.position.set(-1.95,se+.14,.15);const Rn=new ue(new De(1.85,.76,.56),ft);Rn.position.set(-1.95,se+.51,-.55);const kn=new ue(new De(1.92,.05,.62),ae);kn.position.set(-1.95,se+.91,-.55);const Ui=new ue(new De(1.5,.68,.05),zr);Ui.position.set(-1.95,se+1.15,-Ue/2+.2);const pr=new ue(new De(1.55,.34,.66),$e);pr.position.set(-2.05,se+.3,1.18);const Gr=new ue(new De(1.55,.32,.14),$e);Gr.position.set(-2.05,se+.52,1.44);const mo=new ue(new De(.95,.05,.52),ae);mo.position.set(-2.05,se+.38,.45),ie.add(Pt,Rn,kn,Ui,pr,Gr,mo),ie.add(Hf(-1.95,se+.13,-1.08,0))}else{const Pt=new ue(new De(2.5,.68,.44),ft);Pt.position.set(-1.95,se+.46,-Ue/2+.4);const Rn=new ue(new De(1.65,.72,.045),Re===2?co:zr);Rn.position.set(-1.95,se+1.22,-Ue/2+.2);const kn=new ue(new De(3.05,.02,2.3),ke);kn.position.set(-1.95,se+.14,.25);const Ui=new ue(new De(2.3,.06,1.18),ae);Ui.position.set(-1.95,se+.54,.25);const pr=new ue(new De(1.3,.42,.42),He);pr.position.set(-1.95,se+.33,.25);const Gr=new ue(new Ot(.11,.13,.03,12),He);Gr.position.set(-1.95,se+.59,.25);const mo=new ue(new De(.28,.02,.2),xt);mo.position.set(-1.35,se+.58,.42),ie.add(Pt,Rn,kn,Ui,pr,Gr,mo),[[-2.55,1,0],[-1.95,1,0],[-1.35,1,0],[-2.55,-.5,Math.PI],[-1.95,-.5,Math.PI],[-1.35,-.5,Math.PI]].forEach(([Da,cc,Ia])=>{ie.add(Hf(Da,se+.13,cc,Ia))})}[.95,2.35].forEach((Pt,Rn)=>{const kn=new ue(new De(1.02,.055,2.25),ae);kn.position.set(Pt,se+.52,-.05);const Ui=new ue(new De(.04,.32,2.15),Me);Ui.position.set(Pt-.34,se+.68,-.05);const pr=new ue(new De(.84,.4,.06),He);pr.position.set(Pt,se+.32,.96);const Gr=pr.clone();Gr.position.z=-1.06,ie.add(kn,Ui,pr,Gr),[-.55,.45].forEach((Ps,Da)=>{const cc=new ue(new De(.05,.16,.05),He);cc.position.set(Pt-.08,se+.62,Ps);const Ia=new ue(new De(.03,.25,.32),(Re+Da)%2===0?co:zr);Ia.position.set(Pt-.04,se+.77,Ps-.16),Ia.rotation.y=.22;const Cd=new ue(new De(.03,.25,.32),(Re+Da)%2===0?zr:co);Cd.position.set(Pt-.04,se+.77,Ps+.16),Cd.rotation.y=-.22;const vg=new ue(new De(.13,.015,.32),He);vg.position.set(Pt+.2,se+.56,Ps),ie.add(cc,Ia,Cd,vg),ie.add(Hf(Pt+.48,se+.13,Ps,-Math.PI/2));const Pd=JP(Pt+.48,se+.13,Ps,-Math.PI/2);Pd.userData={slotIndex:(Re-1)*4+Rn*2+Da},ie.add(Pd),L.push(Pd)})}),ie.add(Z0(3.18,se+.13,1.72)),ie.add(Z0(-3.25,se+.13,-1.75));const lc=new ue(new De(Ze,Ie,Ue),new Xn({transparent:!0,opacity:0,depthWrite:!1}));lc.position.set(0,se+Ie*.5,0),lc.userData={zoneKey:`level${Re}`,yCenter:se+Ie*.5},ie.add(lc),It.push(lc)}const Aa=Ze/2+Dt/2+.06,rc=new ut({color:"#cbd5e1",roughness:.45}),fr=new ut({color:"#94a3b8",metalness:.85,roughness:.2});for(let Re=0;Re<=3;Re++){const se=Re*Ie+.16,gt=Re%2===0?1:-1,ct=8;for(let sn=0;sn<ct;sn++){const dn=sn/(ct-1),Ve=new ue(new De(.68,.055,.24),rc);Ve.position.set(Aa,se+dn*(Ie-.2),gt*(-.95+dn*1.9)),ie.add(Ve)}const un=new ue(new Ot(.02,.02,2.55,8),fr);un.position.set(Aa-.34,se+Ie*.5+.38,0),un.rotation.x=gt*.72,ie.add(un)}const Jt=4*Ie,Ra=new ue(new De(Ze+Dt+.38,.28,Ue+.38),bt);Ra.position.set(.68,Jt,0),ie.add(Ra);const Ca=.28,Hr=new ue(new De(Ze+Dt+.38,Ca,.1),bt);Hr.position.set(.68,Jt+Ca/2+.1,Ue/2+.14);const Pa=Hr.clone();Pa.position.z=-Ue/2-.14,ie.add(Hr,Pa);for(let Re=-Ze/2;Re<=Ze/2+Dt;Re+=1.2){const se=new ue(new De(.085,Jt,.085),He);se.position.set(Re,Jt/2,Ue/2);const gt=se.clone();gt.position.z=-Ue/2,ie.add(se,gt)}for(let Re=-Ue/2;Re<=Ue/2;Re+=1.2){const se=new ue(new De(.085,Jt,.085),He);se.position.set(-Ze/2,Jt/2,Re);const gt=se.clone();gt.position.x=Ze/2+Dt,ie.add(se,gt)}const uo=new ue(new Zs(Ze+Dt,Jt),wt);uo.position.set(Dt/2,Jt/2,Ue/2+.02);const hr=uo.clone();hr.rotation.y=Math.PI,hr.position.z=-Ue/2-.02;const fo=new ue(new Zs(Ue,Jt),wt);fo.rotation.y=-Math.PI/2,fo.position.set(-Ze/2-.02,Jt/2,0);const ho=fo.clone();ho.rotation.y=Math.PI/2,ho.position.x=Ze/2+Dt+.02,ie.add(uo,hr,fo,ho);const po=new Xn({color:"#34d399"}),sc=new Xn({color:"#38bdf8"}),oc=new ue(new Ot(.045,.045,Jt-.4,8),po);oc.position.set(Ze/2-.1,Jt/2,Ue/2+.05);const ac=new ue(new De(Ze*.72,.05,.05),sc);ac.position.set(.9,3*Ie+.06,Ue/2+.05);const Na=new ue(new De(Ze*.72,.05,.05),po);Na.position.set(.9,2*Ie+.06,Ue/2+.05),ie.add(oc,ac,Na);const A=KP(),F=new ut({map:A,roughness:.2,metalness:.55,emissive:"#174978",emissiveIntensity:.45}),K=new sr;K.position.set(-1.35,Jt+.75,-.25),K.rotation.x=.46;const V=new ue(new De(3.8,.08,2.3),F);K.add(V),ie.add(K);const Y=new ut({color:"#475569",roughness:.45,metalness:.55}),xe=new ue(new De(2.2,1.15,1.9),Y);xe.position.set(2.8,Jt+.72,-.3),ie.add(xe);const be=new sr;be.position.set(2.8,Jt+1.33,-.3);const _e=new ue(new De(1.15,.04,.14),new Xn({color:"#38bdf8"})),Ee=_e.clone();Ee.rotation.y=Math.PI/2,be.add(_e,Ee),ie.add(be);const Le={solar:new j(-1.35,Jt+.75,-.25),ahu:new j(-2.6,2.65*Ie,Ue/2),light:new j(2.9,1.65*Ie,Ue/2),plant:new j(.1,.85,Ue/2)};a.current={scene:q,root:ie,camera:Q,renderer:ce,controls:X,hemiLight:le,moonKey:ye,rim:Ce,plazaMat:ze,warmPointLights:$t,energyGlowMat:po,ahuGlowMat:sc,thermalZoneMats:ne,occupantSilhouettes:L,zoneHitTargets:It,anchors:Le,roofY:Jt,levelHeight:Ie};const je=new Bb,Qe=new We;let Ae={x:0,y:0};const et=Re=>{Ae={x:Re.clientX,y:Re.clientY}},zt=Re=>{if(Math.hypot(Re.clientX-Ae.x,Re.clientY-Ae.y)>6)return;const se=ce.domElement.getBoundingClientRect();Qe.x=(Re.clientX-se.left)/se.width*2-1,Qe.y=-((Re.clientY-se.top)/se.height)*2+1,je.setFromCamera(Qe,Q);const gt=je.intersectObjects(It,!1);if(gt.length>0){const{zoneKey:ct,yCenter:un}=gt[0].object.userData;C(ct,un)}};ce.domElement.addEventListener("pointerdown",et),ce.domElement.addEventListener("pointerup",zt);const St=()=>{if(!N)return;const Re=N.clientWidth||720,se=N.clientHeight||(s?420:545);Q.aspect=Re/se,Q.updateProjectionMatrix(),ce.setSize(Re,se)};window.addEventListener("resize",St);let yt=0;const rn=new j,Pe=()=>{if(yt=requestAnimationFrame(Pe),be.rotation.y+=.075,X.update(),ce.render(q,Q),!s){const Re=N.getBoundingClientRect(),se=Re.width||720,gt=Re.height||545;Object.entries(Le).forEach(([ct,un])=>{rn.copy(un).project(Q);const sn=(rn.x*.5+.5)*se,dn=(-rn.y*.5+.5)*gt,Ve=l.current[ct],Ut=c.current[ct];if(Ve&&Ut){const Kt=Ut.getBoundingClientRect(),ht=Kt.left-Re.left+Kt.width/2,Ht=Kt.top-Re.top+Kt.height/2;Ve.setAttribute("x1",ht.toFixed(1)),Ve.setAttribute("y1",Ht.toFixed(1)),Ve.setAttribute("x2",sn.toFixed(1)),Ve.setAttribute("y2",dn.toFixed(1))}})}};return Pe(),()=>{cancelAnimationFrame(yt),window.removeEventListener("resize",St),ce.domElement.removeEventListener("pointerdown",et),ce.domElement.removeEventListener("pointerup",zt),X.dispose(),ce.dispose()}},[s]),Te.useEffect(()=>{const N=a.current;N&&(N.controls.autoRotate=_,N.controls.autoRotateSpeed=s?.85:.4)},[_,s]),Te.useEffect(()=>{const N=a.current;if(!N)return;const O=r==="light",B=new Xe(O?"#fff6e3":"#f5e5c0"),q=new Xe(O?"#b8afa2":"#181a1c"),Q=new Xe(O?"#fffaf0":"#fff0cf"),ce=new Xe(O?"#e9d4ae":"#f5b942"),X=new Xe(O?"#bfb4a6":"#ffffff");st.to(N.hemiLight.color,{r:B.r,g:B.g,b:B.b,duration:.45}),st.to(N.hemiLight.groundColor,{r:q.r,g:q.g,b:q.b,duration:.45}),st.to(N.hemiLight,{intensity:O?2.15:1.8,duration:.45}),st.to(N.moonKey.color,{r:Q.r,g:Q.g,b:Q.b,duration:.45}),st.to(N.rim.color,{r:ce.r,g:ce.g,b:ce.b,duration:.45}),st.to(N.plazaMat.color,{r:X.r,g:X.g,b:X.b,duration:.45})},[r]),Te.useEffect(()=>{const N=a.current,O=n==null?void 0:n.building_id;if(!N||!O||s)return;g(null),S("overview"),w(O),st.killTweensOf(N.root.scale),st.killTweensOf(N.root.position),st.killTweensOf(N.camera.position),st.killTweensOf(N.controls.target),N.root.scale.set(.95,.85,.95),N.root.position.set(0,-.45,0),N.camera.position.set(14.8,10.2,16.8),N.controls.target.set(.3,3.6,0),st.to(N.root.scale,{x:1,y:1,z:1,duration:.72,ease:"power3.out"}),st.to(N.root.position,{y:0,duration:.72,ease:"power3.out"}),st.to(N.camera.position,{x:11.6,y:7.6,z:13.9,duration:.88,ease:"power3.out"}),st.to(N.controls.target,{x:.3,y:4,z:0,duration:.85,ease:"power3.out"});const B=setTimeout(()=>w(null),850);return()=>clearTimeout(B)},[n==null?void 0:n.building_id,s]),Te.useEffect(()=>{const N=a.current;if(!N||!T)return;const O=u==="optimised"&&!!t,B=Math.max(10,Math.min(30,T.lighting_load_kw/130*22));N.warmPointLights.forEach(ce=>{ce.intensity=B}),N.energyGlowMat.color.set(O?"#34d399":"#f59e0b"),N.ahuGlowMat.color.set(T.co2_ppm>1e3?"#f43f5e":"#38bdf8"),Object.entries(N.thermalZoneMats).forEach(([ce,X])=>{var Ce;const le=(Ce=E[ce])!=null&&Ce.temp?Number(E[ce].temp):Number(T.indoor_temp_c),ye=$P(le);st.to(X.color,{r:ye.r,g:ye.g,b:ye.b,duration:.55}),st.to(X,{opacity:d?.22:0,duration:.4})});const q=N.occupantSilhouettes.length,Q=Math.max(1,Math.round(Number(i||65)/100*q));N.occupantSilhouettes.forEach(ce=>{ce.visible=ce.userData.slotIndex<Q})},[T,u,t,d,E,i]);const C=(N,O)=>{const B=a.current;if(!B)return;g(N),f(!1),S(N);const q=O??(N==="plant"?1:4.2);st.to(B.controls.target,{x:.2,y:q,z:0,duration:.85,ease:"power3.out"}),st.to(B.camera.position,{x:4.6,y:q+1,z:6.2,duration:.95,ease:"power3.out"})},R=N=>{const O=a.current;if(!O)return;S(N);const{camera:B,controls:q,roofY:Q,levelHeight:ce}=O;N==="overview"?(g(null),st.to(q.target,{x:.3,y:4,z:0,duration:.9,ease:"power3.inOut"}),st.to(B.position,{x:11.6,y:7.6,z:13.9,duration:.95,ease:"power3.inOut"})):N==="solar"?(g(null),f(!1),st.to(q.target,{x:.2,y:Q+.4,z:-.2,duration:.85,ease:"power3.inOut"}),st.to(B.position,{x:4.2,y:Q+3.4,z:6.8,duration:.95,ease:"power3.inOut"})):N==="plant"?C("plant",ce*.5):N==="inside"?C("level2",2*ce+ce*.5):N==="hottest"&&C("level3",3*ce+ce*.5)},U=N=>{const O=a.current;if(!O)return;const{camera:B,controls:q}=O,Q=new j().subVectors(B.position,q.target);Q.setLength(Math.max(4,Math.min(26,Q.length()*N))).add(q.target),st.to(B.position,{x:Q.x,y:Q.y,z:Q.z,duration:.4,ease:"power2.out"})},k=T?Math.min(100,Math.round(T.lighting_load_kw/250*100)):60,H=T?Math.max(1,Math.min(4,Math.round(T.hvac_load_kw/550*4))):2,D=x?E[x]:null;return y.jsxs("div",{className:"center-stage",style:{minHeight:s?425:595},children:[!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"12px 16px 0",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{children:[y.jsxs("div",{style:{fontSize:14.5,fontWeight:700},className:"font-display",children:["3D Architectural Cutaway — ",n==null?void 0:n.building_id]}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[n==null?void 0:n.building_type," · ",v," Floors (",Math.round((n==null?void 0:n.floor_area_m2)||15e3).toLocaleString()," m²) · Click any glass room or thermal zone"]})]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:d?"active":"",onClick:()=>p(!0),children:"Thermal Heat"}),y.jsx("button",{type:"button",className:d?"":"active",onClick:()=>p(!1),children:"Clear Glass"})]}),t&&y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:u==="baseline"?"active":"",onClick:()=>h("baseline"),children:"Before Fix"}),y.jsx("button",{type:"button",className:u==="optimised"?"active":"",onClick:()=>h("optimised"),children:"After Alveo Fix"})]})]})]}),y.jsxs("div",{style:{position:"relative",flex:1,display:"flex"},children:[y.jsx("div",{ref:o,style:{flex:1,width:"100%",minHeight:s?405:500,cursor:"grab"}}),!s&&M&&y.jsxs("div",{className:"twin-calib-bar font-mono",children:[y.jsx("span",{className:"twin-calib-dot"}),y.jsxs("span",{children:["MOUNTING TWIN // ",M," · CALIBRATING THERMAL ZONES"]})]}),!s&&d&&y.jsxs("div",{style:{position:"absolute",left:14,bottom:14,zIndex:12,display:"flex",alignItems:"center",gap:9,background:"var(--surface-elev)",backdropFilter:"blur(8px)",padding:"8px 10px",borderRadius:10,border:"1px solid var(--border-strong)"},children:[y.jsx("div",{style:{width:9,height:76,borderRadius:4,background:"linear-gradient(180deg, #ef4444 0%, #f97316 28%, #eab308 52%, #38bdf8 78%, #2563eb 100%)"}}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",height:76,fontSize:10},className:"font-mono",children:[y.jsxs("button",{type:"button",onClick:()=>C("level3",3*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#b91c1c":"#fda4af",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Hot: ",(G=E.level3)==null?void 0:G.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>C("level2",2*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#8c5a00":"#fde047",padding:0,cursor:"pointer",textAlign:"left",fontWeight:600},children:["Mid: ",($=E.level2)==null?void 0:$.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>C("level1",1*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#0369a1":"#7dd3fc",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Cool: ",(z=E.level1)==null?void 0:z.temp,"°C"]})]})]}),!s&&T&&y.jsxs(y.Fragment,{children:[y.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:8},children:[y.jsx("line",{ref:N=>l.current.solar=N,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:N=>l.current.ahu=N,stroke:r==="light"?"#0369a1":"#38bdf8",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:N=>l.current.light=N,stroke:r==="light"?"#8c5a00":"#F5B942",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:N=>l.current.plant=N,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"})]}),y.jsxs("button",{type:"button",ref:N=>c.current.solar=N,className:"callout-badge",style:{left:"3%",top:"6%"},onClick:()=>R("solar"),children:[y.jsx(Qu,{size:16,color:r==="light"?"#3d5e0a":"#B9E769"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Solar Output"}),y.jsxs("div",{className:"callout-val font-mono",children:[T.renewable_kw.toFixed(1)," kW"]})]})]}),y.jsxs("button",{type:"button",ref:N=>c.current.ahu=N,className:"callout-badge",style:{left:"2%",top:"37%"},onClick:()=>R("inside"),children:[y.jsx(dT,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"AHU"}),y.jsxs("div",{className:"callout-val font-mono",children:[H," / 4 Running"]})]})]}),y.jsxs("button",{type:"button",ref:N=>c.current.light=N,className:"callout-badge",style:{right:"3%",top:"44%"},onClick:()=>C("level1",2.9),children:[y.jsx(sT,{size:16,color:r==="light"?"#8c5a00":"#F5B942"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Lighting"}),y.jsxs("div",{className:"callout-val font-mono",children:[k,"% Load"]})]})]}),y.jsxs("button",{type:"button",ref:N=>c.current.plant=N,className:"callout-badge",style:{left:"42%",bottom:"5%"},onClick:()=>R("plant"),children:[y.jsx(uT,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"HVAC Plant"}),y.jsxs("div",{className:"callout-val font-mono",children:[T.hvac_load_kw.toFixed(1)," kW"]})]})]})]}),!s&&D&&y.jsxs("div",{style:{position:"absolute",right:14,top:10,zIndex:14,width:245,background:"var(--surface-elev)",backdropFilter:"blur(12px)",border:"1px solid var(--border-strong)",borderRadius:12,padding:12,color:"var(--text-main)",boxShadow:"var(--shadow-card)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[y.jsx("strong",{className:"font-display",style:{fontSize:13},children:D.title}),y.jsx("button",{type:"button",className:"btn",style:{padding:"2px 8px",fontSize:10.5},onClick:()=>R("overview"),children:"Reset"})]}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginBottom:8},children:"Estimated zone view (building-level CSV telemetry)"}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:11.5},className:"font-mono",children:[y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Temp"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.temp,"°C"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Air CO2"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.co2," ppm"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Zone Power"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.kw," kW"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Occupancy"}),y.jsx("br",{}),y.jsxs("strong",{children:[D.occ,"%"]})]})]})]})]}),!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"8px 14px 11px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap",borderTop:"1px solid var(--border)",background:"var(--surface-elev)"},children:[y.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["overview","Full Building",oT],["hottest","Zoom: Hottest Floor",rT],["inside","Zoom: Office Interior",X_],["plant","Zoom: HVAC Chillers",X_],["solar","Zoom: Rooftop Solar",Qu]].map(([N,O,B])=>y.jsxs("button",{type:"button",className:`btn ${m===N?"btn-primary":""}`,style:{padding:"5px 10px",fontSize:11.5},onClick:()=>R(N),children:[y.jsx(B,{size:12})," ",O]},N))}),y.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>U(.76),title:"Zoom In",children:y.jsx(hT,{size:13})}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>U(1.26),title:"Zoom Out",children:y.jsx(pT,{size:13})}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"5px 9px",fontSize:11.5},onClick:()=>f(N=>!N),children:[y.jsx(lT,{size:12})," ",_?"Orbit: On":"Orbit: Off"]})]})]})]})}function e3({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M4 21h16"}),y.jsx("path",{d:"M6 21V7l6-3 6 3v14"}),y.jsx("path",{d:"M9 10h2M13 10h2M9 14h2M13 14h2M10 21v-3h4v3"})]})}function Fp({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("rect",{x:"3",y:"4",width:"18",height:"13",rx:"3"}),y.jsx("path",{d:"M8 21l3-4h2l3 4"}),y.jsx("path",{d:"M7 10.5h3l1.5-2.5 2 5 1.5-2.5H17"})]})}function nM({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 3l9 16H3L12 3z"}),y.jsx("path",{d:"M12 9v4"}),y.jsx("circle",{cx:"12",cy:"16",r:"0.8",fill:e})]})}function iM({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M3 3v18h18"}),y.jsx("path",{d:"M6 15c2.5-4 4.5-6 7-3s4.5 1 6-5"}),y.jsx("circle",{cx:"13",cy:"12",r:"1.5",fill:e})]})}function t3({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"}),y.jsx("path",{d:"M9 12.5c2.5 0 4.5-2 5-4.5 1.5 2.5 1.5 5.5-.5 7.5-1.5 1.5-3.5 1.5-4.5 0"})]})}const Q0=["without sacrificing comfort.","with human-approved control.","from your existing building data."];function n3({simParams:n,simResult:e,onEnter:t,theme:i="dark",onToggleTheme:r}){const s=Te.useRef(null),[o,a]=Te.useState(""),[l,c]=Te.useState(0),[u,h]=Te.useState(!1);Te.useEffect(()=>{const p=st.context(()=>{st.fromTo(".reveal-word",{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.72,ease:"power3.out"}),st.fromTo(".hero-fade",{y:18,opacity:0},{y:0,opacity:1,duration:.65,stagger:.08,delay:.25,ease:"power2.out"}),st.fromTo(".hero-model-card",{scale:.96,opacity:0},{scale:1,opacity:1,duration:.8,delay:.2,ease:"power3.out"}),st.to(".type-cursor",{opacity:0,duration:.48,repeat:-1,yoyo:!0,ease:"steps(1)"})},s);return()=>p.revert()},[]),Te.useEffect(()=>{const p=Q0[l],g=setTimeout(()=>{u?o.length>0?a(p.slice(0,o.length-1)):(h(!1),c(_=>(_+1)%Q0.length)):o.length<p.length?a(p.slice(0,o.length+1)):setTimeout(()=>h(!0),1700)},u?28:48);return()=>clearTimeout(g)},[o,u,l]);const d=(p="simulator")=>{st.to(s.current,{opacity:0,y:-14,duration:.32,ease:"power2.in",onComplete:()=>t(p)})};return y.jsxs("div",{ref:s,style:{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 24px 36px",maxWidth:1460,margin:"0 auto"},children:[r&&y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24},children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:11},children:[y.jsx("div",{className:"brand-emblem",children:y.jsx("img",{src:"/brand-logo.jpg",alt:"Alveo logo",className:"brand-logo-img"})}),y.jsx("span",{className:"brand-name",style:{fontSize:17},children:"Alveo Agent"})]}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:r,"aria-label":`Switch to ${i==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:i==="dark"?y.jsx(Qu,{size:15}):y.jsx(uS,{size:15})}),y.jsx("span",{children:i==="dark"?"Warm Light":"Graphite Dark"})]})]}),y.jsxs("div",{className:"grid-2",style:{alignItems:"center",gap:36},children:[y.jsxs("div",{children:[y.jsxs("h1",{className:"font-display",style:{fontSize:"clamp(38px, 4.8vw, 60px)",lineHeight:1.06,margin:"0 0 18px",fontWeight:800,color:"var(--text-main)"},children:[y.jsx("span",{className:"line-mask",children:y.jsx("span",{className:"reveal-word",style:{display:"inline-block"},children:"Cut building energy waste,"})}),y.jsxs("span",{style:{display:"block",minHeight:"2.16em",color:"var(--accent-text)"},children:[o,y.jsx("span",{className:"type-cursor",style:{display:"inline-block",width:3,height:"0.86em",marginLeft:5,verticalAlign:"-0.06em",background:"var(--secondary-text)"}})]})]}),y.jsx("p",{className:"hero-fade",style:{fontSize:16,lineHeight:1.65,color:"var(--text-muted)",maxWidth:540,margin:"0 0 28px"},children:"Explore an interactive 3D cutaway of your building’s HVAC chillers, office rooms, thermal heat zones, lighting, and rooftop solar — paired with safe optimisation awaiting your approval."}),y.jsxs("div",{className:"hero-fade",style:{display:"flex",gap:11,flexWrap:"wrap"},children:[y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"13px 24px",fontSize:14.5},onClick:()=>d("simulator"),children:["Launch 3D Building Twin ",y.jsx(Jw,{size:16})]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>d("agent"),children:[y.jsx(Fp,{size:15})," Facility Advisor"]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>d("predictive"),children:[y.jsx(iM,{size:15})," Forecast Models"]})]})]}),y.jsx("div",{className:"hero-model-card",children:y.jsxs("div",{className:"bms-card",style:{padding:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:11.5,color:"var(--accent-text)",fontWeight:600},children:["3D ARCHITECTURAL TWIN // ",n.building_id]}),y.jsx("span",{className:"badge badge-sage",children:"Orbit · Zoom Inside Floors"})]}),y.jsx(tM,{buildingMeta:n,baseline:e.baseline,optimised:e.optimised,occupancyPct:n.occupancy_rate_pct,theme:i,compact:!0})]})})]})]})}function i3({options:n,selectedId:e,onSelect:t}){const[i,r]=Te.useState(!1),[s,o]=Te.useState(""),a=Te.useRef(null);Te.useEffect(()=>{const u=h=>{a.current&&!a.current.contains(h.target)&&r(!1)};return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const l=n.find(u=>u.building_id===e),c=n.filter(u=>{const h=s.trim().toLowerCase();return h?u.building_id.toLowerCase().includes(h)||u.building_type.toLowerCase().includes(h)||(u.primary_issue||"").toLowerCase().includes(h):!0});return y.jsxs("div",{ref:a,style:{position:"relative",minWidth:205},children:[y.jsxs("button",{type:"button",className:"custom-select-trigger",onClick:()=>r(u=>!u),children:[y.jsxs("div",{style:{textAlign:"left"},children:[y.jsx("div",{style:{fontSize:12.5,fontWeight:700,color:"var(--text-main)"},className:"font-mono",children:e||"Select Building"}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:l?`${l.building_type} · Risk ${l.risk_score}`:"Custom Selection"})]}),y.jsx(cS,{size:15,style:{color:"var(--sky)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsxs("div",{className:"custom-select-menu",children:[y.jsxs("div",{className:"custom-select-search",children:[y.jsx(cT,{size:13,color:"var(--text-muted)"}),y.jsx("input",{value:s,onChange:u=>o(u.target.value),placeholder:"Search ID, type, or issue...",autoFocus:!0})]}),y.jsxs("div",{style:{maxHeight:270,overflowY:"auto"},children:[c.map(u=>{const h=u.building_id===e;return y.jsxs("button",{type:"button",className:`custom-select-option ${h?"active":""}`,onClick:()=>{t(u.building_id),r(!1),o("")},children:[y.jsxs("div",{children:[y.jsx("div",{className:"font-mono",style:{fontWeight:700,fontSize:12},children:u.building_id}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[u.building_type," · ",u.primary_issue]})]}),y.jsx("span",{className:"badge badge-coral font-mono",children:u.risk_score})]},u.building_id)}),c.length===0&&y.jsx("div",{style:{padding:12,fontSize:12,color:"var(--text-muted)",textAlign:"center"},children:"No matching buildings in quick list — use EDA & Faults tab to search all 9,400."})]})]})]})}function J0({options:n,value:e,onChange:t}){const[i,r]=Te.useState(!1),s=Te.useRef(null);Te.useEffect(()=>{const c=u=>{s.current&&!s.current.contains(u.target)&&r(!1)};return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[]);const o=c=>typeof c=="string"?{value:c,label:c.replace("_"," ")}:c,a=n.map(o),l=a.find(c=>c.value===e)||a[0];return y.jsxs("div",{ref:s,className:"filter-select-wrap",children:[y.jsxs("button",{type:"button",className:"filter-select-trigger",onClick:()=>r(c=>!c),"aria-haspopup":"listbox","aria-expanded":i,children:[y.jsx("span",{children:l==null?void 0:l.label}),y.jsx(cS,{size:14,style:{color:"var(--accent-text)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsx("div",{className:"filter-select-menu",role:"listbox",children:a.map(c=>{const u=c.value===e;return y.jsxs("button",{type:"button",role:"option","aria-selected":u,className:`filter-select-option ${u?"active":""}`,onClick:()=>{t(c.value),r(!1)},children:[y.jsx("span",{children:c.label}),u&&y.jsx(eT,{size:13})]},c.value)})})]})}function Gf({items:n,labelKey:e,valueKey:t,maxVal:i,color:r="var(--accent-text)",suffix:s=""}){if(!n||!n.length)return null;const o=i||Math.max(...n.map(a=>Number(a[t])||0),1);return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:n.map((a,l)=>{const c=Number(a[t])||0,u=Math.max(2,Math.min(100,c/o*100));return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:4},children:[y.jsx("span",{style:{color:"var(--text-main)",fontWeight:500},children:a[e]}),y.jsxs("strong",{className:"font-mono",style:{color:"var(--accent-text)"},children:[c.toFixed?c.toFixed(c>=10?1:3):c,s]})]}),y.jsx("div",{style:{height:8,background:"var(--surface-inset)",borderRadius:99,overflow:"hidden",border:"1px solid var(--border)"},children:y.jsx("div",{style:{width:`${u}%`,height:"100%",background:r,borderRadius:99,transition:"background-color 0.35s ease"}})})]},l)})})}function r3({data:n,actualKey:e,predKey:t,title:i,unit:r="kW"}){if(!n||n.length<2)return null;const s=620,o=210,a={top:20,right:18,bottom:32,left:48},l=s-a.left-a.right,c=o-a.top-a.bottom,u=n.flatMap(f=>[Number(f[e]),Number(f[t])]),h=Math.min(...u)*.92,d=Math.max(...u)*1.05||1,p=f=>a.left+f/Math.max(1,n.length-1)*l,x=f=>a.top+c-(f-h)/(d-h)*c,g=n.map((f,m)=>`${p(m).toFixed(1)},${x(Number(f[e])).toFixed(1)}`).join(" "),_=n.map((f,m)=>`${p(m).toFixed(1)},${x(Number(f[t])).toFixed(1)}`).join(" ");return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--text-main)"},children:i}),y.jsxs("div",{style:{display:"flex",gap:14,fontSize:11.5},children:[y.jsxs("span",{style:{color:"var(--accent-text)",fontWeight:600},children:["● Actual (",r,")"]}),y.jsxs("span",{style:{color:"var(--secondary-text)",fontWeight:600},children:["● Forecast (",r,")"]})]})]}),y.jsxs("svg",{viewBox:`0 0 ${s} ${o}`,style:{width:"100%",height:"auto",background:"var(--surface-inset)",borderRadius:10,border:"1px solid var(--border)",transition:"background-color 0.38s ease, border-color 0.32s ease"},children:[[0,.25,.5,.75,1].map((f,m)=>{const S=a.top+c*(1-f),M=Math.round(h+(d-h)*f);return y.jsxs("g",{children:[y.jsx("line",{x1:a.left,y1:S,x2:s-a.right,y2:S,stroke:"var(--border)",strokeDasharray:"3 3"}),y.jsx("text",{x:a.left-8,y:S+4,textAnchor:"end",fill:"var(--text-muted)",fontSize:"10",className:"font-mono",children:M})]},m)}),y.jsx("polyline",{fill:"none",stroke:"var(--accent-text)",strokeWidth:"2.4",points:g}),y.jsx("polyline",{fill:"none",stroke:"var(--secondary-text)",strokeWidth:"2.4",strokeDasharray:"5 3",points:_}),n.map((f,m)=>y.jsxs("g",{children:[y.jsx("circle",{cx:p(m),cy:x(Number(f[e])),r:"3.2",fill:"var(--accent-text)"}),y.jsx("circle",{cx:p(m),cy:x(Number(f[t])),r:"3.2",fill:"var(--secondary-text)"}),m%2===0&&y.jsx("text",{x:p(m),y:o-10,textAnchor:"middle",fill:"var(--text-muted)",fontSize:"9.5",className:"font-mono",children:String(f.Timestamp).slice(11,16)})]},m))]})]})}const s3=[{id:"simulator",label:"3D Twin & Optimiser",icon:e3},{id:"eda",label:"EDA & Faults",icon:nM},{id:"models",label:"ML Models",icon:iM}];function o3(n,e){const t=e.baseline,i=e.optimised,r=e.impact,s=t.indoor_temp_c>25.2?`warm (${t.indoor_temp_c}°C)`:t.indoor_temp_c<21.5?`over-cooled (${t.indoor_temp_c}°C)`:`${t.indoor_temp_c}°C`,o=t.co2_ppm>1e3?`, stuffy (${Math.round(t.co2_ppm)} ppm)`:"",a=r.net_grid_saved_kw>=0?`cut grid load by ${r.net_grid_saved_kw.toFixed(1)} kW (${r.net_grid_reduction_pct}%)`:`add fresh air (${Math.abs(r.net_grid_saved_kw).toFixed(1)} kW)`;return`${n.building_id} (${n.building_type}) is ${Math.round(n.occupancy_rate_pct)}% occupied, ${s}${o} — Alveo can ${a} while keeping Comfort at ${i.comfort_score}/100.`}function Po(n){return String(n||"").replace(/<br\s*\/?>/gi," · ").split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((i,r)=>i.startsWith("**")&&i.endsWith("**")&&i.length>4?y.jsx("strong",{style:{color:"var(--text-main)",fontWeight:700},children:i.slice(2,-2)},r):i.startsWith("`")&&i.endsWith("`")&&i.length>2?y.jsx("code",{style:{fontFamily:"var(--font-mono, monospace)",fontSize:"0.9em",padding:"1px 5px",borderRadius:4,background:"var(--accent-soft)",color:"var(--accent-text)"},children:i.slice(1,-1)},r):y.jsx(uv.Fragment,{children:i},r))}function a3({text:n}){const e=String(n||"").split(/\r?\n/),t=[];let i=0;for(;i<e.length;){const r=e[i].trim();if(!r){i+=1;continue}if(r.startsWith("|")&&i+1<e.length&&/^\|?[\s:-]+\|/.test(e[i+1].trim())){const o=c=>c.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(u=>u.trim()),a=o(r);i+=2;const l=[];for(;i<e.length&&e[i].trim().startsWith("|");)l.push(o(e[i])),i+=1;t.push({type:"table",headers:a,rows:l});continue}const s=r.match(/^(#{1,4})\s+(.*)$/);if(s){t.push({type:"heading",level:s[1].length,text:s[2]}),i+=1;continue}if(/^[-*•]\s+/.test(r)){const o=[];for(;i<e.length&&/^[-*•]\s+/.test(e[i].trim());)o.push(e[i].trim().replace(/^[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:o});continue}if(/^\d+\.\s+/.test(r)){const o=[];for(;i<e.length&&/^\d+\.\s+/.test(e[i].trim());)o.push(e[i].trim().replace(/^\d+\.\s+/,"")),i+=1;t.push({type:"ol",items:o});continue}t.push({type:"p",text:r}),i+=1}return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,fontSize:15,lineHeight:1.62,color:"var(--text-main)"},children:t.map((r,s)=>r.type==="heading"?y.jsx("div",{style:{fontSize:r.level<=2?17:15.5,fontWeight:700,color:"var(--accent-text)",marginTop:s===0?0:6,letterSpacing:"0.01em"},children:Po(r.text)},s):r.type==="table"?y.jsx("div",{style:{overflowX:"auto",borderRadius:10,border:"1px solid var(--border)"},children:y.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:14},children:[y.jsx("thead",{children:y.jsx("tr",{style:{background:"var(--accent-soft)"},children:r.headers.map((o,a)=>y.jsx("th",{style:{textAlign:"left",padding:"9px 12px",fontSize:12.5,color:"var(--accent-text)",fontWeight:700,borderBottom:"1px solid var(--border-strong)",whiteSpace:"normal"},children:Po(o)},a))})}),y.jsx("tbody",{children:r.rows.map((o,a)=>y.jsx("tr",{style:{background:a%2===0?"var(--surface-solid)":"var(--surface-inset)"},children:o.map((l,c)=>y.jsx("td",{style:{padding:"9px 12px",borderBottom:a===r.rows.length-1?"none":"1px solid var(--border)",verticalAlign:"top",lineHeight:1.5},children:Po(l)},c))},a))})]})},s):r.type==="ul"?y.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:4},children:r.items.map((o,a)=>y.jsx("li",{children:Po(o)},a))},s):r.type==="ol"?y.jsx("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:4},children:r.items.map((o,a)=>y.jsx("li",{children:Po(o)},a))},s):y.jsx("div",{children:Po(r.text)},s))})}function l3(){const[n,e]=Te.useState(()=>{try{return localStorage.getItem("ecopulse-theme")==="light"?"light":"dark"}catch{return"dark"}});Te.useEffect(()=>{document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("ecopulse-theme",n)}catch{}},[n]);const t=()=>e(ne=>ne==="dark"?"light":"dark"),[i,r]=Te.useState("boot"),[s,o]=Te.useState("simulator"),[a,l]=Te.useState(null),[c,u]=Te.useState([]),[h,d]=Te.useState(null),[p,x]=Te.useState(""),[g,_]=Te.useState(null),[f,m]=Te.useState(null),[S,M]=Te.useState(null),[w,T]=Te.useState("All"),[v,E]=Te.useState(!0),[C,R]=Te.useState(""),[U,k]=Te.useState("building_id"),[H,D]=Te.useState(1),[G,$]=Te.useState(0),[z,N]=Te.useState(!1),O=10,[B,q]=Te.useState("Inspect this building and recommend safe heating, cooling, and lighting adjustments."),[Q,ce]=Te.useState(null),[X,le]=Te.useState(null),[ye,Ce]=Te.useState(!1);async function ie(){if(g){Ce(!0);try{const ne=await fetch("/api/agent/brief",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:g.building_id,overrides:{occupancy_rate_pct:g.occupancy_rate_pct,indoor_temp_c:g.indoor_temp_c,indoor_humidity_pct:g.indoor_humidity_pct,co2_ppm:g.co2_ppm,hvac_load_kw:g.hvac_load_kw,lighting_load_kw:g.lighting_load_kw,daylight_pct:g.daylight_pct,renewable_kw:g.renewable_kw,battery_pct:g.battery_pct,hvac_operating_pct:g.hvac_operating_pct,lighting_intensity_pct:g.lighting_intensity_pct}})});if(!ne.ok)throw new Error(`HTTP ${ne.status}`);const L=await ne.json();le(L)}catch{le({building_id:g.building_id,source:"Offline Fallback",brief:"Unable to fetch AI executive brief right now. Use Facility Advisor to inspect live tool outputs."})}finally{Ce(!1)}}}const[ze,Rt]=Te.useState(!1),[Fe,lt]=Te.useState(null),[mt,He]=Te.useState(!1),[bt,wt]=Te.useState(!1),Ze=Te.useRef(null);Te.useEffect(()=>{Promise.all([fetch("/api/overview").then(ne=>ne.json()),fetch("/api/predictive").then(ne=>ne.json())]).then(([ne,L])=>{var tt,vt;l(ne),d(L);const it=((vt=(tt=ne==null?void 0:ne.top_anomalous_buildings)==null?void 0:tt[0])==null?void 0:vt.building_id)||"GB_100000";x(it)})},[]),Te.useEffect(()=>{const ne=new AbortController;N(!0);const L=new URLSearchParams({building_type:w,anomalous_only:String(v),search:C,sort_by:U,limit:String(O),offset:String((H-1)*O)});return fetch(`/api/buildings?${L.toString()}`,{signal:ne.signal}).then(it=>it.json()).then(it=>{u(it.buildings||[]),$(it.total_matching??(it.buildings||[]).length)}).catch(it=>{it.name!=="AbortError"&&u([])}).finally(()=>{ne.signal.aborted||N(!1)}),()=>ne.abort()},[w,v,C,U,H]),Te.useEffect(()=>{p&&fetch(`/api/building/${p}`).then(ne=>ne.json()).then(ne=>{const L=ne.building,it={building_id:L.building_id,building_type:L.building_type,floor_area_m2:L.floor_area_m2,number_of_floors:L.number_of_floors,occupancy_rate_pct:L.occupancy_rate_pct,indoor_temp_c:L.indoor_temp_c,indoor_humidity_pct:L.indoor_humidity_pct,co2_ppm:L.co2_ppm,pm25_level:L.pm25_level,hvac_load_kw:L.hvac_load_kw,lighting_load_kw:L.lighting_load_kw,daylight_pct:L.daylight_pct,renewable_kw:L.renewable_kw,battery_pct:L.battery_pct,sensor_health:L.sensor_health,equipment_failure_risk:L.equipment_failure_risk,hvac_operating_pct:100,lighting_intensity_pct:100};_(it),m(it),M(ne.optimisation)})},[p]),Te.useEffect(()=>{if(!g)return;const ne=setTimeout(()=>{fetch("/api/simulate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}).then(L=>L.json()).then(L=>M(L))},85);return()=>clearTimeout(ne)},[g]),Te.useEffect(()=>{if(i!=="workspace"||!Ze.current)return;const ne=st.context(()=>{st.fromTo(".gsap-card",{y:12,opacity:0},{y:0,opacity:1,duration:.38,stagger:.04,ease:"power2.out",clearProps:"transform"})},Ze);return()=>ne.revert()},[s,i]);const Ue=async ne=>{const L=ne||B;q(L),Rt(!0);try{const it=await fetch("/api/agent/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:L,building_id:p,overrides:g?{occupancy_rate_pct:g.occupancy_rate_pct,indoor_temp_c:g.indoor_temp_c,indoor_humidity_pct:g.indoor_humidity_pct,co2_ppm:g.co2_ppm,daylight_pct:g.daylight_pct,renewable_kw:g.renewable_kw,battery_pct:g.battery_pct,hvac_operating_pct:g.hvac_operating_pct,lighting_intensity_pct:g.lighting_intensity_pct}:null})}).then(tt=>tt.json());ce(it),lt(null)}finally{Rt(!1)}},Dt=async ne=>{if(!(Q!=null&&Q.optimisation_plan))return;const L=Q.optimisation_plan,it=await fetch("/api/agent/approve",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:Q.building_id,decision:ne,operator_note:ne==="approved"?"Human operator approved simulated setpoint execution":"Human operator rejected recommendations",net_grid_saved_kw:L.impact.net_grid_saved_kw,recommendations_count:L.recommendations.length})}).then(tt=>tt.json());lt(it.entry||{building_id:Q.building_id,decision:ne})};if(i==="boot")return y.jsx(gT,{onComplete:()=>r("landing")});if(!a||!g||!S)return y.jsx("div",{className:"app-shell",style:{display:"grid",placeItems:"center",minHeight:"100vh"},children:y.jsxs("div",{className:"bms-card",style:{maxWidth:420,textAlign:"center"},children:[y.jsx("h2",{className:"font-display",style:{margin:"0 0 8px"},children:"Mounting Alveo Twin..."}),y.jsx("p",{style:{color:"var(--text-muted)",fontSize:13,margin:0},children:"Loading 9,400 building records and comfort safety checks."})]})});if(i==="landing")return y.jsx(n3,{simParams:g,simResult:S,theme:n,onToggleTheme:t,onEnter:ne=>{ne==="agent"?(o("simulator"),wt(!0)):o(ne==="predictive"?"models":ne),r("workspace")}});const Ie=a.portfolio_summary,$t=a.eda_summary,It=h==null?void 0:h.unsupervised_ml;return y.jsxs("div",{className:"app-shell",ref:Ze,children:[y.jsxs("header",{className:"hud-topbar",children:[y.jsxs("div",{className:"brand-cluster",onClick:()=>r("landing"),title:"Back to Landing Overview",children:[y.jsx("div",{className:"brand-emblem",children:y.jsx("img",{src:"/brand-logo.jpg",alt:"Alveo logo",className:"brand-logo-img"})}),y.jsxs("div",{children:[y.jsx("div",{className:"brand-name",children:"Alveo Agent"}),y.jsx("div",{className:"brand-sub",children:"The Intelligence Layer for Greener Buildings"})]})]}),y.jsx("nav",{className:"hud-nav",children:s3.map(ne=>{const L=ne.icon;return y.jsxs("button",{type:"button",className:`hud-tab ${s===ne.id?"active":""}`,onClick:()=>o(ne.id),children:[y.jsx(L,{size:15}),ne.label]},ne.id)})}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx(i3,{options:a.top_anomalous_buildings,selectedId:p,onSelect:x}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:t,"aria-label":`Switch to ${n==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:n==="dark"?y.jsx(Qu,{size:14}):y.jsx(uS,{size:14})}),y.jsx("span",{children:n==="dark"?"Light":"Dark"})]})]})]}),y.jsxs("main",{className:"hud-main",children:[s==="simulator"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"command-grid",children:[y.jsx("div",{className:"gsap-card",style:{display:"flex"},children:y.jsx(tM,{buildingMeta:g,baseline:S.baseline,optimised:S.optimised,occupancyPct:g.occupancy_rate_pct,theme:n})}),y.jsxs("div",{className:"wing-stack gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",children:"Simulated Impact (Before → After)"}),y.jsx("span",{className:"badge badge-sage",children:"ASHRAE Guarded"})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Grid Power"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(0)," → ",S.optimised.net_grid_kw.toFixed(0)," kW"]})]}),y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score," → ",S.optimised.comfort_score]})]})]}),y.jsxs("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:8},className:"font-mono",children:["Est. 8h Savings: ",y.jsxs("strong",{style:{color:"var(--text-main)"},children:[S.impact.est_8h_kwh_saved.toFixed(0)," kWh"]})," (~$",S.impact.est_8h_cost_saved_usd.toFixed(2),")"]})]}),y.jsxs("div",{className:"bms-card",style:{flex:1},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(t3,{size:15})," Recommended Fixes"]}),y.jsxs("span",{className:"badge badge-amber font-mono",children:[S.recommendations.length," Actions"]})]}),S.recommendations.slice(0,3).map(ne=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 11px"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:6,fontSize:12},children:[y.jsx("strong",{children:ne.system}),y.jsx("span",{className:"font-mono",style:{color:"var(--accent-text)",fontWeight:700},children:ne.predicted_energy_impact})]}),y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:3},children:ne.recommended_adjustment})]},ne.id))]})]})]}),y.jsxs("div",{className:"verdict-banner gsap-card",style:{paddingRight:20},children:[y.jsxs("div",{style:{maxWidth:820,flex:"1 1 420px"},children:[y.jsx("div",{style:{fontSize:13.5,fontWeight:600,color:"var(--text-main)",lineHeight:1.45},children:o3(g,S)}),X&&X.building_id===g.building_id&&y.jsxs("div",{style:{marginTop:10,padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border-strong)",fontSize:12.5,lineHeight:1.5,color:"var(--text-main)"},children:[y.jsxs("div",{style:{fontSize:11,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--accent-text)",marginBottom:4},children:["AI Building Brief · ",X.source]}),y.jsx("div",{children:X.brief})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsx("button",{type:"button",className:"btn btn-sage",disabled:ye,onClick:ie,children:ye?"Analysing...":"AI Explain"}),y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{wt(!0),Ue(`Explain the recommendations for ${g.building_id} in simple steps for approval.`)},children:[y.jsx(Fp,{size:15})," Review & Approve Plan"]})]})]})]}),s==="eda"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kpi-strip gsap-card",children:[y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Supplied Dataset Scope"}),y.jsxs("div",{className:"kpi-val",children:[Ie.total_buildings.toLocaleString()," × ",a.dataset_audit.columns]}),y.jsxs("div",{className:"kpi-foot",children:[a.dataset_audit.numeric_columns," numeric, ",a.dataset_audit.categorical_columns," categorical"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Data Hygiene Check"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--secondary-text)"},children:"0 Missing / 0 Dupes"}),y.jsxs("div",{className:"kpi-foot",children:["Max raw feature correlation |r| = ",a.dataset_audit.max_abs_pairwise_corr]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Mean HVAC / Solar"}),y.jsxs("div",{className:"kpi-val",style:{color:"var(--accent-text)"},children:[Ie.avg_hvac_kw," / ",Ie.avg_renewable_kw," kW"]}),y.jsxs("div",{className:"kpi-foot",children:["Avg occupancy ",Ie.avg_occupancy_pct,"% across portfolio"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Multi-Factor Risk Flags"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--coral-text)"},children:Ie.anomalous_buildings.toLocaleString()}),y.jsx("div",{className:"kpi-foot",children:"Isolation Forest + ASHRAE threshold checks"})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Fault & Waste Prevalence Across 9,400 Buildings"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(Gf,{items:($t==null?void 0:$t.fault_prevalence)||[],labelKey:"fault",valueKey:"pct",maxVal:100,color:"var(--coral)",suffix:"%"})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Mean HVAC Load by Building Type"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(Gf,{items:a.by_building_type,labelKey:"Building_Type",valueKey:"avg_hvac_kw",color:"var(--accent-text)",suffix:" kW"})]})]}),y.jsxs("div",{className:"bms-card gsap-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(nM,{size:16})," Building Anomaly & Fault Explorer"]}),y.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[y.jsx("input",{className:"input",placeholder:"Search Building ID...",value:C,onChange:ne=>{R(ne.target.value),D(1)}}),y.jsx(J0,{options:["All","Commercial","Institutional","Industrial","Mixed_Use","Residential"],value:w,onChange:ne=>{T(ne),D(1)}}),y.jsx(J0,{options:[{value:"building_id",label:"Sort: Sequential ID"},{value:"risk_desc",label:"Sort: Highest Risk"}],value:U,onChange:ne=>{k(ne),D(1)}}),y.jsxs("button",{type:"button",role:"switch","aria-checked":v,className:`toggle-chip ${v?"active":""}`,onClick:()=>{E(ne=>!ne),D(1)},children:[y.jsx("span",{className:"toggle-track","aria-hidden":"true",children:y.jsx("span",{className:"toggle-thumb"})}),y.jsx("span",{children:"Issues Only"})]})]})]}),y.jsx("div",{className:"table-wrap",style:{opacity:z?.65:1,transition:"opacity 0.15s ease"},children:y.jsxs("table",{style:{fontSize:13},children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Building ID"}),y.jsx("th",{children:"Type"}),y.jsx("th",{children:"Occ / HVAC / Light"}),y.jsx("th",{children:"Climate"}),y.jsx("th",{children:"Risk"}),y.jsx("th",{children:"Evidence"}),y.jsx("th",{})]})}),y.jsx("tbody",{children:c.map(ne=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:y.jsx("strong",{children:ne.building_id})}),y.jsx("td",{children:ne.building_type}),y.jsxs("td",{className:"font-mono",children:[ne.occupancy_rate_pct,"% · ",ne.hvac_load_kw," kW · ",ne.lighting_load_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[ne.indoor_temp_c,"°C · ",ne.co2_ppm," ppm"]}),y.jsx("td",{children:y.jsx("span",{className:"badge badge-coral font-mono",style:{fontSize:12},children:ne.risk_score})}),y.jsx("td",{style:{minWidth:330,maxWidth:460},children:ne.evidence.slice(0,2).map((L,it)=>y.jsxs("div",{style:{fontSize:12.5,lineHeight:1.48,padding:"6px 9px",borderRadius:7,background:"var(--surface-inset)",borderLeft:`3px solid ${L.severity==="High"?"var(--coral-text)":"var(--accent-text)"}`,marginBottom:it===0?6:0},children:[y.jsxs("strong",{style:{color:L.severity==="High"?"var(--coral-text)":"var(--accent-text)"},children:[L.type,":"]})," ",y.jsx("span",{style:{color:"var(--text-main)"},children:L.detail})]},it))}),y.jsx("td",{children:y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"6px 12px",fontSize:12},onClick:()=>{x(ne.building_id),o("simulator")},children:"Inspect 3D"})})]},ne.building_id))})]})}),(()=>{const ne=Math.max(1,Math.ceil(G/O)),L=G===0?0:(H-1)*O+1,it=Math.min(H*O,G);return y.jsxs("div",{style:{marginTop:12,paddingTop:10,borderTop:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:12,color:"var(--text-muted)"},children:["Showing ",L.toLocaleString(),"–",it.toLocaleString()," of ",G.toLocaleString()," buildings"]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 11px",fontSize:12},disabled:H<=1||z,onClick:()=>D(tt=>Math.max(1,tt-1)),children:"Previous"}),y.jsxs("span",{className:"font-mono",style:{fontSize:12,padding:"0 8px",color:"var(--text-main)"},children:["Page ",H," of ",ne.toLocaleString()]}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"5px 11px",fontSize:12},disabled:H>=ne||z,onClick:()=>D(tt=>Math.min(ne,tt+1)),children:"Next"})]})]})})()]})]}),s==="models"&&h&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Domain Feature Engineering (6 Features)"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV (N=9,400)"})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Engineered Feature"}),y.jsx("th",{children:"Formula"}),y.jsx("th",{children:"Purpose"})]})}),y.jsx("tbody",{children:(($t==null?void 0:$t.engineered_features)||[]).map((ne,L)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",style:{color:"var(--sky)"},children:ne.name}),y.jsx("td",{className:"font-mono",style:{fontSize:11},children:ne.formula}),y.jsx("td",{style:{color:"var(--text-muted)"},children:ne.purpose})]},L))})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Unsupervised ML on Supplied CSV (K-Means + Isolation Forest)"}),y.jsx("span",{className:"badge badge-sage",children:"Trained on 9,400 Real Rows"})]}),It&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10,fontSize:12},className:"font-mono",children:[y.jsxs("span",{className:"badge badge-sky",children:["Silhouette: ",It.silhouette_score]}),y.jsxs("span",{className:"badge badge-sky",children:["Calinski-Harabasz: ",It.calinski_harabasz]}),y.jsxs("span",{className:"badge badge-coral",children:["Isolation Forest Tail: ",It.isolation_forest_flagged," (",It.isolation_forest_rate_pct,"%)"]})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Cluster Persona"}),y.jsx("th",{children:"Buildings"}),y.jsx("th",{children:"Avg HVAC"}),y.jsx("th",{children:"Avg Occ"}),y.jsx("th",{children:"Avg CO2"})]})}),y.jsx("tbody",{children:It.clusters.map(ne=>y.jsxs("tr",{children:[y.jsx("td",{children:y.jsx("strong",{children:ne.persona})}),y.jsx("td",{className:"font-mono",children:ne.buildings.toLocaleString()}),y.jsxs("td",{className:"font-mono",children:[ne.avg_hvac_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[ne.avg_occupancy_pct,"%"]}),y.jsxs("td",{className:"font-mono",children:[ne.avg_co2_ppm," ppm"]})]},ne.cluster_id))})]})]})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Raw CSV Benchmark vs. Operational Forecasters"}),y.jsx("span",{className:"badge badge-amber",children:"Honest Evaluation"})]}),y.jsx("p",{style:{fontSize:12,color:"var(--text-muted)",marginTop:0},children:h.raw_dataset_audit.disclosure}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Dataset / Target"}),y.jsx("th",{children:"Model"}),y.jsx("th",{children:"Score"}),y.jsx("th",{children:"RMSE"})]})}),y.jsxs("tbody",{children:[h.raw_dataset_audit.raw_cv_benchmarks.slice(0,2).map((ne,L)=>y.jsxs("tr",{children:[y.jsxs("td",{className:"font-mono",children:["Raw CSV: ",ne.target]}),y.jsx("td",{children:ne.model}),y.jsxs("td",{className:"font-mono",children:["R² = ",ne.r2]}),y.jsx("td",{style:{color:"var(--text-muted)"},children:"Uncoupled"})]},`raw-${L}`)),h.simulated_operational_models.hvac_benchmarks.map((ne,L)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:"Sim Hourly: HVAC_Load_kW"}),y.jsx("td",{children:ne.model}),y.jsx("td",{className:"font-mono",children:y.jsxs("strong",{children:["R² = ",ne.r2]})}),y.jsxs("td",{className:"font-mono",children:[ne.rmse," kW"]})]},`h-${L}`))]})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Actual vs. Forecasted Power & Drivers"}),y.jsx("span",{className:"badge badge-amber",children:"Simulated Test Hours 36–47"})]}),y.jsx(r3,{data:h.simulated_operational_models.hourly_actual_vs_pred,actualKey:"HVAC_Load_kW",predKey:"Pred_HVAC_Load_kW",title:"Mean Building Cooling Load (kW)",unit:"kW"}),y.jsx("div",{style:{marginTop:12},children:y.jsx(Gf,{items:h.simulated_operational_models.hvac_feature_importance.slice(0,4),labelKey:"feature",valueKey:"importance",color:"var(--secondary-text)"})})]})]})]})]}),y.jsx("div",{className:`chatbot-backdrop ${bt?"open":""}`,onClick:()=>wt(!1),"aria-hidden":"true"}),y.jsxs("aside",{className:`chatbot-drawer ${bt?"open":""}`,"aria-hidden":!bt,children:[y.jsxs("div",{className:"chatbot-header",children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[y.jsx(Fp,{size:20,color:"var(--accent-text)"}),y.jsxs("div",{children:[y.jsx("div",{className:"panel-title",style:{fontSize:17},children:"Alveo Facility Advisor"}),y.jsxs("div",{style:{fontSize:12.5,color:"var(--text-muted)"},children:["Active Building: ",p]})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Tool-Using Agent"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"6px 8px"},"aria-label":"Close Facility Advisor",onClick:()=>wt(!1),children:y.jsx(fT,{size:16})})]})]}),y.jsx("div",{className:"chatbot-body",children:Q?y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx("span",{className:"badge badge-sky",style:{fontSize:12.5},children:Q.orchestrator}),y.jsxs("span",{className:"badge badge-amber font-mono",style:{fontSize:12.5},children:["Building: ",Q.building_id]})]}),y.jsx("div",{style:{background:"var(--surface-inset)",border:"1px solid var(--border)",borderRadius:12,padding:16},children:y.jsx(a3,{text:Q.response})}),Q.approval_required&&Q.optimisation_plan&&y.jsxs("div",{style:{background:"var(--secondary-soft)",border:"1px solid var(--secondary-border)",borderRadius:12,padding:13,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{style:{fontSize:14},children:[y.jsx("strong",{children:"Human Decision Required:"})," Est."," ",y.jsxs("strong",{className:"font-mono",children:[Q.optimisation_plan.impact.net_grid_saved_kw>=0?`-${Q.optimisation_plan.impact.net_grid_saved_kw.toFixed(1)}`:`+${Math.abs(Q.optimisation_plan.impact.net_grid_saved_kw).toFixed(1)}`," ","kW"]})," ","(",Q.optimisation_plan.recommendations.length," steps)."]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[(Fe==null?void 0:Fe.building_id)===Q.building_id&&y.jsx("span",{className:`badge ${Fe.decision==="approved"?"badge-sage":"badge-coral"}`,style:{fontSize:12.5},children:Fe.decision==="approved"?"Approved":"Rejected"}),y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"8px 13px",fontSize:13},onClick:()=>Dt("approved"),children:[y.jsx(nT,{size:14})," Approve Simulation"]}),y.jsxs("button",{type:"button",className:"btn btn-coral",style:{padding:"8px 13px",fontSize:13},onClick:()=>Dt("rejected"),children:[y.jsx(iT,{size:14})," Reject"]})]})]}),y.jsxs("div",{style:{borderTop:"1px solid var(--border)",paddingTop:12},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",style:{fontSize:14},children:"Tool Execution Trace"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 10px",fontSize:12},onClick:()=>He(ne=>!ne),children:mt?"Hide Payloads":"Show Payloads"})]}),(Q.tool_trace||[]).map((ne,L)=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 12px",marginBottom:7},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13},children:[y.jsxs("strong",{className:"font-mono",children:["Step ",L+1,": ",ne.tool,"()"]}),y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Verified"})]}),mt&&y.jsx("pre",{style:{margin:"8px 0 0",fontSize:11.5,color:"var(--text-muted)",overflowX:"auto",maxHeight:150},className:"font-mono",children:JSON.stringify(ne.output,null,2)})]},L))]})]}):y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[y.jsxs("div",{style:{padding:"15px 16px",borderRadius:14,background:"var(--surface-inset)",border:"1px solid var(--border)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[y.jsxs("span",{className:"font-display",style:{fontSize:15,fontWeight:700},children:["Live Telemetry Snapshot · ",g.building_id]}),y.jsx("span",{className:"badge badge-sky font-mono",children:g.building_type})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Current Net Grid"}),y.jsxs("div",{className:"font-mono",style:{fontSize:17,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(1)," kW"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:17,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score,"/100"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Indoor Climate"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15.5,fontWeight:700,marginTop:2},children:[S.baseline.indoor_temp_c,"°C · ",Math.round(g.indoor_humidity_pct),"% RH"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Fresh Air CO₂"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15.5,fontWeight:700,marginTop:2},children:[Math.round(S.baseline.co2_ppm)," ppm"]})]})]})]}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9},children:[y.jsx("div",{style:{fontSize:12,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--text-muted)"},children:"Suggested Audits"}),[{title:`Audit ${p} & Cut Waste Safely`,desc:"Runs anomaly screening, ASHRAE checks, and simulated kW reduction.",prompt:`Audit ${p} and explain how to save power safely.`},{title:"Find Top 5 Commercial Waste Leaders",desc:"Queries all 9,400 buildings for the highest energy-mismatch opportunities.",prompt:"Find the top 5 Commercial buildings wasting the most energy."},{title:`Check Air Quality & Comfort for ${p}`,desc:"Inspects CO₂ ppm, PM2.5, and thermal limits before reducing HVAC.",prompt:`Check whether ${p} has stuffy air or comfort issues.`}].map((ne,L)=>y.jsxs("button",{type:"button",className:"advisor-prompt-card",onClick:()=>Ue(ne.prompt),children:[y.jsxs("div",{children:[y.jsx("div",{style:{fontSize:14,fontWeight:700,color:"var(--text-main)"},children:ne.title}),y.jsx("div",{style:{fontSize:12.5,color:"var(--text-muted)",marginTop:2},children:ne.desc})]}),y.jsx(tT,{size:17,style:{color:"var(--accent-text)",flexShrink:0}})]},L))]})]})}),y.jsx("div",{className:"chatbot-footer",children:y.jsxs("div",{style:{display:"flex",gap:9,alignItems:"flex-end"},children:[y.jsx("textarea",{className:"input",rows:2,style:{flex:1,fontSize:14,padding:"10px 13px",resize:"none",lineHeight:1.45},value:B,onChange:ne=>q(ne.target.value),onKeyDown:ne=>{ne.key==="Enter"&&!ne.shiftKey&&!ze&&(ne.preventDefault(),Ue())},placeholder:"Ask in plain English about any Building ID..."}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{fontSize:14,padding:"12px 18px",alignSelf:"stretch"},onClick:()=>Ue(),disabled:ze,children:ze?"Checking...":"Ask Advisor"})]})})]}),y.jsx("button",{type:"button",className:`chatbot-fab ${bt?"hidden":""}`,"aria-label":"Open Facility Advisor Chatbot",onClick:()=>wt(!0),children:y.jsx(aT,{size:23})})]})}Vf.createRoot(document.getElementById("root")).render(y.jsx(uv.StrictMode,{children:y.jsx(l3,{})}));

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function vM(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var hv={exports:{}},md={},pv={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jl=Symbol.for("react.element"),xM=Symbol.for("react.portal"),yM=Symbol.for("react.fragment"),SM=Symbol.for("react.strict_mode"),MM=Symbol.for("react.profiler"),EM=Symbol.for("react.provider"),wM=Symbol.for("react.context"),TM=Symbol.for("react.forward_ref"),bM=Symbol.for("react.suspense"),AM=Symbol.for("react.memo"),RM=Symbol.for("react.lazy"),Ig=Symbol.iterator;function CM(n){return n===null||typeof n!="object"?null:(n=Ig&&n[Ig]||n["@@iterator"],typeof n=="function"?n:null)}var mv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},gv=Object.assign,_v={};function Ra(n,e,t){this.props=n,this.context=e,this.refs=_v,this.updater=t||mv}Ra.prototype.isReactComponent={};Ra.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ra.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function vv(){}vv.prototype=Ra.prototype;function Kp(n,e,t){this.props=n,this.context=e,this.refs=_v,this.updater=t||mv}var Zp=Kp.prototype=new vv;Zp.constructor=Kp;gv(Zp,Ra.prototype);Zp.isPureReactComponent=!0;var Ug=Array.isArray,xv=Object.prototype.hasOwnProperty,Qp={current:null},yv={key:!0,ref:!0,__self:!0,__source:!0};function Sv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)xv.call(e,i)&&!yv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Jl,type:n,key:s,ref:o,props:r,_owner:Qp.current}}function PM(n,e){return{$$typeof:Jl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Jp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Jl}function NM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Og=/\/+/g;function Wd(n,e){return typeof n=="object"&&n!==null&&n.key!=null?NM(""+n.key):e.toString(36)}function su(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Jl:case xM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Wd(o,0):i,Ug(r)?(t="",n!=null&&(t=n.replace(Og,"$&/")+"/"),su(r,e,t,"",function(c){return c})):r!=null&&(Jp(r)&&(r=PM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Og,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Ug(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Wd(s,a);o+=su(s,e,t,l,r)}else if(l=CM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Wd(s,a++),o+=su(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function vc(n,e,t){if(n==null)return n;var i=[],r=0;return su(n,i,"","",function(s){return e.call(t,s,r++)}),i}function LM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Vn={current:null},ou={transition:null},DM={ReactCurrentDispatcher:Vn,ReactCurrentBatchConfig:ou,ReactCurrentOwner:Qp};function Mv(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:vc,forEach:function(n,e,t){vc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return vc(n,function(){e++}),e},toArray:function(n){return vc(n,function(e){return e})||[]},only:function(n){if(!Jp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};it.Component=Ra;it.Fragment=yM;it.Profiler=MM;it.PureComponent=Kp;it.StrictMode=SM;it.Suspense=bM;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=DM;it.act=Mv;it.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=gv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Qp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)xv.call(e,l)&&!yv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Jl,type:n.type,key:r,ref:s,props:i,_owner:o}};it.createContext=function(n){return n={$$typeof:wM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:EM,_context:n},n.Consumer=n};it.createElement=Sv;it.createFactory=function(n){var e=Sv.bind(null,n);return e.type=n,e};it.createRef=function(){return{current:null}};it.forwardRef=function(n){return{$$typeof:TM,render:n}};it.isValidElement=Jp;it.lazy=function(n){return{$$typeof:RM,_payload:{_status:-1,_result:n},_init:LM}};it.memo=function(n,e){return{$$typeof:AM,type:n,compare:e===void 0?null:e}};it.startTransition=function(n){var e=ou.transition;ou.transition={};try{n()}finally{ou.transition=e}};it.unstable_act=Mv;it.useCallback=function(n,e){return Vn.current.useCallback(n,e)};it.useContext=function(n){return Vn.current.useContext(n)};it.useDebugValue=function(){};it.useDeferredValue=function(n){return Vn.current.useDeferredValue(n)};it.useEffect=function(n,e){return Vn.current.useEffect(n,e)};it.useId=function(){return Vn.current.useId()};it.useImperativeHandle=function(n,e,t){return Vn.current.useImperativeHandle(n,e,t)};it.useInsertionEffect=function(n,e){return Vn.current.useInsertionEffect(n,e)};it.useLayoutEffect=function(n,e){return Vn.current.useLayoutEffect(n,e)};it.useMemo=function(n,e){return Vn.current.useMemo(n,e)};it.useReducer=function(n,e,t){return Vn.current.useReducer(n,e,t)};it.useRef=function(n){return Vn.current.useRef(n)};it.useState=function(n){return Vn.current.useState(n)};it.useSyncExternalStore=function(n,e,t){return Vn.current.useSyncExternalStore(n,e,t)};it.useTransition=function(){return Vn.current.useTransition()};it.version="18.3.1";pv.exports=it;var Te=pv.exports;const Ev=vM(Te);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var IM=Te,UM=Symbol.for("react.element"),OM=Symbol.for("react.fragment"),FM=Object.prototype.hasOwnProperty,kM=IM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,BM={key:!0,ref:!0,__self:!0,__source:!0};function wv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)FM.call(e,i)&&!BM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:UM,type:n,key:s,ref:o,props:r,_owner:kM.current}}md.Fragment=OM;md.jsx=wv;md.jsxs=wv;hv.exports=md;var y=hv.exports,th={},Tv={exports:{}},Mi={},bv={exports:{}},Av={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(N,O){var B=N.length;N.push(O);e:for(;0<B;){var q=B-1>>>1,Q=N[q];if(0<r(Q,O))N[q]=O,N[B]=Q,B=q;else break e}}function t(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var O=N[0],B=N.pop();if(B!==O){N[0]=B;e:for(var q=0,Q=N.length,ce=Q>>>1;q<ce;){var W=2*(q+1)-1,ae=N[W],xe=W+1,Ae=N[xe];if(0>r(ae,B))xe<Q&&0>r(Ae,ae)?(N[q]=Ae,N[xe]=B,q=xe):(N[q]=ae,N[W]=B,q=W);else if(xe<Q&&0>r(Ae,B))N[q]=Ae,N[xe]=B,q=xe;else break e}}return O}function r(N,O){var B=N.sortIndex-O.sortIndex;return B!==0?B:N.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,d=3,p=!1,x=!1,g=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(N){for(var O=t(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=N)i(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(c)}}function M(N){if(g=!1,S(N),!x)if(t(l)!==null)x=!0,K(w);else{var O=t(c);O!==null&&z(M,O.startTime-N)}}function w(N,O){x=!1,g&&(g=!1,f(E),E=-1),p=!0;var B=d;try{for(S(O),h=t(l);h!==null&&(!(h.expirationTime>O)||N&&!I());){var q=h.callback;if(typeof q=="function"){h.callback=null,d=h.priorityLevel;var Q=q(h.expirationTime<=O);O=n.unstable_now(),typeof Q=="function"?h.callback=Q:h===t(l)&&i(l),S(O)}else i(l);h=t(l)}if(h!==null)var ce=!0;else{var W=t(c);W!==null&&z(M,W.startTime-O),ce=!1}return ce}finally{h=null,d=B,p=!1}}var b=!1,v=null,E=-1,P=5,R=-1;function I(){return!(n.unstable_now()-R<P)}function k(){if(v!==null){var N=n.unstable_now();R=N;var O=!0;try{O=v(!0,N)}finally{O?H():(b=!1,v=null)}}else b=!1}var H;if(typeof m=="function")H=function(){m(k)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,G=L.port2;L.port1.onmessage=k,H=function(){G.postMessage(null)}}else H=function(){_(k,0)};function K(N){v=N,b||(b=!0,H())}function z(N,O){E=_(function(){N(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(N){N.callback=null},n.unstable_continueExecution=function(){x||p||(x=!0,K(w))},n.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<N?Math.floor(1e3/N):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(N){switch(d){case 1:case 2:case 3:var O=3;break;default:O=d}var B=d;d=O;try{return N()}finally{d=B}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(N,O){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var B=d;d=N;try{return O()}finally{d=B}},n.unstable_scheduleCallback=function(N,O,B){var q=n.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?q+B:q):B=q,N){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=B+Q,N={id:u++,callback:O,priorityLevel:N,startTime:B,expirationTime:Q,sortIndex:-1},B>q?(N.sortIndex=B,e(c,N),t(l)===null&&N===t(c)&&(g?(f(E),E=-1):g=!0,z(M,B-q))):(N.sortIndex=Q,e(l,N),x||p||(x=!0,K(w))),N},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(N){var O=d;return function(){var B=d;d=O;try{return N.apply(this,arguments)}finally{d=B}}}})(Av);bv.exports=Av;var zM=bv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var HM=Te,xi=zM;function ue(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Rv=new Set,Sl={};function vo(n,e){fa(n,e),fa(n+"Capture",e)}function fa(n,e){for(Sl[n]=e,n=0;n<e.length;n++)Rv.add(e[n])}var zr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nh=Object.prototype.hasOwnProperty,GM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Fg={},kg={};function VM(n){return nh.call(kg,n)?!0:nh.call(Fg,n)?!1:GM.test(n)?kg[n]=!0:(Fg[n]=!0,!1)}function WM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function jM(n,e,t,i){if(e===null||typeof e>"u"||WM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Wn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Tn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Tn[n]=new Wn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Tn[e]=new Wn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Tn[n]=new Wn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Tn[n]=new Wn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Tn[n]=new Wn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Tn[n]=new Wn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Tn[n]=new Wn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Tn[n]=new Wn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Tn[n]=new Wn(n,5,!1,n.toLowerCase(),null,!1,!1)});var em=/[\-:]([a-z])/g;function tm(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(em,tm);Tn[e]=new Wn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(em,tm);Tn[e]=new Wn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(em,tm);Tn[e]=new Wn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Tn[n]=new Wn(n,1,!1,n.toLowerCase(),null,!1,!1)});Tn.xlinkHref=new Wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Tn[n]=new Wn(n,1,!1,n.toLowerCase(),null,!0,!0)});function nm(n,e,t,i){var r=Tn.hasOwnProperty(e)?Tn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(jM(e,t,r,i)&&(t=null),i||r===null?VM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Xr=HM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,xc=Symbol.for("react.element"),Bo=Symbol.for("react.portal"),zo=Symbol.for("react.fragment"),im=Symbol.for("react.strict_mode"),ih=Symbol.for("react.profiler"),Cv=Symbol.for("react.provider"),Pv=Symbol.for("react.context"),rm=Symbol.for("react.forward_ref"),rh=Symbol.for("react.suspense"),sh=Symbol.for("react.suspense_list"),sm=Symbol.for("react.memo"),rs=Symbol.for("react.lazy"),Nv=Symbol.for("react.offscreen"),Bg=Symbol.iterator;function za(n){return n===null||typeof n!="object"?null:(n=Bg&&n[Bg]||n["@@iterator"],typeof n=="function"?n:null)}var Vt=Object.assign,jd;function el(n){if(jd===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);jd=e&&e[1]||""}return`
`+jd+n}var Xd=!1;function Yd(n,e){if(!n||Xd)return"";Xd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Xd=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?el(n):""}function XM(n){switch(n.tag){case 5:return el(n.type);case 16:return el("Lazy");case 13:return el("Suspense");case 19:return el("SuspenseList");case 0:case 2:case 15:return n=Yd(n.type,!1),n;case 11:return n=Yd(n.type.render,!1),n;case 1:return n=Yd(n.type,!0),n;default:return""}}function oh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case zo:return"Fragment";case Bo:return"Portal";case ih:return"Profiler";case im:return"StrictMode";case rh:return"Suspense";case sh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Pv:return(n.displayName||"Context")+".Consumer";case Cv:return(n._context.displayName||"Context")+".Provider";case rm:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case sm:return e=n.displayName||null,e!==null?e:oh(n.type)||"Memo";case rs:e=n._payload,n=n._init;try{return oh(n(e))}catch{}}return null}function YM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oh(e);case 8:return e===im?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function bs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Lv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function qM(n){var e=Lv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function yc(n){n._valueTracker||(n._valueTracker=qM(n))}function Dv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Lv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ru(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ah(n,e){var t=e.checked;return Vt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function zg(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=bs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Iv(n,e){e=e.checked,e!=null&&nm(n,"checked",e,!1)}function lh(n,e){Iv(n,e);var t=bs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?ch(n,e.type,t):e.hasOwnProperty("defaultValue")&&ch(n,e.type,bs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Hg(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function ch(n,e,t){(e!=="number"||Ru(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var tl=Array.isArray;function ea(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+bs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function uh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ue(91));return Vt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Gg(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ue(92));if(tl(t)){if(1<t.length)throw Error(ue(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:bs(t)}}function Uv(n,e){var t=bs(e.value),i=bs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Vg(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Ov(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Ov(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Sc,Fv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Sc=Sc||document.createElement("div"),Sc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Sc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ml(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ll={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$M=["Webkit","ms","Moz","O"];Object.keys(ll).forEach(function(n){$M.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ll[e]=ll[n]})});function kv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ll.hasOwnProperty(n)&&ll[n]?(""+e).trim():e+"px"}function Bv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=kv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var KM=Vt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fh(n,e){if(e){if(KM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ue(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ue(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ue(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ue(62))}}function hh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ph=null;function om(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var mh=null,ta=null,na=null;function Wg(n){if(n=nc(n)){if(typeof mh!="function")throw Error(ue(280));var e=n.stateNode;e&&(e=yd(e),mh(n.stateNode,n.type,e))}}function zv(n){ta?na?na.push(n):na=[n]:ta=n}function Hv(){if(ta){var n=ta,e=na;if(na=ta=null,Wg(n),e)for(n=0;n<e.length;n++)Wg(e[n])}}function Gv(n,e){return n(e)}function Vv(){}var qd=!1;function Wv(n,e,t){if(qd)return n(e,t);qd=!0;try{return Gv(n,e,t)}finally{qd=!1,(ta!==null||na!==null)&&(Vv(),Hv())}}function El(n,e){var t=n.stateNode;if(t===null)return null;var i=yd(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ue(231,e,typeof t));return t}var gh=!1;if(zr)try{var Ha={};Object.defineProperty(Ha,"passive",{get:function(){gh=!0}}),window.addEventListener("test",Ha,Ha),window.removeEventListener("test",Ha,Ha)}catch{gh=!1}function ZM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var cl=!1,Cu=null,Pu=!1,_h=null,QM={onError:function(n){cl=!0,Cu=n}};function JM(n,e,t,i,r,s,o,a,l){cl=!1,Cu=null,ZM.apply(QM,arguments)}function e1(n,e,t,i,r,s,o,a,l){if(JM.apply(this,arguments),cl){if(cl){var c=Cu;cl=!1,Cu=null}else throw Error(ue(198));Pu||(Pu=!0,_h=c)}}function xo(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function jv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function jg(n){if(xo(n)!==n)throw Error(ue(188))}function t1(n){var e=n.alternate;if(!e){if(e=xo(n),e===null)throw Error(ue(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return jg(r),n;if(s===i)return jg(r),e;s=s.sibling}throw Error(ue(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ue(189))}}if(t.alternate!==i)throw Error(ue(190))}if(t.tag!==3)throw Error(ue(188));return t.stateNode.current===t?n:e}function Xv(n){return n=t1(n),n!==null?Yv(n):null}function Yv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Yv(n);if(e!==null)return e;n=n.sibling}return null}var qv=xi.unstable_scheduleCallback,Xg=xi.unstable_cancelCallback,n1=xi.unstable_shouldYield,i1=xi.unstable_requestPaint,en=xi.unstable_now,r1=xi.unstable_getCurrentPriorityLevel,am=xi.unstable_ImmediatePriority,$v=xi.unstable_UserBlockingPriority,Nu=xi.unstable_NormalPriority,s1=xi.unstable_LowPriority,Kv=xi.unstable_IdlePriority,gd=null,mr=null;function o1(n){if(mr&&typeof mr.onCommitFiberRoot=="function")try{mr.onCommitFiberRoot(gd,n,void 0,(n.current.flags&128)===128)}catch{}}var $i=Math.clz32?Math.clz32:c1,a1=Math.log,l1=Math.LN2;function c1(n){return n>>>=0,n===0?32:31-(a1(n)/l1|0)|0}var Mc=64,Ec=4194304;function nl(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Lu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=nl(a):(s&=o,s!==0&&(i=nl(s)))}else o=t&~r,o!==0?i=nl(o):s!==0&&(i=nl(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-$i(e),r=1<<t,i|=n[t],e&=~r;return i}function u1(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function d1(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-$i(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=u1(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function vh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Zv(){var n=Mc;return Mc<<=1,!(Mc&4194240)&&(Mc=64),n}function $d(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ec(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-$i(e),n[e]=t}function f1(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-$i(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function lm(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-$i(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var St=0;function Qv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Jv,cm,ex,tx,nx,xh=!1,wc=[],gs=null,_s=null,vs=null,wl=new Map,Tl=new Map,os=[],h1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Yg(n,e){switch(n){case"focusin":case"focusout":gs=null;break;case"dragenter":case"dragleave":_s=null;break;case"mouseover":case"mouseout":vs=null;break;case"pointerover":case"pointerout":wl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Tl.delete(e.pointerId)}}function Ga(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=nc(e),e!==null&&cm(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function p1(n,e,t,i,r){switch(e){case"focusin":return gs=Ga(gs,n,e,t,i,r),!0;case"dragenter":return _s=Ga(_s,n,e,t,i,r),!0;case"mouseover":return vs=Ga(vs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return wl.set(s,Ga(wl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Tl.set(s,Ga(Tl.get(s)||null,n,e,t,i,r)),!0}return!1}function ix(n){var e=Zs(n.target);if(e!==null){var t=xo(e);if(t!==null){if(e=t.tag,e===13){if(e=jv(t),e!==null){n.blockedOn=e,nx(n.priority,function(){ex(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function au(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=yh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);ph=i,t.target.dispatchEvent(i),ph=null}else return e=nc(t),e!==null&&cm(e),n.blockedOn=t,!1;e.shift()}return!0}function qg(n,e,t){au(n)&&t.delete(e)}function m1(){xh=!1,gs!==null&&au(gs)&&(gs=null),_s!==null&&au(_s)&&(_s=null),vs!==null&&au(vs)&&(vs=null),wl.forEach(qg),Tl.forEach(qg)}function Va(n,e){n.blockedOn===e&&(n.blockedOn=null,xh||(xh=!0,xi.unstable_scheduleCallback(xi.unstable_NormalPriority,m1)))}function bl(n){function e(r){return Va(r,n)}if(0<wc.length){Va(wc[0],n);for(var t=1;t<wc.length;t++){var i=wc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(gs!==null&&Va(gs,n),_s!==null&&Va(_s,n),vs!==null&&Va(vs,n),wl.forEach(e),Tl.forEach(e),t=0;t<os.length;t++)i=os[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<os.length&&(t=os[0],t.blockedOn===null);)ix(t),t.blockedOn===null&&os.shift()}var ia=Xr.ReactCurrentBatchConfig,Du=!0;function g1(n,e,t,i){var r=St,s=ia.transition;ia.transition=null;try{St=1,um(n,e,t,i)}finally{St=r,ia.transition=s}}function _1(n,e,t,i){var r=St,s=ia.transition;ia.transition=null;try{St=4,um(n,e,t,i)}finally{St=r,ia.transition=s}}function um(n,e,t,i){if(Du){var r=yh(n,e,t,i);if(r===null)of(n,e,i,Iu,t),Yg(n,i);else if(p1(r,n,e,t,i))i.stopPropagation();else if(Yg(n,i),e&4&&-1<h1.indexOf(n)){for(;r!==null;){var s=nc(r);if(s!==null&&Jv(s),s=yh(n,e,t,i),s===null&&of(n,e,i,Iu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else of(n,e,i,null,t)}}var Iu=null;function yh(n,e,t,i){if(Iu=null,n=om(i),n=Zs(n),n!==null)if(e=xo(n),e===null)n=null;else if(t=e.tag,t===13){if(n=jv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Iu=n,null}function rx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(r1()){case am:return 1;case $v:return 4;case Nu:case s1:return 16;case Kv:return 536870912;default:return 16}default:return 16}}var cs=null,dm=null,lu=null;function sx(){if(lu)return lu;var n,e=dm,t=e.length,i,r="value"in cs?cs.value:cs.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return lu=r.slice(n,1<i?1-i:void 0)}function cu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Tc(){return!0}function $g(){return!1}function Ei(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Tc:$g,this.isPropagationStopped=$g,this}return Vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Tc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Tc)},persist:function(){},isPersistent:Tc}),e}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fm=Ei(Ca),tc=Vt({},Ca,{view:0,detail:0}),v1=Ei(tc),Kd,Zd,Wa,_d=Vt({},tc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hm,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Wa&&(Wa&&n.type==="mousemove"?(Kd=n.screenX-Wa.screenX,Zd=n.screenY-Wa.screenY):Zd=Kd=0,Wa=n),Kd)},movementY:function(n){return"movementY"in n?n.movementY:Zd}}),Kg=Ei(_d),x1=Vt({},_d,{dataTransfer:0}),y1=Ei(x1),S1=Vt({},tc,{relatedTarget:0}),Qd=Ei(S1),M1=Vt({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),E1=Ei(M1),w1=Vt({},Ca,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),T1=Ei(w1),b1=Vt({},Ca,{data:0}),Zg=Ei(b1),A1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},R1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},C1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function P1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=C1[n])?!!e[n]:!1}function hm(){return P1}var N1=Vt({},tc,{key:function(n){if(n.key){var e=A1[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=cu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?R1[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hm,charCode:function(n){return n.type==="keypress"?cu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?cu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),L1=Ei(N1),D1=Vt({},_d,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qg=Ei(D1),I1=Vt({},tc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hm}),U1=Ei(I1),O1=Vt({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),F1=Ei(O1),k1=Vt({},_d,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),B1=Ei(k1),z1=[9,13,27,32],pm=zr&&"CompositionEvent"in window,ul=null;zr&&"documentMode"in document&&(ul=document.documentMode);var H1=zr&&"TextEvent"in window&&!ul,ox=zr&&(!pm||ul&&8<ul&&11>=ul),Jg=" ",e_=!1;function ax(n,e){switch(n){case"keyup":return z1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ho=!1;function G1(n,e){switch(n){case"compositionend":return lx(e);case"keypress":return e.which!==32?null:(e_=!0,Jg);case"textInput":return n=e.data,n===Jg&&e_?null:n;default:return null}}function V1(n,e){if(Ho)return n==="compositionend"||!pm&&ax(n,e)?(n=sx(),lu=dm=cs=null,Ho=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ox&&e.locale!=="ko"?null:e.data;default:return null}}var W1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function t_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!W1[n.type]:e==="textarea"}function cx(n,e,t,i){zv(i),e=Uu(e,"onChange"),0<e.length&&(t=new fm("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var dl=null,Al=null;function j1(n){yx(n,0)}function vd(n){var e=Wo(n);if(Dv(e))return n}function X1(n,e){if(n==="change")return e}var ux=!1;if(zr){var Jd;if(zr){var ef="oninput"in document;if(!ef){var n_=document.createElement("div");n_.setAttribute("oninput","return;"),ef=typeof n_.oninput=="function"}Jd=ef}else Jd=!1;ux=Jd&&(!document.documentMode||9<document.documentMode)}function i_(){dl&&(dl.detachEvent("onpropertychange",dx),Al=dl=null)}function dx(n){if(n.propertyName==="value"&&vd(Al)){var e=[];cx(e,Al,n,om(n)),Wv(j1,e)}}function Y1(n,e,t){n==="focusin"?(i_(),dl=e,Al=t,dl.attachEvent("onpropertychange",dx)):n==="focusout"&&i_()}function q1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return vd(Al)}function $1(n,e){if(n==="click")return vd(e)}function K1(n,e){if(n==="input"||n==="change")return vd(e)}function Z1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Zi=typeof Object.is=="function"?Object.is:Z1;function Rl(n,e){if(Zi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!nh.call(e,r)||!Zi(n[r],e[r]))return!1}return!0}function r_(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function s_(n,e){var t=r_(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=r_(t)}}function fx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?fx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function hx(){for(var n=window,e=Ru();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ru(n.document)}return e}function mm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function Q1(n){var e=hx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&fx(t.ownerDocument.documentElement,t)){if(i!==null&&mm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=s_(t,s);var o=s_(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var J1=zr&&"documentMode"in document&&11>=document.documentMode,Go=null,Sh=null,fl=null,Mh=!1;function o_(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Mh||Go==null||Go!==Ru(i)||(i=Go,"selectionStart"in i&&mm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),fl&&Rl(fl,i)||(fl=i,i=Uu(Sh,"onSelect"),0<i.length&&(e=new fm("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Go)))}function bc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Vo={animationend:bc("Animation","AnimationEnd"),animationiteration:bc("Animation","AnimationIteration"),animationstart:bc("Animation","AnimationStart"),transitionend:bc("Transition","TransitionEnd")},tf={},px={};zr&&(px=document.createElement("div").style,"AnimationEvent"in window||(delete Vo.animationend.animation,delete Vo.animationiteration.animation,delete Vo.animationstart.animation),"TransitionEvent"in window||delete Vo.transitionend.transition);function xd(n){if(tf[n])return tf[n];if(!Vo[n])return n;var e=Vo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in px)return tf[n]=e[t];return n}var mx=xd("animationend"),gx=xd("animationiteration"),_x=xd("animationstart"),vx=xd("transitionend"),xx=new Map,a_="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Is(n,e){xx.set(n,e),vo(e,[n])}for(var nf=0;nf<a_.length;nf++){var rf=a_[nf],eE=rf.toLowerCase(),tE=rf[0].toUpperCase()+rf.slice(1);Is(eE,"on"+tE)}Is(mx,"onAnimationEnd");Is(gx,"onAnimationIteration");Is(_x,"onAnimationStart");Is("dblclick","onDoubleClick");Is("focusin","onFocus");Is("focusout","onBlur");Is(vx,"onTransitionEnd");fa("onMouseEnter",["mouseout","mouseover"]);fa("onMouseLeave",["mouseout","mouseover"]);fa("onPointerEnter",["pointerout","pointerover"]);fa("onPointerLeave",["pointerout","pointerover"]);vo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));vo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));vo("onBeforeInput",["compositionend","keypress","textInput","paste"]);vo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));vo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));vo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nE=new Set("cancel close invalid load scroll toggle".split(" ").concat(il));function l_(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,e1(i,e,void 0,n),n.currentTarget=null}function yx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;l_(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;l_(r,a,c),s=l}}}if(Pu)throw n=_h,Pu=!1,_h=null,n}function Nt(n,e){var t=e[Ah];t===void 0&&(t=e[Ah]=new Set);var i=n+"__bubble";t.has(i)||(Sx(e,n,2,!1),t.add(i))}function sf(n,e,t){var i=0;e&&(i|=4),Sx(t,n,i,e)}var Ac="_reactListening"+Math.random().toString(36).slice(2);function Cl(n){if(!n[Ac]){n[Ac]=!0,Rv.forEach(function(t){t!=="selectionchange"&&(nE.has(t)||sf(t,!1,n),sf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ac]||(e[Ac]=!0,sf("selectionchange",!1,e))}}function Sx(n,e,t,i){switch(rx(e)){case 1:var r=g1;break;case 4:r=_1;break;default:r=um}t=r.bind(null,e,t,n),r=void 0,!gh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function of(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Zs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Wv(function(){var c=s,u=om(t),h=[];e:{var d=xx.get(n);if(d!==void 0){var p=fm,x=n;switch(n){case"keypress":if(cu(t)===0)break e;case"keydown":case"keyup":p=L1;break;case"focusin":x="focus",p=Qd;break;case"focusout":x="blur",p=Qd;break;case"beforeblur":case"afterblur":p=Qd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Kg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=y1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=U1;break;case mx:case gx:case _x:p=E1;break;case vx:p=F1;break;case"scroll":p=v1;break;case"wheel":p=B1;break;case"copy":case"cut":case"paste":p=T1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Qg}var g=(e&4)!==0,_=!g&&n==="scroll",f=g?d!==null?d+"Capture":null:d;g=[];for(var m=c,S;m!==null;){S=m;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,f!==null&&(M=El(m,f),M!=null&&g.push(Pl(m,M,S)))),_)break;m=m.return}0<g.length&&(d=new p(d,x,null,t,u),h.push({event:d,listeners:g}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==ph&&(x=t.relatedTarget||t.fromElement)&&(Zs(x)||x[Hr]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(x=t.relatedTarget||t.toElement,p=c,x=x?Zs(x):null,x!==null&&(_=xo(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(p=null,x=c),p!==x)){if(g=Kg,M="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(g=Qg,M="onPointerLeave",f="onPointerEnter",m="pointer"),_=p==null?d:Wo(p),S=x==null?d:Wo(x),d=new g(M,m+"leave",p,t,u),d.target=_,d.relatedTarget=S,M=null,Zs(u)===c&&(g=new g(f,m+"enter",x,t,u),g.target=S,g.relatedTarget=_,M=g),_=M,p&&x)t:{for(g=p,f=x,m=0,S=g;S;S=Eo(S))m++;for(S=0,M=f;M;M=Eo(M))S++;for(;0<m-S;)g=Eo(g),m--;for(;0<S-m;)f=Eo(f),S--;for(;m--;){if(g===f||f!==null&&g===f.alternate)break t;g=Eo(g),f=Eo(f)}g=null}else g=null;p!==null&&c_(h,d,p,g,!1),x!==null&&_!==null&&c_(h,_,x,g,!0)}}e:{if(d=c?Wo(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var w=X1;else if(t_(d))if(ux)w=K1;else{w=q1;var b=Y1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=$1);if(w&&(w=w(n,c))){cx(h,w,t,u);break e}b&&b(n,d,c),n==="focusout"&&(b=d._wrapperState)&&b.controlled&&d.type==="number"&&ch(d,"number",d.value)}switch(b=c?Wo(c):window,n){case"focusin":(t_(b)||b.contentEditable==="true")&&(Go=b,Sh=c,fl=null);break;case"focusout":fl=Sh=Go=null;break;case"mousedown":Mh=!0;break;case"contextmenu":case"mouseup":case"dragend":Mh=!1,o_(h,t,u);break;case"selectionchange":if(J1)break;case"keydown":case"keyup":o_(h,t,u)}var v;if(pm)e:{switch(n){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ho?ax(n,t)&&(E="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(E="onCompositionStart");E&&(ox&&t.locale!=="ko"&&(Ho||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ho&&(v=sx()):(cs=u,dm="value"in cs?cs.value:cs.textContent,Ho=!0)),b=Uu(c,E),0<b.length&&(E=new Zg(E,n,null,t,u),h.push({event:E,listeners:b}),v?E.data=v:(v=lx(t),v!==null&&(E.data=v)))),(v=H1?G1(n,t):V1(n,t))&&(c=Uu(c,"onBeforeInput"),0<c.length&&(u=new Zg("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=v))}yx(h,e)})}function Pl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Uu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=El(n,t),s!=null&&i.unshift(Pl(n,s,r)),s=El(n,e),s!=null&&i.push(Pl(n,s,r))),n=n.return}return i}function Eo(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function c_(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=El(t,s),l!=null&&o.unshift(Pl(t,l,a))):r||(l=El(t,s),l!=null&&o.push(Pl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var iE=/\r\n?/g,rE=/\u0000|\uFFFD/g;function u_(n){return(typeof n=="string"?n:""+n).replace(iE,`
`).replace(rE,"")}function Rc(n,e,t){if(e=u_(e),u_(n)!==e&&t)throw Error(ue(425))}function Ou(){}var Eh=null,wh=null;function Th(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bh=typeof setTimeout=="function"?setTimeout:void 0,sE=typeof clearTimeout=="function"?clearTimeout:void 0,d_=typeof Promise=="function"?Promise:void 0,oE=typeof queueMicrotask=="function"?queueMicrotask:typeof d_<"u"?function(n){return d_.resolve(null).then(n).catch(aE)}:bh;function aE(n){setTimeout(function(){throw n})}function af(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),bl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);bl(e)}function xs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function f_(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Pa=Math.random().toString(36).slice(2),cr="__reactFiber$"+Pa,Nl="__reactProps$"+Pa,Hr="__reactContainer$"+Pa,Ah="__reactEvents$"+Pa,lE="__reactListeners$"+Pa,cE="__reactHandles$"+Pa;function Zs(n){var e=n[cr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Hr]||t[cr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=f_(n);n!==null;){if(t=n[cr])return t;n=f_(n)}return e}n=t,t=n.parentNode}return null}function nc(n){return n=n[cr]||n[Hr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Wo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ue(33))}function yd(n){return n[Nl]||null}var Rh=[],jo=-1;function Us(n){return{current:n}}function Lt(n){0>jo||(n.current=Rh[jo],Rh[jo]=null,jo--)}function Pt(n,e){jo++,Rh[jo]=n.current,n.current=e}var As={},On=Us(As),Qn=Us(!1),co=As;function ha(n,e){var t=n.type.contextTypes;if(!t)return As;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Jn(n){return n=n.childContextTypes,n!=null}function Fu(){Lt(Qn),Lt(On)}function h_(n,e,t){if(On.current!==As)throw Error(ue(168));Pt(On,e),Pt(Qn,t)}function Mx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ue(108,YM(n)||"Unknown",r));return Vt({},t,i)}function ku(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||As,co=On.current,Pt(On,n),Pt(Qn,Qn.current),!0}function p_(n,e,t){var i=n.stateNode;if(!i)throw Error(ue(169));t?(n=Mx(n,e,co),i.__reactInternalMemoizedMergedChildContext=n,Lt(Qn),Lt(On),Pt(On,n)):Lt(Qn),Pt(Qn,t)}var Pr=null,Sd=!1,lf=!1;function Ex(n){Pr===null?Pr=[n]:Pr.push(n)}function uE(n){Sd=!0,Ex(n)}function Os(){if(!lf&&Pr!==null){lf=!0;var n=0,e=St;try{var t=Pr;for(St=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Pr=null,Sd=!1}catch(r){throw Pr!==null&&(Pr=Pr.slice(n+1)),qv(am,Os),r}finally{St=e,lf=!1}}return null}var Xo=[],Yo=0,Bu=null,zu=0,Ai=[],Ri=0,uo=null,Ir=1,Ur="";function qs(n,e){Xo[Yo++]=zu,Xo[Yo++]=Bu,Bu=n,zu=e}function wx(n,e,t){Ai[Ri++]=Ir,Ai[Ri++]=Ur,Ai[Ri++]=uo,uo=n;var i=Ir;n=Ur;var r=32-$i(i)-1;i&=~(1<<r),t+=1;var s=32-$i(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ir=1<<32-$i(e)+r|t<<r|i,Ur=s+n}else Ir=1<<s|t<<r|i,Ur=n}function gm(n){n.return!==null&&(qs(n,1),wx(n,1,0))}function _m(n){for(;n===Bu;)Bu=Xo[--Yo],Xo[Yo]=null,zu=Xo[--Yo],Xo[Yo]=null;for(;n===uo;)uo=Ai[--Ri],Ai[Ri]=null,Ur=Ai[--Ri],Ai[Ri]=null,Ir=Ai[--Ri],Ai[Ri]=null}var _i=null,pi=null,It=!1,Xi=null;function Tx(n,e){var t=Pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function m_(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,_i=n,pi=xs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,_i=n,pi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=uo!==null?{id:Ir,overflow:Ur}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,_i=n,pi=null,!0):!1;default:return!1}}function Ch(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ph(n){if(It){var e=pi;if(e){var t=e;if(!m_(n,e)){if(Ch(n))throw Error(ue(418));e=xs(t.nextSibling);var i=_i;e&&m_(n,e)?Tx(i,t):(n.flags=n.flags&-4097|2,It=!1,_i=n)}}else{if(Ch(n))throw Error(ue(418));n.flags=n.flags&-4097|2,It=!1,_i=n}}}function g_(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;_i=n}function Cc(n){if(n!==_i)return!1;if(!It)return g_(n),It=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Th(n.type,n.memoizedProps)),e&&(e=pi)){if(Ch(n))throw bx(),Error(ue(418));for(;e;)Tx(n,e),e=xs(e.nextSibling)}if(g_(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ue(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){pi=xs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}pi=null}}else pi=_i?xs(n.stateNode.nextSibling):null;return!0}function bx(){for(var n=pi;n;)n=xs(n.nextSibling)}function pa(){pi=_i=null,It=!1}function vm(n){Xi===null?Xi=[n]:Xi.push(n)}var dE=Xr.ReactCurrentBatchConfig;function ja(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ue(309));var i=t.stateNode}if(!i)throw Error(ue(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ue(284));if(!t._owner)throw Error(ue(290,n))}return n}function Pc(n,e){throw n=Object.prototype.toString.call(e),Error(ue(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function __(n){var e=n._init;return e(n._payload)}function Ax(n){function e(f,m){if(n){var S=f.deletions;S===null?(f.deletions=[m],f.flags|=16):S.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Es(f,m),f.index=0,f.sibling=null,f}function s(f,m,S){return f.index=S,n?(S=f.alternate,S!==null?(S=S.index,S<m?(f.flags|=2,m):S):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,S,M){return m===null||m.tag!==6?(m=mf(S,f.mode,M),m.return=f,m):(m=r(m,S),m.return=f,m)}function l(f,m,S,M){var w=S.type;return w===zo?u(f,m,S.props.children,M,S.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===rs&&__(w)===m.type)?(M=r(m,S.props),M.ref=ja(f,m,S),M.return=f,M):(M=gu(S.type,S.key,S.props,null,f.mode,M),M.ref=ja(f,m,S),M.return=f,M)}function c(f,m,S,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=gf(S,f.mode,M),m.return=f,m):(m=r(m,S.children||[]),m.return=f,m)}function u(f,m,S,M,w){return m===null||m.tag!==7?(m=no(S,f.mode,M,w),m.return=f,m):(m=r(m,S),m.return=f,m)}function h(f,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=mf(""+m,f.mode,S),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case xc:return S=gu(m.type,m.key,m.props,null,f.mode,S),S.ref=ja(f,null,m),S.return=f,S;case Bo:return m=gf(m,f.mode,S),m.return=f,m;case rs:var M=m._init;return h(f,M(m._payload),S)}if(tl(m)||za(m))return m=no(m,f.mode,S,null),m.return=f,m;Pc(f,m)}return null}function d(f,m,S,M){var w=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:a(f,m,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case xc:return S.key===w?l(f,m,S,M):null;case Bo:return S.key===w?c(f,m,S,M):null;case rs:return w=S._init,d(f,m,w(S._payload),M)}if(tl(S)||za(S))return w!==null?null:u(f,m,S,M,null);Pc(f,S)}return null}function p(f,m,S,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(S)||null,a(m,f,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case xc:return f=f.get(M.key===null?S:M.key)||null,l(m,f,M,w);case Bo:return f=f.get(M.key===null?S:M.key)||null,c(m,f,M,w);case rs:var b=M._init;return p(f,m,S,b(M._payload),w)}if(tl(M)||za(M))return f=f.get(S)||null,u(m,f,M,w,null);Pc(m,M)}return null}function x(f,m,S,M){for(var w=null,b=null,v=m,E=m=0,P=null;v!==null&&E<S.length;E++){v.index>E?(P=v,v=null):P=v.sibling;var R=d(f,v,S[E],M);if(R===null){v===null&&(v=P);break}n&&v&&R.alternate===null&&e(f,v),m=s(R,m,E),b===null?w=R:b.sibling=R,b=R,v=P}if(E===S.length)return t(f,v),It&&qs(f,E),w;if(v===null){for(;E<S.length;E++)v=h(f,S[E],M),v!==null&&(m=s(v,m,E),b===null?w=v:b.sibling=v,b=v);return It&&qs(f,E),w}for(v=i(f,v);E<S.length;E++)P=p(v,f,E,S[E],M),P!==null&&(n&&P.alternate!==null&&v.delete(P.key===null?E:P.key),m=s(P,m,E),b===null?w=P:b.sibling=P,b=P);return n&&v.forEach(function(I){return e(f,I)}),It&&qs(f,E),w}function g(f,m,S,M){var w=za(S);if(typeof w!="function")throw Error(ue(150));if(S=w.call(S),S==null)throw Error(ue(151));for(var b=w=null,v=m,E=m=0,P=null,R=S.next();v!==null&&!R.done;E++,R=S.next()){v.index>E?(P=v,v=null):P=v.sibling;var I=d(f,v,R.value,M);if(I===null){v===null&&(v=P);break}n&&v&&I.alternate===null&&e(f,v),m=s(I,m,E),b===null?w=I:b.sibling=I,b=I,v=P}if(R.done)return t(f,v),It&&qs(f,E),w;if(v===null){for(;!R.done;E++,R=S.next())R=h(f,R.value,M),R!==null&&(m=s(R,m,E),b===null?w=R:b.sibling=R,b=R);return It&&qs(f,E),w}for(v=i(f,v);!R.done;E++,R=S.next())R=p(v,f,E,R.value,M),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?E:R.key),m=s(R,m,E),b===null?w=R:b.sibling=R,b=R);return n&&v.forEach(function(k){return e(f,k)}),It&&qs(f,E),w}function _(f,m,S,M){if(typeof S=="object"&&S!==null&&S.type===zo&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case xc:e:{for(var w=S.key,b=m;b!==null;){if(b.key===w){if(w=S.type,w===zo){if(b.tag===7){t(f,b.sibling),m=r(b,S.props.children),m.return=f,f=m;break e}}else if(b.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===rs&&__(w)===b.type){t(f,b.sibling),m=r(b,S.props),m.ref=ja(f,b,S),m.return=f,f=m;break e}t(f,b);break}else e(f,b);b=b.sibling}S.type===zo?(m=no(S.props.children,f.mode,M,S.key),m.return=f,f=m):(M=gu(S.type,S.key,S.props,null,f.mode,M),M.ref=ja(f,m,S),M.return=f,f=M)}return o(f);case Bo:e:{for(b=S.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){t(f,m.sibling),m=r(m,S.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=gf(S,f.mode,M),m.return=f,f=m}return o(f);case rs:return b=S._init,_(f,m,b(S._payload),M)}if(tl(S))return x(f,m,S,M);if(za(S))return g(f,m,S,M);Pc(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,S),m.return=f,f=m):(t(f,m),m=mf(S,f.mode,M),m.return=f,f=m),o(f)):t(f,m)}return _}var ma=Ax(!0),Rx=Ax(!1),Hu=Us(null),Gu=null,qo=null,xm=null;function ym(){xm=qo=Gu=null}function Sm(n){var e=Hu.current;Lt(Hu),n._currentValue=e}function Nh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ra(n,e){Gu=n,xm=qo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Kn=!0),n.firstContext=null)}function Ii(n){var e=n._currentValue;if(xm!==n)if(n={context:n,memoizedValue:e,next:null},qo===null){if(Gu===null)throw Error(ue(308));qo=n,Gu.dependencies={lanes:0,firstContext:n}}else qo=qo.next=n;return e}var Qs=null;function Mm(n){Qs===null?Qs=[n]:Qs.push(n)}function Cx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Mm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Gr(n,i)}function Gr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var ss=!1;function Em(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Px(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Fr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ys(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Gr(n,t)}return r=i.interleaved,r===null?(e.next=e,Mm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Gr(n,t)}function uu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,lm(n,t)}}function v_(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Vu(n,e,t,i){var r=n.updateQueue;ss=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=n,g=a;switch(d=e,p=t,g.tag){case 1:if(x=g.payload,typeof x=="function"){h=x.call(p,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=g.payload,d=typeof x=="function"?x.call(p,h,d):x,d==null)break e;h=Vt({},h,d);break e;case 2:ss=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ho|=o,n.lanes=o,n.memoizedState=h}}function x_(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ue(191,r));r.call(i)}}}var ic={},gr=Us(ic),Ll=Us(ic),Dl=Us(ic);function Js(n){if(n===ic)throw Error(ue(174));return n}function wm(n,e){switch(Pt(Dl,e),Pt(Ll,n),Pt(gr,ic),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:dh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=dh(e,n)}Lt(gr),Pt(gr,e)}function ga(){Lt(gr),Lt(Ll),Lt(Dl)}function Nx(n){Js(Dl.current);var e=Js(gr.current),t=dh(e,n.type);e!==t&&(Pt(Ll,n),Pt(gr,t))}function Tm(n){Ll.current===n&&(Lt(gr),Lt(Ll))}var kt=Us(0);function Wu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var cf=[];function bm(){for(var n=0;n<cf.length;n++)cf[n]._workInProgressVersionPrimary=null;cf.length=0}var du=Xr.ReactCurrentDispatcher,uf=Xr.ReactCurrentBatchConfig,fo=0,Gt=null,un=null,gn=null,ju=!1,hl=!1,Il=0,fE=0;function An(){throw Error(ue(321))}function Am(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Zi(n[t],e[t]))return!1;return!0}function Rm(n,e,t,i,r,s){if(fo=s,Gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,du.current=n===null||n.memoizedState===null?gE:_E,n=t(i,r),hl){s=0;do{if(hl=!1,Il=0,25<=s)throw Error(ue(301));s+=1,gn=un=null,e.updateQueue=null,du.current=vE,n=t(i,r)}while(hl)}if(du.current=Xu,e=un!==null&&un.next!==null,fo=0,gn=un=Gt=null,ju=!1,e)throw Error(ue(300));return n}function Cm(){var n=Il!==0;return Il=0,n}function sr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Gt.memoizedState=gn=n:gn=gn.next=n,gn}function Ui(){if(un===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var e=gn===null?Gt.memoizedState:gn.next;if(e!==null)gn=e,un=n;else{if(n===null)throw Error(ue(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},gn===null?Gt.memoizedState=gn=n:gn=gn.next=n}return gn}function Ul(n,e){return typeof e=="function"?e(n):e}function df(n){var e=Ui(),t=e.queue;if(t===null)throw Error(ue(311));t.lastRenderedReducer=n;var i=un,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((fo&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Gt.lanes|=u,ho|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Zi(i,e.memoizedState)||(Kn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Gt.lanes|=s,ho|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ff(n){var e=Ui(),t=e.queue;if(t===null)throw Error(ue(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Zi(s,e.memoizedState)||(Kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Lx(){}function Dx(n,e){var t=Gt,i=Ui(),r=e(),s=!Zi(i.memoizedState,r);if(s&&(i.memoizedState=r,Kn=!0),i=i.queue,Pm(Ox.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||gn!==null&&gn.memoizedState.tag&1){if(t.flags|=2048,Ol(9,Ux.bind(null,t,i,r,e),void 0,null),_n===null)throw Error(ue(349));fo&30||Ix(t,e,r)}return r}function Ix(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Gt.updateQueue,e===null?(e={lastEffect:null,stores:null},Gt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ux(n,e,t,i){e.value=t,e.getSnapshot=i,Fx(e)&&kx(n)}function Ox(n,e,t){return t(function(){Fx(e)&&kx(n)})}function Fx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Zi(n,t)}catch{return!0}}function kx(n){var e=Gr(n,1);e!==null&&Ki(e,n,1,-1)}function y_(n){var e=sr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ul,lastRenderedState:n},e.queue=n,n=n.dispatch=mE.bind(null,Gt,n),[e.memoizedState,n]}function Ol(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Gt.updateQueue,e===null?(e={lastEffect:null,stores:null},Gt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Bx(){return Ui().memoizedState}function fu(n,e,t,i){var r=sr();Gt.flags|=n,r.memoizedState=Ol(1|e,t,void 0,i===void 0?null:i)}function Md(n,e,t,i){var r=Ui();i=i===void 0?null:i;var s=void 0;if(un!==null){var o=un.memoizedState;if(s=o.destroy,i!==null&&Am(i,o.deps)){r.memoizedState=Ol(e,t,s,i);return}}Gt.flags|=n,r.memoizedState=Ol(1|e,t,s,i)}function S_(n,e){return fu(8390656,8,n,e)}function Pm(n,e){return Md(2048,8,n,e)}function zx(n,e){return Md(4,2,n,e)}function Hx(n,e){return Md(4,4,n,e)}function Gx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Vx(n,e,t){return t=t!=null?t.concat([n]):null,Md(4,4,Gx.bind(null,e,n),t)}function Nm(){}function Wx(n,e){var t=Ui();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Am(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function jx(n,e){var t=Ui();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Am(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Xx(n,e,t){return fo&21?(Zi(t,e)||(t=Zv(),Gt.lanes|=t,ho|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=t)}function hE(n,e){var t=St;St=t!==0&&4>t?t:4,n(!0);var i=uf.transition;uf.transition={};try{n(!1),e()}finally{St=t,uf.transition=i}}function Yx(){return Ui().memoizedState}function pE(n,e,t){var i=Ms(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},qx(n))$x(e,t);else if(t=Cx(n,e,t,i),t!==null){var r=Hn();Ki(t,n,i,r),Kx(t,e,i)}}function mE(n,e,t){var i=Ms(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(qx(n))$x(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Zi(a,o)){var l=e.interleaved;l===null?(r.next=r,Mm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Cx(n,e,r,i),t!==null&&(r=Hn(),Ki(t,n,i,r),Kx(t,e,i))}}function qx(n){var e=n.alternate;return n===Gt||e!==null&&e===Gt}function $x(n,e){hl=ju=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Kx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,lm(n,t)}}var Xu={readContext:Ii,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},gE={readContext:Ii,useCallback:function(n,e){return sr().memoizedState=[n,e===void 0?null:e],n},useContext:Ii,useEffect:S_,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,fu(4194308,4,Gx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return fu(4194308,4,n,e)},useInsertionEffect:function(n,e){return fu(4,2,n,e)},useMemo:function(n,e){var t=sr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=sr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=pE.bind(null,Gt,n),[i.memoizedState,n]},useRef:function(n){var e=sr();return n={current:n},e.memoizedState=n},useState:y_,useDebugValue:Nm,useDeferredValue:function(n){return sr().memoizedState=n},useTransition:function(){var n=y_(!1),e=n[0];return n=hE.bind(null,n[1]),sr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Gt,r=sr();if(It){if(t===void 0)throw Error(ue(407));t=t()}else{if(t=e(),_n===null)throw Error(ue(349));fo&30||Ix(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,S_(Ox.bind(null,i,s,n),[n]),i.flags|=2048,Ol(9,Ux.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=sr(),e=_n.identifierPrefix;if(It){var t=Ur,i=Ir;t=(i&~(1<<32-$i(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Il++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=fE++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},_E={readContext:Ii,useCallback:Wx,useContext:Ii,useEffect:Pm,useImperativeHandle:Vx,useInsertionEffect:zx,useLayoutEffect:Hx,useMemo:jx,useReducer:df,useRef:Bx,useState:function(){return df(Ul)},useDebugValue:Nm,useDeferredValue:function(n){var e=Ui();return Xx(e,un.memoizedState,n)},useTransition:function(){var n=df(Ul)[0],e=Ui().memoizedState;return[n,e]},useMutableSource:Lx,useSyncExternalStore:Dx,useId:Yx,unstable_isNewReconciler:!1},vE={readContext:Ii,useCallback:Wx,useContext:Ii,useEffect:Pm,useImperativeHandle:Vx,useInsertionEffect:zx,useLayoutEffect:Hx,useMemo:jx,useReducer:ff,useRef:Bx,useState:function(){return ff(Ul)},useDebugValue:Nm,useDeferredValue:function(n){var e=Ui();return un===null?e.memoizedState=n:Xx(e,un.memoizedState,n)},useTransition:function(){var n=ff(Ul)[0],e=Ui().memoizedState;return[n,e]},useMutableSource:Lx,useSyncExternalStore:Dx,useId:Yx,unstable_isNewReconciler:!1};function Wi(n,e){if(n&&n.defaultProps){e=Vt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Lh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Vt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ed={isMounted:function(n){return(n=n._reactInternals)?xo(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=Ms(n),s=Fr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ys(n,s,r),e!==null&&(Ki(e,n,r,i),uu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=Ms(n),s=Fr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ys(n,s,r),e!==null&&(Ki(e,n,r,i),uu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Hn(),i=Ms(n),r=Fr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ys(n,r,i),e!==null&&(Ki(e,n,i,t),uu(e,n,i))}};function M_(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Rl(t,i)||!Rl(r,s):!0}function Zx(n,e,t){var i=!1,r=As,s=e.contextType;return typeof s=="object"&&s!==null?s=Ii(s):(r=Jn(e)?co:On.current,i=e.contextTypes,s=(i=i!=null)?ha(n,r):As),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ed,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function E_(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ed.enqueueReplaceState(e,e.state,null)}function Dh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Em(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ii(s):(s=Jn(e)?co:On.current,r.context=ha(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Lh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ed.enqueueReplaceState(r,r.state,null),Vu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function _a(n,e){try{var t="",i=e;do t+=XM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function hf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Ih(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var xE=typeof WeakMap=="function"?WeakMap:Map;function Qx(n,e,t){t=Fr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){qu||(qu=!0,Wh=i),Ih(n,e)},t}function Jx(n,e,t){t=Fr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Ih(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Ih(n,e),typeof i!="function"&&(Ss===null?Ss=new Set([this]):Ss.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function w_(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new xE;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=DE.bind(null,n,e,t),e.then(n,n))}function T_(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function b_(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Fr(-1,1),e.tag=2,ys(t,e,1))),t.lanes|=1),n)}var yE=Xr.ReactCurrentOwner,Kn=!1;function zn(n,e,t,i){e.child=n===null?Rx(e,null,t,i):ma(e,n.child,t,i)}function A_(n,e,t,i,r){t=t.render;var s=e.ref;return ra(e,r),i=Rm(n,e,t,i,s,r),t=Cm(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Vr(n,e,r)):(It&&t&&gm(e),e.flags|=1,zn(n,e,i,r),e.child)}function R_(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Bm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,ey(n,e,s,i,r)):(n=gu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Rl,t(o,i)&&n.ref===e.ref)return Vr(n,e,r)}return e.flags|=1,n=Es(s,i),n.ref=e.ref,n.return=e,e.child=n}function ey(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Rl(s,i)&&n.ref===e.ref)if(Kn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Kn=!0);else return e.lanes=n.lanes,Vr(n,e,r)}return Uh(n,e,t,i,r)}function ty(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pt(Ko,ui),ui|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Pt(Ko,ui),ui|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Pt(Ko,ui),ui|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Pt(Ko,ui),ui|=i;return zn(n,e,r,t),e.child}function ny(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Uh(n,e,t,i,r){var s=Jn(t)?co:On.current;return s=ha(e,s),ra(e,r),t=Rm(n,e,t,i,s,r),i=Cm(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Vr(n,e,r)):(It&&i&&gm(e),e.flags|=1,zn(n,e,t,r),e.child)}function C_(n,e,t,i,r){if(Jn(t)){var s=!0;ku(e)}else s=!1;if(ra(e,r),e.stateNode===null)hu(n,e),Zx(e,t,i),Dh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ii(c):(c=Jn(t)?co:On.current,c=ha(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&E_(e,o,i,c),ss=!1;var d=e.memoizedState;o.state=d,Vu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Qn.current||ss?(typeof u=="function"&&(Lh(e,t,u,i),l=e.memoizedState),(a=ss||M_(e,t,a,i,d,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Px(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Wi(e.type,a),o.props=c,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ii(l):(l=Jn(t)?co:On.current,l=ha(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&E_(e,o,i,l),ss=!1,d=e.memoizedState,o.state=d,Vu(e,i,o,r);var x=e.memoizedState;a!==h||d!==x||Qn.current||ss?(typeof p=="function"&&(Lh(e,t,p,i),x=e.memoizedState),(c=ss||M_(e,t,c,i,d,x,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,x,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,x,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),o.props=i,o.state=x,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Oh(n,e,t,i,s,r)}function Oh(n,e,t,i,r,s){ny(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&p_(e,t,!1),Vr(n,e,s);i=e.stateNode,yE.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ma(e,n.child,null,s),e.child=ma(e,null,a,s)):zn(n,e,a,s),e.memoizedState=i.state,r&&p_(e,t,!0),e.child}function iy(n){var e=n.stateNode;e.pendingContext?h_(n,e.pendingContext,e.pendingContext!==e.context):e.context&&h_(n,e.context,!1),wm(n,e.containerInfo)}function P_(n,e,t,i,r){return pa(),vm(r),e.flags|=256,zn(n,e,t,i),e.child}var Fh={dehydrated:null,treeContext:null,retryLane:0};function kh(n){return{baseLanes:n,cachePool:null,transitions:null}}function ry(n,e,t){var i=e.pendingProps,r=kt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Pt(kt,r&1),n===null)return Ph(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=bd(o,i,0,null),n=no(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=kh(t),e.memoizedState=Fh,n):Lm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return SE(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Es(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Es(a,s):(s=no(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?kh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Fh,i}return s=n.child,n=s.sibling,i=Es(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Lm(n,e){return e=bd({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Nc(n,e,t,i){return i!==null&&vm(i),ma(e,n.child,null,t),n=Lm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function SE(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=hf(Error(ue(422))),Nc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=bd({mode:"visible",children:i.children},r,0,null),s=no(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ma(e,n.child,null,o),e.child.memoizedState=kh(o),e.memoizedState=Fh,s);if(!(e.mode&1))return Nc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ue(419)),i=hf(s,i,void 0),Nc(n,e,o,i)}if(a=(o&n.childLanes)!==0,Kn||a){if(i=_n,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Gr(n,r),Ki(i,n,r,-1))}return km(),i=hf(Error(ue(421))),Nc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=IE.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,pi=xs(r.nextSibling),_i=e,It=!0,Xi=null,n!==null&&(Ai[Ri++]=Ir,Ai[Ri++]=Ur,Ai[Ri++]=uo,Ir=n.id,Ur=n.overflow,uo=e),e=Lm(e,i.children),e.flags|=4096,e)}function N_(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Nh(n.return,e,t)}function pf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function sy(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(zn(n,e,i.children,t),i=kt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&N_(n,t,e);else if(n.tag===19)N_(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Pt(kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Wu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),pf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Wu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}pf(e,!0,t,null,s);break;case"together":pf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function hu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Vr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ho|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ue(153));if(e.child!==null){for(n=e.child,t=Es(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Es(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ME(n,e,t){switch(e.tag){case 3:iy(e),pa();break;case 5:Nx(e);break;case 1:Jn(e.type)&&ku(e);break;case 4:wm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Pt(Hu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Pt(kt,kt.current&1),e.flags|=128,null):t&e.child.childLanes?ry(n,e,t):(Pt(kt,kt.current&1),n=Vr(n,e,t),n!==null?n.sibling:null);Pt(kt,kt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return sy(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Pt(kt,kt.current),i)break;return null;case 22:case 23:return e.lanes=0,ty(n,e,t)}return Vr(n,e,t)}var oy,Bh,ay,ly;oy=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Bh=function(){};ay=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Js(gr.current);var s=null;switch(t){case"input":r=ah(n,r),i=ah(n,i),s=[];break;case"select":r=Vt({},r,{value:void 0}),i=Vt({},i,{value:void 0}),s=[];break;case"textarea":r=uh(n,r),i=uh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ou)}fh(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Sl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Sl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Nt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};ly=function(n,e,t,i){t!==i&&(e.flags|=4)};function Xa(n,e){if(!It)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Rn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function EE(n,e,t){var i=e.pendingProps;switch(_m(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(e),null;case 1:return Jn(e.type)&&Fu(),Rn(e),null;case 3:return i=e.stateNode,ga(),Lt(Qn),Lt(On),bm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Cc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Xi!==null&&(Yh(Xi),Xi=null))),Bh(n,e),Rn(e),null;case 5:Tm(e);var r=Js(Dl.current);if(t=e.type,n!==null&&e.stateNode!=null)ay(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ue(166));return Rn(e),null}if(n=Js(gr.current),Cc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[cr]=e,i[Nl]=s,n=(e.mode&1)!==0,t){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<il.length;r++)Nt(il[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":zg(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":Gg(i,s),Nt("invalid",i)}fh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Rc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Rc(i.textContent,a,n),r=["children",""+a]):Sl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(t){case"input":yc(i),Hg(i,s,!0);break;case"textarea":yc(i),Vg(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ou)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ov(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[cr]=e,n[Nl]=i,oy(n,e,!1,!1),e.stateNode=n;e:{switch(o=hh(t,i),t){case"dialog":Nt("cancel",n),Nt("close",n),r=i;break;case"iframe":case"object":case"embed":Nt("load",n),r=i;break;case"video":case"audio":for(r=0;r<il.length;r++)Nt(il[r],n);r=i;break;case"source":Nt("error",n),r=i;break;case"img":case"image":case"link":Nt("error",n),Nt("load",n),r=i;break;case"details":Nt("toggle",n),r=i;break;case"input":zg(n,i),r=ah(n,i),Nt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Vt({},i,{value:void 0}),Nt("invalid",n);break;case"textarea":Gg(n,i),r=uh(n,i),Nt("invalid",n);break;default:r=i}fh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Bv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Fv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ml(n,l):typeof l=="number"&&Ml(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Sl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",n):l!=null&&nm(n,s,l,o))}switch(t){case"input":yc(n),Hg(n,i,!1);break;case"textarea":yc(n),Vg(n);break;case"option":i.value!=null&&n.setAttribute("value",""+bs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ea(n,!!i.multiple,s,!1):i.defaultValue!=null&&ea(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ou)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Rn(e),null;case 6:if(n&&e.stateNode!=null)ly(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ue(166));if(t=Js(Dl.current),Js(gr.current),Cc(e)){if(i=e.stateNode,t=e.memoizedProps,i[cr]=e,(s=i.nodeValue!==t)&&(n=_i,n!==null))switch(n.tag){case 3:Rc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Rc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[cr]=e,e.stateNode=i}return Rn(e),null;case 13:if(Lt(kt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(It&&pi!==null&&e.mode&1&&!(e.flags&128))bx(),pa(),e.flags|=98560,s=!1;else if(s=Cc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ue(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ue(317));s[cr]=e}else pa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Rn(e),s=!1}else Xi!==null&&(Yh(Xi),Xi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||kt.current&1?dn===0&&(dn=3):km())),e.updateQueue!==null&&(e.flags|=4),Rn(e),null);case 4:return ga(),Bh(n,e),n===null&&Cl(e.stateNode.containerInfo),Rn(e),null;case 10:return Sm(e.type._context),Rn(e),null;case 17:return Jn(e.type)&&Fu(),Rn(e),null;case 19:if(Lt(kt),s=e.memoizedState,s===null)return Rn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Xa(s,!1);else{if(dn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Wu(n),o!==null){for(e.flags|=128,Xa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Pt(kt,kt.current&1|2),e.child}n=n.sibling}s.tail!==null&&en()>va&&(e.flags|=128,i=!0,Xa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Wu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Xa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return Rn(e),null}else 2*en()-s.renderingStartTime>va&&t!==1073741824&&(e.flags|=128,i=!0,Xa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=en(),e.sibling=null,t=kt.current,Pt(kt,i?t&1|2:t&1),e):(Rn(e),null);case 22:case 23:return Fm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ui&1073741824&&(Rn(e),e.subtreeFlags&6&&(e.flags|=8192)):Rn(e),null;case 24:return null;case 25:return null}throw Error(ue(156,e.tag))}function wE(n,e){switch(_m(e),e.tag){case 1:return Jn(e.type)&&Fu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ga(),Lt(Qn),Lt(On),bm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Tm(e),null;case 13:if(Lt(kt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ue(340));pa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Lt(kt),null;case 4:return ga(),null;case 10:return Sm(e.type._context),null;case 22:case 23:return Fm(),null;case 24:return null;default:return null}}var Lc=!1,Ln=!1,TE=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function $o(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Yt(n,e,i)}else t.current=null}function zh(n,e,t){try{t()}catch(i){Yt(n,e,i)}}var L_=!1;function bE(n,e){if(Eh=Du,n=hx(),mm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(wh={focusedElem:n,selectionRange:t},Du=!1,Ce=e;Ce!==null;)if(e=Ce,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ce=n;else for(;Ce!==null;){e=Ce;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var g=x.memoizedProps,_=x.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?g:Wi(e.type,g),_);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ue(163))}}catch(M){Yt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}return x=L_,L_=!1,x}function pl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&zh(e,t,s)}r=r.next}while(r!==i)}}function wd(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Hh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function cy(n){var e=n.alternate;e!==null&&(n.alternate=null,cy(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[cr],delete e[Nl],delete e[Ah],delete e[lE],delete e[cE])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function uy(n){return n.tag===5||n.tag===3||n.tag===4}function D_(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||uy(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ou));else if(i!==4&&(n=n.child,n!==null))for(Gh(n,e,t),n=n.sibling;n!==null;)Gh(n,e,t),n=n.sibling}function Vh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Vh(n,e,t),n=n.sibling;n!==null;)Vh(n,e,t),n=n.sibling}var xn=null,ji=!1;function Qr(n,e,t){for(t=t.child;t!==null;)dy(n,e,t),t=t.sibling}function dy(n,e,t){if(mr&&typeof mr.onCommitFiberUnmount=="function")try{mr.onCommitFiberUnmount(gd,t)}catch{}switch(t.tag){case 5:Ln||$o(t,e);case 6:var i=xn,r=ji;xn=null,Qr(n,e,t),xn=i,ji=r,xn!==null&&(ji?(n=xn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):xn.removeChild(t.stateNode));break;case 18:xn!==null&&(ji?(n=xn,t=t.stateNode,n.nodeType===8?af(n.parentNode,t):n.nodeType===1&&af(n,t),bl(n)):af(xn,t.stateNode));break;case 4:i=xn,r=ji,xn=t.stateNode.containerInfo,ji=!0,Qr(n,e,t),xn=i,ji=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&zh(t,e,o),r=r.next}while(r!==i)}Qr(n,e,t);break;case 1:if(!Ln&&($o(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Yt(t,e,a)}Qr(n,e,t);break;case 21:Qr(n,e,t);break;case 22:t.mode&1?(Ln=(i=Ln)||t.memoizedState!==null,Qr(n,e,t),Ln=i):Qr(n,e,t);break;default:Qr(n,e,t)}}function I_(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new TE),e.forEach(function(i){var r=UE.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function zi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:xn=a.stateNode,ji=!1;break e;case 3:xn=a.stateNode.containerInfo,ji=!0;break e;case 4:xn=a.stateNode.containerInfo,ji=!0;break e}a=a.return}if(xn===null)throw Error(ue(160));dy(s,o,r),xn=null,ji=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Yt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)fy(e,n),e=e.sibling}function fy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(zi(e,n),nr(n),i&4){try{pl(3,n,n.return),wd(3,n)}catch(g){Yt(n,n.return,g)}try{pl(5,n,n.return)}catch(g){Yt(n,n.return,g)}}break;case 1:zi(e,n),nr(n),i&512&&t!==null&&$o(t,t.return);break;case 5:if(zi(e,n),nr(n),i&512&&t!==null&&$o(t,t.return),n.flags&32){var r=n.stateNode;try{Ml(r,"")}catch(g){Yt(n,n.return,g)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Iv(r,s),hh(a,o);var c=hh(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?Bv(r,h):u==="dangerouslySetInnerHTML"?Fv(r,h):u==="children"?Ml(r,h):nm(r,u,h,c)}switch(a){case"input":lh(r,s);break;case"textarea":Uv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ea(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?ea(r,!!s.multiple,s.defaultValue,!0):ea(r,!!s.multiple,s.multiple?[]:"",!1))}r[Nl]=s}catch(g){Yt(n,n.return,g)}}break;case 6:if(zi(e,n),nr(n),i&4){if(n.stateNode===null)throw Error(ue(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(g){Yt(n,n.return,g)}}break;case 3:if(zi(e,n),nr(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{bl(e.containerInfo)}catch(g){Yt(n,n.return,g)}break;case 4:zi(e,n),nr(n);break;case 13:zi(e,n),nr(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Um=en())),i&4&&I_(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Ln=(c=Ln)||u,zi(e,n),Ln=c):zi(e,n),nr(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ce=n,u=n.child;u!==null;){for(h=Ce=u;Ce!==null;){switch(d=Ce,p=d.child,d.tag){case 0:case 11:case 14:case 15:pl(4,d,d.return);break;case 1:$o(d,d.return);var x=d.stateNode;if(typeof x.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(g){Yt(i,t,g)}}break;case 5:$o(d,d.return);break;case 22:if(d.memoizedState!==null){O_(h);continue}}p!==null?(p.return=d,Ce=p):O_(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=kv("display",o))}catch(g){Yt(n,n.return,g)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(g){Yt(n,n.return,g)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:zi(e,n),nr(n),i&4&&I_(n);break;case 21:break;default:zi(e,n),nr(n)}}function nr(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(uy(t)){var i=t;break e}t=t.return}throw Error(ue(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ml(r,""),i.flags&=-33);var s=D_(n);Vh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=D_(n);Gh(n,a,o);break;default:throw Error(ue(161))}}catch(l){Yt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function AE(n,e,t){Ce=n,hy(n)}function hy(n,e,t){for(var i=(n.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Lc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Ln;a=Lc;var c=Ln;if(Lc=o,(Ln=l)&&!c)for(Ce=r;Ce!==null;)o=Ce,l=o.child,o.tag===22&&o.memoizedState!==null?F_(r):l!==null?(l.return=o,Ce=l):F_(r);for(;s!==null;)Ce=s,hy(s),s=s.sibling;Ce=r,Lc=a,Ln=c}U_(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):U_(n)}}function U_(n){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||wd(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Wi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&x_(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}x_(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&bl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ue(163))}Ln||e.flags&512&&Hh(e)}catch(d){Yt(e,e.return,d)}}if(e===n){Ce=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}}function O_(n){for(;Ce!==null;){var e=Ce;if(e===n){Ce=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ce=t;break}Ce=e.return}}function F_(n){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{wd(4,e)}catch(l){Yt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Yt(e,r,l)}}var s=e.return;try{Hh(e)}catch(l){Yt(e,s,l)}break;case 5:var o=e.return;try{Hh(e)}catch(l){Yt(e,o,l)}}}catch(l){Yt(e,e.return,l)}if(e===n){Ce=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ce=a;break}Ce=e.return}}var RE=Math.ceil,Yu=Xr.ReactCurrentDispatcher,Dm=Xr.ReactCurrentOwner,Di=Xr.ReactCurrentBatchConfig,ut=0,_n=null,on=null,Mn=0,ui=0,Ko=Us(0),dn=0,Fl=null,ho=0,Td=0,Im=0,ml=null,qn=null,Um=0,va=1/0,Rr=null,qu=!1,Wh=null,Ss=null,Dc=!1,us=null,$u=0,gl=0,jh=null,pu=-1,mu=0;function Hn(){return ut&6?en():pu!==-1?pu:pu=en()}function Ms(n){return n.mode&1?ut&2&&Mn!==0?Mn&-Mn:dE.transition!==null?(mu===0&&(mu=Zv()),mu):(n=St,n!==0||(n=window.event,n=n===void 0?16:rx(n.type)),n):1}function Ki(n,e,t,i){if(50<gl)throw gl=0,jh=null,Error(ue(185));ec(n,t,i),(!(ut&2)||n!==_n)&&(n===_n&&(!(ut&2)&&(Td|=t),dn===4&&as(n,Mn)),ei(n,i),t===1&&ut===0&&!(e.mode&1)&&(va=en()+500,Sd&&Os()))}function ei(n,e){var t=n.callbackNode;d1(n,e);var i=Lu(n,n===_n?Mn:0);if(i===0)t!==null&&Xg(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Xg(t),e===1)n.tag===0?uE(k_.bind(null,n)):Ex(k_.bind(null,n)),oE(function(){!(ut&6)&&Os()}),t=null;else{switch(Qv(i)){case 1:t=am;break;case 4:t=$v;break;case 16:t=Nu;break;case 536870912:t=Kv;break;default:t=Nu}t=Sy(t,py.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function py(n,e){if(pu=-1,mu=0,ut&6)throw Error(ue(327));var t=n.callbackNode;if(sa()&&n.callbackNode!==t)return null;var i=Lu(n,n===_n?Mn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Ku(n,i);else{e=i;var r=ut;ut|=2;var s=gy();(_n!==n||Mn!==e)&&(Rr=null,va=en()+500,to(n,e));do try{NE();break}catch(a){my(n,a)}while(!0);ym(),Yu.current=s,ut=r,on!==null?e=0:(_n=null,Mn=0,e=dn)}if(e!==0){if(e===2&&(r=vh(n),r!==0&&(i=r,e=Xh(n,r))),e===1)throw t=Fl,to(n,0),as(n,i),ei(n,en()),t;if(e===6)as(n,i);else{if(r=n.current.alternate,!(i&30)&&!CE(r)&&(e=Ku(n,i),e===2&&(s=vh(n),s!==0&&(i=s,e=Xh(n,s))),e===1))throw t=Fl,to(n,0),as(n,i),ei(n,en()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ue(345));case 2:$s(n,qn,Rr);break;case 3:if(as(n,i),(i&130023424)===i&&(e=Um+500-en(),10<e)){if(Lu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Hn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=bh($s.bind(null,n,qn,Rr),e);break}$s(n,qn,Rr);break;case 4:if(as(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-$i(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=en()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*RE(i/1960))-i,10<i){n.timeoutHandle=bh($s.bind(null,n,qn,Rr),i);break}$s(n,qn,Rr);break;case 5:$s(n,qn,Rr);break;default:throw Error(ue(329))}}}return ei(n,en()),n.callbackNode===t?py.bind(null,n):null}function Xh(n,e){var t=ml;return n.current.memoizedState.isDehydrated&&(to(n,e).flags|=256),n=Ku(n,e),n!==2&&(e=qn,qn=t,e!==null&&Yh(e)),n}function Yh(n){qn===null?qn=n:qn.push.apply(qn,n)}function CE(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Zi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function as(n,e){for(e&=~Im,e&=~Td,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-$i(e),i=1<<t;n[t]=-1,e&=~i}}function k_(n){if(ut&6)throw Error(ue(327));sa();var e=Lu(n,0);if(!(e&1))return ei(n,en()),null;var t=Ku(n,e);if(n.tag!==0&&t===2){var i=vh(n);i!==0&&(e=i,t=Xh(n,i))}if(t===1)throw t=Fl,to(n,0),as(n,e),ei(n,en()),t;if(t===6)throw Error(ue(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,$s(n,qn,Rr),ei(n,en()),null}function Om(n,e){var t=ut;ut|=1;try{return n(e)}finally{ut=t,ut===0&&(va=en()+500,Sd&&Os())}}function po(n){us!==null&&us.tag===0&&!(ut&6)&&sa();var e=ut;ut|=1;var t=Di.transition,i=St;try{if(Di.transition=null,St=1,n)return n()}finally{St=i,Di.transition=t,ut=e,!(ut&6)&&Os()}}function Fm(){ui=Ko.current,Lt(Ko)}function to(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,sE(t)),on!==null)for(t=on.return;t!==null;){var i=t;switch(_m(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Fu();break;case 3:ga(),Lt(Qn),Lt(On),bm();break;case 5:Tm(i);break;case 4:ga();break;case 13:Lt(kt);break;case 19:Lt(kt);break;case 10:Sm(i.type._context);break;case 22:case 23:Fm()}t=t.return}if(_n=n,on=n=Es(n.current,null),Mn=ui=e,dn=0,Fl=null,Im=Td=ho=0,qn=ml=null,Qs!==null){for(e=0;e<Qs.length;e++)if(t=Qs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Qs=null}return n}function my(n,e){do{var t=on;try{if(ym(),du.current=Xu,ju){for(var i=Gt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ju=!1}if(fo=0,gn=un=Gt=null,hl=!1,Il=0,Dm.current=null,t===null||t.return===null){dn=1,Fl=e,on=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Mn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=T_(o);if(p!==null){p.flags&=-257,b_(p,o,a,s,e),p.mode&1&&w_(s,c,e),e=p,l=c;var x=e.updateQueue;if(x===null){var g=new Set;g.add(l),e.updateQueue=g}else x.add(l);break e}else{if(!(e&1)){w_(s,c,e),km();break e}l=Error(ue(426))}}else if(It&&a.mode&1){var _=T_(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),b_(_,o,a,s,e),vm(_a(l,a));break e}}s=l=_a(l,a),dn!==4&&(dn=2),ml===null?ml=[s]:ml.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Qx(s,l,e);v_(s,f);break e;case 1:a=l;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Ss===null||!Ss.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Jx(s,a,e);v_(s,M);break e}}s=s.return}while(s!==null)}vy(t)}catch(w){e=w,on===t&&t!==null&&(on=t=t.return);continue}break}while(!0)}function gy(){var n=Yu.current;return Yu.current=Xu,n===null?Xu:n}function km(){(dn===0||dn===3||dn===2)&&(dn=4),_n===null||!(ho&268435455)&&!(Td&268435455)||as(_n,Mn)}function Ku(n,e){var t=ut;ut|=2;var i=gy();(_n!==n||Mn!==e)&&(Rr=null,to(n,e));do try{PE();break}catch(r){my(n,r)}while(!0);if(ym(),ut=t,Yu.current=i,on!==null)throw Error(ue(261));return _n=null,Mn=0,dn}function PE(){for(;on!==null;)_y(on)}function NE(){for(;on!==null&&!n1();)_y(on)}function _y(n){var e=yy(n.alternate,n,ui);n.memoizedProps=n.pendingProps,e===null?vy(n):on=e,Dm.current=null}function vy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=wE(t,e),t!==null){t.flags&=32767,on=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,on=null;return}}else if(t=EE(t,e,ui),t!==null){on=t;return}if(e=e.sibling,e!==null){on=e;return}on=e=n}while(e!==null);dn===0&&(dn=5)}function $s(n,e,t){var i=St,r=Di.transition;try{Di.transition=null,St=1,LE(n,e,t,i)}finally{Di.transition=r,St=i}return null}function LE(n,e,t,i){do sa();while(us!==null);if(ut&6)throw Error(ue(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ue(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(f1(n,s),n===_n&&(on=_n=null,Mn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Dc||(Dc=!0,Sy(Nu,function(){return sa(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Di.transition,Di.transition=null;var o=St;St=1;var a=ut;ut|=4,Dm.current=null,bE(n,t),fy(t,n),Q1(wh),Du=!!Eh,wh=Eh=null,n.current=t,AE(t),i1(),ut=a,St=o,Di.transition=s}else n.current=t;if(Dc&&(Dc=!1,us=n,$u=r),s=n.pendingLanes,s===0&&(Ss=null),o1(t.stateNode),ei(n,en()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(qu)throw qu=!1,n=Wh,Wh=null,n;return $u&1&&n.tag!==0&&sa(),s=n.pendingLanes,s&1?n===jh?gl++:(gl=0,jh=n):gl=0,Os(),null}function sa(){if(us!==null){var n=Qv($u),e=Di.transition,t=St;try{if(Di.transition=null,St=16>n?16:n,us===null)var i=!1;else{if(n=us,us=null,$u=0,ut&6)throw Error(ue(331));var r=ut;for(ut|=4,Ce=n.current;Ce!==null;){var s=Ce,o=s.child;if(Ce.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ce=c;Ce!==null;){var u=Ce;switch(u.tag){case 0:case 11:case 15:pl(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ce=h;else for(;Ce!==null;){u=Ce;var d=u.sibling,p=u.return;if(cy(u),u===c){Ce=null;break}if(d!==null){d.return=p,Ce=d;break}Ce=p}}}var x=s.alternate;if(x!==null){var g=x.child;if(g!==null){x.child=null;do{var _=g.sibling;g.sibling=null,g=_}while(g!==null)}}Ce=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ce=o;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:pl(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ce=f;break e}Ce=s.return}}var m=n.current;for(Ce=m;Ce!==null;){o=Ce;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Ce=S;else e:for(o=m;Ce!==null;){if(a=Ce,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:wd(9,a)}}catch(w){Yt(a,a.return,w)}if(a===o){Ce=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ce=M;break e}Ce=a.return}}if(ut=r,Os(),mr&&typeof mr.onPostCommitFiberRoot=="function")try{mr.onPostCommitFiberRoot(gd,n)}catch{}i=!0}return i}finally{St=t,Di.transition=e}}return!1}function B_(n,e,t){e=_a(t,e),e=Qx(n,e,1),n=ys(n,e,1),e=Hn(),n!==null&&(ec(n,1,e),ei(n,e))}function Yt(n,e,t){if(n.tag===3)B_(n,n,t);else for(;e!==null;){if(e.tag===3){B_(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ss===null||!Ss.has(i))){n=_a(t,n),n=Jx(e,n,1),e=ys(e,n,1),n=Hn(),e!==null&&(ec(e,1,n),ei(e,n));break}}e=e.return}}function DE(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Hn(),n.pingedLanes|=n.suspendedLanes&t,_n===n&&(Mn&t)===t&&(dn===4||dn===3&&(Mn&130023424)===Mn&&500>en()-Um?to(n,0):Im|=t),ei(n,e)}function xy(n,e){e===0&&(n.mode&1?(e=Ec,Ec<<=1,!(Ec&130023424)&&(Ec=4194304)):e=1);var t=Hn();n=Gr(n,e),n!==null&&(ec(n,e,t),ei(n,t))}function IE(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),xy(n,t)}function UE(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ue(314))}i!==null&&i.delete(e),xy(n,t)}var yy;yy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Qn.current)Kn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Kn=!1,ME(n,e,t);Kn=!!(n.flags&131072)}else Kn=!1,It&&e.flags&1048576&&wx(e,zu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;hu(n,e),n=e.pendingProps;var r=ha(e,On.current);ra(e,t),r=Rm(null,e,i,n,r,t);var s=Cm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Jn(i)?(s=!0,ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Em(e),r.updater=Ed,e.stateNode=r,r._reactInternals=e,Dh(e,i,n,t),e=Oh(null,e,i,!0,s,t)):(e.tag=0,It&&s&&gm(e),zn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(hu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=FE(i),n=Wi(i,n),r){case 0:e=Uh(null,e,i,n,t);break e;case 1:e=C_(null,e,i,n,t);break e;case 11:e=A_(null,e,i,n,t);break e;case 14:e=R_(null,e,i,Wi(i.type,n),t);break e}throw Error(ue(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),Uh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),C_(n,e,i,r,t);case 3:e:{if(iy(e),n===null)throw Error(ue(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Px(n,e),Vu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=_a(Error(ue(423)),e),e=P_(n,e,i,t,r);break e}else if(i!==r){r=_a(Error(ue(424)),e),e=P_(n,e,i,t,r);break e}else for(pi=xs(e.stateNode.containerInfo.firstChild),_i=e,It=!0,Xi=null,t=Rx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(pa(),i===r){e=Vr(n,e,t);break e}zn(n,e,i,t)}e=e.child}return e;case 5:return Nx(e),n===null&&Ph(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Th(i,r)?o=null:s!==null&&Th(i,s)&&(e.flags|=32),ny(n,e),zn(n,e,o,t),e.child;case 6:return n===null&&Ph(e),null;case 13:return ry(n,e,t);case 4:return wm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ma(e,null,i,t):zn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),A_(n,e,i,r,t);case 7:return zn(n,e,e.pendingProps,t),e.child;case 8:return zn(n,e,e.pendingProps.children,t),e.child;case 12:return zn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Pt(Hu,i._currentValue),i._currentValue=o,s!==null)if(Zi(s.value,o)){if(s.children===r.children&&!Qn.current){e=Vr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Fr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Nh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ue(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Nh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}zn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ra(e,t),r=Ii(r),i=i(r),e.flags|=1,zn(n,e,i,t),e.child;case 14:return i=e.type,r=Wi(i,e.pendingProps),r=Wi(i.type,r),R_(n,e,i,r,t);case 15:return ey(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Wi(i,r),hu(n,e),e.tag=1,Jn(i)?(n=!0,ku(e)):n=!1,ra(e,t),Zx(e,i,r),Dh(e,i,r,t),Oh(null,e,i,!0,n,t);case 19:return sy(n,e,t);case 22:return ty(n,e,t)}throw Error(ue(156,e.tag))};function Sy(n,e){return qv(n,e)}function OE(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(n,e,t,i){return new OE(n,e,t,i)}function Bm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function FE(n){if(typeof n=="function")return Bm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===rm)return 11;if(n===sm)return 14}return 2}function Es(n,e){var t=n.alternate;return t===null?(t=Pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function gu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Bm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case zo:return no(t.children,r,s,e);case im:o=8,r|=8;break;case ih:return n=Pi(12,t,e,r|2),n.elementType=ih,n.lanes=s,n;case rh:return n=Pi(13,t,e,r),n.elementType=rh,n.lanes=s,n;case sh:return n=Pi(19,t,e,r),n.elementType=sh,n.lanes=s,n;case Nv:return bd(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Cv:o=10;break e;case Pv:o=9;break e;case rm:o=11;break e;case sm:o=14;break e;case rs:o=16,i=null;break e}throw Error(ue(130,n==null?n:typeof n,""))}return e=Pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function no(n,e,t,i){return n=Pi(7,n,i,e),n.lanes=t,n}function bd(n,e,t,i){return n=Pi(22,n,i,e),n.elementType=Nv,n.lanes=t,n.stateNode={isHidden:!1},n}function mf(n,e,t){return n=Pi(6,n,null,e),n.lanes=t,n}function gf(n,e,t){return e=Pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function kE(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$d(0),this.expirationTimes=$d(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$d(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function zm(n,e,t,i,r,s,o,a,l){return n=new kE(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Em(s),n}function BE(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Bo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function My(n){if(!n)return As;n=n._reactInternals;e:{if(xo(n)!==n||n.tag!==1)throw Error(ue(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Jn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ue(171))}if(n.tag===1){var t=n.type;if(Jn(t))return Mx(n,t,e)}return e}function Ey(n,e,t,i,r,s,o,a,l){return n=zm(t,i,!0,n,r,s,o,a,l),n.context=My(null),t=n.current,i=Hn(),r=Ms(t),s=Fr(i,r),s.callback=e??null,ys(t,s,r),n.current.lanes=r,ec(n,r,i),ei(n,i),n}function Ad(n,e,t,i){var r=e.current,s=Hn(),o=Ms(r);return t=My(t),e.context===null?e.context=t:e.pendingContext=t,e=Fr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ys(r,e,o),n!==null&&(Ki(n,r,o,s),uu(n,r,o)),o}function Zu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function z_(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Hm(n,e){z_(n,e),(n=n.alternate)&&z_(n,e)}function zE(){return null}var wy=typeof reportError=="function"?reportError:function(n){console.error(n)};function Gm(n){this._internalRoot=n}Rd.prototype.render=Gm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ue(409));Ad(n,e,null,null)};Rd.prototype.unmount=Gm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;po(function(){Ad(null,n,null,null)}),e[Hr]=null}};function Rd(n){this._internalRoot=n}Rd.prototype.unstable_scheduleHydration=function(n){if(n){var e=tx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<os.length&&e!==0&&e<os[t].priority;t++);os.splice(t,0,n),t===0&&ix(n)}};function Vm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Cd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function H_(){}function HE(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Zu(o);s.call(c)}}var o=Ey(e,i,n,0,null,!1,!1,"",H_);return n._reactRootContainer=o,n[Hr]=o.current,Cl(n.nodeType===8?n.parentNode:n),po(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Zu(l);a.call(c)}}var l=zm(n,0,!1,null,null,!1,!1,"",H_);return n._reactRootContainer=l,n[Hr]=l.current,Cl(n.nodeType===8?n.parentNode:n),po(function(){Ad(e,l,t,i)}),l}function Pd(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Zu(o);a.call(l)}}Ad(e,o,n,r)}else o=HE(t,e,n,r,i);return Zu(o)}Jv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=nl(e.pendingLanes);t!==0&&(lm(e,t|1),ei(e,en()),!(ut&6)&&(va=en()+500,Os()))}break;case 13:po(function(){var i=Gr(n,1);if(i!==null){var r=Hn();Ki(i,n,1,r)}}),Hm(n,1)}};cm=function(n){if(n.tag===13){var e=Gr(n,134217728);if(e!==null){var t=Hn();Ki(e,n,134217728,t)}Hm(n,134217728)}};ex=function(n){if(n.tag===13){var e=Ms(n),t=Gr(n,e);if(t!==null){var i=Hn();Ki(t,n,e,i)}Hm(n,e)}};tx=function(){return St};nx=function(n,e){var t=St;try{return St=n,e()}finally{St=t}};mh=function(n,e,t){switch(e){case"input":if(lh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=yd(i);if(!r)throw Error(ue(90));Dv(i),lh(i,r)}}}break;case"textarea":Uv(n,t);break;case"select":e=t.value,e!=null&&ea(n,!!t.multiple,e,!1)}};Gv=Om;Vv=po;var GE={usingClientEntryPoint:!1,Events:[nc,Wo,yd,zv,Hv,Om]},Ya={findFiberByHostInstance:Zs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},VE={bundleType:Ya.bundleType,version:Ya.version,rendererPackageName:Ya.rendererPackageName,rendererConfig:Ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Xv(n),n===null?null:n.stateNode},findFiberByHostInstance:Ya.findFiberByHostInstance||zE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ic=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ic.isDisabled&&Ic.supportsFiber)try{gd=Ic.inject(VE),mr=Ic}catch{}}Mi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=GE;Mi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vm(e))throw Error(ue(200));return BE(n,e,null,t)};Mi.createRoot=function(n,e){if(!Vm(n))throw Error(ue(299));var t=!1,i="",r=wy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=zm(n,1,!1,null,null,t,!1,i,r),n[Hr]=e.current,Cl(n.nodeType===8?n.parentNode:n),new Gm(e)};Mi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ue(188)):(n=Object.keys(n).join(","),Error(ue(268,n)));return n=Xv(e),n=n===null?null:n.stateNode,n};Mi.flushSync=function(n){return po(n)};Mi.hydrate=function(n,e,t){if(!Cd(e))throw Error(ue(200));return Pd(null,n,e,!0,t)};Mi.hydrateRoot=function(n,e,t){if(!Vm(n))throw Error(ue(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=wy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ey(e,null,n,1,t??null,r,!1,s,o),n[Hr]=e.current,Cl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Rd(e)};Mi.render=function(n,e,t){if(!Cd(e))throw Error(ue(200));return Pd(null,n,e,!1,t)};Mi.unmountComponentAtNode=function(n){if(!Cd(n))throw Error(ue(40));return n._reactRootContainer?(po(function(){Pd(null,null,n,!1,function(){n._reactRootContainer=null,n[Hr]=null})}),!0):!1};Mi.unstable_batchedUpdates=Om;Mi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Cd(t))throw Error(ue(200));if(n==null||n._reactInternals===void 0)throw Error(ue(38));return Pd(n,e,t,!1,i)};Mi.version="18.3.1-next-f1338f8080-20240426";function Ty(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ty)}catch(n){console.error(n)}}Ty(),Tv.exports=Mi;var WE=Tv.exports,G_=WE;th.createRoot=G_.createRoot,th.hydrateRoot=G_.hydrateRoot;function Cr(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function by(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var vi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},kl={duration:.5,overwrite:!1,delay:0},Wm,En,Ut,Ni=1e8,wt=1/Ni,qh=Math.PI*2,jE=qh/4,XE=0,Ay=Math.sqrt,YE=Math.cos,qE=Math.sin,vn=function(e){return typeof e=="string"},qt=function(e){return typeof e=="function"},Wr=function(e){return typeof e=="number"},jm=function(e){return typeof e>"u"},vr=function(e){return typeof e=="object"},ti=function(e){return e!==!1},Xm=function(){return typeof window<"u"},Uc=function(e){return qt(e)||vn(e)},Ry=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},In=Array.isArray,$E=/random\([^)]+\)/g,KE=/,\s*/g,V_=/(?:-?\.?\d|\.)+/gi,Cy=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Zo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,_f=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Py=/[+-]=-?[.\d]+/,ZE=/[^,'"\[\]\s]+/gi,QE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Bt,or,$h,Ym,yi={},Qu={},Ny,Ly=function(e){return(Qu=xa(e,yi))&&oi},qm=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Bl=function(e,t){return!t&&console.warn(e)},Dy=function(e,t){return e&&(yi[e]=t)&&Qu&&(Qu[e]=t)||yi},zl=function(){return 0},JE={suppressEvents:!0,isStart:!0,kill:!1},_u={suppressEvents:!0,kill:!1},ew={suppressEvents:!0},$m={},ws=[],Kh={},Iy,di={},vf={},W_=30,vu=[],Km="",Zm=function(e){var t=e[0],i,r;if(vr(t)||qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=vu.length;r--&&!vu[r].targetTest(t););i=vu[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new nS(e[r],i)))||e.splice(r,1);return e},io=function(e){return e._gsap||Zm(Li(e))[0]._gsap},Uy=function(e,t,i){return(i=e[t])&&qt(i)?e[t]():jm(i)&&e.getAttribute&&e.getAttribute(t)||i},ni=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Ft=function(e){return Math.round(e*1e7)/1e7||0},oa=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},tw=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Ju=function(){var e=ws.length,t=ws.slice(0),i,r;for(Kh={},ws.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Qm=function(e){return!!(e._initted||e._startAt||e.add)},Oy=function(e,t,i,r){ws.length&&!En&&Ju(),e.render(t,i,!!(En&&t<0&&Qm(e))),ws.length&&!En&&Ju()},Fy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ZE).length<2?t:vn(e)?e.trim():e},ky=function(e){return e},Si=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},nw=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},xa=function(e,t){for(var i in t)e[i]=t[i];return e},j_=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=vr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},ed=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},_l=function(e){var t=e.parent||Bt,i=e.keyframes?nw(In(e.keyframes)):Si;if(ti(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},iw=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},By=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Nd=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Rs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ro=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},rw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Zh=function(e,t,i,r){return e._startAt&&(En?e._startAt.revert(_u):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},sw=function n(e){return!e||e._ts&&n(e.parent)},X_=function(e){return e._repeat?ya(e._tTime,e=e.duration()+e._rDelay)*e:0},ya=function(e,t){var i=Math.floor(e=Ft(e/t));return e&&i===e?i-1:i},td=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ld=function(e){return e._end=Ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||wt)||0))},Dd=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ft(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ld(e),i._dirty||ro(i,e)),e},zy=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=td(e.rawTime(),t),(!t._dur||rc(0,t.totalDuration(),i)-t._tTime>wt)&&t.render(i,!0)),ro(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-wt}},ur=function(e,t,i,r){return t.parent&&Rs(t),t._start=Ft((Wr(i)?i:!i&&nd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Bt?bi(e,i,t):e._time)+t._delay),t._end=Ft(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),By(e,t,"_first","_last",e._sort?"_start":0),nd(t)||(e._recent=t),r||zy(e,t),e._ts<0&&Dd(e,e._tTime),e},Hy=function(e,t){return(yi.ScrollTrigger||qm("scrollTrigger",t))&&yi.ScrollTrigger.create(t,e)},Gy=function(e,t,i,r,s){if(eg(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!En&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Iy!==fi.frame)return ws.push(e),e._lazy=[s,r],1},ow=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},nd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},aw=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&ow(e)&&!(!e._initted&&nd(e))||(e._ts<0||e._dp._ts<0)&&!nd(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=rc(0,e._tDur,t),u=ya(l,a),e._yoyo&&u&1&&(o=1-o),u!==ya(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||En||r||e._zTime===wt||!t&&e._zTime){if(!e._initted&&Gy(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?wt:0),i||(i=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Zh(e,t,i,!0),e._onUpdate&&!i&&mi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&mi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Rs(e,1),!i&&!En&&(mi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},lw=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Sa=function(e,t,i,r){var s=e._repeat,o=Ft(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ft(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Dd(e,e._tTime=e._tDur*a),e.parent&&Ld(e),i||ro(e.parent,e),e},Y_=function(e){return e instanceof $n?ro(e):Sa(e,e._dur)},cw={_start:0,endTime:zl,totalDuration:zl},bi=function n(e,t,i){var r=e.labels,s=e._recent||cw,o=e.duration()>=Ni?s.endTime(!1):e._dur,a,l,c;return vn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(In(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},vl=function(e,t,i){var r=Wr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ti(l.vars.inherit)&&l.parent;o.immediateRender=ti(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new sn(t[0],o,t[s+1])},Fs=function(e,t){return e||e===0?t(e):t},rc=function(e,t,i){return i<e?e:i>t?t:i},Dn=function(e,t){return!vn(e)||!(t=QE.exec(e))?"":t[1]},uw=function(e,t,i){return Fs(i,function(r){return rc(e,t,r)})},Qh=[].slice,Vy=function(e,t){return e&&vr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&vr(e[0]))&&!e.nodeType&&e!==or},dw=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return vn(r)&&!t||Vy(r,1)?(s=i).push.apply(s,Li(r)):i.push(r)})||i},Li=function(e,t,i){return Ut&&!t&&Ut.selector?Ut.selector(e):vn(e)&&!i&&($h||!Ma())?Qh.call((t||Ym).querySelectorAll(e),0):In(e)?dw(e,i):Vy(e)?Qh.call(e,0):e?[e]:[]},Jh=function(e){return e=Li(e)[0]||Bl("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Li(t,i.querySelectorAll?i:i===e?Bl("Invalid scope")||Ym.createElement("div"):e)}},Wy=function(e){return e.sort(function(){return .5-Math.random()})},jy=function(e){if(qt(e))return e;var t=vr(e)?e:{each:e},i=so(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,h=r;return vn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],h=r[1]),function(d,p,x){var g=(x||t).length,_=o[g],f,m,S,M,w,b,v,E,P;if(!_){if(P=t.grid==="auto"?0:(t.grid||[1,Ni])[1],!P){for(v=-Ni;v<(v=x[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(_=o[g]=[],f=l?Math.min(P,g)*u-.5:r%P,m=P===Ni?0:l?g*h/P-.5:r/P|0,v=0,E=Ni,b=0;b<g;b++)S=b%P-f,M=m-(b/P|0),_[b]=w=c?Math.abs(c==="y"?M:S):Ay(S*S+M*M),w>v&&(v=w),w<E&&(E=w);r==="random"&&Wy(_),_.max=v-E,_.min=E,_.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(r==="edges"?-1:1),_.b=g<0?s-g:s,_.u=Dn(t.amount||t.each)||0,i=i&&g<0?ww(i):i}return g=(_[d]-_.min)/_.max||0,Ft(_.b+(i?i(g):g)*_.v)+_.u}},ep=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ft(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Wr(i)?0:Dn(i))}},Xy=function(e,t){var i=In(e),r,s;return!i&&vr(e)&&(r=i=e.radius||Ni,e.values?(e=Li(e.values),(s=!Wr(e[0]))&&(r*=r)):e=ep(e.increment)),Fs(t,i?qt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ni,u=0,h=e.length,d,p;h--;)s?(d=e[h].x-a,p=e[h].y-l,d=d*d+p*p):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!r||c<=r?e[u]:o,s||u===o||Wr(o)?u:u+Dn(o)}:ep(e))},Yy=function(e,t,i,r){return Fs(In(e)?!t:i===!0?!!(i=0):!r,function(){return In(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},fw=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},hw=function(e,t){return function(i){return e(parseFloat(i))+(t||Dn(i))}},pw=function(e,t,i){return $y(e,t,0,1,i)},qy=function(e,t,i){return Fs(i,function(r){return e[~~t(r)]})},mw=function n(e,t,i){var r=t-e;return In(e)?qy(e,n(0,e.length),t):Fs(i,function(s){return(r+(s-e)%r)%r+e})},gw=function n(e,t,i){var r=t-e,s=r*2;return In(e)?qy(e,n(0,e.length-1),t):Fs(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Hl=function(e){return e.replace($E,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(KE);return Yy(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},$y=function(e,t,i,r,s){var o=t-e,a=r-i;return Fs(s,function(l){return i+((l-e)/o*a||0)})},_w=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var o=vn(e),a={},l,c,u,h,d;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(In(e)&&!In(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(n(e[c-1],e[c]));h--,s=function(x){x*=h;var g=Math.min(d,~~x);return u[g](x-g)},i=t}else r||(e=xa(In(e)?[]:{},e));if(!u){for(l in t)Jm.call(a,e,l,"get",t[l]);s=function(x){return ig(x,a)||(o?e.p:e)}}}return Fs(i,s)},q_=function(e,t,i){var r=e.labels,s=Ni,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},mi=function(e,t,i){var r=e.vars,s=r[t],o=Ut,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&ws.length&&Ju(),a&&(Ut=a),u=l?s.apply(c,l):s.call(c),Ut=o,u},rl=function(e){return Rs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!En),e.progress()<1&&mi(e,"onInterrupt"),e},Qo,Ky=[],Zy=function(e){if(e)if(e=!e.name&&e.default||e,Xm()||e.headless){var t=e.name,i=qt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:zl,render:ig,add:Jm,kill:Iw,modifier:Dw,rawVars:0},o={targetTest:0,get:0,getSetter:ng,aliases:{},register:0};if(Ma(),e!==r){if(di[t])return;Si(r,Si(ed(e,s),o)),xa(r.prototype,xa(s,ed(e,o))),di[r.prop=t]=r,e.targetTest&&(vu.push(r),$m[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Dy(t,r),e.register&&e.register(oi,r,ii)}else Ky.push(e)},Rt=255,sl={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},xf=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Rt+.5|0},Qy=function(e,t,i){var r=e?Wr(e)?[e>>16,e>>8&Rt,e&Rt]:0:sl.black,s,o,a,l,c,u,h,d,p,x;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),sl[e])r=sl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Rt,r&Rt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Rt,e&Rt]}else if(e.substr(0,3)==="hsl"){if(r=x=e.match(V_),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=xf(l+1/3,s,o),r[1]=xf(l,s,o),r[2]=xf(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Cy),i&&r.length<4&&(r[3]=1),r}else r=e.match(V_)||sl.transparent;r=r.map(Number)}return t&&!x&&(s=r[0]/Rt,o=r[1]/Rt,a=r[2]/Rt,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(p=h-d,c=u>.5?p/(2-h-d):p/(h+d),l=h===s?(o-a)/p+(o<a?6:0):h===o?(a-s)/p+2:(s-o)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},Jy=function(e){var t=[],i=[],r=-1;return e.split(Ts).forEach(function(s){var o=s.match(Zo)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},$_=function(e,t,i){var r="",s=(e+r).match(Ts),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=Qy(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=Jy(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Ts,"1").split(Zo),h=c.length-1;a<h;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(Ts),h=c.length-1;a<h;a++)r+=c[a]+s[a];return r+c[h]},Ts=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in sl)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),vw=/hsl[a]?\(/,eS=function(e){var t=e.join(" "),i;if(Ts.lastIndex=0,Ts.test(t))return i=vw.test(t),e[1]=$_(e[1],i),e[0]=$_(e[0],i,Jy(e[1])),!0},Gl,fi=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,h,d,p,x=function g(_){var f=n()-r,m=_===!0,S,M,w,b;if((f>e||f<0)&&(i+=f-t),r+=f,w=r-i,S=w-o,(S>0||m)&&(b=++h.frame,d=w-h.time*1e3,h.time=w=w/1e3,o+=S+(S>=s?0:s-S),M=1),m||(l=c(g)),M)for(p=0;p<a.length;p++)a[p](w,d,b,_)};return h={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(_){return d/(1e3/(_||60))},wake:function(){Ny&&(!$h&&Xm()&&(or=$h=window,Ym=or.document||{},yi.gsap=oi,(or.gsapVersions||(or.gsapVersions=[])).push(oi.version),Ly(Qu||or.GreenSockGlobals||!or.gsap&&or||{}),Ky.forEach(Zy)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(_){return setTimeout(_,o-h.time*1e3+1|0)},Gl=1,x(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Gl=0,c=zl},lagSmoothing:function(_,f){e=_||1/0,t=Math.min(f||33,e)},fps:function(_){s=1e3/(_||240),o=h.time*1e3+s},add:function(_,f,m){var S=f?function(M,w,b,v){_(M,w,b,v),h.remove(S)}:_;return h.remove(_),a[m?"unshift":"push"](S),Ma(),S},remove:function(_,f){~(f=a.indexOf(_))&&a.splice(f,1)&&p>=f&&p--},_listeners:a},h}(),Ma=function(){return!Gl&&fi.wake()},at={},xw=/^[\d.\-M][\d.\-,\s]/,yw=/["']/g,Sw=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(yw,"").trim():+c,r=l.substr(a+1).trim();return t},Mw=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},Ew=function(e){var t=(e+"").split("("),i=at[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[Sw(t[1])]:Mw(e).split(",").map(Fy)):at._CE&&xw.test(e)?at._CE("",e):i},ww=function(e){return function(t){return 1-e(1-t)}},so=function(e,t){return e&&(qt(e)?e:at[e]||Ew(e))||t},yo=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return ni(e,function(a){at[a]=yi[a]=s,at[o=a.toLowerCase()]=i;for(var l in s)at[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=at[a+"."+l]=s[l]}),s},tS=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},yf=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/qh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*qE((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:tS(a);return s=qh/s,l.config=function(c,u){return n(e,c,u)},l},Sf=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:tS(i);return r.config=function(s){return n(e,s)},r};ni("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;yo(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});at.Linear.easeNone=at.none=at.Linear.easeIn;yo("Elastic",yf("in"),yf("out"),yf());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};yo("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);yo("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});yo("Circ",function(n){return-(Ay(1-n*n)-1)});yo("Sine",function(n){return n===1?1:-YE(n*jE)+1});yo("Back",Sf("in"),Sf("out"),Sf());at.SteppedEase=at.steps=yi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-wt;return function(a){return((r*rc(0,o,a)|0)+s)*i}}};kl.ease=at["quad.out"];ni("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Km+=n+","+n+"Params,"});var nS=function(e,t){this.id=XE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Uy,this.set=t?t.getSetter:ng},Vl=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Sa(this,+t.duration,1,1),this.data=t.data,Ut&&(this._ctx=Ut,Ut.data.push(this)),Gl||fi.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Sa(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(Ma(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Dd(this,i),!s._dp||s.parent||zy(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&ur(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===wt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Oy(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+X_(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+X_(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?ya(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-wt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?td(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-wt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(rc(-Math.abs(this._delay),a,s),r!==!1),Ld(this),rw(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ma(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==wt,o;if(s)for(this._tTime-=wt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+wt){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Ft(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ur(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(ti(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?td(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=ew);var r=En;return En=i,Qm(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),En=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Y_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Y_(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(bi(this,i),ti(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,ti(r)),this._dur||(this._zTime=-wt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-wt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-wt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-wt)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=qt(i)?i:ky,l=function(){var u=r.then;r.then=null,s&&s(),qt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){rl(this)},n}();Si(Vl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-wt,_prom:0,_ps:!1,_rts:1});var $n=function(n){by(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=ti(i.sortChildren),Bt&&ur(i.parent||Bt,Cr(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Hy(Cr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return vl(0,arguments,this),this},t.from=function(r,s,o){return vl(1,arguments,this),this},t.fromTo=function(r,s,o,a){return vl(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,_l(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new sn(r,s,bi(this,o),1),this},t.call=function(r,s,o){return ur(this,sn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new sn(r,o,bi(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,_l(o).immediateRender=ti(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,h){return a.startAt=o,_l(a).immediateRender=ti(a.immediateRender),this.staggerTo(r,s,a,l,c,u,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Ft(r),h=this._zTime<0!=r<0&&(this._initted||!c),d,p,x,g,_,f,m,S,M,w,b,v;if(this!==Bt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,M=this._start,S=this._ts,f=!S,h&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,_=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,o);if(d=Ft(u%_),u===l?(g=this._repeat,d=c):(w=Ft(u/_),g=~~w,g&&g===w&&(d=c,g--),d>c&&(d=c)),w=ya(this._tTime,_),!a&&this._tTime&&w!==g&&this._tTime-w*_-this._dur<=0&&(w=g),b&&g&1&&(d=c-d,v=1),g!==w&&!this._lock){var E=b&&w&1,P=E===(b&&g&1);if(g<w&&(E=!E),a=E?0:u%c?c:u,this._lock=1,this.render(a||(v?0:Ft(g*_)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&mi(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=g),a&&a!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=E?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=lw(this,Ft(a),Ft(d)),m&&(u-=d-(d=m._start))),this._tTime=u,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!w&&(mi(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(p=this._first;p;){if(x=p._next,(p._act||d>=p._start)&&p._ts&&m!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(d-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(d-p._start)*p._ts,s,o),d!==this._time||!this._ts&&!f){m=0,x&&(u+=this._zTime=-wt);break}}p=x}else{p=this._last;for(var R=r<0?r:d;p;){if(x=p._prev,(p._act||R<=p._end)&&p._ts&&m!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(R-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(R-p._start)*p._ts,s,o||En&&Qm(p)),d!==this._time||!this._ts&&!f){m=0,x&&(u+=this._zTime=R?-wt:wt);break}}p=x}}if(m&&!s&&(this.pause(),m.render(d>=a?0:-wt)._zTime=d>=a?1:-1,this._ts))return this._start=M,Ld(this),this.render(r,s,o);this._onUpdate&&!s&&mi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Rs(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(mi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Wr(s)||(s=bi(this,s,r)),!(r instanceof Vl)){if(In(r))return r.forEach(function(a){return o.add(a,s)}),this;if(vn(r))return this.addLabel(r,s);if(qt(r))r=sn.delayedCall(0,r);else return this}return this!==r?ur(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ni);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof sn?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return vn(r)?this.removeLabel(r):qt(r)?this.killTweensOf(r):(r.parent===this&&Nd(this,r),r===this._recent&&(this._recent=this._last),ro(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ft(fi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=bi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=sn.delayedCall(0,s||zl,o);return a.data="isPause",this._hasPause=1,ur(this,a,bi(this,r))},t.removePause=function(r){var s=this._first;for(r=bi(this,r);s;)s._start===r&&s.data==="isPause"&&Rs(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ds!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Li(r),l=this._first,c=Wr(s),u;l;)l instanceof sn?tw(l._targets,a)&&(c?(!ds||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=bi(o,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,p,x=sn.to(o,Si({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||wt,onStart:function(){if(o.pause(),!p){var _=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());x._dur!==_&&Sa(x,_,0,1).render(x._time,!0,!0),p=1}u&&u.apply(x,h||[])}},s));return d?x.render(0):x},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Si({startAt:{time:bi(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),q_(this,bi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),q_(this,bi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+wt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Ft(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return ro(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),ro(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Ni,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ur(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Ft(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Sa(o,o===Bt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Bt._ts&&(Oy(Bt,td(r,Bt)),Iy=fi.frame),fi.frame>=W_){W_+=vi.autoSleep||120;var s=Bt._first;if((!s||!s._ts)&&vi.autoSleep&&fi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||fi.sleep()}}},e}(Vl);Si($n.prototype,{_lock:0,_hasPause:0,_forcing:0});var Tw=function(e,t,i,r,s,o,a){var l=new ii(this._pt,e,t,0,1,aS,null,s),c=0,u=0,h,d,p,x,g,_,f,m;for(l.b=i,l.e=r,i+="",r+="",(f=~r.indexOf("random("))&&(r=Hl(r)),o&&(m=[i,r],o(m,e,t),i=m[0],r=m[1]),d=i.match(_f)||[];h=_f.exec(r);)x=h[0],g=r.substring(c,h.index),p?p=(p+1)%5:g.substr(-5)==="rgba("&&(p=1),x!==d[u++]&&(_=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:_,c:x.charAt(1)==="="?oa(_,x)-_:parseFloat(x)-_,m:p&&p<4?Math.round:0},c=_f.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(Py.test(r)||f)&&(l.e=0),this._pt=l,l},Jm=function(e,t,i,r,s,o,a,l,c,u){qt(r)&&(r=r(s||0,e,o));var h=e[t],d=i!=="get"?i:qt(h)?c?e[t.indexOf("set")||!qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,p=qt(h)?c?Pw:sS:tg,x;if(vn(r)&&(~r.indexOf("random(")&&(r=Hl(r)),r.charAt(1)==="="&&(x=oa(d,r)+(Dn(d)||0),(x||x===0)&&(r=x))),!u||d!==r||tp)return!isNaN(d*r)&&r!==""?(x=new ii(this._pt,e,t,+d||0,r-(d||0),typeof h=="boolean"?Lw:oS,0,p),c&&(x.fp=c),a&&x.modifier(a,this,e),this._pt=x):(!h&&!(t in e)&&qm(t,r),Tw.call(this,e,t,d,r,p,l||vi.stringFilter,c))},bw=function(e,t,i,r,s){if(qt(e)&&(e=xl(e,s,t,i,r)),!vr(e)||e.style&&e.nodeType||In(e)||Ry(e))return vn(e)?xl(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=xl(e[a],s,t,i,r);return o},iS=function(e,t,i,r,s,o){var a,l,c,u;if(di[e]&&(a=new di[e]).init(s,a.rawVars?t[e]:bw(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new ii(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Qo))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ds,tp,eg=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,d=r.keyframes,p=r.autoRevert,x=e._dur,g=e._startAt,_=e._targets,f=e.parent,m=f&&f.data==="nested"?f.vars.targets:_,S=e._overwrite==="auto"&&!Wm,M=e.timeline,w=r.easeReverse||h,b,v,E,P,R,I,k,H,L,G,K,z,N;if(M&&(!d||!s)&&(s="none"),e._ease=so(s,kl.ease),e._rEase=w&&(so(w)||e._ease),e._from=!M&&!!r.runBackwards,e._from&&(e.ratio=1),!M||d&&!r.stagger){if(H=_[0]?io(_[0]).harness:0,z=H&&r[H.prop],b=ed(r,$m),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!p?g.render(-1,!0):g.revert(u&&x?_u:JE),g._lazy=0),o){if(Rs(e._startAt=sn.set(_,Si({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!g&&ti(l),startAt:null,delay:0,onUpdate:c&&function(){return mi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En||!a&&!p)&&e._startAt.revert(_u),a&&x&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&x&&!g){if(t&&(a=!1),E=Si({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ti(l),immediateRender:a,stagger:0,parent:f},b),z&&(E[H.prop]=z),Rs(e._startAt=sn.set(_,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En?e._startAt.revert(_u):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,wt,wt);else if(!t)return}for(e._pt=e._ptCache=0,l=x&&ti(l)||l&&!x,v=0;v<_.length;v++){if(R=_[v],k=R._gsap||Zm(_)[v]._gsap,e._ptLookup[v]=G={},Kh[k.id]&&ws.length&&Ju(),K=m===_?v:m.indexOf(R),H&&(L=new H).init(R,z||b,e,K,m)!==!1&&(e._pt=P=new ii(e._pt,R,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(O){G[O]=P}),L.priority&&(I=1)),!H||z)for(E in b)di[E]&&(L=iS(E,b,e,K,R,m))?L.priority&&(I=1):G[E]=P=Jm.call(e,R,E,"get",b[E],K,m,0,r.stringFilter);e._op&&e._op[v]&&e.kill(R,e._op[v]),S&&e._pt&&(ds=e,Bt.killTweensOf(R,G,e.globalTime(t)),N=!e.parent,ds=0),e._pt&&l&&(Kh[k.id]=1)}I&&lS(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!N,d&&t<=0&&M.render(Ni,!0,!0)},Aw=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,p;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,p=e._targets.length;p--;){if(u=d[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return tp=1,e.vars[t]="+=0",eg(e,a),tp=0,l?Bl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(p=c.length;p--;)h=c[p],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,h.e&&(h.e=Jt(i)+Dn(h.e)),h.b&&(h.b=u.s+Dn(h.b))},Rw=function(e,t){var i=e[0]?io(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=xa({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Cw=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(In(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},xl=function(e,t,i,r,s){return qt(e)?e.call(t,i,r,s):vn(e)&&~e.indexOf("random(")?Hl(e):e},id=Km+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",rS={};ni(id+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return rS[n]=1});id=id.split(",");var sn=function(n){by(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:_l(r))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,p=l.overwrite,x=l.keyframes,g=l.defaults,_=l.scrollTrigger,f=r.parent||Bt,m=(In(i)||Ry(i)?Wr(i[0]):"length"in r)?[i]:Li(i),S,M,w,b,v,E,P,R;if(a._targets=m.length?Zm(m):Bl("GSAP target "+i+" not found. https://gsap.com",!vi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=p,x||d||Uc(c)||Uc(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(S=a.timeline=new $n({data:"nested",defaults:g||{},targets:f&&f.data==="nested"?f.vars.targets:m}),S.kill(),S.parent=S._dp=Cr(a),S._start=0,d||Uc(c)||Uc(u)){if(b=m.length,P=d&&jy(d),vr(d))for(v in d)~id.indexOf(v)&&(R||(R={}),R[v]=d[v]);for(M=0;M<b;M++)w=ed(r,rS),w.stagger=0,I&&(w.easeReverse=I),R&&xa(w,R),E=m[M],w.duration=+xl(c,Cr(a),M,E,m),w.delay=(+xl(u,Cr(a),M,E,m)||0)-a._delay,!d&&b===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),S.to(E,w,P?P(M,E,m):0),S._ease=at.none;S.duration()?c=u=0:a.timeline=0}else if(x){_l(Si(S.vars.defaults,{ease:"none"})),S._ease=so(x.ease||r.ease||"none");var k=0,H,L,G;if(In(x))x.forEach(function(K){return S.to(m,K,">")}),S.duration();else{w={};for(v in x)v==="ease"||v==="easeEach"||Cw(v,x[v],w,x.easeEach);for(v in w)for(H=w[v].sort(function(K,z){return K.t-z.t}),k=0,M=0;M<H.length;M++)L=H[M],G={ease:L.e,duration:(L.t-(M?H[M-1].t:0))/100*c},G[v]=L.v,S.to(m,G,k),k+=G.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return p===!0&&!Wm&&(ds=Cr(a),Bt.killTweensOf(m),ds=0),ur(f,Cr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!c&&!x&&a._start===Ft(f._time)&&ti(h)&&sw(Cr(a))&&f.data!=="nested")&&(a._tTime=-wt,a.render(Math.max(0,-u)||0)),_&&Hy(Cr(a),_),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-wt&&!u?l:r<wt?0:r,d,p,x,g,_,f,m,S;if(!c)aw(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(d=Ft(h%g),h===l?(x=this._repeat,d=c):(_=Ft(h/g),x=~~_,x&&x===_?(d=c,x--):d>c&&(d=c)),f=this._yoyo&&x&1,f&&(d=c-d),_=ya(this._tTime,g),d===a&&!o&&this._initted&&x===_)return this._tTime=h,this;x!==_&&this.vars.repeatRefresh&&!f&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(Ft(g*x),!0).invalidate()._lock=0)}if(!this._initted){if(Gy(this,u?r:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&x!==_))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var M=d<a;if(M!==this._inv){var w=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(d/c);if(this._from&&(this.ratio=m=1-m),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!_&&(mi(this,"onStart"),this._tTime!==h))return this;for(p=this._pt;p;)p.r(m,p.d),p=p._next;S&&S.render(r<0?r:S._dur*S._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Zh(this,r,s,o),mi(this,"onUpdate")),this._repeat&&x!==_&&this.vars.onRepeat&&!s&&this.parent&&mi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Zh(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Rs(this,1),!s&&!(u&&!a)&&(h||a||f)&&(mi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Gl||fi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||eg(this,c),u=this._ease(c/this._dur),Aw(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Dd(this,0),this.parent||By(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?rl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ds&&ds.vars.overwrite!==!0)._first||rl(this),this.parent&&o!==this.timeline.totalDuration()&&Sa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Li(r):a,c=this._ptLookup,u=this._pt,h,d,p,x,g,_,f;if((!s||s==="all")&&iw(a,l))return s==="all"&&(this._pt=0),rl(this);for(h=this._op=this._op||[],s!=="all"&&(vn(s)&&(g={},ni(s,function(m){return g[m]=1}),s=g),s=Rw(a,s)),f=a.length;f--;)if(~l.indexOf(a[f])){d=c[f],s==="all"?(h[f]=s,x=d,p={}):(p=h[f]=h[f]||{},x=s);for(g in x)_=d&&d[g],_&&((!("kill"in _.d)||_.d.kill(g)===!0)&&Nd(this,_,"_pt"),delete d[g]),p!=="all"&&(p[g]=1)}return this._initted&&!this._pt&&u&&rl(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return vl(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return vl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Bt.killTweensOf(r,s,o)},e}(Vl);Si(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ni("staggerTo,staggerFrom,staggerFromTo",function(n){sn[n]=function(){var e=new $n,t=Qh.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var tg=function(e,t,i){return e[t]=i},sS=function(e,t,i){return e[t](i)},Pw=function(e,t,i,r){return e[t](r.fp,i)},Nw=function(e,t,i){return e.setAttribute(t,i)},ng=function(e,t){return qt(e[t])?sS:jm(e[t])&&e.setAttribute?Nw:tg},oS=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Lw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},aS=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},ig=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},Dw=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},Iw=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Nd(this,t,"_pt"):t.dep||(i=1),t=r;return!i},Uw=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},lS=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},ii=function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||oS,this.d=l||this,this.set=c||tg,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=Uw,this.m=i,this.mt=s,this.tween=r},n}();ni(Km+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return $m[n]=1});yi.TweenMax=yi.TweenLite=sn;yi.TimelineLite=yi.TimelineMax=$n;Bt=new $n({sortChildren:!1,defaults:kl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});vi.stringFilter=eS;var oo=[],xu={},Ow=[],K_=0,Fw=0,Mf=function(e){return(xu[e]||Ow).map(function(t){return t()})},Wl=function(){var e=Date.now(),t=[];e-K_>2&&(Mf("matchMediaInit"),oo.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=or.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),Mf("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),K_=e,Mf("matchMedia"))},cS=function(){function n(t,i){this.selector=i&&Jh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Fw++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){qt(i)&&(s=r,r=i,i=qt);var o=this,a=function(){var c=Ut,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Jh(s)),Ut=o,h=r.apply(o,arguments),qt(h)&&o._r.push(h),Ut=c,o.selector=u,o.isReverted=!1,h};return o.last=a,i===qt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=Ut;Ut=null,i(this),Ut=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof sn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof $n?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof sn)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=oo.length;o--;)oo[o].id===this.id&&oo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Wl):a.removeEventListener("change",Wl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),kw=function(){function n(t){this.contexts=[],this.scope=t,Ut&&Ut.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){vr(i)||(i={matches:i});var o=new cS(0,s||this.scope),a=o.conditions={},l,c,u;Ut&&!o.selector&&(o.selector=Ut.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=or.matchMedia(i[c]),l&&(oo.indexOf(o)<0&&oo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Wl):l.addEventListener("change",Wl),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),rd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Zy(r)})},timeline:function(e){return new $n(e)},getTweensOf:function(e,t){return Bt.getTweensOf(e,t)},getProperty:function(e,t,i,r){vn(e)&&(e=Li(e)[0]);var s=io(e||{}).get,o=i?ky:Fy;return i==="native"&&(i=""),e&&(t?o((di[t]&&di[t].get||s)(e,t,i,r)):function(a,l,c){return o((di[a]&&di[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Li(e),e.length>1){var r=e.map(function(u){return oi.quickSetter(u,t,i)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var o=di[t],a=io(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;Qo._pt=0,h.init(e,i?u+i:u,Qo,0,[e]),h.render(1,h),Qo._pt&&ig(1,Qo)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=oi.to(e,Si((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Bt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=so(e.ease,kl.ease)),j_(kl,e||{})},config:function(e){return j_(vi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!di[a]&&!yi[a]&&Bl(t+" effect requires "+a+" plugin.")}),vf[t]=function(a,l,c){return i(Li(a),Si(l||{},s),c)},o&&($n.prototype[t]=function(a,l,c){return this.add(vf[t](a,vr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){at[e]=so(t)},parseEase:function(e,t){return arguments.length?so(e,t):at},getById:function(e){return Bt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new $n(e),r,s;for(i.smoothChildTiming=ti(e.smoothChildTiming),Bt.remove(i),i._dp=0,i._time=i._tTime=Bt._time,r=Bt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof sn&&r.vars.onComplete===r._targets[0]))&&ur(i,r,r._start-r._delay),r=s;return ur(Bt,i,0),i},context:function(e,t){return e?new cS(e,t):Ut},matchMedia:function(e){return new kw(e)},matchMediaRefresh:function(){return oo.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Wl()},addEventListener:function(e,t){var i=xu[e]||(xu[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=xu[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:mw,wrapYoyo:gw,distribute:jy,random:Yy,snap:Xy,normalize:pw,getUnit:Dn,clamp:uw,splitColor:Qy,toArray:Li,selector:Jh,mapRange:$y,pipe:fw,unitize:hw,interpolate:_w,shuffle:Wy},install:Ly,effects:vf,ticker:fi,updateRoot:$n.updateRoot,plugins:di,globalTimeline:Bt,core:{PropTween:ii,globals:Dy,Tween:sn,Timeline:$n,Animation:Vl,getCache:io,_removeLinkedListItem:Nd,reverting:function(){return En},context:function(e){return e&&Ut&&(Ut.data.push(e),e._ctx=Ut),Ut},suppressOverwrites:function(e){return Wm=e}}};ni("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return rd[n]=sn[n]});fi.add($n.updateRoot);Qo=rd.to({},{duration:0});var Bw=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},zw=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=Bw(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},Ef=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(vn(s)&&(l={},ni(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}zw(a,s)}}}},oi=rd.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)En?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Ef("roundProps",ep),Ef("modifiers"),Ef("snap",Xy))||rd;sn.version=$n.version=oi.version="3.15.1";Ny=1;Xm()&&Ma();at.Power0;at.Power1;at.Power2;at.Power3;at.Power4;at.Linear;at.Quad;at.Cubic;at.Quart;at.Quint;at.Strong;at.Elastic;at.Back;at.SteppedEase;at.Bounce;at.Sine;at.Expo;at.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Z_,fs,aa,rg,eo,Q_,sg,Hw=function(){return typeof window<"u"},jr={},Ks=180/Math.PI,la=Math.PI/180,wo=Math.atan2,J_=1e8,og=/([A-Z])/g,Gw=/(left|right|width|margin|padding|x)/i,Vw=/[\s,\(]\S/,dr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},np=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ww=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Xw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Yw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},uS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},dS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},qw=function(e,t,i){return e.style[t]=i},$w=function(e,t,i){return e.style.setProperty(t,i)},Kw=function(e,t,i){return e._gsap[t]=i},Zw=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Qw=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},Jw=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},zt="transform",ri=zt+"Origin",eT=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in jr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=dr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Nr(r,a)}):this.tfm[e]=o.x?o[e]:Nr(r,e),e===ri&&(this.tfm.zOrigin=o.zOrigin);else return dr.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(zt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ri,t,"")),e=zt}(s||t)&&this.props.push(e,t,s[e])},fS=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},tT=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(og,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=sg(),(!s||!s.isStart)&&!i[zt]&&(fS(i),r.zOrigin&&i[ri]&&(i[ri]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},hS=function(e,t){var i={target:e,props:[],revert:tT,save:eT};return e._gsap||oi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},pS,ip=function(e,t){var i=fs.createElementNS?fs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):fs.createElement(e);return i&&i.style?i:fs.createElement(e)},gi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(og,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,Ea(t)||t,1)||""},e0="O,Moz,ms,Ms,Webkit".split(","),Ea=function(e,t,i){var r=t||eo,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(e0[o]+e in s););return o<0?null:(o===3?"ms":o>=0?e0[o]:"")+e},rp=function(){Hw()&&window.document&&(Z_=window,fs=Z_.document,aa=fs.documentElement,eo=ip("div")||{style:{}},ip("div"),zt=Ea(zt),ri=zt+"Origin",eo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",pS=!!Ea("perspective"),sg=oi.core.reverting,rg=1)},t0=function(e){var t=e.ownerSVGElement,i=ip("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),aa.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),aa.removeChild(i),s},n0=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},mS=function(e){var t,i;try{t=e.getBBox()}catch{t=t0(e),i=1}return t&&(t.width||t.height)||i||(t=t0(e)),t&&!t.width&&!t.x&&!t.y?{x:+n0(e,["x","cx","x1"])||0,y:+n0(e,["y","cy","y1"])||0,width:0,height:0}:t},gS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&mS(e))},Cs=function(e,t){if(t){var i=e.style,r;t in jr&&t!==ri&&(t=zt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(og,"-$1").toLowerCase())):i.removeAttribute(t)}},hs=function(e,t,i,r,s,o){var a=new ii(e._pt,t,i,0,1,o?dS:uS);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},i0={deg:1,rad:1,turn:1},nT={grid:1,flex:1},Ps=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=eo.style,l=Gw.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",p=r==="%",x,g,_,f;if(r===o||!s||i0[r]||i0[o])return s;if(o!=="px"&&!d&&(s=n(e,t,i,"px")),f=e.getCTM&&gS(e),(p||o==="%")&&(jr[t]||~t.indexOf("adius")))return x=f?e.getBBox()[l?"width":"height"]:e[u],Jt(p?s/x*h:s/100*x);if(a[l?"width":"height"]=h+(d?o:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,f&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===fs||!g.appendChild)&&(g=fs.body),_=g._gsap,_&&p&&_.width&&l&&_.time===fi.time&&!_.uncache)return Jt(s/_.width*h);if(p&&(t==="height"||t==="width")){var m=e.style[t];e.style[t]=h+r,x=e[u],m?e.style[t]=m:Cs(e,t)}else(p||o==="%")&&!nT[gi(g,"display")]&&(a.position=gi(e,"position")),g===e&&(a.position="static"),g.appendChild(eo),x=eo[u],g.removeChild(eo),a.position="absolute";return l&&p&&(_=io(g),_.time=fi.time,_.width=g[u]),Jt(d?x*s/h:x&&s?h/x*s:0)},Nr=function(e,t,i,r){var s;return rg||rp(),t in dr&&t!=="transform"&&(t=dr[t],~t.indexOf(",")&&(t=t.split(",")[0])),jr[t]&&t!=="transform"?(s=Xl(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:od(gi(e,ri))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=sd[t]&&sd[t](e,t,i)||gi(e,t)||Uy(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Ps(e,t,s,i)+i:s},iT=function(e,t,i,r){if(!i||i==="none"){var s=Ea(t,e,1),o=s&&gi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=gi(e,"borderTopColor"))}var a=new ii(this._pt,e.style,t,0,1,aS),l=0,c=0,u,h,d,p,x,g,_,f,m,S,M,w;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=gi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=gi(e,t)||r,g?e.style[t]=g:Cs(e,t)),u=[i,r],eS(u),i=u[0],r=u[1],d=i.match(Zo)||[],w=r.match(Zo)||[],w.length){for(;h=Zo.exec(r);)_=h[0],m=r.substring(l,h.index),x?x=(x+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(x=1),_!==(g=d[c++]||"")&&(p=parseFloat(g)||0,M=g.substr((p+"").length),_.charAt(1)==="="&&(_=oa(p,_)+M),f=parseFloat(_),S=_.substr((f+"").length),l=Zo.lastIndex-S.length,S||(S=S||vi.units[t]||M,l===r.length&&(r+=S,a.e+=S)),M!==S&&(p=Ps(e,t,g,S)||0),a._pt={_next:a._pt,p:m||c===1?m:",",s:p,c:f-p,m:x&&x<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?dS:uS;return Py.test(r)&&(a.e=0),this._pt=a,a},r0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},rT=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=r0[i]||i,t[1]=r0[r]||r,t.join(" ")},sT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],jr[a]&&(l=1,a=a==="transformOrigin"?ri:zt),Cs(i,a);l&&(Cs(i,zt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Xl(i,1),o.uncache=1,fS(r)))}},sd={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ii(e._pt,t,i,0,0,sT);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},jl=[1,0,0,1,0,0],_S={},vS=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},s0=function(e){var t=gi(e,zt);return vS(t)?jl:t.substr(7).match(Cy).map(Jt)},ag=function(e,t){var i=e._gsap||io(e),r=e.style,s=s0(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?jl:s):(s===jl&&!e.offsetParent&&e!==aa&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,aa.appendChild(e)),s=s0(e),l?r.display=l:Cs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):aa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},sp=function(e,t,i,r,s,o){var a=e._gsap,l=s||ag(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,p=l[0],x=l[1],g=l[2],_=l[3],f=l[4],m=l[5],S=t.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,b,v,E,P;i?l!==jl&&(v=p*_-x*g)&&(E=M*(_/v)+w*(-g/v)+(g*m-_*f)/v,P=M*(-x/v)+w*(p/v)-(p*m-x*f)/v,M=E,w=P):(b=mS(e),M=b.x+(~S[0].indexOf("%")?M/100*b.width:M),w=b.y+(~(S[1]||S[0]).indexOf("%")?w/100*b.height:w)),r||r!==!1&&a.smooth?(f=M-c,m=w-u,a.xOffset=h+(f*p+m*g)-f,a.yOffset=d+(f*x+m*_)-m):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=w,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[ri]="0px 0px",o&&(hs(o,a,"xOrigin",c,M),hs(o,a,"yOrigin",u,w),hs(o,a,"xOffset",h,a.xOffset),hs(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Xl=function(e,t){var i=e._gsap||new nS(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=gi(e,ri)||"0",u,h,d,p,x,g,_,f,m,S,M,w,b,v,E,P,R,I,k,H,L,G,K,z,N,O,B,q,Q,ce,W,ae;return u=h=d=g=_=f=m=S=M=0,p=x=1,i.svg=!!(e.getCTM&&gS(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[zt]!=="none"?l[zt]:"")),r.scale=r.rotate=r.translate="none"),v=ag(e,i.svg),i.svg&&(i.uncache?(N=e.getBBox(),c=i.xOrigin-N.x+"px "+(i.yOrigin-N.y)+"px",z=""):z=!t&&e.getAttribute("data-svg-origin"),sp(e,z||c,!!z||i.originIsAbsolute,i.smooth!==!1,v)),w=i.xOrigin||0,b=i.yOrigin||0,v!==jl&&(I=v[0],k=v[1],H=v[2],L=v[3],u=G=v[4],h=K=v[5],v.length===6?(p=Math.sqrt(I*I+k*k),x=Math.sqrt(L*L+H*H),g=I||k?wo(k,I)*Ks:0,m=H||L?wo(H,L)*Ks+g:0,m&&(x*=Math.abs(Math.cos(m*la))),i.svg&&(u-=w-(w*I+b*H),h-=b-(w*k+b*L))):(ae=v[6],ce=v[7],B=v[8],q=v[9],Q=v[10],W=v[11],u=v[12],h=v[13],d=v[14],E=wo(ae,Q),_=E*Ks,E&&(P=Math.cos(-E),R=Math.sin(-E),z=G*P+B*R,N=K*P+q*R,O=ae*P+Q*R,B=G*-R+B*P,q=K*-R+q*P,Q=ae*-R+Q*P,W=ce*-R+W*P,G=z,K=N,ae=O),E=wo(-H,Q),f=E*Ks,E&&(P=Math.cos(-E),R=Math.sin(-E),z=I*P-B*R,N=k*P-q*R,O=H*P-Q*R,W=L*R+W*P,I=z,k=N,H=O),E=wo(k,I),g=E*Ks,E&&(P=Math.cos(E),R=Math.sin(E),z=I*P+k*R,N=G*P+K*R,k=k*P-I*R,K=K*P-G*R,I=z,G=N),_&&Math.abs(_)+Math.abs(g)>359.9&&(_=g=0,f=180-f),p=Jt(Math.sqrt(I*I+k*k+H*H)),x=Jt(Math.sqrt(K*K+ae*ae)),E=wo(G,K),m=Math.abs(E)>2e-4?E*Ks:0,M=W?1/(W<0?-W:W):0),i.svg&&(z=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!vS(gi(e,zt)),z&&e.setAttribute("transform",z))),Math.abs(m)>90&&Math.abs(m)<270&&(s?(p*=-1,m+=g<=0?180:-180,g+=g<=0?180:-180):(x*=-1,m+=m<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Jt(p),i.scaleY=Jt(x),i.rotation=Jt(g)+a,i.rotationX=Jt(_)+a,i.rotationY=Jt(f)+a,i.skewX=m+a,i.skewY=S+a,i.transformPerspective=M+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[ri]=od(c)),i.xOffset=i.yOffset=0,i.force3D=vi.force3D,i.renderTransform=i.svg?aT:pS?xS:oT,i.uncache=0,i},od=function(e){return(e=e.split(" "))[0]+" "+e[1]},wf=function(e,t,i){var r=Dn(t);return Jt(parseFloat(t)+parseFloat(Ps(e,"x",i+"px",r)))+r},oT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,xS(e,t)},Gs="0deg",qa="0px",Vs=") ",xS=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,h=i.rotationX,d=i.skewX,p=i.skewY,x=i.scaleX,g=i.scaleY,_=i.transformPerspective,f=i.force3D,m=i.target,S=i.zOrigin,M="",w=f==="auto"&&e&&e!==1||f===!0;if(S&&(h!==Gs||u!==Gs)){var b=parseFloat(u)*la,v=Math.sin(b),E=Math.cos(b),P;b=parseFloat(h)*la,P=Math.cos(b),o=wf(m,o,v*P*-S),a=wf(m,a,-Math.sin(b)*-S),l=wf(m,l,E*P*-S+S)}_!==qa&&(M+="perspective("+_+Vs),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(w||o!==qa||a!==qa||l!==qa)&&(M+=l!==qa||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Vs),c!==Gs&&(M+="rotate("+c+Vs),u!==Gs&&(M+="rotateY("+u+Vs),h!==Gs&&(M+="rotateX("+h+Vs),(d!==Gs||p!==Gs)&&(M+="skew("+d+", "+p+Vs),(x!==1||g!==1)&&(M+="scale("+x+", "+g+Vs),m.style[zt]=M||"translate(0, 0)"},aT=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,h=i.scaleX,d=i.scaleY,p=i.target,x=i.xOrigin,g=i.yOrigin,_=i.xOffset,f=i.yOffset,m=i.forceCSS,S=parseFloat(o),M=parseFloat(a),w,b,v,E,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=la,c*=la,w=Math.cos(l)*h,b=Math.sin(l)*h,v=Math.sin(l-c)*-d,E=Math.cos(l-c)*d,c&&(u*=la,P=Math.tan(c-u),P=Math.sqrt(1+P*P),v*=P,E*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),w*=P,b*=P)),w=Jt(w),b=Jt(b),v=Jt(v),E=Jt(E)):(w=h,E=d,b=v=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=Ps(p,"x",o,"px"),M=Ps(p,"y",a,"px")),(x||g||_||f)&&(S=Jt(S+x-(x*w+g*v)+_),M=Jt(M+g-(x*b+g*E)+f)),(r||s)&&(P=p.getBBox(),S=Jt(S+r/100*P.width),M=Jt(M+s/100*P.height)),P="matrix("+w+","+b+","+v+","+E+","+S+","+M+")",p.setAttribute("transform",P),m&&(p.style[zt]=P)},lT=function(e,t,i,r,s){var o=360,a=vn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ks:1),c=l-r,u=r+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*J_)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*J_)%o-~~(c/o)*o)),e._pt=d=new ii(e._pt,t,i,r,c,Ww),d.e=u,d.u="deg",e._props.push(i),d},o0=function(e,t){for(var i in t)e[i]=t[i];return e},cT=function(e,t,i){var r=o0({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,h,d,p,x;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[zt]=t,a=Xl(i,1),Cs(i,zt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[zt],o[zt]=t,a=Xl(i,1),o[zt]=c);for(l in jr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(p=Dn(c),x=Dn(u),h=p!==x?Ps(i,l,c,x):parseFloat(c),d=parseFloat(u),e._pt=new ii(e._pt,a,l,h,d-h,np),e._pt.u=x||0,e._props.push(l));o0(a,r)};ni("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});sd[e>1?"border"+n:n]=function(a,l,c,u,h){var d,p;if(arguments.length<4)return d=o.map(function(x){return Nr(a,x,c)}),p=d.join(" "),p.split(d[0]).length===5?d[0]:p;d=(u+"").split(" "),p={},o.forEach(function(x,g){return p[x]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,p,h)}});var yS={name:"css",register:rp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,h,d,p,x,g,_,f,m,S,M,w,b,v,E,P;rg||rp(),this.styles=this.styles||hS(e),E=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(di[g]&&iS(g,t,i,r,e,s)))){if(p=typeof u,x=sd[g],p==="function"&&(u=u.call(i,r,e,s),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=Hl(u)),x)x(this,e,g,u,i)&&(v=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Ts.lastIndex=0,Ts.test(c)||(_=Dn(c),f=Dn(u),f?_!==f&&(c=Ps(e,g,c,f)+f):_&&(u+=_)),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),E.push(g,0,a[g]);else if(p!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,r,e,s):l[g],vn(c)&&~c.indexOf("random(")&&(c=Hl(c)),Dn(c+"")||c==="auto"||(c+=vi.units[g]||Dn(Nr(e,g))||""),(c+"").charAt(1)==="="&&(c=Nr(e,g))):c=Nr(e,g),d=parseFloat(c),m=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),m&&(u=u.substr(2)),h=parseFloat(u),g in dr&&(g==="autoAlpha"&&(d===1&&Nr(e,"visibility")==="hidden"&&h&&(d=0),E.push("visibility",0,a.visibility),hs(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=dr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in jr,S){if(this.styles.save(g),P=u,p==="string"&&u.substring(0,6)==="var(--"){if(u=gi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=gi(e,"perspective"),R?e.style.perspective=R:Cs(e,"perspective")}h=parseFloat(u)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Xl(e,t.parseTransform),b=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new ii(this._pt,a,zt,0,1,w.renderTransform,w,0,-1),M.dep=1),g==="scale")this._pt=new ii(this._pt,w,"scaleY",w.scaleY,(m?oa(w.scaleY,m+h):h)-w.scaleY||0,np),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){E.push(ri,0,a[ri]),u=rT(u),w.svg?sp(e,u,0,b,0,this):(f=parseFloat(u.split(" ")[2])||0,f!==w.zOrigin&&hs(this,w,"zOrigin",w.zOrigin,f),hs(this,a,g,od(c),od(u)));continue}else if(g==="svgOrigin"){sp(e,u,1,b,0,this);continue}else if(g in _S){lT(this,w,g,d,m?oa(d,m+u):u);continue}else if(g==="smoothOrigin"){hs(this,w,"smooth",w.smooth,u);continue}else if(g==="force3D"){w[g]=u;continue}else if(g==="transform"){cT(this,u,e);continue}}else g in a||(g=Ea(g)||g);if(S||(h||h===0)&&(d||d===0)&&!Vw.test(u)&&g in a)_=(c+"").substr((d+"").length),h||(h=0),f=Dn(u)||(g in vi.units?vi.units[g]:_),_!==f&&(d=Ps(e,g,c,f)),this._pt=new ii(this._pt,S?w:a,g,d,(m?oa(d,m+h):h)-d,!S&&(f==="px"||g==="zIndex")&&t.autoRound!==!1?Yw:np),this._pt.u=f||0,S&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=Xw):_!==f&&f!=="%"&&(this._pt.b=c,this._pt.r=jw);else if(g in a)iT.call(this,e,g,c,m?m+u:u);else if(g in e)this.add(e,g,c||e[g],m?m+u:u,r,s);else if(g!=="parseTransform"){qm(g,u);continue}S||(g in a?E.push(g,0,a[g]):typeof e[g]=="function"?E.push(g,2,e[g]()):E.push(g,1,c||e[g])),o.push(g)}}v&&lS(this)},render:function(e,t){if(t.tween._time||!sg())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Nr,aliases:dr,getSetter:function(e,t,i){var r=dr[t];return r&&r.indexOf(",")<0&&(t=r),t in jr&&t!==ri&&(e._gsap.x||Nr(e,"x"))?i&&Q_===i?t==="scale"?Zw:Kw:(Q_=i||{})&&(t==="scale"?Qw:Jw):e.style&&!jm(e.style[t])?qw:~t.indexOf("-")?$w:ng(e,t)},core:{_removeProperty:Cs,_getMatrix:ag}};oi.utils.checkPrefix=Ea;oi.core.getStyleSaver=hS;(function(n,e,t,i){var r=ni(n+","+e+","+t,function(s){jr[s]=1});ni(e,function(s){vi.units[s]="deg",_S[s]=1}),dr[r[13]]=n+","+e,ni(i,function(s){var o=s.split(":");dr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ni("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){vi.units[n]="px"});oi.registerPlugin(yS);var st=oi.registerPlugin(yS)||oi;st.core.Tween;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),SS=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fT=Te.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:o,...a},l)=>Te.createElement("svg",{ref:l,...dT,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:SS("lucide",r),...a},[...o.map(([c,u])=>Te.createElement(c,u)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const an=(n,e)=>{const t=Te.forwardRef(({className:i,...r},s)=>Te.createElement(fT,{ref:s,iconNode:e,className:SS(`lucide-${uT(n)}`,i),...r}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hT=an("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pT=an("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=an("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mT=an("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gT=an("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _T=an("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vT=an("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0=an("Focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xT=an("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yT=an("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ST=an("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=an("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MT=an("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ET=an("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wT=an("Snowflake",[["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"m20 16-4-4 4-4",key:"rquw4f"}],["path",{d:"m4 8 4 4-4 4",key:"12s3z9"}],["path",{d:"m16 4-4 4-4-4",key:"1tumq1"}],["path",{d:"m8 20 4-4 4 4",key:"9p200w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=an("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TT=an("Wind",[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bT=an("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AT=an("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RT=an("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),CT=["01 // LOADING 9,400 SUPPLIED BUILDING PROFILES","02 // FITTING WASTE & ANOMALY SCREENING ENGINE","03 // COMPILING HOURLY ENERGY FORECAST BASELINES","04 // LOCKING COMFORT & FRESH-AIR SAFETY LIMITS","05 // RENDERING 3D ARCHITECTURAL GLASS TWIN"];function PT({onComplete:n}){const e=Te.useRef(null),t=Te.useRef(null),i=Te.useRef(null),r=Te.useRef(n);return r.current=n,Te.useEffect(()=>{const s=st.context(()=>{const o=st.timeline({onComplete:()=>{st.to(e.current,{yPercent:-100,duration:.48,ease:"power3.inOut",force3D:!0,onComplete:()=>{var l;return(l=r.current)==null?void 0:l.call(r)}})}}),a={val:0};o.fromTo(".boot-col",{scaleY:0,transformOrigin:"bottom center"},{scaleY:1,duration:.45,stagger:.045,ease:"expo.out",force3D:!0}).fromTo(".boot-headline",{y:18,opacity:0},{y:0,opacity:1,duration:.4,ease:"power3.out",force3D:!0},"-=0.3").fromTo(".boot-line",{x:-10,opacity:0},{x:0,opacity:1,duration:.2,stagger:.1,ease:"power2.out",force3D:!0},"-=0.22").fromTo(t.current,{scaleX:0,transformOrigin:"left center"},{scaleX:1,duration:.95,ease:"power2.inOut",force3D:!0},.18).to(a,{val:100,duration:.95,ease:"power2.inOut",onUpdate:()=>{i.current&&(i.current.textContent=`${Math.round(a.val)}%`)}},.18)},e);return()=>s.revert()},[]),y.jsxs("div",{ref:e,className:"boot-overlay",children:[y.jsx("div",{className:"boot-grid-bg"}),y.jsxs("div",{style:{position:"relative",maxWidth:560,width:"100%"},children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginBottom:22},children:[y.jsx("div",{className:"brand-emblem",style:{width:52,height:52,borderRadius:14},children:y.jsx("img",{src:"/brand-logo.jpg",alt:"Alveo logo",className:"brand-logo-img"})}),y.jsx("div",{style:{display:"flex",alignItems:"flex-end",gap:5,height:46},children:[24,38,46,36,26,42,32].map((s,o)=>y.jsx("div",{className:"boot-col",style:{width:6,height:s,borderRadius:3,background:o===2?"var(--coral)":o%2===0?"var(--accent)":"var(--secondary)"}},o))}),y.jsxs("div",{className:"boot-headline",style:{marginLeft:4},children:[y.jsx("div",{style:{fontSize:10.5,letterSpacing:"0.18em",color:"var(--accent-text)"},className:"font-mono",children:"SMART BUILDING INTELLIGENCE // BOOT"}),y.jsx("h1",{style:{margin:"2px 0 0",fontSize:30,fontWeight:800,color:"var(--text-main)"},children:"Alveo Agent"})]})]}),y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:22},children:CT.map((s,o)=>y.jsxs("div",{className:"boot-line font-mono",style:{fontSize:11.5,color:"var(--text-muted)",display:"flex",gap:8},children:[y.jsx("span",{style:{color:"var(--secondary-text)"},children:"OK"}),y.jsx("span",{children:s})]},o))}),y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:6},className:"font-mono",children:[y.jsx("span",{style:{color:"var(--text-dim)"},children:"PREPARING 3D BUILDING TWIN"}),y.jsx("span",{ref:i,style:{color:"var(--accent-text)",fontWeight:700},children:"0%"})]}),y.jsx("div",{style:{height:4,background:"var(--accent-soft)",borderRadius:99,overflow:"hidden"},children:y.jsx("div",{ref:t,style:{width:"100%",height:"100%",transform:"scaleX(0)",transformOrigin:"left center",background:"linear-gradient(90deg, var(--accent), var(--secondary), var(--coral))"}})})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lg="187",ca={ROTATE:0,DOLLY:1,PAN:2},Jo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},NT=0,l0=1,LT=2,yu=1,DT=2,ol=3,mo=0,si=1,Dr=2,ua=0,yl=1,c0=2,u0=3,d0=4,IT=5,ko=100,UT=101,OT=102,FT=103,kT=104,BT=200,zT=201,HT=202,GT=203,wS=204,TS=205,VT=206,WT=207,jT=208,XT=209,YT=210,qT=211,$T=212,KT=213,ZT=214,op=0,ap=1,lp=2,Yl=3,cp=4,up=5,dp=6,fp=7,bS=0,QT=1,JT=2,kr=0,AS=1,RS=2,CS=3,cg=4,PS=5,NS=6,LS=7,DS=300,wa=301,ql=302,Tf=303,bf=304,$l=1e3,Or=1001,hp=1002,Sn=1003,eb=1004,Oc=1005,Zn=1006,Af=1007,ps=1008,hi=1009,IS=1010,US=1011,Kl=1012,ug=1013,xr=1014,fr=1015,yr=1016,dg=1017,fg=1018,Ta=1020,OS=35902,FS=35899,kS=1021,BS=1022,hr=1023,Ns=1026,ms=1027,zS=1028,hg=1029,go=1030,pg=1031,mg=1033,Su=33776,Mu=33777,Eu=33778,wu=33779,pp=35840,mp=35841,gp=35842,_p=35843,vp=36196,xp=37492,yp=37496,Sp=37488,Mp=37489,ld=37490,Ep=37491,wp=37808,Tp=37809,bp=37810,Ap=37811,Rp=37812,Cp=37813,Pp=37814,Np=37815,Lp=37816,Dp=37817,Ip=37818,Up=37819,Op=37820,Fp=37821,kp=36492,Bp=36494,zp=36495,Hp=36283,Gp=36284,cd=36285,Vp=36286,tb=3200,Wp=0,nb=1,ls="",yn="srgb",ud="srgb-linear",dd="linear",yt="srgb",Rf=7680,ib=519,rb=512,sb=513,ob=514,HS=515,ab=516,lb=517,GS=518,VS=519,cb=35044,f0="300 es",qi=2e3,Zl=2001;function ub(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fd(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function db(){const n=fd("canvas");return n.style.display="block",n}const h0={};function p0(...n){const e="THREE."+n.shift();console.log(e,...n)}function WS(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=WS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ht(...n){n=WS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Tu(...n){const e=n.join(" ");e in h0||(h0[e]=!0,je(...n))}function fb(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const hb={[op]:op,[lp]:dp,[cp]:cp,[Yl]:up,[ap]:ap,[dp]:lp,[fp]:fp,[up]:Yl};class ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=Math.PI/180,jp=180/Math.PI;function sc(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function pb(n,e){return(n%e+e)%e}function Cf(n,e,t){return(1-t)*n+t*e}function mb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gb(n,e){if(e.constructor===Float32Array)return n;const t=gg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _b(n,e){if(e.constructor===Float32Array)return n;const t=gg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const vb={DEG2RAD:bu},Tg=class Tg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tg.prototype.isVector2=!0;let Ve=Tg;class Ls{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],g=s[o+3];if(h!==g||l!==d||c!==p||u!==x){let _=l*d+c*p+u*x+h*g;_<0&&(d=-d,p=-p,x=-x,g=-g,_=-_);let f=1-a;if(_<.9995){const m=Math.acos(_),S=Math.sin(m);f=Math.sin(f*m)/S,a=Math.sin(a*m)/S,l=l*f+d*a,c=c*f+p*a,u=u*f+x*a,h=h*f+g*a}else{l=l*f+d*a,c=c*f+p*a,u=u*f+x*a,h=h*f+g*a;const m=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=m,c*=m,u*=m,h*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-a*p,e[t+2]=c*x+u*p+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bg=class bg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(m0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(m0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pf.copy(this).projectOnVector(e),this.sub(Pf)}reflect(e){return this.sub(Pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bg.prototype.isVector3=!0;let Y=bg;const Pf=new Y,m0=new Ls,Ag=class Ag{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],x=i[8],g=r[0],_=r[3],f=r[6],m=r[1],S=r[4],M=r[7],w=r[2],b=r[5],v=r[8];return s[0]=o*g+a*m+l*w,s[3]=o*_+a*S+l*b,s[6]=o*f+a*M+l*v,s[1]=c*g+u*m+h*w,s[4]=c*_+u*S+h*b,s[7]=c*f+u*M+h*v,s[2]=d*g+p*m+x*w,s[5]=d*_+p*S+x*b,s[8]=d*f+p*M+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=t*h+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=h*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Tu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nf.makeScale(e,t)),this}rotate(e){return Tu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nf.makeRotation(-e)),this}translate(e,t){return Tu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ag.prototype.isMatrix3=!0;let Xe=Ag;const Nf=new Xe,g0=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_0=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xb(){const n={enabled:!0,workingColorSpace:ud,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=da(r.r),r.g=da(r.g),r.b=da(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ls?dd:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ud]:{primaries:e,whitePoint:i,transfer:dd,toXYZ:g0,fromXYZ:_0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:g0,fromXYZ:_0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}const ot=xb();function Br(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let To;class yb{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{To===void 0&&(To=fd("canvas")),To.width=e.width,To.height=e.height;const r=To.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=To}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fd("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Br(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Br(t[i]/255)*255):t[i]=Br(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sb=0;class _g{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=sc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Lf(r[o].image)):s.push(Lf(r[o]))}else s=Lf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yb.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Mb=0;const Df=new Y;class Un extends ks{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,i=Or,r=Or,s=Zn,o=ps,a=hr,l=hi,c=Un.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=sc(),this.name="",this.source=new _g(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Df).x}get height(){return this.source.getSize(Df).y}get depth(){return this.source.getSize(Df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==DS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $l:e.x=e.x-Math.floor(e.x);break;case Or:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $l:e.y=e.y-Math.floor(e.y);break;case Or:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=DS;Un.DEFAULT_ANISOTROPY=1;const Rg=class Rg{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],g=l[2],_=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(p+1)/2,w=(f+1)/2,b=(u+d)/4,v=(h+g)/4,E=(x+_)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=b/i,s=v/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=b/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=v/s,r=E/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-x)*(_-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(_-x)/m,this.y=(h-g)/m,this.z=(d-u)/m,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rg.prototype.isVector4=!0;let Ht=Rg;class Eb extends ks{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new _g(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends Eb{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class jS extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wb extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pd=class pd{constructor(e,t,i,r,s,o,a,l,c,u,h,d,p,x,g,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,p,x,g,_)}set(e,t,i,r,s,o,a,l,c,u,h,d,p,x,g,_){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pd().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/bo.setFromMatrixColumn(e,0).length(),s=1/bo.setFromMatrixColumn(e,1).length(),o=1/bo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d+g*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,x=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,x=a*u,g=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tb,e,bb)}lookAt(e,t,i){const r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Jr.crossVectors(i,li),Jr.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Jr.crossVectors(i,li)),Jr.normalize(),Fc.crossVectors(li,Jr),r[0]=Jr.x,r[4]=Fc.x,r[8]=li.x,r[1]=Jr.y,r[5]=Fc.y,r[9]=li.y,r[2]=Jr.z,r[6]=Fc.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],x=i[2],g=i[6],_=i[10],f=i[14],m=i[3],S=i[7],M=i[11],w=i[15],b=r[0],v=r[4],E=r[8],P=r[12],R=r[1],I=r[5],k=r[9],H=r[13],L=r[2],G=r[6],K=r[10],z=r[14],N=r[3],O=r[7],B=r[11],q=r[15];return s[0]=o*b+a*R+l*L+c*N,s[4]=o*v+a*I+l*G+c*O,s[8]=o*E+a*k+l*K+c*B,s[12]=o*P+a*H+l*z+c*q,s[1]=u*b+h*R+d*L+p*N,s[5]=u*v+h*I+d*G+p*O,s[9]=u*E+h*k+d*K+p*B,s[13]=u*P+h*H+d*z+p*q,s[2]=x*b+g*R+_*L+f*N,s[6]=x*v+g*I+_*G+f*O,s[10]=x*E+g*k+_*K+f*B,s[14]=x*P+g*H+_*z+f*q,s[3]=m*b+S*R+M*L+w*N,s[7]=m*v+S*I+M*G+w*O,s[11]=m*E+S*k+M*K+w*B,s[15]=m*P+S*H+M*z+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],g=e[7],_=e[11],f=e[15],m=l*p-c*d,S=a*p-c*h,M=a*d-l*h,w=o*p-c*u,b=o*d-l*u,v=o*h-a*u;return t*(g*m-_*S+f*M)-i*(x*m-_*w+f*b)+r*(x*S-g*w+f*v)-s*(x*M-g*b+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],g=e[13],_=e[14],f=e[15],m=t*a-i*o,S=t*l-r*o,M=t*c-s*o,w=i*l-r*a,b=i*c-s*a,v=r*c-s*l,E=u*g-h*x,P=u*_-d*x,R=u*f-p*x,I=h*_-d*g,k=h*f-p*g,H=d*f-p*_,L=m*H-S*k+M*I+w*R-b*P+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/L;return e[0]=(a*H-l*k+c*I)*G,e[1]=(r*k-i*H-s*I)*G,e[2]=(g*v-_*b+f*w)*G,e[3]=(d*b-h*v-p*w)*G,e[4]=(l*R-o*H-c*P)*G,e[5]=(t*H-r*R+s*P)*G,e[6]=(_*M-x*v-f*S)*G,e[7]=(u*v-d*M+p*S)*G,e[8]=(o*k-a*R+c*E)*G,e[9]=(i*R-t*k-s*E)*G,e[10]=(x*b-g*M+f*m)*G,e[11]=(h*M-u*b-p*m)*G,e[12]=(a*P-o*I-l*E)*G,e[13]=(t*I-i*P+r*E)*G,e[14]=(g*S-x*w-_*m)*G,e[15]=(u*w-h*S+d*m)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,x=s*h,g=o*u,_=o*h,f=a*h,m=l*c,S=l*u,M=l*h,w=i.x,b=i.y,v=i.z;return r[0]=(1-(g+f))*w,r[1]=(p+M)*w,r[2]=(x-S)*w,r[3]=0,r[4]=(p-M)*b,r[5]=(1-(d+f))*b,r[6]=(_+m)*b,r[7]=0,r[8]=(x+S)*v,r[9]=(_-m)*v,r[10]=(1-(d+g))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=bo.set(r[0],r[1],r[2]).length();const a=bo.set(r[4],r[5],r[6]).length(),l=bo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Hi.copy(this);const c=1/o,u=1/a,h=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=h,Hi.elements[9]*=h,Hi.elements[10]*=h,t.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=qi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let x,g;if(l)x=s/(o-s),g=o*s/(o-s);else if(a===qi)x=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Zl)x=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let x,g;if(l)x=1/(o-s),g=o/(o-s);else if(a===qi)x=-2/(o-s),g=-(o+s)/(o-s);else if(a===Zl)x=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pd.prototype.isMatrix4=!0;let Ot=pd;const bo=new Y,Hi=new Ot,Tb=new Y(0,0,0),bb=new Y(1,1,1),Jr=new Y,Fc=new Y,li=new Y,v0=new Ot,x0=new Ls;class Ds{constructor(e=0,t=0,i=0,r=Ds.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return v0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(v0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return x0.setFromEuler(this),this.setFromQuaternion(x0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ds.DEFAULT_ORDER="XYZ";class vg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ab=0;const y0=new Y,Ao=new Ls,Er=new Ot,kc=new Y,$a=new Y,Rb=new Y,Cb=new Ls,S0=new Y(1,0,0),M0=new Y(0,1,0),E0=new Y(0,0,1),w0={type:"added"},Pb={type:"removed"},Ro={type:"childadded",child:null},If={type:"childremoved",child:null};class wn extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=sc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new Y,t=new Ds,i=new Ls,r=new Y(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Xe}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.premultiply(Ao),this}rotateX(e){return this.rotateOnAxis(S0,e)}rotateY(e){return this.rotateOnAxis(M0,e)}rotateZ(e){return this.rotateOnAxis(E0,e)}translateOnAxis(e,t){return y0.copy(e).applyQuaternion(this.quaternion),this.position.add(y0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(S0,e)}translateY(e){return this.translateOnAxis(M0,e)}translateZ(e){return this.translateOnAxis(E0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kc.copy(e):kc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt($a,kc,this.up):Er.lookAt(kc,$a,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Ao.setFromRotationMatrix(Er),this.quaternion.premultiply(Ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(w0),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pb),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(w0),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,Rb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wn.DEFAULT_UP=new Y(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pr extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nb={type:"move"};class Uf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const _=t.getJointPose(g,i),f=this._getHandJoint(c,g);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nb)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const XS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Bc={h:0,s:0,l:0};function Of(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=pb(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Of(o,s,e+1/3),this.g=Of(o,s,e),this.b=Of(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=yn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const i=XS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return ot.workingToColorSpace(Pn.copy(this),e),Math.round(nt(Pn.r*255,0,255))*65536+Math.round(nt(Pn.g*255,0,255))*256+Math.round(nt(Pn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Pn.copy(this),t);const i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=yn){ot.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,i=Pn.g,r=Pn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Bc);const i=Cf(es.h,Bc.h,t),r=Cf(es.s,Bc.s,t),s=Cf(es.l,Bc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Ye;Ye.NAMES=XS;class Lb extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gi=new Y,wr=new Y,Ff=new Y,Tr=new Y,Co=new Y,Po=new Y,T0=new Y,kf=new Y,Bf=new Y,zf=new Y,Hf=new Ht,Gf=new Ht,Vf=new Ht;class Yi{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gi.subVectors(e,t),r.cross(Gi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gi.subVectors(r,t),wr.subVectors(i,t),Ff.subVectors(e,t);const o=Gi.dot(Gi),a=Gi.dot(wr),l=Gi.dot(Ff),c=wr.dot(wr),u=wr.dot(Ff),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Tr)===null?!1:Tr.x>=0&&Tr.y>=0&&Tr.x+Tr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tr.x),l.addScaledVector(o,Tr.y),l.addScaledVector(a,Tr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Hf.setScalar(0),Gf.setScalar(0),Vf.setScalar(0),Hf.fromBufferAttribute(e,t),Gf.fromBufferAttribute(e,i),Vf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hf,s.x),o.addScaledVector(Gf,s.y),o.addScaledVector(Vf,s.z),o}static isFrontFacing(e,t,i,r){return Gi.subVectors(i,t),wr.subVectors(e,t),Gi.cross(wr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Gi.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Yi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Co.subVectors(r,i),Po.subVectors(s,i),kf.subVectors(e,i);const l=Co.dot(kf),c=Po.dot(kf);if(l<=0&&c<=0)return t.copy(i);Bf.subVectors(e,r);const u=Co.dot(Bf),h=Po.dot(Bf);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Co,o);zf.subVectors(e,s);const p=Co.dot(zf),x=Po.dot(zf);if(x>=0&&p<=x)return t.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Po,a);const _=u*x-p*h;if(_<=0&&h-u>=0&&p-x>=0)return T0.subVectors(s,r),a=(h-u)/(h-u+(p-x)),t.copy(r).addScaledVector(T0,a);const f=1/(_+g+d);return o=g*f,a=d*f,t.copy(i).addScaledVector(Co,o).addScaledVector(Po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class oc{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vi):Vi.fromBufferAttribute(s,o),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zc.copy(i.boundingBox)),zc.applyMatrix4(e.matrixWorld),this.union(zc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),Hc.subVectors(this.max,Ka),No.subVectors(e.a,Ka),Lo.subVectors(e.b,Ka),Do.subVectors(e.c,Ka),ts.subVectors(Lo,No),ns.subVectors(Do,Lo),Ws.subVectors(No,Do);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ws.z,Ws.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ws.z,0,-Ws.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ws.y,Ws.x,0];return!Wf(t,No,Lo,Do,Hc)||(t=[1,0,0,0,1,0,0,0,1],!Wf(t,No,Lo,Do,Hc))?!1:(Gc.crossVectors(ts,ns),t=[Gc.x,Gc.y,Gc.z],Wf(t,No,Lo,Do,Hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const br=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Vi=new Y,zc=new oc,No=new Y,Lo=new Y,Do=new Y,ts=new Y,ns=new Y,Ws=new Y,Ka=new Y,Hc=new Y,Gc=new Y,js=new Y;function Wf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){js.fromArray(n,s);const a=r.x*Math.abs(js.x)+r.y*Math.abs(js.y)+r.z*Math.abs(js.z),l=e.dot(js),c=t.dot(js),u=i.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const rn=new Y,Vc=new Ve;let Db=0;class ao extends ks{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Db++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cb,this.updateRanges=[],this.gpuType=fr,this.version=0,this._normalizationScale=e!==void 0?gg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gb(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_b(e,this.array)}}class YS extends ao{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qS extends ao{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Gn extends ao{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Ib=new oc,Za=new Y,jf=new Y;class xg{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ib.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);const t=Za.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(jf)),this.expandByPoint(Za.copy(e.center).sub(jf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ub=0;const Ti=new Ot,Xf=new wn,Io=new Y,ci=new oc,Qa=new oc,mn=new Y;class Yr extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=sc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ub(e)?qS:YS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Xf.lookAt(e),Xf.updateMatrix(),this.applyMatrix4(Xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xg);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(ci.min,Qa.min),ci.expandByPoint(mn),mn.addVectors(ci.max,Qa.max),ci.expandByPoint(mn)):(ci.expandByPoint(Qa.min),ci.expandByPoint(Qa.max))}ci.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(e,c),mn.add(Io)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ao(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new Y,l[P]=new Y;const u=new Y,h=new Y,d=new Y,p=new Ve,x=new Ve,g=new Ve,_=new Y,f=new Y;function m(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),p.fromBufferAttribute(s,P),x.fromBufferAttribute(s,R),g.fromBufferAttribute(s,I),h.sub(u),d.sub(u),x.sub(p),g.sub(p);const k=1/(x.x*g.y-g.x*x.y);isFinite(k)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(k),f.copy(d).multiplyScalar(x.x).addScaledVector(h,-g.x).multiplyScalar(k),a[P].add(_),a[R].add(_),a[I].add(_),l[P].add(f),l[R].add(f),l[I].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){const I=S[P],k=I.start,H=I.count;for(let L=k,G=k+H;L<G;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new Y,w=new Y,b=new Y,v=new Y;function E(P){b.fromBufferAttribute(r,P),v.copy(b);const R=a[P];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(v,R);const k=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,k)}for(let P=0,R=i.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ao(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,h=new Y;if(e)for(let d=0,p=e.count;d<p;d+=3){const x=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,x=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let f=0;f<u;f++)d[x++]=c[p++]}return new ao(d,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yr,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yf=new Y,Ob=new Y,Fb=new Xe;class Lr{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Yf.subVectors(i,t).cross(Ob.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Yf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Fb.getNormalMatrix(e),r=this.coplanarPoint(Yf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let kb=0;class ac extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=sc(),this.name="",this.type="Material",this.blending=yl,this.side=mo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wS,this.blendDst=TS,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ib,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rf,this.stencilZFail=Rf,this.stencilZPass=Rf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Lr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ar=new Y,qf=new Y,Wc=new Y,jc=new Y;class yg{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ar.copy(this.origin).addScaledVector(this.direction,t),Ar.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){qf.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),jc.copy(this.origin).sub(qf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Wc),a=jc.dot(this.direction),l=-jc.dot(Wc),c=jc.lengthSq(),u=Math.abs(1-o*o);let h,d,p,x;if(u>0)if(h=o*l-a,d=o*a-l,x=s*u,h>=0)if(d>=-x)if(d<=x){const g=1/u;h*=g,d*=g,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(qf).addScaledVector(Wc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ar.subVectors(e.center,this.origin);const i=Ar.dot(this.direction),r=Ar.dot(Ar)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ar)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,x=t.x-o.x,g=t.y-o.y,_=t.z-o.z,f=i.x-o.x,m=i.y-o.y,S=i.z-o.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u);let v,E,P,R,I,k,H,L,G,K,z,N;if(M>=w&&M>=b?(P=l,k=h,G=x,N=f,l>=0?(v=c,E=u,R=d,I=p,H=g,L=_,K=m,z=S):(v=u,E=c,R=p,I=d,H=_,L=g,K=S,z=m)):w>=b?(P=c,k=d,G=g,N=m,c>=0?(v=u,E=l,R=p,I=h,H=_,L=x,K=S,z=f):(v=l,E=u,R=h,I=p,H=x,L=_,K=f,z=S)):(P=u,k=p,G=_,N=S,u>=0?(v=l,E=c,R=h,I=d,H=x,L=g,K=f,z=m):(v=c,E=l,R=d,I=h,H=g,L=x,K=m,z=f)),P===0)return null;const O=v/P,B=E/P,q=1/P,Q=R-O*k,ce=I-B*k,W=H-O*G,ae=L-B*G,xe=K-O*N,Ae=z-B*N,ie=xe*ae-Ae*W,Be=Q*Ae-ce*xe,Ct=W*ce-ae*Q;if(r){if(ie<0||Be<0||Ct<0)return null}else if((ie<0||Be<0||Ct<0)&&(ie>0||Be>0||Ct>0))return null;const Ue=ie+Be+Ct;if(Ue===0)return null;const lt=q*(ie*k+Be*G+Ct*N);return(Ue>0?lt<0:lt>0)?null:this.at(lt/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nn extends ac{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=bS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const b0=new Ot,Xs=new yg,Xc=new xg,A0=new Y,Yc=new Y,qc=new Y,$c=new Y,$f=new Y,Kc=new Y,R0=new Y,Zc=new Y;class oe extends wn{constructor(e=new Yr,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Kc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&($f.fromBufferAttribute(h,e),o?Kc.addScaledVector($f,u):Kc.addScaledVector($f.sub(t),u))}t.add(Kc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(s),Xs.copy(e.ray).recast(e.near),!(Xc.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Xc,A0)===null||Xs.origin.distanceToSquared(A0)>(e.far-e.near)**2))&&(b0.copy(s).invert(),Xs.copy(e.ray).applyMatrix4(b0),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const _=d[x],f=o[_.materialIndex],m=Math.max(_.start,p.start),S=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let M=m,w=S;M<w;M+=3){const b=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);r=Qc(this,f,e,i,c,u,h,b,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let _=x,f=g;_<f;_+=3){const m=a.getX(_),S=a.getX(_+1),M=a.getX(_+2);r=Qc(this,o,e,i,c,u,h,m,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const _=d[x],f=o[_.materialIndex],m=Math.max(_.start,p.start),S=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=m,w=S;M<w;M+=3){const b=M,v=M+1,E=M+2;r=Qc(this,f,e,i,c,u,h,b,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let _=x,f=g;_<f;_+=3){const m=_,S=_+1,M=_+2;r=Qc(this,o,e,i,c,u,h,m,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Bb(n,e,t,i,r,s,o,a){let l;if(e.side===si?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===mo,a),l===null)return null;Zc.copy(a),Zc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Zc);return c<t.near||c>t.far?null:{distance:c,point:Zc.clone(),object:n}}function Qc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Yc),n.getVertexPosition(l,qc),n.getVertexPosition(c,$c);const u=Bb(n,e,t,i,Yc,qc,$c,R0);if(u){const h=new Y;Yi.getBarycoord(R0,Yc,qc,$c,h),r&&(u.uv=Yi.getInterpolatedAttribute(r,a,l,c,h,new Ve)),s&&(u.uv1=Yi.getInterpolatedAttribute(s,a,l,c,h,new Ve)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,l,c,h,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new Y,materialIndex:0};Yi.getNormal(Yc,qc,$c,d.normal),u.face=d,u.barycoord=h}return u}class zb extends Un{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Sn,u=Sn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ys=new xg,Hb=new Ve(.5,.5),Jc=new Y;class Ql{constructor(e=new Lr,t=new Lr,i=new Lr,r=new Lr,s=new Lr,o=new Lr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],x=s[8],g=s[9],_=s[10],f=s[11],m=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,p-u,f-x,w-m).normalize(),r[1].setComponents(c+o,p+u,f+x,w+m).normalize(),r[2].setComponents(c+a,p+h,f+g,w+S).normalize(),r[3].setComponents(c-a,p-h,f-g,w-S).normalize(),i)r[4].setComponents(l,d,_,M).normalize(),r[5].setComponents(c-l,p-d,f-_,w-M).normalize();else if(r[4].setComponents(c-l,p-d,f-_,w-M).normalize(),t===qi)r[5].setComponents(c+l,p+d,f+_,w+M).normalize();else if(t===Zl)r[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);const t=Hb.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Jc.x=r.normal.x>0?e.max.x:e.min.x,Jc.y=r.normal.y>0?e.max.y:e.min.y,Jc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const C0=new Ot;class Sg{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];C0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ql),i[r].setFromProjectionMatrix(C0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ql),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Sg().copy(this)}}class $S extends Un{constructor(e=[],t=wa,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Id extends Un{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends Un{constructor(e,t,i=xr,r,s,o,a=Sn,l=Sn,c,u=Ns,h=1){if(u!==Ns&&u!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _g(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class KS extends ba{constructor(e,t=xr,i=wa,r,s,o=Sn,a=Sn,l,c=Ns){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ZS extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ne extends Yr{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(u,3)),this.setAttribute("uv",new Gn(h,2));function x(g,_,f,m,S,M,w,b,v,E,P){const R=M/v,I=w/E,k=M/2,H=w/2,L=b/2,G=v+1,K=E+1;let z=0,N=0;const O=new Y;for(let B=0;B<K;B++){const q=B*I-H;for(let Q=0;Q<G;Q++){const ce=Q*R-k;O[g]=ce*m,O[_]=q*S,O[f]=L,c.push(O.x,O.y,O.z),O[g]=0,O[_]=0,O[f]=b>0?1:-1,u.push(O.x,O.y,O.z),h.push(Q/v),h.push(1-B/E),z+=1}}for(let B=0;B<E;B++)for(let q=0;q<v;q++){const Q=d+q+G*B,ce=d+q+G*(B+1),W=d+(q+1)+G*(B+1),ae=d+(q+1)+G*B;l.push(Q,ce,ae),l.push(ce,W,ae),N+=6}a.addGroup(p,N,P),p+=N,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ne(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dt extends Yr{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let x=0;const g=[],_=i/2;let f=0;m(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Gn(h,3)),this.setAttribute("normal",new Gn(d,3)),this.setAttribute("uv",new Gn(p,2));function m(){const M=new Y,w=new Y;let b=0;const v=(t-e)/i;for(let E=0;E<=s;E++){const P=[],R=E/s,I=R*(t-e)+e;for(let k=0;k<=r;k++){const H=k/r,L=H*l+a,G=Math.sin(L),K=Math.cos(L);w.x=I*G,w.y=-R*i+_,w.z=I*K,h.push(w.x,w.y,w.z),M.set(G,v,K).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-R),P.push(x++)}g.push(P)}for(let E=0;E<r;E++)for(let P=0;P<s;P++){const R=g[P][E],I=g[P+1][E],k=g[P+1][E+1],H=g[P][E+1];(e>0||P!==0)&&(u.push(R,I,H),b+=3),(t>0||P!==s-1)&&(u.push(I,k,H),b+=3)}c.addGroup(f,b,0),f+=b}function S(M){const w=x,b=new Ve,v=new Y;let E=0;const P=M===!0?e:t,R=M===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,_*R,0),d.push(0,R,0),p.push(.5,.5),x++;const I=x;for(let k=0;k<=r;k++){const L=k/r*l+a,G=Math.cos(L),K=Math.sin(L);v.x=P*K,v.y=_*R,v.z=P*G,h.push(v.x,v.y,v.z),d.push(0,R,0),b.x=G*.5+.5,b.y=K*.5*R+.5,p.push(b.x,b.y),x++}for(let k=0;k<r;k++){const H=w+k,L=I+k;M===!0?u.push(L,L+1,H):u.push(L+1,L,H),E+=3}c.addGroup(f,E,M===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lo extends Yr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,p=[],x=[],g=[],_=[];for(let f=0;f<u;f++){const m=f*d-o;for(let S=0;S<c;S++){const M=S*h-s;x.push(M,-m,0),g.push(0,0,1),_.push(S/a),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const S=m+c*f,M=m+c*(f+1),w=m+1+c*(f+1),b=m+1+c*f;p.push(S,M,b),p.push(M,w,b)}this.setIndex(p),this.setAttribute("position",new Gn(x,3)),this.setAttribute("normal",new Gn(g,3)),this.setAttribute("uv",new Gn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.widthSegments,e.heightSegments)}}class ar extends Yr{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new Y,d=new Y,p=[],x=[],g=[],_=[];for(let f=0;f<=i;f++){const m=[],S=f/i,M=o+S*a,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w);let v=0;f===0&&o===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const P=E/t,R=r+P*s;h.x=-b*Math.cos(R),h.y=w,h.z=b*Math.sin(R),x.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),_.push(P+v,1-S),m.push(c++)}u.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const S=u[f][m+1],M=u[f][m],w=u[f+1][m],b=u[f+1][m+1];(f!==0||o>0)&&p.push(S,M,b),(f!==i-1||l<Math.PI)&&p.push(M,w,b)}this.setIndex(p),this.setAttribute("position",new Gn(x,3)),this.setAttribute("normal",new Gn(g,3)),this.setAttribute("uv",new Gn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Aa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(P0(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(P0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Bn(n){const e={};for(let t=0;t<n.length;t++){const i=Aa(n[t]);for(const r in i)e[r]=i[r]}return e}function P0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gb(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function QS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Vb={clone:Aa,merge:Bn};var Wb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _o extends ac{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wb,this.fragmentShader=jb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Aa(e.uniforms),this.uniformsGroups=Gb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Xb extends _o{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ct extends ac{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wp,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yb extends ac{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qb extends ac{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mg extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class $b extends Mg{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Kf=new Ot,N0=new Y,L0=new Y;class JS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ql,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;N0.setFromMatrixPosition(e.matrixWorld),t.position.copy(N0),L0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(L0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Zl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const eu=new Y,tu=new Ls,ir=new Y;class eM extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,tu,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,ir.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(eu,tu,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,ir.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const is=new Y,D0=new Ve,I0=new Ve;class Ci extends eM{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jp*2*Math.atan(Math.tan(bu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,D0,I0),t.subVectors(I0,D0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kb extends JS{constructor(){super(new Ci(90,1,.5,500)),this.isPointLightShadow=!0}}class U0 extends Mg{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Kb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class tM extends eM{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zb extends JS{constructor(){super(new tM(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class O0 extends Mg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Zb}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Uo=-90,Oo=1;class Xp extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ci(Uo,Oo,e,t);r.layers=this.layers,this.add(r);const s=new Ci(Uo,Oo,e,t);s.layers=this.layers,this.add(s);const o=new Ci(Uo,Oo,e,t);o.layers=this.layers,this.add(o);const a=new Ci(Uo,Oo,e,t);a.layers=this.layers,this.add(a);const l=new Ci(Uo,Oo,e,t);l.layers=this.layers,this.add(l);const c=new Ci(Uo,Oo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Qb extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const F0=new Ot;class Jb{constructor(e,t,i=0,r=1/0){this.ray=new yg(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new vg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return F0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(F0),this}intersectObject(e,t=!0,i=[]){return Yp(e,this,i,t),i.sort(k0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Yp(e[r],this,i,t);return i.sort(k0),i}}function k0(n,e){return n.distance-e.distance}function Yp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Yp(s[o],e,t,!0)}}class B0{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class eA extends ks{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function z0(n,e,t,i){const r=tA(i);switch(t){case kS:return n*e;case zS:return n*e/r.components*r.byteLength;case hg:return n*e/r.components*r.byteLength;case go:return n*e*2/r.components*r.byteLength;case pg:return n*e*2/r.components*r.byteLength;case BS:return n*e*3/r.components*r.byteLength;case hr:return n*e*4/r.components*r.byteLength;case mg:return n*e*4/r.components*r.byteLength;case Su:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eu:case wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mp:case _p:return Math.max(n,16)*Math.max(e,8)/4;case pp:case gp:return Math.max(n,8)*Math.max(e,8)/2;case vp:case xp:case Sp:case Mp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yp:case ld:case Ep:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Np:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Up:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Op:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kp:case Bp:case zp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hp:case Gp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cd:case Vp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tA(n){switch(n){case hi:case IS:return{byteLength:1,components:1};case Kl:case US:case yr:return{byteLength:2,components:1};case dg:case fg:return{byteLength:2,components:4};case xr:case ug:case fr:return{byteLength:4,components:1};case OS:case FS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lg}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lg);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nM(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nA(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){const x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const g=h[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var iA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rA=`#ifdef USE_ALPHAHASH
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
#endif`,sA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cA=`#ifdef USE_AOMAP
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
#endif`,uA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dA=`#ifdef USE_BATCHING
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
#endif`,fA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gA=`#ifdef USE_IRIDESCENCE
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
#endif`,_A=`#ifdef USE_BUMPMAP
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
#endif`,vA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,EA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bA=`#define PI 3.141592653589793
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
} // validated`,AA=`vec3 transformedNormal = objectNormal;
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
#endif`,RA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LA="gl_FragColor = linearToOutputTexel( gl_FragColor );",DA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IA=`#ifdef USE_ENVMAP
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
#endif`,UA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,OA=`#ifdef USE_ENVMAP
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
#endif`,FA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kA=`#ifdef USE_ENVMAP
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
#endif`,BA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,GA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VA=`#ifdef USE_GRADIENTMAP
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
}`,WA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qA=`#ifdef USE_ENVMAP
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
#endif`,$A=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JA=`PhysicalMaterial material;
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
#endif`,eR=`uniform sampler2D dfgLUT;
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
}`,tR=`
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
#endif`,nR=`#if defined( RE_IndirectDiffuse )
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
#endif`,iR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fR=`#if defined( USE_POINTS_UV )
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
#endif`,hR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gR=`#if defined( USE_MORPHCOLORS )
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
#endif`,_R=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vR=`#ifdef USE_MORPHTARGETS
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
#endif`,xR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ER=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TR=`#ifdef USE_NORMALMAP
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
#endif`,bR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HR=`float getShadowMask() {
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
}`,GR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VR=`#ifdef USE_SKINNING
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
#endif`,WR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jR=`#ifdef USE_SKINNING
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
#endif`,XR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$R=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KR=`#ifdef USE_TRANSMISSION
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
#endif`,ZR=`#ifdef USE_TRANSMISSION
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
#endif`,QR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iC=`uniform sampler2D t2D;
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
}`,rC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sC=`uniform float backgroundBlurriness;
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
}`,oC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lC=`#include <common>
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
}`,cC=`#if DEPTH_PACKING == 3200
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
}`,uC=`#define DISTANCE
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
}`,dC=`#define DISTANCE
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
}`,fC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pC=`uniform float scale;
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
}`,mC=`uniform vec3 diffuse;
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
}`,gC=`#include <common>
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
}`,_C=`uniform vec3 diffuse;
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
}`,vC=`#define LAMBERT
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
}`,xC=`#define LAMBERT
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
}`,yC=`#define MATCAP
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
}`,SC=`#define MATCAP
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
}`,MC=`#define NORMAL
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
}`,EC=`#define NORMAL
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
}`,wC=`#define PHONG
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
}`,TC=`#define PHONG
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
}`,bC=`#define STANDARD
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
}`,AC=`#define STANDARD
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
}`,RC=`#define TOON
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
}`,CC=`#define TOON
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
}`,PC=`uniform float size;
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
}`,NC=`uniform vec3 diffuse;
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
}`,LC=`#include <common>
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
}`,DC=`uniform vec3 color;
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
}`,IC=`uniform float rotation;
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
}`,UC=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:iA,alphahash_pars_fragment:rA,alphamap_fragment:sA,alphamap_pars_fragment:oA,alphatest_fragment:aA,alphatest_pars_fragment:lA,aomap_fragment:cA,aomap_pars_fragment:uA,batching_pars_vertex:dA,batching_vertex:fA,begin_vertex:hA,beginnormal_vertex:pA,bsdfs:mA,iridescence_fragment:gA,bumpmap_pars_fragment:_A,clipping_planes_fragment:vA,clipping_planes_pars_fragment:xA,clipping_planes_pars_vertex:yA,clipping_planes_vertex:SA,color_fragment:MA,color_pars_fragment:EA,color_pars_vertex:wA,color_vertex:TA,common:bA,defaultnormal_vertex:AA,displacementmap_pars_vertex:RA,displacementmap_vertex:CA,emissivemap_fragment:PA,emissivemap_pars_fragment:NA,colorspace_fragment:LA,colorspace_pars_fragment:DA,envmap_fragment:IA,envmap_common_pars_fragment:UA,envmap_pars_fragment:OA,envmap_pars_vertex:FA,envmap_physical_pars_fragment:qA,envmap_vertex:kA,fog_vertex:BA,fog_pars_vertex:zA,fog_fragment:HA,fog_pars_fragment:GA,gradientmap_pars_fragment:VA,lightmap_pars_fragment:WA,lights_lambert_fragment:jA,lights_lambert_pars_fragment:XA,lights_pars_begin:YA,lights_toon_fragment:$A,lights_toon_pars_fragment:KA,lights_phong_fragment:ZA,lights_phong_pars_fragment:QA,lights_physical_fragment:JA,lights_physical_pars_fragment:eR,lights_fragment_begin:tR,lights_fragment_maps:nR,lights_fragment_end:iR,lightprobes_pars_fragment:rR,logdepthbuf_fragment:sR,logdepthbuf_pars_fragment:oR,logdepthbuf_pars_vertex:aR,logdepthbuf_vertex:lR,map_fragment:cR,map_pars_fragment:uR,map_particle_fragment:dR,map_particle_pars_fragment:fR,metalnessmap_fragment:hR,metalnessmap_pars_fragment:pR,morphinstance_vertex:mR,morphcolor_vertex:gR,morphnormal_vertex:_R,morphtarget_pars_vertex:vR,morphtarget_vertex:xR,normal_fragment_begin:yR,normal_fragment_maps:SR,normal_pars_fragment:MR,normal_pars_vertex:ER,normal_vertex:wR,normalmap_pars_fragment:TR,clearcoat_normal_fragment_begin:bR,clearcoat_normal_fragment_maps:AR,clearcoat_pars_fragment:RR,iridescence_pars_fragment:CR,opaque_fragment:PR,packing:NR,premultiplied_alpha_fragment:LR,project_vertex:DR,dithering_fragment:IR,dithering_pars_fragment:UR,roughnessmap_fragment:OR,roughnessmap_pars_fragment:FR,shadowmap_pars_fragment:kR,shadowmap_pars_vertex:BR,shadowmap_vertex:zR,shadowmask_pars_fragment:HR,skinbase_vertex:GR,skinning_pars_vertex:VR,skinning_vertex:WR,skinnormal_vertex:jR,specularmap_fragment:XR,specularmap_pars_fragment:YR,tonemapping_fragment:qR,tonemapping_pars_fragment:$R,transmission_fragment:KR,transmission_pars_fragment:ZR,uv_pars_fragment:QR,uv_pars_vertex:JR,uv_vertex:eC,worldpos_vertex:tC,background_vert:nC,background_frag:iC,backgroundCube_vert:rC,backgroundCube_frag:sC,cube_vert:oC,cube_frag:aC,depth_vert:lC,depth_frag:cC,distance_vert:uC,distance_frag:dC,equirect_vert:fC,equirect_frag:hC,linedashed_vert:pC,linedashed_frag:mC,meshbasic_vert:gC,meshbasic_frag:_C,meshlambert_vert:vC,meshlambert_frag:xC,meshmatcap_vert:yC,meshmatcap_frag:SC,meshnormal_vert:MC,meshnormal_frag:EC,meshphong_vert:wC,meshphong_frag:TC,meshphysical_vert:bC,meshphysical_frag:AC,meshtoon_vert:RC,meshtoon_frag:CC,points_vert:PC,points_frag:NC,shadow_vert:LC,shadow_frag:DC,sprite_vert:IC,sprite_frag:UC},we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},lr={basic:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Bn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Bn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Bn([we.points,we.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Bn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Bn([we.common,we.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Bn([we.sprite,we.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Bn([we.common,we.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Bn([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};lr.physical={uniforms:Bn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const nu={r:0,b:0,g:0},OC=new Ot,iM=new Xe;iM.set(-1,0,0,0,1,0,0,0,1);function FC(n,e,t,i,r,s){const o=new Ye(0);let a=r===!0?0:1,l,c,u=null,h=0,d=null;function p(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const M=m.backgroundBlurriness>0;S=e.get(S,M)}return S}function x(m){let S=!1;const M=p(m);M===null?_(o,a):M&&M.isColor&&(_(M,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(m,S){const M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new oe(new Ne(1,1,1),new _o({name:"BackgroundCubeMaterial",uniforms:Aa(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(OC.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iM),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==yt,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new lo(2,2),new _o({name:"BackgroundMaterial",uniforms:Aa(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:mo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,S){m.getRGB(nu,QS(n)),t.buffers.color.setClear(nu.r,nu.g,nu.b,S,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,S=1){o.set(m),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:x,addToRenderList:g,dispose:f}}function kC(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(I,k,H,L,G){let K=!1;const z=h(I,L,H,k);s!==z&&(s=z,c(s.object)),K=p(I,L,H,G),K&&x(I,L,H,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(I,k,H,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,k,H,L){const G=L.wireframe===!0;let K=i[k.id];K===void 0&&(K={},i[k.id]=K);const z=I.isInstancedMesh===!0?I.id:0;let N=K[z];N===void 0&&(N={},K[z]=N);let O=N[H.id];O===void 0&&(O={},N[H.id]=O);let B=O[G];return B===void 0&&(B=d(l()),O[G]=B),B}function d(I){const k=[],H=[],L=[];for(let G=0;G<t;G++)k[G]=0,H[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:H,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,k,H,L){const G=s.attributes,K=k.attributes;let z=0;const N=H.getAttributes();for(const O in N)if(N[O].location>=0){const q=G[O];let Q=K[O];if(Q===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;z++}return s.attributesNum!==z||s.index!==L}function x(I,k,H,L){const G={},K=k.attributes;let z=0;const N=H.getAttributes();for(const O in N)if(N[O].location>=0){let q=K[O];q===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),G[O]=Q,z++}s.attributes=G,s.attributesNum=z,s.index=L}function g(){const I=s.newAttributes;for(let k=0,H=I.length;k<H;k++)I[k]=0}function _(I){f(I,0)}function f(I,k){const H=s.newAttributes,L=s.enabledAttributes,G=s.attributeDivisors;H[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),G[I]!==k&&(n.vertexAttribDivisor(I,k),G[I]=k)}function m(){const I=s.newAttributes,k=s.enabledAttributes;for(let H=0,L=k.length;H<L;H++)k[H]!==I[H]&&(n.disableVertexAttribArray(H),k[H]=0)}function S(I,k,H,L,G,K,z){z===!0?n.vertexAttribIPointer(I,k,H,G,K):n.vertexAttribPointer(I,k,H,L,G,K)}function M(I,k,H,L){g();const G=L.attributes,K=H.getAttributes(),z=k.defaultAttributeValues;for(const N in K){const O=K[N];if(O.location>=0){let B=G[N];if(B===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){const q=B.normalized,Q=B.itemSize,ce=e.get(B);if(ce===void 0)continue;const W=ce.buffer,ae=ce.type,xe=ce.bytesPerElement,Ae=ae===n.INT||ae===n.UNSIGNED_INT||B.gpuType===ug;if(B.isInterleavedBufferAttribute){const ie=B.data,Be=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ct=B.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Ue=0;Ue<O.locationSize;Ue++)f(O.location+Ue,ie.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ue=0;Ue<O.locationSize;Ue++)_(O.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Ue=0;Ue<O.locationSize;Ue++)S(O.location+Ue,Q/O.locationSize,ae,q,Be*xe,(Ct+Q/O.locationSize*Ue)*xe,Ae)}else{if(B.isInstancedBufferAttribute){for(let ie=0;ie<O.locationSize;ie++)f(O.location+ie,B.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ie=0;ie<O.locationSize;ie++)_(O.location+ie);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ie=0;ie<O.locationSize;ie++)S(O.location+ie,Q/O.locationSize,ae,q,Q*xe,Q/O.locationSize*ie*xe,Ae)}}else if(z!==void 0){const q=z[N];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(O.location,q);break;case 3:n.vertexAttrib3fv(O.location,q);break;case 4:n.vertexAttrib4fv(O.location,q);break;default:n.vertexAttrib1fv(O.location,q)}}}}m()}function w(){P();for(const I in i){const k=i[I];for(const H in k){const L=k[H];for(const G in L){const K=L[G];for(const z in K)u(K[z].object),delete K[z];delete L[G]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;const k=i[I.id];for(const H in k){const L=k[H];for(const G in L){const K=L[G];for(const z in K)u(K[z].object),delete K[z];delete L[G]}}delete i[I.id]}function v(I){for(const k in i){const H=i[k];for(const L in H){const G=H[L];if(G[I.id]===void 0)continue;const K=G[I.id];for(const z in K)u(K[z].object),delete K[z];delete G[I.id]}}}function E(I){for(const k in i){const H=i[k],L=I.isInstancedMesh===!0?I.id:0,G=H[L];if(G!==void 0){for(const K in G){const z=G[K];for(const N in z)u(z[N].object),delete z[N];delete G[K]}delete H[L],Object.keys(H).length===0&&delete i[k]}}}function P(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:_,disableUnusedAttributes:m}}function BC(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function zC(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==hr&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const E=v===yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hi&&v!==fr&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function HC(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Lr,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const x=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):c();else{const m=s?0:i,S=m*4;let M=f.clippingState||null;l.value=M,M=u(x,d,S,p);for(let w=0;w!==S;++w)M[w]=t[w];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,x){const g=h!==null?h.length:0;let _=null;if(g!==0){if(_=l.value,x!==!0||_===null){const f=p+g*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<f)&&(_=new Float32Array(f));for(let S=0,M=p;S!==g;++S,M+=4)o.copy(h[S]).applyMatrix4(m,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}class Eg extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $S(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ne(5,5,5),s=new _o({name:"CubemapFromEquirect",uniforms:Aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:ua});s.uniforms.tEquirect.value=t;const o=new oe(r,s),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=Zn),new Xp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const H0=256,GC=3,VC=20,rM=256,sM=16,WC=3,jC=new Y,XC=new Ye;class hd{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xp(1,10,null),this._boxMesh=new oe(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=jC}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(XC));const _=new Xp(i,r,u);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(H0,mb(e))}_fromTexture(e,t){e.mapping===wa||e.mapping===ql?this._setSize(e.image.length===0?H0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=G0(e,!1,!1),i=Math.log2(e)-GC;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=G0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wa||e.mapping===ql?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YC(),this._integrationMaterial=qC());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/sM);for(let o=0;o<=i;o++){const a=hd.lodToRoughness(o,i);if(o>i-WC)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(rM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$C());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function G0(n,e,t){return new Eg(n,{minFilter:ps,generateMipmaps:e,type:yr,colorSpace:ud,depthBuffer:t})}function lc(n,e,t){return new _o({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:si,blending:ua,depthTest:!1,depthWrite:!1})}function YC(){return lc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rM}u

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
	`)}function qC(){return lc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sM}},`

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
	`)}function $C(){return lc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VC}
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
	`)}function V0(){return lc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(){return lc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function KC(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Tf||p===bf)if(e.has(d)){const x=e.get(d).texture;return a(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const g=new Eg(x.height);return g.fromEquirectangularTexture(n,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,x=p===Tf||p===bf,g=p===wa||p===ql;if(x||g){let _=t.get(d);const f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new hd(n)),_=x?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const m=d.image;return x&&m&&m.height>0||g&&m&&l(m)?(i===null&&(i=new hd(n)),_=x?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function a(d,p){return p===Tf?d.mapping=wa:p===bf&&(d.mapping=ql),d}function l(d){let p=0;const x=6;for(let g=0;g<x;g++)d[g]!==void 0&&p++;return p===x}function c(d){const p=d.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ZC(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Tu("WebGLRenderer: "+i+" extension not supported."),r}}}function QC(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);const g=s.get(x);g&&(e.remove(g),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,g){return r[g.id]!==void 0||(g.addEventListener("dispose",a),r[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(x){const g=x.attributes;for(const _ in g)e.update(g[_],n.ARRAY_BUFFER)}function h(x){const g=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const m=g!==null?g.array.length:_.array.length/3-1,S=_.count>=65535?qS:YS,M=new S(Math.ceil(m/3)*6,1),w=M.array;if(g!==null){const v=g.array;f=g.version;for(let E=0,P=0;E<m;E+=3){const R=v[E+0],I=v[E+1],k=v[E+2];w[P++]=R,w[P++]=I,w[P++]=I,w[P++]=k,w[P++]=k,w[P++]=R}}else{f=_.version;for(let v=0,E=0;v<m;v+=3){const P=v+0,R=v+1,I=v+2;w[E++]=P,w[E++]=R,w[E++]=R,w[E++]=I,w[E++]=I,w[E++]=P}}M.version=f;const b=s.get(x);b&&e.remove(b),s.set(x,M)}function d(x){const g=s.get(x);if(g){const _=x.index;_!==null&&g.version<_.version&&h(x)}else h(x);return s.get(x)}function p(){for(const x in r){const g=r[x].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function JC(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function e2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function t2(n,e,t){const i=new WeakMap,r=new Ht;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let R=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;x===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let w=a.attributes.position.count*M,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const v=new Float32Array(w*b*4*h),E=new jS(v,w,b,h);E.type=fr,E.needsUpdate=!0;const P=M*4;for(let I=0;I<h;I++){const k=f[I],H=m[I],L=S[I],G=w*b*4*I;for(let K=0;K<k.count;K++){const z=K*P;x===!0&&(r.fromBufferAttribute(k,K),v[G+z+0]=r.x,v[G+z+1]=r.y,v[G+z+2]=r.z,v[G+z+3]=0),g===!0&&(r.fromBufferAttribute(H,K),v[G+z+4]=r.x,v[G+z+5]=r.y,v[G+z+6]=r.z,v[G+z+7]=0),_===!0&&(r.fromBufferAttribute(L,K),v[G+z+8]=r.x,v[G+z+9]=r.y,v[G+z+10]=r.z,v[G+z+11]=L.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new Ve(w,b)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const g=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function n2(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const i2={[AS]:"LINEAR_TONE_MAPPING",[RS]:"REINHARD_TONE_MAPPING",[CS]:"CINEON_TONE_MAPPING",[cg]:"ACES_FILMIC_TONE_MAPPING",[NS]:"AGX_TONE_MAPPING",[LS]:"NEUTRAL_TONE_MAPPING",[PS]:"CUSTOM_TONE_MAPPING"};function r2(n,e,t,i,r,s){const o=new _r(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Yr;u.setAttribute("position",new Gn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Gn([0,2,0,0,2,0],2));const h=new Xb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(u,h),p=new tM(-1,1,1,-1,0,1);let x=null,g=null,_=!1,f,m=null,S=[],M=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let v=0;v<S.length;v++){const E=S[v];E.setSize&&E.setSize(w,b)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const b=o.width,v=o.height;S.length>0&&a===null&&(a=new _r(b,v,{type:yr,depthBuffer:!1,stencilBuffer:!1}),l=new _r(b,v,{type:yr,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&S.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ba(b,v),s===!0&&(c.format=ms,c.type=Ta)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<S.length;P++){const R=S[P];R.setSize&&R.setSize(b,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(_||w.toneMapping===kr&&S.length===0)return!1;if(m=b,b!==null){const v=b.width,E=b.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=kr,!0},this.hasRenderPass=function(){return M},this.end=function(w,b){w.toneMapping=f,_=!0;let v=o,E=a;for(let P=0;P<S.length;P++){const R=S[P];R.enabled!==!1&&(R.render(w,E,v,b),R.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(x!==w.outputColorSpace||g!==w.toneMapping){x=w.outputColorSpace,g=w.toneMapping,h.defines={},ot.getTransfer(x)===yt&&(h.defines.SRGB_TRANSFER="");const P=i2[g];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(m),w.render(d,p),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const oM=new Un,aM=new ba(1,1),lM=new KS(1),cM=new jS,uM=new wb,dM=new $S,j0=[],X0=[],Y0=new Float32Array(16),q0=new Float32Array(9),$0=new Float32Array(4);function Na(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=j0[r];if(s===void 0&&(s=new Float32Array(r),j0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ud(n,e){let t=X0[e];t===void 0&&(t=new Int32Array(e),X0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function s2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function a2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function l2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function c2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,i))return;$0.set(i),n.uniformMatrix2fv(this.addr,!1,$0),hn(t,i)}}function u2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,i))return;q0.set(i),n.uniformMatrix3fv(this.addr,!1,q0),hn(t,i)}}function d2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,i))return;Y0.set(i),n.uniformMatrix4fv(this.addr,!1,Y0),hn(t,i)}}function f2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function h2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function p2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function m2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function g2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function v2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function x2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Od(n){return n.version===0&&(n.compareFunction=VS,n.needsUpdate=!0),n}function y2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Od(aM):s=oM,t.setTexture2D(e||s,r)}function S2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||uM,r)}function M2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Od(lM):s=dM,t.setTextureCube(e||s,r)}function E2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cM,r)}function w2(n){switch(n){case 5126:return s2;case 35664:return o2;case 35665:return a2;case 35666:return l2;case 35674:return c2;case 35675:return u2;case 35676:return d2;case 5124:case 35670:return f2;case 35667:case 35671:return h2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return _2;case 36295:return v2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return E2}}function T2(n,e){n.uniform1fv(this.addr,e)}function b2(n,e){const t=Na(e,this.size,2);n.uniform2fv(this.addr,t)}function A2(n,e){const t=Na(e,this.size,3);n.uniform3fv(this.addr,t)}function R2(n,e){const t=Na(e,this.size,4);n.uniform4fv(this.addr,t)}function C2(n,e){const t=Na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function P2(n,e){const t=Na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function N2(n,e){const t=Na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L2(n,e){n.uniform1iv(this.addr,e)}function D2(n,e){n.uniform2iv(this.addr,e)}function I2(n,e){n.uniform3iv(this.addr,e)}function U2(n,e){n.uniform4iv(this.addr,e)}function O2(n,e){n.uniform1uiv(this.addr,e)}function F2(n,e){n.uniform2uiv(this.addr,e)}function k2(n,e){n.uniform3uiv(this.addr,e)}function B2(n,e){n.uniform4uiv(this.addr,e)}function z2(n,e,t){const i=this.cache,r=e.length,s=Ud(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Od(aM):o=oM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function H2(n,e,t){const i=this.cache,r=e.length,s=Ud(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||uM,s[o])}function G2(n,e,t){const i=this.cache,r=e.length,s=Ud(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Od(lM):o=dM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function V2(n,e,t){const i=this.cache,r=e.length,s=Ud(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cM,s[o])}function W2(n){switch(n){case 5126:return T2;case 35664:return b2;case 35665:return A2;case 35666:return R2;case 35674:return C2;case 35675:return P2;case 35676:return N2;case 5124:case 35670:return L2;case 35667:case 35671:return D2;case 35668:case 35672:return I2;case 35669:case 35673:return U2;case 5125:return O2;case 36294:return F2;case 36295:return k2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return H2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return V2}}class j2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w2(t.type)}}class X2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W2(t.type)}}class Y2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Zf=/(\w+)(\])?(\[|\.)?/g;function K0(n,e){n.seq.push(e),n.map[e.id]=e}function q2(n,e,t){const i=n.name,r=i.length;for(Zf.lastIndex=0;;){const s=Zf.exec(i),o=Zf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){K0(t,c===void 0?new j2(a,n,e):new X2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Y2(a),K0(t,h)),t=h}}}class Au{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);q2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Z0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $2=37297;let K2=0;function Z2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Q0=new Xe;function Q2(n){ot._getMatrix(Q0,ot.workingColorSpace,n);const e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case dd:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function J0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Z2(n.getShaderSource(e),a)}else return s}function J2(n,e){const t=Q2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const eP={[AS]:"Linear",[RS]:"Reinhard",[CS]:"Cineon",[cg]:"ACESFilmic",[NS]:"AgX",[LS]:"Neutral",[PS]:"Custom"};function tP(n,e){const t=eP[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const iu=new Y;function nP(){ot.getLuminanceCoefficients(iu);const n=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iP(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function rP(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sP(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function al(n){return n!==""}function ev(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oP=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(n){return n.replace(oP,aP)}function aP(n,e){const t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qp(t)}const lP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nv(n){return n.replace(lP,cP)}function cP(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function iv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const uP={[yu]:"SHADOWMAP_TYPE_PCF",[ol]:"SHADOWMAP_TYPE_VSM"};function dP(n){return uP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const fP={[ql]:"ENVMAP_MODE_REFRACTION"};function hP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pP={[bS]:"ENVMAP_BLENDING_MULTIPLY",[QT]:"ENVMAP_BLENDING_MIX",[JT]:"ENVMAP_BLENDING_ADD"};function mP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pP[n.combine]||"ENVMAP_BLENDING_NONE"}function gP(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=dP(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hP(t),h=mP(t),d=iP(t),p=rP(s),x=r.createProgram();let g,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(al).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(al).join(`
`),_.length>0&&(_+=`
`)):(g=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),_=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?Ze.tonemapping_pars_fragment:"",t.toneMapping!==kr?tP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,J2("linearToOutputTexel",t.outputColorSpace),nP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(al).join(`
`)),o=qp(o),o=ev(o,t),o=tv(o,t),a=qp(a),a=ev(a,t),a=tv(a,t),o=nv(o),a=nv(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",t.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=f+g+o,S=f+_+a,M=Z0(r,r.VERTEX_SHADER,m),w=Z0(r,r.FRAGMENT_SHADER,S);r.attachShader(x,M),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(R){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(M)||"",H=r.getShaderInfoLog(w)||"",L=I.trim(),G=k.trim(),K=H.trim();let z=!0,N=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,w);else{const O=J0(r,M,"vertex"),B=J0(r,w,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+O+`
`+B)}else L!==""?je("WebGLProgram: Program Info Log:",L):(G===""||K==="")&&(N=!1);N&&(R.diagnostics={runnable:z,programLog:L,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:_}})}r.deleteShader(M),r.deleteShader(w),v=new Au(r,x),E=sP(r,x)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(x,$2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let _P=0;class vP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new xP(e),t.set(e,i)),i}}class xP{constructor(e){this.id=_P++,this.code=e,this.usedTimes=0}}function yP(n){return n===go||n===ld||n===cd}function SP(n,e,t,i,r,s){const o=new vg,a=new vP,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,E,P,R,I,k){const H=R.fog,L=I.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||G,K),N=d[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=B!==void 0?B.length:0;let Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let ce,W,ae,xe;if(N){const Se=lr[N];ce=Se.vertexShader,W=Se.fragmentShader}else{ce=v.vertexShader,W=v.fragmentShader;const Se=a.getVertexShaderStage(v),ft=a.getFragmentShaderStage(v);a.update(v,Se,ft),ae=Se.id,xe=ft.id}const Ae=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,Ct=I.isBatchedMesh===!0,Ue=!!v.map,lt=!!v.matcap,pt=!!z,ze=pt&&z.isPMREMTexture===!0,Tt=!!v.aoMap,Mt=!!v.lightMap,$t=!!v.bumpMap&&v.wireframe===!1,dt=!!v.normalMap,Fn=!!v.displacementMap,We=!!v.emissiveMap,ke=!!v.metalnessMap,gt=!!v.roughnessMap,$=v.anisotropy>0,D=v.clearcoat>0,Qe=v.diffuseRoughness>0,Je=v.dispersion>0,_t=v.retroreflectivity>0,ye=v.iridescence>0,Wt=v.sheen>0,Fe=v.transmission>0,He=$&&!!v.anisotropyMap,C=D&&!!v.clearcoatMap,T=D&&!!v.clearcoatNormalMap,X=D&&!!v.clearcoatRoughnessMap,se=Qe&&!!v.diffuseRoughnessMap,re=ye&&!!v.iridescenceMap,he=ye&&!!v.iridescenceThicknessMap,_e=Wt&&!!v.sheenColorMap,ee=Wt&&!!v.sheenRoughnessMap,te=!!v.specularMap,pe=!!v.specularColorMap,U=!!v.specularIntensityMap,ne=Fe&&!!v.transmissionMap,J=Fe&&!!v.thicknessMap,me=!!v.gradientMap,de=!!v.alphaMap,fe=v.alphaTest>0,Ie=!!v.alphaHash,$e=!!v.extensions;let le=kr;v.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(le=n.toneMapping);const Oe=ze?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qe={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:W,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Ct,batchingColor:Ct&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:lt,envMap:pt,envMapMode:pt&&z.mapping,envMapPMREM:ze,envMapMaxLod:ze?Oe.length-1:null,envMapSize:ze?Oe[0].width:null,aoMap:Tt,lightMap:Mt,bumpMap:$t,normalMap:dt,displacementMap:Fn,emissiveMap:We,normalMapObjectSpace:dt&&v.normalMapType===nb,normalMapTangentSpace:dt&&v.normalMapType===Wp,packedNormalMap:dt&&v.normalMapType===Wp&&yP(v.normalMap.format),metalnessMap:ke,roughnessMap:gt,anisotropy:$,anisotropyMap:He,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Qe,diffuseRoughnessMap:se,dispersion:Je,retroreflection:_t,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:he,sheen:Wt,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:te,specularColorMap:pe,specularIntensityMap:U,transmission:Fe,transmissionMap:ne,thicknessMap:J,gradientMap:me,opaque:v.transparent===!1&&v.blending===yl&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:Ie,combine:v.combine,mapUv:Ue&&p(v.map.channel),aoMapUv:Tt&&p(v.aoMap.channel),lightMapUv:Mt&&p(v.lightMap.channel),bumpMapUv:$t&&p(v.bumpMap.channel),normalMapUv:dt&&p(v.normalMap.channel),displacementMapUv:Fn&&p(v.displacementMap.channel),emissiveMapUv:We&&p(v.emissiveMap.channel),metalnessMapUv:ke&&p(v.metalnessMap.channel),roughnessMapUv:gt&&p(v.roughnessMap.channel),anisotropyMapUv:He&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:te&&p(v.specularMap.channel),specularColorMapUv:pe&&p(v.specularColorMap.channel),specularIntensityMapUv:U&&p(v.specularIntensityMap.channel),transmissionMapUv:ne&&p(v.transmissionMap.channel),thicknessMapUv:J&&p(v.thicknessMap.channel),alphaMapUv:de&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(dt||$),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ue||de),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dr,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function g(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(_(E,v),f(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function _(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const E=d[v.type];let P;if(E){const R=lr[E];P=Vb.clone(R.uniforms)}else P=v.uniforms;return P}function S(v,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new gP(n,E,v,r),c.push(P),u.set(E,P)),P}function M(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:m,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function MP(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function EP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,x,g,_,f){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:x,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:_,group:f},n[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=x,m.materialVariant=o(d),m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=f),e++,m}function l(d,p,x,g,_,f,m){m.reversedDepth===!0&&(_=-_);const S=a(d,p,x,g,_,f);x.transmission>0?i.push(S):x.transparent===!0?r.push(S):t.push(S)}function c(d,p,x,g,_,f){const m=a(d,p,x,g,_,f);x.transmission>0?i.unshift(m):x.transparent===!0?r.unshift(m):t.unshift(m)}function u(d,p){t.length>1&&t.sort(d||EP),i.length>1&&i.sort(p||rv),r.length>1&&r.sort(p||rv)}function h(){for(let d=e,p=n.length;d<p;d++){const x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function wP(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new sv,n.set(i,[o])):r>=s.length?(o=new sv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function TP(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Ye};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function bP(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let AP=0;function RP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CP(n){const e=new TP,t=bP(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);const r=new Y,s=new Ot,o=new Ot;function a(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,x=0,g=0,_=0,f=0,m=0,S=0,M=0,w=0,b=0,v=0,E=0,P=0,R=0;c.sort(RP);for(let k=0,H=c.length;k<H;k++){const L=c[k],G=L.color,K=L.intensity,z=L.distance;let N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===go?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*K,h+=G.g*K,d+=G.b*K;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],K);R++}else if(L.isSunLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=N;const Q=B.getViewportCount();for(let ce=0;ce<Q;ce++)i.sunShadowMatrix[g+ce]=B.getMatrix(ce),i.sunShadowCascade[g+ce]=B._cascadeData[ce];g+=Q,x++}i.sun[p]=O,p++}else if(L.isDirectionalLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[_]=q,i.directionalShadowMap[_]=N,i.directionalShadowMatrix[_]=L.shadow.matrix,w++}i.directional[_]=O,_++}else if(L.isSpotLight){const O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(G).multiplyScalar(K),O.distance=z,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[m]=O;const B=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,B.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[m]=B.matrix,L.castShadow){const q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=N,v++}m++}else if(L.isRectAreaLight){const O=e.get(L);O.color.copy(G).multiplyScalar(K),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=O,S++}else if(L.isPointLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=L.shadow.matrix,b++}i.point[f]=O,f++}else if(L.isHemisphereLight){const O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(K),O.groundColor.copy(L.groundColor).multiplyScalar(K),i.hemi[M]=O,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const I=i.hash;(I.sunLength!==p||I.directionalLength!==_||I.pointLength!==f||I.spotLength!==m||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==x||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=_,i.spot.length=m,i.rectArea.length=S,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,I.sunLength=p,I.directionalLength=_,I.pointLength=f,I.spotLength=m,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=x,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=R,i.version=AP++)}function l(c,u){let h=0,d=0,p=0,x=0,g=0,_=0;const f=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const M=c[m];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(M.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),x++}else if(M.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const w=i.hemi[_];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:i}}function ov(n){const e=new CP(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PP(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ov(n),e.set(r,[a])):s>=o.length?(a=new ov(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const NP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LP=`uniform sampler2D shadow_pass;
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
}`,DP=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],IP=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],av=new Ot,Ja=new Y,Qf=new Y;function UP(n,e,t){let i=new Ql;const r=new Ve,s=new Ve,o=new Ht,a=new Yb,l=new qb,c={},u=t.maxTextureSize,h={[mo]:si,[si]:mo,[Dr]:Dr},d=new _o({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:NP,fragmentShader:LP}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const x=new Yr;x.setAttribute("position",new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new oe(x,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let f=this.type;this.render=function(b,v,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===DT&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yu);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ua),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=f!==this.type;H&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=b.length;L<G;L++){const K=b[L],z=K.shadow;if(z===void 0){je("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const N=z.getFrameExtents();r.multiply(N),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,z.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ol){if(K.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _r(r.x,r.y,{format:go,type:yr,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new ba(r.x,r.y,fr),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=Ns,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Sn,z.map.depthTexture.magFilter=Sn}else K.isPointLight?(z.map=new Eg(r.x),z.map.depthTexture=new KS(r.x,xr)):(z.map=new _r(r.x,r.y),z.map.depthTexture=new ba(r.x,r.y,xr)),z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=Ns,this.type===yu?(z.map.depthTexture.compareFunction=O?GS:HS,z.map.depthTexture.minFilter=Zn,z.map.depthTexture.magFilter=Zn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Sn,z.map.depthTexture.magFilter=Sn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const B=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();K.isPointLight!==!0&&z.updateMatrices(K,E);const q=z.camera.layers.mask&4294967294?z.camera.layers:E.layers;for(let Q=0;Q<B;Q++){const ce=z.getCamera(Q);if(K.isPointLight){const W=z.camera,ae=z.matrix,xe=K.distance||W.far;xe!==W.far&&(W.far=xe,W.updateProjectionMatrix()),Ja.setFromMatrixPosition(K.matrixWorld),W.position.copy(Ja),Qf.copy(W.position),Qf.add(DP[Q]),W.up.copy(IP[Q]),W.lookAt(Qf),W.updateMatrixWorld(),ae.makeTranslation(-Ja.x,-Ja.y,-Ja.z),av.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(av,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(z.map),n.clear());const W=z.getViewport(Q);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),k.viewport(o)}i=z.getFrustum(Q),M(v,E,ce,K,q,this.type)}z.isPointLightShadow!==!0&&this.type===ol&&m(z,E),z.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(P,R,I)};function m(b,v){const E=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new _r(r.x,r.y,{format:go,type:yr}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,E,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,E,p,g,null)}function S(b,v,E,P){let R=null;const I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=R.uuid,H=v.uuid;let L=c[k];L===void 0&&(L={},c[k]=L);let G=L[H];G===void 0&&(G=R.clone(),L[H]=G,v.addEventListener("dispose",w)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,P===ol?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=n.properties.get(R);k.light=E}return R}function M(b,v,E,P,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ol)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const L=e.update(b),G=b.material;if(Array.isArray(G)){const K=L.groups;for(let z=0,N=K.length;z<N;z++){const O=K[z],B=G[O.materialIndex];if(B&&B.visible){const q=S(b,B,P,I);b.onBeforeShadow(n,b,v,E,L,q,O),n.renderBufferDirect(E,null,L,q,b,O),b.onAfterShadow(n,b,v,E,L,q,O)}}}else if(G.visible){const K=S(b,G,P,I);b.onBeforeShadow(n,b,v,E,L,K,null),n.renderBufferDirect(E,null,L,K,b,null),b.onAfterShadow(n,b,v,E,L,K,null)}}const H=b.children;for(let L=0,G=H.length;L<G;L++)M(H[L],v,E,P,R,I)}function w(b){b.target.removeEventListener("dispose",w);for(const E in c){const P=c[E],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function OP(n,e){function t(){let U=!1;const ne=new Ht;let J=null;const me=new Ht(0,0,0,0);return{setMask:function(de){J!==de&&!U&&(n.colorMask(de,de,de,de),J=de)},setLocked:function(de){U=de},setClear:function(de,fe,Ie,$e,le){le===!0&&(de*=$e,fe*=$e,Ie*=$e),ne.set(de,fe,Ie,$e),me.equals(ne)===!1&&(n.clearColor(de,fe,Ie,$e),me.copy(ne))},reset:function(){U=!1,J=null,me.set(-1,0,0,0)}}}function i(){let U=!1,ne=!1,J=null,me=null,de=null;return{setReversed:function(fe){if(ne!==fe){const Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=fe;const $e=de;de=null,this.setClear($e)}},getReversed:function(){return ne},setTest:function(fe){fe?ie(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(fe){J!==fe&&!U&&(n.depthMask(fe),J=fe)},setFunc:function(fe){if(ne&&(fe=hb[fe]),me!==fe){switch(fe){case op:n.depthFunc(n.NEVER);break;case ap:n.depthFunc(n.ALWAYS);break;case lp:n.depthFunc(n.LESS);break;case Yl:n.depthFunc(n.LEQUAL);break;case cp:n.depthFunc(n.EQUAL);break;case up:n.depthFunc(n.GEQUAL);break;case dp:n.depthFunc(n.GREATER);break;case fp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=fe}},setLocked:function(fe){U=fe},setClear:function(fe){de!==fe&&(de=fe,ne&&(fe=1-fe),n.clearDepth(fe))},reset:function(){U=!1,J=null,me=null,de=null,ne=!1}}}function r(){let U=!1,ne=null,J=null,me=null,de=null,fe=null,Ie=null,$e=null,le=null;return{setTest:function(Oe){U||(Oe?ie(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!U&&(n.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,qe,Se){(J!==Oe||me!==qe||de!==Se)&&(n.stencilFunc(Oe,qe,Se),J=Oe,me=qe,de=Se)},setOp:function(Oe,qe,Se){(fe!==Oe||Ie!==qe||$e!==Se)&&(n.stencilOp(Oe,qe,Se),fe=Oe,Ie=qe,$e=Se)},setLocked:function(Oe){U=Oe},setClear:function(Oe){le!==Oe&&(n.clearStencil(Oe),le=Oe)},reset:function(){U=!1,ne=null,J=null,me=null,de=null,fe=null,Ie=null,$e=null,le=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,x=[],g=null,_=!1,f=null,m=null,S=null,M=null,w=null,b=null,v=null,E=new Ye(0,0,0),P=0,R=!1,I=null,k=null,H=null,L=null,G=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,N=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=N>=2);let B=null,q={};const Q=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),W=new Ht().fromArray(Q),ae=new Ht().fromArray(ce);function xe(U,ne,J,me){const de=new Uint8Array(4),fe=n.createTexture();n.bindTexture(U,fe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<J;Ie++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(ne+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return fe}const Ae={};Ae[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Yl),$t(!1),dt(l0),ie(n.CULL_FACE),Tt(ua);function ie(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Be(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ct(U,ne){return d[U]!==ne?(n.bindFramebuffer(U,ne),d[U]=ne,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ne),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ue(U,ne){let J=x,me=!1;if(U){J=p.get(ne),J===void 0&&(J=[],p.set(ne,J));const de=U.textures;if(J.length!==de.length||J[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ie=de.length;fe<Ie;fe++)J[fe]=n.COLOR_ATTACHMENT0+fe;J.length=de.length,me=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,me=!0);me&&n.drawBuffers(J)}function lt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const pt={[ko]:n.FUNC_ADD,[UT]:n.FUNC_SUBTRACT,[OT]:n.FUNC_REVERSE_SUBTRACT};pt[FT]=n.MIN,pt[kT]=n.MAX;const ze={[BT]:n.ZERO,[zT]:n.ONE,[HT]:n.SRC_COLOR,[wS]:n.SRC_ALPHA,[YT]:n.SRC_ALPHA_SATURATE,[jT]:n.DST_COLOR,[VT]:n.DST_ALPHA,[GT]:n.ONE_MINUS_SRC_COLOR,[TS]:n.ONE_MINUS_SRC_ALPHA,[XT]:n.ONE_MINUS_DST_COLOR,[WT]:n.ONE_MINUS_DST_ALPHA,[qT]:n.CONSTANT_COLOR,[$T]:n.ONE_MINUS_CONSTANT_COLOR,[KT]:n.CONSTANT_ALPHA,[ZT]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(U,ne,J,me,de,fe,Ie,$e,le,Oe){if(U===ua){_===!0&&(Be(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),U!==IT){if(U!==f||Oe!==R){if((m!==ko||w!==ko)&&(n.blendEquation(n.FUNC_ADD),m=ko,w=ko),Oe)switch(U){case yl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c0:n.blendFunc(n.ONE,n.ONE);break;case u0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case d0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case c0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case u0:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case d0:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}S=null,M=null,b=null,v=null,E.set(0,0,0),P=0,f=U,R=Oe}return}de=de||ne,fe=fe||J,Ie=Ie||me,(ne!==m||de!==w)&&(n.blendEquationSeparate(pt[ne],pt[de]),m=ne,w=de),(J!==S||me!==M||fe!==b||Ie!==v)&&(n.blendFuncSeparate(ze[J],ze[me],ze[fe],ze[Ie]),S=J,M=me,b=fe,v=Ie),($e.equals(E)===!1||le!==P)&&(n.blendColor($e.r,$e.g,$e.b,le),E.copy($e),P=le),f=U,R=!1}function Mt(U,ne){U.side===Dr?Be(n.CULL_FACE):ie(n.CULL_FACE);let J=U.side===si;ne&&(J=!J),$t(J),U.blending===yl&&U.transparent===!1?Tt(ua):Tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const me=U.stencilWrite;a.setTest(me),me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),We(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function dt(U){U!==NT?(ie(n.CULL_FACE),U!==k&&(U===l0?n.cullFace(n.BACK):U===LT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),k=U}function Fn(U){U!==H&&(z&&n.lineWidth(U),H=U)}function We(U,ne,J){U?(ie(n.POLYGON_OFFSET_FILL),(L!==ne||G!==J)&&(L=ne,G=J,o.getReversed()&&(ne=-ne,J=-J),n.polygonOffset(ne,J))):Be(n.POLYGON_OFFSET_FILL)}function ke(U){U?ie(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function gt(U){U===void 0&&(U=n.TEXTURE0+K-1),B!==U&&(n.activeTexture(U),B=U)}function $(U,ne,J){J===void 0&&(B===null?J=n.TEXTURE0+K-1:J=B);let me=q[J];me===void 0&&(me={type:void 0,texture:void 0},q[J]=me),(me.type!==U||me.texture!==ne)&&(B!==J&&(n.activeTexture(J),B=J),n.bindTexture(U,ne||Ae[U]),me.type=U,me.texture=ne)}function D(){const U=q[B];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Qe(){try{n.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function _t(){try{n.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function ye(){try{n.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function He(){try{n.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function T(){try{n.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function X(){try{n.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function se(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function re(U,ne){h[U]!==ne&&(n.pixelStorei(U,ne),h[U]=ne)}function he(U){W.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function _e(U){ae.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function ee(U,ne){let J=c.get(ne);J===void 0&&(J=new WeakMap,c.set(ne,J));let me=J.get(U);me===void 0&&(me=n.getUniformBlockIndex(ne,U.name),n.uniformBlockBinding(ne,me,me),J.set(U,me))}function te(U,ne,J){const de=c.get(ne).get(U);l[de]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,J),l[de]=J)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,q={},d={},l={},p=new WeakMap,x=[],g=null,_=!1,f=null,m=null,S=null,M=null,w=null,b=null,v=null,E=new Ye(0,0,0),P=0,R=!1,I=null,k=null,H=null,L=null,G=null,W.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:Be,bindFramebuffer:Ct,drawBuffers:Ue,useProgram:lt,setBlending:Tt,setMaterial:Mt,setFlipSided:$t,setCullFace:dt,setLineWidth:Fn,setPolygonOffset:We,setScissorTest:ke,activeTexture:gt,bindTexture:$,unbindTexture:D,compressedTexImage2D:Qe,compressedTexImage3D:Je,texImage2D:T,texImage3D:X,pixelStorei:re,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:He,texStorage3D:C,texSubImage2D:_t,texSubImage3D:ye,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Fe,scissor:he,viewport:_e,reset:pe}}function FP(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,h=new Set;let d;const p=new WeakMap,x=new Set,g=new FinalizationRegistry(C=>x.delete(C));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,T){return _?new OffscreenCanvas(C,T):fd("canvas")}function m(C,T,X){let se=1;const re=He(C);if((re.width>X||re.height>X)&&(se=X/Math.max(re.width,re.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const he=Math.floor(se*re.width),_e=Math.floor(se*re.height);d===void 0&&(d=f(he,_e));const ee=T?f(he,_e):d;return ee.width=he,ee.height=_e,ee.getContext("2d").drawImage(C,0,0,he,_e),je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+_e+")."),ee}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,T,X,se,re,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;se&&(_e=e.get("EXT_texture_norm16"),_e||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8),X===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),X===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),T===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8),X===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),X===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),X===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const te=he?dd:ot.getTransfer(re);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=te===yt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),X===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,T){let X;return C?T===null||T===xr||T===Ta?X=n.DEPTH24_STENCIL8:T===fr?X=n.DEPTH32F_STENCIL8:T===Kl&&(X=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xr||T===Ta?X=n.DEPTH_COMPONENT24:T===fr?X=n.DEPTH_COMPONENT32F:T===Kl&&(X=n.DEPTH_COMPONENT16),X}function E(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==Zn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){const T=new WeakRef(C);i.get(C).__ref=T,x.add(T),g.register(C,T,T)}function R(C){const T=i.get(C).__ref;T!==void 0&&(x.delete(T),g.unregister(T))}function I(C){H(C.target)}function k(C){L(C.target)}function H(C){C.removeEventListener("dispose",I),R(C),K(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function L(C){C.removeEventListener("dispose",k),R(C),N(C)}function G(){for(const C of x){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):H(T))}x.clear(),h.clear()}function K(C){const T=i.get(C);if(T.__webglInit===void 0)return;const X=C.source,se=p.get(X);if(se){const re=se[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&z(C),Object.keys(se).length===0&&p.delete(X)}i.remove(C)}function z(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const X=C.source,se=p.get(X);delete se[T.__cacheKey],o.memory.textures--}function N(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&H(X),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let he=0;he<T.__webglFramebuffer[re].length;he++)n.deleteFramebuffer(T.__webglFramebuffer[re][he]);else n.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)n.deleteFramebuffer(T.__webglFramebuffer[re]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=C.textures;for(let re=0,he=se.length;re<he;re++){const _e=i.get(se[re]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(se[re])}i.remove(C)}let O=0;function B(){O=0}function q(){return O}function Q(C){O=C}function ce(){const C=O;return C>=r.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,C}function W(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ae(C,T){const X=i.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const se=C.image;if(se===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function xe(C,T){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Mt(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function Ae(C,T){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Mt(X,C,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function ie(C,T){const X=i.get(C);if(C.version>0&&X.__version!==C.version){$t(X,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}const Be={[$l]:n.REPEAT,[Or]:n.CLAMP_TO_EDGE,[hp]:n.MIRRORED_REPEAT},Ct={[Sn]:n.NEAREST,[eb]:n.NEAREST_MIPMAP_NEAREST,[Oc]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Af]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},Ue={[rb]:n.NEVER,[VS]:n.ALWAYS,[sb]:n.LESS,[HS]:n.LEQUAL,[ob]:n.EQUAL,[GS]:n.GEQUAL,[ab]:n.GREATER,[lb]:n.NOTEQUAL};function lt(C,T){if(T.type===fr&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Zn||T.magFilter===Af||T.magFilter===Oc||T.magFilter===ps||T.minFilter===Zn||T.minFilter===Af||T.minFilter===Oc||T.minFilter===ps)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Be[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Be[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Be[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ct[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ct[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Oc&&T.minFilter!==ps||T.type===fr&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function pt(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),P(T));const se=T.source;let re=p.get(se);re===void 0&&(re={},p.set(se,re));const he=W(T);if(he!==C.__cacheKey){re[he]===void 0&&(re[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[he].usedTimes++;const _e=re[C.__cacheKey];_e!==void 0&&(re[C.__cacheKey].usedTimes--,_e.usedTimes===0&&z(T)),C.__cacheKey=he,C.__webglTexture=re[he].texture}return X}function ze(C,T,X){return Math.floor(Math.floor(C/X)/T)}function Tt(C,T,X,se){const he=C.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,se,T.data);else{he.sort((U,ne)=>U.start-ne.start);let _e=0;for(let U=1;U<he.length;U++){const ne=he[_e],J=he[U],me=ne.start+ne.count,de=ze(J.start,T.width,4),fe=ze(ne.start,T.width,4);J.start<=me+1&&de===fe&&ze(J.start+J.count-1,T.width,4)===de?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++_e,he[_e]=J)}he.length=_e+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let U=0,ne=he.length;U<ne;U++){const J=he[U],me=Math.floor(J.start/4),de=Math.ceil(J.count/4),fe=me%T.width,Ie=Math.floor(me/T.width),$e=de,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,fe,Ie,$e,le,X,se,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Mt(C,T,X){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);const re=pt(C,T),he=T.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+X);const _e=i.get(he);if(he.version!==_e.__version||re===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const le=ot.getPrimaries(ot.workingColorSpace),Oe=T.colorSpace===ls?null:ot.getPrimaries(T.colorSpace),qe=T.colorSpace===ls||le===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let te=m(T.image,!1,r.maxTextureSize);te=Fe(T,te);const pe=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let ne=b(T.internalFormat,pe,U,T.normalized,T.colorSpace,T.isVideoTexture);lt(se,T);let J;const me=T.mipmaps,de=T.isVideoTexture!==!0,fe=_e.__version===void 0||re===!0,Ie=he.dataReady,$e=E(T,te);if(T.isDepthTexture)ne=v(T.format===ms,T.type),fe&&(de?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,pe,U,null));else if(T.isDataTexture)if(me.length>0){de&&fe&&t.texStorage2D(n.TEXTURE_2D,$e,ne,me[0].width,me[0].height);for(let le=0,Oe=me.length;le<Oe;le++)J=me[le],de?Ie&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,pe,U,J.data):t.texImage2D(n.TEXTURE_2D,le,ne,J.width,J.height,0,pe,U,J.data);T.generateMipmaps=!1}else de?(fe&&t.texStorage2D(n.TEXTURE_2D,$e,ne,te.width,te.height),Ie&&Tt(T,te,pe,U)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,pe,U,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,ne,me[0].width,me[0].height,te.depth);for(let le=0,Oe=me.length;le<Oe;le++)if(J=me[le],T.format!==hr)if(pe!==null)if(de){if(Ie)if(T.layerUpdates.size>0){const qe=z0(J.width,J.height,T.format,T.type);for(const Se of T.layerUpdates){const ft=J.data.subarray(Se*qe/J.data.BYTES_PER_ELEMENT,(Se+1)*qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Se,J.width,J.height,1,pe,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,te.depth,pe,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ne,J.width,J.height,te.depth,0,J.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,te.depth,pe,U,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ne,J.width,J.height,te.depth,0,pe,U,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&fe&&t.texStorage2D(n.TEXTURE_2D,$e,ne,me[0].width,me[0].height);for(let le=0,Oe=me.length;le<Oe;le++)J=me[le],T.format!==hr?pe!==null?de?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,pe,J.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ne,J.width,J.height,0,J.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ie&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,pe,U,J.data):t.texImage2D(n.TEXTURE_2D,le,ne,J.width,J.height,0,pe,U,J.data)}else if(T.isDataArrayTexture)if(de){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,ne,te.width,te.height,te.depth),Ie)if(T.layerUpdates.size>0){const le=z0(te.width,te.height,T.format,T.type);for(const Oe of T.layerUpdates){const qe=te.data.subarray(Oe*le/te.data.BYTES_PER_ELEMENT,(Oe+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Oe,te.width,te.height,1,pe,U,qe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,U,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,pe,U,te.data);else if(T.isData3DTexture)de?(fe&&t.texStorage3D(n.TEXTURE_3D,$e,ne,te.width,te.height,te.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,U,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,pe,U,te.data);else if(T.isFramebufferTexture){if(fe)if(de)t.texStorage2D(n.TEXTURE_2D,$e,ne,te.width,te.height);else{let le=te.width,Oe=te.height;for(let qe=0;qe<$e;qe++)t.texImage2D(n.TEXTURE_2D,qe,ne,le,Oe,0,pe,U,null),le>>=1,Oe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),te.parentNode!==le){le.appendChild(te),h.add(T),le.onpaint=Oe=>{const qe=Oe.changedElements;for(const Se of h)qe.includes(Se.image)&&(Se.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{const qe=n.RGBA,Se=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,Se,ft,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(de&&fe){const le=He(me[0]);t.texStorage2D(n.TEXTURE_2D,$e,ne,le.width,le.height)}for(let le=0,Oe=me.length;le<Oe;le++)J=me[le],de?Ie&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,pe,U,J):t.texImage2D(n.TEXTURE_2D,le,ne,pe,U,J);T.generateMipmaps=!1}else if(de){if(fe){const le=He(te);t.texStorage2D(n.TEXTURE_2D,$e,ne,le.width,le.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,U,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,pe,U,te);S(T)&&T.mipmapsAutoUpdate===!0&&M(se),_e.__version=he.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function $t(C,T,X){if(T.image.length!==6)return;const se=pt(C,T),re=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const he=i.get(re);if(re.version!==he.__version||se===!0){t.activeTexture(n.TEXTURE0+X);const _e=ot.getPrimaries(ot.workingColorSpace),ee=T.colorSpace===ls?null:ot.getPrimaries(T.colorSpace),te=T.colorSpace===ls||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!pe&&!U?ne[Se]=m(T.image[Se],!0,r.maxCubemapSize):ne[Se]=U?T.image[Se].image:T.image[Se],ne[Se]=Fe(T,ne[Se]);const J=ne[0],me=s.convert(T.format,T.colorSpace),de=s.convert(T.type);let fe=b(T.internalFormat,me,de,T.normalized,T.colorSpace);const Ie=T.isVideoTexture!==!0,$e=he.__version===void 0||se===!0,le=re.dataReady;let Oe=E(T,J);lt(n.TEXTURE_CUBE_MAP,T);let qe;if(T.isDepthTexture){if(fe=v(T.format===ms,T.type),$e)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,J.width,J.height,0,me,de,null)}else if(pe){Ie&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,fe,J.width,J.height);for(let Se=0;Se<6;Se++){qe=ne[Se].mipmaps;for(let ft=0;ft<qe.length;ft++){const Kt=qe[ft];T.format!==hr?me!==null?Ie?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,Kt.width,Kt.height,me,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,fe,Kt.width,Kt.height,0,Kt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,0,0,Kt.width,Kt.height,me,de,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft,fe,Kt.width,Kt.height,0,me,de,Kt.data)}}}else{if(qe=T.mipmaps,Ie&&$e){qe.length>0&&Oe++;const Se=He(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,fe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(U){Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,me,de,ne[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,ne[Se].width,ne[Se].height,0,me,de,ne[Se].data);for(let ft=0;ft<qe.length;ft++){const Qi=qe[ft].image[Se].image;Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,Qi.width,Qi.height,me,de,Qi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,fe,Qi.width,Qi.height,0,me,de,Qi.data)}}else{Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,de,ne[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,me,de,ne[Se]);for(let ft=0;ft<qe.length;ft++){const Kt=qe[ft];Ie?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,0,0,me,de,Kt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ft+1,fe,me,de,Kt.image[Se])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),he.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function dt(C,T,X,se,re,he){const _e=s.convert(X.format,X.colorSpace),ee=s.convert(X.type),te=b(X.internalFormat,_e,ee,X.normalized,X.colorSpace),pe=i.get(T),U=i.get(X);if(U.__renderTarget=T,!pe.__hasExternalTextures){const ne=Math.max(1,T.width>>he),J=Math.max(1,T.height>>he);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,he,te,ne,J,T.depth,0,_e,ee,null):t.texImage2D(re,he,te,ne,J,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,re,U.__webglTexture,0,_t(T)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,re,U.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fn(C,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const se=T.depthTexture,re=se&&se.isDepthTexture?se.type:null,he=v(T.stencilBuffer,re),_e=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(T),he,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(T),he,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,C)}else{const se=T.textures;for(let re=0;re<se.length;re++){const he=se[re],_e=s.convert(he.format,he.colorSpace),ee=s.convert(he.type),te=b(he.internalFormat,_e,ee,he.normalized,he.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(T),te,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(T),te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(C,T,X){const se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(T.depthTexture);re.__renderTarget=T;const he=se?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),se?ie(T.depthTexture,0):ae(T.depthTexture,0);const _e=re.__webglTexture,ee=_t(T),te=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pe=T.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ns)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,pe,te,_e,0);else if(T.depthTexture.format===ms)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,pe,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(C){const T=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",re)};se.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let se=0;se<6;se++)We(T.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?We(T.__webglFramebuffer[0],C,0):We(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),Fn(T.__webglDepthbuffer[se],C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Fn(T.__webglDepthbuffer,C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(C,T,X){const se=i.get(C);T!==void 0&&dt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ke(C)}function $(C){const T=C.texture,X=i.get(C),se=i.get(T);C.addEventListener("dispose",k),P(C);const re=C.textures,he=C.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,o.memory.textures++),he){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let te=0;te<T.mipmaps.length;te++)X.__webglFramebuffer[ee][te]=n.createFramebuffer()}else X.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[ee]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,te=re.length;ee<te;ee++){const pe=i.get(re[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){const te=re[ee];X.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);const pe=s.convert(te.format,te.colorSpace),U=s.convert(te.type),ne=b(te.internalFormat,pe,U,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),J=_t(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ne,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Fn(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),lt(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)dt(X.__webglFramebuffer[ee][te],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else dt(X.__webglFramebuffer[ee],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,te=re.length;ee<te;ee++){const pe=re[ee],U=i.get(pe);let ne=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,U.__webglTexture),lt(ne,pe),dt(X.__webglFramebuffer,C,pe,n.COLOR_ATTACHMENT0+ee,ne,0),S(pe)&&M(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,se.__webglTexture),lt(ee,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)dt(X.__webglFramebuffer[te],C,T,n.COLOR_ATTACHMENT0,ee,te);else dt(X.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,ee,0);S(T)?M(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ke(C)}function D(C){const T=C.textures;for(let X=0,se=T.length;X<se;X++){const re=T[X];if(S(re)&&re.mipmapsAutoUpdate===!0){const he=w(C),_e=i.get(re).__webglTexture;t.bindTexture(he,_e),M(he),t.unbindTexture()}}}const Qe=[];function Je(C){if(C.samples>0){if(ye(C)===!1){const T=C.textures,X=C.width,se=C.height;let re=n.COLOR_BUFFER_BIT;const he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(C),ee=T.length>1;if(ee)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);const U=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,X,se,0,0,X,se,re,n.NEAREST),l===!0&&(Qe.length=0,Qe.push(n.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qe.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);const U=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function _t(C){return Math.min(r.maxSamples,C.samples)}function ye(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(C){const T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Fe(C,T){const X=C.colorSpace,se=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==ud&&X!==ls&&(ot.getTransfer(X)===yt?(se!==hr||re!==hi)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",X)),T}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=ae,this.setTexture2DArray=xe,this.setTexture3D=Ae,this.setTextureCube=ie,this.rebindTextures=gt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ye,this.dispose=G}function kP(n,e){function t(i,r=ls){let s;const o=ot.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===dg)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fg)return n.UNSIGNED_SHORT_5_5_5_1;if(i===OS)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===FS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===IS)return n.BYTE;if(i===US)return n.SHORT;if(i===Kl)return n.UNSIGNED_SHORT;if(i===ug)return n.INT;if(i===xr)return n.UNSIGNED_INT;if(i===fr)return n.FLOAT;if(i===yr)return n.HALF_FLOAT;if(i===kS)return n.ALPHA;if(i===BS)return n.RGB;if(i===hr)return n.RGBA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===zS)return n.RED;if(i===hg)return n.RED_INTEGER;if(i===go)return n.RG;if(i===pg)return n.RG_INTEGER;if(i===mg)return n.RGBA_INTEGER;if(i===Su||i===Mu||i===Eu||i===wu)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Su)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Su)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pp||i===mp||i===gp||i===_p)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_p)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vp||i===xp||i===yp||i===Sp||i===Mp||i===ld||i===Ep)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vp||i===xp)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===yp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sp)return s.COMPRESSED_R11_EAC;if(i===Mp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ld)return s.COMPRESSED_RG11_EAC;if(i===Ep)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wp||i===Tp||i===bp||i===Ap||i===Rp||i===Cp||i===Pp||i===Np||i===Lp||i===Dp||i===Ip||i===Up||i===Op||i===Fp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ap)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Np)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ip)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Up)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Op)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fp)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kp||i===Bp||i===zp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===kp)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hp||i===Gp||i===cd||i===Vp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const BP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zP=`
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

}`;class HP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ZS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _o({vertexShader:BP,fragmentShader:zP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new lo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GP extends ks{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null;const g=typeof XRWebGLBinding<"u",_=new HP,f={},m=t.getContextAttributes();let S=null,M=null;const w=[],b=[],v=new Ve;let E=null,P=null;const R=new Ci;R.viewport=new Ht;const I=new Ci;I.viewport=new Ht;const k=[R,I],H=new Qb;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=w[W];return ae===void 0&&(ae=new Uf,w[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=w[W];return ae===void 0&&(ae=new Uf,w[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=w[W];return ae===void 0&&(ae=new Uf,w[W]=ae),ae.getHandSpace()};function K(W){const ae=b.indexOf(W.inputSource);if(ae===-1)return;const xe=w[ae];xe!==void 0&&(xe.update(W.inputSource,W.frame,c||o),xe.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",N);for(let W=0;W<w.length;W++){const ae=b[W];ae!==null&&(b[W]=null,w[W].disconnect(ae))}L=null,G=null,_.reset();for(const W in f)delete f[W];if(e.setRenderTarget(S),p=null,d=null,h=null,r=null,M=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),P!==null){const W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",z),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ae=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?ms:Ns,Ae=m.stencil?Ta:xr);const Be={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new _r(d.textureWidth,d.textureHeight,{format:hr,type:hi,depthTexture:new ba(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new _r(p.framebufferWidth,p.framebufferHeight,{format:hr,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(W){for(let ae=0;ae<W.removed.length;ae++){const xe=W.removed[ae],Ae=b.indexOf(xe);Ae>=0&&(b[Ae]=null,w[Ae].disconnect(xe))}for(let ae=0;ae<W.added.length;ae++){const xe=W.added[ae];let Ae=b.indexOf(xe);if(Ae===-1){for(let Be=0;Be<w.length;Be++)if(Be>=b.length){b.push(xe),Ae=Be;break}else if(b[Be]===null){b[Be]=xe,Ae=Be;break}if(Ae===-1)break}const ie=w[Ae];ie&&ie.connect(xe)}}function O(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ae=W.near,xe=W.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),H.near=I.near=R.near=ae,H.far=I.far=R.far=xe,(L!==H.near||G!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,G=H.far),H.layers.mask=W.layers.mask|6,R.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;const Ae=W.parent,ie=H.cameras;O(H,Ae);for(let Be=0;Be<ie.length;Be++)O(ie[Be],Ae);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),B(W,H,Ae)};function B(W,ae,xe){xe===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(xe.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=jp*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(W){return f[W]};let q=null;function Q(W,ae){if(u=ae.getViewerPose(c||o),x=ae,u!==null){const xe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ae=!1;xe.length!==H.cameras.length&&(H.cameras.length=0,Ae=!0);for(let Ue=0;Ue<xe.length;Ue++){const lt=xe[Ue];let pt=null;if(p!==null)pt=p.getViewport(lt);else{const Tt=h.getViewSubImage(d,lt);pt=Tt.viewport,Ue===0&&(e.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(M))}let ze=k[Ue];ze===void 0&&(ze=new Ci,ze.layers.enable(Ue),ze.viewport=new Ht,k[Ue]=ze),ze.matrix.fromArray(lt.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(lt.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(pt.x,pt.y,pt.width,pt.height),Ue===0&&(H.matrix.copy(ze.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ae===!0&&H.cameras.push(ze)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();const Ue=h.getDepthInformation(xe[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(Ue,r.renderState)}if(ie&&ie.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<xe.length;Ue++){const lt=xe[Ue].camera;if(lt){let pt=f[lt];pt||(pt=new ZS,f[lt]=pt);const ze=h.getCameraImage(lt);pt.sourceTexture=ze}}}}for(let xe=0;xe<w.length;xe++){const Ae=b[xe],ie=w[xe];Ae!==null&&ie!==void 0&&ie.update(Ae,ae,c||o)}q&&q(W,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),x=null}const ce=new nM;ce.setAnimationLoop(Q),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}}const VP=new Ot,fM=new Xe;fM.set(-1,0,0,0,1,0,0,0,1);function WP(n,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,QS(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,m,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),h(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),d(_,f),f.isMeshPhysicalMaterial&&p(_,f,M)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),g(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?l(_,f,m,S):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===si&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===si&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const m=e.get(f),S=m.envMap,M=m.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(VP.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(fM),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,m,S){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*m,_.scale.value=S*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,m){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===si&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function g(_,f){const m=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jP(n,e,t,i){let r={},s={};function o(m,S){const M=S.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,S){let M=r[m.id];M===void 0&&(x(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",_));const w=S.program;i.updateUBOMapping(m,w);const b=e.render.frame;s[m.id]!==b&&(c(m),s[m.id]=b)}function l(m){const S=n.createBuffer(),M=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(m){const S=r[m.id],M=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,v=M.length;b<v;b++){const E=M[b];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)u(E[P],b,P,w);else u(E,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,S,M,w){if(d(m,S,M,w)===!0){const b=m.__offset,v=m.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){const R=v[P],I=g(R,!0);h(R,m.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,m.__data)}}function h(m,S,M){typeof m=="number"||typeof m=="boolean"?S[M]=m:m.isMatrix3?(S[M]=m.elements[0],S[M+1]=m.elements[1],S[M+2]=m.elements[2],S[M+3]=0,S[M+4]=m.elements[3],S[M+5]=m.elements[4],S[M+6]=m.elements[5],S[M+7]=0,S[M+8]=m.elements[6],S[M+9]=m.elements[7],S[M+10]=m.elements[8],S[M+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-M),M):m.toArray(S,M)}function d(m,S,M,w){const b=m.value,v=S+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);const E=w[v];let P=!1;for(let R=0;R<b.length;R++)p(b[R],E,R)===!0&&(P=!0);return P}return p(b,w,v)}function p(m,S,M){if(S[M]===void 0)return typeof m=="number"||typeof m=="boolean"?S[M]=m:ArrayBuffer.isView(m)?S[M]=m.slice():S[M]=m.clone(),!0;{const w=S[M];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return S[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function x(m){const S=m.uniforms;let M=0;const w=16;for(let v=0,E=S.length;v<E;v++){const P=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,I=P.length;R<I;R++){const k=P[R],H=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(S[v])||Array.isArray(k.value);let G=M;for(let z=0,N=H.length;z<N;z++){const O=H[z],B=g(O,L),q=M%w,Q=q%B.boundary,ce=q+Q;M+=Q,ce!==0&&w-ce<B.storage&&(M+=w-ce),z===0&&(G=M),M+=B.storage}const K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((M-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}const b=M%w;return b>0&&(M+=w-b),m.__size=M,m.__cache={},this}function g(m,S){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):je("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(m){const S=m.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const XP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let rr=null;function YP(){return rr===null&&(rr=new zb(XP,16,16,go,yr),rr.name="DFG_LUT",rr.minFilter=Zn,rr.magFilter=Zn,rr.wrapS=Or,rr.wrapT=Or,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}class qP{constructor(e={}){const{canvas:t=db(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=hi}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const g=p,_=new Set([mg,pg,hg]),f=new Set([hi,xr,Kl,Ta,dg,fg]),m=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,b=null;const v=[],E=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,k=null,H=null,L=null,G=null;this._outputColorSpace=yn;let K=0,z=0,N=null,O=-1,B=null;const q=new Ht,Q=new Ht;let ce=null;const W=new Ye(0);let ae=0,xe=t.width,Ae=t.height,ie=1,Be=null,Ct=null;const Ue=new Ht(0,0,xe,Ae),lt=new Ht(0,0,xe,Ae);let pt=!1;const ze=new Ql,Tt=new Sg;let Mt=!1,$t=!1;const dt=new Ot,Fn=new Y,We=new Ht,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function $(){return N===null?ie:1}let D=i;function Qe(A,F){return t.getContext(A,F)}let Je,_t,ye,Wt,Fe,He,C,T,X,se,re,he,_e,ee,te,pe,U,ne,J,me,de,fe,Ie;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lg}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),D===null){const F="webgl2";if(D=Qe(F,A),D===null)throw Qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(A){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ht("WebGLRenderer: "+A.message),A}function $e(){Je=new ZC(D),Je.init(),de=new kP(D,Je),_t=new zC(D,Je,e,de),ye=new OP(D,Je),_t.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),H=D.createFramebuffer(),L=D.createFramebuffer(),G=D.createFramebuffer(),Wt=new e2(D),Fe=new MP,He=new FP(D,Je,ye,Fe,_t,de,Wt),C=new KC(R),T=new nA(D),fe=new kC(D,T),X=new QC(D,T,Wt,fe),se=new n2(D,X,T,fe,Wt),ne=new t2(D,_t,He),te=new HC(Fe),re=new SP(R,C,Je,_t,fe,te),he=new WP(R,Fe),_e=new wP,ee=new PP(Je),U=new FC(R,C,ye,se,x,l),pe=new UP(R,se,_t),Ie=new jP(D,Wt,_t,ye),J=new BC(D,Je,Wt),me=new JC(D,Je,Wt),Wt.programs=re.programs,R.capabilities=_t,R.extensions=Je,R.properties=Fe,R.renderLists=_e,R.shadowMap=pe,R.state=ye,R.info=Wt}g!==hi&&(P=new r2(g,t.width,t.height,a,r,s));const le=new GP(R,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(xe,Ae,!1))},this.getSize=function(A){return A.set(xe,Ae)},this.setSize=function(A,F,Z=!0){if(le.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Ae=F,t.width=Math.floor(A*ie),t.height=Math.floor(F*ie),Z===!0&&(t.style.width=A+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(xe*ie,Ae*ie).floor()},this.setDrawingBufferSize=function(A,F,Z){xe=A,Ae=F,ie=Z,t.width=Math.floor(A*Z),t.height=Math.floor(F*Z),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(g===hi){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,F,Z,V){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,F,Z,V),ye.viewport(q.copy(Ue).multiplyScalar($()).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,F,Z,V){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,F,Z,V),ye.scissor(Q.copy(lt).multiplyScalar($()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){ye.setScissorTest(pt=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){Ct=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Z=!0){let V=0;if(A){let j=!1;if(N!==null){const ge=N.texture.format;j=_.has(ge)}if(j){const ge=N.texture.type,be=f.has(ge),ve=U.getClearColor(),Ee=U.getClearAlpha(),Le=ve.r,Ge=ve.g,et=ve.b;be?(m[0]=Le,m[1]=Ge,m[2]=et,m[3]=Ee,D.clearBufferuiv(D.COLOR,0,m)):(S[0]=Le,S[1]=Ge,S[2]=et,S[3]=Ee,D.clearBufferiv(D.COLOR,0,S))}else V|=D.COLOR_BUFFER_BIT}F&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),U.dispose(),_e.dispose(),ee.dispose(),He.dispose(),Fe.dispose(),C.dispose(),se.dispose(),X.dispose(),fe.dispose(),Ie.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",So),le.removeEventListener("sessionend",Bs),Sr.stop()};function Oe(A){A.preventDefault(),p0("WebGLRenderer: Context Lost."),I=!0}function qe(){p0("WebGLRenderer: Context Restored."),I=!1;const A=Wt.autoReset,F=pe.enabled,Z=pe.autoUpdate,V=pe.needsUpdate,j=pe.type;$e(),Wt.autoReset=A,pe.enabled=F,pe.autoUpdate=Z,pe.needsUpdate=V,pe.type=j}function Se(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){const F=A.target;F.removeEventListener("dispose",ft),Kt(F)}function Kt(A){Qi(A),Fe.remove(A)}function Qi(A){const F=Fe.get(A).programs;F!==void 0&&(F.forEach(function(Z){re.releaseProgram(Z)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,V,j,ge){F===null&&(F=ke);const be=j.isMesh&&j.matrixWorld.determinantAffine()<0,ve=kd(A,F,Z,V,j);ye.setMaterial(V,be);let Ee=Z.index,Le=1;if(V.wireframe===!0){if(Ee=X.getWireframeAttribute(Z),Ee===void 0)return;Le=2}const Ge=Z.drawRange,et=Z.attributes.position;let Pe=Ge.start*Le,Ke=(Ge.start+Ge.count)*Le;ge!==null&&(Pe=Math.max(Pe,ge.start*Le),Ke=Math.min(Ke,(ge.start+ge.count)*Le)),Ee!==null?(Pe=Math.max(Pe,0),Ke=Math.min(Ke,Ee.count)):et!=null&&(Pe=Math.max(Pe,0),Ke=Math.min(Ke,et.count));const jt=Ke-Pe;if(jt<0||jt===1/0)return;fe.setup(j,V,ve,Z,Ee);let Et,vt=J;if(Ee!==null&&(Et=T.get(Ee),vt=me,vt.setIndex(Et)),j.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*$()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(j.isLine){let Zt=V.linewidth;Zt===void 0&&(Zt=1),ye.setLineWidth(Zt*$()),j.isLineSegments?vt.setMode(D.LINES):j.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else j.isPoints?vt.setMode(D.POINTS):j.isSprite&&vt.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Zt=j._multiDrawStarts,Re=j._multiDrawCounts,pn=j._multiDrawCount,rt=Ee?T.get(Ee).bytesPerElement:1,Ji=Fe.get(V).currentProgram.getUniforms();for(let tn=0;tn<pn;tn++)Ji.setValue(D,"_gl_DrawID",tn),vt.render(Zt[tn]/rt,Re[tn])}else if(j.isInstancedMesh)vt.renderInstances(Pe,jt,j.count);else if(Z.isInstancedBufferGeometry){const Zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Re=Math.min(Z.instanceCount,Zt);vt.renderInstances(Pe,jt,Re)}else vt.render(Pe,jt)};function La(A,F,Z,V){k!==null&&A.isNodeMaterial&&k.setObject(V,A),Mt===!0&&te.setState(A,Z,!1),A.transparent===!0&&A.side===Dr&&A.forceSinglePass===!1?(A.side=si,A.needsUpdate=!0,zs(A,F,V),A.side=mo,A.needsUpdate=!0,zs(A,F,V),A.side=Dr):zs(A,F,V)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),k!==null&&k.renderStart(A,F,Z),b=ee.get(Z),b.init(F),E.push(b),Z.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),A!==Z&&A.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),$t=this.localClippingEnabled,Mt=te.init(this.clippingPlanes,$t),Mt===!0&&te.setGlobalState(this.clippingPlanes,F),k!==null&&pe.render(b.state.shadowsArray,Z,F);const V=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ge=j.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){const ve=ge[be];La(ve,Z,F,j),V.add(ve)}else La(ge,Z,F,j),V.add(ge)}),b=E.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(A,F,Z=null){const V=this.compile(A,F,Z);return new Promise(j=>{function ge(){if(V.forEach(function(be){const Ee=Fe.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(be)}),V.size===0){j(A);return}setTimeout(ge,10)}Je.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Da=null;function cc(A){Da&&Da(A)}function So(){Sr.stop()}function Bs(){Sr.start()}const Sr=new nM;Sr.setAnimationLoop(cc),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(A){Da=A,le.setAnimationLoop(A),A===null?Sr.stop():Sr.start()},le.addEventListener("sessionstart",So),le.addEventListener("sessionend",Bs),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(A,F);const Z=le.enabled===!0&&le.isPresenting===!0,V=P!==null&&(N===null||Z)&&P.begin(R,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,N),b=ee.get(A,E.length),b.init(F),b.state.textureUnits=He.getTextureUnits(),E.push(b),dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Tt.setFromArrayCamera(F):ze.setFromProjectionMatrix(dt,qi,F.reversedDepth),$t=this.localClippingEnabled,Mt=te.init(this.clippingPlanes,$t),w=_e.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&Ia(be,F,-1/0,R.sortObjects)}Ia(A,F,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Be,Ct),gt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,gt&&U.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&te.beginShadows();const j=b.state.shadowsArray;if(pe.render(j,A,F),Mt===!0&&te.endShadows(),(V&&P.hasRenderPass())===!1){const be=w.opaque,ve=w.transmissive;if(b.setupLights(),F.isArrayCamera){const Ee=F.cameras;if(ve.length>0)for(let Le=0,Ge=Ee.length;Le<Ge;Le++){const et=Ee[Le];dc(be,ve,A,et)}gt&&U.render(A);for(let Le=0,Ge=Ee.length;Le<Ge;Le++){const et=Ee[Le];uc(w,A,et,et.viewport)}}else ve.length>0&&dc(be,ve,A,F),gt&&U.render(A),uc(w,A,F)}N!==null&&z===0&&(He.updateMultisampleRenderTarget(N),He.updateRenderTargetMipmap(N)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),fe.resetDefaultState(),O=-1,B=null,E.pop(),E.length>0?(b=E[E.length-1],He.setTextureUnits(b.state.textureUnits),Mt===!0&&te.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,k!==null&&k.renderEnd()};function Ia(A,F,Z,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const be=F.isArrayCamera?Tt:ze;if(!A.frustumCulled||A.intersectsFrustum(be)){V&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(dt);const ve=se.update(A),Ee=A.material;Ee.visible&&w.push(A,ve,Ee,Z,We.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const be=F.isArrayCamera?Tt:ze;if(!A.frustumCulled||A.intersectsFrustum(be)){const ve=se.update(A),Ee=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),We.copy(ve.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(dt)),Array.isArray(Ee)){const Le=ve.groups;for(let Ge=0,et=Le.length;Ge<et;Ge++){const Pe=Le[Ge],Ke=Ee[Pe.materialIndex];Ke&&Ke.visible&&w.push(A,ve,Ke,Z,We.z,Pe,F)}}else Ee.visible&&w.push(A,ve,Ee,Z,We.z,null,F)}}}const ge=A.children;for(let be=0,ve=ge.length;be<ve;be++)Ia(ge[be],F,Z,V)}function uc(A,F,Z,V){const{opaque:j,transmissive:ge,transparent:be}=A;b.setupLightsView(Z),Mt===!0&&te.setGlobalState(R.clippingPlanes,Z),V&&ye.viewport(q.copy(V)),j.length>0&&Mo(j,F,Z),ge.length>0&&Mo(ge,F,Z),be.length>0&&Mo(be,F,Z),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function dc(A,F,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Pe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new _r(1,1,{generateMipmaps:!0,type:Pe?yr:hi,minFilter:ps,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const ge=b.state.transmissionRenderTarget[V.id],be=V.viewport||q;ge.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const ve=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(W),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),gt&&U.render(Z);const Ge=R.toneMapping;R.toneMapping=kr;const et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Mt===!0&&te.setGlobalState(R.clippingPlanes,V),Mo(A,Z,V),He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ke=0,jt=F.length;Ke<jt;Ke++){const Et=F[Ke],{object:vt,geometry:Zt,material:Re,group:pn}=Et;if(Re.side===Dr&&vt.layers.test(V.layers)){const rt=Re.side;Re.side=si,Re.needsUpdate=!0,fc(vt,Z,V,Zt,Re,pn),Re.side=rt,Re.needsUpdate=!0,Pe=!0}}Pe===!0&&(He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge))}R.setRenderTarget(ve,Ee,Le),R.setClearColor(W,ae),et!==void 0&&(V.viewport=et),R.toneMapping=Ge}function Mo(A,F,Z){const V=F.isScene===!0?F.overrideMaterial:null;for(let j=0,ge=A.length;j<ge;j++){const be=A[j],{object:ve,geometry:Ee,group:Le}=be;let Ge=be.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),ve.layers.test(Z.layers)&&fc(ve,F,Z,Ee,Ge,Le)}}function fc(A,F,Z,V,j,ge){k!==null&&j.isNodeMaterial&&k.setObject(A,j),A.onBeforeRender(R,F,Z,V,j,ge),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(R,F,Z,V,A,ge),j.transparent===!0&&j.side===Dr&&j.forceSinglePass===!1?(j.side=si,j.needsUpdate=!0,R.renderBufferDirect(Z,F,V,j,A,ge),j.side=mo,j.needsUpdate=!0,R.renderBufferDirect(Z,F,V,j,A,ge),j.side=Dr):R.renderBufferDirect(Z,F,V,j,A,ge),A.onAfterRender(R,F,Z,V,j,ge)}function Ua(A){let F=0;for(const Z of A)Z.texture!==null&&F++;return F}function zs(A,F,Z){F.isScene!==!0&&(F=ke);const V=Fe.get(A),j=b.state.lights,ge=b.state.shadowsArray,be=j.state.version,ve=re.getParameters(A,j.state,ge,F,Z,b.state.lightProbeGridArray),Ee=re.getProgramCacheKey(ve);let Le=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",ft),Le=new Map,V.programs=Le,V.programVariants=new Map);let et=Le.get(Ee);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===be)return hc(A,ve),et}else ve.uniforms=re.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,Z,ve),A.onBeforeCompile(ve,R),et=re.acquireProgram(ve,Ee),Le.set(Ee,et),V.uniforms=ve.uniforms;const Pe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=te.uniform),hc(A,ve),V.needsLights=pc(A),V.lightsStateVersion=be,V.needsLights&&(Pe.ambientLightColor.value=j.state.ambient,Pe.lightProbe.value=j.state.probe,Pe.sunLights.value=j.state.sun,Pe.sunLightShadows.value=j.state.sunShadow,Pe.directionalLights.value=j.state.directional,Pe.directionalLightShadows.value=j.state.directionalShadow,Pe.spotLights.value=j.state.spot,Pe.spotLightShadows.value=j.state.spotShadow,Pe.rectAreaLights.value=j.state.rectArea,Pe.ltc_1.value=j.state.rectAreaLTC1,Pe.ltc_2.value=j.state.rectAreaLTC2,Pe.pointLights.value=j.state.point,Pe.pointLightShadows.value=j.state.pointShadow,Pe.hemisphereLights.value=j.state.hemi,Pe.sunShadowMatrix.value=j.state.sunShadowMatrix,Pe.sunShadowCascade.value=j.state.sunShadowCascade,Pe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Pe.spotLightMatrix.value=j.state.spotLightMatrix,Pe.spotLightMap.value=j.state.spotLightMap,Pe.pointShadowMatrix.value=j.state.pointShadowMatrix),V.numLightProbeGrids=Ua(b.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function Fd(A,F,Z,V,j){const ge=Fe.get(A),be=ge.currentProgram.id+","+V+","+j;let ve=ge.programVariants.get(be);return ve===void 0?(ve=zs(A,F,Z),ge.programVariants.set(be,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=j),ve}function Oa(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Au.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function hc(A,F){const Z=Fe.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function kd(A,F,Z,V,j){F.isScene!==!0&&(F=ke),He.resetTextureUnits();const ge=F.fog,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ve=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ot.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Le=C.get(V.envMap||be,Ee),Ge=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!Z.morphAttributes.position,Ke=!!Z.morphAttributes.normal,jt=!!Z.morphAttributes.color;let Et=kr;V.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Et=R.toneMapping);const vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Zt=vt!==void 0?vt.length:0,Re=Fe.get(V),pn=b.state.lights;if(Mt===!0&&($t===!0||A!==B)){const bt=A===B&&V.id===O;te.setState(V,A,bt)}let rt=!1,Ji=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==pn.state.version||j.isBatchedMesh&&Re.batching===!1||!j.isBatchedMesh&&Re.batching===!0||j.isBatchedMesh&&Re.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Re.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Re.instancing===!1||!j.isInstancedMesh&&Re.instancing===!0||j.isSkinnedMesh&&Re.skinning===!1||!j.isSkinnedMesh&&Re.skinning===!0||j.isInstancedMesh&&Re.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Re.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Re.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Re.instancingMorph===!1&&j.morphTexture!==null||Re.envMap!==Le||V.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==te.numPlanes||Re.numIntersection!==te.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==et||Re.morphTargets!==Pe||Re.morphNormals!==Ke||Re.morphColors!==jt||Re.morphTargetsCount!==Zt||Re.numLightProbeGrids!==Ua(b.state.lightProbeGridArray)?rt=!0:(Re.outputColorSpace!==ve||Re.toneMapping!==Et)&&(Ji=!0):(rt=!0,Re.__version=V.version);let tn=Re.currentProgram;(rt===!0||Ji===!0)&&(tn=Ji===!0?Fd(V,F,j,ve,Et):zs(V,F,j),k&&V.isNodeMaterial&&k.onUpdateProgram(V,tn,Re));let qr=!1,Oi=!1,er=!1;const tt=tn.getUniforms(),nn=Re.uniforms;if(ye.useProgram(tn.program)&&(qr=!0,Oi=!0,er=!0),V.id!==O&&(O=V.id,Oi=!0),qr||B!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),tt.setValue(D,"projectionMatrix",A.projectionMatrix),tt.setValue(D,"viewMatrix",A.matrixWorldInverse);const Qt=tt.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,Fn.setFromMatrixPosition(A.matrixWorld)),_t.logarithmicDepthBuffer&&tt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&tt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,Oi=!0,er=!0)}if(Re.needsLights&&(pn.state.sunShadowMap.length>0&&tt.setValue(D,"sunShadowMap",pn.state.sunShadowMap,He),pn.state.directionalShadowMap.length>0&&tt.setValue(D,"directionalShadowMap",pn.state.directionalShadowMap,He),pn.state.spotShadowMap.length>0&&tt.setValue(D,"spotShadowMap",pn.state.spotShadowMap,He),pn.state.pointShadowMap.length>0&&tt.setValue(D,"pointShadowMap",pn.state.pointShadowMap,He)),j.isSkinnedMesh){tt.setOptional(D,j,"bindMatrix"),tt.setOptional(D,j,"bindMatrixInverse");const bt=j.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),tt.setValue(D,"boneTexture",bt.boneTexture,He))}j.isBatchedMesh&&(tt.setOptional(D,j,"batchingTexture"),tt.setValue(D,"batchingTexture",j._matricesTexture,He),tt.setOptional(D,j,"batchingIdTexture"),tt.setValue(D,"batchingIdTexture",j._indirectTexture,He),tt.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&tt.setValue(D,"batchingColorTexture",j._colorsTexture,He));const kn=Z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ne.update(j,Z,tn),(Oi||Re.receiveShadow!==j.receiveShadow)&&(Re.receiveShadow=j.receiveShadow,tt.setValue(D,"receiveShadow",j.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=YP()),Oi){if(tt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&ln(nn,er),ge&&V.fog===!0&&he.refreshFogUniforms(nn,ge),he.refreshMaterialUniforms(nn,V,ie,Ae,b.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.numLightProbeGrids>0){const bt=M;let Qt=0;for(const Fi of b.state.lightProbeGridArray)Fi.texture!==null&&(bt.textures[Qt]=Fi.texture,bt.min[Qt]=Fi.boundingBox.min,bt.max[Qt]=Fi.boundingBox.max,bt.resolution[Qt]=Fi.resolution,Qt++);for(const Fi in bt)bt[Fi].length=Qt;nn.probesSH.value=bt.textures,nn.probesMin.value=bt.min,nn.probesMax.value=bt.max,nn.probesResolution.value=bt.resolution}Au.upload(D,Oa(Re),nn,He)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Au.upload(D,Oa(Re),nn,He),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&tt.setValue(D,"center",j.center),tt.setValue(D,"modelViewMatrix",j.modelViewMatrix),tt.setValue(D,"normalMatrix",j.normalMatrix),tt.setValue(D,"modelMatrix",j.matrixWorld),V.uniformsGroups!==void 0){const bt=V.uniformsGroups;for(let Qt=0,Fi=bt.length;Qt<Fi;Qt++){const ka=bt[Qt];Ie.update(ka,tn),Ie.bind(ka,tn)}}return tn}function ln(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function pc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,F,Z){const V=Fe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=F,Fe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const Z=Fe.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){N=A,K=F,z=Z;let V=null,j=!1,ge=!1;if(A){const ve=Fe.get(A);if(ve.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),q.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest,ye.viewport(q),ye.scissor(Q),ye.setScissorTest(ce),O=-1;return}else if(ve.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(ve.__hasExternalTextures)He.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ge=A.depthTexture;if(ve.__boundDepthTexture!==Ge){if(Ge!==null&&Fe.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);const Le=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?V=Le[F][Z]:V=Le[F],j=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?V=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?V=Le[Z]:V=Le,q.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest}else q.copy(Ue).multiplyScalar(ie).floor(),Q.copy(lt).multiplyScalar(ie).floor(),ce=pt;if(Z!==0&&(V=H),ye.bindFramebuffer(D.FRAMEBUFFER,V)&&ye.drawBuffers(A,V),ye.viewport(q),ye.scissor(Q),ye.setScissorTest(ce),j){const ve=Fe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,Z)}else if(ge){const ve=F;for(let Ee=0;Ee<A.textures.length;Ee++){const Le=Fe.get(A.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,Z,ve)}}else if(A!==null&&Z!==0){const ve=Fe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,Z)}O=-1};function Fa(A){const F=Fe.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=_t.textureFormatReadable(A.format),F.__typeReadable=_t.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Z,V,j,ge,be,ve=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ye.bindFramebuffer(D.FRAMEBUFFER,Ee);try{const Le=A.textures[ve],Ge=Le.format,et=Le.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);const Pe=Fa(Le);if(Pe.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&Z>=0&&Z<=A.height-j&&D.readPixels(F,Z,V,j,de.convert(Ge),de.convert(et),ge)}finally{const Le=N!==null?Fe.get(N).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,V,j,ge,be,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=A.width-V&&Z>=0&&Z<=A.height-j){ye.bindFramebuffer(D.FRAMEBUFFER,Ee);const Le=A.textures[ve],Ge=Le.format,et=Le.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);const Pe=Fa(Le);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.bufferData(D.PIXEL_PACK_BUFFER,ge.byteLength,D.STREAM_READ),D.readPixels(F,Z,V,j,de.convert(Ge),de.convert(et),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const jt=N!==null?Fe.get(N).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,jt);const Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await fb(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ge),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ke),D.deleteSync(Et),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Z=0){const V=Math.pow(2,-Z),j=Math.floor(A.image.width*V),ge=Math.floor(A.image.height*V),be=F!==null?F.x:0,ve=F!==null?F.y:0;He.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,be,ve,j,ge),ye.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,V=null,j=0,ge=0){let be,ve,Ee,Le,Ge,et,Pe,Ke,jt;const Et=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(Z!==null)be=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,Ge=Z.min.y,et=Z.isBox3?Z.min.z:0;else{const tt=Math.pow(2,-j);be=Math.floor(Et.width*tt),ve=Math.floor(Et.height*tt),A.isDataArrayTexture?Ee=Et.depth:A.isData3DTexture?Ee=Math.floor(Et.depth*tt):Ee=1,Le=0,Ge=0,et=0}V!==null?(Pe=V.x,Ke=V.y,jt=V.z):(Pe=0,Ke=0,jt=0);const vt=de.convert(F.format),Zt=de.convert(F.type);let Re;F.isData3DTexture?(He.setTexture3D(F,0),Re=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),Re=D.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),Re=D.TEXTURE_2D),ye.activeTexture(D.TEXTURE0),ye.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),ye.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ye.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const pn=ye.getParameter(D.UNPACK_ROW_LENGTH),rt=ye.getParameter(D.UNPACK_IMAGE_HEIGHT),Ji=ye.getParameter(D.UNPACK_SKIP_PIXELS),tn=ye.getParameter(D.UNPACK_SKIP_ROWS),qr=ye.getParameter(D.UNPACK_SKIP_IMAGES);ye.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Le),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,et);const Oi=A.isDataArrayTexture||A.isData3DTexture,er=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const tt=Fe.get(A),nn=Fe.get(F),kn=Fe.get(tt.__renderTarget),bt=Fe.get(nn.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,kn.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Qt=0;Qt<Ee;Qt++)Oi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,j,et+Qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,ge,jt+Qt)),D.blitFramebuffer(Le,Ge,Le+be,Ge+ve,Pe,Ke,Pe+be,Ke+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Fe.has(A)){const tt=Fe.get(A),nn=Fe.get(F);ye.bindFramebuffer(D.READ_FRAMEBUFFER,L),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let kn=0;kn<Ee;kn++)Oi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tt.__webglTexture,j,et+kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tt.__webglTexture,j),er?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,ge,jt+kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,ge),j!==0?D.blitFramebuffer(Le,Ge,Le+be,Ge+ve,Pe,Ke,Pe+be,Ke+ve,D.COLOR_BUFFER_BIT,D.NEAREST):er?D.copyTexSubImage3D(Re,ge,Pe,Ke,jt+kn,Le,Ge,be,ve):D.copyTexSubImage2D(Re,ge,Pe,Ke,Le,Ge,be,ve);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else er?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Re,ge,Pe,Ke,jt,be,ve,Ee,vt,Zt,Et.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,ge,Pe,Ke,jt,be,ve,Ee,vt,Et.data):D.texSubImage3D(Re,ge,Pe,Ke,jt,be,ve,Ee,vt,Zt,Et):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ge,Pe,Ke,be,ve,vt,Zt,Et.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ge,Pe,Ke,Et.width,Et.height,vt,Et.data):D.texSubImage2D(D.TEXTURE_2D,ge,Pe,Ke,be,ve,vt,Zt,Et);ye.pixelStorei(D.UNPACK_ROW_LENGTH,pn),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Ji),ye.pixelStorei(D.UNPACK_SKIP_ROWS,tn),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,qr),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(Re),ye.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){K=0,z=0,N=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const lv={type:"change"},wg={type:"start"},hM={type:"end"},ru=new yg,cv=new Lr,$P=Math.cos(70*vb.DEG2RAD),cn=new Y,Yn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jf=1e-6;class KP extends eA{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ca.ROTATE,MIDDLE:ca.DOLLY,RIGHT:ca.PAN},this.touches={ONE:Jo.ROTATE,TWO:Jo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Ls,this._lastTargetPosition=new Y,this._quat=new Ls().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new B0,this._sphericalDelta=new B0,this._scale=1,this._panOffset=new Y,this._rotateStart=new Ve,this._rotateEnd=new Ve,this._rotateDelta=new Ve,this._panStart=new Ve,this._panEnd=new Ve,this._panDelta=new Ve,this._dollyStart=new Ve,this._dollyEnd=new Ve,this._dollyDelta=new Ve,this._dollyDirection=new Y,this._mouse=new Ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=QP.bind(this),this._onPointerDown=ZP.bind(this),this._onPointerUp=JP.bind(this),this._onContextMenu=o3.bind(this),this._onMouseWheel=n3.bind(this),this._onKeyDown=i3.bind(this),this._onTouchStart=r3.bind(this),this._onTouchMove=s3.bind(this),this._onMouseDown=e3.bind(this),this._onMouseMove=t3.bind(this),this._interceptControlDown=a3.bind(this),this._interceptControlUp=l3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lv),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;cn.copy(t).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Yn:i>Math.PI&&(i-=Yn),r<-Math.PI?r+=Yn:r>Math.PI&&(r-=Yn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),t.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=cn.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new Y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ru.origin.copy(this.object.position),ru.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ru.direction))<$P?this.object.lookAt(this.target):(cv.setFromNormalAndCoplanarPoint(this.object.up,this.target),ru.intersectPlane(cv,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Jf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jf||this._lastTargetPosition.distanceToSquared(this.target)>Jf?(this.dispatchEvent(lv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yn/60*this.autoRotateSpeed*e:Yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){cn.setFromMatrixColumn(t,0),cn.multiplyScalar(-e),this._panOffset.add(cn)}_panUp(e,t){this.screenSpacePanning===!0?cn.setFromMatrixColumn(t,1):(cn.setFromMatrixColumn(t,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(e),this._panOffset.add(cn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;cn.copy(r).sub(this.target);let s=cn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ZP(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function QP(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function JP(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hM),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e3(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ca.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=mt.DOLLY;break;case ca.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}break;case ca.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(wg)}function t3(n){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function n3(n){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(n.preventDefault(),this.dispatchEvent(wg),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hM))}function i3(n){this.enabled!==!1&&this._handleKeyDown(n)}function r3(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Jo.ROTATE:if(this.enableRotate===!1){this.state=mt.NONE;break}this._handleTouchStartRotate(n),this.state=mt.TOUCH_ROTATE;break;case Jo.PAN:if(this.enablePan===!1){this.state=mt.NONE;break}this._handleTouchStartPan(n),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case Jo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=mt.TOUCH_DOLLY_PAN;break;case Jo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(wg)}function s3(n){switch(this._trackPointer(n),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=mt.NONE}}function o3(n){this.enabled!==!1&&n.preventDefault()}function a3(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l3(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c3(n){const e=Math.max(0,Math.min(1,(n-18.5)/11.5)),t=[[0,new Ye("#2563eb")],[.32,new Ye("#38bdf8")],[.52,new Ye("#eab308")],[.75,new Ye("#f97316")],[1,new Ye("#ef4444")]];for(let i=0;i<t.length-1;i++){const[r,s]=t[i],[o,a]=t[i+1];if(e>=r&&e<=o)return s.clone().lerp(a,(e-r)/(o-r))}return t[t.length-1][1].clone()}function u3(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#0c213d",e.fillRect(0,0,256,256),e.strokeStyle="rgba(148, 197, 240, 0.45)",e.lineWidth=2;for(let i=0;i<=256;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i,256),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const t=new Id(n);return t.colorSpace=yn,t}function d3(){const n=document.createElement("canvas");n.width=512,n.height=512;const e=n.getContext("2d");e.fillStyle="#111822",e.fillRect(0,0,512,512),e.strokeStyle="rgba(123, 179, 224, 0.08)",e.lineWidth=1.5;for(let i=0;i<=512;i+=48)e.beginPath(),e.moveTo(i,0),e.lineTo(i,512),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();const t=new Id(n);return t.wrapS=t.wrapT=$l,t.repeat.set(3,3),t.colorSpace=yn,t}function f3(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#755941",e.fillRect(0,0,256,256);for(let i=0;i<256;i+=16){e.fillStyle=i/16%2===0?"rgba(255, 224, 185, 0.05)":"rgba(20, 14, 10, 0.06)",e.fillRect(0,i,256,16),e.strokeStyle="rgba(28, 19, 12, 0.42)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,i),e.lineTo(256,i),e.stroke();const r=i/16*73%220+18;e.beginPath(),e.moveTo(r,i),e.lineTo(r,i+16),e.stroke()}const t=new Id(n);return t.wrapS=t.wrapT=$l,t.repeat.set(4,3),t.colorSpace=yn,t}function uv(n="#38bdf8"){const e=document.createElement("canvas");e.width=256,e.height=144;const t=e.getContext("2d");t.fillStyle="#0d1624",t.fillRect(0,0,256,144),t.fillStyle="#162438",t.fillRect(10,10,236,18),t.fillStyle=n,t.fillRect(16,16,68,6),t.fillStyle="#f5b942",t.fillRect(210,16,28,6),t.fillStyle="#152233",t.fillRect(10,36,142,96),t.fillRect(160,36,86,96),t.strokeStyle="#34d399",t.lineWidth=3,t.beginPath(),t.moveTo(22,108),t.lineTo(54,92),t.lineTo(86,98),t.lineTo(118,64),t.lineTo(142,72),t.stroke();for(let r=0;r<4;r++)t.fillStyle=r===0?n:"#2b425c",t.fillRect(170,48+r*20,64-r*8,8);const i=new Id(e);return i.colorSpace=yn,i}function h3(){const n=new Dt(.16,.12,.3,12),e=new Dt(.145,.145,.03,12),t=new Dt(.02,.03,.42,8),i=[new ar(.17,8,6),new ar(.13,8,6),new ar(.13,8,6),new ar(.12,8,6),new ar(.11,8,6)],r=new ct({color:"#d6d3d1",roughness:.65}),s=new ct({color:"#2b211a",roughness:.9}),o=new ct({color:"#3f2e21"}),a=new ct({color:"#3f7a4b",roughness:.7}),l=new Ne(.024,.024,.19),c=new Dt(.025,.025,.27,8),u=new Ne(.32,.055,.3),h=new Ne(.28,.4,.045),d=new Ne(.035,.03,.2),p=new ct({color:"#1b2432",roughness:.6}),x=new ct({color:"#94a3b8",metalness:.82,roughness:.22}),g=new Dt(.11,.09,.38,10),_=new Ne(.3,.1,.13),f=new ar(.085,10,8),m=new ct({color:"#2b394a",roughness:.7}),S=new ct({color:"#475569",roughness:.65}),M=[[0,.66,0],[-.13,.56,.08],[.13,.58,-.07],[.05,.74,.09],[-.06,.69,-.1]];return{createIndoorPlant:(E,P,R)=>{const I=new pr;I.position.set(E,P,R);const k=new oe(n,r);k.position.y=.15;const H=new oe(e,s);H.position.y=.295;const L=new oe(t,o);return L.position.y=.42,I.add(k,H,L),M.forEach(([G,K,z],N)=>{const O=new oe(i[N],a);O.scale.set(1.25,.6,.9),O.position.set(G,K,z),I.add(O)}),I},createErgonomicChair:(E,P,R,I=0)=>{const k=new pr;k.position.set(E,P,R),k.rotation.y=I;for(let N=0;N<5;N++){const O=N*Math.PI*2/5,B=new oe(l,x);B.position.set(Math.sin(O)*.09,.03,Math.cos(O)*.09),B.rotation.y=O,k.add(B)}const H=new oe(c,x);H.position.y=.17;const L=new oe(u,p);L.position.y=.32;const G=new oe(h,p);G.position.set(0,.54,-.13),G.rotation.x=-.12;const K=new oe(d,p);K.position.set(-.16,.44,-.02);const z=new oe(d,p);return z.position.set(.16,.44,-.02),k.add(H,L,G,K,z),k},createOccupantSilhouette:(E,P,R,I=-Math.PI/2)=>{const k=new pr;k.position.set(E,P,R),k.rotation.y=I;const H=new oe(g,m);H.position.y=.56;const L=new oe(_,m);L.position.y=.71;const G=new oe(f,S);return G.position.set(0,.87,.01),k.add(H,L,G),k}}}function pM({buildingMeta:n,baseline:e,optimised:t,occupancyPct:i,theme:r="dark",compact:s=!1}){var G,K,z;const o=Te.useRef(null),a=Te.useRef(null),l=Te.useRef({solar:null,ahu:null,light:null,plant:null}),c=Te.useRef({solar:null,ahu:null,light:null,plant:null}),[u,h]=Te.useState("baseline"),[d,p]=Te.useState(!0),[x,g]=Te.useState(null),[_,f]=Te.useState(!0),[m,S]=Te.useState("overview"),[M,w]=Te.useState(null),b=u==="optimised"&&t?t:e,v=Math.max(4,Number((n==null?void 0:n.number_of_floors)||12)),E=Te.useMemo(()=>{if(!b)return{};const N=Number(b.indoor_temp_c||23.5),O=Math.round(Number(b.co2_ppm||750)),B=Number(b.hvac_load_kw||220),q=Number(b.lighting_load_kw||90),Q=Math.round(Number(i||65)),ce=u==="optimised"&&!!t;return{level3:{title:`Upper Office Zone (F${Math.max(3,Math.round(v*.75))}–F${v})`,temp:Number((N+(ce?.3:1.7)).toFixed(1)),co2:Math.round(O*.96),kw:(B*.34+q*.34).toFixed(1),occ:Q},level2:{title:`Mid Workspace & Conference (F${Math.max(2,Math.round(v*.4))}–F${Math.max(3,Math.round(v*.74))})`,temp:Number((N+(ce?.1:.8)).toFixed(1)),co2:Math.round(O*1.06),kw:(B*.36+q*.36).toFixed(1),occ:Q},level1:{title:`Lower Office & Reception (F1–F${Math.max(2,Math.round(v*.39))})`,temp:Number((N-(ce?.2:.9)).toFixed(1)),co2:Math.round(O*.9),kw:(B*.3+q*.3).toFixed(1),occ:Q},plant:{title:"Ground HVAC Chiller Plant",temp:Number((N-6.5).toFixed(1)),co2:Math.round(O*.75),kw:B.toFixed(1),occ:10}}},[b,u,t,v,i]);Te.useEffect(()=>{const N=o.current;if(!N)return;const O=N.clientWidth||720,B=N.clientHeight||(s?420:545),q=new Lb,Q=new Ci(35,O/B,.1,150);Q.position.set(11.6,7.6,13.9);const ce=new qP({antialias:!0,alpha:!0,powerPreference:"high-performance"});ce.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),ce.setSize(O,B),ce.outputColorSpace=yn,ce.toneMapping=cg,ce.toneMappingExposure=1.18,N.innerHTML="",N.appendChild(ce.domElement);const W=new KP(Q,ce.domElement);W.enableDamping=!0,W.dampingFactor=.06,W.target.set(.3,4,0),W.minDistance=4,W.maxDistance=28,W.maxPolarAngle=Math.PI*.49;const ae=new $b("#f5e5c0","#181a1c",1.8);q.add(ae);const xe=new O0("#fff2d6",2);xe.position.set(-10,20,16),q.add(xe);const Ae=new O0("#f5b942",1);Ae.position.set(14,12,-10),q.add(Ae);const ie=new pr;q.add(ie);const Be=new ct({map:d3(),roughness:.42,metalness:.18}),Ct=new oe(new Ne(15.5,.28,11.5),Be);Ct.position.set(.4,-.14,0),ie.add(Ct);const Ue=new ct({color:"#1e293b",metalness:.6}),lt=new Nn({color:"#ffd996"});[[-4.8,3.8],[4.9,3.8],[-4.8,-3.5],[5.4,.2]].forEach(([De,Me])=>{const xt=new oe(new Dt(.06,.06,.62,10),Ue);xt.position.set(De,.31,Me);const Xt=new oe(new Dt(.055,.055,.1,10),lt);Xt.position.set(De,.56,Me),ie.add(xt,Xt)});const ze=new ct({color:"#1e2733",roughness:.38,metalness:.72}),Tt=new ct({color:"#2b3646",roughness:.48,metalness:.45}),Mt=new ct({color:"#a8d1f0",transparent:!0,opacity:.14,roughness:.08,metalness:.32,depthWrite:!1}),{createIndoorPlant:$t,createErgonomicChair:dt,createOccupantSilhouette:Fn}=h3(),We=7.6,ke=4.9,gt=1.5,$=1.98,D=[],Qe=[],Je={},_t=[],ye=new oe(new Ne(We+gt+.35,.2,ke+.35),Tt);ye.position.set(.68,.1,0),ie.add(ye);const Wt=new oe(new Ne(5.1,.045,3.8),new ct({color:"#263240",roughness:.72}));Wt.position.set(-.15,.21,0);const Fe=new oe(new Ne(5.18,.02,3.88),new ct({color:"#d99b26",roughness:.55}));Fe.position.set(-.15,.2,0),ie.add(Fe,Wt);const He=new ct({color:"#1b78bd",roughness:.26,metalness:.58}),C=new ct({color:"#94a3b8",roughness:.32,metalness:.78}),T=new ct({color:"#2b95d6",roughness:.3,metalness:.5}),X=new ct({color:"#c27849",roughness:.35,metalness:.65}),se=new ct({color:"#dc2626",roughness:.4,metalness:.4});[-.95,.95].forEach(De=>{const Me=new oe(new Dt(.42,.42,2.3,20),He);Me.rotation.z=Math.PI/2,Me.position.set(-.35,.78,De),ie.add(Me),[-1.15,-.35,.45].forEach(mc=>{const Hs=new oe(new Dt(.445,.445,.06,20),C);Hs.rotation.z=Math.PI/2,Hs.position.set(mc,.78,De),ie.add(Hs)});const xt=new oe(new ar(.42,16,12),He);xt.scale.set(.45,1,1),xt.position.set(-1.5,.78,De);const Xt=new oe(new Dt(.25,.25,.82,16),C);Xt.rotation.z=Math.PI/2,Xt.position.set(1.1,.82,De);const jn=new oe(new Dt(.09,.09,.04,12),new Nn({color:"#e2e8f0"}));jn.rotation.x=Math.PI/2,jn.position.set(-.4,1.24,De+.15);const wi=new oe(new Dt(.055,.055,.56,10),T);wi.position.set(.75,1.15,De);const ki=new oe(new Dt(.085,.085,.025,12),se);ki.rotation.z=Math.PI/2,ki.position.set(.68,1.25,De),ie.add(xt,Xt,jn,wi,ki);const ai=new oe(new Ne(.16,.38,.7),ze);ai.position.set(-1.15,.38,De);const tr=ai.clone();tr.position.x=.45,ie.add(ai,tr)});const he=new oe(new Dt(.38,.38,1.42,18),C);he.position.set(2.15,.92,-1.25);const _e=new oe(new ar(.38,16,10),C);_e.scale.set(1,.38,1),_e.position.set(2.15,1.63,-1.25);const ee=new oe(new Dt(.08,.08,2.8,12),T);ee.rotation.x=Math.PI/2,ee.position.set(.75,1.44,0);const te=new oe(new Dt(.065,.065,2.6,12),X);te.rotation.x=Math.PI/2,te.position.set(1.25,1.32,0);const pe=new oe(new Dt(.075,.075,1.68,12),X);pe.position.set(1.45,1.04,-.5);const U=new oe(new Ne(.55,1.72,.42),C);U.position.set(-2.95,1.06,-1.9),ie.add(he,_e,ee,te,pe,U);const ne=new oe(new Ne(.78,1.42,1.25),C);ne.position.set(-2.5,.92,-.35);const J=new oe(new Ne(.03,.22,.52),new Nn({color:"#34d399"}));J.position.set(-2.1,1.24,-.35),ie.add(ne,J);const me=new U0("#cde9ff",15,9.5,1.4);me.position.set(0,1.6,.5),ie.add(me);const de=new Nn({color:"#38bdf8",transparent:!0,opacity:.16,depthWrite:!1});Je.plant=de;const fe=new oe(new Ne(We-.1,$-.22,ke-.1),de);fe.position.set(0,$*.5,0),fe.renderOrder=2,ie.add(fe);const Ie=new oe(new Ne(We,$,ke),new Nn({transparent:!0,opacity:0,depthWrite:!1}));Ie.position.set(0,$*.5,0),Ie.userData={zoneKey:"plant",yCenter:$*.5},ie.add(Ie),Qe.push(Ie);const $e=f3(),le=uv("#38bdf8"),Oe=uv("#b9e769"),qe=new ct({map:$e,roughness:.62}),Se=new ct({color:"#b48d67",roughness:.5}),ft=new ct({color:"#1b2836",roughness:.94}),Kt=new ct({color:"#3b4a5e",roughness:.8}),Qi=new ct({color:"#394657",roughness:.88}),La=new ct({color:"#332922",roughness:.62}),Da=new ct({color:"#5b4330",roughness:.68}),cc=new ct({color:"#7d8da1",metalness:.72,roughness:.32}),So=new Nn({map:le}),Bs=new Nn({map:Oe}),Sr=new Nn({color:"#fde68a"}),Ia=new ct({color:"#b7d4e8",transparent:!0,opacity:.24,roughness:.1,metalness:.28,depthWrite:!1}),uc=new Nn({color:"#e2e8f0",transparent:!0,opacity:.3,depthWrite:!1}),dc=new Ne(.18,.11,2.35),Mo=new Dt(.16,.2,.04,12),fc=new Ne(.05,$-.34,.035),Ua=new Dt(.01,.01,.16,6),zs=new ct({color:"#45382b",emissive:"#6e4e2a",emissiveIntensity:.34,roughness:.85}),Fd=new Nn({color:"#ffe5b8"});for(let De=1;De<=3;De++){const Me=De*$,xt=new oe(new Ne(We+gt+.35,.22,ke+.35),Tt);xt.position.set(.68,Me,0);const Xt=new oe(new Ne(We-.18,.03,ke-.18),qe);Xt.position.set(0,Me+.12,0),ie.add(xt,Xt);const jn=new Nn({color:"#f59e0b",transparent:!0,opacity:.18,depthWrite:!1});Je[`level${De}`]=jn;const wi=new oe(new Ne(We-.12,$-.24,ke-.12),jn);wi.position.set(0,Me+$*.5,0),wi.renderOrder=2,ie.add(wi);const ki=new oe(new Ne(6.6,.14,.28),cc);ki.position.set(-.1,Me+$-.21,-1.65),ie.add(ki),[-2.2,-.8,.95,2.35].forEach(At=>{const bn=new oe(dc,cc);bn.position.set(At,Me+$-.21,-.5);const Xn=new oe(Mo,C);Xn.position.set(At,Me+$-.27,.2),ie.add(bn,Xn)}),[-1.95,.95,2.35].forEach(At=>{const bn=new oe(new Ne(.24,.04,2.65),Fd);bn.position.set(At,Me+$-.28,.05);const Xn=new oe(Ua,C);Xn.position.set(At,Me+$-.19,1);const Bi=new oe(Ua,C);Bi.position.set(At,Me+$-.19,-.9),ie.add(bn,Xn,Bi)});const tr=new U0("#ffd296",22,11.5,1.35);tr.position.set(0,Me+$*.72,.45),ie.add(tr),D.push(tr);const mc=new oe(new lo(We-.3,$-.28),zs);mc.position.set(0,Me+$*.5,-ke/2+.14),ie.add(mc);for(let At=-3.3;At<=3.3;At+=.32){const bn=new oe(fc,Da);bn.position.set(At,Me+$*.5,-ke/2+.16),ie.add(bn)}const Hs=new oe(new Ne(.035,$-.24,ke-.35),Ia);Hs.position.set(-.2,Me+$*.5,0),Hs.renderOrder=1;const zd=new oe(new Ne(.038,.32,ke-.35),uc);zd.position.set(-.2,Me+.92,0),zd.renderOrder=1;const Pg=new oe(new Ne(.07,$-.24,.07),ze);Pg.position.set(-.2,Me+$*.5,ke/2-.2);const Ng=new oe(new Ne(.06,$-.24,.05),ze);Ng.position.set(-.2,Me+$*.5,.55);const Lg=new oe(new Ne(.07,.36,.03),C);if(Lg.position.set(-.2,Me+.88,1.35),ie.add(Hs,zd,Pg,Ng,Lg),De===1){const At=new oe(new Ne(3.1,.02,2.5),ft);At.position.set(-1.95,Me+.14,.15);const bn=new oe(new Ne(1.85,.76,.56),La);bn.position.set(-1.95,Me+.51,-.55);const Xn=new oe(new Ne(1.92,.05,.62),Se);Xn.position.set(-1.95,Me+.91,-.55);const Bi=new oe(new Ne(1.5,.68,.05),Bs);Bi.position.set(-1.95,Me+1.15,-ke/2+.2);const $r=new oe(new Ne(1.55,.34,.66),Kt);$r.position.set(-2.05,Me+.3,1.18);const Mr=new oe(new Ne(1.55,.32,.14),Kt);Mr.position.set(-2.05,Me+.52,1.44);const Kr=new oe(new Ne(.95,.05,.52),Se);Kr.position.set(-2.05,Me+.38,.45),ie.add(At,bn,Xn,Bi,$r,Mr,Kr),ie.add(dt(-1.95,Me+.13,-1.08,0))}else{const At=new oe(new Ne(2.5,.68,.44),La);At.position.set(-1.95,Me+.46,-ke/2+.4);const bn=new oe(new Ne(1.65,.72,.045),De===2?So:Bs);bn.position.set(-1.95,Me+1.22,-ke/2+.2);const Xn=new oe(new Ne(3.05,.02,2.3),ft);Xn.position.set(-1.95,Me+.14,.25);const Bi=new oe(new Ne(2.3,.06,1.18),Se);Bi.position.set(-1.95,Me+.54,.25);const $r=new oe(new Ne(1.3,.42,.42),ze);$r.position.set(-1.95,Me+.33,.25);const Mr=new oe(new Dt(.11,.13,.03,12),ze);Mr.position.set(-1.95,Me+.59,.25);const Kr=new oe(new Ne(.28,.02,.2),C);Kr.position.set(-1.35,Me+.58,.42),ie.add(At,bn,Xn,Bi,$r,Mr,Kr),[[-2.55,1,0],[-1.95,1,0],[-1.35,1,0],[-2.55,-.5,Math.PI],[-1.95,-.5,Math.PI],[-1.35,-.5,Math.PI]].forEach(([Zr,Ba,_c])=>{ie.add(dt(Zr,Me+.13,Ba,_c))})}[.95,2.35].forEach((At,bn)=>{const Xn=new oe(new Ne(1.02,.055,2.25),Se);Xn.position.set(At,Me+.52,-.05);const Bi=new oe(new Ne(.04,.32,2.15),Qi);Bi.position.set(At-.34,Me+.68,-.05);const $r=new oe(new Ne(.025,.02,1.9),Sr);$r.position.set(At-.31,Me+.62,-.05);const Mr=new oe(new Ne(.84,.4,.06),ze);Mr.position.set(At,Me+.32,.96);const Kr=Mr.clone();Kr.position.z=-1.06,ie.add(Xn,Bi,$r,Mr,Kr),[-.55,.45].forEach((Zr,Ba)=>{const _c=new oe(new Ne(.05,.16,.05),ze);_c.position.set(At-.08,Me+.62,Zr);const Hd=new oe(new Ne(.03,.25,.32),(De+Ba)%2===0?So:Bs);Hd.position.set(At-.04,Me+.77,Zr-.16),Hd.rotation.y=.22;const Gd=new oe(new Ne(.03,.25,.32),(De+Ba)%2===0?Bs:So);Gd.position.set(At-.04,Me+.77,Zr+.16),Gd.rotation.y=-.22;const Dg=new oe(new Ne(.13,.015,.32),ze);Dg.position.set(At+.2,Me+.56,Zr),ie.add(_c,Hd,Gd,Dg),ie.add(dt(At+.48,Me+.13,Zr,-Math.PI/2));const Vd=Fn(At+.48,Me+.13,Zr,-Math.PI/2);Vd.userData={slotIndex:(De-1)*4+bn*2+Ba},ie.add(Vd),_t.push(Vd)})}),ie.add($t(3.18,Me+.13,1.72)),ie.add($t(-3.25,Me+.13,-1.75));const gc=new oe(new Ne(We,$,ke),new Nn({transparent:!0,opacity:0,depthWrite:!1}));gc.position.set(0,Me+$*.5,0),gc.userData={zoneKey:`level${De}`,yCenter:Me+$*.5},ie.add(gc),Qe.push(gc)}const Oa=We/2+gt/2+.06,hc=new ct({color:"#cbd5e1",roughness:.45}),kd=new ct({color:"#94a3b8",metalness:.85,roughness:.2});for(let De=0;De<=3;De++){const Me=De*$+.16,xt=De%2===0?1:-1,Xt=8;for(let wi=0;wi<Xt;wi++){const ki=wi/(Xt-1),ai=new oe(new Ne(.68,.055,.24),hc);ai.position.set(Oa,Me+ki*($-.2),xt*(-.95+ki*1.9)),ie.add(ai)}const jn=new oe(new Dt(.02,.02,2.55,8),kd);jn.position.set(Oa-.34,Me+$*.5+.38,0),jn.rotation.x=xt*.72,ie.add(jn)}const ln=4*$,pc=new oe(new Ne(We+gt+.38,.28,ke+.38),Tt);pc.position.set(.68,ln,0),ie.add(pc);const Fa=.28,A=new oe(new Ne(We+gt+.38,Fa,.1),Tt);A.position.set(.68,ln+Fa/2+.1,ke/2+.14);const F=A.clone();F.position.z=-ke/2-.14,ie.add(A,F);for(let De=-We/2;De<=We/2+gt;De+=1.2){const Me=new oe(new Ne(.085,ln,.085),ze);Me.position.set(De,ln/2,ke/2);const xt=Me.clone();xt.position.z=-ke/2,ie.add(Me,xt)}for(let De=-ke/2;De<=ke/2;De+=1.2){const Me=new oe(new Ne(.085,ln,.085),ze);Me.position.set(-We/2,ln/2,De);const xt=Me.clone();xt.position.x=We/2+gt,ie.add(Me,xt)}const Z=new oe(new lo(We+gt,ln),Mt);Z.position.set(gt/2,ln/2,ke/2+.02),Z.renderOrder=3;const V=Z.clone();V.rotation.y=Math.PI,V.position.z=-ke/2-.02,V.renderOrder=3;const j=new oe(new lo(ke,ln),Mt);j.rotation.y=-Math.PI/2,j.position.set(-We/2-.02,ln/2,0),j.renderOrder=3;const ge=j.clone();ge.rotation.y=Math.PI/2,ge.position.x=We/2+gt+.02,ge.renderOrder=3,ie.add(Z,V,j,ge);const be=new Nn({color:"#34d399"}),ve=new Nn({color:"#38bdf8"}),Ee=new oe(new Dt(.045,.045,ln-.4,8),be);Ee.position.set(We/2-.1,ln/2,ke/2+.05);const Le=new oe(new Ne(We*.72,.05,.05),ve);Le.position.set(.9,3*$+.06,ke/2+.05);const Ge=new oe(new Ne(We*.72,.05,.05),be);Ge.position.set(.9,2*$+.06,ke/2+.05),ie.add(Ee,Le,Ge);const et=u3(),Pe=new ct({map:et,roughness:.2,metalness:.55,emissive:"#174978",emissiveIntensity:.45}),Ke=new pr;Ke.position.set(-1.35,ln+.75,-.25),Ke.rotation.x=.46;const jt=new oe(new Ne(3.8,.08,2.3),Pe);Ke.add(jt),ie.add(Ke);const Et=new ct({color:"#475569",roughness:.45,metalness:.55}),vt=new oe(new Ne(2.2,1.15,1.9),Et);vt.position.set(2.8,ln+.72,-.3),ie.add(vt);const Zt=new pr;Zt.position.set(2.8,ln+1.33,-.3);const Re=new oe(new Ne(1.15,.04,.14),new Nn({color:"#38bdf8"})),pn=Re.clone();pn.rotation.y=Math.PI/2,Zt.add(Re,pn),ie.add(Zt);const rt={solar:new Y(-1.35,ln+.75,-.25),ahu:new Y(-2.6,2.65*$,ke/2),light:new Y(2.9,1.65*$,ke/2),plant:new Y(.1,.85,ke/2)};a.current={scene:q,root:ie,camera:Q,renderer:ce,controls:W,hemiLight:ae,moonKey:xe,rim:Ae,plazaMat:Be,warmPointLights:D,energyGlowMat:be,ahuGlowMat:ve,thermalZoneMats:Je,occupantSilhouettes:_t,zoneHitTargets:Qe,anchors:rt,roofY:ln,levelHeight:$};const Ji=new Jb,tn=new Ve;let qr={x:0,y:0};const Oi=De=>{qr={x:De.clientX,y:De.clientY}},er=De=>{if(Math.hypot(De.clientX-qr.x,De.clientY-qr.y)>6)return;const Me=ce.domElement.getBoundingClientRect();tn.x=(De.clientX-Me.left)/Me.width*2-1,tn.y=-((De.clientY-Me.top)/Me.height)*2+1,Ji.setFromCamera(tn,Q);const xt=Ji.intersectObjects(Qe,!1);if(xt.length>0){const{zoneKey:Xt,yCenter:jn}=xt[0].object.userData;P(Xt,jn)}};ce.domElement.addEventListener("pointerdown",Oi),ce.domElement.addEventListener("pointerup",er);let tt={w:O,h:B};const nn={};let kn="";const bt=()=>{if(!N)return;const De=N.getBoundingClientRect();tt={w:De.width||720,h:De.height||(s?420:545),left:De.left,top:De.top},s||Object.keys(rt).forEach(Me=>{const xt=c.current[Me];if(xt){const Xt=xt.getBoundingClientRect();nn[Me]={bx:Xt.left-De.left+Xt.width/2,by:Xt.top-De.top+Xt.height/2}}}),kn=""},Qt=()=>{if(!N)return;const De=N.clientWidth||720,Me=N.clientHeight||(s?420:545);Q.aspect=De/Me,Q.updateProjectionMatrix(),ce.setSize(De,Me),bt()};window.addEventListener("resize",Qt);const Fi=setTimeout(bt,180);let ka=0;const Bd=new Y,Cg=()=>{if(ka=requestAnimationFrame(Cg),Zt.rotation.y+=.075,W.update(),ce.render(q,Q),!s){const De=`${Q.position.x.toFixed(3)},${Q.position.y.toFixed(3)},${Q.position.z.toFixed(3)}|${W.target.x.toFixed(3)},${W.target.y.toFixed(3)},${W.target.z.toFixed(3)}`;if(De!==kn){kn=De;const Me=tt.w,xt=tt.h;Object.entries(rt).forEach(([Xt,jn])=>{Bd.copy(jn).project(Q);const wi=(Bd.x*.5+.5)*Me,ki=(-Bd.y*.5+.5)*xt,ai=l.current[Xt],tr=nn[Xt];ai&&tr&&(ai.setAttribute("x1",tr.bx.toFixed(1)),ai.setAttribute("y1",tr.by.toFixed(1)),ai.setAttribute("x2",wi.toFixed(1)),ai.setAttribute("y2",ki.toFixed(1)))})}}};return bt(),Cg(),()=>{cancelAnimationFrame(ka),clearTimeout(Fi),window.removeEventListener("resize",Qt),ce.domElement.removeEventListener("pointerdown",Oi),ce.domElement.removeEventListener("pointerup",er),W.dispose(),q.traverse(De=>{De.geometry&&De.geometry.dispose(),De.material&&(Array.isArray(De.material)?De.material:[De.material]).forEach(xt=>{xt.map&&xt.map.dispose(),xt.dispose()})}),ce.dispose()}},[s]),Te.useEffect(()=>{const N=a.current;N&&(N.controls.autoRotate=_,N.controls.autoRotateSpeed=s?.85:.4)},[_,s]),Te.useEffect(()=>{const N=a.current;if(!N)return;const O=r==="light",B=new Ye(O?"#fff6e3":"#f5e5c0"),q=new Ye(O?"#b8afa2":"#181a1c"),Q=new Ye(O?"#fffaf0":"#fff0cf"),ce=new Ye(O?"#e9d4ae":"#f5b942"),W=new Ye(O?"#bfb4a6":"#ffffff");st.to(N.hemiLight.color,{r:B.r,g:B.g,b:B.b,duration:.45}),st.to(N.hemiLight.groundColor,{r:q.r,g:q.g,b:q.b,duration:.45}),st.to(N.hemiLight,{intensity:O?2.15:1.8,duration:.45}),st.to(N.moonKey.color,{r:Q.r,g:Q.g,b:Q.b,duration:.45}),st.to(N.rim.color,{r:ce.r,g:ce.g,b:ce.b,duration:.45}),st.to(N.plazaMat.color,{r:W.r,g:W.g,b:W.b,duration:.45})},[r]),Te.useEffect(()=>{const N=a.current,O=n==null?void 0:n.building_id;if(!N||!O||s)return;g(null),S("overview"),w(O),st.killTweensOf(N.root.scale),st.killTweensOf(N.root.position),st.killTweensOf(N.camera.position),st.killTweensOf(N.controls.target),N.root.scale.set(.95,.85,.95),N.root.position.set(0,-.45,0),N.camera.position.set(14.8,10.2,16.8),N.controls.target.set(.3,3.6,0),st.to(N.root.scale,{x:1,y:1,z:1,duration:.72,ease:"power3.out"}),st.to(N.root.position,{y:0,duration:.72,ease:"power3.out"}),st.to(N.camera.position,{x:11.6,y:7.6,z:13.9,duration:.88,ease:"power3.out"}),st.to(N.controls.target,{x:.3,y:4,z:0,duration:.85,ease:"power3.out"});const B=setTimeout(()=>w(null),850);return()=>clearTimeout(B)},[n==null?void 0:n.building_id,s]),Te.useEffect(()=>{const N=a.current;if(!N||!b)return;const O=u==="optimised"&&!!t,B=Math.max(10,Math.min(30,b.lighting_load_kw/130*22));N.warmPointLights.forEach(ce=>{ce.intensity=B}),N.energyGlowMat.color.set(O?"#34d399":"#f59e0b"),N.ahuGlowMat.color.set(b.co2_ppm>1e3?"#f43f5e":"#38bdf8"),Object.entries(N.thermalZoneMats).forEach(([ce,W])=>{var Ae;const ae=(Ae=E[ce])!=null&&Ae.temp?Number(E[ce].temp):Number(b.indoor_temp_c),xe=c3(ae);st.to(W.color,{r:xe.r,g:xe.g,b:xe.b,duration:.55}),st.to(W,{opacity:d?.22:0,duration:.4})});const q=N.occupantSilhouettes.length,Q=Math.max(1,Math.round(Number(i||65)/100*q));N.occupantSilhouettes.forEach(ce=>{ce.visible=ce.userData.slotIndex<Q})},[b,u,t,d,E,i]);const P=(N,O)=>{const B=a.current;if(!B)return;g(N),f(!1),S(N);const q=O??(N==="plant"?1:4.2);st.to(B.controls.target,{x:.2,y:q,z:0,duration:.85,ease:"power3.out"}),st.to(B.camera.position,{x:4.6,y:q+1,z:6.2,duration:.95,ease:"power3.out"})},R=N=>{const O=a.current;if(!O)return;S(N);const{camera:B,controls:q,roofY:Q,levelHeight:ce}=O;N==="overview"?(g(null),st.to(q.target,{x:.3,y:4,z:0,duration:.9,ease:"power3.inOut"}),st.to(B.position,{x:11.6,y:7.6,z:13.9,duration:.95,ease:"power3.inOut"})):N==="solar"?(g(null),f(!1),st.to(q.target,{x:.2,y:Q+.4,z:-.2,duration:.85,ease:"power3.inOut"}),st.to(B.position,{x:4.2,y:Q+3.4,z:6.8,duration:.95,ease:"power3.inOut"})):N==="plant"?P("plant",ce*.5):N==="inside"?P("level2",2*ce+ce*.5):N==="hottest"&&P("level3",3*ce+ce*.5)},I=N=>{const O=a.current;if(!O)return;const{camera:B,controls:q}=O,Q=new Y().subVectors(B.position,q.target);Q.setLength(Math.max(4,Math.min(26,Q.length()*N))).add(q.target),st.to(B.position,{x:Q.x,y:Q.y,z:Q.z,duration:.4,ease:"power2.out"})},k=b?Math.min(100,Math.round(b.lighting_load_kw/250*100)):60,H=b?Math.max(1,Math.min(4,Math.round(b.hvac_load_kw/550*4))):2,L=x?E[x]:null;return y.jsxs("div",{className:"center-stage",style:{minHeight:s?425:595},children:[!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"12px 16px 0",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{children:[y.jsxs("div",{style:{fontSize:14.5,fontWeight:700},className:"font-display",children:["3D Architectural Cutaway — ",n==null?void 0:n.building_id]}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[n==null?void 0:n.building_type," · ",v," Floors (",Math.round((n==null?void 0:n.floor_area_m2)||15e3).toLocaleString()," m²) · Click any glass room or thermal zone"]})]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:d?"active":"",onClick:()=>p(!0),children:"Thermal Heat"}),y.jsx("button",{type:"button",className:d?"":"active",onClick:()=>p(!1),children:"Clear Glass"})]}),t&&y.jsxs("div",{className:"pill-switch",children:[y.jsx("button",{type:"button",className:u==="baseline"?"active":"",onClick:()=>h("baseline"),children:"Before Fix"}),y.jsx("button",{type:"button",className:u==="optimised"?"active":"",onClick:()=>h("optimised"),children:"After Alveo Fix"})]})]})]}),y.jsxs("div",{style:{position:"relative",flex:1,display:"flex"},children:[y.jsx("div",{ref:o,style:{flex:1,width:"100%",minHeight:s?405:500,cursor:"grab"}}),!s&&M&&y.jsxs("div",{className:"twin-calib-bar font-mono",children:[y.jsx("span",{className:"twin-calib-dot"}),y.jsxs("span",{children:["MOUNTING TWIN // ",M," · CALIBRATING THERMAL ZONES"]})]}),!s&&d&&y.jsxs("div",{style:{position:"absolute",left:14,bottom:14,zIndex:12,display:"flex",alignItems:"center",gap:9,background:"var(--surface-elev)",backdropFilter:"blur(8px)",padding:"8px 10px",borderRadius:10,border:"1px solid var(--border-strong)"},children:[y.jsx("div",{style:{width:9,height:76,borderRadius:4,background:"linear-gradient(180deg, #ef4444 0%, #f97316 28%, #eab308 52%, #38bdf8 78%, #2563eb 100%)"}}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",height:76,fontSize:10},className:"font-mono",children:[y.jsxs("button",{type:"button",onClick:()=>P("level3",3*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#b91c1c":"#fda4af",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Hot: ",(G=E.level3)==null?void 0:G.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>P("level2",2*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#8c5a00":"#fde047",padding:0,cursor:"pointer",textAlign:"left",fontWeight:600},children:["Mid: ",(K=E.level2)==null?void 0:K.temp,"°C"]}),y.jsxs("button",{type:"button",onClick:()=>P("level1",1*1.98+1),style:{background:"none",border:"none",color:r==="light"?"#0369a1":"#7dd3fc",padding:0,cursor:"pointer",textAlign:"left",fontWeight:700},children:["Cool: ",(z=E.level1)==null?void 0:z.temp,"°C"]})]})]}),!s&&b&&y.jsxs(y.Fragment,{children:[y.jsxs("svg",{style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:8},children:[y.jsx("line",{ref:N=>l.current.solar=N,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:N=>l.current.ahu=N,stroke:r==="light"?"#0369a1":"#38bdf8",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:N=>l.current.light=N,stroke:r==="light"?"#8c5a00":"#F5B942",strokeWidth:"1.5",strokeOpacity:"0.85"}),y.jsx("line",{ref:N=>l.current.plant=N,stroke:r==="light"?"#3d5e0a":"#B9E769",strokeWidth:"1.5",strokeOpacity:"0.85"})]}),y.jsxs("button",{type:"button",ref:N=>c.current.solar=N,className:"callout-badge",style:{left:"3%",top:"6%"},onClick:()=>R("solar"),children:[y.jsx(ad,{size:16,color:r==="light"?"#3d5e0a":"#B9E769"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Solar Output"}),y.jsxs("div",{className:"callout-val font-mono",children:[b.renewable_kw.toFixed(1)," kW"]})]})]}),y.jsxs("button",{type:"button",ref:N=>c.current.ahu=N,className:"callout-badge",style:{left:"2%",top:"37%"},onClick:()=>R("inside"),children:[y.jsx(TT,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"AHU"}),y.jsxs("div",{className:"callout-val font-mono",children:[H," / 4 Running"]})]})]}),y.jsxs("button",{type:"button",ref:N=>c.current.light=N,className:"callout-badge",style:{right:"3%",top:"44%"},onClick:()=>P("level1",2.9),children:[y.jsx(xT,{size:16,color:r==="light"?"#8c5a00":"#F5B942"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"Lighting"}),y.jsxs("div",{className:"callout-val font-mono",children:[k,"% Load"]})]})]}),y.jsxs("button",{type:"button",ref:N=>c.current.plant=N,className:"callout-badge",style:{left:"42%",bottom:"5%"},onClick:()=>R("plant"),children:[y.jsx(wT,{size:16,color:r==="light"?"#0369a1":"#38bdf8"}),y.jsxs("div",{children:[y.jsx("div",{className:"callout-label",children:"HVAC Plant"}),y.jsxs("div",{className:"callout-val font-mono",children:[b.hvac_load_kw.toFixed(1)," kW"]})]})]})]}),!s&&L&&y.jsxs("div",{style:{position:"absolute",right:14,top:10,zIndex:14,width:245,background:"var(--surface-elev)",backdropFilter:"blur(12px)",border:"1px solid var(--border-strong)",borderRadius:12,padding:12,color:"var(--text-main)",boxShadow:"var(--shadow-card)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[y.jsx("strong",{className:"font-display",style:{fontSize:13},children:L.title}),y.jsx("button",{type:"button",className:"btn",style:{padding:"2px 8px",fontSize:10.5},onClick:()=>R("overview"),children:"Reset"})]}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)",marginBottom:8},children:"Estimated zone view (building-level CSV telemetry)"}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:11.5},className:"font-mono",children:[y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Temp"}),y.jsx("br",{}),y.jsxs("strong",{children:[L.temp,"°C"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Air CO2"}),y.jsx("br",{}),y.jsxs("strong",{children:[L.co2," ppm"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Zone Power"}),y.jsx("br",{}),y.jsxs("strong",{children:[L.kw," kW"]})]}),y.jsxs("div",{children:[y.jsx("span",{style:{color:"var(--text-muted)"},children:"Occupancy"}),y.jsx("br",{}),y.jsxs("strong",{children:[L.occ,"%"]})]})]})]})]}),!s&&y.jsxs("div",{style:{position:"relative",zIndex:12,padding:"8px 14px 11px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap",borderTop:"1px solid var(--border)",background:"var(--surface-elev)"},children:[y.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[["overview","Full Building",yT],["hottest","Zoom: Hottest Floor",vT],["inside","Zoom: Office Interior",a0],["plant","Zoom: HVAC Chillers",a0],["solar","Zoom: Rooftop Solar",ad]].map(([N,O,B])=>y.jsxs("button",{type:"button",className:`btn ${m===N?"btn-primary":""}`,style:{padding:"5px 10px",fontSize:11.5},onClick:()=>R(N),children:[y.jsx(B,{size:12})," ",O]},N))}),y.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>I(.76),title:"Zoom In",children:y.jsx(AT,{size:13})}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 8px"},onClick:()=>I(1.26),title:"Zoom Out",children:y.jsx(RT,{size:13})}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"5px 9px",fontSize:11.5},onClick:()=>f(N=>!N),children:[y.jsx(MT,{size:12})," ",_?"Orbit: On":"Orbit: Off"]})]})]})]})}function p3({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M4 21h16"}),y.jsx("path",{d:"M6 21V7l6-3 6 3v14"}),y.jsx("path",{d:"M9 10h2M13 10h2M9 14h2M13 14h2M10 21v-3h4v3"})]})}function $p({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("rect",{x:"3",y:"4",width:"18",height:"13",rx:"3"}),y.jsx("path",{d:"M8 21l3-4h2l3 4"}),y.jsx("path",{d:"M7 10.5h3l1.5-2.5 2 5 1.5-2.5H17"})]})}function mM({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 3l9 16H3L12 3z"}),y.jsx("path",{d:"M12 9v4"}),y.jsx("circle",{cx:"12",cy:"16",r:"0.8",fill:e})]})}function gM({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M3 3v18h18"}),y.jsx("path",{d:"M6 15c2.5-4 4.5-6 7-3s4.5 1 6-5"}),y.jsx("circle",{cx:"13",cy:"12",r:"1.5",fill:e})]})}function m3({size:n=16,color:e="currentColor"}){return y.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"}),y.jsx("path",{d:"M9 12.5c2.5 0 4.5-2 5-4.5 1.5 2.5 1.5 5.5-.5 7.5-1.5 1.5-3.5 1.5-4.5 0"})]})}const dv=["without sacrificing comfort.","with human-approved control.","from your existing building data."];function g3({simParams:n,simResult:e,onEnter:t,theme:i="dark",onToggleTheme:r}){const s=Te.useRef(null),[o,a]=Te.useState(""),[l,c]=Te.useState(0),[u,h]=Te.useState(!1);Te.useEffect(()=>{const p=st.context(()=>{st.fromTo(".reveal-word",{yPercent:110,opacity:0},{yPercent:0,opacity:1,duration:.72,ease:"power3.out"}),st.fromTo(".hero-fade",{y:18,opacity:0},{y:0,opacity:1,duration:.65,stagger:.08,delay:.25,ease:"power2.out"}),st.fromTo(".hero-model-card",{scale:.96,opacity:0},{scale:1,opacity:1,duration:.8,delay:.2,ease:"power3.out"}),st.to(".type-cursor",{opacity:0,duration:.48,repeat:-1,yoyo:!0,ease:"steps(1)"})},s);return()=>p.revert()},[]),Te.useEffect(()=>{const p=dv[l],g=setTimeout(()=>{u?o.length>0?a(p.slice(0,o.length-1)):(h(!1),c(_=>(_+1)%dv.length)):o.length<p.length?a(p.slice(0,o.length+1)):setTimeout(()=>h(!0),1700)},u?28:48);return()=>clearTimeout(g)},[o,u,l]);const d=(p="simulator")=>{st.to(s.current,{opacity:0,y:-14,duration:.32,ease:"power2.in",onComplete:()=>t(p)})};return y.jsxs("div",{ref:s,style:{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"24px 24px 36px",maxWidth:1460,margin:"0 auto"},children:[r&&y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24},children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:11},children:[y.jsx("div",{className:"brand-emblem",children:y.jsx("img",{src:"/brand-logo.jpg",alt:"Alveo logo",className:"brand-logo-img"})}),y.jsx("span",{className:"brand-name",style:{fontSize:17},children:"Alveo Agent"})]}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:r,"aria-label":`Switch to ${i==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:i==="dark"?y.jsx(ad,{size:15}):y.jsx(ES,{size:15})}),y.jsx("span",{children:i==="dark"?"Warm Light":"Graphite Dark"})]})]}),y.jsxs("div",{className:"grid-2",style:{alignItems:"center",gap:36},children:[y.jsxs("div",{children:[y.jsxs("h1",{className:"font-display",style:{fontSize:"clamp(38px, 4.8vw, 60px)",lineHeight:1.06,margin:"0 0 18px",fontWeight:800,color:"var(--text-main)"},children:[y.jsx("span",{className:"line-mask",children:y.jsx("span",{className:"reveal-word",style:{display:"inline-block"},children:"Cut building energy waste,"})}),y.jsxs("span",{style:{display:"block",minHeight:"2.16em",color:"var(--accent-text)"},children:[o,y.jsx("span",{className:"type-cursor",style:{display:"inline-block",width:3,height:"0.86em",marginLeft:5,verticalAlign:"-0.06em",background:"var(--secondary-text)"}})]})]}),y.jsx("p",{className:"hero-fade",style:{fontSize:16,lineHeight:1.65,color:"var(--text-muted)",maxWidth:540,margin:"0 0 28px"},children:"Explore an interactive 3D cutaway of your building’s HVAC chillers, office rooms, thermal heat zones, lighting, and rooftop solar — paired with safe optimisation awaiting your approval."}),y.jsxs("div",{className:"hero-fade",style:{display:"flex",gap:11,flexWrap:"wrap"},children:[y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"13px 24px",fontSize:14.5},onClick:()=>d("simulator"),children:["Launch 3D Building Twin ",y.jsx(hT,{size:16})]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>d("agent"),children:[y.jsx($p,{size:15})," Facility Advisor"]}),y.jsxs("button",{type:"button",className:"btn",style:{padding:"13px 18px",fontSize:13.5},onClick:()=>d("predictive"),children:[y.jsx(gM,{size:15})," Forecast Models"]})]})]}),y.jsx("div",{className:"hero-model-card",children:y.jsxs("div",{className:"bms-card",style:{padding:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:11.5,color:"var(--accent-text)",fontWeight:600},children:["3D ARCHITECTURAL TWIN // ",n.building_id]}),y.jsx("span",{className:"badge badge-sage",children:"Orbit · Zoom Inside Floors"})]}),y.jsx(pM,{buildingMeta:n,baseline:e.baseline,optimised:e.optimised,occupancyPct:n.occupancy_rate_pct,theme:i,compact:!0})]})})]})]})}function _3({options:n,selectedId:e,onSelect:t}){const[i,r]=Te.useState(!1),[s,o]=Te.useState(""),a=Te.useRef(null);Te.useEffect(()=>{const u=h=>{a.current&&!a.current.contains(h.target)&&r(!1)};return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const l=n.find(u=>u.building_id===e),c=n.filter(u=>{const h=s.trim().toLowerCase();return h?u.building_id.toLowerCase().includes(h)||u.building_type.toLowerCase().includes(h)||(u.primary_issue||"").toLowerCase().includes(h):!0});return y.jsxs("div",{ref:a,style:{position:"relative",minWidth:205},children:[y.jsxs("button",{type:"button",className:"custom-select-trigger",onClick:()=>r(u=>!u),children:[y.jsxs("div",{style:{textAlign:"left"},children:[y.jsx("div",{style:{fontSize:12.5,fontWeight:700,color:"var(--text-main)"},className:"font-mono",children:e||"Select Building"}),y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:l?`${l.building_type} · Risk ${l.risk_score}`:"Custom Selection"})]}),y.jsx(MS,{size:15,style:{color:"var(--sky)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsxs("div",{className:"custom-select-menu",children:[y.jsxs("div",{className:"custom-select-search",children:[y.jsx(ET,{size:13,color:"var(--text-muted)"}),y.jsx("input",{value:s,onChange:u=>o(u.target.value),placeholder:"Search ID, type, or issue...",autoFocus:!0})]}),y.jsxs("div",{style:{maxHeight:270,overflowY:"auto"},children:[c.map(u=>{const h=u.building_id===e;return y.jsxs("button",{type:"button",className:`custom-select-option ${h?"active":""}`,onClick:()=>{t(u.building_id),r(!1),o("")},children:[y.jsxs("div",{children:[y.jsx("div",{className:"font-mono",style:{fontWeight:700,fontSize:12},children:u.building_id}),y.jsxs("div",{style:{fontSize:11,color:"var(--text-muted)"},children:[u.building_type," · ",u.primary_issue]})]}),y.jsx("span",{className:"badge badge-coral font-mono",children:u.risk_score})]},u.building_id)}),c.length===0&&y.jsx("div",{style:{padding:12,fontSize:12,color:"var(--text-muted)",textAlign:"center"},children:"No matching buildings in quick list — use EDA & Faults tab to search all 9,400."})]})]})]})}function fv({options:n,value:e,onChange:t}){const[i,r]=Te.useState(!1),s=Te.useRef(null);Te.useEffect(()=>{const c=u=>{s.current&&!s.current.contains(u.target)&&r(!1)};return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[]);const o=c=>typeof c=="string"?{value:c,label:c.replace("_"," ")}:c,a=n.map(o),l=a.find(c=>c.value===e)||a[0];return y.jsxs("div",{ref:s,className:"filter-select-wrap",children:[y.jsxs("button",{type:"button",className:"filter-select-trigger",onClick:()=>r(c=>!c),"aria-haspopup":"listbox","aria-expanded":i,children:[y.jsx("span",{children:l==null?void 0:l.label}),y.jsx(MS,{size:14,style:{color:"var(--accent-text)",transform:i?"rotate(180deg)":"rotate(0deg)",transition:"transform 0.18s ease"}})]}),i&&y.jsx("div",{className:"filter-select-menu",role:"listbox",children:a.map(c=>{const u=c.value===e;return y.jsxs("button",{type:"button",role:"option","aria-selected":u,className:`filter-select-option ${u?"active":""}`,onClick:()=>{t(c.value),r(!1)},children:[y.jsx("span",{children:c.label}),u&&y.jsx(pT,{size:13})]},c.value)})})]})}function eh({items:n,labelKey:e,valueKey:t,maxVal:i,color:r="var(--accent-text)",suffix:s=""}){if(!n||!n.length)return null;const o=i||Math.max(...n.map(a=>Number(a[t])||0),1);return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:n.map((a,l)=>{const c=Number(a[t])||0,u=Math.max(2,Math.min(100,c/o*100));return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:4},children:[y.jsx("span",{style:{color:"var(--text-main)",fontWeight:500},children:a[e]}),y.jsxs("strong",{className:"font-mono",style:{color:"var(--accent-text)"},children:[c.toFixed?c.toFixed(c>=10?1:3):c,s]})]}),y.jsx("div",{style:{height:8,background:"var(--surface-inset)",borderRadius:99,overflow:"hidden",border:"1px solid var(--border)"},children:y.jsx("div",{style:{width:`${u}%`,height:"100%",background:r,borderRadius:99,transition:"background-color 0.35s ease"}})})]},l)})})}function v3({data:n,actualKey:e,predKey:t,title:i,unit:r="kW"}){if(!n||n.length<2)return null;const s=620,o=210,a={top:20,right:18,bottom:32,left:48},l=s-a.left-a.right,c=o-a.top-a.bottom,u=n.flatMap(f=>[Number(f[e]),Number(f[t])]),h=Math.min(...u)*.92,d=Math.max(...u)*1.05||1,p=f=>a.left+f/Math.max(1,n.length-1)*l,x=f=>a.top+c-(f-h)/(d-h)*c,g=n.map((f,m)=>`${p(m).toFixed(1)},${x(Number(f[e])).toFixed(1)}`).join(" "),_=n.map((f,m)=>`${p(m).toFixed(1)},${x(Number(f[t])).toFixed(1)}`).join(" ");return y.jsxs("div",{children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[y.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--text-main)"},children:i}),y.jsxs("div",{style:{display:"flex",gap:14,fontSize:11.5},children:[y.jsxs("span",{style:{color:"var(--accent-text)",fontWeight:600},children:["● Actual (",r,")"]}),y.jsxs("span",{style:{color:"var(--secondary-text)",fontWeight:600},children:["● Forecast (",r,")"]})]})]}),y.jsxs("svg",{viewBox:`0 0 ${s} ${o}`,style:{width:"100%",height:"auto",background:"var(--surface-inset)",borderRadius:10,border:"1px solid var(--border)",transition:"background-color 0.38s ease, border-color 0.32s ease"},children:[[0,.25,.5,.75,1].map((f,m)=>{const S=a.top+c*(1-f),M=Math.round(h+(d-h)*f);return y.jsxs("g",{children:[y.jsx("line",{x1:a.left,y1:S,x2:s-a.right,y2:S,stroke:"var(--border)",strokeDasharray:"3 3"}),y.jsx("text",{x:a.left-8,y:S+4,textAnchor:"end",fill:"var(--text-muted)",fontSize:"10",className:"font-mono",children:M})]},m)}),y.jsx("polyline",{fill:"none",stroke:"var(--accent-text)",strokeWidth:"2.4",points:g}),y.jsx("polyline",{fill:"none",stroke:"var(--secondary-text)",strokeWidth:"2.4",strokeDasharray:"5 3",points:_}),n.map((f,m)=>y.jsxs("g",{children:[y.jsx("circle",{cx:p(m),cy:x(Number(f[e])),r:"3.2",fill:"var(--accent-text)"}),y.jsx("circle",{cx:p(m),cy:x(Number(f[t])),r:"3.2",fill:"var(--secondary-text)"}),m%2===0&&y.jsx("text",{x:p(m),y:o-10,textAnchor:"middle",fill:"var(--text-muted)",fontSize:"9.5",className:"font-mono",children:String(f.Timestamp).slice(11,16)})]},m))]})]})}const x3=[{id:"simulator",label:"3D Twin & Optimiser",icon:p3},{id:"eda",label:"EDA & Faults",icon:mM},{id:"models",label:"ML Models",icon:gM}];function y3(n,e){const t=e.baseline,i=e.optimised,r=e.impact,s=t.indoor_temp_c>25.2?`warm (${t.indoor_temp_c}°C)`:t.indoor_temp_c<21.5?`over-cooled (${t.indoor_temp_c}°C)`:`${t.indoor_temp_c}°C`,o=t.co2_ppm>1e3?`, stuffy (${Math.round(t.co2_ppm)} ppm)`:"",a=r.net_grid_saved_kw>=0?`cut grid load by ${r.net_grid_saved_kw.toFixed(1)} kW (${r.net_grid_reduction_pct}%)`:`add fresh air (${Math.abs(r.net_grid_saved_kw).toFixed(1)} kW)`;return`${n.building_id} (${n.building_type}) is ${Math.round(n.occupancy_rate_pct)}% occupied, ${s}${o} — Alveo can ${a} while keeping Comfort at ${i.comfort_score}/100.`}function Fo(n){return String(n||"").replace(/<br\s*\/?>/gi," · ").split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((i,r)=>i.startsWith("**")&&i.endsWith("**")&&i.length>4?y.jsx("strong",{style:{color:"var(--text-main)",fontWeight:700},children:i.slice(2,-2)},r):i.startsWith("`")&&i.endsWith("`")&&i.length>2?y.jsx("code",{style:{fontFamily:"var(--font-mono, monospace)",fontSize:"0.9em",padding:"1px 5px",borderRadius:4,background:"var(--accent-soft)",color:"var(--accent-text)"},children:i.slice(1,-1)},r):y.jsx(Ev.Fragment,{children:i},r))}function S3({text:n}){const e=String(n||"").split(/\r?\n/),t=[];let i=0;for(;i<e.length;){const r=e[i].trim();if(!r){i+=1;continue}if(r.startsWith("|")&&i+1<e.length&&/^\|?[\s:-]+\|/.test(e[i+1].trim())){const o=c=>c.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(u=>u.trim()),a=o(r);i+=2;const l=[];for(;i<e.length&&e[i].trim().startsWith("|");)l.push(o(e[i])),i+=1;t.push({type:"table",headers:a,rows:l});continue}const s=r.match(/^(#{1,4})\s+(.*)$/);if(s){t.push({type:"heading",level:s[1].length,text:s[2]}),i+=1;continue}if(/^[-*•]\s+/.test(r)){const o=[];for(;i<e.length&&/^[-*•]\s+/.test(e[i].trim());)o.push(e[i].trim().replace(/^[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:o});continue}if(/^\d+\.\s+/.test(r)){const o=[];for(;i<e.length&&/^\d+\.\s+/.test(e[i].trim());)o.push(e[i].trim().replace(/^\d+\.\s+/,"")),i+=1;t.push({type:"ol",items:o});continue}t.push({type:"p",text:r}),i+=1}return y.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,fontSize:15,lineHeight:1.62,color:"var(--text-main)"},children:t.map((r,s)=>r.type==="heading"?y.jsx("div",{style:{fontSize:r.level<=2?17:15.5,fontWeight:700,color:"var(--accent-text)",marginTop:s===0?0:6,letterSpacing:"0.01em"},children:Fo(r.text)},s):r.type==="table"?y.jsx("div",{style:{overflowX:"auto",borderRadius:10,border:"1px solid var(--border)"},children:y.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:14},children:[y.jsx("thead",{children:y.jsx("tr",{style:{background:"var(--accent-soft)"},children:r.headers.map((o,a)=>y.jsx("th",{style:{textAlign:"left",padding:"9px 12px",fontSize:12.5,color:"var(--accent-text)",fontWeight:700,borderBottom:"1px solid var(--border-strong)",whiteSpace:"normal"},children:Fo(o)},a))})}),y.jsx("tbody",{children:r.rows.map((o,a)=>y.jsx("tr",{style:{background:a%2===0?"var(--surface-solid)":"var(--surface-inset)"},children:o.map((l,c)=>y.jsx("td",{style:{padding:"9px 12px",borderBottom:a===r.rows.length-1?"none":"1px solid var(--border)",verticalAlign:"top",lineHeight:1.5},children:Fo(l)},c))},a))})]})},s):r.type==="ul"?y.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:4},children:r.items.map((o,a)=>y.jsx("li",{children:Fo(o)},a))},s):r.type==="ol"?y.jsx("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:4},children:r.items.map((o,a)=>y.jsx("li",{children:Fo(o)},a))},s):y.jsx("div",{children:Fo(r.text)},s))})}function M3(){const[n,e]=Te.useState(()=>{try{return localStorage.getItem("ecopulse-theme")==="light"?"light":"dark"}catch{return"dark"}});Te.useEffect(()=>{document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("ecopulse-theme",n)}catch{}},[n]);const t=()=>e($=>$==="dark"?"light":"dark"),[i,r]=Te.useState("boot"),[s,o]=Te.useState("simulator"),[a,l]=Te.useState(null),[c,u]=Te.useState([]),[h,d]=Te.useState(null),[p,x]=Te.useState(""),[g,_]=Te.useState(null),[f,m]=Te.useState(null),[S,M]=Te.useState(null),[w,b]=Te.useState("All"),[v,E]=Te.useState(!0),[P,R]=Te.useState(""),[I,k]=Te.useState("building_id"),[H,L]=Te.useState(1),[G,K]=Te.useState(0),[z,N]=Te.useState(!1),O=10,[B,q]=Te.useState("Inspect this building and recommend safe heating, cooling, and lighting adjustments."),[Q,ce]=Te.useState(null),[W,ae]=Te.useState(null),[xe,Ae]=Te.useState(!1);async function ie(){if(g){Ae(!0);try{const $=await fetch("/api/agent/brief",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:g.building_id,overrides:{occupancy_rate_pct:g.occupancy_rate_pct,indoor_temp_c:g.indoor_temp_c,indoor_humidity_pct:g.indoor_humidity_pct,co2_ppm:g.co2_ppm,hvac_load_kw:g.hvac_load_kw,lighting_load_kw:g.lighting_load_kw,daylight_pct:g.daylight_pct,renewable_kw:g.renewable_kw,battery_pct:g.battery_pct,hvac_operating_pct:g.hvac_operating_pct,lighting_intensity_pct:g.lighting_intensity_pct}})});if(!$.ok)throw new Error(`HTTP ${$.status}`);const D=await $.json();ae(D)}catch{ae({building_id:g.building_id,source:"Offline Fallback",brief:"Unable to fetch AI executive brief right now. Use Facility Advisor to inspect live tool outputs."})}finally{Ae(!1)}}}const[Be,Ct]=Te.useState(!1),[Ue,lt]=Te.useState(null),[pt,ze]=Te.useState(!1),[Tt,Mt]=Te.useState(!1),$t=Te.useRef(null);Te.useEffect(()=>{Promise.all([fetch("/api/overview").then($=>$.json()),fetch("/api/predictive").then($=>$.json())]).then(([$,D])=>{var Je,_t;l($),d(D);const Qe=((_t=(Je=$==null?void 0:$.top_anomalous_buildings)==null?void 0:Je[0])==null?void 0:_t.building_id)||"GB_100000";x(Qe)})},[]),Te.useEffect(()=>{const $=new AbortController;N(!0);const D=new URLSearchParams({building_type:w,anomalous_only:String(v),search:P,sort_by:I,limit:String(O),offset:String((H-1)*O)});return fetch(`/api/buildings?${D.toString()}`,{signal:$.signal}).then(Qe=>Qe.json()).then(Qe=>{u(Qe.buildings||[]),K(Qe.total_matching??(Qe.buildings||[]).length)}).catch(Qe=>{Qe.name!=="AbortError"&&u([])}).finally(()=>{$.signal.aborted||N(!1)}),()=>$.abort()},[w,v,P,I,H]),Te.useEffect(()=>{p&&fetch(`/api/building/${p}`).then($=>$.json()).then($=>{const D=$.building,Qe={building_id:D.building_id,building_type:D.building_type,floor_area_m2:D.floor_area_m2,number_of_floors:D.number_of_floors,occupancy_rate_pct:D.occupancy_rate_pct,indoor_temp_c:D.indoor_temp_c,indoor_humidity_pct:D.indoor_humidity_pct,co2_ppm:D.co2_ppm,pm25_level:D.pm25_level,hvac_load_kw:D.hvac_load_kw,lighting_load_kw:D.lighting_load_kw,daylight_pct:D.daylight_pct,renewable_kw:D.renewable_kw,battery_pct:D.battery_pct,sensor_health:D.sensor_health,equipment_failure_risk:D.equipment_failure_risk,hvac_operating_pct:100,lighting_intensity_pct:100};_(Qe),m(Qe),M($.optimisation)})},[p]),Te.useEffect(()=>{if(!g)return;const $=setTimeout(()=>{fetch("/api/simulate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}).then(D=>D.json()).then(D=>M(D))},85);return()=>clearTimeout($)},[g]),Te.useEffect(()=>{if(i!=="workspace"||!$t.current)return;const $=st.context(()=>{st.fromTo(".gsap-card",{y:12,opacity:0},{y:0,opacity:1,duration:.38,stagger:.04,ease:"power2.out",clearProps:"transform"})},$t);return()=>$.revert()},[s,i]);const dt=async $=>{const D=$||B;q(D),Ct(!0);try{const Qe=await fetch("/api/agent/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:D,building_id:p,overrides:g?{occupancy_rate_pct:g.occupancy_rate_pct,indoor_temp_c:g.indoor_temp_c,indoor_humidity_pct:g.indoor_humidity_pct,co2_ppm:g.co2_ppm,daylight_pct:g.daylight_pct,renewable_kw:g.renewable_kw,battery_pct:g.battery_pct,hvac_operating_pct:g.hvac_operating_pct,lighting_intensity_pct:g.lighting_intensity_pct}:null})}).then(Je=>Je.json());ce(Qe),lt(null)}finally{Ct(!1)}},Fn=async $=>{if(!(Q!=null&&Q.optimisation_plan))return;const D=Q.optimisation_plan,Qe=await fetch("/api/agent/approve",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({building_id:Q.building_id,decision:$,operator_note:$==="approved"?"Human operator approved simulated setpoint execution":"Human operator rejected recommendations",net_grid_saved_kw:D.impact.net_grid_saved_kw,recommendations_count:D.recommendations.length})}).then(Je=>Je.json());lt(Qe.entry||{building_id:Q.building_id,decision:$})};if(i==="boot")return y.jsx(PT,{onComplete:()=>r("landing")});if(!a||!g||!S)return y.jsx("div",{className:"app-shell",style:{display:"grid",placeItems:"center",minHeight:"100vh"},children:y.jsxs("div",{className:"bms-card",style:{maxWidth:420,textAlign:"center"},children:[y.jsx("h2",{className:"font-display",style:{margin:"0 0 8px"},children:"Mounting Alveo Twin..."}),y.jsx("p",{style:{color:"var(--text-muted)",fontSize:13,margin:0},children:"Loading 9,400 building records and comfort safety checks."})]})});if(i==="landing")return y.jsx(g3,{simParams:g,simResult:S,theme:n,onToggleTheme:t,onEnter:$=>{$==="agent"?(o("simulator"),Mt(!0)):o($==="predictive"?"models":$),r("workspace")}});const We=a.portfolio_summary,ke=a.eda_summary,gt=h==null?void 0:h.unsupervised_ml;return y.jsxs("div",{className:"app-shell",ref:$t,children:[y.jsxs("header",{className:"hud-topbar",children:[y.jsxs("div",{className:"brand-cluster",onClick:()=>r("landing"),title:"Back to Landing Overview",children:[y.jsx("div",{className:"brand-emblem",children:y.jsx("img",{src:"/brand-logo.jpg",alt:"Alveo logo",className:"brand-logo-img"})}),y.jsxs("div",{children:[y.jsx("div",{className:"brand-name",children:"Alveo Agent"}),y.jsx("div",{className:"brand-sub",children:"The Intelligence Layer for Greener Buildings"})]})]}),y.jsx("nav",{className:"hud-nav",children:x3.map($=>{const D=$.icon;return y.jsxs("button",{type:"button",className:`hud-tab ${s===$.id?"active":""}`,onClick:()=>o($.id),children:[y.jsx(D,{size:15}),$.label]},$.id)})}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx(_3,{options:a.top_anomalous_buildings,selectedId:p,onSelect:x}),y.jsxs("button",{type:"button",className:"theme-toggle",onClick:t,"aria-label":`Switch to ${n==="dark"?"Light":"Dark"} Theme`,children:[y.jsx("span",{className:"theme-toggle-icon",children:n==="dark"?y.jsx(ad,{size:14}):y.jsx(ES,{size:14})}),y.jsx("span",{children:n==="dark"?"Light":"Dark"})]})]})]}),y.jsxs("main",{className:"hud-main",children:[s==="simulator"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"command-grid",children:[y.jsx("div",{className:"gsap-card",style:{display:"flex"},children:y.jsx(pM,{buildingMeta:g,baseline:S.baseline,optimised:S.optimised,occupancyPct:g.occupancy_rate_pct,theme:n})}),y.jsxs("div",{className:"wing-stack gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",children:"Simulated Impact (Before → After)"}),y.jsx("span",{className:"badge badge-sage",children:"ASHRAE Guarded"})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Grid Power"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(0)," → ",S.optimised.net_grid_kw.toFixed(0)," kW"]})]}),y.jsxs("div",{style:{background:"var(--surface-inset)",padding:10,borderRadius:10,border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:10.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score," → ",S.optimised.comfort_score]})]})]}),y.jsxs("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:8},className:"font-mono",children:["Est. 8h Savings: ",y.jsxs("strong",{style:{color:"var(--text-main)"},children:[S.impact.est_8h_kwh_saved.toFixed(0)," kWh"]})," (~$",S.impact.est_8h_cost_saved_usd.toFixed(2),")"]})]}),y.jsxs("div",{className:"bms-card",style:{flex:1},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(m3,{size:15})," Recommended Fixes"]}),y.jsxs("span",{className:"badge badge-amber font-mono",children:[S.recommendations.length," Actions"]})]}),S.recommendations.slice(0,3).map($=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 11px"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:6,fontSize:12},children:[y.jsx("strong",{children:$.system}),y.jsx("span",{className:"font-mono",style:{color:"var(--accent-text)",fontWeight:700},children:$.predicted_energy_impact})]}),y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)",marginTop:3},children:$.recommended_adjustment})]},$.id))]})]})]}),y.jsxs("div",{className:"verdict-banner gsap-card",style:{paddingRight:20},children:[y.jsxs("div",{style:{maxWidth:820,flex:"1 1 420px"},children:[y.jsx("div",{style:{fontSize:13.5,fontWeight:600,color:"var(--text-main)",lineHeight:1.45},children:y3(g,S)}),W&&W.building_id===g.building_id&&y.jsxs("div",{style:{marginTop:10,padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border-strong)",fontSize:12.5,lineHeight:1.5,color:"var(--text-main)"},children:[y.jsxs("div",{style:{fontSize:11,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--accent-text)",marginBottom:4},children:["AI Building Brief · ",W.source]}),y.jsx("div",{children:W.brief})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsx("button",{type:"button",className:"btn btn-sage",disabled:xe,onClick:ie,children:xe?"Analysing...":"AI Explain"}),y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{Mt(!0),dt(`Explain the recommendations for ${g.building_id} in simple steps for approval.`)},children:[y.jsx($p,{size:15})," Review & Approve Plan"]})]})]})]}),s==="eda"&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kpi-strip gsap-card",children:[y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Supplied Dataset Scope"}),y.jsxs("div",{className:"kpi-val",children:[We.total_buildings.toLocaleString()," × ",a.dataset_audit.columns]}),y.jsxs("div",{className:"kpi-foot",children:[a.dataset_audit.numeric_columns," numeric, ",a.dataset_audit.categorical_columns," categorical"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Data Hygiene Check"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--secondary-text)"},children:"0 Missing / 0 Dupes"}),y.jsxs("div",{className:"kpi-foot",children:["Max raw feature correlation |r| = ",a.dataset_audit.max_abs_pairwise_corr]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Mean HVAC / Solar"}),y.jsxs("div",{className:"kpi-val",style:{color:"var(--accent-text)"},children:[We.avg_hvac_kw," / ",We.avg_renewable_kw," kW"]}),y.jsxs("div",{className:"kpi-foot",children:["Avg occupancy ",We.avg_occupancy_pct,"% across portfolio"]})]}),y.jsxs("div",{className:"kpi-tile",children:[y.jsx("div",{className:"kpi-label",children:"Multi-Factor Risk Flags"}),y.jsx("div",{className:"kpi-val",style:{color:"var(--coral-text)"},children:We.anomalous_buildings.toLocaleString()}),y.jsx("div",{className:"kpi-foot",children:"Isolation Forest + ASHRAE threshold checks"})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Fault & Waste Prevalence Across 9,400 Buildings"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(eh,{items:(ke==null?void 0:ke.fault_prevalence)||[],labelKey:"fault",valueKey:"pct",maxVal:100,color:"var(--coral)",suffix:"%"})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Mean HVAC Load by Building Type"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV EDA"})]}),y.jsx(eh,{items:a.by_building_type,labelKey:"Building_Type",valueKey:"avg_hvac_kw",color:"var(--accent-text)",suffix:" kW"})]})]}),y.jsxs("div",{className:"bms-card gsap-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsxs("span",{className:"panel-title",children:[y.jsx(mM,{size:16})," Building Anomaly & Fault Explorer"]}),y.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[y.jsx("input",{className:"input",placeholder:"Search Building ID...",value:P,onChange:$=>{R($.target.value),L(1)}}),y.jsx(fv,{options:["All","Commercial","Institutional","Industrial","Mixed_Use","Residential"],value:w,onChange:$=>{b($),L(1)}}),y.jsx(fv,{options:[{value:"building_id",label:"Sort: Sequential ID"},{value:"risk_desc",label:"Sort: Highest Risk"}],value:I,onChange:$=>{k($),L(1)}}),y.jsxs("button",{type:"button",role:"switch","aria-checked":v,className:`toggle-chip ${v?"active":""}`,onClick:()=>{E($=>!$),L(1)},children:[y.jsx("span",{className:"toggle-track","aria-hidden":"true",children:y.jsx("span",{className:"toggle-thumb"})}),y.jsx("span",{children:"Issues Only"})]})]})]}),y.jsx("div",{className:"table-wrap",style:{opacity:z?.65:1,transition:"opacity 0.15s ease"},children:y.jsxs("table",{style:{fontSize:13},children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Building ID"}),y.jsx("th",{children:"Type"}),y.jsx("th",{children:"Occ / HVAC / Light"}),y.jsx("th",{children:"Climate"}),y.jsx("th",{children:"Risk"}),y.jsx("th",{children:"Evidence"}),y.jsx("th",{})]})}),y.jsx("tbody",{children:c.map($=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:y.jsx("strong",{children:$.building_id})}),y.jsx("td",{children:$.building_type}),y.jsxs("td",{className:"font-mono",children:[$.occupancy_rate_pct,"% · ",$.hvac_load_kw," kW · ",$.lighting_load_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[$.indoor_temp_c,"°C · ",$.co2_ppm," ppm"]}),y.jsx("td",{children:y.jsx("span",{className:"badge badge-coral font-mono",style:{fontSize:12},children:$.risk_score})}),y.jsx("td",{style:{minWidth:330,maxWidth:460},children:$.evidence.slice(0,2).map((D,Qe)=>y.jsxs("div",{style:{fontSize:12.5,lineHeight:1.48,padding:"6px 9px",borderRadius:7,background:"var(--surface-inset)",borderLeft:`3px solid ${D.severity==="High"?"var(--coral-text)":"var(--accent-text)"}`,marginBottom:Qe===0?6:0},children:[y.jsxs("strong",{style:{color:D.severity==="High"?"var(--coral-text)":"var(--accent-text)"},children:[D.type,":"]})," ",y.jsx("span",{style:{color:"var(--text-main)"},children:D.detail})]},Qe))}),y.jsx("td",{children:y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"6px 12px",fontSize:12},onClick:()=>{x($.building_id),o("simulator")},children:"Inspect 3D"})})]},$.building_id))})]})}),(()=>{const $=Math.max(1,Math.ceil(G/O)),D=G===0?0:(H-1)*O+1,Qe=Math.min(H*O,G);return y.jsxs("div",{style:{marginTop:12,paddingTop:10,borderTop:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[y.jsxs("span",{className:"font-mono",style:{fontSize:12,color:"var(--text-muted)"},children:["Showing ",D.toLocaleString(),"–",Qe.toLocaleString()," of ",G.toLocaleString()," buildings"]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 11px",fontSize:12},disabled:H<=1||z,onClick:()=>L(Je=>Math.max(1,Je-1)),children:"Previous"}),y.jsxs("span",{className:"font-mono",style:{fontSize:12,padding:"0 8px",color:"var(--text-main)"},children:["Page ",H," of ",$.toLocaleString()]}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{padding:"5px 11px",fontSize:12},disabled:H>=$||z,onClick:()=>L(Je=>Math.min($,Je+1)),children:"Next"})]})]})})()]})]}),s==="models"&&h&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Domain Feature Engineering (6 Features)"}),y.jsx("span",{className:"badge badge-sky",children:"Supplied CSV (N=9,400)"})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Engineered Feature"}),y.jsx("th",{children:"Formula"}),y.jsx("th",{children:"Purpose"})]})}),y.jsx("tbody",{children:((ke==null?void 0:ke.engineered_features)||[]).map(($,D)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",style:{color:"var(--sky)"},children:$.name}),y.jsx("td",{className:"font-mono",style:{fontSize:11},children:$.formula}),y.jsx("td",{style:{color:"var(--text-muted)"},children:$.purpose})]},D))})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Unsupervised ML on Supplied CSV (K-Means + Isolation Forest)"}),y.jsx("span",{className:"badge badge-sage",children:"Trained on 9,400 Real Rows"})]}),gt&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10,fontSize:12},className:"font-mono",children:[y.jsxs("span",{className:"badge badge-sky",children:["Silhouette: ",gt.silhouette_score]}),y.jsxs("span",{className:"badge badge-sky",children:["Calinski-Harabasz: ",gt.calinski_harabasz]}),y.jsxs("span",{className:"badge badge-coral",children:["Isolation Forest Tail: ",gt.isolation_forest_flagged," (",gt.isolation_forest_rate_pct,"%)"]})]}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Cluster Persona"}),y.jsx("th",{children:"Buildings"}),y.jsx("th",{children:"Avg HVAC"}),y.jsx("th",{children:"Avg Occ"}),y.jsx("th",{children:"Avg CO2"})]})}),y.jsx("tbody",{children:gt.clusters.map($=>y.jsxs("tr",{children:[y.jsx("td",{children:y.jsx("strong",{children:$.persona})}),y.jsx("td",{className:"font-mono",children:$.buildings.toLocaleString()}),y.jsxs("td",{className:"font-mono",children:[$.avg_hvac_kw," kW"]}),y.jsxs("td",{className:"font-mono",children:[$.avg_occupancy_pct,"%"]}),y.jsxs("td",{className:"font-mono",children:[$.avg_co2_ppm," ppm"]})]},$.cluster_id))})]})]})]})]}),y.jsxs("div",{className:"grid-2 gsap-card",children:[y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Raw CSV Benchmark vs. Operational Forecasters"}),y.jsx("span",{className:"badge badge-amber",children:"Honest Evaluation"})]}),y.jsx("p",{style:{fontSize:12,color:"var(--text-muted)",marginTop:0},children:h.raw_dataset_audit.disclosure}),y.jsxs("table",{children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Dataset / Target"}),y.jsx("th",{children:"Model"}),y.jsx("th",{children:"Score"}),y.jsx("th",{children:"RMSE"})]})}),y.jsxs("tbody",{children:[h.raw_dataset_audit.raw_cv_benchmarks.slice(0,2).map(($,D)=>y.jsxs("tr",{children:[y.jsxs("td",{className:"font-mono",children:["Raw CSV: ",$.target]}),y.jsx("td",{children:$.model}),y.jsxs("td",{className:"font-mono",children:["R² = ",$.r2]}),y.jsx("td",{style:{color:"var(--text-muted)"},children:"Uncoupled"})]},`raw-${D}`)),h.simulated_operational_models.hvac_benchmarks.map(($,D)=>y.jsxs("tr",{children:[y.jsx("td",{className:"font-mono",children:"Sim Hourly: HVAC_Load_kW"}),y.jsx("td",{children:$.model}),y.jsx("td",{className:"font-mono",children:y.jsxs("strong",{children:["R² = ",$.r2]})}),y.jsxs("td",{className:"font-mono",children:[$.rmse," kW"]})]},`h-${D}`))]})]})]}),y.jsxs("div",{className:"bms-card",children:[y.jsxs("div",{className:"panel-head",children:[y.jsx("span",{className:"panel-title",children:"Actual vs. Forecasted Power & Drivers"}),y.jsx("span",{className:"badge badge-amber",children:"Simulated Test Hours 36–47"})]}),y.jsx(v3,{data:h.simulated_operational_models.hourly_actual_vs_pred,actualKey:"HVAC_Load_kW",predKey:"Pred_HVAC_Load_kW",title:"Mean Building Cooling Load (kW)",unit:"kW"}),y.jsx("div",{style:{marginTop:12},children:y.jsx(eh,{items:h.simulated_operational_models.hvac_feature_importance.slice(0,4),labelKey:"feature",valueKey:"importance",color:"var(--secondary-text)"})})]})]})]})]}),y.jsx("div",{className:`chatbot-backdrop ${Tt?"open":""}`,onClick:()=>Mt(!1),"aria-hidden":"true"}),y.jsxs("aside",{className:`chatbot-drawer ${Tt?"open":""}`,"aria-hidden":!Tt,children:[y.jsxs("div",{className:"chatbot-header",children:[y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[y.jsx($p,{size:20,color:"var(--accent-text)"}),y.jsxs("div",{children:[y.jsx("div",{className:"panel-title",style:{fontSize:17},children:"Alveo Facility Advisor"}),y.jsxs("div",{style:{fontSize:12.5,color:"var(--text-muted)"},children:["Active Building: ",p]})]})]}),y.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Tool-Using Agent"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"6px 8px"},"aria-label":"Close Facility Advisor",onClick:()=>Mt(!1),children:y.jsx(bT,{size:16})})]})]}),y.jsx("div",{className:"chatbot-body",children:Q?y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"},children:[y.jsx("span",{className:"badge badge-sky",style:{fontSize:12.5},children:Q.orchestrator}),y.jsxs("span",{className:"badge badge-amber font-mono",style:{fontSize:12.5},children:["Building: ",Q.building_id]})]}),y.jsx("div",{style:{background:"var(--surface-inset)",border:"1px solid var(--border)",borderRadius:12,padding:16},children:y.jsx(S3,{text:Q.response})}),Q.approval_required&&Q.optimisation_plan&&y.jsxs("div",{style:{background:"var(--secondary-soft)",border:"1px solid var(--secondary-border)",borderRadius:12,padding:13,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[y.jsxs("div",{style:{fontSize:14},children:[y.jsx("strong",{children:"Human Decision Required:"})," Est."," ",y.jsxs("strong",{className:"font-mono",children:[Q.optimisation_plan.impact.net_grid_saved_kw>=0?`-${Q.optimisation_plan.impact.net_grid_saved_kw.toFixed(1)}`:`+${Math.abs(Q.optimisation_plan.impact.net_grid_saved_kw).toFixed(1)}`," ","kW"]})," ","(",Q.optimisation_plan.recommendations.length," steps)."]}),y.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[(Ue==null?void 0:Ue.building_id)===Q.building_id&&y.jsx("span",{className:`badge ${Ue.decision==="approved"?"badge-sage":"badge-coral"}`,style:{fontSize:12.5},children:Ue.decision==="approved"?"Approved":"Rejected"}),y.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"8px 13px",fontSize:13},onClick:()=>Fn("approved"),children:[y.jsx(gT,{size:14})," Approve Simulation"]}),y.jsxs("button",{type:"button",className:"btn btn-coral",style:{padding:"8px 13px",fontSize:13},onClick:()=>Fn("rejected"),children:[y.jsx(_T,{size:14})," Reject"]})]})]}),y.jsxs("div",{style:{borderTop:"1px solid var(--border)",paddingTop:12},children:[y.jsxs("div",{className:"panel-head",style:{marginBottom:8},children:[y.jsx("span",{className:"panel-title",style:{fontSize:14},children:"Tool Execution Trace"}),y.jsx("button",{type:"button",className:"btn",style:{padding:"5px 10px",fontSize:12},onClick:()=>ze($=>!$),children:pt?"Hide Payloads":"Show Payloads"})]}),(Q.tool_trace||[]).map(($,D)=>y.jsxs("div",{className:"rec-card",style:{padding:"9px 12px",marginBottom:7},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13},children:[y.jsxs("strong",{className:"font-mono",children:["Step ",D+1,": ",$.tool,"()"]}),y.jsx("span",{className:"badge badge-sage",style:{fontSize:12},children:"Verified"})]}),pt&&y.jsx("pre",{style:{margin:"8px 0 0",fontSize:11.5,color:"var(--text-muted)",overflowX:"auto",maxHeight:150},className:"font-mono",children:JSON.stringify($.output,null,2)})]},D))]})]}):y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[y.jsxs("div",{style:{padding:"15px 16px",borderRadius:14,background:"var(--surface-inset)",border:"1px solid var(--border)"},children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[y.jsxs("span",{className:"font-display",style:{fontSize:15,fontWeight:700},children:["Live Telemetry Snapshot · ",g.building_id]}),y.jsx("span",{className:"badge badge-sky font-mono",children:g.building_type})]}),y.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:[y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Current Net Grid"}),y.jsxs("div",{className:"font-mono",style:{fontSize:17,fontWeight:700,color:"var(--accent-text)",marginTop:2},children:[S.baseline.net_grid_kw.toFixed(1)," kW"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Comfort Score"}),y.jsxs("div",{className:"font-mono",style:{fontSize:17,fontWeight:700,color:"var(--secondary-text)",marginTop:2},children:[S.baseline.comfort_score,"/100"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Indoor Climate"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15.5,fontWeight:700,marginTop:2},children:[S.baseline.indoor_temp_c,"°C · ",Math.round(g.indoor_humidity_pct),"% RH"]})]}),y.jsxs("div",{style:{padding:"10px 12px",borderRadius:10,background:"var(--surface-solid)",border:"1px solid var(--border)"},children:[y.jsx("div",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"Fresh Air CO₂"}),y.jsxs("div",{className:"font-mono",style:{fontSize:15.5,fontWeight:700,marginTop:2},children:[Math.round(S.baseline.co2_ppm)," ppm"]})]})]})]}),y.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9},children:[y.jsx("div",{style:{fontSize:12,fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",color:"var(--text-muted)"},children:"Suggested Audits"}),[{title:`Audit ${p} & Cut Waste Safely`,desc:"Runs anomaly screening, ASHRAE checks, and simulated kW reduction.",prompt:`Audit ${p} and explain how to save power safely.`},{title:"Find Top 5 Commercial Waste Leaders",desc:"Queries all 9,400 buildings for the highest energy-mismatch opportunities.",prompt:"Find the top 5 Commercial buildings wasting the most energy."},{title:`Check Air Quality & Comfort for ${p}`,desc:"Inspects CO₂ ppm, PM2.5, and thermal limits before reducing HVAC.",prompt:`Check whether ${p} has stuffy air or comfort issues.`}].map(($,D)=>y.jsxs("button",{type:"button",className:"advisor-prompt-card",onClick:()=>dt($.prompt),children:[y.jsxs("div",{children:[y.jsx("div",{style:{fontSize:14,fontWeight:700,color:"var(--text-main)"},children:$.title}),y.jsx("div",{style:{fontSize:12.5,color:"var(--text-muted)",marginTop:2},children:$.desc})]}),y.jsx(mT,{size:17,style:{color:"var(--accent-text)",flexShrink:0}})]},D))]})]})}),y.jsx("div",{className:"chatbot-footer",children:y.jsxs("div",{style:{display:"flex",gap:9,alignItems:"flex-end"},children:[y.jsx("textarea",{className:"input",rows:2,style:{flex:1,fontSize:14,padding:"10px 13px",resize:"none",lineHeight:1.45},value:B,onChange:$=>q($.target.value),onKeyDown:$=>{$.key==="Enter"&&!$.shiftKey&&!Be&&($.preventDefault(),dt())},placeholder:"Ask in plain English about any Building ID..."}),y.jsx("button",{type:"button",className:"btn btn-primary",style:{fontSize:14,padding:"12px 18px",alignSelf:"stretch"},onClick:()=>dt(),disabled:Be,children:Be?"Checking...":"Ask Advisor"})]})})]}),y.jsx("button",{type:"button",className:`chatbot-fab ${Tt?"hidden":""}`,"aria-label":"Open Facility Advisor Chatbot",onClick:()=>Mt(!0),children:y.jsx(ST,{size:23})})]})}th.createRoot(document.getElementById("root")).render(y.jsx(Ev.StrictMode,{children:y.jsx(M3,{})}));

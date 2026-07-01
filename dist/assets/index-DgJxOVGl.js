var t3=Object.defineProperty;var r3=(e,t,r)=>t in e?t3(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var eh=(e,t,r)=>r3(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();function n3(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var G0={exports:{}},wo={},K0={exports:{}},me={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ia=Symbol.for("react.element"),i3=Symbol.for("react.portal"),a3=Symbol.for("react.fragment"),s3=Symbol.for("react.strict_mode"),o3=Symbol.for("react.profiler"),u3=Symbol.for("react.provider"),l3=Symbol.for("react.context"),d3=Symbol.for("react.forward_ref"),c3=Symbol.for("react.suspense"),p3=Symbol.for("react.memo"),f3=Symbol.for("react.lazy"),th=Symbol.iterator;function h3(e){return e===null||typeof e!="object"?null:(e=th&&e[th]||e["@@iterator"],typeof e=="function"?e:null)}var Q0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y0=Object.assign,Z0={};function mi(e,t,r){this.props=e,this.context=t,this.refs=Z0,this.updater=r||Q0}mi.prototype.isReactComponent={};mi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function X0(){}X0.prototype=mi.prototype;function Dd(e,t,r){this.props=e,this.context=t,this.refs=Z0,this.updater=r||Q0}var Pd=Dd.prototype=new X0;Pd.constructor=Dd;Y0(Pd,mi.prototype);Pd.isPureReactComponent=!0;var rh=Array.isArray,J0=Object.prototype.hasOwnProperty,Bd={current:null},ev={key:!0,ref:!0,__self:!0,__source:!0};function tv(e,t,r){var n,i={},a=null,s=null;if(t!=null)for(n in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)J0.call(t,n)&&!ev.hasOwnProperty(n)&&(i[n]=t[n]);var o=arguments.length-2;if(o===1)i.children=r;else if(1<o){for(var u=Array(o),d=0;d<o;d++)u[d]=arguments[d+2];i.children=u}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)i[n]===void 0&&(i[n]=o[n]);return{$$typeof:Ia,type:e,key:a,ref:s,props:i,_owner:Bd.current}}function m3(e,t){return{$$typeof:Ia,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ld(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ia}function g3(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var nh=/\/+/g;function iu(e,t){return typeof e=="object"&&e!==null&&e.key!=null?g3(""+e.key):t.toString(36)}function Ss(e,t,r,n,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Ia:case i3:s=!0}}if(s)return s=e,i=i(s),e=n===""?"."+iu(s,0):n,rh(i)?(r="",e!=null&&(r=e.replace(nh,"$&/")+"/"),Ss(i,t,r,"",function(d){return d})):i!=null&&(Ld(i)&&(i=m3(i,r+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(nh,"$&/")+"/")+e)),t.push(i)),1;if(s=0,n=n===""?".":n+":",rh(e))for(var o=0;o<e.length;o++){a=e[o];var u=n+iu(a,o);s+=Ss(a,t,r,u,i)}else if(u=h3(e),typeof u=="function")for(e=u.call(e),o=0;!(a=e.next()).done;)a=a.value,u=n+iu(a,o++),s+=Ss(a,t,r,u,i);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Ka(e,t,r){if(e==null)return e;var n=[],i=0;return Ss(e,n,"","",function(a){return t.call(r,a,i++)}),n}function y3(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ot={current:null},ks={transition:null},v3={ReactCurrentDispatcher:ot,ReactCurrentBatchConfig:ks,ReactCurrentOwner:Bd};function rv(){throw Error("act(...) is not supported in production builds of React.")}me.Children={map:Ka,forEach:function(e,t,r){Ka(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return Ka(e,function(){t++}),t},toArray:function(e){return Ka(e,function(t){return t})||[]},only:function(e){if(!Ld(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};me.Component=mi;me.Fragment=a3;me.Profiler=o3;me.PureComponent=Dd;me.StrictMode=s3;me.Suspense=c3;me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=v3;me.act=rv;me.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Y0({},e.props),i=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=Bd.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(u in t)J0.call(t,u)&&!ev.hasOwnProperty(u)&&(n[u]=t[u]===void 0&&o!==void 0?o[u]:t[u])}var u=arguments.length-2;if(u===1)n.children=r;else if(1<u){o=Array(u);for(var d=0;d<u;d++)o[d]=arguments[d+2];n.children=o}return{$$typeof:Ia,type:e.type,key:i,ref:a,props:n,_owner:s}};me.createContext=function(e){return e={$$typeof:l3,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:u3,_context:e},e.Consumer=e};me.createElement=tv;me.createFactory=function(e){var t=tv.bind(null,e);return t.type=e,t};me.createRef=function(){return{current:null}};me.forwardRef=function(e){return{$$typeof:d3,render:e}};me.isValidElement=Ld;me.lazy=function(e){return{$$typeof:f3,_payload:{_status:-1,_result:e},_init:y3}};me.memo=function(e,t){return{$$typeof:p3,type:e,compare:t===void 0?null:t}};me.startTransition=function(e){var t=ks.transition;ks.transition={};try{e()}finally{ks.transition=t}};me.unstable_act=rv;me.useCallback=function(e,t){return ot.current.useCallback(e,t)};me.useContext=function(e){return ot.current.useContext(e)};me.useDebugValue=function(){};me.useDeferredValue=function(e){return ot.current.useDeferredValue(e)};me.useEffect=function(e,t){return ot.current.useEffect(e,t)};me.useId=function(){return ot.current.useId()};me.useImperativeHandle=function(e,t,r){return ot.current.useImperativeHandle(e,t,r)};me.useInsertionEffect=function(e,t){return ot.current.useInsertionEffect(e,t)};me.useLayoutEffect=function(e,t){return ot.current.useLayoutEffect(e,t)};me.useMemo=function(e,t){return ot.current.useMemo(e,t)};me.useReducer=function(e,t,r){return ot.current.useReducer(e,t,r)};me.useRef=function(e){return ot.current.useRef(e)};me.useState=function(e){return ot.current.useState(e)};me.useSyncExternalStore=function(e,t,r){return ot.current.useSyncExternalStore(e,t,r)};me.useTransition=function(){return ot.current.useTransition()};me.version="18.3.1";K0.exports=me;var ve=K0.exports;const w3=n3(ve);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _3=ve,$3=Symbol.for("react.element"),x3=Symbol.for("react.fragment"),b3=Object.prototype.hasOwnProperty,S3=_3.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,k3={key:!0,ref:!0,__self:!0,__source:!0};function nv(e,t,r){var n,i={},a=null,s=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(n in t)b3.call(t,n)&&!k3.hasOwnProperty(n)&&(i[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)i[n]===void 0&&(i[n]=t[n]);return{$$typeof:$3,type:e,key:a,ref:s,props:i,_owner:S3.current}}wo.Fragment=x3;wo.jsx=nv;wo.jsxs=nv;G0.exports=wo;var ue=G0.exports,El={},iv={exports:{}},Et={},av={exports:{}},sv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(W,P){var Z=W.length;W.push(P);e:for(;0<Z;){var L=Z-1>>>1,U=W[L];if(0<i(U,P))W[L]=P,W[Z]=U,Z=L;else break e}}function r(W){return W.length===0?null:W[0]}function n(W){if(W.length===0)return null;var P=W[0],Z=W.pop();if(Z!==P){W[0]=Z;e:for(var L=0,U=W.length,ie=U>>>1;L<ie;){var re=2*(L+1)-1,xe=W[re],Xe=re+1,gt=W[Xe];if(0>i(xe,Z))Xe<U&&0>i(gt,xe)?(W[L]=gt,W[Xe]=Z,L=Xe):(W[L]=xe,W[re]=Z,L=re);else if(Xe<U&&0>i(gt,Z))W[L]=gt,W[Xe]=Z,L=Xe;else break e}}return P}function i(W,P){var Z=W.sortIndex-P.sortIndex;return Z!==0?Z:W.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var u=[],d=[],f=1,p=null,h=3,v=!1,_=!1,$=!1,E=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(W){for(var P=r(d);P!==null;){if(P.callback===null)n(d);else if(P.startTime<=W)n(d),P.sortIndex=P.expirationTime,t(u,P);else break;P=r(d)}}function S(W){if($=!1,x(W),!_)if(r(u)!==null)_=!0,K(T);else{var P=r(d);P!==null&&J(S,P.startTime-W)}}function T(W,P){_=!1,$&&($=!1,y(b),b=-1),v=!0;var Z=h;try{for(x(P),p=r(u);p!==null&&(!(p.expirationTime>P)||W&&!q());){var L=p.callback;if(typeof L=="function"){p.callback=null,h=p.priorityLevel;var U=L(p.expirationTime<=P);P=e.unstable_now(),typeof U=="function"?p.callback=U:p===r(u)&&n(u),x(P)}else n(u);p=r(u)}if(p!==null)var ie=!0;else{var re=r(d);re!==null&&J(S,re.startTime-P),ie=!1}return ie}finally{p=null,h=Z,v=!1}}var I=!1,z=null,b=-1,N=5,A=-1;function q(){return!(e.unstable_now()-A<N)}function j(){if(z!==null){var W=e.unstable_now();A=W;var P=!0;try{P=z(!0,W)}finally{P?G():(I=!1,z=null)}}else I=!1}var G;if(typeof m=="function")G=function(){m(j)};else if(typeof MessageChannel<"u"){var R=new MessageChannel,Q=R.port2;R.port1.onmessage=j,G=function(){Q.postMessage(null)}}else G=function(){E(j,0)};function K(W){z=W,I||(I=!0,G())}function J(W,P){b=E(function(){W(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(W){W.callback=null},e.unstable_continueExecution=function(){_||v||(_=!0,K(T))},e.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<W?Math.floor(1e3/W):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return r(u)},e.unstable_next=function(W){switch(h){case 1:case 2:case 3:var P=3;break;default:P=h}var Z=h;h=P;try{return W()}finally{h=Z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(W,P){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Z=h;h=W;try{return P()}finally{h=Z}},e.unstable_scheduleCallback=function(W,P,Z){var L=e.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?L+Z:L):Z=L,W){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=Z+U,W={id:f++,callback:P,priorityLevel:W,startTime:Z,expirationTime:U,sortIndex:-1},Z>L?(W.sortIndex=Z,t(d,W),r(u)===null&&W===r(d)&&($?(y(b),b=-1):$=!0,J(S,Z-L))):(W.sortIndex=U,t(u,W),_||v||(_=!0,K(T))),W},e.unstable_shouldYield=q,e.unstable_wrapCallback=function(W){var P=h;return function(){var Z=h;h=P;try{return W.apply(this,arguments)}finally{h=Z}}}})(sv);av.exports=sv;var E3=av.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T3=ve,kt=E3;function F(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ov=new Set,da={};function On(e,t){si(e,t),si(e+"Capture",t)}function si(e,t){for(da[e]=t,e=0;e<t.length;e++)ov.add(t[e])}var vr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tl=Object.prototype.hasOwnProperty,C3=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ih={},ah={};function I3(e){return Tl.call(ah,e)?!0:Tl.call(ih,e)?!1:C3.test(e)?ah[e]=!0:(ih[e]=!0,!1)}function z3(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function O3(e,t,r,n){if(t===null||typeof t>"u"||z3(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ut(e,t,r,n,i,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=i,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var Ze={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ze[e]=new ut(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ze[t]=new ut(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ze[e]=new ut(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ze[e]=new ut(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ze[e]=new ut(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ze[e]=new ut(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ze[e]=new ut(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ze[e]=new ut(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ze[e]=new ut(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ud=/[\-:]([a-z])/g;function Wd(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ud,Wd);Ze[t]=new ut(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ud,Wd);Ze[t]=new ut(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ud,Wd);Ze[t]=new ut(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ze[e]=new ut(e,1,!1,e.toLowerCase(),null,!1,!1)});Ze.xlinkHref=new ut("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ze[e]=new ut(e,1,!1,e.toLowerCase(),null,!0,!0)});function Vd(e,t,r,n){var i=Ze.hasOwnProperty(t)?Ze[t]:null;(i!==null?i.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(O3(t,r,i,n)&&(r=null),n||i===null?I3(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):i.mustUseProperty?e[i.propertyName]=r===null?i.type===3?!1:"":r:(t=i.attributeName,n=i.attributeNamespace,r===null?e.removeAttribute(t):(i=i.type,r=i===3||i===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var xr=T3.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qa=Symbol.for("react.element"),Ln=Symbol.for("react.portal"),Un=Symbol.for("react.fragment"),Fd=Symbol.for("react.strict_mode"),Cl=Symbol.for("react.profiler"),uv=Symbol.for("react.provider"),lv=Symbol.for("react.context"),qd=Symbol.for("react.forward_ref"),Il=Symbol.for("react.suspense"),zl=Symbol.for("react.suspense_list"),jd=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),dv=Symbol.for("react.offscreen"),sh=Symbol.iterator;function ki(e){return e===null||typeof e!="object"?null:(e=sh&&e[sh]||e["@@iterator"],typeof e=="function"?e:null)}var De=Object.assign,au;function qi(e){if(au===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);au=t&&t[1]||""}return`
`+au+e}var su=!1;function ou(e,t){if(!e||su)return"";su=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var i=d.stack.split(`
`),a=n.stack.split(`
`),s=i.length-1,o=a.length-1;1<=s&&0<=o&&i[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(i[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||i[s]!==a[o]){var u=`
`+i[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=o);break}}}finally{su=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?qi(e):""}function N3(e){switch(e.tag){case 5:return qi(e.type);case 16:return qi("Lazy");case 13:return qi("Suspense");case 19:return qi("SuspenseList");case 0:case 2:case 15:return e=ou(e.type,!1),e;case 11:return e=ou(e.type.render,!1),e;case 1:return e=ou(e.type,!0),e;default:return""}}function Ol(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Un:return"Fragment";case Ln:return"Portal";case Cl:return"Profiler";case Fd:return"StrictMode";case Il:return"Suspense";case zl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case lv:return(e.displayName||"Context")+".Consumer";case uv:return(e._context.displayName||"Context")+".Provider";case qd:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case jd:return t=e.displayName||null,t!==null?t:Ol(e.type)||"Memo";case Rr:t=e._payload,e=e._init;try{return Ol(e(t))}catch{}}return null}function A3(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ol(t);case 8:return t===Fd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Kr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function R3(e){var t=cv(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){n=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ya(e){e._valueTracker||(e._valueTracker=R3(e))}function pv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=cv(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Bs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Nl(e,t){var r=t.checked;return De({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function oh(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=Kr(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function fv(e,t){t=t.checked,t!=null&&Vd(e,"checked",t,!1)}function Al(e,t){fv(e,t);var r=Kr(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Rl(e,t.type,r):t.hasOwnProperty("defaultValue")&&Rl(e,t.type,Kr(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function uh(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Rl(e,t,r){(t!=="number"||Bs(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var ji=Array.isArray;function ei(e,t,r,n){if(e=e.options,t){t={};for(var i=0;i<r.length;i++)t["$"+r[i]]=!0;for(r=0;r<e.length;r++)i=t.hasOwnProperty("$"+e[r].value),e[r].selected!==i&&(e[r].selected=i),i&&n&&(e[r].defaultSelected=!0)}else{for(r=""+Kr(r),t=null,i=0;i<e.length;i++){if(e[i].value===r){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Ml(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(F(91));return De({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function lh(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(F(92));if(ji(r)){if(1<r.length)throw Error(F(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:Kr(r)}}function hv(e,t){var r=Kr(t.value),n=Kr(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function dh(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function mv(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?mv(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Za,gv=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,i){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Za=Za||document.createElement("div"),Za.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Za.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ca(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Xi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},M3=["Webkit","ms","Moz","O"];Object.keys(Xi).forEach(function(e){M3.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xi[t]=Xi[e]})});function yv(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Xi.hasOwnProperty(e)&&Xi[e]?(""+t).trim():t+"px"}function vv(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,i=yv(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,i):e[r]=i}}var D3=De({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Pl(e,t){if(t){if(D3[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(F(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(F(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(F(61))}if(t.style!=null&&typeof t.style!="object")throw Error(F(62))}}function Bl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ll=null;function Hd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ul=null,ti=null,ri=null;function ch(e){if(e=Na(e)){if(typeof Ul!="function")throw Error(F(280));var t=e.stateNode;t&&(t=So(t),Ul(e.stateNode,e.type,t))}}function wv(e){ti?ri?ri.push(e):ri=[e]:ti=e}function _v(){if(ti){var e=ti,t=ri;if(ri=ti=null,ch(e),t)for(e=0;e<t.length;e++)ch(t[e])}}function $v(e,t){return e(t)}function xv(){}var uu=!1;function bv(e,t,r){if(uu)return e(t,r);uu=!0;try{return $v(e,t,r)}finally{uu=!1,(ti!==null||ri!==null)&&(xv(),_v())}}function pa(e,t){var r=e.stateNode;if(r===null)return null;var n=So(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(F(231,t,typeof r));return r}var Wl=!1;if(vr)try{var Ei={};Object.defineProperty(Ei,"passive",{get:function(){Wl=!0}}),window.addEventListener("test",Ei,Ei),window.removeEventListener("test",Ei,Ei)}catch{Wl=!1}function P3(e,t,r,n,i,a,s,o,u){var d=Array.prototype.slice.call(arguments,3);try{t.apply(r,d)}catch(f){this.onError(f)}}var Ji=!1,Ls=null,Us=!1,Vl=null,B3={onError:function(e){Ji=!0,Ls=e}};function L3(e,t,r,n,i,a,s,o,u){Ji=!1,Ls=null,P3.apply(B3,arguments)}function U3(e,t,r,n,i,a,s,o,u){if(L3.apply(this,arguments),Ji){if(Ji){var d=Ls;Ji=!1,Ls=null}else throw Error(F(198));Us||(Us=!0,Vl=d)}}function Nn(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Sv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ph(e){if(Nn(e)!==e)throw Error(F(188))}function W3(e){var t=e.alternate;if(!t){if(t=Nn(e),t===null)throw Error(F(188));return t!==e?null:e}for(var r=e,n=t;;){var i=r.return;if(i===null)break;var a=i.alternate;if(a===null){if(n=i.return,n!==null){r=n;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===r)return ph(i),e;if(a===n)return ph(i),t;a=a.sibling}throw Error(F(188))}if(r.return!==n.return)r=i,n=a;else{for(var s=!1,o=i.child;o;){if(o===r){s=!0,r=i,n=a;break}if(o===n){s=!0,n=i,r=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===r){s=!0,r=a,n=i;break}if(o===n){s=!0,n=a,r=i;break}o=o.sibling}if(!s)throw Error(F(189))}}if(r.alternate!==n)throw Error(F(190))}if(r.tag!==3)throw Error(F(188));return r.stateNode.current===r?e:t}function kv(e){return e=W3(e),e!==null?Ev(e):null}function Ev(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ev(e);if(t!==null)return t;e=e.sibling}return null}var Tv=kt.unstable_scheduleCallback,fh=kt.unstable_cancelCallback,V3=kt.unstable_shouldYield,F3=kt.unstable_requestPaint,Ue=kt.unstable_now,q3=kt.unstable_getCurrentPriorityLevel,Gd=kt.unstable_ImmediatePriority,Cv=kt.unstable_UserBlockingPriority,Ws=kt.unstable_NormalPriority,j3=kt.unstable_LowPriority,Iv=kt.unstable_IdlePriority,_o=null,ar=null;function H3(e){if(ar&&typeof ar.onCommitFiberRoot=="function")try{ar.onCommitFiberRoot(_o,e,void 0,(e.current.flags&128)===128)}catch{}}var Kt=Math.clz32?Math.clz32:Q3,G3=Math.log,K3=Math.LN2;function Q3(e){return e>>>=0,e===0?32:31-(G3(e)/K3|0)|0}var Xa=64,Ja=4194304;function Hi(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vs(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,i=e.suspendedLanes,a=e.pingedLanes,s=r&268435455;if(s!==0){var o=s&~i;o!==0?n=Hi(o):(a&=s,a!==0&&(n=Hi(a)))}else s=r&~i,s!==0?n=Hi(s):a!==0&&(n=Hi(a));if(n===0)return 0;if(t!==0&&t!==n&&!(t&i)&&(i=n&-n,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-Kt(t),i=1<<r,n|=e[r],t&=~i;return n}function Y3(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Z3(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Kt(a),o=1<<s,u=i[s];u===-1?(!(o&r)||o&n)&&(i[s]=Y3(o,t)):u<=t&&(e.expiredLanes|=o),a&=~o}}function Fl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function zv(){var e=Xa;return Xa<<=1,!(Xa&4194240)&&(Xa=64),e}function lu(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function za(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Kt(t),e[t]=r}function X3(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var i=31-Kt(r),a=1<<i;t[i]=0,n[i]=-1,e[i]=-1,r&=~a}}function Kd(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-Kt(r),i=1<<n;i&t|e[n]&t&&(e[n]|=t),r&=~i}}var Se=0;function Ov(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Nv,Qd,Av,Rv,Mv,ql=!1,es=[],Ur=null,Wr=null,Vr=null,fa=new Map,ha=new Map,Dr=[],J3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hh(e,t){switch(e){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Wr=null;break;case"mouseover":case"mouseout":Vr=null;break;case"pointerover":case"pointerout":fa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ha.delete(t.pointerId)}}function Ti(e,t,r,n,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Na(t),t!==null&&Qd(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function eS(e,t,r,n,i){switch(t){case"focusin":return Ur=Ti(Ur,e,t,r,n,i),!0;case"dragenter":return Wr=Ti(Wr,e,t,r,n,i),!0;case"mouseover":return Vr=Ti(Vr,e,t,r,n,i),!0;case"pointerover":var a=i.pointerId;return fa.set(a,Ti(fa.get(a)||null,e,t,r,n,i)),!0;case"gotpointercapture":return a=i.pointerId,ha.set(a,Ti(ha.get(a)||null,e,t,r,n,i)),!0}return!1}function Dv(e){var t=mn(e.target);if(t!==null){var r=Nn(t);if(r!==null){if(t=r.tag,t===13){if(t=Sv(r),t!==null){e.blockedOn=t,Mv(e.priority,function(){Av(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Es(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=jl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);Ll=n,r.target.dispatchEvent(n),Ll=null}else return t=Na(r),t!==null&&Qd(t),e.blockedOn=r,!1;t.shift()}return!0}function mh(e,t,r){Es(e)&&r.delete(t)}function tS(){ql=!1,Ur!==null&&Es(Ur)&&(Ur=null),Wr!==null&&Es(Wr)&&(Wr=null),Vr!==null&&Es(Vr)&&(Vr=null),fa.forEach(mh),ha.forEach(mh)}function Ci(e,t){e.blockedOn===t&&(e.blockedOn=null,ql||(ql=!0,kt.unstable_scheduleCallback(kt.unstable_NormalPriority,tS)))}function ma(e){function t(i){return Ci(i,e)}if(0<es.length){Ci(es[0],e);for(var r=1;r<es.length;r++){var n=es[r];n.blockedOn===e&&(n.blockedOn=null)}}for(Ur!==null&&Ci(Ur,e),Wr!==null&&Ci(Wr,e),Vr!==null&&Ci(Vr,e),fa.forEach(t),ha.forEach(t),r=0;r<Dr.length;r++)n=Dr[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<Dr.length&&(r=Dr[0],r.blockedOn===null);)Dv(r),r.blockedOn===null&&Dr.shift()}var ni=xr.ReactCurrentBatchConfig,Fs=!0;function rS(e,t,r,n){var i=Se,a=ni.transition;ni.transition=null;try{Se=1,Yd(e,t,r,n)}finally{Se=i,ni.transition=a}}function nS(e,t,r,n){var i=Se,a=ni.transition;ni.transition=null;try{Se=4,Yd(e,t,r,n)}finally{Se=i,ni.transition=a}}function Yd(e,t,r,n){if(Fs){var i=jl(e,t,r,n);if(i===null)wu(e,t,n,qs,r),hh(e,n);else if(eS(i,e,t,r,n))n.stopPropagation();else if(hh(e,n),t&4&&-1<J3.indexOf(e)){for(;i!==null;){var a=Na(i);if(a!==null&&Nv(a),a=jl(e,t,r,n),a===null&&wu(e,t,n,qs,r),a===i)break;i=a}i!==null&&n.stopPropagation()}else wu(e,t,n,null,r)}}var qs=null;function jl(e,t,r,n){if(qs=null,e=Hd(n),e=mn(e),e!==null)if(t=Nn(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Sv(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return qs=e,null}function Pv(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(q3()){case Gd:return 1;case Cv:return 4;case Ws:case j3:return 16;case Iv:return 536870912;default:return 16}default:return 16}}var Br=null,Zd=null,Ts=null;function Bv(){if(Ts)return Ts;var e,t=Zd,r=t.length,n,i="value"in Br?Br.value:Br.textContent,a=i.length;for(e=0;e<r&&t[e]===i[e];e++);var s=r-e;for(n=1;n<=s&&t[r-n]===i[a-n];n++);return Ts=i.slice(e,1<n?1-n:void 0)}function Cs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ts(){return!0}function gh(){return!1}function Tt(e){function t(r,n,i,a,s){this._reactName=r,this._targetInst=i,this.type=n,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ts:gh,this.isPropagationStopped=gh,this}return De(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=ts)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=ts)},persist:function(){},isPersistent:ts}),t}var gi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xd=Tt(gi),Oa=De({},gi,{view:0,detail:0}),iS=Tt(Oa),du,cu,Ii,$o=De({},Oa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ii&&(Ii&&e.type==="mousemove"?(du=e.screenX-Ii.screenX,cu=e.screenY-Ii.screenY):cu=du=0,Ii=e),du)},movementY:function(e){return"movementY"in e?e.movementY:cu}}),yh=Tt($o),aS=De({},$o,{dataTransfer:0}),sS=Tt(aS),oS=De({},Oa,{relatedTarget:0}),pu=Tt(oS),uS=De({},gi,{animationName:0,elapsedTime:0,pseudoElement:0}),lS=Tt(uS),dS=De({},gi,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cS=Tt(dS),pS=De({},gi,{data:0}),vh=Tt(pS),fS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mS[e])?!!t[e]:!1}function Jd(){return gS}var yS=De({},Oa,{key:function(e){if(e.key){var t=fS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Cs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jd,charCode:function(e){return e.type==="keypress"?Cs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vS=Tt(yS),wS=De({},$o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wh=Tt(wS),_S=De({},Oa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jd}),$S=Tt(_S),xS=De({},gi,{propertyName:0,elapsedTime:0,pseudoElement:0}),bS=Tt(xS),SS=De({},$o,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kS=Tt(SS),ES=[9,13,27,32],ec=vr&&"CompositionEvent"in window,ea=null;vr&&"documentMode"in document&&(ea=document.documentMode);var TS=vr&&"TextEvent"in window&&!ea,Lv=vr&&(!ec||ea&&8<ea&&11>=ea),_h=" ",$h=!1;function Uv(e,t){switch(e){case"keyup":return ES.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wn=!1;function CS(e,t){switch(e){case"compositionend":return Wv(t);case"keypress":return t.which!==32?null:($h=!0,_h);case"textInput":return e=t.data,e===_h&&$h?null:e;default:return null}}function IS(e,t){if(Wn)return e==="compositionend"||!ec&&Uv(e,t)?(e=Bv(),Ts=Zd=Br=null,Wn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Lv&&t.locale!=="ko"?null:t.data;default:return null}}var zS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zS[e.type]:t==="textarea"}function Vv(e,t,r,n){wv(n),t=js(t,"onChange"),0<t.length&&(r=new Xd("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var ta=null,ga=null;function OS(e){Jv(e,0)}function xo(e){var t=qn(e);if(pv(t))return e}function NS(e,t){if(e==="change")return t}var Fv=!1;if(vr){var fu;if(vr){var hu="oninput"in document;if(!hu){var bh=document.createElement("div");bh.setAttribute("oninput","return;"),hu=typeof bh.oninput=="function"}fu=hu}else fu=!1;Fv=fu&&(!document.documentMode||9<document.documentMode)}function Sh(){ta&&(ta.detachEvent("onpropertychange",qv),ga=ta=null)}function qv(e){if(e.propertyName==="value"&&xo(ga)){var t=[];Vv(t,ga,e,Hd(e)),bv(OS,t)}}function AS(e,t,r){e==="focusin"?(Sh(),ta=t,ga=r,ta.attachEvent("onpropertychange",qv)):e==="focusout"&&Sh()}function RS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xo(ga)}function MS(e,t){if(e==="click")return xo(t)}function DS(e,t){if(e==="input"||e==="change")return xo(t)}function PS(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zt=typeof Object.is=="function"?Object.is:PS;function ya(e,t){if(Zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var i=r[n];if(!Tl.call(t,i)||!Zt(e[i],t[i]))return!1}return!0}function kh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Eh(e,t){var r=kh(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=kh(r)}}function jv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?jv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hv(){for(var e=window,t=Bs();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Bs(e.document)}return t}function tc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function BS(e){var t=Hv(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&jv(r.ownerDocument.documentElement,r)){if(n!==null&&tc(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=r.textContent.length,a=Math.min(n.start,i);n=n.end===void 0?a:Math.min(n.end,i),!e.extend&&a>n&&(i=n,n=a,a=i),i=Eh(r,a);var s=Eh(r,n);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var LS=vr&&"documentMode"in document&&11>=document.documentMode,Vn=null,Hl=null,ra=null,Gl=!1;function Th(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Gl||Vn==null||Vn!==Bs(n)||(n=Vn,"selectionStart"in n&&tc(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ra&&ya(ra,n)||(ra=n,n=js(Hl,"onSelect"),0<n.length&&(t=new Xd("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Vn)))}function rs(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Fn={animationend:rs("Animation","AnimationEnd"),animationiteration:rs("Animation","AnimationIteration"),animationstart:rs("Animation","AnimationStart"),transitionend:rs("Transition","TransitionEnd")},mu={},Gv={};vr&&(Gv=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function bo(e){if(mu[e])return mu[e];if(!Fn[e])return e;var t=Fn[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Gv)return mu[e]=t[r];return e}var Kv=bo("animationend"),Qv=bo("animationiteration"),Yv=bo("animationstart"),Zv=bo("transitionend"),Xv=new Map,Ch="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(e,t){Xv.set(e,t),On(t,[e])}for(var gu=0;gu<Ch.length;gu++){var yu=Ch[gu],US=yu.toLowerCase(),WS=yu[0].toUpperCase()+yu.slice(1);Zr(US,"on"+WS)}Zr(Kv,"onAnimationEnd");Zr(Qv,"onAnimationIteration");Zr(Yv,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(Zv,"onTransitionEnd");si("onMouseEnter",["mouseout","mouseover"]);si("onMouseLeave",["mouseout","mouseover"]);si("onPointerEnter",["pointerout","pointerover"]);si("onPointerLeave",["pointerout","pointerover"]);On("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));On("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));On("onBeforeInput",["compositionend","keypress","textInput","paste"]);On("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));On("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));On("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gi));function Ih(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,U3(n,t,void 0,e),e.currentTarget=null}function Jv(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],i=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var s=n.length-1;0<=s;s--){var o=n[s],u=o.instance,d=o.currentTarget;if(o=o.listener,u!==a&&i.isPropagationStopped())break e;Ih(i,o,d),a=u}else for(s=0;s<n.length;s++){if(o=n[s],u=o.instance,d=o.currentTarget,o=o.listener,u!==a&&i.isPropagationStopped())break e;Ih(i,o,d),a=u}}}if(Us)throw e=Vl,Us=!1,Vl=null,e}function ze(e,t){var r=t[Xl];r===void 0&&(r=t[Xl]=new Set);var n=e+"__bubble";r.has(n)||(ew(t,e,2,!1),r.add(n))}function vu(e,t,r){var n=0;t&&(n|=4),ew(r,e,n,t)}var ns="_reactListening"+Math.random().toString(36).slice(2);function va(e){if(!e[ns]){e[ns]=!0,ov.forEach(function(r){r!=="selectionchange"&&(VS.has(r)||vu(r,!1,e),vu(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ns]||(t[ns]=!0,vu("selectionchange",!1,t))}}function ew(e,t,r,n){switch(Pv(t)){case 1:var i=rS;break;case 4:i=nS;break;default:i=Yd}r=i.bind(null,t,r,e),i=void 0,!Wl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,r,{capture:!0,passive:i}):e.addEventListener(t,r,!0):i!==void 0?e.addEventListener(t,r,{passive:i}):e.addEventListener(t,r,!1)}function wu(e,t,r,n,i){var a=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===i||o.nodeType===8&&o.parentNode===i)break;if(s===4)for(s=n.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;s=s.return}for(;o!==null;){if(s=mn(o),s===null)return;if(u=s.tag,u===5||u===6){n=a=s;continue e}o=o.parentNode}}n=n.return}bv(function(){var d=a,f=Hd(r),p=[];e:{var h=Xv.get(e);if(h!==void 0){var v=Xd,_=e;switch(e){case"keypress":if(Cs(r)===0)break e;case"keydown":case"keyup":v=vS;break;case"focusin":_="focus",v=pu;break;case"focusout":_="blur",v=pu;break;case"beforeblur":case"afterblur":v=pu;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=yh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=sS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=$S;break;case Kv:case Qv:case Yv:v=lS;break;case Zv:v=bS;break;case"scroll":v=iS;break;case"wheel":v=kS;break;case"copy":case"cut":case"paste":v=cS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=wh}var $=(t&4)!==0,E=!$&&e==="scroll",y=$?h!==null?h+"Capture":null:h;$=[];for(var m=d,x;m!==null;){x=m;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,y!==null&&(S=pa(m,y),S!=null&&$.push(wa(m,S,x)))),E)break;m=m.return}0<$.length&&(h=new v(h,_,null,r,f),p.push({event:h,listeners:$}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",h&&r!==Ll&&(_=r.relatedTarget||r.fromElement)&&(mn(_)||_[wr]))break e;if((v||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,v?(_=r.relatedTarget||r.toElement,v=d,_=_?mn(_):null,_!==null&&(E=Nn(_),_!==E||_.tag!==5&&_.tag!==6)&&(_=null)):(v=null,_=d),v!==_)){if($=yh,S="onMouseLeave",y="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&($=wh,S="onPointerLeave",y="onPointerEnter",m="pointer"),E=v==null?h:qn(v),x=_==null?h:qn(_),h=new $(S,m+"leave",v,r,f),h.target=E,h.relatedTarget=x,S=null,mn(f)===d&&($=new $(y,m+"enter",_,r,f),$.target=x,$.relatedTarget=E,S=$),E=S,v&&_)t:{for($=v,y=_,m=0,x=$;x;x=Pn(x))m++;for(x=0,S=y;S;S=Pn(S))x++;for(;0<m-x;)$=Pn($),m--;for(;0<x-m;)y=Pn(y),x--;for(;m--;){if($===y||y!==null&&$===y.alternate)break t;$=Pn($),y=Pn(y)}$=null}else $=null;v!==null&&zh(p,h,v,$,!1),_!==null&&E!==null&&zh(p,E,_,$,!0)}}e:{if(h=d?qn(d):window,v=h.nodeName&&h.nodeName.toLowerCase(),v==="select"||v==="input"&&h.type==="file")var T=NS;else if(xh(h))if(Fv)T=DS;else{T=RS;var I=AS}else(v=h.nodeName)&&v.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=MS);if(T&&(T=T(e,d))){Vv(p,T,r,f);break e}I&&I(e,h,d),e==="focusout"&&(I=h._wrapperState)&&I.controlled&&h.type==="number"&&Rl(h,"number",h.value)}switch(I=d?qn(d):window,e){case"focusin":(xh(I)||I.contentEditable==="true")&&(Vn=I,Hl=d,ra=null);break;case"focusout":ra=Hl=Vn=null;break;case"mousedown":Gl=!0;break;case"contextmenu":case"mouseup":case"dragend":Gl=!1,Th(p,r,f);break;case"selectionchange":if(LS)break;case"keydown":case"keyup":Th(p,r,f)}var z;if(ec)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Wn?Uv(e,r)&&(b="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(b="onCompositionStart");b&&(Lv&&r.locale!=="ko"&&(Wn||b!=="onCompositionStart"?b==="onCompositionEnd"&&Wn&&(z=Bv()):(Br=f,Zd="value"in Br?Br.value:Br.textContent,Wn=!0)),I=js(d,b),0<I.length&&(b=new vh(b,e,null,r,f),p.push({event:b,listeners:I}),z?b.data=z:(z=Wv(r),z!==null&&(b.data=z)))),(z=TS?CS(e,r):IS(e,r))&&(d=js(d,"onBeforeInput"),0<d.length&&(f=new vh("onBeforeInput","beforeinput",null,r,f),p.push({event:f,listeners:d}),f.data=z))}Jv(p,t)})}function wa(e,t,r){return{instance:e,listener:t,currentTarget:r}}function js(e,t){for(var r=t+"Capture",n=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=pa(e,r),a!=null&&n.unshift(wa(e,a,i)),a=pa(e,t),a!=null&&n.push(wa(e,a,i))),e=e.return}return n}function Pn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zh(e,t,r,n,i){for(var a=t._reactName,s=[];r!==null&&r!==n;){var o=r,u=o.alternate,d=o.stateNode;if(u!==null&&u===n)break;o.tag===5&&d!==null&&(o=d,i?(u=pa(r,a),u!=null&&s.unshift(wa(r,u,o))):i||(u=pa(r,a),u!=null&&s.push(wa(r,u,o)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var FS=/\r\n?/g,qS=/\u0000|\uFFFD/g;function Oh(e){return(typeof e=="string"?e:""+e).replace(FS,`
`).replace(qS,"")}function is(e,t,r){if(t=Oh(t),Oh(e)!==t&&r)throw Error(F(425))}function Hs(){}var Kl=null,Ql=null;function Yl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Zl=typeof setTimeout=="function"?setTimeout:void 0,jS=typeof clearTimeout=="function"?clearTimeout:void 0,Nh=typeof Promise=="function"?Promise:void 0,HS=typeof queueMicrotask=="function"?queueMicrotask:typeof Nh<"u"?function(e){return Nh.resolve(null).then(e).catch(GS)}:Zl;function GS(e){setTimeout(function(){throw e})}function _u(e,t){var r=t,n=0;do{var i=r.nextSibling;if(e.removeChild(r),i&&i.nodeType===8)if(r=i.data,r==="/$"){if(n===0){e.removeChild(i),ma(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=i}while(r);ma(t)}function Fr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ah(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var yi=Math.random().toString(36).slice(2),ir="__reactFiber$"+yi,_a="__reactProps$"+yi,wr="__reactContainer$"+yi,Xl="__reactEvents$"+yi,KS="__reactListeners$"+yi,QS="__reactHandles$"+yi;function mn(e){var t=e[ir];if(t)return t;for(var r=e.parentNode;r;){if(t=r[wr]||r[ir]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Ah(e);e!==null;){if(r=e[ir])return r;e=Ah(e)}return t}e=r,r=e.parentNode}return null}function Na(e){return e=e[ir]||e[wr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(F(33))}function So(e){return e[_a]||null}var Jl=[],jn=-1;function Xr(e){return{current:e}}function Oe(e){0>jn||(e.current=Jl[jn],Jl[jn]=null,jn--)}function Ie(e,t){jn++,Jl[jn]=e.current,e.current=t}var Qr={},nt=Xr(Qr),ft=Xr(!1),bn=Qr;function oi(e,t){var r=e.type.contextTypes;if(!r)return Qr;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in r)i[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ht(e){return e=e.childContextTypes,e!=null}function Gs(){Oe(ft),Oe(nt)}function Rh(e,t,r){if(nt.current!==Qr)throw Error(F(168));Ie(nt,t),Ie(ft,r)}function tw(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var i in n)if(!(i in t))throw Error(F(108,A3(e)||"Unknown",i));return De({},r,n)}function Ks(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Qr,bn=nt.current,Ie(nt,e),Ie(ft,ft.current),!0}function Mh(e,t,r){var n=e.stateNode;if(!n)throw Error(F(169));r?(e=tw(e,t,bn),n.__reactInternalMemoizedMergedChildContext=e,Oe(ft),Oe(nt),Ie(nt,e)):Oe(ft),Ie(ft,r)}var pr=null,ko=!1,$u=!1;function rw(e){pr===null?pr=[e]:pr.push(e)}function YS(e){ko=!0,rw(e)}function Jr(){if(!$u&&pr!==null){$u=!0;var e=0,t=Se;try{var r=pr;for(Se=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}pr=null,ko=!1}catch(i){throw pr!==null&&(pr=pr.slice(e+1)),Tv(Gd,Jr),i}finally{Se=t,$u=!1}}return null}var Hn=[],Gn=0,Qs=null,Ys=0,It=[],zt=0,Sn=null,mr=1,gr="";function ln(e,t){Hn[Gn++]=Ys,Hn[Gn++]=Qs,Qs=e,Ys=t}function nw(e,t,r){It[zt++]=mr,It[zt++]=gr,It[zt++]=Sn,Sn=e;var n=mr;e=gr;var i=32-Kt(n)-1;n&=~(1<<i),r+=1;var a=32-Kt(t)+i;if(30<a){var s=i-i%5;a=(n&(1<<s)-1).toString(32),n>>=s,i-=s,mr=1<<32-Kt(t)+i|r<<i|n,gr=a+e}else mr=1<<a|r<<i|n,gr=e}function rc(e){e.return!==null&&(ln(e,1),nw(e,1,0))}function nc(e){for(;e===Qs;)Qs=Hn[--Gn],Hn[Gn]=null,Ys=Hn[--Gn],Hn[Gn]=null;for(;e===Sn;)Sn=It[--zt],It[zt]=null,gr=It[--zt],It[zt]=null,mr=It[--zt],It[zt]=null}var bt=null,xt=null,Ne=!1,jt=null;function iw(e,t){var r=Ot(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Dh(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,bt=e,xt=Fr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,bt=e,xt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=Sn!==null?{id:mr,overflow:gr}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=Ot(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,bt=e,xt=null,!0):!1;default:return!1}}function ed(e){return(e.mode&1)!==0&&(e.flags&128)===0}function td(e){if(Ne){var t=xt;if(t){var r=t;if(!Dh(e,t)){if(ed(e))throw Error(F(418));t=Fr(r.nextSibling);var n=bt;t&&Dh(e,t)?iw(n,r):(e.flags=e.flags&-4097|2,Ne=!1,bt=e)}}else{if(ed(e))throw Error(F(418));e.flags=e.flags&-4097|2,Ne=!1,bt=e}}}function Ph(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;bt=e}function as(e){if(e!==bt)return!1;if(!Ne)return Ph(e),Ne=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Yl(e.type,e.memoizedProps)),t&&(t=xt)){if(ed(e))throw aw(),Error(F(418));for(;t;)iw(e,t),t=Fr(t.nextSibling)}if(Ph(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){xt=Fr(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}xt=null}}else xt=bt?Fr(e.stateNode.nextSibling):null;return!0}function aw(){for(var e=xt;e;)e=Fr(e.nextSibling)}function ui(){xt=bt=null,Ne=!1}function ic(e){jt===null?jt=[e]:jt.push(e)}var ZS=xr.ReactCurrentBatchConfig;function zi(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(F(309));var n=r.stateNode}if(!n)throw Error(F(147,e));var i=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var o=i.refs;s===null?delete o[a]:o[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(F(284));if(!r._owner)throw Error(F(290,e))}return e}function ss(e,t){throw e=Object.prototype.toString.call(t),Error(F(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Bh(e){var t=e._init;return t(e._payload)}function sw(e){function t(y,m){if(e){var x=y.deletions;x===null?(y.deletions=[m],y.flags|=16):x.push(m)}}function r(y,m){if(!e)return null;for(;m!==null;)t(y,m),m=m.sibling;return null}function n(y,m){for(y=new Map;m!==null;)m.key!==null?y.set(m.key,m):y.set(m.index,m),m=m.sibling;return y}function i(y,m){return y=Gr(y,m),y.index=0,y.sibling=null,y}function a(y,m,x){return y.index=x,e?(x=y.alternate,x!==null?(x=x.index,x<m?(y.flags|=2,m):x):(y.flags|=2,m)):(y.flags|=1048576,m)}function s(y){return e&&y.alternate===null&&(y.flags|=2),y}function o(y,m,x,S){return m===null||m.tag!==6?(m=Cu(x,y.mode,S),m.return=y,m):(m=i(m,x),m.return=y,m)}function u(y,m,x,S){var T=x.type;return T===Un?f(y,m,x.props.children,S,x.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Rr&&Bh(T)===m.type)?(S=i(m,x.props),S.ref=zi(y,m,x),S.return=y,S):(S=Ms(x.type,x.key,x.props,null,y.mode,S),S.ref=zi(y,m,x),S.return=y,S)}function d(y,m,x,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Iu(x,y.mode,S),m.return=y,m):(m=i(m,x.children||[]),m.return=y,m)}function f(y,m,x,S,T){return m===null||m.tag!==7?(m=_n(x,y.mode,S,T),m.return=y,m):(m=i(m,x),m.return=y,m)}function p(y,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Cu(""+m,y.mode,x),m.return=y,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Qa:return x=Ms(m.type,m.key,m.props,null,y.mode,x),x.ref=zi(y,null,m),x.return=y,x;case Ln:return m=Iu(m,y.mode,x),m.return=y,m;case Rr:var S=m._init;return p(y,S(m._payload),x)}if(ji(m)||ki(m))return m=_n(m,y.mode,x,null),m.return=y,m;ss(y,m)}return null}function h(y,m,x,S){var T=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return T!==null?null:o(y,m,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Qa:return x.key===T?u(y,m,x,S):null;case Ln:return x.key===T?d(y,m,x,S):null;case Rr:return T=x._init,h(y,m,T(x._payload),S)}if(ji(x)||ki(x))return T!==null?null:f(y,m,x,S,null);ss(y,x)}return null}function v(y,m,x,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return y=y.get(x)||null,o(m,y,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Qa:return y=y.get(S.key===null?x:S.key)||null,u(m,y,S,T);case Ln:return y=y.get(S.key===null?x:S.key)||null,d(m,y,S,T);case Rr:var I=S._init;return v(y,m,x,I(S._payload),T)}if(ji(S)||ki(S))return y=y.get(x)||null,f(m,y,S,T,null);ss(m,S)}return null}function _(y,m,x,S){for(var T=null,I=null,z=m,b=m=0,N=null;z!==null&&b<x.length;b++){z.index>b?(N=z,z=null):N=z.sibling;var A=h(y,z,x[b],S);if(A===null){z===null&&(z=N);break}e&&z&&A.alternate===null&&t(y,z),m=a(A,m,b),I===null?T=A:I.sibling=A,I=A,z=N}if(b===x.length)return r(y,z),Ne&&ln(y,b),T;if(z===null){for(;b<x.length;b++)z=p(y,x[b],S),z!==null&&(m=a(z,m,b),I===null?T=z:I.sibling=z,I=z);return Ne&&ln(y,b),T}for(z=n(y,z);b<x.length;b++)N=v(z,y,b,x[b],S),N!==null&&(e&&N.alternate!==null&&z.delete(N.key===null?b:N.key),m=a(N,m,b),I===null?T=N:I.sibling=N,I=N);return e&&z.forEach(function(q){return t(y,q)}),Ne&&ln(y,b),T}function $(y,m,x,S){var T=ki(x);if(typeof T!="function")throw Error(F(150));if(x=T.call(x),x==null)throw Error(F(151));for(var I=T=null,z=m,b=m=0,N=null,A=x.next();z!==null&&!A.done;b++,A=x.next()){z.index>b?(N=z,z=null):N=z.sibling;var q=h(y,z,A.value,S);if(q===null){z===null&&(z=N);break}e&&z&&q.alternate===null&&t(y,z),m=a(q,m,b),I===null?T=q:I.sibling=q,I=q,z=N}if(A.done)return r(y,z),Ne&&ln(y,b),T;if(z===null){for(;!A.done;b++,A=x.next())A=p(y,A.value,S),A!==null&&(m=a(A,m,b),I===null?T=A:I.sibling=A,I=A);return Ne&&ln(y,b),T}for(z=n(y,z);!A.done;b++,A=x.next())A=v(z,y,b,A.value,S),A!==null&&(e&&A.alternate!==null&&z.delete(A.key===null?b:A.key),m=a(A,m,b),I===null?T=A:I.sibling=A,I=A);return e&&z.forEach(function(j){return t(y,j)}),Ne&&ln(y,b),T}function E(y,m,x,S){if(typeof x=="object"&&x!==null&&x.type===Un&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Qa:e:{for(var T=x.key,I=m;I!==null;){if(I.key===T){if(T=x.type,T===Un){if(I.tag===7){r(y,I.sibling),m=i(I,x.props.children),m.return=y,y=m;break e}}else if(I.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Rr&&Bh(T)===I.type){r(y,I.sibling),m=i(I,x.props),m.ref=zi(y,I,x),m.return=y,y=m;break e}r(y,I);break}else t(y,I);I=I.sibling}x.type===Un?(m=_n(x.props.children,y.mode,S,x.key),m.return=y,y=m):(S=Ms(x.type,x.key,x.props,null,y.mode,S),S.ref=zi(y,m,x),S.return=y,y=S)}return s(y);case Ln:e:{for(I=x.key;m!==null;){if(m.key===I)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){r(y,m.sibling),m=i(m,x.children||[]),m.return=y,y=m;break e}else{r(y,m);break}else t(y,m);m=m.sibling}m=Iu(x,y.mode,S),m.return=y,y=m}return s(y);case Rr:return I=x._init,E(y,m,I(x._payload),S)}if(ji(x))return _(y,m,x,S);if(ki(x))return $(y,m,x,S);ss(y,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(r(y,m.sibling),m=i(m,x),m.return=y,y=m):(r(y,m),m=Cu(x,y.mode,S),m.return=y,y=m),s(y)):r(y,m)}return E}var li=sw(!0),ow=sw(!1),Zs=Xr(null),Xs=null,Kn=null,ac=null;function sc(){ac=Kn=Xs=null}function oc(e){var t=Zs.current;Oe(Zs),e._currentValue=t}function rd(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function ii(e,t){Xs=e,ac=Kn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pt=!0),e.firstContext=null)}function At(e){var t=e._currentValue;if(ac!==e)if(e={context:e,memoizedValue:t,next:null},Kn===null){if(Xs===null)throw Error(F(308));Kn=e,Xs.dependencies={lanes:0,firstContext:e}}else Kn=Kn.next=e;return t}var gn=null;function uc(e){gn===null?gn=[e]:gn.push(e)}function uw(e,t,r,n){var i=t.interleaved;return i===null?(r.next=r,uc(t)):(r.next=i.next,i.next=r),t.interleaved=r,_r(e,n)}function _r(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Mr=!1;function lc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lw(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function yr(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function qr(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,we&2){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,_r(e,r)}return i=n.interleaved,i===null?(t.next=t,uc(n)):(t.next=i.next,i.next=t),n.interleaved=t,_r(e,r)}function Is(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Kd(e,r)}}function Lh(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var i=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?i=a=s:a=a.next=s,r=r.next}while(r!==null);a===null?i=a=t:a=a.next=t}else i=a=t;r={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Js(e,t,r,n){var i=e.updateQueue;Mr=!1;var a=i.firstBaseUpdate,s=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var u=o,d=u.next;u.next=null,s===null?a=d:s.next=d,s=u;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==s&&(o===null?f.firstBaseUpdate=d:o.next=d,f.lastBaseUpdate=u))}if(a!==null){var p=i.baseState;s=0,f=d=u=null,o=a;do{var h=o.lane,v=o.eventTime;if((n&h)===h){f!==null&&(f=f.next={eventTime:v,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=e,$=o;switch(h=t,v=r,$.tag){case 1:if(_=$.payload,typeof _=="function"){p=_.call(v,p,h);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=$.payload,h=typeof _=="function"?_.call(v,p,h):_,h==null)break e;p=De({},p,h);break e;case 2:Mr=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[o]:h.push(o))}else v={eventTime:v,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(d=f=v,u=p):f=f.next=v,s|=h;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(f===null&&(u=p),i.baseState=u,i.firstBaseUpdate=d,i.lastBaseUpdate=f,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);En|=s,e.lanes=s,e.memoizedState=p}}function Uh(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],i=n.callback;if(i!==null){if(n.callback=null,n=r,typeof i!="function")throw Error(F(191,i));i.call(n)}}}var Aa={},sr=Xr(Aa),$a=Xr(Aa),xa=Xr(Aa);function yn(e){if(e===Aa)throw Error(F(174));return e}function dc(e,t){switch(Ie(xa,t),Ie($a,e),Ie(sr,Aa),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Dl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Dl(t,e)}Oe(sr),Ie(sr,t)}function di(){Oe(sr),Oe($a),Oe(xa)}function dw(e){yn(xa.current);var t=yn(sr.current),r=Dl(t,e.type);t!==r&&(Ie($a,e),Ie(sr,r))}function cc(e){$a.current===e&&(Oe(sr),Oe($a))}var Re=Xr(0);function eo(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xu=[];function pc(){for(var e=0;e<xu.length;e++)xu[e]._workInProgressVersionPrimary=null;xu.length=0}var zs=xr.ReactCurrentDispatcher,bu=xr.ReactCurrentBatchConfig,kn=0,Me=null,Ve=null,Ge=null,to=!1,na=!1,ba=0,XS=0;function Je(){throw Error(F(321))}function fc(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Zt(e[r],t[r]))return!1;return!0}function hc(e,t,r,n,i,a){if(kn=a,Me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zs.current=e===null||e.memoizedState===null?rk:nk,e=r(n,i),na){a=0;do{if(na=!1,ba=0,25<=a)throw Error(F(301));a+=1,Ge=Ve=null,t.updateQueue=null,zs.current=ik,e=r(n,i)}while(na)}if(zs.current=ro,t=Ve!==null&&Ve.next!==null,kn=0,Ge=Ve=Me=null,to=!1,t)throw Error(F(300));return e}function mc(){var e=ba!==0;return ba=0,e}function nr(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?Me.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function Rt(){if(Ve===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var t=Ge===null?Me.memoizedState:Ge.next;if(t!==null)Ge=t,Ve=e;else{if(e===null)throw Error(F(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},Ge===null?Me.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function Sa(e,t){return typeof t=="function"?t(e):t}function Su(e){var t=Rt(),r=t.queue;if(r===null)throw Error(F(311));r.lastRenderedReducer=e;var n=Ve,i=n.baseQueue,a=r.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}n.baseQueue=i=a,r.pending=null}if(i!==null){a=i.next,n=n.baseState;var o=s=null,u=null,d=a;do{var f=d.lane;if((kn&f)===f)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var p={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(o=u=p,s=n):u=u.next=p,Me.lanes|=f,En|=f}d=d.next}while(d!==null&&d!==a);u===null?s=n:u.next=o,Zt(n,t.memoizedState)||(pt=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=u,r.lastRenderedState=n}if(e=r.interleaved,e!==null){i=e;do a=i.lane,Me.lanes|=a,En|=a,i=i.next;while(i!==e)}else i===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function ku(e){var t=Rt(),r=t.queue;if(r===null)throw Error(F(311));r.lastRenderedReducer=e;var n=r.dispatch,i=r.pending,a=t.memoizedState;if(i!==null){r.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);Zt(a,t.memoizedState)||(pt=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function cw(){}function pw(e,t){var r=Me,n=Rt(),i=t(),a=!Zt(n.memoizedState,i);if(a&&(n.memoizedState=i,pt=!0),n=n.queue,gc(mw.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||Ge!==null&&Ge.memoizedState.tag&1){if(r.flags|=2048,ka(9,hw.bind(null,r,n,i,t),void 0,null),Ke===null)throw Error(F(349));kn&30||fw(r,t,i)}return i}function fw(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=Me.updateQueue,t===null?(t={lastEffect:null,stores:null},Me.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function hw(e,t,r,n){t.value=r,t.getSnapshot=n,gw(t)&&yw(e)}function mw(e,t,r){return r(function(){gw(t)&&yw(e)})}function gw(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Zt(e,r)}catch{return!0}}function yw(e){var t=_r(e,1);t!==null&&Qt(t,e,1,-1)}function Wh(e){var t=nr();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:e},t.queue=e,e=e.dispatch=tk.bind(null,Me,e),[t.memoizedState,e]}function ka(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=Me.updateQueue,t===null?(t={lastEffect:null,stores:null},Me.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function vw(){return Rt().memoizedState}function Os(e,t,r,n){var i=nr();Me.flags|=e,i.memoizedState=ka(1|t,r,void 0,n===void 0?null:n)}function Eo(e,t,r,n){var i=Rt();n=n===void 0?null:n;var a=void 0;if(Ve!==null){var s=Ve.memoizedState;if(a=s.destroy,n!==null&&fc(n,s.deps)){i.memoizedState=ka(t,r,a,n);return}}Me.flags|=e,i.memoizedState=ka(1|t,r,a,n)}function Vh(e,t){return Os(8390656,8,e,t)}function gc(e,t){return Eo(2048,8,e,t)}function ww(e,t){return Eo(4,2,e,t)}function _w(e,t){return Eo(4,4,e,t)}function $w(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function xw(e,t,r){return r=r!=null?r.concat([e]):null,Eo(4,4,$w.bind(null,t,e),r)}function yc(){}function bw(e,t){var r=Rt();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&fc(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function Sw(e,t){var r=Rt();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&fc(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function kw(e,t,r){return kn&21?(Zt(r,t)||(r=zv(),Me.lanes|=r,En|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pt=!0),e.memoizedState=r)}function JS(e,t){var r=Se;Se=r!==0&&4>r?r:4,e(!0);var n=bu.transition;bu.transition={};try{e(!1),t()}finally{Se=r,bu.transition=n}}function Ew(){return Rt().memoizedState}function ek(e,t,r){var n=Hr(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Tw(e))Cw(t,r);else if(r=uw(e,t,r,n),r!==null){var i=st();Qt(r,e,n,i),Iw(r,t,n)}}function tk(e,t,r){var n=Hr(e),i={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Tw(e))Cw(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,o=a(s,r);if(i.hasEagerState=!0,i.eagerState=o,Zt(o,s)){var u=t.interleaved;u===null?(i.next=i,uc(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}r=uw(e,t,i,n),r!==null&&(i=st(),Qt(r,e,n,i),Iw(r,t,n))}}function Tw(e){var t=e.alternate;return e===Me||t!==null&&t===Me}function Cw(e,t){na=to=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Iw(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Kd(e,r)}}var ro={readContext:At,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useInsertionEffect:Je,useLayoutEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useMutableSource:Je,useSyncExternalStore:Je,useId:Je,unstable_isNewReconciler:!1},rk={readContext:At,useCallback:function(e,t){return nr().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:Vh,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,Os(4194308,4,$w.bind(null,t,e),r)},useLayoutEffect:function(e,t){return Os(4194308,4,e,t)},useInsertionEffect:function(e,t){return Os(4,2,e,t)},useMemo:function(e,t){var r=nr();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=nr();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=ek.bind(null,Me,e),[n.memoizedState,e]},useRef:function(e){var t=nr();return e={current:e},t.memoizedState=e},useState:Wh,useDebugValue:yc,useDeferredValue:function(e){return nr().memoizedState=e},useTransition:function(){var e=Wh(!1),t=e[0];return e=JS.bind(null,e[1]),nr().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=Me,i=nr();if(Ne){if(r===void 0)throw Error(F(407));r=r()}else{if(r=t(),Ke===null)throw Error(F(349));kn&30||fw(n,t,r)}i.memoizedState=r;var a={value:r,getSnapshot:t};return i.queue=a,Vh(mw.bind(null,n,a,e),[e]),n.flags|=2048,ka(9,hw.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=nr(),t=Ke.identifierPrefix;if(Ne){var r=gr,n=mr;r=(n&~(1<<32-Kt(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=ba++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=XS++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},nk={readContext:At,useCallback:bw,useContext:At,useEffect:gc,useImperativeHandle:xw,useInsertionEffect:ww,useLayoutEffect:_w,useMemo:Sw,useReducer:Su,useRef:vw,useState:function(){return Su(Sa)},useDebugValue:yc,useDeferredValue:function(e){var t=Rt();return kw(t,Ve.memoizedState,e)},useTransition:function(){var e=Su(Sa)[0],t=Rt().memoizedState;return[e,t]},useMutableSource:cw,useSyncExternalStore:pw,useId:Ew,unstable_isNewReconciler:!1},ik={readContext:At,useCallback:bw,useContext:At,useEffect:gc,useImperativeHandle:xw,useInsertionEffect:ww,useLayoutEffect:_w,useMemo:Sw,useReducer:ku,useRef:vw,useState:function(){return ku(Sa)},useDebugValue:yc,useDeferredValue:function(e){var t=Rt();return Ve===null?t.memoizedState=e:kw(t,Ve.memoizedState,e)},useTransition:function(){var e=ku(Sa)[0],t=Rt().memoizedState;return[e,t]},useMutableSource:cw,useSyncExternalStore:pw,useId:Ew,unstable_isNewReconciler:!1};function Ft(e,t){if(e&&e.defaultProps){t=De({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function nd(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:De({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var To={isMounted:function(e){return(e=e._reactInternals)?Nn(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=st(),i=Hr(e),a=yr(n,i);a.payload=t,r!=null&&(a.callback=r),t=qr(e,a,i),t!==null&&(Qt(t,e,i,n),Is(t,e,i))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=st(),i=Hr(e),a=yr(n,i);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=qr(e,a,i),t!==null&&(Qt(t,e,i,n),Is(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=st(),n=Hr(e),i=yr(r,n);i.tag=2,t!=null&&(i.callback=t),t=qr(e,i,n),t!==null&&(Qt(t,e,n,r),Is(t,e,n))}};function Fh(e,t,r,n,i,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,s):t.prototype&&t.prototype.isPureReactComponent?!ya(r,n)||!ya(i,a):!0}function zw(e,t,r){var n=!1,i=Qr,a=t.contextType;return typeof a=="object"&&a!==null?a=At(a):(i=ht(t)?bn:nt.current,n=t.contextTypes,a=(n=n!=null)?oi(e,i):Qr),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=To,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function qh(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&To.enqueueReplaceState(t,t.state,null)}function id(e,t,r,n){var i=e.stateNode;i.props=r,i.state=e.memoizedState,i.refs={},lc(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=At(a):(a=ht(t)?bn:nt.current,i.context=oi(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(nd(e,t,a,r),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&To.enqueueReplaceState(i,i.state,null),Js(e,r,i,n),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function ci(e,t){try{var r="",n=t;do r+=N3(n),n=n.return;while(n);var i=r}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function Eu(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function ad(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var ak=typeof WeakMap=="function"?WeakMap:Map;function Ow(e,t,r){r=yr(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){io||(io=!0,md=n),ad(e,t)},r}function Nw(e,t,r){r=yr(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var i=t.value;r.payload=function(){return n(i)},r.callback=function(){ad(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){ad(e,t),typeof n!="function"&&(jr===null?jr=new Set([this]):jr.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function jh(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new ak;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(r)||(i.add(r),e=wk.bind(null,e,t,r),t.then(e,e))}function Hh(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Gh(e,t,r,n,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=yr(-1,1),t.tag=2,qr(r,t,1))),r.lanes|=1),e)}var sk=xr.ReactCurrentOwner,pt=!1;function at(e,t,r,n){t.child=e===null?ow(t,null,r,n):li(t,e.child,r,n)}function Kh(e,t,r,n,i){r=r.render;var a=t.ref;return ii(t,i),n=hc(e,t,r,n,a,i),r=mc(),e!==null&&!pt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,$r(e,t,i)):(Ne&&r&&rc(t),t.flags|=1,at(e,t,n,i),t.child)}function Qh(e,t,r,n,i){if(e===null){var a=r.type;return typeof a=="function"&&!kc(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,Aw(e,t,a,n,i)):(e=Ms(r.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&i)){var s=a.memoizedProps;if(r=r.compare,r=r!==null?r:ya,r(s,n)&&e.ref===t.ref)return $r(e,t,i)}return t.flags|=1,e=Gr(a,n),e.ref=t.ref,e.return=t,t.child=e}function Aw(e,t,r,n,i){if(e!==null){var a=e.memoizedProps;if(ya(a,n)&&e.ref===t.ref)if(pt=!1,t.pendingProps=n=a,(e.lanes&i)!==0)e.flags&131072&&(pt=!0);else return t.lanes=e.lanes,$r(e,t,i)}return sd(e,t,r,n,i)}function Rw(e,t,r){var n=t.pendingProps,i=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ie(Yn,_t),_t|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ie(Yn,_t),_t|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,Ie(Yn,_t),_t|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,Ie(Yn,_t),_t|=n;return at(e,t,i,r),t.child}function Mw(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function sd(e,t,r,n,i){var a=ht(r)?bn:nt.current;return a=oi(t,a),ii(t,i),r=hc(e,t,r,n,a,i),n=mc(),e!==null&&!pt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,$r(e,t,i)):(Ne&&n&&rc(t),t.flags|=1,at(e,t,r,i),t.child)}function Yh(e,t,r,n,i){if(ht(r)){var a=!0;Ks(t)}else a=!1;if(ii(t,i),t.stateNode===null)Ns(e,t),zw(t,r,n),id(t,r,n,i),n=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var u=s.context,d=r.contextType;typeof d=="object"&&d!==null?d=At(d):(d=ht(r)?bn:nt.current,d=oi(t,d));var f=r.getDerivedStateFromProps,p=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==n||u!==d)&&qh(t,s,n,d),Mr=!1;var h=t.memoizedState;s.state=h,Js(t,n,s,i),u=t.memoizedState,o!==n||h!==u||ft.current||Mr?(typeof f=="function"&&(nd(t,r,f,n),u=t.memoizedState),(o=Mr||Fh(t,r,o,n,h,u,d))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=u),s.props=n,s.state=u,s.context=d,n=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,lw(e,t),o=t.memoizedProps,d=t.type===t.elementType?o:Ft(t.type,o),s.props=d,p=t.pendingProps,h=s.context,u=r.contextType,typeof u=="object"&&u!==null?u=At(u):(u=ht(r)?bn:nt.current,u=oi(t,u));var v=r.getDerivedStateFromProps;(f=typeof v=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==p||h!==u)&&qh(t,s,n,u),Mr=!1,h=t.memoizedState,s.state=h,Js(t,n,s,i);var _=t.memoizedState;o!==p||h!==_||ft.current||Mr?(typeof v=="function"&&(nd(t,r,v,n),_=t.memoizedState),(d=Mr||Fh(t,r,d,n,h,_,u)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,_,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,_,u)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=_),s.props=n,s.state=_,s.context=u,n=d):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),n=!1)}return od(e,t,r,n,a,i)}function od(e,t,r,n,i,a){Mw(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return i&&Mh(t,r,!1),$r(e,t,a);n=t.stateNode,sk.current=t;var o=s&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=li(t,e.child,null,a),t.child=li(t,null,o,a)):at(e,t,o,a),t.memoizedState=n.state,i&&Mh(t,r,!0),t.child}function Dw(e){var t=e.stateNode;t.pendingContext?Rh(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Rh(e,t.context,!1),dc(e,t.containerInfo)}function Zh(e,t,r,n,i){return ui(),ic(i),t.flags|=256,at(e,t,r,n),t.child}var ud={dehydrated:null,treeContext:null,retryLane:0};function ld(e){return{baseLanes:e,cachePool:null,transitions:null}}function Pw(e,t,r){var n=t.pendingProps,i=Re.current,a=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(i&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),Ie(Re,i&1),e===null)return td(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=n.children,e=n.fallback,a?(n=t.mode,a=t.child,s={mode:"hidden",children:s},!(n&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=zo(s,n,0,null),e=_n(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=ld(r),t.memoizedState=ud,e):vc(t,s));if(i=e.memoizedState,i!==null&&(o=i.dehydrated,o!==null))return ok(e,t,s,n,o,i,r);if(a){a=n.fallback,s=t.mode,i=e.child,o=i.sibling;var u={mode:"hidden",children:n.children};return!(s&1)&&t.child!==i?(n=t.child,n.childLanes=0,n.pendingProps=u,t.deletions=null):(n=Gr(i,u),n.subtreeFlags=i.subtreeFlags&14680064),o!==null?a=Gr(o,a):(a=_n(a,s,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,s=e.child.memoizedState,s=s===null?ld(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~r,t.memoizedState=ud,n}return a=e.child,e=a.sibling,n=Gr(a,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function vc(e,t){return t=zo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function os(e,t,r,n){return n!==null&&ic(n),li(t,e.child,null,r),e=vc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ok(e,t,r,n,i,a,s){if(r)return t.flags&256?(t.flags&=-257,n=Eu(Error(F(422))),os(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,i=t.mode,n=zo({mode:"visible",children:n.children},i,0,null),a=_n(a,i,s,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,t.mode&1&&li(t,e.child,null,s),t.child.memoizedState=ld(s),t.memoizedState=ud,a);if(!(t.mode&1))return os(e,t,s,null);if(i.data==="$!"){if(n=i.nextSibling&&i.nextSibling.dataset,n)var o=n.dgst;return n=o,a=Error(F(419)),n=Eu(a,n,void 0),os(e,t,s,n)}if(o=(s&e.childLanes)!==0,pt||o){if(n=Ke,n!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(n.suspendedLanes|s)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,_r(e,i),Qt(n,e,i,-1))}return Sc(),n=Eu(Error(F(421))),os(e,t,s,n)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=_k.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,xt=Fr(i.nextSibling),bt=t,Ne=!0,jt=null,e!==null&&(It[zt++]=mr,It[zt++]=gr,It[zt++]=Sn,mr=e.id,gr=e.overflow,Sn=t),t=vc(t,n.children),t.flags|=4096,t)}function Xh(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),rd(e.return,t,r)}function Tu(e,t,r,n,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=i)}function Bw(e,t,r){var n=t.pendingProps,i=n.revealOrder,a=n.tail;if(at(e,t,n.children,r),n=Re.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xh(e,r,t);else if(e.tag===19)Xh(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(Ie(Re,n),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(r=t.child,i=null;r!==null;)e=r.alternate,e!==null&&eo(e)===null&&(i=r),r=r.sibling;r=i,r===null?(i=t.child,t.child=null):(i=r.sibling,r.sibling=null),Tu(t,!1,i,r,a);break;case"backwards":for(r=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&eo(e)===null){t.child=i;break}e=i.sibling,i.sibling=r,r=i,i=e}Tu(t,!0,r,null,a);break;case"together":Tu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ns(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function $r(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),En|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(F(153));if(t.child!==null){for(e=t.child,r=Gr(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Gr(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function uk(e,t,r){switch(t.tag){case 3:Dw(t),ui();break;case 5:dw(t);break;case 1:ht(t.type)&&Ks(t);break;case 4:dc(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,i=t.memoizedProps.value;Ie(Zs,n._currentValue),n._currentValue=i;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(Ie(Re,Re.current&1),t.flags|=128,null):r&t.child.childLanes?Pw(e,t,r):(Ie(Re,Re.current&1),e=$r(e,t,r),e!==null?e.sibling:null);Ie(Re,Re.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return Bw(e,t,r);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ie(Re,Re.current),n)break;return null;case 22:case 23:return t.lanes=0,Rw(e,t,r)}return $r(e,t,r)}var Lw,dd,Uw,Ww;Lw=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};dd=function(){};Uw=function(e,t,r,n){var i=e.memoizedProps;if(i!==n){e=t.stateNode,yn(sr.current);var a=null;switch(r){case"input":i=Nl(e,i),n=Nl(e,n),a=[];break;case"select":i=De({},i,{value:void 0}),n=De({},n,{value:void 0}),a=[];break;case"textarea":i=Ml(e,i),n=Ml(e,n),a=[];break;default:typeof i.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Hs)}Pl(r,n);var s;r=null;for(d in i)if(!n.hasOwnProperty(d)&&i.hasOwnProperty(d)&&i[d]!=null)if(d==="style"){var o=i[d];for(s in o)o.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(da.hasOwnProperty(d)?a||(a=[]):(a=a||[]).push(d,null));for(d in n){var u=n[d];if(o=i!=null?i[d]:void 0,n.hasOwnProperty(d)&&u!==o&&(u!=null||o!=null))if(d==="style")if(o){for(s in o)!o.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in u)u.hasOwnProperty(s)&&o[s]!==u[s]&&(r||(r={}),r[s]=u[s])}else r||(a||(a=[]),a.push(d,r)),r=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,o=o?o.__html:void 0,u!=null&&o!==u&&(a=a||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(da.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&ze("scroll",e),a||o===u||(a=[])):(a=a||[]).push(d,u))}r&&(a=a||[]).push("style",r);var d=a;(t.updateQueue=d)&&(t.flags|=4)}};Ww=function(e,t,r,n){r!==n&&(t.flags|=4)};function Oi(e,t){if(!Ne)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function et(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags&14680064,n|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function lk(e,t,r){var n=t.pendingProps;switch(nc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return et(t),null;case 1:return ht(t.type)&&Gs(),et(t),null;case 3:return n=t.stateNode,di(),Oe(ft),Oe(nt),pc(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(as(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,jt!==null&&(vd(jt),jt=null))),dd(e,t),et(t),null;case 5:cc(t);var i=yn(xa.current);if(r=t.type,e!==null&&t.stateNode!=null)Uw(e,t,r,n,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(F(166));return et(t),null}if(e=yn(sr.current),as(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[ir]=t,n[_a]=a,e=(t.mode&1)!==0,r){case"dialog":ze("cancel",n),ze("close",n);break;case"iframe":case"object":case"embed":ze("load",n);break;case"video":case"audio":for(i=0;i<Gi.length;i++)ze(Gi[i],n);break;case"source":ze("error",n);break;case"img":case"image":case"link":ze("error",n),ze("load",n);break;case"details":ze("toggle",n);break;case"input":oh(n,a),ze("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},ze("invalid",n);break;case"textarea":lh(n,a),ze("invalid",n)}Pl(r,a),i=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?n.textContent!==o&&(a.suppressHydrationWarning!==!0&&is(n.textContent,o,e),i=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&is(n.textContent,o,e),i=["children",""+o]):da.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&ze("scroll",n)}switch(r){case"input":Ya(n),uh(n,a,!0);break;case"textarea":Ya(n),dh(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=Hs)}n=i,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=mv(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(r,{is:n.is}):(e=s.createElement(r),r==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,r),e[ir]=t,e[_a]=n,Lw(e,t,!1,!1),t.stateNode=e;e:{switch(s=Bl(r,n),r){case"dialog":ze("cancel",e),ze("close",e),i=n;break;case"iframe":case"object":case"embed":ze("load",e),i=n;break;case"video":case"audio":for(i=0;i<Gi.length;i++)ze(Gi[i],e);i=n;break;case"source":ze("error",e),i=n;break;case"img":case"image":case"link":ze("error",e),ze("load",e),i=n;break;case"details":ze("toggle",e),i=n;break;case"input":oh(e,n),i=Nl(e,n),ze("invalid",e);break;case"option":i=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},i=De({},n,{value:void 0}),ze("invalid",e);break;case"textarea":lh(e,n),i=Ml(e,n),ze("invalid",e);break;default:i=n}Pl(r,i),o=i;for(a in o)if(o.hasOwnProperty(a)){var u=o[a];a==="style"?vv(e,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&gv(e,u)):a==="children"?typeof u=="string"?(r!=="textarea"||u!=="")&&ca(e,u):typeof u=="number"&&ca(e,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(da.hasOwnProperty(a)?u!=null&&a==="onScroll"&&ze("scroll",e):u!=null&&Vd(e,a,u,s))}switch(r){case"input":Ya(e),uh(e,n,!1);break;case"textarea":Ya(e),dh(e);break;case"option":n.value!=null&&e.setAttribute("value",""+Kr(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?ei(e,!!n.multiple,a,!1):n.defaultValue!=null&&ei(e,!!n.multiple,n.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Hs)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return et(t),null;case 6:if(e&&t.stateNode!=null)Ww(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(F(166));if(r=yn(xa.current),yn(sr.current),as(t)){if(n=t.stateNode,r=t.memoizedProps,n[ir]=t,(a=n.nodeValue!==r)&&(e=bt,e!==null))switch(e.tag){case 3:is(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&is(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[ir]=t,t.stateNode=n}return et(t),null;case 13:if(Oe(Re),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ne&&xt!==null&&t.mode&1&&!(t.flags&128))aw(),ui(),t.flags|=98560,a=!1;else if(a=as(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(F(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(F(317));a[ir]=t}else ui(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;et(t),a=!1}else jt!==null&&(vd(jt),jt=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||Re.current&1?Fe===0&&(Fe=3):Sc())),t.updateQueue!==null&&(t.flags|=4),et(t),null);case 4:return di(),dd(e,t),e===null&&va(t.stateNode.containerInfo),et(t),null;case 10:return oc(t.type._context),et(t),null;case 17:return ht(t.type)&&Gs(),et(t),null;case 19:if(Oe(Re),a=t.memoizedState,a===null)return et(t),null;if(n=(t.flags&128)!==0,s=a.rendering,s===null)if(n)Oi(a,!1);else{if(Fe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=eo(e),s!==null){for(t.flags|=128,Oi(a,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return Ie(Re,Re.current&1|2),t.child}e=e.sibling}a.tail!==null&&Ue()>pi&&(t.flags|=128,n=!0,Oi(a,!1),t.lanes=4194304)}else{if(!n)if(e=eo(s),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),Oi(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!Ne)return et(t),null}else 2*Ue()-a.renderingStartTime>pi&&r!==1073741824&&(t.flags|=128,n=!0,Oi(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(r=a.last,r!==null?r.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ue(),t.sibling=null,r=Re.current,Ie(Re,n?r&1|2:r&1),t):(et(t),null);case 22:case 23:return bc(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?_t&1073741824&&(et(t),t.subtreeFlags&6&&(t.flags|=8192)):et(t),null;case 24:return null;case 25:return null}throw Error(F(156,t.tag))}function dk(e,t){switch(nc(t),t.tag){case 1:return ht(t.type)&&Gs(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return di(),Oe(ft),Oe(nt),pc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return cc(t),null;case 13:if(Oe(Re),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(F(340));ui()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Oe(Re),null;case 4:return di(),null;case 10:return oc(t.type._context),null;case 22:case 23:return bc(),null;case 24:return null;default:return null}}var us=!1,rt=!1,ck=typeof WeakSet=="function"?WeakSet:Set,ee=null;function Qn(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){Be(e,t,n)}else r.current=null}function cd(e,t,r){try{r()}catch(n){Be(e,t,n)}}var Jh=!1;function pk(e,t){if(Kl=Fs,e=Hv(),tc(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var i=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var s=0,o=-1,u=-1,d=0,f=0,p=e,h=null;t:for(;;){for(var v;p!==r||i!==0&&p.nodeType!==3||(o=s+i),p!==a||n!==0&&p.nodeType!==3||(u=s+n),p.nodeType===3&&(s+=p.nodeValue.length),(v=p.firstChild)!==null;)h=p,p=v;for(;;){if(p===e)break t;if(h===r&&++d===i&&(o=s),h===a&&++f===n&&(u=s),(v=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=v}r=o===-1||u===-1?null:{start:o,end:u}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ql={focusedElem:e,selectionRange:r},Fs=!1,ee=t;ee!==null;)if(t=ee,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ee=e;else for(;ee!==null;){t=ee;try{var _=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var $=_.memoizedProps,E=_.memoizedState,y=t.stateNode,m=y.getSnapshotBeforeUpdate(t.elementType===t.type?$:Ft(t.type,$),E);y.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=t.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(F(163))}}catch(S){Be(t,t.return,S)}if(e=t.sibling,e!==null){e.return=t.return,ee=e;break}ee=t.return}return _=Jh,Jh=!1,_}function ia(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var i=n=n.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&cd(t,r,a)}i=i.next}while(i!==n)}}function Co(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function pd(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Vw(e){var t=e.alternate;t!==null&&(e.alternate=null,Vw(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[ir],delete t[_a],delete t[Xl],delete t[KS],delete t[QS])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Fw(e){return e.tag===5||e.tag===3||e.tag===4}function em(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fw(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fd(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Hs));else if(n!==4&&(e=e.child,e!==null))for(fd(e,t,r),e=e.sibling;e!==null;)fd(e,t,r),e=e.sibling}function hd(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(hd(e,t,r),e=e.sibling;e!==null;)hd(e,t,r),e=e.sibling}var Qe=null,qt=!1;function zr(e,t,r){for(r=r.child;r!==null;)qw(e,t,r),r=r.sibling}function qw(e,t,r){if(ar&&typeof ar.onCommitFiberUnmount=="function")try{ar.onCommitFiberUnmount(_o,r)}catch{}switch(r.tag){case 5:rt||Qn(r,t);case 6:var n=Qe,i=qt;Qe=null,zr(e,t,r),Qe=n,qt=i,Qe!==null&&(qt?(e=Qe,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Qe.removeChild(r.stateNode));break;case 18:Qe!==null&&(qt?(e=Qe,r=r.stateNode,e.nodeType===8?_u(e.parentNode,r):e.nodeType===1&&_u(e,r),ma(e)):_u(Qe,r.stateNode));break;case 4:n=Qe,i=qt,Qe=r.stateNode.containerInfo,qt=!0,zr(e,t,r),Qe=n,qt=i;break;case 0:case 11:case 14:case 15:if(!rt&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){i=n=n.next;do{var a=i,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&cd(r,t,s),i=i.next}while(i!==n)}zr(e,t,r);break;case 1:if(!rt&&(Qn(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(o){Be(r,t,o)}zr(e,t,r);break;case 21:zr(e,t,r);break;case 22:r.mode&1?(rt=(n=rt)||r.memoizedState!==null,zr(e,t,r),rt=n):zr(e,t,r);break;default:zr(e,t,r)}}function tm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new ck),t.forEach(function(n){var i=$k.bind(null,e,n);r.has(n)||(r.add(n),n.then(i,i))})}}function Pt(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var i=r[n];try{var a=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:Qe=o.stateNode,qt=!1;break e;case 3:Qe=o.stateNode.containerInfo,qt=!0;break e;case 4:Qe=o.stateNode.containerInfo,qt=!0;break e}o=o.return}if(Qe===null)throw Error(F(160));qw(a,s,i),Qe=null,qt=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(d){Be(i,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)jw(t,e),t=t.sibling}function jw(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pt(t,e),tr(e),n&4){try{ia(3,e,e.return),Co(3,e)}catch($){Be(e,e.return,$)}try{ia(5,e,e.return)}catch($){Be(e,e.return,$)}}break;case 1:Pt(t,e),tr(e),n&512&&r!==null&&Qn(r,r.return);break;case 5:if(Pt(t,e),tr(e),n&512&&r!==null&&Qn(r,r.return),e.flags&32){var i=e.stateNode;try{ca(i,"")}catch($){Be(e,e.return,$)}}if(n&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,s=r!==null?r.memoizedProps:a,o=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&fv(i,a),Bl(o,s);var d=Bl(o,a);for(s=0;s<u.length;s+=2){var f=u[s],p=u[s+1];f==="style"?vv(i,p):f==="dangerouslySetInnerHTML"?gv(i,p):f==="children"?ca(i,p):Vd(i,f,p,d)}switch(o){case"input":Al(i,a);break;case"textarea":hv(i,a);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var v=a.value;v!=null?ei(i,!!a.multiple,v,!1):h!==!!a.multiple&&(a.defaultValue!=null?ei(i,!!a.multiple,a.defaultValue,!0):ei(i,!!a.multiple,a.multiple?[]:"",!1))}i[_a]=a}catch($){Be(e,e.return,$)}}break;case 6:if(Pt(t,e),tr(e),n&4){if(e.stateNode===null)throw Error(F(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch($){Be(e,e.return,$)}}break;case 3:if(Pt(t,e),tr(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{ma(t.containerInfo)}catch($){Be(e,e.return,$)}break;case 4:Pt(t,e),tr(e);break;case 13:Pt(t,e),tr(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||($c=Ue())),n&4&&tm(e);break;case 22:if(f=r!==null&&r.memoizedState!==null,e.mode&1?(rt=(d=rt)||f,Pt(t,e),rt=d):Pt(t,e),tr(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!f&&e.mode&1)for(ee=e,f=e.child;f!==null;){for(p=ee=f;ee!==null;){switch(h=ee,v=h.child,h.tag){case 0:case 11:case 14:case 15:ia(4,h,h.return);break;case 1:Qn(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){n=h,r=h.return;try{t=n,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch($){Be(n,r,$)}}break;case 5:Qn(h,h.return);break;case 22:if(h.memoizedState!==null){nm(p);continue}}v!==null?(v.return=h,ee=v):nm(p)}f=f.sibling}e:for(f=null,p=e;;){if(p.tag===5){if(f===null){f=p;try{i=p.stateNode,d?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=p.stateNode,u=p.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,o.style.display=yv("display",s))}catch($){Be(e,e.return,$)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch($){Be(e,e.return,$)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Pt(t,e),tr(e),n&4&&tm(e);break;case 21:break;default:Pt(t,e),tr(e)}}function tr(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(Fw(r)){var n=r;break e}r=r.return}throw Error(F(160))}switch(n.tag){case 5:var i=n.stateNode;n.flags&32&&(ca(i,""),n.flags&=-33);var a=em(e);hd(e,a,i);break;case 3:case 4:var s=n.stateNode.containerInfo,o=em(e);fd(e,o,s);break;default:throw Error(F(161))}}catch(u){Be(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function fk(e,t,r){ee=e,Hw(e)}function Hw(e,t,r){for(var n=(e.mode&1)!==0;ee!==null;){var i=ee,a=i.child;if(i.tag===22&&n){var s=i.memoizedState!==null||us;if(!s){var o=i.alternate,u=o!==null&&o.memoizedState!==null||rt;o=us;var d=rt;if(us=s,(rt=u)&&!d)for(ee=i;ee!==null;)s=ee,u=s.child,s.tag===22&&s.memoizedState!==null?im(i):u!==null?(u.return=s,ee=u):im(i);for(;a!==null;)ee=a,Hw(a),a=a.sibling;ee=i,us=o,rt=d}rm(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,ee=a):rm(e)}}function rm(e){for(;ee!==null;){var t=ee;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:rt||Co(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!rt)if(r===null)n.componentDidMount();else{var i=t.elementType===t.type?r.memoizedProps:Ft(t.type,r.memoizedProps);n.componentDidUpdate(i,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Uh(t,a,n);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Uh(t,s,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&r.focus();break;case"img":u.src&&(r.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&ma(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(F(163))}rt||t.flags&512&&pd(t)}catch(h){Be(t,t.return,h)}}if(t===e){ee=null;break}if(r=t.sibling,r!==null){r.return=t.return,ee=r;break}ee=t.return}}function nm(e){for(;ee!==null;){var t=ee;if(t===e){ee=null;break}var r=t.sibling;if(r!==null){r.return=t.return,ee=r;break}ee=t.return}}function im(e){for(;ee!==null;){var t=ee;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{Co(4,t)}catch(u){Be(t,r,u)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var i=t.return;try{n.componentDidMount()}catch(u){Be(t,i,u)}}var a=t.return;try{pd(t)}catch(u){Be(t,a,u)}break;case 5:var s=t.return;try{pd(t)}catch(u){Be(t,s,u)}}}catch(u){Be(t,t.return,u)}if(t===e){ee=null;break}var o=t.sibling;if(o!==null){o.return=t.return,ee=o;break}ee=t.return}}var hk=Math.ceil,no=xr.ReactCurrentDispatcher,wc=xr.ReactCurrentOwner,Nt=xr.ReactCurrentBatchConfig,we=0,Ke=null,We=null,Ye=0,_t=0,Yn=Xr(0),Fe=0,Ea=null,En=0,Io=0,_c=0,aa=null,ct=null,$c=0,pi=1/0,cr=null,io=!1,md=null,jr=null,ls=!1,Lr=null,ao=0,sa=0,gd=null,As=-1,Rs=0;function st(){return we&6?Ue():As!==-1?As:As=Ue()}function Hr(e){return e.mode&1?we&2&&Ye!==0?Ye&-Ye:ZS.transition!==null?(Rs===0&&(Rs=zv()),Rs):(e=Se,e!==0||(e=window.event,e=e===void 0?16:Pv(e.type)),e):1}function Qt(e,t,r,n){if(50<sa)throw sa=0,gd=null,Error(F(185));za(e,r,n),(!(we&2)||e!==Ke)&&(e===Ke&&(!(we&2)&&(Io|=r),Fe===4&&Pr(e,Ye)),mt(e,n),r===1&&we===0&&!(t.mode&1)&&(pi=Ue()+500,ko&&Jr()))}function mt(e,t){var r=e.callbackNode;Z3(e,t);var n=Vs(e,e===Ke?Ye:0);if(n===0)r!==null&&fh(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&fh(r),t===1)e.tag===0?YS(am.bind(null,e)):rw(am.bind(null,e)),HS(function(){!(we&6)&&Jr()}),r=null;else{switch(Ov(n)){case 1:r=Gd;break;case 4:r=Cv;break;case 16:r=Ws;break;case 536870912:r=Iv;break;default:r=Ws}r=e1(r,Gw.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Gw(e,t){if(As=-1,Rs=0,we&6)throw Error(F(327));var r=e.callbackNode;if(ai()&&e.callbackNode!==r)return null;var n=Vs(e,e===Ke?Ye:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=so(e,n);else{t=n;var i=we;we|=2;var a=Qw();(Ke!==e||Ye!==t)&&(cr=null,pi=Ue()+500,wn(e,t));do try{yk();break}catch(o){Kw(e,o)}while(!0);sc(),no.current=a,we=i,We!==null?t=0:(Ke=null,Ye=0,t=Fe)}if(t!==0){if(t===2&&(i=Fl(e),i!==0&&(n=i,t=yd(e,i))),t===1)throw r=Ea,wn(e,0),Pr(e,n),mt(e,Ue()),r;if(t===6)Pr(e,n);else{if(i=e.current.alternate,!(n&30)&&!mk(i)&&(t=so(e,n),t===2&&(a=Fl(e),a!==0&&(n=a,t=yd(e,a))),t===1))throw r=Ea,wn(e,0),Pr(e,n),mt(e,Ue()),r;switch(e.finishedWork=i,e.finishedLanes=n,t){case 0:case 1:throw Error(F(345));case 2:dn(e,ct,cr);break;case 3:if(Pr(e,n),(n&130023424)===n&&(t=$c+500-Ue(),10<t)){if(Vs(e,0)!==0)break;if(i=e.suspendedLanes,(i&n)!==n){st(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Zl(dn.bind(null,e,ct,cr),t);break}dn(e,ct,cr);break;case 4:if(Pr(e,n),(n&4194240)===n)break;for(t=e.eventTimes,i=-1;0<n;){var s=31-Kt(n);a=1<<s,s=t[s],s>i&&(i=s),n&=~a}if(n=i,n=Ue()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*hk(n/1960))-n,10<n){e.timeoutHandle=Zl(dn.bind(null,e,ct,cr),n);break}dn(e,ct,cr);break;case 5:dn(e,ct,cr);break;default:throw Error(F(329))}}}return mt(e,Ue()),e.callbackNode===r?Gw.bind(null,e):null}function yd(e,t){var r=aa;return e.current.memoizedState.isDehydrated&&(wn(e,t).flags|=256),e=so(e,t),e!==2&&(t=ct,ct=r,t!==null&&vd(t)),e}function vd(e){ct===null?ct=e:ct.push.apply(ct,e)}function mk(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var i=r[n],a=i.getSnapshot;i=i.value;try{if(!Zt(a(),i))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Pr(e,t){for(t&=~_c,t&=~Io,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Kt(t),n=1<<r;e[r]=-1,t&=~n}}function am(e){if(we&6)throw Error(F(327));ai();var t=Vs(e,0);if(!(t&1))return mt(e,Ue()),null;var r=so(e,t);if(e.tag!==0&&r===2){var n=Fl(e);n!==0&&(t=n,r=yd(e,n))}if(r===1)throw r=Ea,wn(e,0),Pr(e,t),mt(e,Ue()),r;if(r===6)throw Error(F(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,dn(e,ct,cr),mt(e,Ue()),null}function xc(e,t){var r=we;we|=1;try{return e(t)}finally{we=r,we===0&&(pi=Ue()+500,ko&&Jr())}}function Tn(e){Lr!==null&&Lr.tag===0&&!(we&6)&&ai();var t=we;we|=1;var r=Nt.transition,n=Se;try{if(Nt.transition=null,Se=1,e)return e()}finally{Se=n,Nt.transition=r,we=t,!(we&6)&&Jr()}}function bc(){_t=Yn.current,Oe(Yn)}function wn(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,jS(r)),We!==null)for(r=We.return;r!==null;){var n=r;switch(nc(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Gs();break;case 3:di(),Oe(ft),Oe(nt),pc();break;case 5:cc(n);break;case 4:di();break;case 13:Oe(Re);break;case 19:Oe(Re);break;case 10:oc(n.type._context);break;case 22:case 23:bc()}r=r.return}if(Ke=e,We=e=Gr(e.current,null),Ye=_t=t,Fe=0,Ea=null,_c=Io=En=0,ct=aa=null,gn!==null){for(t=0;t<gn.length;t++)if(r=gn[t],n=r.interleaved,n!==null){r.interleaved=null;var i=n.next,a=r.pending;if(a!==null){var s=a.next;a.next=i,n.next=s}r.pending=n}gn=null}return e}function Kw(e,t){do{var r=We;try{if(sc(),zs.current=ro,to){for(var n=Me.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}to=!1}if(kn=0,Ge=Ve=Me=null,na=!1,ba=0,wc.current=null,r===null||r.return===null){Fe=1,Ea=t,We=null;break}e:{var a=e,s=r.return,o=r,u=t;if(t=Ye,o.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,f=o,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var v=Hh(s);if(v!==null){v.flags&=-257,Gh(v,s,o,a,t),v.mode&1&&jh(a,d,t),t=v,u=d;var _=t.updateQueue;if(_===null){var $=new Set;$.add(u),t.updateQueue=$}else _.add(u);break e}else{if(!(t&1)){jh(a,d,t),Sc();break e}u=Error(F(426))}}else if(Ne&&o.mode&1){var E=Hh(s);if(E!==null){!(E.flags&65536)&&(E.flags|=256),Gh(E,s,o,a,t),ic(ci(u,o));break e}}a=u=ci(u,o),Fe!==4&&(Fe=2),aa===null?aa=[a]:aa.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var y=Ow(a,u,t);Lh(a,y);break e;case 1:o=u;var m=a.type,x=a.stateNode;if(!(a.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(jr===null||!jr.has(x)))){a.flags|=65536,t&=-t,a.lanes|=t;var S=Nw(a,o,t);Lh(a,S);break e}}a=a.return}while(a!==null)}Zw(r)}catch(T){t=T,We===r&&r!==null&&(We=r=r.return);continue}break}while(!0)}function Qw(){var e=no.current;return no.current=ro,e===null?ro:e}function Sc(){(Fe===0||Fe===3||Fe===2)&&(Fe=4),Ke===null||!(En&268435455)&&!(Io&268435455)||Pr(Ke,Ye)}function so(e,t){var r=we;we|=2;var n=Qw();(Ke!==e||Ye!==t)&&(cr=null,wn(e,t));do try{gk();break}catch(i){Kw(e,i)}while(!0);if(sc(),we=r,no.current=n,We!==null)throw Error(F(261));return Ke=null,Ye=0,Fe}function gk(){for(;We!==null;)Yw(We)}function yk(){for(;We!==null&&!V3();)Yw(We)}function Yw(e){var t=Jw(e.alternate,e,_t);e.memoizedProps=e.pendingProps,t===null?Zw(e):We=t,wc.current=null}function Zw(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=dk(r,t),r!==null){r.flags&=32767,We=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Fe=6,We=null;return}}else if(r=lk(r,t,_t),r!==null){We=r;return}if(t=t.sibling,t!==null){We=t;return}We=t=e}while(t!==null);Fe===0&&(Fe=5)}function dn(e,t,r){var n=Se,i=Nt.transition;try{Nt.transition=null,Se=1,vk(e,t,r,n)}finally{Nt.transition=i,Se=n}return null}function vk(e,t,r,n){do ai();while(Lr!==null);if(we&6)throw Error(F(327));r=e.finishedWork;var i=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(F(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(X3(e,a),e===Ke&&(We=Ke=null,Ye=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||ls||(ls=!0,e1(Ws,function(){return ai(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=Nt.transition,Nt.transition=null;var s=Se;Se=1;var o=we;we|=4,wc.current=null,pk(e,r),jw(r,e),BS(Ql),Fs=!!Kl,Ql=Kl=null,e.current=r,fk(r),F3(),we=o,Se=s,Nt.transition=a}else e.current=r;if(ls&&(ls=!1,Lr=e,ao=i),a=e.pendingLanes,a===0&&(jr=null),H3(r.stateNode),mt(e,Ue()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)i=t[r],n(i.value,{componentStack:i.stack,digest:i.digest});if(io)throw io=!1,e=md,md=null,e;return ao&1&&e.tag!==0&&ai(),a=e.pendingLanes,a&1?e===gd?sa++:(sa=0,gd=e):sa=0,Jr(),null}function ai(){if(Lr!==null){var e=Ov(ao),t=Nt.transition,r=Se;try{if(Nt.transition=null,Se=16>e?16:e,Lr===null)var n=!1;else{if(e=Lr,Lr=null,ao=0,we&6)throw Error(F(331));var i=we;for(we|=4,ee=e.current;ee!==null;){var a=ee,s=a.child;if(ee.flags&16){var o=a.deletions;if(o!==null){for(var u=0;u<o.length;u++){var d=o[u];for(ee=d;ee!==null;){var f=ee;switch(f.tag){case 0:case 11:case 15:ia(8,f,a)}var p=f.child;if(p!==null)p.return=f,ee=p;else for(;ee!==null;){f=ee;var h=f.sibling,v=f.return;if(Vw(f),f===d){ee=null;break}if(h!==null){h.return=v,ee=h;break}ee=v}}}var _=a.alternate;if(_!==null){var $=_.child;if($!==null){_.child=null;do{var E=$.sibling;$.sibling=null,$=E}while($!==null)}}ee=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,ee=s;else e:for(;ee!==null;){if(a=ee,a.flags&2048)switch(a.tag){case 0:case 11:case 15:ia(9,a,a.return)}var y=a.sibling;if(y!==null){y.return=a.return,ee=y;break e}ee=a.return}}var m=e.current;for(ee=m;ee!==null;){s=ee;var x=s.child;if(s.subtreeFlags&2064&&x!==null)x.return=s,ee=x;else e:for(s=m;ee!==null;){if(o=ee,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Co(9,o)}}catch(T){Be(o,o.return,T)}if(o===s){ee=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,ee=S;break e}ee=o.return}}if(we=i,Jr(),ar&&typeof ar.onPostCommitFiberRoot=="function")try{ar.onPostCommitFiberRoot(_o,e)}catch{}n=!0}return n}finally{Se=r,Nt.transition=t}}return!1}function sm(e,t,r){t=ci(r,t),t=Ow(e,t,1),e=qr(e,t,1),t=st(),e!==null&&(za(e,1,t),mt(e,t))}function Be(e,t,r){if(e.tag===3)sm(e,e,r);else for(;t!==null;){if(t.tag===3){sm(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(jr===null||!jr.has(n))){e=ci(r,e),e=Nw(t,e,1),t=qr(t,e,1),e=st(),t!==null&&(za(t,1,e),mt(t,e));break}}t=t.return}}function wk(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=st(),e.pingedLanes|=e.suspendedLanes&r,Ke===e&&(Ye&r)===r&&(Fe===4||Fe===3&&(Ye&130023424)===Ye&&500>Ue()-$c?wn(e,0):_c|=r),mt(e,t)}function Xw(e,t){t===0&&(e.mode&1?(t=Ja,Ja<<=1,!(Ja&130023424)&&(Ja=4194304)):t=1);var r=st();e=_r(e,t),e!==null&&(za(e,t,r),mt(e,r))}function _k(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Xw(e,r)}function $k(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(r=i.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(F(314))}n!==null&&n.delete(t),Xw(e,r)}var Jw;Jw=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||ft.current)pt=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return pt=!1,uk(e,t,r);pt=!!(e.flags&131072)}else pt=!1,Ne&&t.flags&1048576&&nw(t,Ys,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Ns(e,t),e=t.pendingProps;var i=oi(t,nt.current);ii(t,r),i=hc(null,t,n,e,i,r);var a=mc();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ht(n)?(a=!0,Ks(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,lc(t),i.updater=To,t.stateNode=i,i._reactInternals=t,id(t,n,e,r),t=od(null,t,n,!0,a,r)):(t.tag=0,Ne&&a&&rc(t),at(null,t,i,r),t=t.child),t;case 16:n=t.elementType;e:{switch(Ns(e,t),e=t.pendingProps,i=n._init,n=i(n._payload),t.type=n,i=t.tag=bk(n),e=Ft(n,e),i){case 0:t=sd(null,t,n,e,r);break e;case 1:t=Yh(null,t,n,e,r);break e;case 11:t=Kh(null,t,n,e,r);break e;case 14:t=Qh(null,t,n,Ft(n.type,e),r);break e}throw Error(F(306,n,""))}return t;case 0:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:Ft(n,i),sd(e,t,n,i,r);case 1:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:Ft(n,i),Yh(e,t,n,i,r);case 3:e:{if(Dw(t),e===null)throw Error(F(387));n=t.pendingProps,a=t.memoizedState,i=a.element,lw(e,t),Js(t,n,null,r);var s=t.memoizedState;if(n=s.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=ci(Error(F(423)),t),t=Zh(e,t,n,r,i);break e}else if(n!==i){i=ci(Error(F(424)),t),t=Zh(e,t,n,r,i);break e}else for(xt=Fr(t.stateNode.containerInfo.firstChild),bt=t,Ne=!0,jt=null,r=ow(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(ui(),n===i){t=$r(e,t,r);break e}at(e,t,n,r)}t=t.child}return t;case 5:return dw(t),e===null&&td(t),n=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,s=i.children,Yl(n,i)?s=null:a!==null&&Yl(n,a)&&(t.flags|=32),Mw(e,t),at(e,t,s,r),t.child;case 6:return e===null&&td(t),null;case 13:return Pw(e,t,r);case 4:return dc(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=li(t,null,n,r):at(e,t,n,r),t.child;case 11:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:Ft(n,i),Kh(e,t,n,i,r);case 7:return at(e,t,t.pendingProps,r),t.child;case 8:return at(e,t,t.pendingProps.children,r),t.child;case 12:return at(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,i=t.pendingProps,a=t.memoizedProps,s=i.value,Ie(Zs,n._currentValue),n._currentValue=s,a!==null)if(Zt(a.value,s)){if(a.children===i.children&&!ft.current){t=$r(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var u=o.firstContext;u!==null;){if(u.context===n){if(a.tag===1){u=yr(-1,r&-r),u.tag=2;var d=a.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?u.next=u:(u.next=f.next,f.next=u),d.pending=u}}a.lanes|=r,u=a.alternate,u!==null&&(u.lanes|=r),rd(a.return,r,t),o.lanes|=r;break}u=u.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(F(341));s.lanes|=r,o=s.alternate,o!==null&&(o.lanes|=r),rd(s,r,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}at(e,t,i.children,r),t=t.child}return t;case 9:return i=t.type,n=t.pendingProps.children,ii(t,r),i=At(i),n=n(i),t.flags|=1,at(e,t,n,r),t.child;case 14:return n=t.type,i=Ft(n,t.pendingProps),i=Ft(n.type,i),Qh(e,t,n,i,r);case 15:return Aw(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:Ft(n,i),Ns(e,t),t.tag=1,ht(n)?(e=!0,Ks(t)):e=!1,ii(t,r),zw(t,n,i),id(t,n,i,r),od(null,t,n,!0,e,r);case 19:return Bw(e,t,r);case 22:return Rw(e,t,r)}throw Error(F(156,t.tag))};function e1(e,t){return Tv(e,t)}function xk(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ot(e,t,r,n){return new xk(e,t,r,n)}function kc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bk(e){if(typeof e=="function")return kc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===qd)return 11;if(e===jd)return 14}return 2}function Gr(e,t){var r=e.alternate;return r===null?(r=Ot(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Ms(e,t,r,n,i,a){var s=2;if(n=e,typeof e=="function")kc(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Un:return _n(r.children,i,a,t);case Fd:s=8,i|=8;break;case Cl:return e=Ot(12,r,t,i|2),e.elementType=Cl,e.lanes=a,e;case Il:return e=Ot(13,r,t,i),e.elementType=Il,e.lanes=a,e;case zl:return e=Ot(19,r,t,i),e.elementType=zl,e.lanes=a,e;case dv:return zo(r,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case uv:s=10;break e;case lv:s=9;break e;case qd:s=11;break e;case jd:s=14;break e;case Rr:s=16,n=null;break e}throw Error(F(130,e==null?e:typeof e,""))}return t=Ot(s,r,t,i),t.elementType=e,t.type=n,t.lanes=a,t}function _n(e,t,r,n){return e=Ot(7,e,n,t),e.lanes=r,e}function zo(e,t,r,n){return e=Ot(22,e,n,t),e.elementType=dv,e.lanes=r,e.stateNode={isHidden:!1},e}function Cu(e,t,r){return e=Ot(6,e,null,t),e.lanes=r,e}function Iu(e,t,r){return t=Ot(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Sk(e,t,r,n,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lu(0),this.expirationTimes=lu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lu(0),this.identifierPrefix=n,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Ec(e,t,r,n,i,a,s,o,u){return e=new Sk(e,t,r,o,u),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Ot(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},lc(a),e}function kk(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ln,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function t1(e){if(!e)return Qr;e=e._reactInternals;e:{if(Nn(e)!==e||e.tag!==1)throw Error(F(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ht(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(F(171))}if(e.tag===1){var r=e.type;if(ht(r))return tw(e,r,t)}return t}function r1(e,t,r,n,i,a,s,o,u){return e=Ec(r,n,!0,e,i,a,s,o,u),e.context=t1(null),r=e.current,n=st(),i=Hr(r),a=yr(n,i),a.callback=t??null,qr(r,a,i),e.current.lanes=i,za(e,i,n),mt(e,n),e}function Oo(e,t,r,n){var i=t.current,a=st(),s=Hr(i);return r=t1(r),t.context===null?t.context=r:t.pendingContext=r,t=yr(a,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=qr(i,t,s),e!==null&&(Qt(e,i,s,a),Is(e,i,s)),s}function oo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function om(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Tc(e,t){om(e,t),(e=e.alternate)&&om(e,t)}function Ek(){return null}var n1=typeof reportError=="function"?reportError:function(e){console.error(e)};function Cc(e){this._internalRoot=e}No.prototype.render=Cc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(F(409));Oo(e,t,null,null)};No.prototype.unmount=Cc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tn(function(){Oo(null,e,null,null)}),t[wr]=null}};function No(e){this._internalRoot=e}No.prototype.unstable_scheduleHydration=function(e){if(e){var t=Rv();e={blockedOn:null,target:e,priority:t};for(var r=0;r<Dr.length&&t!==0&&t<Dr[r].priority;r++);Dr.splice(r,0,e),r===0&&Dv(e)}};function Ic(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ao(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function um(){}function Tk(e,t,r,n,i){if(i){if(typeof n=="function"){var a=n;n=function(){var d=oo(s);a.call(d)}}var s=r1(t,n,e,0,null,!1,!1,"",um);return e._reactRootContainer=s,e[wr]=s.current,va(e.nodeType===8?e.parentNode:e),Tn(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof n=="function"){var o=n;n=function(){var d=oo(u);o.call(d)}}var u=Ec(e,0,!1,null,null,!1,!1,"",um);return e._reactRootContainer=u,e[wr]=u.current,va(e.nodeType===8?e.parentNode:e),Tn(function(){Oo(t,u,r,n)}),u}function Ro(e,t,r,n,i){var a=r._reactRootContainer;if(a){var s=a;if(typeof i=="function"){var o=i;i=function(){var u=oo(s);o.call(u)}}Oo(t,s,e,i)}else s=Tk(r,t,e,i,n);return oo(s)}Nv=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Hi(t.pendingLanes);r!==0&&(Kd(t,r|1),mt(t,Ue()),!(we&6)&&(pi=Ue()+500,Jr()))}break;case 13:Tn(function(){var n=_r(e,1);if(n!==null){var i=st();Qt(n,e,1,i)}}),Tc(e,1)}};Qd=function(e){if(e.tag===13){var t=_r(e,134217728);if(t!==null){var r=st();Qt(t,e,134217728,r)}Tc(e,134217728)}};Av=function(e){if(e.tag===13){var t=Hr(e),r=_r(e,t);if(r!==null){var n=st();Qt(r,e,t,n)}Tc(e,t)}};Rv=function(){return Se};Mv=function(e,t){var r=Se;try{return Se=e,t()}finally{Se=r}};Ul=function(e,t,r){switch(t){case"input":if(Al(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var i=So(n);if(!i)throw Error(F(90));pv(n),Al(n,i)}}}break;case"textarea":hv(e,r);break;case"select":t=r.value,t!=null&&ei(e,!!r.multiple,t,!1)}};$v=xc;xv=Tn;var Ck={usingClientEntryPoint:!1,Events:[Na,qn,So,wv,_v,xc]},Ni={findFiberByHostInstance:mn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ik={bundleType:Ni.bundleType,version:Ni.version,rendererPackageName:Ni.rendererPackageName,rendererConfig:Ni.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=kv(e),e===null?null:e.stateNode},findFiberByHostInstance:Ni.findFiberByHostInstance||Ek,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ds=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ds.isDisabled&&ds.supportsFiber)try{_o=ds.inject(Ik),ar=ds}catch{}}Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ck;Et.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ic(t))throw Error(F(200));return kk(e,t,null,r)};Et.createRoot=function(e,t){if(!Ic(e))throw Error(F(299));var r=!1,n="",i=n1;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ec(e,1,!1,null,null,r,!1,n,i),e[wr]=t.current,va(e.nodeType===8?e.parentNode:e),new Cc(t)};Et.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(F(188)):(e=Object.keys(e).join(","),Error(F(268,e)));return e=kv(t),e=e===null?null:e.stateNode,e};Et.flushSync=function(e){return Tn(e)};Et.hydrate=function(e,t,r){if(!Ao(t))throw Error(F(200));return Ro(null,e,t,!0,r)};Et.hydrateRoot=function(e,t,r){if(!Ic(e))throw Error(F(405));var n=r!=null&&r.hydratedSources||null,i=!1,a="",s=n1;if(r!=null&&(r.unstable_strictMode===!0&&(i=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=r1(t,null,e,1,r??null,i,!1,a,s),e[wr]=t.current,va(e),n)for(e=0;e<n.length;e++)r=n[e],i=r._getVersion,i=i(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,i]:t.mutableSourceEagerHydrationData.push(r,i);return new No(t)};Et.render=function(e,t,r){if(!Ao(t))throw Error(F(200));return Ro(null,e,t,!1,r)};Et.unmountComponentAtNode=function(e){if(!Ao(e))throw Error(F(40));return e._reactRootContainer?(Tn(function(){Ro(null,null,e,!1,function(){e._reactRootContainer=null,e[wr]=null})}),!0):!1};Et.unstable_batchedUpdates=xc;Et.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Ao(r))throw Error(F(200));if(e==null||e._reactInternals===void 0)throw Error(F(38));return Ro(e,t,r,!1,n)};Et.version="18.3.1-next-f1338f8080-20240426";function i1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i1)}catch(e){console.error(e)}}i1(),iv.exports=Et;var zk=iv.exports,lm=zk;El.createRoot=lm.createRoot,El.hydrateRoot=lm.hydrateRoot;function Ok({onVideoReady:e,isActive:t}){const r=ve.useRef(null),[n,i]=ve.useState(null),[a,s]=ve.useState("prompt"),o=ve.useRef(null),u=ve.useCallback(()=>{o.current&&(o.current.getTracks().forEach(p=>p.stop()),o.current=null),r.current&&(r.current.srcObject=null)},[]),d=ve.useCallback(async()=>{try{i(null);const p={video:{facingMode:"environment",width:{ideal:1280},height:{ideal:720}},audio:!1},h=await navigator.mediaDevices.getUserMedia(p);o.current=h,r.current&&(r.current.srcObject=h,await new Promise((v,_)=>{r.current.onloadedmetadata=()=>{r.current.play().then(v).catch(_)},r.current.onerror=_}),s("granted"),e==null||e(r.current))}catch(p){console.error("Camera error:",p),p.name==="NotAllowedError"?(i("Camera permission denied. Please allow camera access."),s("denied")):p.name==="NotFoundError"?i("No camera found. Please connect a camera."):i(`Camera error: ${p.message}`)}},[e]);ve.useEffect(()=>(t?d():u(),()=>{u()}),[t,d,u]);const f=async()=>{await d()};return ue.jsxs("div",{className:"camera-view",children:[ue.jsx("video",{ref:r,autoPlay:!0,playsInline:!0,muted:!0,className:"camera-video",style:{display:t?"block":"none"}}),!t&&ue.jsxs("div",{className:"camera-placeholder",children:[ue.jsx("div",{className:"placeholder-icon",children:ue.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",width:"64",height:"64",children:ue.jsx("path",{d:"M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"})})}),ue.jsx("p",{children:"Camera is off"})]}),n&&ue.jsxs("div",{className:"camera-error",children:[ue.jsx("p",{children:n}),a==="denied"&&ue.jsx("p",{className:"error-hint",children:"Please enable camera access in your browser settings."}),ue.jsx("button",{onClick:f,className:"retry-button",children:"Try Again"})]})]})}const dm={person:"#00FF00",wall:"#FF0000",pole:"#FFFF00",vehicle:"#00FFFF",stairs:"#FF00FF",animal:"#FFA500",default:"#FFFFFF"};function Nk({detections:e,videoElement:t,isActive:r}){const n=ve.useRef(null),i=ve.useRef(null);return ve.useEffect(()=>{if(!n.current||!t)return;const a=n.current,s=a.getContext("2d"),o=()=>{if(!a||!t)return;const u=t.videoWidth||t.clientWidth,d=t.videoHeight||t.clientHeight;if((a.width!==u||a.height!==d)&&(a.width=u,a.height=d),s.clearRect(0,0,a.width,a.height),!r||!e||e.length===0){i.current=requestAnimationFrame(o);return}e.forEach(f=>{const p=dm[f.className]||dm.default,[h,v,_,$]=f.box;s.strokeStyle=p,s.lineWidth=3,s.strokeRect(h,v,_-h,$-v);const E=`${f.className} ${(f.confidence*100).toFixed(0)}%`;s.font="bold 16px Arial";const y=s.measureText(E),m=24,x=y.width+10;s.fillStyle=p,s.fillRect(h,v-m,x,m),s.fillStyle="#000000",s.fillText(E,h+5,v-5),f.className==="person"&&(s.fillStyle=p,s.beginPath(),s.arc(f.centerX,f.centerY,5,0,Math.PI*2),s.fill())}),i.current=requestAnimationFrame(o)};return o(),()=>{i.current&&cancelAnimationFrame(i.current)}},[e,t,r]),ue.jsx("canvas",{ref:n,className:"detection-canvas",style:{display:r?"block":"none"}})}function Ak({isRunning:e,isModelLoaded:t,isDetecting:r,onStartDetection:n,onStopDetection:i,detectionCount:a,fps:s}){return ue.jsxs("div",{className:"control-panel",children:[ue.jsxs("div",{className:"status-section",children:[ue.jsxs("div",{className:"status-indicator",children:[ue.jsx("span",{className:`status-dot ${t?"ready":"loading"}`}),ue.jsx("span",{className:"status-text",children:t?"Model Ready":"Loading Model..."})]}),r&&ue.jsxs("div",{className:"detection-stats",children:[ue.jsxs("span",{className:"stat-item",children:["Objects: ",a]}),ue.jsx("span",{className:"stat-separator",children:"|"}),ue.jsxs("span",{className:"stat-item",children:["FPS: ",s]})]})]}),ue.jsx("div",{className:"button-section",children:e?ue.jsxs("button",{className:"control-button stop-button",onClick:i,children:[ue.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",width:"24",height:"24",children:ue.jsx("path",{d:"M6 6h12v12H6z"})}),"Stop Detection"]}):ue.jsxs("button",{className:"control-button start-button",onClick:n,disabled:!t,children:[ue.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",width:"24",height:"24",children:ue.jsx("path",{d:"M8 5v14l11-7z"})}),"Start Detection"]})}),ue.jsx("div",{className:"help-section",children:ue.jsx("p",{className:"help-text",children:e?"Detection is active. Listen for voice guidance.":"Press Start to begin obstacle detection"})})]})}/*!
 * ONNX Runtime Web v1.24.3
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var zc=Object.defineProperty,Rk=Object.getOwnPropertyDescriptor,Mk=Object.getOwnPropertyNames,Dk=Object.prototype.hasOwnProperty,Pk=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),V=(e,t)=>()=>(e&&(t=e(e=0)),t),vi=(e,t)=>{for(var r in t)zc(e,r,{get:t[r],enumerable:!0})},Bk=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Mk(t))!Dk.call(e,i)&&i!==r&&zc(e,i,{get:()=>t[i],enumerable:!(n=Rk(t,i))||n.enumerable});return e},Ta=e=>Bk(zc({},"__esModule",{value:!0}),e),Ai,Or,Zn,cm,a1,s1=V(()=>{Ai=new Map,Or=[],Zn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=Ai.get(e);if(n===void 0)Ai.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=Or.indexOf(e);i!==-1&&Or.splice(i,1);for(let a=0;a<Or.length;a++)if(Ai.get(Or[a]).priority<=r){Or.splice(a,0,e);return}Or.push(e)}return}throw new TypeError("not a valid backend")},cm=async e=>{let t=Ai.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},a1=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?Or:r,i,a=[],s=new Set;for(let u of n){let d=await cm(u);typeof d=="string"?a.push({name:u,err:d}):(i||(i=d),i===d&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]}}),Lk=V(()=>{s1()}),o1,Uk=V(()=>{o1="1.24.3"}),zu,je,u1=V(()=>{Uk(),zu="warning",je={wasm:{},webgl:{},webgpu:{},versions:{common:o1},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);zu=e}},get logLevel(){return zu}},Object.defineProperty(je,"logLevel",{enumerable:!0})}),Ce,Wk=V(()=>{u1(),Ce=je}),l1,d1,Vk=V(()=>{l1=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let f=a*i,p=0,h=f,v=f*2,_=-1;s==="RGBA"?(p=0,h=f,v=f*2,_=f*3):s==="RGB"?(p=0,h=f,v=f*2):s==="RBG"&&(p=0,v=f,h=f*2);for(let $=0;$<a;$++)for(let E=0;E<i;E++){let y=(e.data[p++]-d[0])*u[0],m=(e.data[h++]-d[1])*u[1],x=(e.data[v++]-d[2])*u[2],S=_===-1?255:(e.data[_++]-d[3])*u[3];n.fillStyle="rgba("+y+","+m+","+x+","+S+")",n.fillRect(E,$,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},d1=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,d,f;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?f=[0,0,0,0]:typeof u.bias=="number"?f=[u.bias,u.bias,u.bias,u.bias]:(f=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(f[3]=u.bias[3]));let p=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,v=0,_=1,$=2,E=3,y=0,m=p,x=p*2,S=-1;o==="RGBA"?(y=0,m=p,x=p*2,S=p*3):o==="RGB"?(y=0,m=p,x=p*2):o==="RBG"&&(y=0,x=p,m=p*2),n=r.createImageData(i,a);for(let T=0;T<a*i;v+=h,_+=h,$+=h,E+=h,T++)n.data[v]=(e.data[y++]-f[0])*d[0],n.data[_]=(e.data[m++]-f[1])*d[1],n.data[$]=(e.data[x++]-f[2])*d[2],n.data[E]=S===-1?255:(e.data[S++]-f[3])*d[3]}else throw new Error("Can not access image data");return n}}),cs,c1,p1,f1,h1,m1,Fk=V(()=>{Oc(),cs=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*n,f=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),p=4,h=0,v=1,_=2,$=3,E=0,y=d,m=d*2,x=-1;o==="RGB"&&(p=3,h=0,v=1,_=2,$=-1),u==="RGBA"?x=d*3:u==="RBG"?(E=0,m=d,y=d*2):u==="BGR"&&(m=0,y=d,E=d*2);for(let S=0;S<d;S++,h+=p,_+=p,v+=p,$+=p)f[E++]=(e[h]+s[0])/a[0],f[y++]=(e[v]+s[1])/a[1],f[m++]=(e[_]+s[2])/a[2],x!==-1&&$!==-1&&(f[x++]=(e[$]+s[3])/a[3]);return u==="RGBA"?new $t("float32",f,[1,4,r,n]):new $t("float32",f,[1,3,r,n])},c1=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=u();f.width=e.width,f.height=e.height;let p=d(f);if(p!=null){let h=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=v}else o.tensorFormat="RGBA",o.height=h,o.width=v;p.drawImage(e,0,0),s=p.getImageData(0,0,v,h).data}else throw new Error("Can not access image data")}else if(n){let f,p;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,p=t.resizedWidth):(f=e.height,p=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=p,t!==void 0){let h=u();h.width=p,h.height=f;let v=d(h);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,p,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=u();f.width=e.width,f.height=e.height;let p=d(f);if(p!=null){let h=e.height,v=e.width;return p.drawImage(e,0,0,v,h),s=p.getImageData(0,0,v,h).data,o.height=h,o.width=v,cs(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((f,p)=>{let h=u(),v=d(h);if(!e||!v)return p();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{h.width=_.width,h.height=_.height,v.drawImage(_,0,0,h.width,h.height);let $=v.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,f(cs($.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return cs(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},p1=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new $t({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},f1=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new $t({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},h1=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new $t({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},m1=(e,t,r)=>new $t({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),pn,Ki,Ou,g1,qk=V(()=>{pn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ki=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ou=!1,g1=()=>{if(!Ou){Ou=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(pn.set("int64",BigInt64Array),Ki.set(BigInt64Array,"int64")),t&&(pn.set("uint64",BigUint64Array),Ki.set(BigUint64Array,"uint64")),n?(pn.set("float16",r),Ki.set(r,"float16")):pn.set("float16",Uint16Array)}}}),y1,v1,jk=V(()=>{Oc(),y1=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},v1=(e,t)=>{switch(e.location){case"cpu":return new $t(e.type,e.data,t);case"cpu-pinned":return new $t({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new $t({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new $t({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new $t({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),$t,Oc=V(()=>{Vk(),Fk(),qk(),jk(),$t=class{constructor(e,t,r){g1();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=pn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=pn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Ki.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=y1(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return c1(e,t)}static fromTexture(e,t){return p1(e,t)}static fromGpuBuffer(e,t){return f1(e,t)}static fromMLTensor(e,t){return h1(e,t)}static fromPinnedBuffer(e,t,r){return m1(e,t,r)}toDataURL(e){return l1(this,e)}toImageData(e){return d1(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return v1(this,e)}}}),Gt,w1=V(()=>{Oc(),Gt=$t}),uo,Nu,or,Yt,$n,xn,_1=V(()=>{u1(),uo=(e,t)=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||console.timeStamp(`${e}::ORT::${t}`)},Nu=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),uo("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},or=e=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||Nu("BEGIN",e)},Yt=e=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||Nu("END",e)},$n=e=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||console.time(`ORT::${e}`)},xn=e=>{(typeof je.trace>"u"?!je.wasm.trace:!je.trace)||console.timeEnd(`ORT::${e}`)}}),$1,Hk=V(()=>{s1(),w1(),_1(),$1=class x1{constructor(t){this.handler=t}async run(t,r,n){or(),$n("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof Gt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Gt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);i[d]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,f=Object.getOwnPropertyNames(r);for(let p of this.outputNames)if(f.indexOf(p)!==-1){let h=r[p];(h===null||h instanceof Gt)&&(d=!0,s=!1,i[p]=h)}if(d){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(s)for(let d of this.outputNames)i[d]=null;let o=await this.handler.run(t,i,a),u={};for(let d in o)if(Object.hasOwnProperty.call(o,d)){let f=o[d];f instanceof Gt?u[d]=f:u[d]=new Gt(f.type,f.data,f.dims)}return xn("InferenceSession.run"),Yt(),u}async release(){return this.handler.dispose()}static async create(t,r,n,i){or(),$n("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,p=0,h=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(p=r,!Number.isSafeInteger(p))throw new RangeError("'byteOffset' must be an integer.");if(p<0||p>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(h=t.byteLength-p,typeof n=="number"){if(h=n,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||p+h>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-p}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(f,p,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await a1(s),d=await o.createInferenceSessionHandler(a,u);return xn("InferenceSession.create"),Yt(),new x1(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Nc,Gk=V(()=>{Hk(),Nc=$1}),Kk=V(()=>{}),Qk=V(()=>{}),Yk=V(()=>{}),Zk=V(()=>{}),Xk={};vi(Xk,{InferenceSession:()=>Nc,TRACE:()=>uo,TRACE_EVENT_BEGIN:()=>$n,TRACE_EVENT_END:()=>xn,TRACE_FUNC_BEGIN:()=>or,TRACE_FUNC_END:()=>Yt,Tensor:()=>Gt,env:()=>Ce,registerBackend:()=>Zn});var Mt=V(()=>{Lk(),Wk(),Gk(),w1(),Kk(),Qk(),_1(),Yk(),Zk()}),Ac=V(()=>{}),b1={};vi(b1,{default:()=>S1});var Au,Ru,S1,Jk=V(()=>{var e;I2(),An(),Rc(),Au="ort-wasm-proxy-worker",Ru=((e=globalThis.self)==null?void 0:e.name)===Au,Ru&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":Mc(n.wasm).then(()=>{Xc(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;Jc(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=go(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;ep(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":tp(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;rp(i,a,s,o,new Array(o.length).fill(null),u).then(d=>{d.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:d},ip([...s,...d]))},d=>{postMessage({type:r,err:d})});break}case"end-profiling":np(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),S1=Ru?null:t=>new Worker(t??wt,{type:"module",name:Au})}),k1={};vi(k1,{default:()=>E1});async function pm(e={}){var Xf,Jf;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((Xf=self.name)==null?void 0:Xf.startsWith("em-pthread"));t.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(t.Zc||(t.Zc=new Map)).set(l,c)},t.unmountExternalData=()=>{delete t.Zc},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,ae:!0}).buffer.constructor;let a=l=>async(...c)=>{var w;try{if(t.$c)throw Error("Session already started");let g=t.$c={Nd:c[0],errors:[]},k=await l(...c);if(t.$c!==g)throw Error("Session mismatch");(w=t.gd)==null||w.flush();let C=g.errors;if(0<C.length){let O=await Promise.all(C);if(O=O.filter(D=>D),0<O.length)throw Error(O.join(`
`))}return k}finally{t.$c=null}};t.jsepInit=(l,c)=>{if(l==="webgpu"){[t.gd,t.Dd,t.Hd,t.jd,t.Gd,t.ac,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=c;let w=t.gd;t.jsepRegisterBuffer=(g,k,C,O)=>w.registerBuffer(g,k,C,O),t.jsepGetBuffer=g=>w.getBuffer(g),t.jsepCreateDownloader=(g,k,C)=>w.createDownloader(g,k,C),t.jsepOnCreateSession=g=>{w.onCreateSession(g)},t.jsepOnReleaseSession=g=>{w.onReleaseSession(g)},t.jsepOnRunStart=g=>w.onRunStart(g),t.Ld=(g,k)=>{w.upload(g,k)}}else if(l==="webnn"){let w=c[0];[t.Zd,t.vd,t.webnnEnsureTensor,t.xd,t.webnnDownloadTensor,t.Yd,t.webnnEnableTraceEvent]=c.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.xd,t.webnnRegisterMLContext=t.Yd,t.webnnOnRunStart=g=>w.onRunStart(g),t.webnnOnRunEnd=w.onRunEnd.bind(w),t.webnnOnReleaseSession=g=>{w.onReleaseSession(g)},t.webnnCreateMLTensorDownloader=(g,k)=>w.createMLTensorDownloader(g,k),t.webnnRegisterMLTensor=(g,k,C,O)=>w.registerMLTensor(g,k,C,O),t.webnnCreateMLContext=g=>w.createMLContext(g),t.webnnRegisterMLConstant=(g,k,C,O,D,H)=>w.registerMLConstant(g,k,C,O,D,t.Zc,H),t.webnnRegisterGraphInput=w.registerGraphInput.bind(w),t.webnnIsGraphInput=w.isGraphInput.bind(w),t.webnnRegisterGraphOutput=w.registerGraphOutput.bind(w),t.webnnIsGraphOutput=w.isGraphOutput.bind(w),t.webnnCreateTemporaryTensor=w.createTemporaryTensor.bind(w),t.webnnIsGraphInputOutputTypeSupported=w.isGraphInputOutputTypeSupported.bind(w)}};let s=()=>{let l=c=>(...w)=>{let g=Jt;return w=c(...w),Jt!=g?new Promise((k,C)=>{jo={resolve:k,reject:C}}):w};(()=>{for(let c of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[c]=l(t[c])})(),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s==null||s()};var o,u,d=(l,c)=>{throw c},f=import.meta.url,p="";if(r||n){try{p=new URL(".",f).href}catch{}n&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(z(l))return new Promise((w,g)=>{var k=new XMLHttpRequest;k.open("GET",l,!0),k.responseType="arraybuffer",k.onload=()=>{k.status==200||k.status==0&&k.response?w(k.response):g(k.status)},k.onerror=g,k.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var h,v,_,$,E,y,m=console.log.bind(console),x=console.error.bind(console),S=m,T=x,I=!1,z=l=>l.startsWith("file://");function b(){Er.buffer!=A.buffer&&U()}if(i){let l=function(c){try{var w=c.data,g=w.Uc;if(g==="load"){let k=[];self.onmessage=C=>k.push(C),y=()=>{postMessage({Uc:"loaded"});for(let C of k)l(C);self.onmessage=l};for(let C of w.Ad)t[C]&&!t[C].proxy||(t[C]=(...O)=>{postMessage({Uc:"callHandler",zd:C,args:O})},C=="print"&&(S=t[C]),C=="printErr"&&(T=t[C]));Er=w.Vd,U(),v=w.Wd,Xe(),Ga()}else if(g==="run"){(function(k){var C=(b(),Q)[k+52>>>2>>>0];k=(b(),Q)[k+56>>>2>>>0],of(C,C-k),ce(C)})(w.Tc),Yo(w.Tc,0,0,1,0,0),op(),Vo(w.Tc),N||(ef(),N=!0);try{H2(w.Pd,w.dd)}catch(k){if(k!="unwind")throw k}}else w.target!=="setimmediate"&&(g==="checkMailbox"?N&&Ua():g&&(T(`worker: received unknown command ${g}`),T(w)))}catch(k){throw tf(),k}};var N=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var A,q,j,G,R,Q,K,J,W,P,Z,L=!1;function U(){var l=Er.buffer;t.HEAP8=A=new Int8Array(l),j=new Int16Array(l),t.HEAPU8=q=new Uint8Array(l),G=new Uint16Array(l),t.HEAP32=R=new Int32Array(l),t.HEAPU32=Q=new Uint32Array(l),K=new Float32Array(l),J=new Float64Array(l),W=new BigInt64Array(l),P=new BigUint64Array(l)}function ie(){L=!0,i?y():lr.tb()}function re(l){throw T(l="Aborted("+l+")"),I=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),E==null||E(l),l}function xe(){return{a:{ma:mb,hb,g:G2,J:K2,f:Q2,o:Y2,h:Z2,ha:X2,b:J2,T:ex,Ia:fp,n:tx,_:yp,Ya:vp,Ea:wp,Ga:_p,Za:$p,Wa:xp,Pa:bp,Va:Sp,ka:kp,Fa:Ep,Ca:Tp,Xa:Cp,Da:Ip,cb:rx,ea:nx,xa:ix,va:sx,da:ux,O:lx,H:dx,wa:cx,Z:vx,ya:wx,Sa:_x,Aa:xx,Ja:bx,ta:Sx,fa:kx,Ra:Vo,$a:Ex,R:zx,s:Mx,c:Uo,ib:Dx,y:Px,M:Bx,D:Lx,m:Ux,t:Pp,jb:Wx,I:Vx,S:Fx,j:qx,v:jx,r:Hx,l:Gx,Ma:Kx,Na:Qx,Oa:Yx,Ka:Wp,La:Vp,ua:Fp,eb:Xx,bb:eb,u:tb,aa:rb,ga:nb,ab:Jx,V:ib,_a:ab,Ba:sb,F:Zx,U:ob,la:ja,za:lb,gb:ub,fb:db,Ta:Gp,Ua:Kp,Ha:_i,$:Qp,ja:Yp,Qa:Zp,ia:Xp,lb:Xb,na:jb,mb:Zb,oa:qb,G:Mb,d:wb,q:yb,w:gb,B:Ib,pb:Wb,K:Nb,x:$b,pa:Vb,X:Hb,ba:Ub,nb:Yb,ob:Qb,ra:Db,qa:Lb,qb:Pb,N:Ab,Y:Fb,e:_b,A:xb,k:vb,kb:Jb,p:Sb,z:kb,C:bb,E:Eb,L:zb,rb:Rb,Q:Gb,ca:Ob,W:Kb,sb:Cb,sa:Tb,P:Bb,i:pb,a:Er,db:vt}}}async function Xe(){function l(g,k){var C=lr=g.exports;g={};for(let[O,D]of Object.entries(C))typeof D=="function"?(C=Tx(D),g[O]=C):g[O]=D;return lr=g,lr=function(){var O=lr,D=Y=>de=>Y(de)>>>0,H=Y=>()=>Y()>>>0;return(O=Object.assign({},O)).ub=D(O.ub),O.Yb=H(O.Yb),O._b=D(O._b),O.mc=D(O.mc),O.nc=H(O.nc),O.rc=D(O.rc),O}(),ap.push(lr.$b),Jp=(g=lr).ub,ef=g.vb,t._OrtInit=g.wb,t._OrtGetLastError=g.xb,t._OrtCreateSessionOptions=g.yb,t._OrtAppendExecutionProvider=g.zb,t._OrtAddFreeDimensionOverride=g.Ab,t._OrtAddSessionConfigEntry=g.Bb,t._OrtReleaseSessionOptions=g.Cb,t._OrtCreateSession=g.Db,t._OrtReleaseSession=g.Eb,t._OrtGetInputOutputCount=g.Fb,t._OrtGetInputOutputMetadata=g.Gb,t._OrtFree=g.Hb,t._OrtCreateTensor=g.Ib,t._OrtGetTensorData=g.Jb,t._OrtReleaseTensor=g.Kb,t._OrtCreateRunOptions=g.Lb,t._OrtAddRunConfigEntry=g.Mb,t._OrtReleaseRunOptions=g.Nb,t._OrtCreateBinding=g.Ob,t._OrtBindInput=g.Pb,t._OrtBindOutput=g.Qb,t._OrtClearBoundOutputs=g.Rb,t._OrtReleaseBinding=g.Sb,t._OrtRunWithBinding=g.Tb,t._OrtRun=g.Ub,t._OrtEndProfiling=g.Vb,t._JsepOutput=g.Wb,t._JsepGetNodeName=g.Xb,Ha=g.Yb,er=t._free=g.Zb,bi=t._malloc=g._b,Yo=g.bc,tf=g.cc,rf=g.dc,nf=g.ec,Zo=g.fc,af=g.gc,sf=g.hc,fe=g.ic,Si=g.jc,of=g.kc,ce=g.lc,Xo=g.mc,pe=g.nc,uf=g.oc,Jo=g.pc,lf=g.qc,df=g.rc,cf=g.sc,eu=g.tc,pf=g.uc,ff=g.vc,hf=g.wc,mf=g.xc,gf=g.yc,yf=g.zc,vf=g.Ac,wf=g.Bc,_f=g.Cc,$f=g.Dc,xf=g.Ec,bf=g.Fc,Sf=g.Gc,kf=g.Hc,Ef=g.Ic,Tf=g.Jc,Cf=g.Kc,If=g.Lc,zf=g.Mc,Of=g.Nc,Nf=g.Oc,Af=g.Pc,Rf=g.Rc,Mf=g.Sc,Df=g.bd,Pf=g.cd,Bf=g.hd,Lf=g.kd,Uf=g.ld,Wf=g.md,Vf=g.nd,Ff=g.od,qf=g.pd,jf=g.qd,Hf=g.rd,Gf=g.wd,Kf=g.Rd,Qf=g.Sd,Yf=g.Td,Zf=g.Ud,v=k,lr}var c,w=xe();return t.instantiateWasm?new Promise(g=>{t.instantiateWasm(w,(k,C)=>{g(l(k,C))})}):i?l(new WebAssembly.Instance(v,xe()),v):(Z??(Z=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",p):p+"ort-wasm-simd-threaded.jsep.wasm":new URL("/assets/ort-wasm-simd-threaded.jsep-C887KxcQ.wasm",import.meta.url).href),c=await async function(g){var k=Z;if(!h&&!z(k))try{var C=fetch(k,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(C,g)}catch(O){T(`wasm streaming compile failed: ${O}`),T("falling back to ArrayBuffer instantiation")}return async function(O,D){try{var H=await async function(Y){if(!h)try{var de=await o(Y);return new Uint8Array(de)}catch{}if(Y==Z&&h)Y=new Uint8Array(h);else{if(!u)throw"both async and sync fetching of the wasm failed";Y=u(Y)}return Y}(O);return await WebAssembly.instantiate(H,D)}catch(Y){T(`failed to asynchronously prepare wasm: ${Y}`),re(Y)}}(k,g)}(w),l(c.instance,c.module))}class gt{constructor(c){eh(this,"name","ExitStatus");this.message=`Program terminated with exit(${c})`,this.status=c}}var wi=l=>{l.terminate(),l.onmessage=()=>{}},Ra=[],yt=0,lt=null,Sr=l=>{kr.length==0&&(lp(),up(kr[0]));var c=kr.pop();if(!c)return 6;$i.push(c),tn[l.Tc]=c,c.Tc=l.Tc;var w={Uc:"run",Pd:l.Od,dd:l.dd,Tc:l.Tc};return c.postMessage(w,l.ud),0},Ee=0,se=(l,c,...w)=>{var g,k=16*w.length,C=pe(),O=Xo(k),D=O>>>3;for(g of w)typeof g=="bigint"?((b(),W)[D++>>>0]=1n,(b(),W)[D++>>>0]=g):((b(),W)[D++>>>0]=0n,(b(),J)[D++>>>0]=g);return l=rf(l,0,k,O,c),ce(C),l};function vt(l){if(i)return se(0,1,l);if(_=l,!(0<Ee)){for(var c of $i)wi(c);for(c of kr)wi(c);kr=[],$i=[],tn={},I=!0}d(0,new gt(l))}function Ma(l){if(i)return se(1,0,l);_i(l)}var _i=l=>{if(_=l,i)throw Ma(l),"unwind";vt(l)},kr=[],$i=[],ap=[],tn={},sp=l=>{var c=l.Tc;delete tn[c],kr.push(l),$i.splice($i.indexOf(l),1),l.Tc=0,nf(c)};function op(){ap.forEach(l=>l())}var up=l=>new Promise(c=>{l.onmessage=k=>{var C=k.data;if(k=C.Uc,C.ad&&C.ad!=Ha()){var O=tn[C.ad];O?O.postMessage(C,C.ud):T(`Internal error! Worker sent a message "${k}" to target pthread ${C.ad}, but that thread no longer exists!`)}else k==="checkMailbox"?Ua():k==="spawnThread"?Sr(C):k==="cleanupThread"?La(()=>{sp(tn[C.Qd])}):k==="loaded"?(l.loaded=!0,c(l)):C.target==="setimmediate"?l.postMessage(C):k==="uncaughtException"?l.onerror(C.error):k==="callHandler"?t[C.zd](...C.args):k&&T(`worker sent an unknown command ${k}`)},l.onerror=k=>{throw T(`worker sent an error! ${k.filename}:${k.lineno}: ${k.message}`),k};var w,g=[];for(w of[])t.propertyIsEnumerable(w)&&g.push(w);l.postMessage({Uc:"load",Ad:g,Vd:Er,Wd:v})});function lp(){var l=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});kr.push(l)}var Er,H2=(l,c)=>{Ee=0,l=eu(l,c),0<Ee?_=l:Zo(l)},Da=[],Pa=0;function G2(l){var c=new Do(l>>>=0);return(b(),A)[c.Vc+12>>>0]==0&&(dp(c,!0),Pa--),cp(c,!1),Da.push(c),df(l)}var Mn=0,K2=()=>{fe(0,0);var l=Da.pop();uf(l.ed),Mn=0};function dp(l,c){c=c?1:0,(b(),A)[l.Vc+12>>>0]=c}function cp(l,c){c=c?1:0,(b(),A)[l.Vc+13>>>0]=c}class Do{constructor(c){this.ed=c,this.Vc=c-24}}var Po=l=>{var c=Mn;if(!c)return Si(0),0;var w=new Do(c);(b(),Q)[w.Vc+16>>>2>>>0]=c;var g=(b(),Q)[w.Vc+4>>>2>>>0];if(!g)return Si(0),c;for(var k of l){if(k===0||k===g)break;if(lf(k,g,w.Vc+16))return Si(k),c}return Si(g),c};function Q2(){return Po([])}function Y2(l){return Po([l>>>0])}function Z2(l,c,w,g){return Po([l>>>0,c>>>0,w>>>0,g>>>0])}var X2=()=>{var l=Da.pop();l||re("no exception to throw");var c=l.ed;throw(b(),A)[l.Vc+13>>>0]==0&&(Da.push(l),cp(l,!0),dp(l,!1),Pa++),Jo(c),Mn=c};function J2(l,c,w){var g=new Do(l>>>=0);throw c>>>=0,w>>>=0,(b(),Q)[g.Vc+16>>>2>>>0]=0,(b(),Q)[g.Vc+4>>>2>>>0]=c,(b(),Q)[g.Vc+8>>>2>>>0]=w,Jo(l),Pa++,Mn=l}var ex=()=>Pa;function pp(l,c,w,g){return i?se(2,1,l,c,w,g):fp(l,c,w,g)}function fp(l,c,w,g){if(l>>>=0,c>>>=0,w>>>=0,g>>>=0,!globalThis.SharedArrayBuffer)return 6;var k=[];return i&&k.length===0?pp(l,c,w,g):(l={Od:w,Tc:l,dd:g,ud:k},i?(l.Uc="spawnThread",postMessage(l,k),0):Sr(l))}function tx(l){throw Mn||(Mn=l>>>0),Mn}var hp=globalThis.TextDecoder&&new TextDecoder,mp=(l,c,w,g)=>{if(w=c+w,g)return w;for(;l[c]&&!(c>=w);)++c;return c},gp=(l,c=0,w,g)=>{if(16<(w=mp(l,c>>>=0,w,g))-c&&l.buffer&&hp)return hp.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,w):l.slice(c,w));for(g="";c<w;){var k=l[c++];if(128&k){var C=63&l[c++];if((224&k)==192)g+=String.fromCharCode((31&k)<<6|C);else{var O=63&l[c++];65536>(k=(240&k)==224?(15&k)<<12|C<<6|O:(7&k)<<18|C<<12|O<<6|63&l[c++])?g+=String.fromCharCode(k):(k-=65536,g+=String.fromCharCode(55296|k>>10,56320|1023&k))}}else g+=String.fromCharCode(k)}return g},Le=(l,c,w)=>(l>>>=0)?gp((b(),q),l,c,w):"";function yp(l,c,w){return i?se(3,1,l,c,w):0}function vp(l,c){if(i)return se(4,1,l,c)}function wp(l,c){if(i)return se(5,1,l,c)}function _p(l,c,w){if(i)return se(6,1,l,c,w)}function $p(l,c,w){return i?se(7,1,l,c,w):0}function xp(l,c){if(i)return se(8,1,l,c)}function bp(l,c,w){if(i)return se(9,1,l,c,w)}function Sp(l,c,w,g){if(i)return se(10,1,l,c,w,g)}function kp(l,c,w,g){if(i)return se(11,1,l,c,w,g)}function Ep(l,c,w,g){if(i)return se(12,1,l,c,w,g)}function Tp(l){if(i)return se(13,1,l)}function Cp(l,c){if(i)return se(14,1,l,c)}function Ip(l,c,w){if(i)return se(15,1,l,c,w)}var rx=()=>re(""),Xt=l=>{l>>>=0;for(var c="";;){var w=(b(),q)[l++>>>0];if(!w)return c;c+=String.fromCharCode(w)}},Bo={},Lo={},Dn=class extends Error{constructor(l){super(l),this.name="BindingError"}};function ur(l,c,w={}){return function(g,k,C={}){var O=k.name;if(!g)throw new Dn(`type "${O}" must have a positive integer typeid pointer`);if(Lo.hasOwnProperty(g)){if(C.Bd)return;throw new Dn(`Cannot register type '${O}' twice`)}Lo[g]=k,Bo.hasOwnProperty(g)&&(k=Bo[g],delete Bo[g],k.forEach(D=>D()))}(l,c,w)}var zp=(l,c,w)=>{switch(c){case 1:return w?g=>(b(),A)[g>>>0]:g=>(b(),q)[g>>>0];case 2:return w?g=>(b(),j)[g>>>1>>>0]:g=>(b(),G)[g>>>1>>>0];case 4:return w?g=>(b(),R)[g>>>2>>>0]:g=>(b(),Q)[g>>>2>>>0];case 8:return w?g=>(b(),W)[g>>>3>>>0]:g=>(b(),P)[g>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function nx(l,c,w,g,k){l>>>=0,w>>>=0,c=Xt(c>>>0);let C=O=>O;if(g=g===0n){let O=8*w;C=D=>BigInt.asUintN(O,D),k=C(k)}ur(l,{name:c,Qc:C,Xc:(O,D)=>(typeof D=="number"&&(D=BigInt(D)),D),Wc:zp(c,w,!g),Yc:null})}function ix(l,c,w,g){ur(l>>>=0,{name:c=Xt(c>>>0),Qc:function(k){return!!k},Xc:function(k,C){return C?w:g},Wc:function(k){return this.Qc((b(),q)[k>>>0])},Yc:null})}var Op=[],rn=[0,1,,1,null,1,!0,1,!1,1];function Uo(l){9<(l>>>=0)&&--rn[l+1]==0&&(rn[l]=void 0,Op.push(l))}var Ct=l=>{if(!l)throw new Dn(`Cannot use deleted val. handle = ${l}`);return rn[l]},Dt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=Op.pop()||rn.length;return rn[c]=l,rn[c+1]=1,c}};function Wo(l){return this.Qc((b(),Q)[l>>>2>>>0])}var ax={name:"emscripten::val",Qc:l=>{var c=Ct(l);return Uo(l),c},Xc:(l,c)=>Dt(c),Wc:Wo,Yc:null};function sx(l){return ur(l>>>0,ax)}var ox=(l,c)=>{switch(c){case 4:return function(w){return this.Qc((b(),K)[w>>>2>>>0])};case 8:return function(w){return this.Qc((b(),J)[w>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function ux(l,c,w){w>>>=0,ur(l>>>=0,{name:c=Xt(c>>>0),Qc:g=>g,Xc:(g,k)=>k,Wc:ox(c,w),Yc:null})}function lx(l,c,w,g,k){l>>>=0,w>>>=0,c=Xt(c>>>0);let C=D=>D;if(g===0){var O=32-8*w;C=D=>D<<O>>>O,k=C(k)}ur(l,{name:c,Qc:C,Xc:(D,H)=>H,Wc:zp(c,w,g!==0),Yc:null})}function dx(l,c,w){function g(C){var O=(b(),Q)[C>>>2>>>0];return C=(b(),Q)[C+4>>>2>>>0],new k((b(),A).buffer,C,O)}var k=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];ur(l>>>=0,{name:w=Xt(w>>>0),Qc:g,Wc:g},{Bd:!0})}var Tr=(l,c,w)=>{var g=(b(),q);if(c>>>=0,0<w){var k=c;w=c+w-1;for(var C=0;C<l.length;++C){var O=l.codePointAt(C);if(127>=O){if(c>=w)break;g[c++>>>0]=O}else if(2047>=O){if(c+1>=w)break;g[c++>>>0]=192|O>>6,g[c++>>>0]=128|63&O}else if(65535>=O){if(c+2>=w)break;g[c++>>>0]=224|O>>12,g[c++>>>0]=128|O>>6&63,g[c++>>>0]=128|63&O}else{if(c+3>=w)break;g[c++>>>0]=240|O>>18,g[c++>>>0]=128|O>>12&63,g[c++>>>0]=128|O>>6&63,g[c++>>>0]=128|63&O,C++}}g[c>>>0]=0,l=c-k}else l=0;return l},Ba=l=>{for(var c=0,w=0;w<l.length;++w){var g=l.charCodeAt(w);127>=g?c++:2047>=g?c+=2:55296<=g&&57343>=g?(c+=4,++w):c+=3}return c};function cx(l,c){ur(l>>>=0,{name:c=Xt(c>>>0),Qc(w){var g=(b(),Q)[w>>>2>>>0];return g=Le(w+4,g,!0),er(w),g},Xc(w,g){g instanceof ArrayBuffer&&(g=new Uint8Array(g));var k=typeof g=="string";if(!(k||ArrayBuffer.isView(g)&&g.BYTES_PER_ELEMENT==1))throw new Dn("Cannot pass non-string to std::string");var C=k?Ba(g):g.length,O=bi(4+C+1),D=O+4;return(b(),Q)[O>>>2>>>0]=C,k?Tr(g,D,C+1):(b(),q).set(g,D>>>0),w!==null&&w.push(er,O),O},Wc:Wo,Yc(w){er(w)}})}var Np=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,px=(l,c,w)=>{if(l>>>=1,16<(c=mp((b(),G),l,c/2,w))-l&&Np)return Np.decode((b(),G).slice(l,c));for(w="";l<c;++l){var g=(b(),G)[l>>>0];w+=String.fromCharCode(g)}return w},fx=(l,c,w)=>{if(w??(w=2147483647),2>w)return 0;var g=c;w=(w-=2)<2*l.length?w/2:l.length;for(var k=0;k<w;++k){var C=l.charCodeAt(k);(b(),j)[c>>>1>>>0]=C,c+=2}return(b(),j)[c>>>1>>>0]=0,c-g},hx=l=>2*l.length,mx=(l,c,w)=>{var g="";l>>>=2;for(var k=0;!(k>=c/4);k++){var C=(b(),Q)[l+k>>>0];if(!C&&!w)break;g+=String.fromCodePoint(C)}return g},gx=(l,c,w)=>{if(c>>>=0,w??(w=2147483647),4>w)return 0;var g=c;w=g+w-4;for(var k=0;k<l.length;++k){var C=l.codePointAt(k);if(65535<C&&k++,(b(),R)[c>>>2>>>0]=C,(c+=4)+4>w)break}return(b(),R)[c>>>2>>>0]=0,c-g},yx=l=>{for(var c=0,w=0;w<l.length;++w)65535<l.codePointAt(w)&&w++,c+=4;return c};function vx(l,c,w){if(l>>>=0,c>>>=0,w=Xt(w>>>=0),c===2)var g=px,k=fx,C=hx;else g=mx,k=gx,C=yx;ur(l,{name:w,Qc:O=>{var D=(b(),Q)[O>>>2>>>0];return D=g(O+4,D*c,!0),er(O),D},Xc:(O,D)=>{if(typeof D!="string")throw new Dn(`Cannot pass non-string to C++ string type ${w}`);var H=C(D),Y=bi(4+H+c);return(b(),Q)[Y>>>2>>>0]=H/c,k(D,Y+4,H+c),O!==null&&O.push(er,Y),Y},Wc:Wo,Yc(O){er(O)}})}function wx(l,c){ur(l>>>=0,{Cd:!0,name:c=Xt(c>>>0),Qc:()=>{},Xc:()=>{}})}function _x(l){Yo(l>>>0,!n,1,!r,131072,!1),op()}var La=l=>{if(!I)try{if(l(),!(0<Ee))try{i?Ha()&&Zo(_):_i(_)}catch(c){c instanceof gt||c=="unwind"||d(0,c)}}catch(c){c instanceof gt||c=="unwind"||d(0,c)}},$x=!Atomics.waitAsync||((Jf=globalThis.navigator)==null?void 0:Jf.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Vo(l){l>>>=0,$x||(Atomics.waitAsync((b(),R),l>>>2,l).value.then(Ua),l+=128,Atomics.store((b(),R),l>>>2,1))}var Ua=()=>La(()=>{var l=Ha();l&&(Vo(l),sf())});function xx(l,c){(l>>>=0)==c>>>0?setTimeout(Ua):i?postMessage({ad:l,Uc:"checkMailbox"}):(l=tn[l])&&l.postMessage({Uc:"checkMailbox"})}var Fo=[];function bx(l,c,w,g,k){for(c>>>=0,k>>>=0,Fo.length=0,w=k>>>3,g=k+g>>>3;w<g;){var C;C=(b(),W)[w++>>>0]?(b(),W)[w++>>>0]:(b(),J)[w++>>>0],Fo.push(C)}return(c?tu[c]:fb[l])(...Fo)}var Sx=()=>{Ee=0};function kx(l){l>>>=0,i?postMessage({Uc:"cleanupThread",Qd:l}):sp(tn[l])}function Ex(l){}var Wa=l=>{try{l()}catch(c){re(c)}};function Tx(l){var c=(...w)=>{Va.push(l);try{return l(...w)}finally{I||(Va.pop(),Jt&&Cr===1&&Va.length===0&&(Cr=0,Ee+=1,Wa(Qf),typeof Fibers<"u"&&Fibers.ce()))}};return Mp.set(l,c),c}var Cr=0,Jt=null,Ap=0,Va=[],qo=new Map,Rp=new Map,Mp=new Map,Cx=0,jo=null,Ix=[],Dp=l=>function(c){if(!I){if(Cr===0){var w=!1,g=!1;c((k=0)=>{if(!I&&(Ap=k,w=!0,g)){Cr=2,Wa(()=>Yf(Jt)),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.resume(),k=!1;try{var C=function(){var H=(b(),R)[Jt+8>>>2>>>0];return H=Rp.get(H),H=Mp.get(H),--Ee,H()}()}catch(H){C=H,k=!0}var O=!1;if(!Jt){var D=jo;D&&(jo=null,(k?D.reject:D.resolve)(C),O=!0)}if(k&&!O)throw C}}),g=!0,w||(Cr=1,Jt=function(){var k=bi(65548),C=k+12;if((b(),Q)[k>>>2>>>0]=C,(b(),Q)[k+4>>>2>>>0]=C+65536,C=Va[0],!qo.has(C)){var O=Cx++;qo.set(C,O),Rp.set(O,C)}return C=qo.get(C),(b(),R)[k+8>>>2>>>0]=C,k}(),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.pause(),Wa(()=>Kf(Jt)))}else Cr===2?(Cr=0,Wa(Zf),er(Jt),Jt=null,Ix.forEach(La)):re(`invalid state: ${Cr}`);return Ap}}(c=>{l().then(c)});function zx(l){return l>>>=0,Dp(async()=>{var c=await Ct(l);return Dt(c)})}var Ho=[],Ox=l=>{var c=Ho.length;return Ho.push(l),c},Nx=(l,c)=>{for(var w=Array(l),g=0;g<l;++g){var k=g,C=(b(),Q)[c+4*g>>>2>>>0],O=Lo[C];if(O===void 0)throw l=`parameter ${g}`,C=Jp(C),c=Xt(C),er(C),new Dn(`${l} has unknown type ${c}`);w[k]=O}return w},Ax=(l,c,w)=>{var g=[];return l=l(g,w),g.length&&((b(),Q)[c>>>2>>>0]=Dt(g)),l},Rx={},Fa=l=>{var c=Rx[l];return c===void 0?Xt(l):c};function Mx(l,c,w){var[g,...k]=Nx(l,c>>>0);c=g.Xc.bind(g);var C=k.map(H=>H.Wc.bind(H));l--;var O={toValue:Ct};switch(l=C.map((H,Y)=>{var de=`argFromPtr${Y}`;return O[de]=H,`${de}(args${Y?"+"+8*Y:""})`}),w){case 0:var D="toValue(handle)";break;case 2:D="new (toValue(handle))";break;case 3:D="";break;case 1:O.getStringOrSymbol=Fa,D="toValue(handle)[getStringOrSymbol(methodName)]"}return D+=`(${l})`,g.Cd||(O.toReturnWire=c,O.emval_returnValue=Ax,D=`return emval_returnValue(toReturnWire, destructorsRef, ${D})`),D=`return function (handle, methodName, destructorsRef, args) {
  ${D}
  }`,w=new Function(Object.keys(O),D)(...Object.values(O)),D=`methodCaller<(${k.map(H=>H.name)}) => ${g.name}>`,Ox(Object.defineProperty(w,"name",{value:D}))}function Dx(l,c){return c>>>=0,(l=Ct(l>>>0))==Ct(c)}function Px(l){return(l>>>=0)?(l=Fa(l),Dt(globalThis[l])):Dt(globalThis)}function Bx(l){return l=Fa(l>>>0),Dt(t[l])}function Lx(l,c){return c>>>=0,l=Ct(l>>>0),c=Ct(c),Dt(l[c])}function Ux(l){9<(l>>>=0)&&(rn[l+1]+=1)}function Pp(l,c,w,g,k){return Ho[l>>>0](c>>>0,w>>>0,g>>>0,k>>>0)}function Wx(l,c,w,g,k){return Pp(l>>>0,c>>>0,w>>>0,g>>>0,k>>>0)}function Vx(){return Dt([])}function Fx(l){l=Ct(l>>>0);for(var c=Array(l.length),w=0;w<l.length;w++)c[w]=l[w];return Dt(c)}function qx(l){return Dt(Fa(l>>>0))}function jx(){return Dt({})}function Hx(l){for(var c=Ct(l>>>=0);c.length;){var w=c.pop();c.pop()(w)}Uo(l)}function Gx(l,c,w){c>>>=0,w>>>=0,l=Ct(l>>>0),c=Ct(c),w=Ct(w),l[c]=w}function Kx(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(b(),R)[c>>>2>>>0]=l.getUTCSeconds(),(b(),R)[c+4>>>2>>>0]=l.getUTCMinutes(),(b(),R)[c+8>>>2>>>0]=l.getUTCHours(),(b(),R)[c+12>>>2>>>0]=l.getUTCDate(),(b(),R)[c+16>>>2>>>0]=l.getUTCMonth(),(b(),R)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,(b(),R)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(b(),R)[c+28>>>2>>>0]=l}var Bp=l=>l%4==0&&(l%100!=0||l%400==0),Lp=[0,31,60,91,121,152,182,213,244,274,305,335],Up=[0,31,59,90,120,151,181,212,243,273,304,334];function Qx(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(b(),R)[c>>>2>>>0]=l.getSeconds(),(b(),R)[c+4>>>2>>>0]=l.getMinutes(),(b(),R)[c+8>>>2>>>0]=l.getHours(),(b(),R)[c+12>>>2>>>0]=l.getDate(),(b(),R)[c+16>>>2>>>0]=l.getMonth(),(b(),R)[c+20>>>2>>>0]=l.getFullYear()-1900,(b(),R)[c+24>>>2>>>0]=l.getDay();var w=(Bp(l.getFullYear())?Lp:Up)[l.getMonth()]+l.getDate()-1|0;(b(),R)[c+28>>>2>>>0]=w,(b(),R)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),w=new Date(l.getFullYear(),6,1).getTimezoneOffset();var g=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(w!=g&&l.getTimezoneOffset()==Math.min(g,w)),(b(),R)[c+32>>>2>>>0]=l}function Yx(l){l>>>=0;var c=new Date((b(),R)[l+20>>>2>>>0]+1900,(b(),R)[l+16>>>2>>>0],(b(),R)[l+12>>>2>>>0],(b(),R)[l+8>>>2>>>0],(b(),R)[l+4>>>2>>>0],(b(),R)[l>>>2>>>0],0),w=(b(),R)[l+32>>>2>>>0],g=c.getTimezoneOffset(),k=new Date(c.getFullYear(),6,1).getTimezoneOffset(),C=new Date(c.getFullYear(),0,1).getTimezoneOffset(),O=Math.min(C,k);return 0>w?(b(),R)[l+32>>>2>>>0]=+(k!=C&&O==g):0<w!=(O==g)&&(k=Math.max(C,k),c.setTime(c.getTime()+6e4*((0<w?O:k)-g))),(b(),R)[l+24>>>2>>>0]=c.getDay(),w=(Bp(c.getFullYear())?Lp:Up)[c.getMonth()]+c.getDate()-1|0,(b(),R)[l+28>>>2>>>0]=w,(b(),R)[l>>>2>>>0]=c.getSeconds(),(b(),R)[l+4>>>2>>>0]=c.getMinutes(),(b(),R)[l+8>>>2>>>0]=c.getHours(),(b(),R)[l+12>>>2>>>0]=c.getDate(),(b(),R)[l+16>>>2>>>0]=c.getMonth(),(b(),R)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Wp(l,c,w,g,k,C,O){return i?se(16,1,l,c,w,g,k,C,O):-52}function Vp(l,c,w,g,k,C){if(i)return se(17,1,l,c,w,g,k,C)}var xi={},Zx=()=>performance.timeOrigin+performance.now();function Fp(l,c){if(i)return se(18,1,l,c);if(xi[l]&&(clearTimeout(xi[l].id),delete xi[l]),!c)return 0;var w=setTimeout(()=>{delete xi[l],La(()=>af(l,performance.timeOrigin+performance.now()))},c);return xi[l]={id:w,be:c},0}function Xx(l,c,w,g){l>>>=0,c>>>=0,w>>>=0,g>>>=0;var k=new Date().getFullYear(),C=new Date(k,0,1).getTimezoneOffset();k=new Date(k,6,1).getTimezoneOffset();var O=Math.max(C,k);(b(),Q)[l>>>2>>>0]=60*O,(b(),R)[c>>>2>>>0]=+(C!=k),l=(c=D=>{var H=Math.abs(D);return`UTC${0<=D?"-":"+"}${String(Math.floor(H/60)).padStart(2,"0")}${String(H%60).padStart(2,"0")}`})(C),c=c(k),k<C?(Tr(l,w,17),Tr(c,g,17)):(Tr(l,g,17),Tr(c,w,17))}var Jx=()=>Date.now();function eb(l,c,w){return w>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(b(),W)[w>>>3>>>0]=BigInt(l),0):28}var Go=[],qp=(l,c)=>{Go.length=0;for(var w;w=(b(),q)[l++>>>0];){var g=w!=105;c+=(g&=w!=112)&&c%8?4:0,Go.push(w==112?(b(),Q)[c>>>2>>>0]:w==106?(b(),W)[c>>>3>>>0]:w==105?(b(),R)[c>>>2>>>0]:(b(),J)[c>>>3>>>0]),c+=g?8:4}return Go};function tb(l,c,w){return l>>>=0,c=qp(c>>>0,w>>>0),tu[l](...c)}function rb(l,c,w){return l>>>=0,c=qp(c>>>0,w>>>0),tu[l](...c)}var nb=()=>{};function ib(l,c){return T(Le(l>>>0,c>>>0))}var ab=()=>{throw Ee+=1,"unwind"};function sb(){return 4294901760}var ob=()=>navigator.hardwareConcurrency,nn={},qa=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},jp=l=>{for(var c of l)(l=qa(c))&&(nn[l]=c)};function ub(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),jp(l),nn.sd=qa(l[3]),nn.Md=l,nn.sd}function ja(l){if(!(l=nn[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}er(ja.td??0),c=Ba(l)+1;var w=bi(c);return w&&Tr(l,w,c),ja.td=w,ja.td}function lb(l){l>>>=0;var c=(b(),q).length;if(l<=c||4294901760<l)return!1;for(var w=1;4>=w;w*=2){var g=c*(1+.2/w);g=Math.min(g,l+100663296);e:{g=(Math.min(4294901760,65536*Math.ceil(Math.max(l,g)/65536))-Er.buffer.byteLength+65535)/65536|0;try{Er.grow(g),U();var k=1;break e}catch{}k=void 0}if(k)return!0}return!1}function db(l,c,w){if(l>>>=0,c>>>=0,nn.sd==l)var g=nn.Md;else(g=Error().stack.toString().split(`
`))[0]=="Error"&&g.shift(),jp(g);for(var k=3;g[k]&&qa(g[k])!=l;)++k;for(l=0;l<w&&g[l+k];++l)(b(),R)[c+4*l>>>2>>>0]=qa(g[l+k]);return l}var Ko,Qo={},Hp=()=>{var g;if(!Ko){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((g=globalThis.navigator)==null?void 0:g.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in Qo)Qo[l]===void 0?delete c[l]:c[l]=Qo[l];var w=[];for(l in c)w.push(`${l}=${c[l]}`);Ko=w}return Ko};function Gp(l,c){if(i)return se(19,1,l,c);l>>>=0,c>>>=0;var w,g=0,k=0;for(w of Hp()){var C=c+g;(b(),Q)[l+k>>>2>>>0]=C,g+=Tr(w,C,1/0)+1,k+=4}return 0}function Kp(l,c){if(i)return se(20,1,l,c);l>>>=0,c>>>=0;var w=Hp();for(var g of((b(),Q)[l>>>2>>>0]=w.length,l=0,w))l+=Ba(g)+1;return(b(),Q)[c>>>2>>>0]=l,0}function Qp(l){return i?se(21,1,l):52}function Yp(l,c,w,g){return i?se(22,1,l,c,w,g):52}function Zp(l,c,w,g){return i?se(23,1,l,c,w,g):70}var cb=[null,[],[]];function Xp(l,c,w,g){if(i)return se(24,1,l,c,w,g);c>>>=0,w>>>=0,g>>>=0;for(var k=0,C=0;C<w;C++){var O=(b(),Q)[c>>>2>>>0],D=(b(),Q)[c+4>>>2>>>0];c+=8;for(var H=0;H<D;H++){var Y=l,de=(b(),q)[O+H>>>0],ge=cb[Y];de===0||de===10?((Y===1?S:T)(gp(ge)),ge.length=0):ge.push(de)}k+=D}return(b(),Q)[g>>>2>>>0]=k,0}function pb(l){return l>>>0}i||function(){for(var l=t.numThreads-1;l--;)lp();Ra.push(async()=>{var c=async function(){if(!i)return Promise.all(kr.map(up))}();yt++,await c,--yt==0&&lt&&(c=lt,lt=null,c())})}(),i||(Er=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),U()),t.wasmBinary&&(h=t.wasmBinary),t.stackSave=()=>pe(),t.stackRestore=l=>ce(l),t.stackAlloc=l=>Xo(l),t.setValue=function(l,c,w="i8"){switch(w.endsWith("*")&&(w="*"),w){case"i1":case"i8":(b(),A)[l>>>0]=c;break;case"i16":(b(),j)[l>>>1>>>0]=c;break;case"i32":(b(),R)[l>>>2>>>0]=c;break;case"i64":(b(),W)[l>>>3>>>0]=BigInt(c);break;case"float":(b(),K)[l>>>2>>>0]=c;break;case"double":(b(),J)[l>>>3>>>0]=c;break;case"*":(b(),Q)[l>>>2>>>0]=c;break;default:re(`invalid type for setValue: ${w}`)}},t.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return(b(),A)[l>>>0];case"i16":return(b(),j)[l>>>1>>>0];case"i32":return(b(),R)[l>>>2>>>0];case"i64":return(b(),W)[l>>>3>>>0];case"float":return(b(),K)[l>>>2>>>0];case"double":return(b(),J)[l>>>3>>>0];case"*":return(b(),Q)[l>>>2>>>0];default:re(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Le,t.stringToUTF8=Tr,t.lengthBytesUTF8=Ba;var Jp,ef,Ha,er,bi,Yo,tf,rf,nf,Zo,af,sf,fe,Si,of,ce,Xo,pe,uf,Jo,lf,df,cf,eu,pf,ff,hf,mf,gf,yf,vf,wf,_f,$f,xf,bf,Sf,kf,Ef,Tf,Cf,If,zf,Of,Nf,Af,Rf,Mf,Df,Pf,Bf,Lf,Uf,Wf,Vf,Ff,qf,jf,Hf,Gf,Kf,Qf,Yf,Zf,lr,fb=[vt,Ma,pp,yp,vp,wp,_p,$p,xp,bp,Sp,kp,Ep,Tp,Cp,Ip,Wp,Vp,Fp,Gp,Kp,Qp,Yp,Zp,Xp],tu={929356:(l,c,w,g,k)=>{if(t===void 0||!t.Zc)return 1;if((l=Le(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.Zc.get(l)))return 2;if(c=Number(c>>>0),w=Number(w>>>0),g=Number(g>>>0),c+w>l.byteLength)return 3;try{let C=l.subarray(c,c+w);switch(k){case 0:(b(),q).set(C,g>>>0);break;case 1:t.Xd?t.Xd(g,C):t.Ld(g,C);break;default:return 4}return 0}catch{return 4}},930180:(l,c,w)=>{t.xd(l,(b(),q).subarray(c>>>0,c+w>>>0))},930244:()=>t.Zd(),930286:l=>{t.vd(l)},930323:()=>{t.Ed()},930354:()=>{t.Fd()},930383:()=>{t.Jd()},930408:l=>t.Dd(l),930441:l=>t.Hd(l),930473:(l,c,w)=>{t.jd(Number(l),Number(c),Number(w),!0)},930536:(l,c,w)=>{t.jd(Number(l),Number(c),Number(w))},930593:()=>typeof wasmOffsetConverter<"u",930650:l=>{t.ac("Abs",l,void 0)},930701:l=>{t.ac("Neg",l,void 0)},930752:l=>{t.ac("Floor",l,void 0)},930805:l=>{t.ac("Ceil",l,void 0)},930857:l=>{t.ac("Reciprocal",l,void 0)},930915:l=>{t.ac("Sqrt",l,void 0)},930967:l=>{t.ac("Exp",l,void 0)},931018:l=>{t.ac("Erf",l,void 0)},931069:l=>{t.ac("Sigmoid",l,void 0)},931124:(l,c,w)=>{t.ac("HardSigmoid",l,{alpha:c,beta:w})},931203:l=>{t.ac("Log",l,void 0)},931254:l=>{t.ac("Sin",l,void 0)},931305:l=>{t.ac("Cos",l,void 0)},931356:l=>{t.ac("Tan",l,void 0)},931407:l=>{t.ac("Asin",l,void 0)},931459:l=>{t.ac("Acos",l,void 0)},931511:l=>{t.ac("Atan",l,void 0)},931563:l=>{t.ac("Sinh",l,void 0)},931615:l=>{t.ac("Cosh",l,void 0)},931667:l=>{t.ac("Asinh",l,void 0)},931720:l=>{t.ac("Acosh",l,void 0)},931773:l=>{t.ac("Atanh",l,void 0)},931826:l=>{t.ac("Tanh",l,void 0)},931878:l=>{t.ac("Not",l,void 0)},931929:(l,c,w)=>{t.ac("Clip",l,{min:c,max:w})},931998:l=>{t.ac("Clip",l,void 0)},932050:(l,c)=>{t.ac("Elu",l,{alpha:c})},932108:l=>{t.ac("Gelu",l,void 0)},932160:l=>{t.ac("Relu",l,void 0)},932212:(l,c)=>{t.ac("LeakyRelu",l,{alpha:c})},932276:(l,c)=>{t.ac("ThresholdedRelu",l,{alpha:c})},932346:(l,c)=>{t.ac("Cast",l,{to:c})},932404:l=>{t.ac("Add",l,void 0)},932455:l=>{t.ac("Sub",l,void 0)},932506:l=>{t.ac("Mul",l,void 0)},932557:l=>{t.ac("Div",l,void 0)},932608:l=>{t.ac("Pow",l,void 0)},932659:l=>{t.ac("Equal",l,void 0)},932712:l=>{t.ac("Greater",l,void 0)},932767:l=>{t.ac("GreaterOrEqual",l,void 0)},932829:l=>{t.ac("Less",l,void 0)},932881:l=>{t.ac("LessOrEqual",l,void 0)},932940:(l,c,w,g,k)=>{t.ac("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},933115:(l,c,w,g,k)=>{t.ac("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},933289:(l,c,w,g,k)=>{t.ac("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},933463:(l,c,w,g,k)=>{t.ac("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},933638:(l,c,w,g,k)=>{t.ac("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},933812:(l,c,w,g,k)=>{t.ac("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},933985:(l,c,w,g,k)=>{t.ac("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},934158:(l,c,w,g,k)=>{t.ac("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},934335:(l,c,w,g,k)=>{t.ac("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},934515:(l,c,w,g,k)=>{t.ac("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!w,axes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},934695:l=>{t.ac("Where",l,void 0)},934748:(l,c,w)=>{t.ac("Transpose",l,{perm:c?Array.from((b(),R).subarray(Number(c)>>>0,Number(w)>>>0)):[]})},934872:(l,c,w,g)=>{t.ac("DepthToSpace",l,{blocksize:c,mode:Le(w),format:g?"NHWC":"NCHW"})},935005:(l,c,w,g)=>{t.ac("DepthToSpace",l,{blocksize:c,mode:Le(w),format:g?"NHWC":"NCHW"})},935138:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te,Ir)=>{t.ac("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:c,dilations:[w],group:g,kernelShape:[k],pads:[C,O],strides:[D],wIsConst:()=>!!(b(),A)[Y>>>0],outputPadding:de?Array.from((b(),R).subarray(Number(de)>>>0,Number(ge)>>>0)):[],outputShape:be?Array.from((b(),R).subarray(Number(be)>>>0,Number(Te)>>>0)):[],activation:Le(Ir)})},935571:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te)=>{t.ac("ConvTranspose",l,{format:D?"NHWC":"NCHW",autoPad:c,dilations:Array.from((b(),R).subarray(Number(w)>>>0,2+(Number(w)>>>0)>>>0)),group:g,kernelShape:Array.from((b(),R).subarray(Number(k)>>>0,2+(Number(k)>>>0)>>>0)),pads:Array.from((b(),R).subarray(Number(C)>>>0,4+(Number(C)>>>0)>>>0)),strides:Array.from((b(),R).subarray(Number(O)>>>0,2+(Number(O)>>>0)>>>0)),wIsConst:()=>!!(b(),A)[H>>>0],outputPadding:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],outputShape:ge?Array.from((b(),R).subarray(Number(ge)>>>0,Number(be)>>>0)):[],activation:Le(Te)})},936232:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te,Ir)=>{t.ac("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:c,dilations:[w],group:g,kernelShape:[k],pads:[C,O],strides:[D],wIsConst:()=>!!(b(),A)[Y>>>0],outputPadding:de?Array.from((b(),R).subarray(Number(de)>>>0,Number(ge)>>>0)):[],outputShape:be?Array.from((b(),R).subarray(Number(be)>>>0,Number(Te)>>>0)):[],activation:Le(Ir)})},936665:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te)=>{t.ac("ConvTranspose",l,{format:D?"NHWC":"NCHW",autoPad:c,dilations:Array.from((b(),R).subarray(Number(w)>>>0,2+(Number(w)>>>0)>>>0)),group:g,kernelShape:Array.from((b(),R).subarray(Number(k)>>>0,2+(Number(k)>>>0)>>>0)),pads:Array.from((b(),R).subarray(Number(C)>>>0,4+(Number(C)>>>0)>>>0)),strides:Array.from((b(),R).subarray(Number(O)>>>0,2+(Number(O)>>>0)>>>0)),wIsConst:()=>!!(b(),A)[H>>>0],outputPadding:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],outputShape:ge?Array.from((b(),R).subarray(Number(ge)>>>0,Number(be)>>>0)):[],activation:Le(Te)})},937326:(l,c)=>{t.ac("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},937417:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te)=>{t.ac("AveragePool",l,{format:Te?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:k,dilations:C?Array.from((b(),R).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:D?Array.from((b(),R).subarray(Number(D)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:ge?Array.from((b(),R).subarray(Number(ge)>>>0,Number(be)>>>0)):[]})},937896:(l,c)=>{t.ac("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},937987:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te)=>{t.ac("AveragePool",l,{format:Te?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:k,dilations:C?Array.from((b(),R).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:D?Array.from((b(),R).subarray(Number(D)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:ge?Array.from((b(),R).subarray(Number(ge)>>>0,Number(be)>>>0)):[]})},938466:(l,c)=>{t.ac("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},938553:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te)=>{t.ac("MaxPool",l,{format:Te?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:k,dilations:C?Array.from((b(),R).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:D?Array.from((b(),R).subarray(Number(D)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:ge?Array.from((b(),R).subarray(Number(ge)>>>0,Number(be)>>>0)):[]})},939028:(l,c)=>{t.ac("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},939115:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te)=>{t.ac("MaxPool",l,{format:Te?"NHWC":"NCHW",auto_pad:c,ceil_mode:w,count_include_pad:g,storage_order:k,dilations:C?Array.from((b(),R).subarray(Number(C)>>>0,Number(O)>>>0)):[],kernel_shape:D?Array.from((b(),R).subarray(Number(D)>>>0,Number(H)>>>0)):[],pads:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],strides:ge?Array.from((b(),R).subarray(Number(ge)>>>0,Number(be)>>>0)):[]})},939590:(l,c,w,g,k)=>{t.ac("Gemm",l,{alpha:c,beta:w,transA:g,transB:k})},939694:l=>{t.ac("MatMul",l,void 0)},939748:(l,c,w,g)=>{t.ac("ArgMax",l,{keepDims:!!c,selectLastIndex:!!w,axis:g})},939856:(l,c,w,g)=>{t.ac("ArgMin",l,{keepDims:!!c,selectLastIndex:!!w,axis:g})},939964:(l,c)=>{t.ac("Softmax",l,{axis:c})},940027:(l,c)=>{t.ac("Concat",l,{axis:c})},940087:(l,c,w,g,k)=>{t.ac("Split",l,{axis:c,numOutputs:w,splitSizes:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},940243:l=>{t.ac("Expand",l,void 0)},940297:(l,c)=>{t.ac("Gather",l,{axis:Number(c)})},940368:(l,c)=>{t.ac("GatherElements",l,{axis:Number(c)})},940447:(l,c)=>{t.ac("GatherND",l,{batch_dims:Number(c)})},940526:(l,c,w,g,k,C,O,D,H,Y,de)=>{t.ac("Resize",l,{antialias:c,axes:w?Array.from((b(),R).subarray(Number(w)>>>0,Number(g)>>>0)):[],coordinateTransformMode:Le(k),cubicCoeffA:C,excludeOutside:O,extrapolationValue:D,keepAspectRatioPolicy:Le(H),mode:Le(Y),nearestMode:Le(de)})},940888:(l,c,w,g,k,C,O)=>{t.ac("Slice",l,{starts:c?Array.from((b(),R).subarray(Number(c)>>>0,Number(w)>>>0)):[],ends:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[],axes:C?Array.from((b(),R).subarray(Number(C)>>>0,Number(O)>>>0)):[]})},941152:l=>{t.ac("Tile",l,void 0)},941204:(l,c,w)=>{t.ac("InstanceNormalization",l,{epsilon:c,format:w?"NHWC":"NCHW"})},941318:(l,c,w)=>{t.ac("InstanceNormalization",l,{epsilon:c,format:w?"NHWC":"NCHW"})},941432:l=>{t.ac("Range",l,void 0)},941485:(l,c)=>{t.ac("Einsum",l,{equation:Le(c)})},941566:(l,c,w,g,k)=>{t.ac("Pad",l,{mode:c,value:w,pads:g?Array.from((b(),R).subarray(Number(g)>>>0,Number(k)>>>0)):[]})},941709:(l,c,w,g,k,C)=>{t.ac("BatchNormalization",l,{epsilon:c,momentum:w,spatial:!!k,trainingMode:!!g,format:C?"NHWC":"NCHW"})},941878:(l,c,w,g,k,C)=>{t.ac("BatchNormalization",l,{epsilon:c,momentum:w,spatial:!!k,trainingMode:!!g,format:C?"NHWC":"NCHW"})},942047:(l,c,w)=>{t.ac("CumSum",l,{exclusive:Number(c),reverse:Number(w)})},942144:(l,c,w)=>{t.ac("DequantizeLinear",l,{axis:c,blockSize:w})},942234:(l,c,w,g,k)=>{t.ac("GridSample",l,{align_corners:c,mode:Le(w),padding_mode:Le(g),format:k?"NHWC":"NCHW"})},942404:(l,c,w,g,k)=>{t.ac("GridSample",l,{align_corners:c,mode:Le(w),padding_mode:Le(g),format:k?"NHWC":"NCHW"})},942574:(l,c)=>{t.ac("ScatterND",l,{reduction:Le(c)})},942659:(l,c,w,g,k,C,O,D,H)=>{t.ac("Attention",l,{numHeads:c,isUnidirectional:w,maskFilterValue:g,scale:k,doRotary:C,qkvHiddenSizes:O?Array.from((b(),R).subarray(Number(D)>>>0,Number(D)+O>>>0)):[],pastPresentShareBuffer:!!H})},942931:l=>{t.ac("BiasAdd",l,void 0)},942986:l=>{t.ac("BiasSplitGelu",l,void 0)},943047:l=>{t.ac("FastGelu",l,void 0)},943103:(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te,Ir,ru)=>{t.ac("Conv",l,{format:ge?"NHWC":"NCHW",auto_pad:c,dilations:w?Array.from((b(),R).subarray(Number(w)>>>0,Number(g)>>>0)):[],group:k,kernel_shape:C?Array.from((b(),R).subarray(Number(C)>>>0,Number(O)>>>0)):[],pads:D?Array.from((b(),R).subarray(Number(D)>>>0,Number(H)>>>0)):[],strides:Y?Array.from((b(),R).subarray(Number(Y)>>>0,Number(de)>>>0)):[],w_is_const:()=>!!(b(),A)[Number(be)>>>0],activation:Le(Te),activation_params:Ir?Array.from((b(),K).subarray(Number(Ir)>>>0,Number(ru)>>>0)):[]})},943687:l=>{t.ac("Gelu",l,void 0)},943739:(l,c,w,g,k,C,O,D,H)=>{t.ac("GroupQueryAttention",l,{numHeads:c,kvNumHeads:w,scale:g,softcap:k,doRotary:C,rotaryInterleaved:O,smoothSoftmax:D,localWindowSize:H})},943956:(l,c,w,g)=>{t.ac("LayerNormalization",l,{axis:c,epsilon:w,simplified:!!g})},944067:(l,c,w,g)=>{t.ac("LayerNormalization",l,{axis:c,epsilon:w,simplified:!!g})},944178:(l,c,w,g,k,C)=>{t.ac("MatMulNBits",l,{k:c,n:w,accuracyLevel:g,bits:k,blockSize:C})},944305:(l,c,w,g,k,C)=>{t.ac("MultiHeadAttention",l,{numHeads:c,isUnidirectional:w,maskFilterValue:g,scale:k,doRotary:C})},944464:(l,c)=>{t.ac("QuickGelu",l,{alpha:c})},944528:(l,c,w,g,k)=>{t.ac("RotaryEmbedding",l,{interleaved:!!c,numHeads:w,rotaryEmbeddingDim:g,scale:k})},944667:(l,c,w)=>{t.ac("SkipLayerNormalization",l,{epsilon:c,simplified:!!w})},944769:(l,c,w)=>{t.ac("SkipLayerNormalization",l,{epsilon:c,simplified:!!w})},944871:(l,c,w,g)=>{t.ac("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:w,blockSize:g})},944992:l=>{t.Id(l)},945026:(l,c)=>t.Kd(Number(l),Number(c),t.$c.Nd,t.$c.errors)};function hb(l,c,w){return Dp(async()=>{await t.Gd(Number(l),Number(c),Number(w))})}function mb(){return typeof wasmOffsetConverter<"u"}function gb(l,c,w,g){var k=pe();try{return wf(l,c,w,g)}catch(C){if(ce(k),C!==C+0)throw C;fe(1,0)}}function yb(l,c,w){var g=pe();try{return mf(l,c,w)}catch(k){if(ce(g),k!==k+0)throw k;fe(1,0)}}function vb(l,c,w){var g=pe();try{cf(l,c,w)}catch(k){if(ce(g),k!==k+0)throw k;fe(1,0)}}function wb(l,c){var w=pe();try{return eu(l,c)}catch(g){if(ce(w),g!==g+0)throw g;fe(1,0)}}function _b(l){var c=pe();try{pf(l)}catch(w){if(ce(c),w!==w+0)throw w;fe(1,0)}}function $b(l,c,w,g,k,C,O){var D=pe();try{return yf(l,c,w,g,k,C,O)}catch(H){if(ce(D),H!==H+0)throw H;fe(1,0)}}function xb(l,c){var w=pe();try{_f(l,c)}catch(g){if(ce(w),g!==g+0)throw g;fe(1,0)}}function bb(l,c,w,g,k,C){var O=pe();try{ff(l,c,w,g,k,C)}catch(D){if(ce(O),D!==D+0)throw D;fe(1,0)}}function Sb(l,c,w,g){var k=pe();try{vf(l,c,w,g)}catch(C){if(ce(k),C!==C+0)throw C;fe(1,0)}}function kb(l,c,w,g,k){var C=pe();try{hf(l,c,w,g,k)}catch(O){if(ce(C),O!==O+0)throw O;fe(1,0)}}function Eb(l,c,w,g,k,C,O){var D=pe();try{xf(l,c,w,g,k,C,O)}catch(H){if(ce(D),H!==H+0)throw H;fe(1,0)}}function Tb(l,c,w,g,k,C,O){var D=pe();try{bf(l,c,w,g,k,C,O)}catch(H){if(ce(D),H!==H+0)throw H;fe(1,0)}}function Cb(l,c,w,g,k,C,O,D){var H=pe();try{Tf(l,c,w,g,k,C,O,D)}catch(Y){if(ce(H),Y!==Y+0)throw Y;fe(1,0)}}function Ib(l,c,w,g,k){var C=pe();try{return $f(l,c,w,g,k)}catch(O){if(ce(C),O!==O+0)throw O;fe(1,0)}}function zb(l,c,w,g,k,C,O,D){var H=pe();try{Cf(l,c,w,g,k,C,O,D)}catch(Y){if(ce(H),Y!==Y+0)throw Y;fe(1,0)}}function Ob(l,c,w,g,k,C,O,D,H,Y,de,ge){var be=pe();try{Sf(l,c,w,g,k,C,O,D,H,Y,de,ge)}catch(Te){if(ce(be),Te!==Te+0)throw Te;fe(1,0)}}function Nb(l,c,w,g,k,C){var O=pe();try{return kf(l,c,w,g,k,C)}catch(D){if(ce(O),D!==D+0)throw D;fe(1,0)}}function Ab(l,c,w){var g=pe();try{return If(l,c,w)}catch(k){if(ce(g),k!==k+0)throw k;return fe(1,0),0n}}function Rb(l,c,w,g,k,C,O,D,H){var Y=pe();try{gf(l,c,w,g,k,C,O,D,H)}catch(de){if(ce(Y),de!==de+0)throw de;fe(1,0)}}function Mb(l){var c=pe();try{return zf(l)}catch(w){if(ce(c),w!==w+0)throw w;fe(1,0)}}function Db(l,c,w){var g=pe();try{return Of(l,c,w)}catch(k){if(ce(g),k!==k+0)throw k;fe(1,0)}}function Pb(l,c){var w=pe();try{return Gf(l,c)}catch(g){if(ce(w),g!==g+0)throw g;return fe(1,0),0n}}function Bb(l,c,w,g,k){var C=pe();try{Nf(l,c,w,g,k)}catch(O){if(ce(C),O!==O+0)throw O;fe(1,0)}}function Lb(l){var c=pe();try{return Af(l)}catch(w){if(ce(c),w!==w+0)throw w;return fe(1,0),0n}}function Ub(l,c,w,g,k,C){var O=pe();try{return Lf(l,c,w,g,k,C)}catch(D){if(ce(O),D!==D+0)throw D;fe(1,0)}}function Wb(l,c,w,g,k,C){var O=pe();try{return Uf(l,c,w,g,k,C)}catch(D){if(ce(O),D!==D+0)throw D;fe(1,0)}}function Vb(l,c,w,g,k,C,O,D){var H=pe();try{return Ef(l,c,w,g,k,C,O,D)}catch(Y){if(ce(H),Y!==Y+0)throw Y;fe(1,0)}}function Fb(l,c,w,g,k){var C=pe();try{return Wf(l,c,w,g,k)}catch(O){if(ce(C),O!==O+0)throw O;return fe(1,0),0n}}function qb(l,c,w,g){var k=pe();try{return Vf(l,c,w,g)}catch(C){if(ce(k),C!==C+0)throw C;fe(1,0)}}function jb(l,c,w,g){var k=pe();try{return Ff(l,c,w,g)}catch(C){if(ce(k),C!==C+0)throw C;fe(1,0)}}function Hb(l,c,w,g,k,C,O,D,H,Y,de,ge){var be=pe();try{return qf(l,c,w,g,k,C,O,D,H,Y,de,ge)}catch(Te){if(ce(be),Te!==Te+0)throw Te;fe(1,0)}}function Gb(l,c,w,g,k,C,O,D,H,Y,de){var ge=pe();try{Pf(l,c,w,g,k,C,O,D,H,Y,de)}catch(be){if(ce(ge),be!==be+0)throw be;fe(1,0)}}function Kb(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te,Ir,ru){var e3=pe();try{Bf(l,c,w,g,k,C,O,D,H,Y,de,ge,be,Te,Ir,ru)}catch(nu){if(ce(e3),nu!==nu+0)throw nu;fe(1,0)}}function Qb(l,c,w,g){var k=pe();try{return jf(l,c,w,g)}catch(C){if(ce(k),C!==C+0)throw C;fe(1,0)}}function Yb(l,c,w,g,k){var C=pe();try{return Hf(l,c,w,g,k)}catch(O){if(ce(C),O!==O+0)throw O;fe(1,0)}}function Zb(l,c,w){var g=pe();try{return Rf(l,c,w)}catch(k){if(ce(g),k!==k+0)throw k;fe(1,0)}}function Xb(l,c,w){var g=pe();try{return Mf(l,c,w)}catch(k){if(ce(g),k!==k+0)throw k;fe(1,0)}}function Jb(l,c,w,g){var k=pe();try{Df(l,c,w,g)}catch(C){if(ce(k),C!==C+0)throw C;fe(1,0)}}function Ga(){if(0<yt)lt=Ga;else if(i)$==null||$(t),ie();else{for(var l=Ra;0<l.length;)l.shift()(t);0<yt?lt=Ga:(t.calledRun=!0,I||(ie(),$==null||$(t)))}}return i||(lr=await Xe(),Ga()),t.PTR_SIZE=4,L?t:new Promise((l,c)=>{$=l,E=c})}var E1,fm,eE=V(()=>{var e,t;E1=pm,fm=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),fm&&pm()}),Mu,wd,hm,wt,T1,ps,mm,gm,Du,ym,Pu,C1,Bu,I1,Rc=V(()=>{Ac(),Mu=typeof location>"u"?void 0:location.origin,wd=import.meta.url>"file:"&&import.meta.url<"file;",hm=()=>{{if(wd){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Mu).href}return import.meta.url}},wt=hm(),T1=()=>{if(wt&&!wt.startsWith("blob:"))return wt.substring(0,wt.lastIndexOf("/")+1)},ps=(e,t)=>{try{let r=t??wt;return(r?new URL(e,r):new URL(e)).origin===Mu}catch{return!1}},mm=(e,t)=>{let r=t??wt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},gm=(e,t)=>`${t??"./"}${e}`,Du=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},ym=async e=>(await import(e)).default,Pu=(Jk(),Ta(b1)).default,C1=async()=>{if(!wt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(ps(wt))return[void 0,Pu()];let e=await Du(wt);return[e,Pu(e)]},Bu=(eE(),Ta(k1)).default,I1=async(e,t,r,n)=>{let i=Bu&&!(e||t);if(i)if(wt)i=ps(wt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,Bu];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??mm(a,t),o=r&&s&&!ps(s,t),u=o?await Du(s):s??gm(a,t);return[o?u:void 0,await ym(u)]}}}),Lu,fs,Ri,Uu,vm,wm,_m,Mc,ke,An=V(()=>{Rc(),fs=!1,Ri=!1,Uu=!1,vm=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},wm=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},_m=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Mc=async e=>{if(fs)return Promise.resolve();if(Ri)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Uu)throw new Error("previous call to 'initializeWebAssembly()' failed.");Ri=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!_m())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!wm())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=vm();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,d=(u==null?void 0:u.href)??u,f=e.wasmBinary,[p,h]=await I1(o,a,r>1,!!f||!!d),v=!1,_=[];if(t>0&&_.push(new Promise($=>{setTimeout(()=>{v=!0,$()},t)})),_.push(new Promise(($,E)=>{let y={numThreads:r};if(f)y.wasmBinary=f,y.locateFile=m=>m;else if(d||a)y.locateFile=m=>d??a+m;else if(o&&o.indexOf("blob:")!==0)y.locateFile=m=>new URL(m,o).href;else if(p){let m=T1();m&&(y.locateFile=x=>m+x)}h(y).then(m=>{Ri=!1,fs=!0,Lu=m,$(),p&&URL.revokeObjectURL(p)},m=>{Ri=!1,Uu=!0,E(m)})})),await Promise.race(_),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ke=()=>{if(fs&&Lu)return Lu;throw new Error("WebAssembly is not initialized yet.")}}),Ht,lo,$e,Dc=V(()=>{An(),Ht=(e,t)=>{let r=ke(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},lo=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")lo(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},$e=e=>{let t=ke(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),z1,tE=V(()=>{An(),Dc(),z1=e=>{let t=ke(),r=0,n=[],i=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)i.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)i.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(i.terminate=!1);let a=0;return(e==null?void 0:e.tag)!==void 0&&(a=Ht(e.tag,n)),r=t._OrtCreateRunOptions(i.logSeverityLevel,i.logVerbosityLevel,!!i.terminate,a),r===0&&$e("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&lo(e.extra,"",new WeakSet,(s,o)=>{let u=Ht(s,n),d=Ht(o,n);t._OrtAddRunConfigEntry(r,u,d)!==0&&$e(`Can't set a run config entry: ${s} - ${o}.`)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseRunOptions(r),n.forEach(s=>t._free(s)),a}}}),$m,xm,bm,Mi,Sm,O1,rE=V(()=>{An(),Dc(),$m=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},xm=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},bm=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Mi=(e,t,r,n)=>{let i=Ht(t,n),a=Ht(r,n);ke()._OrtAddSessionConfigEntry(e,i,a)!==0&&$e(`Can't set a session config entry: ${t} - ${r}.`)},Sm=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[];switch(a){case"webnn":if(a="WEBNN",typeof i!="string"){let p=i==null?void 0:i.deviceType;p&&Mi(e,"deviceType",p,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let p=i;if(p!=null&&p.preferredLayout){if(p.preferredLayout!=="NCHW"&&p.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${p.preferredLayout}`);Mi(e,"preferredLayout",p.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let o=Ht(a,r),u=s.length,d=0,f=0;if(u>0){d=ke()._malloc(u*ke().PTR_SIZE),r.push(d),f=ke()._malloc(u*ke().PTR_SIZE),r.push(f);for(let p=0;p<u;p++)ke().setValue(d+p*ke().PTR_SIZE,s[p][0],"*"),ke().setValue(f+p*ke().PTR_SIZE,s[p][1],"*")}await ke()._OrtAppendExecutionProvider(e,o,d,f,u)!==0&&$e(`Can't append execution provider: ${a}.`)}},O1=async e=>{let t=ke(),r=0,n=[],i=e||{};bm(i);try{let a=$m(i.graphOptimizationLevel??"all"),s=xm(i.executionMode??"sequential"),o=typeof i.logId=="string"?Ht(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=i.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let f=typeof i.optimizedModelFilePath=="string"?Ht(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,d,f),r===0&&$e("Can't create session options."),i.executionProviders&&await Sm(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);Mi(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[p,h]of Object.entries(i.freeDimensionOverrides)){if(typeof p!="string")throw new Error(`free dimension override name must be a string: ${p}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let v=Ht(p,n);t._OrtAddFreeDimensionOverride(r,v,h)!==0&&$e(`Can't set a free dimension override: ${p} - ${h}.`)}return i.extra!==void 0&&lo(i.extra,"",new WeakSet,(p,h)=>{Mi(r,p,h,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&$e("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),fn,hr,hn,Mo,co,Pc,Bc,_d,ae=V(()=>{fn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},hr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},hn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Mo=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},co=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Pc=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Bc=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",_d=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Lc,N1=V(()=>{Ac(),Lc=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let d=u.byteLength;new Uint8Array(a,s,d).set(u),s+=d}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),km,Em,Tm,Cm,Uc,Im,he,br=V(()=>{ae(),km=["V","I","W","E","F"],Em=(e,t)=>{console.log(`[${km[e]},${new Date().toISOString()}]${t}`)},Uc=(e,t)=>{Tm=e,Cm=t},Im=(e,t)=>{let r=co(e),n=co(Tm);r>=n&&Em(r,typeof t=="function"?t():t)},he=(...e)=>{Cm&&Im(...e)}}),zm,fi,M,po,A1,R1,M1,oe=V(()=>{zm=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},fi=class{static calcShape(e,t,r=!1){let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(n<2||i<2)return;let o=zm.calcMatMulShape([e[n-2],e[n-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=n-o<0?1:e[n-o],d=i-o<0?1:t[i-o];if(u!==d&&u>1&&d>1)return;let f=Math.max(u,d);if(u&&d)s[a-o]=Math.max(u,d);else{if(f>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,n=t.length;if(r>n)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[n-i])return!1;return!0}},M=class Ds{static size(t){return Ds.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let n=t.length;if(n===0)return[];let i=new Array(n),a=n-1;for(;a>=0;){if(t[a]%r===0){i[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,r/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Ds.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Ds.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,n){let i=1;for(let a=r;a<n;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let n=new Array(r);n[r-1]=1,n[r-2]=t[r-1];for(let i=r-3;i>=0;--i)n[i]=n[i+1]*t[i+1];return n}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(n=>this.normalizeAxis(n,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(n=>t[n]):t.slice().reverse()}static padShape(t,r){let n=t.length;return t.map((i,a)=>i+r[a]+r[a+n])}static areEqual(t,r){return t.length!==r.length?!1:t.every((n,i)=>n===r[i])}},po=class Qi{static adjustPoolAttributes(t,r,n,i,a,s){if(!t&&n.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=n.length?n.push(r[o+2]):n[o]=r[o+2];for(let o=0;o<n.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<n.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<n.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<n.length;o++){if(n[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=n[o]||s[o+n.length]>=n[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,n,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Qi.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],n[u],i[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,n,i,a,s,o){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let u=[r[0],r[1]];return Qi.computeShapeHelper(t,r,u,n,i,a,s,o),u}static computeConvOutputShape(t,r,n,i,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Qi.computeShapeHelper(!1,t,u,n,i,a,s,o),u}static computeShapeHelper(t,r,n,i,a,s,o,u){if(t)for(let d=0;d<r.length-2;d++)n.push(1);else for(let d=0;d<r.length-2;d++)n.push(Qi.adjustPadAndReturnShape(r[d+2],i[d],a[d],s[d],o,d,d+r.length-2,u))}static adjustPadAndReturnShape(t,r,n,i,a,s,o,u){let d=n*(i-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,Math.floor((t-d)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(n!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+i-t;return a[s]=Math.floor(u==="SAME_LOWER"?(f+1)/2:f/2),a[o]=f-a[s],Math.floor((t+f-i)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+a[s]+a[o]-d)/r+1)}},A1=class{static getShapeOfGemmResult(e,t,r,n,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(n?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!fi.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},R1=-34028234663852886e22,M1=34028234663852886e22}),Wc,D1=V(()=>{ae(),Wc=(e,t)=>new(Mo(t))(e)}),Wu,$d,Vu,Om,Fu,Nm,qu,ju,Hu,Am,P1,nE=V(()=>{ae(),br(),Wu=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),$d=(e,t)=>{if(t==="int32")return e;let r=Wu.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Mo(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Vu=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Om=1,Fu=()=>Om++,Nm=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),qu=(e,t)=>{let r=Wu.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},ju=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return qu(this.dataType,this.tensorShape)}destroy(){he("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Vu(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Hu=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=Nm.get(t),!s||(a==null?void 0:a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);he("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==qu(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=$d(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else he("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?Vu(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Am=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Fu();return this.tensorTrackersById.set(e,new Hu(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){he("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){he("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=Fu(),s=new ju({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Hu(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[d,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){he("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let p=this.freeTensors.splice(d,1)[0];return p.sessionId=e,p}he("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new ju({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},P1=(...e)=>new Am(...e)}),Di,Rm,B1,iE=V(()=>{ae(),An(),D1(),nE(),br(),Di=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Rm=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},B1=class{constructor(e){this.tensorManager=P1(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Uc(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){he("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){he("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)he("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>Rm(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){he("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=Di.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){he("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=Di.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!ke().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");he("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Wc(r,t)}}registerMLTensor(e,t,r,n){let i=Di.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return he("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerMLConstant(e,t,r,n,i,a,s=!1){if(!a)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let u=a.get(o);if(!u)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>u.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=u.slice(t,t+r).buffer,f;switch(i.dataType){case"float32":f=new Float32Array(d);break;case"float16":f=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(d):new Uint16Array(d);break;case"int32":f=new Int32Array(d);break;case"uint32":f=new Uint32Array(d);break;case"int64":if(s){let p=$d(new Uint8Array(d),"int64");f=new Int32Array(p.buffer),i.dataType="int32"}else f=new BigInt64Array(d);break;case"uint64":f=new BigUint64Array(d);break;case"int8":f=new Int8Array(d);break;case"int4":case"uint4":case"uint8":f=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${i.dataType} in creating WebNN Constant from external data.`)}return he("verbose",()=>`[WebNN] registerMLConstant {dataType: ${i.dataType}, shape: ${i.shape}}} ${s?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),n.constant(i,f)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=Di.get(fn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),Vc=V(()=>{}),Gu,hs,ms,Mm,Dm,Ku,xd,Pm,L1,aE=V(()=>{br(),Vc(),Gu=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),hs=[],ms=e=>Math.ceil(Number(e)/16)*16,Mm=e=>{for(let t=0;t<hs.length;t++){let r=hs[t];if(e<=r)return r}return Math.ceil(e/16)*16},Dm=1,Ku=()=>Dm++,xd=async(e,t,r,n)=>{let i=ms(r),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(n){let u=n();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},Pm=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Gu)hs.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,n=t.byteOffset,i=t.byteLength,a=ms(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:a,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),u=o.getMappedRange();new Uint8Array(u).set(new Uint8Array(r,n,i)),o.unmap();let d=this.backend.device.createCommandEncoder();d.copyBufferToBuffer(o,0,s.gpuData.buffer,0,a),this.backend.device.queue.submit([d.finish()]),o.destroy(),he("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let n=this.storageCache.get(t);if(!n)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==n.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=ms(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,n.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let n;if(r){if(n=r[0],e===r[1])return he("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, buffer is the same, skip.`),n;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else n=Ku();return this.storageCache.set(n,{gpuData:{id:n,type:0,buffer:e},originalSize:t}),he("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, registered.`),n}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),he("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Mm(e),n,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?n=o.pop():n=this.backend.device.createBuffer({size:r,usage:t}):n=this.backend.device.createBuffer({size:r,usage:t})}else n=this.backend.device.createBuffer({size:r,usage:t});let s={id:Ku(),type:0,buffer:n};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),he("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return he("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await xd(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Gu.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(he("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},L1=(...e)=>new Pm(...e)}),Bm,_e,Pe=V(()=>{Bm=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},_e=e=>new Bm(e)}),hi,gs,qe,tt,ne,Ae,bd,Xn,Yr,te,Pi,B,X,U1,Fc,Lm,W1,le=V(()=>{ae(),oe(),hi=64,gs=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},qe=(e,t=1)=>{let r=gs(e,t);return typeof r=="string"?r:r[0]},tt=(e,t=1)=>{let r=gs(e,t);return typeof r=="string"?r:r[1]},ne=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:M.computeStrides(r)})}),t},Ae=e=>e%4===0?4:e%2===0?2:1,bd=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Xn=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Yr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,te=(e,t,r,n)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?n==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:n==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Pi=(e,t,r,n,i)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,d=gs(t,i),f=typeof d=="string"?d:d[1],p=typeof d=="string"?d:d[0],h={indices:u,value:f,storage:p,tensor:t},v=L=>typeof L=="string"?L:`${L}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},$=a?"uniforms.":"",E=`${$}${e}_shape`,y=`${$}${e}_strides`,m="";for(let L=0;L<s-1;L++)m+=`
    let dim${L} = current / ${te(y,L,s)};
    let rest${L} = current % ${te(y,L,s)};
    indices[${L}] = dim${L};
    current = rest${L};
    `;m+=`indices[${s-1}] = current;`;let x=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${m}
    return indices;
  }`,S=L=>(_.offsetToIndices=!0,s<2?L:`o2i_${e}(${L})`),T=[];if(s>=2)for(let L=s-1;L>=0;L--)T.push(`${te(y,L,s)} * (indices[${L}])`);let I=s<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${T.join("+")};
  }`,z=L=>(_.indicesToOffset=!0,s<2?L:`i2o_${e}(${L})`),b=(...L)=>s===0?"0u":`${h.indices}(${L.map(v).join(",")})`,N=(L,U)=>s<2?`${L}`:`${te(L,U,s)}`,A=(L,U,ie)=>s<2?`${L}=${ie};`:`${te(L,U,s)}=${ie};`,q={},j=(L,U)=>{_.broadcastedIndicesToOffset=!0;let ie=`${U.name}broadcastedIndicesTo${e}Offset`;if(ie in q)return`${ie}(${L})`;let re=[];for(let xe=s-1;xe>=0;xe--){let Xe=U.indicesGet("outputIndices",xe+U.rank-s);re.push(`${N(y,xe)} * (${Xe} % ${N(E,xe)})`)}return q[ie]=`fn ${ie}(outputIndices: ${U.type.indices}) -> u32 {
             return ${re.length>0?re.join("+"):"0u"};
           }`,`${ie}(${L})`},G=(L,U)=>(()=>{if(h.storage===h.value)return`${e}[${L}]=${U};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${L}]=vec2<u32>(u32(${U}), select(0u, 0xFFFFFFFFu, ${U} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${L}]=vec2<u32>(u32(${U}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${L}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${U}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),R=L=>(()=>{if(h.storage===h.value)return`${e}[${L}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${L}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${L}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${L}] & 0xFFu), bool(${e}[${L}] & 0xFF00u), bool(${e}[${L}] & 0xFF0000u), bool(${e}[${L}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),Q=s<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${f} {
    return ${R(`i2o_${e}(indices)`)};
  }`,K=s<2?"":(()=>{let L=o.map(ie=>`d${ie}: u32`).join(", "),U=o.map(ie=>`d${ie}`).join(", ");return`
  fn get_${e}(${L}) -> ${f} {
    return get_${e}ByIndices(${b(U)});
  }`})(),J=(...L)=>{if(L.length!==s)throw new Error(`indices length must be ${s}`);let U=L.map(v).join(",");return s===0?R("0u"):s===1?R(U[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${U})`)},W=L=>s<2?R(L):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${L})`),P=s<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${f}) {
    ${G(`i2o_${e}(indices)`,"value")}
  }`,Z=s<2?"":(()=>{let L=o.map(ie=>`d${ie}: u32`).join(", "),U=o.map(ie=>`d${ie}`).join(", ");return`
  fn set_${e}(${L}, value: ${f}) {
    set_${e}ByIndices(${b(U)}, value);
  }`})();return{impl:()=>{let L=[],U=!1;return _.offsetToIndices&&(L.push(x),U=!0),_.indicesToOffset&&(L.push(I),U=!0),_.broadcastedIndicesToOffset&&(Object.values(q).forEach(ie=>L.push(ie)),U=!0),_.set&&(L.push(Z),U=!0),_.setByIndices&&(L.push(P),U=!0),_.get&&(L.push(K),U=!0),_.getByIndices&&(L.push(Q),U=!0),!a&&U&&L.unshift(`const ${E} = ${h.indices}(${r.join(",")});`,`const ${y} = ${h.indices}(${M.computeStrides(r).join(",")});`),L.join(`
`)},type:h,offsetToIndices:S,indicesToOffset:z,broadcastedIndicesToOffset:j,indices:b,indicesGet:N,indicesSet:A,set:(...L)=>{if(L.length!==s+1)throw new Error(`indices length must be ${s}`);let U=L[s];if(typeof U!="string")throw new Error("value must be string");let ie=L.slice(0,s).map(v).join(",");return s===0?G("0u",U):s===1?G(ie[0],U):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${ie}, ${U})`)},setByOffset:G,setByIndices:(L,U)=>s<2?G(L,U):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${L}, ${U});`),get:J,getByOffset:R,getByIndices:W,usage:n,name:e,strides:y,shape:E,rank:s}},B=(e,t,r,n=1)=>Pi(e,t,r,"input",n),X=(e,t,r,n=1)=>Pi(e,t,r,"output",n),U1=(e,t,r)=>Pi(e,t,r,"atomicOutput",1),Fc=(e,t,r,n=1)=>Pi(e,t,r,"internal",n),Lm=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=hi){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],n=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||n>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*n>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*n}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${n})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",n=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${n}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:n}of this.uniforms)if(n&&n>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(n/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(n/4)}>`);else{let i=n==null||n===1?r:`vec${n}<${r}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},W1=(e,t)=>new Lm(e,t)}),Um,Qu,Wm,Vm,Fm,qm,St,V1,F1,en=V(()=>{ae(),oe(),Pe(),le(),Um=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Qu=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Wm=(e,t)=>M.sortBasedOnPerm(e,Qu(e.length,t)),Vm=(e,t,r,n)=>{let i=`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},Fm=(e,t)=>{let r=[],n=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&n.push(t[i]);return{newShape:r,newPerm:n}},qm=(e,t)=>{let r=0;for(let n=0;n<e.length;++n)if(t[e[n]]!==1){if(e[n]<r)return!1;r=e[n]}return!0},St=(e,t)=>{let r=e.dataType,n=e.dims.length,i=Qu(n,t),a=Wm(e.dims,i),s=e.dims,o=a,u=n<2||qm(i,e.dims),d;if(u)return d=_=>{let $=B("input",r,s,4),E=X("output",r,o,4);return`
  ${_.registerUniform("output_size","u32").declareVariables($,E)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=M.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:d};let{newShape:f,newPerm:p}=Fm(e.dims,i),h=M.areEqual(p,[2,3,1]),v=M.areEqual(p,[3,1,2]);if(f.length===2||h||v){s=h?[f[0],f[1]*f[2]]:v?[f[0]*f[1],f[2]]:f,o=[s[1],s[0]];let _=16;return d=$=>{let E=B("a",r,s.length),y=X("output",r,o.length);return`
  ${$.registerUniform("output_size","u32").declareVariables(E,y)}
  var<workgroup> tile : array<array<${y.type.value}, ${_+1}>, ${_}>;
  ${$.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${E.getByIndices(`${E.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${y.setByIndices(`${y.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=M.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/_),y:Math.ceil(o[0]/_)},programUniforms:[{type:12,data:$},...ne(s,o)]}},getShaderSource:d}}return d=_=>{let $=B("a",r,s.length),E=X("output",r,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables($,E)}

  ${Vm(i,n,$,E)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${E.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${E.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=M.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ne(s,o)]}},getShaderSource:d}},V1=(e,t)=>{Um(e.inputs,t.perm),e.compute(St(e.inputs[0],t.perm))},F1=e=>_e({perm:e.perm})}),jm,Hm,Gm,Km,Qm,Ym,Zm,Xm,Jm,eg,Bt,q1,j1,H1,G1,K1,Q1,Y1,Z1,X1,J1,sE=V(()=>{ae(),oe(),le(),qc(),en(),jm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Hm={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Gm={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Km={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Qm=(e,t)=>{let r=[];for(let n=t-e;n<t;++n)r.push(n);return r},Ym=(e,t)=>{let r=[],n=e.length;for(let a=0;a<n;a++)t.indexOf(a)===-1&&r.push(e[a]);let i=t.map(a=>e[a]);return[r,i]},Zm=(e,t)=>{let r=e.length+t.length,n=[],i=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?n.push(e[i++]):n.push(1);return n},Xm=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Jm=(e,t)=>{let r=[];if(!Xm(e,t)){for(let n=0;n<t;++n)e.indexOf(n)===-1&&r.push(n);e.forEach(n=>r.push(n))}return r},eg=(e,t,r,n,i,a,s)=>{let o=r[0].dims,u=M.size(a),d=M.size(s),f=B("_A",r[0].dataType,o),p=X("output",i,a),h=64;u===1&&(h=256);let v=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,_=$=>`
        ${$.registerUniform("reduceSize","u32").declareVariables(f,p)}
        ${v}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${$.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Gm[n]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${jm[n]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Hm[n]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${p.setByOffset("outputIndex",`${n==="mean"?`${p.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${p.type.storage}(${Km[n]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},Bt=(e,t,r,n)=>{let i=e.inputs.length===1?r:Sd(e.inputs,r),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((v,_)=>_));let s=M.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],d=Jm(o,e.inputs[0].dims.length);d.length>0&&(u=e.compute(St(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=Qm(o.length,u.dims.length));let[f,p]=Ym(u.dims,o),h=f;i.keepDims&&(h=Zm(f,s)),e.compute(eg(t,i.cacheKey,[u],n,e.inputs[0].dataType,h,p),{inputs:[u]})},q1=(e,t)=>{Bt(e,"ReduceMeanShared",t,"mean")},j1=(e,t)=>{Bt(e,"ReduceL1Shared",t,"l1")},H1=(e,t)=>{Bt(e,"ReduceL2Shared",t,"l2")},G1=(e,t)=>{Bt(e,"ReduceLogSumExpShared",t,"logSumExp")},K1=(e,t)=>{Bt(e,"ReduceMaxShared",t,"max")},Q1=(e,t)=>{Bt(e,"ReduceMinShared",t,"min")},Y1=(e,t)=>{Bt(e,"ReduceProdShared",t,"prod")},Z1=(e,t)=>{Bt(e,"ReduceSumShared",t,"sum")},X1=(e,t)=>{Bt(e,"ReduceSumSquareShared",t,"sumSquare")},J1=(e,t)=>{Bt(e,"ReduceLogSumShared",t,"logSum")}}),Lt,tg,fo,Sd,Ut,rg,ng,ig,ag,sg,og,ug,lg,dg,cg,Wt,e_,t_,r_,n_,i_,a_,s_,o_,u_,l_,qc=V(()=>{ae(),oe(),Pe(),le(),sE(),Lt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},tg=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],fo=(e,t,r,n,i,a,s=!1,o=!1)=>{let u=[],d=r[0].dims,f=d.length,p=M.normalizeAxes(i,f),h=!o&&p.length===0;d.forEach(($,E)=>{h||p.indexOf(E)>=0?s&&u.push(1):u.push($)});let v=u.length,_=M.size(u);return{name:e,shaderCache:t,getShaderSource:$=>{let E=[],y=B("_A",r[0].dataType,f),m=X("output",a,v),x=n(y,m,p),S=x[2];for(let T=0,I=0;T<f;T++)h||p.indexOf(T)>=0?(s&&I++,S=`for(var j${T}: u32 = 0; j${T} < ${d[T]}; j${T}++) {
                  ${x[2].includes("last_index")?`let last_index = j${T};`:""}
                  ${y.indicesSet("input_indices",T,`j${T}`)}
                  ${S}
                }`):(E.push(`${y.indicesSet("input_indices",T,m.indicesGet("output_indices",I))};`),I++);return`

        ${$.registerUniform("output_size","u32").declareVariables(y,m)}

        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${y.type.indices};
          let output_indices = ${m.offsetToIndices("global_idx")};

          ${E.join(`
`)}
          ${x[0]}       // init ops for reduce max/min
          ${x[1]}
          ${S}
          ${x[3]}
          ${x.length===4?m.setByOffset("global_idx","value"):x.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ne(d,u)]})}},Sd=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),_e({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ut=(e,t,r,n)=>{let i=e.inputs,a=i.length===1?r:Sd(i,r);e.compute(fo(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?tg:n,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},rg=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceLogSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},ng=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceL1",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},ig=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceL2",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},ag=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceLogSumExp",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},sg=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceMax",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},og=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceMean",t,(r,n,i)=>{let a=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${n.type.value}(sum / ${a});`]})},ug=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceMin",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},lg=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceProd",t,(r,n)=>[`var value = ${n.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},dg=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},cg=(e,t)=>{Lt(e.inputs),Ut(e,"ReduceSumSquare",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Wt=(e,t,r)=>{if(t.length===0)return r;let n=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?n*=e[a]:i*=e[a];return i<32&&n>1024},e_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?og(e,t):q1(e,t)},t_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ng(e,t):j1(e,t)},r_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ig(e,t):H1(e,t)},n_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ag(e,t):G1(e,t)},i_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sg(e,t):K1(e,t)},a_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ug(e,t):Q1(e,t)},s_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lg(e,t):Y1(e,t)},o_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dg(e,t):Z1(e,t)},u_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cg(e,t):X1(e,t)},l_=(e,t)=>{Wt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?rg(e,t):J1(e,t)}}),Yu,d_,c_,kd,oE=V(()=>{ae(),Pe(),qc(),Yu=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},d_=(e,t)=>{Yu(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(fo("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},c_=(e,t)=>{Yu(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(fo("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},kd=e=>_e(e)}),pg,ys,fg,hg,mg,Ca,gg,p_,jc=V(()=>{ae(),oe(),Vc(),le(),pg=(e,t)=>{let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],d=r.dims[1],f=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(n.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(n.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==n.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let p=i.dims[0]/3,h=p,v=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let x of t.qkvHiddenSizes)if(x%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");p=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],v=t.qkvHiddenSizes[2]}let _=d;if(p!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==p+h+v)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let $=0;if(s){if(h!==v)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||($=s.dims[3])}let E=_+$,y=-1,m=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==E)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:$,kvSequenceLength:_,totalSequenceLength:E,maxSequenceLength:y,inputHiddenSize:f,hiddenSize:p,vHiddenSize:v,headSize:Math.floor(p/t.numHeads),vHeadSize:Math.floor(v/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},ys=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,fg=(e,t,r,n,i,a,s,o)=>{let u=Ae(s?1:a),d=64,f=a/u;f<d&&(d=32);let p=Math.ceil(a/u/d),h=[{type:12,data:t},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:f},{type:12,data:p}],v=qe(e.dataType,u),_=tt(1,u),$=["type"];s&&$.push("type"),o&&$.push("type");let E=y=>{let m=X("x",e.dataType,e.dims,u),x=[m],S=s?B("seq_lens",s.dataType,s.dims):void 0;S&&x.push(S);let T=o?B("total_sequence_length_input",o.dataType,o.dims):void 0;T&&x.push(T);let I=tt(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${y.registerUniforms(z).declareVariables(...x)}
  ${y.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${ys(S,T,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${m.type.value}(${I}(1.0) / ${I}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${m.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${m.type.value}(${I}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${v};${u}`,inputDependencies:$},getShaderSource:E,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:h})}},hg=(e,t,r,n,i,a,s,o,u)=>{let d=s+a.kvSequenceLength,f=[a.batchSize,a.numHeads,a.sequenceLength,d],p=e>1&&n,h=a.kvNumHeads?a.kvNumHeads:a.numHeads,v=p?[a.batchSize,h,d,a.headSize]:void 0,_=a.nReps?a.nReps:1,$=a.scale===0?1/Math.sqrt(a.headSize):a.scale,E=Ae(a.headSize),y=a.headSize/E,m=12,x={x:Math.ceil(d/m),y:Math.ceil(a.sequenceLength/m),z:a.batchSize*a.numHeads},S=[{type:12,data:a.sequenceLength},{type:12,data:y},{type:12,data:d},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:$},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:_}],T=p&&n&&M.size(n.dims)>0,I=["type","type"];T&&I.push("type"),i&&I.push("type"),o&&I.push("type"),u&&I.push("type");let z=[{dims:f,dataType:t.dataType,gpuDataType:0}];p&&z.push({dims:v,dataType:t.dataType,gpuDataType:0});let b=N=>{let A=B("q",t.dataType,t.dims,E),q=B("key",r.dataType,r.dims,E),j=[A,q];if(T){let P=B("past_key",n.dataType,n.dims,E);j.push(P)}i&&j.push(B("attention_bias",i.dataType,i.dims));let G=o?B("seq_lens",o.dataType,o.dims):void 0;G&&j.push(G);let R=u?B("total_sequence_length_input",u.dataType,u.dims):void 0;R&&j.push(R);let Q=X("output",t.dataType,f),K=[Q];p&&K.push(X("present_key",t.dataType,v,E));let J=tt(1,E),W=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${m}u;

  var<workgroup> tileQ: array<${A.type.storage}, ${m*m}>;
  var<workgroup> tileK: array<${A.type.storage}, ${m*m}>;
  ${N.registerUniforms(W).declareVariables(...j,...K)}
  ${N.mainStart([m,m,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${ys(G,R,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${T&&p?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${p?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${J}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${T&&p?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${p?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${J}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(E){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${E}`)}})()};
        output[outputIdx] = ${Q.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${E};${i!==void 0};${n!==void 0};${e}`,inputDependencies:I},getRunData:()=>({outputs:z,dispatchGroup:x,programUniforms:S}),getShaderSource:b}},mg=(e,t,r,n,i,a,s=void 0,o=void 0)=>{let u=a+i.kvSequenceLength,d=i.nReps?i.nReps:1,f=i.vHiddenSize*d,p=e>1&&n,h=i.kvNumHeads?i.kvNumHeads:i.numHeads,v=p?[i.batchSize,h,u,i.headSize]:void 0,_=[i.batchSize,i.sequenceLength,f],$=12,E={x:Math.ceil(i.vHeadSize/$),y:Math.ceil(i.sequenceLength/$),z:i.batchSize*i.numHeads},y=[{type:12,data:i.sequenceLength},{type:12,data:u},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:f},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:d}],m=p&&n&&M.size(n.dims)>0,x=["type","type"];m&&x.push("type"),s&&x.push("type"),o&&x.push("type");let S=[{dims:_,dataType:t.dataType,gpuDataType:0}];p&&S.push({dims:v,dataType:t.dataType,gpuDataType:0});let T=I=>{let z=B("probs",t.dataType,t.dims),b=B("v",r.dataType,r.dims),N=[z,b];m&&N.push(B("past_value",n.dataType,n.dims));let A=s?B("seq_lens",s.dataType,s.dims):void 0;s&&N.push(A);let q=o?B("total_sequence_length_input",o.dataType,o.dims):void 0;o&&N.push(q);let j=[X("output",t.dataType,_)];p&&j.push(X("present_value",t.dataType,v));let G=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;
  var<workgroup> tileQ: array<${z.type.value}, ${$*$}>;
  var<workgroup> tileV: array<${z.type.value}, ${$*$}>;
  ${I.registerUniforms(G).declareVariables(...N,...j)}
  ${I.mainStart([$,$,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${ys(A,q,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${m&&p?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${p?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${m&&p?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${p?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${n!==void 0};${e}`,inputDependencies:x},getRunData:()=>({outputs:S,dispatchGroup:E,programUniforms:y}),getShaderSource:T}},Ca=(e,t,r,n,i,a,s,o,u,d,f=void 0,p=void 0)=>{let h=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),v=h>1?d.pastSequenceLength:0,_=v+d.kvSequenceLength,$=u&&M.size(u.dims)>0?u:void 0,E=[t,r];h>1&&s&&M.size(s.dims)>0&&E.push(s),$&&E.push($),f&&E.push(f),p&&E.push(p);let y=e.compute(hg(h,t,r,s,$,d,v,f,p),{inputs:E,outputs:h>1?[-1,1]:[-1]})[0];e.compute(fg(y,d.batchSize,d.numHeads,v,d.sequenceLength,_,f,p),{inputs:f&&p?[y,f,p]:[y],outputs:[]});let m=[y,n];h>1&&o&&M.size(o.dims)>0&&m.push(o),f&&m.push(f),p&&m.push(p),e.compute(mg(h,y,n,o,d,v,f,p),{inputs:m,outputs:h>1?[0,2]:[0]})},gg=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],n=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=p=>{let h=X("output_q",u[0].dataType,r),v=X("output_k",u[0].dataType,r),_=X("output_v",u[0].dataType,r),$=B("input",u[0].dataType,u[0].dims),E=B("weight",u[1].dataType,u[1].dims),y=B("bias",u[2].dataType,u[2].dims),m=$.type.storage,x=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${m}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${m}, ${s*s}>;
  var<workgroup> tileWeightK: array<${m}, ${s*s}>;
  var<workgroup> tileWeightV: array<${m}, ${s*s}>;
  ${p.registerUniforms(x).declareVariables($,E,y,h,v,_)}
  ${p.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${m}(0);
    var valueK = ${m}(0);
    var valueV = ${m}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:f},{inputs:u,outputs:[-1,-1,-1]})},p_=(e,t)=>{let r=pg(e.inputs,t),[n,i,a]=gg(e,r);return Ca(e,n,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),yg,vg,wg,f_,uE=V(()=>{Mt(),ae(),oe(),Pe(),le(),yg=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(n,i,a)=>{let s=i.length;if(s!==n.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,u)=>{if(o!==n[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let n=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,n,"Invalid input scale"),r(e[2].dims,n,"Invalid input B"),r(e[3].dims,n,"Invalid input mean"),r(e[4].dims,n,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},vg=(e,t)=>{let{epsilon:r,spatial:n,format:i}=t,a=e[0].dims,s=n?Ae(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,u=M.size(a)/s,d=n,f=d?a.length:a,p=B("x",e[0].dataType,e[0].dims,s),h=B("scale",e[1].dataType,e[1].dims,o),v=B("bias",e[2].dataType,e[2].dims,o),_=B("inputMean",e[3].dataType,e[3].dims,o),$=B("inputVar",e[4].dataType,e[4].dims,o),E=X("y",e[0].dataType,f,s),y=()=>{let x="";if(n)x=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")x=`
            ${E.indicesSet("outputIndices","0","0")}
            let cOffset = ${E.indicesToOffset("outputIndices")};`;else{x=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let S=1;S<h.rank;S++)x+=`cIndices[${S}] = outputIndices[${S}];`;x+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return x},m=x=>`
  const epsilon = ${r};
  ${x.registerUniform("outputSize","u32").declareVariables(p,h,v,_,$,E)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${E.offsetToIndices(`global_idx * ${s}`)};
    ${y()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${v.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${$.getByOffset("cOffset")};
    let x = ${p.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${E.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${n}_${s}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:m,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...ne(a)]:[{type:12,data:u}]})}},wg=e=>_e(e),f_=(e,t)=>{let{inputs:r,outputCount:n}=e,i=wg({...t,outputCount:n});if(Ce.webgpu.validateInputContent&&yg(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(vg(r,i))}}),_g,$g,h_,lE=V(()=>{oe(),le(),_g=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},$g=e=>{let t=e[0].dims,r=e[0].dims[2],n=M.size(t)/4,i=e[0].dataType,a=B("input",i,t,4),s=B("bias",i,[r],4),o=B("residual",i,t,4),u=X("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(a,s,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},h_=e=>{_g(e.inputs),e.compute($g(e.inputs))}}),xg,ye,m_,g_,y_,v_,w_,__,$_,x_,b_,bg,S_,k_,E_,T_,Yi,C_,Ps,I_,z_,O_,N_,A_,R_,M_,D_,P_,B_,L_,U_,W_,V_,F_,q_,Zu,j_,Ed,Td,H_,G_,K_,Sg,kg,Q_,Hc=V(()=>{ae(),oe(),Pe(),le(),xg=(e,t,r,n,i,a,s)=>{let o=Math.ceil(t/4),u="";typeof i=="string"?u=`${i}(a)`:u=i("a");let d=B("inputData",r,[o],4),f=X("outputData",n,[o],4),p=[{name:"vec_size",type:"u32"}];return s&&p.push(...s),`
      ${e.registerUniforms(p).declareVariables(d,f)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",u)}
  }`},ye=(e,t,r,n,i,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(M.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:d=>xg(d,M.size(e.dims),e.dataType,a,r,n,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(M.size(d[0].dims)/64/4)},programUniforms:u})}},m_=e=>{e.compute(ye(e.inputs[0],"Abs","abs"))},g_=e=>{e.compute(ye(e.inputs[0],"Acos","acos"))},y_=e=>{e.compute(ye(e.inputs[0],"Acosh","acosh"))},v_=e=>{e.compute(ye(e.inputs[0],"Asin","asin"))},w_=e=>{e.compute(ye(e.inputs[0],"Asinh","asinh"))},__=e=>{e.compute(ye(e.inputs[0],"Atan","atan"))},$_=e=>{e.compute(ye(e.inputs[0],"Atanh","atanh"))},x_=e=>_e(e),b_=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(ye(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},bg=e=>{let t,r,n=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=n?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=n?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return _e({min:t,max:r})},S_=(e,t)=>{let r=t||bg(e.inputs),n=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${n}>(uniforms.min), vec4<${n}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:n},{name:"max",type:n}]),{inputs:[0]})},k_=e=>{e.compute(ye(e.inputs[0],"Ceil","ceil"))},E_=e=>{e.compute(ye(e.inputs[0],"Cos","cos"))},T_=e=>{e.compute(ye(e.inputs[0],"Cosh","cosh"))},Yi=e=>_e(e),C_=(e,t)=>{let r=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"Elu",n=>`elu_vf32(${n})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Ps=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,I_=e=>{let t=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Ps(t)))},z_=e=>{e.compute(ye(e.inputs[0],"Exp","exp"))},O_=e=>{e.compute(ye(e.inputs[0],"Floor","floor"))},N_=e=>{let t=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Ps(t)))},A_=(e,t)=>{let r=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"LeakyRelu",n=>`select(leaky_relu_alpha_ * ${n}, ${n}, ${n} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},R_=e=>{e.compute(ye(e.inputs[0],"Not",t=>`!${t}`))},M_=e=>{e.compute(ye(e.inputs[0],"Neg",t=>`-${t}`))},D_=e=>{e.compute(ye(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},P_=e=>{let t=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},B_=e=>{e.compute(ye(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},L_=e=>_e(e),U_=(e,t)=>{let r=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"HardSigmoid",n=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${n} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},W_=e=>{e.compute(ye(e.inputs[0],"Sin","sin"))},V_=e=>{e.compute(ye(e.inputs[0],"Sinh","sinh"))},F_=e=>{e.compute(ye(e.inputs[0],"Sqrt","sqrt"))},q_=e=>{e.compute(ye(e.inputs[0],"Tan","tan"))},Zu=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,j_=e=>{e.compute(ye(e.inputs[0],"Tanh",Zu))},Ed=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Zu("v")};
}
`,Td=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,H_=e=>{let t=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"FastGelu",Td,Ed(t),void 0,e.inputs[0].dataType))},G_=(e,t)=>{let r=tt(e.inputs[0].dataType);return e.compute(ye(e.inputs[0],"ThresholdedRelu",n=>`select(vec4<${r}>(0.0), ${n}, ${n} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},K_=e=>{e.compute(ye(e.inputs[0],"Log","log"))},Sg=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,kg=e=>`quick_gelu_impl(${e})`,Q_=(e,t)=>{let r=tt(e.inputs[0].dataType);e.compute(ye(e.inputs[0],"QuickGelu",kg,Sg(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Eg,Tg,Y_,dE=V(()=>{oe(),le(),Hc(),Eg=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Tg=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=B("input",e[0].dataType,e[0].dims,4),n=B("bias",e[0].dataType,[e[0].dims[2]],4),i=X("output",e[0].dataType,t,4),a=M.size(t)/4,s=qe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,n,i)}

  ${Ps(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Y_=e=>{Eg(e.inputs),e.compute(Tg(e.inputs))}}),Cg,Ig,Vt,Z_,X_,J_,e$,t$,r$,n$,i$,a$,s$,cE=V(()=>{ae(),oe(),le(),Cg=(e,t,r,n,i,a,s,o,u,d,f,p)=>{let h,v;typeof o=="string"?h=v=(m,x)=>`${o}((${m}),(${x}))`:typeof o=="function"?h=v=o:(h=o.scalar,v=o.vector);let _=X("outputData",f,n.length,4),$=B("aData",u,t.length,4),E=B("bData",d,r.length,4),y;if(i)if(a){let m=M.size(t)===1,x=M.size(r)===1,S=t.length>0&&t[t.length-1]%4===0,T=r.length>0&&r[r.length-1]%4===0;m||x?y=_.setByOffset("global_idx",v(m?`${$.type.value}(${$.getByOffset("0")}.x)`:$.getByOffset("global_idx"),x?`${E.type.value}(${E.getByOffset("0")}.x)`:E.getByOffset("global_idx"))):y=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${$.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${E.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",v(s||S?$.getByOffset("offsetA / 4u"):`${$.type.value}(${$.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||T?E.getByOffset("offsetB / 4u"):`${E.type.value}(${E.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else y=_.setByOffset("global_idx",v($.getByOffset("global_idx"),E.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let m=(x,S,T="")=>{let I=`aData[indexA${S}][componentA${S}]`,z=`bData[indexB${S}][componentB${S}]`;return`
            let outputIndices${S} = ${_.offsetToIndices(`global_idx * 4u + ${S}u`)};
            let offsetA${S} = ${$.broadcastedIndicesToOffset(`outputIndices${S}`,_)};
            let offsetB${S} = ${E.broadcastedIndicesToOffset(`outputIndices${S}`,_)};
            let indexA${S} = offsetA${S} / 4u;
            let indexB${S} = offsetB${S} / 4u;
            let componentA${S} = offsetA${S} % 4u;
            let componentB${S} = offsetB${S} % 4u;
            ${x}[${S}] = ${T}(${h(I,z)});
          `};f===9?y=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:y=`
            ${m("outputData[global_idx]",0)}
            ${m("outputData[global_idx]",1)}
            ${m("outputData[global_idx]",2)}
            ${m("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables($,E,_)}

        ${p??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${y}
      }`},Ig=(e,t,r,n,i,a,s=r.dataType)=>{let o=r.dims.map(Number),u=n.dims.map(Number),d=!M.areEqual(o,u),f=o,p=M.size(o),h=!1,v=!1,_=[d];if(d){let $=fi.calcShape(o,u,!1);if(!$)throw new Error("Can't perform binary op on the given tensors");f=$.slice(),p=M.size(f);let E=M.size(o)===1,y=M.size(u)===1,m=o.length>0&&o[o.length-1]%4===0,x=u.length>0&&u[u.length-1]%4===0;_.push(E),_.push(y),_.push(m),_.push(x);let S=1;for(let T=1;T<f.length;T++){let I=o[o.length-T],z=u[u.length-T];if(I===z)S*=I;else break}S%4===0?(v=!0,h=!0):(E||y||m||x)&&(h=!0)}else h=!0;return _.push(h),{name:e,shaderCache:{hint:t+_.map($=>$.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:$=>Cg($,o,u,f,h,d,v,i,r.dataType,n.dataType,s,a),getRunData:()=>({outputs:[{dims:f,dataType:s}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:Math.ceil(M.size(f)/4)},...ne(o,u,f)]})}},Vt=(e,t,r,n,i,a)=>{e.compute(Ig(t,i??"",e.inputs[0],e.inputs[1],r,n,a))},Z_=e=>{Vt(e,"Add",(t,r)=>`${t}+${r}`)},X_=e=>{Vt(e,"Div",(t,r)=>`${t}/${r}`)},J_=e=>{Vt(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},e$=e=>{Vt(e,"Mul",(t,r)=>`${t}*${r}`)},t$=e=>{let t=B("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Vt(e,"Pow",{scalar:(r,n)=>`pow_custom(${r},${n})`,vector:(r,n)=>`pow_vector_custom(${r},${n})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},r$=e=>{Vt(e,"Sub",(t,r)=>`${t}-${r}`)},n$=e=>{Vt(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},i$=e=>{Vt(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},a$=e=>{Vt(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},s$=e=>{Vt(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),zg,Og,Ng,Ag,o$,u$,pE=V(()=>{ae(),oe(),Pe(),le(),zg=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,n=e[r],i=n.dataType,a=n.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,d)=>{if(d!==t&&u!==n.dims[d])throw new Error("non concat dimensions must match")})}})},Og=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Ng=(e,t)=>{let r=e.length,n=[];for(let i=0;i<r;++i){let a=t.setByOffset("global_idx",e[i].getByIndices("indices"));r===1?n.push(a):i===0?n.push(`if (inputIndex == ${i}u) { ${a} }`):i===r-1?n.push(`else { ${a} }`):n.push(`else if (inputIndex == ${i}) { ${a} }`)}return n.join(`
`)},Ag=(e,t,r,n)=>{let i=M.size(r),a=new Array(e.length),s=new Array(e.length),o=0,u=[],d=[],f=[{type:12,data:i}];for(let $=0;$<e.length;++$)o+=e[$].dims[t],a[$]=o,d.push(e[$].dims.length),s[$]=B(`input${$}`,n,d[$]),u.push("rank"),f.push({type:12,data:a[$]});for(let $=0;$<e.length;++$)f.push(...ne(e[$].dims));f.push(...ne(r));let p=X("output",n,r.length),h=p.indicesGet("indices",t),v=Array.from(Array(a.length).keys()).map($=>`uniforms.sizeInConcatAxis${$}`).join(","),_=$=>`

  ${(()=>{$.registerUniform("outputSize","u32");for(let E=0;E<e.length;E++)$.registerUniform(`sizeInConcatAxis${E}`,"u32");return $.declareVariables(...s,p)})()}

  ${Og(a.length,v)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${p.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${h});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${a.length}u>(${v});
      ${h} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Ng(s,p)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:n}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}),getShaderSource:_}},o$=(e,t)=>{let r=e.inputs,n=r[0].dims,i=M.normalizeAxis(t.axis,n.length);zg(r,i);let a=n.slice();a[i]=r.reduce((o,u)=>o+(u.dims.length>i?u.dims[i]:0),0);let s=r.filter(o=>M.size(o.dims)>0);e.compute(Ag(s,i,a,r[0].dataType),{inputs:s})},u$=e=>_e({axis:e.axis})}),Cn,In,zn,Gc,Rn=V(()=>{ae(),oe(),Cn=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},In=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},zn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Gc=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,n]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:n}}else if(t==="Clip"){let[r,n]=(e==null?void 0:e.activation_params)||[R1,M1];return{activation:t,clipMax:n,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),He,l$,Kc=V(()=>{He=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},l$=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),d$,fE=V(()=>{d$=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),oa,Qc,Yc=V(()=>{ae(),oe(),le(),Rn(),oa=(e,t,r,n,i)=>{let a=n-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${te(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,te(i,o+a,n))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Qc=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],d=o[o.length-1],f=s[s.length-1],p=Ae(d),h=Ae(f),v=Ae(u),_=M.size(r)/p/v,$=e.length>2,E=n?n.slice(0,-2):r.slice(0,-2),y=[M.size(E),u,d],m=[{type:12,data:_},{type:12,data:u},{type:12,data:d},{type:12,data:f}];In(t,m),m.push(...ne(E,s,o)),$&&m.push(...ne(e[2].dims)),m.push(...ne(y));let x=S=>{let T=Fc("batch_dims",e[0].dataType,E.length),I=B("a",e[0].dataType,s.length,h),z=B("b",e[1].dataType,o.length,p),b=X("output",e[0].dataType,y.length,p),N=qe(b.type.tensor),A=Cn(t,b.type.value,N),q=[I,z],j="";if($){let Q=i?p:1;q.push(B("bias",e[2].dataType,e[2].dims.length,Q)),j=`${i?`value += bias[col / ${Q}];`:`value += ${b.type.value}(bias[row + i]);`}`}let G=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];zn(t,G);let R=()=>{let Q=`var a_data: ${I.type.value};`;for(let K=0;K<h;K++)Q+=`
              let b_data${K} = b[(b_offset + (k + ${K}) * uniforms.N + col) / ${p}];`;for(let K=0;K<v;K++){Q+=`a_data = a[(a_offset + (row + ${K}) * uniforms.K + k) / ${h}];`;for(let J=0;J<h;J++)Q+=`
            values[${K}] = fma(${z.type.value}(a_data${h===1?"":`[${J}]`}), b_data${J}, values[${K}]);
`}return Q};return`
  ${S.registerUniforms(G).registerInternalVariables(T).declareVariables(...q,b)}
  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${p})) * ${p};
    var index1 = global_idx / (uniforms.N / ${p});
    let stride1 = uniforms.M / ${v};
    let row = (index1 % stride1) * ${v};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${T.offsetToIndices("batch")};`}

    var a_indices: ${I.type.indices};
    ${oa("a_indices",I,I.rank-2,T.rank,"batch_indices")}
    ${I.indicesSet("a_indices",I.rank-2,0)}
    ${I.indicesSet("a_indices",I.rank-1,0)}
    let a_offset = ${I.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${oa("b_indices",z,z.rank-2,T.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${b.type.value}, ${v}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${R()}
    }
    for (var i = 0u; i < ${v}u; i++) {
      var value = values[i];
      ${j}
      ${A}
      let cur_indices = ${b.type.indices}(batch, row + i, col);
      let offset = ${b.indicesToOffset("cur_indices")};
      ${b.setByOffset(`offset / ${p}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${p};${h};${v};${i}`,inputDependencies:$?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:m}),getShaderSource:x}}}),Rg,Mg,Cd,Xu,Dg,Id,Pg,ho,Zc=V(()=>{ae(),oe(),le(),Rn(),Yc(),Kc(),Rg=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Mg=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Cd=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],d=t[0]*e[0],f=i?u:a,p=i?a:u,h=f/t[0],v=a/t[1];if(!((i&&h===4&&e[1]===4||!i&&(h===3||h===4))&&f%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${r}>, ${f/h}>, ${p}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${v};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Rg(i,n)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${n?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Mg(i,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Xu=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Dg=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Id=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32,u=!1)=>{let d=e[1]*t[1],f=e[0]*t[0],p=i?d:a,h=i?a:d;if(!(h%t[1]===0&&p%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let v=h/t[1],_=p/t[0],$=a/t[1],E=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          ${Xu(i,n)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${n?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${v};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${$};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Xu(i,n)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${$}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${n?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Dg(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${p}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${E}
  }
`},Pg=(e,t,r,n,i=!1)=>{let[a,s,o,u]=n,d=qe(n[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${He(e,d)} {
      var value = ${He(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${oa("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${He(e,d)} {
      var value = ${He(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${oa("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${He(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${He(e,d)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},ho=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),d=o.slice(0,-2),f=n?n.slice(0,-2):r.slice(0,-2),p=M.size(f),h=s[s.length-2],v=s[s.length-1],_=o[o.length-1],$=v%4===0&&_%4===0,E=h<=8?[4,1,1]:[4,4,1],y=[8,8,1],m=[Math.ceil(_/y[0]/E[0]),Math.ceil(h/y[1]/E[1]),Math.ceil(p/y[2]/E[2])],x=$?4:1,S=[...u,h,v/x],T=S.length,I=[...d,v,_/x],z=I.length,b=[p,h,_/x],N=[{type:6,data:h},{type:6,data:_},{type:6,data:v}];In(t,N),N.push(...ne(f,S,I));let A=["rank","rank"],q=e.length>2;q&&(N.push(...ne(e[2].dims)),A.push("rank")),N.push(...ne(b));let j=G=>{let R=f.length,Q=Fc("batchDims",e[0].dataType,R,1),K=qe(e[0].dataType),J=B("a",e[0].dataType,T,x),W=B("b",e[1].dataType,z,x),P=X("result",e[0].dataType,b.length,x),Z=[J,W];if(q){let xe=i?x:1;Z.push(B("bias",e[2].dataType,e[2].dims.length,xe))}let L=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];zn(t,L);let U=qe(P.type.tensor),ie=Cn(t,P.type.value,U),re=Pg(x,q,ie,[Q,J,W,P],i);return`
  ${G.registerUniforms(L).registerInternalVariables(Q).declareVariables(...Z,P)}
  ${re}
  ${$?Cd(E,y,K,Q):Id(E,y,K,Q)}
                   `};return{name:"MatMul",shaderCache:{hint:`${E};${t.activation};${$};${i}`,inputDependencies:A},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:N}),getShaderSource:j}}}),Bg,c$,hE=V(()=>{ae(),br(),le(),Rn(),Kc(),fE(),Zc(),Bg=(e,t,r,n,i=!1,a,s=4,o=4,u=4,d="f32")=>{let f=N=>{switch(N){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${N} is not supported.`)}},p=N=>{switch(N){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${N} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,v=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",$=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",E=e?"row":"col",y=e?"col":"row",m=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${E} / outWidth;
    let outCol = ${E} % outWidth;

    let WRow = ${y} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${y} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${y} % inChannels;
    var resData = ${He(s,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${$}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(s)}
    }
    return resData;`,x=e?t&&n?`
    let col = colIn * ${s};
    ${m}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${m}
    }
    return ${He(s,d)}(0.0);`:n&&r?`
    let col = colIn * ${s};
    ${m}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m}
    }
    return ${He(s,d)}(0.0);`,S=e?n&&r?p(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${p(o)}
    }
    return ${He(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${p(o)}
    }
    return ${He(o,d)}(0.0);`,T=He(u,d),I=He(e?s:o,d),z=He(e?o:s,d),b=Cn(a,T,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${I} {
      ${e?x:S}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?S:x}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${T}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${v}
      ${l$(i)}
      ${b}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},c$=(e,t,r,n,i,a,s,o,u)=>{let d=t.format==="NHWC",f=d?e[0].dims[3]:e[0].dims[1],p=r[0],h=d?r[2]:r[3],v=d?r[1]:r[2],_=d?r[3]:r[1],$=d&&(f%4===0||f%3===0)&&_%4===0,E=d?_:h*v,y=d?h*v:_,m=[8,8,1],x=n<=8?[4,1,1]:[4,4,1],S=[Math.ceil(E/m[0]/x[0]),Math.ceil(y/m[1]/x[1]),Math.ceil(p/m[2]/x[2])];he("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${S}`);let T=$?d&&f%4!==0?3:4:1,I=m[1]*x[1],z=m[0]*x[0],b=Math.max(m[0]*T,m[1]),N=n%I===0,A=i%z===0,q=a%b===0,j=$?[T,4,4]:[1,1,1],G=[{type:6,data:n},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];In(t,G),G.push(...ne(e[0].dims,e[1].dims));let R=["rank","rank"];s&&(G.push(...ne(e[2].dims)),R.push("rank")),G.push(...ne(r));let Q=K=>{let J=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];zn(t,J);let W=$?4:1,P=qe(e[0].dataType),Z=`
      fn setOutputAtIndex(flatIndex : i32, value : ${$?`vec4<${P}>`:P}) {
        result[flatIndex] = ${$?`vec4<${P}>`:P}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${$?`vec4<${P}>`:P}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${$?"/ 4":""}, value);
      }`,L=B("x",e[0].dataType,e[0].dims.length,T===3?1:T),U=B("w",e[1].dataType,e[1].dims.length,W),ie=[L,U],re=X("result",e[0].dataType,r.length,W);if(s){let xe=B("bias",e[2].dataType,e[2].dims.length,W);ie.push(xe),Z+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${$?`vec4<${P}>`:P} {
          return bias[coords.${d?"w":"y"}${$?"/ 4":""}];
        }`}return`
        ${d$("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${K.registerUniforms(J).declareVariables(...ie,re)}
        ${Z}
        ${Bg(d,N,A,q,s,t,j[0],j[1],j[2],P)}
        ${$?Cd(x,m,P,void 0,!d,b):Id(x,m,P,void 0,!d,b,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${T};${$};${N};${A};${q};${I};${z};${b}`,inputDependencies:R},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:S[0],y:S[1],z:S[2]},programUniforms:G}),getShaderSource:Q}}}),Lg,Ju,Bi,Ug,el,Wg,p$,f$,mE=V(()=>{ae(),br(),oe(),le(),Rn(),Kc(),Lg=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Ju=e=>typeof e=="number"?[e,e,e]:e,Bi=(e,t)=>t<=1?e:e+(e-1)*(t-1),Ug=(e,t,r,n=1)=>{let i=Bi(t,n);return Math.floor((e[0]*(r-1)-r+i)/2)},el=(e,t,r,n,i)=>{i==null&&(i=Ug(e,t[0],n[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/n[s]+1));return a},Wg=(e,t,r,n,i,a,s,o,u,d)=>{let f,p,h,v;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=el([t,r,n,1],[o,u,d],1,[i,a,s],e);p=_[0],h=_[1],v=_[2]}else if(Array.isArray(e)){if(!e.every(($,E,y)=>$===y[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=el([t,r,n,1],[o,u,d],1,[i,a,s],e[0]);p=_[0],h=_[1],v=_[2]}else if(e==="SAME_UPPER"){p=Math.ceil(t/i),h=Math.ceil(r/a),v=Math.ceil(n/s);let _=(p-1)*i+o-t,$=(h-1)*a+u-r,E=(v-1)*s+d-n,y=Math.floor(_/2),m=_-y,x=Math.floor($/2),S=$-x,T=Math.floor(E/2),I=E-T;f={top:x,bottom:S,left:T,right:I,front:y,back:m}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:p,outHeight:h,outWidth:v}},p$=(e,t,r,n,i,a=!1,s="channelsLast")=>{let o,u,d,f,p;if(s==="channelsLast")[o,u,d,f,p]=e;else if(s==="channelsFirst")[o,p,u,d,f]=e;else throw new Error(`Unknown dataFormat ${s}`);let[h,,v,_,$]=t,[E,y,m]=Ju(r),[x,S,T]=Ju(n),I=Bi(v,x),z=Bi(_,S),b=Bi($,T),{padInfo:N,outDepth:A,outHeight:q,outWidth:j}=Wg(i,u,d,f,E,y,m,I,z,b),G=a?h*p:h,R=[0,0,0,0,0];return s==="channelsFirst"?R=[o,G,A,q,j]:s==="channelsLast"&&(R=[o,A,q,j,G]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:d,inWidth:f,inChannels:p,outDepth:A,outHeight:q,outWidth:j,outChannels:G,padInfo:N,strideDepth:E,strideHeight:y,strideWidth:m,filterDepth:v,filterHeight:_,filterWidth:$,effectiveFilterDepth:I,effectiveFilterHeight:z,effectiveFilterWidth:b,dilationDepth:x,dilationHeight:S,dilationWidth:T,inShape:e,outShape:R,filterShape:t}},f$=(e,t,r,n,i,a)=>{let s=a==="channelsLast";s?e[0].dims[3]:e[0].dims[1];let o=[64,1,1],u={x:r.map((E,y)=>y)},d=[Math.ceil(Lg(u.x.map(E=>r[E]))/o[0]),1,1];he("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${d}`);let f=1,p=M.size(r),h=[{type:12,data:p},{type:12,data:n},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];In(t,h),h.push(...ne(e[0].dims,e[1].dims));let v=["rank","rank"],_=e.length===3;_&&(h.push(...ne(e[2].dims)),v.push("rank")),h.push(...ne(r));let $=E=>{let y=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:n.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];zn(t,y);let m=1,x=qe(e[0].dataType),S=B("x",e[0].dataType,e[0].dims.length,f),T=B("W",e[1].dataType,e[1].dims.length,m),I=[S,T],z=X("result",e[0].dataType,r.length,m),b="";if(_){let q=B("bias",e[2].dataType,e[2].dims.length,m);I.push(q),b+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${x} {
          return bias[${s?te("coords",4,5):te("coords",1,5)}];
        }`}let N=He(f,x),A=Cn(t,N,x);return`
            ${b}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
          ${E.registerUniforms(y).declareVariables(...I,z)}
          ${E.mainStart()}
          ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${z.offsetToIndices("global_idx")};
              let batch = ${te("coords",0,S.rank)};
              let d2 = ${s?te("coords",S.rank-1,S.rank):te("coords",1,S.rank)};
              let xFRCCorner = vec3<u32>(${s?te("coords",1,S.rank):te("coords",2,S.rank)},
              ${s?te("coords",2,S.rank):te("coords",3,S.rank)},
              ${s?te("coords",3,S.rank):te("coords",4,S.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?te("uniforms.x_shape",1,S.rank):te("uniforms.x_shape",2,S.rank)};
              let xShapeZ = ${s?te("uniforms.x_shape",2,S.rank):te("uniforms.x_shape",3,S.rank)};
              let xShapeW = ${s?te("uniforms.x_shape",3,S.rank):te("uniforms.x_shape",4,S.rank)};
              let xShapeU = ${s?te("uniforms.x_shape",4,S.rank):te("uniforms.x_shape",1,S.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${_?"value = value + getBiasByOutputCoords(coords)":""};
              ${A}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${f};${_}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:d[0],y:d[1],z:d[2]},programUniforms:h}),getShaderSource:$}}}),h$,m$,gE=V(()=>{ae(),oe(),le(),Rn(),h$=(e,t,r,n)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",d=u?r[3]:r[1],f=d/t.group,p=u&&f>=4?Ae(d):1,h=M.size(r)/p,v=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];In(t,v),v.push(...ne(s,[o[0],o[1],o[2],o[3]/p]));let _=i?["rank","rank","rank"]:["rank","rank"];v.push(...ne([r[0],r[1],r[2],r[3]/p]));let $=E=>{let y=X("output",e[0].dataType,r.length,p),m=qe(y.type.tensor),x=Cn(t,y.type.value,m),S=B("x",e[0].dataType,s.length),T=B("w",e[1].dataType,o.length,p),I=[S,T];i&&I.push(B("b",e[2].dataType,e[2].dims,p));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];zn(t,z);let b=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${S.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${T.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${S.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${T.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${E.registerUniforms(z).declareVariables(...I,y)}

  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${y.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${p} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${y.type.value} = ${y.type.value}(0);
    ${b}
    ${a}
    ${x}
    ${y.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${p}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:v}),getShaderSource:$}},m$=(e,t,r,n)=>{let i=e.length>2,a=Ae(r[3]),s=Ae(r[2]),o=M.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],f=[r[0],r[1],r[2],r[3]/a],p=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];In(t,p),p.push(...ne(u,d,f));let h=(s-1)*t.strides[1]+d[1],v=_=>{let $=X("output",e[0].dataType,f.length,a),E=qe($.type.tensor),y=Cn(t,$.type.value,E),m=B("x",e[0].dataType,u.length,a),x=B("w",e[1].dataType,d.length,a),S=[m,x];i&&S.push(B("b",e[2].dataType,e[2].dims,a));let T=i?"value += b[output_channel];":"",I=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return zn(t,I),`
  ${_.registerUniforms(I).declareVariables(...S,$)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${m.type.value}, ${h}>;
    var values: array<${$.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${m.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${m.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${x.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${T}
      ${y}
      ${$.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${h};${d[0]};${d[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:p}),getShaderSource:v}}}),Vg,vs,Fg,ws,zd,tl,qg,jg,Od,yE=V(()=>{oe(),hE(),mE(),Zc(),gE(),Rn(),Yc(),en(),Vg=(e,t,r,n,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,d=t[0],f=t.slice(2).map((h,v)=>h+(h-1)*(r[v]-1)),p=o.map((h,v)=>h+n[v]+n[v+u]).map((h,v)=>Math.floor((h-f[v]+i[v])/i[v]));return p.splice(0,0,s),p.splice(a?3:1,0,d),p},vs=[2,3,1,0],Fg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[1]*t.group;if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},ws=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let n=e.pads.slice();po.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,n,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:n}),i},zd=e=>{let t=Gc(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,d=e.w_is_const();return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},tl=(e,t,r,n)=>{let i=r.format==="NHWC",a=Vg(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let I=[t[0]];if(i){let z=e.kernelCustomData.wT??e.compute(St(t[1],vs),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),I.push(z)}else I.push(t[1]);t.length===3&&I.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(m$(I,r,a,n),{inputs:I}):e.compute(h$(I,r,a,n),{inputs:I});return}let s=t.length===3,o=t[0].dims[i?1:2],u=t[0].dims[i?2:3],d=t[0].dims[i?3:1],f=t[1].dims[2],p=t[1].dims[3],h=a[i?1:2],v=a[i?2:3],_=a[i?3:1],$=i&&f===o&&p===u&&r.pads[0]===0&&r.pads[1]===0;if($||f===1&&p===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let I=a[0],z,b,N,A=[];if(i){let G=e.kernelCustomData.wT??e.compute(St(t[1],vs),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=G),$){let R=o*u*d;z=t[0].reshape([1,I,R]),b=G.reshape([1,R,_]),N=[1,I,_]}else z=t[0].reshape([I,o*u,d]),b=G.reshape([1,d,_]),N=[I,h*v,_];A.push(z),A.push(b)}else z=t[0].reshape([I,d,o*u]),b=t[1].reshape([1,_,d]),N=[I,_,h*v],A.push(b),A.push(z);s&&A.push(t[2]);let q=N[2],j=A[0].dims[A[0].dims.length-1];q<8&&j<8?e.compute(Qc(A,r,a,N,i,n),{inputs:A}):e.compute(ho(A,r,a,N,i,n),{inputs:A});return}let E=!0,y=e.kernelCustomData.wT??e.compute(St(t[1],vs),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=y);let m=[t[0],y];s&&m.push(t[2]);let x=i?h*v:_,S=i?_:h*v,T=f*p*d;e.compute(c$(m,r,a,x,S,T,s,E,n),{inputs:m})},qg=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=ws({...t,pads:i,strides:a,dilations:s,kernelShape:o},n);tl(e,n,u,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},jg=(e,t,r)=>{let n=r.format==="NHWC"?"channelsLast":"channelsFirst",i=ws(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=p$(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,n);e.compute(f$(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],n))},Od=(e,t)=>{if(Fg(e.inputs,t),e.inputs[0].dims.length===3)qg(e,t);else if(e.inputs[0].dims.length===5)jg(e,e.inputs,t);else{let r=ws(t,e.inputs);tl(e,e.inputs,r)}}}),g$,vE=V(()=>{ae(),br(),oe(),le(),g$=(e,t,r)=>{let n=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,d=o[3],f=a?Ae(u):1,p=a&&d===1&&u>=4,h=p?Math.floor(u/4)*4:Math.floor(u/f)*f,v=u-h,_=a?Ae(d):1,$=a?d===1?f:_:1,E=M.size(i)/_,y=[Math.ceil(E/64),1,1];he("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${y}`);let m=["rank","rank"],x=[t.strides[0],t.strides[1]],S=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],T=[t.dilations[0],t.dilations[1]],I=[S[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),S[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],z=[I[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),I[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],b=[{type:12,data:E},{type:12,data:x},{type:12,data:S},{type:12,data:T},{type:12,data:I},{type:6,data:z},{type:12,data:h},{type:12,data:u},{type:12,data:d},...ne(e[0].dims,e[1].dims)];n&&(b.push(...ne(e[2].dims)),m.push("rank")),b.push(...ne(i));let N=A=>{let q=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:x.length},{name:"filter_dims",type:"u32",length:S.length},{name:"dilations",type:"u32",length:S.length},{name:"effective_filter_dims",type:"u32",length:I.length},{name:"pads",type:"i32",length:z.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],j=qe(e[0].dataType),G=a?1:2,R=a?2:3,Q=a?3:1,K=B("W",e[1].dataType,e[1].dims.length,$),J=B("Dy",e[0].dataType,e[0].dims.length,f),W=[J,K];n&&W.push(B("bias",e[2].dataType,[i[Q]].length,_));let P=X("result",e[0].dataType,i.length,_),Z=()=>{let ie="";if(p)f===4?ie+=`
        let xValue = ${J.getByOffset("x_offset")};
        let wValue = ${K.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?ie+=`
          dotProd = dotProd + dot(vec4<${j}>(${J.getByOffset("x_offset")}, ${J.getByOffset("x_offset + 1u")}), vec4<${j}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(ie+=`
          dotProd = dotProd + dot(vec4<${j}>(${J.getByOffset("x_offset")}, ${J.getByOffset("x_offset + 1u")}, ${J.getByOffset("x_offset + 2u")}, ${J.getByOffset("x_offset + 3u")}), vec4<${j}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}, ${K.getByOffset("w_offset + 2u")}, ${K.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ie+=`
                  let xValue = ${a?J.getByOffset(`${J.indicesToOffset(`${J.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):J.get("batch","inputChannel","idyR","idyC")};
        `,f===1)ie+=`
          let w_offset = ${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${K.getByOffset(`w_offset / ${$}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let re=0;re<f;re++)ie+=`
            let wValue${re} = ${K.getByOffset(`${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${re}, wOutChannel)`)} / ${$}`)};
            dotProd = dotProd + xValue[${re}] * wValue${re};`;return ie},L=()=>{if(v===0)return"";if(!p)throw new Error(`packInputAs4 ${p} is not true.`);let ie="";if(f===1){ie+="dotProd = dotProd";for(let re=0;re<v;re++)ie+=`
            + ${J.getByOffset(`x_offset + ${re}`)} * ${K.getByOffset(`w_offset + ${re}`)}`;ie+=";"}else if(f===2){if(v!==2)throw new Error(`Invalid inputChannelsRemainder ${v}.`);ie+=`
          let xValue = ${J.getByOffset("x_offset")};
          let wValue = ${K.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ie},U=`
            let outputIndices = ${P.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${P.indicesGet("outputIndices",0)};
            let d1 = ${P.indicesGet("outputIndices",Q)};
            let r = ${P.indicesGet("outputIndices",G)};
            let c = ${P.indicesGet("outputIndices",R)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${P.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${j}(dyRCorner) + ${j}(wR)) / ${j}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${j}(uniforms.Dy_shape[${G}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${j}(dyCCorner) + ${j}(wC)) / ${j}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${j}(uniforms.Dy_shape[${R}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${p?`
                var x_offset = ${J.indicesToOffset(`${J.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${K.indicesToOffset(`${K.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${$};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${p?4:f}) {
                  ${Z()}
                  inputChannel = inputChannel + ${p?4:f};
                }
                ${L()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${n?` + bias[d1 / ${_}]`:""};
            ${P.setByOffset("global_idx","value")};
          `;return`
    ${A.registerUniforms(q).declareVariables(...W,P)}
      ${A.mainStart()}
      ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${U}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${$}${_}${p}${v}`,inputDependencies:m},getRunData:()=>({dispatchGroup:{x:y[0],y:y[1],z:y[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:b}),getShaderSource:N}}}),Hg,Gg,Kg,rl,y$,Qg,nl,Yg,v$,wE=V(()=>{vE(),Rn(),en(),Hg=(e,t,r,n,i,a)=>(e-1)*t+r+(n-1)*i+1-a,Gg=(e,t,r,n,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[n]=a,r[i]=e-a):t==="SAME_LOWER"&&(r[n]=e-a,r[i]=a)},Kg=(e,t,r,n,i,a,s,o,u,d)=>{let f=e.length-2,p=d.length===0;u.length<f&&u.push(...Array(f-u.length).fill(0));let h=e[0],v=t[o?3:1]*i;for(let _=0,$=e.length-f-(o?1:0);_<f;++_,++$){let E=e[$],y=p?E*s[_]:d[_],m=Hg(E,s[_],a[_],t[$],r[_],y);Gg(m,n,a,_,_+f),p&&d.push(s[_]*(E-1)+u[_]+(t[$]-1)*r[_]+1-a[_]-a[_+f])}d.splice(0,0,h),d.splice(o?3:1,0,v)},rl=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((p,h)=>p*h,1)===0){r.length=0;for(let p=2;p<t[1].dims.length;++p)r.push(t[1].dims[p])}let n=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(n?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((p,h)=>p+h,0)===0){let p=t[0].dims.length-2;u=new Array(p).fill(1)}let d=e.strides.slice();if(d.reduce((p,h)=>p+h,0)===0){let p=t[0].dims.length-2;d=new Array(p).fill(1)}Kg(o,r,u,e.autoPad,e.group,i,d,n,s,a);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:i,outputPadding:s,outputShape:a,dilations:u,strides:d}),f},y$=e=>{let t=Gc(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,d=e.wIsConst(),f=e.outputPadding,p=e.outputShape;return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,outputPadding:f,outputShape:p,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Qg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[0];if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},nl=(e,t,r,n)=>{let i=e.kernelCustomData.wT??e.compute(St(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(g$(a,r,n),{inputs:a})},Yg=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let u=t.outputPadding;u=[0].concat(u);let d=rl({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:u},n);nl(e,n,d,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},v$=(e,t)=>{if(Qg(e.inputs,t),e.inputs[0].dims.length===3)Yg(e,t);else{let r=rl(t,e.inputs);nl(e,e.inputs,r)}}}),Zg,w$,_$,_E=V(()=>{ae(),oe(),Pe(),le(),Zg=(e,t,r,n)=>{let i=M.size(t),a=t.length,s=B("input",e,a),o=X("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=M.normalizeAxis(u,a),f=p=>{let h=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,v=te("uniforms.input_shape","uniforms.axis",a),_=n.reverse?h+(n.exclusive?" + 1":""):"0",$=n.reverse?v:h+(n.exclusive?"":" + 1");return`
                ${p.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${p.mainStart()}
                  ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${$};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:n.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:d},...ne(t,t)]}),getShaderSource:f}},w$=(e,t)=>{let r=e.inputs[0].dims,n=e.inputs[0].dataType,i=e.inputs[1];e.compute(Zg(n,r,i,t),{inputs:[0]})},_$=e=>{let t=e.exclusive===1,r=e.reverse===1;return _e({exclusive:t,reverse:r})}}),Xg,Jg,ey,$$,x$,$E=V(()=>{ae(),oe(),Pe(),le(),Xg=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Jg=(e,t,r,n)=>{let i=[];i.push(`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)i.push(r.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},ey=(e,t)=>{let r,n,i,a,s,o,u=t.format==="NHWC",d=t.blocksize,f=t.mode==="DCR";u?([r,n,i,a]=e.dims,s=f?[r,n,i,d,d,a/d**2]:[r,n,i,a/d**2,d,d],o=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,n,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=f?[r,d,d,a/d**2,n,i]:[r,a/d**2,d,d,n,i],o=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let p=e.reshape(s),h=p.dims.length,v=e.dataType,_=B("a",v,h),$=X("output",v,h),E=y=>`
  ${y.registerUniform("output_size","u32").declareVariables(_,$)}

  ${Jg(o,h,_,$)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${$.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${$.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:y=>{let m=u?[r,n*d,i*d,a/d**2]:[r,a/d**2,n*d,i*d],x=M.size(m),S=p.dims,T=M.sortBasedOnPerm(S,o);return{outputs:[{dims:m,dataType:y[0].dataType}],dispatchGroup:{x:Math.ceil(x/64)},programUniforms:[{type:12,data:x},...ne(S,T)]}},getShaderSource:E}},$$=(e,t)=>{Xg(e.inputs),e.compute(ey(e.inputs[0],t))},x$=e=>_e({blocksize:e.blocksize,mode:e.mode,format:e.format})}),_s,Li,il,ty,ry,ny,iy,al,ay,b$,S$,xE=V(()=>{ae(),oe(),Pe(),le(),_s="[a-zA-Z]|\\.\\.\\.",Li="("+_s+")+",il="^"+Li+"$",ty="("+Li+",)*"+Li,ry="^"+ty+"$",ny=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},iy=class{constructor(e,t){var i;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,n]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(ry)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,s)=>{let o=e[s].dims.slice();if(!a.match(RegExp(il)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,s);this.lhs.push(u)}),n==="")n+=[...this.symbolToInfo.entries()].filter(([a,s])=>s.count===1||a==="...").map(([a])=>a).join("");else if(!n.match(RegExp(Li)))throw new Error("Invalid RHS");(i=n.match(RegExp(_s,"g")))==null||i.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(a);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(n,!1,this.outputDims)}addSymbol(e,t,r){let n=this.symbolToInfo.get(e);if(n!==void 0){if(n.dimValue!==t&&n.count!==1)throw new Error("Dimension mismatch");n.count++,n.inputIndices.push(r)}else n={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,n)}processTerm(e,t,r,n=-1){let i=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(il))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(_s,"g")),d=new ny(n);return u==null||u.forEach((f,p)=>{if(f==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let h=i-u.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+h),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let v=0;v<s.length;v++){let _=String.fromCharCode(48+v);d.addSymbol(_,p+v),this.addSymbol(_,r[o++],n)}}else d.addSymbol(f,p+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[o++],n)}),d}},al=e=>e+"_max",ay=(e,t,r,n)=>{let i=e.map(d=>d.length).map((d,f)=>B(`input${f}`,t,d)),a=M.size(n),s=X("output",t,n.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),u=d=>{let f=[],p="var prod = 1.0;",h="var sum = 0.0;",v="sum += prod;",_=[],$=[],E=[],y=[],m=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((S,T)=>{var I;if(r.rhs.symbolToIndices.has(T)){let z=(I=r.rhs.symbolToIndices.get(T))==null?void 0:I[0];z!==void 0&&r.lhs.forEach((b,N)=>{if(S.inputIndices.includes(N)){let A=b.symbolToIndices.get(T);if(A===void 0)throw new Error("Invalid symbol error");A.forEach(q=>{f.push(`${i[N].indicesSet(`input${N}Indices`,q,s.indicesGet("outputIndices",z))}`)})}})}else r.lhs.forEach((z,b)=>{if(S.inputIndices.includes(b)){let N=z.symbolToIndices.get(T);if(N===void 0)throw new Error("Invalid symbol error");N.forEach(A=>{_.push(`${i[b].indicesSet(`input${b}Indices`,A,`${T}`)}`)}),y.push(`prod *= ${i[b].getByIndices(`input${b}Indices`)};`)}}),$.push(`for(var ${T}: u32 = 0; ${T} < uniforms.${al(T)}; ${T}++) {`),E.push("}")});let x=m?[...f,`let sum = ${i.map((S,T)=>S.getByIndices(`input${T}Indices`)).join(" * ")};`]:[...f,h,...$,..._,p,...y,v,...E];return`
            ${d.registerUniforms(o.map(S=>({name:`${al(S)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((S,T)=>`var input${T}Indices: ${i[T].type.indices};`).join(`
`)}
            ${x.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(p=>r.symbolToInfo.has(p)).map(p=>{var h;return{type:12,data:((h=r.symbolToInfo.get(p))==null?void 0:h.dimValue)||0}});d.push({type:12,data:a});let f=e.map((p,h)=>[...ne(p)]).reduce((p,h)=>p.concat(h),d);return f.push(...ne(n)),{outputs:[{dims:n,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:f}},getShaderSource:u}},b$=(e,t)=>{let r=new iy(e.inputs,t.equation),n=r.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(ay(i,e.inputs[0].dataType,r,n))},S$=e=>{let t=e.equation.replace(/\s+/g,"");return _e({equation:t})}}),sy,sl,oy,uy,k$,bE=V(()=>{ae(),oe(),le(),sy=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;n<r.length&&i<t.length;++n,++i)if(r[n]!==t[i]&&r[n]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},sl=(e,t)=>{let r=e.length-t.length,n=[];for(let i=0;i<r;++i)n.push(e[i]);for(let i=0;i<t.length;++i)n.push(t[i]===1?e[i+r]:t[i]);return n},oy=(e,t)=>e.length>t.length?sl(e,t):sl(t,e),uy=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=oy(t,r),i=e[0].dataType,a=i===9||M.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||n.length>0&&n[n.length-1]%4===0?4:1,u=Math.ceil(M.size(n)/o),d=p=>{let h=B("input",i,t.length,s),v=X("output",i,n.length,o),_;if(i===9){let $=(E,y,m="")=>`
          let outputIndices${y} = ${v.offsetToIndices(`outputOffset + ${y}u`)};
          let offset${y} = ${h.broadcastedIndicesToOffset(`outputIndices${y}`,v)};
          let index${y} = offset${y} / 4u;
          let component${y} = offset${y} % 4u;
          ${E}[${y}] = ${m}(${h.getByOffset(`index${y}`)}[component${y}]);
        `;_=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${$("data",0,"u32")}
        ${$("data",1,"u32")}
        ${$("data",2,"u32")}
        ${$("data",3,"u32")}
        ${v.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${v.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",v)};
        let data = ${v.type.value}(${h.getByOffset(`inputOffset / ${s}`)});
        ${v.setByOffset("global_idx","data")}
      }`;return`
    ${p.registerUniform("vec_size","u32").declareVariables(h,v)}
    ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},f=[{type:12,data:u},...ne(t,n)];return{name:"Expand",shaderCache:{hint:`${n.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f})}},k$=e=>{sy(e.inputs),e.compute(uy(e.inputs),{inputs:[0]})}}),ly,E$,SE=V(()=>{ae(),oe(),le(),Hc(),ly=e=>{let t=e[0].dataType,r=M.size(e[0].dims),n=M.size(e[1].dims),i=n%4===0,a=s=>{let o=B("x",t,[1],4),u=B("bias",t,[1],4),d=X("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],p=v=>`
      let bias${v}_offset: u32 = (global_idx * 4 + ${v}) % uniforms.bias_size;
      let bias${v} = ${u.getByOffset(`bias${v}_offset / 4`)}[bias${v}_offset % 4];`,h=i?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${p(0)}${p(1)}${p(2)}${p(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(f).declareVariables(o,u,d)}

    ${Ed(tt(t))}

    ${s.mainStart(hi)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",Td("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:n}],dispatchGroup:{x:Math.ceil(r/hi/4)}})}},E$=e=>{e.inputs.length<2||M.size(e.inputs[1].dims)===0?H_(e):e.compute(ly(e.inputs))}}),dy,cy,T$,C$,kE=V(()=>{ae(),oe(),Pe(),le(),dy=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},cy=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=M.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(a,1,...n);let o=r[a],u=e[0].dataType===9?4:1,d=Math.ceil(M.size(s)/u),f=[{type:12,data:d},{type:6,data:o},{type:12,data:a},...ne(e[0].dims,e[1].dims,s)],p=h=>{let v=B("data",e[0].dataType,e[0].dims.length,u),_=B("inputIndices",e[1].dataType,e[1].dims.length),$=X("output",e[0].dataType,s.length,u),E=m=>{let x=n.length,S=`var indicesIndices${m}  = ${_.type.indices}(0);`;for(let T=0;T<x;T++)S+=`${x>1?`indicesIndices${m}[${T}]`:`indicesIndices${m}`} = ${s.length>1?`outputIndices${m}[uniforms.axis + ${T}]`:`outputIndices${m}`};`;S+=`
          var idx${m} = ${_.getByIndices(`indicesIndices${m}`)};
          if (idx${m} < 0) {
            idx${m} = idx${m} + uniforms.axisDimLimit;
          }
          var dataIndices${m} : ${v.type.indices};
        `;for(let T=0,I=0;T<i;T++)T===a?(S+=`${i>1?`dataIndices${m}[${T}]`:`dataIndices${m}`} = u32(idx${m});`,I+=x):(S+=`${i>1?`dataIndices${m}[${T}]`:`dataIndices${m}`} = ${s.length>1?`outputIndices${m}[${I}]`:`outputIndices${m}`};`,I++);return S},y;if(e[0].dataType===9){let m=(x,S,T="")=>`
          let outputIndices${S} = ${$.offsetToIndices(`outputOffset + ${S}u`)};
          ${E(S)};
          let offset${S} = ${v.indicesToOffset(`dataIndices${S}`)};
          let index${S} = offset${S} / 4u;
          let component${S} = offset${S} % 4u;
          ${x}[${S}] = ${T}(${v.getByOffset(`index${S}`)}[component${S}]);
        `;y=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${m("value",0,"u32")}
        ${m("value",1,"u32")}
        ${m("value",2,"u32")}
        ${m("value",3,"u32")}
        ${$.setByOffset("global_idx","value")}
      `}else y=`
      let outputIndices = ${$.offsetToIndices("global_idx")};
      ${E("")};
      let value = ${v.getByIndices("dataIndices")};
      ${$.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(v,_,$)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${y}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f}),getShaderSource:p}},T$=e=>_e({axis:e.axis}),C$=(e,t)=>{let r=e.inputs;dy(r),e.compute(cy(e.inputs,t))}}),py,I$,z$,EE=V(()=>{ae(),oe(),le(),py=(e,t,r,n,i,a,s,o,u)=>{let d=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],f=[a];d.push(...ne(t.dims,f));let p=h=>{let v=B("indices_data",t.dataType,t.dims.length),_=X("input_slice_offsets_data",12,1,1),$=[v,_],E=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(E).declareVariables(...$)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:p},{inputs:[t],outputs:[-1]})[0]},I$=(e,t)=>{let r=e.inputs,n=r[0].dims,i=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=M.sizeToDimension(a,a.length-1),u=M.sizeFromDimension(n,t.batchDims+s),d=M.sizeToDimension(n,t.batchDims),f=M.sizeFromDimension(n,t.batchDims),p=o/d,h=new Array(s),v=u;for(let S=0;S<s;++S)h[s-1-S]=v,v*=n[t.batchDims+s-1-S];let _=py(e,r[1],h,t.batchDims,n,o,p,f,s),$=t.batchDims+s;if($>n.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let E=a.slice(0,-1).concat(n.slice($)),y=M.size(E),m=[{type:12,data:y},{type:12,data:u},...ne(r[0].dims,_.dims,E)],x=S=>{let T=B("data",r[0].dataType,r[0].dims.length),I=B("slice_offsets",12,_.dims.length),z=X("output",r[0].dataType,E.length);return`
          ${S.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(T,I,z)}
            ${S.mainStart()}
            ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:E,dataType:i}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:m}),getShaderSource:x},{inputs:[r[0],_]})},z$=e=>({batchDims:e.batch_dims,cacheKey:""})}),fy,hy,O$,N$,TE=V(()=>{ae(),oe(),Pe(),le(),fy=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=M.normalizeAxis(t.quantizeAxis,e[0].dims.length),n=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,u)=>u===r?Math.ceil(o/n)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},hy=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=M.normalizeAxis(t.gatherAxis,i),s=M.normalizeAxis(t.quantizeAxis,i),o=r.slice(0);o.splice(a,1,...n);let u=M.size(o),d=e[2].dataType,f=e[0].dataType===22,p=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...ne(...e.map((v,_)=>v.dims),o)],h=v=>{let _=B("data",e[0].dataType,e[0].dims.length),$=B("inputIndices",e[1].dataType,e[1].dims.length),E=B("scales",e[2].dataType,e[2].dims.length),y=e.length>3?B("zeroPoint",e[3].dataType,e[3].dims.length):void 0,m=X("output",d,o.length),x=[_,$,E];y&&x.push(y);let S=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${v.registerUniforms(S).declareVariables(...x,m)}
        ${v.mainStart()}
        let output_indices = ${m.offsetToIndices("global_idx")};
        var indices_indices = ${$.type.indices}(0);
        ${n.length>1?`
          for (var i: u32 = 0; i < ${n.length}; i++) {
            let index = ${m.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${$.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${m.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${m.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${$.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[a]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${m.indicesGet("output_indices",`i + ${n.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${E.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${E.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${E.getByIndices("scale_indices")};
        ${y?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${y.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${y.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${tt(d)}(quantized_data - zero_point) * scale;
        ${m.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((v,_)=>_!==1).map(v=>v.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(v,_)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p}),getShaderSource:h}},O$=(e,t)=>{let r=e.inputs;fy(r,t),e.compute(hy(e.inputs,t))},N$=e=>_e({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),my,gy,A$,R$,CE=V(()=>{ae(),oe(),Pe(),le(),my=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},gy=(e,t)=>{let r=e[0].dims,n=e[0].dataType,i=r.length,a=e[1].dims,s=e[1].dataType,o=M.normalizeAxis(t.axis,i),u=r[o],d=a.slice(0),f=M.size(d),p=B("input",n,i),h=B("indicesInput",s,a.length),v=X("output",n,d.length),_=[{type:12,data:f},{type:6,data:u},{type:12,data:o}];return _.push(...ne(r,a,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:_}),getShaderSource:$=>`
      ${$.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(p,h,v)}
      ${$.mainStart()}
      ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${v.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${p.type.indices}(outputIndices);
      ${p.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${p.getByIndices("inputIndices")};

      ${v.setByOffset("global_idx","value")};
  }`}},A$=e=>_e({axis:e.axis}),R$=(e,t)=>{let r=e.inputs;my(r),e.compute(gy(e.inputs,t))}}),yy,vy,M$,D$,IE=V(()=>{ae(),oe(),le(),yy=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},vy=(e,t)=>{let r=e[0].dims.slice(),n=e[1].dims.slice(),[i,a,s]=A1.getShapeOfGemmResult(r,t.transA,n,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(a/u),f=Math.ceil(i/u),p=!0,h=M.size(o),v=[{type:12,data:p?d:h},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(v.push(...ne(e[2].dims)),_.push("rank")),v.push(...ne(o));let $=y=>{let m="";t.transA&&t.transB?m="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?m="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?m="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(m="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let x=t.alpha===1?"":"value *= uniforms.alpha;",S=B("a",e[0].dataType,e[0].dims),T=B("b",e[1].dataType,e[1].dims),I=S.type.value,z=null,b=[S,T];e.length===3&&(z=B("c",e[2].dataType,e[2].dims.length),b.push(z));let N=X("output",e[0].dataType,o.length);b.push(N);let A=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${y.registerUniforms(A).declareVariables(...b)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${I}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${m}
    }

    ${x}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",N)}; value += ${I}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},E=y=>{let m=B("a",e[0].dataType,e[0].dims),x=B("b",e[1].dataType,e[1].dims),S=null,T=[m,x];e.length===3&&(S=B("c",e[2].dataType,e[2].dims.length),T.push(S));let I=X("output",e[0].dataType,o.length);T.push(I);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],b="",N="";t.transA&&t.transB?(N=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${x.type.value}(0);
      }
      `,b="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(N=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${x.type.value}(0);
      }
      `,b="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(N=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${x.type.value}(0);
      }
      `,b="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(N=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${x.type.value}(0);
      }
      `,b="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let A=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${y.registerUniforms(z).declareVariables(...T)}
  var<workgroup> tile_a: array<array<${m.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${x.type.storage}, ${u}>, ${u}>;
  ${y.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${I.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${N}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${b}
      }
      workgroupBarrier();
    }

    ${A}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${S!=null?`let cOffset = ${S.broadcastedIndicesToOffset("vec2(m, n)",I)}; value += ${I.type.value}(uniforms.beta) * ${S.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return p?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*f},programUniforms:v}),getShaderSource:E}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:v}),getShaderSource:$}},M$=e=>{let t=e.transA,r=e.transB,n=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:n,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},D$=(e,t)=>{yy(e.inputs),e.compute(vy(e.inputs,t))}}),rr,dr,an,sn,wy,_y,$y,xy,by,Sy,ky,Ey,P$,B$,zE=V(()=>{ae(),oe(),Pe(),le(),[rr,dr,an,sn]=[0,1,2,3],wy=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},_y=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,$y=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,xy=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,by=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Sy=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${rr}] = batch;
     indices[${dr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${an}] = u32(r);
            indices[${sn}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${an}] = u32(clamp(r, 0, H - 1));
          indices[${sn}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${an}] = gs_reflect(r, border[1], border[3]);
          indices[${sn}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,ky=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${rr}], indices[${dr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${rr}], indices[${dr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${rr}], indices[${dr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${rr}], indices[${dr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${rr}], indices[${dr}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${rr}], indices[${dr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Ey=(e,t)=>{let r=B("x",e[0].dataType,e[0].dims.length),n=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=B("grid",e[1].dataType,n.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[rr,dr,an,sn]=[0,3,1,2]);let s=X("output",e[0].dataType,a.length),o=r.type.value,u=M.size(a),d=[{type:12,data:u},...ne(e[0].dims,n,a)],f=p=>`
  ${p.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${_y}
  ${$y(o)}
  ${xy(t)}
  ${by(t)}
  ${Sy(r,o,t)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${an}]);
      let W_in = i32(uniforms.x_shape[${sn}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${rr}], indices[${an}], indices[${sn}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${ky(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:p=>{let h=M.size(a);return{outputs:[{dims:a,dataType:p[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:d}},getShaderSource:f}},P$=(e,t)=>{wy(e.inputs),e.compute(Ey(e.inputs,t))},B$=e=>_e({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),it,Ty,L$,ol,Cy,Zi,U$,W$=V(()=>{ae(),oe(),Pe(),Vc(),jc(),le(),en(),it=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Ty=(e,t)=>{let r=e[0],n=it(e,1),i=it(e,2),a=it(e,3),s=it(e,4),o=it(e,5),u=it(e,6),d=it(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],p=r.dims[1],h=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],v=p,_=0,$=0,E=Math.floor(h/t.numHeads);if(u&&d&&M.size(u.dims)&&M.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[3]!==E)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==E)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=u.dims[2],$=u.dims[2]}else if(u&&M.size(u.dims)||d&&M.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let y;if(n&&M.size(n.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(n.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');y=2,v=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==E)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');y=5,v=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==E)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');y=0,v=n.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');y=3}if(a&&M.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(n&&n.dims.length===5&&n.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let m=_+v,x=0;if(s&&M.size(s.dims)>0){x=8;let z=s.dims;throw z.length===1?z[0]===f?x=1:z[0]===3*f+2&&(x=3):z.length===2&&z[0]===f&&z[1]===m&&(x=5),x===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let S=!1,T=h;if(i&&M.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(v!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=i.dims[2]}else{if(v!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');T=i.dims[1]*i.dims[3],S=!0}}let I=!1;if(s&&M.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&M.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==f||o.dims[1]!==t.numHeads||o.dims[2]!==p||o.dims[3]!==m)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:p,pastSequenceLength:_,kvSequenceLength:v,totalSequenceLength:m,maxSequenceLength:$,inputHiddenSize:0,hiddenSize:h,vHiddenSize:T,headSize:E,vHeadSize:Math.floor(T/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:x,scale:t.scale,broadcastResPosBias:I,passPastInKv:S,qkvFormat:y}},L$=e=>_e({...e}),ol=_e({perm:[0,2,1,3]}),Cy=(e,t,r,n,i,a,s)=>{let o=[n,i,a],u=M.size(o),d=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],f=p=>{let h=X("qkv_with_bias",t.dataType,o),v=B("qkv",t.dataType,o),_=B("bias",r.dataType,o),$=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${p.registerUniforms($).declareVariables(v,_,h)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},Zi=(e,t,r,n,i,a,s,o)=>{let u=a;if(s&&M.size(s.dims)>0){if(n===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Cy(e,a,s,t,n,r*i,o),u=u.reshape([t,n,r,i]),r===1||n===1?u:e.compute(St(u,ol.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,n,r,i])),r===1||n===1?u:e.compute(St(u,ol.perm),{inputs:[u],outputs:[-1]})[0]},U$=(e,t)=>{let r=Ty(e.inputs,t),n=e.inputs[0],i=it(e.inputs,1),a=it(e.inputs,2),s=it(e.inputs,3),o=it(e.inputs,4),u=it(e.inputs,5),d=it(e.inputs,6),f=it(e.inputs,7);if(n.dims.length===5)throw new Error("Packed QKV is not implemented");if((i==null?void 0:i.dims.length)===5)throw new Error("Packed KV is not implemented");let p=i&&a&&i.dims.length===4&&a.dims.length===4,h=Zi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,n,s,0);if(p)return Ca(e,h,i,a,o,void 0,d,f,u,r);if(!i||!a)throw new Error("key and value must be provided");let v=Zi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),_=Zi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);Ca(e,h,v,_,o,void 0,d,f,u,r)}}),Iy,zy,Oy,Ny,Nd,V$,F$,q$=V(()=>{ae(),oe(),Pe(),le(),Iy=e=>{if(!e||e.length<1)throw new Error("too few inputs")},zy=(e,t)=>{let r=[],n=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),n=r.length),_e({numOutputs:n,axis:t.axis,splitSizes:r})},Oy=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${te("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Ny=e=>{let t=e.length,r=[];for(let n=0;n<t;++n){let i=e[n].setByIndices("indices","input[global_idx]");t===1?r.push(i):n===0?r.push(`if (output_number == ${n}u) { ${i} }`):n===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${n}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Nd=(e,t)=>{let r=e[0].dims,n=M.size(r),i=e[0].dataType,a=M.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=B("input",i,r.length),u=new Array(t.numOutputs),d=[],f=[],p=0,h=[{type:12,data:n}];for(let _=0;_<t.numOutputs;_++){p+=t.splitSizes[_],u[_]=p;let $=r.slice();$[a]=t.splitSizes[_],f.push($),s[_]=X(`output${_}`,i,$.length),d.push({dims:f[_],dataType:e[0].dataType})}h.push({type:12,data:u},...ne(r,...f));let v=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${Oy(u.length)}
  ${Ny(s)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${te("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:h})}},V$=(e,t)=>{Iy(e.inputs);let r=e.inputs.length===1?t:zy(e.inputs,t);e.compute(Nd(e.inputs,r),{inputs:[0]})},F$=e=>{let t=e.axis,r=e.splitSizes,n=e.numOutputs<0?r.length:e.numOutputs;if(n!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return _e({axis:t,numOutputs:n,splitSizes:r})}}),Ay,mo,j$,H$=V(()=>{ae(),oe(),Pe(),le(),Ay=(e,t)=>{let[r,n,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!M.areEqual(n.dims,[])&&!M.areEqual(n.dims,[1])&&n.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!M.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],d=r.dims[r.dims.length-2],f=i.dims[0],p=M.sizeFromDimension(r.dims,1)/d,h=o===0?i.dims[1]*2:p/s;if(o>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(n.dims.length===2){if(u!==n.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${n.dims[0]}`);if(d!==n.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${n.dims[1]}`)}if(h/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`);if(d>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},mo=(e,t)=>{let{interleaved:r,numHeads:n,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=M.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],d=o/u,f=e[2].dims[1],p=i===0?f*2:d/n,h=new Array(s,u,d/p,p-f),v=M.computeStrides(h),_=[{type:1,data:a},{type:12,data:h},{type:12,data:v},...e[0].dims.length===3?new Array({type:12,data:[o,d,p,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,p,u*p,1]}):[],...ne(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],$=E=>{let y=B("input",e[0].dataType,e[0].dims.length),m=B("position_ids",e[1].dataType,e[1].dims.length),x=B("cos_cache",e[2].dataType,e[2].dims.length),S=B("sin_cache",e[3].dataType,e[3].dims.length),T=X("output",e[0].dataType,e[0].dims.length);return E.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:v.length},{name:"input_output_strides",type:"u32",length:v.length}]),`
        ${E.declareVariables(y,m,x,S,T)}

        ${E.mainStart(hi)}
          let half_rotary_emb_dim = uniforms.${x.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${E.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${m.broadcastedIndicesToOffset("bsnh.xy",X("",m.type.tensor,2))};
            let position_id =
                u32(${m.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${y.getByOffset("i")} * ${x.get("position_id","bsnh[3]")} -
                ${y.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${T.setByOffset("i","re")}
            let im = ${y.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} +
                ${y.getByOffset("j")} * ${x.get("position_id","bsnh[3]")};
            ${T.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${T.setByOffset("k",y.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:_e({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(M.size(h)/hi)},programUniforms:_})}},j$=(e,t)=>{Ay(e.inputs,t),e.compute(mo(e.inputs,t))}}),Ry,My,ul,Dy,G$,OE=V(()=>{Pe(),ae(),jc(),W$(),q$(),en(),H$(),le(),Ry=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],d=r.dims[1],f=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],p=d,h=0,v=!n||n.dims.length===0,_=Math.floor(v?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);v&&(f=_*t.numHeads);let $=a&&a.dims.length!==0,E=s&&s.dims.length!==0;if($&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if($&&E){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=a.dims[2]}else if($||E)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let y=1;if(n&&n.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(r.dims[2]%n.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');p=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');p=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');p=n.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');y=3}let m=0,x=!1,S=t.kvNumHeads?_*t.kvNumHeads:f;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(p!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');S=i.dims[2]}else{if(p!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');S=i.dims[1]*i.dims[3],x=!0}}let T=e.length>4?e[5]:void 0;if(T&&T.dims.length!==1&&T.dims[0]!==u)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:u,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:p,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:S,headSize:_,vHeadSize:Math.floor(S/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:x,qkvFormat:y}},My=_e({perm:[0,2,1,3]}),ul=(e,t,r)=>{let n=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(n=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),n=e.compute(St(n,My.perm),{inputs:[n],outputs:[-1]})[0]),n},Dy=(e,t,r,n)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=f=>{let p=B("seq_lens",r.dataType,r.dims),h=B("total_seq_lens",n.dataType,n.dims),v=X("pos_ids",i,s),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${f.registerUniforms(_).declareVariables(p,h,v)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${p.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${v.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${v.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${v.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},G$=(e,t)=>{var S;let r=Ry(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((S=e.inputs[1])==null?void 0:S.dims.length)===5)throw new Error("Packed KV is not implemented");let n=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,p=_e({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[h,v,_]=!i&&!a?e.compute(Nd([n],p),{inputs:[n],outputs:[-1,-1,-1]}):[n,i,a],$,E;if(t.doRotary){let T=e.compute(Dy(r.batchSize,r.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],I=e.inputs[7],z=e.inputs[8],b=_e({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),N=[h,T,I,z],A=[-1];$=e.compute(mo(N,b),{inputs:N,outputs:A})[0],N.splice(0,1,v);let q=_e({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});E=e.compute(mo(N,q),{inputs:N,outputs:A})[0]}let y=Zi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?$:h,void 0,0),m=ul(e,t.doRotary?E:v,r),x=ul(e,_,r);Ca(e,y,m,x,void 0,void 0,s,o,void 0,r,u,d)}}),ll,Py,By,K$,NE=V(()=>{ae(),oe(),en(),le(),ll=(e,t,r,n,i,a,s,o)=>{let u=Ae(a),d=u===1?"f32":`vec${u}f`,f=u===1?"vec2f":`mat2x${u}f`,p=i*s,h=64;p===1&&(h=256);let v=[i,s,a/u],_=[i,s,2],$=["rank","type","type"],E=[];E.push(...ne(v,_));let y=m=>{let x=B("x",t.dataType,3,u),S=B("scale",r.dataType,r.dims),T=B("bias",n.dataType,n.dims),I=X("output",1,3,2),z=[x,S,T,I];return`
  var<workgroup> workgroup_shared : array<${f}, ${h}>;
  const workgroup_size = ${h}u;
  ${m.declareVariables(...z)}
  ${m.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${x.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Yr("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Yr("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${h}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:p},programUniforms:E}),getShaderSource:y},{inputs:[t,r,n],outputs:[-1]})[0]},Py=(e,t,r)=>{let n=t[0].dims,i=n,a=2,s=n[0],o=n[1],u=M.sizeFromDimension(n,a),d=Ae(u),f=M.size(i)/d,p=ll(e,t[0],t[1],t[2],s,u,o,r.epsilon),h=[s,o,u/d],v=[s,o],_=["type","none"],$=E=>{let y=B("x",t[0].dataType,h.length,d),m=B("scale_shift",1,v.length,2),x=X("output",t[0].dataType,h.length,d),S=[y,m,x];return`
  ${E.registerUniform("output_size","u32").declareVariables(...S)}
  ${E.mainStart()}
  ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${x.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${m.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${y.getByOffset("global_idx")} * ${x.type.value}(scale_shift.x) + ${x.type.value}(scale_shift.y);
      ${x.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...ne(h,v,h)]}),getShaderSource:$},{inputs:[t[0],p]})},By=(e,t,r)=>{let n=t[0].dims,i=n,a=n[0],s=n[n.length-1],o=M.sizeFromDimension(n,1)/s,u=Ae(s),d=M.size(i)/u,f=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],p=["type","type"],h=!1,v=[0,n.length-1];for(let y=0;y<n.length-2;y++)h=h||n[y+1]!==1,v.push(y+1);h=h&&n[n.length-1]!==1;let _=h?e.compute(St(e.inputs[0],v),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:n.length},(y,m)=>n[v[m]])),$=ll(e,_,t[1],t[2],a,o,s,r.epsilon),E=y=>{let m=qe(t[0].dataType),x=u===1?"vec2f":`mat${u}x2f`,S=z=>{let b=z===0?"x":"y",N=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${m}(${N}(scale.${b}))`;case 2:return`vec2<${m}>(${N}(scale[0].${b}, scale[1].${b}))`;case 4:return`vec4<${m}>(${N}(scale[0].${b}, scale[1].${b}, scale[2].${b}, scale[3].${b}))`;default:throw new Error(`Not supported compoents ${u}`)}},T=B("input",t[0].dataType,t[0].dims,u),I=X("output",t[0].dataType,i,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${T.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${x}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${I.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${y.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${S(0)}, ${S(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f}),getShaderSource:E},{inputs:[t[0],$]})},K$=(e,t)=>{t.format==="NHWC"?By(e,e.inputs,t):Py(e,e.inputs,t)}}),Ly,Uy,Q$,AE=V(()=>{ae(),oe(),le(),Ly=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Uy=(e,t,r)=>{let n=t.simplified,i=e[0].dims,a=e[1],s=!n&&e[2],o=i,u=M.normalizeAxis(t.axis,i.length),d=M.sizeToDimension(i,u),f=M.sizeFromDimension(i,u),p=M.size(a.dims),h=s?M.size(s.dims):0;if(p!==f||s&&h!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${p} and bias size of ${h}`);let v=[];for(let T=0;T<i.length;++T)T<u?v.push(i[T]):v.push(1);let _=Ae(f),$=["type","type"],E=[{type:12,data:d},{type:1,data:f},{type:12,data:Math.floor(f/_)},{type:1,data:t.epsilon}];s&&$.push("type");let y=r>1,m=r>2,x=T=>{let I=qe(e[0].dataType),z=[B("x",e[0].dataType,e[0].dims,_),B("scale",a.dataType,a.dims,_)];s&&z.push(B("bias",s.dataType,s.dims,_)),z.push(X("output",e[0].dataType,o,_)),y&&z.push(X("mean_data_output",1,v)),m&&z.push(X("inv_std_output",1,v));let b=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${T.registerUniforms(b).declareVariables(...z)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${bd("f32",_)};
    var mean_square_vector = ${bd("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Xn(I,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Yr("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Yr("mean_square_vector",_)} / uniforms.norm_size ${n?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Xn(I,_,"x[j + offset]")};
      let f32scale = ${Xn(I,_,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${n?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Xn(I,_,"bias[j]")}`:""}
      );
    }

    ${y?"mean_data_output[global_idx] = mean":""};
    ${m?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},S=[{dims:o,dataType:e[0].dataType}];return y&&S.push({dims:v,dataType:1}),m&&S.push({dims:v,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${r};${n}`,inputDependencies:$},getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:E}),getShaderSource:x}},Q$=(e,t)=>{Ly(e.inputs),e.compute(Uy(e.inputs,t,e.outputCount))}}),Wy,Y$,RE=V(()=>{oe(),Yc(),Zc(),Wy=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Y$=e=>{Wy(e.inputs);let t=fi.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],n=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&n<8)e.compute(Qc(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=M.size(e.inputs[0].dims.slice(0,-2)),s=M.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,n]),u=e.inputs[1].reshape([1,n,r]),d=[1,a,r],f=[o,u];e.compute(ho(f,{activation:""},t,d),{inputs:f})}else e.compute(ho(e.inputs,{activation:""},t))}}}),Vy,Fy,qy,Z$,X$,ME=V(()=>{ae(),oe(),Pe(),le(),Vy=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],n=r.dims.length;if(r.dims[n-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!M.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(M.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,d=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(M.size(u)!==d)throw new Error("zeroPoints input size error.")}},Fy=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=M.size(o),d=e[1].dims[2]/4,f=e[0].dataType,p=Ae(t.k),h=Ae(d),v=Ae(s),_=o.concat([i,s]),$=i>1&&s/v%2===0?2:1,E=M.size(_)/v/$,y=64,m=[],x=[u,i,a/p],S=M.convertShape(e[1].dims).slice();S.splice(-1,1,d/h),m.push(...ne(x)),m.push(...ne(S)),m.push(...ne(e[2].dims)),e.length===4&&m.push(...ne(M.convertShape(e[3].dims)));let T=[u,i,s/v];m.push(...ne(T));let I=z=>{let b=x.length,N=B("a",e[0].dataType,b,p),A=B("b",12,S.length,h),q=B("scales",e[2].dataType,e[2].dims.length),j=[N,A,q],G=e.length===4?B("zero_points",12,e[3].dims.length):void 0;G&&j.push(G);let R=T.length,Q=X("output",e[0].dataType,R,v),K=qe(e[0].dataType),J=(()=>{switch(p){case 1:return`array<${K}, 8>`;case 2:return`mat4x2<${K}>`;case 4:return`mat2x4<${K}>`;default:throw new Error(`${p}-component is not supported.`)}})(),W=()=>{let L=`
          // reuse a data
            var input_offset = ${N.indicesToOffset(`${N.type.indices}(batch, row, word_offset)`)};
            var a_data: ${J};
            for (var j: u32 = 0; j < ${8/p}; j++) {
              a_data[j] = ${N.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let U=0;U<v*$;U++)L+=`
            b_value = ${h===1?`b${U}_data`:`b${U}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${J}(${Array.from({length:4},(ie,re)=>`${K}(b_value_lower[${re}]), ${K}(b_value_upper[${re}])`).join(", ")});
            b_dequantized_values = ${p===1?`${J}(${Array.from({length:8},(ie,re)=>`(b_quantized_values[${re}] - ${G?`zero_point${U}`:"zero_point"}) * scale${U}`).join(", ")});`:`(b_quantized_values - ${J}(${Array(8).fill(`${G?`zero_point${U}`:"zero_point"}`).join(",")})) * scale${U};`};
            workgroup_shared[local_id.x * ${$} + ${Math.floor(U/v)}]${v>1?`[${U%v}]`:""} += ${Array.from({length:8/p},(ie,re)=>`${p===1?`a_data[${re}] * b_dequantized_values[${re}]`:`dot(a_data[${re}], b_dequantized_values[${re}])`}`).join(" + ")};
          `;return L},P=()=>{let L=`
            var col_index = col * ${v};
            ${G?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${K}(8);`}
            `;for(let U=0;U<v*$;U++)L+=`
            let scale${U} = ${q.getByOffset("col_index * nBlocksPerCol + block")};
            ${G?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${G.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${U} = ${K}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return L},Z=()=>{let L=`col_index = col * ${v};`;for(let U=0;U<v*$;U++)L+=`
            let b${U}_data = ${A.getByIndices(`${A.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return L+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${J};
            var b_dequantized_values: ${J};`,L};return`
        var<workgroup> workgroup_shared: array<${Q.type.value}, ${$*y}>;
        ${z.declareVariables(...j,Q)}
        ${z.mainStart([y,1,1])}
          let output_indices = ${Q.offsetToIndices(`(global_idx / ${y}) * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${y}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/p};
            ${P()}
            for (var word: u32 = 0; word < ${d}; word += ${h}) {
              ${Z()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${W()}
                word_offset += ${8/p};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${$}) {
            var output_value: ${Q.type.value} = ${Q.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${y}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${$};
            }
            ${Q.setByIndices(`${Q.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${p};${h};${v};${$};${y}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x:E},programUniforms:m}),getShaderSource:I}},qy=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=M.size(o),d=e[1].dims[2]/4,f=e[0].dataType,p=Ae(t.k),h=Ae(d),v=o.concat([i,s]),_=128,$=s%8===0?8:s%4===0?4:1,E=_/$,y=E*h*8,m=y/p,x=y/t.blockSize,S=M.size(v)/$,T=[],I=[u,i,a/p],z=M.convertShape(e[1].dims).slice();z.splice(-1,1,d/h),T.push(...ne(I)),T.push(...ne(z)),T.push(...ne(e[2].dims)),e.length===4&&T.push(...ne(M.convertShape(e[3].dims)));let b=[u,i,s];T.push(...ne(b));let N=A=>{let q=I.length,j=B("a",e[0].dataType,q,p),G=B("b",12,z.length,h),R=B("scales",e[2].dataType,e[2].dims.length),Q=[j,G,R],K=e.length===4?B("zero_points",12,e[3].dims.length):void 0;K&&Q.push(K);let J=b.length,W=X("output",e[0].dataType,J),P=qe(e[0].dataType),Z=()=>{switch(p){case 1:return`
          let a_data0 = vec4<${P}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${P}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${P}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${P}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${p}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${j.type.value}, ${m}>;
        var<workgroup> inter_results: array<array<${W.type.value}, ${E}>, ${$}>;
        ${A.declareVariables(...Q,W)}
        ${A.mainStart([E,$,1])}
          let output_indices = ${W.offsetToIndices(`workgroup_index * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${x} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${m};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${m}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${j.getByIndices(`${j.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${j.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${x} + local_id.x;
            ${K?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${K.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${P}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${P}(8);`}
            let scale = ${R.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${G.getByIndices(`${G.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/p};
            for (var i: u32 = 0; i < ${h}; i++) {
              ${Z()}
              let b_value = ${h===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${P}>(${Array.from({length:4},(L,U)=>`${P}(b_value_lower[${U}]), ${P}(b_value_upper[${U}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${P}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(L,U)=>`${`dot(a_data${U}, b_dequantized_values[${U}])`}`).join(" + ")};
              word_offset += ${8/p};
            }
            workgroupBarrier();
          }

          if (local_idx < ${$}) {
            var output_value: ${W.type.value} = ${W.type.value}(0);
            for (var b = 0u; b < ${E}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${W.setByIndices(`${W.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${p};${h};${E};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:v,dataType:f}],dispatchGroup:{x:S},programUniforms:T}),getShaderSource:N}},Z$=(e,t)=>{Vy(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(qy(e.inputs,t)):e.compute(Fy(e.inputs,t))},X$=e=>_e(e)}),jy,Hy,Gy,Ky,Qy,Yy,Zy,Xy,J$,DE=V(()=>{ae(),oe(),le(),jy=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Hy=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
            k = i32(${e.indicesGet("indices",i)}) - ${te("uniforms.pads",i,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${te("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${te("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${n}
            value = x[offset];
          }
      `},Gy=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${te("uniforms.pads",i,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${te("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${te("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${te("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Ky=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${te("uniforms.pads",i,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${te("uniforms.x_shape",i,t)})) {
                  k = i32(${te("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${te("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Qy=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${te("uniforms.pads",i,r)};
                if (k < 0)  {
                  k += i32(${te("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${te("uniforms.x_shape",i,t)})) {
                  k -= i32(${te("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${te("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Yy=(e,t,r)=>{switch(r.mode){case 0:return Hy(e,t,r.pads.length);case 1:return Gy(e,t,r.pads.length);case 2:return Ky(e,t,r.pads.length);case 3:return Qy(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Zy=(e,t)=>{let r=M.padShape(e[0].dims.slice(),t.pads),n=e[0].dims,i=M.size(r),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...ne(e[0].dims,r));let o=["rank"],u=d=>{let f=X("output",e[0].dataType,r.length),p=B("x",e[0].dataType,n.length),h=p.type.value,v=Yy(f,n.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:s?h:"f32"}),`
            ${d.registerUniforms(_).declareVariables(p,f)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${v}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(M.size(r)/64)},programUniforms:a}),getShaderSource:u}},Xy=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),n=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+i]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:n,pads:s}}else return t},J$=(e,t)=>{jy(e.inputs);let r=Xy(e.inputs,t);e.compute(Zy(e.inputs,r),{inputs:[0]})}}),Ui,dl,cl,pl,fl,Jy,e0,hl,ml,e2,t2,gl,r2,n2,yl,i2,a2,s2,o2,PE=V(()=>{Mt(),ae(),oe(),le(),Ui=e=>{if(Ce.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},dl=(e,t,r)=>{let n=t.format==="NHWC",i=e.dims.slice();n&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],d=t.pads.slice();po.adjustPoolAttributes(r,i,s,o,u,d);let f=po.computePoolOutputShape(r,i,o,u,s,d,t.autoPad),p=Object.assign({},t);a?Object.assign(p,{kernelShape:s,strides:o,pads:d,dilations:u,cacheKey:t.cacheKey}):Object.assign(p,{kernelShape:s,strides:o,pads:d,cacheKey:t.cacheKey});let h=f.slice();return h.push(h.splice(1,1)[0]),[p,n?h:f]},cl=(e,t)=>{let r=t.format==="NHWC",n=M.size(e),i=M.size(t.kernelShape),a=[{type:12,data:n},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],p=!!(d+f);a.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:f}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let v=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],$=t.pads[t.pads.length/2-2],E=t.pads[t.pads.length-2];h=!!($+E),a.push({type:12,data:v},{type:12,data:_},{type:12,data:$},{type:12,data:E}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,p,h]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=M.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((d,f)=>d+f);return[a,s,!!u,!1,!1]}},pl=(e,t,r,n,i,a,s,o,u,d,f,p)=>{let h=i.format==="NHWC",v=t.type.value,_=X("output",t.type.tensor,n);if(i.kernelShape.length<=2){let $="",E="",y="",m=r-(h?2:1);if(f?$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${m}] < 0 || xIndices[${m}]
                      >= uniforms.x_shape[${m}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,i.kernelShape.length===2){let x=r-(h?3:2);p?E=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${x}] = indices[${x}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${x}] < 0 || xIndices[${x}] >= uniforms.x_shape[${x}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:E=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${x}] = indices[${x}] * uniforms.sh - uniforms.phStart + j;
                `,y=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${v}(${o});
              var pad = 0;
              ${E}
              ${$}
              ${y}
              ${s}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let $=i.kernelShape.length,E=i.pads.length,y="";return d?y=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:y=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${$}>;

              var value = ${v}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${$-1}u; j++) {
                  offsets[j] = offset / ${te("uniforms.kernelStrides","j",$)};
                  offset -= offsets[j] * ${te("uniforms.kernelStrides","j",$)};
                }
                offsets[${$-1}] = offset;

                isPad = false;
                for (var j = ${r-$}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${te("uniforms.strides",`j - ${r-$}u`,$)}
                    + offsets[j - ${r-$}u] - ${te("uniforms.pads","j - 2u",E)};
                  ${y}
              }
              ${s}

              output[global_idx] = value;
            }`}},fl=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Jy=e=>`${fl(e)};${e.countIncludePad}`,e0=e=>`${fl(e)};${e.storageOrder};${e.dilations}`,hl=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),ml=(e,t,r,n)=>{let[i,a]=dl(t,n,r),s=B("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",d="";i.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[f,p,h,v,_]=cl(a,i);f.push(...ne(t.dims,a));let $=["rank"];return{name:e,shaderCache:{hint:`${n.cacheKey};${h};${v};${_}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(M.size(a)/64)},programUniforms:f}),getShaderSource:E=>pl(E,s,t.dims.length,a.length,i,u,d,0,p,h,v,_)}},e2=e=>{let t=e.count_include_pad!==0,r=hl(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let n={countIncludePad:t,...r,cacheKey:""};return{...n,cacheKey:Jy(n)}},t2=(e,t)=>{Ui(e.inputs),e.compute(ml("AveragePool",e.inputs[0],!1,t))},gl={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},r2=e=>{let t=e.format;return{format:t,...gl,cacheKey:t}},n2=(e,t)=>{Ui(e.inputs),e.compute(ml("GlobalAveragePool",e.inputs[0],!0,t))},yl=(e,t,r,n)=>{let[i,a]=dl(t,n,r),s=`
      value = max(x_val, value);
    `,o="",u=B("x",t.dataType,t.dims.length),d=["rank"],[f,p,h,v,_]=cl(a,i);return f.push(...ne(t.dims,a)),{name:e,shaderCache:{hint:`${n.cacheKey};${h};${v};${_}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(M.size(a)/64)},programUniforms:f}),getShaderSource:$=>pl($,u,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,p,h,v,_)}},i2=(e,t)=>{Ui(e.inputs),e.compute(yl("MaxPool",e.inputs[0],!1,t))},a2=e=>{let t=e.storage_order,r=e.dilations,n=hl(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let i={storageOrder:t,dilations:r,...n,cacheKey:""};return{...i,cacheKey:e0(i)}},s2=e=>{let t=e.format;return{format:t,...gl,cacheKey:t}},o2=(e,t)=>{Ui(e.inputs),e.compute(yl("GlobalMaxPool",e.inputs[0],!0,t))}}),t0,r0,u2,l2,BE=V(()=>{ae(),oe(),Pe(),le(),t0=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,n)=>r===e[2].dims[n]).reduce((r,n)=>r&&n,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],n=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/n)||t.blockSize>Math.ceil(r/(n-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},r0=(e,t)=>{let r=M.normalizeAxis(t.axis,e[0].dims.length),n=e[0].dataType,i=n===3,a=e[0].dims,s=e[1].dataType,o=M.size(a),u=n===3||n===2,d=u?[Math.ceil(M.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,p=e.length>2?e[2]:void 0,h=p?u?[Math.ceil(M.size(p.dims)/4)]:p.dims:void 0,v=f.length===0||f.length===1&&f[0]===1,_=v===!1&&f.length===1,$=Ae(o),E=v&&(!u||$===4),y=E?$:1,m=E&&!u?$:1,x=B("input",u?12:n,d.length,m),S=B("scale",s,f.length),T=p?B("zero_point",u?12:n,h.length):void 0,I=X("output",s,a.length,y),z=[x,S];T&&z.push(T);let b=[d,f];p&&b.push(h);let N=[{type:12,data:o/y},{type:12,data:r},{type:12,data:t.blockSize},...ne(...b,a)],A=q=>{let j=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${q.registerUniforms(j).declareVariables(...z,I)}
      ${q.mainStart()}
          ${q.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${I.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${x.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${y===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${x.getByOffset("global_idx")};`};

          // Set scale input
          ${v?`let scale_value= ${S.getByOffset("0")}`:_?`
            let scale_index = ${I.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${S.getByOffset("scale_index")};`:`
            var scale_indices: ${S.type.indices} = output_indices;
            let index = ${S.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${S.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${S.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${T?v?u?`
                let zero_point_input = ${T.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${T.getByOffset("0")}`:_?u?`
                let zero_point_index = ${I.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${T.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${I.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${T.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${S.indicesToOffset("scale_indices")};
                let zero_point_input = ${T.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${T.getByIndices("scale_indices")};`:`let zero_point_value = ${u?i?"i32":"u32":x.type.value}(0);`};
      // Compute and write output
      ${I.setByOffset("global_idx",`${I.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:T?["rank","rank","rank"]:["rank","rank"]},getShaderSource:A,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/y/64),y:1,z:1},programUniforms:N})}},u2=(e,t)=>{t0(e.inputs,t),e.compute(r0(e.inputs,t))},l2=e=>_e({axis:e.axis,blockSize:e.blockSize})}),n0,i0,d2,LE=V(()=>{Mt(),ae(),le(),n0=(e,t,r)=>{let n=e===t,i=e<t&&r<0,a=e>t&&r>0;if(n||i||a)throw new Error("Range these inputs' contents are invalid.")},i0=(e,t,r,n)=>{let i=Math.abs(Math.ceil((t-e)/r)),a=[i],s=i,o=[{type:12,data:s},{type:n,data:e},{type:n,data:r},...ne(a)],u=d=>{let f=X("output",n,a.length),p=f.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:p},{name:"delta",type:p}];return`
        ${d.registerUniforms(h).declareVariables(f)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${p}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${n}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},d2=e=>{let t=0,r=0,n=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],n=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],n=e.inputs[2].getFloat32Array()[0]),Ce.webgpu.validateInputContent&&n0(t,r,n),e.compute(i0(t,r,n,e.inputs[0].dataType),{inputs:[]})}}),a0,s0,c2,p2,UE=V(()=>{ae(),oe(),Pe(),le(),a0=(e,t,r,n)=>{if(e!=="none"&&n!=="i32"&&n!=="u32"&&n!=="f32")throw new Error(`Input ${n} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return n==="i32"||n==="u32"?`atomicAdd(&${t}, bitcast<${n}>(${r}));`:`
              ${i}bitcast<${n}>(oldValue) + (${r})${a}`;case"max":return n==="i32"||n==="u32"?`atomicMax(&${t}, bitcast<${n}>(${r}));`:`
                ${i}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return n==="i32"||n==="u32"?`atomicMin(&${t}, bitcast<${n}>(${r}));`:`${i}min(bitcast<${n}>(oldValue), (${r}))${a}`;case"mul":return`${i}(bitcast<${n}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},s0=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r,a=1,s=Math.ceil(M.sizeToDimension(n,n.length-1)/a),o=n[n.length-1],u=M.sizeFromDimension(r,o),d=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...ne(e[1].dims,e[2].dims,i)],f=p=>{let h=B("indices",e[1].dataType,e[1].dims.length),v=B("updates",e[2].dataType,e[2].dims.length,a),_=t.reduction!=="none"&&t.reduction!==""?U1("output",e[0].dataType,i.length):X("output",e[0].dataType,i.length,a);return`
      ${p.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(h,v,_)}
      ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${a0(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:f}},c2=e=>_e({reduction:e.reduction}),p2=(e,t)=>{e.compute(s0(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),o0,u0,l0,vl,d0,c0,p0,f0,h0,m0,g0,y0,wl,v0,w0,_0,$0,x0,f2,h2,WE=V(()=>{ae(),oe(),Pe(),le(),o0=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},u0=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let n=new Array(r).fill(1);return t.forEach((i,a)=>n[i]=e[a]),n},l0=(e,t,r,n,i,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(f=>a.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(f=>n.push(f)),n.length!==0&&n.length!==d&&r>=18&&n.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");o0(n,t),t.axes.length>0&&u0(n,t.axes,d).forEach((f,p)=>n[p]=f)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(f=>i.push(Number(f))),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof n<"u"&&typeof i<"u"&&n.length>0&&i.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},vl=(e,t,r,n)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${n}(big / (${r}));
  let fract = ${n}(big % (${r})) / ${n}(${r});
  return whole + fract;
`,d0=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${vl("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${vl("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",c0=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",p0=(e,t,r)=>{let n=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?n:e.slice();return t.length>0?(t.forEach((a,s)=>{n[a]=i[s],n[s+r]=i[t.length+s]}),n):i},f0=(e,t,r,n)=>{let i=[];if(r.length>0)if(n.length>0){if(e.forEach(a=>i.push(a)),Math.max(...n)>e.length)throw new Error("axes is out of bound");n.forEach((a,s)=>i[a]=r[s])}else r.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},h0=(e,t,r)=>{let n=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=n),r.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(n,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},m0=(e,t,r,n,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${te("uniforms.scales","i",n)};
        var roi_low = ${te("uniforms.roi","i",i)};
        var roi_hi = ${te("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${te("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${te("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,g0=(e,t,r,n,i,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${te("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${te("uniforms.roi","i",a)};
          var roi_hi = ${te("uniforms.roi",`i + ${r.length}`,a)};
          var input_shape_i = ${te("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${te("uniforms.output_shape","i",n.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,y0=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${te("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,wl=(e,t,r,n)=>e.rank>n?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",v0=(e,t,r,n,i)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${wl(e,u,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${s}];
      var col:${d} = originalIndices[${o}];
      ${n?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},w0=(e,t,r,n,i,a,s,o,u,d)=>{let f=r.length===2,[p,h]=f?[0,1]:[2,3],v=e.type.value,_=$=>{let E=$===p?"row":"col";return`
      fn ${E}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${v} {
        var output_index = ${t.indicesGet("output_indices",$)};
        var originalIdx: ${v} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[$]},
        ${n[$]}, ${r[$]}, ${a[$]}, ${a[$]} + ${r.length});
        var fractOriginalIdx: ${v} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[$]} - 1))) {
          return ${u};
        }
        var data: array<${v}, 4> = array<${v}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${E}: ${v} = originalIdx + ${v}(i);
          if (${E} < 0 || ${E} >= ${r[$]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${E} = max(0, min(${E}, ${r[$]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",$,`u32(${E})`)};
          data[i + 1] = ${$===p?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${_(p)};
    ${_(h)};
  fn getCubicInterpolationCoefs(s: ${v}) -> array<${v}, 4> {
    var absS = abs(s);
    var coeffs: array<${v}, 4> = array<${v}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${v} = 1.0 - absS;
    var twoMinusAbsS: ${v} = 2.0 - absS;
    var onePlusAbsS: ${v} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${v}, 4>, coefs: array<${v}, 4>) -> ${v} {
    var coefsSum: ${v} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${v} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},_0=(e,t,r,n,i)=>{let[a,s,o,u,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${wl(e,d,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${s}];
      var height:${f} = originalIndices[${o}];
      var width:${f} = originalIndices[${u}];
      ${n?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},$0=(e,t,r,n,i,a)=>{let s=e.dims,o=p0(a,t.axes,s.length),u=f0(s,n,i,t.axes),d=n.slice();n.length===0&&(d=s.map((m,x)=>m===0?1:u[x]/m),t.keepAspectRatioPolicy!=="stretch"&&(u=h0(s,d,t)));let f=X("output",e.dataType,u.length),p=B("input",e.dataType,s.length),h=M.size(u),v=s.length===u.length&&s.every((m,x)=>m===u[x]),_=t.coordinateTransformMode==="tf_crop_and_resize",$=t.extrapolationValue,E=p.type.value,y=m=>`
      ${v?"":`
      ${d0(t.coordinateTransformMode,E)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${y0(p,s)};
              ${c0(t.nearestMode,r,E)};
              ${g0(p,f,s,u,d.length,o.length,_)};
              `;case"linear":return`
              ${m0(f,s,u,d.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${v0(p,f,s,_,$)}`;if(s.length===3||s.length===5)return`${_0(p,f,s,_,$)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${w0(p,f,s,u,d,o,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${m.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(p,f)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${v?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${p.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${p.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${v}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:d},{type:1,data:o},...ne(s,u)]})}},x0=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},f2=(e,t)=>{let r=[],n=[],i=[],a=x0(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");l0(e.inputs,t,a,r,n,i),e.compute($0(e.inputs[0],t,a,r,n,i),{inputs:[0]})},h2=e=>{let t=e.antialias,r=e.axes,n=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return _e({antialias:t,axes:r,coordinateTransformMode:n,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),b0,S0,m2,VE=V(()=>{ae(),oe(),le(),b0=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],n=e[2];if(t.dataType!==r.dataType||t.dataType!==n.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(n.dims.length!==1)throw new Error("Gamma must be 1D");if(n.dims[n.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},S0=(e,t,r,n)=>{let i=t.simplified,a=e[0].dims,s=M.size(a),o=a,u=s,d=a.slice(-1)[0],f=n?a.slice(0,-1).concat(1):[],p=!i&&e.length>3,h=e.length>4,v=n&&r>1,_=n&&r>2,$=r>3,E=64,y=Ae(d),m=[{type:12,data:u},{type:12,data:y},{type:12,data:d},{type:1,data:t.epsilon}],x=T=>{let I=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[B("x",e[0].dataType,e[0].dims,y),B("skip",e[1].dataType,e[1].dims,y),B("gamma",e[2].dataType,e[2].dims,y)];p&&z.push(B("beta",e[3].dataType,e[3].dims,y)),h&&z.push(B("bias",e[4].dataType,e[4].dims,y)),z.push(X("output",e[0].dataType,o,y)),v&&z.push(X("mean_output",1,f)),_&&z.push(X("inv_std_output",1,f)),$&&z.push(X("input_skip_bias_sum",e[0].dataType,o,y));let b=qe(e[0].dataType),N=qe(1,y);return`

      ${T.registerUniforms(I).declareVariables(...z)}
      var<workgroup> sum_shared : array<${N}, ${E}>;
      var<workgroup> sum_squared_shared : array<${N}, ${E}>;

      ${T.mainStart([E,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${E};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${E};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${E-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":b+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${$?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Xn(b,y,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${E};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Yr("sum",y)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Yr("square_sum",y)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${v?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${b}(mean)`}) *
            ${b}(inv_std_dev) * gamma[offset1d + i]
            ${p?"+ beta[offset1d + i]":""};
        }
      }`},S=[{dims:o,dataType:e[0].dataType}];return r>1&&S.push({dims:f,dataType:1}),r>2&&S.push({dims:f,dataType:1}),r>3&&S.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${y};${v};${_};${$}`,inputDependencies:e.map((T,I)=>"type")},getShaderSource:x,getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:m})}},m2=(e,t)=>{b0(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(S0(e.inputs,t,e.outputCount,!1),{outputs:r})}}),k0,Wi,E0,_l,T0,C0,g2,y2,FE=V(()=>{ae(),oe(),Pe(),le(),k0=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw new Error(`Input ${n} must be an array of int32 or int64`)})},Wi=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(n=>r.push(Number(n)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(n=>r.push(Number(n)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},E0=(e,t)=>{if(e.length>1){let r=Wi(e,1),n=Wi(e,2),i=Wi(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),_e({starts:r,ends:n,axes:i})}else return t},_l=(e,t,r,n,i)=>{let a=e;return e<0&&(a+=r[n[t]]),i[t]<0?Math.max(0,Math.min(a,r[n[t]]-1)):Math.max(0,Math.min(a,r[n[t]]))},T0=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${te("uniforms.input_shape","i",r.length)};
            let steps_i = ${te("uniforms.steps","i",r.length)};
            let signs_i = ${te("uniforms.signs","i",r.length)};
            let starts_i = ${te("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,C0=(e,t)=>{let r=e[0].dims,n=M.size(r),i=t.axes.length>0?M.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=Wi(e,4);a.forEach(y=>y!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((y,m)=>_l(y,m,r,i,a)),o=t.ends.map((y,m)=>_l(y,m,r,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let y=0;y<r.length;++y)i.includes(y)||(s.splice(y,0,0),o.splice(y,0,r[y]),a.splice(y,0,1));let u=a.map(y=>Math.sign(y));a.forEach((y,m,x)=>{if(y<0){let S=(o[m]-s[m])/y,T=s[m],I=T+S*a[m];s[m]=I,o[m]=T,x[m]=-y}});let d=r.slice(0);i.forEach((y,m)=>{d[y]=Math.ceil((o[y]-s[y])/a[y])});let f={dims:d,dataType:e[0].dataType},p=X("output",e[0].dataType,d.length),h=B("input",e[0].dataType,e[0].dims.length),v=M.size(d),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],$=[{type:12,data:v},{type:12,data:s},{type:6,data:u},{type:12,data:a},...ne(e[0].dims,d)],E=y=>`
      ${y.registerUniforms(_).declareVariables(h,p)}
        ${T0(h,p,r)}
        ${y.mainStart()}
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${p.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${p.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:E,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:$})}},g2=(e,t)=>{k0(e.inputs,t);let r=E0(e.inputs,t);e.compute(C0(e.inputs,r),{inputs:[0]})},y2=e=>{let t=e.starts,r=e.ends,n=e.axes;return _e({starts:t,ends:r,axes:n})}}),I0,z0,v2,w2,qE=V(()=>{ae(),oe(),Pe(),en(),le(),I0=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},z0=(e,t)=>{let r=e.inputs[0],n=r.dims,i=M.size(n),a=n.length,s=M.normalizeAxis(t.axis,a),o=s<n.length-1,u,d=[];o?(d=Array.from({length:a},(z,b)=>b),d[s]=a-1,d[a-1]=s,u=e.compute(St(r,d),{inputs:[r],outputs:[-1]})[0]):u=r;let f=u.dims,p=f[a-1],h=i/p,v=Ae(p),_=p/v,$=64;h===1&&($=256);let E=(z,b)=>b===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:b===2?`max(${z}.x, ${z}.y)`:b===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,y=B("x",u.dataType,u.dims,v),m=X("result",u.dataType,u.dims,v),x=y.type.value,S=qe(u.dataType)==="f32"?`var threadMax = ${x}(-3.4028234663852886e+38f);`:`var threadMax = ${x}(-65504.0h);`,T=z=>`
      var<workgroup> rowMaxShared : ${x};
      var<workgroup> rowSumShared : ${x};
      var<workgroup> threadShared : array<${x}, ${$}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${x} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${x}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${z.registerUniform("packedCols","i32").declareVariables(y,m)}
      ${z.mainStart($)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${$};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${S}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${x}(${E("threadShared[0]",v)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${x}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${x}(${Yr("threadShared[0]",v)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${x}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,I=e.compute({name:"Softmax",shaderCache:{hint:`${v};${$}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:u.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:_}]}),getShaderSource:T},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(St(I,d),{inputs:[I]})},v2=(e,t)=>{I0(e.inputs),z0(e,t)},w2=e=>_e({axis:e.axis})}),$l,O0,N0,A0,_2,jE=V(()=>{ae(),oe(),le(),$l=e=>Array.from(e.getBigInt64Array(),Number),O0=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if($l(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},N0=(e,t)=>{let r=[];for(let n=0;n<e.length;++n)r.push(e[n]*t[n]);return r},A0=(e,t)=>{let r=e[0].dims,n=t??$l(e[1]),i=N0(r,n),a=M.size(i),s=e[0].dataType,o=B("input",s,r.length),u=X("output",s,i.length),d=f=>`
      const inputShape = ${o.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(o,u)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ne(e[0].dims,i)]}),getShaderSource:d}},_2=e=>{O0(e.inputs),e.compute(A0(e.inputs),{inputs:[0]})}}),R0,M0,$2,HE=V(()=>{ae(),oe(),le(),R0=(e,t,r,n,i)=>{let a=X("output_data",i,r.length,4),s=B("a_data",t[1].dataType,t[1].dims.length,4),o=B("b_data",t[2].dataType,t[2].dims.length,4),u=B("c_data",t[0].dataType,t[0].dims.length,4),d,f=(p,h,v)=>`select(${h}, ${p}, ${v})`;if(!n)d=a.setByOffset("global_idx",f(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let p=(h,v,_="")=>{let $=`a_data[index_a${v}][component_a${v}]`,E=`b_data[index_b${v}][component_b${v}]`,y=`bool(c_data[index_c${v}] & (0xffu << (component_c${v} * 8)))`;return`
            let output_indices${v} = ${a.offsetToIndices(`global_idx * 4u + ${v}u`)};
            let offset_a${v} = ${s.broadcastedIndicesToOffset(`output_indices${v}`,a)};
            let offset_b${v} = ${o.broadcastedIndicesToOffset(`output_indices${v}`,a)};
            let offset_c${v} = ${u.broadcastedIndicesToOffset(`output_indices${v}`,a)};
            let index_a${v} = offset_a${v} / 4u;
            let index_b${v} = offset_b${v} / 4u;
            let index_c${v} = offset_c${v} / 4u;
            let component_a${v} = offset_a${v} % 4u;
            let component_b${v} = offset_b${v} % 4u;
            let component_c${v} = offset_c${v} % 4u;
            ${h}[${v}] = ${_}(${f($,E,y)});
          `};i===9?d=`
            var data = vec4<u32>(0);
            ${p("data",0,"u32")}
            ${p("data",1,"u32")}
            ${p("data",2,"u32")}
            ${p("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${p("output_data[global_idx]",0)}
            ${p("output_data[global_idx]",1)}
            ${p("output_data[global_idx]",2)}
            ${p("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},M0=e=>{let t=e[1].dims,r=e[2].dims,n=e[0].dims,i=e[1].dataType,a=!(M.areEqual(t,r)&&M.areEqual(r,n)),s=t,o=M.size(t);if(a){let d=fi.calcShape(fi.calcShape(t,r,!1),n,!1);if(!d)throw new Error("Can't perform where op on the given tensors");s=d,o=M.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>R0(d,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ne(n,t,r,s)]})}},$2=e=>{e.compute(M0(e.inputs))}}),x2,GE=V(()=>{oE(),jc(),uE(),lE(),dE(),cE(),pE(),yE(),wE(),_E(),$E(),xE(),bE(),SE(),kE(),EE(),TE(),CE(),IE(),zE(),OE(),NE(),AE(),RE(),ME(),W$(),DE(),PE(),BE(),LE(),UE(),qc(),WE(),H$(),VE(),FE(),qE(),q$(),jE(),en(),Hc(),HE(),x2=new Map([["Abs",[m_]],["Acos",[g_]],["Acosh",[y_]],["Add",[Z_]],["ArgMax",[c_,kd]],["ArgMin",[d_,kd]],["Asin",[v_]],["Asinh",[w_]],["Atan",[__]],["Atanh",[$_]],["Attention",[p_]],["AveragePool",[t2,e2]],["BatchNormalization",[f_]],["BiasAdd",[h_]],["BiasSplitGelu",[Y_]],["Cast",[b_,x_]],["Ceil",[k_]],["Clip",[S_]],["Concat",[o$,u$]],["Conv",[Od,zd]],["ConvTranspose",[v$,y$]],["Cos",[E_]],["Cosh",[T_]],["CumSum",[w$,_$]],["DepthToSpace",[$$,x$]],["DequantizeLinear",[u2,l2]],["Div",[X_]],["Einsum",[b$,S$]],["Elu",[C_,Yi]],["Equal",[J_]],["Erf",[I_]],["Exp",[z_]],["Expand",[k$]],["FastGelu",[E$]],["Floor",[O_]],["FusedConv",[Od,zd]],["Gather",[C$,T$]],["GatherElements",[R$,A$]],["GatherBlockQuantized",[O$,N$]],["GatherND",[I$,z$]],["Gelu",[N_]],["Gemm",[D$,M$]],["GlobalAveragePool",[n2,r2]],["GlobalMaxPool",[o2,s2]],["Greater",[n$]],["GreaterOrEqual",[a$]],["GridSample",[P$,B$]],["GroupQueryAttention",[G$]],["HardSigmoid",[U_,L_]],["InstanceNormalization",[K$]],["LayerNormalization",[Q$]],["LeakyRelu",[A_,Yi]],["Less",[i$]],["LessOrEqual",[s$]],["Log",[K_]],["MatMul",[Y$]],["MatMulNBits",[Z$,X$]],["MaxPool",[i2,a2]],["Mul",[e$]],["MultiHeadAttention",[U$,L$]],["Neg",[M_]],["Not",[R_]],["Pad",[J$]],["Pow",[t$]],["QuickGelu",[Q_,Yi]],["Range",[d2]],["Reciprocal",[D_]],["ReduceMin",[a_]],["ReduceMean",[e_]],["ReduceMax",[i_]],["ReduceSum",[o_]],["ReduceProd",[s_]],["ReduceL1",[t_]],["ReduceL2",[r_]],["ReduceLogSum",[l_]],["ReduceLogSumExp",[n_]],["ReduceSumSquare",[u_]],["Relu",[P_]],["Resize",[f2,h2]],["RotaryEmbedding",[j$]],["ScatterND",[p2,c2]],["Sigmoid",[B_]],["Sin",[W_]],["Sinh",[V_]],["Slice",[g2,y2]],["SkipLayerNormalization",[m2]],["Split",[V$,F$]],["Sqrt",[F_]],["Softmax",[v2,w2]],["Sub",[r$]],["Tan",[q_]],["Tanh",[j_]],["ThresholdedRelu",[G_,Yi]],["Tile",[_2]],["Transpose",[V1,F1]],["Where",[$2]]])}),b2,KE=V(()=>{Mt(),br(),le(),b2=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,n,i){or(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});i&&o.push({binding:o.length,resource:i});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:n};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...n),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Yt(e.programInfo.name)}dispose(){}build(e,t){or(e.name);let r=this.backend.device,n=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&n.push(`enable ${d.extension};`)});let i=W1(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${n.join(`
`)}
${i.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});he("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Yt(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,n=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&n<=i)return[t,r,n];let a=t*r*n,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),S2={};vi(S2,{WebGpuBackend:()=>k2});var D0,P0,B0,k2,QE=V(()=>{Mt(),ae(),br(),D1(),aE(),GE(),KE(),D0=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let n=0;n<e.length;++n){let i=e[n].dataType;switch(t[n]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let a=e[n].dims.length;r.push(`${i};${a}`);break}case"dims":{let a=e[n].dims.join(",");r.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[n]}`)}}return r.join("|")},P0=(e,t,r)=>{var i,a;let n=e.name;return(i=e.shaderCache)!=null&&i.hint&&(n+="["+e.shaderCache.hint+"]"),n+=":"+r+`:${D0(t,((a=e.shaderCache)==null?void 0:a.inputDependencies)??new Array(t.length).fill("dims"))}`,n},B0=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},k2=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],n={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=a=>t.features.has(a)&&r.push(a)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(n),this.adapterInfo=new B0(t.info||await t.requestAdapterInfo()),this.gpuDataManager=L1(this),this.programManager=new b2(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Uc(e.logLevel,!!e.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;or(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var n;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],s=a.kernelId,o=this.kernels.get(s),u=o.kernelType,d=o.kernelName,f=a.programName,p=a.inputTensorViews,h=a.outputTensorViews,v=t[i*2],_=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=v);let $=Number(v-this.queryTimeBase),E=Number(_-this.queryTimeBase);if(!Number.isSafeInteger($)||!Number.isSafeInteger(E))throw new RangeError("incorrect timestamp range");if((n=this.env.webgpu.profiling)!=null&&n.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:p.map(y=>({dims:y.dims,dataType:hr(y.dataType)})),outputsMetadata:h.map(y=>({dims:y.dims,dataType:hr(y.dataType)})),kernelId:s,kernelType:u,kernelName:d,programName:f,startTime:$,endTime:E});else{let y="";p.forEach((x,S)=>{y+=`input[${S}]: [${x.dims}] | ${hr(x.dataType)}, `});let m="";h.forEach((x,S)=>{m+=`output[${S}]: [${x.dims}] | ${hr(x.dataType)}, `}),console.log(`[profiling] kernel "${s}|${u}|${d}|${f}" ${y}${m}start time: ${$} ns, execution time: ${E-$} ns`)}uo("GPU",`${f}::${v}::${_}`)}e.unmap(),this.pendingQueries.delete(e)}),Yt()}run(e,t,r,n,i,a){or(e.name);let s=[];for(let m=0;m<t.length;++m){let x=t[m].data;if(x===0)continue;let S=this.gpuDataManager.get(x);if(!S)throw new Error(`no GPU data for input: ${x}`);s.push(S)}let{outputs:o,dispatchGroup:u,programUniforms:d}=e.getRunData(t),f=r.length===0?o.map((m,x)=>x):r;if(f.length!==o.length)throw new Error(`Output size ${f.length} must be equal to ${o.length}.`);let p=[],h=[];for(let m=0;m<o.length;++m){if(!Number.isInteger(f[m])||f[m]<-3||f[m]>=a)throw new Error(`Invalid output index: ${f[m]}`);if(f[m]===-3)continue;let x=f[m]===-1,S=f[m]===-2,T=x||S?i(o[m].dataType,o[m].dims):n(f[m],o[m].dataType,o[m].dims);if(p.push(T),T.data===0)continue;let I=this.gpuDataManager.get(T.data);if(!I)throw new Error(`no GPU data for output: ${T.data}`);if(x&&this.temporaryData.push(I),S){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(I)}h.push(I)}if(s.length!==t.length||h.length!==p.length){if(h.length===0)return Yt(e.name),p;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let v;if(d){let m=0,x=[];d.forEach(z=>{let b=typeof z.data=="number"?[z.data]:z.data;if(b.length===0)return;let N=z.type===10?2:4,A,q;z.type===10?(q=b.length>4?16:b.length>2?8:b.length*N,A=b.length>4?16:N*b.length):(q=b.length<=2?b.length*N:16,A=16),m=Math.ceil(m/q)*q,x.push(m);let j=z.type===10?8:4;m+=b.length>4?Math.ceil(b.length/j)*A:b.length*N});let S=16;m=Math.ceil(m/S)*S;let T=new ArrayBuffer(m);d.forEach((z,b)=>{let N=x[b],A=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(T,N,A.length).set(A);else if(z.type===12)new Uint32Array(T,N,A.length).set(A);else if(z.type===10)new Uint16Array(T,N,A.length).set(A);else if(z.type===1)new Float32Array(T,N,A.length).set(A);else throw new Error(`Unsupported uniform type: ${hr(z.type)}`)});let I=this.gpuDataManager.create(m,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(I.buffer,0,T,0,m),this.gpuDataManager.release(I.id),v={offset:0,size:m,buffer:I.buffer}}let _=this.programManager.normalizeDispatchGroupSize(u),$=_[1]===1&&_[2]===1,E=P0(e,t,$),y=this.programManager.getArtifact(E);if(y||(y=this.programManager.build(e,_),this.programManager.setArtifact(E,y),he("info",()=>`[artifact] key: ${E}, programName: ${e.name}`)),d&&y.uniformVariablesInfo){if(d.length!==y.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${y.uniformVariablesInfo.length}, got ${d.length} in program "${y.programInfo.name}".`);for(let m=0;m<d.length;m++){let x=d[m],S=x.type,T=typeof x.data=="number"?1:x.data.length,[I,z]=y.uniformVariablesInfo[m];if(S!==I||T!==z)throw new Error(`Uniform variable ${m} mismatch: expect type ${I} with size ${z}, got type ${S} with size ${T} in program "${y.programInfo.name}".`)}}if(he("info",()=>`[ProgramManager] run "${e.name}" (key=${E}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let m={kernelId:this.currentKernelId,programName:y.programInfo.name,inputTensorViews:t,outputTensorViews:p};this.pendingKernels.push(m),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(m)}return this.programManager.run(y,s,h,_,v),Yt(e.name),p}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,n){let i=x2.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:n,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let n=this.kernels.get(e);if(!n)throw new Error(`kernel not created: ${e}`);let i=n.kernelType,a=n.kernelName,s=n.kernelEntry,o=n.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),he("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${d}`)),1}finally{u&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${i}] ${a}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,n){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,n,a);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let n=await xd(this,e,t);return Wc(n.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){he("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){he("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){he("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let n=0;n<r;n++){let i=this.getComputePassEncoder(),a=e[n];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[n]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),E2={};vi(E2,{init:()=>T2});var $s,L0,T2,YE=V(()=>{ae(),br(),oe(),iE(),$s=class C2{constructor(t,r,n,i){this.module=t,this.dataType=r,this.data=n,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=M.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(M.size(t)!==M.size(this.dims))throw new Error("Invalid new shape");return new C2(this.module,this.dataType,this.data,t)}},L0=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let n=e.PTR_SIZE,i=r/e.PTR_SIZE,a=n===4?"i32":"i64";this.opKernelContext=Number(e.getValue(n*i++,a));let s=Number(e.getValue(n*i++,a));this.outputCount=Number(e.getValue(n*i++,a)),this.customDataOffset=Number(e.getValue(n*i++,"*")),this.customDataSize=Number(e.getValue(n*i++,a));let o=[];for(let u=0;u<s;u++){let d=Number(e.getValue(n*i++,a)),f=Number(e.getValue(n*i++,"*")),p=Number(e.getValue(n*i++,a)),h=[];for(let v=0;v<p;v++)h.push(Number(e.getValue(n*i++,a)));o.push(new $s(e,d,f,h))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var s;let r=((s=t==null?void 0:t.inputs)==null?void 0:s.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,n=(t==null?void 0:t.outputs)??[],i=(o,u,d)=>new $s(this.module,u,this.output(o,d),d),a=(o,u)=>{let d=hn(o,u);if(!d)throw new Error(`Unsupported data type: ${o}`);let f=d>0?this.backend.gpuDataManager.create(d).id:0;return new $s(this.module,o,f,u)};return this.backend.run(e,r,n,i,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let n=this.module.PTR_SIZE,i=n===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*n);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+n*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(n){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(r)}}},T2=async(e,t,r,n)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(QE(),Ta(S2)).WebGpuBackend,s=new a;await s.initialize(r,n),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,d,f=!1)=>{if(f)he("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),s.memcpy(Number(o),Number(u));else{he("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let p=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));s.upload(Number(u),p)}},async(o,u,d)=>{he("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>s.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,d,f)=>{he("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let p=new L0(t,s,Number(u));return s.computeKernel(Number(o),p,f)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new B1(r);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,d,f)=>a.ensureTensor(s,o,u,d,f),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),U0,Xc,Jc,Nr,W0,xl,go,ep,tp,bl,rp,np,ip,I2=V(()=>{Mt(),tE(),rE(),ae(),An(),Dc(),N1(),U0=(e,t)=>{ke()._OrtInit(e,t)!==0&&$e("Can't initialize onnxruntime.")},Xc=async e=>{U0(e.wasm.numThreads,co(e.logLevel))},Jc=async(e,t)=>{var n,i;(i=(n=ke()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let a=(YE(),Ta(E2)).init;t==="webgpu"&&await a("webgpu",ke(),e,r),t==="webnn"&&await a("webnn",ke(),e)}},Nr=new Map,W0=e=>{let t=ke(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&$e("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},xl=(e,t)=>{let r=ke(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&$e("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let d=r.HEAPU32[i/4+1],f=[];for(let p=0;p<d;p++){let h=Number(r.getValue(i+8+p*a,"*"));f.push(h!==0?r.UTF8ToString(h):Number(r.getValue(i+8+(p+d)*a,"*")))}return[o,u,f]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},go=e=>{let t=ke(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},ep=async(e,t)=>{var p,h,v,_;let r,n,i=ke();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=go(e);let a=0,s=0,o=0,u=[],d=[],f=[];try{if([s,u]=await O1(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let b=[];for(let N of t.externalData){let A=typeof N=="string"?N:N.path;b.push(Lc(typeof N=="string"?N:N.data).then(q=>{i.mountExternalData(A,q)}))}await Promise.all(b)}for(let b of(t==null?void 0:t.executionProviders)??[])if((typeof b=="string"?b:b.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof b!="string"){let N=b,A=N==null?void 0:N.context,q=N==null?void 0:N.gpuDevice,j=N==null?void 0:N.deviceType,G=N==null?void 0:N.powerPreference;A?i.currentContext=A:q?i.currentContext=await i.webnnCreateMLContext(q):i.currentContext=await i.webnnCreateMLContext({deviceType:j,powerPreference:G})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(p=i.webgpuOnCreateSession)==null||p.call(i,a),a===0&&$e("Can't create a session."),(h=i.jsepOnCreateSession)==null||h.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[$,E]=W0(a),y=!!(t!=null&&t.enableGraphCapture),m=[],x=[],S=[],T=[],I=[];for(let b=0;b<$;b++){let[N,A,q]=xl(a,b);N===0&&$e("Can't get an input name."),d.push(N);let j=i.UTF8ToString(N);m.push(j),S.push(A===0?{name:j,isTensor:!1}:{name:j,isTensor:!0,type:hr(A),shape:q})}for(let b=0;b<E;b++){let[N,A,q]=xl(a,b+$);N===0&&$e("Can't get an output name."),f.push(N);let j=i.UTF8ToString(N);x.push(j),T.push(A===0?{name:j,isTensor:!1}:{name:j,isTensor:!0,type:hr(A),shape:q});{if(y&&(t==null?void 0:t.preferredOutputLocation)===void 0){I.push("gpu-buffer");continue}let G=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[j])??"cpu",R=i.webnnIsGraphOutput;if(G==="cpu"&&R&&R(a,j)){I.push("ml-tensor-cpu-output");continue}if(G!=="cpu"&&G!=="cpu-pinned"&&G!=="gpu-buffer"&&G!=="ml-tensor")throw new Error(`Not supported preferred output location: ${G}.`);if(y&&G!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${G}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);I.push(G)}}let z=null;return I.some(b=>b==="gpu-buffer"||b==="ml-tensor"||b==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&$e("Can't create IO binding."),z={handle:o,outputPreferredLocations:I,outputPreferredLocationsEncoded:I.map(b=>b==="ml-tensor-cpu-output"?"ml-tensor":b).map(b=>_d(b))}),Nr.set(a,[a,d,f,z,y,!1]),[a,m,x,S,T]}catch($){throw d.forEach(E=>i._OrtFree(E)),f.forEach(E=>i._OrtFree(E)),o!==0&&i._OrtReleaseBinding(o)!==0&&$e("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&$e("Can't release session."),$}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&$e("Can't release session options."),u.forEach($=>i._free($)),(_=i.unmountExternalData)==null||_.call(i)}},tp=e=>{var u,d,f;let t=ke(),r=Nr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&$e("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&$e("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(d=t.webnnOnReleaseSession)==null||d.call(t,e),(f=t.webgpuOnReleaseSession)==null||f.call(t,e),i.forEach(p=>t._OrtFree(p)),a.forEach(p=>t._OrtFree(p)),t._OrtReleaseSession(n)!==0&&$e("Can't release session."),Nr.delete(e)},bl=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=ke(),u=o.PTR_SIZE,d=e[0],f=e[1],p=e[3],h=p,v,_;if(d==="string"&&(p==="gpu-buffer"||p==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&p!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(p==="gpu-buffer"){let y=e[2].gpuBuffer;_=hn(fn(d),f);{let m=o.jsepRegisterBuffer;if(!m)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=m(n,a,y,_)}}else if(p==="ml-tensor"){let y=e[2].mlTensor;_=hn(fn(d),f);let m=o.webnnRegisterMLTensor;if(!m)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=m(n,y,fn(d),f)}else{let y=e[2];if(Array.isArray(y)){_=u*y.length,v=o._malloc(_),r.push(v);for(let m=0;m<y.length;m++){if(typeof y[m]!="string")throw new TypeError(`tensor data at index ${m} is not a string`);o.setValue(v+m*u,Ht(y[m],r),"*")}}else{let m=o.webnnIsGraphInput,x=o.webnnIsGraphOutput;if(d!=="string"&&m&&x){let S=o.UTF8ToString(i);if(m(n,S)||x(n,S)){let T=fn(d);_=hn(T,f),h="ml-tensor";let I=o.webnnCreateTemporaryTensor,z=o.webnnUploadTensor;if(!I||!z)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let b=await I(n,T,f);z(b,new Uint8Array(y.buffer,y.byteOffset,y.byteLength)),v=b}else _=y.byteLength,v=o._malloc(_),r.push(v),o.HEAPU8.set(new Uint8Array(y.buffer,y.byteOffset,_),v)}else _=y.byteLength,v=o._malloc(_),r.push(v),o.HEAPU8.set(new Uint8Array(y.buffer,y.byteOffset,_),v)}}let $=o.stackSave(),E=o.stackAlloc(4*f.length);try{f.forEach((m,x)=>o.setValue(E+x*u,m,u===4?"i32":"i64"));let y=o._OrtCreateTensor(fn(d),v,_,E,f.length,_d(h));y===0&&$e(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(y)}finally{o.stackRestore($)}},rp=async(e,t,r,n,i,a)=>{var j,G,R,Q;let s=ke(),o=s.PTR_SIZE,u=Nr.get(e);if(!u)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=u[0],f=u[1],p=u[2],h=u[3],v=u[4],_=u[5],$=t.length,E=n.length,y=0,m=[],x=[],S=[],T=[],I=[],z=s.stackSave(),b=s.stackAlloc($*o),N=s.stackAlloc($*o),A=s.stackAlloc(E*o),q=s.stackAlloc(E*o);try{[y,m]=z1(a),$n("wasm prepareInputOutputTensor");for(let P=0;P<$;P++)await bl(r[P],x,T,e,f[t[P]],t[P],v);for(let P=0;P<E;P++)await bl(i[P],S,T,e,p[n[P]],$+n[P],v);xn("wasm prepareInputOutputTensor");for(let P=0;P<$;P++)s.setValue(b+P*o,x[P],"*"),s.setValue(N+P*o,f[t[P]],"*");for(let P=0;P<E;P++)s.setValue(A+P*o,S[P],"*"),s.setValue(q+P*o,p[n[P]],"*");if(h&&!_){let{handle:P,outputPreferredLocations:Z,outputPreferredLocationsEncoded:L}=h;if(f.length!==$)throw new Error(`input count from feeds (${$}) is expected to be always equal to model's input count (${f.length}).`);$n("wasm bindInputsOutputs");for(let U=0;U<$;U++){let ie=t[U];await s._OrtBindInput(P,f[ie],x[U])!==0&&$e(`Can't bind input[${U}] for session=${e}.`)}for(let U=0;U<E;U++){let ie=n[U];(j=i[U])!=null&&j[3]?(I.push(S[U]),s._OrtBindOutput(P,p[ie],S[U],0)!==0&&$e(`Can't bind pre-allocated output[${U}] for session=${e}.`)):s._OrtBindOutput(P,p[ie],0,L[ie])!==0&&$e(`Can't bind output[${U}] to ${Z[U]} for session=${e}.`)}xn("wasm bindInputsOutputs"),Nr.set(e,[d,f,p,h,v,!0])}(G=s.jsepOnRunStart)==null||G.call(s,d),(R=s.webnnOnRunStart)==null||R.call(s,d);let K;h?K=await s._OrtRunWithBinding(d,h.handle,E,A,y):K=await s._OrtRun(d,N,b,$,q,E,A,y),K!==0&&$e("failed to call OrtRun().");let J=[],W=[];$n("wasm ProcessOutputTensor");for(let P=0;P<E;P++){let Z=Number(s.getValue(A+P*o,"*"));if(Z===S[P]||I.includes(S[P])){J.push(i[P]),Z!==S[P]&&s._OrtReleaseTensor(Z)!==0&&$e("Can't release tensor.");continue}let L=s.stackSave(),U=s.stackAlloc(4*o),ie=!1,re,xe=0;try{s._OrtGetTensorData(Z,U,U+o,U+2*o,U+3*o)!==0&&$e(`Can't access output tensor data on index ${P}.`);let Xe=o===4?"i32":"i64",gt=Number(s.getValue(U,Xe));xe=s.getValue(U+o,"*");let wi=s.getValue(U+o*2,"*"),Ra=Number(s.getValue(U+o*3,Xe)),yt=[];for(let Ee=0;Ee<Ra;Ee++)yt.push(Number(s.getValue(wi+Ee*o,Xe)));s._OrtFree(wi)!==0&&$e("Can't free memory for tensor dims.");let lt=yt.reduce((Ee,se)=>Ee*se,1);re=hr(gt);let Sr=h==null?void 0:h.outputPreferredLocations[n[P]];if(re==="string"){if(Sr==="gpu-buffer"||Sr==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ee=[];for(let se=0;se<lt;se++){let vt=s.getValue(xe+se*o,"*"),Ma=s.getValue(xe+(se+1)*o,"*"),_i=se===lt-1?void 0:Ma-vt;Ee.push(s.UTF8ToString(vt,_i))}J.push([re,yt,Ee,"cpu"])}else if(Sr==="gpu-buffer"&&lt>0){let Ee=s.jsepGetBuffer;if(!Ee)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let se=Ee(xe),vt=hn(gt,lt);if(vt===void 0||!Pc(re))throw new Error(`Unsupported data type: ${re}`);ie=!0,J.push([re,yt,{gpuBuffer:se,download:s.jsepCreateDownloader(se,vt,re),dispose:()=>{s._OrtReleaseTensor(Z)!==0&&$e("Can't release tensor.")}},"gpu-buffer"])}else if(Sr==="ml-tensor"&&lt>0){let Ee=s.webnnEnsureTensor,se=s.webnnIsGraphInputOutputTypeSupported;if(!Ee||!se)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(hn(gt,lt)===void 0||!Bc(re))throw new Error(`Unsupported data type: ${re}`);if(!se(e,re,!1))throw new Error(`preferredLocation "ml-tensor" for ${re} output is not supported by current WebNN Context.`);let vt=await Ee(e,xe,gt,yt,!1);ie=!0,J.push([re,yt,{mlTensor:vt,download:s.webnnCreateMLTensorDownloader(xe,re),dispose:()=>{s.webnnReleaseTensorId(xe),s._OrtReleaseTensor(Z)}},"ml-tensor"])}else if(Sr==="ml-tensor-cpu-output"&&lt>0){let Ee=s.webnnCreateMLTensorDownloader(xe,re)(),se=J.length;ie=!0,W.push((async()=>{let vt=[se,await Ee];return s.webnnReleaseTensorId(xe),s._OrtReleaseTensor(Z),vt})()),J.push([re,yt,[],"cpu"])}else{let Ee=Mo(re),se=new Ee(lt);new Uint8Array(se.buffer,se.byteOffset,se.byteLength).set(s.HEAPU8.subarray(xe,xe+se.byteLength)),J.push([re,yt,se,"cpu"])}}finally{s.stackRestore(L),re==="string"&&xe&&s._free(xe),ie||s._OrtReleaseTensor(Z)}}h&&!v&&(s._OrtClearBoundOutputs(h.handle)!==0&&$e("Can't clear bound outputs."),Nr.set(e,[d,f,p,h,v,!1]));for(let[P,Z]of await Promise.all(W))J[P][2]=Z;return xn("wasm ProcessOutputTensor"),J}finally{(Q=s.webnnOnRunEnd)==null||Q.call(s,d),s.stackRestore(z),x.forEach(K=>s._OrtReleaseTensor(K)),S.forEach(K=>s._OrtReleaseTensor(K)),T.forEach(K=>s._free(K)),y!==0&&s._OrtReleaseRunOptions(y),m.forEach(K=>s._free(K))}},np=e=>{let t=ke(),r=Nr.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&$e("Can't get an profile file name."),t._OrtFree(i)},ip=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),Ar,dt,Bn,Vi,Fi,xs,Sl,bs,on,un,V0,z2,O2,N2,A2,R2,M2,D2,P2=V(()=>{Mt(),I2(),An(),Rc(),Ar=()=>!!Ce.wasm.proxy&&typeof document<"u",Bn=!1,Vi=!1,Fi=!1,bs=new Map,on=(e,t)=>{let r=bs.get(e);r?r.push(t):bs.set(e,[t])},un=()=>{if(Bn||!Vi||Fi||!dt)throw new Error("worker not ready")},V0=e=>{switch(e.data.type){case"init-wasm":Bn=!1,e.data.err?(Fi=!0,Sl[1](e.data.err)):(Vi=!0,Sl[0]()),xs&&(URL.revokeObjectURL(xs),xs=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=bs.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},z2=async()=>{if(!Vi){if(Bn)throw new Error("multiple calls to 'initWasm()' detected.");if(Fi)throw new Error("previous call to 'initWasm()' failed.");if(Bn=!0,Ar())return new Promise((e,t)=>{dt==null||dt.terminate(),C1().then(([r,n])=>{try{dt=n,dt.onerror=a=>t(a),dt.onmessage=V0,Sl=[e,t];let i={type:"init-wasm",in:Ce};!i.in.wasm.wasmPaths&&(r||wd)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.jsep-C887KxcQ.wasm",import.meta.url).href}),dt.postMessage(i),xs=r}catch(i){t(i)}},t)});try{await Mc(Ce.wasm),await Xc(Ce),Vi=!0}catch(e){throw Fi=!0,e}finally{Bn=!1}}},O2=async e=>{if(Ar())return un(),new Promise((t,r)=>{on("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:Ce}};dt.postMessage(n)});await Jc(Ce,e)},N2=async e=>Ar()?(un(),new Promise((t,r)=>{on("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};dt.postMessage(n,[e.buffer])})):go(e),A2=async(e,t)=>{if(Ar()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return un(),new Promise((r,n)=>{on("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),dt.postMessage(i,a)})}else return ep(e,t)},R2=async e=>{if(Ar())return un(),new Promise((t,r)=>{on("release",[t,r]);let n={type:"release",in:e};dt.postMessage(n)});tp(e)},M2=async(e,t,r,n,i,a)=>{if(Ar()){if(r.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return un(),new Promise((s,o)=>{on("run",[s,o]);let u=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:u,outputIndices:n,options:a}};dt.postMessage(d,ip(u))})}else return rp(e,t,r,n,i,a)},D2=async e=>{if(Ar())return un(),new Promise((t,r)=>{on("end-profiling",[t,r]);let n={type:"end-profiling",in:e};dt.postMessage(n)});np(e)}}),kl,F0,B2,ZE=V(()=>{Mt(),P2(),ae(),Ac(),N1(),kl=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},F0=e=>{switch(e[3]){case"cpu":return new Gt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Pc(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return Gt.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!Bc(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return Gt.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},B2=class{async fetchModelAndCopyToWasmMemory(e){return N2(await Lc(e))}async loadModel(e,t){or();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await A2(r,t),Yt()}async dispose(){return R2(this.sessionId)}async run(e,t,r){or();let n=[],i=[];Object.entries(e).forEach(p=>{let h=p[0],v=p[1],_=this.inputNames.indexOf(h);if(_===-1)throw new Error(`invalid input '${h}'`);n.push(v),i.push(_)});let a=[],s=[];Object.entries(t).forEach(p=>{let h=p[0],v=p[1],_=this.outputNames.indexOf(h);if(_===-1)throw new Error(`invalid output '${h}'`);a.push(v),s.push(_)});let o=n.map((p,h)=>kl(p,()=>`input "${this.inputNames[i[h]]}"`)),u=a.map((p,h)=>p?kl(p,()=>`output "${this.outputNames[s[h]]}"`):null),d=await M2(this.sessionId,i,o,s,u,r),f={};for(let p=0;p<d.length;p++)f[this.outputNames[s[p]]]=a[p]??F0(d[p]);return Yt(),f}startProfiling(){}endProfiling(){D2(this.sessionId)}}}),L2={};vi(L2,{OnnxruntimeWebAssemblyBackend:()=>Rd,initializeFlags:()=>Ad,wasmBackend:()=>U2});var Ad,Rd,U2,XE=V(()=>{Mt(),P2(),ZE(),Ad=()=>{(typeof Ce.wasm.initTimeout!="number"||Ce.wasm.initTimeout<0)&&(Ce.wasm.initTimeout=0);let e=Ce.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ce.wasm.simd=!1),typeof Ce.wasm.proxy!="boolean"&&(Ce.wasm.proxy=!1),typeof Ce.wasm.trace!="boolean"&&(Ce.wasm.trace=!1),typeof Ce.wasm.numThreads!="number"||!Number.isInteger(Ce.wasm.numThreads)||Ce.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ce.wasm.numThreads=1;else{let t=typeof navigator>"u"?Pk("node:os").cpus().length:navigator.hardwareConcurrency;Ce.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Rd=class{async init(e){Ad(),await z2(),await O2(e)}async createInferenceSessionHandler(e,t){let r=new B2;return await r.loadModel(e,t),r}},U2=new Rd});Mt();Mt();Mt();var JE="1.24.3";{let e=(XE(),Ta(L2)).wasmBackend;Zn("webgpu",e,5),Zn("webnn",e,5),Zn("cpu",e,10),Zn("wasm",e,10)}Object.defineProperty(Ce.versions,"web",{value:JE,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Jn=null,vn=null;const Md=640,eT=.5,tT=.45;async function rT(){if(vn)return vn;try{return vn=await(await fetch("/model/classes.json")).json(),vn}catch(e){throw console.error("Failed to load classes:",e),e}}async function nT(){if(Jn)return Jn;try{const e="/model/yolov26.onnx",t={executionProviders:["webgl","wasm"],graphOptimizationLevel:"all"};return Jn=await Nc.create(e,t),console.log("YOLOv26 model loaded successfully"),Jn}catch(e){throw console.error("Failed to load YOLOv26 model:",e),e}}function iT(e,t,r){const n=Md,i=document.createElement("canvas");i.width=n,i.height=n;const a=i.getContext("2d");a.drawImage(e,0,0,n,n);const s=a.getImageData(0,0,n,n),{data:o}=s,u=new Float32Array(1*3*n*n);for(let d=0;d<n*n;d++){const f=o[d*4]/255,p=o[d*4+1]/255,h=o[d*4+2]/255;u[d]=f,u[n*n+d]=p,u[2*n*n+d]=h}return u}function aT(e,t,r,n,i,a){const s=(e-r/2)*i,o=(t-n/2)*a,u=(e+r/2)*i,d=(t+n/2)*a;return[s,o,u,d]}function sT(e,t){const[r,n,i,a]=e,[s,o,u,d]=t,f=Math.max(r,s),p=Math.max(n,o),h=Math.min(i,u),v=Math.min(a,d),_=Math.max(0,h-f)*Math.max(0,v-p),$=(i-r)*(a-n),E=(u-s)*(d-o),y=$+E-_;return _/(y+1e-6)}function oT(e,t){if(e.length===0)return[];e.sort((i,a)=>a.confidence-i.confidence);const r=[],n=new Set;for(let i=0;i<e.length;i++)if(!n.has(i)){r.push(e[i]);for(let a=i+1;a<e.length;a++){if(n.has(a))continue;sT(e[i].box,e[a].box)>t&&n.add(a)}}return r}async function uT(e,t,r){if(!Jn)throw new Error("Model not loaded");const n=document.createElement("canvas");n.width=t,n.height=r,n.getContext("2d").drawImage(e,0,0,t,r);const a=iT(n),s=new Gt("float32",a,[1,3,Md,Md]),o=await Jn.run({images:s}),u=Object.keys(o)[0],d=o[u].data,f=d.length/6,p=[],h=(vn==null?void 0:vn.classes)||["person","wall","pole","vehicle","stairs","animal"];for(let v=0;v<f;v++){const[_,$,E,y,m,x]=[d[v*6],d[v*6+1],d[v*6+2],d[v*6+3],d[v*6+4],d[v*6+5]];if(m<eT)continue;const S=h[Math.floor(x)]||"unknown",[T,I,z,b]=aT(_,$,E,y,1,1);p.push({box:[T,I,z,b],confidence:m,classId:Math.floor(x),className:S,originalWidth:z-T,originalHeight:b-I,centerX:(T+z)/2,centerY:(I+b)/2})}return oT(p,tT)}let W2=1;const lT=10,cn=new Map;function dT(){W2=1,cn.clear()}function cT(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function q0(e){const[t,r,n,i]=e;return{x:(t+n)/2,y:(r+i)/2}}function pT(e,t){const r=t/3;return e<r?"left":e<2*r?"center":"right"}function fT(e,t,r){const n=e.filter(u=>u.className==="person");if(n.length===0)return cn.forEach((u,d)=>{u.disappearedFrames++}),[];const i=n.map(u=>({centroid:q0(u.box),detection:u,zone:pT(q0(u.box).x,t)})),a=new Set,s=[];cn.forEach((u,d)=>{if(a.has(d))return;let f=1/0,p=null;if(i.forEach((h,v)=>{if(a.has(`new-${v}`))return;const _=cT({x:u.centroid.x,y:u.centroid.y},h.centroid);_<f&&(f=_,p={...h,id:v})}),p&&f<100){a.add(`new-${p.id}`),a.add(d);const h={id:d,centroid:p.centroid,zone:p.zone,previousCentroid:u.centroid,previousZone:u.zone,detection:p.detection,disappearedFrames:0,firstSeen:u.firstSeen,lastSeen:Date.now()};cn.set(d,h),s.push(h)}else u.disappearedFrames++}),i.forEach((u,d)=>{if(!a.has(`new-${d}`)){const f=W2++,p={id:f,centroid:u.centroid,zone:u.zone,previousCentroid:null,previousZone:null,detection:u.detection,disappearedFrames:0,firstSeen:Date.now(),lastSeen:Date.now()};cn.set(f,p),s.push(p)}});const o=[];return cn.forEach((u,d)=>{u.disappearedFrames>lT&&o.push(d)}),o.forEach(u=>cn.delete(u)),s}const hT=15;function mT(e,t){return t?Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2)):0}function gT(e){return e>hT}function yT(e){return e.map(t=>{const r=mT(t.centroid,t.previousCentroid),n=gT(r)?"moving":"standing",i=vT(t.centroid,t.previousCentroid);return{id:t.id,zone:t.zone,movement:n,direction:i,displacement:r,detection:t.detection}})}function vT(e,t){if(!t)return"unknown";const r=e.x-t.x,n=e.y-t.y;return Math.abs(r)>Math.abs(n)?r>0?"right":"left":n>0?"down":"up"}function wT(e,t){if(!e)return!1;const[r,,n]=e.box;return(n-r)/t*100>40}function _T(){var e;return((e=window.speechSynthesis)==null?void 0:e.speaking)||!1}function V2(e){return new Promise((t,r)=>{if(F2(),!window.speechSynthesis){console.warn("Speech synthesis not supported"),t();return}const n=new SpeechSynthesisUtterance(e);n.rate=1,n.pitch=1,n.volume=1;const i=window.speechSynthesis.getVoices(),a=i.find(s=>s.lang.startsWith("en"))||i[0];a&&(n.voice=a),n.onstart=()=>{console.log("Speech started:",e)},n.onend=()=>{console.log("Speech ended:",e),t()},n.onerror=s=>{console.error("Speech error:",s.error),t()},window.speechSynthesis.speak(n)})}function F2(){window.speechSynthesis&&window.speechSynthesis.cancel()}function $T(){return new Promise(e=>{window.speechSynthesis.getVoices().length>0?e():window.speechSynthesis.onvoiceschanged=()=>{e()}})}async function xT(){await V2("System ready. Press start to begin obstacle detection.")}const bT=3e3,ua="critical",q2="normal";let fr=[],j2=new Map,la=!1,yo=!1;function vo(e,t=q2){const r={text:e,priority:t,timestamp:Date.now(),id:`${e}-${Date.now()}`};if(t===ua)fr.unshift(r),yo=!0,j0();else{const n=j2.get(e)||0;if(Date.now()-n<bT){console.log(`Skipping duplicate alert: ${e}`);return}fr.push(r),la||j0()}}async function j0(){if(!la){for(la=!0;fr.length>0;){if(yo&&fr[0].priority!==ua){const t=fr.find(r=>r.priority===ua);t&&(fr=[t,...fr.filter(r=>r.priority!==ua)])}const e=fr.shift();if(!e)break;for(;_T();)await new Promise(t=>setTimeout(t,100));await V2(e.text),j2.set(e.text,Date.now()),await new Promise(t=>setTimeout(t,500))}yo=!1,la=!1}}function ST(e){const t={left:0,center:1,right:2};[...e].sort((n,i)=>{const a=t[n.zone]??1,s=t[i.zone]??1;return a-s}).forEach((n,i)=>{const a=n.movement==="moving"?"moving":"standing",s=n.zone?` ${n.zone}`:"",o=`Person ${a}${s}`;setTimeout(()=>{vo(o,q2)},i*2e3)})}function kT(e){let t="";e>60?t="extremely close":e>50?t="very close":t="close",vo(`Wall ${t} in front`,ua)}function ET(){fr=[],la=!1}function TT(){ET(),F2(),yo=!1}const H0=150;function CT(){const[e,t]=ve.useState(!1),[r,n]=ve.useState(!1),[i,a]=ve.useState(!1),[s,o]=ve.useState([]),[u,d]=ve.useState(0),[f,p]=ve.useState(0),[h,v]=ve.useState(null),_=ve.useRef(null),$=ve.useRef(null);ve.useRef(0);const E=ve.useRef(0),y=ve.useRef(null),m=ve.useRef(0),x=ve.useRef(0),S=5e3,T=4e3;ve.useEffect(()=>((async()=>{try{await $T(),await rT(),await nT(),t(!0),setTimeout(()=>{xT()},1e3)}catch(q){console.error("Initialization error:",q),v(q.message)}})(),()=>{N()}),[]),ve.useEffect(()=>(i?y.current=setInterval(()=>{p(E.current),E.current=0},1e3):y.current&&clearInterval(y.current),()=>{y.current&&clearInterval(y.current)}),[i]);const I=ve.useCallback(A=>{_.current=A,n(!0)},[]),z=ve.useCallback(async()=>{if(!_.current||!i)return;const A=Date.now(),q=_.current,j=q.videoWidth||640,G=q.videoHeight||480;try{const Q=(await uT(q,j,G)).map(W=>({...W,box:W.box.map((P,Z)=>P*(Z%2===0?j:G)),centerX:W.centerX*j,centerY:W.centerY*G,originalWidth:W.originalWidth*j,originalHeight:W.originalHeight*G}));o(Q),d(Q.length),E.current++;const K=Q.find(W=>W.className==="wall");if(K&&wT(K,j)){const W=K.originalWidth/j*100;A-m.current>S&&(kT(W),m.current=A)}const J=fT(Q,j,G);if(J.length>0){const W=yT(J);A-x.current>T&&(ST(W),x.current=A)}$.current=setTimeout(()=>{requestAnimationFrame(z)},H0)}catch(R){console.error("Detection error:",R),$.current=setTimeout(()=>{requestAnimationFrame(z)},H0)}},[i]),b=ve.useCallback(()=>{if(!e||!_.current){console.warn("Cannot start: model not loaded or video not ready");return}a(!0),dT(),m.current=0,x.current=0,vo("Detection started"),z()},[e,z]),N=ve.useCallback(()=>{a(!1),$.current&&(clearTimeout($.current),$.current=null),TT(),o([]),d(0),vo("Detection stopped")},[]);return ue.jsxs("div",{className:"app",children:[ue.jsxs("header",{className:"app-header",children:[ue.jsx("h1",{children:"Blind Navigation AI"}),ue.jsx("p",{className:"subtitle",children:"Real-time obstacle detection and voice guidance"})]}),ue.jsxs("main",{className:"app-main",children:[ue.jsxs("div",{className:"camera-container",children:[ue.jsx(Ok,{onVideoReady:I,isActive:r}),ue.jsx(Nk,{detections:s,videoElement:_.current,isActive:i}),h&&ue.jsxs("div",{className:"model-error",children:[ue.jsxs("p",{children:["Model Error: ",h]}),ue.jsx("p",{className:"error-hint",children:"Please ensure yolov26.onnx is in public/model/"})]})]}),ue.jsx(Ak,{isRunning:i,isModelLoaded:e,isDetecting:i,onStartDetection:b,onStopDetection:N,detectionCount:u,fps:f})]}),ue.jsx("footer",{className:"app-footer",children:ue.jsx("p",{children:"AI-Powered Navigation Assistance"})})]})}El.createRoot(document.getElementById("root")).render(ue.jsx(w3.StrictMode,{children:ue.jsx(CT,{})}));
